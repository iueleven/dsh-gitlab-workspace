;(()=>{
 const state=React.useState, row=(...kids)=>h('div',{className:'row'},...kids), stack=(...kids)=>h('div',{className:'stack'},...kids)
 const muted=text=>h('span',{className:'muted'},text)
 const field=(label,value,set,placeholder='')=>h('label',{className:'stack'},label,h('input',{value,placeholder,onChange:e=>set(e.target.value)}))
 const choose=(label,value,set,options)=>h('label',{className:'stack'},label,h('select',{value,onChange:e=>set(e.target.value)},options.map(([v,t])=>h('option',{key:v,value:v},t))))
 const tick=(label,checked,set)=>h('label',null,h('input',{type:'checkbox',checked,onChange:e=>set(e.target.checked)}),' ',label)
 const branches=p=>`/projects/${p}/repository/branches`
 const title=t=>h('h2',null,t)
 const box=(name,...children)=>h('div',{className:'dv-'+name},...children)
 const controls=(...children)=>box('controls',...children)
 const author=c=>c.author||c.author_name?avatar(c.author||{name:c.author_name},22):null
 const meta=c=>box('meta',author(c),c.author?.name||c.author_name,c.short_id&&h('code',null,c.short_id),c.committed_date&&h('time',{dateTime:c.committed_date,title:new Date(c.committed_date).toLocaleString()},new Date(c.committed_date).toLocaleDateString()))
 const more=(label,...children)=>h('details',{className:'dv-more',onKeyDown:e=>{if(e.key==='Escape'&&e.currentTarget.open){e.stopPropagation();e.currentTarget.open=false;e.currentTarget.firstElementChild.focus()}}},h('summary',null,label),row(...children))
 const identity=()=>typeof authSessionId==='undefined'?null:authSessionId
 const ensure=owner=>{if(identity()!==owner)throw Error('登录状态已变化，请重新打开工作记录')}
 const readOnly=()=>typeof readOnlyAccount!=='undefined'&&readOnlyAccount
 const ui=()=>ctx.get('uiWorkspace')
 const cleanPath=value=>value.trim().replace(/^"(.*)"$/,'$1')
 const restart='当前 GitLab 工作台后端未加载目录选择功能。请保存工作，完全退出 DSH NEXT（包括托盘）后重新打开，仅刷新页面不会更新后端。'
 async function pickFolder(service,initial,accept){
   let value
   try{value=await service.pickDirectory()}
   catch(error){
     if(error?.name==='AbortError')return
     const info=await rpc('system.ping',{capabilities:true})
     if(!info?.folderPicker)throw Error(restart)
     try{value=await rpc('dev.pickFolder',{initial:cleanPath(initial)})}
     catch(e){throw e.message==='无效操作'?Error(restart):e}
   }
   if(value)accept(value)
 }
 const resumeWork=(go,{p,id,branch,sessionId})=>go('develop',{p,id,branch:id?undefined:branch,sourceSession:sessionId})
 async function openWork({p,id,branch,sessionId,path,mr}) {
   const rows=await rpc('dev.links',{p,id,branch,sessionId,path,mr})
   if(!rows.some(r=>r.sessionId===sessionId&&r.branch===branch&&r.path===path&&r.id===id&&r.mr===mr))throw Error('关联已变化，请重新核对')
   if(await ui().openSession(sessionId)===false)throw Error('会话无法打开，请重新绑定')
 }
 async function openMRs({p,branch,base}){
   const rows=await all(`/projects/${p}/merge_requests`,{state:'opened',source_branch:branch,target_branch:base,scope:'all'})
   return rows.filter(m=>m.state==='opened'&&m.source_branch===branch&&m.target_branch===base&&+m.source_project_id===+p&&+m.target_project_id===+p)
 }
 async function draft(go,link,issue){
   const {p,id,branch,base,sessionId}=link
   const matches=await openMRs(link)
   if(matches.length===1)return go('mr',{p,id:matches[0].iid})
   if(matches.length>1)return go('mrs',{p,source_branch:branch,target_branch:base})
   return go('mr',{p,id:'new',issueId:id,sessionId,draft:{source_branch:branch,target_branch:base,title:issue?.title||branch,description:id?`#${id}`:''}})
 }
 const denied=e=>/\b(?:401|403)\b|权限|无权|禁止|forbidden|unauthorized|denied/i.test(e.message)
 const problem=e=>e.message==='无效操作'?'插件前后端版本不一致，请保存工作并完全退出 DSH NEXT 后重新打开。':e.message
 async function completeIssue(action,retry=false){
   const {p,id,userId,label}=action,path=`/projects/${p}/issues/${id}`,owner=identity()
   const done=i=>label?i.labels?.includes(label):i.assignees?.some(u=>u.id===userId)
   try{
     const issue=await api(path)
     if(done(issue))return null
     if(!label&&!Array.isArray(issue.assignees))throw Error('无法核对当前负责人')
     const body=label?{add_labels:label}:{assignee_ids:[...issue.assignees.map(u=>u.id),userId]}
     if(retry&&!await confirmAction(`项目 ${p} #${id} · ${label?`添加标签 ${label}`:'指派给我'}，保留其他负责人和标签。`,'',`只重试${action.name}`))return action
     ensure(owner)
     if(retry&&!label){
       const latest=await api(path)
       if(done(latest))return null
       if(!Array.isArray(latest.assignees))throw Error('无法核对当前负责人')
       body.assignee_ids=[...latest.assignees.map(u=>u.id),userId]
     }
     const result=await api(path,{},'PUT',body)
     if(done(result))return null
     throw Error('GitLab 未确认变更')
   }catch(e){
     ensure(owner)
     if(!denied(e))try{if(done(await api(path)))return null}catch(readError){if(denied(readError))e=readError}
     return {...action,reason:problem(e),blocked:denied(e)||/\b(?:400|404|422)\b/.test(e.message)}
   }
 }
 function FollowUp({actions,go,onChange}){
   return actions.map(a=>h('div',{className:'dv-follow',key:a.name,role:'status'},
     `${a.name}未完成：${a.reason}。`,a.blocked?btn(`查看${a.name}要求`,()=>go('issue',{p:a.p,id:a.id}),'link'):
     btn(`只重试${a.name}`,async()=>{const next=await completeIssue(a,true);onChange(a,next)},'link'),a.blocked&&muted('请联系项目维护者核对编辑权限和项目规则。')))
 }
 function Branches({route:{p,create:creating,issue,ref},project,go}) {
   const [kind,setKind]=state(''),[search,setSearch]=state(''),[name,setName]=state(issue?`${issue}-`:''),[base,setBase]=state(ref||project.default_branch||'')
   const [created,setCreated]=state(null)
   const list=useLoad(()=>all(branches(p)),[p]),links=useLoad(()=>rpc('dev.links',{p}),[p])
   const create=async()=>{
     if(!await confirmAction(`从 ${base} 创建远程分支 ${name}？`))return
     await api(branches(p),{},'POST',{branch:name.trim(),ref:base});setCreated({branch:name.trim(),base,p,id:issue});setName('');setSearch('');setKind('');list.reload()
   }
   return stack(creating&&!created&&h('form',{className:'gl-branch-form stack',onSubmit:e=>e.preventDefault()},title(issue?`为 #${issue} 创建分支`:'创建远程分支'),row(h('label',{className:'stack'},'新分支名',h('input',{autoFocus:true,value:name,placeholder:'feature/…',onChange:e=>setName(e.target.value)})),field('基础分支或提交',base,setBase),btn('创建分支',create,'primary',!base||!name.trim()||name.trim()===`${issue}-`),btn('取消',()=>go('branches',{p})))),
    creating&&!created&&row(btn('绑定目录并创建分支',()=>go('develop',{p,id:issue,newBranch:name.trim(),base}),'link',!base||!name.trim()||name.trim()===`${issue}-`)),
    created&&row(badge('已创建 '+created.branch,'good'),btn('检出并开发',()=>go('develop',{p,id:issue,branch:created.branch}),'primary'),btn('发起 MR',()=>draft(go,created))),
    controls(h('input',{type:'search','aria-label':'搜索分支',placeholder:'分支、提交人、说明或 SHA',value:search,onChange:e=>setSearch(e.target.value)}),
     h('select',{'aria-label':'分支范围',value:kind,onChange:e=>setKind(e.target.value)},Object.entries({'':'全部分支',open:'未合并',merged:'已合并',protected:'受保护',free:'未保护',linked:'关联会话'}).map(([k,v])=>h('option',{key:k,value:k},v))),
     (kind||search)&&btn('重置',()=>{setSearch('');setKind('')},'link'),btn('开始开发',()=>go('develop',{p}),creating||created?'':'primary')),
    links.error&&muted(links.error),loadView(list,items=>{
     const words=search.trim().toLowerCase().split(/\s+/)
     if(kind==='linked'&&links.loading)return muted('正在读取关联会话…')
     const sessions=new Map()
     for(const l of links.data||[]){if(!sessions.has(l.branch))sessions.set(l.branch,new Set());sessions.get(l.branch).add(l.sessionId)}
     const filtered=items.filter(b=>{
       if(kind&&!({open:!b.default&&!b.merged,merged:b.merged,protected:b.protected,free:!b.protected,linked:sessions.has(b.name)})[kind])return false
       const text=[b.name,b.commit?.author_name,b.commit?.author?.name,b.commit?.title,b.commit?.id,b.commit?.short_id].join(' ').toLowerCase()
       return words.every(w=>text.includes(w))
     })
     if(!filtered.length)return muted(items.length?'没有匹配的分支，试试重置筛选':'仓库暂无分支')
     return box('list',muted(`显示 ${filtered.length} / ${items.length} 个分支`),filtered.map(b=>h('section',{className:'dv-branch',key:b.name},
       box('info',row(btn(b.name,()=>go('commits',{p,ref:b.name}),'link dv-name'),b.default&&badge('默认','good'),b.protected&&badge('受保护'),b.merged&&badge('已合并')),
         b.commit&&row(meta(b.commit),h('span',{className:'dv-description',title:b.commit.title},b.commit.title))),
       row(btn(sessions.has(b.name)?`${sessions.get(b.name).size} 个会话`:'检出与开发',()=>go('develop',{p,branch:b.name}),'link'),!b.default&&more('更多',btn('创建 MR',()=>draft(go,{p,branch:b.name,base:project.default_branch})),
       !b.default&&!b.protected&&btn('删除分支',async()=>{
         if(await confirmAction(`删除远程分支 ${b.name}？${b.merged?'':'该分支尚未合并。'}本地分支和会话保留。`)){
           await api(`${branches(p)}/${enc(b.name)}`,{},'DELETE');list.reload()
         }
       },'danger'))))))
    }))
 }
 function CommitDetail({route:{p,ref,sha,path='',historyPage=1},project,go,ask}) {
   const branch=ref||project.default_branch||'',root=`/projects/${p}/repository/commits/${enc(sha)}`
   const result=useLoad(()=>Promise.all([api(root),all(root+'/diff')]),[root])
   return stack(btn('返回提交列表',()=>go('commits',{p,ref:branch,path,historyPage}),'link dv-back'),loadView(result,([c,diffs])=>stack(
    title(c.title),row(meta(c),more('完整 SHA',h('code',null,c.id))),
    c.message?.trim()!==c.title&&box('body',c.message?.startsWith(c.title)?c.message.slice(c.title.length).trim():c.message),
    box('stats',`${diffs.length} 个文件`,h('span',{className:'good'},`+${c.stats?.additions??'—'}`),h('span',{className:'bad'},`−${c.stats?.deletions??'—'}`),btn('AI 解读变更',()=>ask('解释本次提交的变更和风险',{p,sha,ref:branch,commit:c,diffs}),'primary')),
    box('list',diffs.map((d,i)=>h('details',{key:i,open:i===0,className:'dv-diff'},h('summary',null,d.renamed_file?`${d.old_path} → ${d.new_path}`:d.new_path),h('pre',{className:'scroll',tabIndex:0},d.diff||'二进制文件或差异超出 GitLab 返回限制')))))))
 }
 function Commits(props){return h(props.route.sha?CommitDetail:History,props)}
 function History({route:{p,ref,path='',historyPage=1},project,go}){
   const [branch,setBranch]=state(ref||project.default_branch||''),[initial,setInitial]=state(historyPage)
   const [filter,setFilter]=state(path),[query,setQuery]=state(path)
   const result=useFeed(page=>api(`/projects/${p}/repository/commits`,{ref_name:branch,page,per_page:30,...(query?{path:query}:{})}),[p,branch,query],30,initial)
   const refs=useLoad(()=>all(branches(p)),[p])
   const choices=[...new Set([branch,...(refs.data||[]).map(b=>b.name)])]
   return stack(h('h2',{className:'dv-title'},'提交'),h('form',{className:'dv-history',role:'search',onSubmit:e=>{e.preventDefault();setQuery(filter);setInitial(1)}},
    h('select',{'aria-label':'分支',value:branch,onChange:e=>{setBranch(e.target.value);setInitial(1)}},choices.map(n=>h('option',{key:n,value:n},n||'默认分支'))),
    h('input',{type:'search','aria-label':'文件路径',placeholder:'文件路径',value:filter,onChange:e=>setFilter(e.target.value)}),h('button',{type:'submit'},'筛选'),
    query&&btn('清除',()=>{setQuery('');setFilter('');setInitial(1)},'link')),refs.error&&muted(refs.error),
    loadView(result,rows=>stack(box('list',rows.map((c,i)=>h('div',{key:c.id,className:'dv-commit'},btn(c.title,()=>go('commits',{p,ref:branch,path:query,historyPage:initial+Math.floor(i/30),sha:c.id}),'link dv-name'),meta(c)))),!rows.length&&muted(query?'此路径暂无提交':'暂无提交'),h(FeedEnd,{feed:result}))))
 }
 function Local({link}) {
   const [message,setMessage]=state(link.id?`Refs #${link.id} `:''),[stage,setStage]=state(false)
   const result=useLoad(()=>rpc('dev.status',link),[link.path,link.branch])
   return box('local',row(h('code',null,link.path),btn('刷新状态',result.reload,'link')),loadView(result,s=>{
     const args={...link,head:s.head,status:s.status}
     if(s.branch!==link.branch)return row(muted(`当前分支 ${s.branch||'HEAD 已分离'}`),btn('切换分支',async()=>{
       if(await confirmAction(`在 ${link.path} 检出 ${link.branch}？`)){await rpc('dev.checkout',link);result.reload()}
     }))
     return stack(row(!s.status&&muted('工作区干净'),h('code',null,s.head.slice(0,10)),btn('推送',async()=>{
       if(await confirmAction(`将 ${s.head} 推送到 origin/${s.branch}？不包含未提交的更改。`)){
         await rpc('dev.push',args);notify('推送成功');result.reload()
       }
     })),s.status?stack(h('pre',{className:'scroll'},s.status),field('提交说明',message,setMessage),row(tick('暂存全部更改，包括新文件',stage,setStage),btn(stage?'提交全部更改':'提交已暂存更改',async()=>{
       if(await confirmAction(`在 ${s.branch} 提交${stage?'全部更改（含新文件）':'已暂存更改'}？\n${message}\n${s.status}`)){
         await rpc('dev.commit',{...args,message,all:stage});result.reload();setMessage('');setStage(false)
       }
      },'primary',!message.trim()))):null)
   }))
 }
 function WorkRow({link,go,issue,refs,single,edit,reload}){
   const [error,setError]=state('')
   const mrs=useLoad(()=>openMRs(link),[link.p,link.branch,link.base])
   const {p,id,branch,sessionId,mr,path}=link
   const ref=refs?.find(b=>b.name===branch)
   const recent=ref?.commit?.committed_date||link.updatedAt
   async function resume(){
     try{setError('');await openWork(link)}catch(e){setError(`${problem(e)}。可重新绑定，保留原 Issue 和 MR。`)}
   }
   return h('section',{className:'dv-session'},
     box('sessionhead',row(h('strong',null,branch),id&&btn('#'+id,()=>go('issue',{p,id}),'link'),mr&&!mrs.data?.some(m=>m.iid===mr)&&btn('!'+mr,()=>go('mr',{p,id:mr}),'link')),
       row(btn('继续会话',resume,single?'primary':''),btn('重新绑定',edit,'link'),more('更多',btn('查看提交',()=>go('commits',{p,ref:branch})),btn('解除关联',async()=>{if(await confirmAction(`移除 ${branch} 和会话 ${sessionId} 的本机关联？保留分支、会话和本地仓库。`,'','解除关联')){await rpc('dev.unlink',link);reload()}},'danger')))),
     muted(`会话 ${sessionId} · ${recent?`${ref?.commit?.committed_date?'最近提交':'关联于'} ${new Date(recent).toLocaleString()}`:'最近活动待核实'}`),
     refs&&!ref&&h('div',{className:'warn'},'未找到远程分支，请核对权限或重新绑定。'),
     error&&h('div',{role:'alert',className:'error'},error),
     mrs.error&&muted('开放 MR 待核实，请重试查询。'),
     loadView(mrs,items=>items.length?row(...items.map(m=>btn(`查看 !${m.iid}`,()=>go('mr',{p,id:m.iid}),'link'))):btn('创建 MR',async()=>{try{await draft(go,link,issue)}catch(e){setError(`开放 MR 待核实：${problem(e)}`);mrs.reload()}},'link')),
     path?h(Local,{link}):muted('未关联本地仓库'))
 }
 function Develop(props){
   const {route:{p,id,branch:initial,sourceSession},project,go,server}=props
   const result=useLoad(()=>Promise.all([id?api(`/projects/${p}/issues/${id}`):null,all(branches(p))]),[p,id])
   const links=useLoad(()=>rpc('dev.links',{p,id,branch:id?undefined:initial}),[p,id,initial])
   const [editing,setEditing]=state(null),[notice,setNotice]=state('')
   const pendingKey=`dev-follow:${p}:${id||'-'}`
   const [pending,setPending]=state(()=>pref(pendingKey,[]))
   function update(actions){setPending(actions);savePref(pendingKey,actions.length?actions:null)}
   function finish(actions,summary){
     update(actions);setNotice(summary);setEditing(null);links.reload();result.reload()
   }
   return box('develop',title(id?`开发 Issue #${id}`:'分支开发'),muted([server,project.path_with_namespace].filter(Boolean).join(' · ')),
     notice&&h('div',{role:'status'},notice),pending.length>0&&h(FollowUp,{actions:pending,go,onChange:(a,next)=>{
       update(pending.flatMap(x=>x===a?next?[next]:[]:[x]));if(!next)setNotice(`${a.name}已核实完成。`)
     }}),links.error&&muted('无法核对已有会话，请先重试。'),
     loadView(links,rows=>{
       const setup=!rows.length||editing
       return stack(rows.length>0&&box('sessions',h('h3',null,rows.length===1?'继续上次工作':'选择要继续的工作'),
         rows.map(link=>h(WorkRow,{key:JSON.stringify([link.sessionId,link.branch,link.id,link.mr,link.path]),link,go,issue:result.data?.[0],refs:result.data?.[1],single:rows.length===1&&!setup,edit:()=>setEditing(link),reload:links.reload})),
         !setup&&more('更多操作',btn('另起分支',()=>setEditing({})))),
         editing&&btn('取消，返回已有会话',()=>setEditing(null),'link'),
         (setup||result.error)&&loadView(result,([issue,refs])=>setup&&h(Setup,{...props,key:JSON.stringify(editing),sessionId:sourceSession||props.sessionId,previous:editing?.sessionId?editing:null,another:!!editing&&!editing.sessionId,issue,refs,finish})))
     }))
 }
 function Setup({route:{p,id:routeId,branch:routeBranch,newBranch,base:startBase},project,go,user,sessionId,ask,issue,refs,previous,another,finish,server}) {
   const id=previous?.id||routeId,initial=another?null:previous?.branch||routeBranch
   const [base,setBase]=state(previous?.base||startBase||project.default_branch||''),[existing,setExisting]=state(!!initial),[name,setName]=state(newBranch||(id?`${id}-feature`:'')),[ref,setRef]=state(initial||base)
   const [mode,setMode]=state(previous&&!previous.path?'none':'local'),[path,setPath]=state(previous?.path||''),[assign,setAssign]=state(!!id&&!previous&&!readOnly()),[label,setLabel]=state(''),[reuse,setReuse]=state(false)
   const [original,setOriginal]=state(!!previous),[busy,setBusy]=state(false),[partial,setPartial]=state(null),[candidate,setCandidate]=state(null)
    const [issueId,setIssueId]=state(id||''),[step,setStep]=state(''),[remoteOnly,setRemoteOnly]=state(false)
    const [picking,setPicking]=state(false),accept=value=>{setPath(value);setStep('')}
    async function selectFolder(){
       setPicking(true);setStep('')
       try{await pickFolder(ui(),path,accept)}catch(e){setStep(e.message)}finally{setPicking(false)}
    }
   const branch=existing?ref:name.trim(),clone=mode==='https'||mode==='ssh'
        const options=refs.map(b=>[b.name,b.name])
        if(base&&!refs.some(b=>b.name===base))options.unshift([base,base])
   if(existing&&ref&&!options.some(([n])=>n===ref))options.unshift([ref,ref+'（待核实）'])
   const [uncertain,setUncertain]=state('')
   async function start(){
     if(busy)return
     const owner=identity()
     setBusy(true)
     let progress='',stage='预检'
     try {
       setStep('')
       if(previous&&!(await rpc('system.ping',{capabilities:true}))?.rebind)throw Error('无效操作')
       if(existing&&!partial){
         const remote=await api(`${branches(p)}/${enc(branch)}`)
         if(remote?.name!==branch)throw Error('无法核对远程分支，请选择可访问的分支')
       }
       const checked=partial||mode==='none'?null:await rpc('dev.preflight',{p,branch,path:cleanPath(path),clone,ssh:mode==='ssh'})
       const selected=original?previous.sessionId:reuse?sessionId:null
       const actions=[previous&&`重新绑定 ${previous.branch} · ${previous.sessionId}，保留 Issue 和 MR`,existing?`使用 ${branch}`:`从 ${base} 创建远程分支 ${branch}`,checked&&`${clone?'克隆到':'检出到'} ${checked.path}`,!remoteOnly&&(partial?`仅补关联会话 ${partial.sessionId}`:selected?`关联会话 ${selected}`:'创建 DSH 会话'),assign&&`指派 #${id} 给我，保留其他负责人`,label&&`为 #${id} 添加标签 ${label}，保留其他标签`].filter(Boolean)
       ensure(owner)
       if(!await confirmAction(`${server||''} ${project.path_with_namespace}`,`${actions.join('\n')}\n已完成的步骤在后续失败时会保留。`,previous?'确认重新绑定':'确认开始开发'))return
       ensure(owner)
       if(!existing&&!partial){
         stage='创建分支'
         await api(branches(p),{},'POST',{branch,ref:base});setExisting(true);setRef(branch);progress=`分支 ${branch} 已创建。`
       }
       let work={path:partial?.path||''}
       if(checked) {
         stage='检出'
         work=await rpc('dev.checkout',{p,branch,path:checked.path,clone,ssh:mode==='ssh'});setMode('local');setPath(work.path);progress+='已检出。'
       }
       stage='创建会话'
       const sid=remoteOnly?null:partial?.sessionId||selected||await ctx.get('sessions').create(work.workspaceId?{workspaceId:work.workspaceId}:{})
       ensure(owner)
       if(!sid&&!remoteOnly)throw Error('DSH 未返回会话编号')
       if(sid){
         stage='关联会话'
         const link={p,id,branch,base,sessionId:sid,path:work.path,mr:previous?.mr}
         if(!selected&&!partial)progress+=`会话 ${sid} 已创建。`
         setPartial(selected?null:link)
         await rpc(previous?'dev.rebind':'dev.link',{...link,previous})
       }
       const failures=[]
       if(id)for(const action of [assign&&{name:'指派',userId:user.id},label&&{name:'标签',label}].filter(Boolean)){
         const failure=await completeIssue({...action,p,id})
         ensure(owner)
         if(failure)failures.push(failure)
       }
       let summary=`分支 ${branch}${sid?' 和会话':''}已就绪。`
       if(!failures.length&&sid)try{if(await ui().openSession(sid)===false)throw Error('会话无法打开')}catch(e){summary+=`${problem(e)}，请重新绑定。`}
       ensure(owner)
       finish(failures,summary)
       if(!sid&&!failures.length)go('commits',{p,ref:branch})
     }catch(e){
       if(owner!==identity())return
       let hint=problem(e)
       if(stage==='创建分支'){
         try{
           const found=await api(`${branches(p)}/${enc(branch)}`)
           if(found?.name===branch){setCandidate(found);hint+=`。存在同名分支 ${branch}（${found.commit?.short_id||'提交待核实'}），请先核对，未自动关联。`}
         }catch{setUncertain('分支');hint+='。创建结果待核对，请先检查远程分支。'}
       }
       if(stage==='创建会话'){setUncertain('会话');hint+='。创建结果待核对，请先检查 DSH 会话列表，已有会话请打开后选择复用。'}
       setStep(progress+stage+'未完成：'+hint)
     }finally{setBusy(false)}
   }
       return box('setup',issue?row(btn(issue.title,()=>go('issue',{p,id}),'link dv-name'),btn('AI 制定开发计划',()=>ask('结合需求制定开发计划',{p,id,branch,issue}),'link')):!previous&&more('关联 Issue',field('Issue 编号',issueId,setIssueId),btn('加载 Issue',()=>go('develop',{p,id:+issueId,branch:initial}),'',!/^[1-9]\d*$/.test(issueId))),
         h('fieldset',{className:'dv-fields',disabled:busy||!!partial},
         controls(choose('分支来源',existing?'existing':'new',v=>setExisting(v==='existing'),[['new','新建远程分支'],['existing','已有远程分支']]),choose(existing?'MR 目标分支':'基础分支',base,setBase,options),existing?choose('开发分支',ref,setRef,options):field('新分支名',name,setName,'feature/…')),
          controls(choose('本地仓库',mode,v=>{setMode(v);setStep('')},[['local','关联已有仓库'],['https','克隆 HTTP(S)'],['ssh','克隆 SSH'],['none','暂不关联仓库']]),mode!=='none'&&field(clone?'克隆目标目录（空目录）':'仓库根目录',path,accept,'选择文件夹或粘贴路径'),mode!=='none'&&btn(picking?'正在选择…':'选择目录',selectFolder,'',picking)),
          mode!=='none'&&h('div',{className:'dv-path-help'},muted(clone?'请选择空目录，或输入要新建的文件夹路径。':'请选择可信仓库的根目录，创建分支前会核对 origin。'),
            h('details',null,h('summary',null,'Windows 和 WSL 路径示例'),h('code',null,String.raw`D:\code\repo`),h('code',null,String.raw`\\wsl.localhost\Ubuntu\home\user\repo`),muted('也可粘贴映射盘路径。请替换为实际发行版和目录。'))),
         row(previous?tick('保留原会话',original,v=>{setOriginal(v);setReuse(false)}):tick('关联 DSH 会话',!remoteOnly,v=>setRemoteOnly(!v)),!original&&!remoteOnly&&sessionId&&tick('复用当前会话',reuse,setReuse),issue&&row(avatar(user,22),tick('指派给我',assign,setAssign)),issue&&more(label?`看板标签 · ${label}`:'添加看板标签',field('标签名称',label,setLabel)))),
         candidate&&btn(`使用已核对的 ${candidate.name}`,()=>{setRef(candidate.name);setExisting(true);setCandidate(null);setStep('')}),
         uncertain&&btn(`已核对${uncertain}列表，返回设置`,()=>{setUncertain('');setStep('')}),
         readOnly()&&muted('只读授权：请选择已有分支并取消指派及标签变更。修改 GitLab 需要 api 权限。'),
         row(btn(partial?'只重试关联':previous?'确认重新绑定':remoteOnly?'确认分支操作':reuse?'关联当前会话':'创建并打开会话',start,'primary',busy||picking||!!uncertain||!base||!branch||(!existing&&candidate?.name===branch)||(readOnly()&&(!existing||assign||!!label))||(mode!=='none'&&!cleanPath(path))),busy&&muted('正在核对操作…'),step&&h('div',{role:'alert',className:'error'},step)))
 }
 Object.assign(pages,{branches:Branches,commits:Commits,develop:Develop,resumeWork,openWork})
})();
