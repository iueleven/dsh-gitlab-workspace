// A single shell-level watcher also runs while the user is in a conversation.
function alertKey(account){return `dsh.glw:${account.server}/${account.user.id}:pipeline-alerts`}
function alertsEnabled(account){try{return localStorage.getItem(alertKey(account))!=='false'}catch{return true}}
function PipelineSetting({account}){
 const [enabled,set]=React.useState(()=>alertsEnabled(account))
 return h('label',{className:'stack'},h('span',{className:'row'},h('input',{type:'checkbox',checked:enabled,onChange:e=>{
   const value=e.target.checked
   try{localStorage.setItem(alertKey(account),String(value))}catch{notify('无法保存提醒偏好');return}
   set(value);signal('pipeline-preference')
 }}),'我的 MR 流水线提醒'),h('small',null,'DSH 运行时，每分钟检查我创建的开放 MR。最新流水线成功或失败时在应用内提醒。'))
}
function resultChange(previous,mr,run,started){
 if(!run?.id||!run.status)return null
 if(previous&&previous.id>run.id)return null
 const current={id:run.id,status:run.status}
 const changed=previous?previous.id!==run.id||previous.status!==run.status:Date.parse(run.updated_at||run.created_at)>=started
 const alert=changed&&['success','failed'].includes(run.status)?{
   p:run.project_id||mr.source_project_id||mr.project_id,id:run.id,status:run.status,
   label:`${mr.references?.full||`项目 ${mr.project_id} !${mr.iid}`} · ${mr.title}`
 }:null
 return {current,alert}
}
async function scanPipelines(user,previous,started,live,read=api,list=all){
 const items=await list('/merge_requests',{scope:'all',state:'opened',author_id:user.id,order_by:'updated_at',sort:'desc'})
 const next=new Map(),messages=[],seen=new Set()
 const own=items.filter(m=>m.author?.id===user.id&&m.project_id&&m.iid)
 async function worker(){
   while(live()&&own.length){
     const mr=own.shift(),key=`${mr.project_id}/${mr.iid}`,before=previous.get(key)
     if(before)next.set(key,before)
     try{
       const base=`/projects/${mr.project_id}/merge_requests/${mr.iid}`
       const run=mr.head_pipeline||(await read(base+'/pipelines',{per_page:1}))[0]
       if(!live())return
       const change=resultChange(before,mr,run,started)
       if(!change)continue
       next.set(key,change.current)
       if(change.alert&&!seen.has(run.id)){seen.add(run.id);messages.push(change.alert)}
     }catch{/* Keep the last known state on transient errors or inaccessible forks. */}
   }
 }
 await Promise.all([worker(),worker()]);return {next,messages}
}
function PipelineAlerts(){
 const [queue,set]=React.useState([]),[epoch,restart]=React.useReducer(x=>x+1,0)
 useSignal('reauth',restart);useSignal('pipeline-preference',restart)
 React.useEffect(()=>{
   let live=true,timer,previous=new Map(),started=Date.now(),key=''
   set([])
   async function poll(){
     try{
       const account=await rpc('auth.status')
       if(!live)return
       if(!account.user||!alertsEnabled(account)){if(key)set([]);key='';return}
       if(key!==alertKey(account)){key=alertKey(account);previous=new Map();started=Date.now();set([])}
       const {next,messages}=await scanPipelines(account.user,previous,started,()=>live)
       if(!live)return
       if(messages.length){
         const latest=await rpc('auth.status')
         if(!live||!latest.user||alertKey(latest)!==key||!alertsEnabled(latest))return
         set(rows=>[...rows,...messages].slice(-30))
       }
       previous=next
     }catch{/* Recheck after reconnecting. */}
     finally{if(live)timer=setTimeout(poll,60000)}
   }
   timer=setTimeout(poll,1500)
   return ()=>{live=false;clearTimeout(timer)}
 },[epoch])
 const item=queue[0],dismiss=()=>set(rows=>rows.slice(1))
 React.useEffect(()=>{
   if(!item)return
   let timer
   const schedule=()=>{clearTimeout(timer);if(!document.hidden)timer=setTimeout(dismiss,15000)}
   schedule();document.addEventListener('visibilitychange',schedule)
   return ()=>{clearTimeout(timer);document.removeEventListener('visibilitychange',schedule)}
 },[item])
 if(!item)return null
 return h('div',{className:'glw gl-feedback'},h('aside',{role:'status',className:'gl-notice stack gl-pipeline-alert'},
   h('strong',{className:item.status==='success'?'good':'bad'},`流水线 #${item.id} ${item.status==='success'?'已通过':'失败'}`),
   h('span',null,item.label),h('div',{className:'row'},btn('查看流水线',()=>{navigate('pipeline',{p:item.p,id:item.id});dismiss()},'link'),btn(queue.length>1?`下一条（${queue.length-1}）`:'关闭',dismiss))))
}
