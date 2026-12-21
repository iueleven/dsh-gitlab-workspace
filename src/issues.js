;(() => {
  const {useState} = React;
  const row = (...children) => h('div',{className:'row'},...children);
  const stack = (...children) => h('div',{className:'stack'},...children);
  const hint = text => h('span',{className:'muted'},text);
  const field = (name, value, change, type='text', extra={}) => h('label',{className:'stack'},name,
    h(type==='textarea'?'textarea':'input', {type:type==='textarea'?undefined:type,value:value??'',
      onChange:e=>change(e.target.value),...extra}));
  const pick = (name, value, change, options, extra={}) => h('label',{className:'stack'},name,
    h('select',{value:value??'',onChange:e=>change(e.target.value),...extra},options.map(([v,label])=>h('option',{key:v,value:v},label))));
  const root = p => `/projects/${enc(p)}`;
  const person = u => u ? `${u.name || u.username} (@${u.username})` : '未分配';
  const date = s => s ? new Date(s).toLocaleString('zh-CN') : '';
  const labels = i => (i.labels||[]).map(l=>typeof l==='string'?l:l.name);
  const names = i => (i.assignees||[]).map(person).join('、') || '未分配';
  const clean = obj => Object.fromEntries(Object.entries(obj).filter(([,v])=>v!=='' && v!=null));
  const merge = (set,key) => value=>set(o=>({...o,[key]:value}));
  const visit = (props,page,id,more={}) => () => props.go(page,{p:props.route.p,id,...more});
  const noteError = result => result.error && h('div',{className:'error'},result.error,btn('重试',result.reload));
  const done = i => i.state==='closed';
  const faces = (users=[]) => users.length>0&&h('span',{className:'is-faces',title:users.map(person).join('、')},
    users.slice(0,3).map(u=>h('span',{key:u.id,'aria-label':person(u)},avatar(u,24))),users.length>3&&hint(`+${users.length-3}`));
  const section = (cls,...children) => h('div',{className:cls},...children);
  function issueRow(props,i,index,onPick) {
    return h('article',{key:i.id,className:'gl-issue-line'},h('span',{className:done(i)?'muted':'good',title:done(i)?'已关闭':'开放中'},glyph(done(i)?'ready':'issues')),h('div',null,
      row(btn(i.title,visit(props,'issue',i.iid),'gl-issue-name'),i.confidential&&badge('机密','warn')),
      section('is-record-meta',hint('#'+i.iid),i.milestone&&btn(i.milestone.title,visit(props,'milestone',i.milestone.id),'link'),
        i.due_date&&hint(`截止 ${i.due_date}`),!!i.user_notes_count&&hint(`${i.user_notes_count} 条评论`)),
      h(pages.Labels,{items:i.labels,index,onPick})),faces(i.assignees),!done(i)&&btn('开发',visit(props,'develop',i.iid),'is-subtle'));
  }
  function useChoices(p) {
    const members=useLoad(()=>all(root(p)+'/members/all'),[p]);
    const tags=pages.useLabels(p);
    const milestones=useLoad(()=>all(root(p)+'/milestones',{include_ancestors:true}),[p]);
    return {members:members.data||[],catalog:tags,tags:[...tags.index.values()],milestones:milestones.data||[],errors:stack(...[members,tags,milestones].map(noteError))};
  }
  function filters(props,c,q,set,board=false) {
    const update=k=>merge(set,k);
    return h('div',{className:'gl-filter-grid'},row(board&&field('搜索标题或描述',q.search,update('search'),'search'),
      pick('负责人',q.assignee_id,update('assignee_id'),[['','全部'],['None','未分配'],[props.user.id,'我'],...c.members.filter(u=>u.id!==props.user.id).map(u=>[u.id,person(u)])]),
      pick('里程碑',q.milestone,update('milestone'),[['','全部'],['None','未设置'],...c.milestones.map(m=>[m.title,m.title])]),
      !board&&pick('创建人',q.author_id,update('author_id'),[['','全部'],[props.user.id,'我'],...c.members.filter(u=>u.id!==props.user.id).map(u=>[u.id,person(u)])]),
      !board&&pick('排序',q.order_by,update('order_by'),[['updated_at','最近更新'],['created_at','最近创建'],['due_date','截止日期'],['priority','优先级']])),c.errors);
  }
  // Scope applied filters to the navigation entry, not every visit to a project.
  const previousFilters=new WeakMap();
  function useFilters(route,initial){
    const [q,set]=useState(previousFilters.get(route)||initial),[query,commit]=useState(q);
    function apply(next){previousFilters.set(route,next);commit(next)}
    function change(value){set({...q,labels:value});apply({...query,labels:value})}
    return {q,set,query,apply,change};
  }
  function Issues(props) {
    const {p,milestone,assignee}=props.route, choices=useChoices(p);
    const defaults={scope:'all',state:'opened',order_by:'updated_at'};
    const {q,set,query,apply,change}=useFilters(props.route,{...defaults,milestone,assignee_id:assignee,labels:props.route.labels,state:props.route.state||defaults.state});
    const list=useFeed(page=>api(root(p)+'/issues',{...clean(query),sort:query.order_by==='due_date'?'asc':'desc',page,per_page:30}),[p,query],30);
    function filter(next){set(next);apply({...next})}
    const [expanded,expand]=useState(false)
    const count=Object.keys(clean(query)).filter(k=>query[k]!==defaults[k]).length
    const mine=query.assignee_id==props.user.id,author=query.author_id==props.user.id
    return stack(section('is-list-head',h('div',{role:'group','aria-label':'议题状态',className:'is-states'},
      ...[['opened','开放中'],['closed','已关闭'],['all','全部']].map(([value,title])=>h('button',{type:'button',key:value,'aria-pressed':query.state===value,onClick:()=>{set({...q,state:value});apply({...query,state:value})}},title))),
      btn('转到看板',visit(props,'boards',undefined,{milestone:query.milestone,assignee:query.assignee_id,labels:query.labels}),'link')),
      h('form',{className:'row gl-filterbar is-search',onSubmit:e=>{e.preventDefault();filter(q);expand(false)}},
      h('input',{type:'search',placeholder:'搜索标题或描述','aria-label':'搜索议题',value:q.search||'',onChange:e=>set({...q,search:e.target.value})}),h('button',{type:'submit'},'搜索'),
      btn('分配给我',()=>filter({...q,assignee_id:mine?'':props.user.id,author_id:''}),mine?'gl-selected':''),btn('我创建的',()=>filter({...q,author_id:author?'':props.user.id,assignee_id:''}),author?'gl-selected':''),
      btn((expanded?'收起':'更多筛选')+(count?` · ${count}`:''),()=>expand(!expanded),expanded?'gl-selected':''),!!count&&btn('重置',()=>filter(defaults),'link')),
      h(pages.LabelFilter,{catalog:choices.catalog,value:query.labels,change}),
      expanded&&h('div',{className:'gl-filters stack'},filters(props,choices,q,set),row(btn('应用筛选',()=>{filter(q);expand(false)},'primary'),btn('取消',()=>{set(query);expand(false)}))),
      loadView(list,items=>stack(items.length?section('is-list',items.map(i=>issueRow(props,i,choices.catalog.index,name=>change(pages.toggleLabel(query.labels,name))))):section('is-empty',hint('没有匹配的议题'),!!count&&btn('清空筛选',()=>filter(defaults),'link')),h(FeedEnd,{feed:list}))));
  }
  function editorState(i) {
    return {title:i.title||'',description:i.description||'',labels:Array.isArray(i.labels)?labels(i).join(', '):i.labels||'',
      milestone_id:i.milestone_id||i.milestone?.id||'',due_date:i.due_date||'',confidential:!!i.confidential,
      assignee_ids:(i.assignee_ids||i.assignees?.map(u=>u.id)||(i.assignee_id?[i.assignee_id]:[])).map(Number)};
  }
  function payload(d,original) {
    const format=o=>({...o,title:o.title.trim(),labels:[...new Set(o.labels.split(',').map(s=>s.trim()).filter(Boolean))].join(','),milestone_id:Number(o.milestone_id)||0,due_date:o.due_date||null});
    const body=format(d);
    if(!original) return clean({...body,milestone_id:body.milestone_id||undefined});
    const before=format(editorState(original));
    return Object.fromEntries(Object.entries(body).filter(([k,v])=>JSON.stringify(before[k])!==JSON.stringify(v)));
  }
  function Editor({props,original,cancel}) {
    const {p,draft}=props.route, c=useChoices(p), [d,set]=useState(()=>editorState(original||draft||{}));
    const change=k=>merge(set,k), body=payload(d,original);
    async function save(){
      if(!await confirmAction(original?`保存议题 #${original.iid} 的修改？`:`创建议题「${body.title}」？`))return;
      const item=await api(root(p)+'/issues'+(original?'/'+original.iid:''),{},original?'PUT':'POST',body);
      if(original)cancel(true);else props.go('issue',{p,id:item.iid});
    }
    const current=d.labels.split(',').map(s=>s.trim()).filter(Boolean);
    return section('stack is-editor',h('h2',null,original?'编辑议题':'新建议题'),field('标题',d.title,change('title'),'text',{maxLength:255}),
      h(RichEditor,{label:'描述',value:d.description,onChange:change('description'),project:props.project}),c.errors,
      row(pick('添加负责人','',v=>v&&change('assignee_ids')([...d.assignee_ids,Number(v)]),[['','选择成员'],...c.members.filter(u=>!d.assignee_ids.includes(u.id)).map(u=>[u.id,person(u)])]),
        btn('分配给我',()=>change('assignee_ids')([...new Set([...d.assignee_ids,props.user.id])])),...d.assignee_ids.map(id=>btn('移除 '+(c.members.find(u=>u.id===id)?.name||id),()=>change('assignee_ids')(d.assignee_ids.filter(x=>x!==id))))),
      row(field('标签（以英文逗号分隔）',d.labels,change('labels')),pick('添加标签','',v=>v&&change('labels')([...current,v].join(', ')),[['','选择标签'],...c.tags.filter(t=>!current.includes(t.name)).map(t=>[t.name,t.name])])),
      h(pages.Labels,{items:[...new Set(current)],index:c.catalog.index,action:'移除标签',onPick:name=>change('labels')(current.filter(x=>x!==name).join(', '))}),
      row(pick('里程碑',d.milestone_id,change('milestone_id'),[['','未设置'],...c.milestones.map(m=>[m.id,m.title])]),field('截止日期',d.due_date,change('due_date'),'date'),
        h('label',null,h('input',{type:'checkbox',checked:d.confidential,onChange:e=>change('confidential')(e.target.checked)}),'机密议题')),
      row(btn(original?'保存修改':'创建议题',save,'primary',!d.title.trim()||!Object.keys(body).length),btn('取消',()=>cancel(false))));
  }
  function Detail(props){
    const {p,id}=props.route, path=`${root(p)}/issues/${enc(id)}`;
    const catalog=pages.useLabels(p);
    const issue=useLoad(()=>api(path),[path]), notes=useDiscussions(path);
    const related=useLoad(async()=>mrInfo(p,await all(path+'/related_merge_requests')),[path]);
    const sessions=useLoad(()=>rpc('dev.links',{p,id:Number(id)}),[path]);
    const branches=useLoad(()=>all(root(p)+'/repository/branches',{search:`${id}-`}),[path]);
    const links=useLoad(()=>all(path+'/links'),[path]);
    const [editing,edit]=useState(false),[text,set]=useState(''),[system,show]=useState(true);
    function reload(){issue.reload();notes.reload()}
    async function write(label,body,comment=false){
      if(!await confirmAction(`${label}（#${id}）？`))return;
      await api(path+(comment?'/notes':''),{},comment?'POST':'PUT',body);
      if(comment)set('');reload();
    }
    return loadView(issue,i=>{
      if(editing)return h(Editor,{props,original:i,cancel:saved=>{edit(false);if(saved)reload()}});
      const action=done(i)?'重新打开':'关闭议题';
      const refs=[...new Set([...branchNames(i,related.data||[],branches.data||[]),...(sessions.data||[]).map(s=>s.branch).filter(Boolean)])];
      const openMR=related.data?.find(m=>m.state==='opened'&&ci(m)?.status==='failed')||related.data?.find(m=>m.state==='opened');
      const next=done(i)?'已关闭':[related,sessions,branches].some(r=>r.loading)?'正在核对关联信息…':ci(openMR||{})?.status==='failed'?'修复失败的流水线':openMR?'跟进合并请求评审':related.data?.some(m=>m.state==='merged')?'验证合并结果并关闭议题':refs.length?'继续开发并提交合并请求':!i.assignees?.length?'分配负责人':'创建开发分支';
      const ask=prompt=>props.ask(prompt,{project:props.project?.path_with_namespace,issue:i,notes:notes.data||[],merge_requests:related.data||[]});
      return section('stack is-detail',row(btn('议题列表',visit(props,'issues'),'link'),hint(`#${id}`),badge(done(i)?'已关闭':'开放中',done(i)?'':'good'),i.confidential&&badge('机密','warn')),
        section('row is-detail-title',h('h2',null,i.title),pages.PlanButton&&h(pages.PlanButton,{p,id:i.iid,page:'issue',title:i.title})),row(i.author&&avatar(i.author,24),hint(`${person(i.author)} 创建于 ${date(i.created_at)} · 更新于 ${date(i.updated_at)}`)),
        row(btn('编辑',()=>edit(true)),btn(action,()=>write(action,{state_event:done(i)?'reopen':'close'})),
          btn('分配给我',()=>write('将自己加入负责人',{assignee_ids:[...new Set([...(i.assignees||[]).map(a=>a.id),props.user.id])]})),!done(i)&&btn(refs.length?'继续开发':'开始开发',visit(props,'develop',i.iid),openMR?'':'primary'),
          openMR&&btn('查看 !'+openMR.iid,()=>props.go('mr',{p:openMR.project_id||p,id:openMR.iid}),'primary'),
          btn('AI 分析需求',()=>ask('分析议题、讨论和验收条件，列出待确认的问题。')),btn('AI 拆分任务',()=>ask('将议题拆分为可独立验证的开发与测试任务，给出子议题草稿。'))),
        row(faces(i.assignees),hint(names(i)),i.milestone&&btn(i.milestone.title,visit(props,'milestone',i.milestone.id),'link'),i.due_date&&`截止 ${i.due_date}`),
        h(pages.Labels,{items:i.labels,index:catalog.index,onPick:labels=>props.go('issues',{p,labels,state:'all'})}),
        md(i.description||'暂无描述',props.project),h('h3',null,'开发进度'),hint(`下一步：${next}`),noteError(branches),noteError(sessions),
        refs.map(branch=>h('div',{className:'row',key:branch},btn(branch,visit(props,'commits',undefined,{ref:branch}),'link'),btn('继续开发',visit(props,'develop',i.iid,{branch})),
          ...(sessions.data||[]).filter(s=>s.branch===branch&&s.sessionId).map(s=>btn(`会话 ${s.sessionId.slice(0,8)}`,()=>ctx.uiWorkspace.openSession(s.sessionId),'link')))),
        h('h3',null,'关联议题与合并请求'),
        loadView(links,items=>items.length?items.map(x=>h('div',{key:x.id},btn(`#${x.iid} ${x.title}`,()=>props.go('issue',{p:x.project_id,id:x.iid}),'link'),hint(x.link_type))):hint('暂无关联议题')),
        loadView(related,items=>items.length?items.map(x=>mrRow(props,x)):hint('暂无合并请求')),
        row(h('h3',null,'讨论与动态'),btn(system?'隐藏系统记录':'显示系统记录',()=>show(!system))),
        loadView(notes,items=>items.filter(t=>t.notes.some(n=>system||!n.system)).map(t=>h('article',{key:t.id,className:'is-thread'},t.notes.filter(n=>system||!n.system).map(n=>h('div',{key:n.id},
          row(n.author&&avatar(n.author,22),hint(`${person(n.author)} · ${date(n.created_at)}`)),n.system?row(hint(n.body)):md(n.body,props.project),
          !n.system&&h(NoteReply,{base:path,thread:t,note:n,project:props.project,append:notes.append})))))),
        h(RichEditor,{label:'评论',value:text,onChange:set,project:props.project}),row(btn('发表评论',()=>write('发表评论',{body:text},true),'primary',!text.trim())));
    });
  }
  pages.issue=props=>props.route.id==='new'?h(Editor,{props,cancel:visit(props,'issues'),key:props.route.p}):h(Detail,{...props,key:`${props.route.p}/${props.route.id}`});
  pages.issues=Issues;
  const workflow=['status::todo','status::doing','status::review','status::testing'];
  const asColumns=lists=>[{key:'open',title:'开放中'},...lists.filter(l=>l.label).sort((a,b)=>a.position-b.position).map(l=>({key:`label-${l.id}`,title:l.label.name,label:l.label.name,tag:l.label})),{key:'closed',title:'已关闭'}];
  function inColumn(issue,col,columns){
    if(done(issue))return col.key==='closed';
    if(col.key==='open')return !columns.some(c=>c.label&&labels(issue).includes(c.label));
    return !!col.label&&labels(issue).includes(col.label);
  }
  function transition(i,from,to,columns){
    if(from.key===to.key)return {};
    if(to.key==='closed')return {state_event:'close'};
    const remove=columns.filter(c=>c.label&&labels(i).includes(c.label)&&c.key!==to.key&&
      (to.key==='open'||c.key===from.key||from.key==='closed'||(c.label.startsWith('status::')&&to.label?.startsWith('status::'))));
    return clean({state_event:done(i)?'reopen':undefined,remove_labels:remove.map(c=>c.label).join(','),add_labels:to.label});
  }
  async function setupBoard(p,board,tags,lists){
    const base=root(p)+'/boards';
    const target=board||await api(base,{},'POST',{name:'开发流程'});
    for(const [index,name] of workflow.entries()){
      if(lists.some(l=>l.label?.name===name))continue;
      const label=tags.find(t=>t.name===name)||await api(root(p)+'/labels',{},'POST',{name,color:['#526677','#1F75CB','#7B4BB3','#A95C00'][index]});
      await api(`${base}/${target.id}/lists`,{},'POST',{label_id:label.id});
    }
    return target.id;
  }
  async function pool(items,fn){
    const out=[];let cursor=0;
    async function worker(){while(cursor<items.length){const idx=cursor++;out[idx]=await fn(items[idx])}}
    await Promise.all(Array.from({length:Math.min(items.length,4)},worker));return out;
  }
  const ci = mr=>mr.head_pipeline||mr.pipeline;
  async function mrInfo(p,mrs){
    return pool(mrs,async m=>{
      if(ci(m))return m;
      try{return await api(`${root(m.project_id||p)}/merge_requests/${m.iid}`)}catch{return {...m,ciUnknown:true}}
    });
  }
  function branchNames(i,mrs,branches){
    const match=new RegExp(`(^|/)${Number(i.iid)}(?:[-_/]|$)`);
    return [...new Set([...branches.filter(b=>match.test(b.name)).map(b=>b.name),...mrs.map(m=>m.source_branch)].filter(Boolean))];
  }
  function cardSummary(i,dev){
    const statuses=[...new Set((dev?.mrs||[]).map(m=>ci(m)?.status).filter(Boolean))];
    return [i.user_notes_count>0&&`${i.user_notes_count} 条评论`,dev?.branches?.length>0&&`${dev.branches.length} 个分支`,dev?.mrs?.length>0&&`MR ${dev.mrs.length}`,statuses.length>0&&`CI ${statuses.join(' / ')}`].filter(Boolean);
  }
  function boardFlags(i,dev,now=new Date()){
    if(i.state==='closed')return {};
    const today=Date.UTC(now.getFullYear(),now.getMonth(),now.getDate());
    const days=(Date.parse(i.due_date||'')-today)/86400000;
    return {late:days<0,soon:days>=0&&days<=3,free:!i.assignees?.length,failed:!!dev?.mrs?.some(m=>m.state==='opened'&&ci(m)?.status==='failed')};
  }
  const dimensions=[['flow','流程'],['owner','负责人'],['milestone','里程碑'],['due','截止日期']];
  function dueGroup(value,now=new Date()){
    if(!value)return 'none';
    const start=Date.UTC(now.getFullYear(),now.getMonth(),now.getDate());
    const days=(Date.parse(value)-start)/86400000;
    return days<0?'late':days===0?'today':days<=7?'week':'later';
  }
  function groupedColumns(dimension,items){
    if(dimension==='due')return [['late','已逾期'],['today','今天'],['week','未来 7 天'],['later','更晚'],['none','无截止日期']].map(([key,title])=>({key,title}));
    const choices=new Map();
    for(const i of items)for(const entity of (dimension==='owner'?i.assignees||[]:i.milestone?[i.milestone]:[])){
      choices.set(entity.id,{key:`${dimension}-${entity.id}`,id:entity.id,title:entity.title||entity.name||entity.username});
    }
    return [...[...choices.values()].sort((a,b)=>a.title.localeCompare(b.title,'zh-CN')), {key:'none',title:dimension==='owner'?'未分配':'无里程碑'}];
  }
  function groupedMatch(i,col,dimension,now){
    if(dimension==='owner')return col.id?Boolean(i.assignees?.some(a=>a.id===col.id)):!i.assignees?.length;
    if(dimension==='milestone')return col.id?i.milestone?.id===col.id:!i.milestone;
    return dueGroup(i.due_date,now)===col.key;
  }
  function groupedMove(i,from,to,dimension,columns){
    if(!to||from.key===to.key)return {};
    if(dimension==='flow')return transition(i,from,to,columns);
    if(dimension==='due')return {};
    if(dimension==='milestone')return {milestone_id:to.id||0};
    const ids=(i.assignees||[]).map(u=>u.id);
    if(!to.id&&ids.length!==1)return {};
    return {assignee_ids:[...new Set([...ids.filter(id=>id!==from.id),...(to.id?[to.id]:[])])]};
  }
  function BoardCard({props,i,col,columns,c,move,drag,save,dev,dimension='flow',onPick,fixed}){
    const [editing,toggle]=useState(false),[d,set]=useState(()=>editorState(i));
    const flags=boardFlags(i,dev),tags=labels(i).filter(l=>l!==col.label);
    const tasks=i.task_completion_status,refs=dev?.mrs||[];
    const excerpt=(i.description||'').replace(/<!--[\s\S]*?-->/g,'').replace(/!\[[^\]]*\]\([^)]*\)/g,'').replace(/[#*`]+/g,'').replace(/\s+/g,' ').trim().slice(0,180);
    const menu=React.useRef(null);
    function close(){toggle(false);menu.current?.focus()}
    const targets=columns.filter(to=>to.key===col.key||Object.keys(groupedMove(i,col,to,dimension,columns)).length);
    return h('article',{draggable:!editing&&targets.length>1,onDragStart:e=>{drag.current={i,col};e.dataTransfer.setData('text/plain',`#${i.iid}`)},onDragEnd:()=>{drag.current=null},
      className:'is-card',onKeyDown:e=>{if(editing&&e.key==='Escape'){e.stopPropagation();close()}}},
      section('is-card-top',hint(`#${i.iid}`),i.confidential&&badge('机密','warn'),flags.failed&&badge('构建失败','bad'),
        i.due_date&&h('span',{className:flags.late?'bad':flags.soon?'warn':'muted'},(flags.late?'逾期 ':flags.soon?'即将到期 ':'截止 ')+i.due_date.slice(5)),
        h('button',{type:'button',ref:menu,className:'is-more','aria-expanded':editing,'aria-label':`议题 #${i.iid} 的更多操作`,title:'开发、移动或快速编辑',onClick:()=>{set(editorState(i));toggle(!editing)}},
          h('svg',{width:18,height:18,viewBox:'0 0 18 18','aria-hidden':true},[3,9,15].map(cx=>h('circle',{key:cx,cx,cy:9,r:1.5,fill:'currentColor'}))))),
      btn(i.title,visit(props,'issue',i.iid),'is-title is-board-title'),
      excerpt&&excerpt!==i.title&&h('div',{className:'is-excerpt'},excerpt),
      (tags.length>0||i.milestone)&&section('is-meta',h(pages.Labels,{items:(i.labels||[]).filter(t=>(t.name||t)!==col.label),index:c.catalog?.index,onPick,fixed}),i.milestone&&hint(i.milestone.title)),
      tasks?.count>0&&section('is-task-progress',h('progress',{value:tasks.completed_count||0,max:tasks.count,'aria-label':'子任务完成进度'}),hint(`${tasks.completed_count||0}/${tasks.count}`)),
      section('is-owner',i.assignees?.length?faces(i.assignees):hint('未分配'),i.assignees?.length>0&&hint(i.assignees.map(a=>a.name||a.username).join('、')),i.user_notes_count>0&&hint(`${i.user_notes_count} 条评论`)),
      (refs.length>0||dev?.branches?.length>0||dev?.error)&&section('is-meta',
        ...refs.map(m=>h('button',{type:'button',key:m.id,className:'link',title:[m.title,m.source_branch,ci(m)?.status].filter(Boolean).join(' · '),onClick:()=>props.go('mr',{p:m.project_id||props.route.p,id:m.iid})},`!${m.iid} ${m.state==='merged'?'已合并':m.state==='closed'?'已关闭':m.draft?'草稿':'评审中'}`)),
        dev?.branches?.length>0&&h('span',{title:dev.branches.join('、')},hint(`${dev.branches.length} 个分支`)),dev?.error&&hint('开发信息不完整')),
       editing&&section('stack is-quick',row(btn('开发',visit(props,'develop',i.iid)),btn('取消',close,'link')),targets.length>1&&pick('移动到',col.key,key=>move(i,col,targets.find(x=>x.key===key)).catch(e=>notify(e.message)),targets.map(x=>[x.key,x.title])),
         dimension==='due'&&field('截止日期',d.due_date,merge(set,'due_date'),'date'),
         dimension==='milestone'&&pick('里程碑',d.milestone_id,merge(set,'milestone_id'),[['','未设置'],...(c.milestones||[]).map(m=>[m.id,m.title])]),
         pick('添加负责人','',v=>v&&merge(set,'assignee_ids')([...d.assignee_ids,Number(v)]),[['','选择成员'],...c.members.filter(u=>!d.assignee_ids.includes(u.id)).map(u=>[u.id,person(u)])]),
         d.assignee_ids.length>0&&row(...d.assignee_ids.map(id=>btn(`移除 ${c.members.find(u=>u.id===id)?.name||i.assignees?.find(u=>u.id===id)?.name||id}`,()=>merge(set,'assignee_ids')(d.assignee_ids.filter(u=>u!==id)),'link'))),
        field('标签',d.labels,merge(set,'labels')),dev?.error&&hint('部分开发数据无法加载'),row(btn('保存',async()=>{if(await save(i,payload(d,i)))close()},'primary',!Object.keys(payload(d,i)).length))));
  }
  function boardData(p){
    const base=root(p),cards=new Map(),requests=new Map();
    let branches;
    return async function load(i){
      if(cards.has(i.id))return cards.get(i.id);
      branches??=all(base+'/repository/branches').catch(()=>null);
      const data=Promise.all([branches,all(`${base}/issues/${i.iid}/related_merge_requests`).catch(()=>null)]).then(async([refs,related])=>{
        const mrs=related&&await pool(related,m=>{
          if(!requests.has(m.id))requests.set(m.id,mrInfo(p,[m]).then(rows=>rows[0]));
          return requests.get(m.id);
        });
        return {mrs,error:!mrs||!refs,branches:refs?branchNames(i,mrs||[],refs):null};
      });
      cards.set(i.id,data);return data;
    };
  }
  function Boards(props){
    const {p,assignee,milestone}=props.route,base=root(p),drag=React.useRef(null);
    const [selected,select]=useState(''),[newName,name]=useState('');
    const {q,set,query,apply,change}=useFilters(props.route,{assignee_id:assignee,milestone,labels:props.route.labels});
    const c=useChoices(p), boards=useLoad(()=>all(base+'/boards'),[p]);
    const board=boards.data?.find(b=>String(b.id)===String(selected))||boards.data?.[0];
    const lists=useLoad(()=>board?all(`${base}/boards/${board.id}/lists`):Promise.resolve([]),[p,board?.id]);
    const [dimension,chooseDimension]=useState('flow');
    const issues=useFeed(async page=>{
      if(!board)return [];
      const combined=query.labels==='None'?'None':[...new Set([...labels(board),...(query.labels||'').split(',').filter(Boolean)])].join(',');
      return api(base+'/issues',clean({scope:'all',state:'all',order_by:'relative_position',sort:'asc',milestone:board.milestone?.title,assignee_id:board.assignee?.id,...clean(query),labels:combined,page,per_page:30}));
    },[p,board?.id,query],30);
    const visible=React.useMemo(()=>!board?[]:(issues.data||[]).filter(i=>(!board.milestone||board.milestone.id===i.milestone?.id)&&(!board.assignee||i.assignees?.some(u=>u.id===board.assignee.id))&&labels(board).every(t=>labels(i).includes(t))),[issues.data,board]);
    const lookup=React.useMemo(()=>boardData(p),[p]);
    const [development,update]=useState({});
    React.useEffect(()=>{
      let active=true;
      pool(visible.filter(i=>!development[i.id]),async i=>{
        if(!active)return;
        const data=await lookup(i).catch(()=>({error:true}));
        if(active)update(previous=>({...previous,[i.id]:data}));
      });
      return ()=>{active=false};
    },[visible,lookup]);
    async function save(i,body,message=`保存 #${i.iid} 的修改？`){
      if(!Object.keys(body).length||!await confirmAction(message))return false;
      const path=`${base}/issues/${i.iid}`;
      if(body.assignee_ids){
        const latest=await api(path);
        const members=item=>(item.assignees||[]).map(u=>Number(u.id)).sort((a,b)=>a-b).join(',');
        if(members(latest)!==members(i)){issues.reload();notify('此议题的负责人已更改，请刷新后重试。');return false}
      }
      await api(path,{},'PUT',body);issues.reload();return true;
    }
    const move=(i,from,to)=>save(i,groupedMove(i,from,to,dimension,columns),`将 #${i.iid} 从「${from.title}」移至「${to.title}」？${dimension==='owner'?'此议题的其他负责人保持不变。':''}`);
    async function setup(){
      if(!await confirmAction(`为${board?`看板「${board.name}」`:'新看板「开发流程」'}创建缺少的标签与列：${workflow.join('、')}？`))return;
      try{select(await setupBoard(p,board,c.tags,lists.data||[]))}finally{boards.reload();lists.reload()}
    }
    async function create(){
      if(!await confirmAction(`创建看板「${newName.trim()}」？`))return;
      const b=await api(base+'/boards',{},'POST',{name:newName.trim()});select(b.id);boards.reload();name('');
    }
    function column(col,items){
      const draft={labels:[...new Set([...labels(board),col.label,...(query.labels==='None'?[]:(query.labels||'').split(','))].filter(Boolean))],
        assignee_id:(dimension==='owner'?col.id:undefined)||board.assignee?.id||Number(query.assignee_id)||undefined,milestone_id:(dimension==='milestone'?col.id:undefined)||board.milestone?.id||c.milestones.find(m=>m.title===query.milestone)?.id};
      const cards=items.filter(i=>dimension==='flow'?inColumn(i,col,columns):groupedMatch(i,col,dimension));
      return h('section',{key:col.key,className:'is-column','aria-label':col.title,
        onDragOver:e=>{const src=drag.current;if(src&&Object.keys(groupedMove(src.i,src.col,col,dimension,columns)).length){e.preventDefault();e.currentTarget.classList.add('is-over')}},onDragLeave:e=>{if(!e.currentTarget.contains(e.relatedTarget))e.currentTarget.classList.remove('is-over')},onDrop:e=>{e.preventDefault();e.currentTarget.classList.remove('is-over');const src=drag.current;if(src)move(src.i,src.col,col).catch(err=>notify(err.message))}},
        section('is-column-head',col.label?h(pages.Labels,{items:[col.tag],index:c.catalog.index}):h('strong',null,col.title),hint(issues.hasMore||focus==='failed'&&checking?`${cards.length}+`:cards.length),dimension!=='due'&&col.key!=='closed'&&btn('新建议题',visit(props,'issue','new',{draft}),'link')),
        cards.map(i=>h(BoardCard,{key:i.id,props,i,col,columns,c,move,drag,save,dimension,dev:development[i.id],fixed:labels(board),onPick:name=>change(pages.toggleLabel(query.labels,name))})),!cards.length&&!issues.hasMore&&hint('暂无议题'));
    }
    const [expanded,expandFilters]=useState(false),[focus,setFocus]=useState('')
    const lenses={late:'已逾期',soon:'3 天内到期',free:'未分配',failed:'构建失败'}
    const groups={late:[],soon:[],free:[],failed:[]}
    for(const i of visible){const flags=boardFlags(i,development[i.id]);for(const key of Object.keys(groups))if(flags[key])groups[key].push(i)}
    const checking=visible.some(i=>i.state!=='closed'&&!development[i.id]);
    const shown=focus?groups[focus]:visible
    const columns=dimension==='flow'?asColumns(lists.data||[]):groupedColumns(dimension,visible);
    const [settings,configure]=useState(false),mine=String(query.assignee_id)===String(props.user.id),count=Object.keys(clean(query)).length;
    function filter(next){set(next);apply({...next});expandFilters(false)}
    return loadView(boards,bs=>stack(
      board&&section('row is-toolbar',h('select',{'aria-label':'切换看板',value:board.id,onChange:e=>select(e.target.value)},bs.map(b=>h('option',{key:b.id,value:b.id},b.name))),
        h('div',{className:'is-dimensions',role:'group','aria-label':'看板分组'},dimensions.map(([key,title])=>h('button',{type:'button',key,'aria-pressed':dimension===key,onClick:()=>{drag.current=null;chooseDimension(key)}},title))),
        btn('我的议题',()=>filter({...query,assignee_id:mine?'':props.user.id}),mine?'gl-selected':''),btn(count?`筛选 · ${count}`:'筛选',()=>expandFilters(!expanded),expanded?'gl-selected':''),count>0&&btn('清空',()=>filter({}),'link'),btn('看板设置',()=>configure(!settings),settings?'gl-selected':'is-subtle')),
      (!bs.length||settings)&&section('is-settings',row(field('新看板名称',newName,name),btn('创建看板',create,'',!newName.trim())),(!bs.length||!lists.data?.length)&&row(hint('开发流程模板包含待办、开发、评审和测试四列。'),btn('应用开发流程模板',setup,'',!!lists.loading||!!lists.error))),
      board&&h(pages.LabelFilter,{catalog:c.catalog,value:query.labels,change,fixed:labels(board)}),
      board&&expanded&&section('gl-filters stack',filters(props,c,q,set,true),row(btn('应用筛选',()=>filter(q),'primary'),btn('取消',()=>{set(query);expandFilters(false)}))),
      board&&loadView(dimension==='flow'?lists:{data:[]},ls=>stack(ls.some(l=>!l.label)&&hint('仅显示 Open、标签列和 Closed'),loadView(issues,()=>stack(section('is-focus',...[['','全部'],...Object.entries(lenses)].map(([key,text])=>h('button',{key,type:'button','aria-pressed':key===focus,onClick:()=>setFocus(key===focus?'':key)},text,h('span',null,(key?groups[key]:visible).length+(issues.hasMore||key==='failed'&&checking?'+':''))))),
        dimension==='due'&&hint('在卡片的更多操作中设置具体截止日期。'),
        focus==='failed'&&checking&&hint('正在核对开放 MR 的构建状态…'),
        focus&&!shown.length&&!issues.hasMore&&!(focus==='failed'&&checking)?hint('当前范围没有符合条件的开放议题'):section('is-board',columns.filter(col=>!focus||col.key!=='closed').map(col=>column(col,shown))),h(FeedEnd,{feed:issues})))))));
  }
  pages.boards=Boards;
  function mrRow(props,m){
    const p=m.project_id||props.route.p,run=ci(m);
    return h('div',{key:m.id,className:'row'},btn(`!${m.iid} ${m.title}`,()=>props.go('mr',{p,id:m.iid}),'link'),hint(m.state),
      run?btn(`CI ${run.status}`,()=>props.go('pipeline',{p:run.project_id||p,id:run.id}),run.status==='failed'?'danger':'link'):hint(m.ciUnknown?'CI 未知':'无流水线'));
  }
  const today=()=>new Date().toLocaleDateString('sv-SE');
  function stats(m,items,now=today()){
    const people=new Map(),stages=new Map(),late=[],blocked=[];
    let closed=0;
    for(const i of items){
      const stage=done(i)?'已关闭':labels(i).find(l=>l.startsWith('status::'))||'未分阶段';
      stages.set(stage,(stages.get(stage)||0)+1);
      for(const u of i.assignees?.length?i.assignees:[null]){
        const group=people.get(u?.id)||{user:u,closed:0,total:0};group.total++;if(done(i))group.closed++;people.set(u?.id,group);
      }
      if(done(i)){closed++;continue}
      if((i.due_date||m.due_date)&& (i.due_date||m.due_date)<now)late.push(i);
      if(i.blocking_issues_count>0||labels(i).some(t=>/(^|::)(blocked|阻塞|受阻)$/i.test(t)))blocked.push(i);
    }
    const start=Date.parse(m.start_date),end=Date.parse(m.due_date)+86400000;
    const elapsed=end>start?Math.max(0,Math.min(100,Math.round((Date.parse(now)-start)/(end-start)*100))):null;
    return {total:items.length,closed,completion:items.length?Math.round(100*closed/items.length):0,elapsed,late,blocked,people:[...people.values()],stages:[...stages]};
  }
  function MilestoneForm({props,m={},cancel}){
    const [d,set]=useState({title:m.title||'',description:m.description||'',start_date:m.start_date||'',due_date:m.due_date||''});
    const invalid=d.start_date&&d.due_date&&d.start_date>d.due_date;
    async function save(){
      if(!await confirmAction(`${m.id?'修改':'创建'}里程碑「${d.title.trim()}」？`))return;
      const data=await api(root(props.route.p)+'/milestones'+(m.id?'/'+m.id:''),{},m.id?'PUT':'POST',{...d,title:d.title.trim(),start_date:d.start_date||null,due_date:d.due_date||null});
      if(m.id)cancel(true);else visit(props,'milestone',data.id)();
    }
    return section('stack is-editor',field('里程碑名称',d.title,merge(set,'title')),h(RichEditor,{label:'描述',value:d.description,onChange:merge(set,'description'),project:props.project}),
      row(field('开始日期',d.start_date,merge(set,'start_date'),'date'),field('截止日期',d.due_date,merge(set,'due_date'),'date')),
      invalid&&h('span',{className:'error'},'截止日期不能早于开始日期。'),row(btn(m.id?'保存修改':'创建里程碑',save,'primary',!d.title.trim()||!!invalid),btn('取消',()=>cancel(false))));
  }
  const period=m=>`${m.start_date||'待定'} 至 ${m.due_date||'待定'}`;
  function Milestones(props){
    const {p}=props.route,[state,filter]=useState('active'),[creating,create]=useState(false);
    const result=useLoad(()=>all(root(p)+'/milestones',clean({state})),[p,state]);
    const empty=!creating&&section('is-empty',h('strong',null,state==='closed'?'暂无已关闭的里程碑':state?'暂无进行中的里程碑':'暂无里程碑'),
      hint(state==='closed'?'切换到全部，查看其他里程碑。':'新建里程碑，设置起止日期并添加议题。'),state&&btn('查看全部',()=>filter(''),'link'));
    return stack(section('is-release-head',h('h2',null,'里程碑'),row(h('select',{'aria-label':'里程碑状态',value:state,onChange:e=>filter(e.target.value)},
      h('option',{value:'active'},'进行中'),h('option',{value:'closed'},'已关闭'),h('option',{value:''},'全部')),btn('新建',()=>create(true),'primary',creating))),
      creating&&h(MilestoneForm,{props,cancel:()=>create(false)}),loadView(result,items=>items.length?section('is-list',items.map(m=>h('div',{className:'is-release',key:m.id},
        btn(m.title,visit(props,'milestone',m.id),'is-title'),(m.start_date||m.due_date)&&hint(period(m)),badge(done(m)?'已关闭':m.due_date&&m.due_date<today()?'已逾期':'进行中',!done(m)&&m.due_date&&m.due_date<today()?'bad':''),btn('看板',visit(props,'boards',undefined,{milestone:m.title}),'is-subtle')))):empty));
  }
  function Milestone(props){
    const {p,id}=props.route,path=`${root(p)}/milestones/${enc(id)}`;
    const catalog=pages.useLabels(p);
    const result=useLoad(()=>api(path),[path]),items=useLoad(()=>all(path+'/issues'),[path]);
    const requests=useLoad(async()=>mrInfo(p,await all(path+'/merge_requests')),[path]);
    const [editing,edit]=useState(false),[iid,choose]=useState('');
    async function assign(i,remove=false){
      const item=remove?i:await api(`${root(p)}/issues/${Number(iid)}`);
      if(!await confirmAction(`将 #${item.iid} ${item.title} ${remove?'移出':item.milestone?'从「'+item.milestone.title+'」移至':'加入'}此里程碑？`))return;
      await api(`${root(p)}/issues/${item.iid}`,{},'PUT',{milestone_id:remove?0:Number(id)});choose('');items.reload();
    }
    return loadView(result,m=>{
      const action=done(m)?'重新打开':'关闭里程碑';
      async function toggle(){
        if(!await confirmAction(`${action}「${m.title}」？`))return;
        await api(path,{},'PUT',{state_event:done(m)?'activate':'close'});result.reload();
      }
      if(editing)return h(MilestoneForm,{props,m,cancel:saved=>{edit(false);if(saved)result.reload()}});
      return section('stack is-detail',row(btn('里程碑列表',visit(props,'milestones'),'link'),badge(done(m)?'已关闭':'进行中')),h('h2',null,m.title),hint(period(m)),
        row(btn('编辑',()=>edit(true)),btn(action,toggle),btn('里程碑看板',visit(props,'boards',undefined,{milestone:m.title}))),m.description&&md(m.description,props.project),
        loadView(items,issues=>{
          const s=stats(m,issues),failed=(requests.data||[]).filter(x=>ci(x)?.status==='failed');
          const ask=prompt=>props.ask(prompt,{milestone:m,issues,statistics:s,merge_requests:requests.data||[],failed,ci_error:requests.error});
          const progress=(label,n)=>section('is-progress',hint(label),h('progress',{max:100,value:n,'aria-label':label}),`${n}%`);
          return stack(progress(`已关闭 ${s.closed}/${s.total}`,s.completion),s.elapsed!==null?progress('时间进度',s.elapsed):hint('设置起止日期后显示时间进度'),
            row(btn('AI 总结进展',()=>ask('总结里程碑进度、阶段分布、成员负载与 CI 风险。')),btn('AI 分析延期风险',()=>ask('对照时间和完成率，分析逾期、阻塞与延期风险并给出下一步安排。'))),
            h('h3',null,'阶段与风险'),row(...s.stages.map(([key,n])=>badge(`${key} ${n}`)),badge(`逾期 ${s.late.length}`,s.late.length?'bad':''),badge(`阻塞 ${s.blocked.length}`,s.blocked.length?'warn':'')),
            h('h3',null,'成员分布（已关闭 / 总数）'),row(...s.people.map(g=>btn(`${person(g.user)} ${g.closed}/${g.total}`,visit(props,'boards',undefined,{milestone:m.title,assignee:g.user?.id||'None'}),'link'))),
            h('h3',null,'合并请求与流水线'),loadView(requests,mrs=>stack(hint(`关联 ${mrs.length} · CI 失败 ${failed.length}`),mrs.map(x=>mrRow(props,x)))),
            h('h3',null,'议题'),row(field('议题编号',iid,choose,'number',{min:1}),btn('加入里程碑',()=>assign(null),'',!/^\d+$/.test(iid)||!Number(iid)),btn('新建议题',visit(props,'issue','new',{draft:{milestone_id:m.id}}))),
            issues.map(i=>h('section',{key:i.id},issueRow(props,i,catalog.index,labels=>props.go('issues',{p,labels,milestone:m.title})),row(s.late.includes(i)&&badge('逾期','bad'),s.blocked.includes(i)&&badge('阻塞','warn'),btn('移出里程碑',()=>assign(i,true),'link')))));
        }));
    });
  }
  pages.milestones=Milestones;
  pages.milestone=Milestone;
})();
