let avatarBase=''
function avatarSource(value,base){
  if(!value||!base)return ''
  try{
    const instance=new URL(base),url=new URL(value,instance.href+'/')
    if(url.username||url.password||url.origin!==instance.origin||!/^https?:$/.test(url.protocol))return ''
    return url.href
  }catch{return ''}
}
function GitAvatar({user,size}){
  const source=avatarSource(user?.avatar_url,avatarBase)
  const [failed,fail]=React.useState('')
  const label=user?.name||user?.username||'未分配'
  const hue=(Number(user?.id)||label.codePointAt(0))*137.5%360
  return h('span',{className:'gl-face',title:label,role:'img','aria-label':label,style:{width:size,height:size,fontSize:Math.round(size*.46),'--face-hue':hue}},
    source&&source!==failed?h('img',{src:source,alt:'',width:size,height:size,loading:'lazy',decoding:'async',referrerPolicy:'no-referrer',onError:()=>fail(source)}):Array.from(label)[0]?.toUpperCase())
}
function avatar(user,size=24){return h(GitAvatar,{user,size})}
