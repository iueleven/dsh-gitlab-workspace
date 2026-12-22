import http from 'node:http'
import { AsyncLocalStorage } from 'node:async_hooks'
import https from 'node:https'
import tls from 'node:tls'
import { randomBytes, createHash } from 'node:crypto'
import { spawn } from 'node:child_process'
import { join } from 'node:path'
import { readFileSync } from 'node:fs'

function publicApps(){
  const apps=JSON.parse(readFileSync(new URL('./oauth.json',import.meta.url),'utf8').replace(/^\uFEFF/,''))
  return Object.fromEntries(Object.entries(apps).filter(([,id])=>typeof id==='string'&&/^[a-zA-Z0-9_.-]{4,256}$/.test(id)).map(([url,id])=>[new URL(url).href.replace(/\/+$/,''),id]))
}
export async function openBrowser(url){
  if(process.platform!=='win32'||!/^https?:$/.test(new URL(url).protocol))return false
  return new Promise(resolve=>{
    const ps=join(process.env.SystemRoot||'C:\\Windows','System32/WindowsPowerShell/v1.0/powershell.exe')
    const child=spawn(ps,['-NoProfile','-NonInteractive','-Command',"$ErrorActionPreference='Stop'; Start-Process -FilePath $env:GLW_BROWSER_URL"],{env:{...process.env,GLW_BROWSER_URL:url},windowsHide:true,stdio:'ignore',timeout:10000})
    child.on('error',()=>resolve(false));child.on('close',code=>resolve(code===0))
  })
}

const DEFAULT_SERVER = 'http://127.0.0.1:80'
const KEY = 'gitlab-workspace/account'
const REDIRECT = 'http://127.0.0.1:49527/oauth/callback'
const expired = '登录已失效，请重新授权 GitLab。'
const authExpired = () => Object.assign(new Error(`GLW_AUTH_EXPIRED: ${expired}`),{status:401,code:'GLW_AUTH_EXPIRED'})
const changed = () => Object.assign(new Error('GLW_ACCOUNT_CHANGED: 登录账号已切换，请重新核对操作对象。'),{code:'GLW_ACCOUNT_CHANGED'})
const readOnly = a => a?.scope==='read_api'
function grantedScope(scopes,fallback) {
  if (fallback==='read_api') return fallback
  const list=Array.isArray(scopes)?scopes:typeof scopes==='string'?scopes.trim().split(/\s+/):[]
  return list.length && list[0] ? list.includes('api')?'api':'read_api' : fallback
}
const nonce = () => randomBytes(32).toString('base64url')

// Only the ciphertext leaves the current Windows account. No secrets in argv or shell text.
function dpapi(value, decrypt = false) {
  const script = `$ErrorActionPreference='Stop'; Add-Type -AssemblyName System.Security; $b=[Convert]::FromBase64String([Console]::In.ReadToEnd()); [Convert]::ToBase64String([Security.Cryptography.ProtectedData]::${decrypt ? 'Unprotect' : 'Protect'}($b,[Text.Encoding]::UTF8.GetBytes('gitlab-workspace/v1'),'CurrentUser'))`
  return new Promise((resolve, reject) => {
    const fail = () => reject(new Error('Windows 凭据保护不可用，请使用原 Windows 账户或取消记住登录。'))
    const child = spawn(join(process.env.SystemRoot || 'C:\\Windows', 'System32/WindowsPowerShell/v1.0/powershell.exe'), ['-NoLogo','-NonInteractive','-NoProfile','-Command',script], {windowsHide:true, timeout:12000, stdio:['pipe','pipe','ignore']})
    let out = ''
    child.on('error', fail)
    child.stdin.on('error', fail)
    child.stdout.on('data', b => { out += b })
    child.on('close', code => code === 0 && out.trim() ? resolve(decrypt ? Buffer.from(out.trim(),'base64').toString() : out.trim()) : fail())
    child.stdin.end(decrypt ? value : Buffer.from(value).toString('base64'))
  })
}

function connection({server, remember, ca = '', allowHttp}) {
  let url
  try { url = new URL(server) } catch {}
  if (!url || !/^https?:\/\//i.test(server) || url.username || url.password || /[?#\\\s]/.test(server)) throw new Error('请输入 GitLab 实例根地址，不要包含账号、查询参数或片段。')
  if (url.protocol === 'http:' && allowHttp !== true) throw new Error('HTTP 将明文传输凭据，请先确认网络可信。')
  if (typeof ca !== 'string' || ca.length > 131072 || (ca && (!ca.includes('-----BEGIN CERTIFICATE-----') || ca.includes('PRIVATE KEY')))) throw new Error('仅接受 PEM 格式 CA 公共证书。')
  return {server:url.href.replace(/\/+$/, ''), remember:remember === true, ca:url.protocol === 'https:' ? ca : ''}
}

// Match decoded segments independently: a file path, project or branch may contain encoded slashes.
function checkPath(path, method) {
  const fail = () => { throw new Error('此 GitLab API 路径或操作不受支持。') }
  if (typeof path !== 'string' || !/^\/[^/]/.test(path) || /[?#\\\s]/.test(path)) fail()
  const key = path.split('/').map(part => {
    let text
    try { text = decodeURIComponent(part) } catch { fail() }
    if (/[\\\x00-\x1f]|%[\da-f]{2}/i.test(text) || text.split('/').some(p=>p==='.' || p==='..')) fail()
    return text.includes('/') ? '_' : text
  }).join('/')
  if (key.startsWith('/p/') || key==='/p') fail()
  const p = key.replace(/^\/projects\/[^/]+(?=\/|$)/, '/p')
  if (method === 'GET' && [
    /^\/(?:user|version|projects|groups|events|issues|merge_requests|todos|search|users|namespaces)$/,
    /^\/users\/\d+(?:\/(?:events|projects))?$/, /^\/groups\/[^/]+(?:\/(?:projects|members(?:\/all)?|milestones|labels|issues|merge_requests|subgroups))?$/,
    /^\/p(?:\/(?:events|issues|merge_requests|milestones|labels|boards|members(?:\/all)?|users|search|pipelines|jobs|releases|protected_branches|languages|environments|deployments|forks))?$/,
    /^\/p\/members(?:\/all)?\/\d+$/, /^\/p\/protected_branches\/[^/]+$/,
    /^\/p\/boards\/\d+(?:\/lists)?$/, /^\/p\/milestones\/\d+(?:\/(?:issues|merge_requests|participants))?$/,
    /^\/p\/(?:issues|merge_requests)\/\d+(?:\/(?:notes|discussions|links|related_merge_requests|closed_by|closes_issues|resource_label_events|resource_state_events|commits|changes|diffs|versions|pipelines|approvals|approval_state|participants|time_stats|award_emoji|related_issues|merge_ref|reviewers)(?:\/[^/]+)?)?$/,
    /^\/p\/repository\/(?:tree|compare|contributors|branches|tags|commits|files|blobs)(?:\/[^/]+(?:\/(?:raw|diff|refs|statuses|merge_requests|comments|signature))?)?$/,
    /^\/p\/pipelines\/\d+(?:\/(?:jobs|bridges|test_report|test_report_summary))?$/, /^\/p\/jobs\/\d+(?:\/trace)?$/
  ].some(r=>r.test(p))) return
  if (method === 'POST' && [
    /^\/todos(?:\/\d+)?\/mark_as_done$/, /^\/p\/(?:star|unstar|issues|merge_requests|milestones|labels|repository\/branches|pipeline|boards)$/,
    /^\/p\/(?:issues|merge_requests)\/\d+\/(?:notes|discussions(?:\/[^/]+\/notes)?|links|todo|subscribe|unsubscribe|approve|unapprove|rebase|award_emoji|time_estimate|add_spent_time|pipelines)$/,
    /^\/p\/(?:jobs|pipelines)\/\d+\/(?:retry|play|cancel)$/, /^\/p\/boards\/\d+\/lists$/
  ].some(r=>r.test(p))) return
  if (method === 'PUT' && /^\/p\/(?:issues|merge_requests|milestones|boards)\/\d+(?:\/(?:merge|rebase|reorder|cancel_merge_when_pipeline_succeeds|notes\/\d+|lists\/\d+|discussions\/[^/]+(?:\/notes\/\d+)?))?$/.test(p)) return
  if (method === 'DELETE' && /^\/p\/(?:repository\/branches\/[^/]+|(?:issues|merge_requests)\/\d+\/(?:links|notes|award_emoji)\/\d+|boards\/\d+\/lists\/\d+)$/.test(p)) return
  fail()
}

let roots
function request(account, path, method, query = {}, body, oauth = false) {
  const url = new URL(account.server + (oauth ? '' : '/api/v4') + path)
  for (const [key, value] of Object.entries(query || {})) {
    if (/^(?:private_token|access_token|job_token|sudo|_method)$/i.test(key)) throw new Error('无效查询参数。')
    if (Array.isArray(value)) value.forEach(v => url.searchParams.append(key.endsWith('[]') ? key : key+'[]', v))
    else if (value != null) url.searchParams.append(key, value)
  }
  const headers = {Accept: 'application/json, text/plain'}
  if (!oauth) {
    if (account.clientId) headers.Authorization = `Bearer ${account.token}`
    else headers['PRIVATE-TOKEN'] = account.token
  }
  if (body && Object.hasOwn(body, '_method')) throw new Error('无效请求参数。')
  const data = body == null ? undefined : oauth ? new URLSearchParams(body).toString() : JSON.stringify(body)
  if (data) headers['Content-Type'] = oauth ? 'application/x-www-form-urlencoded' : 'application/json'
  const secure = url.protocol === 'https:'
  if (secure) roots ??= [...new Set([...(tls.getCACertificates?.('default') || tls.rootCertificates), ...(tls.getCACertificates?.('system') || [])])]
  return new Promise((resolve,reject) => {
    const req = (secure ? https : http).request(url, {method, headers, signal:AbortSignal.timeout(45000), rejectUnauthorized:true, ca:secure ? (account.ca ? [...roots,account.ca] : roots) : undefined}, res => {
      const chunks = []
      let size = 0
      res.on('error',()=>reject(new Error('GitLab 响应中断，请重试。')))
      res.on('data',chunk=>{
        if ((size += chunk.length) > 24*1024*1024) { reject(new Error('响应超过 24 MB，请在 GitLab 查看。')); res.destroy() }
        else chunks.push(chunk)
      })
      res.on('end',()=>{
        const text = Buffer.concat(chunks).toString()
        const code = res.statusCode
        if (code >= 300) {
          const hint = {400:'参数无效，请检查必填项和 GitLab 版本。',401:expired,403:'权限不足，请检查项目角色和令牌范围。',404:'资源不存在、无权访问或版本不支持。',409:'资源冲突，请刷新后重试。',422:'GitLab 未接受更改，请检查内容或当前状态。',429:'请求过于频繁，请稍后重试。'}[code]
          const message = oauth && [400,401].includes(code) ? 'OAuth 授权失败，请检查应用 ID、回调地址和范围。' : hint || (code<400?'请直接使用重定向后的实例地址。':'服务暂不可用。')
          reject(Object.assign(new Error(`GitLab ${code} · ${message}`), {status:code}))
        } else if (!text) resolve(null)
        else if (/json/i.test(res.headers['content-type']) && !/\/(trace|raw)$/.test(path)) {
          try { resolve(JSON.parse(text)) } catch { reject(new Error('GitLab 返回的 JSON 无效。')) }
        } else if (/html/i.test(res.headers['content-type']) && !/\/(trace|raw)$/.test(path)) reject(new Error('收到网页，请检查 GitLab 根地址或单点登录设置。'))
        else resolve(text)
      })
    })
    req.on('error', e=>reject(new Error(/CERT|SSL|TLS|ISSUER|SELF_SIGNED/.test(e.code) ? '证书验证失败，请检查实例域名和受信任的 CA。' : e.code==='ABORT_ERR' ? '请求超时，请检查网络。' : '无法连接 GitLab，请检查实例地址、网络或 VPN。')))
    req.end(data)
  })
}

async function exchange(a, params) {
  const data = await request(a,'/oauth/token','POST',{}, {client_id:a.clientId,redirect_uri:REDIRECT,...params},true)
  if (!data?.access_token) throw new Error('GitLab 未返回 OAuth 访问令牌。')
  return {...a,scope:grantedScope(data.scope,a.scope),token:data.access_token, refresh:data.refresh_token || a.refresh, expires:data.expires_in ? Date.now()+Number(data.expires_in)*1000 : 0}
}

export function createAuth(ctx,launch=openBrowser,apps=publicApps()) {
  const store = ctx.get('credentials')
  const sessions = new AsyncLocalStorage()
  const canRemember = !!store && process.platform === 'win32'
  let current, pending, loading, failure, disposed = false, serial = Promise.resolve()
  const exclusive = fn => {
    const result = serial.then(fn)
    serial = result.catch(()=>{})
    return result
  }
  const seal = async ({user,...a}) => ({kind:'grant',payload:await dpapi(JSON.stringify(a))})
  const open = async record => JSON.parse(await dpapi(record.payload,true))
  const load = () => loading ??= (async()=>{
    if (!canRemember) return
    try {
      const record = await store.readRecord(KEY)
      if (record) current = await open(record)
    } catch { failure = '无法恢复已保存的登录，请重新授权或清除本地凭据。' }
  })()
  function snapshot() {
    const a = current
    return {server:a?.server || DEFAULT_SERVER,user:a?.user || null,connected:!!a?.user,remembered:!!a?.remember,canRemember,clientId:a?.clientId || '',apps,scope:a?.scope,customCA:!!a?.ca,error:failure,
      sessionId:a?.id??null,expired:!!a?.invalid,readOnly:readOnly(a)}
  }
  function sameSession(id) {
    for (const expected of [id,sessions.getStore()]) {
      if (disposed || (expected!==undefined && expected!==(current?.id??null))) throw changed()
    }
  }
  async function withSession(id,fn) {
    await load()
    sameSession(id)
    if (current?.invalid) throw authExpired()
    const pinned=current?.id??null
    return sessions.run(pinned,async()=>{
      try { return await fn() }
      finally { sameSession(pinned); if (current?.invalid) throw authExpired() }
    })
  }
  function active(id) {
    sameSession(id)
    if (!current || current.invalid) throw authExpired()
    return current
  }
  async function refresh(a) {
    return exclusive(async()=>{
      active(a.id)
      if (current !== a) return current
      const rotate = b => exchange(b,{grant_type:'refresh_token',refresh_token:b.refresh})
      let next
      try {
        if (!a.refresh) throw Object.assign(new Error(expired),{status:401})
        if (a.remember) await store.modifyRecord(KEY,async record=>{
          const latest = record && await open(record)
          if (latest?.id !== a.id) throw Object.assign(new Error(expired),{status:401})
          if (latest.token !== a.token) { next = {...latest,user:a.user}; return }
          next = await rotate(a)
          return seal(next)
        })
        else next = await rotate(a)
        active(a.id)
        current = next
        return next
      } catch(e) {
        if (![400,401,403].includes(e.status)) throw e
        current = {...a,user:null,invalid:true}; failure = expired
        throw authExpired()
      }
    })
  }
  async function api(path,query={},method='GET',body,sessionId=current?.id) {
    checkPath(path,method)
    await load()
    let a = active(sessionId)
    if (a.expires && a.expires < Date.now()+60000) a = await refresh(a)
    const send = async account => {
      const grant=active(account.id)
      if (method!=='GET' && readOnly(grant)) throw Object.assign(new Error('当前授权只读。写入需要 api 范围和相应项目权限。'),{status:403})
      try { return await request(grant,path,method,query,body) }
      finally { active(account.id) }
    }
    try { return await send(a) }
    catch(e) {
      if (e.status !== 401 || e.code) throw e
      // Never resend a mutation, even if a new OAuth token could be obtained.
      if (method!=='GET') {
        if (current===a) { current={...a,user:null,invalid:true}; failure=expired; throw authExpired() }
        throw new Error('授权已更新，未重发写入。请先核对远端结果。')
      }
      const next = await refresh(a)
      try { return await send(next) }
      catch(err) {
        if (err.status===401 && current===next) { current = {...next,user:null,invalid:true}; failure = expired; throw authExpired() }
        throw err
      }
    }
  }
  function userInfo(u) {
    if (!u?.id || !u.username) throw new Error('未能验证 GitLab 用户。')
    const {id,username,name,avatar_url,web_url} = u
    return {id,username,name,avatar_url,web_url}
  }
  async function patScope(a) {
    // Older GitLab versions lack this endpoint. Never expose token metadata via RPC.
    if (readOnly(a)) return a.scope
    const info=await request(a,'/personal_access_tokens/self','GET').catch(()=>null)
    return grantedScope(info?.scopes,a.scope)
  }
  async function status({verify=false}={}) {
    await load()
    sameSession()
    const a = current
    if (a && !a.invalid && (verify || !a.user)) {
      try {
        const user = userInfo(await api('/user',{},'GET',undefined,a.id))
        // Remembered grants from releases before PAT scope detection have no scope field.
        if (!a.clientId && !a.user && !a.scope) a.scope=await patScope(a)
        if (a.id===current?.id && !current.invalid) { current.user=user; failure=undefined }
      } catch(e) { if (a.id===current?.id) failure=current.invalid?expired:e.message }
    }
    sameSession()
    return snapshot()
  }
  async function login(a) {
    await load()
    const user = userInfo(await request(a,'/user','GET'))
    if (!a.clientId) a.scope=await patScope(a)
    if (disposed) throw new Error(expired)
    a.id=nonce()
    if (a.remember) {
      if (!canRemember) throw new Error('当前环境不支持记住登录。')
      await store.modifyRecord(KEY,()=>seal(a))
    } else if (canRemember) await store.deleteRecord(KEY)
    current = {...a,user}; failure=undefined
    return snapshot()
  }
  function stop() {
    if (!pending) return
    clearTimeout(pending.timer)
    pending.listener.close()
    pending=undefined
  }
  async function authorize(args) {
    await load(); sameSession(args.authSessionId)
    const config=connection(args)
    const account = {...config,clientId:args.clientId?.trim()||apps[config.server]||'',scope:args.scope==='read_api'?'read_api':'api'}
    if (!/^[a-zA-Z0-9_.-]{4,256}$/.test(account.clientId)) throw new Error('请输入 GitLab OAuth 应用 ID。')
    stop()
    const state=nonce(), verifier=nonce()
    const flow = {state,verifier,account}
    const listener = flow.listener = http.createServer((req,res)=>{
      const url = URL.parse(req.url,REDIRECT)
      res.setHeader('Content-Type','text/plain;charset=utf-8')
      res.setHeader('Cache-Control','no-store')
      res.setHeader('Referrer-Policy','no-referrer')
      if (pending!==flow || flow.done || req.method!=='GET' || req.headers.host!=='127.0.0.1:49527' || url?.pathname!=='/oauth/callback' || url.searchParams.get('state')!==state) {
        res.writeHead(400); res.end('无效的授权请求。'); return
      }
      flow.done=true
      flow.code=url.searchParams.get('code')
      res.end(flow.code?'已收到授权，请返回 GitLab 工作台完成登录。':'未获得授权，请返回工作台重试。')
      listener.close()
    })
    await new Promise((resolve,reject)=>{
      listener.on('error',()=>reject(new Error('本机回调端口 49527 不可用，请关闭其他授权窗口后重试。')))
      listener.listen(49527,'127.0.0.1',resolve)
    })
    pending=flow
    flow.timer=setTimeout(stop,300000)
    const params = new URLSearchParams({client_id:account.clientId,redirect_uri:REDIRECT,response_type:'code',state,scope:account.scope,code_challenge_method:'S256',code_challenge:createHash('sha256').update(verifier).digest('base64url')})
    const url=`${account.server}/oauth/authorize?${params}`
    return {state,url,opened:args.browser===true&&await launch(url)}
  }
  const methods = {
    api:({path,query,method,body,sessionId,authSessionId})=>api(path,query,method,body,authSessionId===undefined?sessionId:authSessionId),
    'auth.status':status,
    'auth.tokenPage':async args=>{
      const {server}=connection(args)
      const url=server+'/-/user_settings/personal_access_tokens?name=DSH%20GitLab%20Workspace&scopes='+(args.scope==='api'?'api':'read_api')
      return {url,opened:await launch(url)}
    },
    'auth.login':args=>exclusive(async()=>{
      await load(); sameSession(args.authSessionId)
      stop()
      const token=args.token?.trim()
      if (!/^[!-~]{1,4096}$/.test(token)) throw new Error('请输入有效的个人访问令牌。')
      return login({...connection(args),token,scope:args.scope==='read_api'?'read_api':undefined})
    }),
    'auth.oauth':args=>exclusive(()=>authorize(args)),
    'auth.poll':({state})=>exclusive(async()=>{
      const flow=pending
      if (!flow || state!==flow.state) throw new Error('授权已取消或超时，请重试。')
      if (!flow.done) return {pending:true}
      stop()
      if (!flow.code) throw new Error('未获得 GitLab 授权。')
      return login(await exchange(flow.account,{grant_type:'authorization_code',code:flow.code,code_verifier:flow.verifier}))
    }),
    'auth.cancel':({state})=>exclusive(()=>{if (pending?.state===state) stop(); return true}),
    'auth.logout':({authSessionId}={})=>exclusive(async()=>{
      await load(); sameSession(authSessionId)
      stop(); current=undefined; failure=undefined
      if (store) try { await store.deleteRecord(KEY) } catch { failure='清除本地凭据失败，请重试。'; throw new Error(failure) }
      return snapshot()
    })
  }
  return {methods,api,status,withSession,dispose(){disposed=true;stop();current=undefined}}
}
