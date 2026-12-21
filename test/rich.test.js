import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
const source=readFileSync(new URL('../src/rich.js',import.meta.url),'utf8')
const h=(type,props,...children)=>({type,props:props||{},children:children.flat(Infinity)})
const React={}
const {md,RichEditor,mrIssueNumbers,mrIssueDraft}=new Function('h','React',source+'\nreturn {md,RichEditor,mrIssueNumbers,mrIssueDraft}')(h,React)
function nodes(root,type){return typeof root==='object'&&root?[...(root.type===type?[root]:[]),...root.children.flatMap(c=>nodes(c,type))]:[]}
const text=root=>typeof root==='string'?root:root?.children?.map(text).join('')||''
const project={web_url:'https://example.org/git/group/project'}

test('GitLab table alignment, escapes, inline code and line breaks',()=>{
  const r=md('| 姓名 | 状态 | 内容 |\r\n| :--- | :--: | ---: |\r\n| **姓名** | a\\|b | `x|y`<br>z |\r\n\r\n末尾')
  assert.equal(nodes(r,'table').length,1)
  assert.deepEqual(nodes(r,'th').map(x=>x.props.style.textAlign),['left','center','right'])
  assert.deepEqual(nodes(r,'td').map(text),['姓名','a|b','x|yz'])
  assert.equal(nodes(r,'strong').length,1)
  assert.equal(nodes(r,'br').length,1)
  assert.equal(nodes(md('A | B\n--- | ---\n1 | 2'),'td').length,2)
  assert.equal(nodes(md('A | B\n--- | no\n1 | 2'),'table').length,0)
})

test('Markdown structure and literal code',()=>{
  const root=md('# 标题\n> **粗体** 与 *斜体* ~~删除~~\n> 1. 事项\n> 2. 事项\n- [x] 完成\n  - 子项\n- [ ] 待办\n```js\n**literal**\n```\n---')
  for(const tag of ['h1','blockquote','ol','strong','em','del','hr','pre'])assert.equal(nodes(root,tag).length,1,tag)
  assert.equal(nodes(root,'ul').length,2)
  assert.deepEqual(nodes(root,'input').map(x=>[x.props.checked,x.props.disabled]),[[true,true],[false,true]])
  assert.equal(text(nodes(root,'code')[0]),'**literal**')
})

test('images require matching project origin and links accept only web URLs',()=>{
  const r=md('![截图](/uploads/42/a.png) ![图](a.png) ![同](https://example.org/p.png) ![外](https://elsewhere.test/p.png) ![外](//elsewhere.test/q.png) ![外](http://example.org/a.png) [链接](https://docs.test/a(b)) [问题](-/issues/1) [坏](javascript:alert(1)) [坏](data:text/html,a) <script>标记</script>',project)
  assert.deepEqual(nodes(r,'img').map(x=>x.props.src),[project.web_url+'/uploads/42/a.png',project.web_url+'/a.png','https://example.org/p.png'])
  assert.deepEqual(nodes(r,'a').map(x=>x.props.href),['https://docs.test/a(b)',project.web_url+'/-/issues/1'])
  assert.ok(nodes(r,'a').every(x=>x.props.rel==='noopener noreferrer'))
  assert.equal(nodes(r,'script').length,0)
  assert.match(text(r),/<script>/)
  assert.equal(nodes(md('![图](https://example.org/a.png)'),'img').length,0)
  assert.equal(nodes(md('[文字]('+'a'.repeat(20000)),'a').length,0)
})

test('toolbar respects selection, toggles bold, numbers lines, inserts table and previews',()=>{
  let preview=false,value='文字',idx=0
  const refs=[{current:{selectionStart:0,selectionEnd:2,focus(){},setSelectionRange(a,b){this.selectionStart=a;this.selectionEnd=b}}},{current:null}]
  React.useState=()=>[preview,v=>preview=v]
  React.useRef=()=>refs[idx++]
  React.useLayoutEffect=fn=>fn()
  function render(){idx=0;return RichEditor({value,onChange:v=>value=v,project})}
  const click=name=>nodes(render(),'button').find(b=>text(b)===name).props.onClick()
  click('粗体');assert.equal(value,'**文字**')
  click('粗体');assert.equal(value,'文字')
  render();value='第一\n第二';refs[0].current.setSelectionRange(0,value.length)
  click('编号');assert.equal(value,'1. 第一\n2. 第二')
  render();value='';refs[0].current.setSelectionRange(0,0)
  click('表格');click('预览');assert.equal(nodes(render(),'table').length,1)
})

test('MR Issue modes update prefilled references without duplicate close keywords',()=>{
  assert.deepEqual(mrIssueNumbers(' #2、4，#2 8 '),[2,4,8])
  for(const invalid of ['0','#0','2.2','42abc','9007199254740993','3,-4'])assert.deepEqual(mrIssueNumbers(invalid),[])
  for(const [mode,prefix] of Object.entries({link:'Refs',close:'Closes',resolve:'已解决（保留开放）',both:'Resolves'})){
    const out=mrIssueDraft('内容\n\nCloses #22\nFixes #2',[2,2,4],mode).text
    assert.equal(out,`内容\n\nCloses #22\n${prefix} #2\n\n${prefix} #4`)
    assert.equal(mrIssueDraft(out,[2,4],mode).text,out)
  }
  assert.doesNotMatch(mrIssueDraft('Resolves #2',[2],'resolve').text,/close|fix|resolve/i)
  assert.ok(mrIssueDraft('already fixes #2 in prose',[2],'resolve').error)
  assert.ok(mrIssueDraft('```\nCloses #2',[2],'link').error)
  assert.equal(mrIssueDraft('`#2` other/project#2',[2],'link').text,'`#2` other/project#2\n\nRefs #2')
})
test('project Issue previews link local numbers and leave code and foreign references alone',()=>{
  const links=nodes(md('Refs #7\n已解决（保留开放） #9\n`#4` other#2',project),'a')
  assert.deepEqual(links.map(a=>a.props.href),[7,9].map(id=>project.web_url+'/-/issues/'+id))
  assert.equal(nodes(md('Closes #9'),'a').length,0)
})
test('MR picker reads project issues, combines checked and typed IDs, and edits draft only',()=>{
  const calls=[],state=[],insertions=[]
  let index=0
  const hooks={useState:init=>{const i=index++;if(!(i in state))state[i]=init;return [state[i],v=>state[i]=v]}}
  const api=(...args)=>{calls.push(args);return [{iid:2,title:'界面'}]}
  const Picker=new Function('h','React','api','useLoad','loadView',source+'\nreturn MrIssuePicker')(h,hooks,api,fn=>fn(),(data,render)=>render(data))
  const render=()=>{index=0;return Picker({p:88,value:'简介',insert:v=>insertions.push(v)})}
  const click=name=>nodes(render(),'button').find(b=>text(b)===name).props.onClick()
  const type=value=>nodes(render(),'input')[0].props.onChange({target:{value}})
  type('界面');click('搜索');nodes(render(),'input')[1].props.onChange()
  assert.equal(calls.at(-1)[1].search,'界面')
  type('#2,3');click('搜索');click('解决');click('插入描述')
  assert.deepEqual(calls.at(-1)[1].iids,[2,3])
  assert.ok(calls.every(args=>args.length===2&&args[0]==='/projects/88/issues'))
  assert.deepEqual(insertions,['简介\n\n已解决（保留开放） #2\n已解决（保留开放） #3'])
})
