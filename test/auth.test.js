import test from 'node:test'
import assert from 'node:assert/strict'
import http from 'node:http'
import {createHash} from 'node:crypto'
import {createAuth} from '../auth.js'

async function fixture(t,store) {
  const calls=[]
  const server=http.createServer(async(req,res)=>{
    let body=''
    for await (const chunk of req) body+=chunk
    const url=new URL(req.url,'http://localhost')
    calls.push({url,headers:req.headers,body})
    res.setHeader('content-type','application/json')
    if(url.pathname==='/git/oauth/token') {
      const refresh=body.includes('grant_type=refresh_token')
      return res.end(JSON.stringify({access_token:refresh?'rotated':'access',refresh_token:'test-refresh',expires_in:refresh?7200:1}))
    }
    if (url.pathname==='/git/api/v4/user') {
      if(req.headers['private-token']==='bad') res.writeHead(401)
      return res.end(JSON.stringify({username:'test',id:5,private_email:'hidden'}))
    }
    if(url.pathname.endsWith('/projects/401')||url.pathname.endsWith('/projects/401/issues'))res.writeHead(401)
    if(url.pathname.endsWith('/projects/302'))res.writeHead(302,{Location:'/git/api/v4/user'})
    if(url.pathname.endsWith('/trace'))return res.end('{text')
    res.end('[]')
  })
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve))
  const auth=createAuth({get:()=>store})
  t.after(()=>{auth.dispose();server.close()})
  return {...auth,calls,args:{server:`http://127.0.0.1:${server.address().port}/git/`,allowHttp:true,token:'synthetic-pat'}}
}

test('default browser uses scoped public app configuration or a token creation page',async t=>{
  const urls=[],server='http://127.0.0.1'
  const auth=createAuth({get:()=>undefined},async url=>{urls.push(new URL(url));return true},{[server]:'team-id'})
  t.after(()=>auth.dispose())
  const args={server:server+':80',allowHttp:true,scope:'read_api',browser:true}
  await assert.rejects(auth.methods['auth.tokenPage']({...args,allowHttp:false}),/明文/)
  assert.equal((await auth.methods['auth.tokenPage'](args)).opened,true)
  assert.equal(urls[0].searchParams.get('scopes'),'read_api')
  assert.equal(urls[0].pathname,'/-/user_settings/personal_access_tokens')
  await assert.rejects(auth.methods['auth.oauth']({...args,server:'https://other.invalid'}),/应用 ID/)
  const flow=await auth.methods['auth.oauth'](args)
  assert.equal(flow.opened,true);assert.equal(urls[1].searchParams.get('client_id'),'team-id')
  assert.equal(urls[1].searchParams.get('code_challenge_method'),'S256')
  await auth.methods['auth.cancel'](flow)
})

test('PAT login, safe status, allowlisted requests, redirects and expiration',async t=>{
  const {methods,api,status,args,calls}=await fixture(t)
  const login=methods['auth.login']
  assert.equal((await status()).server,'http://127.0.0.1:80')
  await assert.rejects(login({...args,allowHttp:false}),/明文/)
  await assert.rejects(login({...args,token:'bad'}),/401/)
  const account=await login(args)
  assert.equal(account.user.id,5)
  assert.doesNotMatch(JSON.stringify(account),/synthetic|hidden/)
  await api('/projects/a%2Fb/issues',{iids:[1,2],unused:null})
  assert.equal(calls.at(-1).headers['private-token'],args.token)
  assert.deepEqual(calls.at(-1).url.searchParams.getAll('iids[]'),['1','2'])
  await api('/projects/1/issues',{},'POST',{title:'测试'})
  assert.equal(JSON.parse(calls.at(-1).body).title,'测试')
  assert.equal(await api('/projects/1/jobs/4/trace'),'{text')
  await assert.rejects(api('/projects/302'),/重定向/)
  for(const path of ['//example.org','/projects/%2e%2e','/projects/1/variables','/projects/1?sudo=1','/projects/1/access_tokens'])await assert.rejects(api(path),/路径/)
  await assert.rejects(api('/projects/401'),/登录已失效/)
  assert.equal((await status()).connected,false)
  await methods['auth.logout']()
  assert.equal((await status()).user,null)
})

test('loopback PKCE, state check and single refresh across concurrent calls',async t=>{
  const {methods,api,args,calls}=await fixture(t)
  const {url,state}=await methods['auth.oauth']({...args,clientId:'test-client',scope:'read_api'})
  const query=new URL(url).searchParams
  assert.equal(query.get('scope'),'read_api')
  assert.equal(query.get('code_challenge_method'),'S256')
  const callback=query.get('redirect_uri')
  assert.equal((await fetch(callback+'?state=other')).status,400)
  assert.equal((await methods['auth.poll']({state})).pending,true)
  assert.equal((await fetch(callback+'?code=test&state='+state)).status,200)
  const account=await methods['auth.poll']({state})
  assert.equal(account.connected,true)
  assert.equal(account.readOnly,true)
  const verifier=new URLSearchParams(calls[0].body).get('code_verifier')
  assert.equal(createHash('sha256').update(verifier).digest('base64url'),query.get('code_challenge'))
  await Promise.all([api('/projects'),api('/issues')])
  assert.equal(calls.filter(c=>c.body.includes('grant_type=refresh_token')).length,1)
  assert.equal(calls.at(-1).headers.authorization,'Bearer rotated')
  assert.doesNotMatch(JSON.stringify(account),/test-refresh|rotated/)
  await assert.rejects(api('/projects/1/issues',{},'POST'),/只读/)
})

test('AC13: OAuth 401 signals expiry, never repeats a mutation after refresh or login',async t=>{
  const f=await fixture(t)
  const flow=await f.methods['auth.oauth']({...f.args,clientId:'test-app',scope:'api'})
  const redirect=new URL(flow.url).searchParams.get('redirect_uri')
  await fetch(redirect+'?code=fake&state='+flow.state)
  const a=await f.methods['auth.poll'](flow)
  assert.equal(a.readOnly,false)
  await assert.rejects(f.api('/projects/401/issues',{},'POST',{},a.sessionId),/GLW_AUTH_EXPIRED/)
  const status=await f.status()
  assert.equal(status.user,null);assert.equal(status.expired,true);assert.equal(status.sessionId,a.sessionId)
  await assert.rejects(f.withSession(a.sessionId,async()=>{}),/GLW_AUTH_EXPIRED/)
  const next=await f.methods['auth.login']({...f.args,authSessionId:a.sessionId})
  assert.equal(next.expired,false);assert.notEqual(next.sessionId,a.sessionId)
  assert.equal(f.calls.filter(c=>c.url.pathname.endsWith('/projects/401/issues')).length,1)
})

test('Windows DPAPI remembered login survives restart and logout clears the record',{skip:process.platform!=='win32'||!process.env.GLW_TEST_DPAPI},async t=>{
  let record
  const store={readRecord:async()=>record,modifyRecord:async(k,fn)=>record=await fn(record),deleteRecord:async()=>{record=undefined}}
  const {methods,args}=await fixture(t,store)
  await methods['auth.login']({...args,remember:true})
  assert.equal(record.kind,'grant')
  assert.doesNotMatch(JSON.stringify(record),/synthetic-pat/)
  const restored=createAuth({get:()=>store})
  assert.equal((await restored.status()).user.id,5)
  await restored.methods['auth.logout']()
  assert.equal(record,undefined)
})
