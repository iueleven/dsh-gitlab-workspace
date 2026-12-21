import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
const src=readFileSync(new URL('../src/avatar.js',import.meta.url),'utf8')
const avatarSource=new Function(src+';return avatarSource')()
test('avatars resolve same-instance uploads, skip external or invalid URLs',()=>{
 const base='http://example.test:80'
 assert.equal(avatarSource('/uploads/avatar.png',base),'http://example.test/uploads/avatar.png')
 for(const url of ['//other.test/avatar','http://example.test:777/a','data:text/plain,foo','javascript:alert(0)','http://x@example.test/a',''])assert.equal(avatarSource(url,base),'')
})
