;(()=>{
  const types={daily:['个人日报','今日进展、待审查事项和下一步'],weekly:['项目周报','本周交付、未完成事项和风险'],morning:['项目晨报','昨日以来的进展、阻塞和今日优先事项']}
  const pad=n=>String(n).padStart(2,'0')
  const date=d=>`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`
  function period(kind,end=new Date()){
    const start=new Date(end)
    start.setHours(0,0,0,0)
    start.setDate(start.getDate()-(kind==='weekly'?(start.getDay()+6)%7:kind==='morning'?1:0))
    const before=new Date(start);before.setDate(before.getDate()-1)
    const label=`${date(start)} 00:00 至 ${date(end)} ${pad(end.getHours())}:${pad(end.getMinutes())}:${pad(end.getSeconds())}（${Intl.DateTimeFormat().resolvedOptions().timeZone||'本地时间'}）`
    return {start,end,label,after:date(before)}
  }
  // Preserve any pages already read when a later page fails or GitLab repeats a page.
  async function source(spec,range,alive){
    const {path,query,stamp}=spec,seen=new Set(),rows=[]
    let warning='',invalid=0
    for(let page=1;page<=5;page++){
      if(!alive())break
      try{
        const batch=await api(path,{...query,per_page:100,page})
        if(!Array.isArray(batch))throw Error('无效响应')
        const prior=seen.size
        for(const row of batch){
          if(!Number.isSafeInteger(row?.id)){invalid++;continue}
          if(seen.has(row.id)){warning='分页存在重复，已去重';continue}
          seen.add(row.id)
          if(stamp){
            const t=Date.parse(row[stamp])
            if(!Number.isFinite(t)){invalid++;continue}
            if(t<range.start||t>range.end)continue
          }
          rows.push(row)
        }
        if(batch.length<100)break
        if(prior===seen.size){warning='分页重复，已停止';break}
        if(page===5)warning='仅检查前 500 条'
      }catch{warning=`第 ${page} 页读取失败`;break}
    }
    if(invalid)warning=[warning,`${invalid} 条缺少编号或时间`].filter(Boolean).join('，')
    const records=[]
    let unknown=0,blocked=0
    if(spec.snapshot&&spec.page==='mr'){
      // Bound the expensive detail/approval probes and identify the unverified tail.
      for(let i=0;i<Math.min(rows.length,30)&&alive();i+=3){
        const decisions=await Promise.all(rows.slice(i,i+3).map(async row=>{
          try{return await pages.loadDecision({...row,project_id:row.project_id||spec.p},spec.user,spec.project)}catch{return null}
        }))
        decisions.forEach((d,j)=>{
          if(!d||d.key==='unknown'||d.errors?.length)unknown++
          if(d?.blockingFailure)blocked++
          if(!d||!['mine','maintainer','merged','closed'].includes(d.key))records.push([rows[i+j],[d?.label||'待核实',...(d?.reasons||[])].join(' · '),d?.blockingFailure])
        })
      }
      if(rows.length>30)warning=[warning,'仅核对前 30 条 MR 的当前检查'].filter(Boolean).join('，')
    }else for(const row of rows){
      if(spec.snapshot){
        const risk=pages.issueRisk?.(row)
        if(!risk){unknown++;records.push([row,'待核实'])}
        else if(risk.blocked||risk.overdue||risk.milestoneOverdue){
          if(risk.blocked)blocked++
          records.push([row,risk.reasons.join('、'),risk.blocked])
        }
      }else if(spec.page)records.push([row,row.status==='failed'?'期间失败':''])
      else if(row.target_iid&&['Issue','MergeRequest'].includes(row.target_type))records.push([{...row,iid:row.target_iid},''])
    }
    if(unknown)warning=[warning,`${unknown} 条风险待核实`].filter(Boolean).join('，')
    if(spec.page==='pipeline')records.sort(([a],[b])=>Number(b.status==='failed')-Number(a.status==='failed'))
    if(spec.snapshot)records.sort((a,b)=>Number(!!b[2])-Number(!!a[2]))
    const refs=records.flatMap(([row,reason])=>{
      const page=spec.page||(row.target_type==='Issue'?'issue':'mr'),p=spec.p||row.project_id,id=page==='pipeline'?row.id:row.iid
      if(!Number.isSafeInteger(p)||!Number.isSafeInteger(id))return []
      const project=spec.project?.path_with_namespace||row.references?.full?.split(/[#!]/)[0]||`项目 ${p}`
      return [{page,p,id,label:`${project} ${page==='mr'?'!':page==='pipeline'?'流水线 #':'#'}${id}${reason?' · '+reason:''}`}]
    })
    if(refs.length<records.length)warning=[warning,'部分记录缺少定位信息'].filter(Boolean).join('，')
    const describe=spec.snapshot?(warning&&!rows.length?'风险待核实':`已读取项中${spec.page==='mr'?'必要检查失败':'明确受阻'} ${blocked} 条，含其他风险或待核实共 ${records.length} 条`):spec.describe(rows)
    const count=warning?(rows.length?`至少 ${rows.length}`:'未知'):String(rows.length)
    return {name:spec.name,warning,count,refs,snapshot:spec.snapshot,available:!warning||rows.length>0,line:`${spec.name} ${count} 条${describe?'，'+describe:''}${warning?'（不完整，'+warning+'）':''}`}
  }
  function sources({p,user,project},range){
    const root=p?`/projects/${p}`:''
    const events={p,project,name:p?'项目动态':'我的动态',path:(root||`/users/${user.id}`)+'/events',query:{after:range.after,sort:'desc'},stamp:'created_at',describe:xs=>{
      if(!xs.length)return ''
      const count=re=>xs.filter(x=>re.test(x.action_name)).length
      return `其中推送 ${count(/^pushed/)} 次、评论 ${count(/^commented/)} 次、合并 ${count(/^merged/)} 次`
    }}
    const snapshot={scope:'all',state:'opened',order_by:'updated_at',sort:'desc'}
    const current=[
      {name:p?'开放 Issue':'分配给我的开放 Issue',page:'issue',path:root+'/issues',query:p?snapshot:{...snapshot,assignee_id:user.id}},
      {name:p?'开放 MR':'指定我审查的开放 MR',page:'mr',path:root+'/merge_requests',query:p?snapshot:{...snapshot,reviewer_id:user.id}}].map(s=>({...s,p,project,user,snapshot:true}))
    if(!p)return [events,...current]
    const query={scope:'all',state:'all',updated_after:range.start.toISOString(),updated_before:range.end.toISOString(),order_by:'updated_at',sort:'desc'}
    const within=s=>Date.parse(s)>=range.start&&Date.parse(s)<=range.end
    return [events,
      {p,project,page:'issue',name:'更新的 Issue',path:root+'/issues',query,stamp:'updated_at',describe:xs=>xs.length?`其中关闭 ${xs.filter(x=>within(x.closed_at)).length} 条`:''},
      {p,project,page:'mr',name:'更新的 MR',path:root+'/merge_requests',query,stamp:'updated_at',describe:xs=>xs.length?`其中合并 ${xs.filter(x=>within(x.merged_at)).length} 条`:''},
      {p,project,page:'pipeline',name:'更新的流水线',path:root+'/pipelines',query:{updated_after:query.updated_after,updated_before:query.updated_before,order_by:'updated_at',sort:'desc'},stamp:'updated_at',describe:xs=>{
        const failed=xs.filter(x=>x.status==='failed')
        return xs.length?`期间失败 ${failed.length} 条，不代表当前阻塞`:''
      }},...current]
  }
  const sections=['期间变化','截至当前仍受阻 · 风险与待核实项']
  async function deliver(props,kind,range,results){
    const [title,focus]=types[kind]
    const summary=`根据以下 GitLab 可见数据分两段撰写${title}，概括${focus}。注明统计范围和缺失来源，保留项目与编号，不推测未记录的工作，不把历史失败、逾期或待核实当成当前阻塞。\n${range.label}，编号每类最多列 4 个。\n`+sections.map((title,i)=>[title,...results.filter(x=>+!!x.snapshot===i).map(x=>[x.line,...x.refs.slice(0,4).map(r=>r.label),x.refs.length>4?'其余编号已省略':''].filter(Boolean).join('；'))].join('\n')).join('\n')
    // askAI only includes its prompt argument, not arbitrary extra context.
    if(props.p)return pages.askAI({...props,route:{page:'overview',p:props.p}},summary,null,{previewed:true})
    const sessionId=await conversationId(props.sessionId)
    if(!sessionId)throw Error('请先打开 DSH 对话')
    await pages.syncAI({...props,sessionId,route:{page:'home'}})
    const text=`请为 @${props.user.username} ${summary}`
    const response=await ctx.sessions.using(sessionId,{source:'controllerOperation'},async ref=>{
      const {session}=await ref.ready
      if(props.account?.sessionId&&props.account.sessionId!==authSessionId)throw Error('账号已改变，请重新核对')
      return session.prompt([{type:'text',text}],'queue')
    })
    if(!response.ok)throw Error(response.error?.message||'发送失败，请重新打开对话')
    if(activeChats.delete(sessionId))signal('gl-chat',{sessionId,clear:true})
    await ctx.uiWorkspace.openSession(sessionId);ctx.layout.selectPanel(null);signal('closeSide')
  }
  function Preview({props,kind,close}){
    const [range,reset]=React.useState(()=>period(kind)),[results,set]=React.useState([]),[error,fail]=React.useState('')
    React.useEffect(()=>{
      let live=true
      sources(props,range).forEach((spec,i)=>source(spec,range,()=>live).then(result=>{
        if(live)set(old=>{const next=old.slice();next[i]={...result,range};return next})
      }))
      return ()=>{live=false}
    },[range])
    const specs=sources(props,range),ready=specs.every((_,i)=>results[i]?.range===range),partial=results.some(r=>r?.warning)
    const reference=({page,p,id,label},j)=>h('span',{key:j},btn(label,()=>props.go(page,{p,id}),'link'))
    return h('section',{className:'gl-report-preview','aria-label':types[kind][0]},
      h('div',{className:'row'},h('strong',null,types[kind][0]),props.project?.path_with_namespace||'@'+props.user.username,btn('收起',close,'link')),
      h('div',{className:'muted'},range.label),
      ...sections.map((title,n)=>h('div',{key:title},h('strong',null,title),h('ul',null,specs.map((s,i)=>{
        if(+!!s.snapshot!==n)return null
        const r=results[i]
        return h('li',{key:s.name,className:r?.warning?'warn':''},r?.line||`${s.name} 加载中…`,r&&r.range!==range&&'（上次结果，刷新中…）',
          r?.refs.length>0&&h('div',{className:'row'},r.refs.slice(0,4).map(reference)),
          r?.refs.length>4&&h('details',null,h('summary',null,`另 ${r.refs.length-4} 条引用（不发送）`),h('div',{className:'row'},r.refs.slice(4).map(reference))))
      })))),
      h('div',{className:'muted'},props.p?'按动态创建时间和事项最近更新时间统计。':'动态按创建时间统计，开放事项为当前跨项目快照。','仅含账号可见数据，当前风险不限更新时间。仅将以上范围、计数、风险和每类前 4 个引用发到 DSH 对话生成草稿。'),
      partial&&h('div',{role:'status'},'部分来源不完整，报告会注明缺失情况。'),
      error&&h('div',{role:'alert'},error),
      h('div',{className:'row'},btn(partial?'重试':'刷新',()=>{fail('');reset(period(kind))},'',!ready),btn(ready?'交给 DSH 撰写':`正在汇总 ${results.filter(r=>r?.range===range).length}/${specs.length}`,async()=>{fail('');try{await deliver(props,kind,range,results)}catch(e){fail(e.message||'发送失败，可保留预览并重试')}},'primary',!ready||!results.some(r=>r?.available))))
  }
  pages.Reports=props=>{
    const [kind,select]=React.useState(null)
    const choices=props.p?['weekly','morning']:['daily']
    return h('div',{className:'gl-reports'},h('div',{className:'row'},...choices.map(k=>h('button',{key:k,type:'button','aria-expanded':kind===k,onClick:()=>select(kind===k?null:k)},'AI '+types[k][0]))),
      choices.includes(kind)&&h(Preview,{key:[props.server,props.user.id,props.account?.sessionId,props.p,kind].join('/'),kind,props,close:()=>select(null)}))
  }
})();
