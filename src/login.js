;(()=>{
  function Account({account,reauth,user,sessionId}) {
    React.useEffect(()=>{
      if(user||!sessionId)return
      const mark=visible=>rpc('ai.loginView',{sessionId,visible}).catch(()=>{})
      mark(true);return ()=>{mark(false)}
    },[user,sessionId])
    const [server,setServer]=React.useState(account.server)
    const [mode,setMode]=React.useState('auto')
    const [tokenPage,setTokenPage]=React.useState(null)
    const [clientId,setId]=React.useState(account.clientId || '')
    const [scope,setScope]=React.useState(account.scope || 'read_api')
    const [remember,setRemember]=React.useState(account.remembered)
    const [allowHttp,setHttp]=React.useState(false)
    const [ca,setCA]=React.useState('')
    const [error,setError]=React.useState(account.expired?'':account.error)
    const [busy,setBusy]=React.useState(false)
    const [flow,setFlow]=React.useState(null)
    const token=React.useRef(null)
    const pending=busy || !!flow
    const http=/^http:/i.test(server.trim())
    let base
    try {
      const u=new URL(server.trim())
      if (/^https?:$/.test(u.protocol) && !u.username && !u.password && !u.search && !u.hash) base=u.href.replace(/\/+$/,'')
    } catch {}
    const app=clientId.trim()||account.apps?.[base]||''
    const oauth=mode==='auto'&&!!app
    const link=(url,text)=>h('a',{href:url,target:'_blank',rel:'noopener noreferrer'},text)
    const field=(label,input)=>h('label',{className:'stack',style:{gap:5}},label,input)
    const check=(label,checked,onChange,disabled=false)=>h('label',{style:{display:'flex',alignItems:'baseline',gap:8}},h('input',{type:'checkbox',style:{width:'auto',flex:'none'},checked,disabled:pending||disabled,onChange:e=>onChange(e.target.checked)}),label)
    React.useEffect(()=>{
      if(!flow)return
      let active=true,timer
      async function poll(){
        try {
          const result=await rpc('auth.poll',{state:flow.state})
          if (!active) return
          if(result.pending) timer=setTimeout(poll,1200)
          else {setFlow(null);reauth()}
        } catch(e){if(active){setFlow(null);setError(e.message)}}
      }
      timer=setTimeout(poll,1200)
      return ()=>{active=false;clearTimeout(timer);rpc('auth.cancel',{state:flow.state}).catch(()=>{})}
    },[flow])
    async function submit(e){
      e.preventDefault()
      if (pending || !base) return
      setBusy(true);setError('')
      try {
        if (user && !await confirmAction('新账号通过验证后将替换当前登录和已保存的凭据。继续吗？')) return
        const args={server:server.trim(),ca:ca.trim(),allowHttp,remember,authSessionId:account.sessionId,scope}
        if(oauth)setFlow(await rpc('auth.oauth',{...args,clientId:app,browser:true}))
        else if(mode==='auto'){
          setTokenPage(await rpc('auth.tokenPage',args));setMode('pat')
        }
        else {
          const secret=token.current.value
          token.current.value=''
          await rpc('auth.login',{...args,token:secret})
          reauth()
        }
      } catch(e){setError(e.message)} finally {setBusy(false)}
    }
    async function logout(){
      if(!await confirmAction('退出工作台并清除本地登录凭据？GitLab 上的令牌仍然有效，可在个人设置中撤销。'))return
      try {await rpc('auth.logout',{authSessionId:account.sessionId})} finally {reauth('logout')}
    }
    return h('div',{className:'stack',style:{maxWidth:510,width:'100%',margin:'clamp(8px, 5vh, 50px) auto',overflowWrap:'anywhere'}},
      h('h2',null,user?'账号设置':account.expired?'重新授权 GitLab':'连接 GitLab'),
      !user&&account.expired&&h('div',{role:'alert'},'授权已失效。请使用原账号重新登录，返回后先核对 GitLab 上的结果。工作台不会自动重发未完成的更改。'),
      user&&h('div',{className:'stack',style:{paddingBottom:18,borderBottom:'1px solid var(--line)'}},
        h('div',{className:'row'},avatar(user,42),h('strong',null,user.name),'@'+user.username,badge((account.clientId?'OAuth':'个人访问令牌')+(account.scope?' · '+account.scope:''),'good')),
        (account.readOnly||account.scope==='read_api')&&h('div',{role:'status'},'当前授权只读。创建或修改内容需要 api 范围和相应项目权限。'),
        h('div',null,account.server),h('div',{className:'muted'},account.remembered?'已使用 Windows 加密保存':'仅本次运行有效',account.customCA?' · 已添加内网 CA':''),
        h('div',{className:'row'},btn('验证连接',async()=>{const a=await rpc('auth.status',{verify:true});if(!a.user||a.sessionId!==account.sessionId)reauth();else notify(a.error || '已连接 GitLab')} ,'',pending),btn('退出并清除凭据',logout,'danger',pending))),
      user&&h(PipelineSetting,{account}),
      user&&btn('清除本地数据并退出',async()=>{
        if(!await confirmAction('清除当前账号的今日计划（含顺延事项）、首页偏好、最近项目、仓库与会话关联以及登录凭据？本地代码、DSH 对话和 GitLab 数据将保留。'))return
        await rpc('dev.clear',{authSessionId:account.sessionId})
        localStorage.removeItem(`glw.dashboard.v1:${account.server}:${user.id}`)
        localStorage.removeItem(`glw.plan.v1:${account.server}/${user.id}`)
        for(const key of Object.keys(localStorage))if(key.startsWith(prefKey('')))localStorage.removeItem(key)
        try{await rpc('auth.logout',{authSessionId:account.sessionId})}finally{reauth('logout')}
      },'danger',pending),
      user&&h('h3',null,'切换账号或重新授权'),
      h('form',{className:'stack',onSubmit:submit,autoComplete:'off'},
        field('GitLab 实例地址',h('input',{required:true,type:'url',value:server,disabled:pending,onChange:e=>{setServer(e.target.value);setHttp(false);setCA('');setId('');setTokenPage(null);setMode('auto');if(token.current)token.current.value=''}})),
        !base&&h('small',{className:'error'},'请输入完整的 HTTP 或 HTTPS 实例地址。'),
        http?check('HTTP 会明文传输凭据。我已确认网络可信，允许此次连接。',allowHttp,setHttp):
          h('details',null,h('summary',null,'内网证书（可选）'),h('p',{className:'muted'},'默认使用系统信任的证书。如需额外信任内部 CA，请粘贴 PEM 公共证书，请勿提供私钥。'),field('CA 证书',h('textarea',{rows:4,value:ca,onChange:e=>setCA(e.target.value),disabled:pending,spellCheck:false}))),
        mode==='pat'?h(React.Fragment,null,
          tokenPage&&h('div',{role:'status'},tokenPage.opened?'已请求打开默认浏览器。':'浏览器未能打开。',link(tokenPage.url,'打开 GitLab 令牌页'),'，创建后将令牌粘贴到下方。'),
          field('个人访问令牌',h('input',{type:'password',ref:token,autoComplete:'off',required:true,disabled:pending,placeholder:'粘贴 GitLab 令牌'})),
          h('div',{className:'muted'},'只读访问选择 read_api，创建和修改内容需要 api。选择读写不会扩大令牌权限。',base&&link(base+'/-/user_settings/personal_access_tokens','创建令牌'))):
          h(React.Fragment,null,
            h('div',null,oauth?'将在默认浏览器中打开 GitLab，确认授权后自动登录。':'当前实例未预设团队授权。将打开默认浏览器，创建个人令牌后粘贴一次即可。'),
            h('details',null,h('summary',null,'团队 OAuth 设置（可选）'),field('公开应用 ID',h('input',{value:clientId,onChange:e=>setId(e.target.value),disabled:pending,placeholder:account.apps?.[base]||'Application ID'})),h('p',null,'在 GitLab ',base?link(base+'/-/user_settings/applications','应用设置'):'应用设置',' 中创建非机密应用，勾选所需范围，将回调地址设为'),h('code',{style:{userSelect:'all'}},'http://127.0.0.1:49527/oauth/callback')),
          ),
        field('访问范围',h('select',{value:scope,onChange:e=>setScope(e.target.value),disabled:pending},h('option',{value:'read_api'},'只读 · read_api'),h('option',{value:'api'},'读写 · api'))),
        account.canRemember?check('记住登录，使用当前 Windows 账号加密保存',remember,setRemember):h('div',{className:'muted'},'当前环境仅支持临时登录。'),
        error&&h('div',{className:'error',role:'alert'},error),
        flow?h('div',{className:'row'},link(flow.url,flow.opened?'重新打开授权页':'点击打开授权页'),h('span',{role:'status'},'等待授权，5 分钟内有效'),btn('取消',()=>setFlow(null))):
        h('div',{className:'row'},h('button',{type:'submit',className:'primary',disabled:pending||!base||(http&&!allowHttp)},busy?'正在连接…':oauth?'使用默认浏览器授权':mode==='auto'?'在浏览器中创建令牌':'验证并登录'),
          btn(mode==='pat'?'返回浏览器登录':'已有令牌',()=>{setMode(mode==='pat'?'auto':'pat');setError('');setTokenPage(null)},'link',pending),
          !user&&account.error&&!account.expired&&btn('重试连接',()=>reauth(),'',pending),!user&&(account.error||account.remembered)&&btn('清除本地凭据',logout,'danger',pending))))
  }
  pages.login=pages.settings=Account
})();
