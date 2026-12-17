const Ali=require('./agent'), simulation=require('./world'),fs=require('fs')
const rows=['scenario,seed,policy,steps,survived,surveys,critical,poor,post']
for(const scenario of ['Stable','Shift','Drought']){
  for(const mode of ['ALI','Local','Cycle']){
    let sums=[0,0,0,0,0,0]
    for(let seed=1001;seed<=1200;seed++){
      const sim=simulation(seed,scenario,new Ali(mode))
      while(!sim.state().done)sim.tick()
      const s=sim.state(),v=[s.step,+s.alive,s.work,s.low,s.fail,s.after]
      sums=sums.map((n,i)=>n+v[i])
      rows.push([scenario,seed,mode,...v].join(','))
    }
    console.log(scenario,mode,sums.map(n=>n/200))
  }
}
fs.writeFileSync('holdout.csv',rows.join('\n')+'\n')
