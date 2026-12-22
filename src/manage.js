;(()=>{
 const {useState,useEffect}=React
 const sources={project:'项目',issues:'开放 Issue',mrs:'开放 MR',ci:'近 7 天失败 CI',milestones:'活跃里程碑',members:'成员',events:'最近动态'}
 const riskNames={late:'Issue 逾期',version:'所属版本逾期',unassigned:'未分配',stale:'7 天未更新',blocked:'受阻',conflict:'合并冲突',review:'未指定审查人',ci:'必要检查失败',milestone:'里程碑逾期',soon:'里程碑临期'}
 const groups={mine:'待我合并',author:'需要作者处理',checks:'等待检查',review:'等待评审',maintainer:'待维护者合并',unknown:'待核实',merged:'已合并',closed:'已关闭',pending:'正在核实'}
 const unique=rows=>[...new Map(rows.map(x=>[x.iid,x])).values()]
 const day=86400000
 const dateOnly=d=>new Date(d.getTime()-d.getTimezoneOffset()*60000).toISOString().slice(0,10)
 const name=x=>x.path_with_namespace||x.name||`项目 ${x.id}`
 const row=(...kids)=>h('div',{className:'row'},...kids)
 const hint=text=>h('small',null,text)
 const open=(go,item)=>go(item.page,{p:item.p,id:item.id})
 function read(p,key,now){
  const path=`/projects/${p}`
  switch(key){
   case 'project':return api(path)
   case 'issues':return all(path+'/issues',{state:'opened',scope:'all'})
   case 'mrs':return all(path+'/merge_requests',{state:'opened',scope:'all'})
   case 'ci':return all(path+'/pipelines',{status:'failed',updated_after:new Date(now-7*day).toISOString()})
   case 'milestones':return all(path+'/milestones',{state:'active'})
    case 'members':return all(path+'/members/all')
    case 'events':return api(path+'/events',{per_page:4,sort:'desc'})
  }
 }
 async function load(tasks,receive,alive,user){
  let index=0
  const now=Date.now()
  async function worker(){
   while(alive()&&index<tasks.length){
    const [p,key,mr]=tasks[index++]
    let result
    try{
     let data=mr?await pages.loadDecision({...mr,project_id:p},user):await read(p,key,now)
     if(key==='issues'||key==='mrs')data=unique(data)
     result={data,at:Date.now()}
    }
    catch(e){result={error:String(e?.message||e)}}
    if(alive())receive(p,key,result)
   }
  }
  await Promise.all(Array.from({length:Math.min(5,tasks.length)},worker))
 }
 function useProjects(ids,user){
  const [data,update]=useState({}),[round,refresh]=useState(0),[paused,pause]=useState(false),[slow,delay]=useState(false)
  useEffect(()=>{
   if(paused)return
   let live=true
   const timer=setTimeout(()=>{if(live)delay(true)},3000)
   const tasks=Object.keys(sources).flatMap(key=>ids.map(p=>[p,key])).filter(([p,k])=>!data[p]?.[k]||data[p][k].retry)
   const receive=(p,key,r)=>update(old=>({...old,[p]:{...old[p],[key]:r.error?{...r,data:old[p]?.[key]?.data}:r}}))
   async function run(){
    const details=(p,rows)=>rows.map(m=>[p,'mr:'+m.iid,m])
    for(const p of ids)if(!data[p]?.mrs?.retry)tasks.push(...details(p,data[p]?.mrs?.data||[]).filter(([,k])=>!data[p][k]||data[p][k].retry))
    // Feed detail reads to the same worker pool as soon as the MR list arrives.
    await load(tasks,(p,key,r)=>{
     receive(p,key,r)
     if(key==='mrs'&&r.data)tasks.push(...details(p,r.data))
    },()=>live,user)
    if(live){clearTimeout(timer);delay(false)}
   }
   delay(false);run()
   return ()=>{live=false;clearTimeout(timer)}
  },[ids.join(),round,paused,user?.id])
  function retry(p,key){
   if(key?.startsWith('mr:')&&data[p]?.mrs?.error)key='mrs'
   resetReads()
   update(old=>{
    const next={...old}
    for(const id of Object.keys(old)){
     if(key&&+id!==p)continue
     next[id]={...old[id]}
     for(const k of Object.keys(old[id]))if(!key||k===key||(key==='mrs'&&k.startsWith('mr:')))next[id][k]={...old[id][k],retry:true}
    }
    return next
   })
   pause(false);refresh(n=>n+1)
  }
  return {data,retry,paused,pause,slow,round}
 }
 function analyze(ids,data,now=new Date()){
  const today=dateOnly(now),soon=dateOnly(new Date(now.getFullYear(),now.getMonth(),now.getDate()+7))
  const people=new Map(),risks=[],queue=[],events=[],milestones=[],errors=[],missing=new Set(),pending=new Set()
  function person(user){
   const id=user?.id??0
   if(!people.has(id))people.set(id,{id,user,issues:[],late:[],mrs:[],reviews:[]})
   return people.get(id)
  }
  for(const p of ids){
   const group=data[p]||{},project=name(group.project?.data||{id:p})
   for(const key of Object.keys(sources)){
    if(group[key]?.error){errors.push({p,project,key,error:group[key].error});missing.add(key)}
     if(group[key]?.retry||(!group[key]?.error&&group[key]?.data==null))pending.add(key)
   }
   const records=key=>group[key]?.data||[]
   const mark=(item,kinds)=>{if(kinds.some(Boolean))risks.push({...item,kinds:kinds.filter(Boolean)})}
   const stale=x=>Date.parse(x.updated_at)<=now.getTime()-7*day
   for(const member of records('members'))person(member)
   for(const x of unique(records('issues'))){
     const users=x.assignees||(x.assignee?[x.assignee]:[]),{overdue:late,milestoneOverdue,blocked}=pages.issueRisk(x,{today})
    const item={p,project,id:x.iid,page:'issue',title:`#${x.iid} ${x.title}`,due:x.due_date,owners:users}
    for(const u of users.length?users:[null]){const a=person(u);a.issues.push(item);if(late)a.late.push(item)}
     mark(item,[late&&'late',milestoneOverdue&&'version',!users.length&&'unassigned',stale(x)&&'stale',blocked&&'blocked'])
   }
   for(const listed of unique(records('mrs'))){
     const key='mr:'+listed.iid,entry=group[key],x=entry?.data?.mr||listed
     const waiting=group.mrs.retry||(!group.mrs.error&&(!entry||entry.retry))
     const unavailable=entry?.error||group.mrs.error
     if(waiting)pending.add('decision')
     const decision=waiting?{key:'pending',label:groups.pending,reasons:[]}:unavailable?{key:'unknown',label:groups.unknown,reasons:[unavailable]}:entry.data
     const owners=x.assignees?.length?x.assignees:x.author?[x.author]:[]
     const item={p,project,id:x.iid,page:'mr',title:`!${x.iid} ${x.title}`,owners,decision,mr:x}
     queue.push(item)
     if(['merged','closed'].includes(decision.key))continue
    for(const u of owners.length?owners:[null])person(u).mrs.push(item)
    for(const u of x.reviewers||[])person(u).reviews.push(item)
     mark(item,[decision.blockingFailure&&'ci',(x.has_conflicts||x.detailed_merge_status==='conflict')&&'conflict',!x.draft&&!x.work_in_progress&&x.reviewers?.length===0&&'review',stale(x)&&'stale'])
   }
   for(const x of records('events'))events.push({p,project,x})
   for(const x of records('milestones'))milestones.push({p,project,x})
   for(const x of records('milestones'))if(x.due_date&&x.due_date<=soon)mark({p,project,page:'milestone',id:x.id,title:x.title,due:x.due_date},[x.due_date<today?'milestone':'soon'])
  }
  risks.sort((a,b)=>(a.due||'9999').localeCompare(b.due||'9999'))
  events.sort((a,b)=>Date.parse(b.x.created_at)-Date.parse(a.x.created_at))
  milestones.sort((a,b)=>(a.x.due_date||'9999').localeCompare(b.x.due_date||'9999'))
  return {people:[...people.values()].sort((a,b)=>(a.user?.name||'').localeCompare(b.user?.name||'')),risks,queue,events,milestones,missing,pending,errors}
 }
 function Rows({items,render,empty}){
  const [limit,set]=useState(20)
  return items.length?h('div',{className:'mg-rows'},items.slice(0,limit).map(render),limit<items.length&&h(AutoMore,{key:limit,onMore:()=>set(x=>x+20)})):hint(empty)
 }
 function Overview({ids,data,select,go,anchor}){
  const destinations={issues:'issues',mrs:'mrs',ci:'pipelines',milestones:'milestones',members:'members'}
  const [chosen,choose]=useState('')
  return h('section',null,h('h3',{ref:anchor,tabIndex:-1},'项目概览'),ids.map(p=>{
   const values=data[p]||{},project=values.project?.data,k=chosen.startsWith(p+':')&&chosen.split(':')[1]
   const target={issues:'issue',mrs:'mr',milestones:'milestone',ci:'pipeline',members:'activity'}
   const entries=k&&values[k]?.data
   return h('article',{className:'mg-project',key:p},
    h('div',{className:'mg-path'},project&&avatar(project,30),btn(name(project||{id:p}),()=>select(p),'link'),btn('进入看板',()=>go('boards',{p}),'link'),btn('打开项目',()=>go('overview',{p}),'link')),
    h('div',{className:'mg-counts'},Object.keys(destinations).map(key=>{
     const r=values[key],value=r?.data?.length
     return h('button',{key,type:'button',disabled:value==null,'aria-expanded':k===key,onClick:()=>choose(k===key?'':p+':'+key)},
       hint(sources[key]),value!=null?h('strong',null,value,r.error?' · 上次读取':''):h('span',{className:r?.error?'error':'muted'},r?.error?'加载失败':'加载中'))
    })),entries&&h('section',{className:'mg-breakdown'},row(h('b',null,sources[k]),btn('打开完整列表',()=>go(destinations[k],k==='ci'?{p,status:'failed',days:7}:{p}),'link')),
      k==='ci'&&hint('失败记录仅作历史参考，未关联到 MR 的流水线请在项目中核实。'),
      h(Rows,{key:chosen,items:entries,empty:'此范围内暂无记录。',render:x=>h('div',{key:x.id||x.iid},btn(k==='members'?`${x.name} · @${x.username}`:k==='ci'?`流水线 #${x.id} · ${x.ref}`:k==='milestones'?x.title:`${k==='mrs'?'!':'#'}${x.iid} ${x.title}`,()=>go(target[k],k==='members'?{p,member:x.id}:{p,id:['issues','mrs'].includes(k)?x.iid:x.id}),'link'))})))
  }))
 }
 function Problems({results,go}){
  const [kind,filter]=useState('')
  const items=results.risks.filter(x=>!kind||x.kinds.includes(kind))
   const incomplete=['issues','mrs','decision','milestones'].some(key=>results.missing.has(key)||results.pending.has(key))||results.queue.some(x=>x.decision.key==='unknown')
  return h('section',null,h('div',{className:'mg-bar'},h('h3',null,'风险中心'),hint(incomplete?(items.length?`已发现 ${items.length} 项`:'数据未齐'):`${items.length} 项`),
   h('select',{'aria-label':'风险类型',value:kind,onChange:e=>filter(e.target.value)},h('option',{value:''},'全部风险'),Object.entries(riskNames).map(([k,label])=>h('option',{key:k,value:k},label)))),
   h(Rows,{key:kind,items,empty:incomplete?'数据尚不完整，请查看各项目加载状态。':'当前范围未发现匹配的风险。',render:x=>h('article',{key:`${x.p}-${x.page}-${x.id}`,className:'mg-risk'},
    btn(x.title,()=>open(go,x),'link'),row(...x.kinds.map(k=>badge(riskNames[k],['late','milestone','conflict','ci'].includes(k)?'bad':'warn'))),
    hint([x.project,x.owners?.map(u=>u.name||u.username).join('、'),x.due&&'截止 '+x.due].filter(Boolean).join(' · ')))}))
 }
 function Team({results,go}){
  const [search,set]=useState('')
  const columns={issues:'Issue',late:'逾期',mrs:'负责 MR',reviews:'审查 MR'}
  const items=results.people.filter(({user})=>`${user?.name||'未分配'} ${user?.username||''}`.toLowerCase().includes(search.trim().toLowerCase()))
  const incomplete=k=>results.pending.has(k)||results.missing.has(k)
  const partial=['issues','mrs','members'].some(incomplete)
  return h('section',null,h('div',{className:'mg-bar'},h('h3',null,'团队分配'),h('input',{type:'search',placeholder:'查找成员','aria-label':'查找成员',value:search,onChange:e=>set(e.target.value)})),
   hint('仅统计开放项。多人任务分别计入每人，未指定负责人的 MR 计入作者。'),
   partial&&h('div',{className:'muted'},'数据未齐，带 + 的数字为已读取数量，— 表示未知。'),
   h(Rows,{key:search,items,empty:partial?'成员或任务数据不完整。':'未找到成员或任务。',render:a=>{
    const user=a.user,display=user?.name||user?.username||'未分配'
    return h('details',{key:a.id,className:'mg-person'},h('summary',null,h('span',null,user&&avatar(user,22),display),
     h('span',{className:'mg-stats'},Object.entries(columns).map(([k,label])=>{
      const n=a[k].length,unknown=incomplete(['late','issues'].includes(k)?'issues':'mrs')
      return h('small',{key:k},label,' ',h('b',{className:k==='late'&&n?'bad':''},unknown?(n?`${n}+`:'—'):n))
     }))),
     ...['issues','mrs','reviews'].flatMap(k=>a[k].map(x=>h('div',{key:`${k}-${x.p}-${x.id}`},hint(`${columns[k]} · ${x.project}`),btn(x.title,()=>open(go,x),'link'),a.late.includes(x)&&badge('逾期','bad')))),
     !a.issues.length&&!a.mrs.length&&!a.reviews.length&&hint(partial?'暂无已读取的任务。':'暂无开放任务。'))
   }}))
 }
 function Evidence({item,go}){
  const {p,id,decision}=item,path=`/projects/${p}/merge_requests/${id}/pipelines`
  const history=useLoad(()=>all(path),[path,decision.current?.id])
  if(history.loading)return hint('正在读取流水线历史…')
  if(history.error)return row(hint(`历史读取失败：${history.error}`),btn('重试历史',history.reload))
  const failures=history.data.filter(x=>x.status==='failed'&&x.id!==decision.current?.id)
  return h('div',null,hint(`历史失败 ${failures.length} 次 · 不含当前流水线`),failures.length>0&&h(Rows,{items:failures,render:x=>h('div',{key:x.id},btn(`流水线 #${x.id} · ${x.sha?.slice(0,8)||x.ref||'查看任务'}`,()=>go('pipeline',{p:x.project_id||p,id:x.id}),'link'))}))
 }
 function Request({item,go,retry}){
  const {p,project,id,decision:d,mr}=item,[expanded,show]=useState(false)
  const tone=d.blockingFailure?'bad':d.key==='mine'?'good':d.key==='unknown'?'warn':d.key==='review'?'mg-review':''
  const icon=d.blockingFailure?'failed':d.key==='mine'?'ready':d.key==='review'?'review':'issues'
  const owner=d.key==='review'?mr.reviewers?.[0]:mr.author
  return h('article',{className:'mg-request'},
   h('button',{type:'button',className:'mg-open',onClick:()=>open(go,item),'aria-label':`${d.key==='mine'?'核对合并':'打开'} ${project} !${id} ${mr.title} · ${d.label}`},
    h('span',{className:tone},glyph('mine',17)),h('span',{className:'mg-caption'},h('strong',null,mr.title),hint([`${project} !${id}`,...d.reasons.slice(0,2)].join(' · '))),
    h('span',{className:'mg-status'},badge(h('span',null,glyph(icon,14),d.blockingFailure?'CI 失败':d.label),tone),owner&&avatar(owner,23),glyph('next',16))),
   h('div',{className:'mg-evidence'},
    h('details',{onToggle:e=>show(e.currentTarget.open)},h('summary',null,'判断依据与历史'),
     expanded&&h('div',null,hint([...d.reasons,...(d.errors||[])].join(' · ')||'正在核实'),
      d.current&&row(btn(`当前流水线 #${d.current.id}`,()=>go('pipeline',{p:d.current.project_id||p,id:d.current.id}),'link')),
      h(Evidence,{item,go}))),
    d.key==='unknown'&&btn(`重试 !${id}`,()=>retry(p,'mr:'+id),'link'),
    d.blockingFailure&&d.current&&btn('查看失败任务',()=>go('pipeline',{p:d.current.project_id||p,id:d.current.id}),'link')))
 }
 function Queue({results,go,retry}){
  const incomplete=results.pending.has('mrs')||results.pending.has('decision')||results.missing.has('mrs')
  return h('div',{className:'mg-stack'},Object.entries(groups).map(([key,label])=>{
   const items=results.queue.filter(x=>x.decision.key===key)
   if(!items.length&&key!=='mine')return null
   return h('section',{key},h('h3',null,label,' ',badge(incomplete?items.length?`${items.length}+`:'—':items.length)),
    h(Rows,{items,empty:incomplete?'正在核实或缺少数据，请查看读取状态。':'已核实的 MR 中暂无需要你合并的记录。',render:item=>h(Request,{item,go,retry,key:item.p+':'+item.id})}))
  }))
 }
 function Remaining({items,p,go}){
  const links=useLoad(()=>pages.loadVerification(items,p),[p,items.map(x=>x.iid).join()])
  const {verified,unknown}=links.data||{}
  return h('div',null,links.loading?hint('正在核对关联 MR…'):links.error?row(hint(links.error),btn('重试关联',links.reload)):
   row(hint(`${items.length} 条开放，其中 ${verified.size} 条合并待验证`),unknown.size>0&&btn(`重试 ${unknown.size} 条未知关联`,links.reload,'link')),
   h(Rows,{items,render:i=>h('div',{key:i.id||i.iid},btn(`#${i.iid} ${i.title}`,()=>go('issue',{p:i.project_id||p,id:i.iid}),'link'),
    verified?.has(i.iid)&&badge('合并待验证'),unknown?.has(i.iid)&&badge('关联待核实','warn'))}))
 }
 function releaseTotals(rows){
  const items=unique(rows),remaining=items.filter(i=>i.state!=='closed')
  return {remaining,count:items.length,closed:items.length-remaining.length}
 }
 function Release({item,go,round}){
  const {p,project,x}=item,[expanded,show]=useState(false)
  const issues=useLoad(()=>all(`/projects/${p}/milestones/${x.id}/issues`),[p,x.id,round])
  const {count,closed,remaining}=releaseTotals(issues.data||[])
  return h('article',{className:'mg-release'},
   row(btn(x.title,()=>go('milestone',{p,id:x.id}),'link'),hint(`${project} · ${x.due_date||'无截止日'}`)),
   issues.error?row(hint(`进度待核实：${issues.error}`),btn('重试进度',issues.reload)):issues.loading?hint('正在读取版本议题…'):!count?hint('尚未排入议题'):
    h('div',null,row(hint(`${closed} / ${count} 已关闭`),remaining.length>0&&h('button',{type:'button',className:'link','aria-expanded':expanded,onClick:()=>show(!expanded)},expanded?'收起剩余议题':`查看剩余 ${remaining.length} 项`)),
     h('progress',{value:closed,max:count,'aria-label':`${x.title} 已关闭 ${closed} / ${count}`}),
     expanded&&h(Remaining,{items:remaining,p,go})))
 }
 function Signals({results,go,round}){
  const focus=results.risks.find(x=>x.decision?.blockingFailure)||results.risks[0]
  const empty=k=>results.pending.has(k)?'正在读取…':results.missing.has(k)?'数据未齐，请重试。':'当前范围暂无记录。'
  return h('aside',{className:'mg-stack'},
   h('section',null,h('h3',null,'里程碑'),results.milestones.length?results.milestones.slice(0,3).map(item=>h(Release,{key:item.p+':'+item.x.id,item,go,round})):hint(empty('milestones')),
    results.milestones.length>3&&hint('显示最先到期的 3 项，全部版本见项目概览。')),
   h('section',null,h('h3',null,'当前风险'),focus?h('div',{className:'mg-focus'},row(badge(riskNames[focus.kinds[0]],'bad'),hint(focus.project)),h('b',null,focus.title),
    focus.decision?.blockingFailure?btn('查看失败任务',()=>go('pipeline',{p:focus.decision.current.project_id||focus.p,id:focus.decision.current.id})):btn('查看原记录',()=>open(go,focus))):hint(results.pending.size||results.missing.size||results.queue.some(x=>x.decision.key==='unknown')?'数据未齐，请核实未读项。':'未发现当前风险。')),
   h('section',null,h('h3',null,'最近动态'),results.events.length?results.events.slice(0,4).map(({p,project,x})=>{
    const kind=x.note?.noteable_type||x.target_type,id=x.note?.noteable_iid||x.target_iid
    const page=id&&({Issue:'issue',MergeRequest:'mr'})[kind]||'activity'
    return h('article',{className:'mg-event',key:p+':'+x.id},x.author&&avatar(x.author,23),h('div',null,
     hint(`${x.author?.name||x.author_username||'GitLab'} · ${new Date(x.created_at).toLocaleString()}`),
     btn(`${project} · ${x.action_name} ${x.target_title||x.push_data?.ref||kind||''}`,()=>go(page,page==='activity'?{p}:{p,id}),'link')))
   }):hint(empty('events'))))
 }
 function Management(props){
  const {go,follow=[]}=props,[selection,setSelection]=useState(()=>{
   const saved=props.route?.p||pref('management.project',0)
   return Number.isSafeInteger(saved)&&saved>0?saved:0
  }),[text,type]=useState(''),[query,find]=useState('')
  const anchor=React.useRef(null)
  useEffect(()=>{props.onProject?.(selection)},[selection])
  function select(p){savePref('management.project',p);setSelection(p);type('');find('')}
  const projects=useLoad(()=>api('/projects',{...(query?{search:query}:{membership:true}),simple:true,per_page:50,order_by:'last_activity_at'}),[query])
  const followed=[...new Set(follow.map(Number).filter(x=>Number.isSafeInteger(x)&&x>0))]
  const ids=selection?[selection]:followed
  const {data,retry,paused,pause,slow,round}=useProjects(ids,props.user)
  if(typeof useSignal==='function')useSignal('refreshData',()=>{retry();projects.reload()})
  const names=new Map([...followed,...ids].map(p=>[p,name(data[p]?.project?.data||{id:p})]))
  for(const x of projects.data||[])names.set(x.id,name(x))
  const results=analyze(ids,data),project=data[selection]?.project?.data
  const last=ids.reduce((time,p)=>Object.values(data[p]||{}).reduce((max,r)=>Math.max(max,r.at||0),time),0)
  const unknown=results.queue.filter(x=>x.decision.key==='unknown').length
  return h('div',{className:'mg-root'},
   h('div',{className:'mg-bar'},h('div',{className:'mg-heading'},h('h2',null,'项目管理'),hint(`${selection?names.get(selection):`关注项目 ${ids.length} 个`} / 交付与风险${last?' · 最近读取 '+new Date(last).toLocaleTimeString():''}`)),
    ids.length>0&&btn('查看项目统计',()=>{anchor.current?.focus();anchor.current?.scrollIntoView({block:'start'})},'link'),
    ids.length===1&&btn('进入看板',()=>go('boards',{p:ids[0]}))),
   h('div',{className:'mg-bar'},
    h('form',{className:'row',onSubmit:e=>{e.preventDefault();find(text.trim())}},
     h('input',{type:'search','aria-label':'项目名称或路径',placeholder:'项目名称或路径',value:text,onChange:e=>{type(e.target.value);if(query)find('')}}),h('button',{type:'submit',disabled:!text.trim()},'搜索')),
    h('select',{'aria-label':'管理范围',value:selection,onChange:e=>select(Number(e.target.value))},h('option',{value:0},`全部关注项目（${followed.length}）`),...[...names].map(([p,label])=>h('option',{key:p,value:p},label))),
    btn('刷新',()=>{retry();projects.reload()})),
   projects.error&&row(hint('项目列表加载失败'),btn('重试',projects.reload)),
   projects.loading?hint('正在加载可选项目…'):projects.data&&query&&h('div',{className:'mg-matches'},
     row(hint(projects.data.length?`选择项目 · ${projects.data.length===50?'前 50':projects.data.length} 项`:'未找到匹配项目，请更换关键词。'),btn('清空搜索',()=>{type('');find('')},'link')),
     projects.data.map(x=>h('button',{key:x.id,type:'button',onClick:()=>select(x.id)},name(x)))),
   !ids.length&&row(hint('选择一个项目查看管理数据，关注多个项目后可汇总查看。'),btn('浏览项目',()=>go('projects'))),
   results.pending.size>0&&row(hint(paused?'已停止读取，保留已读记录。':`正在读取：${[...results.pending].map(k=>sources[k]||'MR 合并条件').join('、')}`),(paused||slow)&&btn(paused?'继续读取':'停止读取',()=>pause(!paused))),
   unknown>0&&row(badge(`有 ${unknown} 条 MR 待核实`,'warn'),hint('展开判断依据查看缺失项，可逐条重试。')),
   results.errors.length>0&&h('details',{className:'mg-errors'},h('summary',null,`有 ${results.errors.length} 项加载失败，查看并重试`),results.errors.map(x=>h('div',{key:x.p+x.key,className:'row'},`${x.project} · ${sources[x.key]}`,btn('重试',()=>retry(x.p,x.key)),hint(x.error)))),
   ids.length>0&&h('div',{className:'mg-columns mg-primary',key:'main'+ids.join()},h(Queue,{results,go,retry}),h(Signals,{results,go,round})),
   selection>0&&project&&pages.Reports&&h(pages.Reports,{...props,key:selection,p:selection,project}),
   ids.length>0&&h(Overview,{key:'overview'+ids.join(),ids,data,select,go,anchor}),
   ids.length>0&&h('div',{className:'mg-columns',key:ids.join()},h(Problems,{results,go}),h(Team,{results,go})))
 }
 pages.Management=Management
})();
