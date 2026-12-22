const pages=Object.create(null),enc=encodeURIComponent
const styles={insert(text){ctx.effect(()=>{const node=document.createElement('style');node.textContent=text;document.head.append(node);return ()=>node.remove()})}}
styles.insert(css)
const listeners=new Map()
function signal(name,data){for(const fn of listeners.get(name)||[])fn(data)}
function useSignal(name,fn){const ref=React.useRef(fn);ref.current=fn;React.useEffect(()=>{const set=listeners.get(name)||new Set();listeners.set(name,set);const cb=data=>ref.current(data);set.add(cb);return ()=>set.delete(cb)},[name])}
const notify=message=>signal('notice',String(message?.message||message))
const confirmAction=(message,detail='',confirmLabel='确认执行')=>new Promise(resolve=>{
 if(!listeners.get('confirm')?.size)return resolve(false)
 const owner=authSessionId
 signal('confirm',{message:String(message),detail,confirmLabel,resolve:ok=>resolve(Boolean(ok&&owner===authSessionId))})
})
let authSessionId,authEpoch=0,readOnlyAccount=false
function invalidateIdentity(reason){
 authEpoch++;authSessionId=undefined;readOnlyAccount=false;resetReads();scope='guest';lastRoute={page:'home'}
 signal('reauth',reason)
}
let scope='guest',lastRoute={page:'home'},currentSession
const prefKey=k=>'dsh.glw:'+scope+':'+k
function pref(k,fallback){try{return JSON.parse(localStorage.getItem(prefKey(k)))??fallback}catch{return fallback}}
function savePref(k,value){try{if(value==null)localStorage.removeItem(prefKey(k));else localStorage.setItem(prefKey(k),JSON.stringify(value))}catch{notify('无法保存本地偏好设置')}}
async function rpc(method,args={}){
 const epoch=authEpoch,bound=method==='api'||/^(dev|ai)\./.test(method)&&method!=='ai.loginView'
 if(bound)args={authSessionId,...args}
 const r=await fetch('/gitlab-workspace/v1/rpc',{method:'POST',headers:{'Content-Type':'application/json','X-GitLab-Workspace':'1'},body:JSON.stringify({method,args})})
 if(!r.headers.get('content-type')?.includes('application/json'))throw Error('DSH 连接不可用，请刷新页面后重试 ('+r.status+')')
 const {value,error}=await r.json()
 if(epoch!==authEpoch&&(bound||method==='auth.status'))throw Error('登录已变更，请重新打开记录')
 if(error||!r.ok){
   if(/GLW_AUTH_EXPIRED|GLW_ACCOUNT_CHANGED|登录已失效/.test(error)&&method!=='auth.status')invalidateIdentity('expired')
   throw Error(error?.replace(/^GLW_(AUTH_EXPIRED|ACCOUNT_CHANGED)[:： ]*/,'')||'请求失败')
 }
 return value
}
const host={call:rpc}
// Share requests between panels, but never retain credentials, traces, diffs or write responses.
const readsInFlight=new Map(),recentReads=new Map()
let readEpoch=0
function resetReads(){readEpoch++;readsInFlight.clear();recentReads.clear()}
async function api(path,query={},method='GET',body){
 const request=()=>rpc('api',{path,query,method,body})
 if(method!=='GET'){
   if(readOnlyAccount)throw Error('当前为只读授权，修改 GitLab 记录需要 api 权限。请前往账号设置重新授权。')
   resetReads();try{const result=await request();signal('recordsChanged',path);return result}finally{resetReads()}
 }
 const key=JSON.stringify([scope,path,Object.entries(query).filter(([,v])=>v!=null).sort(([a],[b])=>a.localeCompare(b))])
 const cached=recentReads.get(key)
 if(cached?.until>Date.now())return structuredClone(cached.data)
 const epoch=readEpoch
 let pending=readsInFlight.get(key)
 if(!pending){
   pending=request().then(data=>{
     if(epoch===readEpoch&&scope!=='guest'&&/^\/(?:projects(?:\/[^/]+(?:\/(?:members\/all|labels|milestones|repository\/branches))?)?|groups)$/.test(path)){
       if(recentReads.size>=48)recentReads.delete(recentReads.keys().next().value)
       recentReads.set(key,{data,until:Date.now()+20000})
     }
     return data
   }).finally(()=>{if(readsInFlight.get(key)===pending)readsInFlight.delete(key)})
   readsInFlight.set(key,pending)
 }
 const value=await pending
 return recentReads.has(key)||Array.isArray(value)?structuredClone(value):value
}
async function all(path,query={}){
 const rows=[];let prior
 for(let page=1;page<=1000;page++){
   const batch=await api(path,{...query,page,per_page:100});if(!Array.isArray(batch))throw Error('GitLab 未返回列表')
   if(batch.length===100&&prior!=null&&batch[0]?.id===prior)throw Error('GitLab 返回重复分页，请缩小筛选范围')
   rows.push(...batch);if(batch.length<100)return rows;prior=batch[0]?.id
 }
 throw Error('结果超过十万条，请缩小筛选范围')
}
function btn(label,onClick,className='',disabled=false){return h('button',{type:'button',className,disabled,onClick:async e=>{
 const el=e.currentTarget;if(el.dataset.running)return
 try{const result=onClick(e);if(result?.then){el.dataset.running='1';el.setAttribute('aria-busy','true');await result}}
 catch(err){notify(err)}finally{delete el.dataset.running;el.removeAttribute('aria-busy')}
}},label)}
const badge=(text,tone='')=>h('span',{className:'gl-badge '+tone},text)
function useLoad(fn,deps=[],retain=true){
 const [tick,reload]=React.useReducer(x=>x+1,0),[state,set]=React.useState({loading:true})
 useSignal('refreshData',()=>{if(retain)reload()})
 const previous=React.useRef(deps),changed=deps.some((d,i)=>!Object.is(d,previous.current[i]))
 React.useEffect(()=>{
   let live=true
   previous.current=deps
   const old=retain&&!changed&&state.data!=null?{data:state.data,updated:state.updated}:{}
   const cancel=()=>{live=false;clearTimeout(timer);set({...old,loading:false,error:'已停止等待，未更新此区域。'})}
   const timer=setTimeout(()=>{if(live)set({...old,loading:true,slow:true,cancel:retain?cancel:null})},3000)
   set({...old,loading:true})
   Promise.resolve().then(fn).then(data=>{if(live)set({loading:false,data,updated:Date.now()})},e=>{if(live)set({...old,loading:false,error:String(e?.message||e)})}).finally(()=>clearTimeout(timer))
   return ()=>{live=false;clearTimeout(timer)}
 },[tick,...deps])
 return changed?{loading:true,reload}:{...state,reload}
}
function loadView(r,render){
 if(!r.loading&&!r.error)return h(React.Fragment,null,null,null,render(r.data))
 const stale=r.data!=null&&r.updated
 const status=r.error?h('div',{className:'row error',role:'alert'},r.error,btn('重试',r.reload)):
  r.slow||stale?h('div',{className:'row muted',role:'status'},r.slow?'仍在等待读取结果…':'正在更新…',r.cancel&&btn('停止等待',r.cancel)):
  h('span',{className:'gl-loading',role:'status','aria-label':'正在加载'})
 return stale?h(React.Fragment,null,status,h('small',null,`上次更新 ${new Date(r.updated).toLocaleTimeString()} · 以下为上次结果`),render(r.data)):status
}
function AutoMore({onMore,busy}){
 const ref=React.useRef(null),callback=React.useRef(onMore);callback.current=onMore
 React.useEffect(()=>{
   if(busy||!ref.current)return
   let active=true
   const observer=new IntersectionObserver(entries=>{if(active&&entries.some(x=>x.isIntersecting)){active=false;observer.disconnect();callback.current()}},{rootMargin:'320px 0px'})
   observer.observe(ref.current)
   return ()=>{active=false;observer.disconnect()}
 },[busy])
 return h('div',{ref,className:'gl-feed-end','aria-busy':!!busy},busy&&h('span',{className:'gl-loading',role:'status','aria-label':'正在加载下一页'}))
}
function appendPage(previous,rows,size,page){
 if(!Array.isArray(rows))throw Error('GitLab 未返回列表')
 const ids=new Set(previous.map(x=>x.id).filter(id=>id!=null))
 const next=rows.filter(x=>x.id==null||!ids.has(x.id))
 if(rows.length>=size&&!next.length)throw Error('返回了重复的分页数据，请刷新列表')
 return {data:previous.concat(next),page,hasMore:rows.length>=size,loading:false,busy:false}
}
function useFeed(loadPage,deps,pageSize,initialPage=1){
 const [state,set]=React.useState({loading:true}),[tick,reload]=React.useReducer(x=>x+1,0)
 const active=React.useRef(null),keys=[tick,initialPage,...deps]
 useSignal('refreshData',reload)
 React.useEffect(()=>{
   let live=true,running=false,page=initialPage,items=[],timer,sequence=0
   const same=keys.slice(1).every((k,i)=>Object.is(k,active.current?.keys[i+1]))
   const prior=same&&state.data?{data:state.data,updated:state.updated}:{}
   const through=same?state.page||initialPage:initialPage
   async function more(){
     if(!live||running)return
     running=true
     const first=page===initialPage,request=++sequence
     const fail=message=>set(old=>first?{...prior,loading:false,error:message}:{...old,busy:false,slow:false,moreError:message})
     const cancel=()=>{if(!live||request!==sequence)return;sequence++;running=false;fail('已停止等待。')}
     timer=setTimeout(()=>{if(live&&sequence===request)set(old=>({...old,slow:true,cancel}))},3000)
     set(old=>first?{...prior,loading:true}:{...old,busy:true,slow:false,moreError:null})
     try{
       let result,loaded=items,cursor=page
       do{
         const rows=await loadPage(cursor)
         if(!live||sequence!==request)return
         result=appendPage(loaded,rows,pageSize,cursor++)
         loaded=result.data
       }while(result.hasMore&&cursor<=through)
       items=loaded;page=cursor;set({...result,updated:Date.now()})
     }catch(e){
       if(live&&request===sequence)fail(String(e?.message||e))
     }finally{if(request===sequence){clearTimeout(timer);running=false}}
   }
   active.current={keys,more};more()
   return ()=>{live=false;clearTimeout(timer)}
  },keys)
  if(keys.some((k,i)=>i>0&&!Object.is(k,active.current?.keys[i])))return {loading:true,reload}
 return {...state,reload,more:active.current?.more}
}
function FeedEnd({feed}){
 if(feed.slow&&feed.busy)return h('div',{className:'row muted',role:'status'},'仍在读取下一页…',btn('停止等待',feed.cancel))
 if(feed.moreError)return h('div',{className:'row error',role:'alert'},feed.moreError,btn('重试',feed.more))
 return feed.hasMore?h(AutoMore,{key:feed.page,busy:feed.busy,onMore:feed.more}):null
}
function navigate(page,params={}){lastRoute={...params,page};ctx.get('layout')?.selectPanel('gitlab-workspace');signal('navigate',lastRoute);signal('closeSide')}
