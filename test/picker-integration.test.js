import test from 'node:test'
import assert from 'node:assert/strict'
import {resolve} from 'node:path'
import {pathToFileURL} from 'node:url'
import {readFileSync} from 'node:fs'
import {Readable} from 'node:stream'
import {execFileSync} from 'node:child_process'

const root=process.env.GLW_PACKAGE_ROOT||resolve('.')
const {apply}=await import(pathToFileURL(resolve(root,'index.js')))
const {folderDialogSource}=await import(pathToFileURL(resolve(root,'dev.js')))
const version=JSON.parse(readFileSync(resolve(root,'package.json'))).version
test('distribution registers picker and preflight through the actual host entry and bridge',async()=>{
  let route
  apply({effect:fn=>fn(),get:()=>undefined,tools:{register:()=>()=>{}},webServer:{register:r=>{route=r}}})
  const request=async args=>{
    const req=Readable.from([Buffer.from(JSON.stringify({method:'system.ping',args}))])
    req.method='POST';req.headers={host:'localhost',origin:'http://localhost','x-gitlab-workspace':'1','content-type':'application/json'}
    let status,body
    await route.handler(req,{writeHead:s=>status=s,end:b=>body=JSON.parse(b)},{principal:{kind:'owner'}})
    assert.equal(status,200);return body.value
  }
  assert.equal(await request({}),version)
  assert.deepEqual(await request({capabilities:true}),{version,folderPicker:true,preflight:true,rebind:true,identity:true})
  const client=readFileSync(resolve(root,'client.js'),'utf8')
  assert.ok(client.includes(`v==='${version}'`)&&client.includes("rpc('dev.pickFolder'"))
})
test('Windows shell COM picker initializes, configures and resolves a folder without showing UI',{skip:process.platform!=='win32'},()=>{
  // Stop before Show; exercise the same COM declarations and path marshalling.
  const script=folderDialogSource.replace('void GetFolder();','void GetFolder(out Item item);').replace(/int hr=d\.Show[\s\S]*?d\.GetResult\(out selected\);/,'Item selected; d.GetFolder(out selected);')
  assert.ok(!script.includes('.Show('))
  const cmd=script+'[Console]::OutputEncoding=[Text.Encoding]::UTF8; [Console]::Write([WorkspaceFolder]::Pick($env:GLW_TEST_DIR))'
  const result=execFileSync(resolve(process.env.SystemRoot,'System32/WindowsPowerShell/v1.0/powershell.exe'),['-NoProfile','-NonInteractive','-STA','-EncodedCommand',Buffer.from(cmd,'utf16le').toString('base64')],{env:{...process.env,GLW_TEST_DIR:root},encoding:'utf8',windowsHide:true,timeout:20000,stdio:['ignore','pipe','pipe']})
  assert.equal(result.trim().toLowerCase(),root.toLowerCase())
})
