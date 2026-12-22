import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
const script=name=>readFileSync(new URL(`../src/${name}.js`,import.meta.url),'utf8')
const reports=script('reports').replace('  pages.Reports=', '  Object.assign(pages,{period,source,sources,deliver,Preview}); pages.Reports=')
const personal={user:{id:7,username:'lee'},sessionId:'chat',server:'https://git.example'}
const project={...personal,p:42,project:{path_with_namespace:'group/app'}}
function setup(api){
  const pages={issueRisk:r=>({blocked:r.blocking_issues_count>0,reasons:['受阻']}),loadDecision:async()=>({key:'unknown',label:'待核实'})},sent=[],synced=[],opened=[]
  const ctx={sessions:{using:(id,o,cb)=>cb({ready:{session:{prompt:(parts,mode)=>{sent.push({id,mode,text:parts[0].text});return {ok:true}}}}})},uiWorkspace:{openSession:id=>opened.push(id)},layout:{selectPanel(){}}}
  const inputs={pages,ctx,api,slot(){},signal(){},rpc:async(m,a)=>synced.push(a),activeChats:new Map(),conversationId:id=>id}
  new Function(...Object.keys(inputs),script('ai')+'\n;'+reports)(...Object.values(inputs))
  return {...pages,sent,synced,opened}
}
const now=new Date(2026,0,4,9,30)
test('calendar boundaries use local midnight including Sunday and year changes',()=>{
  const {period}=setup()
  assert.deepEqual(period('daily',now).start,new Date(2026,0,4))
  assert.deepEqual(period('weekly',now).start,new Date(2025,11,29))
  assert.deepEqual(period('morning',now).start,new Date(2026,0,3))
  assert.deepEqual(period('weekly',new Date(2026,0,5,1)).start,new Date(2026,0,5))
})
test('personal report includes only in-range activity and separate live queues, sends on explicit handoff',async()=>{
  const x=setup(async(path,q)=>{
    if(path==='/users/7/events')return [-86400000,0,60000].map((n,id)=>({id,created_at:new Date(+now+n).toISOString(),action_name:'pushed to'}))
    if(path==='/issues'){assert.equal(q.assignee_id,7);return [{project_id:42,iid:3,id:17,description:'private',blocking_issues_count:1}]}
    assert.equal(q.reviewer_id,7);return []
  })
  const range=x.period('daily',now),rows=await Promise.all(x.sources(personal,range).map(s=>x.source(s,range,()=>true)))
  assert.deepEqual(rows.map(r=>r.count),['1','1','0']);assert.deepEqual(x.sent,[])
  await x.deliver(personal,'daily',range,rows)
  assert.equal(x.sent[0].id,'chat');assert.equal(x.sent[0].mode,'queue');assert.deepEqual(x.opened,['chat'])
  assert.match(x.sent[0].text,/@lee .*个人日报/);assert.match(x.sent[0].text,/项目 42 #3/)
  assert.doesNotMatch(x.sent[0].text,/undefined|private/);assert.equal(x.synced[0].route.page,'home')
})
test('real askAI prompt includes project scope, source gaps, MR and CI evidence',async()=>{
  const x=setup(async path=>{
    assert.match(path,/^\/projects\/42\//)
    if(path.endsWith('/issues'))throw Error('unavailable')
    if(path.endsWith('/events'))return []
    return [{id:9,iid:3,status:'failed',merged_at:now.toISOString(),updated_at:now.toISOString(),title:'private'}]
  })
  for(const kind of ['weekly','morning']){
    const range=x.period(kind,now),rows=await Promise.all(x.sources(project,range).map(s=>x.source(s,range,()=>true)))
    assert.equal(rows[1].available,false);assert.equal(rows[1].count,'未知')
    await x.deliver(project,kind,range,rows)
    const {text}=x.sent.at(-1)
    assert.match(text,/group\/app（项目 ID 42）/);assert.match(text,kind==='weekly'?/项目周报/:/项目晨报/)
    assert.match(text,/不完整/);assert.match(text,/合并 1 条；group\/app !3/);assert.match(text,/期间失败 1 条.*流水线 #9/);assert.doesNotMatch(text,/private/)
    assert.deepEqual(x.synced.at(-1).route,{page:'overview',p:42,id:undefined,ref:undefined,branch:undefined})
  }
})
test('AC12 long-standing blockers are independent of the change window; report preserves coverage and lookup keys',async()=>{
  const x=setup(async(path,q)=>{
    if(path.endsWith('/events'))throw Error('unavailable')
    if(path.endsWith('/issues')&&q.state==='opened'){
      assert.equal(q.updated_after,undefined)
      return Array.from({length:5},(_,n)=>({id:n+11,iid:n+42,blocking_issues_count:1,updated_at:'2024-01-01',description:'private'}))
    }
    return []
  })
  const range=x.period('weekly',now),results=await Promise.all(x.sources(project,range).map(s=>x.source(s,range,()=>true)))
  assert.equal(x.sent.length,0)
  assert.deepEqual(results[4].refs[0],{page:'issue',p:42,id:42,label:'group/app #42 · 受阻'})
  await x.deliver(project,'weekly',range,results)
  const {text}=x.sent[0]
  assert.match(text,/期间变化[\s\S]*读取失败[\s\S]*截至当前仍受阻[\s\S]*group\/app #42 · 受阻.*省略/)
  assert.doesNotMatch(text,/private|#46/)
})
test('partial pages retain counts, deduplicate and never imply complete coverage',async()=>{
  for(const repeat of [true,false]){
    const x=setup(async(path,q)=>{
      if(!repeat&&q.page>1)throw Error('offline')
      return Array.from({length:100},(_,id)=>({id,created_at:now.toISOString()}))
    })
    const range=x.period('daily',now),r=await x.source(x.sources(personal,range)[0],range,()=>true)
    assert.equal(r.count,'至少 100');assert.match(r.warning,repeat?/重复/:/第 2 页/)
  }
})
