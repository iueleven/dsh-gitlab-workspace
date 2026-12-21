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
    const describe=spec.describe(rows)
    const count=warning?(rows.length?`至少 ${rows.length}`:'未知'):String(rows.length)
    return {name:spec.name,warning,count,available:!warning||rows.length>0,line:`${spec.name} ${count} 条${describe?'，'+describe:''}${warning?'（不完整，'+warning+'）':''}`}
  }
  function sources({p,user},range){
    const root=p?`/projects/${p}`:''
    const refs=(rows,symbol)=>rows.slice(0,4).map(x=>`${p?'':'项目 '+x.project_id+' '}${symbol}${x.iid}`).join('、')
    const events={name:p?'项目动态':'我的动态',path:(root||`/users/${user.id}`)+'/events',query:{after:range.after,sort:'desc'},stamp:'created_at',describe:xs=>{
      if(!xs.length)return ''
      const count=re=>xs.filter(x=>re.test(x.action_name)).length
      return `其中推送 ${count(/^pushed/)} 次、评论 ${count(/^commented/)} 次、合并 ${count(/^merged/)} 次`
    }}
    const snapshot={scope:'all',state:'opened',order_by:'updated_at',sort:'desc'}
    if(!p)return [events,
      {name:'当前分配给我的开放 Issue',path:'/issues',query:{...snapshot,assignee_id:user.id},describe:xs=>refs(xs,'#')},
      {name:'当前指定我审查的开放 MR',path:'/merge_requests',query:{...snapshot,reviewer_id:user.id},describe:xs=>refs(xs,'!')}]
    const query={scope:'all',state:'all',updated_after:range.start.toISOString(),updated_before:range.end.toISOString(),order_by:'updated_at',sort:'desc'}
    const within=s=>Date.parse(s)>=range.start&&Date.parse(s)<=range.end
    return [events,
      {name:'更新的 Issue',path:root+'/issues',query,stamp:'updated_at',describe:xs=>xs.length?`其中关闭 ${xs.filter(x=>within(x.closed_at)).length} 条，${refs(xs,'#')}`:''},
      {name:'更新的 MR',path:root+'/merge_requests',query,stamp:'updated_at',describe:xs=>xs.length?`其中合并 ${xs.filter(x=>within(x.merged_at)).length} 条，${refs(xs,'!')}`:''},
      {name:'更新的流水线',path:root+'/pipelines',query:{updated_after:query.updated_after,updated_before:query.updated_before,order_by:'updated_at',sort:'desc'},stamp:'updated_at',describe:xs=>{
        const failed=xs.filter(x=>x.status==='failed')
        return xs.length?`当前失败 ${failed.length} 条 ${failed.slice(0,4).map(x=>'#'+x.id).join('、')}`.trim():''
      }}]
  }
  async function deliver(props,kind,range,results){
    const [title,focus]=types[kind]
    const summary=`根据以下 GitLab 可见数据撰写${title}，概括${focus}。注明统计范围和缺失来源，不推测未记录的工作。\n${range.label}，编号每类最多列 4 个。\n${results.map(x=>x.line).join('\n')}`
    // askAI only includes its prompt argument, not arbitrary extra context.
    if(props.p)return pages.askAI({...props,route:{page:'overview',p:props.p}},summary)
    const sessionId=await conversationId(props.sessionId)
    if(!sessionId)throw Error('请先打开 DSH 对话')
    await pages.syncAI({...props,sessionId,route:{page:'home'}})
    const text=`请为 @${props.user.username} ${summary}`
    const response=await ctx.sessions.using(sessionId,{source:'controllerOperation'},async ref=>(await ref.ready).session.prompt([{type:'text',text}],'queue'))
    if(!response.ok)throw Error(response.error?.message||'发送失败，请重新打开对话')
    if(activeChats.delete(sessionId))signal('gl-chat',{sessionId,clear:true})
    await ctx.uiWorkspace.openSession(sessionId);ctx.layout.selectPanel(null);signal('closeSide')
  }
  function Preview({props,kind,close}){
    const [range,reset]=React.useState(()=>period(kind)),[results,set]=React.useState([])
    React.useEffect(()=>{
      let live=true
      sources(props,range).forEach((spec,i)=>source(spec,range,()=>live).then(result=>{
        if(live)set(old=>{const next=old.slice();next[i]=result;return next})
      }))
      return ()=>{live=false}
    },[range])
    const specs=sources(props,range),ready=specs.every((_,i)=>results[i]),partial=results.some(r=>r?.warning)
    return h('section',{className:'gl-report-preview','aria-label':types[kind][0]},
      h('div',{className:'row'},h('strong',null,types[kind][0]),props.project?.path_with_namespace||'@'+props.user.username,btn('收起',close,'link')),
      h('div',{className:'muted'},range.label),
      h('ul',{'aria-live':'polite'},specs.map((s,i)=>h('li',{key:s.path,className:results[i]?.warning?'warn':''},results[i]?.line||`${s.name} 加载中…`))),
      h('div',{className:'muted'},props.p?'按动态创建时间和事项最近更新时间统计。':'动态按创建时间统计，开放事项为当前跨项目快照。','仅含账号可见数据，每类最多展示 4 个编号。'),
      partial&&h('div',{role:'status'},'部分来源不完整，报告会注明缺失情况。'),
      h('div',{className:'row'},btn(partial?'重试':'刷新',()=>{set([]);reset(period(kind))}),btn(ready?'交给 DSH 撰写':`正在汇总 ${results.filter(Boolean).length}/${specs.length}`,()=>deliver(props,kind,range,results),'primary',!ready||!results.some(r=>r?.available))))
  }
  pages.Reports=props=>{
    const [kind,select]=React.useState(null)
    const choices=props.p?['weekly','morning']:['daily']
    return h('div',{className:'gl-reports'},h('div',{className:'row'},...choices.map(k=>h('button',{key:k,type:'button','aria-expanded':kind===k,onClick:()=>select(kind===k?null:k)},'AI '+types[k][0]))),
      choices.includes(kind)&&h(Preview,{key:[props.server,props.user.id,props.p,kind].join('/'),kind,props,close:()=>select(null)}))
  }
})();
