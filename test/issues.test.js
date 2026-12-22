import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';

const source=readFileSync(new URL('../src/issues.js',import.meta.url),'utf8');
const labelSource=readFileSync(new URL('../src/labels.js',import.meta.url),'utf8');
function load(api){
  const pages={};
  const code=source.replace(/\}\)\(\);\s*$/, 'return {asColumns,inColumn,transition,stats,payload,editorState,setupBoard,branchNames,mrInfo,cardSummary,groupedColumns,groupedMatch,groupedMove};})();').replace(';(() => {','return (() => {');
  return new Function('React','pages','api','enc',code)({},pages,api,encodeURIComponent);
}
const {asColumns,inColumn,transition,stats,payload,editorState,branchNames}=load();
const lists=[{id:2,position:1,label:{name:'status::doing'}},{id:1,position:0,label:{name:'status::todo'}}];
const columns=asColumns(lists);
const [open,todo,doing,closed]=columns;
const issue={iid:17,title:'Fix layout',state:'opened',labels:['bug','status::todo'],assignees:[{id:42}],milestone:{id:8},due_date:'2026-02-01'};

test('owner grouping lists shared work under each person and changes only the source owner',()=>{
  const {groupedColumns,groupedMatch,groupedMove}=load();
  const shared={...issue,assignees:[{id:1,name:'Alice'},{id:2,name:'Bob'}]};
  const groups=groupedColumns('owner',[shared,{assignees:[{id:3,name:'Carol'}]}]);
  const [alice,bob,carol,none]=groups;
  assert.deepEqual(groups.filter(col=>groupedMatch(shared,col,'owner')),[alice,bob]);
  assert.deepEqual(groupedMove(shared,alice,carol,'owner',groups),{assignee_ids:[2,3]});
  assert.deepEqual(groupedMove(shared,alice,bob,'owner',groups),{assignee_ids:[2]});
  assert.deepEqual(groupedMove(shared,alice,none,'owner',groups),{});
  assert.deepEqual(groupedMove({...shared,assignees:[shared.assignees[0]]},alice,none,'owner',groups),{assignee_ids:[]});
});

test('milestone moves set or clear only the milestone; due buckets never guess dates',()=>{
  const {groupedColumns,groupedMatch,groupedMove}=load();
  const current={...issue,milestone:{id:8,title:'Release'}};
  const [release,none]=groupedColumns('milestone',[current]);
  assert.ok(groupedMatch(current,release,'milestone'));
  assert.deepEqual(groupedMove(current,release,none,'milestone'),{milestone_id:0});
  assert.deepEqual(groupedMove({...current,milestone:null},none,release,'milestone'),{milestone_id:8});
  const buckets=groupedColumns('due',[]),now=new Date(2026,1,1,12);
  for(const [value,key] of [['2026-01-31','late'],['2026-02-01','today'],['2026-02-08','week'],['2026-02-09','later'],[null,'none']]){
    assert.equal(buckets.find(col=>groupedMatch({due_date:value},col,'due',now)).key,key);
  }
  assert.deepEqual(groupedMove(current,buckets[1],buckets[2],'due'),{});
});

test('issue and board feeds forward the requested page, retain filters and render a single continuation',async()=>{
  for(const page of ['issues','boards']){
    const pages={},calls=[],ends=[],FeedEnd=()=>{};
    const h=(type,props,...children)=>{if(type===FeedEnd)ends.push(props.feed);return {type,props,children}};
    const React={useState:v=>[v,()=>{}],useMemo:fn=>fn(),useEffect:()=>{},useRef:()=>({})};
    const useLoad=()=>({data:[{id:1,name:'Development',labels:['team'],label:{name:'bug'}}]});
    const useFeed=(fetch,deps,size)=>({fetch,size,data:[],hasMore:true});
    const api=async(path,query)=>{calls.push({path,query});return []};
    new Function('React','pages','h','btn','useLoad','loadView','useFeed','FeedEnd','api','enc','glyph',source)(React,pages,h,()=>null,useLoad,(r,render)=>render(r.data),useFeed,FeedEnd,api,encodeURIComponent,name=>name);
    new Function('React','pages','useLoad',labelSource)(React,pages,useLoad);
    pages[page]({route:{p:7,assignee:3,milestone:'Release',labels:'bug,UI'},user:{id:3}});
    assert.equal(ends.length,1);await ends[0].fetch(2);
    assert.equal(calls[0].path,'/projects/7/issues');assert.equal(calls[0].query.page,2);
    assert.equal(calls[0].query.labels,page==='boards'?'team,bug,UI':'bug,UI');
    assert.equal(calls[0].query.per_page,ends[0].size);assert.equal(calls[0].query.assignee_id,3);assert.equal(calls[0].query.milestone,'Release');
  }
});

test('back navigation restores applied label filters without leaking to a fresh project visit',()=>{
  const code=source.replace(/\}\)\(\);\s*$/, 'return useFilters;})();').replace(';(() => {','return (() => {');
  const useFilters=new Function('React','pages',code)({useState:value=>[value,()=>{}]},{});
  const route={p:7},defaults={state:'opened'};
  useFilters(route,defaults).change('bug,UI');
  assert.deepEqual(useFilters(route,defaults).query,{state:'opened',labels:'bug,UI'});
  assert.deepEqual(useFilters({p:7},defaults).query,defaults);
});
test('incremental board metadata shares branches, repeated cards and related MRs',async()=>{
  const calls=[];
  const request=async path=>{
    calls.push(path);
    if(path.endsWith('/branches'))return [{name:'17-ui'}];
    if(path.endsWith('/related_merge_requests'))return [{id:122,iid:8}];
    return {id:122,iid:8,head_pipeline:{status:'success'}};
  };
  const code=source.replace(/\}\)\(\);\s*$/, 'return boardData;})();').replace(';(() => {','return (() => {');
  const factory=new Function('React','pages','api','all','enc',code)({}, {},request,request,encodeURIComponent);
  const get=factory(1),first={id:1,iid:17};
  const [result]=await Promise.all([get(first),get(first),get({id:2,iid:18})]);
  await get(first);
  assert.deepEqual(result.branches,['17-ui']);
  assert.equal(calls.filter(path=>path.endsWith('branches')).length,1);
  assert.equal(calls.filter(path=>path.endsWith('related_merge_requests')).length,2);
  assert.equal(calls.filter(path=>path.endsWith('merge_requests/8')).length,1);
});

test('milestone toolbar places status before creation and empty state clears the filter',()=>{
  const pages={},changes=[];
  const h=(type,props,...children)=>({type,props,children});
  const React={useState:v=>[v,next=>changes.push(next)]};
  new Function('React','pages','h','btn','useLoad','loadView',source)(React,pages,h,(label,onClick)=>h('button',{onClick},label),()=>({}),(_,render)=>render([]));
  const view=pages.milestones({route:{p:1}});
  const [title,tools]=view.children[0].children;
  assert.equal(title.children[0],'里程碑');
  assert.equal(tools.children[0].props['aria-label'],'里程碑状态');
  assert.equal(tools.children[1].children[0],'新建');
  view.children.at(-1).children.at(-1).props.onClick();
  assert.deepEqual(changes,['']);
});

test('cards omit empty or unavailable totals and group identical CI states',()=>{
  const {cardSummary}=load();
  assert.deepEqual(cardSummary(issue),[]);
  assert.deepEqual(cardSummary({...issue,user_notes_count:0},{branches:[],mrs:[]}),[]);
  assert.deepEqual(cardSummary({...issue,user_notes_count:2},{branches:['feature'],mrs:[{pipeline:{status:'failed'}},{head_pipeline:{status:'failed'}}]}),['2 条评论','1 个分支','MR 2','CI failed']);
});

test('board card disclosure exposes keyboard move and restores focus on Escape',()=>{
  let open=false,focus=false,destination;
  const React={useState:init=>typeof init==='function'?[init(),()=>{}]:[open,v=>{open=v}],useRef:()=>({current:{focus(){focus=true}}})};
  const h=(type,props,...children)=>({type,props,children});
  const code=source.replace(/\}\)\(\);\s*$/, 'return BoardCard;})();').replace(';(() => {','return (() => {');
  const Card=new Function('React','pages','h','btn','badge','avatar',code)(React,{},h,label=>h('button',{},label),s=>s,()=>null);
  const render=()=>Card({props:{route:{p:1}},i:issue,col:todo,columns,c:{members:[]},move:async(i,from,to)=>{destination=to}});
  const collapsed=render();assert.ok(!collapsed.props.draggable);
  assert.equal(collapsed.children[0].children[0].props.draggable,true);
  assert.equal(typeof collapsed.children[0].children[0].props.onDragStart,'function');
  const trigger=collapsed.children[0].children.at(-1);assert.equal(trigger.props['aria-expanded'],false);trigger.props.onClick();
  const expanded=render();assert.equal(expanded.children[0].children[0],false);
  const move=expanded.children.at(-1).children[1];assert.equal(move.children[0],'移动到');
  move.children[1].props.onChange({target:{value:doing.key}});assert.equal(destination,doing);
  expanded.props.onKeyDown({key:'Escape',stopPropagation(){}});assert.equal(open,false);assert.equal(focus,true);
});

test('board columns and moves preserve unrelated labels and reopen closed cards',()=>{
  assert.deepEqual(columns.filter(c=>inColumn(issue,c,columns)),[todo]);
  assert.deepEqual(transition(issue,todo,doing,columns),{remove_labels:'status::todo',add_labels:'status::doing'});
  assert.deepEqual(transition(issue,todo,closed,columns),{state_event:'close'});
  const old={...issue,state:'closed'};
  assert.deepEqual(columns.filter(c=>inColumn(old,c,columns)),[closed]);
  assert.deepEqual(transition(old,closed,open,columns),{state_event:'reopen'});
  assert.deepEqual(transition(old,closed,doing,columns),{state_event:'reopen',remove_labels:'status::todo',add_labels:'status::doing'});
  const categoryColumn=asColumns([{id:8,position:0,label:{name:'bug'}},{id:9,position:1,label:{name:'status::doing'}}]);
  const [,bugCol,doingCol]=categoryColumn;
  assert.deepEqual(transition({...issue,labels:['bug','backend','status::doing']},doingCol,categoryColumn[0],categoryColumn),{remove_labels:'status::doing'});
  assert.deepEqual(transition({...issue,labels:['bug','backend']},bugCol,categoryColumn[0],categoryColumn),{});
  assert.deepEqual(transition(issue,todo,todo,columns),{});
});
test('editing sends just changed fields including explicit removals',()=>{
  const d=editorState(issue);
  assert.deepEqual(payload(d,issue),{});
  assert.deepEqual(payload({...d,labels:'',assignee_ids:[],due_date:'',milestone_id:''},issue),{labels:'',assignee_ids:[],due_date:null,milestone_id:0});
  assert.equal(payload({...d,labels:'bug, bug, UI'}).labels,'bug,UI');
});
test('template reuses board, existing labels and existing columns',async()=>{
  const writes=[];
  const {setupBoard}=load(async(path,q,method,body)=>{writes.push({path,method,body});return {id:writes.length+10}});
  assert.equal(await setupBoard(7,{id:99},[{id:9,name:'status::review'}],lists),99);
  assert.deepEqual(writes.map(w=>w.path),['/projects/7/boards/99/lists','/projects/7/labels','/projects/7/boards/99/lists']);
  assert.equal(writes[0].body.label_id,9);
  assert.equal(writes[1].body.name,'status::testing');
});
test('milestone counts closed work once, respects inclusive dates and identifies blockers',()=>{
  const m={start_date:'2026-02-01',due_date:'2026-02-10'};
  const s=stats(m,[issue,{...issue,state:'closed'},{labels:['blocked'],due_date:'2026-02-06'}],'2026-02-06');
  assert.equal(s.elapsed,50);assert.equal(s.completion,33);assert.equal(s.closed,1);
  assert.equal(s.late.length,1);assert.equal(s.blocked.length,1);
  assert.equal(s.people[0].total,2);assert.equal(s.people[1].user,null);
  const expired=stats({due_date:'2026-02-05'},[{...issue,due_date:null}],'2026-02-06');
  assert.equal(expired.late.length,0);assert.equal(expired.milestoneOverdue,true);
  assert.equal(stats({},[]).elapsed,null);assert.equal(stats(m,[],'2027-01-01').elapsed,100);
});
test('branch detection combines GitLab convention and MR refs without partial ID matches',()=>{
  assert.deepEqual(branchNames(issue,[{source_branch:'custom'}],[{name:'117-test'},{name:'17-test'},{name:'feature/17-ui'}]),['17-test','feature/17-ui','custom']);
});
test('CI lookup follows project id and isolates inaccessible MRs',async()=>{
  const {mrInfo}=load(async path=>{if(path==='/projects/9/merge_requests/8')return {head_pipeline:{status:'failed'}};throw Error('403')});
  const result=await mrInfo(7,[{project_id:9,iid:8},{iid:9}]);
  assert.equal(result[0].head_pipeline.status,'failed');assert.equal(result[1].ciUnknown,true);
});
