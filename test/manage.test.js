import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
const source=['decision','manage'].map(k=>readFileSync(new URL(`../src/${k}.js`,import.meta.url),'utf8')).join('\n')
const now=new Date(2026,11,18,10)
const user={id:9,name:'甲'},other={id:11,name:'乙'}
function sample(id){return {
 project:{data:{id,path_with_namespace:'team/'+id}},members:{data:[user,other]},
 issues:{data:[{iid:1,title:'未分配',assignees:[]},{iid:2,title:'共同任务',assignees:[user,other],due_date:'2026-12-17',labels:['blocked'],updated_at:'2026-11-01'}]},
 mrs:{data:[{iid:1,title:'合并',author:user,reviewers:[other],has_conflicts:true}]},
 ci:{data:[{id:700,ref:'main'}]},milestones:{data:[{id:22,title:'已过期',due_date:'2026-12-17'},{id:23,title:'今天',due_date:'2026-12-18'},{id:24,title:'下月',due_date:'2027-01-18'}]}
}}
function fixture(request=async()=>[],selection=0,records={},prefs=new Map()){
 const pages={Reports:'Reports'},state=['','',records,0]
  const vars={pages,api:request,all:request,pref:key=>prefs.get(key)??selection,savePref:(key,value)=>prefs.set(key,value),AutoMore:'AutoMore',React:{useRef:current=>({current}),useState:init=>[typeof init==='function'?init():state.length?state.shift():init,()=>{}],useEffect:()=>{}},useLoad:()=>({data:[]}),
  glyph:x=>x,h:(tag,props,...kids)=>typeof tag==='function'?tag(props):({tag,...props,kids:kids.flat()}),btn:(text,onClick)=>({tag:'button',onClick,kids:[text]}),avatar:()=>null,badge:x=>x}
 new Function(...Object.keys(vars),source.replace('pages.Management=Management','Object.assign(pages,{Management,analyze,read,load,open,releaseTotals})'))(...Object.values(vars))
 return pages
}
const flatten=n=>n?.kids?[n,...n.kids.flatMap(flatten)]:[]
test('统计跨项目的开放任务，负责人和审查人分开计数',()=>{
 const {people,risks}=fixture().analyze([1,2],{1:sample(1),2:sample(2)},now)
 assert.equal(people.length,3)
 const member=people.find(x=>x.id===9)
 assert.deepEqual([member.issues.length,member.late.length,member.mrs.length,member.reviews.length],[2,2,2,0])
 assert.equal(people.find(x=>x.id===11).reviews.length,2)
 assert.equal(people.find(x=>!x.id).issues.length,2)
 assert.deepEqual(risks.find(x=>x.page==='issue'&&x.id===2).kinds,['late','stale','blocked'])
 assert.equal(risks.filter(x=>x.kinds.includes('soon')).length,2)
 assert.equal(risks.filter(x=>x.kinds.includes('milestone')).length,2)
 assert.ok(!risks.some(x=>x.id===24))
})
test('同编号风险定位到不同项目，项目历史 CI 不计为当前风险',()=>{
 const {open,analyze}=fixture(),calls=[]
 for(const risk of analyze([4,8],{4:sample(4),8:sample(8)},now).risks)open((page,{p,id})=>calls.push([page,p,id]),risk)
 for(const p of [4,8])for(const [page,id] of [['issue',1],['mr',1],['milestone',22]])assert.ok(calls.some(([k,x,y])=>k===page&&x===p&&y===id))
 assert.ok(!calls.some(([k])=>k==='pipeline'))
})
test('读取失败和加载中分开展示，保留成功项目和空数组',async()=>{
 const args=[],rows={1:{}}
 const {load,analyze}=fixture(async(path,q)=>{args.push([path,q]);if(path.endsWith('issues'))throw Error('403');return []})
 await load([[1,'issues'],[1,'ci'],[1,'mrs']],(p,k,r)=>rows[p][k]=r,()=>true)
 const r=analyze([1],rows,now)
 assert.deepEqual([...r.missing],['issues']);assert.ok(r.pending.has('members'));assert.ok(!r.pending.has('ci'))
 assert.equal(r.errors[0].error,'403');assert.deepEqual(rows[1].mrs.data,[])
 assert.equal(args.find(([path])=>path.endsWith('pipelines'))[1].status,'failed')
})
test('旧响应不覆盖新范围，限制同时读取数量',async()=>{
 let count=0,peak=0,live=true
 const {load}=fixture(async()=>{peak=Math.max(++count,peak);await Promise.resolve();live=false;count--;return []})
 await load(Array.from({length:30},(_,i)=>[i,'issues']),()=>assert.fail('stale response'),()=>live)
 assert.equal(peak,5)
})
test('选择项目后传递完整项目和首页参数给报表，汇总视图不重复挂载',()=>{
 const records={1:sample(1)},props={follow:[1,1],user,go:()=>{}}
 const tree=flatten(fixture(undefined,1,records).Management(props))
 const report=tree.find(x=>x.tag==='Reports')
 assert.ok(tree.indexOf(report)<tree.findIndex(x=>x.className==='mg-project'))
 assert.equal(report.project,records[1].project.data);assert.equal(report.p,1);assert.equal(report.user,user)
 const multi=flatten(fixture(undefined,0,records).Management(props))
 assert.ok(!multi.some(x=>x.tag==='Reports'));assert.equal(multi.filter(x=>x.className==='mg-project').length,1)
})
test('选择管理范围后重新挂载恢复同一项目，支持返回全部关注项目',()=>{
 const prefs=new Map(),props={follow:[1,2],user,go:()=>{}}
 const render=()=>flatten(fixture(undefined,0,{1:sample(1),2:sample(2)},prefs).Management(props))
 const change=value=>render().find(n=>n['aria-label']==='管理范围').onChange({target:{value}})
 change('2');assert.equal(render().find(n=>n.tag==='Reports').p,2)
 change('0');assert.equal(render().filter(n=>n.className==='mg-project').length,2)
})
test('AC07/08 逐项目去重，失败历史不挤占合并队列，未知不能误合并',()=>{
 const {analyze}=fixture(),records={}
 for(const p of [1,2,3]){
  const r=records[p]=sample(p),mr={iid:81,author:other,reviewers:[user],title:'同事的任务'}
  r.mrs.data=[mr,mr];r.ci.data=Array.from({length:6},(_,i)=>({id:i+1,status:'failed'}))
  r['mr:81']={data:{mr,key:p===1?'mine':'unknown',reasons:[]}}
 }
 const results=analyze([1,2,3],records,now)
 assert.deepEqual(results.queue.map(x=>x.decision.key),['mine','unknown','unknown'])
 assert.equal(results.people.find(x=>x.id===user.id).reviews.length,3)
 assert.ok(!results.risks.some(x=>x.kinds.includes('ci')))
 const tree=flatten(fixture(undefined,0,records).Management({follow:[1,2,3],user,go(){}}))
 assert.equal(tree.filter(n=>n.className==='mg-open').length,3)
 assert.equal(tree.filter(n=>n.kids?.includes('重试 !81')).length,2)
})
test('AC11 无截止日的版本受阻项不计作个人逾期，数字与清单一致',()=>{
 const r=sample(4),{analyze}=fixture()
 r.issues.data=[{iid:42,assignees:[user],labels:['status::blocked'],milestone:r.milestones.data[0]}]
 const result=analyze([4],{4:r},now)
 assert.deepEqual(result.risks.find(x=>x.page==='issue').kinds,['version','blocked'])
 assert.equal(result.people.find(x=>x.id===user.id).late.length,0)
})
test('版本下钻只查开放项；两个合并和一个缺口不改变 6/10',async()=>{
 const rows=Array.from({length:10},(_,i)=>({iid:i+1,state:i<6?'closed':'opened'})),requested=[]
 const {releaseTotals,loadVerification}=fixture(async path=>{
  requested.push(path);const iid=Number(path.split('/')[4]);if(iid===9)throw Error('403')
  return [{state:iid<=8?'merged':'opened'}]
 })
 const {count,closed,remaining}=releaseTotals([...rows,rows[7]])
 assert.deepEqual([count,closed,remaining.length],[10,6,4])
 const {verified,unknown}=await loadVerification(rows,4)
 assert.equal(requested.length,4);assert.deepEqual([...verified].sort(),[7,8]);assert.deepEqual([...unknown],[9])
 assert.equal(releaseTotals(rows).closed,6)
})
test('刷新失败保留旧对象及统计，但不保留可合并判断',()=>{
 const records=sample(1),{analyze}=fixture()
 records['mr:1']={data:{key:'mine',mr:records.mrs.data[0]}}
 records.mrs.retry=true
 assert.equal(analyze([1],{1:records},now).queue[0].decision.key,'pending')
 records.mrs={data:records.mrs.data,error:'403'}
 const r=analyze([1],{1:records},now)
 assert.equal(r.queue[0].decision.key,'unknown');assert.equal(r.people.find(x=>x.id===user.id).mrs.length,1)
 assert.equal(r.errors.length,1);assert.ok(!r.pending.has('decision'))
})
test('项目管理首屏保留统计入口和五种可下钻数字，数据缺失不能当作零',()=>{
 const project=sample(8),props={follow:[8],go(){},user}
 const read=()=>flatten(fixture(undefined,0,{8:project}).Management(props))
 const tree=read(),stats=tree.find(x=>x.className==='mg-counts')
 assert.ok(tree.some(n=>n.kids?.includes('查看项目统计')))
 assert.deepEqual(stats.kids.map(button=>button.kids[1].kids[0]),[2,1,1,3,2])
 for(const button of stats.kids){assert.equal(button.disabled,false);assert.equal(typeof button.onClick,'function')}
 project.members={error:'403'};project.ci={data:[]}
 const partial=read().find(x=>x.className==='mg-counts').kids
 assert.equal(partial[2].kids[1].kids[0],0);assert.equal(partial[4].disabled,true)
 assert.equal(partial[4].kids[1].kids[0],'加载失败')
})
