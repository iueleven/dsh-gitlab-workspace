import test from 'node:test'
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {runInNewContext} from 'node:vm'

const source=await readFile(new URL('../src/dev.js',import.meta.url),'utf8')
const link={p:1,id:42,branch:'42-feature',base:'main',path:'',sessionId:'original'}
function fixture(initial=[]){
  const pages={},state=[],calls=[],nav=[],saved=new Map(),buttons=[],inputs=[],strings=[]
  const model={links:initial,issue:{title:'修复导出',assignees:[{id:7}],labels:['bug']},mrs:[],confirm:true}
  let index,loads
  const h=(tag,props,...kids)=>{
    if(typeof tag==='function')return tag(props)
    if(tag==='select'||tag==='input')inputs.push(props)
    strings.push(...kids.flat().filter(x=>typeof x==='string'))
    return {tag,...props,kids}
  }
  const useState=init=>{
    const i=index++
    if(!(i in state))state[i]=typeof init==='function'?init():init
    return [state[i],v=>state[i]=v]
  }
  const rpc=async(name,args)=>{
    calls.push([name,args])
    if(name==='dev.links')return model.links
    if(name==='dev.link'){
      if(model.linkError)throw Error(model.linkError)
      model.links=[args]
    }
    if(name==='dev.preflight'||name==='dev.checkout')return {path:args.path}
  }
  const api=async(path,query,method='GET',body)=>{
    calls.push([method,body,path])
    if(method==='PUT'){
      if(model.failure){if(model.landed)model.issue.assignees.push({id:8});throw Error(model.failure)}
      if(body.assignee_ids)model.issue.assignees=body.assignee_ids.map(id=>({id}))
      if(body.add_labels)model.issue.labels.push(body.add_labels)
    }
    if(method==='POST'&&model.lostBranch)throw Error('timeout')
    if(path.includes('/branches/'))return {name:link.branch,commit:{short_id:'abc'}}
    return model.issue
  }
  const ctx={get:key=>key==='sessions'?{create:()=>{calls.push(['create']);return 'created'}}:{openSession:id=>calls.push(['open',id])}}
  const useLoad=()=>({reload:()=>{},...loads.shift()})
  const go=(page,params)=>nav.push({page,...params})
  runInNewContext(source,{pages,React:{useState},ctx,api,rpc,enc:encodeURIComponent,avatar:()=>null,h,useLoad,
    btn:(label,click,tone,disabled)=>{buttons.push({label,click,tone,disabled});return label},
    confirmAction:async()=>{calls.push(['confirm']);return model.confirm},
    pref:(k,f)=>saved.get(k)||f,savePref:(k,v)=>saved.set(k,v),all:async()=>model.mrs,
    loadView:(r,show)=>r.error||r.loading?null:show(r.data)})
  function render(){
    index=0;buttons.length=0;inputs.length=0;strings.length=0
    loads=[{data:[model.issue,[{name:'main'},{name:link.branch}]]},model.linkState||{data:model.links},...model.links.map(()=>({data:model.mrs}))]
    pages.develop({route:{p:1,id:42},project:{default_branch:'main',path_with_namespace:'team/api'},user:{id:8},go})
  }
  const find=name=>buttons.find(b=>b.label===name)
  async function click(name){const b=find(name);assert.ok(b&&!b.disabled,`expected enabled ${name}`);await b.click()}
  function start(){render();inputs.find(i=>i.value==='local').onChange({target:{value:'none'}});render();return click('创建并打开会话')}
  return {render,click,start,find,buttons,strings,model,pages,calls,nav,go,count:name=>calls.filter(c=>c[0]===name).length}
}
test('AC02: a single binding resumes; multiple bindings require a choice and failed reads never start setup',async()=>{
  const f=fixture([link]);f.pages.resumeWork(f.go,link);assert.equal(f.nav[0].id,42)
  f.render();assert.equal(f.find('继续会话').tone,'primary');await f.click('继续会话')
  assert.deepEqual(f.calls.at(-1),['open','original'])
  f.model.links.push({...link,sessionId:'second'});f.render()
  assert.equal(f.buttons.filter(b=>b.label==='继续会话'&&b.tone!=='primary').length,2)
  for(const status of [{loading:true},{error:'offline'}]){
    f.model.linkState=status;f.render();assert.ok(!f.find('创建并打开会话'))
  }
  assert.equal(f.count('create')+f.count('POST'),0)
})
test('AC03: only retry assignment after checking the remote, preserving teammates and the original session',async()=>{
  const f=fixture();f.model.failure='timeout';await f.start();f.render()
  assert.ok(f.find('继续会话'));assert.ok(!f.find('创建并打开会话'))
  f.model.failure=null;f.model.issue.assignees.push({id:9});await f.click('只重试指派');f.render()
  assert.deepEqual(Array.from(f.model.issue.assignees,u=>u.id),[7,9,8]);assert.ok(!f.find('只重试指派'))
  for(const action of ['POST','create','dev.link'])assert.equal(f.count(action),1)
  assert.equal(f.count('PUT'),2)
})
test('AC03: readback catches a lost success; permission denial leaves the session usable without retry',async()=>{
  for(const landed of [true,false]){
    const f=fixture();f.model.failure=landed?'timeout':'403 Forbidden';f.model.landed=landed
    await f.start();f.render();assert.ok(!f.find('只重试指派'));assert.equal(f.count('PUT'),1)
    if(!landed){assert.ok(f.find('查看指派要求'));await f.click('继续会话')}
    assert.equal(f.count('open'),1)
  }
})
test('link recovery does not replay branch or session creation; ambiguous branch result requires explicit selection',async()=>{
  const f=fixture();f.model.linkError='offline';await f.start();f.render();f.model.linkError=null;await f.click('只重试关联')
  assert.equal(f.count('POST'),1);assert.equal(f.count('create'),1);assert.equal(f.count('dev.link'),2)
  const lost=fixture();lost.model.lostBranch=true;await lost.start();lost.render()
  assert.ok(lost.find('使用已核对的 42-feature'));assert.equal(lost.count('create'),0);assert.ok(lost.find('创建并打开会话').disabled)
})
test('AC06: prefer an exact open MR and otherwise start with a plain issue reference',async()=>{
  const f=fixture([link]);f.render()
  const match={iid:81,state:'opened',source_project_id:1,target_project_id:1,source_branch:link.branch,target_branch:'main'}
  f.model.mrs=[{...match,source_project_id:2}];await f.click('创建 MR')
  assert.equal(f.nav[0].draft.description,'#42');assert.equal(f.nav[0].issueId,42)
  f.model.mrs=[match];await f.click('创建 MR');assert.deepEqual(f.nav[1],{page:'mr',p:1,id:81})
  f.render();assert.ok(f.find('查看 !81'));assert.ok(!f.find('创建 MR'))
})
test('cancelling setup writes nothing',async()=>{
  const f=fixture();f.model.confirm=false;await f.start();assert.deepEqual(f.calls,[['confirm']])
})
