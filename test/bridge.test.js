import test from 'node:test'
import assert from 'node:assert/strict'
import {Readable} from 'node:stream'
import {bridge} from '../bridge.js'
import {createAI} from '../ai.js'
test('only authenticated same-origin UI requests invoke a registered handler',async()=>{
 let calls=0
 const route=bridge({ping:()=>++calls})
 assert.equal(route.auth,'required')
 async function call(method='ping',kind='owner',origin='http://localhost:1234'){
   const req=Readable.from([Buffer.from(JSON.stringify({method}))]);req.method='POST';req.headers={host:'localhost:1234',origin,'x-gitlab-workspace':'1','content-type':'application/json'}
   let status;await route.handler(req,{writeHead(s){status=s},end(){}},{principal:{kind}});return status
 }
 assert.equal(await call('ping','guest'),403);assert.equal(await call('ping','owner','https://example.org'),403)
 assert.equal(await call('constructor'),400);assert.equal(await call(),200);assert.equal(calls,1)
})
test('signed-out chat opens the login view once without authorizing GitLab data access',async()=>{
 const tools={},ai=createAI({tools:{register(t){tools[t.name]=t}}},{status:async()=>({server:'https://example.org',user:null})},{})
 const exec={agent:{id:'a'},callId:'c'}
 await tools.gitlab_open.execute({view:'home'},exec)
 const consume=()=>ai.methods['ai.consume']({sessionId:'a',callId:'c'})
 assert.deepEqual(await consume(),{page:'home'});assert.equal(await consume(),false)
 await assert.rejects(tools.gitlab_read.execute({resource:'projects'},exec),/登录/)
 ai.dispose()
})
