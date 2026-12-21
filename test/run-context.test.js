import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
const source=readFileSync(new URL('../src/review.js',import.meta.url),'utf8')
const setup=(api,all)=>new Function('api','all',source.slice(source.indexOf('function runLookup'),source.indexOf('function runLinks'))+';return {runLookup,runMatches}')(api,all)
test('MR refs resolve trigger, author and cross-project issues with independent filters',async()=>{
 const calls=[]
 const {runLookup,runMatches}=setup(async path=>path.includes('/pipelines/')?{user:{username:'li'}}:{iid:4,source_branch:'topic',target_branch:'main',author:{name:'张三'}},async path=>{calls.push(path);return [{project_id:19,iid:35,title:'导出'}]})
 const load=runLookup(81),x=await load({id:8,ref:'refs/merge-requests/4/head'})
 await load({id:9,ref:'refs/merge-requests/4/head'})
 assert.equal(calls.length,2);assert.equal(x.tickets.length,1);assert.equal(x.tickets[0].project_id,19)
 assert.ok(runMatches(x,{person:'@li',branch:'topic',issue:'#35'}));assert.ok(runMatches(x,{person:'张三',issue:'导出'}));assert.ok(!runMatches(x,{issue:'#3'}))
})
test('branch run retains trigger when commit links are unavailable',async()=>{
 const {runLookup}=setup(null,async()=>{throw Error('403')})
 const x=await runLookup(3)({user:{name:'王'},ref:'main',sha:'abc'})
 assert.equal(x.branch,'main');assert.equal(x.partial,true);assert.equal(x.user.name,'王')
})
