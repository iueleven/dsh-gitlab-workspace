;(()=>{
  const {useState,useEffect}=React
  const row=(...children)=>h('div',{className:'row'},...children)
  const stack=(...children)=>h('div',{className:'stack'},...children)
  const hint=text=>h('span',{className:'muted'},text)
  const title=text=>h('h3',null,text)
  const time=x=>x?new Date(x).toLocaleString('zh-CN',{hour12:false}):''
  const dateKey=d=>[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')
  const today=()=>dateKey(new Date())
  const past=d=>!!d&&d<today()
  const list=(items,render,empty='暂无记录')=>items.length?h('div',null,items.map((x,i)=>h('div',{key:i,style:{padding:'9px 0',borderBottom:'1px solid var(--line)',overflowWrap:'anywhere'}},render(x,i)))):hint(empty)
  const pick=(label,value,options,set)=>h('select',{'aria-label':label,value,onChange:e=>set(e.target.value)},Object.entries(options).map(([k,v])=>h('option',{key:k,value:k},v)))
  const field=(placeholder,value,set,type='search')=>h('input',{placeholder,'aria-label':placeholder,type,value,onChange:e=>set(e.target.value),style:{maxWidth:'100%',minWidth:0}})
  const form=(run,...children)=>h('form',{className:'row',onSubmit:e=>{e.preventDefault();run()}},...children,h('button',{type:'submit',className:'primary'},'搜索'))
  const modules={resume:'继续上次工作',priority:'待我处理',plan:'今日计划',releases:'里程碑',activity:'最近动态',metrics:'工作概览',calendar:'我的活动',following:'关注项目'}
  const reasons={failed:'当前必要检查失败',late:'分配给我的 Issue 已逾期',review:'等待我审查',ready:'待我合并',comments:'待办中有新评论',mine:'我的 MR',issues:'分配给我的开放 Issue',todos:'GitLab 待办'}
  const queues={issues:'我的 Issue',review:'待我审查',mine:'我的 MR',ready:'待我合并',failed:'当前 CI 阻塞',todos:'待办',comments:'相关新评论'}
  const workKinds={...queues,unknown:'待核实 MR',history:'失败历史 · 近 30 天'}
  const defaults={modules:Object.keys(modules),priority:Object.keys(reasons),hidden:[],follow:[],pin:[],recent:[]}
  function prefsKey({user,server}){return `glw.dashboard.v1:${server}:${user.id}`}
  function readPrefs(key){
    let saved
    try{saved=JSON.parse(localStorage.getItem(key))}catch{}
    const next={}
    for(const [name,def] of Object.entries(defaults)){
      const values=Array.isArray(saved?.[name])?saved[name]:[]
      next[name]=[...new Set([...values,...def])].filter(k=>def.length?def.includes(k):name==='hidden'?Object.hasOwn(modules,k):Number.isSafeInteger(k)&&k>0)
    }
    next.view=saved?.view==='management'?'management':'personal'
    if(Array.isArray(saved?.modules)&&!saved.modules.some(k=>k==='plan'||k==='resume')){
      next.modules=next.modules.filter(k=>k!=='plan'&&k!=='resume')
      next.modules.splice(next.modules.indexOf('metrics')+1,0,'plan','resume')
    }
    if(Array.isArray(saved?.modules)&&!saved.modules.includes('calendar')){
      next.modules=next.modules.filter(k=>k!=='calendar')
      next.modules.splice(next.modules.indexOf('metrics')+1,0,'calendar')
    }
    return next
  }
  function usePrefs(props){
    const key=prefsKey(props),[,tick]=useState(0)
    return [readPrefs(key),patch=>{
      try{localStorage.setItem(key,JSON.stringify({...readPrefs(key),...patch}));tick(x=>x+1)}catch{notify('无法保存本地偏好，请检查浏览器存储权限')}
    }]
  }
  const toggle=(ids,id)=>ids.includes(id)?ids.filter(x=>x!==id):[id,...ids]
  const addRecent=(recent,id)=>[id,...recent.filter(x=>x!==id)].slice(0,30)
  function followActions(x,prefs,save){
    const followed=prefs.follow.includes(x.id),pinned=prefs.pin.includes(x.id)
    return row(btn(followed?'取消关注':'关注',()=>save({follow:toggle(prefs.follow,x.id),pin:prefs.pin.filter(id=>id!==x.id)})),followed&&btn(pinned?'取消置顶':'置顶',()=>save({pin:toggle(prefs.pin,x.id)})))
  }
  const sortedFollow=prefs=>[...new Set([...prefs.pin,...prefs.follow])].filter(i=>prefs.follow.includes(i))
  async function mapLimit(items,fn){
    const output=[];let next=0
    await Promise.all(Array.from({length:Math.min(items.length,4)},async()=>{
      while(next<items.length){const i=next++;output[i]=await fn(items[i])}
    }))
    return output
  }
  async function partial(items,fn){
    const errors=[]
    const data=await mapLimit(items,async x=>{try{return await fn(x)}catch(e){errors.push(`${x.path_with_namespace||x.id||x}：${e.message}`);return []}})
    return {items:data.flat(),errors}
  }
  const warning=errors=>errors?.length?h('details',{className:'error'},h('summary',null,`${errors.length} 项数据未能读取，结果可能不完整`),errors.join(' · ')):null
  const projectName=x=>x.path_with_namespace||x.name_with_namespace||x.name||`项目 ${x.id}`
  const projectsById=ids=>partial(ids,id=>api(`/projects/${id}`))
  const entry=(go,page,p,id,label,extra={})=>btn(label,()=>go(page,{p,id,...extra}),'link')
  const workPath=x=>x.references?.full?.split(/[#!]/)[0]||x.project?.path_with_namespace||x.project?.name_with_namespace||x.project?.name||x.projectName
  const pathOf=x=>workPath(x)||workPath(x.target||{})||`项目 ${x.project_id||x.project?.id||x.target?.project_id}`
  const mrRef=ref=>Number(/^refs\/merge-requests\/(\d+)\/(?:head|merge|train)$/.exec(ref)?.[1])||null
  const canMerge=x=>!x.draft&&!x.work_in_progress&&(x.detailed_merge_status?x.detailed_merge_status==='mergeable':x.merge_status==='can_be_merged')
  const isNote=x=>!!x.note||!!x.note_id||/^(commented|directly_addressed|mentioned)$/.test(x.action_name)&&!!x.target_url?.includes('#note_')
  const stamp=x=>x.updated_at||x.created_at||x.committed_date
  const byTime=(a,b)=>Date.parse(stamp(b))-Date.parse(stamp(a))
  function targetLink(go,x){
    const t=x.target||x,p=x.project_id||x.project?.id||t.project_id,id=t.iid||x.note?.noteable_iid||x.target_iid
    const type=x.note?.noteable_type||x.target_type||t.type
    const label=x.target_title||t.title||x.body||x.push_data?.commit_title||x.push_data?.ref||type||'查看项目'
    if(p&&id&&['Issue','WorkItem','MergeRequest'].includes(type))return entry(go,type==='MergeRequest'?'mr':'issue',p,id,`${type==='MergeRequest'?'!':'#'}${id} ${label}`)
    if(p&&type==='Milestone'&&(x.target_id||t.id))return entry(go,'milestone',p,x.target_id||t.id,label)
    if(p&&type==='Pipeline')return entry(go,'pipeline',p,x.target_id||t.id,`流水线 #${x.target_id||t.id} · ${{failed:'失败',success:'通过',canceled:'已取消',running:'运行中',pending:'等待中',skipped:'已跳过',manual:'手动执行'}[x.status]||x.status||'查看详情'}`)
    if(p&&(x.push_data||type==='Commit'))return entry(go,'commits',p,undefined,label,{sha:x.push_data?x.push_data.commit_to:t.id,ref:x.push_data?.ref})
    return p?entry(go,'overview',p,undefined,label):label
  }
  const plain=s=>String(s||'').replace(/<!--[\s\S]*?-->/g,'').replace(/\*\*|`/g,'').replace(/\s+/g,' ').trim()
  const shortTime=s=>{if(!s)return '';const d=new Date(s);return dateKey(d)===today()?d.toLocaleTimeString('zh-CN',{hour:'2-digit',minute:'2-digit'}):`${d.getMonth()+1}月${d.getDate()}日`}
  function workRow(go,k,x,done){
    const todo=['comments','todos'].includes(k),ci=k==='failed',issue=k==='issues'||k==='late',t=todo?x.target||{}:x
    const type=todo?x.target_type:ci?'Pipeline':issue?'Issue':'MergeRequest',id=type==='Pipeline'?t.id:t.iid||t.id,p=x.project?.id||x.project_id||t.project_id
    const route={Issue:'issue',WorkItem:'issue',MergeRequest:'mr',Pipeline:'pipeline',Milestone:'milestone'}[type]
    const mr=ci&&mrRef(t.ref),detail=ci?x.mergeRequest:t
    const title=ci?(mr?`!${mr} ${plain(detail?.title)||'合并请求'}`:`${plain(t.name||t.ref)||'流水线'} · 构建失败`):plain(t.title||x.body||type)
    const branch=detail?.source_branch&&[detail.source_branch,detail.target_branch].filter(Boolean).join(' → ')
    const snippet=[todo&&x.note?.body,todo&&x.body,detail?.description,branch,detail?.milestone?.title,detail?.labels?.join('、'),ci&&t.sha?.slice(0,8)].map(plain).find(s=>s&&s!==title)?.slice(0,200)
    return h('div',{className:'gl-task'},h('button',{className:'gl-task-open',onClick:()=>go(route&&id?route:'overview',{p,id}),title},
      h('span',{className:'gl-symbol gl-'+k,title:reasons[k]||queues[k]},glyph(k,19)),
      h('span',{className:'gl-task-body'},h('b',null,title),snippet&&snippet!==title&&h('span',{className:'gl-snippet'},snippet),
      h('span',{className:'gl-meta'},[ci?`流水线 #${id} 失败`:id&&(type==='MergeRequest'?'!':'#')+id,pathOf(x),x.author?.name||detail?.author?.name,x.due_date&&`截止 ${x.due_date}`].filter(Boolean).join('  ·  '))),
      h('time',null,shortTime(stamp(x)))),p&&t.iid&&['issue','mr'].includes(route)&&h(pages.PlanButton,{p,id,page:route,title,path:pathOf(x)}),done&&todo&&btn('标记完成',()=>done(x)))
  }
  const mrKey=x=>`${x.project_id}/${x.iid}`
  async function inspectWork(user,prefs,mine,review){
    const followed=await partial(prefs.follow||[],async p=>(await all(`/projects/${p}/merge_requests`,{state:'opened',scope:'all'})).map(x=>({...x,project_id:p})))
    const requests=[...new Map([...followed.items,...mine,...review].map(x=>[mrKey(x),x])).values()]
    const projects=[...new Set(requests.map(x=>x.project_id))]
    const rules=new Map(await mapLimit(projects,async p=>[p,await api(`/projects/${p}`).catch(()=>null)]))
    const items=await mapLimit(requests,async mr=>{
      let decision
      try{decision=await pages.loadDecision(mr,user,rules.get(mr.project_id))}
      catch(e){decision={key:'unknown',label:'待核实',reasons:[String(e.message||e)],errors:[String(e.message||e)]}}
      return {...mr,...decision.mr,decision}
    })
    return {items:items.filter(x=>!['closed','merged'].includes(x.decision.key)),errors:followed.errors}
  }
  function currentGroups(items){
    return {ready:items.filter(x=>x.decision.key==='mine'),failed:items.filter(x=>x.decision.blockingFailure),unknown:items.filter(x=>x.decision.key==='unknown')}
  }
  function mergeHistory(items,history){
    const groups=new Map()
    for(const x of history){
      const iid=mrRef(x.ref)||x.mergeRequest?.iid
      if(!iid)continue
      const key=`${x.project_id}/${iid}`
      if(!groups.has(key))groups.set(key,new Map())
      groups.get(key).set(x.id,x)
    }
    return items.map(x=>({...x,history:[...groups.get(mrKey(x))?.values()||[]].filter(y=>y.id!==x.decision.current?.id).sort(byTime)}))
  }
  async function getQueue(k,user,prefs){
    const open={scope:'all',state:'opened',order_by:'updated_at',sort:'desc'}
    if(['failed','unknown','ready','history'].includes(k)){
      const sources=await partial(['mine','review'],name=>getQueue(name,user,prefs).then(r=>r.items))
      if(k!=='history'){
        const results=await inspectWork(user,prefs,sources.items,[]),groups=currentGroups(results.items)
        return {items:groups[k],unknown:groups.unknown.length,errors:[...sources.errors,...results.errors]}
      }
      const ids=[...new Set([...(prefs.follow||[]),...sources.items.map(x=>x.project_id)])]
      const results=await failedPipelines(ids,sources.items)
      return {items:results.items.sort(byTime),errors:[...sources.errors,...results.errors]}
    }
    if(k==='todos'||k==='comments'){
      const items=await all('/todos',{state:'pending'})
      return {items:k==='comments'?items.filter(isNote):items}
    }
    if(k==='issues')return {items:await all('/issues',{...open,assignee_id:user.id})}
    const items=await all('/merge_requests',{...open,...(k==='review'?{reviewer_id:user.id}:{author_id:user.id})})
    return {items}
  }
  const scopeNote=k=>k==='history'?hint('近 30 天的失败记录，不代表当前阻塞。包含关注及相关 MR 项目。'):['ready','failed','unknown'].includes(k)?hint('关注项目、我创建或待我审查的开放 MR · 以最新提交为准'):null
  function Work(props){
    const {route,user,go}=props,[prefs]=usePrefs(props)
    const k=route.page==='todos'?'todos':Object.hasOwn(workKinds,route.kind)?route.kind:'issues'
    const result=useLoad(()=>getQueue(k,user,prefs),[k,user.id,props.server])
    async function done(todo){if(await confirmAction(`将「${todo.target?.title||todo.body||todo.id}」标为完成？`)){await api(`/todos/${todo.id}/mark_as_done`,{},'POST');result.reload()}}
    return stack(row(pick('工作类型',k,workKinds,kind=>go(kind==='todos'?'todos':'work',{kind})),btn('刷新',result.reload)),scopeNote(k),loadView(result,({items,errors,unknown})=>stack(warning(errors),unknown>0&&k!=='unknown'&&btn(`${unknown} 项待核实`,()=>go('work',{kind:'unknown'}),'link'),hint(`已读取 ${items.length} 项`),list(items,x=>x.decision?h(QueueItem,{go,k,x,retry:result.reload}):workRow(go,k==='history'?'failed':k,x,done),'当前范围没有匹配项'))))
  }
  function priorities(data,order){
    const groups={...data,late:(data.issues||[]).filter(x=>past(x.due_date))}
    const seen=new Set()
    return order.flatMap(k=>(groups[k]||[]).filter(x=>k!=='issues'||!past(x.due_date)).slice().sort(byTime).map(x=>({k,x}))).filter(({k,x})=>{
      const p=x.project_id||x.project?.id||x.target?.project_id,iid=x.target?.iid||x.iid
      if(!p||!iid)return true
      const type=['review','mine','ready','failed','unknown'].includes(k)||x.target_type==='MergeRequest'?'mr':x.target_type||'Issue',key=`${p}/${type}/${iid}`
      if(seen.has(key))return false
      seen.add(key);return true
    })
  }
  function QueueItem({go,k,x,retry}){
    const d=x.decision,t=x.target||x,p=x.project?.id||x.project_id||t.project_id,id=t.iid
    const mr=!!d||['review','ready','mine','unknown','failed'].includes(k)||x.target_type==='MergeRequest'
    if(!id||!p||x.target_type&&!['Issue','MergeRequest','WorkItem'].includes(x.target_type))return workRow(go,k,x)
    const page=mr?'mr':'issue',ref=(mr?'!':'#')+id,person=t.author||t.assignees?.[0]
    const review=k==='review'||x.forReview,owned=k==='mine'||x.owned
    const status=d?.key==='unknown'?'待核实':d?.blockingFailure?'CI 失败':d?.key==='review'&&review?'待我审查':d?.label||workKinds[k]||'已逾期'
    const failures=(x.history?.length||0)+(d?.current?.status==='failed'&&Date.parse(stamp(d.current))>=Date.now()-30*86400000?1:0)
    const meta=[`${pathOf(x)} ${ref}`,t.source_branch,t.due_date&&`截止 ${t.due_date}`,d?.nonBlockingFailure&&'非阻塞失败',failures>0&&`近 30 天失败 ${failures} 次`]
    const toggle=e=>{if(e.key==='Escape'&&e.currentTarget.open){e.stopPropagation();e.currentTarget.open=false;e.currentTarget.querySelector('summary').focus()}}
    return h('details',{className:'gl-inbox-row',onKeyDown:toggle},h('summary',null,
      h('span',{className:'gl-'+k},glyph(mr?'mine':'issues',17)),
      h('span',{className:'gl-inbox-body'},h('b',null,t.title||x.body),h('small',null,meta.filter(Boolean).join(' · '))),
      badge(status,status==='CI 失败'||k==='late'?'bad':d?.key==='mine'?'good':''),person&&h('span',{className:'gl-inbox-avatar',title:person.name},avatar(person,23)),h('span',{'aria-hidden':true},'›')),
      h('div',{className:'gl-inbox-expanded'},
        d&&hint([...new Set([owned&&'我发起的',review&&'指定我审查',...d.reasons||[],...d.errors||[]].filter(Boolean))].join(' · ')),
        row(d?.key==='unknown'&&btn('重新核实',retry),d?.current?.id&&btn(d.current.status==='failed'?'查看失败任务':`当前流水线 #${d.current.id}`,()=>go('pipeline',{p,id:d.current.id}),'link'),
          btn(mr?`查看 ${ref}`:'议题详情',()=>go(page,{p,id}),'link'),h(pages.PlanButton,{page,p,id,title:t.title,path:pathOf(x)})),
        x.history?.length>0&&h('details',{onKeyDown:toggle},h('summary',null,`近 30 天历史失败 · ${x.history.length} 次`),x.history.map(y=>h('div',{key:y.id},btn(`流水线 #${y.id} · ${time(stamp(y))}`,()=>go('pipeline',{p,id:y.id}),'link'))))))
  }
  function Inbox({go,data,errors,retry,pending,order,waits=[]}){
    const [filter,set]=useState('all'),[limit,more]=useState(6)
    const review=new Set((data.review||[]).map(mrKey)),mine=new Set((data.mine||[]).map(mrKey))
    const known=new Map((data.checked||[]).map(x=>[mrKey(x),x]))
    const items=priorities(data,[...order,'unknown']).map(({k,x})=>{
      const mr=x.target_type==='MergeRequest'?known.get(`${x.project?.id||x.project_id||x.target?.project_id}/${x.target?.iid}`):x
      return {k,x:mr?.decision?{...mr,forReview:review.has(mrKey(mr)),owned:mine.has(mrKey(mr))}:x}
    })
    const shown=items.filter(({k,x})=>filter==='all'||k===filter||filter==='review'&&x.forReview||filter==='mine'&&x.owned||filter==='unknown'&&x.decision?.key==='unknown')
    return h('div',{className:'gl-inbox'},
      h('div',{className:'gl-section-title'},row(title('待我处理'),badge(pending?'…':shown.length)),
        h('div',{className:'gl-inbox-tabs',role:'group','aria-label':'工作范围'},Object.entries({all:'全部',review:'待我审查',mine:'我发起的'}).map(([id,label])=>h('button',{type:'button',key:id,'aria-pressed':filter===id,onClick:()=>{set(id);more(6)}},label)))),
      errors.length>0&&row(warning(errors),btn('重试读取',retry)),
      waits.map(([source,r])=>h('div',{key:source,className:'row muted'},`仍在等待${source}`,r.cancel&&btn('停止等待',r.cancel))),
      shown.slice(0,limit).map(({k,x})=>h(QueueItem,{key:x.decision?'mr/'+mrKey(x):k+'/'+x.id,go,k,x,retry})),
      !shown.length&&hint(pending?'正在读取工作…':errors.length?'部分数据未取回':'没有匹配的工作'),
      row(shown.length>limit&&btn('显示更多',()=>more(limit+12),'link'),data.unknown?.length>0&&btn(`${data.unknown.length} 项待核实`,()=>go('work',{kind:'unknown'}),'link'),btn('我的工作',()=>go('work'),'link'),btn('失败历史',()=>go('work',{kind:'history'}),'link')))
  }
  function useQueue(k,{user,server},prefs,enabled){
    return useLoad(()=>enabled?getQueue(k,user,prefs):null,[user.id,server,enabled])
  }
  function useInbox(props,prefs){
    const enabled=!prefs.hidden.includes('metrics')||!prefs.hidden.includes('priority')
    const issues=useQueue('issues',props,prefs,enabled),review=useQueue('review',props,prefs,enabled)
    const mine=useQueue('mine',props,prefs,enabled),todos=useQueue('todos',props,prefs,enabled)
    const ready=enabled&&(!mine.loading||!!mine.data)&&(!review.loading||!!review.data)
    const ids=ready?[...new Set([...prefs.follow,...[...mine.data?.items||[],...review.data?.items||[]].map(x=>x.project_id).filter(Boolean)])]:[]
    const details=!prefs.hidden.includes('priority')
    const current=useLoad(()=>ready?inspectWork(props.user,prefs,mine.data?.items||[],review.data?.items||[]):null,[props.server,props.user.id,ready,prefs.follow.join(),(mine.data?.items||[]).map(mrKey).join(),(review.data?.items||[]).map(mrKey).join()])
    const history=useLoad(()=>ready&&details?failedPipelines(ids,[],false):null,[props.server,props.user.id,ready,ids.join(),details])
    const data={},errors=[],results={issues,review,mine,todos}
    for(const [key,r] of Object.entries(results)){
      if(r.error)errors.push(`${queues[key]}：${r.error}`)
      if(r.data?.items)data[key]=r.data.items
    }
    if(current.data?.items){
      const items=mergeHistory(current.data.items,history.data?.items||[]),byId=new Map(items.map(x=>[mrKey(x),x]))
      Object.assign(data,currentGroups(items))
      for(const k of ['mine','review'])if(data[k])data[k]=data[k].map(x=>byId.get(mrKey(x))).filter(Boolean)
      data.checked=items
      data.decisions=items.map(x=>x.decision)
    }
    if(data.todos)data.comments=data.todos.filter(isNote)
    for(const r of [current,history])errors.push(...r.data?.errors||[],...r.error?[r.error]:[])
    const sources={'我的 Issue':issues,'待我审查':review,'我的 MR':mine,'GitLab 待办':todos,'合并条件':current,'失败历史':history},loads=Object.values(sources)
    return {data,errors,waits:Object.entries(sources).filter(([,r])=>r.slow),pending:loads.some(r=>r.loading),retry:()=>{for(const r of loads)if(r===current||r.error||r.data?.errors?.length)r.reload()}}
  }
  async function failedPipelines(ids,known=[],details=true){
    const since=new Date(Date.now()-30*86400000).toISOString()
    const results=await partial(ids,async p=>{
      const base=`/projects/${p}`,rows=await all(base+'/pipelines',{status:'failed',updated_after:since})
      if(!details||!rows.length)return rows.map(x=>({...x,project_id:p}))
      const mrs=new Map(known.filter(x=>x.project_id===p).map(x=>[x.iid,x]))
      const missing=[...new Set(rows.map(x=>mrRef(x.ref)).filter(iid=>iid&&!mrs.has(iid)))]
      for(let i=0;i<missing.length;i+=80){
        try{
          const batch=await api(base+'/merge_requests',{scope:'all',state:'all',iids:missing.slice(i,i+80),per_page:100})
          for(const m of batch)mrs.set(m.iid,m)
        }catch{/* The pipeline stays usable when MR access is restricted. */}
      }
      let name=[...mrs.values()].map(workPath).find(Boolean)||rows.map(workPath).find(Boolean)
      if(!name){
        try{name=projectName(await api(base))}catch{name=rows[0].web_url?.split('/-/')[0].split('/').pop()}
      }
      return rows.map(x=>({...x,project_id:p,projectName:name,mergeRequest:mrs.get(mrRef(x.ref))}))
    })
    results.items.sort(byTime);return results
  }
  const dueSort=(a,b)=>(a.due_date||'9999').localeCompare(b.due_date||'9999')
  function Release({x,go}){
    const p=x.project_id
    const result=useLoad(()=>all(`/projects/${p}/milestones/${x.id}/issues`),[p,x.id])
    return stack(row(hint(x.projectName),entry(go,'milestone',p,x.id,x.title),x.due_date&&badge(`${past(x.due_date)?'已逾期':'截止'} ${x.due_date}`,past(x.due_date)?'bad':'')),loadView(result,issues=>{
      const unique=[...new Map(issues.map(i=>[i.id||i.iid,i])).values()],left=unique.filter(i=>i.state!=='closed'),done=unique.length-left.length
      return unique.length?stack(row(`${done} / ${unique.length} 已关闭`,btn(`查看剩余 ${left.length} 项`,()=>go('issues',{p,state:'opened',milestone:x.title}),'link'),hint(`议题逾期 ${left.filter(i=>past(i.due_date)).length}`)),h('progress',{max:unique.length,value:done,'aria-label':x.title})):hint('尚未排入议题')
    }))
  }
  const getReleases=x=>all(`/projects/${x.id}/milestones`,{state:'active'}).then(ms=>ms.map(m=>({...m,project_id:x.id,projectName:projectName(x)})).sort(dueSort))
  function ProjectStats({x,go,user,open}){
    const p=x.id,base=`/projects/${p}`,full=!!open
    const compact=useLoad(()=>full?null:all(base+'/merge_requests',{state:'opened'}),[p,full])
    const requests=open||compact
    const latest=useLoad(()=>api(base+'/pipelines',{per_page:1}),[p])
    const failures=useLoad(()=>full?all(base+'/pipelines',{status:'failed',updated_after:new Date(Date.now()-30*86400000).toISOString()}):null,[p,full])
    const count=useLoad(()=>x.open_issues_count??all(base+'/issues',{state:'opened'}).then(xs=>xs.length),[p,x.open_issues_count])
    const milestones=useLoad(()=>full?getReleases(x):null,[p,full])
    const mrs=requests.data,ci=latest.data,failed=failures.data,issues=x.open_issues_count??count.data,ms=milestones.data
    const errors=[compact,latest,failures,count,milestones].map(r=>r.error).filter(Boolean)
    return stack(warning(errors),
      h('div',{className:'gl-project-stats'},...[
       ['开放 Issue',issues,'issues',{},'issues'],['开放 MR',mrs?.length,'mrs',{},'mine'],
       ...(full?[['待我审查',mrs?.filter(m=>m.reviewers?.some(r=>r.id===user.id)).length,'mrs',{filter:'review'},'review']]:[]),
       ['可合并',mrs?.filter(canMerge).length,'mrs',{filter:'mergeable'},'ready'],
       ...(full?[['近 30 天失败 CI',failed?.length,'pipelines',{status:'failed',days:30},'failed']]:[]),
       ['最新 CI',ci?.length?({success:'通过',failed:'失败',running:'运行中',pending:'等待中',canceled:'取消'}[ci[0].status]||ci[0].status):'—',ci?.length?'pipeline':'pipelines',{id:ci?.[0]?.id},ci?.[0]?.status==='failed'?'failed':'ready']
      ].map(([label,n,page,args,tone])=>h('button',{key:label,className:'gl-stat gl-'+tone,onClick:()=>go(page,{p,...args})},h('span',null,glyph(tone,16),label),h('strong',null,n??'—')))),
      full&&ms?.length>0&&h('section',{className:'gl-version'},h('div',{className:'gl-section-title'},title('版本进度'),btn(`全部里程碑 (${ms.length})`,()=>go('milestones',{p}),'link')),h(Release,{x:ms[0],go})))
  }
  function Favorite({x,starred,reload}){
    const label=starred?'取消收藏':'收藏'
    return btn(label,async()=>{if(await confirmAction(`在 GitLab ${label}项目 ${projectName(x)}？`)){await api(`/projects/${x.id}/${starred?'unstar':'star'}`,{},'POST');reload()}})
  }
  function Projects(props){
    const {user,go}=props,[prefs,save]=usePrefs(props)
    const [kind,setKind]=useState('membership'),[text,setText]=useState(''),[q,setQ]=useState(''),[group,setGroup]=useState('')
    const groups=useLoad(()=>kind==='group'?all('/groups',{order_by:'name'}):Promise.resolve([]),[kind])
    const stars=useLoad(()=>all('/projects',{starred:true,simple:true}),[user.id,props.server])
    const result=useLoad(async()=>{
      if(kind==='recent'||kind==='follow'){
        const r=await projectsById(kind==='recent'?prefs.recent:sortedFollow(prefs));return {...r,items:r.items.filter(x=>projectName(x).toLowerCase().includes(q.toLowerCase()))}
      }
      if(kind==='group'&&!group||kind==='search'&&!q||kind==='starred')return {items:[]}
      const query={order_by:'last_activity_at',sort:'desc',...(q?{search:q}:{})}
      if(kind==='group')return {items:await all(`/groups/${group}/projects`,{...query,include_subgroups:true})}
      if(kind==='created')return {items:(await all('/projects',{...query,membership:true})).filter(x=>x.creator_id===user.id)}
      return {items:await all('/projects',{...query,...(kind==='membership'?{membership:true}:{})})}
    },[kind,q,group,user.id,prefs.follow.join(),prefs.pin.join()])
    const render=x=>h('div',{className:'gl-project'},h('button',{className:'gl-project-name',onClick:()=>go('overview',{p:x.id})},avatar(x,38),h('span',{className:'gl-person'},h('b',null,x.name),h('small',null,projectName(x),x.last_activity_at&&' · '+shortTime(x.last_activity_at))),x.archived&&badge('已归档')),row(btn('Issue',()=>go('issues',{p:x.id})),btn('MR',()=>go('mrs',{p:x.id})),followActions(x,prefs,save),stars.data&&h(Favorite,{x,starred:stars.data.some(y=>x.id===y.id),reload:stars.reload})))
    return stack(form(()=>setQ(text.trim()),pick('项目范围',kind,{membership:'我参与的',created:'我创建的',starred:'我的收藏',recent:'最近访问',follow:'已关注',group:'按群组',search:'搜索所有可见项目'},setKind),field('项目名称或路径',text,setText)),kind==='group'&&loadView(groups,gs=>pick('群组',group,{'':'选择群组',...Object.fromEntries(gs.map(g=>[g.id,g.full_path]))},setGroup)),stars.error&&row(hint(stars.error),btn('重新加载收藏',stars.reload)),kind==='starred'?loadView(stars,xs=>list(xs.filter(x=>projectName(x).toLowerCase().includes(q.toLowerCase())),render,'还没有匹配的收藏项目')):loadView(result,r=>stack(warning(r.errors),list(r.items,render,kind==='group'&&!group?'请先选择群组':kind==='search'&&!q?'输入项目名称开始搜索':'没有匹配的项目'))))
  }
  function Overview(props){
    const {go,project:x}=props,[prefs,save]=usePrefs(props),p=x.id
    useEffect(()=>{if(prefs.recent[0]!==p)save({recent:addRecent(prefs.recent,p)})},[p])
    const stars=useLoad(()=>all('/projects',{starred:true,simple:true}),[p])
    const open=useLoad(()=>all(`/projects/${p}/merge_requests`,{state:'opened',scope:'all',order_by:'updated_at',sort:'desc'}),[p])
    return stack(h('div',{className:'row gl-about'},avatar(x,40),h('div',{className:'gl-person'},h('h2',null,x.name),hint([x.default_branch&&'默认分支 '+x.default_branch,x.last_activity_at&&shortTime(x.last_activity_at)+' 活跃'].filter(Boolean).join(' · '))),followActions(x,prefs,save),loadView(stars,xs=>h(Favorite,{x,starred:xs.some(y=>x.id===y.id),reload:stars.reload})),btn('项目内搜索',()=>go('search',{p}),'link')),
     x.description&&h('details',null,h('summary',null,'项目介绍'),md(x.description)),h(ProjectStats,{x,go,user:props.user,open}),
     h('div',{className:'gl-sections'},h('div',null,h('div',{className:'gl-section-title'},title('进行中的 MR'),btn('查看全部',()=>go('mrs',{p}),'link')),
     loadView(open,xs=>list(xs.slice(0,5),m=>h('button',{className:'gl-open-mr',onClick:()=>go('mr',{p,id:m.iid})},h('b',null,`!${m.iid}  ${m.title}`),row(m.author&&avatar(m.author,20),h('small',null,`${m.author?.name||''} · ${m.source_branch} → ${m.target_branch}`),m.draft?badge('草稿'):canMerge(m)?badge('可合并','good'):m.reviewers?.length>0&&badge('待审查'))),'暂无开放的合并请求'))),h('div',null,h('div',{className:'gl-section-title'},title('项目动态'),btn('查看全部',()=>go('activity',{p}),'link')),h(Activity,{...props,embedded:true}))))
  }
  function Members({project,go}){
    const [q,setQ]=useState(''),p=project.id
    const result=useLoad(()=>all(`/projects/${p}/members/all`),[p])
    const levels={0:'无权限',5:'最小访问',10:'访客',15:'规划者',20:'报告者',30:'开发者',40:'维护者',50:'所有者'}
    const [role,setRole]=useState('')
    return stack(result.data&&hint(`${result.data.length} 人，含继承成员`),
      row(field('姓名或用户名',q,setQ),pick('成员角色',role,{'':'所有角色',...levels},setRole)),
      loadView(result,xs=>list(xs.filter(x=>(!role||String(x.access_level)===role)&&`${x.name} @${x.username}`.toLowerCase().includes(q.trim().toLowerCase())),x=>h('div',{className:'gl-member'},avatar(x,36),h('div',{className:'gl-person'},h('b',null,x.name),hint('@'+x.username)),badge(levels[x.access_level]||`权限 ${x.access_level}`),x.expires_at&&hint(`到期 ${x.expires_at}`),row(btn('活动',()=>go('activity',{p,member:x.id}),'link'),btn('看板',()=>go('boards',{p,assignee:x.id}),'link'))),'没有符合条件的成员')))
  }
  // Local calendar arithmetic avoids shifting days at midnight and across DST changes.
  function shiftDay(key,n){
    const d=new Date(key+'T12:00:00');d.setDate(d.getDate()+n);return dateKey(d)
  }
  function calendarDays(end){
    const first=shiftDay(end,-364),offset=(new Date(first+'T12:00:00').getDay()+6)%7
    return Array.from({length:365},(_,i)=>({key:shiftDay(first,i),week:Math.floor((i+offset)/7),day:(i+offset)%7}))
  }
  const heatLevel=n=>n===0?0:n<=2?1:n<=5?2:n<=9?3:4
  async function calendarBatch(path,end,previous,alive=()=>true){
    const first=shiftDay(end,-364),counts=new Map(previous?.counts),seen=previous?.seen||new Set()
    let page=previous?.page||1,oldest=previous?.oldest,complete=false,error='',overlap=false
    const refreshing=previous?.refreshing
    try{
        const xs=await api(path,{after:shiftDay(first,-1),sort:'desc',page,per_page:100})
        if(!alive())return
        if(!Array.isArray(xs))throw Error('GitLab 未返回事件列表')
        const before=seen.size
        for(const x of xs){
          const d=new Date(x.created_at)
          if(!Number.isFinite(d.getTime()))continue
          const id=x.id??JSON.stringify([x.created_at,x.project_id,x.action_name,x.target_id,x.author_id])
          if(seen.has(id)){if(refreshing?.has(id))overlap=true;continue}
          seen.add(id)
          const key=dateKey(d)
          if(!oldest||key<oldest)oldest=key
          if(key>=first&&key<=end)counts.set(key,(counts.get(key)||0)+1)
        }
        if(!overlap&&xs.length&&before===seen.size)throw Error('GitLab 返回了重复或无效的事件页')
        page++
        complete=overlap||xs.length<100||oldest<first
    }catch(e){error=e.message||String(e)}
    return {counts,seen,page,oldest,complete,error,refreshing:complete?null:refreshing}
  }
  const calendars=new Map()
  const calendarKey=(server,user,path,end)=>JSON.stringify([server,user.id,path,end])
  function cachedCalendar(key){
    const value=calendars.get(key)
    if(value&&Date.now()-value.started<600000)return value
  }
  function streamCalendar(path,end,previous,publish,key){
    let live=true,timer,lastPaint=0
    const started=previous?.started||Date.now()
    // A stream owns its mutable deduplication set, even if another panel reads the same snapshot.
    if(previous)previous={...previous,seen:new Set(previous.seen),...(previous.complete?{page:1,refreshing:previous.seen}:{})}
    async function load(){
      const result=await calendarBatch(path,end,previous,()=>live)
      if(!live)return
      previous={...result,path,end,key,started}
      if(key){
        calendars.delete(key)
        if(calendars.size>=8)calendars.delete(calendars.keys().next().value)
        calendars.set(key,previous)
      }
      if(!lastPaint||Date.now()-lastPaint>=160||result.complete||result.error){publish(previous);lastPaint=Date.now()}
      if(!result.complete&&!result.error)timer=setTimeout(load,20)
    }
    load()
    return ()=>{live=false;clearTimeout(timer)}
  }
  const CalendarCell=React.memo(function CalendarCell({date,i,label,level,pressed,tab,handlers}){
    return h('button',{type:'button',title:label,'aria-label':label,'aria-pressed':pressed,'data-index':i,
      className:'gl-heat-cell',style:{gridColumn:date.week+2,gridRow:date.day+2},'data-level':level,
      tabIndex:tab?0:-1,onKeyDown:e=>handlers.move(e,i),onFocus:()=>handlers.show(label),onBlur:()=>handlers.show(''),
      onMouseEnter:()=>handlers.show(label),onMouseLeave:()=>handlers.show(''),onClick:()=>handlers.select(date.key)})
  })
  function CalendarGrid({data,end,selected,onSelect}){
    const days=React.useMemo(()=>calendarDays(end),[end]),weeks=days.at(-1).week+1
    const hover=React.useRef(null),choose=React.useRef(onSelect),range=`${days[0].key} 至 ${end}`
    choose.current=onSelect
    const scroll=React.useRef(null)
    useEffect(()=>{if(scroll.current)scroll.current.scrollLeft=scroll.current.scrollWidth},[end])
    const move=(e,i)=>{
      const step={ArrowLeft:-7,ArrowRight:7,ArrowDown:1,ArrowUp:-1,Home:-i,End:364-i}[e.key]
      if(step==null)return
      e.preventDefault();e.currentTarget.parentElement.querySelector(`[data-index="${Math.max(0,Math.min(364,i+step))}"]`)?.focus()
    }
    const handlers=React.useMemo(()=>({move,select:key=>choose.current(key),show:text=>{if(hover.current)hover.current.textContent=text||range}}),[end])
    const months=days.filter(d=>d.key.endsWith('-01')&&d.week<weeks-1)
    return h('div',{className:'gl-heat'},
      h('div',{className:'gl-heat-scroll',ref:scroll},h('div',{className:'gl-heat-grid',style:{'--weeks':weeks}},
        ...months.map(d=>h('span',{key:'m'+d.key,style:{gridColumn:d.week+2,gridRow:1}},Number(d.key.slice(5,7))+'月')),
        ...['一','三','五','日'].map((day,i)=>h('span',{key:day,style:{gridColumn:1,gridRow:2+i*2}},day)),
        ...days.map(({key},i)=>{
          const count=data.counts.get(key)||0,unknown=!data.complete&&key<data.oldest
          const label=`${key} · ${unknown?(data.error?'未加载':'加载中'):`${!data.complete&&key===data.oldest?'至少 ':''}${count} 次活动`}`
          return h(CalendarCell,{key,date:days[i],i,label,level:unknown?'unknown':heatLevel(count),pressed:key===selected,tab:key===(selected||end),handlers})
        }))),
      h('div',{className:'gl-heat-footer'},h('span',{ref:hover},range),
        h('div',{className:'gl-heat-key'},'少',...[0,1,2,3,4].map((level,i)=>h('i',{key:level,'data-level':level,title:['0','1–2','3–5','6–9','10+'][i]+' 次活动'})),'多')))
  }
  function Calendar({user,server,p,go,selected,onSelect}){
    const path=p?`/projects/${p}/events`:`/users/${user.id}/events`,end=today()
    const [state,setData]=useState(null),[retry,next]=useState(0)
    const key=calendarKey(server,user,path,end)
    const data=state?.key===key?state:cachedCalendar(key)
    if(typeof useSignal==='function')useSignal('refreshData',()=>next(n=>n+1))
    useEffect(()=>streamCalendar(path,end,data,setData,key),[key,retry])
    const total=data?[...data.counts.values()].reduce((a,b)=>a+b,0):0
    const open=day=>go('activity',{...(p?{p}:{scope:'mine'}),...(day?{day}:{})})
    return h('section',{className:'gl-calendar'},
      h('div',{className:'gl-section-title'},row(title(p?'项目活动':'我的活动'),data&&total>0&&hint(`${total.toLocaleString()} 次 · ${data.counts.size} 天`),!data?.complete&&!data?.error&&hint('加载中…')),
        (!onSelect||selected)&&btn(onSelect?'全部日期':'查看全部',()=>onSelect?onSelect(''):open(''),'link')),
      data&&total>0?h(CalendarGrid,{data,end,selected,onSelect:onSelect||open}):data?.complete&&hint('近一年暂无活动'),
      data?.error&&row(h('span',{className:'error',title:data.error},'活动加载失败'),btn('重试',()=>{setData({...data,error:''});next(retry+1)},'link')))
  }
  function eventKind(x){return x.push_data?'Commit':x.note?.noteable_type||x.target_type}
  async function eventsFor({scope,member,p,kind,from,to,calendar},user,prefs){
    if(from&&to&&from>to)throw Error('开始日期不能晚于结束日期')
    const query={...(from?{after:new Date(Date.parse(from)-86400000).toISOString().slice(0,10)}:{}),...(to?{before:new Date(Date.parse(to)+86400000).toISOString().slice(0,10)}:{})}
    const actor=scope==='mine'?user.id:scope==='member'?Number(member):null
    if(scope==='member'&&!actor||scope==='project'&&!p)return {items:[]}
    const ids=scope==='follow'?prefs.follow:p?[Number(p)]:null
    const sources=ids||['global']
    const result=kind==='Pipeline'?{items:[],errors:[]}:await partial(sources,async id=>{
      const path=id!=='global'?`/projects/${id}/events`:actor?`/users/${actor}/events`:'/events'
      if(calendar&&from&&from===to)return all(path,query)
      return api(path,{...query,per_page:100})
    })
    if(!calendar&&(!kind||kind==='Pipeline')){
      const projects=ids||[...new Set([...prefs.follow,...result.items.map(x=>x.project_id).filter(Boolean)])]
      if(!ids&&kind==='Pipeline')projects.push(...(await all('/projects',{membership:true,simple:true})).map(x=>x.id))
      const ci=await partial([...new Set(projects)],async id=>{
        const xs=await api(`/projects/${id}/pipelines`,{per_page:30,...(from?{updated_after:new Date(from+'T00:00:00').toISOString()}:{}),...(to?{updated_before:new Date(to+'T23:59:59.999').toISOString()}:{})})
        if(actor||scope==='related')await mapLimit(xs,async x=>{if(!x.user)x.user=(await api(`/projects/${id}/pipelines/${x.id}`)).user})
        return xs.map(x=>({...x,project_id:id,target_id:x.id,target_type:'Pipeline',action_name:x.ref?.replace(/^refs\/merge-requests\/(\d+)\/(head|merge)$/,'MR !$1'),author:x.user,author_id:x.user?.id}))
      });result.errors.push(...ci.errors);result.items.push(...ci.items)
    }
    let related=[]
    if(scope==='related')related=await all('/todos',{state:'pending'})
    result.items=result.items.filter(x=>{
      const d=dateKey(new Date(calendar?x.created_at:stamp(x)))
      if(from&&d<from||to&&d>to||kind&&kind!==eventKind(x)||actor&&actor!==x.author_id)return false
      return scope!=='related'||x.author_id===user.id||x.note?.body?.includes('@'+user.username)||related.some(t=>t.project?.id===x.project_id&&t.target?.id===(x.note?.noteable_id||x.target_id)&&t.target_type===eventKind(x))
    }).sort(byTime)
    return result
  }
  function Activity(props){
    const {route,go,user,embedded}=props,[prefs]=usePrefs(props)
    const base={scope:route.member?'member':route.p?'project':route.scope==='mine'?'mine':'all',member:route.member||'',p:route.p||'',kind:'',from:'',to:''}
    const dateFilter=day=>({...base,scope:route.p?'project':'mine',member:'',from:day,to:day,calendar:true})
    const initial=route.day?dateFilter(route.day):base
    const [filter,set]=useState(initial),[active,apply]=useState(initial)
    function choose(day){const range=dateFilter(day);set(range);apply(range)}
    const bind=k=>v=>set({...filter,[k]:v})
    const result=useLoad(()=>embedded?api(active.p?`/projects/${active.p}/events`:'/events',{per_page:5,sort:'desc'}).then(items=>({items})):eventsFor(active,user,prefs),[JSON.stringify(active),embedded,embedded?'':prefs.follow.join()])
    return stack(!embedded&&h(Calendar,{user,server:props.server,p:route.p,go,onSelect:choose,selected:active.calendar?active.from:''}),
      !embedded&&row(pick('活动范围',filter.scope,{all:'全部',related:'与我相关',mine:'我的',follow:'关注项目',project:'指定项目',member:'指定成员'},scope=>set({...filter,scope,p:scope==='project'||scope==='member'?filter.p:''})),['project','member'].includes(filter.scope)&&field('项目 ID',filter.p,bind('p'),'number'),filter.scope==='member'&&field('成员 ID',filter.member,bind('member'),'number'),pick('活动类型',filter.kind,{'':'全部类型',Issue:'Issue',MergeRequest:'MR',Commit:'Commit',Pipeline:'Pipeline'},bind('kind')),h('label',null,'从 ',field('开始日期',filter.from,bind('from'),'date')),h('label',null,'至 ',field('结束日期',filter.to,bind('to'),'date')),btn('筛选',()=>apply({...filter,calendar:false}),'primary'),btn('重置',()=>{set(base);apply(base)})),
      !embedded&&hint(active.calendar&&active.from?`${active.from} · GitLab 事件`:active.calendar?'GitLab 事件':'每个来源最近 100 条事件，每项目 30 条流水线'),loadView(result,r=>stack(warning(r.errors),h('div',{className:'gl-timeline'},r.items.length?r.items.slice(0,embedded?5:undefined).map((x,i)=>h('article',{className:'gl-event',key:i},h('span',{className:'gl-dot gl-'+(x.status==='failed'?'failed':x.push_data?'ready':x.note?'comments':'issues')}),row(x.author&&avatar(x.author,22),h('b',null,x.author?.name||x.author_username||(x.target_type==='Pipeline'?'GitLab CI':'GitLab')),hint(({'pushed to':'推送了提交','commented on':'发表了评论',opened:'新建',closed:'关闭',merged:'合并',accepted:'合并',created:'创建',joined:'加入项目'})[x.action_name]||x.action_name),h('time',{title:time(stamp(x))},shortTime(stamp(x)))),targetLink(go,x),!embedded&&x.note?.body&&hint(plain(x.note.body).slice(0,100)))):hint('暂无匹配的活动')))))
  }
  const types={project:'项目',issue:'Issue',mr:'MR',branch:'分支',commit:'提交',milestone:'里程碑'}
  function parseRef(q,server){
    const match=q.match(/^([^#!\s]*)([#!])(\d+)$/)
    if(match)return {project:match[1],type:match[2]==='#'?'issue':'mr',id:Number(match[3])}
    if(!/^https?:\/\//i.test(q))return null
    const u=new URL(q),base=new URL(server),prefix=base.pathname.replace(/\/$/,'')+'/'
    if(u.origin!==base.origin||!u.pathname.startsWith(prefix))throw Error('此链接不属于当前 GitLab 实例')
    const [path,suffix]=u.pathname.slice(prefix.length).replace(/\/$/,'').split('/-/')
    const project=decodeURIComponent(path)
    if(!suffix)return {project,type:'project'}
    const [section,...tail]=suffix.split('/'),id=decodeURIComponent(tail.join('/'))
    const type={issues:'issue',merge_requests:'mr',tree:'branch',commit:'commit',milestones:'milestone',pipelines:'pipeline'}[section]
    if(!type||!id)throw Error('请粘贴项目、Issue、MR、分支、提交、里程碑或流水线的详情链接')
    return {project,type,id:['branch','commit'].includes(type)?id:Number(tail[0])}
  }
  const hit=(type,p,x)=>({type,p:p?.id||x.project_id,path:p?.path_with_namespace||pathOf(x),id:type==='branch'?x.name:type==='issue'||type==='mr'?x.iid:x.id,label:type==='project'?projectName(x):x.title||x.name||x.ref||x.id})
  async function search({q,type,p},server){
    if(!q)return {items:[]}
    const ref=parseRef(q,server)
    if(ref){
      const {project:name,type:k,id}=ref
      const ps=name?name.includes('/')?[await api(`/projects/${enc(name)}`)]:(await all('/projects',{search:name})).filter(x=>[x.path,x.name].some(n=>n?.toLowerCase()===name.toLowerCase())):p?[await api(`/projects/${p}`)]:null
      if(!ps){
        const xs=await all(k==='issue'?'/issues':'/merge_requests',{scope:'all',iids:[id]})
        return {items:xs.filter(x=>x.iid===id).map(x=>hit(k,null,x))}
      }
      return partial(ps,async x=>{
        if(k==='project')return hit(k,x,x)
        const endpoint={issue:'issues',mr:'merge_requests',milestone:'milestones',branch:'repository/branches',commit:'repository/commits',pipeline:'pipelines'}[k]
        return hit(k,x,await api(`/projects/${x.id}/${endpoint}/${enc(id)}`))
      })
    }
    const tasks=[],base=p?`/projects/${p}`:''
    const wants=k=>!type||type===k
    if(wants('project'))tasks.push({k:'project',run:()=>all('/projects',{search:q})})
    for(const [k,path] of [['issue','issues'],['mr','merge_requests']])if(wants(k))tasks.push({k,run:()=>all(`${base}/${path}`,{scope:'all',search:q})})
    if(['branch','commit','milestone'].some(wants)){
      const ps=p?[await api(base)]:await all('/projects',{membership:true,simple:true})
      for(const x of ps){
        const prefix=`/projects/${x.id}`
        if(wants('milestone'))tasks.push({k:'milestone',x,run:()=>all(prefix+'/milestones',{search:q})})
        if(wants('branch'))tasks.push({k:'branch',x,run:()=>all(prefix+'/repository/branches',{search:q})})
        if(wants('commit'))tasks.push({k:'commit',x,run:async()=>{
          if(/^[0-9a-f]{7,64}$/i.test(q))return [await api(prefix+'/repository/commits/'+q)]
          return all(prefix+'/search',{scope:'commits',search:q})
        }})
      }
    }
    return partial(tasks.map(t=>({...t,id:`${t.x?.path_with_namespace||''} ${types[t.k]}`})),async t=>(await t.run()).map(x=>hit(t.k,t.x,x)))
  }
  function Search({route,server,go}){
    const [text,setText]=useState(route.q||''),[type,setType]=useState(''),[p,setP]=useState(route.p||''),[params,setParams]=useState({q:route.q||'',p,type})
    const result=useLoad(()=>search(params,server),[params,server])
    function render(x){
      const page=({project:'overview',branch:'commits',commit:'commits'})[x.type]||x.type
      const extra=x.type==='branch'?{ref:x.id}:x.type==='commit'?{sha:x.id}:{}
      const prefix=x.type==='issue'?'#'+x.id+' ':x.type==='mr'?'!'+x.id+' ':x.type==='commit'?String(x.id).slice(0,8)+' ':''
      return h('button',{className:'gl-search-result',type:'button',onClick:()=>go(page,{p:x.p,id:x.id,...extra})},badge(types[x.type]||'流水线'),h('span',{className:'gl-person'},h('b',null,prefix+x.label),x.type!=='project'&&hint(x.path)),glyph('next',15))
    }
    return stack(form(()=>setParams({q:text.trim(),type,p}),field('关键词、#156、group/demo!328 或 GitLab 链接',text,setText),pick('搜索类型',type,{'':'所有类型',...types},setType),field('项目 ID（可选）',p,setP,'number')),hint('未指定项目时，分支、提交和里程碑搜索覆盖我参与的项目。项目搜索始终覆盖所有可见项目。'),params.q&&loadView(result,({items,errors})=>stack(warning(errors),hint(`共 ${items.length} 条结果`),list(items,render,'没有匹配的结果'))))
  }
  function Customize({prefs,save}){
    function section(key,labels){
      const arr=prefs[key]
      return list(arr,(id,i)=>{
        function move(step){const next=arr.slice();next.splice(i,1);next.splice(i+step,0,id);save({[key]:next})}
        return row(key==='modules'?h('label',null,h('input',{type:'checkbox',checked:!prefs.hidden.includes(id),onChange:()=>save({hidden:toggle(prefs.hidden,id)})}),labels[id]):labels[id],btn('上移',()=>move(-1),'',i===0),btn('下移',()=>move(1),'',i===arr.length-1))
      })
    }
    return h('details',{className:'gl-custom',onKeyDown:e=>{if(e.key==='Escape'&&e.currentTarget.open){e.stopPropagation();e.currentTarget.open=false;e.currentTarget.querySelector('summary').focus()}}},h('summary',{title:'自定义首页'},glyph('adjust'),'自定义'),stack(btn('采用新版布局，保留隐藏项',()=>save({modules:defaults.modules})),title('显示和排序'),section('modules',modules),title('处理优先级'),section('priority',reasons),btn('恢复默认布局和优先级',()=>save({hidden:[],priority:defaults.priority,modules:defaults.modules}))))
  }
  function HeaderProject({p}){
    const project=useLoad(()=>api(`/projects/${p}`),[p])
    return h('span',null,` · ${project.data?projectName(project.data):'项目 '+p}`)
  }
  function Home(props){
    const [prefs,save]=usePrefs(props),ids=sortedFollow(prefs),requested=props.route?.view
    const view=['personal','management'].includes(requested)?requested:prefs.view,personal=view==='personal'
    useEffect(()=>{props.onView?.(view);if(prefs.view!==view)save({view})},[view,props.server,props.user.id])
    const select=(id,label)=>h('button',{type:'button','aria-pressed':view===id,onClick:()=>requested?props.go('home',{view:id}):save({view:id})},label)
    const project=props.route?.p||ids[0]||prefs.recent[0]
    return h('div',{className:'gl-dashboard'},
      (personal||!props.onView)&&h('div',{className:'gl-heading'},h('div',null,props.onView?h('h1',null,'个人工作台'):h('div',{className:'gl-modes',role:'group','aria-label':'首页视图'},select('personal','个人工作台'),select('management','项目管理')),
        h('small',{className:'muted'},new Date().toLocaleDateString('zh-CN',{month:'long',day:'numeric',weekday:'long'}),project&&h(HeaderProject,{p:project}))),personal&&h(Customize,{prefs,save}),personal&&btn('＋ 新建 Issue',()=>project?props.go('issue',{p:project,id:'new'}):props.go('selectProject',{target:'issue',id:'new'}))),
      personal?h(Personal,{...props,prefs,save,ids}):h(pages.Management,{...props,follow:ids}))
  }
  function Personal(props){
    const {go,prefs,save,ids}=props
    const {data,errors,pending,retry,waits}=useInbox(props,prefs)
    const showProjects=!prefs.hidden.includes('following')||!prefs.hidden.includes('releases')
    const followed=useLoad(()=>showProjects?projectsById(ids):null,[showProjects,ids.join()])
    const stars=useLoad(()=>ids.length&&!prefs.hidden.includes('following')?all('/projects',{starred:true,simple:true}):Promise.resolve([]),[ids.join(),prefs.hidden.includes('following')])
    const releases=useLoad(async()=>{
      if(!followed.data||prefs.hidden.includes('releases'))return {items:[]}
      return partial(followed.data.items,getReleases)
    },[followed.data,prefs.hidden.includes('releases')])
    function render(k){
      if(k==='plan')return h(pages.TodayPlan,props)
      if(k==='resume')return h(pages.ResumeWork,{...props,decisions:data.decisions})
      if(k==='metrics')return stack(warning(errors),h('div',{className:'gl-numbers'},...Object.keys(queues).filter(key=>key!=='comments').map(key=>h('button',{key,'data-kind':key,className:'gl-stat gl-'+key,title:queues[key],onClick:()=>go(key==='todos'?'todos':'work',{kind:key})},h('span',null,glyph(key,17),queues[key]),h('strong',{className:data[key]?.length?'':'zero'},data[key]?.length??'—')))))
      if(k==='priority')return h(Inbox,{go,data,errors,pending,retry,waits,order:prefs.priority})
      if(k==='calendar')return h(Calendar,{user:props.user,server:props.server,go})
      if(k==='activity')return h(Activity,{...props,embedded:true})
      if(!ids.length)return row(hint('暂无关注项目'),btn('浏览项目',()=>go('projects')))
      if(k==='following')return loadView(followed,r=>stack(warning(r.errors),stars.error&&row(hint(stars.error),btn('重新加载收藏',stars.reload)),list(r.items,x=>stack(row(entry(go,'overview',x.id,undefined,projectName(x)),followActions(x,prefs,save),stars.data&&h(Favorite,{x,starred:stars.data.some(y=>x.id===y.id),reload:stars.reload})),h(ProjectStats,{x,go})))))
      return loadView(followed,()=>loadView(releases,r=>stack(warning(r.errors),list(r.items.filter(x=>x.due_date).sort(dueSort).slice(0,8),x=>h(Release,{x,go}),'暂无近期里程碑'))))
    }
    const shown=prefs.modules.filter(k=>!prefs.hidden.includes(k)&&!(k==='releases'&&!ids.length&&!prefs.hidden.includes('following')))
    const section=k=>h('section',{key:k,'aria-label':modules[k],className:'gl-block gl-block-'+k},['activity','following','releases'].includes(k)&&h('div',{className:'gl-section-title'},title(modules[k]),k==='activity'&&btn('查看全部',()=>go('activity'),'link')),render(k))
    const left=shown.filter(k=>['resume','priority'].includes(k)),right=shown.filter(k=>['plan','releases','activity'].includes(k))
    const split=prefs.modules.join()===defaults.modules.join()&&left.length&&right.length
    const sections=split?[h('div',{key:'main',className:'gl-home-columns'},h('div',null,left.map(section)),h('div',null,right.map(section))),...shown.filter(k=>!left.includes(k)&&!right.includes(k)).map(section)]:shown.map(section)
    return stack(h('div',{className:'gl-sections'},...sections),h(pages.Reports,{...props,p:undefined,project:undefined}))
  }
  Object.assign(pages,{home:Home,projects:Projects,overview:Overview,members:Members,activity:Activity,work:Work,todos:Work,search:Search})
})();
