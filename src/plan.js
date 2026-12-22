;(()=>{
  const keyFor=account=>'glw.plan.v1:'+account
  const listeners=new Set()
  const day=(offset=0,now=new Date())=>{
    const d=new Date(now.getFullYear(),now.getMonth(),now.getDate()+offset,12)
    return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')
  }
  const validId=n=>Number.isSafeInteger(n)&&n>0
  const linked=x=>['issue','mr'].includes(x.page)&&validId(x.p)&&validId(x.id)
  const ref=x=>(x.page==='mr'?'!':'#')+x.id
  const levels={critical:'重要紧急',urgent:'紧急',important:'重要',temporary:'临时事项',normal:'未标记'}
  const priority=x=>Object.hasOwn(levels,x.priority)?x.priority:x.page?'normal':'temporary'
  function agenda(items,today,query='',filter=''){
    const rows=items.filter(x=>(!query||matches(x,query))&&(!filter||priority(x)===filter))
    const byTime=(a,b)=>(a.time||'24:00').localeCompare(b.time||'24:00')
    return {active:rows.filter(x=>!x.done&&x.date<=today).sort(byTime),later:rows.filter(x=>x.date>today).sort((a,b)=>a.date.localeCompare(b.date)||byTime(a,b)),done:rows.filter(x=>x.done&&x.date<=today)}
  }
  function read(key,today){
    const list=JSON.parse(localStorage.getItem(key)||'[]')
    return list.filter(x=>x&&typeof x.uid==='string'&&typeof x.title==='string'&&typeof x.date==='string'&&(!x.page||linked(x))&&(!x.done||x.date>=today))
  }
  function change(items,action,today,tomorrow){
    const {uid,type}=action,index=items.findIndex(x=>x.uid===uid)
    const result=items.slice()
    if(type==='add'){
      if(index>=0)result.splice(index,1)
      result.push({...items[index],...action.item,uid,date:action.item.date||today,done:false})
    }else if(index>=0){
      const x=items[index]
      if(type==='priority'&&Object.hasOwn(levels,action.value))result[index]={...x,priority:action.value}
      if(type==='schedule'&&action.date>=today&&/^\d{4}-\d\d-\d\d$/.test(action.date)&&(!action.time||/^([01]\d|2[0-3]):[0-5]\d$/.test(action.time)))result[index]={...x,date:action.date,time:action.time,done:false,...(!x.page&&action.title?.trim()?{title:action.title.trim()}:{})}
      if(type==='remove')result.splice(index,1)
      if(type==='toggle')result[index]={...x,date:today,done:!x.done}
      if(type==='defer'||type==='restore')result[index]={...x,date:type==='defer'?tomorrow:today,done:false}
      if(type==='up'||type==='down'){
        const step=type==='up'?-1:1
        let target=index+step
        while(items[target]&&(items[target].date>today||items[target].done||(items[target].time||'')!==(x.time||'')))target+=step
        if(items[target]){result[index]=items[target];result[target]=x}
      }
    }
    return result
  }
  function usePlan(account){
    const key=keyFor(account),today=day()
    const [,tick]=React.useState(0)
    React.useEffect(()=>{
      const refresh=()=>tick(n=>n+1),storage=e=>{if(!e.key||e.key===key)refresh()}
      const now=new Date(),midnight=new Date(now.getFullYear(),now.getMonth(),now.getDate()+1)
      const timer=setTimeout(refresh,midnight-now+100)
      listeners.add(refresh);window.addEventListener('storage',storage)
      return ()=>{clearTimeout(timer);listeners.delete(refresh);window.removeEventListener('storage',storage)}
    },[key,today])
    function save(action){
      if(!account||account==='guest'||account!==scope)return false
      try{
        const date=day()
        localStorage.setItem(key,JSON.stringify(change(read(key,date),action,date,day(1))))
      }catch{notify('计划保存失败，请检查本地存储空间和权限');return false}
      listeners.forEach(refresh=>refresh());return true
    }
    try{return {today,items:read(key,today),save}}catch{return {error:'无法读取本地计划，请检查存储权限'}}
  }
  function PlanButton({page,p,id,title,path}){
    const {items,save,today,error}=usePlan(scope)
    const item={page,p:Number(p),id:Number(id),title:String(title||'').trim()}
    if(path)item.path=String(path).replace(/[#!]\d+$/,'')
    if(!linked(item))return null
    if(error)return h('span',{className:'error'},error)
    const uid=`${page}/${p}/${id}`,current=items.find(x=>x.uid===uid)
    const planned=current&&current.date<=today
    return btn(planned?(current.done?'今日已完成':'已加入今日计划'):current?'移回今天':'加入今日计划',()=>save({type:'add',uid,item}),'link',!!planned)
  }
  function matches(x,q){
    const code=q.match(/^([#!]?)(\d+)$/)
    if(code&&x.page)return x.id===Number(code[2])&&(!code[1]||code[1]===ref(x)[0])
    return `${x.page?`${x.path||'项目 '+x.p} ${ref(x)} `:''}${x.title}`.toLowerCase().includes(q.toLowerCase())
  }
  async function searchPlan(q,request=all){
    const code=q.match(/^([#!]?)(\d+)$/)
    const kinds=code?.[1]==='#'?['issue']:code?.[1]==='!'?['mr']:['issue','mr']
    const params={scope:'all',...(code?{iids:[Number(code[2])]}:{search:q}),order_by:'updated_at',sort:'desc'}
    const results=await Promise.allSettled(kinds.map(async page=>{
      const rows=await request(page==='issue'?'/issues':'/merge_requests',params)
      return rows.map(x=>({page,p:x.project_id,id:x.iid,title:x.title,path:x.references?.full||`项目 ${x.project_id}`})).filter(linked)
    }))
    const errors=results.flatMap((r,i)=>r.status==='rejected'?[`${kinds[i]==='issue'?'Issue':'MR'}：${r.reason?.message||r.reason}`]:[])
    if(errors.length===kinds.length)throw Error(errors.join(' · '))
    return {rows:results.flatMap(r=>r.value||[]),errors}
  }
  function PlanResults({q,account,go}){
    const result=useLoad(()=>searchPlan(q),[q,account])
    return loadView(result,({rows,errors})=>h('div',{className:'gl-plan-results'},
      errors.length>0&&h('div',{className:'row error'},errors.join(' · '),btn('重试',result.reload)),
      h('small',{role:'status',className:'muted'},rows.length?`GitLab · ${rows.length} 项`:'GitLab 未找到匹配项'),
      rows.map(x=>h('div',{className:'gl-plan-row',key:`${x.page}/${x.p}/${x.id}`},
        h('div',{className:'gl-plan-body'},btn(`${ref(x)} ${x.title}`,()=>go(x.page,{p:x.p,id:x.id}),'link'),h('small',{className:'muted'},x.path)),h(PlanButton,x)))))
  }
  function Priority({value,change,label}){
    return h('select',{className:'ag-priority','data-level':value,'aria-label':`事项标记 · ${label}`,value,onChange:e=>change(e.target.value)},Object.entries(levels).map(([k,v])=>h('option',{key:k,value:k},v)))
  }
  function Schedule({item,today,save,close}){
    const [date,setDate]=React.useState(item?.date>today?item.date:today),[time,setTime]=React.useState(item?.time||''),[title,setTitle]=React.useState(item?.title||''),[level,setLevel]=React.useState(priority(item||{}))
    const submit=e=>{
      e.preventDefault()
      if(!title.trim()||!date||date<today)return
      const data={date,time,title:title.trim()}
      if(save(item?{type:'schedule',uid:item.uid,...data}:{type:'add',uid:crypto.randomUUID(),item:{...data,priority:level}}))close()
    }
    return h('form',{className:'ag-editor',onSubmit:submit,onInput:e=>e.stopPropagation(),onKeyDown:e=>{if(e.key==='Escape'){e.stopPropagation();close()}}},
      !item?.page&&h('input',{value:title,autoFocus:true,required:true,placeholder:'要做什么？','aria-label':'临时事项',onChange:e=>setTitle(e.target.value)}),
      h('label',null,'日期',h('input',{type:'date',min:today,required:true,value:date,onChange:e=>setDate(e.target.value)})),
      h('label',null,'时间（可选）',h('input',{type:'time',value:time,onChange:e=>setTime(e.target.value)})),
      !item&&h('label',null,'事项标记',h(Priority,{value:level,change:setLevel,label:'新事项'})),
      h('div',{className:'row'},btn('取消',close,'link'),h('button',{className:'primary',type:'submit',disabled:!title.trim()||!date||date<today},item?'保存安排':'添加事项')))
  }
  function TodayPlan({user,server,go}){
    const {items,today,save,error}=usePlan(server+'/'+user.id)
    const [editing,edit]=React.useState(''),[query,setQuery]=React.useState(''),[remote,search]=React.useState(''),[filter,choose]=React.useState('')
    const [expanded,expand]=React.useState(false)
    if(error)return h('span',{className:'error',role:'alert'},`今日计划 · ${error}`)
    const q=query.trim(),{active,later,done}=agenda(items,today,q,filter)
    const total=items.filter(x=>x.date<=today),completed=total.filter(x=>x.done).length
    const clear=()=>{setQuery('');search('');choose('')}
    const schedule=item=>h(Schedule,{key:item?.uid||'new',item,today,close:()=>edit(''),save:action=>{if(!save(action))return false;clear();return true}})
    function render(x,i){
      const deferred=x.date>today,label=x.page?`${x.path||'项目 '+x.p} ${ref(x)} ${x.title}`:x.title
      const act=type=>{if(save({type,uid:x.uid})&&editing===x.uid)edit('')}
      const control=(type,name,disabled=false)=>h('button',{key:type,type:'button',disabled,'aria-label':`${name} ${label}`,onClick:()=>act(type)},name)
      const movable=!deferred&&!x.done&&!q&&!filter
      const date=deferred?(x.date===day(1)?'明天':x.date.slice(0,4)===today.slice(0,4)?x.date.slice(5):x.date):x.date<today?'顺延':''
      return h('div',{key:x.uid,className:'ag-item','data-done':!!x.done},
        h('div',{className:'ag-line'},
        x.done?h('time',{className:'ag-time'},x.time||'—'):h('button',{type:'button',className:'ag-time','aria-label':`调整日程 ${label}`,onClick:()=>edit(editing===x.uid?'':x.uid)},[date,x.time||'安排'].filter(Boolean).join(' ')),
        !deferred&&h('input',{type:'checkbox',checked:x.done,'aria-label':`${x.done?'取消完成':'今日做完'} ${label}（仅本机）`,onChange:()=>act('toggle')}),
        h('div',{className:'ag-title'},x.page?btn(label,()=>go(x.page,{p:x.p,id:x.id}),'link'):h('span',null,label)),
        priority(x)!=='normal'&&h('small',{'data-level':priority(x)},levels[priority(x)]),
        x.page==='issue'&&!x.done&&btn('继续开发',()=>pages.resumeWork(go,{p:x.p,id:x.id}),'link'),
        h('details',{className:'gl-plan-more',onKeyDown:closeDetails},h('summary',{'aria-label':`更多操作 ${label}`},'更多'),
          h(Priority,{value:priority(x),change:value=>{if(save({type:'priority',uid:x.uid,value})&&filter)choose('')},label}),
          h('div',{className:'gl-plan-actions',onClick:e=>{if(e.target.closest('button'))e.currentTarget.parentElement.open=false}},deferred?control('restore','移回今天'):!x.done&&control('defer','顺延至明天'),movable&&active.length>1&&[control('up','上移',!i||(active[i-1].time||'')!==(x.time||'')),control('down','下移',i===active.length-1||(active[i+1].time||'')!==(x.time||''))],control('remove','移除')))),
        editing===x.uid&&!x.done&&schedule(x))
    }
    const order=new Map(active.map((x,i)=>[x,i]))
    return h('div',{className:'gl-plan',onInput:e=>e.stopPropagation()},
      h('div',{className:'ag-toolbar'},h('h3',null,'今日计划'),h('small',{role:'status'},`${completed} / ${total.length} · 仅本机`),
        h('button',{type:'button',className:'link','aria-expanded':expanded,onClick:()=>{expand(!expanded);clear()}},expanded?'收起':'搜索'),
        h('button',{type:'button',className:'link','aria-label':'新增事项','aria-expanded':editing==='new',onClick:()=>edit(editing==='new'?'':'new')},editing==='new'?'取消':'+')),
      expanded&&h('form',{className:'ag-search',role:'search',onSubmit:e=>{e.preventDefault();if(q&&!e.nativeEvent?.isComposing)search(q)}},
        h('input',{type:'search',value:query,placeholder:'搜计划、#156 或 !328','aria-label':'搜索计划、Issue 或 MR',onChange:e=>{setQuery(e.target.value);search('')}}),
        h('button',{type:'submit',disabled:!q},'搜索 GitLab')),
      editing==='new'&&schedule(null),
      expanded&&h('div',{className:'ag-filters',role:'group','aria-label':'按标记筛选'},...Object.entries({'':'全部',...levels}).map(([key,title])=>h('button',{type:'button',key,'aria-pressed':filter===key,'data-level':key,onClick:()=>choose(key===filter?'':key)},title))),
      remote&&h(PlanResults,{q:remote,account:server+'/'+user.id,go}),
      !active.length&&!later.length&&!done.length&&h('div',{className:'ag-empty'},q||filter?'没有匹配的日程':'今天还没有安排，可新增事项或搜索 GitLab 加入计划。',(q||filter)&&btn('清空筛选',clear,'link')),
      [...active,...done].sort((a,b)=>(a.time||'24:00').localeCompare(b.time||'24:00')).map(x=>render(x,order.get(x))),
      later.length>0&&h('details',{key:!!q||!!filter,open:!!q||!!filter,className:'ag-group'},h('summary',null,`接下来 · ${later.length}`),later.map(render)))
  }
  function closeDetails(e){if(e.key==='Escape'&&e.currentTarget.open){e.stopPropagation();e.currentTarget.open=false;e.currentTarget.querySelector('summary').focus()}}
  async function continueLink(go,link){
    try{await pages.openWork(link)}catch{return pages.resumeWork(go,link)}
  }
  function ResumeTitle({link}){
    const {p,id,branch}=link
    const detail=useLoad(()=>api(`/projects/${p}`+(id?`/issues/${id}`:'')),[p,id])
    const path=detail.data?.references?.full?.split('#')[0]||detail.data?.path_with_namespace||`项目 ${p}`
    return h('div',{className:'gl-resume-title'},h('strong',null,detail.data?.title||branch),h('small',null,[path,id&&branch,detail.data?.state==='closed'?'议题已关闭':link.path].filter(Boolean).join(' · ')),detail.error&&btn('重试读取项目',detail.reload,'link'))
  }
  function ResumeWork({user,server,go,decisions=[]}){
    const result=useLoad(()=>rpc('dev.links',{}),[server,user.id])
    return loadView(result,links=>{
      const recent=links.filter(x=>x.branch&&x.p)
      if(!recent.length)return h('div',{className:'row'},h('span',{className:'muted'},'从 Issue 或分支开始开发后，可在这里继续会话'),btn('浏览项目',()=>go('projects'),'link'))
      const first=recent[0],{p,id,updatedAt}=first
      const same=id?recent.filter(x=>x.p===p&&x.id===id):[first]
      const direct=same.length===1&&first.sessionId
      return h('div',{className:'gl-home-resume'},
        h('div',{className:'gl-section-title'},h('h3',null,'继续上次工作'),updatedAt&&h('small',null,new Date(updatedAt).toLocaleString('zh-CN',{month:'numeric',day:'numeric',hour:'2-digit',minute:'2-digit'}))),
        h('div',{className:'row'},h(ResumeTitle,{link:first}),id&&btn('#'+id,()=>go('issue',{p,id}),'link'),
          btn(direct?'继续会话':same.length>1?'选择工作记录':'核对关联',()=>direct?continueLink(go,first):pages.resumeWork(go,{p,id,branch:id?undefined:first.branch}),'primary')),
        h('div',{className:'row gl-resume-links'},[...new Set(same.map(x=>x.mr).filter(Boolean))].map(mr=>{
          const match=decisions.find(x=>x.mr?.iid===mr&&x.mr.project_id===p)
          return h('span',{key:mr},btn('!'+mr,()=>go('mr',{p,id:mr}),'link'),match&&(match.blockingFailure?'CI 失败':match.label))
        }),btn('项目概览',()=>go('overview',{p}),'link'),btn('开发记录',()=>pages.resumeWork(go,first),'link')),
        recent.length>1&&h('details',{onKeyDown:closeDetails},h('summary',null,'其他工作记录'),recent.slice(1,6).map((x,i)=>h('div',{key:i},btn(`项目 ${x.p} ${x.id?'#'+x.id:''} · ${x.branch} ${x.mr?'!'+x.mr:''}`,()=>pages.resumeWork(go,x),'link')))))
    })
  }
  Object.assign(pages,{TodayPlan,ResumeWork,PlanButton})
})();
