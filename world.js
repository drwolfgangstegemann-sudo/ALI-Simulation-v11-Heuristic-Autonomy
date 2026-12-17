"use strict";
function random(seed){
  return ()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
}
function simulation(seed,scenario,agent){
  const rand=random(Math.imul(seed,2654435761))
  const sites=Array.from({length:12},(_,id)=>({id,zone:Math.floor(id/3),type:Math.floor(id/6)}))
  const rich=[rand()<.5?0:1,rand()<.5?2:3]
  const quality=sites.map(()=>rand()*4-2)
  const last=sites.map(()=>-100)
  let energy=26,water=26,step=0,work=0,low=0,fail=0,after=0
  function state(){return {step,energy,water,work,low,fail,after,alive:energy>0&&water>0,done:step>=300||energy<=0||water<=0}}
  function tick(){
    if(state().done)throw Error('Episode ended')
    const o={step,energy,water,sites:sites.map(s=>({...s}))}
    const d=agent.decide(o)
    if(!Number.isInteger(d.id)||d.id< -1||d.id>=12)throw Error('Invalid action')
    const site=sites[d.id]||null
    const noise=sites.map(()=>rand())
    const shift=scenario!=='Stable'&&step>=100&&step<200
    const dry=scenario==='Drought'&&step>=130&&step<155
    let gain=0
    energy-=2;water-=2
    if(site){
      const i=site.id
      const good=(rich[site.type]===site.zone)!==shift
      let raw=(good?14:4)+quality[i]+noise[i]*6-3
      if(dry&&site.type)raw*=.16
      gain=Math.max(0,Math.round(raw*Math.min(1,(step-last[i])/5)))
      last[i]=step
      if(site.type)water=Math.min(36,water+gain)
      else energy=Math.min(36,energy+gain)
      if(gain<4)fail++
    }else work++
    const event=step===100&&shift?'Regions swapped':step===200&&scenario!=='Stable'?'Regions restored':step===130&&dry?'Drought begins':step===155&&scenario==='Drought'?'Drought ends':''
    agent.learn({step,site:site&&{...site},gain})
    step++
    if(Math.min(energy,water)<8)low++
    if(step>100&&step<=150&&!site)after++
    return {...state(),...d,gain,event}
  }
  return {state,tick,sites:sites.map(s=>({...s}))}
}
if(typeof module!=='undefined')module.exports=simulation
