;(()=>{
 const label=(zh,en)=>locale.english?en:zh
 const status=message=>{
  $('#status').textContent=message
  const line=$('#syncLine')
  if(line)line.textContent=message
 }
 let current
 const snapshot=()=>JSON.stringify({game,records})
 const empty=()=>!game&&!records.length
 const delay=ms=>{
  const s=current
  if(!s||s.conflict||s.busy||s.timer)return
  s.timer=setTimeout(()=>{s.timer=null;sync()},ms)
 }
 function persist(s){
  try{
   localStorage.setItem(key,JSON.stringify({game,records,cloud:{base:s.base,dirty:s.dirty}}))
   s.local=true
  }catch{s.local=false;status('本机无法保存')}
 }
 function changed(){
  const s=current
  if(!s)return false
  const raw=snapshot()
  if(raw!==s.raw){
   s.raw=raw;s.dirty=true
   persist(s)
   if(!s.conflict){status('等待同步');delay(1400)}
  }
  return true
 }
 function attach(id){
  if(current)clearTimeout(current.timer)
  current=null
  status('本地自动存档　/　离线可玩')
  if(!id)return
  let meta
  try{meta=JSON.parse(localStorage.getItem(key))?.cloud}catch{}
  current={id,base:meta?.base??null,dirty:meta?.dirty??!empty(),raw:snapshot(),local:true,retry:3000}
  sync()
 }
 async function api(s,payload){
  const response=await fetch('/api/save',{method:'POST',credentials:'same-origin',cache:'no-store',
   headers:{'Content-Type':'application/json'},body:JSON.stringify({id:s.id,...payload}),signal:AbortSignal.timeout(15000)})
  if(!response.ok&&response.status!==409)throw Error(String(response.status))
  const result=await response.json()
  if(!('rev' in result))throw Error('revision')
  return {...result,conflict:response.status===409}
 }
 function install(s,remote){
  const prior={game,records}
  stop();closeBox()
  try{
   game=remote.data.game;records=remote.data.records
   s.raw=snapshot()
   render()
  }catch(e){
   game=prior.game;records=prior.records;s.raw=snapshot();render();throw e
  }
  s.base=remote.rev;s.dirty=false;s.conflict=null
  persist(s)
 }
 function describe(data){
  const g=data.game
  const life=g?g.name+' · S'+g.seq+' · '+(1352+Math.floor(g.turn/4))+' Q'+(g.turn%4+1):label('未开局','No active life')
  return life+' · '+data.records.length+label(' 份记录',' records')
 }
 function resolve(s){
  const remote=s.conflict
  if(!remote)return
  modal('存档冲突','<p>两份进度均有变化。选择一份用于所有设备，另一份将被替换。</p><button class="choice" id="cloudPick">使用云端进度</button><small id="cloudInfo" data-verbatim></small><button class="choice" id="localPick">保留本机进度</button><small id="localInfo" data-verbatim></small>')
  $('#cloudInfo').textContent=describe(remote.data)
  $('#localInfo').textContent=describe({game,records})
  $('#cloudPick').onclick=()=>{
   if(current!==s)return
   install(s,remote);sync()
  }
  $('#localPick').onclick=()=>{
   if(current!==s)return
   closeBox();s.base=remote.rev;s.dirty=true;s.conflict=null;persist(s);sync()
  }
 }
 async function sync(manual=false){
  const s=current
  if(!s)return
  if(s.conflict){if(manual)resolve(s);return}
  if(s.busy)return s.busy
  clearTimeout(s.timer);s.timer=null
  status('正在同步…')
  s.busy=(async()=>{
   let retry=0
   try{
    // A missing base means first login, an old local slot, or an interrupted first upload.
    if(!s.dirty||!s.base){
     const remote=await api(s,{action:'read'})
     if(current!==s)return
     if(remote.data){
      if(JSON.stringify(remote.data)===s.raw){
       s.base=remote.rev;s.dirty=false;persist(s)
      }else if(!s.dirty)install(s,remote)
      else if(remote.rev!==s.base)s.conflict=remote
     }else if(s.base)throw Error('missing')
     else s.dirty=true
    }
    if(s.dirty&&!s.conflict){
     const sent=s.raw
     const result=await api(s,{action:'write',base:s.base,data:JSON.parse(sent)})
     if(current!==s)return
     if(result.conflict&&JSON.stringify(result.data)!==sent){
      if(!result.data)throw Error('missing')
      s.conflict=result
     }else{
      s.base=result.rev;s.dirty=sent!==s.raw;persist(s)
     }
    }
    s.retry=3000
    if(s.conflict){
     status('存档冲突 · 打开账号处理')
     if(!$('dialog').open||$('#syncLine'))resolve(s)
    }else{
     status(s.dirty?'等待同步':s.local?'云端已同步':'仅云端保存')
     if(s.dirty)retry=1400
    }
   }catch(e){
    if(current!==s)return
    status(e.message==='401'?'请重新登录':e.message==='413'?'存档过大 · 未同步':s.local?'未同步 · 已存本机':'保存失败')
    if(!['400','401','413','missing'].includes(e.message)){
     retry=s.retry;s.retry=Math.min(90000,s.retry*2)
    }
   }finally{
    s.busy=null
    if(current===s&&retry)delay(retry)
   }
  })()
  return s.busy
 }
 window.moonCloud={attach,changed,sync,pending:()=>!!(current?.dirty||current?.conflict)}
 window.addEventListener('online',()=>sync())
 document.addEventListener('visibilitychange',()=>{if(document.hidden&&current?.dirty)sync()})
})()
