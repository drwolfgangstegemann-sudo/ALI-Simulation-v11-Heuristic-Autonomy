"use strict";
// Public interface: decide(observation), learn(outcome). No access to world state.
class Ali {
  constructor(mode='ALI'){
    this.mode=mode
    this.memory=new Map()
    this.visits=new Map()
  }
  keys(s){return [s.id,'zone'+s.zone,'type'+s.type,'all']}
  learn({site,gain,step}){
    if(!site)return
    this.visits.set(site.id,step)
    for(const key of this.keys(site)){
      const m=this.memory.get(key)||{n:0,mean:0}
      m.mean+=(gain-m.mean)*(m.n?0.48:1)
      m.n++
      this.memory.set(key,m)
    }
  }
  estimate(s){
    const keys=this.keys(s)
    for(const i of (this.mode==='Local'?[0]:[0,1,2,3])){
      const m=this.memory.get(keys[i])
      if(m && m.n>=(i?2:1))return {value:m.mean,level:['Site','Region','Resource','All sources'][i]}
    }
    return {value:9,level:'Prior'}
  }
  decide(o){
    const type=o.energy<=o.water?0:1
    if(Math.min(o.energy,o.water)>=24)return {id:-1,goal:'Survey',level:'Reserve',reason:'Both reserves are sufficient.'}
    const goal=type?'Water':'Energy'
    const options=o.sites.filter(s=>s.type===type).map(s=>{
      const age=o.step-(this.visits.get(s.id)??-100)
      const est=this.estimate(s)
      const score=this.mode==='Cycle'?age:
        est.value*(age<4?0.18:1)+Math.min(age,16)*0.25
      return {...est,score,id:s.id}
    })
    const best=options.sort((a,b)=>b.score-a.score)[0]
    if(this.mode==='Cycle')return {id:best.id,goal,level:'Cycle',reason:'Least recently visited.'}
    return {...best,goal,reason:'Estimated yield '+best.value.toFixed(1)+'. Adjusted ranking for recovery time.'}
  }
}
if(typeof module!=='undefined')module.exports=Ali
