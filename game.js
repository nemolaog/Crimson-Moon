const $=s=>document.querySelector(s), rnd=n=>Math.floor(Math.random()*n),pick=a=>a[rnd(a.length)],clamp=(v,max=100)=>Math.min(max,Math.max(0,v))
const guestKey='crimson-moon-life-1',seasons=['春','夏','秋','冬'],names=['露西亚','格兰特','卡洛','芙蕾','莱昂','希尔达','伊凡','南希']
let key=guestKey
let game=null,records=[],draft={name:pick(names),origin:0,path:0,city:1},timer,automatic=false
function loadSlot(id){
 key=id?guestKey+'-'+id:guestKey
 game=null;records=[]
 try{let saved=JSON.parse(localStorage.getItem(key));if(saved){game=saved.game;records=saved.records||[];if(game?.ritual&&!game.trial)game.ritual=false}}catch{}
}
loadSlot()
const P=()=>paths[game?.path??draft.path],city=()=>cities[game?.city??draft.city],time=()=>1352+Math.floor(game.turn/4)+' 年 · '+seasons[game.turn%4],stage=()=>9-game.seq
function save(){
 if(key!==guestKey&&typeof moonCloud!=='undefined'&&moonCloud.changed())return
 try{localStorage.setItem(key,JSON.stringify({game,records}))}catch{$('#status').textContent='浏览器未允许保存 · 仅本次有效'}
}
function modal(title,html,wide=false){if(automatic)pauseSim('已暂停');let d=$('dialog');d.className=wide?'wide':'';$('#heading').textContent=title;$('#box').innerHTML=html;if(!d.open)d.showModal();d.scrollTop=0}
function closeBox(){$('dialog').close()}
function button(label,action,hint='',disabled=false,cls='choice'){return '<button class="'+cls+'" onclick="'+esc(action)+'" '+(disabled?'disabled':'')+'>'+label+(hint?'<small>'+hint+'</small>':'')+'</button>'}
function primary(s,a,off=false){return button(s+'<span>⟶</span>',a,'',off,'primary')}
function meter(s,n,color='#deac75'){return '<div class="row"><small>'+s+'</small><em class="fit">'+n+'%</em></div><div class="meter"><div style="width:'+n+'%;background:'+color+'"></div></div>'}
function stats(labels,nums){return '<div class="stats">'+labels.map((s,i)=>'<div><small>'+s+'</small><b>'+nums[i]+'</b></div>').join('')+'</div>'}
function note(s){game.log.unshift(time()+'　'+s)}
function logView(log){return log.map(s=>'<div class="log">'+s+'</div>').join('')}
function card(i,action,mini=false){let p=paths[i];return '<button class="panel '+(P()===p?'selected':'')+'" onclick="'+action+'">'+emblem(i)+'<div><strong>'+p.name+'</strong><small>'+(!mini?'序列 '+(p===P()?game?.seq??9:9)+' · ':'')+p.seq[mini?0:game&&p===P()?stage():0]+(mini?'':'　/　'+attributes[p.attr])+'</small></div>'+(!mini?'<span class="arrow">›</span>':'')+'</button>'}
function codex(choose=false){modal(choose?'选择非凡途径':'二十二条途径','<p>点选徽记查看完整序列、导师和能力。</p><div class="grid">'+paths.map((p,i)=>card(i,'detail('+i+','+choose+')',true)).join('')+'</div>',true)}
function help(){
 if(typeof locale!=='undefined'&&locale.english)return modal('How to play','<p>You begin in spring 1352 as a Sequence 9 Beyonder. Each action takes one season. Your story ends in spring 1380, or earlier if you die, lose control or become a god.</p><h3>Advancement</h3><p>Act according to your Sequence to digest the potion. Study texts or attend a gathering to learn the next formula. Open Inventory to buy, trade, hunt or gather ingredients. From Sequence 5 onward, complete a ritual. Its final step can trigger the potion immediately.</p><p>For Sequences 4, 2 and 0 you need witnesses from 1, 2 and 3 cities respectively. Reach Trust 2 by helping residents. For Sequence 0 you must also defeat the Mirror Myth. Sequence 4 marks demigod status and Sequence 2 marks angelhood.</p><h3>Risk and survival</h3><p>Roll at or below the displayed target on a hundred-sided die. Zero Health or Sanity, or 100 Corruption, ends your life. Rest to recover. Guard to prevent critical hits. Check the four potion outcomes before drinking. Injury, low Sanity, corruption and permanent trauma increase risk. Mentor trust, additional witnesses, keepsakes and wards improve your odds.</p><h3>Travel and time</h3><p>Each city has a contact and a crisis. At 100 danger, residents flee. Careers pay after winter. Auctions, job changes and successful advancement take no season. Long seclusion rituals use a separate clock.</p><h3>Auto-play</h3><p>Guided play pauses at decisions. Full auto makes choices for you and saves them. After two backlashes it prioritizes survival. Pause to take a potion yourself or reinforce your ward for another attempt.</p><small>Unofficial fan game. Stories, effects and some formulas and rituals are adapted for play.</small>')
 modal('初入非凡世界','<p>从第五纪 1352 年春开始。你已服下序列 9 魔药。每季行动一次。自动推演可以选择遇事暂停或全自动处理，速度可随时调整。四季为一年，1380 年春迎来终局。</p><h3>如何晋升</h3><p>扮演积累消化度，调查获得材料，拜访导师或研究获取配方。晋升至序列 5 及以上要完成途径仪式。点击材料背包，按配方采集、狩猎或采购。凭证也能换购单项材料。集齐后逐步完成仪式，最后一步会自动服药。隔绝类仪式进入独立阶段，百年时间按历史层单独记录。序列 0 需额外击败镜中神话。晋升序列 4、2、0 分别需要 1、2、3 座城市的见证人。拜访居民完成私人委托或平息危机，信赖达到 2 即可。先存够灵性，污染越高，晋升越危险。升至序列 0 将提前结算。</p><h3>百分骰与危险</h3><p>掷出 1 至 100，点数不超过目标值即成功。低于目标值一半为困难成功，96 以上大失败。生命或精神归零、污染达到 100 都会永久结束本局。休养可以恢复状态。</p><h3>人脉与旅行</h3><p>各地都有独立的居民、物产和危机。危机达到 100 会爆发并波及当地角色。导师所在地有额外收益。每位联系人都有一桩私人委托，选择会记在当地。每年冬季后结算职业收入。拍卖会、转职和成功晋升不消耗季度。晋升失败可能直接死亡或失控。幸存会留下永久创伤，降低之后的成功率。全自动累计两层创伤后会停止服药，仍会工作、处理危机和剧情。晋升序列 4 即为半神，序列 2 为天使。污染、伤势、低精神与永久创伤会降低服药成功率。导师信赖、额外见证人、途径信物和加固防护可以提高成功率。战斗中重创使伤害翻倍并损失 8 精神，防御可避免重创。</p><p>这是独立同人世界线。城市事件、人物、能力数值、配方与仪式均为游戏化设计，货币按金镑统一折算。</p>')}
function archive(){modal('人生档案',(game?'<details><summary>当前手记 · '+time()+'</summary>'+logView(game.log)+'</details><hr>':'')+(records.map(r=>'<details><summary><span data-verbatim>'+r.name+'</span> · '+r.end+' · '+paths[r.path].name+' S'+r.seq+'</summary>'+logView(r.log)+'</details>').join('')||'<p>尚无完结的人生。</p>'))}
function randomize(){let path=rnd(22);draft={path,name:pick(names),origin:rnd(origins.length),city:paths[path].city};render()}
const esc=s=>s.replace(/[&<>"']/g,x=>'&#'+x.charCodeAt(0)+';')
function options(data,v){return data.map((a,i)=>'<option value="'+i+'" '+(i===v?'selected':'')+'>'+a[0]+'</option>').join('')}
function setup(){
 let p=P(),o=origins[draft.origin],c=city()
 $('#hero').innerHTML='<div class="caption">EPOCH V　 ·　 1352</div><h1>绯月纪行</h1><p>诡秘之主　/　非凡人生模拟器</p>'
 $('#stage').innerHTML='<div class="opening"><div class="caption">✦　'+c[1]+'　/　'+c[2]+'</div><h2>'+c[0]+'</h2><p>'+c[3]+'</p></div>'
 $('aside').innerHTML='<div class="row"><h2>书写命运</h2>'+button('⤨　随机出身','randomize()','',false,'tiny fit')+'</div><div class="row"><label class="field"><small>姓名</small><input maxlength="14" value="'+esc(draft.name)+'" oninput="draft.name=this.value"></label><label class="field"><small>出身 · 18 岁</small><select onchange="draft.origin=+this.value;render()">'+options(origins,draft.origin)+'</select></label></div><label class="field"><small>启程城市</small><select onchange="draft.city=+this.value;render()">'+options(cities,draft.city)+'</select></label><hr><div class="row"><em>非凡途径</em><small class="fit">点击更换　/　22 条</small></div>'+card(draft.path,'codex(true)')+'<small>扮演守则　'+p.act+'<br>导师　'+p.mentor+' · '+cities[p.city][0]+'　　初始资金　£'+o[2]+'</small>'+stats(attributes,o[1])+primary('踏入第五纪','start()')+'<small class="hint">独立世界线　·　永久死亡　·　自动存档</small>'
}
function start(){
 let o=origins[draft.origin]
 game={...draft,name:esc(draft.name.trim()||pick(names)),turn:0,seq:9,attr:[...o[1]],gold:o[2],hp:100,sp:100,san:95,taint:0,digest:0,materials:0,formula:false,ritual:false,trust:0,wins:0,rep:0,job:0,gear:[],people:cities.map(()=>({bond:0,danger:12+rnd(32),solved:0})),log:[],phase:'free',bag:[],clues:0,arc:0,deeds:0,heat:0,mentorQuest:false}
 note('你在'+city()[7]+'醒来，桌上只剩空药瓶。你已是序列 9 · '+P().seq[0]+'。');note(P().mentor+'留下的字条写着：“'+P().act+'。记住，你只是在扮演。”');render()
}
function end(s){stop();game.phase='end';game.end=s;note('终局 · '+s);records.unshift(structuredClone(game));records.length=Math.min(30,records.length);render()}
function check(){
 let g=game;for(let k of ['hp','san','sp','taint','digest','heat'])g[k]=clamp(g[k])
 if(!g.hp)end('长眠于绯月之下')
 else if(g.taint>=100||!g.san)end('失控者')
 else if(!g.seq)end('神座 · '+P().name)
 else if(g.turn>=112)end(g.arc>=4&&g.seq<=2?'黎明的锚':g.seq<=2?'最后的天使':g.seq<=4?'圣者的避难所':g.deeds>=6?'十城的守望者':'迷雾中的幸存者')
 else return false
 return true
}
let speed=1,mode='guided',pauseReason='',until=Infinity
function stop(){clearTimeout(timer);automatic=false;pauseReason=''}
function pauseSim(reason='已暂停'){stop();pauseReason=reason;render()}
function schedule(){
 clearTimeout(timer)
 if(automatic)timer=setTimeout(simTick,1200/speed)
}
function setSpeed(value){speed=value;schedule();render()}
function configureSim(){
 modal('自动推演','<p>以晋升为目标，自动扮演、研读、拜访、休养和跨城结交见证人。每步保存进度，刷新后保持暂停。</p>'+
 button('自主抉择','beginSim("guided")','遇到委托、主线、战斗、仪式或晋升就暂停，由你决定。',game.phase!=='free')+
 button('全自动 · 交给命运','beginSim("full")','自动收集材料、战斗、完成仪式与晋升。两次反噬后以生存为主，暂停可手动服药。可能失控或死亡，选择会写入存档。')+
 button('仅推进一年','beginSim("year")','最多推进四季，遇到抉择或晋升会提前暂停。',game.phase!=='free')+
 (game.phase==='battle'?button('仅本场自动战斗','beginSim("fight")','战斗结束立即停下，濒危时撤离。'):''))
}
function beginSim(value){
 if(!game||game.phase==='end')return
 closeBox();stop();mode=value;automatic=true
 until=game.turn+(mode==='year'||mode==='role'?4:Infinity)
 if(!simBoundary()){render();schedule()}
}
function simBoundary(){
 let g=game
 if(!automatic)return true
 if(g.phase==='end'){stop();return true}
 let reason=''
 if(mode==='fight'&&g.phase!=='battle')reason='本场战斗结束'
 else if(mode!=='full'&&mode!=='fight'){
  if(g.phase!=='free')reason=g.phase==='battle'?'遭遇战斗':'等待你的选择'
  else if(isolated())reason='等待完成封闭仪式'
  else if(ready())reason='已满足晋升条件'
  else if(g.seq<=6&&!doneRite()&&g.formula&&!supplyPlan()&&g.digest===100&&anchors()>=required()&&g.sp>=20)reason=apotheosis()?'可举行仪式':'可挑战镜中神话'
  else if(mode==='role'&&g.digest>=100)reason='魔药已消化'
  else if(g.turn>=until)reason='已推进一年'
 }
 if(reason){pauseSim(reason);return true}
 return false
}
function simAction(){
 const g=game
 if(g.phase==='battle'){
  if(g.hp<=g.b.atk+4&&g.b.hp>5+stage())return ['撤离',()=>strike(3)]
  const b=g.b
  // 破绽不必当场消耗。重创可能致命时，先架势防御或用可确保击杀的招式。
  if(!b.sure&&g.hp<=2*b.atk&&b.hp>4&&b.round<6)return ['架势防御',()=>strike(1)]
  if(g.path===7&&g.sp>=15&&g.taint<=12&&b.hp<=skills[7][1]+stage()*3&&b.hp>4&&!b.sure)return [P().skill,()=>strike(2)]
  let id=bestSpell();if(id>=0&&!b.sure&&(!b.weak||b.hp>16+stage()*2+b.weak&&learned(g.path,id).kind!=='察'))return [learned(g.path,id).ability,()=>strike(4,id)]
  const skill=g.sp>=15&&!(g.path===7&&g.taint>=90)&&!(g.path===6&&g.hp<=8)
  return skill&&!g.b.sure&&!g.b.weak?[P().skill,()=>strike(2)]:['左轮射击',()=>strike(0)]
 }
 if(g.phase==='legend'){let l=legendInfo(),i=l.odds[1]>l.odds[0]?1:0;return [l.choices[i],()=>resolveLegend(i)]}
 if(g.phase!=='free'){
  let i=0
  if(g.hp<=25||g.san<=18||g.taint>=82)i=2
  else if(g.phase==='incident'){
   const a=incidents[g.event]
   i=target(a[5],10)>target(a[4],10)?1:0
  }
  if(i!==2&&g.phase==='arc'&&g.hp>70&&g.sp>45&&target(arc[[5,18,34,51].indexOf(g.turn)][4],5)<75)i=1
  const label=i===2?'婉拒委托':g.phase==='incident'?incidents[g.event][2+i]:g.phase==='mentor'?P().act:arc[[5,18,34,51].indexOf(g.turn)][2+i]
  return [label,()=>eventChoice(i)]
 }
 return planFree()
}
function simTick(){
 if(simBoundary())return
 const [label,execute]=simAction()
 note('推演 · '+label)
 execute()
 if(!simBoundary())schedule()
}
function simPanel(){
 const name={guided:'自主抉择',full:'交给命运',year:'推进一年',role:'连续扮演',fight:'自动战斗'}[mode]
 const speeds=[1,3,6].map(n=>button(n+'×','setSpeed('+n+')','',false,'tiny '+(speed===n?'selected':''))).join('')
 return '<div class="simbar">'+button(automatic?'Ⅱ 暂停推演':'▷ 自动推演',automatic?'pauseSim()':'configureSim()','',false,'tiny toggle')+speeds+'</div>'+
 (automatic?'<h3>'+name+'　·　'+time()+'</h3><p>下一步　'+simAction()[0]+'</p><div class="scroll">'+logView(game.log.slice(0,3))+'</div>':(pauseReason?'<small class="rose">'+pauseReason+'</small>':''))
}
if(document.addEventListener)document.addEventListener('visibilitychange',()=>{if(document.hidden&&automatic)pauseSim('页面已隐藏，推演暂停')})
function home(){stop();game=null;save();render()}
function retire(){modal('封存本局？','<p>这段人生将进入历史档案，无法继续。</p>'+primary('确认封存',"closeBox();end('归于平凡')"))}
function target(k,mod=0){let g=game;return Math.max(12,Math.min(95,g.attr[k]+mod+stage()*2+(g.gear.includes(0)?6:0)-Math.floor(g.taint/6)))}
function roll(label,n){
 let v=rnd(100)+1,ok=v<=n
 note(label+'　D100　'+v+' / '+n+'　'+(v<=n/2?'困难成功':ok?'成功':v>=96?'大失败':'失败'))
 if(v>=96)game.taint+=4
 return ok
}
const jobs=[['自由调查员',8,0],['非凡顾问',16,4],['教会联络人',23,9],['隐秘组织执事',34,16],['地区守护者',48,24]]
function next(){pauseReason=''
 let g=game;if(check())return;g.phase='free';g.turn++;g.sp+=6
 if(g.turn%4===0){let gold=jobs[g.job][1];g.gold+=gold;g.heat=Math.max(0,g.heat-8);note('年度收入 +£'+gold+' · '+jobs[g.job][0])}
 for(let [i,n] of g.people.entries()){
 n.danger+=1+rnd(4)
 if(n.danger>=100){n.danger=30;n.bond=Math.max(0,n.bond-1);note(cities[i][0]+'爆发「'+cities[i][5]+'」，居民撤离。');if(i===g.city){g.san-=10;g.hp-=8}}
 }
 if(g.heat>=80){g.heat=25;g.gold=Math.floor(g.gold*.7);g.san-=8;note('遭官方调查，损失三成资产和 8 点精神。')}
 if(check())return
 if([5,18,34,51].includes(g.turn))g.phase='arc'
 else if([13,43].includes(g.turn))g.phase='legend'
 else if(g.turn%6===2){g.phase='incident';if(!g.bag.length)g.bag=incidents.map((_,i)=>i);g.event=g.bag.splice(rnd(g.bag.length),1)[0]}
 else if(g.turn===7)g.phase='mentor'
 else if(g.turn%9===0)battle('追逐气息的灵界掠食者','wild')
 render()
}
function act(type){
 let g=game,p=P(),n=g.people[g.city],local=g.city===p.city
 if(g.phase!=='free'||isolated())return
 if(type==='role'){
 let ok=roll('扮演 · '+p.seq[stage()],target(p.attr,15))
 let gain=(ok?52:34)+(local?8:0)+(g.gear.includes(2)?10:0)
 g.digest+=gain;g.gold+=9;g.sp-=8;g.rep+=ok?1:0;note(learned().rule+'。消化 +'+gain+'%，酬金 £9。')}
 if(type==='research'){
 g.sp-=12;g.attr[2]=Math.min(90,g.attr[2]+2)
 let ok=roll('古赫密斯语',target(2,8));g.clues+=ok?2:1
 if(ok||g.clues>=2){g.formula=true;g.materials++;g.clues=0;note('译出下一阶配方，获得一张凭证。')}else note('还缺一段译文，下次研读必定完成。')}
 if(type==='visit'){
 let bonus=local?2:1;g.trust+=bonus;n.bond++;g.rep++;g.formula=true;g.digest+=20;g.san+=6
 note(city()[4]+'带你拜访了当地聚会。'+p.mentor+'送来下一阶配方，消化 +20%。')
 if(local||n.bond>=2){g.materials++;note('获赠交易凭证 ×1。')}}
 if(type==='rest'){g.hp+=38;g.sp+=60;g.san+=28;g.taint-=20;g.heat-=10;note('在灵性之墙内冥想。生命 +38，灵性 +60，精神 +28，污染 −20。')}
 if(type==='work'){g.gold+=24+g.job*5;g.rep+=2;g.digest+=12;note('以'+jobs[g.job][0]+'的身份处理日常委托，声望 +2。')}
 next()
}

function rate(){return promotionRisk().success}
function anchors(){return game.people.filter(n=>n.bond>=2).length}
function required(){return game.seq<=1?3:game.seq<=3?2:game.seq<=5?1:0}
function contact(){
 let g=game,n=g.people[g.city],p=P(),f=favors[g.city]
 modal(city()[4],'<em>信赖 '+n.bond+'　·　导师 '+p.mentor+' '+(p.city===g.city?'在此地':'可通信')+'</em><p>“'+f[0]+'”</p>'+
 button('参加聚会，交换配方',"closeBox();act('visit')",'信赖 +1，消化 +20%，精神 +6。导师在场或信赖达到 2 时获赠交易凭证。')+
 (!n.favor?button(f[1],'favor(0)','私人委托 · 支付 £12，信赖 +2，精神 +12，声望 +2',g.gold<12)+button(f[2],'favor(1)','秘密调查 · 信赖 +2，凭证 +2，灵性 −15，污染 +6',g.sp<15):'<p>你上次的选择　'+f[n.favor]+'。<br>这位朋友愿为你见证晋升。</p>'))
}
function favor(i){
 closeBox();let g=game,n=g.people[g.city];n.favor=i+1;n.bond+=2;g.digest+=15
 if(i){g.materials+=2;g.taint+=6;g.sp-=15}else{g.gold-=12;g.san+=12;g.rep+=2}
 note(city()[4]+' · '+favors[g.city][i+1]+'。信赖 +2，消化 +15%。');next()
}
function ready(){return game.phase==='free'&&game.formula&&supplies()&&qualified()&&doneRite()}
function promote(){pauseReason='';if(ready()){closeBox();drink()}}

const skills=[
['下一击必定命中',9],['闪避本轮攻击',13],['窃取 £8',12],['敌人两回合减伤害 8',14],['净化 7 点污染',15],['揭示弱点，下次射击增伤 20',13],['重击，但消耗 4 点生命',28],['以 5 点污染换取爆发',31],['召来亡魂抵消 12 点伤害',16],['让对手沉眠一轮',12],['获得 18 点防护',10],['标记猎物，战技逐次增强',13],['镜像吸收一次攻击',12],['恢复 14 点生命',11],['吸取 9 点生命',16],['把敌方攻势转成额外伤害',9],['禁止对方下一轮使用重击',15],['低生命敌人受到双倍伤害',17],['格挡并反击一半敌方攻势',10],['额外获得 1 份材料，每场一次',14],['机偶持续造成 6 点伤害',12],['随机造成 8 至 36 点额外伤害',4]]
function skillText(i){return skills[i][0]+' · 基础伤害 '+skills[i][1]}
function battle(enemy,kind){pauseReason=''
 let g=game;g.phase='battle';g.b={enemy,kind,hp:32+stage()*5+(kind==='arc'?12:0),atk:8+rnd(14)+stage(),round:1};note('遭遇 · '+enemy)
}
function shotChance(){return game.b.sure?100:target(0,game.b.weak?42:22)}
function strike(i,id=stage()){pauseReason=''
 let g=game,b=g.b,j=g.path,hit=0,damage=b.atk
 if(i===3){g.san-=5;g.heat+=8;note('脱身，精神 −5，关注 +8。');if(b.kind==='arc')g.arcMiss=true;delete g.b;next();return}
 if(i===4){if(id>stage()||g.sp<spellCost(id))return;g.sp-=spellCost(id);let result=spell(id);hit=result.hit;damage-=result.shield}
 if(i===0){let ok=b.sure||roll('射击',shotChance());hit=ok?16+stage()*2+(b.weak||0):4;b.sure=b.weak=0}
 if(i===1){damage=Math.max(0,damage-17);g.sp+=12;hit=5+stage()}
 if(i===2){
 if(g.sp<15)return;g.sp-=15;hit=skills[j][1]+stage()*3
 switch(j){
 case 0:b.sure=1;break
 case 1:case 9:case 12:damage=0;break
 case 2:g.gold+=8;g.heat+=3;break
 case 3:b.soft=2;break
 case 4:g.taint-=7;break
 case 5:b.weak=20;break
 case 6:g.hp-=4;break
 case 7:g.taint+=5;break
 case 8:damage-=12;break
 case 10:damage-=18;break
 case 11:hit+=b.round*6;break
 case 13:g.hp+=14;break
 case 14:g.hp+=9;break
 case 15:hit+=b.atk;break
 case 16:b.ban=true;break
 case 17:if(b.hp<=28)hit*=2;break
 case 18:hit+=Math.floor(damage/2);damage=0;break
 case 19:if(!b.looted)g.materials++;b.looted=true;break
 case 20:b.bot=true;break
 case 21:hit+=8+rnd(29);break
 }}
 b.lastCast=i===4?id:-1
 if(b.soft){damage-=8;b.soft--}
 if(b.burn){hit+=5;b.burn--}
 if(b.bot)hit+=6
 if(g.gear.includes(1))hit+=5
 b.hp-=hit;damage=b.hp<=0?0:Math.max(0,damage-(g.gear.includes(3)?5:0))
 if(damage&&i!==1&&rnd(100)<criticalChance()){damage*=2;g.san-=8;note('敌人重创，伤害翻倍，精神 −8。')}
 g.hp-=damage
 note((i===4?learned(g.path,id).ability:['左轮射击','防守',''+P().skill][i])+'　造成 '+hit+'，受到 '+damage+'。')
 if(check())return
 if(b.hp<=0){g.wins++;g.materials+=2;g.digest+=26;g.gold+=22;g.rep+=2
 if(b.kind==='hunt')storeLot(recipe(g.path,b.starter?0:stage()+1)[b.lot],'狩猎所得')
 if(b.kind==='rite')completePart()
 if(b.kind==='unique'){g.unique=true;note('获得唯一性和两份序列一特性。')}
 if(b.kind==='city')solve()
 if(b.kind==='mentor'){g.mentorQuest=true;g.trust+=4;g.formula=true}
 if(b.kind==='arc')g.arc++
 note('战斗胜利，凭证 +2，消化 +26%，金镑 +22。');delete g.b;g.phase='free';if(b.kind==='rite'&&g.ritual&&ready())promote();else next()}
 else{b.round++;b.atk=b.ban?7:8+rnd(14)+stage();b.ban=false;render()}
}
function solve(){let g=game,n=g.people[g.city];n.danger=0;n.bond+=2;n.solved++;g.deeds++;g.rep+=2;note(city()[5]+'得到控制。'+city()[4]+'与你的关系 +2。')}
function investigation(){
 let g=game,c=city(),n=g.people[g.city],v=target(P().attr,12+Math.min(12,n.bond*3)-Math.floor(n.danger/5))
 modal(c[5],'<p>'+c[3]+'</p><em>'+c[4]+' · 信赖 '+n.bond+'</em>'+meter('危机',n.danger,'#c45c68')+button('以'+attributes[P().attr]+'追查','investigate('+v+')','成功率 '+v+'% · 灵性 −10，失败触发战斗',g.sp<10)+button('直接迎战','confront()','获得主材并降低危机，战败可能死亡'))
}
function investigate(v){closeBox();let g=game;g.sp-=10;if(roll('调查',v)){solve();g.materials+=2;g.digest+=27;g.gold+=16;note('获得两张交易凭证和 £16，消化 +27%。');next()}else confront()}
function confront(){closeBox();battle(city()[5]+' · 失控者','city');render()}
function travel(){
 modal('蒸汽与海路','<p>每次旅行花费 £8 与一季。每座城都有自己的危机与联系人。</p><div class="grid">'+cities.map((c,i)=>{let n=game.people[i];return button(c[0]+(i===game.city?' · 所在地':i===P().city?' · 导师':''),'go('+i+')',c[1]+' / '+c[4]+'<br>危机 '+n.danger+'　信赖 '+n.bond+'<br>'+c[5],game.gold<8||i===game.city)}).join('')+'</div>',true)
}
function go(i){closeBox();game.city=i;game.gold-=8;game.digest+=game.path===1?28:8;note('抵达'+city()[0]+'，在'+city()[7]+'安顿下来。');next()}
const items=[['银边单片镜','所有百分骰属性检定 +6',32],['驱邪弹匣','每击额外伤害 +5',42],['无字剧本','每次扮演消化 +10%',36],['守夜斗篷','受到伤害 −5',46],['凭证匣','获得两张交易凭证',24],['秘方残页','解锁下一阶配方',20]]
function market(){
 let g=game
 if(!g.auction||g.auction.t!==g.turn)g.auction={t:g.turn,bids:items.map(x=>x[2]+rnd(11))}
 modal('地下拍卖会 · £'+g.gold,'<p>本季只可成交一件。底价上方还有其他买家的暗标。出价达到最高暗标即成交，失败可加价。</p>'+items.map(([s,d,v],i)=>{let owned=g.gear.includes(i),bid=g.auction.bids[i];return button(s+'　£'+(bid-10)+' 起','bid('+i+')',d+(owned?'　· 已装备':''),owned||g.auction.sold||g.gold<bid-10)}).join('')+'<hr><small>已装备　'+(g.gear.map(i=>items[i][0]).join('、')||'无')+'</small>')
}
function bid(i,msg=''){let b=game.auction.bids[i];modal(items[i][0],'<p>'+items[i][1]+'　·　持有 £'+game.gold+'</p><em>'+msg+'</em>'+[b-10,b-5,b].map((v,j)=>button('出价 £'+v,'offer('+i+','+v+')',['试探','竞争','保价'][j],v>game.gold)).join('')+button('离席','market()'))}
function offer(i,v){let g=game,a=g.auction;a.ceiling??={};a.ceiling[i]??=a.bids[i]-rnd(11)
 if(v<a.ceiling[i])return bid(i,'对手加价，当前报价 £'+(v+1))
 g.gold-=v;a.sold=true;if(i===4)g.materials+=2;else if(i===5)g.formula=true;else g.gear.push(i)
 note('以 £'+v+' 拍下'+items[i][0]+'。');closeBox();render()}
function profile(){
 let g=game,n=g.people[g.city]
 modal('人物与人脉','<h3><span data-verbatim>'+g.name+'</span>　·　'+origins[g.origin][0]+'</h3>'+stats(attributes,g.attr)+'<p>导师 '+P().mentor+' · 信赖 '+g.trust+'<br>本地 '+city()[4]+' · 信赖 '+n.bond+'<br>声望 '+g.rep+'　官方关注 '+g.heat+' / 100<br>战斗胜场 '+g.wins+'　平息危机 '+g.deeds+'　主线 '+g.arc+'/4<br>装备 '+(g.gear.map(i=>items[i][0]).join('、')||'无')+'</p><h3>职业 · 每年收入</h3>'+jobs.map(([s,v,rep],i)=>button(s+'　£'+v,'game.job='+i+';note("转职为"+jobs[game.job][0]);closeBox();render()','所需声望 '+rep+(i===g.job?'　当前':''),g.rep<rep||i===g.job)).join('')+'<hr>'+button('封存本局','retire()'))
}
const arc=[
['没有寄件人的邮袋','十座城同时收到了一袋烧焦的车票。票背拼在一起，是一张通向灵界的铁路图。','解读地图','登上最后一班车',2,'纸灰列车员'],
['车站里的雨','雨水逆流进云层。车站里挤满了乘客，他们都把你的名字绣在手帕上。','询问旅客的来历','阻止检票',3,'空心检票员'],
['迟到十三年','列车员说，列车载走了每座城市最难忘的一天。找回记忆的人会被自己的过去取代。','分辨真正的记忆','切断车厢',1,'昨日的倒影'],
['终点没有站名','站台尽头是一扇门。门外的家人都在向你挥手，唯独他们的影子留在了车厢里。','封闭灵界入口','击碎站钟',0,'永不抵达的旅人']]
function eventChoice(i){
 let g=game
 if(i===2){note('你谢绝了这次委托，故事在别处继续。');next();return}
 if(g.phase==='mentor'){if(i===1){battle('觊觎配方的密探','mentor');render();return}
 let ok=roll(P().act,target(P().attr,12));if(ok){g.trust+=4;g.formula=true;g.mentorQuest=true;g.materials+=2;note('导师赠予配方和两张凭证。')}else{g.san-=8;note('未通过试炼，精神 −8。')}}
 else if(g.phase==='arc'){
 let a=arc[[5,18,34,51].indexOf(g.turn)]
 if(i===1){battle(a[5],'arc');render();return}
 if(roll(a[2],target(a[4],g.mentorQuest?15:5))){g.arc++;g.rep+=3;g.materials+=2;note('取得一枚车票残片，凭证 +2。')}
 else{g.taint+=9;g.san-=8;note('未能回收车票，污染 +9，精神 −8。')}}
 else{let a=incidents[g.event],k=a[4+i]
 if(roll(a[2+i],target(k,10))){g.gold+=25;g.materials++;g.rep+=2;g.digest+=30;note(a[6+i]+' 金镑 +25，凭证 +1，消化 +30%。')}
 else{g.hp-=12;g.taint+=5;note('意外负伤，生命 −12，污染 +5。')}}
 next()
}

function scene(){
 let g=game,p=P(),s=''
 if(g.phase==='end')return '<em>命运终章</em><h2>'+g.end+'</h2>'+endingDetail()+'<p><span data-verbatim>'+g.name+'</span> · '+p.name+'途径　'+p.seq[stage()]+'<br>平息 '+g.deeds+' 起危机，与 '+g.people.filter(x=>x.bond).length+' 座城的居民相识。你留下了 '+g.log.length+' 则手记。</p>'+primary('开启新的人生','home()')
 if(g.phase==='battle'){
 let b=g.b
 return '<div class="caption">CLASH　/　ROUND '+b.round+'</div><h2>'+b.enemy+'</h2><em>敌方生命 '+b.hp+'　基础攻击 '+b.atk+'　重创率 '+criticalChance()+'%（防御可免重创）</em>'+button('左轮射击','strike(0)','命中 '+(b.sure?100:shotChance())+'% · 伤害 '+(16+stage()*2+(b.weak||0)))+button(learned().ability+' · S'+g.seq,'strike(4)',effectOf(learned())[1]+' · 灵性 −'+spellCost(stage()),g.sp<spellCost(stage()))+button('已学能力 · '+(stage()+1)+' 项','skillList()')+button(p.skill+'　✦ −15 灵性','strike(2)',skillText(g.path)+'，序列加成 +'+stage()*3,g.sp<15)+button('架势防御','strike(1)','减伤 17，回复 12 灵性，反击 '+(5+stage()))+button('撤离','strike(3)','精神 −5，官方关注 +8')
 }
 if(g.phase==='free'&&isolated())return '<h2>封闭仪式 · '+P().seq[stage()+1]+'</h2><p>'+ritualName()+'</p>'+trialPanel()
 if(g.phase==='free')return journeyShortcut()+'<h3>本季行动</h3><p>'+(anchors()<required()?'晋升需要 '+required()+' 位见证人，现有 '+anchors()+' 位。拜访不同城市的居民，把信赖提升到 2。':p.seq[stage()]+' · '+learned().ability+'　“'+learned().rule+'。”')+'</p>'+primary('扮演 · '+p.seq[stage()],"act('role')")+ '<div class="wrap ribbon">'+[['调查危机','investigation()'],['研读古文',"act('research')"],['拜访聚会','contact()'],['工作赚钱',"act('work')"],['冥想休养',"act('rest')"],['前往别城','travel()']].map(([n,a],i)=>button(n,a,'',i===1&&g.sp<12,'')).join('')+'</div><small class="hint">1380 年春结算　·　'+city()[5]+' '+g.people[g.city].danger+'%</small>'
 if(g.phase==='legend'){let l=legendInfo();return '<em>途径故事 · '+(g.turn===13?'上':'下')+'</em><h2>'+l.title+'</h2><p>'+l.story+'</p>'+l.choices.map((n,i)=>button(n,'resolveLegend('+i+')',(i?'途径':'交涉')+'检定 '+l.odds[i]+'%')).join('')+button('不介入','resolveLegend(2)')}
 if(g.phase==='mentor')s='<em>导师委托　/　'+p.mentor+'</em><h2>'+p.name+'的试炼</h2><p>'+p.quest+'。</p>'+button(p.act,'eventChoice(0)','检定 '+target(p.attr,12)+'%')+button('正面迎战','eventChoice(1)','战斗 · 胜利解锁配方')
 if(g.phase==='arc'){let j=[5,18,34,51].indexOf(g.turn),a=arc[j];s='<em>雾中铁路　/　第 '+(j+1)+' 章</em><h2>'+a[0]+'</h2><p>'+a[1]+'</p>'+button(a[2],'eventChoice(0)',attributes[a[4]]+'检定 '+target(a[4],g.mentorQuest?15:5)+'%')+button(a[3],'eventChoice(1)','战斗 · '+a[5])}
 if(g.phase==='incident'){let a=incidents[g.event];s='<em>地方委托　/　'+city()[4]+'</em><h2>'+a[0]+'</h2><p>'+a[1]+'</p>'+[0,1].map(i=>button(a[i+2],'eventChoice('+i+')',attributes[a[i+4]]+'检定 '+target(a[i+4],10)+'%')).join('')}
 return s+button('婉拒委托','eventChoice(2)')
}
function render(){
 let g=game
 $('main').classList.toggle('playing',!!g)
 if(!g){setup();save();paint(draft.city);canvas.dataset.city=String(draft.city);return}
 let p=P(),c=city(),busy=g.phase!=='free'||automatic||isolated()
 $('#hero').innerHTML='<div class="caption">第五纪　/　'+time()+'</div><h1>'+c[0]+'</h1><p>'+c[2]+'　·　'+c[4]+'</p>'
 $('#stage').innerHTML='<article>'+(g.phase==='end'?'':simPanel())+(automatic?'':scene())+'</article>'
 $('aside').innerHTML='<div class="row"><h3><span data-verbatim>'+g.name+'</span></h3><small class="fit">'+(18+Math.floor(g.turn/4))+' 岁'+(g.historyYears?' · 隔绝 '+g.historyYears+' 年':'')+'　'+jobs[g.job][0]+'</small></div>'+card(g.path,'detail('+g.path+')')+stats(['生命','灵性','精神','金镑'],[g.hp,g.sp,g.san,'£'+g.gold])+meter('魔药消化',g.digest)+meter('污染',g.taint,'#da6268')+((g.scars||g.braced)?'<small>永久创伤 '+(g.scars||0)+' 层　'+(g.braced?'防护已加固':'')+(g.cautious?'　守望中':'')+'</small>':'')+'<div class="row"><small>材料 '+recipe().filter(held).length+'/'+recipe().length+'　配方 '+(g.formula?'已掌握':'未取得')+'</small>'+button('背包 · 晋升 '+(g.seq?'S'+(g.seq-1):'已完成')+(ready()?' ◆':''),'ascent()','',busy,'tiny fit')+'</div><div class="wrap ribbon">'+button('人脉与职业','profile()','',busy,'')+button('拍卖会','market()','',busy,'')+button('连续扮演',"beginSim('role')",'',busy||g.digest>=100,'')+'</div><hr><div class="row"><em>旅途手记</em>'+button('全部记录','archive()','',false,'tiny fit')+'</div><div class="scroll">'+logView(g.log.slice(0,9))+'</div>'
 $('#stage').scrollTop=0;save();if(canvas.dataset.city!==String(g.city)){paint(g.city);canvas.dataset.city=String(g.city)}
}
render()



