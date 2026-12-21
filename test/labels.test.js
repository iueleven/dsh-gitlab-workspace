import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
const source=readFileSync(new URL('../src/labels.js',import.meta.url),'utf8')
const h=(type,props,...children)=>({type,props,children})
const pages={},tags=[{name:'bug',color:'#ffffff'},{name:'bug',color:'#AABBCC',text_color:'#123456',is_project_label:true},{name:'暗色',color:'#000033'}]
new Function('pages','React','h','useLoad',source)(pages,{useMemo:f=>f()},h,()=>({data:tags}))
const {Labels,useLabels,toggleLabel}=pages
test('project colors override ancestor names; GitLab foreground and direct objects survive',()=>{
  const {index}=useLabels(7)
  const [a,b,c,d,e]=Labels({index,items:['bug','暗色',{name:'白色',color:'#FFFFFF'},'未知',{name:'invalid',color:'url(bad)'}]}).children[0]
  assert.deepEqual(a.props.style,{backgroundColor:'#AABBCC',color:'#123456'})
  assert.equal(b.props.style.color,'#ffffff');assert.equal(c.props.style.color,'#000000')
  assert.equal(d.props.style,undefined);assert.equal(e.props.style,undefined)
})
test('label filters combine, toggle off and exclude unlabelled selection',()=>{
  assert.equal(toggleLabel(undefined,'bug'),'bug')
  assert.equal(toggleLabel('bug','状态::开发中'),'bug,状态::开发中')
  assert.equal(toggleLabel('bug,UI','bug'),'UI')
  assert.equal(toggleLabel('UI','UI'),'')
  assert.equal(toggleLabel('bug,UI','None'),'None')
  assert.equal(toggleLabel('None','bug'),'bug')
})
test('fixed labels are non-interactive; filter and edit actions have distinct accessible names',()=>{
  const picked=[]
  const props={items:['team','bug'],fixed:['team'],onPick:name=>picked.push(name)}
  const [fixed,button]=Labels(props).children[0]
  assert.equal(fixed.type,'span');assert.equal(button.props.type,'button')
  assert.equal(button.props['aria-label'],'筛选标签 bug');button.props.onClick();assert.deepEqual(picked,['bug'])
  assert.equal(Labels({...props,action:'移除标签'}).children[0][1].props['aria-label'],'移除标签 bug')
})
