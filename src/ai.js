;(()=>{
  const names={overview:'项目',issue:'Issue',mr:'合并请求',pipeline:'流水线',milestone:'里程碑',boards:'看板',issues:'Issue 列表',mrs:'合并请求列表',pipelines:'流水线列表',branches:'分支',develop:'开发',work:'我的工作',projects:'项目列表'}
  const syncAI=({sessionId,route,server,user,account})=>sessionId&&rpc('ai.sync',{sessionId,route:{page:route.page,p:route.p,id:route.id,ref:route.ref,branch:route.branch},server,userId:user.id,...(account?.sessionId?{authSessionId:account.sessionId}:{})})
  // Only stable identifiers belong in the transcript. Descriptions, diffs and logs stay in GitLab.
  function requestText({route,project},prompt,data){
    const {p,id,page,sha}=route
    const path=project?.path_with_namespace
    const target=path?`${path}（项目 ID ${p}）`:`项目 ID ${p}`
    let item=''
    if(page==='commits'){
      const commit=sha||data?.sha
      if(!/^[a-f0-9]{7,64}$/i.test(commit))throw Error('缺少提交编号，请重新打开提交。')
      item=`提交 ${commit}`
    }else if(id&&id!=='new'){
      const kind={issue:'Issue #',develop:'Issue #',mr:'MR !',pipeline:'流水线 #',milestone:'里程碑 #'}[page]
      if(kind)item=kind+id
      if(page==='pipeline'&&Number.isSafeInteger(data?.job))item+=` 中的任务 #${data.job}`
    }
    const intent=prompt.trim().replace(/^请/,'').replace(/。提交或推送前/,'，提交或推送前')
    return `请针对 GitLab ${target}${item?'的 '+item:''}，${intent}`
  }
  async function askAI(props,prompt,data,{previewed=false}={}){
    const sessionId=props.sessionId||await conversationId()
    if(!sessionId)throw Error('请先打开一个 DSH 对话，再从对话右上角进入 GitLab。')
    const text=requestText(props,prompt,data)
    if(!previewed&&typeof confirmAction==='function'&&!await confirmAction('发送到 DSH 对话？',`${text}\n只发送以上项目、对象标识和请求。AI 可按需读取相关 GitLab 记录；结果在对话中核对，发布需另行确认。`,'发送到 DSH'))return
    await syncAI({...props,sessionId})
    const result=await ctx.sessions.using(sessionId,{source:'controllerOperation'},async ref=>{
      const {session}=await ref.ready
      if(props.account?.sessionId&&props.account.sessionId!==authSessionId)throw Error('账号已改变，请重新核对')
      return session.prompt([{type:'text',text}],'queue')
    })
    if(!result.ok)throw Error(result.error?.message||'发送失败，请重新打开对话')
    if(typeof activeChats!=='undefined'&&activeChats.delete(sessionId))signal('gl-chat',{sessionId,clear:true})
    await ctx.uiWorkspace.openSession(sessionId)
    ctx.layout?.selectPanel(null);signal('closeSide')
  }
  pages.askAI=askAI;pages.syncAI=syncAI
  function Card({phase,block,callId,toolName,sessionId,inspect}){
    const result=block?.result||block
    const raw=(result?.content||[]).find?.(x=>x.type==='text')?.text
    let data=result?.meta?.gitlab||result?.value
    try{if(raw)data=JSON.parse(raw)}catch{}
    const route=data?.route
    const [visible,setVisible]=React.useState(null)
    const owner=JSON.stringify([data?.server,data?.userId,sessionId,callId])
    useSignal('reauth',()=>setVisible(null))
    React.useEffect(()=>{
      if(phase!=='result'||!data?.server)return
      let live=true
      rpc('ai.visible',{server:data.server,userId:data.userId}).then(async ok=>{
        if(!ok||!live)return
        setVisible(owner)
        if(toolName==='gitlab_open'){
          const next=await rpc('ai.consume',{sessionId,callId})
          if(next&&live)navigate(next.page,next)
        }
      }).catch(()=>{if(live)setVisible(null)})
      return ()=>{live=false}
    },[phase,owner])
    if(phase==='result'&&data?.server&&visible!==owner)return h('section',{className:'glw'},'GitLab 记录 · 仅原账号可查看')
    const open=async(page,params)=>{
      if(data?.server&&!await rpc('ai.visible',{server:data.server,userId:data.userId})){setVisible(null);return}
      navigate(page,params)
    }
    const title=phase!=='result'?'GitLab 请求处理中…':result?.isError?'GitLab 请求失败':data?.title||'GitLab 请求结果'
    const rows=Array.isArray(data?.data)?data.data:[]
    const kind={issues:'issue',mrs:'mr',pipelines:'pipeline',milestones:'milestone',projects:'overview'}[route?.page]
    return h('section',{className:'glw',style:{paddingBlock:4,overflowWrap:'anywhere'}},
      h('div',{className:'row'},h('strong',null,title),route&&btn(route.draft?'编辑草稿':'打开'+(names[route.page]||'面板')+(route.id&&!route.draft?' '+route.id:''),()=>open(route.page,route),'link'),inspect&&btn('详情',inspect,'link')),
      data?.summary&&h('details',null,h('summary',null,'变更摘要'),h('div',{style:{whiteSpace:'pre-wrap'}},data.summary)),
      kind&&rows.length>0&&h('details',null,h('summary',null,`本页 ${rows.length} 条`),rows.map(x=>{
        const id=['issue','mr'].includes(kind)?x.iid:x.id
        return h('div',{key:x.id},btn(x.path_with_namespace||`${id} · ${x.title||x.ref} ${x.status||''}`,()=>open(kind,kind==='overview'?{p:x.id}:{p:route.p,id}),'link'))
      })),
      result?.isError&&h('div',{className:'error'},raw?.slice(0,240)))
  }
  for(const key of ['gitlab_read','gitlab_open','gitlab_write'])slot('tool.call.toolview',{key},Card)
})();
