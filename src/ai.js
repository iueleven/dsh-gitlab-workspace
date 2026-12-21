;(()=>{
  const names={overview:'项目',issue:'Issue',mr:'合并请求',pipeline:'流水线',milestone:'里程碑',boards:'看板',issues:'Issue 列表',mrs:'合并请求列表',pipelines:'流水线列表',branches:'分支',develop:'开发',work:'我的工作',projects:'项目列表'}
  const syncAI=({sessionId,route,server,user})=>sessionId&&rpc('ai.sync',{sessionId,route:{page:route.page,p:route.p,id:route.id,ref:route.ref,branch:route.branch},server,userId:user.id})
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
  async function askAI(props,prompt,data){
    const sessionId=props.sessionId||await conversationId()
    if(!sessionId)throw Error('请先打开一个 DSH 对话，再从对话右上角进入 GitLab。')
    const text=requestText(props,prompt,data)
    await syncAI({...props,sessionId})
    const result=await ctx.sessions.using(sessionId,{source:'controllerOperation'},async ref=>(await ref.ready).session.prompt([{type:'text',text}],'queue'))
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
    React.useEffect(()=>{
      if(phase==='result'&&toolName==='gitlab_open')rpc('ai.consume',{sessionId,callId}).then(next=>{if(next)navigate(next.page,next)}).catch(notify)
    },[phase,callId,sessionId,!!route])
    const title=phase!=='result'?'GitLab 请求处理中…':result?.isError?'GitLab 请求失败':data?.title||'GitLab 请求结果'
    const rows=Array.isArray(data?.data)?data.data:[]
    const kind={issues:'issue',mrs:'mr',pipelines:'pipeline',milestones:'milestone',projects:'overview'}[route?.page]
    return h('section',{className:'glw',style:{paddingBlock:4,overflowWrap:'anywhere'}},
      h('div',{className:'row'},h('strong',null,title),route&&btn(route.draft?'编辑草稿':'打开'+(names[route.page]||'面板')+(route.id&&!route.draft?' '+route.id:''),()=>navigate(route.page,route),'link'),inspect&&btn('详情',inspect,'link')),
      kind&&rows.length>0&&h('details',null,h('summary',null,`本页 ${rows.length} 条`),rows.map(x=>{
        const id=['issue','mr'].includes(kind)?x.iid:x.id
        return h('div',{key:x.id},btn(x.path_with_namespace||`${id} · ${x.title||x.ref} ${x.status||''}`,()=>navigate(kind,kind==='overview'?{p:x.id}:{p:route.p,id}),'link'))
      })),
      result?.isError&&h('div',{className:'error'},raw?.slice(0,240)))
  }
  for(const key of ['gitlab_read','gitlab_open','gitlab_write'])slot('tool.call.toolview',{key},Card)
})();
