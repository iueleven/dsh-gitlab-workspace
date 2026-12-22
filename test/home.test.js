import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
const script=readFileSync(new URL('../src/home.js',import.meta.url),'utf8')
const server='https://git.example.com/lab'
function setup(api=async()=>[],options={}){
  const pages={}
  const run=new Function('pages','React','api','all','enc','localStorage','h','btn','badge','loadView','useLoad','confirmAction','glyph=()=>null',script.replace('Object.assign(pages,{home:', 'Object.assign(pages,{parseRef,runSearch:search,getQueue,priorities,readPrefs,eventsFor,sortedFollow,targetLink,calendarDays,calendarBatch,streamCalendar,heatLevel,CalendarGrid,useInbox,ProjectStats,calendarKey,cachedCalendar,workRow,failedPipelines,home:'))
  run(pages,{useState:x=>[x,()=>{}],useEffect:()=>{},useRef:x=>({current:x}),useMemo:fn=>fn(),memo:fn=>fn},api,api,encodeURIComponent,{getItem:()=>JSON.stringify(options.saved)},(type,props,...children)=>({type,props,children}),(label,click)=>({label,click}),s=>s,(r,render)=>r.loading?null:render(r.data),options.useLoad||(()=>({data:options.data,reload:options.reload})),async()=>options.confirm)
  return pages
}
test('Issue/MR shorthand, project path and instance URL handling',()=>{
  const {parseRef}=setup()
  assert.deepEqual(parseRef('#156',server),{type:'issue',id:156,project:''})
  assert.deepEqual(parseRef('DEMO#156',server),{type:'issue',id:156,project:'DEMO'})
  assert.deepEqual(parseRef('!328',server),{type:'mr',id:328,project:''})
  assert.deepEqual(parseRef('group/demo!328',server),parseRef(server+'/group/demo/-/merge_requests/328/diffs#x',server))
  assert.equal(parseRef(server+'/group/x/-/tree/feat/a',server).id,'feat/a')
  assert.throws(()=>parseRef('https://elsewhere.example/group/p',server),/当前 GitLab/)
})
test('ambiguous short project names preserve all project choices',async()=>{
  const {runSearch:search}=setup(async path=>path==='/projects'?[{name:'demo',id:1,path_with_namespace:'a/demo'},{name:'DEMO',id:2,path_with_namespace:'b/demo'}]:{iid:156,title:'task'})
  const result=await search({q:'DEMO#156'},server)
  assert.deepEqual(result.items.map(x=>x.path),['a/demo','b/demo'])
})
test('a failed commit search does not hide other search scopes',async()=>{
  const {runSearch:search}=setup(async path=>{if(path.endsWith('/search'))throw Error('unavailable');return [{id:2,name:'test',project_id:2}]})
  const r=await search({q:'word'},server)
  assert.deepEqual(r.items.map(x=>x.type).sort(),['branch','issue','milestone','mr','project']);assert.equal(r.errors.length,1)
})
test('merge queue includes followed team requests and excludes drafts, duplicates and unknowns',async()=>{
  const pages=setup(async(path,q)=>path==='/projects/31'?{id:31}:path==='/merge_requests'?[{project_id:31,iid:1,draft:true}]:[{iid:2},{iid:3}])
  pages.loadDecision=async mr=>({mr,key:mr.draft?'author':mr.iid===2?'mine':'unknown'})
  const result=await pages.getQueue('ready',{id:9},{follow:[31]})
  assert.deepEqual(result.items.map(x=>x.iid),[2]);assert.equal(result.unknown,1)
})
test('project MR lookup batches unknown refs and preserves pipeline navigation and summaries',async()=>{
  const calls=[],routes=[]
  const {failedPipelines,workRow}=setup(async(path,q)=>{
    calls.push([path,q])
    if(path.endsWith('/pipelines'))return Array.from({length:40},(_,i)=>({id:600+i,iid:12+i,ref:`refs/merge-requests/${296+i%3}/head`}))
    return q.iids.map(iid=>({iid,title:`修复 ${iid}`,description:'**修复** 列表显示',references:{full:`组/项目!${iid}`}}))
  })
  const r=await failedPipelines([81],[{project_id:81,iid:297,title:'已知'}])
  assert.equal(calls.length,2);assert.deepEqual(calls[1][1].iids,[296,298]);assert.equal(r.items[1].mergeRequest.title,'已知')
  const row=workRow((...args)=>routes.push(args),'failed',r.items[0]),text=JSON.stringify(row)
  for(const label of ['!296 修复 296','修复 列表显示','组/项目','流水线 #600'])assert.ok(text.includes(label))
  assert.doesNotMatch(text,/refs\/merge-requests/);row.children[0].props.onClick();assert.deepEqual(routes,[['pipeline',{p:81,id:600}]])
})
test('issue descriptions, project names and MR branches appear as readable work summaries',()=>{
  const {workRow}=setup()
  assert.match(JSON.stringify(workRow(null,'issues',{iid:1,title:'标题',description:'<!--hidden-->**内容**'})),/内容/)
  assert.match(JSON.stringify(workRow(null,'review',{iid:5,title:'变更',source_branch:'dev',target_branch:'main'})),/dev → main/)
})
test('priority order and timestamps are respected without duplicate overdue work',()=>{
  const items=setup().priorities({issues:[{id:1,due_date:'2020-01-01'},{id:2}],review:[{id:3,created_at:'2025-01-01'},{id:4,created_at:'2025-02-01'}]},['review','late','issues'])
  assert.deepEqual(items.map(r=>r.x.id),[4,3,1,2])
})
test('priority queue coalesces mentions and assignments within each project only',()=>{
  const items=setup().priorities({comments:[{project:{id:2},target_type:'Issue',target:{iid:17}}],issues:[{project_id:2,iid:17},{project_id:3,iid:17}],review:[{project_id:2,iid:17}]},['comments','issues','review'])
  assert.deepEqual(items.map(r=>r.k),['comments','issues','review']);assert.equal(items[1].x.project_id,3)
})
test('saved layout repairs invalid module names and orphaned pins',()=>{
  const {readPrefs,sortedFollow}=setup(undefined,{saved:{modules:['activity','bad','activity'],follow:[2,3,'x'],pin:[3,4]}})
  const prefs=readPrefs('a');assert.equal(prefs.modules.length,8);assert.equal(prefs.modules[0],'activity');assert.deepEqual(sortedFollow(prefs),[3,2])
})
test('calendar uses local dates across leap day and groups Monday through Sunday',()=>{
  const {calendarDays,heatLevel}=setup(),days=calendarDays('2024-03-03')
  assert.equal(days.length,365);assert.equal(new Set(days.map(x=>x.key)).size,365)
  assert.equal(days.at(-1).day,6);assert.equal(days.at(-7).day,0)
  assert.equal(days.at(-4).key,'2024-02-29');assert.equal(days.at(-7).week,days.at(-1).week)
  assert.deepEqual([0,1,3,6,10].map(heatLevel),[0,1,2,3,4])
})
test('calendar publishes page one before scheduling page two and skips duplicate records',async t=>{
  t.mock.timers.enable({apis:['setTimeout']})
  const calls=[],updates=[],{streamCalendar}=setup(async(path,q)=>{
    calls.push(q.page);assert.equal(q.per_page,100);assert.equal(q.sort,'desc')
    return Array.from({length:q.page===2?2:100},(_,i)=>({id:q.page*100+i-(q.page===2?1:0),created_at:'2026-01-02T12:00:00'}))
  })
  const stop=streamCalendar('/users/1/events','2026-01-02',null,r=>updates.push(r))
  await new Promise(setImmediate)
  assert.deepEqual(calls,[1]);assert.equal(updates[0].counts.get('2026-01-02'),100)
  t.mock.timers.tick(20);await new Promise(setImmediate)
  assert.equal(updates[1].complete,true);assert.equal(updates[1].counts.get('2026-01-02'),101);assert.deepEqual(calls,[1,2]);stop()
})
test('calendar resumes unfinished history, then refreshes only new events per account and instance',async t=>{
  t.mock.timers.enable({apis:['setTimeout']})
  const calls=[],path='/projects/81/events',end='2026-01-02'
  const {streamCalendar,cachedCalendar,calendarKey}=setup(async(_,q)=>{
    calls.push(q.page)
    return Array.from({length:q.page===2?1:100},(_,i)=>({id:101-i-(q.page-1)*100+(calls.length===3?1:0),created_at:end+'T12:00:00'}))
  })
  const key=calendarKey(server,{id:1},path,end)
  async function visit(){const stop=streamCalendar(path,end,cachedCalendar(key),()=>{},key);await new Promise(setImmediate);stop()}
  await visit();assert.equal(cachedCalendar(key).counts.get(end),100)
  assert.equal(cachedCalendar(calendarKey(server,{id:2},path,end)),undefined)
  assert.equal(cachedCalendar(calendarKey('https://elsewhere',{id:1},path,end)),undefined)
  await visit();assert.equal(cachedCalendar(key).counts.get(end),101)
  await visit();assert.equal(cachedCalendar(key).counts.get(end),102)
  assert.deepEqual(calls,[1,2,1]);assert.equal(cachedCalendar(key).complete,true)
})
test('leaving the page cancels timers and ignores pending results',async t=>{
  t.mock.timers.enable({apis:['setTimeout']})
  let calls=0,updates=0
  const {streamCalendar}=setup(async()=>{calls++;return Array.from({length:100},(_,id)=>({id,created_at:'2026-01-02T12:00:00'}))})
  const start=()=>streamCalendar('/users/1/events','2026-01-02',null,()=>updates++)
  start()();await new Promise(setImmediate);assert.equal(updates,0)
  const stop=start();await new Promise(setImmediate);stop();t.mock.timers.tick(2000)
  assert.equal(calls,2);assert.equal(updates,1)
})
test('calendar preserves earlier pages on failure and retries the failed page',async()=>{
  let failed=false
  const {calendarBatch}=setup(async(path,q)=>{
    if(q.page===1)return Array.from({length:100},(_,id)=>({id,created_at:'2026-01-02T12:00:00'}))
    if(!failed){failed=true;throw Error('offline')}
    return []
  })
  const page=await calendarBatch('/projects/2/events','2026-01-02')
  const first=await calendarBatch('/projects/2/events','2026-01-02',page)
  assert.equal(first.error,'offline');assert.equal(first.page,2);assert.equal(first.counts.size,1)
  const last=await calendarBatch('/projects/2/events','2026-01-02',first)
  assert.equal(last.complete,true);assert.equal(last.error,'');assert.equal(last.counts.size,1)
})
test('date buttons distinguish missing days, navigate by week and open the right date',()=>{
  const {CalendarGrid}=setup(),end='2026-01-02',selections=[]
  const grid=CalendarGrid({end,onSelect:k=>selections.push(k),data:{counts:new Map([[end,8]]),oldest:end,complete:false}})
  const cells=grid.children[0].children[0].children.filter(x=>typeof x.type==='function').map(x=>x.type(x.props))
  assert.equal(cells.length,365);assert.equal(cells[0].props['data-level'],'unknown');assert.equal(cells.at(-1).props['data-level'],3)
  cells.at(-1).props.onClick();assert.deepEqual(selections,[end]);let focused
  cells.at(-1).props.onKeyDown({key:'ArrowLeft',preventDefault(){},currentTarget:{parentElement:{querySelector:s=>({focus:()=>{focused=s}})}}})
  assert.equal(focused,'[data-index="357"]')
})
test('day drilldown fetches only event records and filters adjacent local dates',async()=>{
  const {eventsFor}=setup(async path=>{assert.equal(path,'/users/19/events');return [1,2,3].map(day=>({author_id:19,created_at:`2026-01-0${day}T12:00:00`}))})
  const r=await eventsFor({scope:'mine',calendar:true,from:'2026-01-02',to:'2026-01-02'},{id:19},{})
  assert.equal(r.items.length,1);assert.equal(r.items[0].created_at,'2026-01-02T12:00:00')
})
function dashboard(home,props){
  const panel=home(props).children[1]
  return panel.type(panel.props)
}
test('management mounts only the selected view and receives pinned projects first',()=>{
  const pages=setup(undefined,{saved:{view:'management',follow:[1,2],pin:[2]},useLoad:()=>assert.fail('personal request')})
  pages.Management=props=>props.follow
  assert.deepEqual(dashboard(pages.home,{user:{id:9},server}),[2,1])
})
test('old layouts retain section order and visibility when planning is added',()=>{
  const modules=['following','metrics','priority','activity','calendar','releases']
  const prefs=setup(undefined,{saved:{modules,hidden:['calendar'],view:'unknown'}}).readPrefs('a')
  assert.deepEqual(prefs.modules,['following','metrics','plan','resume',...modules.slice(2)])
  assert.deepEqual(prefs.hidden,['calendar']);assert.equal(prefs.view,'personal')
})
test('hidden dashboard sections skip project, star, milestone, pipeline and queue requests',async()=>{
  const calls=[],jobs=[]
  const {home}=setup(async path=>{calls.push(path);return []},{saved:{follow:[123],hidden:['metrics','calendar','activity','priority','following','releases']},useLoad:fn=>{jobs.push(fn());return {loading:true}}})
  dashboard(home,{user:{id:9},server});await Promise.all(jobs);assert.deepEqual(calls,[])
})
test('inbox shows available issues while other queues are pending',()=>{
  let n=0
  const {useInbox}=setup(undefined,{useLoad:()=>n++?{loading:true}:{data:{items:[{id:11}]}}})
  const result=useInbox({user:{id:9},server},{hidden:[],follow:[]})
  assert.equal(result.pending,true);assert.equal(result.data.issues[0].id,11);assert.equal(result.data.failed,undefined)
})
test('compact project stats reuse known issue count and omit milestones',async()=>{
  const calls=[],jobs=[]
  const {ProjectStats}=setup(async path=>{calls.push(path);return []},{useLoad:fn=>{jobs.push(fn());return {loading:true}}})
  const tree=ProjectStats({x:{id:8,open_issues_count:31}});await Promise.all(jobs)
  assert.deepEqual(calls,['/projects/8/merge_requests','/projects/8/pipelines']);assert.match(JSON.stringify(tree),/31/)
})
test('dashboard metrics navigate to each matching work list',()=>{
  const data=Object.fromEntries(['issues','review','mine','ready','failed','todos'].map(k=>[k,[]]))
  const {home}=setup(undefined,{data:{data,errors:[]}}),calls=[]
  const ui=dashboard(home,{user:{id:9},server,go:(page,{kind})=>calls.push([page,kind])})
  function visit(node){if(node?.props?.['data-kind'])node.props.onClick();(Array.isArray(node)?node:node?.children||[]).forEach(visit)}
  visit(ui);assert.deepEqual(calls,Object.keys(data).map(k=>[k==='todos'?'todos':'work',k]))
})
test('member activity resolves pipeline author from detail and filters dates',async()=>{
  const {eventsFor}=setup(async path=>path.endsWith('/pipelines')?[{id:12,updated_at:'2025-02-03T06:00:00Z'}]:{user:{id:17}})
  const r=await eventsFor({scope:'member',member:17,p:8,kind:'Pipeline',from:'2025-02-01',to:'2025-02-10'},{},{})
  assert.equal(r.items[0].target_id,12)
})
test('todo completion requires confirmation and reloads after successful POST',async()=>{
  for(const confirm of [false,true]){
    const calls=[]
    const {todos}=setup(async(...args)=>calls.push(args),{data:{items:[{id:17,body:'comment'}]},confirm,reload:()=>calls.push('reload')})
    const tree=todos({route:{page:'todos'},user:{id:9},server})
    function find(n){if(n?.label==='标记完成')return n;return (Array.isArray(n)?n:n?.children||[]).map(find).find(Boolean)}
    await find(tree).click();assert.deepEqual(calls,confirm?[['/todos/17/mark_as_done',{},'POST'],'reload']:[])
  }
})
