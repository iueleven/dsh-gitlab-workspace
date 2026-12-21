import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'

const source=readFileSync(new URL('../src/rich.js',import.meta.url),'utf8')
function setup(kind){
 const base=`/projects/81/${kind}/7`,thread={id:'abc:123',individual_note:kind==='merge_requests',notes:[{id:1,author:{username:'first'}},{id:2,author:{username:'second'}}]}
 if(thread.individual_note)thread.notes.shift()
 let index=0
 const slots=[],calls=[],state={confirmed:true,fail:false}
 const vars={React:{useState(initial){const k=index++;if(!(k in slots))slots[k]=initial;return [slots[k],v=>slots[k]=typeof v==='function'?v(slots[k]):v]}},
  h:(tag,props,...children)=>({tag,props,children}),btn:(label,click,cls,disabled)=>({label,click,disabled}),enc:encodeURIComponent,
  useLoad:()=>({data:[thread,{id:'other',notes:[]}]}),notify:()=>{},confirmAction:async()=>state.confirmed,
  api:async(...args)=>{calls.push(args);if(state.fail)throw Error('offline');return {id:3,body:args[3].body}}}
 const {useDiscussions,NoteReply}=new Function(...Object.keys(vars),source+';return {useDiscussions,NoteReply}')(...Object.values(vars))
 function render(note=thread.notes.at(-1)){
  index=0
  const {data,append}=useDiscussions(base)
  const ui=NoteReply({base,thread,note,append})
  return {ui,data,editor:ui?.children[0]?.props,send:ui?.children[1]?.children[0]}
 }
 return {base,render,calls,state}
}
for(const kind of ['issues','merge_requests'])test(`${kind} replies mention the selected author in the original discussion`,async()=>{
 const {base,render,calls}=setup(kind)
 assert.equal(render({system:true}).ui,null)
 render().ui.props.onClick()
 assert.equal(render().editor.value,'@second ');assert.ok(render().send.disabled)
 render().editor.onChange('@second 收到')
 await render().send.click()
 assert.deepEqual(calls,[[base+'/discussions/abc%3A123/notes',{},'POST',{body:'@second 收到'}]])
 const {ui,data}=render();assert.equal(ui.tag,'button');assert.equal(data[0].notes.at(-1).id,3);assert.deepEqual(data[1].notes,[])
})
test('declined confirmation and request failure preserve text for retry',async()=>{
 const {render,state,calls}=setup('issues')
 render().ui.props.onClick();render().editor.onChange('不带提及的回复')
 state.confirmed=false;await render().send.click();assert.equal(calls.length,0)
 state.confirmed=true;state.fail=true;await assert.rejects(render().send.click(),/offline/)
 assert.equal(render().editor.value,'不带提及的回复');assert.equal(render().send.disabled,false)
})
