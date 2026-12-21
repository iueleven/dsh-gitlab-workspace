import test from 'node:test'
import assert from 'node:assert/strict'
import {resolve} from 'node:path'
import {realpath} from 'node:fs/promises'
import {canonical,createDev,gitCommand,wslPath} from '../dev.js'

const unc=String.raw`\\wsl.localhost\Ubuntu-24.04\home\开发\demo app`
const remote='https://example.com/demo.git'
const args={p:2,branch:'feature/demo',path:unc}
function fixture(){
  const calls=[],workspaces=[]
  const state={root:'/home/开发/demo app',branch:args.branch,status:'',push:remote}
  const execute=async(cwd,op,...rest)=>{
    calls.push([cwd,op,...rest])
    if(op==='remote')return rest.includes('--push')?state.push:remote
    if(op==='rev-parse')return rest[0]==='HEAD'?'a'.repeat(40):state.root
    if(op==='branch')return state.branch
    if(op==='status')return state.status
    return ''
  }
  const ctx={get:()=>({create:async path=>{workspaces.push(path);return {id:'ws'}}})}
  const auth={api:async()=>({http_url_to_repo:remote,ssh_url_to_repo:'git@example.com:demo.git'})}
  return {m:createDev(ctx,auth,execute).methods,calls,state,workspaces}
}
test('both UNC aliases preserve the distribution, spaces and unicode as literal arguments',()=>{
  for(const path of [unc,unc.replace('wsl.localhost','wsl$'),unc.replaceAll('\\','/'),String.raw`\\?\UNC\wsl$\Ubuntu-24.04\home\开发\demo app`]){
    const command=gitCommand(path,['commit','-m','a $b; `c`'])
    assert.equal(command.file,'wsl.exe')
    assert.deepEqual(command.argv.slice(0,4),['--distribution','Ubuntu-24.04','--exec','env'])
    assert.deepEqual(command.argv.slice(-8),['git','-C','/home/开发/demo app','-c','core.quotePath=false','commit','-m','a $b; `c`'])
  }
  assert.equal(gitCommand('D:\\repo',['status']).file,'git')
  assert.equal(wslPath('\\\\server\\share\\repo'),null)
})
test('mapped drives resolve when realpath returns a letter or fails',async()=>{
  const lookup=async(file,argv)=>{assert.equal(file,'net.exe');assert.deepEqual(argv,['use','Z:']);return {stdout:'远程名   \\\\wsl.localhost\\Ubuntu-24.04\\home\r\n'}}
  for(const real of [async p=>p,async()=>{throw Error('unsupported')}]){
    assert.equal(await canonical('Z:\\开发\\demo app',real,lookup),unc)
  }
})
test('WSL repo preflight checks origin and root and does not switch branches or register a workspace',{skip:process.platform!=='win32'},async()=>{
  const {m,state,calls,workspaces}=fixture()
  const pre=m['dev.preflight']
  assert.deepEqual(await pre(args),{path:unc})
  state.push='https://example.com/other.git'
  await assert.rejects(pre(args),/origin/)
  state.push=remote;state.root='/home'
  await assert.rejects(pre(args),/根目录/)
  state.root='/home/开发/demo app';state.branch='main';state.status=' M change'
  await assert.rejects(pre(args),/未提交/)
  assert.equal(workspaces.length,0)
  assert.ok(calls.every(([cwd,op])=>cwd===unc&&['rev-parse','branch','status','remote'].includes(op)))
  state.branch=args.branch
  assert.deepEqual(await m['dev.checkout'](args),{path:unc,workspaceId:'ws'})
  assert.deepEqual(workspaces,[unc])
})
test('clone preflight checks target before checkout, passing only a relative name to git',async()=>{
  const {m,state,calls}=fixture()
  const parent=await realpath('.'),path=resolve(parent,'wsl mock target')
  const clone={...args,path,clone:true,ssh:true}
  await assert.rejects(m['dev.preflight']({...clone,path:parent}),/必须为空/)
  await assert.rejects(m['dev.preflight']({...clone,branch:'--unsafe'}),/分支名/)
  assert.deepEqual(await m['dev.preflight'](clone),{path})
  assert.ok(!calls.some(([,op])=>op==='clone'))
  state.root=path
  // The mock never writes the target, so checkout must fail its post-clone repository check.
  await assert.rejects(m['dev.checkout'](clone),{code:'ENOENT'})
  assert.deepEqual(calls.find(([,op])=>op==='clone'),[parent,'clone','--branch',args.branch,'--','git@example.com:demo.git','wsl mock target'])
})
