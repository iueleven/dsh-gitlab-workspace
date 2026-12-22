const panelId='gitlab-workspace'
function slot(name,props,Component){ctx.slots.inject(name,()=>ctx.slots.register({name,...props},Component))}
function Mark({size=20}){return h('svg',{width:size,height:size,viewBox:'4 3 28 30',fill:'none',stroke:'#ed6729',strokeWidth:2.7,'aria-hidden':true},h('path',{d:'M11 12v12m0-3c0-7 14-2 14-9'}),...[9,27,9].map((cy,i)=>h('circle',{key:i,cx:i===2?25:11,cy,r:3,stroke:i===2?'#f68b23':'#dc4e21'})))}
function Feedback(){
 const [msg,set]=React.useState(''),[queue,change]=React.useState([]),ref=React.useRef(),pending=queue[0]
 useSignal('notice',set);useSignal('confirm',c=>change(q=>[...q,c]))
 useSignal('reauth',()=>{set('');for(const item of queue)item.resolve(false);change([]);activeChats.clear();signal('clearChats')})
 React.useEffect(()=>{if(!msg||/失败|错误|无法|异常|未成功|待核|超时|权限|失效/.test(msg))return;const t=setTimeout(()=>set(''),8000);return ()=>clearTimeout(t)},[msg])
 React.useEffect(()=>{if(pending){ref.current.showModal();ref.current.querySelector('button')?.focus()}},[pending])
 function finish(ok){pending.resolve(ok);ref.current.close();change(q=>q.slice(1))}
 return h('div',{className:'glw gl-feedback'},msg&&h('div',{role:'alert',className:'row gl-notice'},msg,btn('关闭',()=>set(''))),pending&&h('dialog',{ref,onCancel:e=>{e.preventDefault();finish(false)},'aria-labelledby':'gl-confirm-title'},h('h3',{id:'gl-confirm-title'},pending.detail?pending.message:'确认 GitLab 操作'),h('div',{className:'gl-impact'},pending.detail||pending.message),h('div',{className:'row gl-confirm-actions'},btn('取消',()=>finish(false)),btn(pending.confirmLabel,()=>finish(true),'primary'))))
}
const mainTabs={home:'工作台',boards:'Issue 看板',mrs:'合并请求',management:'项目管理'}
function glyph(name,size=18){
 const paths={search:'M17 17l4 4M19 10.5a8.5 8.5 0 1 1-17 0 8.5 8.5 0 1 1 17 0',refresh:'M20 5v6h-6M20 11a8 8 0 1 0-2 6.5',back:'M15 5l-7 7 7 7',next:'M9 5l7 7-7 7',adjust:'M3 7h5m4 0h9M3 17h10m4 0h4M12 7a2 2 0 1 1-4 0 2 2 0 1 1 4 0m5 10a2 2 0 1 1-4 0 2 2 0 1 1 4 0',issues:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 8v5m0 3v.1',comments:'M4 17a8 8 0 0 1-1-5.5 9 8 0 1 1 6 7.5L3 21zM8 11h8m-8 3h5',mine:'M6 7v10M4 5a2 2 0 1 0 4 0 2 2 0 1 0-4 0M4 19a2 2 0 1 0 4 0 2 2 0 1 0-4 0M16 19a2 2 0 1 0 4 0 2 2 0 1 0-4 0M18 17v-7q0-5-5-5h-1m3-3-3 3 3 3',ready:'M4 12l5 5L20 6',review:'M2 12q10-15 20 0-10 15-20 0M15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0',failed:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M9 9l6 6m0-6-6 6',todos:'M3 13l3-9h12l3 9v6H3zM3 13h5l2 3h4l2-3h5',activity:'M2 12h5l3-8 4 16 3-8h5'}
 return h('svg',{width:size,height:size,viewBox:'0 0 24 24',fill:'none',stroke:'currentColor',strokeWidth:1.8,strokeLinecap:'round',strokeLinejoin:'round','aria-hidden':true},h('path',{d:paths[name]||paths.issues}))
}
const projectTabs={overview:'概览',issues:'Issue',boards:'看板',mrs:'合并请求',milestones:'里程碑',pipelines:'流水线',branches:'分支',commits:'提交',activity:'动态',members:'成员'}
function ResumeMR({p,user,open}){
 const result=useLoad(async()=>{
  const base=`/projects/${p}/merge_requests`,q={state:'opened',scope:'all',order_by:'updated_at',sort:'desc',per_page:8}
  const recent=pref('mr:'+p,[])
  const results=await Promise.allSettled([recent.length?api(base,{...q,iids:recent}):[],api(base,{...q,author_id:user.id}),api(base,{...q,reviewer_id:user.id}),api(base,q)])
  const seen=new Set(),groups=[]
  results.forEach(({value},i)=>{
   if(!value)return
   if(!i)value.sort((a,b)=>recent.indexOf(a.iid)-recent.indexOf(b.iid))
   const rows=value.filter(m=>!seen.has(m.iid)&&seen.add(m.iid))
   if(rows.length)groups.push({title:['最近查看','我创建的','待我审查','项目中进行的 MR'][i],rows})
  })
  return {groups,partial:results.some(r=>r.status==='rejected')}
 },[p,user.id])
 return loadView(result,({groups,partial})=>h('div',{className:'gl-resume'},partial&&h('div',{className:'error'},'部分列表读取失败',btn('重试',result.reload)),!partial&&!groups.length&&h('p',null,'暂无开放的合并请求'),groups.map(g=>h('section',{key:g.title},h('small',null,g.title),g.rows.map(m=>h('button',{key:m.iid,onClick:()=>open('mr',{id:m.iid})},h('b',{className:'row'},avatar(m.author,22),`!${m.iid}  ${m.title}`),h('small',null,`${m.source_branch} → ${m.target_branch}`))))),btn('全部合并请求',()=>open('mrs'),'link')))
}
const chatTypes={issue:'Issue',mr:'MR',milestone:'里程碑',pipeline:'流水线',overview:'项目',boards:'看板',commits:'提交',branches:'分支',develop:'开发'}
function chatTitle(r){
 const name=chatTypes[r.page]||projectTabs[r.page]||'GitLab'
 return name+(r.id&&r.id!=='new'?' '+(r.page==='mr'?'!':'#')+r.id:'')
}
async function conversationId(known){
 if(known||currentSession)return known||currentSession
 ctx.layout.selectPanel(null)
 for(let n=0;n<40&&!currentSession;n++)await new Promise(done=>setTimeout(done,50))
 if(!currentSession)throw Error('请打开一个 DSH 对话，然后从右上角 GitLab 继续。')
 return currentSession
}
async function handoff(props){
 const {route,project,user,server}=props
 const sessionId=await conversationId(props.sessionId)
 if(!sessionId)throw Error('请先打开 DSH 对话')
 await pages.syncAI({...props,sessionId})
 const target={sessionId,route:{page:route.page,p:route.p,id:route.id,branch:route.branch,ref:route.ref},project:project?.path_with_namespace,server,userId:user.id}
 activeChats.set(sessionId,target)
 signal('gl-chat',target)
 await ctx.uiWorkspace.openSession(sessionId)
 ctx.layout.selectPanel(null)
 signal('closeSide')
}
const activeChats=new Map()
function ProjectBar({props,leave}){
 const {route,user,project,go,sessionId}=props,{p,page,id}=route
 const [show,toggle]=React.useState(false),ref=React.useRef(null)
 React.useEffect(()=>{toggle(false);if(page==='mr'&&Number(id)>0){const key='mr:'+p;savePref(key,[Number(id),...pref(key,[]).filter(n=>n!==Number(id))].slice(0,5))}},[route])
 React.useEffect(()=>{if(!show)return;const outside=e=>{if(!ref.current?.contains(e.target))toggle(false)};document.addEventListener('pointerdown',outside);return ()=>document.removeEventListener('pointerdown',outside)},[show])
 const open=(next,params={})=>{toggle(false);return leave(()=>go(next,{p,...params}))}
 const issue=page==='issue'&&+id>0?+id:page==='develop'?id:undefined
 async function startMR(){
   const linked=sessionId||issue?await rpc('dev.links',{p,...(issue?{id:issue}:{sessionId})}):[]
   if(linked.length>1&&!route.branch&&issue)return open('develop',{id:issue})
   const link=route.branch?linked.find(x=>x.branch===route.branch):linked.length===1?linked[0]:null,branch=route.branch||(page==='commits'&&route.ref)||link?.branch||''
   const source=branch===project.default_branch?'':branch
   const issueId=issue||(source&&source===link?.branch&&link.id)
   open('mr',{id:'new',issueId,draft:{source_branch:source,target_branch:(source&&source===link?.branch&&link.base)||project.default_branch,title:source,description:issueId?`#${issueId}`:''}})
 }
 const trigger=(key,label)=>h('button',{type:'button',className:key==='create'?'primary':'','aria-expanded':show===key,onClick:()=>toggle(show===key?false:key)},label,h('svg',{width:12,height:12,viewBox:'0 0 12 12','aria-hidden':true},h('path',{d:'M2 4l4 4 4-4',stroke:'currentColor',strokeWidth:1.5,fill:'none'})))
 return h('div',{className:'gl-projectbar'},btn(project.path_with_namespace,()=>open('overview'),'gl-path'),
  h('div',{className:'gl-shortcuts',ref,onKeyDown:e=>{if(e.key==='Escape'&&show){e.stopPropagation();ref.current.querySelector('[aria-expanded=true]')?.focus();toggle(false)}},onBlur:e=>{if(e.relatedTarget&&!ref.current.contains(e.relatedTarget))toggle(false)}},
   id!=='new'&&btn('在 DSH 中聊',()=>leave(()=>handoff(props)),'gl-chat-start'),
   h('div',null,trigger('resume','继续 MR'),show==='resume'&&h(ResumeMR,{p,user,open})),
   h('div',{className:'gl-create'},trigger('create','新建'),show==='create'&&h('div',{className:'gl-create-options'},
    btn('新建 Issue',()=>open('issue',{id:'new',draft:{milestone_id:page==='milestone'&&+id>0?+id:undefined}}),'',page==='issue'&&id==='new'),
    btn('创建分支',()=>open('branches',{create:true,issue,ref:page==='commits'?route.ref:undefined})),
    btn('发起 MR',startMR,'',page==='mr'&&id==='new')))))
}
function Workspace({sessionId,compact=false,close}){
 const initial=()=>compact?{page:'sessionWork'}:lastRoute
 const [stack,setStack]=React.useState(()=>[initial()]),route=stack.at(-1),{page,p}=route
 const [view,onView]=React.useState(route.view||'personal'),[managed,onProject]=React.useState(0)
 const dirty=React.useRef(new Set()),restore=React.useRef(null),identity=React.useRef(),root=React.useRef(null)
 const queries=React.useRef(new WeakMap()),onQuery=React.useCallback(q=>{queries.current.set(route,q)},[route])
 const leave=React.useCallback(async action=>{
  const edits=[...dirty.current].some(el=>el.isConnected&&(el.type==='checkbox'||el.value.trim()))
  if(!edits||await confirmAction('当前输入尚未保存。确定放弃输入并离开？')){dirty.current.clear();return action()}
 },[])
 const account=useLoad(async()=>{
  const [status,cap]=await Promise.all([rpc('auth.status'),rpc('system.ping',{capabilities:true})])
  if(!cap?.identity||!cap.rebind)throw Error('GitLab 工作台前后端版本不匹配。请更新完整 1.2.2 插件并重新启动 DSH，再重试。')
  return status
 },[],false)
 const user=account.data?.user,server=account.data?.server,owner=user&&server+'/'+user.id
 const reauth=invalidateIdentity
 useSignal('reauth',reason=>{
  if(reason==='logout')restore.current=null
  else if(identity.current)restore.current={owner:identity.current,route:safeDestination(page==='settings'?stack.at(-2)||route:route)}
  identity.current=null;dirty.current.clear();onProject(0);setStack([initial()]);account.reload()
 })
 React.useLayoutEffect(()=>{
  if(!owner)return
  identity.current=owner
  const prior=restore.current;restore.current=null
  if(prior?.owner===owner){setStack([prior.route]);if(!compact)lastRoute=prior.route}
 },[owner,account.data?.sessionId])
 if(user){avatarBase=server;scope=owner;authSessionId=account.data.sessionId;readOnlyAccount=account.data.readOnly||account.data.scope==='read_api'}
 const refresh=async()=>{
  resetReads();const updated=await rpc('auth.status',{verify:true})
  if(updated.sessionId!==account.data.sessionId||updated.user?.id!==user?.id||updated.server!==server||updated.error)return reauth('refresh')
  signal('refreshData')
 }
 const go=React.useCallback((page,params={})=>leave(()=>{
  if(owner!==scope||account.data?.sessionId!==authSessionId)return
  const next={...params,page}
  if(route.sourceSession&&!next.sourceSession)next.sourceSession=route.sourceSession
  if(!compact)lastRoute=next
  setStack(old=>[...old.slice(-39),next])
 }),[compact,owner,account.data?.sessionId,route,leave])
 useSignal('navigate',r=>{if(!compact&&user)leave(()=>go(r.page,r))})
 const back=()=>{if(stack.length<2)return;if(!compact)lastRoute=stack.at(-2);setStack(stack.slice(0,-1))}
 const active=page==='home'?(view==='management'?'management':'home'):page==='selectProject'?(route.target==='issue'?'home':route.target):page==='mr'?'mrs':page
 const select=key=>{
  if(page==='selectProject'&&route.target===key)return
  if(key==='management'||key==='home')return go('home',{view:key==='home'?'personal':'management'})
  const project=active==='management'?managed:p
  return project?go(key,key==='boards'&&page==='issues'?queries.current.get(route)||{p:project}:{p:project}):go('selectProject',{target:key})
 }
 const nav=h('nav',{className:'gl-nav','aria-label':'工作台'},Object.entries(mainTabs).map(([key,label])=>h('button',{type:'button',key,'aria-current':active===key?'page':undefined,onClick:()=>leave(()=>select(key))},label)))
 const iconButton=(name,label,action)=>h('button',{className:'gl-icon',title:label,'aria-label':label,onClick:()=>leave(action)},glyph(name))
 const frames=visibleFrames(stack),shared={go,onView,onQuery,onProject,user,server,refresh,sessionId:route.sourceSession||sessionId,compact,account:account.data,reauth}
 const keys=e=>{
  if(e.defaultPrevented||e.isComposing||e.key!=='Escape')return
  const menu=e.target.closest('details[open]')
  if(menu){menu.open=false;menu.querySelector('summary')?.focus()}
  else if(stack.length>1)leave(back)
  else if(compact)leave(close)
  else return
  e.preventDefault();e.stopPropagation()
 }
 React.useLayoutEffect(()=>{if(!compact)return;const origin=document.activeElement;root.current.focus();return ()=>origin?.focus?.({preventScroll:true})},[compact])
 return h('section',{ref:root,tabIndex:-1,className:'glw gl-shell'+(compact?' gl-side':''),'aria-label':'GitLab 工作台',onKeyDown:keys},
  h('header',{className:'gl-head'},h('div',{className:'row gl-title'},stack.length>1&&iconButton('back','返回',back),user?h(NavMenu,{go,leave}):'GitLab'),user&&nav,user&&h('div',{className:'row gl-tools'},iconButton('search','搜索',()=>go('search',{p})),iconButton('refresh','刷新',()=>refresh().catch(notify)),h('button',{className:'gl-avatar',title:`@${user.username} · 账号设置`,'aria-label':'账号设置',onClick:()=>leave(()=>go('settings'))},avatar(user,32))),compact&&btn('关闭',()=>leave(close))),
  user&&(compact||readOnlyAccount)&&h('div',{className:'row gl-crumb'},readOnlyAccount&&btn('只读 · 修改需重新授权',()=>leave(()=>go('settings')),'link'),h('div',{style:{flex:1}}),compact&&btn('展开工作台',()=>leave(()=>navigate(page,{...route,sourceSession:sessionId})))),
  loadView(account,()=>!user?h('div',{className:'gl-body'},h('div',{className:'gl-content'},h(pages.login,shared))):h('div',{className:'gl-frames'},frames.map((r,i)=>h(RouteFrame,{key:owner+':'+(stack.length-frames.length+i)+':'+JSON.stringify(r),shared,queries,dirty,leave,back,route:r,active:r===route,drawer:i>0})))))
}
function Utility({sessionId,useDocumentPortal}){
 const [open,set]=React.useState(false),Portal=useDocumentPortal()
 const [target,change]=React.useState(()=>activeChats.get(sessionId))
 useSignal('gl-chat',t=>{if(t.sessionId===sessionId)change(t.clear?null:t)})
 useSignal('clearChats',()=>change(null))
 React.useEffect(()=>{change(activeChats.get(sessionId))},[sessionId])
 React.useEffect(()=>{currentSession=sessionId;set(false)},[sessionId]);useSignal('closeSide',()=>set(false))
 return h(React.Fragment,null,target?.sessionId===sessionId&&target&&h('button',{type:'button',className:'gl-toggle gl-context-link',title:'返回 '+target.project+' · '+chatTitle(target.route),onClick:()=>navigate(target.route.page,target.route)},'↩ '+target.project.split('/').pop()+' · '+chatTitle(target.route)),h('button',{type:'button',title:'GitLab 工作台','aria-label':'GitLab 工作台','aria-expanded':open,className:'gl-toggle',onClick:()=>set(!open)},h(Mark,{size:17})),open&&h(Portal,null,h(Workspace,{compact:true,sessionId,close:()=>set(false)})))
}
slot('shell.overlay',{id:panelId},Feedback)
slot('shell.overlay',{id:panelId+'-pipeline-alerts'},PipelineAlerts)
slot('sidebar.panellist',{id:panelId,label:'GitLab',order:6},Mark)
slot('main',{key:panelId},()=>h(Workspace,{sessionId:currentSession}))
ctx.effect(()=>{
 let active=true,release
  rpc('system.ping').then(v=>v==='1.2.2'?'v1-online':'version').catch(e=>e.message.includes('本机')?'access':'offline').then(status=>{
   if(active)release=ctx.slots.inject('conversation.session.header.utilities',()=>ctx.slots.register({name:'conversation.session.header.utilities',id:panelId+'-'+status,order:2},Utility))
 })
 return ()=>{active=false;if(typeof release==='function')release()}
})
