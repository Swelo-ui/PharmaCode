import test from 'node:test';
import assert from 'node:assert/strict';
import { readingPath, decode, update, progress } from './reading-history.ts';
const path = '/blog/example/';
const entry = {path, title:'Example', percent:42, saved:false};
test('only content routes, normalized and safe', () => {
  assert.equal(readingPath('/blog/example'),path);
  assert.ok(readingPath('/notes/semester-2/bp201t/unit-1/'));
  for(const url of ['/blog/', '/notes/semester-1/', '//external.org', '/blog/..', '/notes/semester-2/bp201t/mcq/']) assert.equal(readingPath(url),null);
});
test('invalid storage is ignored', () => {
  assert.deepEqual(decode('{'),[]);
  assert.deepEqual(decode(JSON.stringify([null,{...entry,path:'javascript:alert(1)'},entry,entry])),[entry]);
});
test('progress updates preserve bookmarks; unbookmark, remove and clear independently', () => {
  let list = update([],entry);
  list = update(list,{path,saved:true});
  list = update(list,{path,percent:60});
  assert.deepEqual(list,[{...entry,saved:true,percent:60}]);
  assert.equal(update(list,{path,saved:false})[0].percent,60);
  assert.deepEqual(update(list,{path,remove:true}),[]);
  assert.deepEqual(update(list,'clear'),[]);
});
test('bounded recent history keeps saved items', () => {
  let list = [{...entry,saved:true}];
  for(let i=0;i<50;i++) list=update(list,{...entry,path:`/blog/item-${i}/`});
  assert.ok(list.length<=21 && list.some(item=>item.path===path));
  assert.equal(list[0].path,'/blog/item-49/');
});
test('scroll fraction clamps at both ends',()=>{
  assert.equal(progress(-1,100),0); assert.equal(progress(200,400),50); assert.equal(progress(500,400),100); assert.equal(progress(0,0),0);
});
