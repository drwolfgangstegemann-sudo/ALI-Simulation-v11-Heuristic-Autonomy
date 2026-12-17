const Ali=require('./agent'), simulation=require('./world'), assert=require('node:assert/strict')
let complete=0
for(let seed=1001;seed<=1200;seed++){
  const agent=new Ali(), sim=simulation(seed,'Shift',agent)
  for(let i=0;i<100;i++)sim.tick()
  const full=agent.visits.size===12
  if(full)complete++
  while(!sim.state().done){
    const row=sim.tick()
    if(full&&row.id>=0)assert.equal(row.level,'Site')
  }
}
assert.equal(complete,47)
console.log('All sites visited before the first shift:',complete,'of 200')
for(const [mode,id,gain,work] of [['ALI',7,16,203],['Local',6,10,205]]){
  const sim=simulation(42,'Shift',new Ali(mode))
  for(let i=0;i<8;i++)sim.tick()
  const r=sim.tick()
  assert.deepEqual([r.id,r.gain],[id,gain])
  while(!sim.state().done)sim.tick()
  assert.equal(sim.state().work,work)
}
