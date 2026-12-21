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
 const more=(label,...children)=>h('details',{className:'dv-more'},h('summary',null,label),row(...children))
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
 const draft=(go,{p,id,branch,base},issue)=>go('mr',{p,id:'new',draft:{source_branch:branch,target_branch:base,title:issue?.title||branch,description:id?`Closes #${id}`:''}})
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
  function Develop({route:{p,id,branch:initial,newBranch,base:startBase},project,go,user,sessionId,ask}) {
   const root=`/projects/${p}`,issuePath=`${root}/issues/${id}`
   const result=useLoad(()=>Promise.all([id?api(issuePath):null,all(branches(p))]),[p,id])
   const links=useLoad(()=>rpc('dev.links',{p,id,branch:initial}),[p,id,initial])
    const [base,setBase]=state(startBase||project.default_branch||''),[existing,setExisting]=state(!!initial),[name,setName]=state(newBranch||(id?`${id}-feature`:'')),[ref,setRef]=state(initial||base)
   const [mode,setMode]=state('local'),[path,setPath]=state(''),[assign,setAssign]=state(!!id),[label,setLabel]=state(''),[reuse,setReuse]=state(false)
    const [issueId,setIssueId]=state(id||''),[step,setStep]=state(''),[remoteOnly,setRemoteOnly]=state(false)
    const [picking,setPicking]=state(false),accept=value=>{setPath(value);setStep('')}
    async function selectFolder(){
       setPicking(true);setStep('')
       try{await pickFolder(ui(),path,accept)}catch(e){setStep(e.message)}finally{setPicking(false)}
    }
   const branch=existing?ref:name.trim(),clone=mode==='https'||mode==='ssh'
   return box('develop',title(id?`开发 Issue #${id}`:'分支开发'),loadView(result,([issue,refs])=>{
        const options=refs.map(b=>[b.name,b.name])
        if(base&&!refs.some(b=>b.name===base))options.unshift([base,base])
       const start=async()=>{
         const actions=[existing?`使用 ${branch}`:`从 ${base} 创建远程分支 ${branch}`,mode!=='none'&&`${clone?'克隆到':'检出到'} ${path}`,!remoteOnly&&(reuse?'关联当前会话':'创建 DSH 会话'),assign&&'指派给我',label&&`添加看板标签 ${label}`].filter(Boolean)
         if(!await confirmAction(`${project.path_with_namespace}\n${actions.join('\n')}\n已完成的步骤在后续失败时会保留。`))return
          let progress=''
          try {
            setStep('')
            const checked=mode==='none'?null:await rpc('dev.preflight',{p,branch,path:cleanPath(path),clone,ssh:mode==='ssh'})
           if(!existing){await api(branches(p),{},'POST',{branch,ref:base});setExisting(true);setRef(branch);result.reload();progress='已创建分支。'}
           let work={path:''}
           if(mode!=='none') {
              work=await rpc('dev.checkout',{p,branch,path:checked.path,clone,ssh:mode==='ssh'});setMode('local');setPath(work.path);progress+='已检出。'
           }
           const sid=remoteOnly?null:reuse?sessionId:await ctx.get('sessions').create(work.workspaceId?{workspaceId:work.workspaceId}:{})
           if(sid){await rpc('dev.link',{p,id,branch,base,sessionId:sid,path:work.path});links.reload();progress+='已关联会话。'}
           if(id&&(assign||label))await api(issuePath,{},'PUT',{...(assign?{assignee_ids:[...new Set([...(issue.assignees||[]).map(u=>u.id),user.id])]}:{}),...(label?{add_labels:label}:{})})
           setStep('');if(sid)ui().openSession(sid);else go('commits',{p,ref:branch})
           } catch(e){setStep(progress+(e.message==='无效操作'?'插件前后端版本不一致，请保存工作并完全退出 DSH NEXT 后重新打开。':e.message))}
       }
       return box('setup',issue?row(btn(issue.title,()=>go('issue',{p,id}),'link dv-name'),btn('AI 制定开发计划',()=>ask('结合需求制定开发计划',{p,id,branch,issue}),'link')):more('关联 Issue',field('Issue 编号',issueId,setIssueId),btn('加载 Issue',()=>go('develop',{p,id:+issueId,branch:initial}),'',!/^[1-9]\d*$/.test(issueId))),
         controls(choose('分支来源',existing?'existing':'new',v=>setExisting(v==='existing'),[['new','新建远程分支'],['existing','已有远程分支']]),choose(existing?'MR 目标分支':'基础分支',base,setBase,options),existing?choose('开发分支',ref,setRef,options):field('新分支名',name,setName,'feature/…')),
          controls(choose('本地仓库',mode,v=>{setMode(v);setStep('')},[['local','关联已有仓库'],['https','克隆 HTTP(S)'],['ssh','克隆 SSH'],['none','暂不关联仓库']]),mode!=='none'&&field(clone?'克隆目标目录（空目录）':'仓库根目录',path,accept,'选择文件夹或粘贴路径'),mode!=='none'&&btn(picking?'正在选择…':'选择目录',selectFolder,'',picking)),
          mode!=='none'&&h('div',{className:'dv-path-help'},muted(clone?'请选择空目录，或输入要新建的文件夹路径。':'请选择可信仓库的根目录，创建分支前会核对 origin。'),
            h('details',null,h('summary',null,'Windows 和 WSL 路径示例'),h('code',null,String.raw`D:\code\repo`),h('code',null,String.raw`\\wsl.localhost\Ubuntu\home\user\repo`),muted('也可粘贴映射盘路径。请替换为实际发行版和目录。'))),
         row(tick('关联 DSH 会话',!remoteOnly,v=>setRemoteOnly(!v)),!remoteOnly&&sessionId&&tick('复用当前会话',reuse,setReuse),issue&&row(avatar(user,22),tick('指派给我',assign,setAssign)),issue&&more(label?`看板标签 · ${label}`:'添加看板标签',field('标签名称',label,setLabel))),
          row(btn(remoteOnly?'确认分支操作':reuse?'关联当前会话':'创建并打开会话',start,'primary',picking||!base||!branch||(mode!=='none'&&!cleanPath(path))),step&&h('div',{role:'alert',className:'error'},step)))
    }),loadView(links,rows=>rows.length?box('sessions',h('h3',null,'已关联会话'),rows.map((link,i)=>h('section',{key:JSON.stringify([link.sessionId,link.branch,link.id,link.mr,link.path]),className:'dv-session'},
     box('sessionhead',row(h('strong',null,link.branch),link.id&&btn('#'+link.id,()=>go('issue',{p,id:link.id}),'link'),link.mr&&btn('!'+link.mr,()=>go('mr',{p,id:link.mr}),'link'),muted(link.sessionId.slice(0,8))),
      row(btn('继续会话',()=>ui().openSession(link.sessionId),i===0?'primary':'link'),more('更多',btn('查看提交',()=>go('commits',{p,ref:link.branch})),btn('创建 MR',()=>draft(go,link,result.data?.[0])),btn('解除关联',async()=>{if(await confirmAction('只移除此关联，保留分支、会话和本地仓库？')){await rpc('dev.unlink',link);links.reload()}},'danger')))),
     link.path&&h(Local,{link})))):null))
 }
 Object.assign(pages,{branches:Branches,commits:Commits,develop:Develop})
})();
