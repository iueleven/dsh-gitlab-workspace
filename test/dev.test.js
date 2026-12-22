import test from 'node:test'
import assert from 'node:assert/strict'
import {realpath,readFile} from 'node:fs/promises'
import {runInNewContext} from 'node:vm'
import {createDev,branchName,pickWindowsFolder} from '../dev.js'

const path=await realpath('.')
const remote='https://git.example/group/demo.git', head='a'.repeat(40)
const link={p:1,id:10,branch:'10-feature',base:'main',path,sessionId:'session-a'}
function fixture() {
  const tables={links:{}}, calls=[]
  const kv={open:async()=>({loadAll:async()=>({tables}),putRecord:async(t,k,v)=>{tables[t][k]=v},close:async()=>{}})}
  const services={storage:{backend:{names:()=>['local'],get:()=>({kv})}},workspaceRegistry:{resolveByPath:async()=>({sessionIds:['session-a','session-b']}),create:async()=>({id:'workspace'})}}
  const state={branch:link.branch,status:' M demo.js',remote,user:1}
  const auth={status:async()=>({server:'https://git.example',user:{id:state.user}}),api:async()=>({http_url_to_repo:remote})}
  const execute=async(cwd,...args)=>{
    calls.push(args)
    if(args[0]==='rev-parse')return args[1]==='HEAD'?head:path
    if(args[0]==='remote')return state.remote
    if(args[0]==='branch')return args[1]==='--list'?'':state.branch
    if(args[0]==='status')return state.status
    if(args[0]==='switch')state.branch=link.branch
    return ''
  }
  return {methods:createDev({get:k=>services[k]},auth,execute).methods,calls,state}
}
test('reject invalid branch names before git sees them',()=>{
  for(const name of ['HEAD','--help','a..b','a b','a.lock','a/','ref@{1}','tmp:*','a\\b','a/.git'])assert.throws(()=>branchName(name))
  assert.equal(branchName('team/42-功能'),'team/42-功能')
})
test('session and MR relationships survive parallel writes and are scoped to the current account',async()=>{
  const {methods:m,state}=fixture()
  await Promise.all([m['dev.link'](link),m['dev.link']({...link,sessionId:'session-b'})])
  for(const mr of [4,5,5])await m['dev.attachMR']({p:link.p,branch:link.branch,mr})
  assert.equal((await m['dev.links']({p:1,mr:4})).length,2)
  const bySession=await m['dev.links']({sessionId:'session-a'})
  assert.deepEqual(bySession.map(x=>x.mr),[5,4])
  await m['dev.unlink'](bySession[0]);assert.equal((await m['dev.links']()).length,3)
  state.user=2;assert.deepEqual(await m['dev.links'](),[])
  await m['dev.link'](link);await m['dev.clear']();assert.deepEqual(await m['dev.links'](),[])
  state.user=1;assert.equal((await m['dev.links']()).length,3)
})
test('checkout refuses uncommitted changes and mismatched remotes',async()=>{
  const {methods:m,state,calls}=fixture()
  state.branch='main'
  await assert.rejects(m['dev.checkout'](link),/未提交/)
  state.status='';state.remote='https://example.org/other.git'
  await assert.rejects(m['dev.checkout'](link),/origin/)
  assert.ok(!calls.some(a=>a[0]==='switch'))
  state.remote=remote
  assert.deepEqual(await m['dev.checkout'](link),{path,workspaceId:'workspace'})
  assert.ok(calls.some(a=>a[0]==='switch'&&a.includes('--track')))
})
test('commit checks the file list and push requires the linked session and reviewed SHA',async()=>{
  const {methods:m,calls,state}=fixture()
  await m['dev.link'](link)
  await assert.rejects(m['dev.commit']({...link,head,status:''}),/列表/)
  await m['dev.commit']({...link,head,status:state.status,message:'update'})
  assert.ok(!calls.some(a=>a[0]==='add'))
  await assert.rejects(m['dev.push']({...link,head:'b'.repeat(40)}),/变化/)
  await assert.rejects(m['dev.push']({...link,head,sessionId:'other'}),/未关联/)
  await m['dev.push']({...link,head})
  assert.deepEqual(calls.filter(a=>a[0]==='push'),[['push','origin',head+':refs/heads/10-feature']])
})

const source=await readFile(new URL('../src/dev.js',import.meta.url),'utf8')
test('browse-only DSH uses Explorer; cancelling either picker preserves the existing path',async()=>{
  const pages={},events=[]
  const answers=[null,'D:\\项目 1']
  const rpc=(method,{initial})=>{if(method==='system.ping')return {folderPicker:true};events.push([method,initial]);return answers.shift()}
  runInNewContext(source.replace('Object.assign(pages,{branches:', 'Object.assign(pages,{pickFolder,branches:'),{pages,React:{},rpc})
  const unc=String.raw`\\wsl.localhost\Ubuntu\home\me\repo name`
  const pick=service=>pages.pickFolder(service,` "${unc}" `,p=>events.push(['select',p]))
  await pick({pickDirectory:async()=>null,listDirectory(){}})
  await pick({pickDirectory:async()=>'D:\\repo'})
  await pick({pickDirectory:async()=>{throw Error('needs native')},listDirectory(){}})
  await pick({pickDirectory:async()=>{throw Error('needs native')}})
  assert.deepEqual(events,[['select','D:\\repo'],['dev.pickFolder',unc],['dev.pickFolder',unc],['select','D:\\项目 1']])
  assert.doesNotMatch(source,/DirectoryBrowser|listDirectory\(/)
})
test('old running backend is detected before an unsupported picker RPC',async()=>{
  const pages={},calls=[]
  runInNewContext(source.replace('Object.assign(pages,{branches:', 'Object.assign(pages,{pickFolder,branches:'),{pages,React:{},rpc:method=>{calls.push(method);return '1.1.0'}})
  await assert.rejects(pages.pickFolder({pickDirectory:async()=>{throw Error('browse')}},'',()=>assert.fail()),/完全退出 DSH NEXT/)
  assert.deepEqual(calls,['system.ping'])
})
test('Windows picker passes paths as data and handles cancel and startup failure',async()=>{
  const initial=path+"/中文 & 'folder'"
  assert.equal(await pickWindowsFolder(initial,async(exe,args,options)=>{
    assert.equal(options.env.GLW_INITIAL_FOLDER,initial)
    assert.ok(!Buffer.from(args.at(-1),'base64').toString('utf16le').includes(initial))
    return {stdout:'\uFEFF'+initial+'\r\n'}
  }),initial)
  assert.equal(await pickWindowsFolder('',async()=>({stdout:''})),null)
  await assert.rejects(pickWindowsFolder('',async()=>{throw Error('failed')}),/粘贴目录路径/)
})
test('failed directory preflight stops before remote branch creation',async()=>{
  const responses=[[null,[{name:'main'}]],[]]
  const pages={},calls=[],buttons=[],values=[null,'',[],'main',false,'new-topic','main','local','D:\\repo']
  runInNewContext(source,{pages,React:{useState:x=>[values.length?values.shift():x,()=>{}]},h:(tag,props)=>typeof tag==='function'?tag(props):null,btn:(text,click)=>buttons.push({text,click}),
    useLoad:()=>({data:responses.shift()}),loadView:(result,render)=>render(result.data),confirmAction:async()=>true,
    rpc:async method=>{calls.push(method);throw Error('origin mismatch')},api:async()=>calls.push('write')})
  pages.develop({route:{p:1},project:{default_branch:'main'}})
  await buttons.find(b=>b.text==='创建并打开会话').click()
  assert.deepEqual(calls,['dev.preflight'])
})
function render(page,route,...responses){
  const pages={},nav=[],h=(tag,props,...children)=>typeof tag==='function'?tag(props):({tag,...props,children:children.flat()})
  const btn=(label,onClick,className,disabled)=>h('button',{onClick,className,disabled},label)
  runInNewContext(source,{pages,h,btn,React:{useState:x=>[x,()=>{}]},badge:s=>h('span',{},s),avatar:user=>h('avatar',{user}),
    enc:encodeURIComponent,FeedEnd:'FeedEnd',useFeed:(load,deps,size,initial)=>({load,deps,size,initial,data:responses.shift()}),
    useLoad:()=>({data:responses.shift()}),loadView:(result,view)=>view(result.data)})
  const root=pages[page]({route,project:{default_branch:'main'},user:{name:'Demo'},go:(page,params)=>nav.push({...params,page})})
  function walk(node){return node?.children?[node,...node.children.flatMap(walk)]:[]}
  const tree=walk(root),button=text=>tree.find(n=>n.tag==='button'&&n.children.includes(text))
  return {tree,button,nav}
}
test('protected branches hide deletion and count each session only once',()=>{
  const {button,tree,nav}=render('branches',{p:1},[{name:link.branch,protected:true,commit:{author_name:'Demo'}}],[link,{...link,mr:3}])
  assert.ok(!button('删除分支'))
  assert.ok(tree.some(n=>n.tag==='avatar'&&n.user.name==='Demo'))
  button('1 个会话').onClick()
  assert.deepEqual(nav,[{page:'develop',p:1,branch:link.branch}])
})
test('commit navigation preserves the filtered history and its page',()=>{
  const route={p:1,ref:'release',path:'docs/指南',page:'commits',historyPage:3},commit={id:head,title:'docs',message:'docs'}
  const list=render('commits',route,[commit],[])
  list.button('docs').onClick()
  assert.equal(list.nav[0].sha,head)
  const detail=render('commits',list.nav[0],[commit,[{new_path:'docs/指南',diff:'+text'}]],[])
  detail.button('返回提交列表').onClick()
  assert.deepEqual(detail.nav[0],route)
})
test('development shows resume and folds secondary actions',()=>{
  const {tree,button}=render('develop',{p:1,id:10},[{title:'需求'},[{name:'main'}]],[link],[],{branch:link.branch,head,status:''})
  assert.equal(button('继续会话').className,'primary')
  assert.ok(tree.some(n=>n.tag==='details'&&n.children[0].children.includes('更多')&&!n.open))
  assert.ok(button('解除关联'))
  assert.ok(!button('创建并打开会话'))
})
test('rebinding updates only the original session record; scoped MR attach does not affect a sibling',async()=>{
  const {methods:m}=fixture()
  await m['dev.link'](link);await m['dev.link']({...link,sessionId:'session-b'})
  await m['dev.attachMR']({...link,mr:20})
  const [old]=await m['dev.links']({mr:20})
  assert.equal((await m['dev.links']({mr:20})).length,1)
  await assert.rejects(m['dev.rebind']({...old,previous:old,id:11}),/原关联/)
  await m['dev.rebind']({...old,previous:old,branch:'fix'})
  await assert.rejects(m['dev.rebind']({...old,previous:old}),/原关联/)
  assert.equal((await m['dev.links']({mr:20}))[0].branch,'fix')
  assert.equal((await m['dev.links']({sessionId:'session-b'}))[0].mr,null)
})
test('expanded history remembers the selected commit page, including non-first starts',()=>{
  const rows=Array.from({length:62},(_,i)=>({title:'item '+i,id:String(i)}))
  const list=render('commits',{p:1,historyPage:2,ref:'feature',path:'lib'},rows,[])
  const feed=list.tree.find(node=>node.tag==='FeedEnd').feed
  assert.equal(feed.size,30);assert.equal(feed.initial,2);assert.ok(!list.button('下一页'))
  list.button('item 1').onClick();list.button('item 61').onClick()
  assert.deepEqual(list.nav.map(x=>x.historyPage),[2,4])
})
