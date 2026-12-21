import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
const {resultChange,scanPipelines}=new Function(readFileSync(new URL('../src/alerts.js',import.meta.url),'utf8')+';return {resultChange,scanPipelines}')()
const user={id:2},mr={author:user,project_id:81,iid:296,title:'变更'},start=Date.parse('2026-12-16T00:00:00Z')
test('existing completed runs stay silent and fresh terminal transitions alert once',()=>{
 const run={id:609,project_id:88,status:'failed',updated_at:'2026-12-15T23:00:00Z'}
 const initial=resultChange(null,mr,run,start)
 assert.equal(initial.alert,null)
 assert.equal(resultChange(initial.current,mr,run,start).alert,null)
 const success=resultChange(initial.current,mr,{...run,status:'success'},start)
 assert.equal(success.alert.status,'success');assert.equal(success.alert.p,88)
 assert.equal(resultChange(success.current,mr,{...run,id:608},start),null)
 assert.equal(resultChange(success.current,mr,{id:610,status:'running'},start).alert,null)
 assert.equal(resultChange(null,mr,{...run,updated_at:'2026-12-16T00:01:00Z'},start).alert.status,'failed')
})
test('watcher limits reads to own open MRs, keeps state through errors and suppresses duplicates',async()=>{
 const list=async(path,q)=>{assert.equal(path,'/merge_requests');assert.equal(q.author_id,2);assert.equal(q.state,'opened');return [mr,{...mr,iid:300,author:{id:3}}]}
 let status='running'
 const read=async path=>{assert.equal(path,'/projects/81/merge_requests/296/pipelines');if(!status)throw Error('offline');return [{id:11,status}]}
 const poll=prev=>scanPipelines(user,prev,start,()=>true,read,list)
 const first=await poll(new Map());assert.equal(first.messages.length,0)
 status=null;const interrupted=await poll(first.next);assert.deepEqual(interrupted.next,first.next)
 status='failed';const failed=await poll(interrupted.next);assert.equal(failed.messages.length,1)
 assert.equal((await poll(failed.next)).messages.length,0)
 status='success';assert.equal((await poll(failed.next)).messages[0].status,'success')
})
