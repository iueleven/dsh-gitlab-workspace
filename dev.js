import {execFile} from 'node:child_process'
import {promisify} from 'node:util'
import {isAbsolute,resolve,win32,basename,dirname,join} from 'node:path'
import {readdir,access,constants} from 'node:fs/promises'
import {realpath as fsRealpath} from 'node:fs'
import {createHash} from 'node:crypto'

const run = promisify(execFile)
// Explorer's IFileDialog in folder mode. Keep user paths out of script text.
export const folderDialogSource=String.raw`
$ErrorActionPreference='Stop'
Add-Type -TypeDefinition @'
using System;
using System.Runtime.InteropServices;
public static class WorkspaceFolder {
  [ComImport, Guid("43826D1E-E718-42EE-BC55-A1E261C37BFE"), InterfaceType(ComInterfaceType.InterfaceIsIUnknown)]
  interface Item {
    void BindToHandler(); void GetParent();
    void GetDisplayName(uint kind, [MarshalAs(UnmanagedType.LPWStr)] out string path);
  }
  [ComImport, Guid("42F85136-DB7E-439C-85F1-E4075D135FC8"), InterfaceType(ComInterfaceType.InterfaceIsIUnknown)]
  interface Dialog {
    [PreserveSig] int Show(IntPtr owner);
    void SetFileTypes(); void SetFileTypeIndex(); void GetFileTypeIndex(); void Advise(); void Unadvise();
    void SetOptions(uint flags); void GetOptions(out uint flags); void SetDefaultFolder(); void SetFolder(Item folder);
    void GetFolder(); void GetCurrentSelection(); void SetFileName(); void GetFileName();
    void SetTitle([MarshalAs(UnmanagedType.LPWStr)] string title);
    void SetOkButtonLabel(); void SetFileNameLabel(); void GetResult(out Item item);
  }
  [DllImport("shell32.dll",CharSet=CharSet.Unicode,ExactSpelling=true)]
  static extern int SHCreateItemFromParsingName(string path,IntPtr ctx,ref Guid iid,out Item item);
  public static string Pick(string initial) {
    Dialog d=(Dialog)Activator.CreateInstance(Type.GetTypeFromCLSID(new Guid("DC1C5A9C-E88A-4DDE-A5A1-60F82A20AEF7")));
    uint flags; d.GetOptions(out flags); d.SetOptions(flags|0x20u|0x40u|0x800u|0x02000000u);
    d.SetTitle("GitLab 工作台 · 选择文件夹");
    if(System.IO.Directory.Exists(initial)) {
      Guid iid=typeof(Item).GUID; Item start;
      if(SHCreateItemFromParsingName(initial,IntPtr.Zero,ref iid,out start)==0)d.SetFolder(start);
    }
    int hr=d.Show(IntPtr.Zero);
    if(hr==unchecked((int)0x800704C7))return null;
    Marshal.ThrowExceptionForHR(hr);
    Item selected; d.GetResult(out selected);
    string path; selected.GetDisplayName(0x80058000u,out path); return path;
  }
}
'@
`
export async function pickWindowsFolder(initial,execute=run){
  const script=folderDialogSource+`[Console]::OutputEncoding=[Text.Encoding]::UTF8; $selected=[WorkspaceFolder]::Pick($env:GLW_INITIAL_FOLDER); if($selected){[Console]::Write($selected)}`
  const exe=join(process.env.SystemRoot||'C:\\Windows','System32','WindowsPowerShell','v1.0','powershell.exe')
  try{
    const {stdout}=await execute(exe,['-NoProfile','-NonInteractive','-STA','-EncodedCommand',Buffer.from(script,'utf16le').toString('base64')],{
      windowsHide:true,timeout:600000,env:{...process.env,GLW_INITIAL_FOLDER:typeof initial==='string'&&isAbsolute(initial)?initial:''}
    })
    return stdout.replace(/^\uFEFF/,'').trimEnd()||null
  }catch{throw Error('无法打开 Windows 文件夹选择窗口，请重试或直接粘贴目录路径。')}
}
const nativeRealpath=promisify(fsRealpath.native)
export function wslPath(path) {
  if(!path)return null
  const unc=win32.normalize(path).replace(/^\\\\\?\\UNC\\/i,'\\\\')
  const match=/^\\\\(?:wsl\$|wsl\.localhost)\\([^\\]+)(?:\\(.*))?$/i.exec(unc)
  if(!match)return null
  check(!/^[-.]|[\x00-\x1f]/.test(match[1]),'WSL 发行版名称无效')
  return {distro:match[1],linux:'/'+(match[2]||'').replaceAll('\\','/').replace(/\/$/,'')}
}
export function gitCommand(cwd,args) {
  const options=['-c','core.quotePath=false'], wsl=wslPath(cwd)
  if(!wsl)return {file:'git',argv:[...options,...args],cwd}
  return {file:'wsl.exe',argv:['--distribution',wsl.distro,'--exec','env','GIT_TERMINAL_PROMPT=0','GIT_ALLOW_PROTOCOL=http:https:ssh','GCM_INTERACTIVE=never','git','-C',wsl.linux,...options,...args]}
}
async function git(cwd, ...args) {
  const command=gitCommand(cwd,args)
  try {
    const {stdout}=await run(command.file,command.argv,{
      cwd:command.cwd,windowsHide:true,timeout:120000,maxBuffer:4*1024*1024,
      env:{...process.env,GIT_TERMINAL_PROMPT:'0',GCM_INTERACTIVE:'never',GIT_ALLOW_PROTOCOL:'http:https:ssh'}
    })
    return stdout.trimEnd()
  } catch(e) {
    const hint=e.code==='ENOENT'?'请检查 Git 安装及目录':e.killed?'操作超时':
      /authentication|permission denied|could not read username/i.test(e.stderr)?'请在本机配置 Git 凭据或 SSH 密钥':
      /identity unknown|tell me who you are/i.test(e.stderr)?'请配置 Git 用户名和邮箱':
      /rejected|non-fast-forward/i.test(e.stderr)?'远程拒绝更新，请检查权限并同步分支':'请检查仓库、分支、权限和本地 Git 配置'
    throw Error(`${command.file==='wsl.exe'?'WSL 内 ':''}Git ${args[0]} 失败，${hint}`)
  }
}
export async function canonical(path,real=nativeRealpath,lookup=run) {
  const absolute=win32.isAbsolute(path)&&/^(?:[a-z]:|[\\/]{2})/i.test(path)?win32.resolve(path):resolve(path)
  if(wslPath(absolute))return absolute
  let resolved,error
  try { resolved=await real(absolute) } catch(e) {error=e}
  // Some redirectors leave the drive letter intact or reject realpath.
  if(!wslPath(resolved)&&/^[a-z]:\\/i.test(absolute)&&absolute.slice(0,2).toUpperCase()!==process.env.SystemDrive?.toUpperCase()) {
    let mapping
    try { mapping=await lookup('net.exe',['use',absolute.slice(0,2)],{windowsHide:true,timeout:5000}) } catch {}
    const root=mapping?.stdout.match(/\\\\(?:wsl\$|wsl\.localhost)\\[^\r\n]+/i)?.[0].trim()
    if(root)return win32.join(root,absolute.slice(3))
  }
  if(error)throw error
  return resolved
}
function check(value,message) { if(!value) throw Error(message) }
function number(value) {
  check(Number.isSafeInteger(+value)&&+value>0,'无效编号')
  return +value
}
export function branchName(value) {
  check(typeof value==='string' && value.length>0 && value.length<=255 && !/^(?:-|HEAD$|@$)|[\s\x00-\x1f\x7f~^:?*\[\\]|\.\.|@\{|\.$/.test(value) &&
    value.split('/').every(x=>x && !x.startsWith('.') && !x.endsWith('.lock')),'分支名无效')
  return value
}
const key=a=>JSON.stringify([a.p,a.id,a.branch,a.sessionId,a.mr])
const unique=rows=>[...new Map(rows.map(row=>[key(row),row])).values()]
export function createDev(ctx,auth,execute=git,lookup=execute===git?run:async()=>null) {
  const normalize=path=>canonical(path,nativeRealpath,lookup)
  let opening, pending=Promise.resolve()
  async function open() {
    const backend=ctx.get('storage')?.backend
    const kv=backend?.names().map(name=>backend.get(name).kv).find(Boolean)
    check(kv,'DSH 存储不可用')
    return kv.open({name:'gitlab_workspace',version:1,tables:['links'],hasGlobal:false})
  }
  async function account() {
    const {server,user}=await auth.status()
    check(user?.id&&server,'请登录 GitLab')
    return createHash('sha256').update(JSON.stringify([server,user.id])).digest('hex')
  }
  async function records(fn) {
    const id=await account()
    const operation=pending.then(async()=>{
      const unit=await (opening??=open())
      const data=(await unit.loadAll()).tables.links?.[id]??[]
      if(!fn) return data
      const next=unique(fn(data))
      check(await account()===id,'登录状态已变化，请刷新后重试')
      await unit.putRecord('links',id,next)
      return next
    })
    pending=operation.catch(()=>{})
    return operation
  }
  async function links(filter={}) {
    return (await records()).filter(row=>['p','id','branch','sessionId','mr','path'].every(k=>filter[k]==null || String(row[k])===String(filter[k])))
  }
  async function project(a) { return auth.api(`/projects/${number(a.p)}`) }
  async function repo(a) {
    check(typeof a.path==='string'&&isAbsolute(a.path),'请选择仓库根目录')
    const path=await normalize(a.path)
    const root=await execute(path,'rev-parse','--show-toplevel')
    const wsl=wslPath(path)
    check(wsl?root===wsl.linux:await normalize(root)===path,'请选择仓库根目录')
    const info=await project(a)
    for(const flags of [[],['--push']]) {
      const remote=await execute(path,'remote','get-url',...flags,'--all','origin')
      check(!!remote && [info.http_url_to_repo,info.ssh_url_to_repo].some(url=>url && remote.replace(/\.git$/,'')===url.replace(/\.git$/,'')),'本地 origin 地址与 GitLab 项目不一致')
    }
    return path
  }
  async function status(path) {
    const [branch,head,status]=await Promise.all([execute(path,'branch','--show-current'),execute(path,'rev-parse','HEAD'),execute(path,'status','--porcelain=v1','--untracked-files=all')])
    return {branch,head,status}
  }
  async function bound(a) {
    check(a.sessionId&&a.path&&a.p&&branchName(a.branch)&&(await links(a)).length,'会话与本地分支未关联')
    const path=await repo(a)
    const current=await status(path)
    check(current.branch===a.branch&&current.head===a.head&&/^[0-9a-f]{40,64}$/.test(a.head),'分支或提交已变化，请刷新后重试')
    return {path,current}
  }
  async function cloneTarget(a) {
    const info=await project(a)
    const remote=a.ssh?info.ssh_url_to_repo:info.http_url_to_repo
    check(typeof remote==='string'&&/^(https?:\/\/|ssh:\/\/|git@)/.test(remote),'克隆地址无效')
    const target=resolve(a.path), parent=await normalize(dirname(target))
    check(basename(target),'请选择克隆目标目录')
    const path=join(parent,basename(target))
    let exists=true
    try {check((await readdir(path)).length===0,'克隆目标目录必须为空')}
    catch(e){if(e.code!=='ENOENT')throw e;exists=false}
    await access(exists?path:parent,constants.W_OK)
    await execute(parent,'--version')
    return {path,parent,remote}
  }
  async function preflight(a) {
    const branch=branchName(a.branch)
    check(typeof a.path==='string'&&isAbsolute(a.path),'请选择绝对路径')
    if(a.clone)return {path:(await cloneTarget(a)).path}
    const path=await repo(a),current=await status(path)
    check(current.branch===branch||!current.status,'当前工作区有未提交的更改，请先提交或暂存到 stash')
    return {path}
  }
  async function checkout(a) {
    const branch=branchName(a.branch)
    check(typeof a.path==='string'&&isAbsolute(a.path),'请选择绝对路径')
    if(a.clone) {
      const {parent,remote,path}=await cloneTarget(a)
      await execute(parent,'clone','--branch',branch,'--',remote,basename(path))
      a={...a,path}
    }
    const path=await repo(a)
    const current=await status(path)
    if(current.branch!==branch) {
      check(!current.status,'当前工作区有未提交的更改，请先提交或暂存到 stash')
      await execute(path,'fetch','--no-tags','origin',`refs/heads/${branch}:refs/remotes/origin/${branch}`)
      const exists=await execute(path,'branch','--list',branch)
      if(exists) await execute(path,'switch','--no-guess','--',branch)
      else await execute(path,'switch','--track','-c',branch,`refs/remotes/origin/${branch}`)
    }
    check((await status(path)).branch===branch,'未检出所选分支')
    const workspace=await ctx.get('workspaceRegistry').create(path)
    return {path,workspaceId:workspace.id}
  }
  async function bind(a,previous) {
    check(typeof a.sessionId==='string'&&a.sessionId,'请选择会话')
    const link={p:number(a.p),id:a.id?number(a.id):null,branch:branchName(a.branch),base:branchName(a.base),sessionId:a.sessionId,path:a.path?await repo(a):'',mr:a.mr?number(a.mr):null,updatedAt:new Date().toISOString()}
    if(link.path) {
      const workspace=await ctx.get('workspaceRegistry').resolveByPath(link.path)
      check(workspace?.sessionIds.includes(link.sessionId),'此会话不属于所选仓库，请创建新会话')
    }
    await records(rows=>{
      if(!previous)return [link,...rows.filter(r=>key(r)!==key(link))]
      const old=rows.find(r=>key(r)===key(previous))
      check(old&&old.p===link.p&&old.id===link.id&&old.mr===link.mr&&old.path===previous.path&&old.updatedAt===previous.updatedAt,'原关联发生变化，请刷新后核对')
      check(!rows.some(r=>r!==old&&key(r)===key(link)),'已有关联，请核对原记录')
      return [link,...rows.filter(r=>r!==old)]
    })
    return link
  }
  let picking=false
  const methods={
    'dev.pickFolder':async({initial})=>{
      check(process.platform==='win32','请手动粘贴仓库路径')
      check(!picking,'已有文件夹选择窗口，请先完成选择。')
      picking=true
      try{return await pickWindowsFolder(initial)}finally{picking=false}
    },
    'dev.links':links,
    'dev.clear':async()=>{await records(()=>[]); return true},
    'dev.preflight':preflight,
    'dev.checkout':checkout,
    'dev.link':a=>bind(a),
    'dev.rebind':a=>{check(a.previous,'请选择原关联');return bind(a,a.previous)},
    'dev.unlink':async a=>{await records(rows=>rows.filter(row=>key(row)!==key(a))); return true},
    'dev.attachMR':async a=>{
      const p=number(a.p),branch=branchName(a.branch),mr=number(a.mr)
      const match=r=>r.p===p&&r.branch===branch&&(a.id==null||r.id===number(a.id))&&(a.sessionId==null||a.sessionId===r.sessionId)
      await records(rows=>[...rows.filter(match).map(r=>({...r,mr,updatedAt:new Date().toISOString()})),...rows.filter(r=>!match(r)||r.mr)])
      return true
    },
    'dev.status':async a=>status(await repo(a)),
    'dev.commit':async a=>{
      const {path,current}=await bound(a)
      check(current.status&&current.status===a.status,'更改列表已变化，请刷新')
      check(typeof a.message==='string'&&a.message.trim(),'请填写提交说明')
      if(a.all) await execute(path,'add','-A','--','.')
      await execute(path,'commit','-m',a.message)
      return status(path)
    },
    'dev.push':async a=>{
      const {path}=await bound(a)
      await execute(path,'push','origin',`${a.head}:refs/heads/${a.branch}`)
      return status(path)
    }
  }
  return {methods,async dispose(){await pending; if(opening) await (await opening).close()}}
}
