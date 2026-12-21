;(()=>{
 const {useState,useEffect}=React
 const sources={project:'项目',issues:'开放 Issue',mrs:'开放 MR',ci:'近 7 天失败 CI',milestones:'活跃里程碑',members:'成员'}
 const riskNames={late:'Issue 逾期',unassigned:'未分配',stale:'7 天未更新',blocked:'受阻',conflict:'合并冲突',review:'未指定审查人',ci:'流水线失败',milestone:'里程碑逾期',soon:'里程碑临期'}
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
  }
 }
 async function load(tasks,receive,alive){
  let index=0
  const now=Date.now()
  async function worker(){
   while(alive()&&index<tasks.length){
    const [p,key]=tasks[index++]
    let result
    try{result={data:await read(p,key,now)}}catch(e){result={error:String(e?.message||e)}}
    if(alive())receive(p,key,result)
   }
  }
  await Promise.all(Array.from({length:Math.min(5,tasks.length)},worker))
 }
 function useProjects(ids){
  const [data,update]=useState({}),[round,refresh]=useState(0)
  useEffect(()=>{
   let live=true
   const tasks=ids.flatMap(p=>Object.keys(sources).map(key=>[p,key]))
   const pending=tasks.filter(([p,k])=>!data[p]?.[k]||data[p][k].retry)
   load(pending,(p,key,r)=>update(old=>({...old,[p]:{...old[p],[key]:r}})),()=>live)
   return ()=>{live=false}
  },[ids.join(),round])
  function retry(p,key){
   if(!key){resetReads();update({})}
   else update(old=>({...old,[p]:{...old[p],[key]:{retry:true}}}))
   refresh(n=>n+1)
  }
  return {data,retry}
 }
 function analyze(ids,data,now=new Date()){
  const today=dateOnly(now),soon=dateOnly(new Date(now.getFullYear(),now.getMonth(),now.getDate()+7))
  const people=new Map(),risks=[],errors=[],missing=new Set(),pending=new Set()
  function person(user){
   const id=user?.id??0
   if(!people.has(id))people.set(id,{id,user,issues:[],late:[],mrs:[],reviews:[]})
   return people.get(id)
  }
  for(const p of ids){
   const group=data[p]||{},project=name(group.project?.data||{id:p})
   for(const key of Object.keys(sources)){
    if(group[key]?.error){errors.push({p,project,key,error:group[key].error});missing.add(key)}
    else if(group[key]?.data==null)pending.add(key)
   }
   const records=key=>group[key]?.data||[]
   const mark=(item,kinds)=>{if(kinds.some(Boolean))risks.push({...item,kinds:kinds.filter(Boolean)})}
   const stale=x=>Date.parse(x.updated_at)<=now.getTime()-7*day
   for(const member of records('members'))person(member)
   for(const x of records('issues')){
    const users=x.assignees||(x.assignee?[x.assignee]:[]),late=x.due_date&&x.due_date<today
    const item={p,project,id:x.iid,page:'issue',title:`#${x.iid} ${x.title}`,due:x.due_date,owners:users}
    for(const u of users.length?users:[null]){const a=person(u);a.issues.push(item);if(late)a.late.push(item)}
    mark(item,[late&&'late',!users.length&&'unassigned',stale(x)&&'stale',(x.blocking_issues_count>0||x.labels?.some(l=>/^(blocked|阻塞|受阻)$/i.test(l)))&&'blocked'])
   }
   for(const x of records('mrs')){
    const owners=x.assignees?.length?x.assignees:x.author?[x.author]:[]
    const item={p,project,id:x.iid,page:'mr',title:`!${x.iid} ${x.title}`,owners}
    for(const u of owners.length?owners:[null])person(u).mrs.push(item)
    for(const u of x.reviewers||[])person(u).reviews.push(item)
    mark(item,[(x.has_conflicts||x.detailed_merge_status==='conflict')&&'conflict',!x.draft&&!x.work_in_progress&&x.reviewers?.length===0&&'review',stale(x)&&'stale'])
   }
   for(const x of records('ci'))mark({p,project,page:'pipeline',id:x.id,title:`流水线 #${x.id} ${x.ref||''}`},['ci'])
   for(const x of records('milestones'))if(x.due_date&&x.due_date<=soon)mark({p,project,page:'milestone',id:x.id,title:x.title,due:x.due_date},[x.due_date<today?'milestone':'soon'])
  }
  const total=x=>x.issues.length+x.mrs.length+x.reviews.length
  risks.sort((a,b)=>(a.due||'9999').localeCompare(b.due||'9999'))
  return {people:[...people.values()].sort((a,b)=>total(b)-total(a)||a.id-b.id),risks,missing,pending,errors}
 }
 function Rows({items,render,empty}){
  const [limit,set]=useState(20)
  return items.length?h('div',{className:'mg-rows'},items.slice(0,limit).map(render),limit<items.length&&h(AutoMore,{key:limit,onMore:()=>set(x=>x+20)})):hint(empty)
 }
 function Overview({ids,data,select,go}){
  const destinations={issues:'issues',mrs:'mrs',ci:'pipelines',milestones:'milestones',members:'members'}
  return h('section',null,h('h3',null,'项目概览'),ids.map(p=>{
   const values=data[p]||{},project=values.project?.data
   return h('article',{className:'mg-project',key:p},
    h('div',{className:'mg-path'},project&&avatar(project,30),btn(name(project||{id:p}),()=>select(p),'link'),btn('打开项目',()=>go('overview',{p}),'link')),
    h('div',{className:'mg-counts'},Object.entries(destinations).map(([key,page])=>{
     const r=values[key],value=r?.data?.length
     return h('button',{key,type:'button',disabled:value==null,onClick:()=>go(page,key==='ci'?{p,status:'failed',days:7}:{p})},
      hint(sources[key]),value!=null?h('strong',null,value):h('span',{className:r?.error?'error':'muted'},r?.error?'加载失败':'加载中'))
    })))
  }))
 }
 function Problems({results,go}){
  const [kind,filter]=useState('')
  const items=results.risks.filter(x=>!kind||x.kinds.includes(kind))
  const incomplete=['issues','mrs','ci','milestones'].some(key=>results.missing.has(key)||results.pending.has(key))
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
 function Management(props){
  const {go,follow=[]}=props,[selection,setSelection]=useState(()=>{
   const saved=pref('management.project',0)
   return Number.isSafeInteger(saved)&&saved>0?saved:0
  }),[text,type]=useState(''),[query,find]=useState('')
  function select(p){savePref('management.project',p);setSelection(p);type('');find('')}
  const projects=useLoad(()=>api('/projects',{...(query?{search:query}:{membership:true}),simple:true,per_page:50,order_by:'last_activity_at'}),[query])
  const followed=[...new Set(follow.map(Number).filter(x=>Number.isSafeInteger(x)&&x>0))]
  const ids=selection?[selection]:followed
  const {data,retry}=useProjects(ids)
  const names=new Map([...followed,...ids].map(p=>[p,name(data[p]?.project?.data||{id:p})]))
  for(const x of projects.data||[])names.set(x.id,name(x))
  const results=analyze(ids,data),project=data[selection]?.project?.data
  return h('div',{className:'mg-root'},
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
   selection>0&&project&&pages.Reports&&h(pages.Reports,{...props,key:selection,p:selection,project}),
   ids.length>0&&h(Overview,{ids,data,select,go}),
   results.errors.length>0&&h('details',{className:'mg-errors'},h('summary',null,`有 ${results.errors.length} 项加载失败，查看并重试`),results.errors.map(x=>h('div',{key:x.p+x.key,className:'row'},`${x.project} · ${sources[x.key]}`,btn('重试',()=>retry(x.p,x.key)),hint(x.error)))),
   ids.length>0&&h('div',{className:'mg-columns',key:ids.join()},h(Problems,{results,go}),h(Team,{results,go})))
 }
 pages.Management=Management
})();
