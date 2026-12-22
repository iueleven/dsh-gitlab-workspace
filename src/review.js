;(()=>{
const {useState}=React
const row=(...items)=>h('div',{className:'row'},...items), stack=(...items)=>h('div',{className:'stack'},...items)
const muted=text=>h('span',{className:'muted'},text), date=s=>s?new Date(s).toLocaleString():'—'
const names=people=>(people||[]).map(x=>'@'+x.username).join('、')||'未指定'
const box=(cls,...children)=>h('div',{className:'rv-'+cls},...children)
const input=(label,value,set,attrs={})=>h('label',{className:'stack'},label,h('input',{value,onChange:e=>set(e.target.value),...attrs}))
const check=(label,checked,set)=>h('label',{className:'rv-check'},h('input',{type:'checkbox',checked,onChange:e=>set(e.target.checked)}),label)
const select=(label,value,set,options)=>h('label',{className:'stack'},label,h('select',{value,onChange:e=>set(e.target.value)},Object.entries(options).map(([k,v])=>h('option',{key:k,value:k},v))))
const stamp=s=>s&&h('time',{dateTime:s,title:date(s)},new Date(s).toLocaleString('zh-CN',{month:'numeric',day:'numeric',hour:'2-digit',minute:'2-digit',...(new Date(s).getFullYear()===new Date().getFullYear()?{}:{year:'numeric'})}))
const reloadButton=click=>h('button',{className:'gl-icon',type:'button',title:'刷新','aria-label':'刷新',onClick:click},glyph('refresh'))
function toolbar(label,value,set,choices,placeholder,text,type,submit,reload,extra){
 return box('tools',h('form',{role:'search',onSubmit:e=>{e.preventDefault();submit()}},
  h('select',{'aria-label':label,value,onChange:e=>set(e.target.value)},Object.entries(choices).map(([key,name])=>h('option',{key,value:key},name))),
  box('query',h('input',{type:'search','aria-label':placeholder,value:text,placeholder,onChange:e=>type(e.target.value)}),h('button',{type:'submit',className:'gl-icon',title:'搜索','aria-label':'搜索'},glyph('search',17)))),reloadButton(reload),extra)
}
const statuses={opened:'进行中',closed:'已关闭',merged:'已合并',success:'成功',running:'运行中',pending:'等待执行',failed:'失败',canceled:'已取消',skipped:'已跳过',manual:'手动',created:'已创建',scheduled:'已计划',preparing:'准备中',waiting_for_resource:'等待资源',mergeable:'可合并',conflict:'有冲突',not_approved:'待批准',requested_changes:'需修改',discussions_not_resolved:'讨论未解决',ci_still_running:'CI 运行中',ci_must_pass:'需通过 CI',draft_status:'草稿',checking:'检查中'}
const status=s=>badge(statuses[s]||s||'未知',['success','mergeable','merged'].includes(s)?'good':['failed','conflict','canceled'].includes(s)?'bad':'')
const draft=m=>m.draft??m.work_in_progress??/^(draft|wip):/i.test(m.title)
const cleanTitle=t=>t.replace(/^(?:\[draft\]|\(draft\)|draft:|wip:|\[wip\]|\(wip\))\s*/i,'').trim()
const ci=m=>m.head_pipeline||m.pipeline
const readOnly=()=>typeof readOnlyAccount!=='undefined'&&readOnlyAccount
const filters={opened:'进行中',all:'全部',mine:'我创建的',review:'待我审查',draft:'草稿',approval:'等待审批',running:'CI 运行中',failed:'CI 失败',conflict:'有冲突',mergeable:'可合并',merged:'已合并',author:'等待作者',stale:'7 天未更新'}
function matches(m,f){
 const s=m.detailed_merge_status
 switch(f){
 case 'draft':return draft(m)
 case 'approval':return s==='not_approved'||m.approvals_left>0
 case 'running':return ['running','pending','preparing','created','waiting_for_resource'].includes(ci(m)?.status)||s==='ci_still_running'
 case 'failed':return ci(m)?.status==='failed'
 case 'conflict':return m.has_conflicts||s==='conflict'
 case 'mergeable':return s==='mergeable'&&!draft(m)&&!m.has_conflicts
 case 'author':return ['requested_changes','discussions_not_resolved'].includes(s)
 default:return true
 }
}
function mrRow(m,go,p){
 const state=m.state!=='opened'?m.state:draft(m)?'draft_status':m.has_conflicts?'conflict':m.detailed_merge_status||m.state
 return h('button',{type:'button',className:'rv-mr',key:m.id,onClick:()=>go('mr',{p,id:m.iid})},
  avatar(m.author,32),h('span',{className:'rv-subject'},h('strong',null,cleanTitle(m.title)),
  h('span',{className:'rv-meta'},`!${m.iid} · @${m.author.username} · ${m.source_branch} → ${m.target_branch}`)),
  h('span',{className:'rv-reviewers',title:'审查人 '+names(m.reviewers)},m.reviewers?.slice(0,3).map(person=>h('span',{key:person.id},avatar(person,23))),m.reviewers?.length>3&&`+${m.reviewers.length-3}`),
  h('span',{className:'rv-state'},status(state),ci(m)?.status&&state!=='ci_still_running'&&h('small',null,'CI ',statuses[ci(m).status]||ci(m).status)),stamp(m.updated_at))
}
function MRs({route:{p,filter:initial},go,user}){
 const [f,filter]=useState(initial||'opened'),[text,type]=useState(''),[search,find]=useState('')
 const base=`/projects/${p}/merge_requests`
 const list=useFeed(async page=>{
  const query={page,per_page:20,scope:'all',order_by:'updated_at',state:['all','merged','mine'].includes(f)?(f==='mine'?'all':f):'opened'}
  if(f==='mine')query.author_id=user.id
  if(f==='review')query.reviewer_id=user.id
  if(f==='stale')query.updated_before=new Date(Date.now()-604800000).toISOString()
  if(search)query.search=search
  const rows=await api(base,query)
  if(['running','failed','approval'].includes(f)){
    const missing=rows.filter(m=>f==='approval'?m.approvals_left==null&&!matches(m,f):!ci(m)?.status&&!matches(m,f))
    for(let i=0;i<missing.length;i+=4)await Promise.all(missing.slice(i,i+4).map(async m=>{
    const path=base+'/'+m.iid
    try{Object.assign(m,await api(path+(f==='approval'?'/approvals':'')))}catch{m.unavailable=true}
   }))
  }
  return rows
 },[p,f,search,user.id],20)
 return stack(h('h2',{className:'rv-title'},'合并请求'),toolbar('合并请求范围',f,filter,filters,'搜索标题或描述',text,type,()=>find(text.trim()),list.reload),
  f==='author'&&muted('有修改请求或未解决的讨论'),
  loadView(list,rows=>{
   const visible=rows.filter(m=>matches(m,f))
   return stack(rows.some(m=>m.unavailable)&&muted('部分检查不可用，筛选结果可能不完整。'),
    visible.length?box('list',visible.map(m=>mrRow(m,go,p))):!list.hasMore&&!list.moreError&&box('empty','暂无匹配的合并请求'),
    h(FeedEnd,{feed:list}))
  }))
}
function MemberPicker({label,options,ids,change}){
 const [search,type]=useState(''),available=options.filter(x=>!ids.includes(x.id)&&`${x.name} ${x.username}`.toLowerCase().includes(search.trim().toLowerCase()))
 return box('members',h('details',null,h('summary',null,label,muted(ids.length?`已选 ${ids.length} 人`:'未指定')),
  h('input',{type:'search',placeholder:'姓名或用户名','aria-label':'查找'+label,value:search,onChange:e=>type(e.target.value)}),
  box('options',available.length?available.slice(0,40).map(x=>h('button',{type:'button',key:x.id,onClick:()=>{change([...ids,x.id]);type('')}},avatar(x,22),x.name,muted('@'+x.username))):muted('暂无可选成员。'),available.length>40&&muted('输入姓名查找更多成员。'))),
  options.filter(x=>ids.includes(x.id)).map(x=>h('button',{key:x.id,type:'button',title:'移除'+x.name,'aria-label':`从${label}移除 ${x.name}`,onClick:()=>change(ids.filter(id=>id!==x.id))},avatar(x,20),x.name,h('svg',{width:14,height:14,viewBox:'0 0 16 16',stroke:'currentColor','aria-hidden':true},h('path',{d:'M4 4l8 8M12 4l-8 8'})))))
}
// Text describes intent, not GitLab's closing rules. Never create a binding from it.
function issueIntents(text,project){
 const refs=new Map()
 for(const line of text.split('\n')){
  let end=0,closing=false
  for(const match of line.matchAll(/(?:https?:\/\/[^\s/]+\/([\w.\-\/]+?)\/(?:-\/)?issues\/|(?:([\w.-]+(?:\/[\w.-]+)+))?#)([1-9]\d*)\b/gi)){
   const [raw,url,path,num]=match,pre=line.slice(end,match.index)
   if(!end&&pre.match(/[\w/]$/)&&!path&&!url&&!/\b(?:closes|fixes|resolves)$/i.test(pre))continue
   closing=/\b(?:clos(?:e[sd]?|ing)|fix(?:e[sd]|ing)?|resolv(?:e[sd]?|ing)|implement(?:s|ed|ing)?)\s*:?\s*(?:issues?\s*)?$/i.test(pre)||(closing&&/^[\s,、&]*(?:and\s+)?$/i.test(pre))
   end=match.index+raw.length
   const other=url||path,key=other&&other!==project.path_with_namespace?other:'',name=`${key}#${num}`
   const item=refs.get(name)||{name,iid:Number(num),other:key}
   item[closing?'close':'link']=true;refs.set(name,item)
  }
 }
 return [...refs.values()]
}
function intentText(refs){
 return refs.map(x=>`${x.name} · ${x.close?(x.link?'引用与关单指令并存，请核对':'合并后尝试关闭（正文指令）'):'仅引用'}`).join('\n')||'未识别到 Issue 引用'
}
function toggleIntent(text,id,close){
 const line=close?`Closes #${id}`:`#${id}`
 const standalone=new RegExp(`^(?:(?:Refs|Closes) )?#${id}[ \\t]*$`,'im')
 return standalone.test(text)?text.replace(standalone,line):[text,line].filter(Boolean).join('\n\n')
}
async function existingMR(p,v){
 const query={scope:'all',state:'opened',source_branch:v.source_branch,target_branch:v.target_branch}
 const rows=await all(`/projects/${p}/merge_requests`,query)
 if(rows.some(x=>!x.iid||!x.state||!x.source_branch||!x.target_branch||!x.source_project_id||!(x.target_project_id||x.project_id)))throw Error('GitLab 未返回完整的分支和项目，无法排除重复 MR')
 return rows.filter(x=>x.state==='opened'&&x.source_branch===query.source_branch&&x.target_branch===query.target_branch&&String(x.target_project_id??x.project_id)===String(p)&&String(x.source_project_id)===String(p))
}
async function otherMRs(p,id,exclude){
 const rows=await all(`/projects/${p}/issues/${id}/related_merge_requests`)
 return rows.filter(x=>x.state==='opened'&&`${x.project_id||p}:${x.iid}`!==exclude).map(x=>(x.references?.full||`项目 ${x.project_id||p} !${x.iid}`)+' '+x.title).sort().join('、')||'无'
}
function Edit({m={},project,route:{p,issueId,sessionId},go,cancel,done}){
 const base=`/projects/${p}`,editing=!!m.iid
 const [v,set]=useState({title:cleanTitle(m.title||''),source_branch:m.source_branch||'',target_branch:m.target_branch||project.default_branch||'',description:m.description||(!editing&&issueId?`#${issueId}`:''),labels:(m.labels||[]).join(', '),assignee_ids:(m.assignees||[]).map(x=>x.id),reviewer_ids:(m.reviewers||[]).map(x=>x.id),milestone_id:m.milestone?.id||'',draft:draft(m),...(!editing?{remove_source_branch:false}:{})})
 const [notice,report]=useState(null),[busy,lock]=useState(false)
 const change=k=>val=>{if(k.endsWith('_branch'))report(null);set(old=>({...old,[k]:val}))}
 const refs=issueIntents(v.description,project),bound=refs.find(x=>!x.other&&String(x.iid)===String(issueId))
 const attach=!editing&&sessionId&&issueId&&m.source_branch===v.source_branch&&bound
 const branches=useLoad(()=>all(base+'/repository/branches'),[p]),members=useLoad(()=>all(base+'/members/all'),[p]),milestones=useLoad(()=>all(base+'/milestones',{state:'active'}),[p])
 const options=[...new Map([...(members.data||[]),...(m.assignees||[]),...(m.reviewers||[])].map(x=>[x.id,x])).values()]
 const people=(label,k)=>h(MemberPicker,{label,options,ids:v[k],change:change(k)})
 async function checkExisting(after=false){
  const found=await existingMR(p,v)
  if(found.length){report({message:'已有相同源分支和目标分支的开放 MR，未重复创建。',found});return true}
  report(after?{message:'创建结果待核对，尚未查到开放 MR。请先核对 GitLab 原记录，再重试。'}:null);return false
 }
 async function save(){
  if(busy||readOnly())return
  lock(true)
  try{
   if(!editing&&await checkExisting())return
   await submit()
  }catch(err){report({message:`${editing?'更新失败':'核对失败，草稿已保留'}：${err.message}`})}finally{lock(false)}
 }
 async function submit(){
  const {draft:asDraft,...body}=v
  body.title=(asDraft?'Draft: ':'')+cleanTitle(v.title)
  if(editing)delete body.source_branch
  for(const key of ['assignee_ids','reviewer_ids'])if(!body[key].length){if(editing)body[key]=[0];else delete body[key]}
  if(!body.milestone_id&&!editing)delete body.milestone_id
  else body.milestone_id=Number(body.milestone_id)
  const related=[]
  for(const ref of refs){
   const other=ref.other?'跨项目，请核对原记录':await otherMRs(p,ref.iid,`${p}:${m.iid}`).catch(()=>'读取失败，请核对原记录')
   related.push(`${ref.name} 其他开放 MR：${other}`)
  }
  const reviewers=v.reviewer_ids.map(id=>options.find(x=>x.id===id)?.name||`用户 ${id}`).join('、')||'未指定'
  const detail=[`${project.path_with_namespace||p} · ${body.title}`,`${v.source_branch} → ${v.target_branch}`,`审查人：${reviewers}`,intentText(refs),...related,
   '关单还取决于提交消息、目标分支和 GitLab 设置。',(editing?m.should_remove_source_branch||m.force_remove_source_branch:body.remove_source_branch)?'合并后删除源分支':'合并后保留源分支',attach&&`关联 #${issueId} 的开发会话 ${sessionId}`]
  if(!await confirmAction(editing?`更新 !${m.iid}？`:'创建合并请求？',detail.filter(Boolean).join('\n'),editing?'确认更新':'确认创建'))return
  if(!editing&&await checkExisting())return
  let result
  try{result=await api(base+'/merge_requests'+(editing?'/'+m.iid:''),{},editing?'PUT':'POST',body);if(!editing&&!result?.iid)throw Error('未返回 MR 编号')}
  catch(err){if(editing)throw err;report({message:'创建结果待核对，正在读取开放 MR…'});if(!await checkExisting(true))report({message:`${err.message}。尚未查到开放 MR，请先核对 GitLab 原记录。`});return}
  if(editing)return done()
  if(attach)try{await rpc('dev.attachMR',{p,id:issueId,sessionId,branch:result.source_branch,mr:result.iid})}catch{notify('合并请求已创建，未能关联本地会话。')}
  go('mr',{p,id:result.iid})
 }
 const sameBranch=v.source_branch&&v.source_branch===v.target_branch&&(!editing||m.source_project_id===m.target_project_id)
 return box('form',h('h2',null,editing?`编辑合并请求 !${m.iid}`:'新建合并请求'),
  h('fieldset',{className:'rv-draft',disabled:busy},box('pair',input('源分支',v.source_branch,change('source_branch'),{list:'glw-branches',disabled:editing,placeholder:'选择要合并的分支'}),input('目标分支',v.target_branch,change('target_branch'),{list:'glw-branches'})),
  sameBranch&&h('small',{className:'error'},'源分支和目标分支不能相同。'),
  h('datalist',{id:'glw-branches'},branches.data?.map(b=>h('option',{key:b.name,value:b.name}))),
  input('标题',v.title,change('title'),{placeholder:'概括本次变更'}),
  !editing&&issueId&&row(...[false,true].map(close=>h('button',{key:String(close),type:'button','aria-pressed':!!bound&&!!bound.close===close&&!!bound.link!==close,onClick:()=>change('description')(toggleIntent(v.description,issueId,close))},`${close?'合并后尝试关闭':'仅引用'} #${issueId}`))),
  h(RichEditor,{value:v.description,onChange:change('description'),label:'描述',project,issueProject:p}),
  refs.length>0&&box('impact',intentText(refs)),
  box('pair',people('负责人','assignee_ids'),people('审查人','reviewer_ids')),
  box('pair',input('标签',v.labels,change('labels'),{placeholder:'用逗号分隔'}),
   select('里程碑',v.milestone_id,change('milestone_id'),{'':'无',...Object.fromEntries([...(milestones.data||[]),...(m.milestone?[m.milestone]:[])].map(x=>[x.id,x.title]))})),
  [branches,members,milestones].map((r,i)=>r.error&&h('div',{key:i,className:'error'},r.error,btn('重试',r.reload))),
  notice&&h('div',{className:'rv-impact',role:'status'},notice.message,notice.found?.map(x=>btn(`继续 !${x.iid}`,()=>go('mr',{p,id:x.iid}),'primary'))),
  box('footer',!editing&&check('合并后删除源分支',v.remove_source_branch,change('remove_source_branch')),check('标记为草稿',v.draft,change('draft')),btn('取消',cancel),btn(editing?'保存修改':notice?'重新核对':'创建合并请求',save,notice?.found?'':'primary',readOnly()||busy||!cleanTitle(v.title)||!v.source_branch||!v.target_branch||!!sameBranch))))
}
function lines(diff){
 let old,next
 return diff.split('\n').map(text=>{
  const header=/^@@ -(\d+)(?:,\d+)? \+(\d+)(?:,\d+)? @@/.exec(text)
  if(header){old=+header[1];next=+header[2];return {text}}
  const pos={}
  if(old!==undefined){if(/^[- ]/.test(text))pos.old_line=old++;if(/^[+ ]/.test(text))pos.new_line=next++}
  return {text,pos:Object.keys(pos).length?pos:null}
 })
}
function Comment({submit,label='发表评论',project}){
 const [text,set]=useState('')
 return box('comment',h(RichEditor,{value:text,onChange:set,label:label==='发表评论'?'评论':'回复内容',project}),btn(label,async()=>{if(await submit(text))set('')},'primary',!text.trim()))
}
function Diffs({base,m,write,project}){
 const files=useLoad(()=>all(base+'/diffs'),[base,m.sha]),[file,pick]=useState(null),[selected,choose]=useState(null)
 const refs=m.diff_refs,ready=refs?.base_sha&&refs.start_sha&&refs.head_sha
 return loadView(files,data=>{
  const f=data.find(x=>x.new_path===file)||data[0]
  if(!f)return muted('没有文件变更。')
  return stack(select('变更文件',f.new_path,v=>{pick(v);choose(null)},Object.fromEntries(data.map(x=>[x.new_path,x.new_path]))),
   f.renamed_file&&muted(f.old_path+' → '+f.new_path),!ready&&muted('GitLab 尚未提供版本信息，暂不能行评。'),
   !f.diff?muted('二进制、折叠或超出 GitLab 展示限制的文件。'):h('div',{className:'scroll',style:{overflow:'auto',maxHeight:'58vh'}},lines(f.diff).map(({text,pos},i)=>h('div',{key:i,style:{whiteSpace:'pre',fontFamily:'monospace',width:'max-content',minWidth:'100%',background:selected===i?'var(--soft)':text.startsWith('+')?'#12a4651a':text.startsWith('-')?'#df34451a':undefined}},
    pos?h('button',{type:'button',className:'link',disabled:!ready,'aria-label':`评论第 ${pos.new_line||pos.old_line} 行`,onClick:()=>choose(i)},`${String(pos.old_line||'').padStart(5)} ${String(pos.new_line||'').padStart(5)}`):'            ',text))),
   selected!=null&&stack(h('code',null,lines(f.diff)[selected].text),row(btn('取消行评',()=>choose(null),'link')),h(Comment,{project,key:selected,label:'发表行评',submit:body=>write('发表行评','/discussions','POST',{body,position:{...refs,position_type:'text',old_path:f.old_path,new_path:f.new_path,...lines(f.diff)[selected].pos}})})))
 })
}
function Discussions({base,write,project}){
 const result=useDiscussions(base)
 return stack(h(Comment,{project,submit:body=>write('发表评论','/notes','POST',{body})}),loadView(result,ds=>ds.length?box('threads',ds.map(d=>{
  const path='/discussions/'+enc(d.id),thread=d.notes.find(n=>n.resolvable)
  return h('article',{key:d.id},d.notes.map(n=>h('div',{key:n.id,className:n.system?'rv-note rv-system':'rv-note'},avatar(n.author,n.system?22:30),
   box('body',row(h('strong',null,n.author?.name||n.author?.username||'未知用户'),stamp(n.created_at),n.position&&h('code',null,`${n.position.new_path}:${n.position.new_line||n.position.old_line}`)),md(n.body,project),
    !n.system&&h(NoteReply,{base,thread:d,note:n,project,append:result.append})))),
   thread&&box('thread-actions',badge(thread.resolved?'已解决':'未解决',thread.resolved?'good':'warn'),btn(thread.resolved?'重新打开讨论':'解决讨论',()=>write(thread.resolved?'重新打开讨论':'解决讨论',path,'PUT',{resolved:!thread.resolved}),'link')),
    )
 })):muted('暂无讨论。')))
}
function Related({base,go,p,tab,m}){
 const result=useLoad(()=>all(base+'/'+tab),[base,tab,m.sha])
 if(tab==='pipelines')return loadView(result,rows=>{
  const current=ci(m)?.sha===m.sha&&m.sha?ci(m):null,history=rows.filter(x=>x.id!==current?.id)
  return stack(h('strong',null,'当前提交'),current?pipelineRow(current,go,p):muted('尚未核实当前提交的流水线。'),
   h('details',null,h('summary',null,`历史流水线 ${history.length} 条 · 失败 ${history.filter(x=>x.status==='failed').length} 条`),...history.map(x=>pipelineRow(x,go,p))))
 })
 return loadView(result,rows=>rows.length?stack(...rows.map(x=>tab==='commits'?btn(`${x.short_id} ${x.title}`,()=>go('commits',{p:m.source_project_id||p,sha:x.id,ref:m.source_branch}),'link'):btn(`${issueName(x,p)} ${x.title}`,()=>go('issue',{p:x.project_id||p,id:x.iid}),'link'))):muted('暂无关联记录。'))
}
const issueKey=(x,p)=>`${x.project_id||p}:${x.iid}`
const issueName=(x,p)=>x.references?.full||`${String(x.project_id||p)===String(p)?'':'项目 '+x.project_id+' '}#${x.iid}`
async function snapshot({route:{p,id},user,project},action,remove){
 if(typeof resetReads==='function')resetReads()
 const base=`/projects/${p}/merge_requests/${id}`
 const [m,a,closing,related,rules]=await Promise.all([api(base),api(base+'/approvals'),all(base+'/closes_issues'),all(base+'/related_issues').catch(()=>null),api(`/projects/${p}`)])
 const decision=pages.mrDecision(m,{project:rules,approvals:a,user})
 const issues=new Map(),refs=issueIntents(m.description||'',project)
 for(const ref of refs)if(!ref.other)issues.set(`${p}:${ref.iid}`,{iid:ref.iid,project_id:p})
 for(const x of [...related||[],...closing])issues.set(issueKey(x,p),x)
 const closingKeys=new Set(closing.map(x=>issueKey(x,p)))
 const effects=[]
 for(const [key,x] of issues){
  const others=await otherMRs(x.project_id||p,x.iid,`${p}:${id}`).catch(()=>'待核实，请看原记录')
  effects.push(`${issueName(x,p)} · ${closingKeys.has(key)?'预计关闭':'未列入关单清单'} · 其他开放 MR：${others}`)
 }
 const mine=a.approved_by?.some(x=>x.user.id===user.id)
 const allowed=m.state==='opened'&&!!m.sha&&(action==='merge'?decision.canMerge&&!draft(m)&&(!m.force_remove_source_branch||remove):action==='approve'?!mine&&a.user_can_approve!==false:mine)
 const detail=[`${project.path_with_namespace||p} · ${m.title}`,`${m.source_branch} → ${m.target_branch}`,`最新提交：${m.sha}`,
  `批准人：${a.approved_by?.length?names(a.approved_by.map(x=>x.user)):'暂无'} · ${decision.reasons.join('、')}`,
  `GitLab 预计关闭 ${closingKeys.size} 条 Issue`,...effects.sort(),refs.length&&intentText(refs),!related&&'关联清单读取失败，请核对 GitLab 原记录。',
  action!=='merge'?'仅更改批准，不执行合并或删除分支。':remove?'合并后删除源分支':'合并后保留源分支'].filter(Boolean).join('\n')
 return {m,issues,allowed,detail,signature:JSON.stringify([detail,m.description,m.force_remove_source_branch,m.should_remove_source_branch,decision.current?.id,decision.current?.status,a.approvals_left])}
}
async function readOutcome({route:{p,id},user},action,before){
 const base=`/projects/${p}/merge_requests/${id}`
 if(action!=='merge'){
  const a=await api(base+'/approvals')
  if(!Array.isArray(a.approved_by))throw Error('未取得批准人清单')
  return `!${id} · ${a.approved_by.some(x=>x.user.id===user.id)?'我已批准':'我未批准'}`
 }
 const m=await api(base),lines=[`!${id} ${m.state==='opened'?'仍开放':statuses[m.state]||'结果待核对'}`],milestones=new Map()
 const track=(p,x)=>{if(x?.id)milestones.set(`${p}:${x.id}`,{p,...x})}
 track(p,before.m.milestone);track(p,m.milestone)
 for(const x of before.issues.values()){
  const owner=x.project_id||p,name=issueName(x,p)
  track(owner,x.milestone)
  try{
   const issue=await api(`/projects/${owner}/issues/${x.iid}`)
   track(owner,issue.milestone)
   const others=issue.state==='opened'?await otherMRs(owner,x.iid,`${p}:${id}`).catch(()=>'待核实'):null
   lines.push(`${name} ${issue.state==='opened'?'仍开放':issue.state==='closed'?'已关闭':'待核实'}${others&&others!=='无'?` · 待处理 MR：${others}`:''}`)
  }catch{lines.push(`${name} 状态待核实`)}
 }
 for(const x of milestones.values()){
  const path=`/projects/${x.p}/milestones/${x.id}`
  try{
   const [version,list]=await Promise.all([api(path),all(path+'/issues')])
   lines.push(`${version.title} · ${list.length?`${list.filter(i=>i.state==='closed').length}/${list.length} 条可见 Issue 已关闭`:'尚未排入议题'}`)
  }catch{lines.push(`${x.title} 进度待核实`)}
 }
 return lines.join('\n')
}
function Detail(props){
 const {route:{p,id},go,ask,user}=props,base=`/projects/${p}/merge_requests/${id}`
 const result=useLoad(()=>api(base),[base]),approvals=useLoad(()=>api(base+'/approvals'),[base])
 const [edit,toggle]=useState(false),[tab,pick]=useState('discussions'),[override,set]=useState(null)
 const [busy,lock]=useState(''),[notice,report]=useState(null),catalog=pages.useLabels?.(p)
 function reload(){result.reload();approvals.reload();toggle(false);set(null)}
 async function verify(action,before,error){
  lock('核对结果')
  try{
   const outcome=await readOutcome(props,action,before)
   report({text:[error&&`请求未确认：${error.message}`,outcome].filter(Boolean).join('\n'),retry:outcome.includes('待核实')||outcome.includes('仍开放')?()=>verify(action,before):null})
   reload()
  }catch(e){report({text:`!${id} 结果待核对：${e.message}`,pending:true,retry:()=>verify(action,before)})}
  finally{lock('')}
 }
 async function decide(action,remove){
  if(busy||notice?.pending||readOnly())return
  const merge=action==='merge',verb=merge?'合并':action==='approve'?'批准':'撤销批准'
  const changed=()=>{report({text:'发现新提交，本次确认已失效。请重新审查文件变更。',changed:true});reload()}
  lock('核对中')
  try{
   const before=await snapshot(props,action,remove)
   if(before.m.sha!==result.data.sha)return changed()
   if(!before.allowed||before.m.target_branch!==result.data.target_branch||before.m.should_remove_source_branch!==result.data.should_remove_source_branch){report({text:'权限、目标或检查已变化，请重新核对。'});reload();return}
   if(!await confirmAction(`${verb} !${id}${merge?' 到 '+before.m.target_branch:''}？`,before.detail,`确认${verb} !${id}`))return
   const fresh=await snapshot(props,action,remove)
   if(before.m.sha!==fresh.m.sha)return changed()
   if(!fresh.allowed||before.signature!==fresh.signature){report({text:'合并条件或关联影响已变化，请重新确认。'});reload();return}
   lock('正在'+verb)
   let error
   try{await api(`${base}/${action}`,{},merge?'PUT':'POST',merge?{sha:fresh.m.sha,should_remove_source_branch:remove}:action==='approve'?{sha:fresh.m.sha}:{})}
   catch(e){error=e;report({text:'结果待核对，正在读取 GitLab…'})}
   await verify(action,before,error)
  }catch(e){report({text:`核对失败，未提交：${e.message}。请核对 GitLab 原记录。`,retry:()=>decide(action,remove)})}
  finally{lock('')}
 }
 async function write(label,path,method,body){
   if(busy||notice?.pending)return false
  if(!await confirmAction(`确定${label}？\n!${id} ${result.data.title}`))return false
  await api(base+path,{},method,body);reload();notify(label+'已提交');return true
 }
 return loadView(result,m=>{
  if(edit)return h(Edit,{...props,m,cancel:()=>toggle(false),done:reload})
  const remove=override??(m.should_remove_source_branch===true||m.force_remove_source_branch===true)
  const open=m.state==='opened',allowed=m.user?.can_merge,checkState=m.detailed_merge_status||m.merge_status
   const approved=approvals.data?.approved_by?.map(a=>a.user)||[],mine=approved.some(x=>x.id===user.id)
    const decision=pages.mrDecision(m,{project:props.project,approvals:approvals.data||null,user,stale:!!(result.loading||result.error||approvals.loading||approvals.error)}),disabled=!!busy||!!notice?.pending||readOnly()
   const mergeLabel=`合并 !${id} 到 ${m.target_branch}`
  const tabs={discussions:'讨论',diffs:'文件变更',commits:'提交',closes_issues:'将关闭的 Issue',pipelines:'流水线'}
  const people=(label,users)=>row(muted(label),...(users?.length?users.map(x=>row(avatar(x,20),x.name||x.username)):['未指定']))
  return box('detail',box('head',h('h2',null,cleanTitle(m.title),h('small',null,` !${id}`)),status(open&&draft(m)?'draft_status':m.state),
    row(h(pages.PlanButton,{p,id,page:'mr',title:m.title,path:m.references?.full}),btn('AI 审查',()=>ask('请按需读取变更，给出文件、行号、依据及测试建议。',{mr:id})),btn('编辑',()=>toggle(true),'',disabled),reloadButton(()=>{if(!busy&&!notice?.pending){report(null);reload()}}),
     m.state!=='merged'&&h('details',{className:'rv-more'},h('summary',null,'更多'),box('menu',open&&btn(draft(m)?'标记为准备就绪':'转为草稿',()=>write('更改草稿状态','','PUT',{title:(draft(m)?'':'Draft: ')+cleanTitle(m.title)}),'',disabled),btn(open?'关闭':'重新打开',()=>write(open?'关闭':'重新打开','','PUT',{state_event:open?'close':'reopen'}),open?'danger':'',disabled))))),
   row(avatar(m.author,24),m.author.name||m.author.username,stamp(m.updated_at),h('code',null,`${m.source_branch} → ${m.target_branch}`)),
    box('participants',people('负责人',m.assignees),people('审查人',m.reviewers),m.milestone&&btn(m.milestone.title,()=>go('milestone',{p,id:m.milestone.id}),'link'),h(pages.Labels,{items:m.labels||[],index:catalog?.index})),
   m.description&&md(m.description,props.project),
    notice&&h('div',{role:'status',className:'rv-impact'},notice.text,notice.changed&&btn('查看新增变更',()=>pick('diffs'),'link'),notice.retry&&btn('重新核对',notice.retry,'',!!busy),/^https?:\/\//.test(m.web_url)&&h('a',{href:m.web_url,target:'_blank',rel:'noopener noreferrer'},'查看 GitLab 原记录')),
    box('checks',decision.current&&tab!=='pipelines'&&pipelineRow(decision.current,go,p),
    open&&row('合并检查',status(m.has_conflicts?'conflict':checkState),'我的合并权限',badge(allowed==null?'GitLab 未返回':allowed?'允许':'无权限',allowed?'good':'')),
     open&&row(badge(decision.label,decision.canMerge?'good':'warn'),muted(decision.reasons.join(' · '))),
     loadView(approvals,a=>row('批准人 '+(approved.length?names(approved):'暂无'),open&&a.approvals_left!=null&&muted(`还需 ${a.approvals_left} 票`),open&&btn(`${mine?'撤销批准':'批准'} !${id}`,()=>decide(mine?'unapprove':'approve',remove),'',disabled||!m.sha||!mine&&a.user_can_approve===false))),
     open&&row(disabled?muted(busy||(readOnly()?'只读授权':'结果待核对')):m.force_remove_source_branch?muted('项目要求合并后删除源分支'):check('合并后删除源分支',remove,set),btn(busy==='正在合并'?busy:mergeLabel,()=>decide('merge',remove),'primary rv-merge',disabled||draft(m)||!decision.canMerge))),
   h('nav',{className:'rv-tabs','aria-label':'合并请求内容'},Object.entries(tabs).map(([k,v])=>h('button',{type:'button',key:k,'aria-pressed':tab===k,onClick:()=>pick(k)},v))),
   tab==='discussions'?h(Discussions,{base,write,project:props.project}):tab==='diffs'?h(Diffs,{base,m,write,project:props.project}):h(Related,{key:tab,base,tab,p,go,m}))
 })
}
function duration(x){
 const seconds=x.duration??(x.started_at?(Date.parse(x.finished_at||new Date().toISOString())-Date.parse(x.started_at))/1000:null)
 if(seconds==null||!Number.isFinite(seconds)||seconds<0)return '暂无耗时'
 return (seconds>=60?`${Math.floor(seconds/60)} 分 `:'')+`${Math.floor(seconds%60)} 秒`
}
function RunDuration({run,p}){
 const [detail,update]=useState(null)
 return run.duration===undefined&&!run.started_at&&!detail
  ?btn('查看耗时',async()=>update(await api(`/projects/${p}/pipelines/${run.id}`)),'link')
  :muted(duration(detail||run))
}
function runLookup(p){
 const cache=new Map()
 function fetchOnce(path,single=false){
   if(!cache.has(path))cache.set(path,Promise.resolve().then(()=>single?api(path):all(path)).catch(()=>null))
   return cache.get(path)
 }
 return async x=>{
   const project=x.project_id||p,root='/projects/'+project
   const detail=x.user||x.expanded?x:await fetchOnce(root+'/pipelines/'+x.id,true)
   const run={...x,...detail},ref=run.ref||'',id=ref.match(/^refs\/merge-requests\/(\d+)\//)?.[1]
   let partial=!run.user,requests=[]
   if(id){
     const m=await fetchOnce(root+'/merge_requests/'+id,true)
     if(m)requests=[m];else partial=true
   }
   if(!requests.length&&run.sha){
     const matches=await fetchOnce(root+'/repository/commits/'+encodeURIComponent(run.sha)+'/merge_requests')
     if(!matches)partial=true
     requests=(matches||[]).filter(m=>!id||String(m.iid)===id&&String(m.project_id||project)===String(project))
   }
   const tickets=new Map()
   for(const m of requests){
     const owner=m.project_id||project,base=`/projects/${owner}/merge_requests/${m.iid}/`
     const groups=await Promise.all(['related_issues','closes_issues'].map(k=>fetchOnce(base+k)))
     if(groups.some(g=>!g))partial=true
     for(const issue of groups.flatMap(g=>g||[])){
       const target=issue.project_id||owner
       tickets.set(target+':'+issue.iid,{...issue,project_id:target})
     }
   }
   return {...run,requests,tickets:[...tickets.values()],partial,branch:id?requests[0]?.source_branch||`MR !${id}`:ref}
 }
}
function runMatches(x,q){
 const contains=(text,value)=>!value||String(text||'').toLowerCase().includes(value.toLowerCase())
 const person=u=>u&&contains([u.name,u.username].filter(Boolean).join(' '),q.person.replace(/^@/,''))
 return (!q.person||person(x.user)||x.requests.some(m=>person(m.author)))&&
  (!q.branch||[x.branch,x.ref,...x.requests.flatMap(m=>[m.source_branch,m.target_branch])].some(b=>contains(b,q.branch)))&&
  (!q.issue||x.tickets.some(i=>/^#?\d+$/.test(q.issue)?String(i.iid)===q.issue.replace(/^#/,''):contains(i.title,q.issue)))
}
function RunReference({label,description,open}){
 const [tip,show]=useState(null)
 function reveal(e){
  const rect=e.currentTarget.getBoundingClientRect(),width=Math.min(300,innerWidth-24)
  const above=rect.top>innerHeight/2
  show({width,left:Math.max(12,Math.min(rect.left,innerWidth-width-12)),...(above?{bottom:innerHeight-rect.top+5}:{top:rect.bottom+5})})
 }
 React.useEffect(()=>{
  if(!tip)return
  const hide=()=>show(null)
  window.addEventListener('scroll',hide,true);window.addEventListener('resize',hide)
  return ()=>{window.removeEventListener('scroll',hide,true);window.removeEventListener('resize',hide)}
 },[tip])
 return h('span',{className:'rv-ref-wrap'},h('button',{type:'button',className:'link rv-ref','aria-label':label+' '+description,onMouseEnter:reveal,onFocus:reveal,onBlur:()=>show(null),onMouseLeave:()=>show(null),onKeyDown:e=>{if(e.key==='Escape'&&tip){e.stopPropagation();show(null)}},onClick:()=>{show(null);open()}},label),tip&&h('span',{className:'rv-ref-tip',style:tip,'aria-hidden':true},description))
}
function runFace(user){
 if(!user)return null
 const name=[user.name,user.username&&'@'+user.username].filter(Boolean).join(' ')||'未知用户'
 return h('span',{className:'rv-person',title:name,'aria-label':name,role:'img',style:{display:'inline-flex'}},avatar(user,22))
}
function runLinks(x,go,p,compact=false){
 const who=u=>u?.name||u?.username||'未知'
 return h('div',{className:'rv-context'},
  !compact&&h('strong',null,x.branch||'分支未知'),
  runFace(x.user),
  ...x.requests.map(m=>h('span',{key:`mr:${m.project_id}:${m.iid}`,className:'rv-relation'},
   h(RunReference,{label:compact?'!'+m.iid:`!${m.iid} ${m.title}`,description:[m.references?.full,m.title,'MR 作者 '+who(m.author),[m.source_branch,m.target_branch].filter(Boolean).join(' → ')].filter(Boolean).join(' · '),open:()=>go('mr',{p:m.project_id||p,id:m.iid})}),
   (!compact||!m.author?.id||m.author.id!==x.user?.id)&&h('span',null,'MR 作者 '+who(m.author)),
   !compact&&h('span',null,[m.source_branch,m.target_branch].filter(Boolean).join(' → ')))),
  ...x.tickets.map(i=>h(RunReference,{key:`issue:${i.project_id}:${i.iid}`,label:'#'+i.iid,description:[i.references?.full||`项目 ${i.project_id||p} #${i.iid}`,i.title,i.state==='closed'?'已关闭':i.state==='opened'?'开放中':''].filter(Boolean).join(' · '),open:()=>go('issue',{p:i.project_id||p,id:i.iid})})),
  x.partial&&h('span',{title:'部分关联信息不可用','aria-label':'部分关联信息不可用'},'…'))
}
function RunContext({run,p,go}){
 const result=useLoad(()=>runLookup(p)({...run,expanded:true}),[p,run])
 return loadView(result,x=>runLinks(x,go,p))
}
function pipelineRow(x,go,p){
 const project=x.project_id||p,branch=x.branch||x.ref?.replace(/^refs\/merge-requests\/(\d+)\/.*$/,'MR !$1')||'分支未知'
 const target=x.requests?.find(m=>m.source_branch===branch)?.target_branch
 const title=[x.name,branch+(target?' → '+target:'')].filter(Boolean).join(' · ')
 return h('article',{key:x.id,className:'rv-pipeline-line'},
  h('div',{className:'rv-result'},status(x.status)),
  h('div',{className:'rv-run-main'},
   h('button',{type:'button',className:'rv-run-title',title,onClick:()=>go('pipeline',{p:project,id:x.id})},h('span',null,'#'+x.id),h('strong',null,title)),
   h('div',{className:'rv-run-sub'},x.requests?runLinks(x,go,project,true):runFace(x.user),x.sha&&btn(x.sha.slice(0,8),()=>go('commits',{p:project,ref:x.ref,sha:x.sha}),'link rv-hash'))),
  h('div',{className:'rv-run-time'},stamp(x.created_at),h(RunDuration,{run:x,p:project})))
}
function RunList({rows,feed,p,go,query}){
 const [details,put]=useState(new Map()),lookup=React.useMemo(()=>runLookup(p),[p])
 React.useEffect(()=>{
   let live=true,index=0
   const missing=rows.filter(x=>!details.has(x.id))
   async function worker(){
     while(live&&index<missing.length){
       const x=missing[index++],data=await lookup(x)
       if(live)put(old=>new Map(old).set(x.id,data))
     }
   }
   for(let i=0;i<3;i++)worker()
   return ()=>{live=false}
 },[rows,lookup])
 const filtering=query.person||query.issue||query.branch
 const visible=rows.map(x=>details.get(x.id)||x).filter(x=>!filtering||x.requests&&runMatches(x,query))
 const pending=details.size<rows.length
 return stack(visible.length?box('list',visible.map(x=>pipelineRow(x,go,p))):!pending&&!feed.hasMore&&!feed.moreError&&box('empty','暂无匹配的流水线'),
   pending&&muted(`正在补充流水线信息 ${details.size}/${rows.length}`),
   filtering&&rows.some(x=>details.get(x.id)?.partial)&&muted('部分信息不可用，筛选结果可能不完整。'),
   !pending&&h(FeedEnd,{feed}))
}
function Pipelines({route:{p,days,status:initial,ref},project,go}){
 const [state,filter]=useState(initial||''),[branch,type]=useState(ref||''),[search,find]=useState(ref||'')
 const [person,changePerson]=useState(''),[issue,changeIssue]=useState(''),[query,apply]=useState({branch:'',person:'',issue:''})
 const base=`/projects/${p}`
 const list=useFeed(page=>api(base+'/pipelines',{page,per_page:20,...(days?{updated_after:new Date(Date.now()-days*86400000).toISOString()}:{}),...(state?{status:state}:{}),...(search?{ref:search}:{})}),[p,state,search,days],20)
 async function trigger(){
  const ref=branch.trim()||project.default_branch
  if(!await confirmAction(`在 ${project.path_with_namespace} 的 ${ref} 上运行流水线？`))return
  const pipeline=await api(base+'/pipeline',{},'POST',{ref});go('pipeline',{p,id:pipeline.id})
 }
 return stack(h('h2',{className:'rv-title'},'流水线'),toolbar('流水线状态',state,filter,{'':'全部状态',running:'运行中',pending:'等待执行',success:'成功',failed:'失败',canceled:'已取消',manual:'手动',skipped:'已跳过'},
  '分支或标签',branch,type,()=>{find('');apply({branch:branch.trim(),person:person.trim(),issue:issue.trim()})},list.reload,btn('运行流水线',trigger,'primary',!branch.trim()&&!project.default_branch)),
  h('form',{className:'row',onSubmit:e=>{e.preventDefault();find('');apply({branch:branch.trim(),person:person.trim(),issue:issue.trim()})}},
   h('input',{type:'search','aria-label':'流水线用户或 MR 作者',placeholder:'流水线用户或 MR 作者',value:person,onChange:e=>changePerson(e.target.value)}),
   h('input',{type:'search','aria-label':'Issue 编号或标题',placeholder:'Issue 编号或标题',value:issue,onChange:e=>changeIssue(e.target.value)}),
   h('button',{type:'submit'},'组合筛选'),h('button',{type:'button',className:'link',onClick:()=>{type('');find('');filter('');changePerson('');changeIssue('');apply({branch:'',person:'',issue:''})}},'重置')),
  days&&muted(`近 ${days} 天更新`),
  loadView(list,rows=>h(RunList,{rows,feed:list,p,go,query})))
}
function Trace({job,p,ask}){
 const trace=useLoad(()=>api(`/projects/${p}/jobs/${job.id}/trace`),[p,job.id])
 return loadView(trace,data=>{
  const text=String(data||'').replace(/\x1b\[[0-9;?]*[a-zA-Z]/g,'')
  return stack(row(btn('刷新日志',trace.reload),btn('分析此任务',async()=>{
    if(await confirmAction('将任务编号发送到当前 AI 会话？AI 可按需读取任务日志，请先检查敏感信息。'))return ask('请按需读取任务日志，分析原因并给出复现与修复步骤。',{job:job.id})
  })),h('pre',{style:{overflow:'auto',maxHeight:'52vh',whiteSpace:'pre-wrap',overflowWrap:'anywhere'}},text||'暂无任务日志。'))
 })
}
const active=x=>['created','waiting_for_resource','preparing','running','pending','scheduled'].includes(x.status)
function Pipeline({route:{p,id},go,ask}){
 const root=`/projects/${p}`,base=root+'/pipelines/'+id
 const result=useLoad(()=>api(base),[base]),jobs=useLoad(()=>all(base+'/jobs'),[base]),[log,show]=useState(null)
 function reload(){result.reload();jobs.reload();show(null)}
 function actions(x,job=false){
  async function run(action,label){
   if(!await confirmAction(`${label}${job?'任务':'流水线'} #${x.id} ${job?x.name:x.ref}？`))return
   await api((job?root+'/jobs/'+x.id:base)+'/'+action,{},'POST');reload();notify('操作已提交')
  }
  return row(['failed','canceled'].includes(x.status)&&btn('重试',()=>run('retry','重试')),active(x)&&btn('取消',()=>run('cancel','取消'),'danger'),job&&x.status==='manual'&&btn('执行',()=>run('play','执行')))
 }
 return loadView(result,x=>{
  const context={pipeline:x.id}
  return box('detail',box('head',h('h2',null,`流水线 #${id}`),status(x.status),muted(duration(x)),row(actions(x),reloadButton(reload))),
   row(stamp(x.created_at),x.sha&&btn(`提交 ${x.sha.slice(0,8)}`,()=>go('commits',{p,sha:x.sha,ref:x.ref}),'link')),
   x.yaml_errors&&h('div',{className:'error'},String(x.yaml_errors)),
    h(RunContext,{run:x,p,go}),
   (x.status==='failed'||jobs.data?.some(j=>j.status==='failed'))&&row(btn('AI 分析失败原因',()=>ask('检查失败任务及日志，定位根因并列出修复建议。',context)),btn('在当前会话修复',()=>ask('请核对流水线、分支和工作区，检查失败日志，修复代码并运行相关测试。提交或推送前请先确认。',context),'primary')),
   loadView(jobs,rows=>{
    const groups=new Map()
    for(const j of [...rows].sort((a,b)=>a.id-b.id)){if(!groups.has(j.stage))groups.set(j.stage,[]);groups.get(j.stage).push(j)}
    return rows.length?stack(...[...groups].map(([stage,items])=>box('stage',h('h3',null,stage,h('small',null,`  ${items.length} 项任务`)),...items.map(j=>box('job',
     row(status(j.status),h('strong',null,j.name),muted(`#${j.id} · ${duration(j)}`),j.failure_reason&&badge(j.failure_reason,'bad'),j.allow_failure&&muted('允许失败'),box('job-actions',actions(j,true),btn(log===j.id?'收起日志':'查看日志',()=>show(log===j.id?null:j.id),'link'))),
     log===j.id&&h(Trace,{key:j.id,p,job:j,ask})))))):muted('此流水线暂无任务。')
   }))
 })
}
pages.pipelines=Pipelines
pages.pipeline=Pipeline
pages.mrs=MRs
pages.mr=props=>props.route.id==='new'?h(Edit,{...props,key:[props.route.p,props.route.issueId,props.route.draft?.source_branch].join(':'),m:props.route.draft,cancel:()=>props.go('mrs',{p:props.route.p})}):h(Detail,{...props,key:props.route.p+':'+props.route.id})
})();
