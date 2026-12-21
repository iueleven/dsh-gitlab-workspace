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
  function PlanButton({page,p,id,title}){
    const {items,save,today,error}=usePlan(scope)
    const item={page,p:Number(p),id:Number(id),title:String(title||'').trim()}
    if(!linked(item))return null
    if(error)return h('span',{className:'error'},error)
    const uid=`${page}/${p}/${id}`,current=items.find(x=>x.uid===uid)
    const planned=current&&current.date<=today
    return btn(planned?(current.done?'今日已完成':'已加入今日计划'):current?'移回今天':'加入今日计划',()=>save({type:'add',uid,item}),'link',!!planned)
  }
  function matches(x,q){
    const code=q.match(/^([#!]?)(\d+)$/)
    if(code&&x.page)return x.id===Number(code[2])&&(!code[1]||code[1]===ref(x)[0])
    return `${x.page?ref(x)+' ':''}${x.title}`.toLowerCase().includes(q.toLowerCase())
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
    if(error)return h('span',{className:'error',role:'alert'},error)
    const q=query.trim(),{active,later,done}=agenda(items,today,q,filter)
    const total=items.filter(x=>x.date<=today),completed=total.filter(x=>x.done).length
    const clear=()=>{setQuery('');search('');choose('')}
    const schedule=item=>h(Schedule,{key:item?.uid||'new',item,today,close:()=>edit(''),save:action=>{if(!save(action))return false;clear();return true}})
    function render(x,i){
      const deferred=x.date>today,label=x.page?`${ref(x)} ${x.title}`:x.title
      const act=type=>{if(save({type,uid:x.uid})&&editing===x.uid)edit('')}
      const control=(type,name,disabled=false)=>h('button',{key:type,type:'button',disabled,'aria-label':`${name} ${label}`,onClick:()=>act(type)},name)
      const movable=!deferred&&!x.done&&!q&&!filter
      const date=deferred?(x.date===day(1)?'明天':x.date.slice(0,4)===today.slice(0,4)?x.date.slice(5):x.date):x.date<today?'顺延':''
      return h('div',{key:x.uid,className:'ag-item','data-done':!!x.done},
        h('div',{className:'ag-line'},
        !deferred&&h('input',{type:'checkbox',checked:x.done,'aria-label':`${x.done?'取消完成':'完成'} ${label}`,onChange:()=>act('toggle')}),
        !x.done&&h('button',{type:'button',className:'ag-time','aria-label':`调整日程 ${label}`,onClick:()=>edit(editing===x.uid?'':x.uid)},[date,x.time||'安排时间'].filter(Boolean).join(' ')),
        h('div',{className:'ag-title'},x.page?btn(label,()=>go(x.page,{p:x.p,id:x.id}),'link'):h('span',null,label)),
        h(Priority,{value:priority(x),change:value=>{if(save({type:'priority',uid:x.uid,value})&&filter)choose('')},label}),
        x.page==='issue'&&!x.done&&btn('开始开发',()=>go('develop',{p:x.p,id:x.id}),'link'),
        h('details',{className:'gl-plan-more'},h('summary',{'aria-label':`更多操作 ${label}`},'更多'),
          h('div',{className:'gl-plan-actions',onClick:e=>{if(e.target.closest('button'))e.currentTarget.parentElement.open=false}},deferred?control('restore','移回今天'):!x.done&&control('defer','顺延至明天'),movable&&active.length>1&&[control('up','上移',!i||(active[i-1].time||'')!==(x.time||'')),control('down','下移',i===active.length-1||(active[i+1].time||'')!==(x.time||''))],control('remove','移除')))),
        editing===x.uid&&!x.done&&schedule(x))
    }
    return h('div',{className:'gl-plan'},
      h('div',{className:'ag-head'},h('div',{className:'ag-toolbar'},h('small',{role:'status'},`已完成 ${completed} / ${total.length}`),h('progress',{value:completed,max:total.length||1,'aria-label':'今日完成进度'}),
        btn(editing==='new'?'收起':'新增事项',()=>edit(editing==='new'?'':'new'),'primary')),
      h('form',{className:'ag-search',role:'search',onSubmit:e=>{e.preventDefault();if(q)search(q)}},
        h('input',{type:'search',value:query,placeholder:'搜计划、#156 或 !328','aria-label':'搜索计划、Issue 或 MR',onChange:e=>{setQuery(e.target.value);search('')}}),
        h('button',{type:'submit',disabled:!q},'搜索 GitLab'))),
      editing==='new'&&schedule(null),
      h('div',{className:'ag-filters',role:'group','aria-label':'按标记筛选'},...Object.entries({'':'全部',...levels}).map(([key,title])=>h('button',{type:'button',key,'aria-pressed':filter===key,'data-level':key,onClick:()=>choose(key===filter?'':key)},title))),
      remote&&h(PlanResults,{q:remote,account:server+'/'+user.id,go}),
      !active.length&&!later.length&&!done.length&&h('div',{className:'ag-empty'},q||filter?'没有匹配的日程':'今天还没有安排，可新增事项或搜索 GitLab 加入计划。',(q||filter)&&btn('清空筛选',clear,'link')),
      active.map(render),later.length>0&&h('div',{className:'ag-group'},`接下来 · ${later.length}`,later.map(render)),
      done.length>0&&h('details',{key:!!q||!!filter,open:!!q||!!filter,className:'ag-group'},h('summary',null,`已完成 · ${done.length}`),done.map(render)))
  }
  function ResumeWork({user,server,go}){
    const result=useLoad(()=>rpc('dev.links',{}),[server,user.id])
    return loadView(result,links=>{
      const recent=links.filter(x=>x.sessionId&&x.branch&&x.p).slice(0,3)
      if(!recent.length)return h('div',{className:'row'},h('span',{className:'muted'},'从 Issue 或分支开始开发后，可在这里继续会话'),btn('浏览项目',()=>go('projects'),'link'))
      return h('div',{className:'gl-plan'},recent.map(({p,branch,id,mr,sessionId},i)=>h('div',{className:'gl-plan-row',key:i},
        h('div',{className:'gl-plan-body'},btn(branch,()=>go('develop',{p,id,branch}),'link'),
          h('div',{className:'row'},btn(`项目 ${p}`,()=>go('overview',{p}),'link'),id&&btn('#'+id,()=>go('issue',{p,id}),'link'),mr&&btn('!'+mr,()=>go('mr',{p,id:mr}),'link'),h('small',{className:'muted'},sessionId.slice(0,8)))),
        btn('继续会话',()=>ctx.get('uiWorkspace').openSession(sessionId),i?'link':'primary'))))
    })
  }
  Object.assign(pages,{TodayPlan,ResumeWork,PlanButton})
})();
