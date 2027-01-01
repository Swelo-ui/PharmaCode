import test from 'node:test';
import assert from 'node:assert/strict';
import { elements, search } from './elements.ts';

test('118 unique neutral atoms and grid positions', () => {
  for (const key of ['symbol','name']) assert.equal(new Set(elements.map(e => e[key])).size,118);
  assert.equal(new Set(elements.map(e => `${e.row}:${e.column}`)).size,118);
  elements.forEach((e,i) => {
    assert.equal(e.number,i+1);
    assert.equal(e.shells.reduce((a,b)=>a+b),i+1);
    assert.ok(e.shells.every((n,j)=>n>0 && n<=2*(j+1)**2));
    assert.ok(e.column>=1 && e.column<=18);
  });
});
test('exceptions and predicted shells',()=>{
  for(const [symbol,expected] of Object.entries({Cr:'2,8,13,1',Cu:'2,8,18,1',Pd:'2,8,18,18',Gd:'2,8,18,25,9,2',Lr:'2,8,18,32,32,8,3',Og:'2,8,18,32,32,18,8'})) assert.equal(search(symbol,'')[0].shells.join(),expected);
});
test('search ranks symbols and combines category with exact number or name',()=>{
  assert.equal(search(' fe ','')[0].name,'Iron');
  assert.equal(search('17','Halogen')[0].symbol,'Cl');
  assert.equal(search('17','Noble gas').length,0);
  assert.equal(search('sulf','')[0].symbol,'S');
  assert.equal(search('','Noble gas').length,7);
});
