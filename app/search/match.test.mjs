import test from 'node:test';
import assert from 'node:assert/strict';
import { rank, recent, move } from './match.ts';
const rows = ['Notes','MCQs','Subject','Blog','Tool'].map(kind => ({kind, title:'Pharmacology',code:'BP101T',href:'/'+kind}));
test('course codes are normalized and never fuzzy',()=>{
 assert.equal(rank(rows,'bp-101 t')[0].kind,'Subject');
 assert.equal(rank(rows,'101 mcq')[0].kind,'MCQs');
 assert.deepEqual(rank(rows,'BP102T'),[]);
});
test('typos and categories',()=>{
 for(const row of rows) assert.equal(rank(rows,'pharmacolgy '+row.kind)[0].kind,row.kind);
 assert.equal(rank(rows,'pharmaco logy').length,5);
 assert.deepEqual(rank(rows,'  '),[]);
});
test('recent paths validated, unique and capped',()=>{
 assert.deepEqual(recent(rows,['/Blog','/Blog','https://bad','/Tool']),[rows[3],rows[4]]);
 assert.deepEqual(recent(rows,{}),[]);
 assert.equal(recent(rows,rows.map(r=>r.href)).length,4);
});
test('arrow wrap including empty',()=>{assert.equal(move(0,-1,3),2);assert.equal(move(2,1,3),0);assert.equal(move(0,1,0),0)});
