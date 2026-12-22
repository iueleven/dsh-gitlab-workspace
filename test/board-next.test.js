import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';

const source=readFileSync(new URL('../src/issues.js',import.meta.url),'utf8');
test('board layout reserves no fixed column slots and keeps empty targets compact',()=>{
 const css=readFileSync(new URL('../src/issues.css',import.meta.url),'utf8');
 assert.doesNotMatch(css,/\.is-board\s*\{[^}]*grid-template-columns:\s*repeat\(\d/);
 assert.match(css,/\.is-board\s*\{[^}]*align-items:flex-start/);
 assert.match(css,/\.is-cards\s*\{[^}]*repeat\(auto-fit/);
 assert.match(css,/\.is-vacant,\.is-collapsed\)\{flex:0 1/);
 assert.match(css,/\.is-board\{flex-direction:column;align-items:stretch/);
});
const helpers=source.replace(/\}\)\(\);\s*$/, 'return {boardCount,boardFilterCount};})();').replace(';(() => {','return (() => {');
const {boardCount,boardFilterCount}=new Function('React','pages',helpers)({},{});
test('board counters distinguish known zero, incomplete lists and default query settings',()=>{
 assert.equal(boardCount(0,true),'…');assert.equal(boardCount(0,false),'0');
 assert.equal(boardCount(30,true),'30+');assert.equal(boardCount(30,false),'30');
 assert.equal(boardFilterCount({state:'all',order_by:'updated_at',labels:'bug',search:'test'}),0);
 assert.equal(boardFilterCount({state:'opened',assignee_id:7,author_id:'',milestone:'None'}),3);
});
const code=source.replace(/\}\)\(\);\s*$/, 'return {asColumns,transition,movementPreview,matchesSnapshot,boardColumns,inColumn,checkedSave,boardFlags,searchParams};})();').replace(';(() => {','return (() => {');
const {asColumns,transition,movementPreview,matchesSnapshot,boardColumns,inColumn,checkedSave,boardFlags,searchParams}=new Function('React','pages','api','enc',code)({}, {}, async()=>{}, encodeURIComponent);
const cols=asColumns([
  {id:1,position:0,label:{name:'bug'}},
  {id:2,position:1,label:{name:'status::doing'}},
  {id:3,position:2,label:{name:'status::review'}}
]);
const [open,bug,doing,review,closed]=cols;
const issue={iid:42,title:'修复导出超时',state:'opened',labels:['bug','backend','status::doing'],assignees:[{id:7,name:'林',username:'lin'}],milestone:{id:3,title:'v3'},due_date:'2026-12-24'};

test('AC04 removing a flow tag keeps an identically named board category and all other fields',()=>{
  const tagged={...issue,labels:['bug','backend','status::doing']};
  const body=transition(tagged,doing,open,cols);
  assert.deepEqual(body,{remove_labels:'status::doing'});
  assert.deepEqual(movementPreview(tagged,doing,open,body,'flow').changes,[
    '移除：status::doing','保留分类：bug、backend','负责人：林 (@lin)','里程碑：v3','Issue 当前开放，状态不变'
  ]);
  assert.deepEqual(transition(tagged,bug,open,cols),{});
});

test('AC05 closing and reopening announce state and preserve unrelated labels',()=>{
  const close=transition(issue,doing,closed,cols);
  assert.deepEqual(close,{state_event:'close'});
  assert.ok(movementPreview(issue,doing,closed,close,'flow').changes.includes('Issue 将关闭'));
  const reopened={...issue,state:'closed'};
  const reopen=transition(reopened,closed,review,cols);
  assert.deepEqual(reopen,{state_event:'reopen',remove_labels:'status::doing',add_labels:'status::review'});
  assert.deepEqual(labels(reopened),['bug','backend','status::doing']);
  assert.ok(movementPreview(reopened,closed,review,reopen,'flow').changes.includes('Issue 将重新打开'));
});

function labels(i){return i.labels||[]}
test('raw columns never infer a workflow; confirmed stages isolate conflicts and categories',()=>{
 const lists=cols.filter(x=>x.label).map((c,id)=>({id,label:c.tag,position:id}));
 const raw=boardColumns(lists,[],false);
 assert.deepEqual(raw.filter(c=>inColumn(issue,c,raw)).map(x=>x.title),['bug','status::doing']);
 assert.deepEqual(transition(issue,raw[2],raw[3],raw),{});
 const mapped=boardColumns(lists,['status::doing','status::review'],false);
 const conflict={...issue,labels:[...issue.labels,'status::review']};
 assert.deepEqual(mapped.filter(c=>inColumn(conflict,c,mapped)).map(x=>x.key),['conflict']);
 assert.deepEqual(transition(conflict,mapped[3],mapped[0],mapped),{});
 assert.deepEqual(transition(issue,mapped[1],mapped[0],mapped),{remove_labels:'status::doing'});
});
test('AC05 no duplicate PUT on stale, rejected, uncertain and lost responses',async()=>{
 const base={...issue,updated_at:'before'},after={...issue,updated_at:'after',state:'closed'};
 for(const [first,last,expected,writes] of [[after,after,'changed',0],[base,null,'unknown',1],[base,after,'saved',1],[base,base,'rejected',1]]){
  let count=0;
  const request=async(path,q,method)=>{if(method==='PUT'){count++;throw Error('rejected')}if(!count)return first;if(!last)throw Error('offline');return last};
  assert.equal(await checkedSave('/issue',base,{state_event:'close'},request).catch(e=>e.message),expected);assert.equal(count,writes);
 }
});
test('AC07/10 retain author and state, distinguish known absence from missing CI',()=>{
 assert.deepEqual(searchParams({state:'closed',author_id:9,search:'#42'}),{state:'closed',author_id:9,iids:[42]});
 const check=m=>boardFlags(issue,{mrs:[{state:'opened',sha:'current',...m}]});
 assert.ok(check({ciUnknown:true}).unknown);assert.ok(!check({head_pipeline:null}).unknown);
 const old=check({head_pipeline:{status:'failed',sha:'past'}});assert.ok(old.unknown&&!old.failed);
});
test('confirmation rejects stale state, label, owner, milestone or due-date snapshots',()=>{
  assert.equal(matchesSnapshot(issue,{...issue,labels:[...issue.labels].reverse()}),true);
  for(const changed of [
    {...issue,state:'closed'},
    {...issue,labels:[...issue.labels,'urgent']},
    {...issue,assignees:[{id:8,name:'周'}]},
    {...issue,milestone:{id:4,title:'v4'}},
    {...issue,due_date:'2026-12-25'}
  ])assert.equal(matchesSnapshot(issue,changed),false);
});
