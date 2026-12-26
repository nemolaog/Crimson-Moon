import assert from 'node:assert/strict'
import {generateKeyPair,SignJWT} from 'jose'
import {makeAuth} from './lib/auth.js'
import {readFileSync} from 'node:fs'
import vm from 'node:vm'

const {publicKey,privateKey}=await generateKeyPair('RS256')
const config={GOOGLE_CLIENT_ID:'example.apps.googleusercontent.com',SESSION_SECRET:'x'.repeat(48)}
const handler=makeAuth(publicKey,config)
const origin='https://game.example'
async function call(action,cookie='',credential='',source=origin,handle=handler){
 const res={headers:{},setHeader(k,v){this.headers[k]=v},status(n){this.code=n;return this},json(data){this.data=data}}
 await handle({method:action?'POST':'GET',headers:{host:'game.example',origin:source,cookie,'content-type':'application/json'},body:{action,credential}},res)
 assert.equal(res.headers['Cache-Control'],'private, no-store')
 return res
}
assert.equal((await call(null,'','',origin,makeAuth(publicKey,{}))).data.enabled,false)
assert.equal((await call('start','','','https://other.example')).code,403)
const start=await call('start')
const challenge=start.headers['Set-Cookie'].split(';')[0]
function sign(overrides={}){
 return new SignJWT({name:'测试玩家',nonce:start.data.nonce,iss:'https://accounts.google.com',aud:config.GOOGLE_CLIENT_ID,sub:'100',...overrides})
  .setProtectedHeader({alg:'RS256'}).setIssuedAt().setExpirationTime(overrides.exp??'5m').sign(privateKey)
}
for(const change of [{aud:'another'},{iss:'invalid'},{nonce:'expired'},{exp:1}]){
 assert.equal((await call('login',challenge,await sign(change))).code,401)
}
assert.equal((await call('login','',await sign())).code,401)
const login=await call('login',challenge,await sign())
assert.equal(login.code,200)
const session=login.headers['Set-Cookie'][1]
assert.match(session,/HttpOnly; Secure; SameSite=Lax/)
assert.equal((await call(null,session.split(';')[0])).data.user.name,'测试玩家')
assert.equal((await call(null,session.split(';')[0]+'broken')).data.user,null)
assert.match((await call('logout')).headers['Set-Cookie'][0],/Max-Age=0/)
const values=new Map()
const el={classList:{toggle(){}},dataset:{}}
const code=['world','sequences','journey','game'].map(f=>readFileSync(f+'.js','utf8')).join('\n')
vm.runInNewContext(code+`
draft.name='guest';start();loadSlot('A');assert.equal(game,null)
draft.name='Alice';start();loadSlot('B');assert.equal(game,null)
draft.name='Bob';start();loadSlot();assert.equal(game.name,'guest')
loadSlot('A');assert.equal(game.name,'Alice')
loadSlot('B');assert.equal(game.name,'Bob')
`,{assert,document:{querySelector:()=>el},paint(){},emblem:()=>'',canvas:el,localStorage:{getItem:k=>values.get(k),setItem:(k,v)=>values.set(k,v)}})
console.log('Auth API and local save slot tests passed')
