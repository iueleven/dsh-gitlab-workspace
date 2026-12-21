;(()=>{
  const valid=color=>typeof color==='string'&&/^#[\da-f]{6}$/i.test(color)
  function paint(tag){
    if(!valid(tag?.color))return undefined
    const rgb=tag.color.slice(1).match(/../g).map(pair=>parseInt(pair,16)/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4)
    const light=.2126*rgb[0]+.7152*rgb[1]+.0722*rgb[2]>.179
    return {backgroundColor:tag.color,color:valid(tag.text_color)?tag.text_color:light?'#000000':'#ffffff'}
  }
  function useLabels(p){
    const result=useLoad(()=>all(`/projects/${enc(p)}/labels`,{include_ancestor_groups:true}),[p])
    const index=React.useMemo(()=>{
      const map=new Map()
      for(const tag of result.data||[])if(!map.has(tag.name)||tag.is_project_label)map.set(tag.name,tag)
      return map
    },[result.data])
    return {...result,index}
  }
  function Labels({items=[],index,onPick,action='筛选标签',fixed=[]}){
    if(!items?.length)return null
    return h('span',{className:'gl-labels'},items.map(item=>{
      const name=typeof item==='string'?item:item.name
      const tag=typeof item==='object'&&valid(item.color)?item:index?.get(name)
      const title=[name,tag?.description].filter(Boolean).join(' · ')
      const props={key:name,title,className:'gl-label',style:paint(tag)}
      return onPick&&!fixed.includes(name)?h('button',{...props,type:'button','aria-label':`${action} ${name}`,onClick:()=>onPick(name)},name,action==='移除标签'&&h('span',{'aria-hidden':true},'×')):h('span',props,name)
    }))
  }
  const selected=value=>value?value.split(',').filter(Boolean):[]
  function toggle(value,name){
    if(name==='None')return value==='None'?'':'None'
    const names=selected(value).filter(x=>x!=='None')
    return (names.includes(name)?names.filter(x=>x!==name):[...names,name]).join(',')
  }
  function LabelFilter({catalog,value='',change,fixed=[]}){
    const [open,setOpen]=React.useState(false),[search,setSearch]=React.useState('')
    const trigger=React.useRef(null),names=selected(value)
    const options=[...catalog.index.values()].filter(t=>!fixed.includes(t.name)&&t.name.toLowerCase().includes(search.trim().toLowerCase()))
    function close(){setOpen(false);setSearch('');trigger.current?.focus()}
    const pick=name=>change(toggle(value,name))
    const option=(name,label)=>h('button',{key:name,type:'button','aria-pressed':names.includes(name),onClick:()=>pick(name)},
      h('span',{className:'gl-label-check','aria-hidden':true},names.includes(name)&&glyph('ready',15)),label)
    return h('div',{className:'gl-label-filter',onKeyDown:e=>{if(open&&e.key==='Escape'){e.preventDefault();e.stopPropagation();close()}}},
      h('div',{className:'gl-label-bar'},h('button',{type:'button',ref:trigger,'aria-expanded':open,onClick:()=>open?close():setOpen(true)},open?'收起标签':'筛选标签'),
        fixed.length>0&&h('span',{className:'gl-labels'},'看板限定',h(Labels,{items:fixed,index:catalog.index})),
        names.map(name=>h('button',{type:'button',key:name,className:'gl-label',style:paint(catalog.index.get(name)),'aria-label':`移除筛选 ${name==='None'?'无标签':name}`,onClick:()=>pick(name)},name==='None'?'无标签':name,h('span',{'aria-hidden':true},'×'))),
        names.length>1&&h('small',null,'同时包含'),!!value&&btn('清空标签',()=>change(''),'link')),
      open&&h('div',{className:'gl-label-panel'},h('input',{type:'search',autoFocus:true,'aria-label':'查找标签',placeholder:'输入标签名，可多选',value:search,onChange:e=>setSearch(e.target.value)}),
        h('div',{className:'gl-label-options'},!fixed.length&&!search&&option('None','无标签'),
          options.map(t=>option(t.name,h(Labels,{items:[t]}))),catalog.loading?'正在读取标签…':catalog.error?btn('加载失败，重试',catalog.reload):!options.length&&'没有匹配的标签'),
        btn('完成',close,'gl-selected')))
  }
  Object.assign(pages,{Labels,LabelFilter,useLabels,toggleLabel:toggle})
})();
