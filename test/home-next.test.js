import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'

const source=name=>readFileSync(new URL(`../src/${name}.js`,import.meta.url),'utf8')
const home=source('home').replace('Object.assign(pages,{home:', 'Object.assign(pages,{inspectWork,currentGroups,mergeHistory,priorities,QueueItem,readPrefs,defaults,home:')
function setup(api,saved={}){
  const pages={},storage={getItem:()=>JSON.stringify(saved),setItem:(_,v)=>Object.assign(saved,JSON.parse(v))}
  const h=(type,props,...children)=>({type,props,children})
  const React={useState:x=>[x,()=>{}],useEffect:fn=>fn(),memo:fn=>fn}
  new Function('pages','React','api','all','localStorage','h','btn','badge','glyph',source('decision')+'\n'+home)(pages,React,api,api,storage,h,(label,click)=>({label,click}),x=>x,()=>null)
  return pages
}
const mr=iid=>({iid,project_id:3,state:'opened',sha:'new',title:'压测',user:{can_merge:true},detailed_merge_status:'mergeable'})
const pipeline=id=>({id,project_id:3,ref:'refs/merge-requests/86/head',sha:'new',status:'failed',updated_at:new Date().toISOString()})
function find(n,label){if(n?.label===label)return n;return (Array.isArray(n)?n:n?.children||[]).map(x=>find(x,label)).find(Boolean)}
test('AC07: latest success clears the blocker; old runs do not displace other work, unreadable MRs retry',async()=>{
  const calls=[],rows=[mr(86),mr(87),mr(88)]
  const pages=setup(async path=>{
    calls.push(path)
    if(path==='/projects/3')return {only_allow_merge_if_pipeline_succeeds:true}
    if(path.endsWith('/merge_requests'))return rows
    if(path.endsWith('/approvals'))return {approved:true}
    if(path.endsWith('/86'))return {...rows[0],head_pipeline:{...pipeline(7),status:'success'}}
    throw Error('403')
  })
  const result=await pages.inspectWork({id:9},{follow:[3]},rows,[rows[0]])
  const history=[1,2,3,4,5,6,6].map(pipeline).concat({...pipeline(9),ref:'feature/86'},{...pipeline(10),project_id:4})
  const items=pages.mergeHistory(result.items,history),groups=pages.currentGroups(items)
  assert.equal(groups.failed.length,0);assert.equal(groups.unknown.length,2);assert.equal(groups.ready.length,1)
  assert.equal(items[0].history.length,6);assert.equal(calls.filter(path=>path.endsWith('/86')).length,1)
  assert.equal(pages.priorities({...groups,mine:items,review:[items[0]]},[...pages.defaults.priority,'unknown']).length,3)
  let retry=0
  const ui=pages.QueueItem({k:'mine',x:groups.unknown[0],retry:()=>retry++})
  assert.match(JSON.stringify(ui),/待核实/);find(ui,'重新核实').click();assert.equal(retry,1)
})
test('current failure opens exactly its pipeline; history expands separately and Escape returns focus',()=>{
  const pages=setup(),calls=[],current=pipeline(6),record={...mr(86),head_pipeline:current}
  const decision=pages.mrDecision(record,{project:{only_allow_merge_if_pipeline_succeeds:true},approvals:{approved:true}})
  const [x]=pages.mergeHistory([{...record,decision}],[1,2,3,4,5,6].map(pipeline))
  assert.equal(x.history.length,5);assert.equal(pages.currentGroups([x]).failed.length,1)
  const tree=pages.QueueItem({k:'failed',x,go:(...args)=>calls.push(args)})
  find(tree,'查看失败任务').click();assert.deepEqual(calls,[['pipeline',{p:3,id:6}]])
  assert.match(JSON.stringify(tree),/近 30 天历史失败 · 5 次/)
  let focused=false
  const currentTarget={open:true,querySelector:()=>({focus(){focused=true}})}
  tree.props.onKeyDown({key:'Escape',currentTarget,stopPropagation(){}})
  assert.equal(currentTarget.open,false);assert.equal(focused,true)
})
test('route view takes precedence, notifies shell and preserves hidden modules and ordering',()=>{
  const saved={view:'management',modules:['metrics','activity','priority','following','resume','plan','calendar','releases'],hidden:['activity']}
  const old=saved.modules.slice(),pages=setup(null,saved),views=[]
  pages.Management=()=>null
  for(const view of ['personal','management']){
    const tree=pages.home({route:{view},onView:v=>views.push(v),server:'lab',user:{id:1}})
    assert.equal(tree.children[1].type===pages.Management,view==='management')
    assert.equal(saved.view,view);assert.deepEqual(saved.hidden,['activity']);assert.deepEqual(saved.modules,old)
  }
  assert.deepEqual(views,['personal','management']);assert.deepEqual(pages.defaults.modules.slice(0,5),['resume','priority','plan','releases','activity'])
})
