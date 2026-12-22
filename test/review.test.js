import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
const source=['decision','review'].map(name=>readFileSync(new URL(`../src/${name}.js`,import.meta.url),'utf8')).join('\n')
function setup(data=[],confirmed=true,reply){
 const pages={},calls=[],buttons=[],feeds=[]
 const vars={pages,React:{useState:x=>[x,()=>{}]},h:(tag,props,...children)=>({tag,props,children}),md:x=>x,badge:x=>x,notify:()=>{},avatar:x=>x?.name,glyph:x=>x,RichEditor:'RichEditor',enc:encodeURIComponent,
  useLoad:()=>({data:data.shift(),reload:()=>{}}),loadView:(r,render)=>render(r.data),confirmAction:async()=>confirmed,
  FeedEnd:'FeedEnd',useFeed:(load,deps,size)=>{const feed={load,deps,size,data:data.shift(),hasMore:true};feeds.push(feed);return feed},
  all:async()=>[],api:async(...args)=>{calls.push(args);return reply?reply(...args):{iid:20,source_branch:'feature',id:21}},rpc:async(...args)=>calls.push(args),
  btn:(label,click,cls,disabled)=>buttons.push({label,click,disabled})}
 new Function(...Object.keys(vars),source.replace('pages.mrs=MRs','Object.assign(pages,{lines,matches,duration,Detail,Edit,Trace,Comment,Discussions,RunDuration,Related});pages.mrs=MRs'))(...Object.values(vars))
 const props={go:(...args)=>calls.push(args),project:{default_branch:'main'},route:{p:17,id:3},user:{id:5}}
 return {pages,calls,props,feeds,button:label=>buttons.find(b=>b.label===label)}
}
test('定位跨块增删行与上下文行，忽略差异头和换行标记',()=>{
 const {pages}=setup()
 const values=pages.lines('--- a/path\n+++ b/path\n@@ -2,2 +2,2 @@\n-old\n+new\n same\n\\ No newline at end of file\n@@ -31,0 +33 @@\n+add')
 assert.deepEqual(values.map(x=>x.pos).filter(Boolean),[{old_line:2},{new_line:2},{old_line:3,new_line:3},{new_line:33}])
})
test('合并状态、草稿、CI 和待审筛选互相独立',()=>{
 const {matches}=setup().pages
 assert.equal(matches({detailed_merge_status:'mergeable',user:{can_merge:false}},'mergeable'),true)
 assert.equal(matches({detailed_merge_status:'mergeable',draft:true},'mergeable'),false)
 assert.equal(matches({head_pipeline:{status:'failed'}},'failed'),true)
 assert.equal(matches({detailed_merge_status:'requested_changes'},'author'),true)
 assert.equal(matches({approvals_left:1},'approval'),true)
 assert.equal(matches({},'failed'),false)
})
const mr={state:'opened',title:'Example',source_branch:'feature',target_branch:'main',sha:'abc',author:{username:'user'},detailed_merge_status:'mergeable',head_pipeline:{sha:'abc',status:'success'},user:{can_merge:true}}
test('合并限制取决于权限和检查，发送已审查的 SHA，默认保留分支',async()=>{
 for(const can_merge of [true,false]){
  const {pages,props,button,calls}=setup([{...mr,user:{can_merge}},{approved:true}],true,path=>path.endsWith('approvals')?{approved:true}:mr);pages.Detail(props)
  assert.equal(button('合并 !3 到 main').disabled,!can_merge)
  assert.equal(button('删除合并请求'),undefined)
   if(can_merge){await button('合并 !3 到 main').click();assert.deepEqual(calls.filter(c=>c[2]),[['/projects/17/merge_requests/3/merge',{},'PUT',{sha:'abc',should_remove_source_branch:false}]])}
 }
})
test('用户拒绝时不提交批准、合并或关闭操作',async()=>{
  const {pages,props,button,calls}=setup([mr,{approved:true}],false,path=>path.endsWith('approvals')?{approved:true}:mr);pages.Detail(props)
  for(const label of ['批准 !3','合并 !3 到 main','关闭'])await button(label).click()
  assert.deepEqual(calls.filter(c=>c[2]),[])
})
test('创建草稿后关联会话并打开新 MR',async()=>{
  const {pages,props,button,calls}=setup();pages.Edit({...props,route:{...props.route,issueId:42,sessionId:'s'},m:{...mr,title:'Draft: test'}})
 await button('创建合并请求').click()
 assert.equal(calls[0][3].title,'Draft: test');assert.equal(calls[0][3].source_branch,'feature')
  assert.deepEqual(calls.slice(1),[['dev.attachMR',{p:17,id:42,sessionId:'s',branch:'feature',mr:20}],['mr',{p:17,id:20}]])
})
test('流水线和任务使用各自操作接口，耗时覆盖零秒和跨分钟',async()=>{
 const {pages,props,button,calls}=setup([{id:3,status:'running',ref:'main'},[{id:9,name:'build',stage:'test',status:'failed'}],[]])
 pages.pipeline(props);await button('取消').click();await button('重试').click()
 assert.deepEqual(calls,[['/projects/17/pipelines/3/cancel',{},'POST'],['/projects/17/jobs/9/retry',{},'POST']])
 assert.equal(pages.duration({duration:0}),'0 秒');assert.equal(pages.duration({duration:61.5}),'1 分 1 秒')
})
test('AI 只接收 MR 或任务编号，不预读变更或附带日志',async()=>{
 const {pages,props,button,calls}=setup([{...mr,description:'private'}, {}, 'private log'])
 const ask=(_,data)=>calls.push(data)
 pages.Detail({...props,ask});await button('AI 审查').click()
 pages.Trace({p:17,job:{id:9},ask});await button('分析此任务').click()
 assert.deepEqual(calls,[{mr:3},{job:9}])
})
test('编辑、评论共享项目编辑器，列表渲染正常',()=>{
 const {pages,props}=setup([[],[],[],[{...mr,id:4,iid:1}],[{id:7,status:'success'}]])
 const editor=node=>node?.tag==='RichEditor'?node:node?.children?.flat().map(editor).find(Boolean)
 const description=editor(pages.Edit({...props,m:mr})),comment=editor(pages.Comment(props))
 assert.equal(description.props.project,props.project)
 assert.equal(description.props.issueProject,17)
 assert.equal(comment.props.issueProject,undefined)
 assert.equal(comment.props.project,props.project)
 assert.ok(pages.mrs(props));assert.ok(pages.pipelines(props))
})
test('MR 无匹配时保留续载入口，已有 CI 状态时不请求详情',async()=>{
 const rows=Array.from({length:20},(_,id)=>({...mr,id,iid:id+1,head_pipeline:{status:'success'}}))
 const {pages,feeds,calls,props,button}=setup([rows],true,()=>rows)
 const tree=pages.mrs({...props,route:{p:17,filter:'failed'}})
 assert.equal(tree.children.at(-1).children.at(-1).props.feed,feeds[0])
 assert.equal(button('下一页'),undefined)
 assert.equal((await feeds[0].load(2)).length,20)
 assert.equal(calls.length,1);assert.equal(calls[0][1].page,2)
})
test('流水线每页仅发一次请求并保留分支与状态',async()=>{
 const rows=[{id:7,status:'failed'}]
 const {pages,feeds,calls,props}=setup([rows],true,()=>rows)
 pages.pipelines({...props,route:{p:17,status:'failed',ref:'release'}})
 await feeds[0].load(3)
 assert.deepEqual(calls,[['/projects/17/pipelines',{page:3,per_page:20,ref:'release',status:'failed'}]])
})
test('缺少耗时时按需查询单条流水线',async()=>{
 const {pages,calls,button}=setup()
 pages.RunDuration({run:{id:123},p:17})
 assert.equal(calls.length,0)
 await button('查看耗时').click()
  assert.deepEqual(calls,[['/projects/17/pipelines/123']])
})
test('当前提交已通过，六次历史失败只在历史分组，旧提交不代表当前',()=>{
 const current={id:7,sha:'abc',status:'success'},rows=[current,...Array.from({length:6},(_,i)=>({id:i+1,sha:'old',status:'failed'}))]
 const {pages,props}=setup([rows,rows])
 const render=sha=>pages.Related({...props,tab:'pipelines',p:17,m:{sha,head_pipeline:current}})
 const detail=render('abc');assert.equal(detail.children[1].props.key,7);assert.equal(detail.children[2].tag,'details')
 assert.match(JSON.stringify(detail.children[2]),/历史流水线 6 条 · 失败 6 条/)
 assert.match(JSON.stringify(render('new').children[1]),/尚未核实/)
})
