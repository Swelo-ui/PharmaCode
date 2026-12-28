import assert from 'node:assert/strict'
import {test} from 'node:test'
import {readFileSync} from 'node:fs'
import {Scene, Box3} from 'three'
import {makeInstrument} from '../components/tools/hplc-lab/benchModel.ts'
const context = new Proxy({}, {get:()=>()=>{}})
globalThis.document={createElement:()=>({getContext:()=>context})}
test('menu stays anchored and can scroll on short screens',()=>{
 const nav=readFileSync('components/Navbar.tsx','utf8')
 assert.ok(nav.includes('document.documentElement') && nav.includes('overflow-y-auto') && nav.includes('100dvh'))
})
for(const capacity of [12,24,48]) test(`contained ${capacity}-vial sampler and exact aspiration`,()=>{
 const scene=new Scene(), update=makeInstrument(scene)
 const slots=Array.from({length:capacity},(_,i)=>i+1)
 const state={power:true,pressure:0,flow:0,a:1,b:1,waste:0,focus:'sampler',slots,rackCapacity:capacity,door:true}
 update(state,2,0,{})
 const rack=scene.children.find(o=>o.userData.part==='sampler').children.find(o=>o.userData.part==='rack')
 const bounds=new Box3().setFromObject(rack)
 assert.ok(bounds.max.z < 1.98,`rack protrudes to ${bounds.max.z}`)
 const sampler=rack.parent
 for(const child of sampler.children){
  if(child.userData.door || !child.visible || !child.isGroup) continue
  const bounds=new Box3().setFromObject(child)
  assert.ok(bounds.max.z < 1.98,`${child.userData.part} crosses the door: ${bounds.max.z}`)
 }
 const positions=rack.children.filter(o=>o.visible && o.userData.slot)
 assert.equal(positions.length,capacity)
 const needle=scene.getObjectByName('sampling-needle')
 for(const well of positions){
  assert.ok(well.children.some(o=>o.userData.part==='vial' && o.visible))
  const center=well.getWorldPosition(well.position.clone())
  update({...state,door:false,running:true,slot:well.userData.slot,elapsed:2},0.016,0,{})
  assert.ok(center.distanceTo(well.getWorldPosition(center.clone()))<1e-6)
  const tip=new Box3().setFromObject(needle)
  assert.ok(Math.abs(needle.position.x-center.x)<1e-6 && Math.abs(needle.position.z-center.z)<1e-6)
  assert.ok(tip.min.y>center.y+0.1 && tip.min.y<center.y+0.28)
 }
})

test('long column couplers clear both sides of the oven',()=>{
 const scene=new Scene(), update=makeInstrument(scene)
 for(const secure of [false,true]){
  update({columnLength:500,column:true,inlet:secure,outlet:secure,pressure:0,flow:0},1,0,{})
  scene.updateMatrixWorld(true)
  const oven=scene.children.find(o=>o.userData.part==='column')
  for(const fitting of oven.children.filter(o=>['inlet','outlet'].includes(o.userData.part))){
   for(const mesh of fitting.children.filter(m=>m.material.visible)){
    const bounds=new Box3().setFromObject(mesh)
    assert.ok(bounds.min.x > -0.7645 && bounds.max.x < 1.8445)
   }
  }
 }
})

test('short desktop grid respects console and scene heights',()=>{
 const css=readFileSync('components/tools/hplc-lab/workstation.css','utf8')
 assert.doesNotMatch(css.match(/@media \(min-width: 881px\) and \(max-height: 800px\)[^{]*\{[^}]+/)[0],/grid-template-rows: clamp/)
})
test('prepared vial can go directly into an empty slot',()=>{
 const lab=readFileSync('components/tools/hplc-lab/Lab.tsx','utf8')
 assert.ok(lab.includes('moveVial(0, slot)'))
})
for (const capacity of [12,24,48]) test(`rack camera can reach tray and every empty well at ${capacity}`,async()=>{
 const {Raycaster,Vector3}=await import('three')
 const scene=new Scene(),update=makeInstrument(scene)
 update({power:true,pressure:0,flow:0,a:1,b:1,waste:0,focus:'sampler',slots:[],canPlace:true,rackCapacity:capacity,door:true},2,0,{})
 scene.updateMatrixWorld(true)
 const direction=new Vector3(0,-Math.sin(.55),-Math.cos(.55))
 const targets=[]
 scene.traverseVisible(node=>{if(node.userData.slot!=null) targets.push(node)})
 assert.equal(targets.length,capacity+1)
 for(const target of targets){
  const point=target.localToWorld(new Vector3(0,target.userData.slot === 0 ? .24 : .115,0))
  const ray=new Raycaster(point.addScaledVector(direction,-20),direction)
  const hit=ray.intersectObjects(scene.children).find(({object})=>{
   let part=false; for(let n=object;n;n=n.parent){ if(!n.visible||n.userData.ignore) return false; if(n.userData.part) part=true }
   return part
  })
  let n=hit?.object
  while(n && n!==target)n=n.parent
  assert.ok(n,`obstructed slot ${target.userData.slot}`)
 }
})
test('resize clears the drawing buffer only in the render frame',()=>{
 const bench=readFileSync('components/tools/hplc-lab/Bench.tsx','utf8')
 assert.ok(bench.indexOf('renderer.setDrawingBufferSize(')>bench.indexOf('function animate('))
 assert.ok(!bench.includes('new ResizeObserver(resize)'))
})
test('mobile rack hint has its own row below the 44px toolbar',()=>{
 const css=readFileSync('components/tools/hplc-lab/workstation.css','utf8')
 assert.ok(css.replace(/\r/g, '').includes('.l-scene .rack-hint {\n    top: 64px;'))
})
test('a tap on the front rack lip resolves to the nearest visible well',async()=>{
 const {nearestRackWell}=await import('../components/tools/hplc-lab/benchModel.ts')
 const {Vector3,OrthographicCamera}=await import('three')
 const scene=new Scene(),update=makeInstrument(scene)
 update({power:true,pressure:0,flow:0,a:1,b:1,waste:0,focus:'sampler',slots:[],canPlace:true,rackCapacity:12,door:true},2,0,{})
 scene.updateMatrixWorld(true)
 const rack=scene.children.find(o=>o.userData.part==='sampler').children.find(o=>o.userData.part==='rack')
 const cam=new OrthographicCamera(-2,2,2,-2,.01,80)
 cam.position.set(0,12,20);cam.lookAt(0,0,0);cam.updateMatrixWorld()
 for(const [x,z,slot] of [[-.95,.28,1],[.95,.28,6],[-.95,-.28,7],[.95,-.28,12]]){
  const point=rack.localToWorld(new Vector3(x,.09,z)).project(cam)
  assert.equal(nearestRackWell(rack,cam,point,390,390),slot)
 }
})
