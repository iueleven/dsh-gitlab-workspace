window.__ModuleLoader__.load({id:'@local/dsh-gitlab-workspace',factory(require){
const React=require('react'),h=React.createElement;
return {inject:['slots','sessions','layout','uiWorkspace'],apply(ctx){
const css=".glw,.gl-toggle{--bg:var(--dsw-alias-bg-base);--soft:var(--dsw-alias-bg-layer-1);--line:var(--dsw-alias-border-l1);--text:var(--dsw-alias-label-primary);--muted:var(--dsw-alias-label-secondary);--accent:var(--dsw-alias-brand-primary);--danger:var(--dsw-alias-state-error-primary);--hover:color-mix(in srgb,var(--text) 6%,transparent);color:var(--text);font:inherit;font-size:13px;line-height:1.6;font-variant-numeric:tabular-nums;overflow-wrap:anywhere;accent-color:var(--accent);caret-color:var(--accent)}\n.glw *{box-sizing:border-box;scrollbar-width:thin;scrollbar-color:var(--dsw-alias-border-l2) transparent}\n.glw ::selection{background:color-mix(in srgb,var(--accent) 22%,transparent)}\n.gl-shell{display:flex;flex-direction:column;height:100%;width:100%;min-width:0;min-height:0;background:var(--bg);container:gl / inline-size;overflow:hidden}\n.glw .row,.glw .stack,.gl-head,.gl-nav{display:flex;align-items:center;gap:8px;flex-wrap:wrap;min-width:0}\n.glw .stack{flex-direction:column;align-items:stretch;flex-wrap:nowrap;gap:14px}\n.glw .grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,280px),1fr));gap:18px}\n.glw .panel{padding:16px;min-width:0;border:1px solid var(--line);border-radius:12px}\n.glw .panel .panel{border:0;border-top:1px solid var(--line);border-radius:0;padding:12px 0}\n.glw .muted,.glw small{font-size:12px;color:var(--muted)}\n.glw .scroll{overflow:auto;max-width:100%}\n.glw :is(h1,h2,h3,h4,p,ul,ol,pre){margin:0 0 8px}\n.glw :is(h1,h2,h3,h4){line-height:1.4;font-weight:600;text-wrap:balance}\n.glw h1{font-size:23px}.glw h2{font-size:19px}.glw h3{font-size:15px}.glw h4{font-size:14px}\n.glw button,.gl-toggle,.glw :is(input:not([type=checkbox],[type=radio],[type=range]),textarea,select){font:inherit;line-height:1.45;color:inherit;border:1px solid var(--dsw-alias-border-l2);border-radius:8px;background:var(--bg);min-width:0;max-width:100%;min-height:31px;padding:5px 10px;transition:background-color .14s ease-out}\n.glw :is(input,select,textarea)::placeholder{color:var(--muted)}.glw textarea{width:100%;min-height:96px;resize:vertical}.glw label{min-width:0}\n.glw button,.gl-toggle,.glw summary{cursor:pointer}.glw button:disabled,.glw button[aria-busy=true]{opacity:.55;cursor:default}.glw button[aria-busy=true]{cursor:progress}\n.glw :focus-visible,.gl-toggle:focus-visible{outline:2px solid var(--accent);outline-offset:2px}\n.glw button:hover:not(:disabled),.gl-toggle:hover{background-color:var(--hover)}\n.glw button.primary{color:var(--bg);background:var(--text);border-color:transparent;font-weight:550}\n.glw button.primary:hover:not(:disabled){background:color-mix(in srgb,var(--text) 86%,var(--bg))}\n.glw :is(button.link,a){color:var(--accent);border:0;background:none;padding:2px 3px;min-height:24px;text-align:left;text-underline-offset:3px}\n.glw :is(button.link,a):hover{text-decoration:underline}\n.glw .gl-badge{display:inline-flex;align-items:center;font-size:12px;line-height:1.5;font-weight:500;padding:1px 7px;background:color-mix(in srgb,currentColor 9%,transparent);border-radius:4px}\n.glw .good{color:var(--dsw-alias-state-success-primary)}.glw .warn{color:var(--dsw-alias-state-warn-primary)}.glw :is(.bad,.error,button.danger){color:var(--danger)}\n.glw table{border-collapse:collapse;width:100%;text-align:left}.glw :is(th,td){padding:9px 10px;border-bottom:1px solid var(--line);vertical-align:middle}.glw th{font-size:12px;color:var(--muted);font-weight:500;background:var(--soft)}.glw tr:hover{background:var(--hover)}\n.glw code,.glw pre{font-family:Consolas,monospace;font-size:12px;background:var(--soft);border-radius:4px;padding:2px 4px}.glw pre{padding:12px;overflow:auto;max-height:55vh}.gl-markdown{white-space:pre-wrap;max-width:80ch}.gl-markdown li{list-style:disc inside}.gl-markdown blockquote{margin:0;padding:5px 12px;background:var(--soft)}\n.glw progress{width:100%;height:5px;vertical-align:middle}\n.gl-head,.gl-crumb,.gl-nav{flex:none;padding:0 20px;border-bottom:1px solid var(--line)}.gl-head{gap:16px;min-height:51px;flex-wrap:nowrap}.gl-title{font-size:16px;font-weight:650;flex:none}.gl-head .gl-nav{flex:1;border:0;padding:0}.gl-nav{overflow-x:auto;flex-wrap:nowrap;gap:4px}.glw .gl-nav button{flex:none;color:var(--muted);background:none;border:0;border-radius:0;padding:10px 9px;border-bottom:2px solid transparent}.glw .gl-nav [aria-current=page]{color:var(--text);border-bottom-color:var(--dsw-alias-state-warn-primary);font-weight:600}.gl-head .gl-nav button{padding-block:15px}.gl-crumb{padding-block:6px}.gl-body{flex:1;min-height:0;overflow:auto;overscroll-behavior:contain}.gl-content{max-width:1480px;margin:auto;padding:24px clamp(16px,3cqw,42px) 52px}\n.gl-toggle{border:0;background:none;display:grid;place-items:center;padding:5px;min-width:30px}\n.gl-side{position:fixed;inset:48px 8px 8px auto;width:min(480px,calc(100vw - 16px));height:auto;z-index:120;box-shadow:0 8px 40px color-mix(in srgb,var(--text) 20%,transparent);border-radius:12px;pointer-events:auto}\n.gl-notice,.glw dialog{background:var(--dsw-alias-bg-overlay);color:var(--text);border:none;border-radius:12px;box-shadow:0 8px 36px color-mix(in srgb,var(--text) 20%,transparent);padding:18px;pointer-events:auto;width:min(440px,92vw);margin:auto}\n.glw dialog{max-height:80vh;overflow:auto}.glw dialog::backdrop{background:color-mix(in srgb,var(--text) 18%,transparent)}.gl-notice{position:fixed;z-index:9999;bottom:24px;right:18px;justify-content:space-between}\n@container gl (max-width:680px){.gl-head{flex-wrap:wrap;gap:0;padding:8px 12px 0;justify-content:space-between}.gl-head .gl-nav{order:3;flex:0 0 100%}.gl-head .gl-nav button{padding-block:9px}.gl-crumb,.gl-nav{padding-inline:10px}.gl-content{padding:16px 12px 36px}.glw .panel{padding:12px}.glw :is(th,td){padding:6px}}\n@media(prefers-reduced-motion:no-preference){.gl-side{animation:glw-open .18s cubic-bezier(.2,.8,.2,1)}@keyframes glw-open{from{transform:translateX(24px);opacity:.6}}}\n.glw{--muted:color-mix(in srgb,var(--text) 64%,var(--bg));--sheet:color-mix(in srgb,var(--text) 5%,var(--bg));--line:color-mix(in srgb,var(--text) 10%,var(--bg));--blue:light-dark(#0067d8,#58aaff);--accent:var(--blue);font:14px/1.55 -apple-system,BlinkMacSystemFont,'Segoe UI Variable','Segoe UI','Microsoft YaHei UI',sans-serif;-webkit-font-smoothing:antialiased}\n.glw button,.glw :is(input:not([type=checkbox],[type=radio],[type=range]),textarea,select){border-radius:8px;border-color:transparent;background:var(--sheet);min-height:32px;padding:5px 11px;font-size:13px;font-weight:500;transition:background .17s,color .17s,transform .17s}\n.glw button:hover:not(:disabled){background-color:color-mix(in srgb,var(--text) 10%,transparent)}.glw button:active:not(:disabled){transform:scale(.985)}.glw button.primary{background:#0067ce;color:white}.glw button.primary:hover:not(:disabled){background:#0065cc}.glw :is(input:not([type=checkbox],[type=radio]),select,textarea){font-size:14px;border-color:var(--line);padding:5px 10px}.glw option{background:var(--bg);color:var(--text)}\n.glw h1{font-size:24px;font-weight:700;letter-spacing:-.035em;margin:0 0 16px}.glw h2{font-size:20px;letter-spacing:-.025em;margin-bottom:10px}.glw h3{font-size:19px;letter-spacing:-.02em;margin:8px 0 4px}.glw .muted,.glw small,.glw time{font-size:13px;color:var(--muted)}\n.glw .gl-head{padding:12px clamp(14px,3cqw,38px);gap:12px;justify-content:space-between}.glw .gl-title{font-size:18px;font-weight:650;letter-spacing:-.025em}.glw .gl-head .gl-nav{flex:0 1 auto;background:var(--sheet);border-radius:12px;padding:4px;gap:1px}.glw .gl-nav button{border:0;border-radius:8px;background:transparent;padding:7px clamp(10px,1.45cqw,18px);font-size:14px;min-height:30px;line-height:1.35}.glw .gl-nav button[aria-current]{color:var(--text);background:color-mix(in srgb,var(--text) 11%,var(--bg));box-shadow:0 2px 5px #0001}.glw .gl-tools{flex:none;gap:6px}.glw .gl-icon,.glw .gl-avatar{background:transparent;display:grid;place-items:center;width:34px;height:34px;padding:0;color:var(--muted);border-radius:50%}.glw .gl-avatar{background:linear-gradient(150deg,#6698d0,#445b98);font-size:13px;font-weight:650;color:white;margin-left:6px}.glw button.gl-avatar:hover{filter:brightness(1.12)}.glw>.gl-nav{padding:8px 14px}.glw>.gl-nav button{padding-inline:10px}.glw .gl-crumb{padding:6px 24px;border-bottom:0}.glw .gl-crumb button.link{font-weight:600;color:var(--text);font-size:15px}\n.gl-content{padding:32px clamp(16px,4cqw,58px) 60px;max-width:1320px}.glw .gl-heading,.gl-section-title,.gl-project,.gl-task{display:flex;align-items:center;gap:16px}.gl-heading{margin-bottom:23px}.gl-heading h1{margin:0}.gl-heading>span{font-size:14px;color:var(--muted);padding-top:7px}.gl-custom{position:relative;margin-left:auto;z-index:2}.gl-custom summary{display:flex;gap:7px;align-items:center;font-size:13px;color:var(--muted);padding:7px 11px;border-radius:8px}.gl-custom summary:hover,.gl-custom[open] summary{background:var(--sheet);color:var(--text)}.gl-custom>.stack{position:absolute;right:0;top:calc(100% + 6px);width:min(390px,85cqw);padding:18px;max-height:58vh;overflow:auto;border-radius:16px;background:var(--dsw-alias-bg-overlay);box-shadow:0 10px 46px #0004}.gl-custom .row button:first-of-type{margin-left:auto}\n.gl-sections{display:grid;grid-template-columns:minmax(0,1.64fr) minmax(265px,1fr);gap:32px clamp(20px,3cqw,42px)}.gl-block{grid-column:1/-1;min-width:0}.gl-block-priority:has(+.gl-block-activity),.gl-block-priority+.gl-block-activity,.gl-block-following:has(+.gl-block-releases),.gl-block-following+.gl-block-releases{grid-column:auto}\n.gl-numbers{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));background:var(--sheet);border-radius:16px;overflow:hidden;padding:14px 6px}.glw .gl-stat{display:flex;flex-direction:column;gap:8px;padding:6px 4px 6px clamp(12px,2.1cqw,32px);background:transparent;text-align:left;position:relative;border:0}.gl-stat+.gl-stat:before{content:'';position:absolute;left:0;top:10%;bottom:10%;width:1px;background:var(--line)}.gl-stat span{display:flex;align-items:center;gap:7px;font-size:14px;color:var(--muted);white-space:nowrap}.gl-stat svg{color:var(--ink)}.gl-stat strong{font-size:26px;letter-spacing:-.035em;font-weight:600;line-height:1.15;font-variant-numeric:tabular-nums}.gl-stat .zero{color:var(--muted)}.gl-issues{--ink:var(--blue)}.gl-comments,.gl-review{--ink:light-dark(#7e39d7,#bf9aff)}.gl-mine{--ink:light-dark(#007f93,#5ad7ea)}.gl-ready{--ink:light-dark(#007e46,#58d88d)}.gl-failed,.gl-late{--ink:light-dark(#c92a39,#ff7067)}.gl-todos{--ink:light-dark(#bd5306,#ff9f38)}\n.gl-section-title{justify-content:space-between;margin:0 0 12px;min-height:32px}.gl-section-title h3{font-size:18px;margin:0;font-weight:650}.glw .gl-symbol{display:grid;flex:none;place-items:center;width:37px;height:37px;border-radius:12px;color:var(--ink);background:color-mix(in srgb,var(--ink) 14%,transparent);font-weight:600}.gl-tasks>div+div{border-top:1px solid var(--line)}.glw button.gl-task-open,.glw button.gl-project-name{display:flex;align-items:center;text-align:left;gap:14px;flex:1;padding:15px 7px;background:none;min-width:0}.gl-task-body,.gl-project-name>span:last-child{display:flex;flex-direction:column;gap:4px;min-width:0;flex:1}.gl-task-body b,.gl-project-name b{font-size:15px;font-weight:600;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;line-height:1.48}.gl-task-body .gl-meta,.gl-snippet{font-size:12.5px;color:var(--muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-weight:400}.gl-task-body .gl-snippet{font-size:13px}.gl-task time,.gl-event time{margin-left:auto;white-space:nowrap;font-size:12px;font-weight:400}.gl-task time{align-self:flex-start;margin-top:3px}.gl-project{flex-wrap:wrap}.glw .gl-project-name{min-width:min(245px,100%);padding:6px}.gl-project .gl-symbol{width:42px;height:42px;font-size:20px}.gl-project .row button{background:transparent;color:var(--muted)}\n.gl-timeline{padding:4px 0 0 7px}.gl-event{position:relative;padding:9px 0 15px 22px}.gl-event:before{content:'';position:absolute;left:0;top:21px;bottom:-17px;width:1px;background:var(--line)}.gl-event:last-child:before{display:none}.gl-dot{position:absolute;top:16px;left:-4px;width:9px;height:9px;border-radius:50%;background:var(--ink);box-shadow:0 0 0 4px var(--bg)}.gl-event b{font-weight:600}.gl-event .row{gap:7px}.glw .gl-event button.link{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;font-weight:400;color:var(--muted);font-size:14px;padding:0;line-height:1.5;margin-top:4px}.glw .gl-event button.link:hover{color:var(--text)}.glw .gl-markdown{font-size:15px;line-height:1.8}.glw .gl-markdown h3{margin:20px 0 8px}.glw .panel{border-radius:16px;padding:18px}.glw .gl-page-work .gl-task-open,.glw .gl-page-todos .gl-task-open{padding-block:8px}\n@container gl (max-width:820px){.gl-sections{grid-template-columns:minmax(0,1fr)}.gl-numbers{grid-template-columns:repeat(3,minmax(0,1fr));row-gap:16px}.gl-stat:nth-child(4):before{display:none}.glw .gl-stat{padding-left:4cqw}.glw .gl-head{flex-wrap:wrap;padding:10px 14px}.glw .gl-head .gl-nav{order:3;flex:1 0 100%;justify-content:space-around}.glw .gl-tools{margin-left:auto}.glw .gl-head .gl-nav button{flex:1 0 auto}.gl-content{padding-top:22px}.gl-project>.row{width:100%}}\n@container gl (max-width:500px){.glw .gl-heading{gap:8px}.gl-heading>span{display:none}.gl-stat span{font-size:12px;gap:4px}.glw .gl-stat{padding-left:8px}.glw .gl-task-open{gap:10px;padding-inline:0}.glw .gl-symbol{width:30px;height:30px;border-radius:8px}.gl-task time{display:none}.glw .gl-head .gl-nav button{padding:6px 8px;font-size:13px}.glw .gl-head .gl-nav{justify-content:start}.glw .gl-title{font-size:16px}.glw .gl-task{flex-wrap:wrap;gap:2px}.glw .gl-task-open{flex-basis:100%}.gl-content{padding-inline:14px}}\n\n.gl-projectbar,.gl-shortcuts,.gl-issue-line{display:flex;align-items:center;gap:8px;min-width:0}.gl-projectbar{flex:none;position:relative;padding:12px clamp(14px,3cqw,38px) 6px;justify-content:space-between}.glw button.gl-path{font-size:17px;font-weight:650;white-space:nowrap;text-overflow:ellipsis;overflow:hidden;background:none;padding:0}.gl-shortcuts{flex:none}.gl-shortcuts button{white-space:nowrap}.gl-resume{position:absolute;right:3cqw;top:100%;width:min(440px,94cqw);padding:14px;max-height:52vh;overflow:auto;z-index:8;background:var(--bg);border:1px solid var(--line);border-radius:16px;box-shadow:0 10px 40px #0004}.gl-resume section>small{display:block;margin:8px}.gl-resume section>button,.glw .gl-open-mr{display:grid;text-align:left;background:none;width:100%;padding:10px;gap:4px;white-space:normal;overflow-wrap:anywhere;font-size:15px}.gl-resume small,.gl-open-mr small{font-weight:400}.glw .gl-about h2{margin:0 auto 0 0}.glw .gl-page-overview .gl-sections{margin-top:10px}.gl-project-stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(135px,100%),1fr));background:var(--sheet);padding:10px;border-radius:16px}.gl-project-stats .gl-stat strong{font-size:26px}.gl-project-stats .gl-stat{padding:8px 10px}.glw label.stack{gap:5px;color:var(--muted);font-size:13px;min-width:0}.glw label.stack :is(input,select,textarea){width:100%;color:var(--text)}.glw .gl-page-issues,.glw .gl-page-overview,.glw .gl-page-boards,.glw .gl-page-mrs{padding-top:19px}.glw .gl-filterbar input{flex:1 1 200px}.glw button.gl-selected{color:var(--blue);background:color-mix(in srgb,var(--blue) 13%,transparent)}.glw .gl-filter-grid>.row{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(190px,100%),1fr));gap:12px}.glw .gl-filters,.glw .gl-branch-form{padding:16px;border-radius:16px;border:1px solid var(--line)}.glw .gl-branch-form>.row{align-items:flex-end}.gl-issue-line{border-bottom:1px solid var(--line);padding:10px 0 14px;gap:14px}.gl-issue-line>div{flex:1;min-width:0}.gl-issue-line>button{flex:none}.glw button.gl-issue-name{font-size:15px;text-align:left;padding:3px 0;font-weight:600;background:transparent}.glw button.gl-issue-name:hover{color:var(--accent);background:transparent}.glw .gl-page-issues>.stack>.stack{gap:2px}.glw .gl-page-mr label:not(:has([type=checkbox])){display:grid;gap:6px;flex:1;min-width:0}.glw .gl-page-mr label select[multiple]{width:100%}\n@container gl (max-width:740px){.gl-projectbar{flex-wrap:wrap;gap:5px}.gl-shortcuts{width:100%;flex-wrap:wrap;gap:4px}.gl-shortcuts>button,.gl-shortcuts>div>button{font-size:12px;padding:6px 8px}.gl-issue-line{gap:8px}.gl-project-stats{grid-template-columns:repeat(2,minmax(0,1fr))}.gl-project-stats .gl-stat:before{display:none}.glw .gl-path{max-width:100%}.glw .gl-projectbar{padding-top:6px}.glw .gl-project-stats span{font-size:12px}}\n\n.glw button.gl-chat-start,.gl-toggle.gl-context-link{color:var(--accent);background:color-mix(in srgb,var(--accent) 10%,transparent);font-weight:600}.gl-toggle.gl-context-link{max-width:150px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;display:block;padding:4px 9px;font-size:12px}.glw .gl-projectbar{flex-wrap:wrap}.glw .gl-shortcuts{flex-wrap:wrap;max-width:100%}.glw .gl-shortcuts button{font-size:13px;padding-inline:10px}@container gl (max-width:540px){.glw .gl-shortcuts button{font-size:12px;padding-inline:7px}.glw .gl-shortcuts{gap:5px}}\n\n.glw .gl-face{display:inline-grid;place-items:center;flex:none;vertical-align:middle;overflow:hidden;border-radius:50%;background:hsl(var(--face-hue) 35% 43%);color:white;font-weight:600;line-height:1;user-select:none;isolation:isolate}\n.glw .gl-face img{display:block;width:100%;height:100%;object-fit:cover}\n.glw .gl-avatar{border-radius:50%;padding:0;border:0;background:none}\n.glw .gl-avatar:hover .gl-face{box-shadow:0 0 0 3px color-mix(in srgb,var(--accent) 26%,transparent)}\n.glw .gl-head{padding-block:9px;border-bottom:1px solid var(--line)}\n.glw .gl-projectbar{align-items:center;gap:10px;padding:14px clamp(16px,3cqw,38px) 7px}\n.glw .gl-projectbar button.gl-path{min-height:32px;font-size:17px;text-align:left;letter-spacing:-.015em;max-width:100%}\n.glw .gl-projectbar button.gl-path:hover{color:var(--accent)}\n.glw.gl-shell>.gl-nav{padding:0 clamp(12px,2.3cqw,30px);gap:clamp(1px,.55cqw,8px);scrollbar-width:thin}\n.glw.gl-shell>.gl-nav button{border-radius:0;padding:12px 9px 11px;background:transparent;border-bottom:2px solid transparent;box-shadow:none;font-weight:500}\n.glw.gl-shell>.gl-nav button{border-width:0 0 2px}\n.glw.gl-shell>.gl-nav button[aria-current]{color:var(--text);border-bottom-color:var(--accent);font-weight:650}\n.glw :is(.gl-modes,.is-states,.gl-nav) button:focus:not(:focus-visible){outline:none}\n.glw.gl-shell>.gl-nav button:hover{color:var(--text);background:var(--hover)}\n.glw .gl-projectbar+.gl-nav+.gl-body>.gl-content{padding:22px clamp(16px,3cqw,38px) 56px}\n.glw .gl-projectbar+.gl-nav+.gl-body h1{font-size:24px;margin-bottom:18px}\n.glw .gl-shortcuts>div>progress{width:75px}\n.glw .gl-resume section>button{display:flex;flex-direction:column;align-items:flex-start;gap:4px}\n.glw .gl-resume section>button b{display:grid;grid-template-columns:auto minmax(0,1fr);text-align:left}\n.glw .gl-resume section>button small{padding-left:30px}\n.glw .gl-shortcuts .gl-chat-start{color:var(--accent)}\n.glw .gl-body{scrollbar-gutter:stable}\n.glw .gl-content :is(input,textarea,select,button):focus-visible{outline-offset:2px}\n.glw :is(button,summary){touch-action:manipulation}\n .glw .gl-shortcuts{position:relative;gap:8px;flex-wrap:nowrap;align-items:center}\n.glw .gl-shortcuts button[aria-expanded],.glw .gl-shortcuts .gl-chat-start{display:inline-flex;align-items:center;justify-content:center;gap:7px;height:32px;border-radius:8px;font-size:13px;padding:0 11px}\n.glw .gl-shortcuts button[aria-expanded=true] svg{transform:rotate(180deg)}\n.glw .gl-shortcuts .gl-chat-start{background:transparent;color:var(--accent);font-weight:500}\n.glw .gl-shortcuts .gl-chat-start:hover{background:var(--hover)}\n.glw .gl-create-options,.glw .gl-shortcuts .gl-resume{position:absolute;right:0;top:calc(100% + 6px);z-index:12;border:1px solid var(--line);background:var(--dsw-alias-bg-overlay);box-shadow:0 8px 24px #0002;border-radius:12px;padding:6px;max-width:calc(100cqw - 32px)}\n.glw .gl-create-options{display:grid;width:160px;gap:2px}\n.glw .gl-create-options button{background:transparent;text-align:left;border-radius:4px;padding:6px 10px}\n.glw .gl-create-options button:hover:not(:disabled){background:var(--hover)}\n.glw .gl-shortcuts .gl-resume{padding:10px}\n.glw .gl-shortcuts .gl-resume button{white-space:normal;overflow-wrap:anywhere}\n.glw .gl-feed-end{min-height:1px;grid-column:1/-1}\n.glw .gl-pipeline-alert{bottom:auto;top:60px;gap:6px;width:min(370px,90vw);overflow-wrap:anywhere;border:1px solid var(--line)}\n.glw .gl-pipeline-alert .row{justify-content:space-between}\n.glw .gl-loading{display:block;width:min(220px,75%);height:12px;margin:10px 0;border-radius:4px;background:var(--hover);animation:gl-wait .18s step-end both}\n@keyframes gl-wait{from{opacity:0}to{opacity:1}}\n.glw .gl-body>.gl-content{max-width:1320px;padding:22px clamp(16px,3cqw,38px) 56px}\n.glw .gl-body>.gl-content>h1{font-size:24px;line-height:1.35;font-weight:650;letter-spacing:-.02em;margin-bottom:16px}\n.glw .gl-body>.gl-content .gl-section-title{margin-bottom:8px}\n@container gl (max-width:740px){.glw .gl-projectbar{padding:8px 14px 4px;gap:6px}.glw .gl-projectbar button.gl-path{font-size:15px;min-height:24px}.glw .gl-shortcuts{width:auto;margin-left:auto;gap:4px}.glw .gl-shortcuts button[aria-expanded],.glw .gl-shortcuts .gl-chat-start{font-size:12px;padding-inline:8px;gap:4px}.glw.gl-shell>.gl-nav button{padding:9px 8px;font-size:13px}.glw .gl-body>.gl-content,.glw .gl-projectbar+.gl-nav+.gl-body>.gl-content{padding:15px 13px 48px}.glw .gl-body{scrollbar-gutter:auto}}\n@container gl (max-width:480px){.glw .gl-shortcuts{width:100%;justify-content:flex-end}.glw .gl-shortcuts .gl-chat-start{margin-right:auto}.glw .gl-resume{max-height:40vh}.glw .gl-head{padding:8px 11px;gap:7px}}\n@media(prefers-reduced-motion:reduce){.glw *{animation:none!important;transition:none!important}}\n.glw{--blue:light-dark(#3455cd,#a0b6ff);--accent:var(--blue);--danger:light-dark(#be3436,#ff9e9d);--success:light-dark(#117354,#71dcab);--warning:light-dark(#925603,#f5c779);--review:light-dark(#6b42bb,#cbb2ff);--fast:100ms;--move:160ms;--enter:220ms;font-family:'Microsoft YaHei UI','Segoe UI',system-ui,sans-serif}\n.glw :is(button,summary,input,textarea,select){transition:background-color var(--fast) ease-out,color var(--fast) ease-out,border-color var(--fast) ease-out}\n.glw button:active:not(:disabled){transform:none}\n.glw button.primary{color:light-dark(white,#122251);background:light-dark(#3757d4,#b6c5ff)}\n.glw button.primary:hover:not(:disabled){background:light-dark(#2945b7,#d3dbff)}\n.glw .good{color:var(--success)}.glw .warn{color:var(--warning)}.glw h3{font-size:18px}\n.glw .gl-head{padding-block:0;min-height:60px;gap:20px;justify-content:flex-start}\n.glw .gl-head .gl-nav{background:transparent;border-radius:0;gap:8px;padding:0;align-self:stretch;align-items:stretch;flex:1}\n.glw .gl-head .gl-nav button,.glw .gl-frame>.gl-nav button{background:transparent;box-shadow:none;border-radius:0;border:0;border-bottom:2px solid transparent;padding:10px 7px;white-space:nowrap}\n.glw .gl-head .gl-nav [aria-current],.glw .gl-frame>.gl-nav [aria-current]{border-bottom-color:var(--accent);color:var(--text);font-weight:650}\n.glw .gl-frame>.gl-nav{gap:5px;padding-inline:clamp(12px,3cqw,38px)}\n.glw .gl-frame>.gl-nav select{width:auto;background:transparent;border:0;padding-inline:4px}\n.glw .gl-frame>.gl-nav .gl-project-more{display:none}\n.glw .gl-frame>.gl-nav button[aria-current],.glw .gl-head .gl-nav button[aria-current]{background:transparent;box-shadow:none;border-bottom-color:var(--accent)}\n.glw .gl-frame>.gl-nav button:hover,.glw .gl-head .gl-nav button:hover{background:var(--hover)}\n@container gl (max-width:740px){\n .glw .gl-frame>.gl-nav button:nth-child(n+3):not(:nth-child(4)),.glw .gl-frame>.gl-nav select{display:none}\n .glw .gl-frame>.gl-nav .gl-project-more{display:block;width:66px}\n}\n.glw .gl-head .gl-tools{margin-left:auto;flex-wrap:nowrap;gap:3px}\n.glw .gl-switch{position:relative;font-size:16px}\n.glw .gl-switch summary{display:flex;align-items:center;gap:6px;list-style:none;padding:6px 0}\n.glw .gl-switch>.stack{position:absolute;top:100%;left:0;z-index:35;gap:2px;background:var(--dsw-alias-bg-overlay);padding:6px;border:1px solid var(--line);border-radius:12px;box-shadow:0 8px 28px #0002;min-width:152px}\n.glw .gl-switch button{text-align:left;background:none}\n.glw .gl-switch button:hover{background:var(--hover)}\n.glw .gl-frames,.glw .gl-frame{display:flex;flex-direction:column;min-width:0;min-height:0;flex:1;position:relative}\n.glw .gl-frame{background:var(--bg);outline:none}\n.glw .gl-frame[inert]{pointer-events:none}\n.glw .gl-drawer{position:absolute;inset:0 0 0 auto;width:min(960px,94%);box-shadow:-12px 8px 40px #0002;border-inline-start:1px solid var(--line)}\n.glw .gl-return{padding:8px clamp(12px,3cqw,38px);background:var(--sheet)}\n.glw .gl-return small{flex:1;min-width:100px;text-align:right}\n.glw .gl-current{border-block-start:1px solid var(--line);padding:16px 0}\n.glw .gl-body>.gl-page-selectProject{width:100%;max-width:1080px}\n.glw .gl-picker-head{display:flex;align-items:center;justify-content:space-between;gap:16px;margin-bottom:18px}\n.glw .gl-picker h1{margin:0;font-size:24px}\n.glw .gl-picker p{margin:4px 0 0;color:var(--muted);font-size:13px}\n.glw .gl-picker form{display:flex;align-items:center;gap:8px;width:min(48%,420px);padding:2px 10px;border-radius:8px;color:var(--muted);background:var(--sheet);border:1px solid var(--line)}\n.glw .gl-picker form:focus-within{outline:2px solid var(--accent);outline-offset:1px}\n.glw .gl-picker form input[type=search]{flex:1;min-width:0;color:var(--text);padding-inline:0;border:0;outline:none;background:none;font-size:14px}\n.glw .gl-picker input::-webkit-search-cancel-button{display:none}\n.glw .gl-picker-scopes{display:flex;gap:20px;flex-wrap:wrap;border-bottom:1px solid var(--line);margin-bottom:8px}\n.glw .gl-picker-scopes button{padding:8px 0;color:var(--muted);background:none;border:0;border-bottom:2px solid transparent;border-radius:0;font-size:14px}\n.glw .gl-picker-scopes button[aria-pressed=true]{color:var(--text);font-weight:600;border-bottom-color:var(--accent)}\n.glw .gl-picker .gl-choice,.glw .gl-choice-caption{display:grid;grid-template-columns:auto minmax(0,1fr) auto 16px;align-items:center;gap:12px;width:100%;padding:10px 12px;color:var(--muted);font-size:13px;line-height:1.45}\n.glw .gl-choice-caption{padding-block:6px;background:var(--sheet);border-radius:6px}\n.glw .gl-choice-caption span:first-child{grid-column:1/3}\n.glw .gl-picker button.gl-choice{border:0;border-bottom:1px solid var(--line);border-radius:0;background:none;text-align:left;white-space:normal;overflow-wrap:anywhere}\n.glw .gl-choice .gl-face{border-radius:8px}\n.glw .gl-choice-info{display:grid;min-width:0;gap:2px}\n.glw .gl-choice-info strong{font-size:15px;font-weight:600;color:var(--text)}\n.glw .gl-choice-info small{font-size:13px;font-weight:400}\n.glw .gl-choice-info strong small{margin-inline-start:8px}\n.glw .gl-picker button.gl-choice:is(:hover,:focus-visible){background:var(--hover);color:var(--accent)}\n.glw .gl-picker-empty{padding:36px 12px;text-align:center;overflow-wrap:anywhere}\n.glw .gl-picker-empty strong{display:block;margin-bottom:8px}\n.glw .gl-picker-empty button{margin-inline:6px}\n@container gl (max-width:620px){\n .glw .gl-picker-head{align-items:stretch;flex-direction:column;gap:12px;margin-bottom:8px}\n .glw .gl-picker h1{font-size:21px}\n .glw .gl-picker form{width:100%}\n .glw .gl-picker-scopes{gap:14px}\n .glw .gl-picker .gl-choice,.glw .gl-choice-caption{grid-template-columns:auto minmax(0,1fr) 16px;gap:9px;padding-inline:6px}\n .glw .gl-choice>:is(time,small),.glw .gl-choice-caption span:last-child{display:none}\n}\n.glw .gl-impact{white-space:pre-wrap;line-height:1.8;margin-block:16px 20px;overflow-wrap:anywhere}\n.glw .gl-confirm-actions{border-top:1px solid var(--line);padding-top:16px;justify-content:flex-end}\n.glw.gl-feedback dialog{padding:22px;border:1px solid var(--line);border-radius:16px}\n.glw.gl-feedback dialog h3{margin:0}\n.glw .gl-loading{animation-duration:300ms}\n@keyframes glw-drawer{from{transform:translateX(12px);opacity:0}}\n@keyframes glw-pop{from{transform:translateY(-4px);opacity:0}}\n@media(prefers-reduced-motion:no-preference){\n .glw.gl-side,.glw .gl-drawer{animation:glw-drawer var(--enter) ease-out}\n .glw :is(dialog[open],.gl-switch[open]>.stack,.gl-create-options,.gl-resume,.gl-custom[open]>.stack){animation:glw-pop var(--move) ease-out}\n}\n@media(prefers-reduced-motion:reduce){.glw.gl-side,.glw *{scroll-behavior:auto!important;animation:none!important;transition:none!important}}\n@media(pointer:coarse){.glw.gl-shell :is(button,summary,input:not([type=checkbox],[type=radio]),select){min-height:44px}}\n@container gl (min-width:741px){.glw .gl-head{flex-wrap:nowrap}.glw .gl-head .gl-nav{order:0;justify-content:flex-start}.glw .gl-head .gl-nav button{flex:none}}\n@container gl (max-width:740px){\n .glw .gl-head{gap:4px;padding:6px 12px 0;flex-wrap:wrap}\n .glw .gl-head .gl-nav{order:3;flex:1 0 100%;justify-content:space-between;gap:0}\n .glw .gl-head .gl-nav button{padding:9px 3px;font-size:13px}\n .glw .gl-head .gl-title,.glw .gl-head .gl-tools{gap:0}\n .glw .gl-head .gl-tools button,.glw .gl-head .gl-title button{margin:0;width:30px}\n .glw .gl-drawer{width:100%;border:0;box-shadow:none}\n .glw .gl-frame>.gl-nav button{font-size:13px;padding:8px 6px}\n}\n\n.glw .gl-calendar,.glw .gl-heat,.glw .gl-sections>div{min-width:0;max-width:100%}\n.glw .gl-calendar .gl-section-title{flex-wrap:wrap;gap:6px 12px;margin-bottom:8px}\n.glw .gl-calendar .gl-section-title .muted{font-size:13px;font-variant-numeric:tabular-nums}\n.glw .gl-heat{--h0:color-mix(in srgb,var(--text) 8%,var(--bg));--h1:#b3dbff;--h2:#73b6fb;--h3:#3186ed;--h4:#1159ba;font-size:12px;color:var(--muted)}\n.glw .gl-heat-scroll{overflow-x:auto;overscroll-behavior-x:contain;scrollbar-width:thin;padding:3px}\n.glw .gl-heat-grid{display:grid;grid-template-columns:21px repeat(var(--weeks),minmax(11px,1fr));grid-template-rows:21px repeat(7,auto);align-items:center;gap:3px;min-width:calc(24px + var(--weeks) * 14px)}\n.glw .gl-heat-grid>span{line-height:1;white-space:nowrap;overflow:visible;pointer-events:none}\n.glw .gl-heat [data-level=\"0\"]{--cell:var(--h0)}\n.glw .gl-heat [data-level=\"1\"]{--cell:var(--h1)}\n.glw .gl-heat [data-level=\"2\"]{--cell:var(--h2)}\n.glw .gl-heat [data-level=\"3\"]{--cell:var(--h3)}\n.glw .gl-heat [data-level=\"4\"]{--cell:var(--h4)}\n.glw .gl-heat button.gl-heat-cell,.glw .gl-heat-key i{background:var(--cell,transparent);border-radius:4px;border:0;width:100%;height:auto;aspect-ratio:1;min-width:0;min-height:0;padding:0;margin:0;box-shadow:none;opacity:1}\n.glw .gl-heat [data-level=\"unknown\"]{--cell:color-mix(in srgb,var(--text) 4%,var(--bg))}\n.glw .gl-heat button.gl-heat-cell:is(:hover,:focus-visible,[aria-pressed=true]){outline:2px solid var(--text);outline-offset:1px;z-index:1}\n.glw .gl-heat-footer,.glw .gl-heat-key,.glw .gl-member{display:flex;align-items:center;gap:6px;flex-wrap:wrap}\n.glw .gl-heat-footer{justify-content:space-between;margin:8px 3px 0;font-variant-numeric:tabular-nums}\n.glw .gl-heat-key{gap:4px;margin-left:auto}.glw .gl-heat-key i{width:12px}\n.glw .gl-person{flex:1 1 140px;min-width:0;display:flex;flex-direction:column;gap:3px;overflow-wrap:anywhere}\n.glw .gl-person .muted,.glw .gl-person small{font-size:13px;color:var(--muted);font-weight:400}\n.glw .gl-member{padding:5px 0;gap:12px}.glw .gl-member b{font-size:15px;font-weight:600}\n.glw .gl-member>.row{margin-left:auto}.glw .gl-version{margin:8px 0}\n.glw .gl-project .gl-project-name{padding:7px 4px;min-width:min(230px,100%)}\n.glw .gl-project .row{gap:2px}.glw .gl-project .row button:hover{color:var(--accent);background:var(--sheet)}\n.glw .gl-page-projects form input,.glw .gl-page-search form input[type=search]{flex:1 1 220px}\n.glw .gl-page-search input[type=number],.glw .gl-page-activity input[type=number]{width:145px}\n.glw .gl-page-activity .gl-calendar{margin-bottom:15px}.glw .gl-event time{color:var(--muted)}\n.glw .gl-search-result{display:flex;align-items:center;gap:12px;width:100%;background:none;text-align:left;padding:5px;white-space:normal}\n.glw .gl-search-result:hover{background:var(--sheet)}\n.glw .gl-page-home{padding-top:19px}\n.glw .gl-dashboard .gl-heading{margin-bottom:24px;flex-wrap:wrap}\n.glw .gl-dashboard .gl-heading>div{min-width:0;overflow-wrap:anywhere;flex:1 1 140px}\n.glw .gl-home-columns{display:grid;grid-column:1/-1;grid-template-columns:minmax(0,1.7fr) minmax(260px,1fr);gap:clamp(20px,3cqw,40px)}\n.glw .gl-home-columns>div{display:flex;flex-direction:column;gap:26px;min-width:0}\n.glw .gl-home-columns>div+div{border-left:1px solid var(--line);padding-left:clamp(16px,2.5cqw,34px)}\n.glw .gl-home-columns .gl-block-releases progress{width:100%;height:7px;accent-color:var(--blue)}\n.glw .gl-home-columns .gl-section-title,.glw .gl-inbox .gl-section-title{flex-wrap:wrap;gap:8px}\n.glw .gl-inbox{container:inbox / inline-size}\n.glw .gl-inbox-tabs{display:flex;flex-wrap:wrap;padding:2px;background:var(--sheet);border-radius:8px}\n.glw .gl-inbox-tabs button{background:none;border:none;color:var(--muted);padding:4px 9px;font-size:13px}\n.glw .gl-inbox-tabs [aria-pressed=true]{background:var(--bg);color:var(--text);font-weight:650}\n.glw .gl-inbox-row{border-top:1px solid var(--line);overflow-wrap:anywhere}\n.glw .gl-inbox-row>summary{display:flex;align-items:center;gap:10px;cursor:pointer;list-style:none;padding-block:13px;transition:background-color 100ms ease-out}\n.glw .gl-inbox-row>summary:is(:hover,:focus-visible){background:var(--sheet)}\n.glw .gl-inbox-row>summary>span:first-child{color:var(--ink,var(--blue))}\n.glw .gl-inbox-body{display:grid;flex:1;gap:5px;min-width:0}\n.glw .gl-inbox-body b{font-size:15px;font-weight:600;line-height:1.5}\n.glw .gl-inbox-body small{font-size:13px;color:var(--muted);line-height:1.5}\n.glw .gl-inbox-row .gl-badge{min-width:78px;text-align:center;justify-content:center}\n.glw .gl-inbox-row[open]>summary>span:last-child{transform:rotate(90deg)}\n.glw .gl-inbox-expanded{display:grid;gap:8px;padding:0 4px 14px 28px;font-size:13px}\n.glw .gl-inbox-expanded summary{cursor:pointer;min-height:32px}\n@media(prefers-reduced-motion:no-preference){.glw .gl-inbox-row[open]>.gl-inbox-expanded{animation:gl-inbox-in 160ms ease-out}}\n@keyframes gl-inbox-in{from{opacity:0;transform:translateY(-4px)}}\n@media(prefers-reduced-motion:reduce){.glw .gl-inbox-row>summary{transition:none}}\n@container gl (max-width:740px){.glw .gl-home-columns{grid-template-columns:minmax(0,1fr)}.glw .gl-home-columns>div+div{border:none;padding:0}}\n@container inbox (max-width:510px){.glw .gl-inbox-avatar{display:none}}\n@container inbox (max-width:390px){.glw .gl-inbox-row>summary{display:grid;grid-template-columns:18px minmax(0,1fr) 12px;gap:6px}.glw .gl-inbox-row .gl-badge{grid-column:2;justify-self:start}.glw .gl-inbox-row>summary>span:last-child{grid-column:3;grid-row:1}.glw .gl-inbox-tabs button{padding-inline:6px}}\n.glw .gl-modes{display:flex;gap:16px}\n.glw .gl-modes button{padding:6px 0;border-radius:0;background:none;color:var(--muted);font-size:clamp(15px,2.2cqw,20px);border-bottom:2px solid transparent}\n.glw .gl-modes button:hover{color:var(--text)}\n.glw .gl-modes button[aria-pressed=true]{color:var(--text);font-weight:650;box-shadow:inset 0 -2px var(--blue)}\n.glw .gl-modes button{border:0}\n@container gl (min-width:821px){\n  .glw .gl-block-plan:has(+.gl-block-resume),.glw .gl-block-plan+.gl-block-resume{grid-column:auto}\n}\n.glw .gl-dashboard h1{font-size:24px;line-height:1.3}\n.glw .gl-dashboard .gl-heading>span{padding-top:2px}\n.glw .gl-dashboard .gl-sections{row-gap:16px}\n.glw .gl-dashboard .gl-section-title{margin-bottom:4px}\n.glw .gl-dashboard .gl-numbers{padding:10px;border-radius:16px;row-gap:4px}\n.glw .gl-dashboard .gl-stat{padding:8px 10px;gap:5px}\n.glw .gl-dashboard .gl-stat strong{font-size:26px}\n.glw .gl-dashboard button.gl-task-open{padding-block:9px}\n.glw .gl-dashboard .gl-block{grid-column:1/-1}\n@container gl (min-width:821px){\n  .glw .gl-dashboard .gl-block-following:has(+.gl-block-activity),.glw .gl-dashboard .gl-block-following+.gl-block-activity,\n  .glw .gl-dashboard .gl-block-activity:has(+.gl-block-following),.glw .gl-dashboard .gl-block-activity+.gl-block-following{grid-column:auto}\n}\n@container gl (max-width:680px){\n  .glw .gl-dashboard .gl-stat{padding:6px}\n  .glw .gl-heat-grid{grid-template-columns:21px repeat(var(--weeks),15px);min-width:max-content}\n  .glw .gl-member{gap:8px}.glw .gl-member .gl-person{flex-basis:100px}\n  .glw .gl-page-activity label{display:flex;align-items:center;gap:4px}\n  .glw .gl-page-search form input[type=search]{flex-basis:100%}\n}\n\n.glw .gl-content.gl-page-boards{max-width:none;width:100%;min-width:0}\n.glw .is-workspace,.glw .is-workspace .stack:has(>.is-focus){gap:10px}\n.glw .is-board-head{gap:12px}\n.glw .gl-page-boards .is-board-head h1{margin:0;font-size:22px}\n.glw .is-board-head select{max-width:min(100%,240px);font-weight:600}\n.glw .is-board-actions{margin-inline-start:auto}\n.glw .is-toolbar{gap:8px}\n.glw .is-toolbar .gl-label-filter{max-width:100%}\n.glw .is-toolbar .gl-label-filter:has(.gl-label-panel){flex-basis:100%}\n.glw .is-board-search{display:flex;align-items:center;flex:0 1 320px;min-width:0;background:var(--sheet);border:1px solid var(--line);border-radius:8px}\n.glw .is-board-search:focus-within{outline:2px solid var(--accent);outline-offset:1px}\n.glw .is-board-search input[type=search]{min-width:0;flex:1;background:none;border:none;outline:none;font-size:13px}\n.glw .is-board-search button[type=submit]{display:grid;place-items:center;flex:none;background:none;border:0;color:var(--muted)}\n.glw .is-dimensions{display:flex;flex-wrap:wrap;gap:2px;max-width:100%;padding:3px;border-radius:10px;background:var(--sheet)}\n.glw .is-dimensions button{background:transparent;color:var(--muted);padding-inline:8px;flex:auto}\n.glw .is-dimensions button[aria-pressed=true]{background:var(--bg);color:var(--blue);font-weight:600}\n@container gl (max-width:520px){.glw .is-dimensions{width:100%}.glw .is-dimensions button{padding-inline:4px}}\n.glw .is-toolbar>button,.glw .is-settings button{font-size:13px;padding:6px 10px;min-height:32px}\n.glw button.is-subtle,.glw button.is-more{color:var(--muted);background:transparent}\n.glw .is-settings{display:flex;flex-wrap:wrap;align-items:end;gap:14px;padding:14px;background:var(--sheet);border-radius:12px}\n.glw .is-settings .row,.glw .is-editor>.row{align-items:end}\n.glw .is-board{display:flex;flex-wrap:wrap;align-items:flex-start;gap:12px;min-width:0;padding-bottom:12px}\n.glw .is-column{display:flex;flex-direction:column;flex:1 1 270px;min-width:0;background:var(--sheet);overflow-wrap:anywhere}\n.glw .is-board:has(.is-cards)>.is-column:is(.is-vacant,.is-collapsed){flex:0 1 220px}\n.glw .is-cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,310px),1fr));gap:10px;min-width:0}\n.glw .is-column.is-vacant>.muted{border:1px dashed var(--line);border-radius:8px}\n.glw .is-column.is-vacant.is-over>.muted{color:var(--accent);border-color:currentColor}\n.glw .is-column.is-vacant.is-over>.muted{font-size:0}\n.glw .is-column.is-vacant.is-over>.muted::after{content:'松开以预览移动';font-size:13px}\n.glw .is-cards:has(.is-quick){align-items:start}\n.glw .is-column.is-over{outline:2px solid var(--accent);outline-offset:-2px;background:color-mix(in srgb,var(--accent) 9%,var(--bg))}\n.glw .is-column>.muted{text-align:center;padding:24px 0}\n.glw .is-column-head,.glw .is-card-top,.glw .is-meta,.glw .is-faces{display:flex;align-items:center;gap:8px;min-width:0}\n.glw .is-column-head{min-height:34px;padding:0 5px;font-size:15px}\n.glw .is-column-head>.muted{font-size:13px;font-variant-numeric:tabular-nums}\n.glw .is-column-head button{margin-inline-start:auto;flex:none;font-size:13px}\n.glw .is-dot{width:9px;height:9px;flex:none;border-radius:50%;background:var(--accent)}\n.glw .is-dot.is-open{background:light-dark(#168353,#62d99f)}\n.glw .is-dot.is-closed{background:var(--muted)}\n.glw .is-card{background:var(--bg);min-width:0}\n.glw .is-card:hover,.glw .is-card:focus-within{outline:1px solid var(--line)}\n.glw button.is-title{background:transparent;flex:1;min-width:0;padding:1px 0;border:0;font-size:15px;line-height:1.48;text-align:start;font-weight:600;white-space:normal;overflow-wrap:anywhere;color:var(--text)}\n.glw button.is-title:hover{color:var(--accent);background:transparent}\n.glw button.is-more{display:grid;place-items:center;width:30px;height:30px;flex:none;padding:0;margin-inline-end:-5px}\n.glw button.is-more[aria-expanded=true]{color:var(--accent);background:var(--sheet)}\n.glw .is-meta{margin-top:4px;gap:4px 10px;flex-wrap:wrap;font-size:12.5px;font-variant-numeric:tabular-nums}\n.glw .is-faces{gap:2px;flex:none}\n.glw .is-faces>span{display:inline-flex;align-items:center}\n.glw .is-faces>span+span{margin-inline-start:-5px}\n.glw .is-faces>.muted{margin-inline-start:3px}\n.glw .is-quick{border-top:1px solid var(--line);padding-top:10px;margin-top:12px;gap:8px}\n.glw .is-list-head,.glw .is-states,.glw .is-record-meta{display:flex;align-items:center;gap:8px;flex-wrap:wrap;min-width:0}\n.glw .is-list-head{justify-content:space-between;border-bottom:1px solid var(--line)}\n.glw .is-states button{border-radius:0;border-bottom:2px solid transparent;background:none;color:var(--muted);padding:9px 8px;font-size:14px}\n.glw .is-states button[aria-pressed=true]{border-bottom-color:var(--blue);color:var(--text);font-weight:650}\n.glw .is-states button{border-width:0 0 2px}\n.glw .is-search :is(input,button){min-height:34px;font-size:13px}\n.glw .is-list .gl-issue-line{padding:14px 8px;align-items:flex-start;gap:12px}\n.glw .is-list .gl-issue-line:is(:hover,:focus-within){background:color-mix(in srgb,var(--sheet) 58%,transparent)}\n.glw .gl-issue-line>div{display:grid;grid-template-columns:minmax(0,1fr);gap:6px}\n.glw .gl-issue-line button.gl-issue-name{font-size:15px;font-weight:600;line-height:1.45;padding:0;min-height:0;white-space:normal;overflow-wrap:anywhere;text-align:start}\n.glw .is-record-meta,.glw .is-record-meta button.link{font-size:13px;font-variant-numeric:tabular-nums;gap:4px 12px;padding:0;min-height:0;overflow-wrap:anywhere;white-space:normal}\n.glw .is-record-meta button.link{max-width:100%}\n.glw .gl-issue-line>button.is-subtle{padding:3px 7px;font-size:13px}\n@container gl (max-width:540px){\n  .glw .is-list .gl-issue-line{display:grid;grid-template-columns:18px minmax(0,1fr) auto;gap:8px;padding-inline:0}\n  .glw .is-list .gl-issue-line>div{grid-column:2/-1}\n  .glw .is-list .is-faces{grid-column:2}.glw .is-list button.is-subtle{grid-column:3}\n  .glw .is-search{gap:6px}.glw .is-search input{flex:1 1 calc(100% - 75px);min-width:0}\n  .glw .is-search button,.glw .is-states button{padding-inline:6px}\n}\n.glw .is-list .gl-issue-line:last-child{border-bottom:0}\n.glw .is-detail,.glw .is-editor{max-width:980px;margin-inline:auto;overflow-wrap:anywhere}\n.glw .is-detail>h2,.glw .is-editor>h2{margin:0;font-size:clamp(21px,3cqw,28px);line-height:1.3;font-weight:650;letter-spacing:-.02em}\n.glw .is-detail h3{margin:16px 0 0;font-size:18px}\n.glw .is-thread{padding:14px 0 0;border-top:1px solid var(--line)}\n.glw .is-thread>div+div{margin:12px 0 0 26px}\n.glw .is-thread .gl-markdown{margin:6px 0}\n.glw .is-detail-title{gap:8px 16px;justify-content:space-between}\n.glw .is-detail-title h2{margin:0;min-width:0;flex:1 1 240px;font-size:24px;font-weight:650;line-height:1.35;overflow-wrap:anywhere}\n.glw .is-editor>.row>label.stack{flex:1 1 180px}\n.glw .is-editor>label:first-of-type input{font-weight:550;font-size:17px}\n.glw .is-editor>.row:last-child{padding-top:8px}\n.glw .is-release-head{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px}\n.glw .is-release-head h2{font-size:24px;font-weight:650;line-height:32px;margin:0}\n.glw .is-release-head>.row{margin-inline-start:auto}\n.glw .is-release-head :is(select,button){box-sizing:border-box;height:32px;min-height:32px;width:auto;padding:0 12px;font-size:13px;line-height:normal}\n.glw .is-empty{display:flex;flex-direction:column;align-items:center;gap:6px;text-align:center;padding:48px 12px;border-top:1px solid var(--line)}\n.glw .is-release{display:flex;align-items:center;flex-wrap:wrap;gap:8px 14px;padding:14px 0;border-bottom:1px solid var(--line)}\n.glw .is-release button.is-title{flex:1 1 200px}\n.glw .is-progress{display:grid;grid-template-columns:minmax(105px,auto) 1fr 48px;gap:12px;align-items:center;font-variant-numeric:tabular-nums}\n.glw .is-progress progress{width:100%;height:8px;accent-color:var(--accent)}\n@container gl (max-width:600px){\n  .glw .is-board{gap:10px}\n  .glw .is-card{padding:10px}.glw .is-card-top{gap:5px}\n  .glw .is-editor>.row>label.stack{flex-basis:100%}\n  .glw .is-release button.is-title{flex-basis:100%}\n}\n\n.glw .is-focus{display:flex;gap:4px;flex-wrap:wrap;border-bottom:1px solid var(--line);padding-bottom:8px}\n.glw .is-focus button{display:inline-flex;align-items:center;gap:7px;background:transparent;color:var(--muted);border-radius:8px}\n.glw .is-focus button[aria-pressed=true]{background:var(--sheet);color:var(--text);font-weight:650}\n.glw .is-focus button span{font-size:12px;font-variant-numeric:tabular-nums;color:var(--muted)}\n.glw .is-focus button.is-mode{margin-inline-start:auto;font-size:13px}\n.glw .is-board .is-column{padding:0 10px 12px;gap:10px;border-radius:12px}\n.glw .is-board .is-column-head{padding:10px 4px 0;min-height:42px}\n.glw .is-board .is-card{display:flex;flex-direction:column;gap:6px;border-radius:8px;border:1px solid var(--line);padding:8px 12px 10px}\n.glw .is-board .is-card-top{flex-wrap:wrap;gap:5px;font-size:12px}\n.glw .is-card-top button.is-more{margin-left:auto}\n.glw .is-card button.is-board-title{display:block;flex:none;width:100%;text-align:left;padding:0;min-height:0;font-size:15px;line-height:1.45;font-weight:600;background:transparent;color:var(--text);white-space:normal;overflow-wrap:anywhere}\n.glw .is-card button.is-board-title:hover{color:var(--accent)}\n.glw .is-excerpt{color:var(--muted);font-size:13px;line-height:1.5;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}\n.glw .is-board .is-meta{margin:0;gap:4px 7px;flex-wrap:wrap}\n.glw .is-owner,.glw .is-task-progress{display:flex;align-items:center;gap:7px;min-width:0}\n.glw .is-owner{border-top:1px solid var(--line);padding-top:8px;margin-top:auto;flex-wrap:wrap}\n.glw .is-owner .muted,.glw .is-card-top .muted{font-size:12px}\n.glw .is-task-progress progress{min-width:0;flex:1}\n@container gl (max-width:860px){\n .glw .is-board-head{gap:8px}\n .glw .is-board-head .is-dimensions{width:auto;flex:1 1 265px}\n .glw .is-board-search{flex:1 1 200px}\n}\n@container gl (max-width:619px){\n .glw .is-board{flex-direction:column;align-items:stretch}\n .glw .is-board>.is-column,.glw .is-board:has(.is-cards)>.is-column:is(.is-vacant,.is-collapsed){flex:none}\n .glw .is-focus button,.glw .is-toolbar>button{padding-inline:6px}\n .glw .is-board-search{flex-basis:100%}\n .glw .gl-page-boards .is-board-head h1{font-size:19px}\n .glw .is-board-head select{flex:1;min-width:96px;max-width:100%}\n .glw .is-board-actions{width:100%;justify-content:space-between}\n}\n.glw .is-fold[aria-expanded=true] svg{transform:rotate(90deg)}\n.glw .is-grip:active{cursor:grabbing}\n.glw .is-card:focus-within{outline:2px solid var(--accent);outline-offset:2px}\n.glw .is-card .is-grip{cursor:grab;font-size:17px;user-select:none;color:var(--muted);padding-inline:3px}\n.glw .is-board .is-dragging{opacity:.4;border-style:dashed}\n.glw .is-column.is-over .is-column-head{box-shadow:inset 0 -2px var(--accent)}\n.glw .is-board button.is-fold{min-width:26px;padding-inline:4px;font-size:16px;background:transparent}\n.glw .is-board button.is-fold:first-child{margin:0}\n.glw .is-board .is-column:has(.is-fold[aria-expanded=false]){min-height:0;align-self:start}\n@media (prefers-reduced-motion:reduce){.glw *{scroll-behavior:auto!important;transition-duration:0ms!important;animation-duration:0ms!important}}\n\n.glw :is(.rv-tools,.rv-tools form,.rv-query,.rv-head,.rv-footer,.rv-check,.rv-thread-actions,.rv-job-actions,.rv-participants,.rv-reviewers){display:flex;align-items:center;gap:8px;min-width:0}\n.glw :is(.rv-title,.rv-head h2,.rv-form h2){font-size:24px;margin:0}\n.glw :is(.gl-page-mrs,.gl-page-pipelines){padding-top:18px}\n.glw .rv-tools{flex-wrap:wrap}.glw .rv-tools form{flex:1 1 220px;max-width:560px}.glw .rv-tools>.primary{margin-left:auto}\n.glw .rv-tools select{width:140px;max-width:46%}.glw .rv-query{flex:1;gap:0;background:var(--sheet);border-radius:8px;border:1px solid var(--line)}\n.glw .rv-tools :is(select,button,.rv-query){font-size:13px;min-height:32px;height:32px;padding-block:0}\n.glw .rv-query input[type=search]{flex:1;background:none;border:0;padding:0 0 0 12px;font-size:13px;min-height:30px;height:30px}.glw .rv-query>button,.glw .rv-tools>.gl-icon{flex:none;width:32px}.glw .rv-tools .rv-query>button{min-height:30px;height:30px}\n.glw .rv-empty{padding:38px 10px;text-align:center;color:var(--muted)}\n.glw .rv-draft{display:grid;grid-template-columns:minmax(0,1fr);gap:16px;min-width:0;border:0;margin:0;padding:0}\n.glw .rv-draft button[aria-pressed=true]{background:var(--soft);color:var(--accent);font-weight:600}\n.glw .rv-impact{display:flex;flex-direction:column;align-items:flex-start;gap:8px;background:var(--sheet);border-radius:10px;padding:12px 16px;white-space:pre-wrap;overflow-wrap:anywhere;line-height:1.65}\n.glw .rv-checks .rv-merge{min-width:min(11em,100%);max-width:100%;white-space:normal;overflow-wrap:anywhere}\n.glw .rv-list>*+*,.glw .rv-threads>article+article,.glw .rv-job+.rv-job{border-top:1px solid var(--line)}\n.glw .rv-run,.glw button.rv-mr{display:grid;width:100%;align-items:center;gap:14px;padding:14px 6px;min-width:0;text-align:left;background:none;border-radius:0;font-weight:400}\n.glw button.rv-mr{grid-template-columns:auto minmax(0,1fr) auto minmax(90px,auto) 104px;border-inline:0;border-bottom:0}\n.glw .rv-run{grid-template-columns:minmax(0,1fr) 80px 84px 88px 104px;justify-items:start;padding-block:9px}\n.glw .rv-run time,.glw .rv-mr time{justify-self:end;white-space:nowrap;font-size:12px}\n.glw .rv-open{background:none;padding:4px;text-align:left;min-width:0;width:100%}.glw .rv-subject,.glw .rv-state{display:grid;gap:4px;min-width:0;justify-items:start}\n.glw .rv-subject strong{font-size:15px;line-height:1.45;font-weight:600;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}\n.glw .rv-meta{display:block;max-width:100%;font-size:12.5px;white-space:nowrap;text-overflow:ellipsis;overflow:hidden;color:var(--muted);font-weight:400}\n.glw .rv-reviewers{gap:2px;font-size:12px;color:var(--muted)}.glw .rv-reviewers>span{display:flex}.glw .rv-reviewers>span+span{margin-left:-6px;border-radius:50%;outline:2px solid var(--bg)}\n.glw .rv-form,.glw .rv-detail,.glw .rv-checks,.glw .rv-comment,.glw .rv-menu,.glw .rv-options{display:flex;flex-direction:column;gap:16px;min-width:0}\n.glw .rv-form{max-width:940px;margin-inline:auto;gap:20px}.glw .rv-pair,.glw .rv-fields{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px;align-items:start}.glw .rv-fields{grid-template-columns:repeat(3,minmax(0,1fr))}\n.glw .rv-members{display:flex;flex-wrap:wrap;gap:6px;align-items:center;min-width:0}.glw .rv-members details{width:100%;padding:8px 12px;border-radius:8px;background:var(--sheet)}\n.glw .rv-members summary .muted{float:right}.glw .rv-members input{margin-block:8px;width:100%}.glw .rv-members button{display:flex;align-items:center;gap:6px;padding:5px 8px;text-align:left}\n.glw .rv-options{gap:2px;max-height:208px;overflow:auto}.glw .rv-options button{background:none}.glw .rv-check{gap:5px;font-size:13px}.glw .rv-footer{border-top:1px solid var(--line);padding-top:16px;flex-wrap:wrap}.glw .rv-footer label{margin-right:auto}\n.glw .rv-head,.glw .rv-participants{flex-wrap:wrap;gap:10px 16px}.glw .rv-head h2,.glw .rv-form h2{margin:0}.glw .rv-head small,.glw .rv-stage small{font-weight:400;letter-spacing:normal;margin-left:5px}.glw .rv-head>.row{margin-left:auto;gap:6px}\n.glw .rv-more{position:relative}.glw .rv-more summary{font-size:13px;padding:7px 9px;border-radius:8px}.glw .rv-more[open] summary,.glw .rv-more summary:hover{background:var(--sheet)}\n.glw .rv-menu{position:absolute;right:0;top:calc(100% + 5px);padding:6px;gap:2px;min-width:150px;background:var(--dsw-alias-bg-overlay,var(--bg));box-shadow:0 8px 28px #0003;border-radius:12px;z-index:4}.glw .rv-menu button{background:none;text-align:left}\n.glw .rv-checks{background:var(--sheet);border-radius:12px;padding:12px 16px;gap:10px}.glw .rv-checks>.rv-run{padding:0 0 8px;border-bottom:1px solid var(--line)}.glw .rv-checks>.row>button{margin-left:auto}.glw .rv-checks>.row>button:not(.primary){background:var(--bg)}\n.glw .rv-tabs{display:flex;align-self:flex-start;max-width:100%;gap:3px;overflow:auto;padding:4px;background:var(--sheet);border-radius:12px;margin-top:4px}.glw .rv-tabs button{background:none;flex:none;color:var(--muted);padding:6px 13px;min-height:30px;border-radius:8px}.glw .rv-tabs button[aria-pressed=true]{background:var(--bg);color:var(--text);font-weight:600;box-shadow:0 1px 4px #0001}\n.glw .rv-comment{gap:8px}.glw .rv-comment>button{align-self:flex-end}.glw .rv-threads article{padding:15px 0}.glw .rv-note{display:grid;grid-template-columns:30px minmax(0,1fr);gap:12px}.glw .rv-note+.rv-note{margin-top:16px}.glw .rv-body>.row{margin-bottom:4px}.glw .rv-system,.glw .rv-system .gl-markdown{color:var(--muted);font-size:13px}.glw .rv-threads article>details,.glw .rv-thread-actions{margin:8px 0 0 42px}.glw .rv-threads article>details>summary{color:var(--accent);width:fit-content;font-size:13px}\n.glw .rv-stage h3{padding-bottom:8px;border-bottom:1px solid var(--line)}.glw .rv-job{padding:10px 0}.glw .rv-job-actions{margin-left:auto}.glw .rv-job>.stack{margin-top:10px}.glw .rv-job .row:empty{display:none}\n@container gl (max-width:740px){\n .glw button.rv-mr{grid-template-columns:auto minmax(0,1fr) auto;gap:6px 10px;padding-inline:0}.glw .rv-mr time{grid-column:2;justify-self:start}.glw .rv-reviewers{grid-column:3;grid-row:2;justify-self:end}.glw .rv-state{grid-column:3;grid-row:1;justify-items:end;max-width:90px}\n .glw .rv-run{grid-template-columns:minmax(0,1fr) auto auto;gap:4px 10px;padding-inline:0}.glw .rv-run>.rv-open{grid-column:1/3}.glw .rv-run>.gl-badge{justify-self:end}.glw .rv-fields,.glw .rv-pair{grid-template-columns:minmax(0,1fr);gap:12px}.glw .rv-participants{gap:6px 12px}\n .glw .rv-head>.row{margin-left:0}.glw .rv-tools{gap:6px}.glw .rv-tools form{max-width:none}.glw .rv-job-actions{margin-left:0}.glw .rv-form,.glw .rv-detail{gap:14px}.glw .rv-tabs button{padding-inline:9px}\n}\n@container gl (max-width:420px){.glw .rv-tools form{flex-basis:calc(100% - 42px)}.glw .rv-subject strong{font-size:14px}.glw .rv-checks{padding:12px}.glw .rv-run{column-gap:5px}.glw .rv-note{gap:8px}.glw .rv-threads article>details{margin-left:0}.glw .rv-checks>.row{gap:5px}.glw .rv-head>.row{flex-basis:100%}}\n\n.glw .rv-pipeline-line{display:grid;grid-template-columns:76px minmax(0,1fr) max-content;align-items:start;gap:12px;padding:14px 10px;border-bottom:1px solid var(--line)}\n.glw .rv-pipeline-line:last-child{border-bottom:0}\n.glw .rv-pipeline-line:hover{background:var(--sheet)}\n.glw .rv-result{padding-top:2px}\n.glw .rv-run-main{min-width:0}\n.glw button.rv-run-title{display:flex;align-items:center;gap:10px;min-height:24px;padding:0;border:0;background:none;text-align:left;font-size:14px}\n.glw button.rv-run-title:hover:not(:disabled){background:none;color:var(--accent)}\n.glw .rv-run-title span{color:var(--muted);font-weight:500;flex:none;font-size:13px}\n.glw .rv-run-title strong{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-weight:600}\n.glw :is(.rv-run-sub,.rv-context,.rv-relation){display:flex;align-items:center;flex-wrap:wrap;gap:2px 10px;color:var(--muted);font-size:13px;min-width:0}\n.glw .rv-run-sub{margin-top:3px;min-height:24px;font-size:12px}\n.glw .rv-run-sub .rv-context{font-size:12px;display:contents}\n.glw .rv-run-sub .rv-relation{font-size:inherit;gap:4px}\n.glw .rv-context strong{color:var(--text)}\n.glw .rv-run-time{display:grid;justify-items:end;gap:4px;white-space:nowrap;padding-top:2px}\n.glw .rv-run-time :is(time,span,button){font-size:12px}\n.glw button.rv-hash{color:var(--muted);font:12px Consolas,monospace}\n.glw button.rv-ref{padding:1px 3px;min-height:24px;font-weight:550;font-size:13px}\n.glw .rv-ref-wrap{max-width:100%;display:inline-flex}\n.glw .rv-ref-tip{position:fixed;z-index:10000;pointer-events:none;padding:9px 12px;background:var(--dsw-alias-bg-overlay);color:var(--text);border:1px solid var(--line);border-radius:8px;box-shadow:0 5px 18px #0002;white-space:normal;overflow-wrap:anywhere;font-size:13px;line-height:1.55;max-height:44vh;overflow:hidden}\n@container gl (max-width:620px){.glw .rv-pipeline-line{grid-template-columns:auto minmax(0,1fr);gap:5px 10px;padding:12px 4px}.glw .rv-run-time{grid-column:2;display:flex;gap:12px;align-items:center;padding:0}.glw .rv-run-sub{gap:2px 6px}}\n\n.glw :is(.gl-page-branches,.gl-page-commits,.gl-page-develop){padding-top:18px;overflow-wrap:anywhere}\n.glw :is(.dv-develop,.dv-setup,.dv-local,.dv-info){display:grid;grid-template-columns:minmax(0,1fr);gap:14px;min-width:0}\n.glw .dv-develop{max-width:920px;margin-inline:auto;gap:18px}\n.glw .dv-fields{display:grid;gap:16px;min-width:0;margin:0;padding:0;border:0}\n.glw .dv-sessions{background:var(--sheet);padding:16px;border-radius:10px;min-width:0}\n.glw .dv-sessions .dv-session{display:grid;grid-template-columns:minmax(0,1fr);gap:8px;overflow-wrap:anywhere}\n.glw .dv-follow{display:flex;flex-wrap:wrap;gap:8px;align-items:center}\n.glw .dv-develop :is(button,summary){min-height:32px;overflow-wrap:anywhere;white-space:normal}\n.glw .dv-develop :is(h3,strong){overflow-wrap:anywhere}\n.glw .dv-session>button{justify-self:start}\n@media(pointer:coarse){.glw .dv-develop :is(button,summary){min-height:44px}}\n@media(prefers-reduced-motion:no-preference){.glw .dv-develop button{transition:background-color 100ms ease-out,color 100ms ease-out}.glw .dv-develop .dv-more[open]>.row{animation:dv-expand 160ms ease-out}}\n@keyframes dv-expand{from{opacity:0;transform:translateY(-4px)}}\n@media(prefers-reduced-motion:reduce){.glw .dv-develop :is(button,.row){transition:none;animation:none;transform:none}}\n.glw .dv-path-help{display:flex;align-items:baseline;gap:6px 16px;flex-wrap:wrap;font-size:13px}\n.glw .dv-path-help summary{cursor:pointer;color:var(--blue)}\n.glw .dv-path-help code{display:block;white-space:normal;overflow-wrap:anywhere;margin-block:6px}\n@container gl (max-width:520px){.glw .dv-setup .dv-controls>label{flex-basis:100%}.glw .dv-setup .dv-controls>button{width:100%}}\n.glw .dv-develop h2,.glw .dv-develop h3{margin:0}\n.glw :is(.dv-meta,.dv-controls,.dv-stats,.dv-history,.dv-sessionhead){display:flex;align-items:center;gap:10px;flex-wrap:wrap;min-width:0}\n.glw .dv-controls,.glw .dv-more>.row{align-items:flex-end}\n.glw :is(.dv-controls,.gl-branch-form>.row)>label{flex:1 1 176px}\n.glw .dv-controls>input{flex:1 1 152px}\n.glw .dv-controls>button{min-height:38px}\n.glw .dv-info{gap:3px}\n.glw :is(.dv-branch,.dv-commit){display:grid;align-items:center;grid-template-columns:minmax(0,1fr) auto;gap:12px;padding:13px 0}\n.glw :is(.dv-list,.dv-sessions)>*+*{border-top:1px solid var(--line)}\n.glw .dv-branch>.row,.glw .dv-sessionhead>.row:last-child{max-width:310px;justify-content:flex-end}\n.glw .dv-commit>.dv-meta{max-width:360px;justify-content:flex-end}\n.glw button.link.dv-name{color:var(--text);font-size:15px;font-weight:600;line-height:1.45;overflow-wrap:anywhere;padding:0;justify-self:start}\n.glw button.link.dv-name:hover{color:var(--accent)}\n.glw .dv-description{flex:1 1 120px;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}\n.glw .dv-meta,.glw .dv-meta time,.glw .dv-description,.glw .dv-more summary{font-size:12.5px;color:var(--muted);gap:7px}\n.glw .dv-more summary{padding-block:6px;width:fit-content}\n.glw .dv-more summary:hover,.glw .dv-more[open] summary{color:var(--accent)}\n.glw .dv-more>.row{gap:6px;padding-block:5px}\n.glw .dv-more,.glw .dv-more code,.glw .dv-local code{min-width:0;max-width:100%;white-space:normal;overflow-wrap:anywhere}\n.glw .dv-session{padding:14px 0}\n.glw .dv-sessionhead{justify-content:space-between}\n.glw .dv-local{gap:6px;margin-top:6px}\n.glw .dv-local>.stack{gap:8px}\n.glw .dv-local pre{max-height:28vh;margin:0}\n.glw .dv-body{white-space:pre-wrap;max-width:74ch}\n.glw .dv-diff summary{font-weight:550;padding:12px 0}\n.glw .dv-diff pre{tab-size:4;max-width:100%;white-space:pre;overscroll-behavior-inline:contain}\n.glw .dv-stats button{margin-left:auto}\n.glw .gl-page-commits h2{font-size:24px;margin:0}\n.glw .dv-history{gap:8px;max-width:600px}\n.glw .dv-history :is(select,input[type=search],button){font-size:13px;min-height:32px;height:32px;padding-block:0}\n.glw .dv-history select{width:140px;max-width:46%}.glw .dv-history input[type=search]{flex:1 1 110px}\n.glw button.dv-back{align-self:flex-start}\n@container gl (max-width:740px){\n .glw :is(.dv-branch,.dv-commit){grid-template-columns:minmax(0,1fr);gap:5px;padding:11px 0}\n .glw .dv-branch>.row,.glw .dv-sessionhead>.row:last-child,.glw .dv-commit>.dv-meta{max-width:100%;justify-content:flex-start}\n .glw .dv-sessionhead{gap:5px}\n .glw .dv-description{flex-basis:100%}\n .glw .dv-info>.row{gap:4px 7px}\n}\n@container gl (max-width:460px){\n .glw .dv-setup .dv-controls>label,.glw .gl-page-commits .dv-controls>label{flex-basis:100%}\n .glw .dv-setup,.glw .dv-controls{gap:10px}\n .glw .dv-controls>button.primary,.glw .dv-setup>.row>button.primary{flex:1 1 auto}\n .glw .dv-setup>.row>button.primary{min-height:40px}\n}\n\n.glw .gl-rich{min-width:0;max-width:100%;line-height:1.7;font-size:14px;overflow-wrap:anywhere}\n.glw .gl-rich :is(h1,h2,h3,h4,h5,h6){font-weight:650;line-height:1.4;letter-spacing:-.01em;margin:1.2em 0 .45em}\n.glw .gl-rich h1{font-size:1.55em}\n.glw .gl-rich h2{font-size:1.34em}\n.glw .gl-rich h3{font-size:1.16em}\n.glw .gl-rich :is(h4,h5,h6){font-size:1em}\n.glw .gl-rich :is(p,ol,ul,blockquote,pre,.gl-rich-table){margin:0 0 .85em}\n.glw .gl-rich p{white-space:pre-wrap;max-width:76ch}\n.glw .gl-rich a{padding:0;text-decoration:underline;text-decoration-thickness:1px;text-underline-offset:.18em}\n.glw .gl-rich img{display:inline-block;max-width:100%;height:auto;vertical-align:middle;border-radius:4px}\n.glw .gl-rich hr{border:0;border-top:1px solid var(--line);margin:1.3em 0}\n.glw .gl-rich blockquote{padding:.4em 1em;border-inline-start:1px solid var(--muted);background:var(--sheet);color:var(--text)}\n.glw .gl-rich :is(ul,ol){padding-inline-start:1.65em;list-style-position:outside}\n.glw .gl-rich ul{list-style-type:disc}\n.glw .gl-rich ol{list-style-type:decimal}\n.glw .gl-rich li{margin:.18em 0}\n.glw .gl-rich li>p{margin:0}\n.glw .gl-rich li.gl-check{position:relative;list-style:none}\n.glw .gl-rich .gl-check>input{position:absolute;inset-inline-start:-1.55em;top:.32em;margin:0;width:1.05em;height:1.05em;opacity:1}\n.glw .gl-rich :is(pre,code){font: .92em/1.6 Consolas,monospace;background:var(--sheet)}\n.glw .gl-rich pre{padding:12px 15px;white-space:pre;overflow:auto;tab-size:4;border-radius:8px}\n.glw .gl-rich pre code{padding:0;font:inherit;background:transparent}\n.glw .gl-lang{display:block;margin-bottom:6px;color:var(--muted)}\n.glw .gl-rich-table{overflow:auto;max-width:100%;border:1px solid var(--line);border-radius:8px}\n.glw .gl-rich-table table{width:max-content;min-width:100%;border-collapse:collapse}\n.glw .gl-rich-table :is(th,td){padding:8px 12px;min-width:5em;max-width:36ch;border-inline-end:1px solid var(--line);vertical-align:top;white-space:pre-wrap}\n.glw .gl-rich-table th{color:var(--text);font-size:inherit;font-weight:600;background:var(--sheet)}\n.glw .gl-rich-table tr>:last-child{border-inline-end:0}\n.glw .gl-rich-table tbody tr:last-child td{border-bottom:0}\n.glw .gl-rich>:first-child,.glw .gl-rich blockquote>:first-child{margin-top:0}\n.glw .gl-rich>:last-child,.glw .gl-rich :is(blockquote,li)>:last-child{margin-bottom:0}\n.glw .gl-editor{min-width:0;width:100%}\n.glw .gl-editor-heading,.glw .gl-editor-heading>div,.glw .gl-editor-tools{display:flex;align-items:center;flex-wrap:wrap;gap:2px}\n.glw .gl-editor-heading{justify-content:space-between;gap:8px;margin-bottom:6px}\n.glw .gl-editor button{min-height:30px;padding:4px 9px;border:0;background:transparent;border-radius:8px}\n.glw .gl-editor button[aria-pressed=true]{background:var(--sheet);color:var(--accent);font-weight:600}\n.glw .gl-editor-body{border:1px solid var(--line);border-radius:12px;min-width:0}\n.glw .gl-editor-body:focus-within{border-color:var(--accent)}\n.glw .gl-editor-tools{padding:5px;border-radius:8px 8px 0 0;background:var(--sheet);border-bottom:1px solid var(--line)}\n.glw .gl-editor-tools button{padding-inline:7px}\n.glw .gl-editor textarea,.glw .gl-editor-preview{display:block;padding:12px 14px;min-height:9em;font:inherit;line-height:1.7;background:transparent;border:0;border-radius:0 0 8px 8px}\n.glw .gl-editor textarea:focus-visible{outline:none}\n.glw .gl-editor .gl-issue-tool{color:var(--accent);font-weight:600}\n.glw .gl-editor .gl-issue-tool[aria-expanded=true]{background:var(--bg)}\n.glw .gl-mr-issues{display:grid;grid-template-columns:minmax(0,1fr);gap:9px;padding:12px 14px;border-bottom:1px solid var(--line)}\n.glw .gl-mr-issues .row{gap:4px}\n.glw .gl-mr-issues input[type=search]{flex:1 1 140px;padding-block:5px;font-size:13px}\n.glw .gl-mr-options{overflow:auto;max-height:186px;overscroll-behavior:contain}\n.glw .gl-mr-options label{display:flex;align-items:baseline;gap:8px;padding:5px;border-radius:7px;cursor:pointer;overflow-wrap:anywhere}\n.glw .gl-mr-options label:hover,.glw .gl-mr-options label:focus-within{background:var(--sheet)}\n.glw .gl-mr-options small{flex:none}\n.glw .gl-mr-issues code{padding:8px 10px;white-space:pre-wrap;max-height:9em;overflow:auto}\n.glw .gl-mr-issues .row:last-child small{margin-right:auto}\n.glw .gl-mr-issues button.primary{color:white;background:#0071e3}\n\n.glw .gl-plan{min-width:0;font-size:14px;container:plan / inline-size}\n.glw .gl-plan form,.glw .gl-plan-row,.glw .gl-plan-actions{display:flex;align-items:center;gap:8px;flex-wrap:wrap}\n.glw .ag-toolbar,.glw .ag-filters,.glw .ag-line{display:flex;align-items:center;gap:8px;flex-wrap:wrap;min-width:0}\n.glw .ag-toolbar{color:var(--muted);margin-bottom:12px}\n.glw .ag-toolbar h3{color:var(--text)}\n.glw .ag-toolbar small{margin-inline-end:auto}\n.glw .ag-toolbar button.link{min-width:32px;padding-inline:4px}\n.glw .gl-plan .ag-search{display:grid;grid-template-columns:minmax(0,1fr) auto;max-width:520px;margin-bottom:10px}\n.glw .ag-search input{width:100%;min-width:0}\n.glw .gl-plan :is(.ag-toolbar,.ag-search,.ag-editor) :is(input,button,select){min-height:34px;font-size:13px;padding-inline:10px}\n.glw .ag-filters{gap:4px;margin-bottom:6px}\n.glw .ag-filters button,.glw .ag-line button.ag-time{display:inline-flex;gap:6px;align-items:center;background:none;padding:6px 8px;font-size:13px;color:var(--muted);border:0}\n.glw .ag-filters button:is(:hover,[aria-pressed=true]),.glw .ag-line button.ag-time:hover{background:var(--sheet);color:var(--text)}\n.glw .ag-filters button[aria-pressed=true]{font-weight:650;box-shadow:inset 0 -2px var(--blue)}\n.glw .gl-plan [data-level]{--mark:var(--muted)}\n.glw .gl-plan [data-level=critical]{--mark:light-dark(#b42338,#ff949c)}\n.glw .gl-plan [data-level=urgent]{--mark:light-dark(#994900,#ffbd75)}\n.glw .gl-plan [data-level=important]{--mark:light-dark(#155ac0,#9bc3ff)}\n.glw .gl-plan [data-level=temporary]{--mark:light-dark(#147057,#74d9bd)}\n.glw .ag-filters button:not([data-level=''])::before{content:'';width:7px;height:7px;border-radius:50%;background:var(--mark)}\n.glw .gl-plan select.ag-priority{font-size:13px;min-height:32px;max-width:100%;color:var(--mark);background-color:color-mix(in srgb,var(--mark) 9%,var(--bg));border:0;border-radius:8px;padding:4px 6px;cursor:pointer}\n.glw .ag-priority option{color:var(--text);background:var(--bg)}\n.glw .ag-item{padding-block:4px;color:var(--text);font-size:14px}\n.glw .ag-line small[data-level]{color:var(--mark)}\n.glw .ag-line input[type=checkbox]{width:17px;height:17px;margin:0;accent-color:var(--blue);cursor:pointer}\n.glw .ag-line .ag-time{font-variant-numeric:tabular-nums;min-width:44px;justify-content:start;font-size:13px;color:var(--muted);padding-inline:0}\n.glw .ag-title{flex:1 1 180px;min-width:0;overflow-wrap:anywhere;line-height:1.55}\n.glw .ag-title button.link{padding:0;font-size:14px;line-height:1.55;color:var(--text);text-align:left;white-space:normal;overflow-wrap:anywhere;max-width:100%}\n.glw .ag-title button.link:hover{color:var(--blue);text-decoration:underline}\n.glw .ag-item[data-done=true] .ag-title,.glw .ag-item[data-done=true] .ag-title button{color:var(--muted);text-decoration:line-through}\n.glw .ag-line>button.link{font-size:13px;padding-inline:4px}\n.glw .ag-group,.glw .ag-empty{padding-block:12px;color:var(--muted);font-size:13px}\n.glw .ag-group>.ag-item:first-of-type{margin-top:8px}\n.glw .gl-plan .ag-editor{padding:12px;background:var(--sheet);border-radius:12px;margin:8px 0 12px;align-items:flex-end}\n.glw .ag-editor>input{flex-basis:100%;width:100%}\n.glw .ag-editor label{display:grid;gap:4px;font-size:13px;color:var(--muted);min-width:0;flex:1 1 125px}\n.glw .ag-editor label input{min-width:0;width:100%}\n.glw .ag-editor>.row{margin-left:auto}\n@container plan (max-width:570px){.glw .ag-line{display:grid;grid-template-columns:auto auto minmax(0,1fr) auto;gap:2px 6px}.glw .ag-title{grid-row:1;grid-column:3/-1}.glw .ag-line input{grid-row:1;grid-column:2}.glw .ag-line .ag-time{grid-row:1;grid-column:1;max-width:70px;white-space:normal}.glw .ag-line>button.link{grid-column:3;justify-self:start}.glw .ag-line small{grid-column:1/3}.glw .gl-plan-more{grid-column:4;justify-self:end}.glw .gl-plan-more[open]{grid-column:1/-1}.glw .ag-filters button{padding-inline:5px}}\n.glw .gl-plan .gl-plan-results{margin:0 0 12px;padding:10px 12px;border:0;border-radius:12px;background:var(--sheet);overscroll-behavior:contain}\n.glw .gl-plan-row>input[type=checkbox]{width:18px;height:18px;margin:0;accent-color:var(--blue);cursor:pointer}\n.glw .gl-plan-row>button:not(.primary),.glw .gl-plan-more summary{padding:6px;font-size:13px;background:none;color:var(--muted);cursor:pointer}\n.glw .gl-plan-more[open]{flex-basis:100%;display:flex;flex-wrap:wrap;align-items:center;justify-content:flex-end}\n.glw .gl-plan-more[open] summary{color:var(--blue)}\n.glw .gl-plan-actions button:last-child{color:var(--danger)}\n.glw .gl-plan-results{margin-top:8px;padding-top:8px;border-top:1px solid var(--line);max-height:360px;overflow:auto}\n.glw .gl-plan-results .gl-plan-body small{display:block}\n.glw .gl-plan form input,.glw .gl-plan-body{min-width:0;flex:1 1 120px;overflow-wrap:anywhere}\n.glw .gl-plan-row{padding:8px 0}\n.glw .gl-plan-row+.gl-plan-row{border-top:1px solid var(--line)}\n.glw .gl-plan .gl-plan-body button{max-width:100%;text-align:left;white-space:normal;overflow-wrap:anywhere;padding-inline:0}\n.glw .gl-plan-body[data-done=true]>*{color:var(--muted);text-decoration:line-through}\n.glw .gl-plan small,.glw .gl-plan summary,.glw .gl-plan-actions button{font-size:13px;font-variant-numeric:tabular-nums}\n.glw .gl-plan-actions{gap:4px;margin-left:auto}\n.glw .gl-plan-actions button{background:none;color:var(--muted);padding:4px 6px;min-height:32px}\n.glw .gl-plan-actions button:enabled:hover{color:var(--text);background:var(--sheet)}\n.glw .gl-plan :focus-visible{outline:2px solid var(--accent);outline-offset:1px}\n@container plan (max-width:320px){.glw .gl-plan form :is(input,button){padding-inline:6px;font-size:13px}.glw .gl-plan-row{gap:4px}}\n.glw .gl-home-resume{display:grid;gap:12px;padding:clamp(14px,2cqw,22px);background:color-mix(in srgb,var(--blue) 5%,var(--bg));border:1px solid color-mix(in srgb,var(--blue) 22%,var(--bg));border-radius:16px;overflow-wrap:anywhere}\n.glw .gl-home-resume h3{font-size:14px;color:var(--blue)}\n.glw .gl-resume-title{min-width:0;flex:1 1 170px;display:grid;gap:6px}\n.glw .gl-resume-title strong{font-size:20px;line-height:1.4}\n.glw .gl-home-resume small,.glw .gl-home-resume summary{font-size:13px;color:var(--muted)}\n.glw .gl-resume-links{border-top:1px solid var(--line);padding-top:8px;font-size:13px}\n.glw .gl-resume-links>button:first-of-type{margin-left:auto}\n.glw .gl-home-resume button.link{white-space:normal;overflow-wrap:anywhere}\n\n.glw .mg-root{display:grid;grid-template-columns:minmax(0,1fr);gap:16px;min-width:0;font-variant-numeric:tabular-nums}\n.glw .mg-root>.mg-bar form{flex:1 1 240px}\n.glw .mg-root>.mg-bar form input{flex:1;min-width:0}\n.glw .mg-matches{display:grid;max-height:280px;overflow:auto;overscroll-behavior:contain;padding:8px;background:var(--sheet);border-radius:12px}\n.glw .mg-matches>button,.glw .mg-risk button.link,.glw .mg-path button.link:first-of-type{max-width:100%;white-space:normal;overflow-wrap:anywhere;text-align:left}\n.glw .mg-matches>button{background:transparent;padding:9px 12px}\n.glw .mg-matches>button:hover,.glw .mg-counts button:enabled:hover{background:var(--bg)}\n.glw .mg-person summary{cursor:pointer}.glw .mg-person[open] summary>span:first-child{color:var(--blue)}\n.glw .mg-person summary>.mg-stats small{white-space:nowrap}\n.glw .mg-root :is(section,article,details){min-width:0;overflow-wrap:anywhere}\n.glw .mg-root h2,.glw .mg-root h3{font-size:24px;margin:0;line-height:1.4}\n.glw .mg-root h3{font-size:18px}\n.glw .mg-bar,.glw .mg-path,.glw .mg-stats,.glw .mg-person summary>span{display:flex;flex-wrap:wrap;align-items:center;gap:8px;min-width:0}\n.glw .mg-bar{margin-bottom:12px}.glw .mg-root>.mg-bar{margin-bottom:0}\n.glw .mg-bar :is(h2,h3){margin-right:auto}\n.glw .mg-bar :is(button,input[type=search],select){min-height:32px;height:32px;max-width:100%;padding-block:0;font-size:13px;border-radius:8px}\n.glw .mg-bar select{max-width:min(320px,100%)}.glw .mg-bar input{width:170px}.glw .mg-bar form{min-width:0}\n.glw .mg-project{padding-block:12px}.glw .mg-path{margin-bottom:8px}.glw .mg-path button.link:first-of-type,.glw .mg-risk button.link{font-size:14px;font-weight:600;color:var(--text);overflow-wrap:anywhere}\n.glw .mg-path button.link:last-child{margin-left:auto}\n.glw .mg-counts{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:8px;background:var(--sheet);border-radius:16px;padding:8px}\n.glw .mg-counts button{display:grid;align-content:space-between;text-align:left;gap:4px;background:transparent;min-width:0}\n.glw .mg-counts strong{font-size:26px;font-weight:600}\n.glw .mg-columns{display:grid;grid-template-columns:minmax(0,1.64fr) minmax(300px,1fr);gap:24px}\n.glw .mg-rows>*+*{border-top:1px solid var(--line)}.glw .mg-risk,.glw .mg-person{padding:12px 0}\n.glw .mg-risk{display:grid;gap:5px;justify-items:start}.glw .mg-risk .gl-badge{border-radius:4px}\n.glw .mg-person summary>span{display:inline-flex;vertical-align:middle;font-weight:600}.glw .mg-person summary>.mg-stats{display:flex;font-weight:400;padding-top:5px}\n.glw .mg-person b{color:var(--text)}.glw .mg-person>div,.glw .mg-errors>div{padding-top:8px}.glw .mg-person>div small{display:block}\n.glw .mg-errors summary{color:var(--danger)}\n@container gl (max-width:820px){.glw .mg-columns{grid-template-columns:minmax(0,1fr)}.glw .mg-counts{grid-template-columns:repeat(3,minmax(0,1fr))}.glw .mg-root>.mg-bar h2{flex-basis:100%}}\n@container gl (max-width:480px){.glw .mg-counts{grid-template-columns:repeat(2,minmax(0,1fr))}.glw .mg-bar form{width:100%}.glw .mg-bar form input{flex:1}.glw .mg-root>.mg-bar select{flex:1;min-width:0}.glw .mg-counts button{padding:5px}.glw .mg-columns .mg-bar input{width:128px}}\n.glw .mg-heading{flex:1 1 180px;min-width:0}\n.glw .mg-primary{grid-template-columns:minmax(0,1.7fr) minmax(252px,1fr);column-gap:clamp(20px,3.5cqw,44px);margin-block:8px 16px}\n.glw .mg-stack{min-width:0;display:flex;flex-direction:column;gap:28px}\n.glw .mg-stack h3{margin:0 0 12px}.glw .mg-stack h3 .gl-badge{vertical-align:middle;color:var(--muted)}\n.glw .mg-primary aside{border-inline-start:1px solid var(--line);padding-inline-start:clamp(16px,2.6cqw,34px)}\n.glw .mg-stack small,.glw .mg-primary summary{font-size:13px;color:var(--muted)}\n.glw .mg-request{border-block-start:1px solid var(--line);padding-block:9px}\n.glw .mg-request:last-child{border-block-end:1px solid var(--line)}\n.glw .mg-request:is(:focus-within,:hover){background:var(--hover)}\n.glw button.mg-open{display:grid;grid-template-columns:18px minmax(0,1fr) auto;align-items:center;gap:12px;width:100%;text-align:start;background:transparent;border:0;border-radius:0;padding:4px 2px;overflow-wrap:anywhere}\n.glw .mg-request button.mg-open:hover{background:transparent}\n.glw .mg-caption{display:grid;gap:3px}.glw .mg-caption strong{font-size:15px;font-weight:600}\n.glw .mg-status,.glw .mg-status .gl-badge>span,.glw .mg-event,.glw .mg-evidence{display:flex;align-items:center;gap:8px}\n.glw .mg-status .gl-badge>span{gap:4px}.glw .mg-review{color:var(--accent)}\n.glw .mg-evidence{padding-inline-start:32px;flex-wrap:wrap;gap:4px 12px}\n.glw .mg-evidence details[open]{width:100%}.glw .mg-evidence summary{padding-block:4px;width:fit-content}\n.glw .mg-evidence summary:hover{color:var(--accent)}\n.glw .mg-focus{display:grid;gap:10px;justify-items:start;min-width:0;padding:16px;background:var(--sheet);border:1px solid var(--line);border-radius:10px}\n.glw .mg-focus b{font-size:14px}.glw .mg-release+.mg-release,.glw .mg-event+.mg-event{margin-top:12px}\n.glw .mg-release .row,.glw .mg-event{justify-content:space-between}.glw .mg-event{align-items:start}.glw .mg-event>div{flex:1;min-width:0;display:grid;justify-items:start}\n.glw .mg-root button.link{white-space:normal;overflow-wrap:anywhere;min-height:32px}.glw .mg-release progress{height:6px;width:100%;accent-color:var(--accent)}\n.glw .mg-counts button[aria-expanded=true]{background:var(--bg);color:var(--accent)}\n.glw .mg-breakdown{margin-top:12px}.glw .mg-primary .mg-rows .mg-request+.mg-request{border-top:1px solid var(--line)}\n@container gl (max-width:920px){.glw .mg-status>svg{display:none}.glw .mg-open{gap:8px}}\n@container gl (max-width:735px){.glw .mg-primary{grid-template-columns:minmax(0,1fr)}.glw .mg-primary aside{border:0;padding:0}}\n@container gl (max-width:510px){.glw button.mg-open{grid-template-columns:18px minmax(0,1fr);gap:6px 8px}.glw .mg-status{grid-column:2}.glw .mg-evidence{padding-inline-start:28px}.glw .mg-stack{gap:20px}}\n@media (pointer:coarse){.glw .mg-root :is(button,button.link,summary,select,input[type=search]){min-height:44px}}\n@media (prefers-reduced-motion:no-preference){.glw .mg-request,.glw .mg-root button{transition:background-color 100ms ease-out,color 100ms ease-out}.glw .mg-evidence details[open]>div,.glw .mg-breakdown{animation:glw-mg-expand 160ms ease-out}}\n@keyframes glw-mg-expand{from{opacity:0;transform:translateY(-4px)}to{opacity:1;transform:none}}\n\n.glw .gl-reports{min-width:0;max-width:100%;font-size:13px;font-variant-numeric:tabular-nums;overflow-wrap:anywhere}\n.glw .gl-reports>.row button{font-size:13px;min-height:32px;padding:5px 10px}\n.glw .gl-reports button[aria-expanded=true]{color:var(--blue);background:color-mix(in srgb,var(--blue) 12%,transparent)}\n.glw .gl-report-preview .row:last-child{justify-content:flex-end}\n.glw .gl-report-preview li.warn{color:var(--danger)}\n.glw .gl-report-preview{display:grid;gap:8px;background:var(--sheet);padding:16px;margin-top:8px;border-radius:16px;line-height:1.55;max-width:72ch}\n.glw .gl-report-preview ul{padding:0;margin:0;list-style:none}\n.glw .gl-report-preview li{padding:6px 0;border-bottom:1px solid var(--line)}\n.glw .gl-report-preview .row{gap:8px;flex-wrap:wrap}\n.glw .gl-report-preview .row:first-child button{margin-inline-start:auto}\n.glw .gl-report-preview li button{max-width:100%;white-space:normal;overflow-wrap:anywhere;text-align:start}\n.glw .gl-report-preview li span{min-width:0;max-width:100%}\n.glw .gl-report-preview>div{min-width:0}\n@media(pointer:coarse){.glw .gl-reports button{min-height:44px}}\n\n.glw .gl-labels,.glw .gl-label-bar,.glw .gl-label-options{display:flex;align-items:center;flex-wrap:wrap;gap:6px;min-width:0;max-width:100%}\n.glw .gl-labels{display:inline-flex;vertical-align:middle}\n.glw .gl-label{display:inline-flex;align-items:center;gap:6px;max-width:100%;min-width:0;min-height:22px;padding:2px 8px;border:0;border-radius:4px;background:var(--sheet);color:var(--text);box-shadow:inset 0 0 0 1px color-mix(in srgb,currentColor 14%,transparent);font-size:12px;font-weight:550;line-height:18px;text-align:left;white-space:normal;overflow-wrap:anywhere}\n.glw button.gl-label:hover{text-decoration:underline;text-underline-offset:2px}\n.glw .gl-label-filter{min-width:0;color:var(--muted);font-size:13px}\n.glw .gl-label-bar>button:not(.gl-label),.glw .gl-label-panel>button{font-size:13px;min-height:32px}\n.glw .gl-label-bar>button[aria-expanded=true]{color:var(--blue)}\n.glw .gl-label-panel{margin-top:8px;padding:12px;display:grid;grid-template-columns:minmax(0,1fr) auto;gap:8px;background:var(--sheet);border-radius:12px}\n.glw .gl-label-panel input{width:100%;min-width:0;font-size:14px}\n.glw .gl-label-options{grid-column:1/-1;grid-row:2;max-height:208px;overflow:auto;overscroll-behavior:contain;padding:3px}\n.glw .gl-label-options>button{display:flex;align-items:center;gap:6px;padding:4px 6px;max-width:100%;min-height:32px;background:none;font-size:13px}\n.glw .gl-label-options>button:is(:hover,[aria-pressed=true]){background:var(--bg)}\n.glw .gl-label-check{display:grid;place-items:center;flex:none;width:16px;height:16px;color:var(--blue);border:1px solid var(--line);border-radius:4px}\n.glw [aria-pressed=true]>.gl-label-check{border-color:currentColor}\n.glw :is(.gl-label-filter,.gl-labels) button:focus-visible{outline:2px solid var(--blue);outline-offset:2px}\n";
const pages=Object.create(null),enc=encodeURIComponent
const styles={insert(text){ctx.effect(()=>{const node=document.createElement('style');node.textContent=text;document.head.append(node);return ()=>node.remove()})}}
styles.insert(css)
const listeners=new Map()
function signal(name,data){for(const fn of listeners.get(name)||[])fn(data)}
function useSignal(name,fn){const ref=React.useRef(fn);ref.current=fn;React.useEffect(()=>{const set=listeners.get(name)||new Set();listeners.set(name,set);const cb=data=>ref.current(data);set.add(cb);return ()=>set.delete(cb)},[name])}
const notify=message=>signal('notice',String(message?.message||message))
const confirmAction=(message,detail='',confirmLabel='确认执行')=>new Promise(resolve=>{
 if(!listeners.get('confirm')?.size)return resolve(false)
 const owner=authSessionId
 signal('confirm',{message:String(message),detail,confirmLabel,resolve:ok=>resolve(Boolean(ok&&owner===authSessionId))})
})
let authSessionId,authEpoch=0,readOnlyAccount=false
function invalidateIdentity(reason){
 authEpoch++;authSessionId=undefined;readOnlyAccount=false;resetReads();scope='guest';lastRoute={page:'home'}
 signal('reauth',reason)
}
let scope='guest',lastRoute={page:'home'},currentSession
const prefKey=k=>'dsh.glw:'+scope+':'+k
function pref(k,fallback){try{return JSON.parse(localStorage.getItem(prefKey(k)))??fallback}catch{return fallback}}
function savePref(k,value){try{if(value==null)localStorage.removeItem(prefKey(k));else localStorage.setItem(prefKey(k),JSON.stringify(value))}catch{notify('无法保存本地偏好设置')}}
async function rpc(method,args={}){
 const epoch=authEpoch,bound=method==='api'||/^(dev|ai)\./.test(method)&&method!=='ai.loginView'
 if(bound)args={authSessionId,...args}
 const r=await fetch('/gitlab-workspace/v1/rpc',{method:'POST',headers:{'Content-Type':'application/json','X-GitLab-Workspace':'1'},body:JSON.stringify({method,args})})
 if(!r.headers.get('content-type')?.includes('application/json'))throw Error('DSH 连接不可用，请刷新页面后重试 ('+r.status+')')
 const {value,error}=await r.json()
 if(epoch!==authEpoch&&(bound||method==='auth.status'))throw Error('登录已变更，请重新打开记录')
 if(error||!r.ok){
   if(/GLW_AUTH_EXPIRED|GLW_ACCOUNT_CHANGED|登录已失效/.test(error)&&method!=='auth.status')invalidateIdentity('expired')
   throw Error(error?.replace(/^GLW_(AUTH_EXPIRED|ACCOUNT_CHANGED)[:： ]*/,'')||'请求失败')
 }
 return value
}
const host={call:rpc}
// Share requests between panels, but never retain credentials, traces, diffs or write responses.
const readsInFlight=new Map(),recentReads=new Map()
let readEpoch=0
function resetReads(){readEpoch++;readsInFlight.clear();recentReads.clear()}
async function api(path,query={},method='GET',body){
 const request=()=>rpc('api',{path,query,method,body})
 if(method!=='GET'){
   if(readOnlyAccount)throw Error('当前为只读授权，修改 GitLab 记录需要 api 权限。请前往账号设置重新授权。')
   resetReads();try{const result=await request();signal('recordsChanged',path);return result}finally{resetReads()}
 }
 const key=JSON.stringify([scope,path,Object.entries(query).filter(([,v])=>v!=null).sort(([a],[b])=>a.localeCompare(b))])
 const cached=recentReads.get(key)
 if(cached?.until>Date.now())return structuredClone(cached.data)
 const epoch=readEpoch
 let pending=readsInFlight.get(key)
 if(!pending){
   pending=request().then(data=>{
     if(epoch===readEpoch&&scope!=='guest'&&/^\/(?:projects(?:\/[^/]+(?:\/(?:members\/all|labels|milestones|repository\/branches))?)?|groups)$/.test(path)){
       if(recentReads.size>=48)recentReads.delete(recentReads.keys().next().value)
       recentReads.set(key,{data,until:Date.now()+20000})
     }
     return data
   }).finally(()=>{if(readsInFlight.get(key)===pending)readsInFlight.delete(key)})
   readsInFlight.set(key,pending)
 }
 const value=await pending
 return recentReads.has(key)||Array.isArray(value)?structuredClone(value):value
}
async function all(path,query={}){
 const rows=[];let prior
 for(let page=1;page<=1000;page++){
   const batch=await api(path,{...query,page,per_page:100});if(!Array.isArray(batch))throw Error('GitLab 未返回列表')
   if(batch.length===100&&prior!=null&&batch[0]?.id===prior)throw Error('GitLab 返回重复分页，请缩小筛选范围')
   rows.push(...batch);if(batch.length<100)return rows;prior=batch[0]?.id
 }
 throw Error('结果超过十万条，请缩小筛选范围')
}
function btn(label,onClick,className='',disabled=false){return h('button',{type:'button',className,disabled,onClick:async e=>{
 const el=e.currentTarget;if(el.dataset.running)return
 try{const result=onClick(e);if(result?.then){el.dataset.running='1';el.setAttribute('aria-busy','true');await result}}
 catch(err){notify(err)}finally{delete el.dataset.running;el.removeAttribute('aria-busy')}
}},label)}
const badge=(text,tone='')=>h('span',{className:'gl-badge '+tone},text)
function useLoad(fn,deps=[],retain=true){
 const [tick,reload]=React.useReducer(x=>x+1,0),[state,set]=React.useState({loading:true})
 useSignal('refreshData',()=>{if(retain)reload()})
 const previous=React.useRef(deps),changed=deps.some((d,i)=>!Object.is(d,previous.current[i]))
 React.useEffect(()=>{
   let live=true
   previous.current=deps
   const old=retain&&!changed&&state.data!=null?{data:state.data,updated:state.updated}:{}
   const cancel=()=>{live=false;clearTimeout(timer);set({...old,loading:false,error:'已停止等待，未更新此区域。'})}
   const timer=setTimeout(()=>{if(live)set({...old,loading:true,slow:true,cancel:retain?cancel:null})},3000)
   set({...old,loading:true})
   Promise.resolve().then(fn).then(data=>{if(live)set({loading:false,data,updated:Date.now()})},e=>{if(live)set({...old,loading:false,error:String(e?.message||e)})}).finally(()=>clearTimeout(timer))
   return ()=>{live=false;clearTimeout(timer)}
 },[tick,...deps])
 return changed?{loading:true,reload}:{...state,reload}
}
function loadView(r,render){
 if(!r.loading&&!r.error)return h(React.Fragment,null,null,null,render(r.data))
 const stale=r.data!=null&&r.updated
 const status=r.error?h('div',{className:'row error',role:'alert'},r.error,btn('重试',r.reload)):
  r.slow||stale?h('div',{className:'row muted',role:'status'},r.slow?'仍在等待读取结果…':'正在更新…',r.cancel&&btn('停止等待',r.cancel)):
  h('span',{className:'gl-loading',role:'status','aria-label':'正在加载'})
 return stale?h(React.Fragment,null,status,h('small',null,`上次更新 ${new Date(r.updated).toLocaleTimeString()} · 以下为上次结果`),render(r.data)):status
}
function AutoMore({onMore,busy}){
 const ref=React.useRef(null),callback=React.useRef(onMore);callback.current=onMore
 React.useEffect(()=>{
   if(busy||!ref.current)return
   let active=true
   const observer=new IntersectionObserver(entries=>{if(active&&entries.some(x=>x.isIntersecting)){active=false;observer.disconnect();callback.current()}},{rootMargin:'320px 0px'})
   observer.observe(ref.current)
   return ()=>{active=false;observer.disconnect()}
 },[busy])
 return h('div',{ref,className:'gl-feed-end','aria-busy':!!busy},busy&&h('span',{className:'gl-loading',role:'status','aria-label':'正在加载下一页'}))
}
function appendPage(previous,rows,size,page){
 if(!Array.isArray(rows))throw Error('GitLab 未返回列表')
 const ids=new Set(previous.map(x=>x.id).filter(id=>id!=null))
 const next=rows.filter(x=>x.id==null||!ids.has(x.id))
 if(rows.length>=size&&!next.length)throw Error('返回了重复的分页数据，请刷新列表')
 return {data:previous.concat(next),page,hasMore:rows.length>=size,loading:false,busy:false}
}
function useFeed(loadPage,deps,pageSize,initialPage=1){
 const [state,set]=React.useState({loading:true}),[tick,reload]=React.useReducer(x=>x+1,0)
 const active=React.useRef(null),keys=[tick,initialPage,...deps]
 useSignal('refreshData',reload)
 React.useEffect(()=>{
   let live=true,running=false,page=initialPage,items=[],timer,sequence=0
   const same=keys.slice(1).every((k,i)=>Object.is(k,active.current?.keys[i+1]))
   const prior=same&&state.data?{data:state.data,updated:state.updated}:{}
   const through=same?state.page||initialPage:initialPage
   async function more(){
     if(!live||running)return
     running=true
     const first=page===initialPage,request=++sequence
     const fail=message=>set(old=>first?{...prior,loading:false,error:message}:{...old,busy:false,slow:false,moreError:message})
     const cancel=()=>{if(!live||request!==sequence)return;sequence++;running=false;fail('已停止等待。')}
     timer=setTimeout(()=>{if(live&&sequence===request)set(old=>({...old,slow:true,cancel}))},3000)
     set(old=>first?{...prior,loading:true}:{...old,busy:true,slow:false,moreError:null})
     try{
       let result,loaded=items,cursor=page
       do{
         const rows=await loadPage(cursor)
         if(!live||sequence!==request)return
         result=appendPage(loaded,rows,pageSize,cursor++)
         loaded=result.data
       }while(result.hasMore&&cursor<=through)
       items=loaded;page=cursor;set({...result,updated:Date.now()})
     }catch(e){
       if(live&&request===sequence)fail(String(e?.message||e))
     }finally{if(request===sequence){clearTimeout(timer);running=false}}
   }
   active.current={keys,more};more()
   return ()=>{live=false;clearTimeout(timer)}
  },keys)
  if(keys.some((k,i)=>i>0&&!Object.is(k,active.current?.keys[i])))return {loading:true,reload}
 return {...state,reload,more:active.current?.more}
}
function FeedEnd({feed}){
 if(feed.slow&&feed.busy)return h('div',{className:'row muted',role:'status'},'仍在读取下一页…',btn('停止等待',feed.cancel))
 if(feed.moreError)return h('div',{className:'row error',role:'alert'},feed.moreError,btn('重试',feed.more))
 return feed.hasMore?h(AutoMore,{key:feed.page,busy:feed.busy,onMore:feed.more}):null
}
function navigate(page,params={}){lastRoute={...params,page};ctx.get('layout')?.selectPanel('gitlab-workspace');signal('navigate',lastRoute);signal('closeSide')}

;
;(()=>{
 const labels={unknown:'待核实',author:'等作者',checks:'等检查',review:'等评审',mine:'待我合并',maintainer:'待维护者合并',merged:'已合并',closed:'已关闭'}
 function issueRisk(issue,{today,milestone=issue.milestone,blockedLabels=['blocked','status::blocked','阻塞','受阻','status::阻塞','status::受阻']}={}){
  if(!today){const d=new Date();today=new Date(+d-d.getTimezoneOffset()*60000).toISOString().slice(0,10)}
  const active=issue.state!=='closed',tags=new Set([...blockedLabels].map(s=>s.toLowerCase()))
  const overdue=!!(active&&issue.due_date&&issue.due_date<today)
  const milestoneOverdue=!!(active&&milestone?.state!=='closed'&&milestone?.due_date&&milestone.due_date<today)
  const blocked=active&&(issue.blocking_issues_count>0||!!issue.labels?.some(l=>tags.has(String(l?.name||l).toLowerCase())))
  return {overdue,milestoneOverdue,blocked,reasons:[overdue&&'议题逾期',milestoneOverdue&&'所属版本逾期',blocked&&'受阻'].filter(Boolean)}
 }
 function mrDecision(mr,{project,approvals,ciUnknown,stale}={}){
  const gaps=[],author=[],checks=[],review=[],notes=[]
  const status=mr.detailed_merge_status||mr.merge_status,pipe=mr.head_pipeline||mr.pipeline
  const current=!stale&&!ciUnknown&&!mr.ciUnknown&&mr.sha&&pipe?.sha===mr.sha?pipe:null
  const allowed=mr.user?.can_merge,required=project?.only_allow_merge_if_pipeline_succeeds
  const optional=required===false&&!['ci_must_pass','ci_still_running','status_checks_must_pass'].includes(status)
  const final=['closed','merged'].includes(mr.state)
  const failed=!!(!final&&current?.status==='failed'&&!ciUnknown&&!stale)
  const blockingFailure=failed&&(required===true||status==='ci_must_pass')
  const nonBlockingFailure=failed&&optional
  const result=key=>({key,label:labels[key],reasons:[...gaps,...author,...checks,...review,...notes],current,blockingFailure,nonBlockingFailure,canMerge:key==='mine'})
  if(final)return result(mr.state)
  if(mr.state!=='opened'||stale)gaps.push('需要更新 MR 状态')
  if(!mr.sha)gaps.push('缺少最新提交')
  if(project?.id&&mr.project_id&&String(project.id)!==String(mr.project_id))gaps.push('项目规则与 MR 不匹配')
  if(approvals?.sha&&approvals.sha!==mr.sha)gaps.push('批准信息与最新提交不匹配')
  if(typeof allowed!=='boolean')gaps.push('无法确认本人合并权限')
  if(mr.draft||mr.work_in_progress||status==='draft_status'||/^(?:draft:|wip:|\[draft\]|\(draft\))/i.test(mr.title||''))author.push('草稿')
  if(mr.has_conflicts||status==='conflict')author.push('合并冲突')
  if(status==='requested_changes')author.push('要求修改')
  if(status==='need_rebase')author.push('需要变基')
  if(status==='discussions_not_resolved'||mr.blocking_discussions_resolved===false)review.push('讨论未解决')
  const approval=approvals===undefined?mr:approvals
  if(approvals===null)gaps.push('批准信息不可读')
  else if(status==='not_approved'||approval?.approvals_left>0||approval?.approved===false)review.push(mr.reviewers?.length===0?'等待批准，尚未指定审查人':'等待批准')
  else if(approval?.approved!==true&&approval?.approvals_left!==0)gaps.push('缺少批准信息')
  else notes.push('批准条件已满足')
  if(ciUnknown||mr.ciUnknown)gaps.push('检查结果不可读')
  else if(pipe&&!current)gaps.push('流水线与最新提交不匹配')
  else if(!current){
   if(optional)notes.push('无需检查')
   else if(status==='ci_must_pass')author.push('必要检查尚未运行')
   else gaps.push('缺少当前检查结果')
  }else if(current.status==='success')notes.push('检查通过')
  else if(nonBlockingFailure)notes.push('非阻塞失败')
  else if(blockingFailure)author.push('必要检查失败')
  else if(current.status==='skipped'&&project?.allow_merge_on_skipped_pipeline===true)notes.push('允许跳过检查')
  else if(optional&&current.status)notes.push('非必要检查 · '+current.status)
  else if(['running','created','pending','preparing','scheduled','waiting_for_resource'].includes(current.status)&&(required===true||status==='ci_still_running'))checks.push('必要检查执行中')
  else if(required===true&&['skipped','manual','canceled'].includes(current.status))author.push('必要检查未完成')
  else gaps.push('检查状态或项目规则待核实')
  if(['checking','unchecked','preparing','cannot_be_merged_recheck'].includes(status)||!status)gaps.push('GitLab 正在核实合并条件')
  if(status==='ci_still_running'&&!checks.length)checks.push('等待 GitLab 检查结果')
  if(!author.length&&!checks.length&&!review.length&&!(mr.detailed_merge_status?status==='mergeable':status==='can_be_merged'))gaps.push('GitLab 尚未允许合并')
  if(allowed===false)notes.push('本人无合并权限，请联系维护者')
  return result(gaps.length?'unknown':author.length?'author':checks.length?'checks':review.length?'review':allowed?'mine':'maintainer')
 }
 async function loadDecision(mr,user,project){
  const base=`/projects/${mr.project_id||project?.id}`,path=`${base}/merge_requests/${mr.iid}`
  const errors=[]
  const get=async(path,label)=>{try{return await api(path)}catch(e){errors.push(`${label}：${e.message||e}`);return null}}
  const supplied=project&&(!project.id||!mr.project_id||String(project.id)===String(mr.project_id))
  const [detail,approvals,rules]=await Promise.all([get(path,'合并请求'),get(path+'/approvals','批准'),supplied?project:get(base,'项目规则')])
  const fresh=detail||mr
  const decision=mrDecision(fresh,{user,project:rules,approvals,stale:!detail||!rules,ciUnknown:!detail})
  return {...decision,mr:fresh,errors,approvals,project:rules}
 }
 // A related, merged MR is evidence for verification, never evidence of closure.
 async function loadVerification(issues,p,alive=()=>true){
  const open=[...new Map(issues.filter(x=>x.state!=='closed').map(x=>[x.iid,x])).values()]
  const verified=new Set(),unknown=new Set()
  let next=0
  async function worker(){
   while(alive()&&next<open.length){
    const issue=open[next++]
    try{
     const mrs=await all(`/projects/${issue.project_id||p}/issues/${issue.iid}/related_merge_requests`)
     if(mrs.some(x=>x.state==='merged'))verified.add(issue.iid)
     else if(mrs.some(x=>!x.state))unknown.add(issue.iid)
    }catch{unknown.add(issue.iid)}
   }
  }
  await Promise.all(Array.from({length:Math.min(3,open.length)},worker))
  return {verified,unknown}
 }
 Object.assign(pages,{issueRisk,mrDecision,loadDecision,loadVerification})
})();

;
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

;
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

;
// A single shell-level watcher also runs while the user is in a conversation.
function alertKey(account){return `dsh.glw:${account.server}/${account.user.id}:pipeline-alerts`}
function alertsEnabled(account){try{return localStorage.getItem(alertKey(account))!=='false'}catch{return true}}
function PipelineSetting({account}){
 const [enabled,set]=React.useState(()=>alertsEnabled(account))
 return h('label',{className:'stack'},h('span',{className:'row'},h('input',{type:'checkbox',checked:enabled,onChange:e=>{
   const value=e.target.checked
   try{localStorage.setItem(alertKey(account),String(value))}catch{notify('无法保存提醒偏好');return}
   set(value);signal('pipeline-preference')
 }}),'我的 MR 流水线提醒'),h('small',null,'DSH 运行时，每分钟检查我创建的开放 MR。最新流水线成功或失败时在应用内提醒。'))
}
function resultChange(previous,mr,run,started){
 if(!run?.id||!run.status)return null
 if(previous&&previous.id>run.id)return null
 const current={id:run.id,status:run.status}
 const changed=previous?previous.id!==run.id||previous.status!==run.status:Date.parse(run.updated_at||run.created_at)>=started
 const alert=changed&&['success','failed'].includes(run.status)?{
   p:run.project_id||mr.source_project_id||mr.project_id,id:run.id,status:run.status,
   label:`${mr.references?.full||`项目 ${mr.project_id} !${mr.iid}`} · ${mr.title}`
 }:null
 return {current,alert}
}
async function scanPipelines(user,previous,started,live,read=api,list=all){
 const items=await list('/merge_requests',{scope:'all',state:'opened',author_id:user.id,order_by:'updated_at',sort:'desc'})
 const next=new Map(),messages=[],seen=new Set()
 const own=items.filter(m=>m.author?.id===user.id&&m.project_id&&m.iid)
 async function worker(){
   while(live()&&own.length){
     const mr=own.shift(),key=`${mr.project_id}/${mr.iid}`,before=previous.get(key)
     if(before)next.set(key,before)
     try{
       const base=`/projects/${mr.project_id}/merge_requests/${mr.iid}`
       const run=mr.head_pipeline||(await read(base+'/pipelines',{per_page:1}))[0]
       if(!live())return
       const change=resultChange(before,mr,run,started)
       if(!change)continue
       next.set(key,change.current)
       if(change.alert&&!seen.has(run.id)){seen.add(run.id);messages.push(change.alert)}
     }catch{/* Keep the last known state on transient errors or inaccessible forks. */}
   }
 }
 await Promise.all([worker(),worker()]);return {next,messages}
}
function PipelineAlerts(){
 const [queue,set]=React.useState([]),[epoch,restart]=React.useReducer(x=>x+1,0)
 useSignal('reauth',restart);useSignal('pipeline-preference',restart)
 React.useEffect(()=>{
   let live=true,timer,previous=new Map(),started=Date.now(),key=''
   set([])
   async function poll(){
     try{
       const account=await rpc('auth.status')
       if(!live)return
       if(!account.user||!alertsEnabled(account)){if(key)set([]);key='';return}
       if(key!==alertKey(account)){key=alertKey(account);previous=new Map();started=Date.now();set([])}
       const {next,messages}=await scanPipelines(account.user,previous,started,()=>live)
       if(!live)return
       if(messages.length){
         const latest=await rpc('auth.status')
         if(!live||!latest.user||alertKey(latest)!==key||!alertsEnabled(latest))return
         set(rows=>[...rows,...messages].slice(-30))
       }
       previous=next
     }catch{/* Recheck after reconnecting. */}
     finally{if(live)timer=setTimeout(poll,60000)}
   }
   timer=setTimeout(poll,1500)
   return ()=>{live=false;clearTimeout(timer)}
 },[epoch])
 const item=queue[0],dismiss=()=>set(rows=>rows.slice(1))
 React.useEffect(()=>{
   if(!item)return
   let timer
   const schedule=()=>{clearTimeout(timer);if(!document.hidden)timer=setTimeout(dismiss,15000)}
   schedule();document.addEventListener('visibilitychange',schedule)
   return ()=>{clearTimeout(timer);document.removeEventListener('visibilitychange',schedule)}
 },[item])
 if(!item)return null
 return h('div',{className:'glw gl-feedback'},h('aside',{role:'status',className:'gl-notice stack gl-pipeline-alert'},
   h('strong',{className:item.status==='success'?'good':'bad'},`流水线 #${item.id} ${item.status==='success'?'已通过':'失败'}`),
   h('span',null,item.label),h('div',{className:'row'},btn('查看流水线',()=>{navigate('pipeline',{p:item.p,id:item.id});dismiss()},'link'),btn(queue.length>1?`下一条（${queue.length-1}）`:'关闭',dismiss))))
}

;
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

;
;(()=>{
  const {useState,useEffect}=React
  const row=(...children)=>h('div',{className:'row'},...children)
  const stack=(...children)=>h('div',{className:'stack'},...children)
  const hint=text=>h('span',{className:'muted'},text)
  const title=text=>h('h3',null,text)
  const time=x=>x?new Date(x).toLocaleString('zh-CN',{hour12:false}):''
  const dateKey=d=>[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')
  const today=()=>dateKey(new Date())
  const past=d=>!!d&&d<today()
  const list=(items,render,empty='暂无记录')=>items.length?h('div',null,items.map((x,i)=>h('div',{key:i,style:{padding:'9px 0',borderBottom:'1px solid var(--line)',overflowWrap:'anywhere'}},render(x,i)))):hint(empty)
  const pick=(label,value,options,set)=>h('select',{'aria-label':label,value,onChange:e=>set(e.target.value)},Object.entries(options).map(([k,v])=>h('option',{key:k,value:k},v)))
  const field=(placeholder,value,set,type='search')=>h('input',{placeholder,'aria-label':placeholder,type,value,onChange:e=>set(e.target.value),style:{maxWidth:'100%',minWidth:0}})
  const form=(run,...children)=>h('form',{className:'row',onSubmit:e=>{e.preventDefault();run()}},...children,h('button',{type:'submit',className:'primary'},'搜索'))
  const modules={resume:'继续上次工作',priority:'待我处理',plan:'今日计划',releases:'里程碑',activity:'最近动态',metrics:'工作概览',calendar:'我的活动',following:'关注项目'}
  const reasons={failed:'当前必要检查失败',late:'分配给我的 Issue 已逾期',review:'等待我审查',ready:'待我合并',comments:'待办中有新评论',mine:'我的 MR',issues:'分配给我的开放 Issue',todos:'GitLab 待办'}
  const queues={issues:'我的 Issue',review:'待我审查',mine:'我的 MR',ready:'待我合并',failed:'当前 CI 阻塞',todos:'待办',comments:'相关新评论'}
  const workKinds={...queues,unknown:'待核实 MR',history:'失败历史 · 近 30 天'}
  const defaults={modules:Object.keys(modules),priority:Object.keys(reasons),hidden:[],follow:[],pin:[],recent:[]}
  function prefsKey({user,server}){return `glw.dashboard.v1:${server}:${user.id}`}
  function readPrefs(key){
    let saved
    try{saved=JSON.parse(localStorage.getItem(key))}catch{}
    const next={}
    for(const [name,def] of Object.entries(defaults)){
      const values=Array.isArray(saved?.[name])?saved[name]:[]
      next[name]=[...new Set([...values,...def])].filter(k=>def.length?def.includes(k):name==='hidden'?Object.hasOwn(modules,k):Number.isSafeInteger(k)&&k>0)
    }
    next.view=saved?.view==='management'?'management':'personal'
    if(Array.isArray(saved?.modules)&&!saved.modules.some(k=>k==='plan'||k==='resume')){
      next.modules=next.modules.filter(k=>k!=='plan'&&k!=='resume')
      next.modules.splice(next.modules.indexOf('metrics')+1,0,'plan','resume')
    }
    if(Array.isArray(saved?.modules)&&!saved.modules.includes('calendar')){
      next.modules=next.modules.filter(k=>k!=='calendar')
      next.modules.splice(next.modules.indexOf('metrics')+1,0,'calendar')
    }
    return next
  }
  function usePrefs(props){
    const key=prefsKey(props),[,tick]=useState(0)
    return [readPrefs(key),patch=>{
      try{localStorage.setItem(key,JSON.stringify({...readPrefs(key),...patch}));tick(x=>x+1)}catch{notify('无法保存本地偏好，请检查浏览器存储权限')}
    }]
  }
  const toggle=(ids,id)=>ids.includes(id)?ids.filter(x=>x!==id):[id,...ids]
  const addRecent=(recent,id)=>[id,...recent.filter(x=>x!==id)].slice(0,30)
  function followActions(x,prefs,save){
    const followed=prefs.follow.includes(x.id),pinned=prefs.pin.includes(x.id)
    return row(btn(followed?'取消关注':'关注',()=>save({follow:toggle(prefs.follow,x.id),pin:prefs.pin.filter(id=>id!==x.id)})),followed&&btn(pinned?'取消置顶':'置顶',()=>save({pin:toggle(prefs.pin,x.id)})))
  }
  const sortedFollow=prefs=>[...new Set([...prefs.pin,...prefs.follow])].filter(i=>prefs.follow.includes(i))
  async function mapLimit(items,fn){
    const output=[];let next=0
    await Promise.all(Array.from({length:Math.min(items.length,4)},async()=>{
      while(next<items.length){const i=next++;output[i]=await fn(items[i])}
    }))
    return output
  }
  async function partial(items,fn){
    const errors=[]
    const data=await mapLimit(items,async x=>{try{return await fn(x)}catch(e){errors.push(`${x.path_with_namespace||x.id||x}：${e.message}`);return []}})
    return {items:data.flat(),errors}
  }
  const warning=errors=>errors?.length?h('details',{className:'error'},h('summary',null,`${errors.length} 项数据未能读取，结果可能不完整`),errors.join(' · ')):null
  const projectName=x=>x.path_with_namespace||x.name_with_namespace||x.name||`项目 ${x.id}`
  const projectsById=ids=>partial(ids,id=>api(`/projects/${id}`))
  const entry=(go,page,p,id,label,extra={})=>btn(label,()=>go(page,{p,id,...extra}),'link')
  const workPath=x=>x.references?.full?.split(/[#!]/)[0]||x.project?.path_with_namespace||x.project?.name_with_namespace||x.project?.name||x.projectName
  const pathOf=x=>workPath(x)||workPath(x.target||{})||`项目 ${x.project_id||x.project?.id||x.target?.project_id}`
  const mrRef=ref=>Number(/^refs\/merge-requests\/(\d+)\/(?:head|merge|train)$/.exec(ref)?.[1])||null
  const canMerge=x=>!x.draft&&!x.work_in_progress&&(x.detailed_merge_status?x.detailed_merge_status==='mergeable':x.merge_status==='can_be_merged')
  const isNote=x=>!!x.note||!!x.note_id||/^(commented|directly_addressed|mentioned)$/.test(x.action_name)&&!!x.target_url?.includes('#note_')
  const stamp=x=>x.updated_at||x.created_at||x.committed_date
  const byTime=(a,b)=>Date.parse(stamp(b))-Date.parse(stamp(a))
  function targetLink(go,x){
    const t=x.target||x,p=x.project_id||x.project?.id||t.project_id,id=t.iid||x.note?.noteable_iid||x.target_iid
    const type=x.note?.noteable_type||x.target_type||t.type
    const label=x.target_title||t.title||x.body||x.push_data?.commit_title||x.push_data?.ref||type||'查看项目'
    if(p&&id&&['Issue','WorkItem','MergeRequest'].includes(type))return entry(go,type==='MergeRequest'?'mr':'issue',p,id,`${type==='MergeRequest'?'!':'#'}${id} ${label}`)
    if(p&&type==='Milestone'&&(x.target_id||t.id))return entry(go,'milestone',p,x.target_id||t.id,label)
    if(p&&type==='Pipeline')return entry(go,'pipeline',p,x.target_id||t.id,`流水线 #${x.target_id||t.id} · ${{failed:'失败',success:'通过',canceled:'已取消',running:'运行中',pending:'等待中',skipped:'已跳过',manual:'手动执行'}[x.status]||x.status||'查看详情'}`)
    if(p&&(x.push_data||type==='Commit'))return entry(go,'commits',p,undefined,label,{sha:x.push_data?x.push_data.commit_to:t.id,ref:x.push_data?.ref})
    return p?entry(go,'overview',p,undefined,label):label
  }
  const plain=s=>String(s||'').replace(/<!--[\s\S]*?-->/g,'').replace(/\*\*|`/g,'').replace(/\s+/g,' ').trim()
  const shortTime=s=>{if(!s)return '';const d=new Date(s);return dateKey(d)===today()?d.toLocaleTimeString('zh-CN',{hour:'2-digit',minute:'2-digit'}):`${d.getMonth()+1}月${d.getDate()}日`}
  function workRow(go,k,x,done){
    const todo=['comments','todos'].includes(k),ci=k==='failed',issue=k==='issues'||k==='late',t=todo?x.target||{}:x
    const type=todo?x.target_type:ci?'Pipeline':issue?'Issue':'MergeRequest',id=type==='Pipeline'?t.id:t.iid||t.id,p=x.project?.id||x.project_id||t.project_id
    const route={Issue:'issue',WorkItem:'issue',MergeRequest:'mr',Pipeline:'pipeline',Milestone:'milestone'}[type]
    const mr=ci&&mrRef(t.ref),detail=ci?x.mergeRequest:t
    const title=ci?(mr?`!${mr} ${plain(detail?.title)||'合并请求'}`:`${plain(t.name||t.ref)||'流水线'} · 构建失败`):plain(t.title||x.body||type)
    const branch=detail?.source_branch&&[detail.source_branch,detail.target_branch].filter(Boolean).join(' → ')
    const snippet=[todo&&x.note?.body,todo&&x.body,detail?.description,branch,detail?.milestone?.title,detail?.labels?.join('、'),ci&&t.sha?.slice(0,8)].map(plain).find(s=>s&&s!==title)?.slice(0,200)
    return h('div',{className:'gl-task'},h('button',{className:'gl-task-open',onClick:()=>go(route&&id?route:'overview',{p,id}),title},
      h('span',{className:'gl-symbol gl-'+k,title:reasons[k]||queues[k]},glyph(k,19)),
      h('span',{className:'gl-task-body'},h('b',null,title),snippet&&snippet!==title&&h('span',{className:'gl-snippet'},snippet),
      h('span',{className:'gl-meta'},[ci?`流水线 #${id} 失败`:id&&(type==='MergeRequest'?'!':'#')+id,pathOf(x),x.author?.name||detail?.author?.name,x.due_date&&`截止 ${x.due_date}`].filter(Boolean).join('  ·  '))),
      h('time',null,shortTime(stamp(x)))),p&&t.iid&&['issue','mr'].includes(route)&&h(pages.PlanButton,{p,id,page:route,title,path:pathOf(x)}),done&&todo&&btn('标记完成',()=>done(x)))
  }
  const mrKey=x=>`${x.project_id}/${x.iid}`
  async function inspectWork(user,prefs,mine,review){
    const followed=await partial(prefs.follow||[],async p=>(await all(`/projects/${p}/merge_requests`,{state:'opened',scope:'all'})).map(x=>({...x,project_id:p})))
    const requests=[...new Map([...followed.items,...mine,...review].map(x=>[mrKey(x),x])).values()]
    const projects=[...new Set(requests.map(x=>x.project_id))]
    const rules=new Map(await mapLimit(projects,async p=>[p,await api(`/projects/${p}`).catch(()=>null)]))
    const items=await mapLimit(requests,async mr=>{
      let decision
      try{decision=await pages.loadDecision(mr,user,rules.get(mr.project_id))}
      catch(e){decision={key:'unknown',label:'待核实',reasons:[String(e.message||e)],errors:[String(e.message||e)]}}
      return {...mr,...decision.mr,decision}
    })
    return {items:items.filter(x=>!['closed','merged'].includes(x.decision.key)),errors:followed.errors}
  }
  function currentGroups(items){
    return {ready:items.filter(x=>x.decision.key==='mine'),failed:items.filter(x=>x.decision.blockingFailure),unknown:items.filter(x=>x.decision.key==='unknown')}
  }
  function mergeHistory(items,history){
    const groups=new Map()
    for(const x of history){
      const iid=mrRef(x.ref)||x.mergeRequest?.iid
      if(!iid)continue
      const key=`${x.project_id}/${iid}`
      if(!groups.has(key))groups.set(key,new Map())
      groups.get(key).set(x.id,x)
    }
    return items.map(x=>({...x,history:[...groups.get(mrKey(x))?.values()||[]].filter(y=>y.id!==x.decision.current?.id).sort(byTime)}))
  }
  async function getQueue(k,user,prefs){
    const open={scope:'all',state:'opened',order_by:'updated_at',sort:'desc'}
    if(['failed','unknown','ready','history'].includes(k)){
      const sources=await partial(['mine','review'],name=>getQueue(name,user,prefs).then(r=>r.items))
      if(k!=='history'){
        const results=await inspectWork(user,prefs,sources.items,[]),groups=currentGroups(results.items)
        return {items:groups[k],unknown:groups.unknown.length,errors:[...sources.errors,...results.errors]}
      }
      const ids=[...new Set([...(prefs.follow||[]),...sources.items.map(x=>x.project_id)])]
      const results=await failedPipelines(ids,sources.items)
      return {items:results.items.sort(byTime),errors:[...sources.errors,...results.errors]}
    }
    if(k==='todos'||k==='comments'){
      const items=await all('/todos',{state:'pending'})
      return {items:k==='comments'?items.filter(isNote):items}
    }
    if(k==='issues')return {items:await all('/issues',{...open,assignee_id:user.id})}
    const items=await all('/merge_requests',{...open,...(k==='review'?{reviewer_id:user.id}:{author_id:user.id})})
    return {items}
  }
  const scopeNote=k=>k==='history'?hint('近 30 天的失败记录，不代表当前阻塞。包含关注及相关 MR 项目。'):['ready','failed','unknown'].includes(k)?hint('关注项目、我创建或待我审查的开放 MR · 以最新提交为准'):null
  function Work(props){
    const {route,user,go}=props,[prefs]=usePrefs(props)
    const k=route.page==='todos'?'todos':Object.hasOwn(workKinds,route.kind)?route.kind:'issues'
    const result=useLoad(()=>getQueue(k,user,prefs),[k,user.id,props.server])
    async function done(todo){if(await confirmAction(`将「${todo.target?.title||todo.body||todo.id}」标为完成？`)){await api(`/todos/${todo.id}/mark_as_done`,{},'POST');result.reload()}}
    return stack(row(pick('工作类型',k,workKinds,kind=>go(kind==='todos'?'todos':'work',{kind})),btn('刷新',result.reload)),scopeNote(k),loadView(result,({items,errors,unknown})=>stack(warning(errors),unknown>0&&k!=='unknown'&&btn(`${unknown} 项待核实`,()=>go('work',{kind:'unknown'}),'link'),hint(`已读取 ${items.length} 项`),list(items,x=>x.decision?h(QueueItem,{go,k,x,retry:result.reload}):workRow(go,k==='history'?'failed':k,x,done),'当前范围没有匹配项'))))
  }
  function priorities(data,order){
    const groups={...data,late:(data.issues||[]).filter(x=>past(x.due_date))}
    const seen=new Set()
    return order.flatMap(k=>(groups[k]||[]).filter(x=>k!=='issues'||!past(x.due_date)).slice().sort(byTime).map(x=>({k,x}))).filter(({k,x})=>{
      const p=x.project_id||x.project?.id||x.target?.project_id,iid=x.target?.iid||x.iid
      if(!p||!iid)return true
      const type=['review','mine','ready','failed','unknown'].includes(k)||x.target_type==='MergeRequest'?'mr':x.target_type||'Issue',key=`${p}/${type}/${iid}`
      if(seen.has(key))return false
      seen.add(key);return true
    })
  }
  function QueueItem({go,k,x,retry}){
    const d=x.decision,t=x.target||x,p=x.project?.id||x.project_id||t.project_id,id=t.iid
    const mr=!!d||['review','ready','mine','unknown','failed'].includes(k)||x.target_type==='MergeRequest'
    if(!id||!p||x.target_type&&!['Issue','MergeRequest','WorkItem'].includes(x.target_type))return workRow(go,k,x)
    const page=mr?'mr':'issue',ref=(mr?'!':'#')+id,person=t.author||t.assignees?.[0]
    const review=k==='review'||x.forReview,owned=k==='mine'||x.owned
    const status=d?.key==='unknown'?'待核实':d?.blockingFailure?'CI 失败':d?.key==='review'&&review?'待我审查':d?.label||workKinds[k]||'已逾期'
    const failures=(x.history?.length||0)+(d?.current?.status==='failed'&&Date.parse(stamp(d.current))>=Date.now()-30*86400000?1:0)
    const meta=[`${pathOf(x)} ${ref}`,t.source_branch,t.due_date&&`截止 ${t.due_date}`,d?.nonBlockingFailure&&'非阻塞失败',failures>0&&`近 30 天失败 ${failures} 次`]
    const toggle=e=>{if(e.key==='Escape'&&e.currentTarget.open){e.stopPropagation();e.currentTarget.open=false;e.currentTarget.querySelector('summary').focus()}}
    return h('details',{className:'gl-inbox-row',onKeyDown:toggle},h('summary',null,
      h('span',{className:'gl-'+k},glyph(mr?'mine':'issues',17)),
      h('span',{className:'gl-inbox-body'},h('b',null,t.title||x.body),h('small',null,meta.filter(Boolean).join(' · '))),
      badge(status,status==='CI 失败'||k==='late'?'bad':d?.key==='mine'?'good':''),person&&h('span',{className:'gl-inbox-avatar',title:person.name},avatar(person,23)),h('span',{'aria-hidden':true},'›')),
      h('div',{className:'gl-inbox-expanded'},
        d&&hint([...new Set([owned&&'我发起的',review&&'指定我审查',...d.reasons||[],...d.errors||[]].filter(Boolean))].join(' · ')),
        row(d?.key==='unknown'&&btn('重新核实',retry),d?.current?.id&&btn(d.current.status==='failed'?'查看失败任务':`当前流水线 #${d.current.id}`,()=>go('pipeline',{p,id:d.current.id}),'link'),
          btn(mr?`查看 ${ref}`:'议题详情',()=>go(page,{p,id}),'link'),h(pages.PlanButton,{page,p,id,title:t.title,path:pathOf(x)})),
        x.history?.length>0&&h('details',{onKeyDown:toggle},h('summary',null,`近 30 天历史失败 · ${x.history.length} 次`),x.history.map(y=>h('div',{key:y.id},btn(`流水线 #${y.id} · ${time(stamp(y))}`,()=>go('pipeline',{p,id:y.id}),'link'))))))
  }
  function Inbox({go,data,errors,retry,pending,order,waits=[]}){
    const [filter,set]=useState('all'),[limit,more]=useState(6)
    const review=new Set((data.review||[]).map(mrKey)),mine=new Set((data.mine||[]).map(mrKey))
    const known=new Map((data.checked||[]).map(x=>[mrKey(x),x]))
    const items=priorities(data,[...order,'unknown']).map(({k,x})=>{
      const mr=x.target_type==='MergeRequest'?known.get(`${x.project?.id||x.project_id||x.target?.project_id}/${x.target?.iid}`):x
      return {k,x:mr?.decision?{...mr,forReview:review.has(mrKey(mr)),owned:mine.has(mrKey(mr))}:x}
    })
    const shown=items.filter(({k,x})=>filter==='all'||k===filter||filter==='review'&&x.forReview||filter==='mine'&&x.owned||filter==='unknown'&&x.decision?.key==='unknown')
    return h('div',{className:'gl-inbox'},
      h('div',{className:'gl-section-title'},row(title('待我处理'),badge(pending?'…':shown.length)),
        h('div',{className:'gl-inbox-tabs',role:'group','aria-label':'工作范围'},Object.entries({all:'全部',review:'待我审查',mine:'我发起的'}).map(([id,label])=>h('button',{type:'button',key:id,'aria-pressed':filter===id,onClick:()=>{set(id);more(6)}},label)))),
      errors.length>0&&row(warning(errors),btn('重试读取',retry)),
      waits.map(([source,r])=>h('div',{key:source,className:'row muted'},`仍在等待${source}`,r.cancel&&btn('停止等待',r.cancel))),
      shown.slice(0,limit).map(({k,x})=>h(QueueItem,{key:x.decision?'mr/'+mrKey(x):k+'/'+x.id,go,k,x,retry})),
      !shown.length&&hint(pending?'正在读取工作…':errors.length?'部分数据未取回':'没有匹配的工作'),
      row(shown.length>limit&&btn('显示更多',()=>more(limit+12),'link'),data.unknown?.length>0&&btn(`${data.unknown.length} 项待核实`,()=>go('work',{kind:'unknown'}),'link'),btn('我的工作',()=>go('work'),'link'),btn('失败历史',()=>go('work',{kind:'history'}),'link')))
  }
  function useQueue(k,{user,server},prefs,enabled){
    return useLoad(()=>enabled?getQueue(k,user,prefs):null,[user.id,server,enabled])
  }
  function useInbox(props,prefs){
    const enabled=!prefs.hidden.includes('metrics')||!prefs.hidden.includes('priority')
    const issues=useQueue('issues',props,prefs,enabled),review=useQueue('review',props,prefs,enabled)
    const mine=useQueue('mine',props,prefs,enabled),todos=useQueue('todos',props,prefs,enabled)
    const ready=enabled&&(!mine.loading||!!mine.data)&&(!review.loading||!!review.data)
    const ids=ready?[...new Set([...prefs.follow,...[...mine.data?.items||[],...review.data?.items||[]].map(x=>x.project_id).filter(Boolean)])]:[]
    const details=!prefs.hidden.includes('priority')
    const current=useLoad(()=>ready?inspectWork(props.user,prefs,mine.data?.items||[],review.data?.items||[]):null,[props.server,props.user.id,ready,prefs.follow.join(),(mine.data?.items||[]).map(mrKey).join(),(review.data?.items||[]).map(mrKey).join()])
    const history=useLoad(()=>ready&&details?failedPipelines(ids,[],false):null,[props.server,props.user.id,ready,ids.join(),details])
    const data={},errors=[],results={issues,review,mine,todos}
    for(const [key,r] of Object.entries(results)){
      if(r.error)errors.push(`${queues[key]}：${r.error}`)
      if(r.data?.items)data[key]=r.data.items
    }
    if(current.data?.items){
      const items=mergeHistory(current.data.items,history.data?.items||[]),byId=new Map(items.map(x=>[mrKey(x),x]))
      Object.assign(data,currentGroups(items))
      for(const k of ['mine','review'])if(data[k])data[k]=data[k].map(x=>byId.get(mrKey(x))).filter(Boolean)
      data.checked=items
      data.decisions=items.map(x=>x.decision)
    }
    if(data.todos)data.comments=data.todos.filter(isNote)
    for(const r of [current,history])errors.push(...r.data?.errors||[],...r.error?[r.error]:[])
    const sources={'我的 Issue':issues,'待我审查':review,'我的 MR':mine,'GitLab 待办':todos,'合并条件':current,'失败历史':history},loads=Object.values(sources)
    return {data,errors,waits:Object.entries(sources).filter(([,r])=>r.slow),pending:loads.some(r=>r.loading),retry:()=>{for(const r of loads)if(r===current||r.error||r.data?.errors?.length)r.reload()}}
  }
  async function failedPipelines(ids,known=[],details=true){
    const since=new Date(Date.now()-30*86400000).toISOString()
    const results=await partial(ids,async p=>{
      const base=`/projects/${p}`,rows=await all(base+'/pipelines',{status:'failed',updated_after:since})
      if(!details||!rows.length)return rows.map(x=>({...x,project_id:p}))
      const mrs=new Map(known.filter(x=>x.project_id===p).map(x=>[x.iid,x]))
      const missing=[...new Set(rows.map(x=>mrRef(x.ref)).filter(iid=>iid&&!mrs.has(iid)))]
      for(let i=0;i<missing.length;i+=80){
        try{
          const batch=await api(base+'/merge_requests',{scope:'all',state:'all',iids:missing.slice(i,i+80),per_page:100})
          for(const m of batch)mrs.set(m.iid,m)
        }catch{/* The pipeline stays usable when MR access is restricted. */}
      }
      let name=[...mrs.values()].map(workPath).find(Boolean)||rows.map(workPath).find(Boolean)
      if(!name){
        try{name=projectName(await api(base))}catch{name=rows[0].web_url?.split('/-/')[0].split('/').pop()}
      }
      return rows.map(x=>({...x,project_id:p,projectName:name,mergeRequest:mrs.get(mrRef(x.ref))}))
    })
    results.items.sort(byTime);return results
  }
  const dueSort=(a,b)=>(a.due_date||'9999').localeCompare(b.due_date||'9999')
  function Release({x,go}){
    const p=x.project_id
    const result=useLoad(()=>all(`/projects/${p}/milestones/${x.id}/issues`),[p,x.id])
    return stack(row(hint(x.projectName),entry(go,'milestone',p,x.id,x.title),x.due_date&&badge(`${past(x.due_date)?'已逾期':'截止'} ${x.due_date}`,past(x.due_date)?'bad':'')),loadView(result,issues=>{
      const unique=[...new Map(issues.map(i=>[i.id||i.iid,i])).values()],left=unique.filter(i=>i.state!=='closed'),done=unique.length-left.length
      return unique.length?stack(row(`${done} / ${unique.length} 已关闭`,btn(`查看剩余 ${left.length} 项`,()=>go('issues',{p,state:'opened',milestone:x.title}),'link'),hint(`议题逾期 ${left.filter(i=>past(i.due_date)).length}`)),h('progress',{max:unique.length,value:done,'aria-label':x.title})):hint('尚未排入议题')
    }))
  }
  const getReleases=x=>all(`/projects/${x.id}/milestones`,{state:'active'}).then(ms=>ms.map(m=>({...m,project_id:x.id,projectName:projectName(x)})).sort(dueSort))
  function ProjectStats({x,go,user,open}){
    const p=x.id,base=`/projects/${p}`,full=!!open
    const compact=useLoad(()=>full?null:all(base+'/merge_requests',{state:'opened'}),[p,full])
    const requests=open||compact
    const latest=useLoad(()=>api(base+'/pipelines',{per_page:1}),[p])
    const failures=useLoad(()=>full?all(base+'/pipelines',{status:'failed',updated_after:new Date(Date.now()-30*86400000).toISOString()}):null,[p,full])
    const count=useLoad(()=>x.open_issues_count??all(base+'/issues',{state:'opened'}).then(xs=>xs.length),[p,x.open_issues_count])
    const milestones=useLoad(()=>full?getReleases(x):null,[p,full])
    const mrs=requests.data,ci=latest.data,failed=failures.data,issues=x.open_issues_count??count.data,ms=milestones.data
    const errors=[compact,latest,failures,count,milestones].map(r=>r.error).filter(Boolean)
    return stack(warning(errors),
      h('div',{className:'gl-project-stats'},...[
       ['开放 Issue',issues,'issues',{},'issues'],['开放 MR',mrs?.length,'mrs',{},'mine'],
       ...(full?[['待我审查',mrs?.filter(m=>m.reviewers?.some(r=>r.id===user.id)).length,'mrs',{filter:'review'},'review']]:[]),
       ['可合并',mrs?.filter(canMerge).length,'mrs',{filter:'mergeable'},'ready'],
       ...(full?[['近 30 天失败 CI',failed?.length,'pipelines',{status:'failed',days:30},'failed']]:[]),
       ['最新 CI',ci?.length?({success:'通过',failed:'失败',running:'运行中',pending:'等待中',canceled:'取消'}[ci[0].status]||ci[0].status):'—',ci?.length?'pipeline':'pipelines',{id:ci?.[0]?.id},ci?.[0]?.status==='failed'?'failed':'ready']
      ].map(([label,n,page,args,tone])=>h('button',{key:label,className:'gl-stat gl-'+tone,onClick:()=>go(page,{p,...args})},h('span',null,glyph(tone,16),label),h('strong',null,n??'—')))),
      full&&ms?.length>0&&h('section',{className:'gl-version'},h('div',{className:'gl-section-title'},title('版本进度'),btn(`全部里程碑 (${ms.length})`,()=>go('milestones',{p}),'link')),h(Release,{x:ms[0],go})))
  }
  function Favorite({x,starred,reload}){
    const label=starred?'取消收藏':'收藏'
    return btn(label,async()=>{if(await confirmAction(`在 GitLab ${label}项目 ${projectName(x)}？`)){await api(`/projects/${x.id}/${starred?'unstar':'star'}`,{},'POST');reload()}})
  }
  function Projects(props){
    const {user,go}=props,[prefs,save]=usePrefs(props)
    const [kind,setKind]=useState('membership'),[text,setText]=useState(''),[q,setQ]=useState(''),[group,setGroup]=useState('')
    const groups=useLoad(()=>kind==='group'?all('/groups',{order_by:'name'}):Promise.resolve([]),[kind])
    const stars=useLoad(()=>all('/projects',{starred:true,simple:true}),[user.id,props.server])
    const result=useLoad(async()=>{
      if(kind==='recent'||kind==='follow'){
        const r=await projectsById(kind==='recent'?prefs.recent:sortedFollow(prefs));return {...r,items:r.items.filter(x=>projectName(x).toLowerCase().includes(q.toLowerCase()))}
      }
      if(kind==='group'&&!group||kind==='search'&&!q||kind==='starred')return {items:[]}
      const query={order_by:'last_activity_at',sort:'desc',...(q?{search:q}:{})}
      if(kind==='group')return {items:await all(`/groups/${group}/projects`,{...query,include_subgroups:true})}
      if(kind==='created')return {items:(await all('/projects',{...query,membership:true})).filter(x=>x.creator_id===user.id)}
      return {items:await all('/projects',{...query,...(kind==='membership'?{membership:true}:{})})}
    },[kind,q,group,user.id,prefs.follow.join(),prefs.pin.join()])
    const render=x=>h('div',{className:'gl-project'},h('button',{className:'gl-project-name',onClick:()=>go('overview',{p:x.id})},avatar(x,38),h('span',{className:'gl-person'},h('b',null,x.name),h('small',null,projectName(x),x.last_activity_at&&' · '+shortTime(x.last_activity_at))),x.archived&&badge('已归档')),row(btn('Issue',()=>go('issues',{p:x.id})),btn('MR',()=>go('mrs',{p:x.id})),followActions(x,prefs,save),stars.data&&h(Favorite,{x,starred:stars.data.some(y=>x.id===y.id),reload:stars.reload})))
    return stack(form(()=>setQ(text.trim()),pick('项目范围',kind,{membership:'我参与的',created:'我创建的',starred:'我的收藏',recent:'最近访问',follow:'已关注',group:'按群组',search:'搜索所有可见项目'},setKind),field('项目名称或路径',text,setText)),kind==='group'&&loadView(groups,gs=>pick('群组',group,{'':'选择群组',...Object.fromEntries(gs.map(g=>[g.id,g.full_path]))},setGroup)),stars.error&&row(hint(stars.error),btn('重新加载收藏',stars.reload)),kind==='starred'?loadView(stars,xs=>list(xs.filter(x=>projectName(x).toLowerCase().includes(q.toLowerCase())),render,'还没有匹配的收藏项目')):loadView(result,r=>stack(warning(r.errors),list(r.items,render,kind==='group'&&!group?'请先选择群组':kind==='search'&&!q?'输入项目名称开始搜索':'没有匹配的项目'))))
  }
  function Overview(props){
    const {go,project:x}=props,[prefs,save]=usePrefs(props),p=x.id
    useEffect(()=>{if(prefs.recent[0]!==p)save({recent:addRecent(prefs.recent,p)})},[p])
    const stars=useLoad(()=>all('/projects',{starred:true,simple:true}),[p])
    const open=useLoad(()=>all(`/projects/${p}/merge_requests`,{state:'opened',scope:'all',order_by:'updated_at',sort:'desc'}),[p])
    return stack(h('div',{className:'row gl-about'},avatar(x,40),h('div',{className:'gl-person'},h('h2',null,x.name),hint([x.default_branch&&'默认分支 '+x.default_branch,x.last_activity_at&&shortTime(x.last_activity_at)+' 活跃'].filter(Boolean).join(' · '))),followActions(x,prefs,save),loadView(stars,xs=>h(Favorite,{x,starred:xs.some(y=>x.id===y.id),reload:stars.reload})),btn('项目内搜索',()=>go('search',{p}),'link')),
     x.description&&h('details',null,h('summary',null,'项目介绍'),md(x.description)),h(ProjectStats,{x,go,user:props.user,open}),
     h('div',{className:'gl-sections'},h('div',null,h('div',{className:'gl-section-title'},title('进行中的 MR'),btn('查看全部',()=>go('mrs',{p}),'link')),
     loadView(open,xs=>list(xs.slice(0,5),m=>h('button',{className:'gl-open-mr',onClick:()=>go('mr',{p,id:m.iid})},h('b',null,`!${m.iid}  ${m.title}`),row(m.author&&avatar(m.author,20),h('small',null,`${m.author?.name||''} · ${m.source_branch} → ${m.target_branch}`),m.draft?badge('草稿'):canMerge(m)?badge('可合并','good'):m.reviewers?.length>0&&badge('待审查'))),'暂无开放的合并请求'))),h('div',null,h('div',{className:'gl-section-title'},title('项目动态'),btn('查看全部',()=>go('activity',{p}),'link')),h(Activity,{...props,embedded:true}))))
  }
  function Members({project,go}){
    const [q,setQ]=useState(''),p=project.id
    const result=useLoad(()=>all(`/projects/${p}/members/all`),[p])
    const levels={0:'无权限',5:'最小访问',10:'访客',15:'规划者',20:'报告者',30:'开发者',40:'维护者',50:'所有者'}
    const [role,setRole]=useState('')
    return stack(result.data&&hint(`${result.data.length} 人，含继承成员`),
      row(field('姓名或用户名',q,setQ),pick('成员角色',role,{'':'所有角色',...levels},setRole)),
      loadView(result,xs=>list(xs.filter(x=>(!role||String(x.access_level)===role)&&`${x.name} @${x.username}`.toLowerCase().includes(q.trim().toLowerCase())),x=>h('div',{className:'gl-member'},avatar(x,36),h('div',{className:'gl-person'},h('b',null,x.name),hint('@'+x.username)),badge(levels[x.access_level]||`权限 ${x.access_level}`),x.expires_at&&hint(`到期 ${x.expires_at}`),row(btn('活动',()=>go('activity',{p,member:x.id}),'link'),btn('看板',()=>go('boards',{p,assignee:x.id}),'link'))),'没有符合条件的成员')))
  }
  // Local calendar arithmetic avoids shifting days at midnight and across DST changes.
  function shiftDay(key,n){
    const d=new Date(key+'T12:00:00');d.setDate(d.getDate()+n);return dateKey(d)
  }
  function calendarDays(end){
    const first=shiftDay(end,-364),offset=(new Date(first+'T12:00:00').getDay()+6)%7
    return Array.from({length:365},(_,i)=>({key:shiftDay(first,i),week:Math.floor((i+offset)/7),day:(i+offset)%7}))
  }
  const heatLevel=n=>n===0?0:n<=2?1:n<=5?2:n<=9?3:4
  async function calendarBatch(path,end,previous,alive=()=>true){
    const first=shiftDay(end,-364),counts=new Map(previous?.counts),seen=previous?.seen||new Set()
    let page=previous?.page||1,oldest=previous?.oldest,complete=false,error='',overlap=false
    const refreshing=previous?.refreshing
    try{
        const xs=await api(path,{after:shiftDay(first,-1),sort:'desc',page,per_page:100})
        if(!alive())return
        if(!Array.isArray(xs))throw Error('GitLab 未返回事件列表')
        const before=seen.size
        for(const x of xs){
          const d=new Date(x.created_at)
          if(!Number.isFinite(d.getTime()))continue
          const id=x.id??JSON.stringify([x.created_at,x.project_id,x.action_name,x.target_id,x.author_id])
          if(seen.has(id)){if(refreshing?.has(id))overlap=true;continue}
          seen.add(id)
          const key=dateKey(d)
          if(!oldest||key<oldest)oldest=key
          if(key>=first&&key<=end)counts.set(key,(counts.get(key)||0)+1)
        }
        if(!overlap&&xs.length&&before===seen.size)throw Error('GitLab 返回了重复或无效的事件页')
        page++
        complete=overlap||xs.length<100||oldest<first
    }catch(e){error=e.message||String(e)}
    return {counts,seen,page,oldest,complete,error,refreshing:complete?null:refreshing}
  }
  const calendars=new Map()
  const calendarKey=(server,user,path,end)=>JSON.stringify([server,user.id,path,end])
  function cachedCalendar(key){
    const value=calendars.get(key)
    if(value&&Date.now()-value.started<600000)return value
  }
  function streamCalendar(path,end,previous,publish,key){
    let live=true,timer,lastPaint=0
    const started=previous?.started||Date.now()
    // A stream owns its mutable deduplication set, even if another panel reads the same snapshot.
    if(previous)previous={...previous,seen:new Set(previous.seen),...(previous.complete?{page:1,refreshing:previous.seen}:{})}
    async function load(){
      const result=await calendarBatch(path,end,previous,()=>live)
      if(!live)return
      previous={...result,path,end,key,started}
      if(key){
        calendars.delete(key)
        if(calendars.size>=8)calendars.delete(calendars.keys().next().value)
        calendars.set(key,previous)
      }
      if(!lastPaint||Date.now()-lastPaint>=160||result.complete||result.error){publish(previous);lastPaint=Date.now()}
      if(!result.complete&&!result.error)timer=setTimeout(load,20)
    }
    load()
    return ()=>{live=false;clearTimeout(timer)}
  }
  const CalendarCell=React.memo(function CalendarCell({date,i,label,level,pressed,tab,handlers}){
    return h('button',{type:'button',title:label,'aria-label':label,'aria-pressed':pressed,'data-index':i,
      className:'gl-heat-cell',style:{gridColumn:date.week+2,gridRow:date.day+2},'data-level':level,
      tabIndex:tab?0:-1,onKeyDown:e=>handlers.move(e,i),onFocus:()=>handlers.show(label),onBlur:()=>handlers.show(''),
      onMouseEnter:()=>handlers.show(label),onMouseLeave:()=>handlers.show(''),onClick:()=>handlers.select(date.key)})
  })
  function CalendarGrid({data,end,selected,onSelect}){
    const days=React.useMemo(()=>calendarDays(end),[end]),weeks=days.at(-1).week+1
    const hover=React.useRef(null),choose=React.useRef(onSelect),range=`${days[0].key} 至 ${end}`
    choose.current=onSelect
    const scroll=React.useRef(null)
    useEffect(()=>{if(scroll.current)scroll.current.scrollLeft=scroll.current.scrollWidth},[end])
    const move=(e,i)=>{
      const step={ArrowLeft:-7,ArrowRight:7,ArrowDown:1,ArrowUp:-1,Home:-i,End:364-i}[e.key]
      if(step==null)return
      e.preventDefault();e.currentTarget.parentElement.querySelector(`[data-index="${Math.max(0,Math.min(364,i+step))}"]`)?.focus()
    }
    const handlers=React.useMemo(()=>({move,select:key=>choose.current(key),show:text=>{if(hover.current)hover.current.textContent=text||range}}),[end])
    const months=days.filter(d=>d.key.endsWith('-01')&&d.week<weeks-1)
    return h('div',{className:'gl-heat'},
      h('div',{className:'gl-heat-scroll',ref:scroll},h('div',{className:'gl-heat-grid',style:{'--weeks':weeks}},
        ...months.map(d=>h('span',{key:'m'+d.key,style:{gridColumn:d.week+2,gridRow:1}},Number(d.key.slice(5,7))+'月')),
        ...['一','三','五','日'].map((day,i)=>h('span',{key:day,style:{gridColumn:1,gridRow:2+i*2}},day)),
        ...days.map(({key},i)=>{
          const count=data.counts.get(key)||0,unknown=!data.complete&&key<data.oldest
          const label=`${key} · ${unknown?(data.error?'未加载':'加载中'):`${!data.complete&&key===data.oldest?'至少 ':''}${count} 次活动`}`
          return h(CalendarCell,{key,date:days[i],i,label,level:unknown?'unknown':heatLevel(count),pressed:key===selected,tab:key===(selected||end),handlers})
        }))),
      h('div',{className:'gl-heat-footer'},h('span',{ref:hover},range),
        h('div',{className:'gl-heat-key'},'少',...[0,1,2,3,4].map((level,i)=>h('i',{key:level,'data-level':level,title:['0','1–2','3–5','6–9','10+'][i]+' 次活动'})),'多')))
  }
  function Calendar({user,server,p,go,selected,onSelect}){
    const path=p?`/projects/${p}/events`:`/users/${user.id}/events`,end=today()
    const [state,setData]=useState(null),[retry,next]=useState(0)
    const key=calendarKey(server,user,path,end)
    const data=state?.key===key?state:cachedCalendar(key)
    if(typeof useSignal==='function')useSignal('refreshData',()=>next(n=>n+1))
    useEffect(()=>streamCalendar(path,end,data,setData,key),[key,retry])
    const total=data?[...data.counts.values()].reduce((a,b)=>a+b,0):0
    const open=day=>go('activity',{...(p?{p}:{scope:'mine'}),...(day?{day}:{})})
    return h('section',{className:'gl-calendar'},
      h('div',{className:'gl-section-title'},row(title(p?'项目活动':'我的活动'),data&&total>0&&hint(`${total.toLocaleString()} 次 · ${data.counts.size} 天`),!data?.complete&&!data?.error&&hint('加载中…')),
        (!onSelect||selected)&&btn(onSelect?'全部日期':'查看全部',()=>onSelect?onSelect(''):open(''),'link')),
      data&&total>0?h(CalendarGrid,{data,end,selected,onSelect:onSelect||open}):data?.complete&&hint('近一年暂无活动'),
      data?.error&&row(h('span',{className:'error',title:data.error},'活动加载失败'),btn('重试',()=>{setData({...data,error:''});next(retry+1)},'link')))
  }
  function eventKind(x){return x.push_data?'Commit':x.note?.noteable_type||x.target_type}
  async function eventsFor({scope,member,p,kind,from,to,calendar},user,prefs){
    if(from&&to&&from>to)throw Error('开始日期不能晚于结束日期')
    const query={...(from?{after:new Date(Date.parse(from)-86400000).toISOString().slice(0,10)}:{}),...(to?{before:new Date(Date.parse(to)+86400000).toISOString().slice(0,10)}:{})}
    const actor=scope==='mine'?user.id:scope==='member'?Number(member):null
    if(scope==='member'&&!actor||scope==='project'&&!p)return {items:[]}
    const ids=scope==='follow'?prefs.follow:p?[Number(p)]:null
    const sources=ids||['global']
    const result=kind==='Pipeline'?{items:[],errors:[]}:await partial(sources,async id=>{
      const path=id!=='global'?`/projects/${id}/events`:actor?`/users/${actor}/events`:'/events'
      if(calendar&&from&&from===to)return all(path,query)
      return api(path,{...query,per_page:100})
    })
    if(!calendar&&(!kind||kind==='Pipeline')){
      const projects=ids||[...new Set([...prefs.follow,...result.items.map(x=>x.project_id).filter(Boolean)])]
      if(!ids&&kind==='Pipeline')projects.push(...(await all('/projects',{membership:true,simple:true})).map(x=>x.id))
      const ci=await partial([...new Set(projects)],async id=>{
        const xs=await api(`/projects/${id}/pipelines`,{per_page:30,...(from?{updated_after:new Date(from+'T00:00:00').toISOString()}:{}),...(to?{updated_before:new Date(to+'T23:59:59.999').toISOString()}:{})})
        if(actor||scope==='related')await mapLimit(xs,async x=>{if(!x.user)x.user=(await api(`/projects/${id}/pipelines/${x.id}`)).user})
        return xs.map(x=>({...x,project_id:id,target_id:x.id,target_type:'Pipeline',action_name:x.ref?.replace(/^refs\/merge-requests\/(\d+)\/(head|merge)$/,'MR !$1'),author:x.user,author_id:x.user?.id}))
      });result.errors.push(...ci.errors);result.items.push(...ci.items)
    }
    let related=[]
    if(scope==='related')related=await all('/todos',{state:'pending'})
    result.items=result.items.filter(x=>{
      const d=dateKey(new Date(calendar?x.created_at:stamp(x)))
      if(from&&d<from||to&&d>to||kind&&kind!==eventKind(x)||actor&&actor!==x.author_id)return false
      return scope!=='related'||x.author_id===user.id||x.note?.body?.includes('@'+user.username)||related.some(t=>t.project?.id===x.project_id&&t.target?.id===(x.note?.noteable_id||x.target_id)&&t.target_type===eventKind(x))
    }).sort(byTime)
    return result
  }
  function Activity(props){
    const {route,go,user,embedded}=props,[prefs]=usePrefs(props)
    const base={scope:route.member?'member':route.p?'project':route.scope==='mine'?'mine':'all',member:route.member||'',p:route.p||'',kind:'',from:'',to:''}
    const dateFilter=day=>({...base,scope:route.p?'project':'mine',member:'',from:day,to:day,calendar:true})
    const initial=route.day?dateFilter(route.day):base
    const [filter,set]=useState(initial),[active,apply]=useState(initial)
    function choose(day){const range=dateFilter(day);set(range);apply(range)}
    const bind=k=>v=>set({...filter,[k]:v})
    const result=useLoad(()=>embedded?api(active.p?`/projects/${active.p}/events`:'/events',{per_page:5,sort:'desc'}).then(items=>({items})):eventsFor(active,user,prefs),[JSON.stringify(active),embedded,embedded?'':prefs.follow.join()])
    return stack(!embedded&&h(Calendar,{user,server:props.server,p:route.p,go,onSelect:choose,selected:active.calendar?active.from:''}),
      !embedded&&row(pick('活动范围',filter.scope,{all:'全部',related:'与我相关',mine:'我的',follow:'关注项目',project:'指定项目',member:'指定成员'},scope=>set({...filter,scope,p:scope==='project'||scope==='member'?filter.p:''})),['project','member'].includes(filter.scope)&&field('项目 ID',filter.p,bind('p'),'number'),filter.scope==='member'&&field('成员 ID',filter.member,bind('member'),'number'),pick('活动类型',filter.kind,{'':'全部类型',Issue:'Issue',MergeRequest:'MR',Commit:'Commit',Pipeline:'Pipeline'},bind('kind')),h('label',null,'从 ',field('开始日期',filter.from,bind('from'),'date')),h('label',null,'至 ',field('结束日期',filter.to,bind('to'),'date')),btn('筛选',()=>apply({...filter,calendar:false}),'primary'),btn('重置',()=>{set(base);apply(base)})),
      !embedded&&hint(active.calendar&&active.from?`${active.from} · GitLab 事件`:active.calendar?'GitLab 事件':'每个来源最近 100 条事件，每项目 30 条流水线'),loadView(result,r=>stack(warning(r.errors),h('div',{className:'gl-timeline'},r.items.length?r.items.slice(0,embedded?5:undefined).map((x,i)=>h('article',{className:'gl-event',key:i},h('span',{className:'gl-dot gl-'+(x.status==='failed'?'failed':x.push_data?'ready':x.note?'comments':'issues')}),row(x.author&&avatar(x.author,22),h('b',null,x.author?.name||x.author_username||(x.target_type==='Pipeline'?'GitLab CI':'GitLab')),hint(({'pushed to':'推送了提交','commented on':'发表了评论',opened:'新建',closed:'关闭',merged:'合并',accepted:'合并',created:'创建',joined:'加入项目'})[x.action_name]||x.action_name),h('time',{title:time(stamp(x))},shortTime(stamp(x)))),targetLink(go,x),!embedded&&x.note?.body&&hint(plain(x.note.body).slice(0,100)))):hint('暂无匹配的活动')))))
  }
  const types={project:'项目',issue:'Issue',mr:'MR',branch:'分支',commit:'提交',milestone:'里程碑'}
  function parseRef(q,server){
    const match=q.match(/^([^#!\s]*)([#!])(\d+)$/)
    if(match)return {project:match[1],type:match[2]==='#'?'issue':'mr',id:Number(match[3])}
    if(!/^https?:\/\//i.test(q))return null
    const u=new URL(q),base=new URL(server),prefix=base.pathname.replace(/\/$/,'')+'/'
    if(u.origin!==base.origin||!u.pathname.startsWith(prefix))throw Error('此链接不属于当前 GitLab 实例')
    const [path,suffix]=u.pathname.slice(prefix.length).replace(/\/$/,'').split('/-/')
    const project=decodeURIComponent(path)
    if(!suffix)return {project,type:'project'}
    const [section,...tail]=suffix.split('/'),id=decodeURIComponent(tail.join('/'))
    const type={issues:'issue',merge_requests:'mr',tree:'branch',commit:'commit',milestones:'milestone',pipelines:'pipeline'}[section]
    if(!type||!id)throw Error('请粘贴项目、Issue、MR、分支、提交、里程碑或流水线的详情链接')
    return {project,type,id:['branch','commit'].includes(type)?id:Number(tail[0])}
  }
  const hit=(type,p,x)=>({type,p:p?.id||x.project_id,path:p?.path_with_namespace||pathOf(x),id:type==='branch'?x.name:type==='issue'||type==='mr'?x.iid:x.id,label:type==='project'?projectName(x):x.title||x.name||x.ref||x.id})
  async function search({q,type,p},server){
    if(!q)return {items:[]}
    const ref=parseRef(q,server)
    if(ref){
      const {project:name,type:k,id}=ref
      const ps=name?name.includes('/')?[await api(`/projects/${enc(name)}`)]:(await all('/projects',{search:name})).filter(x=>[x.path,x.name].some(n=>n?.toLowerCase()===name.toLowerCase())):p?[await api(`/projects/${p}`)]:null
      if(!ps){
        const xs=await all(k==='issue'?'/issues':'/merge_requests',{scope:'all',iids:[id]})
        return {items:xs.filter(x=>x.iid===id).map(x=>hit(k,null,x))}
      }
      return partial(ps,async x=>{
        if(k==='project')return hit(k,x,x)
        const endpoint={issue:'issues',mr:'merge_requests',milestone:'milestones',branch:'repository/branches',commit:'repository/commits',pipeline:'pipelines'}[k]
        return hit(k,x,await api(`/projects/${x.id}/${endpoint}/${enc(id)}`))
      })
    }
    const tasks=[],base=p?`/projects/${p}`:''
    const wants=k=>!type||type===k
    if(wants('project'))tasks.push({k:'project',run:()=>all('/projects',{search:q})})
    for(const [k,path] of [['issue','issues'],['mr','merge_requests']])if(wants(k))tasks.push({k,run:()=>all(`${base}/${path}`,{scope:'all',search:q})})
    if(['branch','commit','milestone'].some(wants)){
      const ps=p?[await api(base)]:await all('/projects',{membership:true,simple:true})
      for(const x of ps){
        const prefix=`/projects/${x.id}`
        if(wants('milestone'))tasks.push({k:'milestone',x,run:()=>all(prefix+'/milestones',{search:q})})
        if(wants('branch'))tasks.push({k:'branch',x,run:()=>all(prefix+'/repository/branches',{search:q})})
        if(wants('commit'))tasks.push({k:'commit',x,run:async()=>{
          if(/^[0-9a-f]{7,64}$/i.test(q))return [await api(prefix+'/repository/commits/'+q)]
          return all(prefix+'/search',{scope:'commits',search:q})
        }})
      }
    }
    return partial(tasks.map(t=>({...t,id:`${t.x?.path_with_namespace||''} ${types[t.k]}`})),async t=>(await t.run()).map(x=>hit(t.k,t.x,x)))
  }
  function Search({route,server,go}){
    const [text,setText]=useState(route.q||''),[type,setType]=useState(''),[p,setP]=useState(route.p||''),[params,setParams]=useState({q:route.q||'',p,type})
    const result=useLoad(()=>search(params,server),[params,server])
    function render(x){
      const page=({project:'overview',branch:'commits',commit:'commits'})[x.type]||x.type
      const extra=x.type==='branch'?{ref:x.id}:x.type==='commit'?{sha:x.id}:{}
      const prefix=x.type==='issue'?'#'+x.id+' ':x.type==='mr'?'!'+x.id+' ':x.type==='commit'?String(x.id).slice(0,8)+' ':''
      return h('button',{className:'gl-search-result',type:'button',onClick:()=>go(page,{p:x.p,id:x.id,...extra})},badge(types[x.type]||'流水线'),h('span',{className:'gl-person'},h('b',null,prefix+x.label),x.type!=='project'&&hint(x.path)),glyph('next',15))
    }
    return stack(form(()=>setParams({q:text.trim(),type,p}),field('关键词、#156、group/demo!328 或 GitLab 链接',text,setText),pick('搜索类型',type,{'':'所有类型',...types},setType),field('项目 ID（可选）',p,setP,'number')),hint('未指定项目时，分支、提交和里程碑搜索覆盖我参与的项目。项目搜索始终覆盖所有可见项目。'),params.q&&loadView(result,({items,errors})=>stack(warning(errors),hint(`共 ${items.length} 条结果`),list(items,render,'没有匹配的结果'))))
  }
  function Customize({prefs,save}){
    function section(key,labels){
      const arr=prefs[key]
      return list(arr,(id,i)=>{
        function move(step){const next=arr.slice();next.splice(i,1);next.splice(i+step,0,id);save({[key]:next})}
        return row(key==='modules'?h('label',null,h('input',{type:'checkbox',checked:!prefs.hidden.includes(id),onChange:()=>save({hidden:toggle(prefs.hidden,id)})}),labels[id]):labels[id],btn('上移',()=>move(-1),'',i===0),btn('下移',()=>move(1),'',i===arr.length-1))
      })
    }
    return h('details',{className:'gl-custom',onKeyDown:e=>{if(e.key==='Escape'&&e.currentTarget.open){e.stopPropagation();e.currentTarget.open=false;e.currentTarget.querySelector('summary').focus()}}},h('summary',{title:'自定义首页'},glyph('adjust'),'自定义'),stack(btn('采用新版布局，保留隐藏项',()=>save({modules:defaults.modules})),title('显示和排序'),section('modules',modules),title('处理优先级'),section('priority',reasons),btn('恢复默认布局和优先级',()=>save({hidden:[],priority:defaults.priority,modules:defaults.modules}))))
  }
  function HeaderProject({p}){
    const project=useLoad(()=>api(`/projects/${p}`),[p])
    return h('span',null,` · ${project.data?projectName(project.data):'项目 '+p}`)
  }
  function Home(props){
    const [prefs,save]=usePrefs(props),ids=sortedFollow(prefs),requested=props.route?.view
    const view=['personal','management'].includes(requested)?requested:prefs.view,personal=view==='personal'
    useEffect(()=>{props.onView?.(view);if(prefs.view!==view)save({view})},[view,props.server,props.user.id])
    const select=(id,label)=>h('button',{type:'button','aria-pressed':view===id,onClick:()=>requested?props.go('home',{view:id}):save({view:id})},label)
    const project=props.route?.p||ids[0]||prefs.recent[0]
    return h('div',{className:'gl-dashboard'},
      (personal||!props.onView)&&h('div',{className:'gl-heading'},h('div',null,props.onView?h('h1',null,'个人工作台'):h('div',{className:'gl-modes',role:'group','aria-label':'首页视图'},select('personal','个人工作台'),select('management','项目管理')),
        h('small',{className:'muted'},new Date().toLocaleDateString('zh-CN',{month:'long',day:'numeric',weekday:'long'}),project&&h(HeaderProject,{p:project}))),personal&&h(Customize,{prefs,save}),personal&&btn('＋ 新建 Issue',()=>project?props.go('issue',{p:project,id:'new'}):props.go('selectProject',{target:'issue',id:'new'}))),
      personal?h(Personal,{...props,prefs,save,ids}):h(pages.Management,{...props,follow:ids}))
  }
  function Personal(props){
    const {go,prefs,save,ids}=props
    const {data,errors,pending,retry,waits}=useInbox(props,prefs)
    const showProjects=!prefs.hidden.includes('following')||!prefs.hidden.includes('releases')
    const followed=useLoad(()=>showProjects?projectsById(ids):null,[showProjects,ids.join()])
    const stars=useLoad(()=>ids.length&&!prefs.hidden.includes('following')?all('/projects',{starred:true,simple:true}):Promise.resolve([]),[ids.join(),prefs.hidden.includes('following')])
    const releases=useLoad(async()=>{
      if(!followed.data||prefs.hidden.includes('releases'))return {items:[]}
      return partial(followed.data.items,getReleases)
    },[followed.data,prefs.hidden.includes('releases')])
    function render(k){
      if(k==='plan')return h(pages.TodayPlan,props)
      if(k==='resume')return h(pages.ResumeWork,{...props,decisions:data.decisions})
      if(k==='metrics')return stack(warning(errors),h('div',{className:'gl-numbers'},...Object.keys(queues).filter(key=>key!=='comments').map(key=>h('button',{key,'data-kind':key,className:'gl-stat gl-'+key,title:queues[key],onClick:()=>go(key==='todos'?'todos':'work',{kind:key})},h('span',null,glyph(key,17),queues[key]),h('strong',{className:data[key]?.length?'':'zero'},data[key]?.length??'—')))))
      if(k==='priority')return h(Inbox,{go,data,errors,pending,retry,waits,order:prefs.priority})
      if(k==='calendar')return h(Calendar,{user:props.user,server:props.server,go})
      if(k==='activity')return h(Activity,{...props,embedded:true})
      if(!ids.length)return row(hint('暂无关注项目'),btn('浏览项目',()=>go('projects')))
      if(k==='following')return loadView(followed,r=>stack(warning(r.errors),stars.error&&row(hint(stars.error),btn('重新加载收藏',stars.reload)),list(r.items,x=>stack(row(entry(go,'overview',x.id,undefined,projectName(x)),followActions(x,prefs,save),stars.data&&h(Favorite,{x,starred:stars.data.some(y=>x.id===y.id),reload:stars.reload})),h(ProjectStats,{x,go})))))
      return loadView(followed,()=>loadView(releases,r=>stack(warning(r.errors),list(r.items.filter(x=>x.due_date).sort(dueSort).slice(0,8),x=>h(Release,{x,go}),'暂无近期里程碑'))))
    }
    const shown=prefs.modules.filter(k=>!prefs.hidden.includes(k)&&!(k==='releases'&&!ids.length&&!prefs.hidden.includes('following')))
    const section=k=>h('section',{key:k,'aria-label':modules[k],className:'gl-block gl-block-'+k},['activity','following','releases'].includes(k)&&h('div',{className:'gl-section-title'},title(modules[k]),k==='activity'&&btn('查看全部',()=>go('activity'),'link')),render(k))
    const left=shown.filter(k=>['resume','priority'].includes(k)),right=shown.filter(k=>['plan','releases','activity'].includes(k))
    const split=prefs.modules.join()===defaults.modules.join()&&left.length&&right.length
    const sections=split?[h('div',{key:'main',className:'gl-home-columns'},h('div',null,left.map(section)),h('div',null,right.map(section))),...shown.filter(k=>!left.includes(k)&&!right.includes(k)).map(section)]:shown.map(section)
    return stack(h('div',{className:'gl-sections'},...sections),h(pages.Reports,{...props,p:undefined,project:undefined}))
  }
  Object.assign(pages,{home:Home,projects:Projects,overview:Overview,members:Members,activity:Activity,work:Work,todos:Work,search:Search})
})();

;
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

;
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
  const issuePath=i=>i.references?.full||i.references?.relative||`#${i.iid}`;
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
    return h('div',{className:'gl-filter-grid'},row(board&&pick('状态',q.state||'all',update('state'),[['all','全部'],['opened','开放中'],['closed','已关闭']]),
      pick('负责人',q.assignee_id,update('assignee_id'),[['','全部'],['None','未分配'],[props.user.id,'我'],...c.members.filter(u=>u.id!==props.user.id).map(u=>[u.id,person(u)])]),
      pick('里程碑',q.milestone,update('milestone'),[['','全部'],['None','未设置'],...c.milestones.map(m=>[m.title,m.title])]),
      pick('创建人',q.author_id,update('author_id'),[['','全部'],[props.user.id,'我'],...c.members.filter(u=>u.id!==props.user.id).map(u=>[u.id,person(u)])]),
      !board&&pick('排序',q.order_by,update('order_by'),[['updated_at','最近更新'],['created_at','最近创建'],['due_date','截止日期'],['priority','优先级']])),c.errors);
  }
  // Scope applied filters to the navigation entry, not every visit to a project.
  const previousFilters=new WeakMap();
  const boardViews=new WeakMap();
  function searchParams(query){
    const match=/^#(\d+)$/.exec(query.search?.trim()||'');
    return clean(match?{...query,search:undefined,iids:[Number(match[1])]}:query);
  }
  function useFilters(route,initial){
    const [q,set]=useState(previousFilters.get(route)||initial),[query,commit]=useState(q);
    function apply(next){previousFilters.set(route,next);commit(next)}
    function change(value){set({...q,labels:value});apply({...query,labels:value})}
    return {q,set,query,apply,change};
  }
  function Issues(props) {
    const {p,milestone,assignee}=props.route, choices=useChoices(p);
    const defaults={scope:'all',state:'opened',order_by:'updated_at'};
    const {q,set,query,apply,change}=useFilters(props.route,{...defaults,milestone,assignee_id:assignee||props.route.assignee_id,author_id:props.route.author_id,search:props.route.search,labels:props.route.labels,state:props.route.state||defaults.state});
    const list=useFeed(page=>api(root(p)+'/issues',{...searchParams(query),sort:query.order_by==='due_date'?'asc':'desc',page,per_page:30}),[p,query],30);
    React.useEffect?.(()=>{props.onQuery?.({p,...clean(query)})},[p,query,props.onQuery]);
    function filter(next){set(next);apply({...next})}
    const [expanded,expand]=useState(false)
    const count=Object.keys(clean(query)).filter(k=>query[k]!==defaults[k]).length
    const mine=query.assignee_id==props.user.id,author=query.author_id==props.user.id
    return stack(section('is-list-head',h('div',{role:'group','aria-label':'议题状态',className:'is-states'},
      ...[['opened','开放中'],['closed','已关闭'],['all','全部']].map(([value,title])=>h('button',{type:'button',key:value,'aria-pressed':query.state===value,onClick:()=>{set({...q,state:value});apply({...query,state:value})}},title))),
       btn('转到看板',visit(props,'boards',undefined,{...clean(query),assignee:query.assignee_id}),'link')),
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
        section('row is-detail-title',h('h2',null,i.title),pages.PlanButton&&h(pages.PlanButton,{p,id:i.iid,page:'issue',title:i.title,path:i.references?.full})),row(i.author&&avatar(i.author,24),hint(`${person(i.author)} 创建于 ${date(i.created_at)} · 更新于 ${date(i.updated_at)}`)),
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
  const asColumns=lists=>[{key:'open',title:'未分阶段'},...lists.filter(l=>l.label).sort((a,b)=>a.position-b.position).map(l=>({key:`label-${l.id}`,title:l.label.name,label:l.label.name,tag:l.label})),{key:'closed',title:'已关闭'}];
  const stagesOf=(i,mapping=workflow)=>labels(i).filter(t=>mapping.includes(t));
  function boardColumns(lists,mapping,raw){
    const cols=asColumns(lists),known=cols.filter(c=>mapping.includes(c.label)).map(c=>c.label);
    if(raw||!known.length)return cols.map(c=>({...c,raw:true,title:c.key==='open'?'无列标签':c.title}));
    const conflicts={key:'conflict',title:'阶段冲突'};
    return [...cols.filter(c=>c.key!=='closed'&&(!c.label||known.includes(c.label))),conflicts,cols.at(-1)].map(c=>({...c,mapping:known}));
  }
  function inColumn(issue,col,columns){
    if(done(issue))return col.key==='closed';
    if(col.raw&&col.key==='open')return !columns.some(c=>c.label&&labels(issue).includes(c.label));
    if(col.mapping){const stages=stagesOf(issue,col.mapping);return stages.length>1?col.key==='conflict':col.key==='open'?!stages.length:!!col.label&&stages.includes(col.label)}
    if(col.key==='open')return !columns.some(c=>c.label&&labels(issue).includes(c.label)&&(!columns.some(x=>workflow.includes(x.label))||workflow.includes(c.label)));
    return !!col.label&&labels(issue).includes(col.label);
  }
  function transition(i,from,to,columns){
    if(from.key===to.key)return {};
    if(to.key==='closed')return {state_event:'close'};
    if(from.raw||to.raw)return done(i)&&to.key==='open'?{state_event:'reopen'}:{};
    const mapping=from.mapping||workflow;
    if(to.key==='conflict'||from.label&&!mapping.includes(from.label)||to.label&&!mapping.includes(to.label))return {};
    const current=labels(i),stages=stagesOf(i,mapping);
    if(stages.length>1)return done(i)&&to.key==='open'?{state_event:'reopen'}:{};
    const remove=stages.filter(t=>t!==to.label&&(!done(i)||to.label)),add=to.label&&!current.includes(to.label)?[to.label]:[];
    const result={};
    if(done(i))result.state_event='reopen';
    if(remove.length)result.remove_labels=remove.join(',');
    if(add.length)result.add_labels=add.join(',');
    return result;
  }
  function movementPreview(i,from,to,body,dimension){
    const current=labels(i),removed=(body.remove_labels||'').split(',').filter(Boolean),added=(body.add_labels||'').split(',').filter(Boolean);
    const changes=[];
    if(removed.length)changes.push(`移除：${removed.join('、')}`);
    if(added.length)changes.push(`添加：${added.join('、')}`);
    if(body.state_event==='close')changes.push('Issue 将关闭');
    if(body.state_event==='reopen')changes.push('Issue 将重新打开');
    if(body.state_event==='reopen'&&to.key==='open')changes.push(`恢复原标签：${current.join('、')||'无'}，将按保留的标签重新分列`);
    if(dimension==='owner'){
      const source=i.assignees?.find(u=>u.id===from.id);
      if(source)changes.push(`移除负责人：${person(source)}`);
      if(to.id&&!i.assignees?.some(u=>u.id===to.id))changes.push(`添加负责人：${to.title}`);
      if(i.assignees?.some(u=>u.id!==from.id))changes.push(`保留负责人：${i.assignees.filter(u=>u.id!==from.id).map(person).join('、')}`);
      if(!to.id&&i.assignees?.length>1)changes.push('多人转未分配需逐项选择；当前移动已取消');
    }else if(dimension==='milestone')changes.push(`里程碑：${i.milestone?.title||'无'} → ${to.title}`);
    else if(dimension==='due')changes.push('截止日期不变；请在编辑卡片时选择具体日期');
    else{
      if(!removed.length&&!added.length&&body.state_event)changes.push('流程阶段标签保持不变');
      changes.push(`保留分类：${current.filter(t=>!removed.includes(t)).join('、')||'无'}`);
      changes.push(`负责人：${i.assignees?.length?i.assignees.map(person).join('、'):'未分配'}`);
      changes.push(`里程碑：${i.milestone?.title||'无'}`);
      changes.push(`Issue 当前${done(i)?'已关闭':'开放'}${body.state_event==='close'?'，移动后关闭':body.state_event==='reopen'?'，移动后开放':'，状态不变'}`);
    }
    return {changes,confirmLabel:dimension==='flow'?`确认转到${to.title}`:`确认移到${to.title}`};
  }
  const issueSnapshot=i=>JSON.stringify({title:i.title,updated:i.updated_at,state:i.state,labels:labels(i).slice().sort(),assignees:(i.assignees||[]).map(u=>u.id).sort((a,b)=>a-b),milestone:i.milestone?.id||null,due:i.due_date||null});
  const matchesSnapshot=(expected,latest)=>issueSnapshot(expected)===issueSnapshot(latest);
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
    const today=Date.UTC(now.getFullYear(),now.getMonth(),now.getDate());
    const days=(Date.parse(i.due_date||'')-today)/86400000;
    const risk=pages.issueRisk?.(i,{today:now.toLocaleDateString('sv-SE')})||{};
    if(done(i))return {};
    const failed=dev?.mrs?.find(m=>m.state==='opened'&&currentCI(m)?.status==='failed');
    return {late:risk.overdue??days<0,soon:days>=0&&days<=3,free:!i.assignees?.length,blocked:!!risk.blocked,failed,unknown:dev?.ciUnknown||dev?.error&&!dev.mrs||dev?.mrs?.some(m=>m.state==='opened'&&(m.ciUnknown||!currentCI(m)&&m.head_pipeline!==null))};
  }
  const currentCI=m=>pages.mrDecision?pages.mrDecision(m).current:m.sha&&ci(m)?.sha===m.sha?ci(m):null;
  const dimensions=[['flow','流程'],['owner','负责人'],['milestone','里程碑'],['due','截止日期']];
  function dueGroup(value,now=new Date()){
    if(!value)return 'none';
    const start=Date.UTC(now.getFullYear(),now.getMonth(),now.getDate());
    const days=(Date.parse(value)-start)/86400000;
    return days<0?'late':days===0?'today':days<=7?'week':'later';
  }
  function groupedColumns(dimension,items,choices=[]){
    if(dimension==='due')return [['late','已逾期'],['today','今天'],['week','未来 7 天'],['later','更晚'],['none','无截止日期']].map(([key,title])=>({key,title}));
    const known=new Map(choices.map(entity=>[entity.id,entity]));
    for(const i of items)for(const entity of (dimension==='owner'?i.assignees||[]:i.milestone?[i.milestone]:[])){
      known.set(entity.id,entity);
    }
    return [...[...known.values()].map(entity=>({key:`${dimension}-${entity.id}`,id:entity.id,title:entity.title||entity.name||entity.username})).sort((a,b)=>a.title.localeCompare(b.title,'zh-CN')), {key:'none',title:dimension==='owner'?'未分配':'无里程碑'}];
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
  function BoardCard({props,i,col,columns,c,move,drag,save,dev,dimension='flow',onPick,fixed,pending}){
    const [editing,toggle]=useState(false),[d,set]=useState(()=>editorState(i));
    const flags=boardFlags(i,dev),tags=labels(i).filter(l=>l!==col.label);
    const tasks=i.task_completion_status,refs=dev?.mrs||[];
    const excerpt=(i.description||'').replace(/<!--[\s\S]*?-->/g,'').replace(/!\[[^\]]*\]\([^)]*\)/g,'').replace(/[#*`]+/g,'').replace(/\s+/g,' ').trim().slice(0,180);
    const menu=React.useRef(null);
    function close(){toggle(false);menu.current?.focus()}
    const targets=columns.filter(to=>to.key===col.key||Object.keys(groupedMove(i,col,to,dimension,columns)).length);
    const movable=!pending&&!editing&&targets.length>1;
    return h('article',{'aria-busy':!!pending,'data-issue':i.iid,
      className:'is-card',onKeyDown:e=>{if(editing&&e.key==='Escape'){e.stopPropagation();close()}}},
      section('is-card-top',movable&&h('span',{className:'is-grip',title:'拖动到其他列，也可以在更多操作中移动',draggable:true,onDragStart:e=>{
        const card=e.currentTarget.closest('article');drag.current={i,col};e.dataTransfer.setData('text/plain',`#${i.iid}`);e.dataTransfer.effectAllowed='move';e.dataTransfer.setDragImage(card,16,16);
        requestAnimationFrame(()=>{if(drag.current?.i===i)card.classList.add('is-dragging')});
      },onDragEnd:e=>{drag.current=null;e.currentTarget.closest('article')?.classList.remove('is-dragging');e.currentTarget.closest('.is-board')?.querySelectorAll('.is-over').forEach(el=>el.classList.remove('is-over'))}},'⠿'),hint(`#${i.iid}`),i.confidential&&badge('机密','warn'),flags.failed&&badge('构建失败','bad'),flags.unknown&&badge('CI 待核实','warn'),
        i.due_date&&h('span',{className:flags.late?'bad':flags.soon?'warn':'muted'},(flags.late?'逾期 ':flags.soon?'即将到期 ':'截止 ')+i.due_date.slice(5)),
        h('button',{type:'button',ref:menu,className:'is-more','aria-expanded':editing,'aria-label':`议题 #${i.iid} 的更多操作`,title:'开发、移动或快速编辑',onClick:()=>{set(editorState(i));toggle(!editing)}},
          h('svg',{width:18,height:18,viewBox:'0 0 18 18','aria-hidden':true},[3,9,15].map(cx=>h('circle',{key:cx,cx,cy:9,r:1.5,fill:'currentColor'}))))),
      btn(i.title,visit(props,'issue',i.iid),'is-title is-board-title'),
      pending&&h('small',{role:'status'},pending),
      flags.failed&&btn('查看失败任务',()=>{const run=currentCI(flags.failed);props.go('pipeline',{p:run.project_id||flags.failed.project_id||props.route.p,id:run.id})},'link'),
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
         field('标签',d.labels,merge(set,'labels')),dev?.error&&hint('部分开发数据无法加载'),row(btn('保存',async()=>{
           const body=payload(d,i),next=d.labels.split(',').map(x=>x.trim()).filter(Boolean);
           if(fixed?.some(t=>labels(i).includes(t)&&!next.includes(t)))throw Error('不能在看板中移除固定标签，请在议题详情中核对。');
           const preview=[`移除标签：${labels(i).filter(x=>!next.includes(x)).join('、')||'无'}`,`添加标签：${next.filter(x=>!labels(i).includes(x)).join('、')||'无'}`,`保留标签：${labels(i).filter(x=>next.includes(x)).join('、')||'无'}`];
           if(body.assignee_ids)preview.push(`负责人：${names(i)} → ${body.assignee_ids.map(id=>c.members.find(u=>u.id===id)?.name||id).join('、')||'未分配'}`);
           if('due_date' in body)preview.push(`截止日期：${i.due_date||'无'} → ${body.due_date||'无'}`);
           if('milestone_id' in body)preview.push(`里程碑：${i.milestone?.title||'无'} → ${c.milestones.find(m=>m.id===body.milestone_id)?.title||'无'}`);
           if(await save(i,body,`修改 ${issuePath(i)}？`,preview.join('\n')))close()
         },'primary',!!pending||!Object.keys(payload(d,i)).length))));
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
        return {mrs,ciUnknown:!mrs,error:!mrs||!refs,branches:refs?branchNames(i,mrs||[],refs):null};
      });
      cards.set(i.id,data);return data;
    };
  }
  async function checkedSave(path,i,body,request=api){
    if(!matchesSnapshot(i,await request(path)))return 'changed';
    try{await request(path,{},'PUT',body);return 'saved'}catch(error){
      const actual=await request(path).catch(()=>null);
      if(!actual)return 'unknown';
      if(matchesSnapshot(i,actual))throw error;
      const expected=labels(i).filter(x=>!(body.remove_labels||'').split(',').includes(x));
      for(const name of (body.add_labels||'').split(',').filter(Boolean))if(!expected.includes(name))expected.push(name);
      const target={...i,labels:body.labels===undefined?expected:body.labels.split(',').filter(Boolean),
        state:({reopen:'opened',close:'closed'})[body.state_event]||i.state,
        assignees:body.assignee_ids?.map(id=>({id}))||i.assignees,
        milestone:body.milestone_id===undefined?i.milestone:body.milestone_id?{id:body.milestone_id}:null,
        due_date:body.due_date===undefined?i.due_date:body.due_date};
      return matchesSnapshot({...target,updated_at:actual.updated_at},actual)?'saved':'changed';
    }
  }
  function boardCount(n,partial){return partial?(n?`${n}+`:'…'):String(n)}
  function boardFilterCount(query){
    return ['author_id','assignee_id','milestone','state'].filter(key=>query[key]&&query[key]!=='all').length;
  }
  function Boards(props){
    const {p,assignee,milestone}=props.route,base=root(p),drag=React.useRef(null);
    const prior=boardViews.get(props.route)||props.route;
    const [selected,select]=useState(prior.boardId||''),[newName,name]=useState(''),[folded,fold]=useState([]);
    const {q,set,query,apply,change}=useFilters(props.route,{state:props.route.state||'all',author_id:props.route.author_id,search:props.route.search,assignee_id:assignee||props.route.assignee_id,milestone:milestone||props.route.milestone,labels:props.route.labels,order_by:props.route.order_by});
    const c=useChoices(p), boards=useLoad(()=>all(base+'/boards'),[p]);
    const board=boards.data?.find(b=>String(b.id)===String(selected))||boards.data?.[0];
    const lists=useLoad(()=>board?all(`${base}/boards/${board.id}/lists`):Promise.resolve([]),[p,board?.id]);
    const [dimension,chooseDimension]=useState(prior.dimension||'flow'),[raw,toggleRaw]=useState(!!prior.raw);
    const [pending,mark]=useState({}),locks=React.useRef(new Set()),[notices,writeNotices]=useState({});
    const show=notice=>writeNotices(old=>({...old,[notice.i.id]:notice}));
    const [revision,renew]=useState(0),[mappingRevision,remap]=useState(0);
    const mapKey=`board-map:${p}:${board?.id}`;
    const mapping=React.useMemo(()=>typeof pref==='function'?pref(mapKey,[]):[],[mapKey,mappingRevision]);
    const [chosen,choose]=useState([]);
    React.useEffect(()=>{choose(mapping)},[mapping]);
    async function mapStages(){
      if(!await confirmAction('确认本机流程映射？',`${board.name} · ${chosen.join('、')||'不使用阶段'}\n只将所选列作为互斥阶段，不改 GitLab 列和现有议题。`,'保存映射'))return;
      savePref(mapKey,chosen);remap(x=>x+1);toggleRaw(false);
    }
    const issues=useFeed(async page=>{
      if(!board)return [];
      const combined=query.labels==='None'?'None':[...new Set([...labels(board),...(query.labels||'').split(',').filter(Boolean)])].join(',');
      return api(base+'/issues',clean({scope:'all',state:'all',order_by:'relative_position',sort:'asc',milestone:board.milestone?.title,assignee_id:board.assignee?.id,...searchParams(query),labels:combined,page,per_page:30}));
    },[p,board?.id,query],30);
    const visible=React.useMemo(()=>!board?[]:(issues.data||[]).filter(i=>(!board.milestone||board.milestone.id===i.milestone?.id)&&(!board.assignee||i.assignees?.some(u=>u.id===board.assignee.id))&&labels(board).every(t=>labels(i).includes(t))),[issues.data,board]);
    const lookup=React.useMemo(()=>boardData(p),[p,revision]);
    const [development,update]=useState({});
    function reloadChecks(){update({});renew(x=>x+1)}
    if(typeof useSignal==='function')useSignal('refreshData',reloadChecks);
    React.useEffect(()=>{
      let active=true;
      pool(visible.filter(i=>!development[i.id]),async i=>{
        if(!active)return;
        const data=await lookup(i).catch(()=>({error:true}));
        if(active)update(previous=>({...previous,[i.id]:data}));
      });
      return ()=>{active=false};
    },[visible,lookup]);
    async function save(i,body,message=`保存 #${i.iid} 的修改？`,detail='',confirmLabel='确认保存'){
      if(locks.current.has(i.id)||!Object.keys(body).length)return false;
      const path=`${base}/issues/${i.iid}`,status=text=>mark(old=>({...old,[i.id]:text}));
      const unlock=()=>{locks.current.delete(i.id);status('')};
      let uncertain=false;
      locks.current.add(i.id);
      try{
        if(!await confirmAction(message,detail||Object.entries(body).map(([k,v])=>`${k}：${String(v??'清除')}`).join('\n'),confirmLabel))return false;
        status('正在核对并保存…');
        const result=await checkedSave(path,i,body);
        uncertain=result==='unknown';
        if(uncertain){status('结果待核对');show({i,text:'结果待核对，未重发请求。',retry:async()=>{await api(path);unlock();issues.reload();show({i,text:'已重新读取，请核对议题实际状态。'})}});return false}
        issues.reload();show({i,text:result==='saved'?'修改已保存。':'远端记录已变化，请核对后重新确认。'});return result==='saved';
      }catch(error){show({i,text:`未保存：${error.message}`});return false}finally{if(!uncertain)unlock()}
    }
    const move=async(i,from,to)=>{
      const body=groupedMove(i,from,to,dimension,columns);
      if(!Object.keys(body).length)return false;
      if(body.remove_labels&&labels(board).includes(body.remove_labels))throw Error('此阶段也是看板固定标签，请先核对看板范围。');
      const preview=movementPreview(i,from,to,body,dimension);
      const detail=`${props.project?.path_with_namespace||props.project?.name||''} ${issuePath(i)} ${i.title}\n${from.title} → ${to.title}\n${preview.changes.join('\n')}`;
      return save(i,body,`${i.title} · ${issuePath(i)}`,detail,preview.confirmLabel);
    };
    async function setup(){
      if(!await confirmAction(`为${board?`看板「${board.name}」`:'新看板「开发流程」'}创建缺少的标签与列：${workflow.join('、')}？`))return;
      try{const id=await setupBoard(p,board,c.tags,lists.data||[]);savePref(`board-map:${p}:${id}`,workflow);remap(x=>x+1);select(id)}finally{boards.reload();lists.reload()}
    }
    async function create(){
      if(!await confirmAction(`创建看板「${newName.trim()}」？`))return;
      const b=await api(base+'/boards',{},'POST',{name:newName.trim()});select(b.id);boards.reload();name('');
    }
    function column(col,items){
      const draft={labels:[...new Set([...labels(board),col.label,...(query.labels==='None'?[]:(query.labels||'').split(','))].filter(Boolean))],
        assignee_id:(dimension==='owner'?col.id:undefined)||board.assignee?.id||Number(query.assignee_id)||undefined,milestone_id:(dimension==='milestone'?col.id:undefined)||board.milestone?.id||c.milestones.find(m=>m.title===query.milestone)?.id};
      const cards=items.filter(i=>dimension==='flow'?inColumn(i,col,columns):groupedMatch(i,col,dimension));
      const collapsed=folded.includes(col.key);
      return h('section',{key:col.key,className:'is-column'+(collapsed?' is-collapsed':!cards.length?' is-vacant':''),'aria-label':col.title,
        onDragOver:e=>{const src=drag.current;if(src&&Object.keys(groupedMove(src.i,src.col,col,dimension,columns)).length){e.preventDefault();e.currentTarget.classList.add('is-over')}},onDragLeave:e=>{if(!e.currentTarget.contains(e.relatedTarget))e.currentTarget.classList.remove('is-over')},onDrop:e=>{e.preventDefault();e.currentTarget.classList.remove('is-over');const src=drag.current;if(src)move(src.i,src.col,col).catch(err=>notify(err.message))}},
        section('is-column-head',h('button',{className:'is-fold',type:'button','aria-label':`折叠或展开${col.title}`,'aria-expanded':!collapsed,onClick:()=>fold(old=>old.includes(col.key)?old.filter(k=>k!==col.key):[...old,col.key])},glyph('next',15)),col.label?h(pages.Labels,{items:[col.tag],index:c.catalog.index}):h('strong',null,col.title),hint(boardCount(cards.length,partial)),dimension!=='due'&&!['closed','conflict'].includes(col.key)&&h('button',{className:'is-fold',type:'button','aria-label':`在${col.title}新建议题`,onClick:visit(props,'issue','new',{draft})},'＋')),
        !collapsed&&(cards.length?section('is-cards',cards.map(i=>h(BoardCard,{key:i.id,props,i,col,columns,c,move,drag,save,dimension,pending:pending[i.id],dev:development[i.id],fixed:labels(board),onPick:name=>change(pages.toggleLabel(query.labels,name))}))):hint(partial?'已加载的议题中暂无匹配':'暂无议题')));
    }
    const [expanded,expandFilters]=useState(false),[focus,setFocus]=useState(prior.focus||'')
    React.useEffect(()=>{const view={boardId:board?.id,dimension,focus,raw};boardViews.set(props.route,view);props.onQuery?.({p,...clean(query),...view})},[p,query,dimension,board?.id,focus,raw,props.onQuery]);
    const lenses={late:'已逾期',soon:'3 天内到期',free:'未分配',blocked:'受阻',failed:'构建失败',unknown:'CI 待核实'}
    const groups={late:[],soon:[],free:[],blocked:[],failed:[],unknown:[]}
    for(const i of visible){const flags=boardFlags(i,development[i.id]);for(const key of Object.keys(groups))if(flags[key])groups[key].push(i)}
    const checking=visible.some(i=>i.state!=='closed'&&!development[i.id]);
    const shown=focus?groups[focus]:visible
    const columns=dimension==='flow'?boardColumns(lists.data||[],mapping,raw):groupedColumns(dimension,visible,dimension==='owner'?c.members:c.milestones);
    const incomplete=key=>issues.hasMore||checking&&['failed','unknown'].includes(key);
    const partial=incomplete(focus);
    const [settings,configure]=useState(false),mine=String(query.assignee_id)===String(props.user.id),count=boardFilterCount(query);
    function filter(next){set(next);apply({...next});expandFilters(false)}
    return loadView(boards,bs=>section('stack is-workspace',
      section('row is-board-head',h('h1',null,'Issue 看板'),board&&h('select',{'aria-label':'切换看板',value:board.id,onChange:e=>{select(e.target.value);fold([])}},bs.map(b=>h('option',{key:b.id,value:b.id},b.name))),
        board&&h('div',{className:'is-dimensions',role:'group','aria-label':'看板分组'},dimensions.map(([key,title])=>h('button',{type:'button',key,'aria-pressed':dimension===key,onClick:()=>{drag.current=null;fold([]);chooseDimension(key)}},title))),
        board&&section('row is-board-actions',h('button',{type:'button','aria-expanded':settings,className:settings?'gl-selected':'is-subtle',onClick:()=>configure(!settings)},'看板设置'),btn('新建 Issue',visit(props,'issue','new',{draft:{labels:labels(board),milestone_id:board.milestone?.id,assignee_id:board.assignee?.id}}),'primary'))),
      Object.values(notices).filter(Boolean).map(notice=>h('div',{className:'row',key:notice.i.id},h('span',{role:'status'},`#${notice.i.iid} · ${notice.text}`),notice.retry&&btn('重新核对',notice.retry),btn('查看去向',visit(props,'issue',notice.i.iid),'link'),!notice.retry&&btn('收起',()=>writeNotices(old=>({...old,[notice.i.id]:null})),'link'))),
      board&&section('row is-toolbar',
        h('form',{className:'is-board-search',role:'search',onSubmit:e=>{e.preventDefault();filter({...query,search:q.search?.trim()})}},h('input',{type:'search','aria-label':'搜索看板',placeholder:'标题、描述或 #编号',value:q.search||'',onChange:e=>set({...q,search:e.target.value})}),h('button',{type:'submit','aria-label':'搜索',title:'搜索'},glyph('search',17))),
        h('button',{type:'button','aria-pressed':mine,onClick:()=>filter({...query,assignee_id:mine?'':props.user.id}),className:mine?'gl-selected':''},'我的议题'),
        h('button',{type:'button','aria-expanded':expanded,onClick:()=>expandFilters(!expanded),className:expanded?'gl-selected':''},count?`筛选 · ${count}`:'筛选'),
        h(pages.LabelFilter,{catalog:c.catalog,value:query.labels,change,fixed:labels(board)}),
        board.milestone&&hint('固定版本：'+board.milestone.title),board.assignee&&hint('固定负责人：'+person(board.assignee)),
        !!(count||query.search||query.labels||focus)&&btn('清空筛选',()=>{setFocus('');filter({})},'link')),
      (!bs.length||settings)&&section('is-settings',row(field('新看板名称',newName,name),btn('创建看板',create,'',!newName.trim())),(!bs.length||!lists.data?.length)&&row(hint('开发流程模板包含待办、开发、评审和测试四列。'),btn('应用开发流程模板',setup,'',!!lists.loading||!!lists.error))),
      board&&settings&&dimension==='flow'&&row(columns[0].raw?hint('原始标签列不互斥，可在卡片的更多操作中编辑标签。'):hint('仅替换已确认的阶段，保留其他分类。'),mapping.length?btn(raw?'按流程':'原始标签列',()=>toggleRaw(!raw),'link'):hint('选择互斥的阶段标签并确认流程映射。')),
      board&&settings&&lists.data&&row(...lists.data.filter(l=>l.label&&!l.label.name.includes(',')).map(({label:{name}})=>h('label',{key:name},h('input',{type:'checkbox',checked:chosen.includes(name),onChange:()=>choose(chosen.includes(name)?chosen.filter(s=>s!==name):[...chosen,name])}),name)),btn('确认流程映射',mapStages)),
      board&&expanded&&section('gl-filters stack',filters(props,c,q,set,true),row(btn('应用筛选',()=>filter(q),'primary'),btn('取消',()=>{set(query);expandFilters(false)}))),
      board&&loadView(dimension==='flow'?lists:{data:[]},ls=>stack(ls.some(l=>!l.label)&&hint('仅显示 Open、标签列和 Closed'),loadView(issues,()=>stack(section('is-focus',...[['','全部'],...Object.entries(lenses)].map(([key,text])=>h('button',{key,type:'button','aria-pressed':key===focus,onClick:()=>setFocus(key===focus?'':key)},text,h('span',null,boardCount((key?groups[key]:visible).length,incomplete(key))))),dimension==='flow'&&btn(columns[0].raw?'原始标签列':'已映射流程',()=>configure(true),'link is-mode')),
        dimension==='due'&&hint('在卡片的更多操作中设置具体截止日期。'),
        (focus==='failed'||focus==='unknown')&&checking&&hint('正在核对开放 MR 的构建状态…'),
        groups.unknown.length>0&&row(hint(`已确认失败 ${groups.failed.length} · 未核实 ${groups.unknown.length}`),btn('查看未核实',()=>setFocus('unknown'),'link'),btn('重新核对',reloadChecks)),
        focus&&!shown.length&&!issues.hasMore&&!(['failed','unknown'].includes(focus)&&(checking||groups.unknown.length))?hint('当前范围没有符合条件的开放议题'):section('is-board',columns.filter(col=>(!focus||col.key!=='closed')&&(col.key!=='conflict'||shown.some(i=>inColumn(i,col,columns)))).map(col=>column(col,shown))),h(FeedEnd,{feed:issues})))))));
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
      const risk=pages.issueRisk?.(i,{today:now,milestone:m});
      if(risk?.overdue??(i.due_date&&i.due_date<now))late.push(i);
      if(risk?.blocked??(i.blocking_issues_count>0||labels(i).some(t=>/(^|::)(blocked|阻塞|受阻)$/i.test(t))))blocked.push(i);
    }
    const start=Date.parse(m.start_date),end=Date.parse(m.due_date)+86400000;
    const elapsed=end>start?Math.max(0,Math.min(100,Math.round((Date.parse(now)-start)/(end-start)*100))):null;
    return {total:items.length,closed,completion:items.length?Math.round(100*closed/items.length):0,elapsed,late,blocked,milestoneOverdue:!!m.due_date&&m.due_date<now&&items.some(i=>!done(i)),people:[...people.values()],stages:[...stages]};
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
    const result=useLoad(()=>api(path),[path]),items=useLoad(()=>all(path+'/issues').then(rows=>[...new Map(rows.map(x=>[x.iid,x])).values()]),[path]);
    const requests=useLoad(async()=>mrInfo(p,await all(path+'/merge_requests')),[path]);
    const verification=useLoad(()=>items.data?pages.loadVerification(items.data,p):Promise.resolve({verified:new Set(),unknown:new Set()}),[items.data,p]);
    const [editing,edit]=useState(false),[iid,choose]=useState('');
    async function assign(i,remove=false){
      const item=remove?i:await api(`${root(p)}/issues/${Number(iid)}`);
      if(!await confirmAction(`将 #${item.iid} ${item.title} ${remove?'移出':item.milestone?'从「'+item.milestone.title+'」移至':'加入'}此里程碑？`))return;
      await api(`${root(p)}/issues/${item.iid}`,{},'PUT',{milestone_id:remove?0:Number(id)});choose('');items.reload();
    }
    return loadView(result,m=>{
      const action=done(m)?'重新打开':'关闭里程碑';
      async function toggle(){
        const remaining=async()=>[...new Set((await all(path+'/issues')).filter(i=>!done(i)).map(i=>`#${i.iid} ${i.title}`))].sort();
        const open=done(m)?[]:await remaining();
        if(!await confirmAction(`${action}「${m.title}」？`,done(m)?'重新启用该版本。':`仍有 ${open.length} 条议题开放。关闭版本不会替你关闭议题。\n${open.join('\n')}`,open.length?'保留开放项并关闭版本':action))return;
        if(!done(m)&&JSON.stringify(open)!==JSON.stringify(await remaining())){items.reload();throw Error('未完清单已变化，请重新核对。')}
        await api(path,{},'PUT',{state_event:done(m)?'activate':'close'});result.reload();
      }
      if(editing)return h(MilestoneForm,{props,m,cancel:saved=>{edit(false);if(saved)result.reload()}});
      return section('stack is-detail',row(btn('里程碑列表',visit(props,'milestones'),'link'),badge(done(m)?'已关闭':'进行中')),h('h2',null,m.title),hint(period(m)),
        row(btn('编辑',()=>edit(true)),btn(action,toggle),btn('里程碑看板',visit(props,'boards',undefined,{milestone:m.title}))),m.description&&md(m.description,props.project),
        loadView(items,issues=>{
          const s=stats(m,issues),failed=(requests.data||[]).filter(x=>x.state==='opened'&&currentCI(x)?.status==='failed');
          const verified=verification.data?.verified||new Set(),unknown=verification.data?.unknown||new Set();
          const ask=prompt=>props.ask(prompt,{milestone:m,issues,statistics:s,merge_requests:requests.data||[],failed,ci_error:requests.error});
          const progress=(label,n)=>section('is-progress',hint(label),h('progress',{max:100,value:n,'aria-label':label}),`${n}%`);
          return stack(!s.total?hint('尚未排入议题'):items.error||items.loading?hint('正在核实版本范围'):progress(`已关闭 ${s.closed}/${s.total}`,s.completion),s.elapsed!==null?progress('时间进度',s.elapsed):hint('设置起止日期后显示时间进度'),
            verification.loading?hint('正在核对关联…'):verification.error?noteError(verification):hint(`${s.total-s.closed} 条开放，其中 ${verified.size} 条已合并待验证`),
            row(btn('AI 总结进展',()=>ask('总结里程碑进度、阶段分布、成员负载与 CI 风险。')),btn('AI 分析延期风险',()=>ask('对照时间和完成率，分析逾期、阻塞与延期风险并给出下一步安排。'))),
            h('h3',null,'阶段与风险'),row(...s.stages.map(([key,n])=>badge(`${key} ${n}`)),badge(`议题逾期 ${s.late.length}`,s.late.length?'bad':''),s.milestoneOverdue&&badge('里程碑已逾期且仍有开放项','warn'),badge(`阻塞 ${s.blocked.length}`,s.blocked.length?'warn':'')),
            h('h3',null,'成员分布（已关闭 / 总数）'),row(...s.people.map(g=>btn(`${person(g.user)} ${g.closed}/${g.total}`,visit(props,'boards',undefined,{milestone:m.title,assignee:g.user?.id||'None'}),'link'))),
            h('h3',null,'合并请求与流水线'),loadView(requests,mrs=>stack(hint(`关联 ${mrs.length} · CI 失败 ${failed.length}`),mrs.map(x=>mrRow(props,x)))),
            h('h3',null,'议题'),row(field('议题编号',iid,choose,'number',{min:1}),btn('加入里程碑',()=>assign(null),'',!/^\d+$/.test(iid)||!Number(iid)),btn('新建议题',visit(props,'issue','new',{draft:{milestone_id:m.id}})),btn(`查看 ${issues.filter(i=>!done(i)).length} 条开放议题`,()=>props.go('issues',{p,state:'opened',milestone:m.title}),'link',!issues.some(i=>!done(i)))),
             unknown.size>0&&hint(`${unknown.size} 条关联数据待核实`),
             issues.map(i=>h('section',{key:i.id},issueRow(props,i,catalog.index,labels=>props.go('issues',{p,state:'all',labels,milestone:m.title})),row(verified.has(i.iid)&&badge('合并待验证','warn'),s.late.includes(i)&&badge('议题逾期','bad'),s.milestoneOverdue&&!i.due_date&&badge('里程碑逾期','warn'),s.blocked.includes(i)&&badge('阻塞','warn'),btn('移出里程碑',()=>assign(i,true),'link')))));
        }));
    });
  }
  pages.milestones=Milestones;
  pages.milestone=Milestone;
})();

;
;(()=>{
 const state=React.useState, row=(...kids)=>h('div',{className:'row'},...kids), stack=(...kids)=>h('div',{className:'stack'},...kids)
 const muted=text=>h('span',{className:'muted'},text)
 const field=(label,value,set,placeholder='')=>h('label',{className:'stack'},label,h('input',{value,placeholder,onChange:e=>set(e.target.value)}))
 const choose=(label,value,set,options)=>h('label',{className:'stack'},label,h('select',{value,onChange:e=>set(e.target.value)},options.map(([v,t])=>h('option',{key:v,value:v},t))))
 const tick=(label,checked,set)=>h('label',null,h('input',{type:'checkbox',checked,onChange:e=>set(e.target.checked)}),' ',label)
 const branches=p=>`/projects/${p}/repository/branches`
 const title=t=>h('h2',null,t)
 const box=(name,...children)=>h('div',{className:'dv-'+name},...children)
 const controls=(...children)=>box('controls',...children)
 const author=c=>c.author||c.author_name?avatar(c.author||{name:c.author_name},22):null
 const meta=c=>box('meta',author(c),c.author?.name||c.author_name,c.short_id&&h('code',null,c.short_id),c.committed_date&&h('time',{dateTime:c.committed_date,title:new Date(c.committed_date).toLocaleString()},new Date(c.committed_date).toLocaleDateString()))
 const more=(label,...children)=>h('details',{className:'dv-more',onKeyDown:e=>{if(e.key==='Escape'&&e.currentTarget.open){e.stopPropagation();e.currentTarget.open=false;e.currentTarget.firstElementChild.focus()}}},h('summary',null,label),row(...children))
 const identity=()=>typeof authSessionId==='undefined'?null:authSessionId
 const ensure=owner=>{if(identity()!==owner)throw Error('登录状态已变化，请重新打开工作记录')}
 const readOnly=()=>typeof readOnlyAccount!=='undefined'&&readOnlyAccount
 const ui=()=>ctx.get('uiWorkspace')
 const cleanPath=value=>value.trim().replace(/^"(.*)"$/,'$1')
 const restart='当前 GitLab 工作台后端未加载目录选择功能。请保存工作，完全退出 DSH NEXT（包括托盘）后重新打开，仅刷新页面不会更新后端。'
 async function pickFolder(service,initial,accept){
   let value
   try{value=await service.pickDirectory()}
   catch(error){
     if(error?.name==='AbortError')return
     const info=await rpc('system.ping',{capabilities:true})
     if(!info?.folderPicker)throw Error(restart)
     try{value=await rpc('dev.pickFolder',{initial:cleanPath(initial)})}
     catch(e){throw e.message==='无效操作'?Error(restart):e}
   }
   if(value)accept(value)
 }
 const resumeWork=(go,{p,id,branch,sessionId})=>go('develop',{p,id,branch:id?undefined:branch,sourceSession:sessionId})
 async function openWork({p,id,branch,sessionId,path,mr}) {
   const rows=await rpc('dev.links',{p,id,branch,sessionId,path,mr})
   if(!rows.some(r=>r.sessionId===sessionId&&r.branch===branch&&r.path===path&&r.id===id&&r.mr===mr))throw Error('关联已变化，请重新核对')
   if(await ui().openSession(sessionId)===false)throw Error('会话无法打开，请重新绑定')
 }
 async function openMRs({p,branch,base}){
   const rows=await all(`/projects/${p}/merge_requests`,{state:'opened',source_branch:branch,target_branch:base,scope:'all'})
   return rows.filter(m=>m.state==='opened'&&m.source_branch===branch&&m.target_branch===base&&+m.source_project_id===+p&&+m.target_project_id===+p)
 }
 async function draft(go,link,issue){
   const {p,id,branch,base,sessionId}=link
   const matches=await openMRs(link)
   if(matches.length===1)return go('mr',{p,id:matches[0].iid})
   if(matches.length>1)return go('mrs',{p,source_branch:branch,target_branch:base})
   return go('mr',{p,id:'new',issueId:id,sessionId,draft:{source_branch:branch,target_branch:base,title:issue?.title||branch,description:id?`#${id}`:''}})
 }
 const denied=e=>/\b(?:401|403)\b|权限|无权|禁止|forbidden|unauthorized|denied/i.test(e.message)
 const problem=e=>e.message==='无效操作'?'插件前后端版本不一致，请保存工作并完全退出 DSH NEXT 后重新打开。':e.message
 async function completeIssue(action,retry=false){
   const {p,id,userId,label}=action,path=`/projects/${p}/issues/${id}`,owner=identity()
   const done=i=>label?i.labels?.includes(label):i.assignees?.some(u=>u.id===userId)
   try{
     const issue=await api(path)
     if(done(issue))return null
     if(!label&&!Array.isArray(issue.assignees))throw Error('无法核对当前负责人')
     const body=label?{add_labels:label}:{assignee_ids:[...issue.assignees.map(u=>u.id),userId]}
     if(retry&&!await confirmAction(`项目 ${p} #${id} · ${label?`添加标签 ${label}`:'指派给我'}，保留其他负责人和标签。`,'',`只重试${action.name}`))return action
     ensure(owner)
     if(retry&&!label){
       const latest=await api(path)
       if(done(latest))return null
       if(!Array.isArray(latest.assignees))throw Error('无法核对当前负责人')
       body.assignee_ids=[...latest.assignees.map(u=>u.id),userId]
     }
     const result=await api(path,{},'PUT',body)
     if(done(result))return null
     throw Error('GitLab 未确认变更')
   }catch(e){
     ensure(owner)
     if(!denied(e))try{if(done(await api(path)))return null}catch(readError){if(denied(readError))e=readError}
     return {...action,reason:problem(e),blocked:denied(e)||/\b(?:400|404|422)\b/.test(e.message)}
   }
 }
 function FollowUp({actions,go,onChange}){
   return actions.map(a=>h('div',{className:'dv-follow',key:a.name,role:'status'},
     `${a.name}未完成：${a.reason}。`,a.blocked?btn(`查看${a.name}要求`,()=>go('issue',{p:a.p,id:a.id}),'link'):
     btn(`只重试${a.name}`,async()=>{const next=await completeIssue(a,true);onChange(a,next)},'link'),a.blocked&&muted('请联系项目维护者核对编辑权限和项目规则。')))
 }
 function Branches({route:{p,create:creating,issue,ref},project,go}) {
   const [kind,setKind]=state(''),[search,setSearch]=state(''),[name,setName]=state(issue?`${issue}-`:''),[base,setBase]=state(ref||project.default_branch||'')
   const [created,setCreated]=state(null)
   const list=useLoad(()=>all(branches(p)),[p]),links=useLoad(()=>rpc('dev.links',{p}),[p])
   const create=async()=>{
     if(!await confirmAction(`从 ${base} 创建远程分支 ${name}？`))return
     await api(branches(p),{},'POST',{branch:name.trim(),ref:base});setCreated({branch:name.trim(),base,p,id:issue});setName('');setSearch('');setKind('');list.reload()
   }
   return stack(creating&&!created&&h('form',{className:'gl-branch-form stack',onSubmit:e=>e.preventDefault()},title(issue?`为 #${issue} 创建分支`:'创建远程分支'),row(h('label',{className:'stack'},'新分支名',h('input',{autoFocus:true,value:name,placeholder:'feature/…',onChange:e=>setName(e.target.value)})),field('基础分支或提交',base,setBase),btn('创建分支',create,'primary',!base||!name.trim()||name.trim()===`${issue}-`),btn('取消',()=>go('branches',{p})))),
    creating&&!created&&row(btn('绑定目录并创建分支',()=>go('develop',{p,id:issue,newBranch:name.trim(),base}),'link',!base||!name.trim()||name.trim()===`${issue}-`)),
    created&&row(badge('已创建 '+created.branch,'good'),btn('检出并开发',()=>go('develop',{p,id:issue,branch:created.branch}),'primary'),btn('发起 MR',()=>draft(go,created))),
    controls(h('input',{type:'search','aria-label':'搜索分支',placeholder:'分支、提交人、说明或 SHA',value:search,onChange:e=>setSearch(e.target.value)}),
     h('select',{'aria-label':'分支范围',value:kind,onChange:e=>setKind(e.target.value)},Object.entries({'':'全部分支',open:'未合并',merged:'已合并',protected:'受保护',free:'未保护',linked:'关联会话'}).map(([k,v])=>h('option',{key:k,value:k},v))),
     (kind||search)&&btn('重置',()=>{setSearch('');setKind('')},'link'),btn('开始开发',()=>go('develop',{p}),creating||created?'':'primary')),
    links.error&&muted(links.error),loadView(list,items=>{
     const words=search.trim().toLowerCase().split(/\s+/)
     if(kind==='linked'&&links.loading)return muted('正在读取关联会话…')
     const sessions=new Map()
     for(const l of links.data||[]){if(!sessions.has(l.branch))sessions.set(l.branch,new Set());sessions.get(l.branch).add(l.sessionId)}
     const filtered=items.filter(b=>{
       if(kind&&!({open:!b.default&&!b.merged,merged:b.merged,protected:b.protected,free:!b.protected,linked:sessions.has(b.name)})[kind])return false
       const text=[b.name,b.commit?.author_name,b.commit?.author?.name,b.commit?.title,b.commit?.id,b.commit?.short_id].join(' ').toLowerCase()
       return words.every(w=>text.includes(w))
     })
     if(!filtered.length)return muted(items.length?'没有匹配的分支，试试重置筛选':'仓库暂无分支')
     return box('list',muted(`显示 ${filtered.length} / ${items.length} 个分支`),filtered.map(b=>h('section',{className:'dv-branch',key:b.name},
       box('info',row(btn(b.name,()=>go('commits',{p,ref:b.name}),'link dv-name'),b.default&&badge('默认','good'),b.protected&&badge('受保护'),b.merged&&badge('已合并')),
         b.commit&&row(meta(b.commit),h('span',{className:'dv-description',title:b.commit.title},b.commit.title))),
       row(btn(sessions.has(b.name)?`${sessions.get(b.name).size} 个会话`:'检出与开发',()=>go('develop',{p,branch:b.name}),'link'),!b.default&&more('更多',btn('创建 MR',()=>draft(go,{p,branch:b.name,base:project.default_branch})),
       !b.default&&!b.protected&&btn('删除分支',async()=>{
         if(await confirmAction(`删除远程分支 ${b.name}？${b.merged?'':'该分支尚未合并。'}本地分支和会话保留。`)){
           await api(`${branches(p)}/${enc(b.name)}`,{},'DELETE');list.reload()
         }
       },'danger'))))))
    }))
 }
 function CommitDetail({route:{p,ref,sha,path='',historyPage=1},project,go,ask}) {
   const branch=ref||project.default_branch||'',root=`/projects/${p}/repository/commits/${enc(sha)}`
   const result=useLoad(()=>Promise.all([api(root),all(root+'/diff')]),[root])
   return stack(btn('返回提交列表',()=>go('commits',{p,ref:branch,path,historyPage}),'link dv-back'),loadView(result,([c,diffs])=>stack(
    title(c.title),row(meta(c),more('完整 SHA',h('code',null,c.id))),
    c.message?.trim()!==c.title&&box('body',c.message?.startsWith(c.title)?c.message.slice(c.title.length).trim():c.message),
    box('stats',`${diffs.length} 个文件`,h('span',{className:'good'},`+${c.stats?.additions??'—'}`),h('span',{className:'bad'},`−${c.stats?.deletions??'—'}`),btn('AI 解读变更',()=>ask('解释本次提交的变更和风险',{p,sha,ref:branch,commit:c,diffs}),'primary')),
    box('list',diffs.map((d,i)=>h('details',{key:i,open:i===0,className:'dv-diff'},h('summary',null,d.renamed_file?`${d.old_path} → ${d.new_path}`:d.new_path),h('pre',{className:'scroll',tabIndex:0},d.diff||'二进制文件或差异超出 GitLab 返回限制')))))))
 }
 function Commits(props){return h(props.route.sha?CommitDetail:History,props)}
 function History({route:{p,ref,path='',historyPage=1},project,go}){
   const [branch,setBranch]=state(ref||project.default_branch||''),[initial,setInitial]=state(historyPage)
   const [filter,setFilter]=state(path),[query,setQuery]=state(path)
   const result=useFeed(page=>api(`/projects/${p}/repository/commits`,{ref_name:branch,page,per_page:30,...(query?{path:query}:{})}),[p,branch,query],30,initial)
   const refs=useLoad(()=>all(branches(p)),[p])
   const choices=[...new Set([branch,...(refs.data||[]).map(b=>b.name)])]
   return stack(h('h2',{className:'dv-title'},'提交'),h('form',{className:'dv-history',role:'search',onSubmit:e=>{e.preventDefault();setQuery(filter);setInitial(1)}},
    h('select',{'aria-label':'分支',value:branch,onChange:e=>{setBranch(e.target.value);setInitial(1)}},choices.map(n=>h('option',{key:n,value:n},n||'默认分支'))),
    h('input',{type:'search','aria-label':'文件路径',placeholder:'文件路径',value:filter,onChange:e=>setFilter(e.target.value)}),h('button',{type:'submit'},'筛选'),
    query&&btn('清除',()=>{setQuery('');setFilter('');setInitial(1)},'link')),refs.error&&muted(refs.error),
    loadView(result,rows=>stack(box('list',rows.map((c,i)=>h('div',{key:c.id,className:'dv-commit'},btn(c.title,()=>go('commits',{p,ref:branch,path:query,historyPage:initial+Math.floor(i/30),sha:c.id}),'link dv-name'),meta(c)))),!rows.length&&muted(query?'此路径暂无提交':'暂无提交'),h(FeedEnd,{feed:result}))))
 }
 function Local({link}) {
   const [message,setMessage]=state(link.id?`Refs #${link.id} `:''),[stage,setStage]=state(false)
   const result=useLoad(()=>rpc('dev.status',link),[link.path,link.branch])
   return box('local',row(h('code',null,link.path),btn('刷新状态',result.reload,'link')),loadView(result,s=>{
     const args={...link,head:s.head,status:s.status}
     if(s.branch!==link.branch)return row(muted(`当前分支 ${s.branch||'HEAD 已分离'}`),btn('切换分支',async()=>{
       if(await confirmAction(`在 ${link.path} 检出 ${link.branch}？`)){await rpc('dev.checkout',link);result.reload()}
     }))
     return stack(row(!s.status&&muted('工作区干净'),h('code',null,s.head.slice(0,10)),btn('推送',async()=>{
       if(await confirmAction(`将 ${s.head} 推送到 origin/${s.branch}？不包含未提交的更改。`)){
         await rpc('dev.push',args);notify('推送成功');result.reload()
       }
     })),s.status?stack(h('pre',{className:'scroll'},s.status),field('提交说明',message,setMessage),row(tick('暂存全部更改，包括新文件',stage,setStage),btn(stage?'提交全部更改':'提交已暂存更改',async()=>{
       if(await confirmAction(`在 ${s.branch} 提交${stage?'全部更改（含新文件）':'已暂存更改'}？\n${message}\n${s.status}`)){
         await rpc('dev.commit',{...args,message,all:stage});result.reload();setMessage('');setStage(false)
       }
      },'primary',!message.trim()))):null)
   }))
 }
 function WorkRow({link,go,issue,refs,single,edit,reload}){
   const [error,setError]=state('')
   const mrs=useLoad(()=>openMRs(link),[link.p,link.branch,link.base])
   const {p,id,branch,sessionId,mr,path}=link
   const ref=refs?.find(b=>b.name===branch)
   const recent=ref?.commit?.committed_date||link.updatedAt
   async function resume(){
     try{setError('');await openWork(link)}catch(e){setError(`${problem(e)}。可重新绑定，保留原 Issue 和 MR。`)}
   }
   return h('section',{className:'dv-session'},
     box('sessionhead',row(h('strong',null,branch),id&&btn('#'+id,()=>go('issue',{p,id}),'link'),mr&&!mrs.data?.some(m=>m.iid===mr)&&btn('!'+mr,()=>go('mr',{p,id:mr}),'link')),
       row(btn('继续会话',resume,single?'primary':''),btn('重新绑定',edit,'link'),more('更多',btn('查看提交',()=>go('commits',{p,ref:branch})),btn('解除关联',async()=>{if(await confirmAction(`移除 ${branch} 和会话 ${sessionId} 的本机关联？保留分支、会话和本地仓库。`,'','解除关联')){await rpc('dev.unlink',link);reload()}},'danger')))),
     muted(`会话 ${sessionId} · ${recent?`${ref?.commit?.committed_date?'最近提交':'关联于'} ${new Date(recent).toLocaleString()}`:'最近活动待核实'}`),
     refs&&!ref&&h('div',{className:'warn'},'未找到远程分支，请核对权限或重新绑定。'),
     error&&h('div',{role:'alert',className:'error'},error),
     mrs.error&&muted('开放 MR 待核实，请重试查询。'),
     loadView(mrs,items=>items.length?row(...items.map(m=>btn(`查看 !${m.iid}`,()=>go('mr',{p,id:m.iid}),'link'))):btn('创建 MR',async()=>{try{await draft(go,link,issue)}catch(e){setError(`开放 MR 待核实：${problem(e)}`);mrs.reload()}},'link')),
     path?h(Local,{link}):muted('未关联本地仓库'))
 }
 function Develop(props){
   const {route:{p,id,branch:initial,sourceSession},project,go,server}=props
   const result=useLoad(()=>Promise.all([id?api(`/projects/${p}/issues/${id}`):null,all(branches(p))]),[p,id])
   const links=useLoad(()=>rpc('dev.links',{p,id,branch:id?undefined:initial}),[p,id,initial])
   const [editing,setEditing]=state(null),[notice,setNotice]=state('')
   const pendingKey=`dev-follow:${p}:${id||'-'}`
   const [pending,setPending]=state(()=>pref(pendingKey,[]))
   function update(actions){setPending(actions);savePref(pendingKey,actions.length?actions:null)}
   function finish(actions,summary){
     update(actions);setNotice(summary);setEditing(null);links.reload();result.reload()
   }
   return box('develop',title(id?`开发 Issue #${id}`:'分支开发'),muted([server,project.path_with_namespace].filter(Boolean).join(' · ')),
     notice&&h('div',{role:'status'},notice),pending.length>0&&h(FollowUp,{actions:pending,go,onChange:(a,next)=>{
       update(pending.flatMap(x=>x===a?next?[next]:[]:[x]));if(!next)setNotice(`${a.name}已核实完成。`)
     }}),links.error&&muted('无法核对已有会话，请先重试。'),
     loadView(links,rows=>{
       const setup=!rows.length||editing
       return stack(rows.length>0&&box('sessions',h('h3',null,rows.length===1?'继续上次工作':'选择要继续的工作'),
         rows.map(link=>h(WorkRow,{key:JSON.stringify([link.sessionId,link.branch,link.id,link.mr,link.path]),link,go,issue:result.data?.[0],refs:result.data?.[1],single:rows.length===1&&!setup,edit:()=>setEditing(link),reload:links.reload})),
         !setup&&more('更多操作',btn('另起分支',()=>setEditing({})))),
         editing&&btn('取消，返回已有会话',()=>setEditing(null),'link'),
         (setup||result.error)&&loadView(result,([issue,refs])=>setup&&h(Setup,{...props,key:JSON.stringify(editing),sessionId:sourceSession||props.sessionId,previous:editing?.sessionId?editing:null,another:!!editing&&!editing.sessionId,issue,refs,finish})))
     }))
 }
 function Setup({route:{p,id:routeId,branch:routeBranch,newBranch,base:startBase},project,go,user,sessionId,ask,issue,refs,previous,another,finish,server}) {
   const id=previous?.id||routeId,initial=another?null:previous?.branch||routeBranch
   const [base,setBase]=state(previous?.base||startBase||project.default_branch||''),[existing,setExisting]=state(!!initial),[name,setName]=state(newBranch||(id?`${id}-feature`:'')),[ref,setRef]=state(initial||base)
   const [mode,setMode]=state(previous&&!previous.path?'none':'local'),[path,setPath]=state(previous?.path||''),[assign,setAssign]=state(!!id&&!previous&&!readOnly()),[label,setLabel]=state(''),[reuse,setReuse]=state(false)
   const [original,setOriginal]=state(!!previous),[busy,setBusy]=state(false),[partial,setPartial]=state(null),[candidate,setCandidate]=state(null)
    const [issueId,setIssueId]=state(id||''),[step,setStep]=state(''),[remoteOnly,setRemoteOnly]=state(false)
    const [picking,setPicking]=state(false),accept=value=>{setPath(value);setStep('')}
    async function selectFolder(){
       setPicking(true);setStep('')
       try{await pickFolder(ui(),path,accept)}catch(e){setStep(e.message)}finally{setPicking(false)}
    }
   const branch=existing?ref:name.trim(),clone=mode==='https'||mode==='ssh'
        const options=refs.map(b=>[b.name,b.name])
        if(base&&!refs.some(b=>b.name===base))options.unshift([base,base])
   if(existing&&ref&&!options.some(([n])=>n===ref))options.unshift([ref,ref+'（待核实）'])
   const [uncertain,setUncertain]=state('')
   async function start(){
     if(busy)return
     const owner=identity()
     setBusy(true)
     let progress='',stage='预检'
     try {
       setStep('')
       if(previous&&!(await rpc('system.ping',{capabilities:true}))?.rebind)throw Error('无效操作')
       if(existing&&!partial){
         const remote=await api(`${branches(p)}/${enc(branch)}`)
         if(remote?.name!==branch)throw Error('无法核对远程分支，请选择可访问的分支')
       }
       const checked=partial||mode==='none'?null:await rpc('dev.preflight',{p,branch,path:cleanPath(path),clone,ssh:mode==='ssh'})
       const selected=original?previous.sessionId:reuse?sessionId:null
       const actions=[previous&&`重新绑定 ${previous.branch} · ${previous.sessionId}，保留 Issue 和 MR`,existing?`使用 ${branch}`:`从 ${base} 创建远程分支 ${branch}`,checked&&`${clone?'克隆到':'检出到'} ${checked.path}`,!remoteOnly&&(partial?`仅补关联会话 ${partial.sessionId}`:selected?`关联会话 ${selected}`:'创建 DSH 会话'),assign&&`指派 #${id} 给我，保留其他负责人`,label&&`为 #${id} 添加标签 ${label}，保留其他标签`].filter(Boolean)
       ensure(owner)
       if(!await confirmAction(`${server||''} ${project.path_with_namespace}`,`${actions.join('\n')}\n已完成的步骤在后续失败时会保留。`,previous?'确认重新绑定':'确认开始开发'))return
       ensure(owner)
       if(!existing&&!partial){
         stage='创建分支'
         await api(branches(p),{},'POST',{branch,ref:base});setExisting(true);setRef(branch);progress=`分支 ${branch} 已创建。`
       }
       let work={path:partial?.path||''}
       if(checked) {
         stage='检出'
         work=await rpc('dev.checkout',{p,branch,path:checked.path,clone,ssh:mode==='ssh'});setMode('local');setPath(work.path);progress+='已检出。'
       }
       stage='创建会话'
       const sid=remoteOnly?null:partial?.sessionId||selected||await ctx.get('sessions').create(work.workspaceId?{workspaceId:work.workspaceId}:{})
       ensure(owner)
       if(!sid&&!remoteOnly)throw Error('DSH 未返回会话编号')
       if(sid){
         stage='关联会话'
         const link={p,id,branch,base,sessionId:sid,path:work.path,mr:previous?.mr}
         if(!selected&&!partial)progress+=`会话 ${sid} 已创建。`
         setPartial(selected?null:link)
         await rpc(previous?'dev.rebind':'dev.link',{...link,previous})
       }
       const failures=[]
       if(id)for(const action of [assign&&{name:'指派',userId:user.id},label&&{name:'标签',label}].filter(Boolean)){
         const failure=await completeIssue({...action,p,id})
         ensure(owner)
         if(failure)failures.push(failure)
       }
       let summary=`分支 ${branch}${sid?' 和会话':''}已就绪。`
       if(!failures.length&&sid)try{if(await ui().openSession(sid)===false)throw Error('会话无法打开')}catch(e){summary+=`${problem(e)}，请重新绑定。`}
       ensure(owner)
       finish(failures,summary)
       if(!sid&&!failures.length)go('commits',{p,ref:branch})
     }catch(e){
       if(owner!==identity())return
       let hint=problem(e)
       if(stage==='创建分支'){
         try{
           const found=await api(`${branches(p)}/${enc(branch)}`)
           if(found?.name===branch){setCandidate(found);hint+=`。存在同名分支 ${branch}（${found.commit?.short_id||'提交待核实'}），请先核对，未自动关联。`}
         }catch{setUncertain('分支');hint+='。创建结果待核对，请先检查远程分支。'}
       }
       if(stage==='创建会话'){setUncertain('会话');hint+='。创建结果待核对，请先检查 DSH 会话列表，已有会话请打开后选择复用。'}
       setStep(progress+stage+'未完成：'+hint)
     }finally{setBusy(false)}
   }
       return box('setup',issue?row(btn(issue.title,()=>go('issue',{p,id}),'link dv-name'),btn('AI 制定开发计划',()=>ask('结合需求制定开发计划',{p,id,branch,issue}),'link')):!previous&&more('关联 Issue',field('Issue 编号',issueId,setIssueId),btn('加载 Issue',()=>go('develop',{p,id:+issueId,branch:initial}),'',!/^[1-9]\d*$/.test(issueId))),
         h('fieldset',{className:'dv-fields',disabled:busy||!!partial},
         controls(choose('分支来源',existing?'existing':'new',v=>setExisting(v==='existing'),[['new','新建远程分支'],['existing','已有远程分支']]),choose(existing?'MR 目标分支':'基础分支',base,setBase,options),existing?choose('开发分支',ref,setRef,options):field('新分支名',name,setName,'feature/…')),
          controls(choose('本地仓库',mode,v=>{setMode(v);setStep('')},[['local','关联已有仓库'],['https','克隆 HTTP(S)'],['ssh','克隆 SSH'],['none','暂不关联仓库']]),mode!=='none'&&field(clone?'克隆目标目录（空目录）':'仓库根目录',path,accept,'选择文件夹或粘贴路径'),mode!=='none'&&btn(picking?'正在选择…':'选择目录',selectFolder,'',picking)),
          mode!=='none'&&h('div',{className:'dv-path-help'},muted(clone?'请选择空目录，或输入要新建的文件夹路径。':'请选择可信仓库的根目录，创建分支前会核对 origin。'),
            h('details',null,h('summary',null,'Windows 和 WSL 路径示例'),h('code',null,String.raw`D:\code\repo`),h('code',null,String.raw`\\wsl.localhost\Ubuntu\home\user\repo`),muted('也可粘贴映射盘路径。请替换为实际发行版和目录。'))),
         row(previous?tick('保留原会话',original,v=>{setOriginal(v);setReuse(false)}):tick('关联 DSH 会话',!remoteOnly,v=>setRemoteOnly(!v)),!original&&!remoteOnly&&sessionId&&tick('复用当前会话',reuse,setReuse),issue&&row(avatar(user,22),tick('指派给我',assign,setAssign)),issue&&more(label?`看板标签 · ${label}`:'添加看板标签',field('标签名称',label,setLabel)))),
         candidate&&btn(`使用已核对的 ${candidate.name}`,()=>{setRef(candidate.name);setExisting(true);setCandidate(null);setStep('')}),
         uncertain&&btn(`已核对${uncertain}列表，返回设置`,()=>{setUncertain('');setStep('')}),
         readOnly()&&muted('只读授权：请选择已有分支并取消指派及标签变更。修改 GitLab 需要 api 权限。'),
         row(btn(partial?'只重试关联':previous?'确认重新绑定':remoteOnly?'确认分支操作':reuse?'关联当前会话':'创建并打开会话',start,'primary',busy||picking||!!uncertain||!base||!branch||(!existing&&candidate?.name===branch)||(readOnly()&&(!existing||assign||!!label))||(mode!=='none'&&!cleanPath(path))),busy&&muted('正在核对操作…'),step&&h('div',{role:'alert',className:'error'},step)))
 }
 Object.assign(pages,{branches:Branches,commits:Commits,develop:Develop,resumeWork,openWork})
})();

;
;(()=>{
const {useState}=React
const row=(...items)=>h('div',{className:'row'},...items), stack=(...items)=>h('div',{className:'stack'},...items)
const muted=text=>h('span',{className:'muted'},text), date=s=>s?new Date(s).toLocaleString():'—'
const names=people=>(people||[]).map(x=>'@'+x.username).join('、')||'未指定'
const box=(cls,...children)=>h('div',{className:'rv-'+cls},...children)
const input=(label,value,set,attrs={})=>h('label',{className:'stack'},label,h('input',{value,onChange:e=>set(e.target.value),...attrs}))
const check=(label,checked,set)=>h('label',{className:'rv-check'},h('input',{type:'checkbox',checked,onChange:e=>set(e.target.checked)}),label)
const select=(label,value,set,options)=>h('label',{className:'stack'},label,h('select',{value,onChange:e=>set(e.target.value)},Object.entries(options).map(([k,v])=>h('option',{key:k,value:k},v))))
const stamp=s=>s&&h('time',{dateTime:s,title:date(s)},new Date(s).toLocaleString('zh-CN',{month:'numeric',day:'numeric',hour:'2-digit',minute:'2-digit',...(new Date(s).getFullYear()===new Date().getFullYear()?{}:{year:'numeric'})}))
const reloadButton=click=>h('button',{className:'gl-icon',type:'button',title:'刷新','aria-label':'刷新',onClick:click},glyph('refresh'))
function toolbar(label,value,set,choices,placeholder,text,type,submit,reload,extra){
 return box('tools',h('form',{role:'search',onSubmit:e=>{e.preventDefault();submit()}},
  h('select',{'aria-label':label,value,onChange:e=>set(e.target.value)},Object.entries(choices).map(([key,name])=>h('option',{key,value:key},name))),
  box('query',h('input',{type:'search','aria-label':placeholder,value:text,placeholder,onChange:e=>type(e.target.value)}),h('button',{type:'submit',className:'gl-icon',title:'搜索','aria-label':'搜索'},glyph('search',17)))),reloadButton(reload),extra)
}
const statuses={opened:'进行中',closed:'已关闭',merged:'已合并',success:'成功',running:'运行中',pending:'等待执行',failed:'失败',canceled:'已取消',skipped:'已跳过',manual:'手动',created:'已创建',scheduled:'已计划',preparing:'准备中',waiting_for_resource:'等待资源',mergeable:'可合并',conflict:'有冲突',not_approved:'待批准',requested_changes:'需修改',discussions_not_resolved:'讨论未解决',ci_still_running:'CI 运行中',ci_must_pass:'需通过 CI',draft_status:'草稿',checking:'检查中'}
const status=s=>badge(statuses[s]||s||'未知',['success','mergeable','merged'].includes(s)?'good':['failed','conflict','canceled'].includes(s)?'bad':'')
const draft=m=>m.draft??m.work_in_progress??/^(draft|wip):/i.test(m.title)
const cleanTitle=t=>t.replace(/^(?:\[draft\]|\(draft\)|draft:|wip:|\[wip\]|\(wip\))\s*/i,'').trim()
const ci=m=>m.head_pipeline||m.pipeline
const readOnly=()=>typeof readOnlyAccount!=='undefined'&&readOnlyAccount
const filters={opened:'进行中',all:'全部',mine:'我创建的',review:'待我审查',draft:'草稿',approval:'等待审批',running:'CI 运行中',failed:'CI 失败',conflict:'有冲突',mergeable:'可合并',merged:'已合并',author:'等待作者',stale:'7 天未更新'}
function matches(m,f){
 const s=m.detailed_merge_status
 switch(f){
 case 'draft':return draft(m)
 case 'approval':return s==='not_approved'||m.approvals_left>0
 case 'running':return ['running','pending','preparing','created','waiting_for_resource'].includes(ci(m)?.status)||s==='ci_still_running'
 case 'failed':return ci(m)?.status==='failed'
 case 'conflict':return m.has_conflicts||s==='conflict'
 case 'mergeable':return s==='mergeable'&&!draft(m)&&!m.has_conflicts
 case 'author':return ['requested_changes','discussions_not_resolved'].includes(s)
 default:return true
 }
}
function mrRow(m,go,p){
 const state=m.state!=='opened'?m.state:draft(m)?'draft_status':m.has_conflicts?'conflict':m.detailed_merge_status||m.state
 return h('button',{type:'button',className:'rv-mr',key:m.id,onClick:()=>go('mr',{p,id:m.iid})},
  avatar(m.author,32),h('span',{className:'rv-subject'},h('strong',null,cleanTitle(m.title)),
  h('span',{className:'rv-meta'},`!${m.iid} · @${m.author.username} · ${m.source_branch} → ${m.target_branch}`)),
  h('span',{className:'rv-reviewers',title:'审查人 '+names(m.reviewers)},m.reviewers?.slice(0,3).map(person=>h('span',{key:person.id},avatar(person,23))),m.reviewers?.length>3&&`+${m.reviewers.length-3}`),
  h('span',{className:'rv-state'},status(state),ci(m)?.status&&state!=='ci_still_running'&&h('small',null,'CI ',statuses[ci(m).status]||ci(m).status)),stamp(m.updated_at))
}
function MRs({route:{p,filter:initial},go,user}){
 const [f,filter]=useState(initial||'opened'),[text,type]=useState(''),[search,find]=useState('')
 const base=`/projects/${p}/merge_requests`
 const list=useFeed(async page=>{
  const query={page,per_page:20,scope:'all',order_by:'updated_at',state:['all','merged','mine'].includes(f)?(f==='mine'?'all':f):'opened'}
  if(f==='mine')query.author_id=user.id
  if(f==='review')query.reviewer_id=user.id
  if(f==='stale')query.updated_before=new Date(Date.now()-604800000).toISOString()
  if(search)query.search=search
  const rows=await api(base,query)
  if(['running','failed','approval'].includes(f)){
    const missing=rows.filter(m=>f==='approval'?m.approvals_left==null&&!matches(m,f):!ci(m)?.status&&!matches(m,f))
    for(let i=0;i<missing.length;i+=4)await Promise.all(missing.slice(i,i+4).map(async m=>{
    const path=base+'/'+m.iid
    try{Object.assign(m,await api(path+(f==='approval'?'/approvals':'')))}catch{m.unavailable=true}
   }))
  }
  return rows
 },[p,f,search,user.id],20)
 return stack(h('h2',{className:'rv-title'},'合并请求'),toolbar('合并请求范围',f,filter,filters,'搜索标题或描述',text,type,()=>find(text.trim()),list.reload),
  f==='author'&&muted('有修改请求或未解决的讨论'),
  loadView(list,rows=>{
   const visible=rows.filter(m=>matches(m,f))
   return stack(rows.some(m=>m.unavailable)&&muted('部分检查不可用，筛选结果可能不完整。'),
    visible.length?box('list',visible.map(m=>mrRow(m,go,p))):!list.hasMore&&!list.moreError&&box('empty','暂无匹配的合并请求'),
    h(FeedEnd,{feed:list}))
  }))
}
function MemberPicker({label,options,ids,change}){
 const [search,type]=useState(''),available=options.filter(x=>!ids.includes(x.id)&&`${x.name} ${x.username}`.toLowerCase().includes(search.trim().toLowerCase()))
 return box('members',h('details',null,h('summary',null,label,muted(ids.length?`已选 ${ids.length} 人`:'未指定')),
  h('input',{type:'search',placeholder:'姓名或用户名','aria-label':'查找'+label,value:search,onChange:e=>type(e.target.value)}),
  box('options',available.length?available.slice(0,40).map(x=>h('button',{type:'button',key:x.id,onClick:()=>{change([...ids,x.id]);type('')}},avatar(x,22),x.name,muted('@'+x.username))):muted('暂无可选成员。'),available.length>40&&muted('输入姓名查找更多成员。'))),
  options.filter(x=>ids.includes(x.id)).map(x=>h('button',{key:x.id,type:'button',title:'移除'+x.name,'aria-label':`从${label}移除 ${x.name}`,onClick:()=>change(ids.filter(id=>id!==x.id))},avatar(x,20),x.name,h('svg',{width:14,height:14,viewBox:'0 0 16 16',stroke:'currentColor','aria-hidden':true},h('path',{d:'M4 4l8 8M12 4l-8 8'})))))
}
// Text describes intent, not GitLab's closing rules. Never create a binding from it.
function issueIntents(text,project){
 const refs=new Map()
 for(const line of text.split('\n')){
  let end=0,closing=false
  for(const match of line.matchAll(/(?:https?:\/\/[^\s/]+\/([\w.\-\/]+?)\/(?:-\/)?issues\/|(?:([\w.-]+(?:\/[\w.-]+)+))?#)([1-9]\d*)\b/gi)){
   const [raw,url,path,num]=match,pre=line.slice(end,match.index)
   if(!end&&pre.match(/[\w/]$/)&&!path&&!url&&!/\b(?:closes|fixes|resolves)$/i.test(pre))continue
   closing=/\b(?:clos(?:e[sd]?|ing)|fix(?:e[sd]|ing)?|resolv(?:e[sd]?|ing)|implement(?:s|ed|ing)?)\s*:?\s*(?:issues?\s*)?$/i.test(pre)||(closing&&/^[\s,、&]*(?:and\s+)?$/i.test(pre))
   end=match.index+raw.length
   const other=url||path,key=other&&other!==project.path_with_namespace?other:'',name=`${key}#${num}`
   const item=refs.get(name)||{name,iid:Number(num),other:key}
   item[closing?'close':'link']=true;refs.set(name,item)
  }
 }
 return [...refs.values()]
}
function intentText(refs){
 return refs.map(x=>`${x.name} · ${x.close?(x.link?'引用与关单指令并存，请核对':'合并后尝试关闭（正文指令）'):'仅引用'}`).join('\n')||'未识别到 Issue 引用'
}
function toggleIntent(text,id,close){
 const line=close?`Closes #${id}`:`#${id}`
 const standalone=new RegExp(`^(?:(?:Refs|Closes) )?#${id}[ \\t]*$`,'im')
 return standalone.test(text)?text.replace(standalone,line):[text,line].filter(Boolean).join('\n\n')
}
async function existingMR(p,v){
 const query={scope:'all',state:'opened',source_branch:v.source_branch,target_branch:v.target_branch}
 const rows=await all(`/projects/${p}/merge_requests`,query)
 if(rows.some(x=>!x.iid||!x.state||!x.source_branch||!x.target_branch||!x.source_project_id||!(x.target_project_id||x.project_id)))throw Error('GitLab 未返回完整的分支和项目，无法排除重复 MR')
 return rows.filter(x=>x.state==='opened'&&x.source_branch===query.source_branch&&x.target_branch===query.target_branch&&String(x.target_project_id??x.project_id)===String(p)&&String(x.source_project_id)===String(p))
}
async function otherMRs(p,id,exclude){
 const rows=await all(`/projects/${p}/issues/${id}/related_merge_requests`)
 return rows.filter(x=>x.state==='opened'&&`${x.project_id||p}:${x.iid}`!==exclude).map(x=>(x.references?.full||`项目 ${x.project_id||p} !${x.iid}`)+' '+x.title).sort().join('、')||'无'
}
function Edit({m={},project,route:{p,issueId,sessionId},go,cancel,done}){
 const base=`/projects/${p}`,editing=!!m.iid
 const [v,set]=useState({title:cleanTitle(m.title||''),source_branch:m.source_branch||'',target_branch:m.target_branch||project.default_branch||'',description:m.description||(!editing&&issueId?`#${issueId}`:''),labels:(m.labels||[]).join(', '),assignee_ids:(m.assignees||[]).map(x=>x.id),reviewer_ids:(m.reviewers||[]).map(x=>x.id),milestone_id:m.milestone?.id||'',draft:draft(m),...(!editing?{remove_source_branch:false}:{})})
 const [notice,report]=useState(null),[busy,lock]=useState(false)
 const change=k=>val=>{if(k.endsWith('_branch'))report(null);set(old=>({...old,[k]:val}))}
 const refs=issueIntents(v.description,project),bound=refs.find(x=>!x.other&&String(x.iid)===String(issueId))
 const attach=!editing&&sessionId&&issueId&&m.source_branch===v.source_branch&&bound
 const branches=useLoad(()=>all(base+'/repository/branches'),[p]),members=useLoad(()=>all(base+'/members/all'),[p]),milestones=useLoad(()=>all(base+'/milestones',{state:'active'}),[p])
 const options=[...new Map([...(members.data||[]),...(m.assignees||[]),...(m.reviewers||[])].map(x=>[x.id,x])).values()]
 const people=(label,k)=>h(MemberPicker,{label,options,ids:v[k],change:change(k)})
 async function checkExisting(after=false){
  const found=await existingMR(p,v)
  if(found.length){report({message:'已有相同源分支和目标分支的开放 MR，未重复创建。',found});return true}
  report(after?{message:'创建结果待核对，尚未查到开放 MR。请先核对 GitLab 原记录，再重试。'}:null);return false
 }
 async function save(){
  if(busy||readOnly())return
  lock(true)
  try{
   if(!editing&&await checkExisting())return
   await submit()
  }catch(err){report({message:`${editing?'更新失败':'核对失败，草稿已保留'}：${err.message}`})}finally{lock(false)}
 }
 async function submit(){
  const {draft:asDraft,...body}=v
  body.title=(asDraft?'Draft: ':'')+cleanTitle(v.title)
  if(editing)delete body.source_branch
  for(const key of ['assignee_ids','reviewer_ids'])if(!body[key].length){if(editing)body[key]=[0];else delete body[key]}
  if(!body.milestone_id&&!editing)delete body.milestone_id
  else body.milestone_id=Number(body.milestone_id)
  const related=[]
  for(const ref of refs){
   const other=ref.other?'跨项目，请核对原记录':await otherMRs(p,ref.iid,`${p}:${m.iid}`).catch(()=>'读取失败，请核对原记录')
   related.push(`${ref.name} 其他开放 MR：${other}`)
  }
  const reviewers=v.reviewer_ids.map(id=>options.find(x=>x.id===id)?.name||`用户 ${id}`).join('、')||'未指定'
  const detail=[`${project.path_with_namespace||p} · ${body.title}`,`${v.source_branch} → ${v.target_branch}`,`审查人：${reviewers}`,intentText(refs),...related,
   '关单还取决于提交消息、目标分支和 GitLab 设置。',(editing?m.should_remove_source_branch||m.force_remove_source_branch:body.remove_source_branch)?'合并后删除源分支':'合并后保留源分支',attach&&`关联 #${issueId} 的开发会话 ${sessionId}`]
  if(!await confirmAction(editing?`更新 !${m.iid}？`:'创建合并请求？',detail.filter(Boolean).join('\n'),editing?'确认更新':'确认创建'))return
  if(!editing&&await checkExisting())return
  let result
  try{result=await api(base+'/merge_requests'+(editing?'/'+m.iid:''),{},editing?'PUT':'POST',body);if(!editing&&!result?.iid)throw Error('未返回 MR 编号')}
  catch(err){if(editing)throw err;report({message:'创建结果待核对，正在读取开放 MR…'});if(!await checkExisting(true))report({message:`${err.message}。尚未查到开放 MR，请先核对 GitLab 原记录。`});return}
  if(editing)return done()
  if(attach)try{await rpc('dev.attachMR',{p,id:issueId,sessionId,branch:result.source_branch,mr:result.iid})}catch{notify('合并请求已创建，未能关联本地会话。')}
  go('mr',{p,id:result.iid})
 }
 const sameBranch=v.source_branch&&v.source_branch===v.target_branch&&(!editing||m.source_project_id===m.target_project_id)
 return box('form',h('h2',null,editing?`编辑合并请求 !${m.iid}`:'新建合并请求'),
  h('fieldset',{className:'rv-draft',disabled:busy},box('pair',input('源分支',v.source_branch,change('source_branch'),{list:'glw-branches',disabled:editing,placeholder:'选择要合并的分支'}),input('目标分支',v.target_branch,change('target_branch'),{list:'glw-branches'})),
  sameBranch&&h('small',{className:'error'},'源分支和目标分支不能相同。'),
  h('datalist',{id:'glw-branches'},branches.data?.map(b=>h('option',{key:b.name,value:b.name}))),
  input('标题',v.title,change('title'),{placeholder:'概括本次变更'}),
  !editing&&issueId&&row(...[false,true].map(close=>h('button',{key:String(close),type:'button','aria-pressed':!!bound&&!!bound.close===close&&!!bound.link!==close,onClick:()=>change('description')(toggleIntent(v.description,issueId,close))},`${close?'合并后尝试关闭':'仅引用'} #${issueId}`))),
  h(RichEditor,{value:v.description,onChange:change('description'),label:'描述',project,issueProject:p}),
  refs.length>0&&box('impact',intentText(refs)),
  box('pair',people('负责人','assignee_ids'),people('审查人','reviewer_ids')),
  box('pair',input('标签',v.labels,change('labels'),{placeholder:'用逗号分隔'}),
   select('里程碑',v.milestone_id,change('milestone_id'),{'':'无',...Object.fromEntries([...(milestones.data||[]),...(m.milestone?[m.milestone]:[])].map(x=>[x.id,x.title]))})),
  [branches,members,milestones].map((r,i)=>r.error&&h('div',{key:i,className:'error'},r.error,btn('重试',r.reload))),
  notice&&h('div',{className:'rv-impact',role:'status'},notice.message,notice.found?.map(x=>btn(`继续 !${x.iid}`,()=>go('mr',{p,id:x.iid}),'primary'))),
  box('footer',!editing&&check('合并后删除源分支',v.remove_source_branch,change('remove_source_branch')),check('标记为草稿',v.draft,change('draft')),btn('取消',cancel),btn(editing?'保存修改':notice?'重新核对':'创建合并请求',save,notice?.found?'':'primary',readOnly()||busy||!cleanTitle(v.title)||!v.source_branch||!v.target_branch||!!sameBranch))))
}
function lines(diff){
 let old,next
 return diff.split('\n').map(text=>{
  const header=/^@@ -(\d+)(?:,\d+)? \+(\d+)(?:,\d+)? @@/.exec(text)
  if(header){old=+header[1];next=+header[2];return {text}}
  const pos={}
  if(old!==undefined){if(/^[- ]/.test(text))pos.old_line=old++;if(/^[+ ]/.test(text))pos.new_line=next++}
  return {text,pos:Object.keys(pos).length?pos:null}
 })
}
function Comment({submit,label='发表评论',project}){
 const [text,set]=useState('')
 return box('comment',h(RichEditor,{value:text,onChange:set,label:label==='发表评论'?'评论':'回复内容',project}),btn(label,async()=>{if(await submit(text))set('')},'primary',!text.trim()))
}
function Diffs({base,m,write,project}){
 const files=useLoad(()=>all(base+'/diffs'),[base,m.sha]),[file,pick]=useState(null),[selected,choose]=useState(null)
 const refs=m.diff_refs,ready=refs?.base_sha&&refs.start_sha&&refs.head_sha
 return loadView(files,data=>{
  const f=data.find(x=>x.new_path===file)||data[0]
  if(!f)return muted('没有文件变更。')
  return stack(select('变更文件',f.new_path,v=>{pick(v);choose(null)},Object.fromEntries(data.map(x=>[x.new_path,x.new_path]))),
   f.renamed_file&&muted(f.old_path+' → '+f.new_path),!ready&&muted('GitLab 尚未提供版本信息，暂不能行评。'),
   !f.diff?muted('二进制、折叠或超出 GitLab 展示限制的文件。'):h('div',{className:'scroll',style:{overflow:'auto',maxHeight:'58vh'}},lines(f.diff).map(({text,pos},i)=>h('div',{key:i,style:{whiteSpace:'pre',fontFamily:'monospace',width:'max-content',minWidth:'100%',background:selected===i?'var(--soft)':text.startsWith('+')?'#12a4651a':text.startsWith('-')?'#df34451a':undefined}},
    pos?h('button',{type:'button',className:'link',disabled:!ready,'aria-label':`评论第 ${pos.new_line||pos.old_line} 行`,onClick:()=>choose(i)},`${String(pos.old_line||'').padStart(5)} ${String(pos.new_line||'').padStart(5)}`):'            ',text))),
   selected!=null&&stack(h('code',null,lines(f.diff)[selected].text),row(btn('取消行评',()=>choose(null),'link')),h(Comment,{project,key:selected,label:'发表行评',submit:body=>write('发表行评','/discussions','POST',{body,position:{...refs,position_type:'text',old_path:f.old_path,new_path:f.new_path,...lines(f.diff)[selected].pos}})})))
 })
}
function Discussions({base,write,project}){
 const result=useDiscussions(base)
 return stack(h(Comment,{project,submit:body=>write('发表评论','/notes','POST',{body})}),loadView(result,ds=>ds.length?box('threads',ds.map(d=>{
  const path='/discussions/'+enc(d.id),thread=d.notes.find(n=>n.resolvable)
  return h('article',{key:d.id},d.notes.map(n=>h('div',{key:n.id,className:n.system?'rv-note rv-system':'rv-note'},avatar(n.author,n.system?22:30),
   box('body',row(h('strong',null,n.author?.name||n.author?.username||'未知用户'),stamp(n.created_at),n.position&&h('code',null,`${n.position.new_path}:${n.position.new_line||n.position.old_line}`)),md(n.body,project),
    !n.system&&h(NoteReply,{base,thread:d,note:n,project,append:result.append})))),
   thread&&box('thread-actions',badge(thread.resolved?'已解决':'未解决',thread.resolved?'good':'warn'),btn(thread.resolved?'重新打开讨论':'解决讨论',()=>write(thread.resolved?'重新打开讨论':'解决讨论',path,'PUT',{resolved:!thread.resolved}),'link')),
    )
 })):muted('暂无讨论。')))
}
function Related({base,go,p,tab,m}){
 const result=useLoad(()=>all(base+'/'+tab),[base,tab,m.sha])
 if(tab==='pipelines')return loadView(result,rows=>{
  const current=ci(m)?.sha===m.sha&&m.sha?ci(m):null,history=rows.filter(x=>x.id!==current?.id)
  return stack(h('strong',null,'当前提交'),current?pipelineRow(current,go,p):muted('尚未核实当前提交的流水线。'),
   h('details',null,h('summary',null,`历史流水线 ${history.length} 条 · 失败 ${history.filter(x=>x.status==='failed').length} 条`),...history.map(x=>pipelineRow(x,go,p))))
 })
 return loadView(result,rows=>rows.length?stack(...rows.map(x=>tab==='commits'?btn(`${x.short_id} ${x.title}`,()=>go('commits',{p:m.source_project_id||p,sha:x.id,ref:m.source_branch}),'link'):btn(`${issueName(x,p)} ${x.title}`,()=>go('issue',{p:x.project_id||p,id:x.iid}),'link'))):muted('暂无关联记录。'))
}
const issueKey=(x,p)=>`${x.project_id||p}:${x.iid}`
const issueName=(x,p)=>x.references?.full||`${String(x.project_id||p)===String(p)?'':'项目 '+x.project_id+' '}#${x.iid}`
async function snapshot({route:{p,id},user,project},action,remove){
 if(typeof resetReads==='function')resetReads()
 const base=`/projects/${p}/merge_requests/${id}`
 const [m,a,closing,related,rules]=await Promise.all([api(base),api(base+'/approvals'),all(base+'/closes_issues'),all(base+'/related_issues').catch(()=>null),api(`/projects/${p}`)])
 const decision=pages.mrDecision(m,{project:rules,approvals:a,user})
 const issues=new Map(),refs=issueIntents(m.description||'',project)
 for(const ref of refs)if(!ref.other)issues.set(`${p}:${ref.iid}`,{iid:ref.iid,project_id:p})
 for(const x of [...related||[],...closing])issues.set(issueKey(x,p),x)
 const closingKeys=new Set(closing.map(x=>issueKey(x,p)))
 const effects=[]
 for(const [key,x] of issues){
  const others=await otherMRs(x.project_id||p,x.iid,`${p}:${id}`).catch(()=>'待核实，请看原记录')
  effects.push(`${issueName(x,p)} · ${closingKeys.has(key)?'预计关闭':'未列入关单清单'} · 其他开放 MR：${others}`)
 }
 const mine=a.approved_by?.some(x=>x.user.id===user.id)
 const allowed=m.state==='opened'&&!!m.sha&&(action==='merge'?decision.canMerge&&!draft(m)&&(!m.force_remove_source_branch||remove):action==='approve'?!mine&&a.user_can_approve!==false:mine)
 const detail=[`${project.path_with_namespace||p} · ${m.title}`,`${m.source_branch} → ${m.target_branch}`,`最新提交：${m.sha}`,
  `批准人：${a.approved_by?.length?names(a.approved_by.map(x=>x.user)):'暂无'} · ${decision.reasons.join('、')}`,
  `GitLab 预计关闭 ${closingKeys.size} 条 Issue`,...effects.sort(),refs.length&&intentText(refs),!related&&'关联清单读取失败，请核对 GitLab 原记录。',
  action!=='merge'?'仅更改批准，不执行合并或删除分支。':remove?'合并后删除源分支':'合并后保留源分支'].filter(Boolean).join('\n')
 return {m,issues,allowed,detail,signature:JSON.stringify([detail,m.description,m.force_remove_source_branch,m.should_remove_source_branch,decision.current?.id,decision.current?.status,a.approvals_left])}
}
async function readOutcome({route:{p,id},user},action,before){
 const base=`/projects/${p}/merge_requests/${id}`
 if(action!=='merge'){
  const a=await api(base+'/approvals')
  if(!Array.isArray(a.approved_by))throw Error('未取得批准人清单')
  return `!${id} · ${a.approved_by.some(x=>x.user.id===user.id)?'我已批准':'我未批准'}`
 }
 const m=await api(base),lines=[`!${id} ${m.state==='opened'?'仍开放':statuses[m.state]||'结果待核对'}`],milestones=new Map()
 const track=(p,x)=>{if(x?.id)milestones.set(`${p}:${x.id}`,{p,...x})}
 track(p,before.m.milestone);track(p,m.milestone)
 for(const x of before.issues.values()){
  const owner=x.project_id||p,name=issueName(x,p)
  track(owner,x.milestone)
  try{
   const issue=await api(`/projects/${owner}/issues/${x.iid}`)
   track(owner,issue.milestone)
   const others=issue.state==='opened'?await otherMRs(owner,x.iid,`${p}:${id}`).catch(()=>'待核实'):null
   lines.push(`${name} ${issue.state==='opened'?'仍开放':issue.state==='closed'?'已关闭':'待核实'}${others&&others!=='无'?` · 待处理 MR：${others}`:''}`)
  }catch{lines.push(`${name} 状态待核实`)}
 }
 for(const x of milestones.values()){
  const path=`/projects/${x.p}/milestones/${x.id}`
  try{
   const [version,list]=await Promise.all([api(path),all(path+'/issues')])
   lines.push(`${version.title} · ${list.length?`${list.filter(i=>i.state==='closed').length}/${list.length} 条可见 Issue 已关闭`:'尚未排入议题'}`)
  }catch{lines.push(`${x.title} 进度待核实`)}
 }
 return lines.join('\n')
}
function Detail(props){
 const {route:{p,id},go,ask,user}=props,base=`/projects/${p}/merge_requests/${id}`
 const result=useLoad(()=>api(base),[base]),approvals=useLoad(()=>api(base+'/approvals'),[base])
 const [edit,toggle]=useState(false),[tab,pick]=useState('discussions'),[override,set]=useState(null)
 const [busy,lock]=useState(''),[notice,report]=useState(null),catalog=pages.useLabels?.(p)
 function reload(){result.reload();approvals.reload();toggle(false);set(null)}
 async function verify(action,before,error){
  lock('核对结果')
  try{
   const outcome=await readOutcome(props,action,before)
   report({text:[error&&`请求未确认：${error.message}`,outcome].filter(Boolean).join('\n'),retry:outcome.includes('待核实')||outcome.includes('仍开放')?()=>verify(action,before):null})
   reload()
  }catch(e){report({text:`!${id} 结果待核对：${e.message}`,pending:true,retry:()=>verify(action,before)})}
  finally{lock('')}
 }
 async function decide(action,remove){
  if(busy||notice?.pending||readOnly())return
  const merge=action==='merge',verb=merge?'合并':action==='approve'?'批准':'撤销批准'
  const changed=()=>{report({text:'发现新提交，本次确认已失效。请重新审查文件变更。',changed:true});reload()}
  lock('核对中')
  try{
   const before=await snapshot(props,action,remove)
   if(before.m.sha!==result.data.sha)return changed()
   if(!before.allowed||before.m.target_branch!==result.data.target_branch||before.m.should_remove_source_branch!==result.data.should_remove_source_branch){report({text:'权限、目标或检查已变化，请重新核对。'});reload();return}
   if(!await confirmAction(`${verb} !${id}${merge?' 到 '+before.m.target_branch:''}？`,before.detail,`确认${verb} !${id}`))return
   const fresh=await snapshot(props,action,remove)
   if(before.m.sha!==fresh.m.sha)return changed()
   if(!fresh.allowed||before.signature!==fresh.signature){report({text:'合并条件或关联影响已变化，请重新确认。'});reload();return}
   lock('正在'+verb)
   let error
   try{await api(`${base}/${action}`,{},merge?'PUT':'POST',merge?{sha:fresh.m.sha,should_remove_source_branch:remove}:action==='approve'?{sha:fresh.m.sha}:{})}
   catch(e){error=e;report({text:'结果待核对，正在读取 GitLab…'})}
   await verify(action,before,error)
  }catch(e){report({text:`核对失败，未提交：${e.message}。请核对 GitLab 原记录。`,retry:()=>decide(action,remove)})}
  finally{lock('')}
 }
 async function write(label,path,method,body){
   if(busy||notice?.pending)return false
  if(!await confirmAction(`确定${label}？\n!${id} ${result.data.title}`))return false
  await api(base+path,{},method,body);reload();notify(label+'已提交');return true
 }
 return loadView(result,m=>{
  if(edit)return h(Edit,{...props,m,cancel:()=>toggle(false),done:reload})
  const remove=override??(m.should_remove_source_branch===true||m.force_remove_source_branch===true)
  const open=m.state==='opened',allowed=m.user?.can_merge,checkState=m.detailed_merge_status||m.merge_status
   const approved=approvals.data?.approved_by?.map(a=>a.user)||[],mine=approved.some(x=>x.id===user.id)
    const decision=pages.mrDecision(m,{project:props.project,approvals:approvals.data||null,user,stale:!!(result.loading||result.error||approvals.loading||approvals.error)}),disabled=!!busy||!!notice?.pending||readOnly()
   const mergeLabel=`合并 !${id} 到 ${m.target_branch}`
  const tabs={discussions:'讨论',diffs:'文件变更',commits:'提交',closes_issues:'将关闭的 Issue',pipelines:'流水线'}
  const people=(label,users)=>row(muted(label),...(users?.length?users.map(x=>row(avatar(x,20),x.name||x.username)):['未指定']))
  return box('detail',box('head',h('h2',null,cleanTitle(m.title),h('small',null,` !${id}`)),status(open&&draft(m)?'draft_status':m.state),
    row(h(pages.PlanButton,{p,id,page:'mr',title:m.title,path:m.references?.full}),btn('AI 审查',()=>ask('请按需读取变更，给出文件、行号、依据及测试建议。',{mr:id})),btn('编辑',()=>toggle(true),'',disabled),reloadButton(()=>{if(!busy&&!notice?.pending){report(null);reload()}}),
     m.state!=='merged'&&h('details',{className:'rv-more'},h('summary',null,'更多'),box('menu',open&&btn(draft(m)?'标记为准备就绪':'转为草稿',()=>write('更改草稿状态','','PUT',{title:(draft(m)?'':'Draft: ')+cleanTitle(m.title)}),'',disabled),btn(open?'关闭':'重新打开',()=>write(open?'关闭':'重新打开','','PUT',{state_event:open?'close':'reopen'}),open?'danger':'',disabled))))),
   row(avatar(m.author,24),m.author.name||m.author.username,stamp(m.updated_at),h('code',null,`${m.source_branch} → ${m.target_branch}`)),
    box('participants',people('负责人',m.assignees),people('审查人',m.reviewers),m.milestone&&btn(m.milestone.title,()=>go('milestone',{p,id:m.milestone.id}),'link'),h(pages.Labels,{items:m.labels||[],index:catalog?.index})),
   m.description&&md(m.description,props.project),
    notice&&h('div',{role:'status',className:'rv-impact'},notice.text,notice.changed&&btn('查看新增变更',()=>pick('diffs'),'link'),notice.retry&&btn('重新核对',notice.retry,'',!!busy),/^https?:\/\//.test(m.web_url)&&h('a',{href:m.web_url,target:'_blank',rel:'noopener noreferrer'},'查看 GitLab 原记录')),
    box('checks',decision.current&&tab!=='pipelines'&&pipelineRow(decision.current,go,p),
    open&&row('合并检查',status(m.has_conflicts?'conflict':checkState),'我的合并权限',badge(allowed==null?'GitLab 未返回':allowed?'允许':'无权限',allowed?'good':'')),
     open&&row(badge(decision.label,decision.canMerge?'good':'warn'),muted(decision.reasons.join(' · '))),
     loadView(approvals,a=>row('批准人 '+(approved.length?names(approved):'暂无'),open&&a.approvals_left!=null&&muted(`还需 ${a.approvals_left} 票`),open&&btn(`${mine?'撤销批准':'批准'} !${id}`,()=>decide(mine?'unapprove':'approve',remove),'',disabled||!m.sha||!mine&&a.user_can_approve===false))),
     open&&row(disabled?muted(busy||(readOnly()?'只读授权':'结果待核对')):m.force_remove_source_branch?muted('项目要求合并后删除源分支'):check('合并后删除源分支',remove,set),btn(busy==='正在合并'?busy:mergeLabel,()=>decide('merge',remove),'primary rv-merge',disabled||draft(m)||!decision.canMerge))),
   h('nav',{className:'rv-tabs','aria-label':'合并请求内容'},Object.entries(tabs).map(([k,v])=>h('button',{type:'button',key:k,'aria-pressed':tab===k,onClick:()=>pick(k)},v))),
   tab==='discussions'?h(Discussions,{base,write,project:props.project}):tab==='diffs'?h(Diffs,{base,m,write,project:props.project}):h(Related,{key:tab,base,tab,p,go,m}))
 })
}
function duration(x){
 const seconds=x.duration??(x.started_at?(Date.parse(x.finished_at||new Date().toISOString())-Date.parse(x.started_at))/1000:null)
 if(seconds==null||!Number.isFinite(seconds)||seconds<0)return '暂无耗时'
 return (seconds>=60?`${Math.floor(seconds/60)} 分 `:'')+`${Math.floor(seconds%60)} 秒`
}
function RunDuration({run,p}){
 const [detail,update]=useState(null)
 return run.duration===undefined&&!run.started_at&&!detail
  ?btn('查看耗时',async()=>update(await api(`/projects/${p}/pipelines/${run.id}`)),'link')
  :muted(duration(detail||run))
}
function runLookup(p){
 const cache=new Map()
 function fetchOnce(path,single=false){
   if(!cache.has(path))cache.set(path,Promise.resolve().then(()=>single?api(path):all(path)).catch(()=>null))
   return cache.get(path)
 }
 return async x=>{
   const project=x.project_id||p,root='/projects/'+project
   const detail=x.user||x.expanded?x:await fetchOnce(root+'/pipelines/'+x.id,true)
   const run={...x,...detail},ref=run.ref||'',id=ref.match(/^refs\/merge-requests\/(\d+)\//)?.[1]
   let partial=!run.user,requests=[]
   if(id){
     const m=await fetchOnce(root+'/merge_requests/'+id,true)
     if(m)requests=[m];else partial=true
   }
   if(!requests.length&&run.sha){
     const matches=await fetchOnce(root+'/repository/commits/'+encodeURIComponent(run.sha)+'/merge_requests')
     if(!matches)partial=true
     requests=(matches||[]).filter(m=>!id||String(m.iid)===id&&String(m.project_id||project)===String(project))
   }
   const tickets=new Map()
   for(const m of requests){
     const owner=m.project_id||project,base=`/projects/${owner}/merge_requests/${m.iid}/`
     const groups=await Promise.all(['related_issues','closes_issues'].map(k=>fetchOnce(base+k)))
     if(groups.some(g=>!g))partial=true
     for(const issue of groups.flatMap(g=>g||[])){
       const target=issue.project_id||owner
       tickets.set(target+':'+issue.iid,{...issue,project_id:target})
     }
   }
   return {...run,requests,tickets:[...tickets.values()],partial,branch:id?requests[0]?.source_branch||`MR !${id}`:ref}
 }
}
function runMatches(x,q){
 const contains=(text,value)=>!value||String(text||'').toLowerCase().includes(value.toLowerCase())
 const person=u=>u&&contains([u.name,u.username].filter(Boolean).join(' '),q.person.replace(/^@/,''))
 return (!q.person||person(x.user)||x.requests.some(m=>person(m.author)))&&
  (!q.branch||[x.branch,x.ref,...x.requests.flatMap(m=>[m.source_branch,m.target_branch])].some(b=>contains(b,q.branch)))&&
  (!q.issue||x.tickets.some(i=>/^#?\d+$/.test(q.issue)?String(i.iid)===q.issue.replace(/^#/,''):contains(i.title,q.issue)))
}
function RunReference({label,description,open}){
 const [tip,show]=useState(null)
 function reveal(e){
  const rect=e.currentTarget.getBoundingClientRect(),width=Math.min(300,innerWidth-24)
  const above=rect.top>innerHeight/2
  show({width,left:Math.max(12,Math.min(rect.left,innerWidth-width-12)),...(above?{bottom:innerHeight-rect.top+5}:{top:rect.bottom+5})})
 }
 React.useEffect(()=>{
  if(!tip)return
  const hide=()=>show(null)
  window.addEventListener('scroll',hide,true);window.addEventListener('resize',hide)
  return ()=>{window.removeEventListener('scroll',hide,true);window.removeEventListener('resize',hide)}
 },[tip])
 return h('span',{className:'rv-ref-wrap'},h('button',{type:'button',className:'link rv-ref','aria-label':label+' '+description,onMouseEnter:reveal,onFocus:reveal,onBlur:()=>show(null),onMouseLeave:()=>show(null),onKeyDown:e=>{if(e.key==='Escape'&&tip){e.stopPropagation();show(null)}},onClick:()=>{show(null);open()}},label),tip&&h('span',{className:'rv-ref-tip',style:tip,'aria-hidden':true},description))
}
function runFace(user){
 if(!user)return null
 const name=[user.name,user.username&&'@'+user.username].filter(Boolean).join(' ')||'未知用户'
 return h('span',{className:'rv-person',title:name,'aria-label':name,role:'img',style:{display:'inline-flex'}},avatar(user,22))
}
function runLinks(x,go,p,compact=false){
 const who=u=>u?.name||u?.username||'未知'
 return h('div',{className:'rv-context'},
  !compact&&h('strong',null,x.branch||'分支未知'),
  runFace(x.user),
  ...x.requests.map(m=>h('span',{key:`mr:${m.project_id}:${m.iid}`,className:'rv-relation'},
   h(RunReference,{label:compact?'!'+m.iid:`!${m.iid} ${m.title}`,description:[m.references?.full,m.title,'MR 作者 '+who(m.author),[m.source_branch,m.target_branch].filter(Boolean).join(' → ')].filter(Boolean).join(' · '),open:()=>go('mr',{p:m.project_id||p,id:m.iid})}),
   (!compact||!m.author?.id||m.author.id!==x.user?.id)&&h('span',null,'MR 作者 '+who(m.author)),
   !compact&&h('span',null,[m.source_branch,m.target_branch].filter(Boolean).join(' → ')))),
  ...x.tickets.map(i=>h(RunReference,{key:`issue:${i.project_id}:${i.iid}`,label:'#'+i.iid,description:[i.references?.full||`项目 ${i.project_id||p} #${i.iid}`,i.title,i.state==='closed'?'已关闭':i.state==='opened'?'开放中':''].filter(Boolean).join(' · '),open:()=>go('issue',{p:i.project_id||p,id:i.iid})})),
  x.partial&&h('span',{title:'部分关联信息不可用','aria-label':'部分关联信息不可用'},'…'))
}
function RunContext({run,p,go}){
 const result=useLoad(()=>runLookup(p)({...run,expanded:true}),[p,run])
 return loadView(result,x=>runLinks(x,go,p))
}
function pipelineRow(x,go,p){
 const project=x.project_id||p,branch=x.branch||x.ref?.replace(/^refs\/merge-requests\/(\d+)\/.*$/,'MR !$1')||'分支未知'
 const target=x.requests?.find(m=>m.source_branch===branch)?.target_branch
 const title=[x.name,branch+(target?' → '+target:'')].filter(Boolean).join(' · ')
 return h('article',{key:x.id,className:'rv-pipeline-line'},
  h('div',{className:'rv-result'},status(x.status)),
  h('div',{className:'rv-run-main'},
   h('button',{type:'button',className:'rv-run-title',title,onClick:()=>go('pipeline',{p:project,id:x.id})},h('span',null,'#'+x.id),h('strong',null,title)),
   h('div',{className:'rv-run-sub'},x.requests?runLinks(x,go,project,true):runFace(x.user),x.sha&&btn(x.sha.slice(0,8),()=>go('commits',{p:project,ref:x.ref,sha:x.sha}),'link rv-hash'))),
  h('div',{className:'rv-run-time'},stamp(x.created_at),h(RunDuration,{run:x,p:project})))
}
function RunList({rows,feed,p,go,query}){
 const [details,put]=useState(new Map()),lookup=React.useMemo(()=>runLookup(p),[p])
 React.useEffect(()=>{
   let live=true,index=0
   const missing=rows.filter(x=>!details.has(x.id))
   async function worker(){
     while(live&&index<missing.length){
       const x=missing[index++],data=await lookup(x)
       if(live)put(old=>new Map(old).set(x.id,data))
     }
   }
   for(let i=0;i<3;i++)worker()
   return ()=>{live=false}
 },[rows,lookup])
 const filtering=query.person||query.issue||query.branch
 const visible=rows.map(x=>details.get(x.id)||x).filter(x=>!filtering||x.requests&&runMatches(x,query))
 const pending=details.size<rows.length
 return stack(visible.length?box('list',visible.map(x=>pipelineRow(x,go,p))):!pending&&!feed.hasMore&&!feed.moreError&&box('empty','暂无匹配的流水线'),
   pending&&muted(`正在补充流水线信息 ${details.size}/${rows.length}`),
   filtering&&rows.some(x=>details.get(x.id)?.partial)&&muted('部分信息不可用，筛选结果可能不完整。'),
   !pending&&h(FeedEnd,{feed}))
}
function Pipelines({route:{p,days,status:initial,ref},project,go}){
 const [state,filter]=useState(initial||''),[branch,type]=useState(ref||''),[search,find]=useState(ref||'')
 const [person,changePerson]=useState(''),[issue,changeIssue]=useState(''),[query,apply]=useState({branch:'',person:'',issue:''})
 const base=`/projects/${p}`
 const list=useFeed(page=>api(base+'/pipelines',{page,per_page:20,...(days?{updated_after:new Date(Date.now()-days*86400000).toISOString()}:{}),...(state?{status:state}:{}),...(search?{ref:search}:{})}),[p,state,search,days],20)
 async function trigger(){
  const ref=branch.trim()||project.default_branch
  if(!await confirmAction(`在 ${project.path_with_namespace} 的 ${ref} 上运行流水线？`))return
  const pipeline=await api(base+'/pipeline',{},'POST',{ref});go('pipeline',{p,id:pipeline.id})
 }
 return stack(h('h2',{className:'rv-title'},'流水线'),toolbar('流水线状态',state,filter,{'':'全部状态',running:'运行中',pending:'等待执行',success:'成功',failed:'失败',canceled:'已取消',manual:'手动',skipped:'已跳过'},
  '分支或标签',branch,type,()=>{find('');apply({branch:branch.trim(),person:person.trim(),issue:issue.trim()})},list.reload,btn('运行流水线',trigger,'primary',!branch.trim()&&!project.default_branch)),
  h('form',{className:'row',onSubmit:e=>{e.preventDefault();find('');apply({branch:branch.trim(),person:person.trim(),issue:issue.trim()})}},
   h('input',{type:'search','aria-label':'流水线用户或 MR 作者',placeholder:'流水线用户或 MR 作者',value:person,onChange:e=>changePerson(e.target.value)}),
   h('input',{type:'search','aria-label':'Issue 编号或标题',placeholder:'Issue 编号或标题',value:issue,onChange:e=>changeIssue(e.target.value)}),
   h('button',{type:'submit'},'组合筛选'),h('button',{type:'button',className:'link',onClick:()=>{type('');find('');filter('');changePerson('');changeIssue('');apply({branch:'',person:'',issue:''})}},'重置')),
  days&&muted(`近 ${days} 天更新`),
  loadView(list,rows=>h(RunList,{rows,feed:list,p,go,query})))
}
function Trace({job,p,ask}){
 const trace=useLoad(()=>api(`/projects/${p}/jobs/${job.id}/trace`),[p,job.id])
 return loadView(trace,data=>{
  const text=String(data||'').replace(/\x1b\[[0-9;?]*[a-zA-Z]/g,'')
  return stack(row(btn('刷新日志',trace.reload),btn('分析此任务',async()=>{
    if(await confirmAction('将任务编号发送到当前 AI 会话？AI 可按需读取任务日志，请先检查敏感信息。'))return ask('请按需读取任务日志，分析原因并给出复现与修复步骤。',{job:job.id})
  })),h('pre',{style:{overflow:'auto',maxHeight:'52vh',whiteSpace:'pre-wrap',overflowWrap:'anywhere'}},text||'暂无任务日志。'))
 })
}
const active=x=>['created','waiting_for_resource','preparing','running','pending','scheduled'].includes(x.status)
function Pipeline({route:{p,id},go,ask}){
 const root=`/projects/${p}`,base=root+'/pipelines/'+id
 const result=useLoad(()=>api(base),[base]),jobs=useLoad(()=>all(base+'/jobs'),[base]),[log,show]=useState(null)
 function reload(){result.reload();jobs.reload();show(null)}
 function actions(x,job=false){
  async function run(action,label){
   if(!await confirmAction(`${label}${job?'任务':'流水线'} #${x.id} ${job?x.name:x.ref}？`))return
   await api((job?root+'/jobs/'+x.id:base)+'/'+action,{},'POST');reload();notify('操作已提交')
  }
  return row(['failed','canceled'].includes(x.status)&&btn('重试',()=>run('retry','重试')),active(x)&&btn('取消',()=>run('cancel','取消'),'danger'),job&&x.status==='manual'&&btn('执行',()=>run('play','执行')))
 }
 return loadView(result,x=>{
  const context={pipeline:x.id}
  return box('detail',box('head',h('h2',null,`流水线 #${id}`),status(x.status),muted(duration(x)),row(actions(x),reloadButton(reload))),
   row(stamp(x.created_at),x.sha&&btn(`提交 ${x.sha.slice(0,8)}`,()=>go('commits',{p,sha:x.sha,ref:x.ref}),'link')),
   x.yaml_errors&&h('div',{className:'error'},String(x.yaml_errors)),
    h(RunContext,{run:x,p,go}),
   (x.status==='failed'||jobs.data?.some(j=>j.status==='failed'))&&row(btn('AI 分析失败原因',()=>ask('检查失败任务及日志，定位根因并列出修复建议。',context)),btn('在当前会话修复',()=>ask('请核对流水线、分支和工作区，检查失败日志，修复代码并运行相关测试。提交或推送前请先确认。',context),'primary')),
   loadView(jobs,rows=>{
    const groups=new Map()
    for(const j of [...rows].sort((a,b)=>a.id-b.id)){if(!groups.has(j.stage))groups.set(j.stage,[]);groups.get(j.stage).push(j)}
    return rows.length?stack(...[...groups].map(([stage,items])=>box('stage',h('h3',null,stage,h('small',null,`  ${items.length} 项任务`)),...items.map(j=>box('job',
     row(status(j.status),h('strong',null,j.name),muted(`#${j.id} · ${duration(j)}`),j.failure_reason&&badge(j.failure_reason,'bad'),j.allow_failure&&muted('允许失败'),box('job-actions',actions(j,true),btn(log===j.id?'收起日志':'查看日志',()=>show(log===j.id?null:j.id),'link'))),
     log===j.id&&h(Trace,{key:j.id,p,job:j,ask})))))):muted('此流水线暂无任务。')
   }))
 })
}
pages.pipelines=Pipelines
pages.pipeline=Pipeline
pages.mrs=MRs
pages.mr=props=>props.route.id==='new'?h(Edit,{...props,key:[props.route.p,props.route.issueId,props.route.draft?.source_branch].join(':'),m:props.route.draft,cancel:()=>props.go('mrs',{p:props.route.p})}):h(Detail,{...props,key:props.route.p+':'+props.route.id})
})();

;
;(()=>{
  const names={overview:'项目',issue:'Issue',mr:'合并请求',pipeline:'流水线',milestone:'里程碑',boards:'看板',issues:'Issue 列表',mrs:'合并请求列表',pipelines:'流水线列表',branches:'分支',develop:'开发',work:'我的工作',projects:'项目列表'}
  const syncAI=({sessionId,route,server,user,account})=>sessionId&&rpc('ai.sync',{sessionId,route:{page:route.page,p:route.p,id:route.id,ref:route.ref,branch:route.branch},server,userId:user.id,...(account?.sessionId?{authSessionId:account.sessionId}:{})})
  // Only stable identifiers belong in the transcript. Descriptions, diffs and logs stay in GitLab.
  function requestText({route,project},prompt,data){
    const {p,id,page,sha}=route
    const path=project?.path_with_namespace
    const target=path?`${path}（项目 ID ${p}）`:`项目 ID ${p}`
    let item=''
    if(page==='commits'){
      const commit=sha||data?.sha
      if(!/^[a-f0-9]{7,64}$/i.test(commit))throw Error('缺少提交编号，请重新打开提交。')
      item=`提交 ${commit}`
    }else if(id&&id!=='new'){
      const kind={issue:'Issue #',develop:'Issue #',mr:'MR !',pipeline:'流水线 #',milestone:'里程碑 #'}[page]
      if(kind)item=kind+id
      if(page==='pipeline'&&Number.isSafeInteger(data?.job))item+=` 中的任务 #${data.job}`
    }
    const intent=prompt.trim().replace(/^请/,'').replace(/。提交或推送前/,'，提交或推送前')
    return `请针对 GitLab ${target}${item?'的 '+item:''}，${intent}`
  }
  async function askAI(props,prompt,data,{previewed=false}={}){
    const sessionId=props.sessionId||await conversationId()
    if(!sessionId)throw Error('请先打开一个 DSH 对话，再从对话右上角进入 GitLab。')
    const text=requestText(props,prompt,data)
    if(!previewed&&typeof confirmAction==='function'&&!await confirmAction('发送到 DSH 对话？',`${text}\n只发送以上项目、对象标识和请求。AI 可按需读取相关 GitLab 记录；结果在对话中核对，发布需另行确认。`,'发送到 DSH'))return
    await syncAI({...props,sessionId})
    const result=await ctx.sessions.using(sessionId,{source:'controllerOperation'},async ref=>{
      const {session}=await ref.ready
      if(props.account?.sessionId&&props.account.sessionId!==authSessionId)throw Error('账号已改变，请重新核对')
      return session.prompt([{type:'text',text}],'queue')
    })
    if(!result.ok)throw Error(result.error?.message||'发送失败，请重新打开对话')
    if(typeof activeChats!=='undefined'&&activeChats.delete(sessionId))signal('gl-chat',{sessionId,clear:true})
    await ctx.uiWorkspace.openSession(sessionId)
    ctx.layout?.selectPanel(null);signal('closeSide')
  }
  pages.askAI=askAI;pages.syncAI=syncAI
  function Card({phase,block,callId,toolName,sessionId,inspect}){
    const result=block?.result||block
    const raw=(result?.content||[]).find?.(x=>x.type==='text')?.text
    let data=result?.meta?.gitlab||result?.value
    try{if(raw)data=JSON.parse(raw)}catch{}
    const route=data?.route
    const [visible,setVisible]=React.useState(null)
    const owner=JSON.stringify([data?.server,data?.userId,sessionId,callId])
    useSignal('reauth',()=>setVisible(null))
    React.useEffect(()=>{
      if(phase!=='result'||!data?.server)return
      let live=true
      rpc('ai.visible',{server:data.server,userId:data.userId}).then(async ok=>{
        if(!ok||!live)return
        setVisible(owner)
        if(toolName==='gitlab_open'){
          const next=await rpc('ai.consume',{sessionId,callId})
          if(next&&live)navigate(next.page,next)
        }
      }).catch(()=>{if(live)setVisible(null)})
      return ()=>{live=false}
    },[phase,owner])
    if(phase==='result'&&data?.server&&visible!==owner)return h('section',{className:'glw'},'GitLab 记录 · 仅原账号可查看')
    const open=async(page,params)=>{
      if(data?.server&&!await rpc('ai.visible',{server:data.server,userId:data.userId})){setVisible(null);return}
      navigate(page,params)
    }
    const title=phase!=='result'?'GitLab 请求处理中…':result?.isError?'GitLab 请求失败':data?.title||'GitLab 请求结果'
    const rows=Array.isArray(data?.data)?data.data:[]
    const kind={issues:'issue',mrs:'mr',pipelines:'pipeline',milestones:'milestone',projects:'overview'}[route?.page]
    return h('section',{className:'glw',style:{paddingBlock:4,overflowWrap:'anywhere'}},
      h('div',{className:'row'},h('strong',null,title),route&&btn(route.draft?'编辑草稿':'打开'+(names[route.page]||'面板')+(route.id&&!route.draft?' '+route.id:''),()=>open(route.page,route),'link'),inspect&&btn('详情',inspect,'link')),
      data?.summary&&h('details',null,h('summary',null,'变更摘要'),h('div',{style:{whiteSpace:'pre-wrap'}},data.summary)),
      kind&&rows.length>0&&h('details',null,h('summary',null,`本页 ${rows.length} 条`),rows.map(x=>{
        const id=['issue','mr'].includes(kind)?x.iid:x.id
        return h('div',{key:x.id},btn(x.path_with_namespace||`${id} · ${x.title||x.ref} ${x.status||''}`,()=>open(kind,kind==='overview'?{p:x.id}:{p:route.p,id}),'link'))
      })),
      result?.isError&&h('div',{className:'error'},raw?.slice(0,240)))
  }
  for(const key of ['gitlab_read','gitlab_open','gitlab_write'])slot('tool.call.toolview',{key},Card)
})();

;
;(()=>{
  const keyFor=account=>'glw.plan.v1:'+account
  const listeners=new Set()
  const day=(offset=0,now=new Date())=>{
    const d=new Date(now.getFullYear(),now.getMonth(),now.getDate()+offset,12)
    return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')
  }
  const validId=n=>Number.isSafeInteger(n)&&n>0
  const linked=x=>['issue','mr'].includes(x.page)&&validId(x.p)&&validId(x.id)
  const ref=x=>(x.page==='mr'?'!':'#')+x.id
  const levels={critical:'重要紧急',urgent:'紧急',important:'重要',temporary:'临时事项',normal:'未标记'}
  const priority=x=>Object.hasOwn(levels,x.priority)?x.priority:x.page?'normal':'temporary'
  function agenda(items,today,query='',filter=''){
    const rows=items.filter(x=>(!query||matches(x,query))&&(!filter||priority(x)===filter))
    const byTime=(a,b)=>(a.time||'24:00').localeCompare(b.time||'24:00')
    return {active:rows.filter(x=>!x.done&&x.date<=today).sort(byTime),later:rows.filter(x=>x.date>today).sort((a,b)=>a.date.localeCompare(b.date)||byTime(a,b)),done:rows.filter(x=>x.done&&x.date<=today)}
  }
  function read(key,today){
    const list=JSON.parse(localStorage.getItem(key)||'[]')
    return list.filter(x=>x&&typeof x.uid==='string'&&typeof x.title==='string'&&typeof x.date==='string'&&(!x.page||linked(x))&&(!x.done||x.date>=today))
  }
  function change(items,action,today,tomorrow){
    const {uid,type}=action,index=items.findIndex(x=>x.uid===uid)
    const result=items.slice()
    if(type==='add'){
      if(index>=0)result.splice(index,1)
      result.push({...items[index],...action.item,uid,date:action.item.date||today,done:false})
    }else if(index>=0){
      const x=items[index]
      if(type==='priority'&&Object.hasOwn(levels,action.value))result[index]={...x,priority:action.value}
      if(type==='schedule'&&action.date>=today&&/^\d{4}-\d\d-\d\d$/.test(action.date)&&(!action.time||/^([01]\d|2[0-3]):[0-5]\d$/.test(action.time)))result[index]={...x,date:action.date,time:action.time,done:false,...(!x.page&&action.title?.trim()?{title:action.title.trim()}:{})}
      if(type==='remove')result.splice(index,1)
      if(type==='toggle')result[index]={...x,date:today,done:!x.done}
      if(type==='defer'||type==='restore')result[index]={...x,date:type==='defer'?tomorrow:today,done:false}
      if(type==='up'||type==='down'){
        const step=type==='up'?-1:1
        let target=index+step
        while(items[target]&&(items[target].date>today||items[target].done||(items[target].time||'')!==(x.time||'')))target+=step
        if(items[target]){result[index]=items[target];result[target]=x}
      }
    }
    return result
  }
  function usePlan(account){
    const key=keyFor(account),today=day()
    const [,tick]=React.useState(0)
    React.useEffect(()=>{
      const refresh=()=>tick(n=>n+1),storage=e=>{if(!e.key||e.key===key)refresh()}
      const now=new Date(),midnight=new Date(now.getFullYear(),now.getMonth(),now.getDate()+1)
      const timer=setTimeout(refresh,midnight-now+100)
      listeners.add(refresh);window.addEventListener('storage',storage)
      return ()=>{clearTimeout(timer);listeners.delete(refresh);window.removeEventListener('storage',storage)}
    },[key,today])
    function save(action){
      if(!account||account==='guest'||account!==scope)return false
      try{
        const date=day()
        localStorage.setItem(key,JSON.stringify(change(read(key,date),action,date,day(1))))
      }catch{notify('计划保存失败，请检查本地存储空间和权限');return false}
      listeners.forEach(refresh=>refresh());return true
    }
    try{return {today,items:read(key,today),save}}catch{return {error:'无法读取本地计划，请检查存储权限'}}
  }
  function PlanButton({page,p,id,title,path}){
    const {items,save,today,error}=usePlan(scope)
    const item={page,p:Number(p),id:Number(id),title:String(title||'').trim()}
    if(path)item.path=String(path).replace(/[#!]\d+$/,'')
    if(!linked(item))return null
    if(error)return h('span',{className:'error'},error)
    const uid=`${page}/${p}/${id}`,current=items.find(x=>x.uid===uid)
    const planned=current&&current.date<=today
    return btn(planned?(current.done?'今日已完成':'已加入今日计划'):current?'移回今天':'加入今日计划',()=>save({type:'add',uid,item}),'link',!!planned)
  }
  function matches(x,q){
    const code=q.match(/^([#!]?)(\d+)$/)
    if(code&&x.page)return x.id===Number(code[2])&&(!code[1]||code[1]===ref(x)[0])
    return `${x.page?`${x.path||'项目 '+x.p} ${ref(x)} `:''}${x.title}`.toLowerCase().includes(q.toLowerCase())
  }
  async function searchPlan(q,request=all){
    const code=q.match(/^([#!]?)(\d+)$/)
    const kinds=code?.[1]==='#'?['issue']:code?.[1]==='!'?['mr']:['issue','mr']
    const params={scope:'all',...(code?{iids:[Number(code[2])]}:{search:q}),order_by:'updated_at',sort:'desc'}
    const results=await Promise.allSettled(kinds.map(async page=>{
      const rows=await request(page==='issue'?'/issues':'/merge_requests',params)
      return rows.map(x=>({page,p:x.project_id,id:x.iid,title:x.title,path:x.references?.full||`项目 ${x.project_id}`})).filter(linked)
    }))
    const errors=results.flatMap((r,i)=>r.status==='rejected'?[`${kinds[i]==='issue'?'Issue':'MR'}：${r.reason?.message||r.reason}`]:[])
    if(errors.length===kinds.length)throw Error(errors.join(' · '))
    return {rows:results.flatMap(r=>r.value||[]),errors}
  }
  function PlanResults({q,account,go}){
    const result=useLoad(()=>searchPlan(q),[q,account])
    return loadView(result,({rows,errors})=>h('div',{className:'gl-plan-results'},
      errors.length>0&&h('div',{className:'row error'},errors.join(' · '),btn('重试',result.reload)),
      h('small',{role:'status',className:'muted'},rows.length?`GitLab · ${rows.length} 项`:'GitLab 未找到匹配项'),
      rows.map(x=>h('div',{className:'gl-plan-row',key:`${x.page}/${x.p}/${x.id}`},
        h('div',{className:'gl-plan-body'},btn(`${ref(x)} ${x.title}`,()=>go(x.page,{p:x.p,id:x.id}),'link'),h('small',{className:'muted'},x.path)),h(PlanButton,x)))))
  }
  function Priority({value,change,label}){
    return h('select',{className:'ag-priority','data-level':value,'aria-label':`事项标记 · ${label}`,value,onChange:e=>change(e.target.value)},Object.entries(levels).map(([k,v])=>h('option',{key:k,value:k},v)))
  }
  function Schedule({item,today,save,close}){
    const [date,setDate]=React.useState(item?.date>today?item.date:today),[time,setTime]=React.useState(item?.time||''),[title,setTitle]=React.useState(item?.title||''),[level,setLevel]=React.useState(priority(item||{}))
    const submit=e=>{
      e.preventDefault()
      if(!title.trim()||!date||date<today)return
      const data={date,time,title:title.trim()}
      if(save(item?{type:'schedule',uid:item.uid,...data}:{type:'add',uid:crypto.randomUUID(),item:{...data,priority:level}}))close()
    }
    return h('form',{className:'ag-editor',onSubmit:submit,onInput:e=>e.stopPropagation(),onKeyDown:e=>{if(e.key==='Escape'){e.stopPropagation();close()}}},
      !item?.page&&h('input',{value:title,autoFocus:true,required:true,placeholder:'要做什么？','aria-label':'临时事项',onChange:e=>setTitle(e.target.value)}),
      h('label',null,'日期',h('input',{type:'date',min:today,required:true,value:date,onChange:e=>setDate(e.target.value)})),
      h('label',null,'时间（可选）',h('input',{type:'time',value:time,onChange:e=>setTime(e.target.value)})),
      !item&&h('label',null,'事项标记',h(Priority,{value:level,change:setLevel,label:'新事项'})),
      h('div',{className:'row'},btn('取消',close,'link'),h('button',{className:'primary',type:'submit',disabled:!title.trim()||!date||date<today},item?'保存安排':'添加事项')))
  }
  function TodayPlan({user,server,go}){
    const {items,today,save,error}=usePlan(server+'/'+user.id)
    const [editing,edit]=React.useState(''),[query,setQuery]=React.useState(''),[remote,search]=React.useState(''),[filter,choose]=React.useState('')
    const [expanded,expand]=React.useState(false)
    if(error)return h('span',{className:'error',role:'alert'},`今日计划 · ${error}`)
    const q=query.trim(),{active,later,done}=agenda(items,today,q,filter)
    const total=items.filter(x=>x.date<=today),completed=total.filter(x=>x.done).length
    const clear=()=>{setQuery('');search('');choose('')}
    const schedule=item=>h(Schedule,{key:item?.uid||'new',item,today,close:()=>edit(''),save:action=>{if(!save(action))return false;clear();return true}})
    function render(x,i){
      const deferred=x.date>today,label=x.page?`${x.path||'项目 '+x.p} ${ref(x)} ${x.title}`:x.title
      const act=type=>{if(save({type,uid:x.uid})&&editing===x.uid)edit('')}
      const control=(type,name,disabled=false)=>h('button',{key:type,type:'button',disabled,'aria-label':`${name} ${label}`,onClick:()=>act(type)},name)
      const movable=!deferred&&!x.done&&!q&&!filter
      const date=deferred?(x.date===day(1)?'明天':x.date.slice(0,4)===today.slice(0,4)?x.date.slice(5):x.date):x.date<today?'顺延':''
      return h('div',{key:x.uid,className:'ag-item','data-done':!!x.done},
        h('div',{className:'ag-line'},
        x.done?h('time',{className:'ag-time'},x.time||'—'):h('button',{type:'button',className:'ag-time','aria-label':`调整日程 ${label}`,onClick:()=>edit(editing===x.uid?'':x.uid)},[date,x.time||'安排'].filter(Boolean).join(' ')),
        !deferred&&h('input',{type:'checkbox',checked:x.done,'aria-label':`${x.done?'取消完成':'今日做完'} ${label}（仅本机）`,onChange:()=>act('toggle')}),
        h('div',{className:'ag-title'},x.page?btn(label,()=>go(x.page,{p:x.p,id:x.id}),'link'):h('span',null,label)),
        priority(x)!=='normal'&&h('small',{'data-level':priority(x)},levels[priority(x)]),
        x.page==='issue'&&!x.done&&btn('继续开发',()=>pages.resumeWork(go,{p:x.p,id:x.id}),'link'),
        h('details',{className:'gl-plan-more',onKeyDown:closeDetails},h('summary',{'aria-label':`更多操作 ${label}`},'更多'),
          h(Priority,{value:priority(x),change:value=>{if(save({type:'priority',uid:x.uid,value})&&filter)choose('')},label}),
          h('div',{className:'gl-plan-actions',onClick:e=>{if(e.target.closest('button'))e.currentTarget.parentElement.open=false}},deferred?control('restore','移回今天'):!x.done&&control('defer','顺延至明天'),movable&&active.length>1&&[control('up','上移',!i||(active[i-1].time||'')!==(x.time||'')),control('down','下移',i===active.length-1||(active[i+1].time||'')!==(x.time||''))],control('remove','移除')))),
        editing===x.uid&&!x.done&&schedule(x))
    }
    const order=new Map(active.map((x,i)=>[x,i]))
    return h('div',{className:'gl-plan',onInput:e=>e.stopPropagation()},
      h('div',{className:'ag-toolbar'},h('h3',null,'今日计划'),h('small',{role:'status'},`${completed} / ${total.length} · 仅本机`),
        h('button',{type:'button',className:'link','aria-expanded':expanded,onClick:()=>{expand(!expanded);clear()}},expanded?'收起':'搜索'),
        h('button',{type:'button',className:'link','aria-label':'新增事项','aria-expanded':editing==='new',onClick:()=>edit(editing==='new'?'':'new')},editing==='new'?'取消':'+')),
      expanded&&h('form',{className:'ag-search',role:'search',onSubmit:e=>{e.preventDefault();if(q&&!e.nativeEvent?.isComposing)search(q)}},
        h('input',{type:'search',value:query,placeholder:'搜计划、#156 或 !328','aria-label':'搜索计划、Issue 或 MR',onChange:e=>{setQuery(e.target.value);search('')}}),
        h('button',{type:'submit',disabled:!q},'搜索 GitLab')),
      editing==='new'&&schedule(null),
      expanded&&h('div',{className:'ag-filters',role:'group','aria-label':'按标记筛选'},...Object.entries({'':'全部',...levels}).map(([key,title])=>h('button',{type:'button',key,'aria-pressed':filter===key,'data-level':key,onClick:()=>choose(key===filter?'':key)},title))),
      remote&&h(PlanResults,{q:remote,account:server+'/'+user.id,go}),
      !active.length&&!later.length&&!done.length&&h('div',{className:'ag-empty'},q||filter?'没有匹配的日程':'今天还没有安排，可新增事项或搜索 GitLab 加入计划。',(q||filter)&&btn('清空筛选',clear,'link')),
      [...active,...done].sort((a,b)=>(a.time||'24:00').localeCompare(b.time||'24:00')).map(x=>render(x,order.get(x))),
      later.length>0&&h('details',{key:!!q||!!filter,open:!!q||!!filter,className:'ag-group'},h('summary',null,`接下来 · ${later.length}`),later.map(render)))
  }
  function closeDetails(e){if(e.key==='Escape'&&e.currentTarget.open){e.stopPropagation();e.currentTarget.open=false;e.currentTarget.querySelector('summary').focus()}}
  async function continueLink(go,link){
    try{await pages.openWork(link)}catch{return pages.resumeWork(go,link)}
  }
  function ResumeTitle({link}){
    const {p,id,branch}=link
    const detail=useLoad(()=>api(`/projects/${p}`+(id?`/issues/${id}`:'')),[p,id])
    const path=detail.data?.references?.full?.split('#')[0]||detail.data?.path_with_namespace||`项目 ${p}`
    return h('div',{className:'gl-resume-title'},h('strong',null,detail.data?.title||branch),h('small',null,[path,id&&branch,detail.data?.state==='closed'?'议题已关闭':link.path].filter(Boolean).join(' · ')),detail.error&&btn('重试读取项目',detail.reload,'link'))
  }
  function ResumeWork({user,server,go,decisions=[]}){
    const result=useLoad(()=>rpc('dev.links',{}),[server,user.id])
    return loadView(result,links=>{
      const recent=links.filter(x=>x.branch&&x.p)
      if(!recent.length)return h('div',{className:'row'},h('span',{className:'muted'},'从 Issue 或分支开始开发后，可在这里继续会话'),btn('浏览项目',()=>go('projects'),'link'))
      const first=recent[0],{p,id,updatedAt}=first
      const same=id?recent.filter(x=>x.p===p&&x.id===id):[first]
      const direct=same.length===1&&first.sessionId
      return h('div',{className:'gl-home-resume'},
        h('div',{className:'gl-section-title'},h('h3',null,'继续上次工作'),updatedAt&&h('small',null,new Date(updatedAt).toLocaleString('zh-CN',{month:'numeric',day:'numeric',hour:'2-digit',minute:'2-digit'}))),
        h('div',{className:'row'},h(ResumeTitle,{link:first}),id&&btn('#'+id,()=>go('issue',{p,id}),'link'),
          btn(direct?'继续会话':same.length>1?'选择工作记录':'核对关联',()=>direct?continueLink(go,first):pages.resumeWork(go,{p,id,branch:id?undefined:first.branch}),'primary')),
        h('div',{className:'row gl-resume-links'},[...new Set(same.map(x=>x.mr).filter(Boolean))].map(mr=>{
          const match=decisions.find(x=>x.mr?.iid===mr&&x.mr.project_id===p)
          return h('span',{key:mr},btn('!'+mr,()=>go('mr',{p,id:mr}),'link'),match&&(match.blockingFailure?'CI 失败':match.label))
        }),btn('项目概览',()=>go('overview',{p}),'link'),btn('开发记录',()=>pages.resumeWork(go,first),'link')),
        recent.length>1&&h('details',{onKeyDown:closeDetails},h('summary',null,'其他工作记录'),recent.slice(1,6).map((x,i)=>h('div',{key:i},btn(`项目 ${x.p} ${x.id?'#'+x.id:''} · ${x.branch} ${x.mr?'!'+x.mr:''}`,()=>pages.resumeWork(go,x),'link')))))
    })
  }
  Object.assign(pages,{TodayPlan,ResumeWork,PlanButton})
})();

;
;(()=>{
 const {useState,useEffect}=React
 const sources={project:'项目',issues:'开放 Issue',mrs:'开放 MR',ci:'近 7 天失败 CI',milestones:'活跃里程碑',members:'成员',events:'最近动态'}
 const riskNames={late:'Issue 逾期',version:'所属版本逾期',unassigned:'未分配',stale:'7 天未更新',blocked:'受阻',conflict:'合并冲突',review:'未指定审查人',ci:'必要检查失败',milestone:'里程碑逾期',soon:'里程碑临期'}
 const groups={mine:'待我合并',author:'需要作者处理',checks:'等待检查',review:'等待评审',maintainer:'待维护者合并',unknown:'待核实',merged:'已合并',closed:'已关闭',pending:'正在核实'}
 const unique=rows=>[...new Map(rows.map(x=>[x.iid,x])).values()]
 const day=86400000
 const dateOnly=d=>new Date(d.getTime()-d.getTimezoneOffset()*60000).toISOString().slice(0,10)
 const name=x=>x.path_with_namespace||x.name||`项目 ${x.id}`
 const row=(...kids)=>h('div',{className:'row'},...kids)
 const hint=text=>h('small',null,text)
 const open=(go,item)=>go(item.page,{p:item.p,id:item.id})
 function read(p,key,now){
  const path=`/projects/${p}`
  switch(key){
   case 'project':return api(path)
   case 'issues':return all(path+'/issues',{state:'opened',scope:'all'})
   case 'mrs':return all(path+'/merge_requests',{state:'opened',scope:'all'})
   case 'ci':return all(path+'/pipelines',{status:'failed',updated_after:new Date(now-7*day).toISOString()})
   case 'milestones':return all(path+'/milestones',{state:'active'})
    case 'members':return all(path+'/members/all')
    case 'events':return api(path+'/events',{per_page:4,sort:'desc'})
  }
 }
 async function load(tasks,receive,alive,user){
  let index=0
  const now=Date.now()
  async function worker(){
   while(alive()&&index<tasks.length){
    const [p,key,mr]=tasks[index++]
    let result
    try{
     let data=mr?await pages.loadDecision({...mr,project_id:p},user):await read(p,key,now)
     if(key==='issues'||key==='mrs')data=unique(data)
     result={data,at:Date.now()}
    }
    catch(e){result={error:String(e?.message||e)}}
    if(alive())receive(p,key,result)
   }
  }
  await Promise.all(Array.from({length:Math.min(5,tasks.length)},worker))
 }
 function useProjects(ids,user){
  const [data,update]=useState({}),[round,refresh]=useState(0),[paused,pause]=useState(false),[slow,delay]=useState(false)
  useEffect(()=>{
   if(paused)return
   let live=true
   const timer=setTimeout(()=>{if(live)delay(true)},3000)
   const tasks=Object.keys(sources).flatMap(key=>ids.map(p=>[p,key])).filter(([p,k])=>!data[p]?.[k]||data[p][k].retry)
   const receive=(p,key,r)=>update(old=>({...old,[p]:{...old[p],[key]:r.error?{...r,data:old[p]?.[key]?.data}:r}}))
   async function run(){
    const details=(p,rows)=>rows.map(m=>[p,'mr:'+m.iid,m])
    for(const p of ids)if(!data[p]?.mrs?.retry)tasks.push(...details(p,data[p]?.mrs?.data||[]).filter(([,k])=>!data[p][k]||data[p][k].retry))
    // Feed detail reads to the same worker pool as soon as the MR list arrives.
    await load(tasks,(p,key,r)=>{
     receive(p,key,r)
     if(key==='mrs'&&r.data)tasks.push(...details(p,r.data))
    },()=>live,user)
    if(live){clearTimeout(timer);delay(false)}
   }
   delay(false);run()
   return ()=>{live=false;clearTimeout(timer)}
  },[ids.join(),round,paused,user?.id])
  function retry(p,key){
   if(key?.startsWith('mr:')&&data[p]?.mrs?.error)key='mrs'
   resetReads()
   update(old=>{
    const next={...old}
    for(const id of Object.keys(old)){
     if(key&&+id!==p)continue
     next[id]={...old[id]}
     for(const k of Object.keys(old[id]))if(!key||k===key||(key==='mrs'&&k.startsWith('mr:')))next[id][k]={...old[id][k],retry:true}
    }
    return next
   })
   pause(false);refresh(n=>n+1)
  }
  return {data,retry,paused,pause,slow,round}
 }
 function analyze(ids,data,now=new Date()){
  const today=dateOnly(now),soon=dateOnly(new Date(now.getFullYear(),now.getMonth(),now.getDate()+7))
  const people=new Map(),risks=[],queue=[],events=[],milestones=[],errors=[],missing=new Set(),pending=new Set()
  function person(user){
   const id=user?.id??0
   if(!people.has(id))people.set(id,{id,user,issues:[],late:[],mrs:[],reviews:[]})
   return people.get(id)
  }
  for(const p of ids){
   const group=data[p]||{},project=name(group.project?.data||{id:p})
   for(const key of Object.keys(sources)){
    if(group[key]?.error){errors.push({p,project,key,error:group[key].error});missing.add(key)}
     if(group[key]?.retry||(!group[key]?.error&&group[key]?.data==null))pending.add(key)
   }
   const records=key=>group[key]?.data||[]
   const mark=(item,kinds)=>{if(kinds.some(Boolean))risks.push({...item,kinds:kinds.filter(Boolean)})}
   const stale=x=>Date.parse(x.updated_at)<=now.getTime()-7*day
   for(const member of records('members'))person(member)
   for(const x of unique(records('issues'))){
     const users=x.assignees||(x.assignee?[x.assignee]:[]),{overdue:late,milestoneOverdue,blocked}=pages.issueRisk(x,{today})
    const item={p,project,id:x.iid,page:'issue',title:`#${x.iid} ${x.title}`,due:x.due_date,owners:users}
    for(const u of users.length?users:[null]){const a=person(u);a.issues.push(item);if(late)a.late.push(item)}
     mark(item,[late&&'late',milestoneOverdue&&'version',!users.length&&'unassigned',stale(x)&&'stale',blocked&&'blocked'])
   }
   for(const listed of unique(records('mrs'))){
     const key='mr:'+listed.iid,entry=group[key],x=entry?.data?.mr||listed
     const waiting=group.mrs.retry||(!group.mrs.error&&(!entry||entry.retry))
     const unavailable=entry?.error||group.mrs.error
     if(waiting)pending.add('decision')
     const decision=waiting?{key:'pending',label:groups.pending,reasons:[]}:unavailable?{key:'unknown',label:groups.unknown,reasons:[unavailable]}:entry.data
     const owners=x.assignees?.length?x.assignees:x.author?[x.author]:[]
     const item={p,project,id:x.iid,page:'mr',title:`!${x.iid} ${x.title}`,owners,decision,mr:x}
     queue.push(item)
     if(['merged','closed'].includes(decision.key))continue
    for(const u of owners.length?owners:[null])person(u).mrs.push(item)
    for(const u of x.reviewers||[])person(u).reviews.push(item)
     mark(item,[decision.blockingFailure&&'ci',(x.has_conflicts||x.detailed_merge_status==='conflict')&&'conflict',!x.draft&&!x.work_in_progress&&x.reviewers?.length===0&&'review',stale(x)&&'stale'])
   }
   for(const x of records('events'))events.push({p,project,x})
   for(const x of records('milestones'))milestones.push({p,project,x})
   for(const x of records('milestones'))if(x.due_date&&x.due_date<=soon)mark({p,project,page:'milestone',id:x.id,title:x.title,due:x.due_date},[x.due_date<today?'milestone':'soon'])
  }
  risks.sort((a,b)=>(a.due||'9999').localeCompare(b.due||'9999'))
  events.sort((a,b)=>Date.parse(b.x.created_at)-Date.parse(a.x.created_at))
  milestones.sort((a,b)=>(a.x.due_date||'9999').localeCompare(b.x.due_date||'9999'))
  return {people:[...people.values()].sort((a,b)=>(a.user?.name||'').localeCompare(b.user?.name||'')),risks,queue,events,milestones,missing,pending,errors}
 }
 function Rows({items,render,empty}){
  const [limit,set]=useState(20)
  return items.length?h('div',{className:'mg-rows'},items.slice(0,limit).map(render),limit<items.length&&h(AutoMore,{key:limit,onMore:()=>set(x=>x+20)})):hint(empty)
 }
 function Overview({ids,data,select,go,anchor}){
  const destinations={issues:'issues',mrs:'mrs',ci:'pipelines',milestones:'milestones',members:'members'}
  const [chosen,choose]=useState('')
  return h('section',null,h('h3',{ref:anchor,tabIndex:-1},'项目概览'),ids.map(p=>{
   const values=data[p]||{},project=values.project?.data,k=chosen.startsWith(p+':')&&chosen.split(':')[1]
   const target={issues:'issue',mrs:'mr',milestones:'milestone',ci:'pipeline',members:'activity'}
   const entries=k&&values[k]?.data
   return h('article',{className:'mg-project',key:p},
    h('div',{className:'mg-path'},project&&avatar(project,30),btn(name(project||{id:p}),()=>select(p),'link'),btn('进入看板',()=>go('boards',{p}),'link'),btn('打开项目',()=>go('overview',{p}),'link')),
    h('div',{className:'mg-counts'},Object.keys(destinations).map(key=>{
     const r=values[key],value=r?.data?.length
     return h('button',{key,type:'button',disabled:value==null,'aria-expanded':k===key,onClick:()=>choose(k===key?'':p+':'+key)},
       hint(sources[key]),value!=null?h('strong',null,value,r.error?' · 上次读取':''):h('span',{className:r?.error?'error':'muted'},r?.error?'加载失败':'加载中'))
    })),entries&&h('section',{className:'mg-breakdown'},row(h('b',null,sources[k]),btn('打开完整列表',()=>go(destinations[k],k==='ci'?{p,status:'failed',days:7}:{p}),'link')),
      k==='ci'&&hint('失败记录仅作历史参考，未关联到 MR 的流水线请在项目中核实。'),
      h(Rows,{key:chosen,items:entries,empty:'此范围内暂无记录。',render:x=>h('div',{key:x.id||x.iid},btn(k==='members'?`${x.name} · @${x.username}`:k==='ci'?`流水线 #${x.id} · ${x.ref}`:k==='milestones'?x.title:`${k==='mrs'?'!':'#'}${x.iid} ${x.title}`,()=>go(target[k],k==='members'?{p,member:x.id}:{p,id:['issues','mrs'].includes(k)?x.iid:x.id}),'link'))})))
  }))
 }
 function Problems({results,go}){
  const [kind,filter]=useState('')
  const items=results.risks.filter(x=>!kind||x.kinds.includes(kind))
   const incomplete=['issues','mrs','decision','milestones'].some(key=>results.missing.has(key)||results.pending.has(key))||results.queue.some(x=>x.decision.key==='unknown')
  return h('section',null,h('div',{className:'mg-bar'},h('h3',null,'风险中心'),hint(incomplete?(items.length?`已发现 ${items.length} 项`:'数据未齐'):`${items.length} 项`),
   h('select',{'aria-label':'风险类型',value:kind,onChange:e=>filter(e.target.value)},h('option',{value:''},'全部风险'),Object.entries(riskNames).map(([k,label])=>h('option',{key:k,value:k},label)))),
   h(Rows,{key:kind,items,empty:incomplete?'数据尚不完整，请查看各项目加载状态。':'当前范围未发现匹配的风险。',render:x=>h('article',{key:`${x.p}-${x.page}-${x.id}`,className:'mg-risk'},
    btn(x.title,()=>open(go,x),'link'),row(...x.kinds.map(k=>badge(riskNames[k],['late','milestone','conflict','ci'].includes(k)?'bad':'warn'))),
    hint([x.project,x.owners?.map(u=>u.name||u.username).join('、'),x.due&&'截止 '+x.due].filter(Boolean).join(' · ')))}))
 }
 function Team({results,go}){
  const [search,set]=useState('')
  const columns={issues:'Issue',late:'逾期',mrs:'负责 MR',reviews:'审查 MR'}
  const items=results.people.filter(({user})=>`${user?.name||'未分配'} ${user?.username||''}`.toLowerCase().includes(search.trim().toLowerCase()))
  const incomplete=k=>results.pending.has(k)||results.missing.has(k)
  const partial=['issues','mrs','members'].some(incomplete)
  return h('section',null,h('div',{className:'mg-bar'},h('h3',null,'团队分配'),h('input',{type:'search',placeholder:'查找成员','aria-label':'查找成员',value:search,onChange:e=>set(e.target.value)})),
   hint('仅统计开放项。多人任务分别计入每人，未指定负责人的 MR 计入作者。'),
   partial&&h('div',{className:'muted'},'数据未齐，带 + 的数字为已读取数量，— 表示未知。'),
   h(Rows,{key:search,items,empty:partial?'成员或任务数据不完整。':'未找到成员或任务。',render:a=>{
    const user=a.user,display=user?.name||user?.username||'未分配'
    return h('details',{key:a.id,className:'mg-person'},h('summary',null,h('span',null,user&&avatar(user,22),display),
     h('span',{className:'mg-stats'},Object.entries(columns).map(([k,label])=>{
      const n=a[k].length,unknown=incomplete(['late','issues'].includes(k)?'issues':'mrs')
      return h('small',{key:k},label,' ',h('b',{className:k==='late'&&n?'bad':''},unknown?(n?`${n}+`:'—'):n))
     }))),
     ...['issues','mrs','reviews'].flatMap(k=>a[k].map(x=>h('div',{key:`${k}-${x.p}-${x.id}`},hint(`${columns[k]} · ${x.project}`),btn(x.title,()=>open(go,x),'link'),a.late.includes(x)&&badge('逾期','bad')))),
     !a.issues.length&&!a.mrs.length&&!a.reviews.length&&hint(partial?'暂无已读取的任务。':'暂无开放任务。'))
   }}))
 }
 function Evidence({item,go}){
  const {p,id,decision}=item,path=`/projects/${p}/merge_requests/${id}/pipelines`
  const history=useLoad(()=>all(path),[path,decision.current?.id])
  if(history.loading)return hint('正在读取流水线历史…')
  if(history.error)return row(hint(`历史读取失败：${history.error}`),btn('重试历史',history.reload))
  const failures=history.data.filter(x=>x.status==='failed'&&x.id!==decision.current?.id)
  return h('div',null,hint(`历史失败 ${failures.length} 次 · 不含当前流水线`),failures.length>0&&h(Rows,{items:failures,render:x=>h('div',{key:x.id},btn(`流水线 #${x.id} · ${x.sha?.slice(0,8)||x.ref||'查看任务'}`,()=>go('pipeline',{p:x.project_id||p,id:x.id}),'link'))}))
 }
 function Request({item,go,retry}){
  const {p,project,id,decision:d,mr}=item,[expanded,show]=useState(false)
  const tone=d.blockingFailure?'bad':d.key==='mine'?'good':d.key==='unknown'?'warn':d.key==='review'?'mg-review':''
  const icon=d.blockingFailure?'failed':d.key==='mine'?'ready':d.key==='review'?'review':'issues'
  const owner=d.key==='review'?mr.reviewers?.[0]:mr.author
  return h('article',{className:'mg-request'},
   h('button',{type:'button',className:'mg-open',onClick:()=>open(go,item),'aria-label':`${d.key==='mine'?'核对合并':'打开'} ${project} !${id} ${mr.title} · ${d.label}`},
    h('span',{className:tone},glyph('mine',17)),h('span',{className:'mg-caption'},h('strong',null,mr.title),hint([`${project} !${id}`,...d.reasons.slice(0,2)].join(' · '))),
    h('span',{className:'mg-status'},badge(h('span',null,glyph(icon,14),d.blockingFailure?'CI 失败':d.label),tone),owner&&avatar(owner,23),glyph('next',16))),
   h('div',{className:'mg-evidence'},
    h('details',{onToggle:e=>show(e.currentTarget.open)},h('summary',null,'判断依据与历史'),
     expanded&&h('div',null,hint([...d.reasons,...(d.errors||[])].join(' · ')||'正在核实'),
      d.current&&row(btn(`当前流水线 #${d.current.id}`,()=>go('pipeline',{p:d.current.project_id||p,id:d.current.id}),'link')),
      h(Evidence,{item,go}))),
    d.key==='unknown'&&btn(`重试 !${id}`,()=>retry(p,'mr:'+id),'link'),
    d.blockingFailure&&d.current&&btn('查看失败任务',()=>go('pipeline',{p:d.current.project_id||p,id:d.current.id}),'link')))
 }
 function Queue({results,go,retry}){
  const incomplete=results.pending.has('mrs')||results.pending.has('decision')||results.missing.has('mrs')
  return h('div',{className:'mg-stack'},Object.entries(groups).map(([key,label])=>{
   const items=results.queue.filter(x=>x.decision.key===key)
   if(!items.length&&key!=='mine')return null
   return h('section',{key},h('h3',null,label,' ',badge(incomplete?items.length?`${items.length}+`:'—':items.length)),
    h(Rows,{items,empty:incomplete?'正在核实或缺少数据，请查看读取状态。':'已核实的 MR 中暂无需要你合并的记录。',render:item=>h(Request,{item,go,retry,key:item.p+':'+item.id})}))
  }))
 }
 function Remaining({items,p,go}){
  const links=useLoad(()=>pages.loadVerification(items,p),[p,items.map(x=>x.iid).join()])
  const {verified,unknown}=links.data||{}
  return h('div',null,links.loading?hint('正在核对关联 MR…'):links.error?row(hint(links.error),btn('重试关联',links.reload)):
   row(hint(`${items.length} 条开放，其中 ${verified.size} 条合并待验证`),unknown.size>0&&btn(`重试 ${unknown.size} 条未知关联`,links.reload,'link')),
   h(Rows,{items,render:i=>h('div',{key:i.id||i.iid},btn(`#${i.iid} ${i.title}`,()=>go('issue',{p:i.project_id||p,id:i.iid}),'link'),
    verified?.has(i.iid)&&badge('合并待验证'),unknown?.has(i.iid)&&badge('关联待核实','warn'))}))
 }
 function releaseTotals(rows){
  const items=unique(rows),remaining=items.filter(i=>i.state!=='closed')
  return {remaining,count:items.length,closed:items.length-remaining.length}
 }
 function Release({item,go,round}){
  const {p,project,x}=item,[expanded,show]=useState(false)
  const issues=useLoad(()=>all(`/projects/${p}/milestones/${x.id}/issues`),[p,x.id,round])
  const {count,closed,remaining}=releaseTotals(issues.data||[])
  return h('article',{className:'mg-release'},
   row(btn(x.title,()=>go('milestone',{p,id:x.id}),'link'),hint(`${project} · ${x.due_date||'无截止日'}`)),
   issues.error?row(hint(`进度待核实：${issues.error}`),btn('重试进度',issues.reload)):issues.loading?hint('正在读取版本议题…'):!count?hint('尚未排入议题'):
    h('div',null,row(hint(`${closed} / ${count} 已关闭`),remaining.length>0&&h('button',{type:'button',className:'link','aria-expanded':expanded,onClick:()=>show(!expanded)},expanded?'收起剩余议题':`查看剩余 ${remaining.length} 项`)),
     h('progress',{value:closed,max:count,'aria-label':`${x.title} 已关闭 ${closed} / ${count}`}),
     expanded&&h(Remaining,{items:remaining,p,go})))
 }
 function Signals({results,go,round}){
  const focus=results.risks.find(x=>x.decision?.blockingFailure)||results.risks[0]
  const empty=k=>results.pending.has(k)?'正在读取…':results.missing.has(k)?'数据未齐，请重试。':'当前范围暂无记录。'
  return h('aside',{className:'mg-stack'},
   h('section',null,h('h3',null,'里程碑'),results.milestones.length?results.milestones.slice(0,3).map(item=>h(Release,{key:item.p+':'+item.x.id,item,go,round})):hint(empty('milestones')),
    results.milestones.length>3&&hint('显示最先到期的 3 项，全部版本见项目概览。')),
   h('section',null,h('h3',null,'当前风险'),focus?h('div',{className:'mg-focus'},row(badge(riskNames[focus.kinds[0]],'bad'),hint(focus.project)),h('b',null,focus.title),
    focus.decision?.blockingFailure?btn('查看失败任务',()=>go('pipeline',{p:focus.decision.current.project_id||focus.p,id:focus.decision.current.id})):btn('查看原记录',()=>open(go,focus))):hint(results.pending.size||results.missing.size||results.queue.some(x=>x.decision.key==='unknown')?'数据未齐，请核实未读项。':'未发现当前风险。')),
   h('section',null,h('h3',null,'最近动态'),results.events.length?results.events.slice(0,4).map(({p,project,x})=>{
    const kind=x.note?.noteable_type||x.target_type,id=x.note?.noteable_iid||x.target_iid
    const page=id&&({Issue:'issue',MergeRequest:'mr'})[kind]||'activity'
    return h('article',{className:'mg-event',key:p+':'+x.id},x.author&&avatar(x.author,23),h('div',null,
     hint(`${x.author?.name||x.author_username||'GitLab'} · ${new Date(x.created_at).toLocaleString()}`),
     btn(`${project} · ${x.action_name} ${x.target_title||x.push_data?.ref||kind||''}`,()=>go(page,page==='activity'?{p}:{p,id}),'link')))
   }):hint(empty('events'))))
 }
 function Management(props){
  const {go,follow=[]}=props,[selection,setSelection]=useState(()=>{
   const saved=props.route?.p||pref('management.project',0)
   return Number.isSafeInteger(saved)&&saved>0?saved:0
  }),[text,type]=useState(''),[query,find]=useState('')
  const anchor=React.useRef(null)
  useEffect(()=>{props.onProject?.(selection)},[selection])
  function select(p){savePref('management.project',p);setSelection(p);type('');find('')}
  const projects=useLoad(()=>api('/projects',{...(query?{search:query}:{membership:true}),simple:true,per_page:50,order_by:'last_activity_at'}),[query])
  const followed=[...new Set(follow.map(Number).filter(x=>Number.isSafeInteger(x)&&x>0))]
  const ids=selection?[selection]:followed
  const {data,retry,paused,pause,slow,round}=useProjects(ids,props.user)
  if(typeof useSignal==='function')useSignal('refreshData',()=>{retry();projects.reload()})
  const names=new Map([...followed,...ids].map(p=>[p,name(data[p]?.project?.data||{id:p})]))
  for(const x of projects.data||[])names.set(x.id,name(x))
  const results=analyze(ids,data),project=data[selection]?.project?.data
  const last=ids.reduce((time,p)=>Object.values(data[p]||{}).reduce((max,r)=>Math.max(max,r.at||0),time),0)
  const unknown=results.queue.filter(x=>x.decision.key==='unknown').length
  return h('div',{className:'mg-root'},
   h('div',{className:'mg-bar'},h('div',{className:'mg-heading'},h('h2',null,'项目管理'),hint(`${selection?names.get(selection):`关注项目 ${ids.length} 个`} / 交付与风险${last?' · 最近读取 '+new Date(last).toLocaleTimeString():''}`)),
    ids.length>0&&btn('查看项目统计',()=>{anchor.current?.focus();anchor.current?.scrollIntoView({block:'start'})},'link'),
    ids.length===1&&btn('进入看板',()=>go('boards',{p:ids[0]}))),
   h('div',{className:'mg-bar'},
    h('form',{className:'row',onSubmit:e=>{e.preventDefault();find(text.trim())}},
     h('input',{type:'search','aria-label':'项目名称或路径',placeholder:'项目名称或路径',value:text,onChange:e=>{type(e.target.value);if(query)find('')}}),h('button',{type:'submit',disabled:!text.trim()},'搜索')),
    h('select',{'aria-label':'管理范围',value:selection,onChange:e=>select(Number(e.target.value))},h('option',{value:0},`全部关注项目（${followed.length}）`),...[...names].map(([p,label])=>h('option',{key:p,value:p},label))),
    btn('刷新',()=>{retry();projects.reload()})),
   projects.error&&row(hint('项目列表加载失败'),btn('重试',projects.reload)),
   projects.loading?hint('正在加载可选项目…'):projects.data&&query&&h('div',{className:'mg-matches'},
     row(hint(projects.data.length?`选择项目 · ${projects.data.length===50?'前 50':projects.data.length} 项`:'未找到匹配项目，请更换关键词。'),btn('清空搜索',()=>{type('');find('')},'link')),
     projects.data.map(x=>h('button',{key:x.id,type:'button',onClick:()=>select(x.id)},name(x)))),
   !ids.length&&row(hint('选择一个项目查看管理数据，关注多个项目后可汇总查看。'),btn('浏览项目',()=>go('projects'))),
   results.pending.size>0&&row(hint(paused?'已停止读取，保留已读记录。':`正在读取：${[...results.pending].map(k=>sources[k]||'MR 合并条件').join('、')}`),(paused||slow)&&btn(paused?'继续读取':'停止读取',()=>pause(!paused))),
   unknown>0&&row(badge(`有 ${unknown} 条 MR 待核实`,'warn'),hint('展开判断依据查看缺失项，可逐条重试。')),
   results.errors.length>0&&h('details',{className:'mg-errors'},h('summary',null,`有 ${results.errors.length} 项加载失败，查看并重试`),results.errors.map(x=>h('div',{key:x.p+x.key,className:'row'},`${x.project} · ${sources[x.key]}`,btn('重试',()=>retry(x.p,x.key)),hint(x.error)))),
   ids.length>0&&h('div',{className:'mg-columns mg-primary',key:'main'+ids.join()},h(Queue,{results,go,retry}),h(Signals,{results,go,round})),
   selection>0&&project&&pages.Reports&&h(pages.Reports,{...props,key:selection,p:selection,project}),
   ids.length>0&&h(Overview,{key:'overview'+ids.join(),ids,data,select,go,anchor}),
   ids.length>0&&h('div',{className:'mg-columns',key:ids.join()},h(Problems,{results,go}),h(Team,{results,go})))
 }
 pages.Management=Management
})();

;
;(()=>{
  const types={daily:['个人日报','今日进展、待审查事项和下一步'],weekly:['项目周报','本周交付、未完成事项和风险'],morning:['项目晨报','昨日以来的进展、阻塞和今日优先事项']}
  const pad=n=>String(n).padStart(2,'0')
  const date=d=>`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`
  function period(kind,end=new Date()){
    const start=new Date(end)
    start.setHours(0,0,0,0)
    start.setDate(start.getDate()-(kind==='weekly'?(start.getDay()+6)%7:kind==='morning'?1:0))
    const before=new Date(start);before.setDate(before.getDate()-1)
    const label=`${date(start)} 00:00 至 ${date(end)} ${pad(end.getHours())}:${pad(end.getMinutes())}:${pad(end.getSeconds())}（${Intl.DateTimeFormat().resolvedOptions().timeZone||'本地时间'}）`
    return {start,end,label,after:date(before)}
  }
  // Preserve any pages already read when a later page fails or GitLab repeats a page.
  async function source(spec,range,alive){
    const {path,query,stamp}=spec,seen=new Set(),rows=[]
    let warning='',invalid=0
    for(let page=1;page<=5;page++){
      if(!alive())break
      try{
        const batch=await api(path,{...query,per_page:100,page})
        if(!Array.isArray(batch))throw Error('无效响应')
        const prior=seen.size
        for(const row of batch){
          if(!Number.isSafeInteger(row?.id)){invalid++;continue}
          if(seen.has(row.id)){warning='分页存在重复，已去重';continue}
          seen.add(row.id)
          if(stamp){
            const t=Date.parse(row[stamp])
            if(!Number.isFinite(t)){invalid++;continue}
            if(t<range.start||t>range.end)continue
          }
          rows.push(row)
        }
        if(batch.length<100)break
        if(prior===seen.size){warning='分页重复，已停止';break}
        if(page===5)warning='仅检查前 500 条'
      }catch{warning=`第 ${page} 页读取失败`;break}
    }
    if(invalid)warning=[warning,`${invalid} 条缺少编号或时间`].filter(Boolean).join('，')
    const records=[]
    let unknown=0,blocked=0
    if(spec.snapshot&&spec.page==='mr'){
      // Bound the expensive detail/approval probes and identify the unverified tail.
      for(let i=0;i<Math.min(rows.length,30)&&alive();i+=3){
        const decisions=await Promise.all(rows.slice(i,i+3).map(async row=>{
          try{return await pages.loadDecision({...row,project_id:row.project_id||spec.p},spec.user,spec.project)}catch{return null}
        }))
        decisions.forEach((d,j)=>{
          if(!d||d.key==='unknown'||d.errors?.length)unknown++
          if(d?.blockingFailure)blocked++
          if(!d||!['mine','maintainer','merged','closed'].includes(d.key))records.push([rows[i+j],[d?.label||'待核实',...(d?.reasons||[])].join(' · '),d?.blockingFailure])
        })
      }
      if(rows.length>30)warning=[warning,'仅核对前 30 条 MR 的当前检查'].filter(Boolean).join('，')
    }else for(const row of rows){
      if(spec.snapshot){
        const risk=pages.issueRisk?.(row)
        if(!risk){unknown++;records.push([row,'待核实'])}
        else if(risk.blocked||risk.overdue||risk.milestoneOverdue){
          if(risk.blocked)blocked++
          records.push([row,risk.reasons.join('、'),risk.blocked])
        }
      }else if(spec.page)records.push([row,row.status==='failed'?'期间失败':''])
      else if(row.target_iid&&['Issue','MergeRequest'].includes(row.target_type))records.push([{...row,iid:row.target_iid},''])
    }
    if(unknown)warning=[warning,`${unknown} 条风险待核实`].filter(Boolean).join('，')
    if(spec.page==='pipeline')records.sort(([a],[b])=>Number(b.status==='failed')-Number(a.status==='failed'))
    if(spec.snapshot)records.sort((a,b)=>Number(!!b[2])-Number(!!a[2]))
    const refs=records.flatMap(([row,reason])=>{
      const page=spec.page||(row.target_type==='Issue'?'issue':'mr'),p=spec.p||row.project_id,id=page==='pipeline'?row.id:row.iid
      if(!Number.isSafeInteger(p)||!Number.isSafeInteger(id))return []
      const project=spec.project?.path_with_namespace||row.references?.full?.split(/[#!]/)[0]||`项目 ${p}`
      return [{page,p,id,label:`${project} ${page==='mr'?'!':page==='pipeline'?'流水线 #':'#'}${id}${reason?' · '+reason:''}`}]
    })
    if(refs.length<records.length)warning=[warning,'部分记录缺少定位信息'].filter(Boolean).join('，')
    const describe=spec.snapshot?(warning&&!rows.length?'风险待核实':`已读取项中${spec.page==='mr'?'必要检查失败':'明确受阻'} ${blocked} 条，含其他风险或待核实共 ${records.length} 条`):spec.describe(rows)
    const count=warning?(rows.length?`至少 ${rows.length}`:'未知'):String(rows.length)
    return {name:spec.name,warning,count,refs,snapshot:spec.snapshot,available:!warning||rows.length>0,line:`${spec.name} ${count} 条${describe?'，'+describe:''}${warning?'（不完整，'+warning+'）':''}`}
  }
  function sources({p,user,project},range){
    const root=p?`/projects/${p}`:''
    const events={p,project,name:p?'项目动态':'我的动态',path:(root||`/users/${user.id}`)+'/events',query:{after:range.after,sort:'desc'},stamp:'created_at',describe:xs=>{
      if(!xs.length)return ''
      const count=re=>xs.filter(x=>re.test(x.action_name)).length
      return `其中推送 ${count(/^pushed/)} 次、评论 ${count(/^commented/)} 次、合并 ${count(/^merged/)} 次`
    }}
    const snapshot={scope:'all',state:'opened',order_by:'updated_at',sort:'desc'}
    const current=[
      {name:p?'开放 Issue':'分配给我的开放 Issue',page:'issue',path:root+'/issues',query:p?snapshot:{...snapshot,assignee_id:user.id}},
      {name:p?'开放 MR':'指定我审查的开放 MR',page:'mr',path:root+'/merge_requests',query:p?snapshot:{...snapshot,reviewer_id:user.id}}].map(s=>({...s,p,project,user,snapshot:true}))
    if(!p)return [events,...current]
    const query={scope:'all',state:'all',updated_after:range.start.toISOString(),updated_before:range.end.toISOString(),order_by:'updated_at',sort:'desc'}
    const within=s=>Date.parse(s)>=range.start&&Date.parse(s)<=range.end
    return [events,
      {p,project,page:'issue',name:'更新的 Issue',path:root+'/issues',query,stamp:'updated_at',describe:xs=>xs.length?`其中关闭 ${xs.filter(x=>within(x.closed_at)).length} 条`:''},
      {p,project,page:'mr',name:'更新的 MR',path:root+'/merge_requests',query,stamp:'updated_at',describe:xs=>xs.length?`其中合并 ${xs.filter(x=>within(x.merged_at)).length} 条`:''},
      {p,project,page:'pipeline',name:'更新的流水线',path:root+'/pipelines',query:{updated_after:query.updated_after,updated_before:query.updated_before,order_by:'updated_at',sort:'desc'},stamp:'updated_at',describe:xs=>{
        const failed=xs.filter(x=>x.status==='failed')
        return xs.length?`期间失败 ${failed.length} 条，不代表当前阻塞`:''
      }},...current]
  }
  const sections=['期间变化','截至当前仍受阻 · 风险与待核实项']
  async function deliver(props,kind,range,results){
    const [title,focus]=types[kind]
    const summary=`根据以下 GitLab 可见数据分两段撰写${title}，概括${focus}。注明统计范围和缺失来源，保留项目与编号，不推测未记录的工作，不把历史失败、逾期或待核实当成当前阻塞。\n${range.label}，编号每类最多列 4 个。\n`+sections.map((title,i)=>[title,...results.filter(x=>+!!x.snapshot===i).map(x=>[x.line,...x.refs.slice(0,4).map(r=>r.label),x.refs.length>4?'其余编号已省略':''].filter(Boolean).join('；'))].join('\n')).join('\n')
    // askAI only includes its prompt argument, not arbitrary extra context.
    if(props.p)return pages.askAI({...props,route:{page:'overview',p:props.p}},summary,null,{previewed:true})
    const sessionId=await conversationId(props.sessionId)
    if(!sessionId)throw Error('请先打开 DSH 对话')
    await pages.syncAI({...props,sessionId,route:{page:'home'}})
    const text=`请为 @${props.user.username} ${summary}`
    const response=await ctx.sessions.using(sessionId,{source:'controllerOperation'},async ref=>{
      const {session}=await ref.ready
      if(props.account?.sessionId&&props.account.sessionId!==authSessionId)throw Error('账号已改变，请重新核对')
      return session.prompt([{type:'text',text}],'queue')
    })
    if(!response.ok)throw Error(response.error?.message||'发送失败，请重新打开对话')
    if(activeChats.delete(sessionId))signal('gl-chat',{sessionId,clear:true})
    await ctx.uiWorkspace.openSession(sessionId);ctx.layout.selectPanel(null);signal('closeSide')
  }
  function Preview({props,kind,close}){
    const [range,reset]=React.useState(()=>period(kind)),[results,set]=React.useState([]),[error,fail]=React.useState('')
    React.useEffect(()=>{
      let live=true
      sources(props,range).forEach((spec,i)=>source(spec,range,()=>live).then(result=>{
        if(live)set(old=>{const next=old.slice();next[i]={...result,range};return next})
      }))
      return ()=>{live=false}
    },[range])
    const specs=sources(props,range),ready=specs.every((_,i)=>results[i]?.range===range),partial=results.some(r=>r?.warning)
    const reference=({page,p,id,label},j)=>h('span',{key:j},btn(label,()=>props.go(page,{p,id}),'link'))
    return h('section',{className:'gl-report-preview','aria-label':types[kind][0]},
      h('div',{className:'row'},h('strong',null,types[kind][0]),props.project?.path_with_namespace||'@'+props.user.username,btn('收起',close,'link')),
      h('div',{className:'muted'},range.label),
      ...sections.map((title,n)=>h('div',{key:title},h('strong',null,title),h('ul',null,specs.map((s,i)=>{
        if(+!!s.snapshot!==n)return null
        const r=results[i]
        return h('li',{key:s.name,className:r?.warning?'warn':''},r?.line||`${s.name} 加载中…`,r&&r.range!==range&&'（上次结果，刷新中…）',
          r?.refs.length>0&&h('div',{className:'row'},r.refs.slice(0,4).map(reference)),
          r?.refs.length>4&&h('details',null,h('summary',null,`另 ${r.refs.length-4} 条引用（不发送）`),h('div',{className:'row'},r.refs.slice(4).map(reference))))
      })))),
      h('div',{className:'muted'},props.p?'按动态创建时间和事项最近更新时间统计。':'动态按创建时间统计，开放事项为当前跨项目快照。','仅含账号可见数据，当前风险不限更新时间。仅将以上范围、计数、风险和每类前 4 个引用发到 DSH 对话生成草稿。'),
      partial&&h('div',{role:'status'},'部分来源不完整，报告会注明缺失情况。'),
      error&&h('div',{role:'alert'},error),
      h('div',{className:'row'},btn(partial?'重试':'刷新',()=>{fail('');reset(period(kind))},'',!ready),btn(ready?'交给 DSH 撰写':`正在汇总 ${results.filter(r=>r?.range===range).length}/${specs.length}`,async()=>{fail('');try{await deliver(props,kind,range,results)}catch(e){fail(e.message||'发送失败，可保留预览并重试')}},'primary',!ready||!results.some(r=>r?.available))))
  }
  pages.Reports=props=>{
    const [kind,select]=React.useState(null)
    const choices=props.p?['weekly','morning']:['daily']
    return h('div',{className:'gl-reports'},h('div',{className:'row'},...choices.map(k=>h('button',{key:k,type:'button','aria-expanded':kind===k,onClick:()=>select(kind===k?null:k)},'AI '+types[k][0]))),
      choices.includes(kind)&&h(Preview,{key:[props.server,props.user.id,props.account?.sessionId,props.p,kind].join('/'),kind,props,close:()=>select(null)}))
  }
})();

;
// Only object identifiers survive reauthentication. Never revive drafts or a pending command.
function safeDestination(route){
 const {p,id,page}=route
 if(!p||!['issue','mr','pipeline','milestone','develop','issues','boards','mrs','pipelines','overview'].includes(page))return {page:'home'}
 if(id==='new'||page==='develop'&&!id)return {page:'overview',p}
 return {page:page==='develop'?'issue':page,p,...(id?{id}:{})}
}
const detailRoute=r=>['mr','issue','pipeline','milestone'].includes(r.page)&&Number(r.id)>0
function visibleFrames(stack){
 let i=stack.length-1
 while(i>0&&detailRoute(stack[i])&&stack.length-i<5)i--
 return stack.slice(i)
}
function projectDestination(route,p){
 if(route.target==='issue'&&route.id==='new')return ['issue',{p,id:'new'}]
 return [route.target==='mrs'?'mrs':'boards',{p}]
}
const projectScopes={all:'全部可见',membership:'我参与的',starred:'我的收藏'}
function projectQuery(scope,text,page){
 const search=text.trim()
 return {simple:true,page,per_page:30,order_by:'last_activity_at',sort:'desc',...(search?{search,search_namespaces:true}:{}),...(scope==='membership'||scope==='starred'?{[scope]:true}:{})}
}
function projectIdentity(x){
 const path=x.path_with_namespace||x.path||`项目 ID ${x.id}`
 const name=x.name||path.split('/').pop()
 const activity=Date.parse(x.last_activity_at)
 return {path,name,activity:Number.isFinite(activity)?new Date(activity).toLocaleDateString('zh-CN',{year:'numeric',month:'2-digit',day:'2-digit'}):null}
}
function ProjectChoice({project,action,open}){
 const {path,name,activity}=projectIdentity(project)
 return h('button',{type:'button',className:'gl-choice',onClick:open,'aria-label':`${action}：${name}，${path}${project.archived?'，已归档':''}`},
  avatar({...project,name},34),h('span',{className:'gl-choice-info'},h('strong',null,name,project.archived&&h('small',null,'已归档')),h('small',{dir:'auto'},path)),
  activity?h('time',{dateTime:project.last_activity_at,title:new Date(project.last_activity_at).toLocaleString('zh-CN')},activity):h('small',null,'暂无记录'),glyph('next',16))
}
function SelectProject({route,go,onQuery,prior}){
 const [q,edit]=React.useState(prior?.text||''),[scope,choose]=React.useState(prior?.scope||'all'),input=React.useRef(null)
 const [search,set]=React.useState(q.trim())
 React.useEffect(()=>{const timer=setTimeout(()=>set(q.trim()),250);return ()=>clearTimeout(timer)},[q])
 const feed=useFeed(page=>api('/projects',projectQuery(scope,search,page)),[search,scope],30)
 const action=route.target==='issue'?'新建 Issue':`查看${mainTabs[route.target]}`
 const reset=()=>{edit('');set('');input.current?.focus()}
 const pending=q.trim()!==search
 const change=key=>{choose(key);set(q.trim())}
 return h('section',{className:'gl-picker'},
  h('div',{className:'gl-picker-head'},h('div',null,h('h1',null,'选择项目'),h('p',null,route.target==='issue'?'在所选项目中新建 Issue':`打开所选项目的${mainTabs[route.target]}`)),
   h('form',{role:'search',onSubmit:e=>{e.preventDefault();set(q.trim())}},glyph('search'),
    h('input',{ref:input,type:'search',value:q,placeholder:'搜索项目名称或路径','aria-label':'搜索项目名称或路径',onChange:e=>edit(e.target.value),onKeyDown:e=>{if(e.key==='Escape'&&q&&!e.nativeEvent?.isComposing){e.preventDefault();e.stopPropagation();reset()}}}),
    q&&btn('清空',reset,'link'))),
  h('div',{className:'gl-picker-scopes',role:'group','aria-label':'项目范围'},Object.entries(projectScopes).map(([key,label])=>h('button',{type:'button',key,'aria-pressed':scope===key,onClick:()=>change(key)},label))),
  pending?h('p',{role:'status'},'正在搜索…'):loadView(feed,items=>items.length?h(React.Fragment,null,
   h('div',{className:'gl-choice-caption'},h('span',{role:'status'},`${feed.hasMore?'已加载':'共'} ${items.length} 个项目`),h('span',null,'最近活动')),
   items.map(project=>h(ProjectChoice,{project,key:project.id,action,open:()=>{onQuery?.({scope,text:search});go(...projectDestination(route,project.id))}})),h(FeedEnd,{feed})):
   h('div',{className:'gl-picker-empty',role:'status'},h('strong',null,search?`没有找到与“${search}”匹配的项目`:scope==='starred'?'还没有收藏项目':scope==='membership'?'还没有参与的项目':'当前账号没有可见项目'),
    search?btn('清空搜索',reset,'link'):scope==='all'?h('p',null,'请核对登录账号，或联系项目成员申请访问权限。'):null,
    scope!=='all'&&btn('查看全部可见项目',()=>change('all'),'link'))))
}
function SessionItem({link,go,user,sessionId}){
 const {p,id,branch,mr}=link,base='/projects/'+enc(p)
 const result=useLoad(async()=>{
  const [project,issue,related]=await Promise.allSettled([api(base),id?api(`${base}/issues/${id}`):null,id?all(`${base}/issues/${id}/related_merge_requests`):[]])
  const rows=(related.value||[]).filter(m=>m.state==='opened')
  if(mr&&!rows.some(m=>m.iid===mr&&m.project_id===p))rows.push({project_id:p,iid:mr})
  const states=await Promise.allSettled(rows.map(m=>pages.loadDecision(m,user,m.project_id===p?project.value:undefined)))
  return {project:project.value,issue:issue.value,rows,states,partial:[project,issue,related,...states].some(x=>x.status==='rejected'||x.value?.errors?.length)}
 },[p,id,branch,mr,sessionId])
 return h('section',{className:'gl-current stack'},h('strong',null,`项目 ${p} · ${branch||'未绑定分支'}`),
 loadView(result,({project,issue,rows,states,partial})=>h(React.Fragment,null,
 h('b',null,project?.path_with_namespace,id&&` #${id} ${issue?.title||''}`),
 rows.map((m,i)=>{const d=states[i].value,run=d?.current
 return h('div',{className:'row',key:`${m.project_id}:${m.iid}`},btn(`!${m.iid} ${d?.mr?.title||m.title||''}`,()=>go('mr',{p:m.project_id,id:m.iid}),'link'),badge(d?.label||'待核实',d?.blockingFailure?'bad':''),run?.id&&btn(`CI · ${run.status}`,()=>go('pipeline',{p:run.project_id||m.project_id,id:run.id}),'link'))}),
 partial&&h('div',{className:'row warn'},'部分关联待核实',btn('重新核对',result.reload)))),
 h('div',{className:'row'},btn('继续开发',()=>go('develop',{p,id,branch,sourceSession:sessionId}),'primary'),id&&btn('议题详情',()=>go('issue',{p,id})),btn('查看提交',()=>go('commits',{p,ref:branch}),'link')))
}
function SessionWork(props){
 const {sessionId,go}=props,links=useLoad(()=>rpc('dev.links',{sessionId}),[sessionId])
 return h('div',{className:'stack'},h('h1',null,'当前会话'),loadView(links,rows=>rows.length?rows.map((link,i)=>h(SessionItem,{...props,key:i,link})):h('p',null,'当前会话没有绑定开发记录。')),btn('浏览项目',()=>go('projects')))
}
function NavMenu({leave,go}){
 const ref=React.useRef(null)
 return h('details',{className:'gl-switch',ref,onBlur:e=>{if(e.relatedTarget&&!ref.current.contains(e.relatedTarget))ref.current.open=false}},
 h('summary',{'aria-label':'GitLab 导航',title:'项目、我的工作和待办'},h(Mark,{size:22}),'GitLab ▾'),
 h('div',{className:'stack'},...Object.entries({projects:'项目',work:'我的工作',todos:'GitLab 待办',activity:'活动动态',settings:'账号设置'}).map(([key,label])=>btn(label,()=>{ref.current.open=false;return leave(()=>go(key))}))))
}
Object.assign(pages,{selectProject:SelectProject,sessionWork:SessionWork})
function RouteFrame({route,active,drawer,leave,back,shared,dirty,queries}){
 const {page,p}=route,{user,server,go,sessionId,compact}=shared
 const project=useLoad(()=>user&&p&&page!=='search'?api('/projects/'+enc(p)):null,[user?.id,server,p,page])
 const props={...shared,onQuery:active?shared.onQuery:undefined,route,project:project.data,ask:(...args)=>pages.askAI(props,...args)}
 const ref=React.useRef(null),focus=React.useRef(),nav=React.useRef(),[changed,mark]=React.useState(false)
 useSignal('recordsChanged',path=>{
  if(!active&&(!p||path.startsWith(`/projects/${p}/`)))mark(true)
  if(active&&p&&path.startsWith(`/projects/${p}/`)&&['mr','issue'].includes(page)&&path.includes('/'+(page==='issue'?'issues':'merge_requests')+(route.id==='new'?'':'/'+route.id)))dirty.current.clear()
 })
 useSignal('refreshData',()=>mark(false))
 React.useEffect(()=>{if(active&&user&&(!p||project.data)&&!activeChats.has(sessionId)&&page!=='sessionWork')Promise.resolve(pages.syncAI?.(props)).catch(notify)},[active,user?.id,sessionId,route,project.data])
 React.useLayoutEffect(()=>{
  if(!active)return
  if(focus.current?.isConnected)focus.current.focus({preventScroll:true})
  else if(drawer||focus.current)ref.current.focus({preventScroll:true})
  nav.current?.querySelector('[aria-current]')?.scrollIntoView({block:'nearest',inline:'nearest'})
 },[active,drawer])
 const selected=({issue:'issues',mr:'mrs',pipeline:'pipelines',milestone:'milestones',develop:'branches'})[page]||page
 const render=()=>{
  const View=page==='ai'?(p?pages.overview:pages.projects):pages[page]
  if(!View)return btn('返回首页',()=>go('home'))
  const heading=({projects:'项目',work:'我的工作',todos:'待办',search:'搜索 GitLab',members:'项目成员',activity:'活动动态',mr:route.id==='new'?'发起合并请求':null})[page]
  return h('div',{className:'gl-content gl-page-'+page,onInput:e=>{if(e.target.matches('textarea')||e.target.closest('.gl-branch-form')||(['mr','issue'].includes(page)&&e.target.matches('input[type=text],input:not([type]),select,input[type=checkbox]')))dirty.current.add(e.target)}},heading&&h('h1',null,heading),h(View,page==='selectProject'?{...props,prior:queries.current.get(route)}:props))
 }
 return h('section',{ref,tabIndex:-1,inert:!active||undefined,onFocus:e=>{if(active)focus.current=e.target},className:'gl-frame'+(drawer?' gl-drawer':''),'aria-label':chatTitle(route)},
 drawer&&h('div',{className:'row gl-return'},btn('‹ 返回',()=>leave(back),'link'),h('strong',null,chatTitle(route)),h('small',null,project.data?.path_with_namespace)),
 p&&project.data&&h(ProjectBar,{props,leave}),
 p&&!drawer&&page!=='search'&&h('nav',{ref:nav,className:'gl-nav','aria-label':'当前项目'},Object.entries(projectTabs).filter(([key])=>!['branches','commits'].includes(key)).map(([key,label])=>h('button',{type:'button',key,'aria-current':selected===key?'page':undefined,onClick:()=>page!==key&&go(key,['boards','issues'].includes(key)?queries.current.get(route)||{p}:{p})},label)),
 h('select',{value:['branches','commits'].includes(selected)?selected:'','aria-label':'代码',onChange:e=>go(e.target.value,{p})},h('option',{disabled:true,value:''},'代码'),h('option',{value:'branches'},'分支'),h('option',{value:'commits'},'提交')),
 h('select',{className:'gl-project-more',value:'','aria-label':'更多项目功能',onChange:e=>{const key=e.target.value;go(key,key==='boards'?queries.current.get(route)||{p}:{p})}},h('option',{disabled:true,value:''},'更多'),Object.entries(projectTabs).map(([k,label])=>h('option',{value:k,key:k},label)))),
 changed&&h('div',{className:'row gl-crumb',role:'status'},'记录已更新，当前保留原列表。',btn('刷新结果',()=>leave(shared.refresh),'link')),
 h('div',{className:'gl-body'},p&&page!=='search'?loadView(project,render):render()))
}

;
const panelId='gitlab-workspace'
function slot(name,props,Component){ctx.slots.inject(name,()=>ctx.slots.register({name,...props},Component))}
function Mark({size=20}){return h('svg',{width:size,height:size,viewBox:'4 3 28 30',fill:'none',stroke:'#ed6729',strokeWidth:2.7,'aria-hidden':true},h('path',{d:'M11 12v12m0-3c0-7 14-2 14-9'}),...[9,27,9].map((cy,i)=>h('circle',{key:i,cx:i===2?25:11,cy,r:3,stroke:i===2?'#f68b23':'#dc4e21'})))}
function Feedback(){
 const [msg,set]=React.useState(''),[queue,change]=React.useState([]),ref=React.useRef(),pending=queue[0]
 useSignal('notice',set);useSignal('confirm',c=>change(q=>[...q,c]))
 useSignal('reauth',()=>{set('');for(const item of queue)item.resolve(false);change([]);activeChats.clear();signal('clearChats')})
 React.useEffect(()=>{if(!msg||/失败|错误|无法|异常|未成功|待核|超时|权限|失效/.test(msg))return;const t=setTimeout(()=>set(''),8000);return ()=>clearTimeout(t)},[msg])
 React.useEffect(()=>{if(pending){ref.current.showModal();ref.current.querySelector('button')?.focus()}},[pending])
 function finish(ok){pending.resolve(ok);ref.current.close();change(q=>q.slice(1))}
 return h('div',{className:'glw gl-feedback'},msg&&h('div',{role:'alert',className:'row gl-notice'},msg,btn('关闭',()=>set(''))),pending&&h('dialog',{ref,onCancel:e=>{e.preventDefault();finish(false)},'aria-labelledby':'gl-confirm-title'},h('h3',{id:'gl-confirm-title'},pending.detail?pending.message:'确认 GitLab 操作'),h('div',{className:'gl-impact'},pending.detail||pending.message),h('div',{className:'row gl-confirm-actions'},btn('取消',()=>finish(false)),btn(pending.confirmLabel,()=>finish(true),'primary'))))
}
const mainTabs={home:'工作台',boards:'Issue 看板',mrs:'合并请求',management:'项目管理'}
function glyph(name,size=18){
 const paths={search:'M17 17l4 4M19 10.5a8.5 8.5 0 1 1-17 0 8.5 8.5 0 1 1 17 0',refresh:'M20 5v6h-6M20 11a8 8 0 1 0-2 6.5',back:'M15 5l-7 7 7 7',next:'M9 5l7 7-7 7',adjust:'M3 7h5m4 0h9M3 17h10m4 0h4M12 7a2 2 0 1 1-4 0 2 2 0 1 1 4 0m5 10a2 2 0 1 1-4 0 2 2 0 1 1 4 0',issues:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 8v5m0 3v.1',comments:'M4 17a8 8 0 0 1-1-5.5 9 8 0 1 1 6 7.5L3 21zM8 11h8m-8 3h5',mine:'M6 7v10M4 5a2 2 0 1 0 4 0 2 2 0 1 0-4 0M4 19a2 2 0 1 0 4 0 2 2 0 1 0-4 0M16 19a2 2 0 1 0 4 0 2 2 0 1 0-4 0M18 17v-7q0-5-5-5h-1m3-3-3 3 3 3',ready:'M4 12l5 5L20 6',review:'M2 12q10-15 20 0-10 15-20 0M15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0',failed:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M9 9l6 6m0-6-6 6',todos:'M3 13l3-9h12l3 9v6H3zM3 13h5l2 3h4l2-3h5',activity:'M2 12h5l3-8 4 16 3-8h5'}
 return h('svg',{width:size,height:size,viewBox:'0 0 24 24',fill:'none',stroke:'currentColor',strokeWidth:1.8,strokeLinecap:'round',strokeLinejoin:'round','aria-hidden':true},h('path',{d:paths[name]||paths.issues}))
}
const projectTabs={overview:'概览',issues:'Issue',boards:'看板',mrs:'合并请求',milestones:'里程碑',pipelines:'流水线',branches:'分支',commits:'提交',activity:'动态',members:'成员'}
function ResumeMR({p,user,open}){
 const result=useLoad(async()=>{
  const base=`/projects/${p}/merge_requests`,q={state:'opened',scope:'all',order_by:'updated_at',sort:'desc',per_page:8}
  const recent=pref('mr:'+p,[])
  const results=await Promise.allSettled([recent.length?api(base,{...q,iids:recent}):[],api(base,{...q,author_id:user.id}),api(base,{...q,reviewer_id:user.id}),api(base,q)])
  const seen=new Set(),groups=[]
  results.forEach(({value},i)=>{
   if(!value)return
   if(!i)value.sort((a,b)=>recent.indexOf(a.iid)-recent.indexOf(b.iid))
   const rows=value.filter(m=>!seen.has(m.iid)&&seen.add(m.iid))
   if(rows.length)groups.push({title:['最近查看','我创建的','待我审查','项目中进行的 MR'][i],rows})
  })
  return {groups,partial:results.some(r=>r.status==='rejected')}
 },[p,user.id])
 return loadView(result,({groups,partial})=>h('div',{className:'gl-resume'},partial&&h('div',{className:'error'},'部分列表读取失败',btn('重试',result.reload)),!partial&&!groups.length&&h('p',null,'暂无开放的合并请求'),groups.map(g=>h('section',{key:g.title},h('small',null,g.title),g.rows.map(m=>h('button',{key:m.iid,onClick:()=>open('mr',{id:m.iid})},h('b',{className:'row'},avatar(m.author,22),`!${m.iid}  ${m.title}`),h('small',null,`${m.source_branch} → ${m.target_branch}`))))),btn('全部合并请求',()=>open('mrs'),'link')))
}
const chatTypes={issue:'Issue',mr:'MR',milestone:'里程碑',pipeline:'流水线',overview:'项目',boards:'看板',commits:'提交',branches:'分支',develop:'开发'}
function chatTitle(r){
 const name=chatTypes[r.page]||projectTabs[r.page]||'GitLab'
 return name+(r.id&&r.id!=='new'?' '+(r.page==='mr'?'!':'#')+r.id:'')
}
async function conversationId(known){
 if(known||currentSession)return known||currentSession
 ctx.layout.selectPanel(null)
 for(let n=0;n<40&&!currentSession;n++)await new Promise(done=>setTimeout(done,50))
 if(!currentSession)throw Error('请打开一个 DSH 对话，然后从右上角 GitLab 继续。')
 return currentSession
}
async function handoff(props){
 const {route,project,user,server}=props
 const sessionId=await conversationId(props.sessionId)
 if(!sessionId)throw Error('请先打开 DSH 对话')
 await pages.syncAI({...props,sessionId})
 const target={sessionId,route:{page:route.page,p:route.p,id:route.id,branch:route.branch,ref:route.ref},project:project?.path_with_namespace,server,userId:user.id}
 activeChats.set(sessionId,target)
 signal('gl-chat',target)
 await ctx.uiWorkspace.openSession(sessionId)
 ctx.layout.selectPanel(null)
 signal('closeSide')
}
const activeChats=new Map()
function ProjectBar({props,leave}){
 const {route,user,project,go,sessionId}=props,{p,page,id}=route
 const [show,toggle]=React.useState(false),ref=React.useRef(null)
 React.useEffect(()=>{toggle(false);if(page==='mr'&&Number(id)>0){const key='mr:'+p;savePref(key,[Number(id),...pref(key,[]).filter(n=>n!==Number(id))].slice(0,5))}},[route])
 React.useEffect(()=>{if(!show)return;const outside=e=>{if(!ref.current?.contains(e.target))toggle(false)};document.addEventListener('pointerdown',outside);return ()=>document.removeEventListener('pointerdown',outside)},[show])
 const open=(next,params={})=>{toggle(false);return leave(()=>go(next,{p,...params}))}
 const issue=page==='issue'&&+id>0?+id:page==='develop'?id:undefined
 async function startMR(){
   const linked=sessionId||issue?await rpc('dev.links',{p,...(issue?{id:issue}:{sessionId})}):[]
   if(linked.length>1&&!route.branch&&issue)return open('develop',{id:issue})
   const link=route.branch?linked.find(x=>x.branch===route.branch):linked.length===1?linked[0]:null,branch=route.branch||(page==='commits'&&route.ref)||link?.branch||''
   const source=branch===project.default_branch?'':branch
   const issueId=issue||(source&&source===link?.branch&&link.id)
   open('mr',{id:'new',issueId,draft:{source_branch:source,target_branch:(source&&source===link?.branch&&link.base)||project.default_branch,title:source,description:issueId?`#${issueId}`:''}})
 }
 const trigger=(key,label)=>h('button',{type:'button',className:key==='create'?'primary':'','aria-expanded':show===key,onClick:()=>toggle(show===key?false:key)},label,h('svg',{width:12,height:12,viewBox:'0 0 12 12','aria-hidden':true},h('path',{d:'M2 4l4 4 4-4',stroke:'currentColor',strokeWidth:1.5,fill:'none'})))
 return h('div',{className:'gl-projectbar'},btn(project.path_with_namespace,()=>open('overview'),'gl-path'),
  h('div',{className:'gl-shortcuts',ref,onKeyDown:e=>{if(e.key==='Escape'&&show){e.stopPropagation();ref.current.querySelector('[aria-expanded=true]')?.focus();toggle(false)}},onBlur:e=>{if(e.relatedTarget&&!ref.current.contains(e.relatedTarget))toggle(false)}},
   id!=='new'&&btn('在 DSH 中聊',()=>leave(()=>handoff(props)),'gl-chat-start'),
   h('div',null,trigger('resume','继续 MR'),show==='resume'&&h(ResumeMR,{p,user,open})),
   h('div',{className:'gl-create'},trigger('create','新建'),show==='create'&&h('div',{className:'gl-create-options'},
    btn('新建 Issue',()=>open('issue',{id:'new',draft:{milestone_id:page==='milestone'&&+id>0?+id:undefined}}),'',page==='issue'&&id==='new'),
    btn('创建分支',()=>open('branches',{create:true,issue,ref:page==='commits'?route.ref:undefined})),
    btn('发起 MR',startMR,'',page==='mr'&&id==='new')))))
}
function Workspace({sessionId,compact=false,close}){
 const initial=()=>compact?{page:'sessionWork'}:lastRoute
 const [stack,setStack]=React.useState(()=>[initial()]),route=stack.at(-1),{page,p}=route
 const [view,onView]=React.useState(route.view||'personal'),[managed,onProject]=React.useState(0)
 const dirty=React.useRef(new Set()),restore=React.useRef(null),identity=React.useRef(),root=React.useRef(null)
 const queries=React.useRef(new WeakMap()),onQuery=React.useCallback(q=>{queries.current.set(route,q)},[route])
 const leave=React.useCallback(async action=>{
  const edits=[...dirty.current].some(el=>el.isConnected&&(el.type==='checkbox'||el.value.trim()))
  if(!edits||await confirmAction('当前输入尚未保存。确定放弃输入并离开？')){dirty.current.clear();return action()}
 },[])
 const account=useLoad(async()=>{
  const [status,cap]=await Promise.all([rpc('auth.status'),rpc('system.ping',{capabilities:true})])
  if(!cap?.identity||!cap.rebind)throw Error('GitLab 工作台前后端版本不匹配。请更新完整 1.2.2 插件并重新启动 DSH，再重试。')
  return status
 },[],false)
 const user=account.data?.user,server=account.data?.server,owner=user&&server+'/'+user.id
 const reauth=invalidateIdentity
 useSignal('reauth',reason=>{
  if(reason==='logout')restore.current=null
  else if(identity.current)restore.current={owner:identity.current,route:safeDestination(page==='settings'?stack.at(-2)||route:route)}
  identity.current=null;dirty.current.clear();onProject(0);setStack([initial()]);account.reload()
 })
 React.useLayoutEffect(()=>{
  if(!owner)return
  identity.current=owner
  const prior=restore.current;restore.current=null
  if(prior?.owner===owner){setStack([prior.route]);if(!compact)lastRoute=prior.route}
 },[owner,account.data?.sessionId])
 if(user){avatarBase=server;scope=owner;authSessionId=account.data.sessionId;readOnlyAccount=account.data.readOnly||account.data.scope==='read_api'}
 const refresh=async()=>{
  resetReads();const updated=await rpc('auth.status',{verify:true})
  if(updated.sessionId!==account.data.sessionId||updated.user?.id!==user?.id||updated.server!==server||updated.error)return reauth('refresh')
  signal('refreshData')
 }
 const go=React.useCallback((page,params={})=>leave(()=>{
  if(owner!==scope||account.data?.sessionId!==authSessionId)return
  const next={...params,page}
  if(route.sourceSession&&!next.sourceSession)next.sourceSession=route.sourceSession
  if(!compact)lastRoute=next
  setStack(old=>[...old.slice(-39),next])
 }),[compact,owner,account.data?.sessionId,route,leave])
 useSignal('navigate',r=>{if(!compact&&user)leave(()=>go(r.page,r))})
 const back=()=>{if(stack.length<2)return;if(!compact)lastRoute=stack.at(-2);setStack(stack.slice(0,-1))}
 const active=page==='home'?(view==='management'?'management':'home'):page==='selectProject'?(route.target==='issue'?'home':route.target):page==='mr'?'mrs':page
 const select=key=>{
  if(page==='selectProject'&&route.target===key)return
  if(key==='management'||key==='home')return go('home',{view:key==='home'?'personal':'management'})
  const project=active==='management'?managed:p
  return project?go(key,key==='boards'&&page==='issues'?queries.current.get(route)||{p:project}:{p:project}):go('selectProject',{target:key})
 }
 const nav=h('nav',{className:'gl-nav','aria-label':'工作台'},Object.entries(mainTabs).map(([key,label])=>h('button',{type:'button',key,'aria-current':active===key?'page':undefined,onClick:()=>leave(()=>select(key))},label)))
 const iconButton=(name,label,action)=>h('button',{className:'gl-icon',title:label,'aria-label':label,onClick:()=>leave(action)},glyph(name))
 const frames=visibleFrames(stack),shared={go,onView,onQuery,onProject,user,server,refresh,sessionId:route.sourceSession||sessionId,compact,account:account.data,reauth}
 const keys=e=>{
  if(e.defaultPrevented||e.isComposing||e.key!=='Escape')return
  const menu=e.target.closest('details[open]')
  if(menu){menu.open=false;menu.querySelector('summary')?.focus()}
  else if(stack.length>1)leave(back)
  else if(compact)leave(close)
  else return
  e.preventDefault();e.stopPropagation()
 }
 React.useLayoutEffect(()=>{if(!compact)return;const origin=document.activeElement;root.current.focus();return ()=>origin?.focus?.({preventScroll:true})},[compact])
 return h('section',{ref:root,tabIndex:-1,className:'glw gl-shell'+(compact?' gl-side':''),'aria-label':'GitLab 工作台',onKeyDown:keys},
  h('header',{className:'gl-head'},h('div',{className:'row gl-title'},stack.length>1&&iconButton('back','返回',back),user?h(NavMenu,{go,leave}):'GitLab'),user&&nav,user&&h('div',{className:'row gl-tools'},iconButton('search','搜索',()=>go('search',{p})),iconButton('refresh','刷新',()=>refresh().catch(notify)),h('button',{className:'gl-avatar',title:`@${user.username} · 账号设置`,'aria-label':'账号设置',onClick:()=>leave(()=>go('settings'))},avatar(user,32))),compact&&btn('关闭',()=>leave(close))),
  user&&(compact||readOnlyAccount)&&h('div',{className:'row gl-crumb'},readOnlyAccount&&btn('只读 · 修改需重新授权',()=>leave(()=>go('settings')),'link'),h('div',{style:{flex:1}}),compact&&btn('展开工作台',()=>leave(()=>navigate(page,{...route,sourceSession:sessionId})))),
  loadView(account,()=>!user?h('div',{className:'gl-body'},h('div',{className:'gl-content'},h(pages.login,shared))):h('div',{className:'gl-frames'},frames.map((r,i)=>h(RouteFrame,{key:owner+':'+(stack.length-frames.length+i)+':'+JSON.stringify(r),shared,queries,dirty,leave,back,route:r,active:r===route,drawer:i>0})))))
}
function Utility({sessionId,useDocumentPortal}){
 const [open,set]=React.useState(false),Portal=useDocumentPortal()
 const [target,change]=React.useState(()=>activeChats.get(sessionId))
 useSignal('gl-chat',t=>{if(t.sessionId===sessionId)change(t.clear?null:t)})
 useSignal('clearChats',()=>change(null))
 React.useEffect(()=>{change(activeChats.get(sessionId))},[sessionId])
 React.useEffect(()=>{currentSession=sessionId;set(false)},[sessionId]);useSignal('closeSide',()=>set(false))
 return h(React.Fragment,null,target?.sessionId===sessionId&&target&&h('button',{type:'button',className:'gl-toggle gl-context-link',title:'返回 '+target.project+' · '+chatTitle(target.route),onClick:()=>navigate(target.route.page,target.route)},'↩ '+target.project.split('/').pop()+' · '+chatTitle(target.route)),h('button',{type:'button',title:'GitLab 工作台','aria-label':'GitLab 工作台','aria-expanded':open,className:'gl-toggle',onClick:()=>set(!open)},h(Mark,{size:17})),open&&h(Portal,null,h(Workspace,{compact:true,sessionId,close:()=>set(false)})))
}
slot('shell.overlay',{id:panelId},Feedback)
slot('shell.overlay',{id:panelId+'-pipeline-alerts'},PipelineAlerts)
slot('sidebar.panellist',{id:panelId,label:'GitLab',order:6},Mark)
slot('main',{key:panelId},()=>h(Workspace,{sessionId:currentSession}))
ctx.effect(()=>{
 let active=true,release
  rpc('system.ping').then(v=>v==='1.2.2'?'v1-online':'version').catch(e=>e.message.includes('本机')?'access':'offline').then(status=>{
   if(active)release=ctx.slots.inject('conversation.session.header.utilities',()=>ctx.slots.register({name:'conversation.session.header.utilities',id:panelId+'-'+status,order:2},Utility))
 })
 return ()=>{active=false;if(typeof release==='function')release()}
})

}}}});