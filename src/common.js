const pages=Object.create(null),enc=encodeURIComponent
const styles={insert(text){ctx.effect(()=>{const node=document.createElement('style');node.textContent=text;document.head.append(node);return ()=>node.remove()})}}
styles.insert(css)
const listeners=new Map()
function signal(name,data){for(const fn of listeners.get(name)||[])fn(data)}
function useSignal(name,fn){const ref=React.useRef(fn);ref.current=fn;React.useEffect(()=>{const set=listeners.get(name)||new Set();listeners.set(name,set);const cb=data=>ref.current(data);set.add(cb);return ()=>set.delete(cb)},[name])}
const notify=message=>signal('notice',String(message?.message||message))
const confirmAction=message=>new Promise(resolve=>{if(!listeners.get('confirm')?.size)return resolve(false);signal('confirm',{message:String(message),resolve})})
let scope='guest',lastRoute={page:'home'},currentSession
const prefKey=k=>'dsh.glw:'+scope+':'+k
function pref(k,fallback){try{return JSON.parse(localStorage.getItem(prefKey(k)))??fallback}catch{return fallback}}
function savePref(k,value){try{if(value==null)localStorage.removeItem(prefKey(k));else localStorage.setItem(prefKey(k),JSON.stringify(value))}catch{notify('无法保存本地偏好设置')}}
async function rpc(method,args={}){
 const r=await fetch('/gitlab-workspace/v1/rpc',{method:'POST',headers:{'Content-Type':'application/json','X-GitLab-Workspace':'1'},body:JSON.stringify({method,args})})
 if(!r.headers.get('content-type')?.includes('application/json'))throw Error('DSH 连接不可用，请刷新页面后重试 ('+r.status+')')
 const {value,error}=await r.json();if(error||!r.ok){if(error?.includes('登录已失效')&&method!=='auth.status')signal('reauth');throw Error(error||'请求失败')}
 return value
}
const host={call:rpc}
// Share requests between panels, but never retain credentials, traces, diffs or write responses.
const readsInFlight=new Map(),recentReads=new Map()
let readEpoch=0
function resetReads(){readEpoch++;readsInFlight.clear();recentReads.clear()}
async function api(path,query={},method='GET',body){
 const request=()=>rpc('api',{path,query,method,body})
 if(method!=='GET'){resetReads();try{return await request()}finally{resetReads()}}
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
function useLoad(fn,deps=[]){
 const [tick,reload]=React.useReducer(x=>x+1,0),[state,set]=React.useState({loading:true})
 React.useEffect(()=>{let live=true;set({loading:true});Promise.resolve().then(fn).then(data=>{if(live)set({loading:false,data})},e=>{if(live)set({loading:false,error:String(e?.message||e)})});return ()=>{live=false}},[tick,...deps])
 const previous=React.useRef(deps),changed=deps.some((d,i)=>!Object.is(d,previous.current[i]))
 React.useEffect(()=>{previous.current=deps},deps)
 return changed?{loading:true,reload}:{...state,reload}
}
const loadView=(r,render)=>r.loading?h('span',{className:'gl-loading',role:'status','aria-label':'正在加载'}):r.error?h('div',{className:'row error',role:'alert'},r.error,btn('重试',r.reload)):render(r.data)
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
 React.useEffect(()=>{
   let live=true,running=false,page=initialPage,items=[]
   async function more(){
     if(!live||running)return
     running=true
     const first=page===initialPage
     set(old=>first?{loading:true}:{...old,busy:true,moreError:null})
     try{
       const rows=await loadPage(page)
       if(!live)return
       const result=appendPage(items,rows,pageSize,page)
       items=result.data;page++;set(result)
     }catch(e){
       const message=String(e?.message||e)
       if(live)set(old=>first?{loading:false,error:message}:{...old,busy:false,moreError:message})
     }finally{running=false}
   }
   active.current={keys,more};more()
   return ()=>{live=false}
 },keys)
 if(keys.some((k,i)=>!Object.is(k,active.current?.keys[i])))return {loading:true,reload}
 return {...state,reload,more:active.current?.more}
}
function FeedEnd({feed}){
 if(feed.moreError)return h('div',{className:'row error',role:'alert'},feed.moreError,btn('重试',feed.more))
 return feed.hasMore?h(AutoMore,{key:feed.page,busy:feed.busy,onMore:feed.more}):null
}
function navigate(page,params={}){lastRoute={...params,page};ctx.get('layout')?.selectPanel('gitlab-workspace');signal('navigate',lastRoute);signal('closeSide')}
