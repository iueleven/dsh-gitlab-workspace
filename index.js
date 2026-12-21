import {bridge} from './bridge.js'
import {createAuth} from './auth.js'
import {createDev} from './dev.js'
import {createAI} from './ai.js'
export const inject=['webServer','tools','credentials','agents','userQuestions','storage','workspaceRegistry']
export function apply(ctx){
  const auth=createAuth(ctx),dev=createDev(ctx,auth),ai=createAI(ctx,auth,dev)
  ctx.effect(()=>async()=>{await Promise.all([ai,dev,auth].map(mod=>mod.dispose?.()))})
  const methods={...auth.methods,...dev.methods,...ai.methods}
  methods['system.ping']=({capabilities}={})=>capabilities?{
    version:'1.1.1',folderPicker:typeof methods['dev.pickFolder']==='function',preflight:typeof methods['dev.preflight']==='function'
  }:'1.1.1'
  ctx.effect(()=>ctx.webServer.register(bridge(methods)))
}
