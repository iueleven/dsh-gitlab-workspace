// Only object identifiers survive reauthentication. Never revive drafts or a pending command.
function safeDestination(route){
 const {p,id,page}=route
 if(!p||!['issue','mr','pipeline','milestone','develop','issues','boards','mrs','pipelines','overview'].includes(page))return {page:'home'}
 if(id==='new'||page==='develop'&&!id)return {page:'overview',p}
 return {page:page==='develop'?'issue':page,p,...(id?{id}:{})}
}
const detailRoute=r=>['mr','issue','pipeline','milestone'].includes(r.page)&&Number(r.id)>0
function visibleFrames(stack){
 let i=stack.length-1
 while(i>0&&detailRoute(stack[i])&&stack.length-i<5)i--
 return stack.slice(i)
}
function projectDestination(route,p){
 if(route.target==='issue'&&route.id==='new')return ['issue',{p,id:'new'}]
 return [route.target==='mrs'?'mrs':'boards',{p}]
}
const projectScopes={all:'全部可见',membership:'我参与的',starred:'我的收藏'}
function projectQuery(scope,text,page){
 const search=text.trim()
 return {simple:true,page,per_page:30,order_by:'last_activity_at',sort:'desc',...(search?{search,search_namespaces:true}:{}),...(scope==='membership'||scope==='starred'?{[scope]:true}:{})}
}
function projectIdentity(x){
 const path=x.path_with_namespace||x.path||`项目 ID ${x.id}`
 const name=x.name||path.split('/').pop()
 const activity=Date.parse(x.last_activity_at)
 return {path,name,activity:Number.isFinite(activity)?new Date(activity).toLocaleDateString('zh-CN',{year:'numeric',month:'2-digit',day:'2-digit'}):null}
}
function ProjectChoice({project,action,open}){
 const {path,name,activity}=projectIdentity(project)
 return h('button',{type:'button',className:'gl-choice',onClick:open,'aria-label':`${action}：${name}，${path}${project.archived?'，已归档':''}`},
  avatar({...project,name},34),h('span',{className:'gl-choice-info'},h('strong',null,name,project.archived&&h('small',null,'已归档')),h('small',{dir:'auto'},path)),
  activity?h('time',{dateTime:project.last_activity_at,title:new Date(project.last_activity_at).toLocaleString('zh-CN')},activity):h('small',null,'暂无记录'),glyph('next',16))
}
function SelectProject({route,go,onQuery,prior}){
 const [q,edit]=React.useState(prior?.text||''),[scope,choose]=React.useState(prior?.scope||'all'),input=React.useRef(null)
 const [search,set]=React.useState(q.trim())
 React.useEffect(()=>{const timer=setTimeout(()=>set(q.trim()),250);return ()=>clearTimeout(timer)},[q])
 const feed=useFeed(page=>api('/projects',projectQuery(scope,search,page)),[search,scope],30)
 const action=route.target==='issue'?'新建 Issue':`查看${mainTabs[route.target]}`
 const reset=()=>{edit('');set('');input.current?.focus()}
 const pending=q.trim()!==search
 const change=key=>{choose(key);set(q.trim())}
 return h('section',{className:'gl-picker'},
  h('div',{className:'gl-picker-head'},h('div',null,h('h1',null,'选择项目'),h('p',null,route.target==='issue'?'在所选项目中新建 Issue':`打开所选项目的${mainTabs[route.target]}`)),
   h('form',{role:'search',onSubmit:e=>{e.preventDefault();set(q.trim())}},glyph('search'),
    h('input',{ref:input,type:'search',value:q,placeholder:'搜索项目名称或路径','aria-label':'搜索项目名称或路径',onChange:e=>edit(e.target.value),onKeyDown:e=>{if(e.key==='Escape'&&q&&!e.nativeEvent?.isComposing){e.preventDefault();e.stopPropagation();reset()}}}),
    q&&btn('清空',reset,'link'))),
  h('div',{className:'gl-picker-scopes',role:'group','aria-label':'项目范围'},Object.entries(projectScopes).map(([key,label])=>h('button',{type:'button',key,'aria-pressed':scope===key,onClick:()=>change(key)},label))),
  pending?h('p',{role:'status'},'正在搜索…'):loadView(feed,items=>items.length?h(React.Fragment,null,
   h('div',{className:'gl-choice-caption'},h('span',{role:'status'},`${feed.hasMore?'已加载':'共'} ${items.length} 个项目`),h('span',null,'最近活动')),
   items.map(project=>h(ProjectChoice,{project,key:project.id,action,open:()=>{onQuery?.({scope,text:search});go(...projectDestination(route,project.id))}})),h(FeedEnd,{feed})):
   h('div',{className:'gl-picker-empty',role:'status'},h('strong',null,search?`没有找到与“${search}”匹配的项目`:scope==='starred'?'还没有收藏项目':scope==='membership'?'还没有参与的项目':'当前账号没有可见项目'),
    search?btn('清空搜索',reset,'link'):scope==='all'?h('p',null,'请核对登录账号，或联系项目成员申请访问权限。'):null,
    scope!=='all'&&btn('查看全部可见项目',()=>change('all'),'link'))))
}
function SessionItem({link,go,user,sessionId}){
 const {p,id,branch,mr}=link,base='/projects/'+enc(p)
 const result=useLoad(async()=>{
  const [project,issue,related]=await Promise.allSettled([api(base),id?api(`${base}/issues/${id}`):null,id?all(`${base}/issues/${id}/related_merge_requests`):[]])
  const rows=(related.value||[]).filter(m=>m.state==='opened')
  if(mr&&!rows.some(m=>m.iid===mr&&m.project_id===p))rows.push({project_id:p,iid:mr})
  const states=await Promise.allSettled(rows.map(m=>pages.loadDecision(m,user,m.project_id===p?project.value:undefined)))
  return {project:project.value,issue:issue.value,rows,states,partial:[project,issue,related,...states].some(x=>x.status==='rejected'||x.value?.errors?.length)}
 },[p,id,branch,mr,sessionId])
 return h('section',{className:'gl-current stack'},h('strong',null,`项目 ${p} · ${branch||'未绑定分支'}`),
 loadView(result,({project,issue,rows,states,partial})=>h(React.Fragment,null,
 h('b',null,project?.path_with_namespace,id&&` #${id} ${issue?.title||''}`),
 rows.map((m,i)=>{const d=states[i].value,run=d?.current
 return h('div',{className:'row',key:`${m.project_id}:${m.iid}`},btn(`!${m.iid} ${d?.mr?.title||m.title||''}`,()=>go('mr',{p:m.project_id,id:m.iid}),'link'),badge(d?.label||'待核实',d?.blockingFailure?'bad':''),run?.id&&btn(`CI · ${run.status}`,()=>go('pipeline',{p:run.project_id||m.project_id,id:run.id}),'link'))}),
 partial&&h('div',{className:'row warn'},'部分关联待核实',btn('重新核对',result.reload)))),
 h('div',{className:'row'},btn('继续开发',()=>go('develop',{p,id,branch,sourceSession:sessionId}),'primary'),id&&btn('议题详情',()=>go('issue',{p,id})),btn('查看提交',()=>go('commits',{p,ref:branch}),'link')))
}
function SessionWork(props){
 const {sessionId,go}=props,links=useLoad(()=>rpc('dev.links',{sessionId}),[sessionId])
 return h('div',{className:'stack'},h('h1',null,'当前会话'),loadView(links,rows=>rows.length?rows.map((link,i)=>h(SessionItem,{...props,key:i,link})):h('p',null,'当前会话没有绑定开发记录。')),btn('浏览项目',()=>go('projects')))
}
function NavMenu({leave,go}){
 const ref=React.useRef(null)
 return h('details',{className:'gl-switch',ref,onBlur:e=>{if(e.relatedTarget&&!ref.current.contains(e.relatedTarget))ref.current.open=false}},
 h('summary',{'aria-label':'GitLab 导航',title:'项目、我的工作和待办'},h(Mark,{size:22}),'GitLab ▾'),
 h('div',{className:'stack'},...Object.entries({projects:'项目',work:'我的工作',todos:'GitLab 待办',activity:'活动动态',settings:'账号设置'}).map(([key,label])=>btn(label,()=>{ref.current.open=false;return leave(()=>go(key))}))))
}
Object.assign(pages,{selectProject:SelectProject,sessionWork:SessionWork})
function RouteFrame({route,active,drawer,leave,back,shared,dirty,queries}){
 const {page,p}=route,{user,server,go,sessionId,compact}=shared
 const project=useLoad(()=>user&&p&&page!=='search'?api('/projects/'+enc(p)):null,[user?.id,server,p,page])
 const props={...shared,onQuery:active?shared.onQuery:undefined,route,project:project.data,ask:(...args)=>pages.askAI(props,...args)}
 const ref=React.useRef(null),focus=React.useRef(),nav=React.useRef(),[changed,mark]=React.useState(false)
 useSignal('recordsChanged',path=>{
  if(!active&&(!p||path.startsWith(`/projects/${p}/`)))mark(true)
  if(active&&p&&path.startsWith(`/projects/${p}/`)&&['mr','issue'].includes(page)&&path.includes('/'+(page==='issue'?'issues':'merge_requests')+(route.id==='new'?'':'/'+route.id)))dirty.current.clear()
 })
 useSignal('refreshData',()=>mark(false))
 React.useEffect(()=>{if(active&&user&&(!p||project.data)&&!activeChats.has(sessionId)&&page!=='sessionWork')Promise.resolve(pages.syncAI?.(props)).catch(notify)},[active,user?.id,sessionId,route,project.data])
 React.useLayoutEffect(()=>{
  if(!active)return
  if(focus.current?.isConnected)focus.current.focus({preventScroll:true})
  else if(drawer||focus.current)ref.current.focus({preventScroll:true})
  nav.current?.querySelector('[aria-current]')?.scrollIntoView({block:'nearest',inline:'nearest'})
 },[active,drawer])
 const selected=({issue:'issues',mr:'mrs',pipeline:'pipelines',milestone:'milestones',develop:'branches'})[page]||page
 const render=()=>{
  const View=page==='ai'?(p?pages.overview:pages.projects):pages[page]
  if(!View)return btn('返回首页',()=>go('home'))
  const heading=({projects:'项目',work:'我的工作',todos:'待办',search:'搜索 GitLab',members:'项目成员',activity:'活动动态',mr:route.id==='new'?'发起合并请求':null})[page]
  return h('div',{className:'gl-content gl-page-'+page,onInput:e=>{if(e.target.matches('textarea')||e.target.closest('.gl-branch-form')||(['mr','issue'].includes(page)&&e.target.matches('input[type=text],input:not([type]),select,input[type=checkbox]')))dirty.current.add(e.target)}},heading&&h('h1',null,heading),h(View,page==='selectProject'?{...props,prior:queries.current.get(route)}:props))
 }
 return h('section',{ref,tabIndex:-1,inert:!active||undefined,onFocus:e=>{if(active)focus.current=e.target},className:'gl-frame'+(drawer?' gl-drawer':''),'aria-label':chatTitle(route)},
 drawer&&h('div',{className:'row gl-return'},btn('‹ 返回',()=>leave(back),'link'),h('strong',null,chatTitle(route)),h('small',null,project.data?.path_with_namespace)),
 p&&project.data&&h(ProjectBar,{props,leave}),
 p&&!drawer&&page!=='search'&&h('nav',{ref:nav,className:'gl-nav','aria-label':'当前项目'},Object.entries(projectTabs).filter(([key])=>!['branches','commits'].includes(key)).map(([key,label])=>h('button',{type:'button',key,'aria-current':selected===key?'page':undefined,onClick:()=>page!==key&&go(key,['boards','issues'].includes(key)?queries.current.get(route)||{p}:{p})},label)),
 h('select',{value:['branches','commits'].includes(selected)?selected:'','aria-label':'代码',onChange:e=>go(e.target.value,{p})},h('option',{disabled:true,value:''},'代码'),h('option',{value:'branches'},'分支'),h('option',{value:'commits'},'提交')),
 h('select',{className:'gl-project-more',value:'','aria-label':'更多项目功能',onChange:e=>{const key=e.target.value;go(key,key==='boards'?queries.current.get(route)||{p}:{p})}},h('option',{disabled:true,value:''},'更多'),Object.entries(projectTabs).map(([k,label])=>h('option',{value:k,key:k},label)))),
 changed&&h('div',{className:'row gl-crumb',role:'status'},'记录已更新，当前保留原列表。',btn('刷新结果',()=>leave(shared.refresh),'link')),
 h('div',{className:'gl-body'},p&&page!=='search'?loadView(project,render):render()))
}
