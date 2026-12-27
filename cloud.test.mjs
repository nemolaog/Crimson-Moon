import assert from 'node:assert/strict'
import vm from 'node:vm'
import {readFileSync} from 'node:fs'
import {SignJWT} from 'jose'
import {makeSave,validSave} from './lib/save.js'
const env={GOOGLE_CLIENT_ID:'test.apps.googleusercontent.com',SESSION_SECRET:'z'.repeat(48)}
const id='a'.repeat(64),other='b'.repeat(64)
const token=await new SignJWT({}).setProtectedHeader({alg:'HS256'}).setSubject(id).setIssuer('crimson-moon').setAudience('game').setExpirationTime('1h').sign(Buffer.from(env.SESSION_SECRET))
let item,rev=0,offline=false
const handler=makeSave({
 async get(path,opts){
  assert.equal(opts.useCache,false);assert.equal(opts.access,'private')
  assert.equal(path,'saves/v1/'+id+'.json')
  return item?{blob:{etag:String(rev)},stream:item}:null
 },
 async put(path,json,opts){
  assert.equal(opts.access,'private')
  if(item&&opts.ifMatch!==String(rev))throw Error('conflict')
  if(!item)assert.equal(opts.allowOverwrite,false)
  item=json
  return {etag:String(++rev)}
 }
},env)
async function request(body,cookie='__Host-moon-session='+token,origin='https://game.test'){
 const res={setHeader(){},status(status){this.statusCode=status;return this},json(data){this.data=data}}
 await handler({method:'POST',headers:{cookie,origin,host:'game.test','content-type':'application/json'},body},res)
 return {ok:res.statusCode===200,status:res.statusCode,json:()=>res.data}
}
const read={id,action:'read'}
assert.equal((await request(read,'')).status,401)
assert.equal((await request({...read,id:other})).status,401)
assert.equal((await request(read,'','https://other.test')).status,403)
assert.equal((await request({action:'write',base:null,id,data:{game:null,records:[],key:'<img>'}})).status,400)
const src=['world','sequences','journey','game','cloud'].map(n=>readFileSync(n+'.js','utf8')).join('\n')
function device(storage=new Map()){
 const elements={}
 const el=k=>elements[k]??={classList:{toggle(){}},dataset:{},close(){this.open=false},showModal(){this.open=true}}
 const ctx=vm.createContext({localStorage:{getItem:k=>storage.get(k),setItem:(k,v)=>storage.set(k,v)},addEventListener(){},
  document:{querySelector:el,addEventListener(){}},locale:{english:true},AbortSignal,structuredClone,paint(){},emblem:()=>'',canvas:el('canvas'),
  setTimeout(){return 1},clearTimeout(){},fetch:async(url,opt)=>{if(offline)throw Error();return request(JSON.parse(opt.body))}})
 ctx.window=ctx
 vm.runInContext(src,ctx)
 const run=s=>vm.runInContext(s,ctx)
 run("loadSlot('"+id+"');moonCloud.attach('"+id+"')")
 return {run,sync:()=>run('moonCloud.sync()'),el,storage}
}
const A=device()
await A.sync()
assert.equal(rev,1)
A.run("draft.name='Alice';start()")
await A.sync()
assert.equal(JSON.parse(item).game.name,'Alice')
const B=device()
await B.sync()
assert.equal(B.run('game.name'),'Alice')
A.run('game.gold=220;render()')
await A.sync()
B.run('game.gold=130;render()')
await B.sync()
assert.equal(JSON.parse(item).game.gold,220)
assert.ok(B.el('dialog').open)
B.el('#cloudPick').onclick()
await B.sync()
assert.equal(B.run('game.gold'),220)
offline=true
B.run('game.gold=315;render()')
await B.sync()
assert.equal(JSON.parse(item).game.gold,220)
offline=false
const C=device(B.storage)
await C.sync()
assert.equal(JSON.parse(item).game.gold,315)
A.run('game.gold=116;render()')
await A.sync()
A.el('#localPick').onclick()
await A.sync()
assert.equal(JSON.parse(item).game.gold,116)
await C.sync()
assert.equal(C.run('game.gold'),116)
A.run("render=()=>{};for(let i=0;i<32;i++){draft.path=i%22;start();beginSim('full');for(let j=0;j<400&&automatic;j++)simTick()}save()")
const full=A.run('JSON.stringify({game,records})')
assert.ok(validSave(JSON.parse(full)))
await A.sync()
assert.equal(JSON.parse(item).records.length,30)
await C.sync()
assert.equal(C.run('records.length'),30)
assert.equal(C.run('JSON.stringify({game,records})'),full)
console.log('Cloud API, device restore, conflicts, offline retry and 30 records passed',Buffer.byteLength(full))

