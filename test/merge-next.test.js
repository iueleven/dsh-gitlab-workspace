import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
const source=['decision','review'].map(file=>readFileSync(new URL(`../src/${file}.js`,import.meta.url),'utf8')).join('\n')
const project={id:7,path_with_namespace:'team/api',default_branch:'main',only_allow_merge_if_pipeline_succeeds:true}
const mr={iid:81,title:'接口',description:'#42',author:{name:'林'},state:'opened',source_project_id:7,project_id:7,source_branch:'feature',target_branch:'main',sha:'ab12',head_pipeline:{sha:'ab12',status:'success'},user:{can_merge:true},detailed_merge_status:'mergeable'}
const issue={iid:42,state:'opened',project_id:7,milestone:{id:4,title:'v3'}}
const approvals={approved:true,approved_by:[],approvals_left:0}
function fixture(overrides={}){
 const writes=[],reads=[],buttons={},prompts=[],reports=[],pages={},routes=[],inputs=[mr,approvals]
 const props={project,route:{p:7,id:81},user:{id:5},go:(...args)=>routes.push(args)}
 let merged=false
 const all=async(path,q)=>{
  reads.push([path,q]);const list=overrides.list?.(path,q);if(list)return list
  if(path.endsWith('/related_merge_requests'))return [mr,{...mr,iid:86,title:'压测'}]
  if(path.endsWith('/related_issues'))return [issue]
  if(path.endsWith('/milestones/4/issues'))return Array.from({length:10},(_,i)=>({state:i<6?'closed':'opened'}))
  return []
 }
 const api=async(path,q,method,body)=>{
  if(method){writes.push([path,method,body]);merged=path.endsWith('/merge');if(overrides.timeout)throw Error('timeout');return mr}
  reads.push([path]);if(path.endsWith('/approvals'))return approvals
  if(path.endsWith('/issues/42'))return issue
  if(path.endsWith('/milestones/4'))return issue.milestone
  if(path==='/projects/7')return project
  return merged?{...mr,state:'merged'}:overrides.fresh?.(prompts.length)||mr
 }
 const h=(tag,props,...children)=>({tag,props,children})
 const vars={pages,h,api,all,React:{useState:value=>[value,x=>{if(x?.text||x?.message)reports.push(x)}]},enc:encodeURIComponent,md:x=>x,avatar:()=>null,badge:x=>x,glyph:x=>x,RichEditor:'RichEditor',
  useLoad:()=>({data:inputs.shift(),reload(){}}),loadView:(r,f)=>f(r.data),confirmAction:async(...args)=>{prompts.push(args);return true},btn:(name,click,cls,disabled)=>{buttons[name]={click,disabled}}}
 new Function(...Object.keys(vars),source.replace('pages.mrs=MRs','Object.assign(pages,{Detail,Edit,issueIntents,intentText,toggleIntent});pages.mrs=MRs'))(...Object.values(vars))
 function draft(){inputs.splice(0,2,[],[]);pages.Edit({...props,route:{p:7,id:'new',issueId:42},m:{title:'接口',source_branch:'feature'}});return buttons['创建合并请求'].click()}
 function act(name='合并 !81 到 main'){pages.Detail(props);return buttons[name].click()}
 return {pages,act,draft,writes,reads,prompts,reports,routes}
}
test('AC06 仅引用与关闭互换，保留手写指令，多目标及冲突逐项显示',async()=>{
 const {pages,draft,writes,prompts}=fixture();await draft()
 assert.equal(writes[0][2].description,'#42');assert.match(prompts[0][1],/仅引用/);assert.match(prompts[0][1],/!86/)
 const text=pages.toggleIntent('#42\n\nFixes #99, #101',42,true)
 assert.equal(text,'Closes #42\n\nFixes #99, #101');assert.equal(pages.toggleIntent(text,42,false),'#42\n\nFixes #99, #101')
 const summary=pages.intentText(pages.issueIntents(text+'\n#42\nResolves team/web#5',project))
 for(const ref of ['#42 · 引用与关单指令并存','#99 · 合并后尝试关闭','#101 · 合并后尝试关闭','team/web#5 · 合并后尝试关闭'])assert.ok(summary.includes(ref),summary)
})
test('AC06 防重检查排除 fork，确认期间出现相同 MR 时停止创建',async()=>{
 let i=0
 const r=fixture({list:(path,q)=>{if(path.endsWith('/merge_requests')){assert.equal(q.source_branch,'feature');return i++?[mr]:[{...mr,source_project_id:8}]}}})
 await r.draft();assert.equal(r.prompts.length,1);assert.equal(r.writes.length,0);assert.equal(r.reports.at(-1).found[0].iid,81)
})
test('AC06 查询失败不创建；响应丢失只核对已创建对象',async()=>{
 const failure=fixture({list:()=>{throw Error('denied')}});await failure.draft();assert.equal(failure.writes.length,0);assert.match(failure.reports[0].message,/草稿已保留/)
 let i=0;const lost=fixture({timeout:true,list:path=>path.endsWith('/merge_requests')&&++i===3?[mr]:[]});await lost.draft();assert.equal(lost.writes.length,1);assert.equal(lost.reports.at(-1).found[0].iid,81)
})
test('AC09 新提交、关单清单变化、权限消失均中止原确认',async()=>{
 let n=0
 for(const overrides of [{fresh:confirmed=>confirmed?{...mr,sha:'changed'}:mr},{list:path=>path.endsWith('/closes_issues')&&n++?[issue]:[]},{fresh:confirmed=>confirmed?{...mr,user:{}}:mr}]){
  const r=fixture(overrides);await r.act();assert.equal(r.writes.length,0);assert.equal(r.prompts.length,1);assert.match(r.reports.at(-1).text,/新提交|已变化/)
 }
})
test('AC09 仅引用合并超时，重读 MR、Issue、里程碑，压测仍开放，绝不补关单',async()=>{
 const r=fixture({timeout:true});await r.act()
 assert.deepEqual(r.writes,[['/projects/7/merge_requests/81/merge','PUT',{sha:'ab12',should_remove_source_branch:false}]])
 for(const phrase of ['team/api','feature → main','ab12','检查通过','批准条件已满足','预计关闭 0 条 Issue','!86','保留源分支'])assert.ok(r.prompts[0][1].includes(phrase),phrase)
 const result=r.reports.at(-1).text;for(const phrase of ['!81 已合并','#42 仍开放','!86 压测','6/10'])assert.ok(result.includes(phrase),result)
 assert.equal(r.prompts[0][2],'确认合并 !81')
})
test('批准仅调用批准端点；关单清单不可读不执行合并',async()=>{
 const r=fixture();await r.act('批准 !81');assert.deepEqual(r.writes,[['/projects/7/merge_requests/81/approve','POST',{sha:'ab12'}]])
 const bad=fixture({list:path=>{if(path.endsWith('/closes_issues'))throw Error('denied')}});await bad.act();assert.equal(bad.writes.length,0);assert.match(bad.reports.at(-1).text,/原记录/)
})
