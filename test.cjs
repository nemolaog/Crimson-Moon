const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const code=['world','sequences','journey','game'].map(name=>fs.readFileSync(__dirname+'/'+name+'.js','utf8')).join('\n')
let state={},elements={},store
let context={assert,console,document:{querySelector:s=>elements[s]??={classList:{toggle(){}},close(){},showModal(){}}},canvas:{dataset:{}},emblem:()=>'',paint(){},localStorage:{setItem:(k,v)=>store=v,getItem:()=>store},structuredClone,clearTimeout}
vm.runInNewContext(code+`
assert.equal(paths.length,22)
assert.equal(cities.length,10)
let seed=42
Math.random=()=>((seed=seed*16807%2147483647)/2147483647)
let outcomes={},wins=0
for(let i=0;i<22;i++){
 let p=paths[i];assert.equal(p.seq.length,10);assert(p.city in cities)
 draft.path=i;draft.city=p.city;start();detail(i);codex(true)
 battle('test','city');strike(2);assert.equal(game.sp,game.phase==='battle'?85:91)
 game=JSON.parse(localStorage.getItem(key)).game
 while(game.phase==='battle')strike(0)
 game.people.forEach(n=>n.bond=2);for(let seq=9;seq>=1;seq--){
 Object.assign(game,{phase:'free',materials:4,unique:true,formula:true,sp:100,digest:100,ritual:true,san:100,taint:0})
 game.trial={step:route().length};recipe().filter(x=>!x.special).forEach(x=>storeLot(x,"test"));let original=Math.random;Math.random=()=>0;assert(ready());promote();Math.random=original
 assert.equal(game.seq,seq-1)
 }
 assert.equal(game.phase,'end')
 for(let m=0;m<4;m++){
 start()
 for(let n=0;n<400&&game.phase!=='end';n++){
 let g=game
 if(g.phase==='battle')strike(g.sp>=15?2:0)
 else if(g.phase==='legend')resolveLegend(0)
 else if(g.phase!=='free')eventChoice(m===3?2:0)
 else if(isolated())performTrial()
 else if(m===3)act('rest')
 else if(g.hp<45||g.san<40||g.sp<28||g.taint>=45)act('rest')
 else if(anchors()<required()){if(g.people[g.city].bond<2)favor(1);else if(g.gold>=8)go(g.people.findIndex(n=>n.bond<2));else act('work')}
 else if(g.seq===1&&!g.unique)guardTrial()
 else if(ready())promote()
 else if(!g.formula)act('visit')
 else if(supplyPlan())supplyPlan()[1]()
 else if(g.digest<100)act('role')
 else trialAction()[1]()
 for(let k of ['hp','san','sp','taint','digest','turn','gold'])assert(Number.isFinite(g[k]))
 }
 assert.equal(game.phase,'end');if(!game.seq)wins++
 outcomes[game.end]=(outcomes[game.end]||0)+1
 }
}
assert.equal(Object.values(outcomes).reduce((a,b)=>a+b,0),88);assert(outcomes['失控者']>0);assert(outcomes['长眠于绯月之下']>0);console.log('22 paths, 220 sequence titles, 88 complete lives, natural ascensions:',wins, outcomes)
`,context)


let pending=new Map(),serial=0
context.setTimeout=(fn,ms)=>{pending.set(++serial,{fn,ms});return serial}
context.clearTimeout=id=>pending.delete(id)
context.step=()=>{assert.equal(pending.size,1);let [id,t]=pending.entries().next().value;pending.delete(id);t.fn()}
context.pending=pending
vm.runInNewContext(`
start()
beginSim('guided');setSpeed(3);setSpeed(6)
assert.equal(pending.get(timer).ms,200)
step();assert.equal(game.turn,1)
pauseSim();assert.equal(pending.size,0)
beginSim('guided');while(automatic)step();assert.equal(game.phase,'incident');assert.equal(pending.size,0)
beginSim('full');step();pauseSim()
battle('test','wild');beginSim('fight')
while(automatic)step()
assert(!game.b);assert.equal(pending.size,0)
start();game.turn=9;game.digest=0;game.sp=0
beginSim('year')
while(automatic)step()
assert(game.turn<=13)
start();Object.assign(game,{formula:true,digest:100,materials:2})
recipe().forEach(x=>storeLot(x,'test'));beginSim('guided');assert.equal(pending.size,0);assert(ready())
let ends={}
for(let i=0;i<22;i++){
 draft.path=i;draft.city=paths[i].city;start();beginSim('full')
 for(let j=0;automatic&&j<400;j++)step()
 assert.equal(game.phase,'end')
 assert.equal(pending.size,0)
 assert.equal(JSON.parse(localStorage.getItem(key)).game.end,game.end)
 ends[game.end]=(ends[game.end]||0)+1
}
console.log('Auto simulation passed',ends)
`,context)

vm.runInNewContext(`
assert.equal(incidents.length,24)
for(const a of incidents)assert(a.length===8&&a[6]&&a[7])
let count=0,mainCount=0,auxCount=0,riteCount=0
for(let i=0;i<22;i++){
 draft.path=i;draft.city=paths[i].city;start()
 assert.equal(legendEnds[i].length,2)
 assert.equal(teachings[i].length,10)
 for(let j=0;j<10;j++){
  Object.assign(game,{seq:9-j,sp:100,hp:100,phase:'free'})
  let s=learned(),f=formulaFor(i,j),r=riteFor(i,j)
  assert(s.ability&&s.rule&&effectOf(s)&&f.main&&f.aux&&r.name)
  assert(!/undefined|NaN/.test(sequenceEntry(i,j)))
  mainCount+=f.source.includes('资料');auxCount+=f.extra.includes('摘记');riteCount+=r.source.includes('资料')
  battle('试炼','city');game.b.hp=150
  strike(4,j)
  assert(game.b.hp<150&&game.sp<100)
  count++
 }
}
console.log({count,mainCount,auxCount,riteCount})
`,context)

vm.runInNewContext(`
let ritesChecked=0,itemsChecked=0
for(let i=0;i<22;i++){
 draft.path=i;start()
 assert.equal(journeys[i].length,6)
 game.gold=2000
 for(let [k,x] of recipe(i,0).entries()){
  collectLot(k,'buy',true);assert(held(x));itemsChecked++
 }
 giveStarter();assert(game.apprentice)
 for(let j=1;j<=9;j++){
  start()
  const g=game
  Object.assign(g,{seq:10-j,digest:100,sp:100,materials:500,formula:true,unique:true,gold:9000})
  g.people.forEach(n=>n.bond=2)
  assert(!ready())
  ascent()
  for(let [k,x] of recipe().entries()){
   if(x.special)continue
   if(x.rare){
    collectLot(k,'trade');assert(!held(x))
    g.city=x.zone
    collectLot(k,'hunt');assert.equal(g.b.kind,'hunt')
    g.b.hp=1;strike(1)
   }else collectLot(k,'trade')
   assert(held(x));itemsChecked++
  }
  assert(supplies())
  if(j<4){assert(ready());continue}
  assert(!ready())
  assert(route().length>=2)
  let oldRandom=Math.random;Math.random=()=>0
  let initialSeq=g.seq
  for(let tick=0;tick<120&&game.seq===initialSeq;tick++){
   if(game.phase==='free'&&task())trialPanel()
   simAction()[1]()
   if(tick===0)assert.equal(game.seq,initialSeq)
   game=JSON.parse(JSON.stringify(game))
  }
  Math.random=oldRandom
  assert.equal(game.seq,initialSeq-1,paths[i].name+' '+j)
  assert.equal(Object.keys(game.stock).length,0)
  if(i===0&&j===6)assert.equal(game.historyYears,300)
  if(i===15&&j===9)assert.equal(game.log.filter(x=>x.includes('封闭地宫')).length,9)
  ritesChecked++
 }
}
console.log({ritesChecked,itemsChecked})
`,context)

vm.runInNewContext(`
{
 const savedRandom=Math.random
 draft.path=0
 for(let seq=9;seq>0;seq--){
  start()
  game.seq=seq
  for(let hp of [12,50,100])for(let san of [17,80,100])for(let taint of [0,20,85])for(let scars of [0,1,2]){
   Object.assign(game,{hp,san,taint,scars,braced:false})
   const base=promotionRisk()
   game.braced=true
   const protectedRisk=promotionRisk()
   for(const risk of [base,protectedRisk]){
    assert(Object.values(risk).every(x=>Number.isInteger(x)&&x>=0))
    assert.equal(Object.values(risk).reduce((x,y)=>x+y,0),100)
   }
   assert(protectedRisk.success>=base.success)
   assert(protectedRisk.dead+protectedRisk.lost<=base.dead+base.lost)
  }
 }
 start()
 const g=game
 Object.assign(g,{formula:true,digest:100,gold:100,turn:10})
 for(const x of recipe())storeLot(x,'test')
 const base=promotionRisk()
 Math.random=()=>base.success/100+.001
 promote()
 assert.equal(game.scars,1)
 assert.equal(game.seq,9)
 assert(!supplies())
 Math.random=savedRandom
 brace()
 assert(game.braced)
 beginSim('full');pauseSim()
 game=JSON.parse(localStorage.getItem(key)).game
 assert(game.braced&&game.scars===1)
 for(let seq of [9,5,1]){
  let predicted,actual={success:0,injured:0,lost:0,dead:0}
  for(let v=1;v<=100;v++){
   start()
   Object.assign(game,{seq,digest:100,formula:true,unique:true,ritual:seq<=6,trial:{step:route(game.path,10-seq).length},scars:1})
   game.people.forEach(n=>n.bond=2)
   for(let x of recipe().filter(x=>!x.special))storeLot(x,'test')
   assert(ready());predicted=promotionRisk()
   Math.random=()=>(v-.5)/100
   promote()
   if(game.seq<seq)actual.success++
   else if(game.scars===2)actual.injured++
   else if(game.end==='失控者')actual.lost++
   else if(game.end==='长眠于绯月之下')actual.dead++
   else assert.fail('unclassified D100 result')
  }
  assert.deepEqual(actual,predicted)
 }
 Math.random=savedRandom
 console.log('Risk checks passed: 729 conditions, 300 D100 outcomes, defense & scars after reload')
}
`,context)

