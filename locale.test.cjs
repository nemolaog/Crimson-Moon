const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const code=['world','sequences','journey','game','locale'].map(f=>fs.readFileSync(__dirname+'/'+f+'.js','utf8')).join('\n')
const store=new Map(),dom={},body={nodeType:1,matches:()=>false,childNodes:[{nodeType:3,data:'途径图鉴'}]}
const context={document:{body,documentElement:{},querySelector:k=>dom[k]??={dataset:{},classList:{toggle(){}},close(){},showModal(){}}},canvas:{dataset:{}},paint(){},emblem:()=>'',MutationObserver:class{observe(){}},localStorage:{getItem:k=>store.get(k),setItem:(k,v)=>store.set(k,v)},console,assert,structuredClone,clearTimeout}
vm.runInNewContext(code+`
assert(locale.english)
assert.equal(document.body.childNodes[0].data,'Pathways')
const errors=new Set()
function verify(html){
 for(const s of html.split(/<[^>]*>/)){
  let out=locale.translate(s)
  if(/[\\u3400-\\u9fff]/.test(out))errors.add(out)
 }
}
verify($('aside').innerHTML)
$('#language').onclick()
assert.equal(document.body.childNodes[0].data,'途径图鉴')
assert.equal(localStorage.getItem('crimson-moon-locale'),'zh')
$('#language').onclick()
assert.equal(document.body.childNodes[0].data,'Pathways')
let seed=48361
Math.random=()=>((seed=seed*16807%2147483647)/2147483647)
for(let i=0;i<22;i++){
 draft.path=i;draft.city=paths[i].city;start()
 detail(i);verify($('#box').innerHTML)
 for(let j=0;j<=8;j++){
  game.seq=9-j;game.formula=true
  ascent();verify($('#box').innerHTML)
  for(const item of recipe()){assert(item.name.trim());verify(item.name)}
  for(const t of route()){verify(taskText(t));verify(taskHint(t))}
 }
 for(const s of [...legends[i],...legendEnds[i]])verify(s)
}
for(const a of [...incidents,...favors,...cities,...arc,...skills,...items])for(const s of a)if(typeof s==='string')verify(s)
for(let i=0;i<22;i++){
 draft.path=i;start()
 for(const f of [travel,contact,profile,market,investigation,configureSim,starterPanel]){f();verify($('#box').innerHTML)}
 mode='full'
 for(let n=0;n<350&&game.phase!=='end';n++){
  verify(scene());let [name,run]=simAction();verify(name);run()
 }
 for(const s of game.log)verify(s)
 verify(scene())
}
if(errors.size)console.log([...errors].slice(0,20))
assert.equal(errors.size,0)
console.log('English UI, toggle, 22 pathways, ingredients, stories and auto-play passed')
`,context)
