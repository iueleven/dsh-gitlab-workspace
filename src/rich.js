// GitLab Markdown subset. Untrusted text stays in React text nodes, never HTML.
function md(text,project){
  let base
  try {
    const url=new URL(project?.web_url)
    if(/^https?:$/.test(url.protocol)&&!url.username&&!url.password){
      url.search='';url.hash='';url.pathname=url.pathname.replace(/\/?$/,'/');base=url
    }
  } catch {}
  function destination(raw,image){
    if(!raw||/[\s\\\x00-\x1f]/.test(raw)||raw.startsWith('//'))return
    try {
      // GitLab issue uploads use the project's /uploads route, including on subpath installs.
      const url=new URL(raw.startsWith('/uploads/')?'.'+raw:raw,base)
      if(!/^https?:$/.test(url.protocol)||url.username||url.password)return
      if(image&&url.origin!==base?.origin)return
      return url.href
    } catch {}
  }
  function inline(s,depth=0,links=true){
    if(depth>5||s.length>32768)return s
    const result=[]
    const tokens=/\\[\\`*_~\[\]|]|`[^`\n]+`|!?\[[^\[\]\n]{0,512}\]\((?:[^\s()]|\([^()\s]*\))+(?: +"[^"\n]*")?\)|\*\*\*[^*\n]+\*\*\*|\*\*[^*\n]+\*\*|__[^_\n]+__|~~[^~\n]+~~|\*[^*\n]+\*|(?<![\p{L}\d])_[^_\n]+_(?![\p{L}\d])|https?:\/\/[^\s<>\[\]]+|<br\s*\/?>|(?<![\w./\\#-])#[1-9]\d*\b/giu
    let pos=0
    for(const match of s.matchAll(tokens)){
      const key=match.index,t=match[0]
      if(key>pos)result.push(s.slice(pos,key))
      pos=key+t.length
      if(t[0]==='\\')result.push(t.slice(1))
      else if(t[0]==='`')result.push(h('code',{key},t.slice(1,-1)))
      else if(t[0]==='<')result.push(h('br',{key}))
      else if(t[0]==='#')result.push(links&&base?h('a',{key,href:destination('-/issues/'+t.slice(1)),target:'_blank',rel:'noopener noreferrer'},t):t)
      else if(t[0]==='['||t[0]==='!'||/^http/i.test(t)){
        const image=t[0]==='!', split=t.indexOf('](')
        const caption=split<0?'':t.slice(image?2:1,split)
        const raw=split<0?t.replace(/[.,;!?)，。；！]+$/u,''):t.slice(split+2,-1).replace(/ +"[^"]*"$/,'')
        const url=destination(raw,image)
        if(!links||!url)result.push(t)
        else if(image)result.push(h('img',{key,src:url,alt:caption,loading:'lazy',decoding:'async',referrerPolicy:'no-referrer'}))
        else {
          result.push(h('a',{key,href:url,target:'_blank',rel:'noopener noreferrer'},caption?inline(caption,depth+1,false):raw))
          if(split<0)result.push(t.slice(raw.length))
        }
      } else {
        const n=t.startsWith('***')?3:t[0]===t[1]?2:1
        const content=inline(t.slice(n,-n),depth+1,links)
        result.push(h(t[0]==='~'?'del':n===1?'em':'strong',{key},n===3?h('em',null,content):content))
      }
    }
    if(pos<s.length)result.push(s.slice(pos))
    return result
  }
  // Pipe characters escaped or enclosed in an inline code span belong to the cell.
  function cells(line){
    const s=line.trim(),out=[]
    let cell=''
    for(let i=s.startsWith('|')?1:0;i<s.length;i++){
      if(s[i]==='\\'&&i+1<s.length){cell+=s[i]+s[++i];continue}
      if(s[i]==='`'){
        const end=s.indexOf('`',i+1)
        if(end>i){cell+=s.slice(i,end+1);i=end;continue}
      }
      if(s[i]==='|'){out.push(cell.trim());cell=''}else cell+=s[i]
    }
    if(cell||!s.endsWith('|'))out.push(cell.trim())
    return out
  }
  const list=/^( *)([-+*]|\d{1,9}[.)]) +(.+)$/
  const fence=/^ {0,3}(`{3,}|~{3,})(.*)$/
  const quote=/^ {0,3}> ?/
  const heading=/^ {0,3}(#{1,6})\s+(.+)$/
  const rule=/^ {0,3}(?:-{3,}|\*{3,}|_{3,})\s*$/
  function table(lines,i){
    if(!lines[i]?.includes('|')||!lines[i+1]?.includes('|'))return
    const divider=cells(lines[i+1])
    if(!divider.length||divider.length>128||!divider.every(x=>/^:?-+:?$/.test(x)))return
    const headers=cells(lines[i])
    if(headers.length===divider.length)return {headers,align:divider.map(x=>x.endsWith(':')?(x.startsWith(':')?'center':'right'):'left')}
  }
  function blocks(lines,depth=0){
    if(depth>8)return lines.join('\n')
    const parts=[]
    let i=0
    while(i<lines.length){
      const key=i,line=lines[i++]
      if(!line.trim())continue
      const code=line.match(fence),title=line.match(heading),item=line.match(list)
      if(code){
        const chunk=[],close=new RegExp('^ {0,3}'+code[1][0]+'{'+code[1].length+',}\\s*$')
        while(i<lines.length&&!close.test(lines[i]))chunk.push(lines[i++])
        i++
        const lang=code[2].trim().split(/\s/)[0]
        parts.push(h('pre',{key},lang&&h('span',{className:'gl-lang'},lang),h('code',null,chunk.join('\n'))))
      } else if(title)parts.push(h('h'+title[1].length,{key},inline(title[2].replace(/ +#+\s*$/,''))))
      else if(rule.test(line))parts.push(h('hr',{key}))
      else if(quote.test(line)){
        const linesInQuote=[line.replace(quote,'')]
        while(i<lines.length&&quote.test(lines[i]))linesInQuote.push(lines[i++].replace(quote,''))
        parts.push(h('blockquote',{key},blocks(linesInQuote,depth+1)))
      } else if(item){
        const ordered=/^\d/.test(item[2]),indent=item[1].length,items=[]
        i=key
        while(i<lines.length){
          const marker=lines[i].match(list)
          if(!marker||marker[1].length!==indent||/^\d/.test(marker[2])!==ordered)break
          const task=marker[3].match(/^\[([ xX])\](?: |$)/),row=i++
          const body=[marker[3].slice(task?.[0].length||0)]
          while(i<lines.length&&lines[i].search(/\S/)>indent)body.push(lines[i++].slice(indent+2))
          items.push(h('li',{key:row,className:task?'gl-check':undefined},task&&h('input',{type:'checkbox',checked:task[1]!==' ',disabled:true,'aria-label':body[0]}),blocks(body,depth+1)))
        }
        parts.push(h(ordered?'ol':'ul',{key,start:ordered?parseInt(item[2],10):undefined},items))
      } else {
        const grid=table(lines,key)
        if(grid){
          i++
          const row=(values,index,tag)=>h('tr',{key:index},grid.align.map((textAlign,col)=>h(tag,{key:col,scope:tag==='th'?'col':undefined,style:{textAlign}},inline(values[col]||''))))
          const rows=[]
          while(i<lines.length&&lines[i].includes('|')&&lines[i].trim()&&!fence.test(lines[i]))rows.push(row(cells(lines[i]),i++,'td'))
          parts.push(h('div',{key,className:'gl-rich-table',tabIndex:0,role:'region','aria-label':'表格'},h('table',null,h('thead',null,row(grid.headers,key,'th')),h('tbody',null,rows))))
        } else {
          const paragraph=[line]
          while(i<lines.length&&lines[i].trim()&&![list,fence,quote,heading,rule].some(re=>re.test(lines[i]))&&!table(lines,i))paragraph.push(lines[i++])
          parts.push(h('p',{key},paragraph.map((s,j)=>h('span',{key:j},j>0&&h('br'),inline(s)))))
        }
      }
    }
    return parts
  }
  return h('div',{className:'gl-rich'},blocks(String(text??'').replace(/\r\n?/g,'\n').split('\n')))
}

const mrIssueModes={link:['关联','Refs'],close:['关闭','Closes'],resolve:['解决','已解决（保留开放）'],both:['解决并关闭','Resolves']}
function mrIssueNumbers(text){
  const parts=text.trim().split(/[\s,，、]+/)
  if(!parts.every(x=>/^#?[1-9]\d*$/.test(x)&&Number.isSafeInteger(Number(x.replace(/^#/,'')))))return []
  return [...new Set(parts.map(x=>Number(x.replace(/^#/,''))))]
}
function mrIssueDraft(value,ids,mode){
  const rows=value.split('\n'),seen=new Map(),added=[],conflicts=[]
  let fence=''
  for(const [index,line] of rows.entries()){
    const block=/^ {0,3}(`{3,}|~{3,})/.exec(line)?.[1]
    if(fence){if(block?.startsWith(fence)&&line.trim()===block)fence='';continue}
    if(block){fence=block;continue}
    if(/^(?: {4}|\t)/.test(line))continue
    const standalone=/^(?:Refs|Closes|Resolves|Fixes|已解决（保留开放）) #([1-9]\d*)\s*$/i.exec(line)
    for(const match of line.replace(/`[^`]*`/g,' ').matchAll(/(?<![\w./\\#-])#([1-9]\d*)\b/g)){
      const id=Number(match[1]);seen.set(id,!seen.has(id)&&standalone?index:-1)
    }
  }
  for(const id of new Set(ids)){
    const line=`${mrIssueModes[mode][1]} #${id}`
    if(!seen.has(id))added.push(line)
    else if(seen.get(id)<0)conflicts.push('#'+id)
    else rows[seen.get(id)]=line
  }
  if(conflicts.length)return {error:`${conflicts.join('、')} 已在正文中引用，请直接编辑原文，检查是否包含关单关键词。`}
  if(fence&&added.length)return {error:'请先结束描述中的代码块。'}
  const before=rows.join('\n')
  return {text:before+(added.length&&before&&!before.endsWith('\n')?'\n\n':'')+added.join('\n')}
}
function MrIssuePicker({p,value,insert}){
  const [mode,choose]=React.useState('link'),[typed,type]=React.useState(''),[search,find]=React.useState(''),[selected,set]=React.useState([])
  const numbers=mrIssueNumbers(typed),ids=[...new Set([...selected,...numbers])]
  const result=useLoad(()=>{
    const iids=mrIssueNumbers(search)
    return api(`/projects/${p}/issues`,{scope:'all',order_by:'updated_at',per_page:20,...(iids.length?{iids}:search?{search,in:'title'}:{state:'opened'})})
  },[p,search])
  const draft=mrIssueDraft(value,ids,mode)
  const preview=ids.length?ids.map(id=>`${mrIssueModes[mode][1]} #${id}`).join('\n'):''
  function toggle(id){
    if(numbers.length)type('')
    set(ids.includes(id)?ids.filter(x=>x!==id):[...ids,id])
  }
  return h('section',{className:'gl-mr-issues','aria-label':'插入 Issue 引用'},
    h('div',{role:'group','aria-label':'引用方式',className:'row'},Object.entries(mrIssueModes).map(([key,[name]])=>h('button',{type:'button',key,'aria-pressed':mode===key,onClick:()=>choose(key)},name))),
    h('small',null,'只修改描述。「关联」和「解决」不生成关单指令。Closes、Resolves 或 Fixes 可能触发关单，实际结果取决于 GitLab 规则、目标分支及提交消息。'),
    h('div',{className:'row'},h('input',{type:'search',value:typed,'aria-label':'搜索项目 Issue 或输入编号',placeholder:'搜标题，或输入 #12、#34',onChange:e=>type(e.target.value),onKeyDown:e=>{if(e.key==='Enter'&&!e.isComposing){e.preventDefault();find(typed.trim())}}}),
      h('button',{type:'button',onClick:()=>find(typed.trim())},'搜索')),
    loadView(result,items=>h('div',{className:'gl-mr-options'},items.length?items.map(x=>h('label',{key:x.iid},h('input',{type:'checkbox',checked:ids.includes(x.iid),onChange:()=>toggle(x.iid)}),h('small',null,'#'+x.iid),x.title,x.state==='closed'&&h('small',null,'已关闭'))):h('small',null,'没有匹配项，可直接输入编号。'))),
    ids.length>0&&h('code',null,preview),
    draft.error&&h('small',{role:'alert',className:'error'},draft.error),
    h('div',{className:'row'},h('small',null,ids.length?`已选 ${ids.length} 项`:'可多选，或用逗号分隔编号'),
      ids.length>0&&h('button',{type:'button',onClick:()=>{set([]);type('');find('')}},'清空'),
      h('button',{type:'button',className:'primary',disabled:!ids.length||!!draft.error||draft.text===value,onClick:()=>insert(draft.text)},draft.text===value&&ids.length?'已插入':'插入描述')))
}
function useDiscussions(base){
  const result=useLoad(()=>all(base+'/discussions'),[base])
  const [added,update]=React.useState([])
  function append(thread,note){
    if(!note?.id){result.reload();return}
    update(old=>[...old,{base,thread,note}])
  }
  const reload=()=>{update([]);result.reload()}
  if(!added.length||!result.data)return {...result,append,reload}
  const data=result.data.map(d=>{
    const extra=added.filter(a=>a.base===base&&a.thread===d.id&&!d.notes.some(n=>n.id===a.note.id))
    return extra.length?{...d,notes:d.notes.concat(extra.map(a=>a.note))}:d
  })
  return {...result,data,append,reload}
}
function NoteReply({base,thread,note,project,append}){
  const [draft,set]=React.useState(null),[busy,lock]=React.useState(false)
  const mention=note.author?.username?'@'+note.author.username:''
  const label='回复 '+(mention||note.author?.name||'该评论')
  if(note.system||!thread.id)return null
  if(draft===null)return h('button',{type:'button',className:'link','aria-label':label,onClick:()=>set(mention?mention+' ':'')},'回复')
  const empty=!draft.trim()||draft.trim()===mention
  async function send(){
    if(empty||busy)return
    lock(true)
    try{
      if(!await confirmAction(`确认${label}？\n${draft}`))return
      const posted=await api(`${base}/discussions/${enc(thread.id)}/notes`,{},'POST',{body:draft})
      append(thread.id,posted);set(null);notify('回复已发送')
    }finally{lock(false)}
  }
  return h('div',{className:'stack',style:{gap:8,marginTop:8}},
    h(RichEditor,{label,project,value:draft,onChange:set,autoFocus:true,readOnly:busy}),
    h('div',{className:'row'},btn('发送回复',send,'primary',busy||empty),btn('取消回复',()=>set(null),'link',busy)))
}
function RichEditor({value='',onChange,label='描述',project,issueProject,autoFocus=false,readOnly=false}){
  value=String(value??'')
  const [preview,setPreview]=React.useState(false),[picker,showPicker]=React.useState(false)
  const input=React.useRef(null),selection=React.useRef(null)
  React.useLayoutEffect(()=>{
    if(!selection.current||!input.current||preview)return
    input.current.focus();input.current.setSelectionRange(...selection.current);selection.current=null
  })
  const tools=[
    ['标题','## ','标题'],['粗体','**','粗体','**','b'],['斜体','*','斜体','*','i'],['删除线','~~','删除线','~~'],
    ['引用','> ','引用内容'],['列表','- ','列表项'],['编号','1. ','列表项'],['任务','- [ ] ','任务'],
    ['链接','[','链接文字','](https://)','k'],['图片','![','图片说明','](/uploads/)'],
    ['行内代码','`','代码','`'],['代码块','```\n','代码','\n```'],['表格','| ','列名',' | 状态 |\n| --- | --- |\n| 内容 | 待处理 |']
  ]
  function format([name,left,placeholder,right]){
    const node=input.current
    let start=node.selectionStart,end=node.selectionEnd
    let picked=value.slice(start,end),insert,offset,length
    if(!right){
      start=start?value.lastIndexOf('\n',start-1)+1:0
      const next=value.indexOf('\n',Math.max(start,end-1))
      end=next<0?value.length:next
      const rows=value.slice(start,end).split('\n')
      const remove=rows.every(s=>name==='编号'?/^\d+\. /.test(s):s.startsWith(left))
      insert=rows.map((s,i)=>remove?(name==='编号'?s.replace(/^\d+\. /,''):s.slice(left.length)):(name==='编号'?(i+1)+'. ':left)+(s||placeholder)).join('\n')
      offset=remove?0:left.length;length=insert.length-offset
    } else if(left===right&&start>=left.length&&value.slice(start-left.length,start)===left&&value.slice(end,end+right.length)===right){
      start-=left.length;end+=right.length;insert=picked;offset=0;length=picked.length
    } else {
      const block=name==='表格'||name==='代码块'
      if(block&&start>0&&value[start-1]!=='\n')left='\n'+left
      if(block&&end<value.length&&value[end]!=='\n')right+='\n'
      if(name==='表格')picked=picked.replace(/\n/g,' ').replace(/\|/g,'\\|')
      const content=picked||placeholder
      insert=left+content+right;offset=left.length;length=content.length
      if(name==='链接'||name==='图片'){offset+=length+2;length=right.length-3}
    }
    selection.current=[start+offset,start+offset+length]
    onChange(value.slice(0,start)+insert+value.slice(end))
  }
  function keydown(e){
    if(!(e.ctrlKey||e.metaKey)||e.altKey||e.isComposing)return
    const item=tools.find(t=>t[4]===e.key.toLowerCase())
    if(item){e.preventDefault();e.stopPropagation();format(item)}
  }
  return h('div',{className:'gl-editor'},
    h('div',{className:'gl-editor-heading'},h('strong',null,label),h('div',{role:'group','aria-label':'编辑模式'},['编辑','预览'].map((name,i)=>h('button',{key:name,type:'button','aria-pressed':preview===!!i,onClick:()=>setPreview(!!i)},name)))),
    h('div',{className:'gl-editor-body'},
      h('div',{hidden:preview},
        h('div',{role:'group','aria-label':'Markdown 格式',className:'gl-editor-tools'},tools.map(tool=>{
          const [name,,,,key]=tool
          const title=key?name+' (Ctrl+'+key.toUpperCase()+')':name
          return h('button',{key:name,type:'button',disabled:readOnly,title,'aria-label':title,onMouseDown:e=>e.preventDefault(),onClick:()=>format(tool)},h(({粗体:'strong',斜体:'em',删除线:'del'})[name]||'span',null,name))
        }),issueProject&&h('button',{type:'button',className:'gl-issue-tool','aria-expanded':picker,onClick:()=>showPicker(!picker)},'关联 Issue')),
        issueProject&&picker&&h(MrIssuePicker,{p:issueProject,value,insert:text=>{selection.current=[text.length,text.length];onChange(text);showPicker(false)}}),
        h('textarea',{ref:input,value,autoFocus,readOnly,'aria-label':label,rows:label.includes('描述')?10:5,onChange:e=>onChange(e.target.value),onKeyDown:readOnly?undefined:keydown,placeholder:'输入 Markdown，或选中文字后使用上方工具栏'})),
      preview&&h('div',{className:'gl-editor-preview'},value.trim()?md(value,project):h('span',{className:'muted'},'暂无内容可预览'))))
}
