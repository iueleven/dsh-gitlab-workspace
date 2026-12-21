import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
const source=readFileSync(new URL('../src/manage.js',import.meta.url),'utf8')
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
 const vars={pages,api:request,all:request,pref:key=>prefs.get(key)??selection,savePref:(key,value)=>prefs.set(key,value),AutoMore:'AutoMore',React:{useState:init=>[typeof init==='function'?init():state.length?state.shift():init,()=>{}],useEffect:()=>{}},useLoad:()=>({data:[]}),
  h:(tag,props,...kids)=>typeof tag==='function'?tag(props):({tag,...props,kids:kids.flat()}),btn:(text,onClick)=>({tag:'button',onClick,kids:[text]}),avatar:()=>null,badge:x=>x}
 new Function(...Object.keys(vars),source.replace('pages.Management=Management','Object.assign(pages,{Management,analyze,read,load,open})'))(...Object.values(vars))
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
test('同编号风险可定位到不同项目，流水线、里程碑和 MR 使用正确路由',()=>{
 const {open,analyze}=fixture(),calls=[]
 for(const risk of analyze([4,8],{4:sample(4),8:sample(8)},now).risks)open((page,{p,id})=>calls.push([page,p,id]),risk)
 for(const p of [4,8])for(const [page,id] of [['issue',1],['mr',1],['pipeline',700],['milestone',22]])assert.ok(calls.some(([k,x,y])=>k===page&&x===p&&y===id))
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
