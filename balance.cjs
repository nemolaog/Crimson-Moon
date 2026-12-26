// node balance.cjs <lives per pathway> <seed> [compact]
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const rounds=Number(process.argv[2]||100),base=Number(process.argv[3]||73513)
const source=['world','sequences','journey','game'].map(x=>fs.readFileSync(__dirname+'/'+x+'.js','utf8')).join('\n')
let pending
const dom={classList:{toggle(){}},dataset:{},close(){},showModal(){}}
const report=vm.runInNewContext(source+`
render=()=>{}
let result=[]
for(let i=0;i<22;i++){
 let r={name:paths[i].name,half:0,angel:0,god:0,lost:0,dead:0,combat:0,retired:0,alive:0,turn:0,hist:Array(10).fill(0)}
 for(let j=0;j<rounds;j++){
  let seed=base+i*101+j*1373
  Math.random=()=>((seed=seed*16807%2147483647)/2147483647)
  draft.path=i;draft.city=paths[i].city;draft.origin=j%5;start();beginSim('full')
  for(let n=0;automatic&&n<550;n++)step()
  const g=game
  assert.equal(g.phase,'end',paths[i].name+' '+j)
  assert(!automatic)
  assert([g.seq,g.turn,g.hp,g.san,g.taint,g.sp,g.gold].every(Number.isFinite))
  r.hist[g.seq]++;r.turn+=g.turn
  r.half+=g.seq<=4;r.angel+=g.seq<=2;r.god+=g.seq===0
  if(g.end==='失控者')r.lost++
  else if(g.end==='长眠于绯月之下'){r.dead++;if(g.b)r.combat++}
  else if(g.seq){r.alive++;if(g.cautious)r.retired++}
 }
 result.push(r)
}
result
`,{rounds,base,assert,document:{querySelector:()=>dom},canvas:dom,emblem:()=>'',paint(){},structuredClone,localStorage:{getItem(){},setItem(){}},setTimeout:f=>pending=f,clearTimeout:()=>pending=null,step:()=>pending()})
const total={lives:22*rounds}
for(let key of Object.keys(report[0]).slice(1,-1))total[key]=report.reduce((a,r)=>a+r[key],0)
total.turn=+(total.turn/total.lives).toFixed(1)
total.hist=report[0].hist.map((_,i)=>report.reduce((n,r)=>n+r.hist[9-i],0))
if(!process.argv[4]){
 console.log('途径 半神 天使 成神 失控 死亡 战死 存活未成神')
 for(let r of report)console.log(r.name,r.half,r.angel,r.god,r.lost,r.dead,r.combat,r.alive)
}
console.log(JSON.stringify(total))
