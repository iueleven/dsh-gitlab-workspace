import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
const src=file=>readFileSync(new URL('../src/'+file+'.js',import.meta.url),'utf8')
const {safeDestination,visibleFrames,projectDestination,projectIdentity,projectQuery}=new Function('pages',src('navigation')+';return {safeDestination,visibleFrames,projectDestination,projectIdentity,projectQuery}')({})
test('project picker scopes are exclusive, preserve search on next page and clear without dropping scope',()=>{
 const base={simple:true,order_by:'last_activity_at',sort:'desc',per_page:30,page:2}
 assert.deepEqual(projectQuery('all','  ',2),base)
 assert.deepEqual(projectQuery('membership',' team/api ',2),{...base,membership:true,search:'team/api',search_namespaces:true})
 assert.deepEqual(projectQuery('starred','api',2),{...base,starred:true,search:'api',search_namespaces:true})
 assert.deepEqual(projectQuery('starred','',1),{...base,starred:true,page:1})
})
test('project picker retains namespace, missing metadata and the selected project ID for each destination',()=>{
 const a=projectIdentity({id:7,path_with_namespace:'team/a/api',last_activity_at:'invalid'})
 const b=projectIdentity({id:8,name:'api',path_with_namespace:'team/b/api',last_activity_at:'2026-10-21T00:00:00Z'})
 assert.equal(a.name,b.name);assert.notEqual(a.path,b.path);assert.equal(a.activity,null);assert.ok(b.activity)
 assert.equal(projectIdentity({id:12}).path,'项目 ID 12')
 assert.deepEqual(projectDestination({target:'boards'},7),['boards',{p:7}])
 assert.deepEqual(projectDestination({target:'issue',id:'new'},8),['issue',{p:8,id:'new'}])
 assert.deepEqual(projectDestination({target:'mrs'},8),['mrs',{p:8}])
})
function transport(fetch){
 return new Function('fetch',src('common').replace('styles.insert(css)','')+`;return {api,confirmAction,invalidateIdentity,listen:(event,cb)=>listeners.set(event,new Set([cb])),identify:id=>{authSessionId=id}}`)(fetch)
}
const response=(value,error)=>({ok:!error,headers:{get:()=> 'application/json'},json:async()=>({value,error})})
test('AC10 nested details retain the same underlying board and release it on scope change',()=>{
 const board={page:'boards',p:7,dimension:'owner',labels:'bug',search:'export',board:4}
 const history=[{page:'home'},board,{page:'issue',id:42,p:7},{page:'mr',id:81,p:7}]
 assert.equal(visibleFrames(history)[0],board)
 assert.equal(visibleFrames(history.slice(0,-1))[0],board)
 assert.deepEqual(visibleFrames([...history,{page:'home',view:'management'}]),[{page:'home',view:'management'}])
 assert.deepEqual(projectDestination({target:'issue',id:'new'},9),['issue',{p:9,id:'new'}])
 assert.deepEqual(projectDestination({target:'mrs'},11),['mrs',{p:11}])
})
test('AC13 reauthorization restores only the source object, not a draft, action or prior session',()=>{
 assert.deepEqual(safeDestination({page:'develop',p:7,id:42,sourceSession:'old',branch:'old'}),{page:'issue',p:7,id:42})
 assert.deepEqual(safeDestination({page:'mr',p:8,id:'new',draft:{title:'private'}}),{page:'overview',p:8})
 assert.deepEqual(safeDestination({page:'mr',p:8,id:2,action:'merge'}),{page:'mr',p:8,id:2})
 assert.deepEqual(safeDestination({page:'login'}),{page:'home'})
})
test('AC13 preview, cancellation, replacement account and stale read never grant a write',async()=>{
 let resolve,pending,count=0
 const x=transport(()=>{count++;return new Promise(r=>{resolve=r})});x.identify('a')
 x.listen('confirm',item=>{pending=item})
 const first=x.confirmAction('转到评审？','保留 bug','确认转到评审')
 assert.equal(pending.detail,'保留 bug');assert.equal(pending.confirmLabel,'确认转到评审');pending.resolve(false);assert.equal(await first,false)
 const second=x.confirmAction('提交？');const read=x.api('/projects/7');x.invalidateIdentity('logout');x.identify('b');pending.resolve(true)
 assert.equal(await second,false);resolve(response({name:'old'}));await assert.rejects(read,/登录已变更/);assert.equal(count,1)
})
test('expired mutation is never replayed or announced as successful',async()=>{
 const calls=[],events=[]
 const x=transport(async(_,request)=>{calls.push(JSON.parse(request.body));return response(null,'GLW_AUTH_EXPIRED: 登录已失效')})
 x.identify('old');x.listen('recordsChanged',()=>events.push('success'));x.listen('reauth',reason=>events.push(reason))
 await assert.rejects(x.api('/projects/7/issues/42',{},'PUT',{}),/登录已失效/)
 assert.deepEqual(events,['expired']);assert.equal(calls.length,1);assert.equal(calls[0].args.authSessionId,'old')
})
