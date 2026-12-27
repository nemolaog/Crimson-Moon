import {randomBytes,createHash} from 'node:crypto'
import {SignJWT,jwtVerify} from 'jose'

const session='__Host-moon-session',challenge='__Host-moon-nonce'
const cookie=(name,value,age)=>name+'='+value+'; Path=/; Max-Age='+age+'; HttpOnly; Secure; SameSite=Lax'
const lifetime=7*86400
const sessionOptions={algorithms:['HS256'],issuer:'crimson-moon',audience:'game',requiredClaims:['exp','sub']}

export async function sessionUser(req,env=process.env){
 const secret=Buffer.from(env.SESSION_SECRET?.trim()||'')
 const token=(req.headers.cookie||'').split(/;\s*/).find(c=>c.startsWith(session+'='))?.slice(session.length+1)
 if(!token||secret.length<32||!env.GOOGLE_CLIENT_ID?.trim().endsWith('.apps.googleusercontent.com'))return null
 try{
  const {payload}=await jwtVerify(token,secret,sessionOptions)
  if(/^[a-f0-9]{64}$/.test(payload.sub))return {id:payload.sub,name:payload.name,expires:payload.exp}
 }catch{}
 return null
}

export function makeAuth(keys,env=process.env){
 return async function auth(req,res){
  res.setHeader('Cache-Control','private, no-store')
  const send=(status,data)=>res.status(status).json(data)
  const clientId=env.GOOGLE_CLIENT_ID?.trim()
  const secret=Buffer.from(env.SESSION_SECRET?.trim()||'')
  const enabled=!!clientId?.endsWith('.apps.googleusercontent.com')&&secret.length>=32
  const cookies=Object.fromEntries((req.headers.cookie||'').split(/;\s*/).map(c=>c.split('=')))
  if(req.method==='GET'){
   return send(200,{enabled,user:await sessionUser(req,env)})
  }
  if(req.method!=='POST')return send(405,{error:'method'})
  const host=req.headers.host
  if(!host||req.headers.origin!=='https://'+host||!/^application\/json(?:;|$)/i.test(req.headers['content-type']||''))return send(403,{error:'origin'})
  const {action,credential}=req.body||{}
  if(action==='logout'){
   res.setHeader('Set-Cookie',[cookie(session,'',0),cookie(challenge,'',0)])
   return send(200,{user:null})
  }
  if(!enabled)return send(503,{error:'configuration'})
  if(action==='start'){
   const nonce=randomBytes(32).toString('base64url')
   res.setHeader('Set-Cookie',cookie(challenge,nonce,300))
   return send(200,{clientId,nonce})
  }
  if(action!=='login'||typeof credential!=='string'||credential.length>8192)return send(400,{error:'request'})
  const nonce=cookies[challenge]
  res.setHeader('Set-Cookie',cookie(challenge,'',0))
  if(!nonce)return send(401,{error:'expired'})
  let profile
  try{
   const {payload}=await jwtVerify(credential,keys,{
    algorithms:['RS256'],issuer:['https://accounts.google.com','accounts.google.com'],
    audience:clientId,requiredClaims:['exp','iat','sub','nonce'],maxTokenAge:'5m',clockTolerance:5
   })
   if(payload.nonce!==nonce||!payload.sub)return send(401,{error:'invalid'})
   profile=payload
  }catch{return send(401,{error:'invalid'})}
  const id=createHash('sha256').update('crimson-moon:google:'+profile.sub).digest('hex')
  const name=typeof profile.name==='string'?profile.name.slice(0,64):'Google 玩家'
  const expires=Math.floor(Date.now()/1000)+lifetime
  const token=await new SignJWT({name}).setProtectedHeader({alg:'HS256'}).setSubject(id)
    .setIssuer(sessionOptions.issuer).setAudience(sessionOptions.audience).setIssuedAt().setExpirationTime(expires).sign(secret)
  res.setHeader('Set-Cookie',[cookie(challenge,'',0),cookie(session,token,lifetime)])
  return send(200,{user:{id,name,expires}})
 }
}
