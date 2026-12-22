import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
const source=readFileSync(new URL('../src/plan.js',import.meta.url),'utf8')
const account='https://example.test/2'
function setup(store=new Map(),scope=account){
  const calls=[],pages={resumeWork:(go,link)=>go('develop',link),openWork:link=>calls.push(link.sessionId)}
  const run=new Function('pages','scope','React','localStorage','h','btn','ctx','rpc','useLoad','loadView',source.replace('Object.assign(pages,{TodayPlan','Object.assign(pages,{Schedule,priority,agenda,matches,searchPlan,day,keyFor,read,change,TodayPlan'))
  run(pages,scope,{useState:x=>[x,()=>{}],useEffect(){}},{getItem:k=>store.get(k),setItem:(k,v)=>store.set(k,v)},(type,props,...children)=>({type,props,children}),(label,click,style,disabled)=>({label,click,disabled}),{get:name=>name==='uiWorkspace'&&{openSession:id=>calls.push(id)}},(method,args)=>{calls.push([method,args]);return [{p:7,id:4,mr:6,branch:'feature/test',sessionId:'session-7'}]},fn=>fn(),(data,render)=>render(data))
  return {...pages,calls}
}
test('legacy plans keep their identity and user marks survive rescheduling and rollover',()=>{
  const {change,priority,agenda}=setup(),today='2026-12-21',tomorrow='2026-12-22'
  const x={uid:'issue/7/8',p:7,page:'issue',id:8,title:'API',date:today}
  assert.equal(priority(x),'normal');assert.equal(priority({title:'临时'}),'temporary')
  for(const value of ['critical','urgent','important','temporary','normal']){
    const marked=change([x],{uid:x.uid,type:'priority',value},today,tomorrow)
    const moved=change(marked,{uid:x.uid,type:'schedule',date:tomorrow,time:'14:10',title:'不要改动'},today,tomorrow)
    assert.equal(agenda(moved,today,'',value).later.length,1)
    assert.deepEqual(agenda(moved,tomorrow,'#8',value).active[0],{...x,priority:value,time:'14:10',date:tomorrow,done:false})
    assert.equal(change(moved,{type:'add',uid:x.uid,item:{title:'API'}},today,tomorrow)[0].priority,value)
  }
})
test('agenda separates complete and future work and orders by time before unscheduled tasks',()=>{
  const {agenda,change}=setup(),today='2026-12-21'
  const rows=[{}, {time:'14:00'}, {time:'09:15'}, {done:true}, {date:'2027-01-02'}, {date:'2026-12-22'}].map((v,i)=>({uid:String(i),date:today,...v}))
  const {active,later,done}=agenda(rows,today)
  assert.deepEqual(active.map(x=>x.uid),['2','1','0']);assert.deepEqual(later.map(x=>x.uid),['5','4']);assert.equal(done.length,1)
  assert.deepEqual(change(rows,{type:'schedule',uid:'1',date:today,time:'25:30'},today),rows)
})
test('issue action starts development in the scheduled project',()=>{
  const store=new Map(),p=setup(store),nav=[]
  p.PlanButton({page:'issue',p:7,id:8,title:'API'}).click()
  const tree=p.TodayPlan({user:{id:2},server:'https://example.test',go:(...args)=>nav.push(args)})
  function walk(node){if(node?.label==='继续开发')node.click();(Array.isArray(node)?node:node?.children||[]).forEach(walk)}
  walk(tree);assert.deepEqual(nav,[['develop',{p:7,id:8}]])
})
test('local search includes temporary, done and deferred plans and distinguishes issue and MR numbers',()=>{
  const {matches}=setup(),issue={page:'issue',id:12,title:'发布 API',done:true}
  assert.ok(matches({title:'临时发布'},'发布'));assert.ok(matches(issue,'api'));assert.ok(matches(issue,'#12'))
  assert.ok(matches({...issue,page:'mr',date:'2099-01-01'},'!12'));assert.equal(matches(issue,'!12'),false)
  assert.equal(matches(issue,'#1'),false);assert.ok(matches(issue,'12'))
})
test('number search routes by prefix and adds same-number hits from different projects separately',async()=>{
  const {searchPlan,PlanButton,read,keyFor,day}=setup(),paths=[]
  const request=async(path,query)=>{
    paths.push(path);assert.deepEqual(query.iids,[42]);assert.equal(query.scope,'all')
    return [1,2].map(project_id=>({project_id,iid:42,title:'发布',references:{full:`组/${project_id}#42`}}))
  }
  const {rows}=await searchPlan('#42',request)
  for(const x of rows)PlanButton(x).click()
  assert.equal(PlanButton(rows[0]).disabled,true);assert.deepEqual(read(keyFor(account),day()).map(x=>x.p),[1,2])
  assert.equal((await searchPlan('!42',request)).rows[0].page,'mr')
  assert.equal((await searchPlan('42',request)).rows.length,4)
  assert.deepEqual(paths,['/issues','/merge_requests','/issues','/merge_requests'])
})
test('keyword search preserves results on partial failure and reports total failure',async()=>{
  const {searchPlan}=setup()
  const {rows,errors}=await searchPlan('发布',async(path,params)=>{
    assert.equal(params.search,'发布');if(path==='/issues')throw Error('无权限')
    return [{project_id:3,iid:19,title:'发布流程'}]
  })
  assert.equal(rows[0].page,'mr');assert.match(errors[0],/无权限/)
  await assert.rejects(searchPlan('发布',async()=>{throw Error('offline')}),/offline/)
})
test('temporary item input does not mark the enclosing page dirty',()=>{
  const tree=setup().Schedule({today:'2026-12-21'})
  let stopped=false
  assert.ok(tree.children.some(node=>node?.props?.['aria-label']==='临时事项'))
  tree.props.onInput({stopPropagation(){stopped=true}})
  assert.equal(stopped,true)
})
test('linked plans isolate users and instances and keep issue and MR separate',()=>{
  const store=new Map(),{PlanButton,read,keyFor,day}=setup(store)
  const issue={page:'issue',p:9,id:3,title:'修复'}
  PlanButton(issue).click();assert.ok(PlanButton(issue).disabled)
  PlanButton({...issue,page:'mr'}).click()
  assert.equal(read(keyFor(account),day()).length,2)
  for(const key of ['https://example.test/3','https://other.test/2'])assert.equal(setup(store,key).PlanButton(issue).disabled,false)
})
test('reorder skips tomorrow, restore and remove update only selected item',()=>{
  const {change}=setup();let items=[]
  function act(uid,type){items=change(items,{uid,type,item:{title:uid}},'2026-12-31','2027-01-01')}
  for(const id of ['a','b','c'])act(id,'add')
  act('b','defer');act('c','up');assert.deepEqual(items.map(x=>x.uid),['c','b','a'])
  assert.equal(items[1].date,'2027-01-01');act('b','restore');act('c','remove');act('b','down')
  assert.deepEqual(items.map(x=>x.uid),['a','b']);assert.equal(items[1].date,'2026-12-31')
})
test('local rollover carries open items and excludes prior completions',()=>{
  const store=new Map(),{read,change,day}=setup(store)
  const today=day(0,new Date(2024,1,28)),next=day(1,new Date(2024,1,28))
  assert.equal(next,'2024-02-29')
  const rows=change(['a','b'].map(uid=>({uid,title:uid,date:today})),{uid:'a',type:'toggle'},today,next)
  store.set('key',JSON.stringify(rows));assert.equal(read('key',today)[0].done,true)
  assert.deepEqual(read('key',next).map(x=>x.uid),['b'])
})
test('continue uses actual dev links and opens the associated session, issue and MR',()=>{
  const {ResumeWork,calls}=setup(),tree=ResumeWork({user:{id:2},server:'https://example.test',go:(...args)=>calls.push(args)})
  function visit(x){if(['继续会话','#4','!6'].includes(x?.label))x.click();(Array.isArray(x)?x:x?.children||[]).forEach(visit)}
  visit(tree);assert.deepEqual(calls,[['dev.links',{}],['issue',{p:7,id:4}],'session-7',['mr',{p:7,id:6}]])
})
test('AC01: project paths stay visible and a reversible check only touches one local item',()=>{
  const store=new Map(),p=setup(store),props={user:{id:2},server:'https://example.test'}
  for(const id of [1,2])p.PlanButton({page:'issue',p:id,id:42,title:'发布',path:`team/${id}#42`}).click()
  const checks=[]
  function find(x){if(x?.props?.type==='checkbox')checks.push(x.props);(Array.isArray(x)?x:x?.children||[]).forEach(find)}
  find(p.TodayPlan(props))
  assert.deepEqual(checks.map(x=>x['aria-label']),['今日做完 team/1 #42 发布（仅本机）','今日做完 team/2 #42 发布（仅本机）'])
  checks[0].onChange();assert.deepEqual(p.read(p.keyFor(account),p.day()).map(x=>x.done),[true,false])
  checks[0].onChange();assert.deepEqual(p.read(p.keyFor(account),p.day()).map(x=>x.done),[false,false]);assert.deepEqual(p.calls,[])
})
