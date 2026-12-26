// Run the same full-auto decision code with a virtual clock, no real saves.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const source=['world','sequences','journey','game'].map(x=>__dirname+'/'+x+'.js').filter(x=>fs.existsSync(x)).map(x=>fs.readFileSync(x,'utf8')).join('\n')
const rounds=Number(process.argv[2]||10)
let nextTick
const dom={classList:{toggle(){}},dataset:{},close(){},showModal(){}}
vm.runInNewContext(source+`
render=()=>{}
let pathsReport=paths.map(p=>({path:p.name,win:0,half:0,angel:0,lost:0,dead:0})),counts={}
const totals={wins:0,turn:0,main:0,rank:0,local:0,travel:0,ending:{},actions:{}}
for(let i=0;i<22;i++)for(let j=0;j<rounds;j++){
 let seed=73513+i*101+j*1373
 Math.random=()=>((seed=seed*16807%2147483647)/2147483647)
 draft.path=i;draft.city=paths[i].city;draft.origin=j%5;start()
 beginSim('full')
 for(let k=0;k<400&&automatic;k++)step()
 assert.equal(game.phase,'end')
 let g=game
 let r=pathsReport[i];r.win+=!g.seq;r.half+=g.seq<=4;r.angel+=g.seq<=2;r.lost+=g.end==='失控者';r.dead+=g.end==='长眠于绯月之下'
 for(let line of g.log){if(line.includes(' · 入库')){let key=line.split(' · 入库')[0].split('　').pop();counts[key]=(counts[key]||0)+1}}
 totals.wins+=!g.seq;totals.turn+=g.turn;totals.main+=g.arc===4;totals.rank+=g.job>0
 totals.local+=g.deeds;totals.travel+=anchors()
 let title=g.seq===0?'成神':g.end
 totals.ending[title]=(totals.ending[title]||0)+1
 for(let s of g.log.filter(x=>x.includes('推演 · '))){
 let a=s.split('推演 · ')[1].split(' · ')[0];totals.actions[a]=(totals.actions[a]||0)+1}
 if(i===0&&j===0)console.log(g.log.filter(x=>x.includes('推演 · ')).reverse().map(x=>x.split('推演 · ')[1]).join(' → '))
}
console.table(pathsReport);console.log(counts)
console.log({...totals,actions:Object.entries(totals.actions).sort((a,b)=>b[1]-a[1]).slice(0,12)})
`,{rounds,console,assert,document:{querySelector:()=>dom},canvas:dom,emblem:()=>'',paint(){},structuredClone,localStorage:{getItem(){},setItem(){}},setTimeout:f=>nextTick=f,clearTimeout:()=>nextTick=null,step:()=>nextTick()})
