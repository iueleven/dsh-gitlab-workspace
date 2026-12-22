import test from 'node:test'
import assert from 'node:assert/strict'
import http from 'node:http'
import {readFileSync} from 'node:fs'
import {createAuth} from '../auth.js'

async function fake(t){
  const writes=[],started=Promise.withResolvers(),release=Promise.withResolvers()
  const server=http.createServer(async(req,res)=>{
    req.resume()
    const token=req.headers['private-token'],path=req.url.split('/api/v4')[1]
    res.setHeader('Content-Type','application/json')
    const json=x=>res.end(JSON.stringify(x))
    if(path==='/user')return json({id:1,username:token||'oauth'})
    if(path==='/personal_access_tokens/self'){
      if(token==='old')res.statusCode=404
      return json({scopes:[token==='viewer'?'read_api':'api'],name:'not-public'})
    }
    if(path==='/projects/1'){started.resolve();await release.promise;return json({title:'old account'})}
    if(req.method!=='GET'){writes.push(req.method);res.statusCode=401}
    return json([])
  })
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve))
  const auth=createAuth({get:()=>null}),args={allowHttp:true,server:`http://127.0.0.1:${server.address().port}`}
  t.after(()=>{release.resolve();server.close();auth.dispose()})
  return {...auth,writes,args,started,release,login:(token,opts)=>auth.methods['auth.login']({...args,token,...opts})}
}

test('AC13: PAT scope and explicit restriction block all writes locally, including on older installations',async t=>{
  const f=await fake(t)
  for(const [token,scope] of [['viewer','api'],['old','read_api'],['editor','read_api']]){
    const a=await f.login(token,{scope})
    assert.equal(a.readOnly,true);assert.equal(a.scope,'read_api')
    assert.doesNotMatch(JSON.stringify(a),/not-public/)
    for(const [path,method] of [['/projects/1/issues','POST'],['/projects/1/issues/1','PUT'],['/projects/1/issues/1/notes/1','DELETE']]){
      await assert.rejects(f.api(path,{},method),/只读/)
    }
    await f.api('/projects/1/members/all/1')
    await f.api('/projects/1/protected_branches/release%2F1')
    await assert.rejects(f.api('/personal_access_tokens/self'),/不受支持/)
  }
  assert.deepEqual(f.writes,[])
})

test('AC13: stale API replies, suspended multi-step RPC and old confirmation cannot cross accounts or instances',async t=>{
  const f=await fake(t),a=await f.login('one')
  const delayed=f.api('/projects/1')
  await f.started.promise
  const suspended=f.withSession(a.sessionId,async()=>{
    await f.release.promise
    await assert.rejects(f.status(),/GLW_ACCOUNT_CHANGED/)
    await f.api('/projects/2/issues',{},'POST')
  })
  const b=await f.login('two',{server:f.args.server+'/other'})
  assert.notEqual(a.sessionId,b.sessionId)
  f.release.resolve()
  const stale=/GLW_ACCOUNT_CHANGED/
  await Promise.all([assert.rejects(delayed,stale),assert.rejects(suspended,stale)])
  await assert.rejects(f.methods.api({path:'/projects/2/issues',method:'POST',authSessionId:a.sessionId}),stale)
  await assert.rejects(f.methods['auth.logout']({authSessionId:a.sessionId}),stale)
  await assert.rejects(f.login('one',{authSessionId:a.sessionId}),stale)
  assert.equal((await f.status()).sessionId,b.sessionId)
  assert.deepEqual(f.writes,[])
})

test('AC13: settings explain read-only and expiry; explicit logout has distinct navigation',async()=>{
  const src=readFileSync(new URL('../src/login.js',import.meta.url),'utf8')
  const events=[],pages={},h=(type,props,...children)=>({type,props,children})
  const React={useRef:()=>({}),useState:x=>[x,()=>{}],useEffect(){}}
  const actions={}
  new Function('pages','React','h','btn','rpc','confirmAction','PipelineSetting','avatar','badge',src)(pages,React,h,(label,fn)=>{actions[label]=fn},async(...args)=>events.push(args),async()=>true,()=>{},()=>{},()=>{})
  const account={server:'https://git.example',sessionId:'first',expired:true}
  assert.match(JSON.stringify(pages.login({account})),/不会自动重发/)
  const settings=pages.settings({account:{...account,expired:false,readOnly:true},user:{id:1},reauth:reason=>events.push(reason)})
  assert.match(JSON.stringify(settings),/当前授权只读/)
  await actions['退出并清除凭据']()
  assert.deepEqual(events,[['auth.logout',{authSessionId:'first'}],'logout'])
})
