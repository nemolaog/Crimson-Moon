// S5 到 S0。前缀分别表示地点、能力检定、战斗、独处、计时及跨城目标。
// 数字是所需总数，冒号后为一次行动的规模。
const journeys=`
@3雇船出海/察追踪人鱼群/灵在歌声响起时服药|谋编排半神陨落的戏剧/谈300:150邀请观众/战舞台上的半神|谋封闭历史入口/隐300:100脱离现实/灵以历史遗民的身份归来|谋考证失落年代/访3寻回历史遗物/灵让遗迹重现人间|@9选择秘偶城址/灵300:100布置秘偶/谋编织交错的人生/察确认灵界映出城市|谋留下两段矛盾的历史/灵交换过去与当下/察让世界承认虚假的历史
访4标记遥远的灵界坐标/灵连通四处坐标|察定位敌对半神/战反抗封印的半神/灵闭合封印|察3记录星界投影对应的险境/灵携记录返回|星9在异星留下传说/察确认传说已流传|谋测定脉冲星轨道/灵登临星体并建立联系|灵接受神级放逐/谋寻找封印漏洞/灵从放逐地脱身
谈30:10锁定梦主/灵同时进入梦境扮演反派|谈9:3赢得自愿供养者/察确认没有强迫|谋寻找制度漏洞/谈利用漏洞瓦解秩序|谈以凡人身份取得信任/世3与身份一同老去|@8接管全城的时钟/日7:1扰乱时间|察锁定正在登神的目标/谋窃取仪式身份/灵在登神瞬间取代对方
察追踪人头鸟妖/谈缔结契约取得尾羽/灵握羽激起强烈情绪|谈10000:2500聚集观众/灵引发万人情绪共振|谈100000:25000联结梦主/灵同夜引入共同的梦|察追索全城的梦魇/谋揭开噩梦源头|谋以真人为原型写下长篇/谈推动人物按情节行动/察验证命运印记|谋写下时代预想/访4推动社会潮流/察见证预想兑现
@5凿取不融坚冰/灵在冰室中隔绝光线|察确认最珍爱的感情/灵封存情感/灵在服药时取回|谋确立正义准则/季12逐季践行准则|@9找到永夜之城/灵唤回白昼|灵召来纯白光辉/察确认影子消融|访10铺设迎日祭坛/灵同时引动日出
谋50:10教授通才/察检验学生所学|察捕捉未来片段/谋使片段成为现实|谋3破解圣者谜题/察验证答案|谋策划天使的败局/谈诱导敌对势力出手/察确认天使陨落|灵进入半混沌/察保持自我清醒|察直面神级灾变/谋求得唯一解
@4出海寻找奥布尼斯/察循海流找到海怪/身进入海怪腹中|@3征集船员/身横穿风暴眼/谈安置幸存者|访3设立海事法庭/季4维系海域秩序|灵1000000:250000扩大天灾影响/谈使敬畏流传|察定位晋升仪式/灵3以雷霆中断序列一晋升|谈300000:75000积累畏惧的信徒/战独力挑战真神化身
灵灵魂离体/察驱使肉身服药并回归|谈12000:3000以低语诱导堕落/察检验堕落印记|谈3协调人格/灵共同祈祷|战叛逃的影子/灵开辟阴影领地|灵接近神秘学太阳/刻15:5维持阴影|察找回全城罪责/灵转移罪印
察寻找冥界裂隙/灵接触气息并返回|察找到死亡侵蚀的地下河/葬60:20与魔药同葬|谈接管亡灵船/灵横渡冥河|谋制定律法/谈300:100取得亡魂认可|访5传播死亡之名/灵将真名与死亡相连|谋构建亡者归宿/灵汇聚死亡支流
身肉身进入灵界/察与自身信息重合|察取得神子血脉/谋绘制安魂阵|灵直面死亡/察接纳最深恐惧|谋封闭无光密室/闭12断绝一切外联|访4收拢厄运/灵午夜归还黑暗|灵10000:2500连接梦境/察让群梦一同入夜
身修筑防线/战日出前的最后一波攻势|察锁定高阶魔物/战高阶猎物|身收集银甲碎片/谋在黄昏重铸|谈组织队伍/灵舍弃自己的声名|谈赢得族群信赖/战最后防线的入侵者|察见证文明衰落/战旧日文明的终战
谋布置陷阱/战生擒高阶目标/谈当面拆解计谋|谈30:10招募同袍/季2共同演练/战军团合击考验|谈3调解军团矛盾/战联合战役|察锁定天气边界/灵逆转整片天象|战3曾击败你的军队/谈接受投降|访4点燃大陆战火/战4大陆会战
灵切断替身联系/火15:5清醒承受火刑|察30000:10000追踪疫灾波及者/灵收集绝望|察独自深入镜界/战镜中的自己|访3追踪灾变前沿/身进入灾变中心|察勘察文明废墟/灵重建镜界|灵打开灾厄通道/察见证两界灾变重合
察4观察普通动物习性/谋3记录非凡生物构造|谋分离生命精华/灵炼成生命之石|察寻得相邻三途径序列三遗骸/身亲自安葬|灵催发荒原生机/季4观察荣枯循环|访10在不同生态播种/察核实种子存活|谋建立生命循环/季4停止干预并观察
谋收齐月相金属与宝石/察采集对应灵血/灵在满月完成调和|察辨认真正的月亮/灵取得月亮的回应|察3寻回过去现在未来的月相/灵定义真名|谋设计生命结构/灵使造物适应异域|谈取得凡人赞美/灵让神话生物认可|访4布置潮汐节点/灵引动绯月潮汐
谈掌控地下秩序/月3维持十倍犯罪率|谈7联合同级官员/谋通过同盟决议|察3凭直觉改写天使仪式/灵使新仪式生效|谋建立严密制度/季3观察失序|谈颁下王令/谋公开律法矛盾|谈建立国度并宣告帝号/谋制定反常法典与建筑规范/陵9秘密修筑陵寝/访3筹备全民祭典/灵在陵寝内同步登基
察独自核实序列五通缉犯/战受裁决的通缉者|谋制定并颁布新法/察查明违法事实/谈10000:2500依法执行处罚|战天使级异常/谈独力恢复当地秩序|访4调停大陆纷争/谋订立百年均势条约|谈10000000:2500000建国并聚集国民/谋将意志编入完整法典/察核验全国秩序|谋公布审判规则/察搜集真神涉案证据/谈依规则裁决
察7收集不同欲望/谋找出共同源头|谈2取得契约双方承诺/灵收取代价|访10散播同一句低语/察对照各地回应|战血庭守卫/谈接受效忠|察找到纯洁圣地/灵留下永久污点|灵7收回放逐的恶念/察辨明自己的名字
察循执念进入灵界/灵收回遗念|察定位同途径神性木乃伊/灵完成附身|谈招募传誓人/季4维持缄默|谋打开远古封印/察找回真名|灵约束本能/察接纳血脉|访4树立封印/灵围合神国
察3记录危险星界投影/谋整理成卷|谋考据遗失事件/灵重新演绎|谋预言半神事件/候12等待预言兑现/察见证应验|谋解析自身/灵以核心知识锚定自我|察识别知识污染/灵切断高位灾祸|谋编纂公开读本/访5传播秘密
谋校准天文台/察预报异常天象|察定位灵界知识/灵融合自身灵体|察记录生命转化/季2见证荒芜|谋3完成原创实验/谈发表开创性成果|谋撰写技术手册/访4推广新知识|谋制造神迹原型/谈交由凡人独立操作
灵封存幸运/厄30:10保持无幸运状态|灵耗尽好运/战毫无准备的灾劫|察锚定十年后的自己/标10布设逐年命运道标|察记录国家启示/谈推动预兆兑现|灵封存记忆/身完成新生/察取回记忆|察辨别命运支流/灵抓住唯一时机
`.trim().split('\n').map(row=>row.split('|').map(route=>route.split('/').map(raw=>{
 const [,kind,n,batch,label]=raw.match(/^(.)(\d+)?(?::(\d+))?(.+)$/)
 return {kind,label,city:kind==='@'?+n:null,total:kind==='@'?1:+n||1,batch:+batch||1}
})))

// 一份是配方指定用量的一整包。序列一自身特性不从背包扣除。
function recipe(i=game.path,j=stage()+1){
 if(j>9)return []
 let f=formulaFor(i,j),p=paths[i]
 let mains=j===9?[p.name+'唯一性',p.seq[8]+'额外特性 ×2']:f.main.split('、')
 return [...mains,...f.aux.split('、')].map((name,k)=>{
  let main=k<mains.length,special=main&&j===9
  let zone=/海|鱼|鲨|水|虾|鲸|潮|珊瑚|章鱼/.test(name)?3:/冰|雪|霜|寒|狼/.test(name)?5:/树|花|草|蘑|叶|种子|藤/.test(name)?7:/灵|影|魂|死|梦/.test(name)?9:/金|铁|银|晶|石/.test(name)?8:p.city
  return {name,main,special,rare:k===0&&j>=4&&!special,zone,price:(main?16+j*3:4+j),key:name}
 })
}
function held(x){return x.special?!!game.unique:!!game.stock?.[x.key]}
function supplies(){return game.seq>0&&recipe().every(held)}
function storeLot(item,via){
 let g=game;g.stock??={};g.stock[item.key]=1;note(via+' · 入库「'+item.name+'」')
}
function spendLots(success){
 const g=game,items=recipe().filter(x=>!x.special)
 const used=success?items:[items.find(x=>!x.rare)||items[0]]
 for(let x of used)delete g.stock[x.key]
 note((success?'调制消耗':'损毁材料')+' · '+used.map(x=>x.name).join('、'))
}
function collectLot(k,way,starter=false){
 let g=game,x=recipe(g.path,starter?0:stage()+1)[k]
 if(!x||held(x)||(starter?g.apprentice:!g.formula)||g.phase!=='free'||x.special)return
 if(x.rare&&way!=='hunt')return
 if(way==='buy'&&g.gold>=x.price)g.gold-=x.price
 else if(way==='trade'&&g.materials>=(x.main?2:1))g.materials-=x.main?2:1
 else if(way==='hunt'&&g.city===x.zone){
  closeBox()
  if(x.main){battle('守护「'+x.name+'」的非凡生物','hunt');g.b.lot=k;g.b.starter=starter;render();return}
  storeLot(x,'采集');g.digest+=15;next();return
 }else return
 storeLot(x,way==='buy'?'聚会购入':'凭证换取');render()
 if(!automatic)starter?starterPanel():ascent()
}
function lotOptions(x,k,starter=false){
 const g=game,cost=x.main?2:1
 let heading='<em>'+(held(x)?'✓ ':'◇ ')+(x.main?'主材':'辅材')+' · '+x.name+'</em>'
 if(held(x)||x.special)return '<p>'+heading+(held(x)?'　已备妥':'　击败镜中神话取得')+'</p>'
 const local=x.zone===g.city
 return '<p>'+heading+'<br><small>'+cities[x.zone][0]+(x.rare?' · 稀有主材，仅限产地狩猎 · ':' · ')+(x.main?'狩猎胜利后掉落':'实地采集')+'</small></p><div class="wrap ribbon">'+
 button('购入 £'+x.price,"collectLot("+k+",'buy',"+starter+")",'',x.rare||(!starter&&!g.formula)||g.gold<x.price,'')+
 button('凭证 ×'+cost,"collectLot("+k+",'trade',"+starter+")",'',x.rare||(!starter&&!g.formula)||g.materials<cost,'')+
 button(local?(x.main?'狩猎':'采集'):'前往产地 £8',local?"collectLot("+k+",'hunt',"+starter+")":'go('+x.zone+')','',(!starter&&!g.formula)||(!local&&g.gold<8),'')+'</div>'
}
function supplyPlan(){
 let g=game,list=recipe(),k=list.findIndex(x=>!x.special&&!held(x))
 if(k<0)return null
 let x=list[k]
 if(x.rare&&g.city!==x.zone)return g.gold<8?['筹措旅费',()=>act('work')]:['追踪产地 · '+cities[x.zone][0],()=>go(x.zone)]
 let way=x.rare||g.city===x.zone&&g.digest<85?'hunt':g.materials>=(x.main?2:1)&&(!x.main||g.gold<80)?'trade':g.gold>=x.price+8?'buy':g.city===x.zone?'hunt':null
 if(!way)return ['筹备采购款',()=>act('work')]
 if(way==='hunt'&&x.main&&(g.hp<70||g.sp<45))return ['狩猎前休养',()=>act('rest')]
 return [({hunt:x.main?'狩猎':'采集',trade:'换取',buy:'购入'})[way]+' · '+x.name,()=>collectLot(k,way)]
}
function route(i=game.path,j=stage()+1){return journeys[i][j-4]||[]}
function progress(){return game.trial||{step:0,count:0,sites:[],miss:0}}
function task(){return route()[progress().step]}
function doneRite(){return game.seq>6||!!game.ritual&&!task()}
const units={隐:'年',闭:'季',季:'季',候:'季',世:'世代',访:'城',星:'处',陵:'座',日:'天',火:'分钟',刻:'分钟',葬:'天',厄:'天',月:'个月',标:'年',战:'胜'}
const skillIndex={身:0,察:1,谋:2,谈:3}
function taskText(t){
 return (t.city!==null?cities[t.city][0]+' · ':'')+t.label+(t.total>1?' × '+t.total+(units[t.kind]||''):'')
}
function taskHint(t){
 let k=t.kind
 if(k==='战')return '赢得战斗，撤退不计进度'
 if(k==='@')return '前往指定城市，在当地完成准备'
 if(k==='访')return '随行完成，每城限一次，已完成 '+(progress().sites.map(i=>cities[i][0]).join('、')||'无')
 if(k==='陵')return '每座耗资 £18，每季最多修建三座'
 if(k==='隐')return '独立历史时间，每次跨越百年，期间无法参与现世行动'
 if(k==='闭'||k==='葬')return '隔绝期间无法处理其他事务，逐段消耗精神'
 if(k==='候')return '可自由行动，十二季后方可见证预言'
 if(k==='火')return '每段损失 16 生命、6 精神，开始前需生命 50、精神 20'
 if(k==='灵')return '消耗 12 灵性，额外预留 20 灵性用于服药'
 if(k in skillIndex)return attributes[skillIndex[k]]+'检定 '+trialOdds(t)+'%，失败保留进度并提高下次成功率'
 return '每次推进 '+t.batch+(units[k]||'')
}
function trialOdds(t){return Math.min(100,target(skillIndex[t.kind],20)+progress().miss*20)}
function canRite(){return game.seq<=6&&game.formula&&supplies()&&qualified()&&!!task()}
function trialAction(){
 let g=game,t=task(),p=progress(),k=t.kind
 if(k==='战'&&(g.hp<80||g.sp<55)||k==='灵'&&g.sp<32||k==='火'&&!p.count&&(g.hp<50||g.san<20)||['闭','葬','隐'].includes(k)&&!p.count&&g.san<42)
  return ['仪式前休养',()=>act('rest')]
 if(k==='陵'&&g.gold<18)return ['筹集陵寝工程款',()=>act('work')]
 let dest=t.city
 if(k==='访'&&p.sites.includes(g.city))dest=cities.map((_,i)=>i).filter(i=>!p.sites.includes(i)).sort((a,b)=>g.people[a].danger-g.people[b].danger)[0]
 if(dest!==null&&dest!==g.city)return g.gold<8?['筹措旅费',()=>act('work')]:['前往'+cities[dest][0]+' · £8',()=>go(dest)]
 return [taskText(t),performTrial]
}
function completePart(n){
 let g=game,t=task(),p=g.trial??=progress()
 p.count=Math.min(t.total,p.count+(n??t.batch));p.miss=0
 note('仪式 · '+t.label+'　'+p.count+'/'+t.total+(units[t.kind]||'')+(t.kind==='访'?' · '+city()[0]:''))
 if(p.count<t.total)return
 p.step++;p.count=0;p.sites=[];p.since=g.turn
 if(!task()){g.ritual=true;note('仪式达成 · '+ritualName())}
}
function isolated(){return game?.seq>0&&progress().count>0&&['隐','闭','葬','火','日','刻','厄','月','世'].includes(task()?.kind)}
function performTrial(){
 let g=game,t=task()
 if(g.phase!=='free'||!t||(!isolated()&&!canRite()))return
 if(trialAction()[1]!==performTrial)return
 closeBox()
 let p=g.trial??=progress(),k=t.kind
 if(k==='战'){battle(t.label,'rite');g.b.hp+=16;render();return}
 if(k in skillIndex&&!roll(t.label,trialOdds(t))){p.miss++;note('目标尚未完成，下次检定获得加成。');next();return}
 if(k==='访')p.sites.push(g.city)
 if(k==='灵')g.sp-=12
 if(k==='陵')g.gold-=18
 if(k==='火'){g.hp-=16;g.san-=6}
 if(['隐','闭','葬'].includes(k))g.san-=2
 if(k==='隐'){g.historyYears=(g.historyYears||0)+t.batch;note(['原本认识你的人逐渐离世，最后一封信无人拆阅。','档案馆把你的生平移到了古籍区。','你的名字只在历史里流传，现世已无人记得你的脸。'][p.count/100])}
 if(k==='星')note('异星遗迹 · '+['双日荒漠','硫磺海','环带冰川','铁雨盆地','悬空群岛','暗面深井','晶体丛林','无光卫星','风暴之冠'][p.count])
 if(k==='陵')note('封闭地宫 · '+['倒悬王庭','白骨长阶','青铜海眼','失衡天平','无门方塔','逆流运河','七角穹顶','无底法庭','皇帝的空棺'][p.count])
 if(k==='候'&&g.turn-p.since<t.total){note('距预言尚余 '+(t.total-g.turn+p.since)+' 季。');next();return}
 completePart(k==='候'?t.total:undefined)
 if(k==='闭'||(k==='季'&&g.ritual))g.turn++
 if(check())return
 if(g.ritual&&ready()){promote();return}
 if(isolated()||k==='闭'||k==='访'||(k==='陵'&&p.count%3!==0)){
  if(!check())render()
 }else next()
}
function takeTrialAction(){let run=trialAction()[1];closeBox();run()}
function trialPanel(){
 let g=game,t=task(),p=progress()
 if(!route().length)return ''
 let list=route().map((r,n)=>'<div class="log">'+(n<p.step?'✓ ':n===p.step?'◆ ':'◇ ')+taskText(r)+(n===p.step?'　'+(r.kind==='候'?Math.min(r.total,g.turn-p.since):p.count)+'/'+r.total:'')+'</div>').join('')
 return '<h3>仪式进度</h3>'+list+(t?button(trialAction()[0],'takeTrialAction()',canRite()?taskHint(t):'先集齐配方材料，完成消化、见证与唯一性要求，灵性至少 20。',!canRite()):'<em>仪式已完成</em>')
}
function ascent(){
 let g=game,j=stage()+1
 if(!g.seq||g.phase!=='free'||isolated())return
 modal('晋升 · '+P().seq[j],'<em>消化 '+g.digest+'%　灵性 '+g.sp+'/20　见证 '+anchors()+'/'+required()+'</em>'+riskView()+
 '<p>'+riteFor(g.path,j).name+'</p>'+trialPanel()+
 (g.seq===1&&!g.unique?button('争夺唯一性 · 迎战镜中神话','guardTrial()','胜利取得唯一性与两份额外特性，需要 3 位见证人。',anchors()<3):'')+
 '<h3>材料背包　·　£'+g.gold+'　交易凭证 '+g.materials+'</h3>'+
 (!g.formula?button('拜访聚会取得配方',"closeBox();act('visit')",'掌握配方后才能搜集材料。'):'<small>每栏为配方所需的一整份。购入与兑换不耗季，野外获取需要行动。</small>')+
 recipe().map((x,k)=>lotOptions(x,k)).join('')+sequenceEntry(g.path,j)+
 '<p>完成最终目标且灵性足够时立即服药。服药可能直接失控或死亡。反噬损失一份材料，生命 −15，精神 −20，污染 +24，留下永久创伤，需重做最后一步。检定按服药时的状态结算。</p>'+primary('服下魔药','promote()',!ready())+(!g.apprentice?button('导师委托 · 重配序列 9','starterPanel()','收集入门配方，帮助新学徒。'):'') )
}



function starterPanel(){
 let g=game,lots=recipe(g.path,0)
 modal('重配 · '+P().seq[0],'<p>你已经服过这剂魔药。导师想让你为新学徒备一份，完成后信赖 +2，交易凭证 +4。共用背包，交付会消耗相应材料。</p><em>£'+g.gold+'　凭证 '+g.materials+'</em>'+lots.map((x,k)=>lotOptions(x,k,true)).join('')+primary('交给导师','giveStarter()',!lots.every(held)||g.apprentice)+button('返回晋升','ascent()'))
}
function giveStarter(){
 let g=game,lots=recipe(g.path,0)
 if(g.apprentice||!lots.every(held))return
 for(let x of lots)delete g.stock[x.key]
 g.apprentice=true;g.trust+=2;g.materials+=4;note('为学徒备好「'+P().seq[0]+'」魔药。导师信赖 +2，凭证 +4。');closeBox();next()
}

function journeyShortcut(){
 const g=game
 if(!g.formula)return ''
 const items=recipe(),missing=items.filter(x=>!held(x))
 const nextLot=missing.find(x=>!x.special)
 if(nextLot)return button('缺少 '+missing.length+' 项 · '+nextLot.name,'ascent()',cities[nextLot.zone][0]+(nextLot.rare?' · 仅限狩猎':' · 查看获取方式'))
 if(ready())return button('调制并晋升 · '+P().seq[stage()+1],'ascent()','查看配方、消耗与风险')
 if(!apotheosis())return button('争夺唯一性','ascent()','还需战胜镜中神话')
 if(task()&&canRite())return button('仪式 '+(progress().step+1)+'/'+route().length+' · '+task().label,'ascent()',trialAction()[0])
 return ''
}

// 当前序列 9 → 1。四个互斥区间共用一次百分骰，预览与实际结算共用同一函数。
function promotionRisk(){
 const g=game,i=stage(),scar=g.scars||0
 const pressure=Math.floor(g.taint/4)+Math.ceil(Math.max(0,80-g.san)/6)+Math.ceil(Math.max(0,65-g.hp)/7)
 const support=Math.min(3,Math.floor(g.trust/4))+Math.min(2,Math.max(0,anchors()-required()))+(g.keepsake?2:0)
 const bonus=g.braced?5:0
 const success=Math.max(1,Math.min(95,[84,73,62,47,20,15,9,5,2][i]+Math.round((support+bonus-pressure-6*scar)*(i>=6 ? 0.45 : 1))))
 const severity=Math.min(98,[30,35,44,52,65,70,75,80,87][i]+scar*7+pressure-(g.braced?8:0))
 const fatal=Math.round((100-success)*severity/100)
 let dead=Math.round(fatal*Math.min(.65,.32+Math.max(0,70-g.hp)/150)),lost=fatal-dead,injured=100-success-fatal
 if(g.hp<=15){dead+=injured;injured=0}
 else if(g.san<=20||g.taint>=76){lost+=injured;injured=0}
 return {success,dead,lost,injured}
}
function riskView(){
 const g=game,r=promotionRisk()
 return '<div class="log">当前服药预估　成功 '+r.success+'%　反噬 '+r.injured+'%　<span class="rose">失控 '+r.lost+'%　死亡 '+r.dead+'%</span><br>永久创伤 '+(g.scars||0)+' 层　'+(g.braced?'已加固灵性之墙':'可在服药前加固防护')+'</div>'+
 (!g.braced?button('加固灵性之墙 · £25','brace()','耗时一季，提高本次成功率并降低致命风险。已转入守望时允许全自动再尝试一次。',g.gold<25||!g.formula):'')
}
function brace(){
 let g=game
 if(g.phase!=='free'||isolated()||!g.formula||g.gold<25||g.braced)return
 closeBox();g.gold-=25;g.braced=true;note('加固灵性之墙，抵御下一次服药反噬。');next()
}
function drink(){
 let g=game,r=promotionRisk(),v=rnd(100)+1
 g.sp-=20;g.braced=false;g.cautious=false
 note('晋升检定 · D100　'+v+' / '+r.success+'　'+P().seq[stage()+1])
 if(v<=r.success){
  spendLots(true);delete g.trial;g.seq--;g.digest=0;g.formula=g.ritual=false;g.attr[P().attr]+=3;g.rep+=3;g.hp+=12;g.san+=8
  note('晋升序列 '+g.seq+' · '+P().seq[stage()]+'，途径能力增强。')
  if(!check())render()
  return
 }
 if(v>100-r.dead-r.lost){
  spendLots(true)
  g.cause='尝试晋升序列 '+(g.seq-1)+' · '+P().seq[stage()+1]+'，检定 '+v+' / '+r.success
  if(v>100-r.dead){g.hp=0;note('魔药破坏了脏器，肉身没能承受非凡特性的冲击。')}
  else{g.taint=100;note('意志被魔药残留的精神烙印取代，你忘记了自己的名字。')}
  check();return
 }
 spendLots(false)
 if(g.ritual){g.ritual=false;g.trial.step--;g.trial.count=0;g.trial.since=g.turn}
 g.scars=(g.scars||0)+1;g.taint+=24;g.san-=20;g.hp-=15
 note('魔药反噬，永久创伤 +1，生命 −15，精神 −20，污染 +24。')
 next()
}
function lifePlan(){
 let g=game
 if(!g.cautious)return ['转向守护当地居民',()=>{g.cautious=true;note('两次反噬留下了深重的创伤。全自动将停止服药，继续处理委托与当地危机。暂停后可手动晋升，或加固防护后继续自动尝试一次。');render()}]
 if(g.people[g.city].danger>=56&&g.hp>=70&&g.sp>=45)return ['平息危机',()=>investigate(target(P().attr,10))]
 if(!g.formula||g.turn%4===0)return ['联系故人',()=>act('visit')]
 return ['履行职业',()=>act('work')]
}
function criticalChance(){
 const g=game,b=g.b
 return Math.min(40,8+Math.floor(g.taint/5)+(b.kind==='rite'||b.kind==='unique'?9:0)+Math.max(0,b.round-2)*3)
}


function endingDetail(){
 const g=game
 const level=['神灵','天使','天使','半神','半神','中序列','中序列','中序列','低序列','低序列'][g.seq]
 const cause=g.cause||(g.b&&(!g.hp||!g.san||g.taint>=100)?'遭遇 '+g.b.enemy+' · 第 '+g.b.round+' 轮':g.cautious?'经历反噬后停止晋升，守护当地居民。':'')
 return '<div class="log">最高位阶 · '+level+'　序列 '+g.seq+'　永久创伤 '+(g.scars||0)+' 层'+(cause?'<br>'+cause:'')+'</div>'
}
