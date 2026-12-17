const vm=require('vm'),fs=require('fs'),assert=require('node:assert')
const html=fs.readFileSync('ALI_Demo.html','utf8')
const nodes={}
for(const [,id] of html.matchAll(/ id="(\w+)"/g)) nodes[id]={}
nodes.env.value='Shift';nodes.seed.value='42';nodes.mode.value='ALI'
nodes.plot.getContext=()=>new Proxy({},{get:()=>()=>{}})
let saved,callback
const ctx=vm.createContext({document:{getElementById:id=>nodes[id],createElement:()=>({click(){saved=this.download}})},URL,Blob,setInterval:f=>{callback=f;return 1},clearInterval(){},setTimeout:f=>f()})
for(const [,code] of html.matchAll(/<script>([\s\S]*?)<\/script>/g))vm.runInContext(code,ctx)
nodes.play.onclick();callback();nodes.play.onclick();nodes.one.onclick()
assert.equal(vm.runInContext('rows.length',ctx),2)
nodes.end.onclick();assert.equal(vm.runInContext('sim.state().work',ctx),203)
nodes.save.onclick();assert.equal(saved,'ALI-ALI-42.json')
nodes.mode.value='Local';nodes.mode.onchange();nodes.end.onclick()
assert.equal(vm.runInContext('sim.state().work',ctx),205)
console.log('UI logic OK')
