import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
const source=readFileSync(new URL('../src/decision.js',import.meta.url),'utf8')
function decisions(api){const pages={};new Function('pages','api',source)(pages,api);return pages}
const {issueRisk,mrDecision}=decisions()
const mr={iid:81,project_id:1,author:{id:2},sha:'new',state:'opened',detailed_merge_status:'mergeable',user:{can_merge:true},head_pipeline:{sha:'new',id:7,status:'success'}}
const required={project:{only_allow_merge_if_pipeline_succeeds:true},user:{id:1},approvals:{approvals_left:0}}
test('AC08 非作者可合并、无权限、批准不足和缺失状态分开',()=>{
 assert.equal(mrDecision(mr,required).key,'mine')
 assert.equal(mrDecision({...mr,user:{can_merge:false}},required).key,'maintainer')
 assert.equal(mrDecision(mr,{...required,approvals:{approvals_left:1}}).key,'review')
 for(const input of [{user:{}},{sha:null},{detailed_merge_status:'checking'},{head_pipeline:null},{head_pipeline:{sha:'old',status:'success'}}]){
  const result=mrDecision({...mr,...input},required);assert.equal(result.key,'unknown');assert.equal(result.canMerge,false)
 }
 for(const extra of [{approvals:null},{approvals:{approved:true,sha:'old'}},{project:{id:2}},{ciUnknown:true},{stale:true}])assert.equal(mrDecision(mr,{...required,...extra}).key,'unknown')
})
test('AC07 只用当前提交，必要失败、可选失败、执行中、旧提交失败分开',()=>{
 const fail={...mr,head_pipeline:{sha:'new',status:'failed'}}
 const block=mrDecision(fail,required);assert.equal(block.key,'author');assert.ok(block.blockingFailure)
 const optional=mrDecision(fail,{...required,project:{only_allow_merge_if_pipeline_succeeds:false}})
 assert.ok(optional.nonBlockingFailure);assert.ok(optional.canMerge)
 assert.equal(mrDecision({...mr,head_pipeline:{sha:'new',status:'running'}},required).key,'checks')
 const old=mrDecision({...mr,head_pipeline:{sha:'old',status:'failed'}},required)
 assert.equal(old.key,'unknown');assert.ok(!old.blockingFailure)
 assert.equal(mrDecision({...mr,draft:true,has_conflicts:true},required).key,'author')
 assert.equal(mrDecision({...fail,state:'merged'},required).blockingFailure,false)
})
test('详情失败后绝不回退为已就绪；重查只读并可恢复',async()=>{
 let failed=true
 const {loadDecision}=decisions(async path=>{
  if(path.endsWith('/approvals'))return required.approvals
  assert.equal(path,'/projects/1/merge_requests/81');if(failed)throw Error('403');return mr
 })
 const result=await loadDecision(mr,required.user,required.project)
 assert.equal(result.key,'unknown');assert.match(result.errors[0],/403/)
 failed=false;assert.equal((await loadDecision(mr,required.user,required.project)).key,'mine')
})
test('AC11 显式阻塞、议题和版本逾期互不替代，已关闭不报风险',()=>{
 const opts={today:'2026-12-21'},item={milestone:{due_date:'2026-12-20'},labels:['status::blocked']}
 assert.deepEqual(issueRisk(item,opts).reasons,['所属版本逾期','受阻'])
 assert.deepEqual(issueRisk({...item,state:'closed'},opts).reasons,[])
 assert.deepEqual(issueRisk({due_date:'2026-12-20',labels:['not-blocked']},opts).reasons,['议题逾期'])
 assert.ok(issueRisk({blocking_issues_count:1},opts).blocked)
 assert.ok(issueRisk({labels:[{name:'等待上游'}]},{...opts,blockedLabels:['等待上游']}).blocked)
})
