import test from 'node:test'
import assert from 'node:assert/strict'
import {createAI} from '../ai.js'
import {readFileSync} from 'node:fs'

const sha='a'.repeat(40)
function setup(){
  const account={server:'https://example.test',sessionId:'login-a',user:{id:1,username:'me'}}
  const tools={},writes=[],asks=[],reads=[]
  const project={path_with_namespace:'team/api',only_allow_merge_if_pipeline_succeeds:true}
  const issue={iid:42,state:'opened',labels:['bug','backend','status::doing'],title:'export',assignees:[{id:2,username:'alice'}],milestone:{id:9,title:'v3'}}
  const mr={iid:81,sha,source_branch:'fix',target_branch:'main',state:'opened',user:{can_merge:true},head_pipeline:{sha,status:'success'},detailed_merge_status:'mergeable',description:'refs #42'}
  const data={'':project,'/issues/42':issue,'/merge_requests':[],'/merge_requests/81':mr,'/merge_requests/81/approvals':{approved:true},'/merge_requests/81/closes_issues':[],
    '/issues/42/related_merge_requests':[{project_id:2,iid:86,state:'opened'}],'/milestones/9':{title:'v3',state:'active'},'/repository/branches/fix':{commit:{id:sha}}}
  const ctx={tools:{register(t){tools[t.name]=t}},userQuestions:{async ask({questions:[q]}){
    asks.push(q);assert.equal(q.options[0].label,'取消');await ctx.during?.()
    return {answers:[{id:q.id,selected:[q.intent.approve]}]}
  }}}
  const ai=createAI(ctx,{status:async()=>({...account}),api:async(path,query,method,body,login)=>{
    assert.equal(login,account.sessionId)
    if(method==='GET'){
      reads.push(path);const key=path.slice('/projects/2'.length)
      assert.ok(Object.hasOwn(data,key),path);return structuredClone(data[key])
    }
    writes.push({path,body});if(ctx.timeout)throw Error('timeout')
    if(path.endsWith('/merge'))mr.state='merged'
    return {iid:81,state:mr.state}
  }},{methods:{}})
  const run=(action,args={})=>tools.gitlab_write.execute({action,p:2,...args},{agent:{id:'s'},callId:'call'})
  return {run,ctx,data,account,project,mr,issue,reads,writes,asks,methods:ai.methods}
}
test('AC13 read-only, switched login and hidden cards cannot authorize writes',async()=>{
  const {run,ctx,account,asks,writes,methods}=setup()
  account.readOnly=true
  await assert.rejects(run('create_issue',{title:'new'}),/只读/);assert.equal(asks.length,0)
  account.readOnly=false;ctx.during=()=>{account.sessionId='login-b'}
  await assert.rejects(run('create_issue',{title:'new'}),/改变/)
  assert.equal(await methods['ai.visible']({server:account.server,userId:2}),false)
  assert.deepEqual(writes,[])
})
test('AC04/05 explicit labels, retained owners and stale plan rejection',async()=>{
  const {run,ctx,issue,asks,writes}=setup()
  const move={id:42,remove_labels:'status::doing',add_labels:'status::review'}
  await assert.rejects(run('move',{...move,remove_labels:'bug,status::doing'}),/标签/)
  await assert.rejects(run('move',{...move,remove_labels:'bug'}),/标签/)
  ctx.during=()=>issue.labels.push('new')
  await assert.rejects(run('move',move),/已改变/)
  assert.match(asks[0].detail,/保留标签 bug、backend[\s\S]*alice[\s\S]*v3/);assert.equal(writes.length,0)
  ctx.during=null;const result=await run('move',move)
  assert.ok(asks.at(-1).detail.startsWith(result.summary))
  assert.deepEqual(writes[0].body,{add_labels:'status::review',remove_labels:'status::doing'})
})
test('AC06 creation detects duplicate and exposes closing directives without inserting new ones',async()=>{
  const {run,data,asks,writes}=setup()
  const args={title:'change',source_branch:'fix',target_branch:'main',description:'Closes #42, #44'}
  data['/merge_requests']=[{iid:81,source_project_id:2,target_project_id:2}]
  assert.equal((await run('create_mr',args)).route.id,81);assert.equal(asks.length,0);assert.equal(writes.length,0)
  data['/merge_requests']=[];await run('create_mr',args)
  assert.match(asks[0].detail,/关单意图[\s\S]*#42, #44/);assert.equal(writes[0].body.description,args.description)
})
test('AC08/09 merge requires current checks and permission, rechecks SHA, reports actual issue state',async()=>{
  const {run,ctx,mr,asks,writes,reads}=setup()
  const merge=()=>run('merge',{id:81,sha})
  mr.user.can_merge=false;await assert.rejects(merge(),/合并权限/)
  mr.user.can_merge=true;mr.head_pipeline.sha='old';await assert.rejects(merge(),/检查/)
  mr.head_pipeline.sha=sha;ctx.during=()=>{mr.sha='changed'}
  await assert.rejects(merge(),/最新提交已改变/);assert.equal(writes.length,0)
  mr.sha=sha;ctx.during=null;const result=await merge()
  assert.match(asks.at(-1).detail,/仅引用 项目 2 #42.*!86/)
  assert.match(result.title,/!81 已合并.*#42 仍开放.*里程碑 v3/)
  assert.equal(writes.length,1);assert.ok(reads.includes('/projects/2/milestones/9'))
})
test('conflicting changes are locked and a lost response is checked without replay',async()=>{
  const {run,ctx,reads,writes}=setup()
  ctx.timeout=true
  ctx.during=()=>assert.rejects(run('move',{id:42,state_event:'close'}),/已有操作/)
  await assert.rejects(run('assign',{id:42,assignee_ids:[1]}),/结果待核对/)
  assert.equal(reads.filter(x=>x.endsWith('/issues/42')).length,3);assert.equal(writes.length,1)
})
test('declining an AI handoff sends nothing and identifies the destination and object',async()=>{
  const pages={},requests=[]
  const source=readFileSync(new URL('../src/ai.js',import.meta.url),'utf8')
  new Function('pages','slot','confirmAction','rpc',source)(pages,()=>{},async(...args)=>{requests.push(args);return false},()=>assert.fail('unexpected sync'))
  await pages.askAI({sessionId:'s',project:{path_with_namespace:'team/api'},route:{page:'issue',p:2,id:42}},'拆分为任务草稿。')
  assert.match(requests[0].join(' '),/DSH 对话.*team\/api.*#42[\s\S]*发布需另行确认/)
})
