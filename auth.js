;(()=>{
 if(location.protocol==='file:')return
 const account=$('#account')
 let user=null,enabled=false,script,expiration,version=0
 async function request(action,credential){
  const response=await fetch('/api/auth',{
   method:action?'POST':'GET',credentials:'same-origin',cache:'no-store',
   headers:action?{'Content-Type':'application/json'}:{},
   body:action?JSON.stringify({action,credential}):undefined,
   signal:AbortSignal.timeout(8000)
  })
  if(!response.ok)throw Error('登录服务不可用')
  return response.json()
 }
 function apply(next){
  clearTimeout(expiration)
  if(user?.id!==next?.id){
   stop();closeBox();save()
   loadSlot(next?.id)
   moonCloud.attach(next?.id)
   draft={name:pick(names),origin:0,path:0,city:1}
   render()
  }else if(next)moonCloud.sync()
  user=next
  account.hidden=false
  account.textContent=user?'我的账号':'登录'
  if(user)expiration=setTimeout(()=>{version++;apply(null)},Math.max(0,user.expires*1000-Date.now()))
 }
 async function refresh(){
  const rev=++version
  try{
   const state=await request()
   if(rev!==version)return
   enabled=state.enabled
   apply(state.user)
  }catch{if(!user)account.hidden=false}
 }
 function loadGoogle(){
  if(window.google?.accounts?.id)return Promise.resolve()
  if(!script)script=new Promise((resolve,reject)=>{
   const tag=document.createElement('script')
   tag.src='https://accounts.google.com/gsi/client'
   tag.async=true
   tag.onload=resolve
   tag.onerror=()=>{script=null;reject(Error('Google 服务未加载'))}
   document.head.appendChild(tag)
  })
  return script
 }
 async function login(){
  modal('登录绯月纪行','<p>登录后自动同步当前人生和历史记录。游客进度单独保留在本机。</p><div id="googleButton">正在连接 Google…</div><small>登录状态保留七天。使用同一账号可在其他设备继续。</small>')
  const box=$('#googleButton')
  try{
   const [{clientId,nonce}]=await Promise.all([request('start'),loadGoogle()])
   if(!box.isConnected||!$('dialog').open)return
   box.textContent=''
   google.accounts.id.initialize({client_id:clientId,nonce,auto_select:false,ux_mode:'popup',
    callback:async ({credential})=>{
     if(!box.isConnected||!$('dialog').open)return
     box.textContent='正在验证身份…'
     version++
     try{apply((await request('login',credential)).user)}
     catch{box.textContent='验证失败或登录超时，请关闭窗口后重试。'}
    }})
   google.accounts.id.renderButton(box,{theme:'filled_black',size:'large',text:'signin_with',locale:locale.english?'en_US':'zh_CN'})
  }catch{box.textContent='暂时无法连接 Google，请检查网络后重试。'}
 }
 account.onclick=()=>{
  if(!user){
   if(enabled)return login()
   return modal('游客模式','<p>登录服务尚未配置或暂时不可用。你可以继续游玩，进度将保存在当前浏览器。</p>')
  }
  modal('我的账号','<h3 id="playerName"></h3><p id="syncLine"></p><small>切换设备前请确认云端已同步。退出登录后将切回游客进度。</small><button class="choice" id="syncNow">立即同步</button><button class="choice" id="signOut">退出登录</button>')
  $('#syncLine').textContent=$('#status').textContent
  $('#syncNow').onclick=()=>moonCloud.sync(true)
  $('#playerName').textContent=user.name
  const out=$('#signOut')
  out.onclick=async()=>{
   if(moonCloud.pending()){
    await moonCloud.sync(true)
    if(!out.isConnected)return
    if(moonCloud.pending()&&!confirm(locale.english?'Not synced. Sign out anyway?':'尚未同步，仍然退出登录？'))return
   }
   version++;out.disabled=true
   try{
    await request('logout')
    apply(null)
    window.google?.accounts?.id?.disableAutoSelect()
   }catch{out.textContent='退出失败，点击重试';out.disabled=false}
  }
 }
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)refresh()})
 refresh()
})()
