const assert=require('node:assert/strict'),Ali=require('./agent'), simulation=require('./world')
function run(seed,scenario,mode){
 const s=simulation(seed,scenario,new Ali(mode)),log=[]
 while(!s.state().done){
  const r=s.tick()
  assert(r.step<=300 && r.water<=36 && r.energy<=36)
  log.push(r)
 }
 assert.throws(()=>s.tick())
 return log
}
for(const mode of ['ALI','Local','Cycle']){
 for(const scenario of ['Stable','Shift','Drought']){
  const a=run(42,scenario,mode)
  assert.deepEqual(a,run(42,scenario,mode))
  if(scenario!=='Stable')assert.deepEqual(a.slice(0,100),run(42,'Stable',mode).slice(0,100))
  console.log(mode,scenario,a.at(-1).work)
 }
}
const a=new Ali()
for(let step=0;step<2;step++)a.learn({step,site:{id:0,zone:0,type:0},gain:7})
assert.equal(a.estimate({id:1,zone:0,type:0}).level,'Region')
assert.equal(a.estimate({id:3,zone:1,type:0}).level,'Resource')
assert.equal(a.estimate({id:6,zone:2,type:1}).level,'All sources')
assert.throws(()=>simulation(1,'Stable',{decide:()=>({id:12})}).tick())
