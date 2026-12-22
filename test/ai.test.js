import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { createAI } from '../ai.js'

function setup(accept=false) {
  const calls=[], asks=[], tools={}, user={id:1,username:'me'}, account={server:'https://example.test',user}
  const ctx={tools:{register(tool){tools[tool.name]=tool;return ()=>delete tools[tool.name]}},userQuestions:{async ask({questions:[q],agent}){
    asks.push(q);assert.equal(agent.id,'s');assert.equal(q.intent.kind,'approval');
    return {answers:[{id:q.id,selected:[accept?q.intent.approve:q.intent.reject]}]}
  }}}
  const auth={status:async()=>account,api:async(...args)=>{
    if(args[2]==='GET'){
      if(/\/(merge_requests|closes_issues)$/.test(args[0]))return []
      return {commit:{id:'head'},sha:'a'.repeat(40),user:{can_merge:true},state:'opened',detailed_merge_status:'mergeable',approved:true,only_allow_merge_if_pipeline_succeeds:false}
    }
    calls.push(args);return {iid:20,token:'hidden',description:'glpat-abcd'}
  }}
  const dev={methods:{'dev.links':async()=>[{p:2,sessionId:'s',branch:'feat',path:'repo'}],'dev.status':async()=>({head:'abc',branch:'feat'}),'dev.push':async args=>{calls.push(args);return args}}}
  const ai=createAI(ctx,auth,dev)
  const run=(name,a,session='s')=>tools['gitlab_'+name].execute(a,{agent:{id:session},callId:'call'})
  return {calls,asks,tools,auth,account,run,...ai}
}

test('every mutation requires a session confirmation and cancellation prevents dispatch',async()=>{
  const {run,calls,asks,tools,dispose}=setup()
  const actions=tools.gitlab_write.parameters.properties.action.enum
  for(const action of actions){
    const result=await run('write',{action,p:2,id:1,assignee_ids:[3],branch:'feat',ref:'main',source_branch:'feat',target_branch:'main',title:'one',sha:'a'.repeat(40),body:'test',add_labels:'done'})
    assert.equal(result.applied,false)
  }
  assert.equal(asks.length,actions.length);assert.equal(calls.length,0)
  dispose();assert.deepEqual(tools,{})
})

test('approval binds the exact operation, branch and account',async()=>{
  const {run,calls,asks,auth,account}=setup(true)
  await run('write',{action:'delete_branch',p:2,branch:'feat/test'})
  assert.deepEqual(calls[0],['/projects/2/repository/branches/feat%2Ftest',{},'DELETE',undefined,undefined])
  await run('write',{action:'push',p:2,branch:'feat'})
  assert.match(asks[1].detail,/abc/);assert.equal(calls[1].head,'abc')
  await assert.rejects(run('write',{action:'push',p:2,branch:'wrong'}),/关联/)
  let count=0;auth.status=async()=>count++?{...account,server:'changed'}:account
  await assert.rejects(run('write',{action:'retry_job',p:2,id:5}),/改变/)
  assert.equal(calls.length,2)
})

test('context, filters, draft, single-use navigation and last MR are session-scoped',async()=>{
  const {run,methods,account,calls}=setup()
  await methods['ai.sync']({sessionId:'s',server:account.server,userId:1,route:{p:2,page:'pipeline',id:40}})
  assert.deepEqual((await run('open',{view:'pipeline'})).route,{p:2,page:'pipeline',id:40})
  assert.deepEqual((await run('open',{view:'my_issues'})).route,{p:2,page:'issues',assignee:1})
  assert.equal((await run('open',{view:'draft_issue',title:'draft'})).route.draft.title,'draft')
  assert.equal((await methods['ai.consume']({sessionId:'s',callId:'call'})).draft.title,'draft')
  assert.equal(await methods['ai.consume']({sessionId:'s',callId:'call'}),false)
  assert.equal(calls.length,0)
  const {data}=await run('read',{resource:'mr',id:12});assert.deepEqual(data,{iid:20,description:'[已隐藏]'})
  assert.equal((await run('open',{view:'last_mr'})).route.id,12)
  await assert.rejects(run('open',{view:'last_mr'},'other'),/尚未关联/)
  await assert.rejects(run('read',{resource:'../settings'}),/不支持/)
})

test('client registers tool cards and sends selected context to the same session',async()=>{
  const cards={},pages={},requests=[]
  const ctx={sessions:{using:async(id,opts,f)=>f({ready:{session:{prompt:async(parts,mode)=>{requests.push({id,parts,mode});return {ok:true}}}}})},uiWorkspace:{openSession:id=>assert.equal(id,'s')}}
  const source=readFileSync(new URL('../src/ai.js',import.meta.url),'utf8')
  new Function('ctx','pages','slot','rpc','signal',source)(ctx,pages,(_,o,c)=>cards[o.key]=c,async()=>true,()=>{})
  assert.deepEqual(Object.keys(cards).sort(),['gitlab_open','gitlab_read','gitlab_write'])
  const props={sessionId:'s',user:{id:3},project:{path_with_namespace:'team/app'}}
  const data={job:10,trace:'hidden'.repeat(10000),notes:[{email:'private'}],toJSON(){throw Error('unexpected serialization')}}
  for(const [page,expected] of [['issue','Issue #8'],['mr','MR !8'],['develop','Issue #8'],['pipeline','流水线 #8 中的任务 #10'],['milestone','里程碑 #8'],['commits','提交 abcdef12']]){
    await pages.askAI({...props,route:{p:2,page,id:8,sha:'abcdef12'}},'请分析需求。',data)
    assert.deepEqual(requests.at(-1),{id:'s',mode:'queue',parts:[{type:'text',text:`请针对 GitLab team/app（项目 ID 2）的 ${expected}，分析需求。`}]})
  }
})

test('only clear the accepted main chat context, with compact interactive tool results',async()=>{
  const cards={},pages={},active=new Map([['s',{}],['other',{}]]),events=[],opened=[]
  let ok=false
  const ctx={sessions:{using:async(id,opts,f)=>f({ready:{session:{prompt:async()=>({ok})}}})},uiWorkspace:{openSession:id=>opened.push(id)}}
  const source=readFileSync(new URL('../src/ai.js',import.meta.url),'utf8')
  new Function('ctx','pages','slot','rpc','signal','activeChats','React','h','btn','navigate','useSignal',source)(ctx,pages,(_,o,c)=>cards[o.key]=c,async()=>true,(...args)=>events.push(args),active,{useEffect(){},useState:x=>[x,()=>{}]},(...args)=>args,(label,open)=>({label,open}),(...args)=>opened.push(args),()=>{})
  const props={sessionId:'s',user:{id:3},route:{page:'issue',p:2,id:8}}
  await assert.rejects(pages.askAI(props,'分析需求。'),/发送失败/)
  assert.equal(active.size,2)
  ok=true;await pages.askAI(props,'分析需求。')
  assert.deepEqual([...active.keys()],['other']);assert.deepEqual(opened,['s'])
  assert.deepEqual(events[0],['gl-chat',{sessionId:'s',clear:true}])
  const route={page:'issue',p:2,id:8}
  const text=JSON.stringify({title:'已读取议题',route,data:{description:'hidden'}})
  const card=cards.gitlab_read({phase:'result',block:{result:{content:[{type:'text',text}]}}})
  assert.doesNotMatch(JSON.stringify(card),/hidden|返回数据/)
  card.flat(Infinity).find(x=>x?.label==='打开Issue 8').open()
  assert.deepEqual(opened.at(-1),['issue',route])
})

test('analysis can request related MRs and exact commit changes without inline data',async()=>{
  const {run,calls}=setup()
  await run('read',{resource:'issue_mrs',p:2,id:3})
  assert.equal(calls[0][0],'/projects/2/issues/3/related_merge_requests')
  await run('read',{resource:'commit_diff',p:2,ref:'abcdef12'})
  assert.equal(calls[1][0],'/projects/2/repository/commits/abcdef12/diff')
  await assert.rejects(run('read',{resource:'commit',p:2,ref:'../'}),/SHA/)
})
