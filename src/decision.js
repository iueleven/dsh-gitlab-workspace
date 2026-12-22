;(()=>{
 const labels={unknown:'待核实',author:'等作者',checks:'等检查',review:'等评审',mine:'待我合并',maintainer:'待维护者合并',merged:'已合并',closed:'已关闭'}
 function issueRisk(issue,{today,milestone=issue.milestone,blockedLabels=['blocked','status::blocked','阻塞','受阻','status::阻塞','status::受阻']}={}){
  if(!today){const d=new Date();today=new Date(+d-d.getTimezoneOffset()*60000).toISOString().slice(0,10)}
  const active=issue.state!=='closed',tags=new Set([...blockedLabels].map(s=>s.toLowerCase()))
  const overdue=!!(active&&issue.due_date&&issue.due_date<today)
  const milestoneOverdue=!!(active&&milestone?.state!=='closed'&&milestone?.due_date&&milestone.due_date<today)
  const blocked=active&&(issue.blocking_issues_count>0||!!issue.labels?.some(l=>tags.has(String(l?.name||l).toLowerCase())))
  return {overdue,milestoneOverdue,blocked,reasons:[overdue&&'议题逾期',milestoneOverdue&&'所属版本逾期',blocked&&'受阻'].filter(Boolean)}
 }
 function mrDecision(mr,{project,approvals,ciUnknown,stale}={}){
  const gaps=[],author=[],checks=[],review=[],notes=[]
  const status=mr.detailed_merge_status||mr.merge_status,pipe=mr.head_pipeline||mr.pipeline
  const current=!stale&&!ciUnknown&&!mr.ciUnknown&&mr.sha&&pipe?.sha===mr.sha?pipe:null
  const allowed=mr.user?.can_merge,required=project?.only_allow_merge_if_pipeline_succeeds
  const optional=required===false&&!['ci_must_pass','ci_still_running','status_checks_must_pass'].includes(status)
  const final=['closed','merged'].includes(mr.state)
  const failed=!!(!final&&current?.status==='failed'&&!ciUnknown&&!stale)
  const blockingFailure=failed&&(required===true||status==='ci_must_pass')
  const nonBlockingFailure=failed&&optional
  const result=key=>({key,label:labels[key],reasons:[...gaps,...author,...checks,...review,...notes],current,blockingFailure,nonBlockingFailure,canMerge:key==='mine'})
  if(final)return result(mr.state)
  if(mr.state!=='opened'||stale)gaps.push('需要更新 MR 状态')
  if(!mr.sha)gaps.push('缺少最新提交')
  if(project?.id&&mr.project_id&&String(project.id)!==String(mr.project_id))gaps.push('项目规则与 MR 不匹配')
  if(approvals?.sha&&approvals.sha!==mr.sha)gaps.push('批准信息与最新提交不匹配')
  if(typeof allowed!=='boolean')gaps.push('无法确认本人合并权限')
  if(mr.draft||mr.work_in_progress||status==='draft_status'||/^(?:draft:|wip:|\[draft\]|\(draft\))/i.test(mr.title||''))author.push('草稿')
  if(mr.has_conflicts||status==='conflict')author.push('合并冲突')
  if(status==='requested_changes')author.push('要求修改')
  if(status==='need_rebase')author.push('需要变基')
  if(status==='discussions_not_resolved'||mr.blocking_discussions_resolved===false)review.push('讨论未解决')
  const approval=approvals===undefined?mr:approvals
  if(approvals===null)gaps.push('批准信息不可读')
  else if(status==='not_approved'||approval?.approvals_left>0||approval?.approved===false)review.push(mr.reviewers?.length===0?'等待批准，尚未指定审查人':'等待批准')
  else if(approval?.approved!==true&&approval?.approvals_left!==0)gaps.push('缺少批准信息')
  else notes.push('批准条件已满足')
  if(ciUnknown||mr.ciUnknown)gaps.push('检查结果不可读')
  else if(pipe&&!current)gaps.push('流水线与最新提交不匹配')
  else if(!current){
   if(optional)notes.push('无需检查')
   else if(status==='ci_must_pass')author.push('必要检查尚未运行')
   else gaps.push('缺少当前检查结果')
  }else if(current.status==='success')notes.push('检查通过')
  else if(nonBlockingFailure)notes.push('非阻塞失败')
  else if(blockingFailure)author.push('必要检查失败')
  else if(current.status==='skipped'&&project?.allow_merge_on_skipped_pipeline===true)notes.push('允许跳过检查')
  else if(optional&&current.status)notes.push('非必要检查 · '+current.status)
  else if(['running','created','pending','preparing','scheduled','waiting_for_resource'].includes(current.status)&&(required===true||status==='ci_still_running'))checks.push('必要检查执行中')
  else if(required===true&&['skipped','manual','canceled'].includes(current.status))author.push('必要检查未完成')
  else gaps.push('检查状态或项目规则待核实')
  if(['checking','unchecked','preparing','cannot_be_merged_recheck'].includes(status)||!status)gaps.push('GitLab 正在核实合并条件')
  if(status==='ci_still_running'&&!checks.length)checks.push('等待 GitLab 检查结果')
  if(!author.length&&!checks.length&&!review.length&&!(mr.detailed_merge_status?status==='mergeable':status==='can_be_merged'))gaps.push('GitLab 尚未允许合并')
  if(allowed===false)notes.push('本人无合并权限，请联系维护者')
  return result(gaps.length?'unknown':author.length?'author':checks.length?'checks':review.length?'review':allowed?'mine':'maintainer')
 }
 async function loadDecision(mr,user,project){
  const base=`/projects/${mr.project_id||project?.id}`,path=`${base}/merge_requests/${mr.iid}`
  const errors=[]
  const get=async(path,label)=>{try{return await api(path)}catch(e){errors.push(`${label}：${e.message||e}`);return null}}
  const supplied=project&&(!project.id||!mr.project_id||String(project.id)===String(mr.project_id))
  const [detail,approvals,rules]=await Promise.all([get(path,'合并请求'),get(path+'/approvals','批准'),supplied?project:get(base,'项目规则')])
  const fresh=detail||mr
  const decision=mrDecision(fresh,{user,project:rules,approvals,stale:!detail||!rules,ciUnknown:!detail})
  return {...decision,mr:fresh,errors,approvals,project:rules}
 }
 // A related, merged MR is evidence for verification, never evidence of closure.
 async function loadVerification(issues,p,alive=()=>true){
  const open=[...new Map(issues.filter(x=>x.state!=='closed').map(x=>[x.iid,x])).values()]
  const verified=new Set(),unknown=new Set()
  let next=0
  async function worker(){
   while(alive()&&next<open.length){
    const issue=open[next++]
    try{
     const mrs=await all(`/projects/${issue.project_id||p}/issues/${issue.iid}/related_merge_requests`)
     if(mrs.some(x=>x.state==='merged'))verified.add(issue.iid)
     else if(mrs.some(x=>!x.state))unknown.add(issue.iid)
    }catch{unknown.add(issue.iid)}
   }
  }
  await Promise.all(Array.from({length:Math.min(3,open.length)},worker))
  return {verified,unknown}
 }
 Object.assign(pages,{issueRisk,mrDecision,loadDecision,loadVerification})
})();
