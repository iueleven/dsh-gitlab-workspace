export function bridge(methods) {
  return {kind:'exact',path:'/gitlab-workspace/v1/rpc',auth:'required',async handler(req,res,peer){
    function reply(status,value){
      const json=JSON.stringify(value)
      res.writeHead(status,{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store','X-Content-Type-Options':'nosniff'})
      res.end(json)
    }
    const {host,origin}=req.headers
    if(peer?.principal?.kind!=='owner' || req.method!=='POST' || !/^application\/json\b/i.test(req.headers['content-type']||'') || !host || ![`http://${host}`,`https://${host}`].includes(origin) || req.headers['x-gitlab-workspace']!=='1')return reply(403,{error:'请从本机 DSH 工作台打开'})
    try{
      let size=0;const parts=[]
      for await(const chunk of req){if((size+=chunk.length)>4194304)return reply(413,{error:'请求超过 4 MiB'});parts.push(chunk)}
      const {method,args={}}=JSON.parse(Buffer.concat(parts).toString())
      if(typeof method!=='string'||!Object.hasOwn(methods,method)||!args||typeof args!=='object'||Array.isArray(args))return reply(400,{error:'无效操作'})
      reply(200,{value:await methods[method](args)??null})
    }catch(error){reply(400,{error:String(error.message||'操作失败').slice(0,1800)})}
  }}
}
