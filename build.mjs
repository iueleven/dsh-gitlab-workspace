import {readFileSync as read,writeFileSync as write} from 'node:fs'
const source=name=>read(`src/${name}`,'utf8').replaceAll('\r\n','\n')
const code=`window.__ModuleLoader__.load({id:'@local/dsh-gitlab-workspace',factory(require){
const React=require('react'),h=React.createElement;
return {inject:['slots','sessions','layout','uiWorkspace'],apply(ctx){
const css=${JSON.stringify(['style','chrome','home','issues','review','dev','rich','plan','manage','reports','labels'].map(n=>source(n+'.css')).join('\n'))};
${['common','decision','avatar','rich','alerts','login','home','labels','issues','dev','review','ai','plan','manage','reports','navigation','shell'].map(n=>source(n+'.js')).join('\n;\n')}
}}}});`
new Function(code)
write('client.js',code)
