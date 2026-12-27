import {sessionUser} from './auth.js'

function validLife(g){
 return g && typeof g.name==='string' && Number.isInteger(g.turn) && g.turn>=0 &&
  Number.isInteger(g.path) && g.path>=0 && g.path<22 && Number.isInteger(g.seq) && g.seq>=0 && g.seq<=9 &&
  Array.isArray(g.log) && g.log.every(s=>typeof s==='string') &&
  ['attr','people','gear','bag'].every(k=>Array.isArray(g[k]))
}

export function validSave(s){
 if(!s || !Array.isArray(s.records) || s.records.length>30 || !s.records.every(validLife) ||
    !(s.game===null || validLife(s.game)))return false
 // The game renders journal entries as HTML. Reject markup and unsafe keys at the boundary.
 return !/<|"(__proto__|constructor|prototype)":/.test(JSON.stringify(s))
}

export function makeSave(store,env=process.env){
 return async function save(req,res){
  res.setHeader('Cache-Control','private, no-store')
  const send=(n,data)=>res.status(n).json(data)
  if(req.method!=='POST')return send(405,{error:'method'})
  const h=req.headers
  if(!h.host || h.origin!=='https://'+h.host || !/^application\/json(?:;|$)/i.test(h['content-type']||''))return send(403,{error:'origin'})
  const user=await sessionUser(req,env)
  const {id,action,base,data}=req.body||{}
  if(!user || user.id!==id)return send(401,{error:'session'})
  const path='saves/v1/'+user.id+'.json'
  async function read(){
   const result=await store.get(path,{access:'private',useCache:false})
   if(!result)return {rev:null,data:null}
   const saved=await new Response(result.stream).json()
   if(!validSave(saved)||!result.blob.etag)throw Error('Invalid save')
   return {rev:result.blob.etag,data:saved}
  }
  try{
   if(action==='read')return send(200,await read())
   if(action!=='write'||!(base===null||typeof base==='string'&&/^(?:"?[a-zA-Z0-9._-]+"?)$/.test(base)&&base.length<=256))return send(400,{error:'revision'})
   const json=JSON.stringify(data??null)
   if(Buffer.byteLength(json)>3500000)return send(413,{error:'size'})
   if(!validSave(data))return send(400,{error:'save'})
   try{
    const result=await store.put(path,json,{access:'private',addRandomSuffix:false,contentType:'application/json',
     ...(base?{ifMatch:base}:{allowOverwrite:false})})
    if(!result.etag)throw Error('Missing ETag')
    return send(200,{rev:result.etag})
   }catch{
    // Also handles a lost acknowledgement after a successful write.
    const current=await read()
    if(current.rev!==base)return send(409,current)
    return send(503,{error:'write'})
   }
  }catch{return send(503,{error:'storage'})}
 }
}
