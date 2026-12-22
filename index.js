import {bridge} from './bridge.js'
import {createAuth} from './auth.js'
import {createDev} from './dev.js'
import {createAI} from './ai.js'
export const inject=['webServer','tools','credentials','agents','userQuestions','storage','workspaceRegistry']
export function apply(ctx){
  const auth=createAuth(ctx),dev=createDev(ctx,auth),ai=createAI(ctx,auth,dev)
  ctx.effect(()=>async()=>{await Promise.all([ai,dev,auth].map(mod=>mod.dispose?.()))})
  const methods={...auth.methods,...dev.methods,...ai.methods}
  for(const [name,fn] of Object.entries(methods)){
    if(/^(dev|ai)\./.test(name)&&name!=='ai.loginView')methods[name]=args=>auth.withSession(args.authSessionId,()=>fn(args))
  }
  methods['system.ping']=({capabilities}={})=>capabilities?{
    version:'1.2.2',folderPicker:typeof methods['dev.pickFolder']==='function',preflight:typeof methods['dev.preflight']==='function',rebind:typeof methods['dev.rebind']==='function',identity:typeof auth.withSession==='function'
  }:'1.2.2'
  ctx.effect(()=>ctx.webServer.register(bridge(methods)))
}
