import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
const source=readFileSync(new URL('../src/common.js',import.meta.url),'utf8')
function setup(call){return new Function('call',source.replace('styles.insert(css)','')+`;rpc=call;scope='A';return {api,resetReads,appendPage,account:x=>scope=x}`)(call)}
test('concurrent requests share sorted filters, cache is isolated and invalidated',async()=>{
 let n=0
 const {api,resetReads,account}=setup(async()=>[{id:++n}])
 const path='/projects/81/labels'
 const [a,b]=await Promise.all([api(path,{page:1,x:2}),api(path,{x:2,page:1})]);a[0].id=30
 assert.equal(b[0].id,1);assert.equal((await api(path,{page:1,x:2}))[0].id,1)
 account('B');await api(path,{page:1,x:2});assert.equal(n,2)
 await api(path,{},'POST',{});await api(path,{page:1,x:2});assert.equal(n,4)
 resetReads();await api(path,{page:1,x:2});assert.equal(n,5)
 await api('/projects/81/issues/3');await api('/projects/81/issues/3');assert.equal(n,7)
})
test('failed requests and old responses do not fill cache',async()=>{
 let resolve,n=0
 const {api,resetReads}=setup(async()=>{if(++n===1)return new Promise(r=>resolve=r);if(n===2)throw Error('offline');return n})
 const prior=api('/projects/81');resetReads();resolve(1);await prior
 await assert.rejects(api('/projects/81'),/offline/);assert.equal(await api('/projects/81'),3)
})
test('overlapping pages deduplicate, full repeat stops and short page ends',()=>{
 const {appendPage}=setup(()=>{})
 const first=appendPage([],[{id:1},{id:2}],2,1)
 assert.equal(first.hasMore,true);assert.throws(()=>appendPage(first.data,first.data,2,2),/重复/)
 const second=appendPage(first.data,[{id:2},{id:3}],2,2)
 assert.equal(second.data.length,3);assert.equal(appendPage(second.data,[],2,3).hasMore,false)
})
