'use strict';
const PEOPLE={dad:{name:'민우',role:'생존·효율',image:'assets/minwoo-idle-v3.png',asset:'minwoo'},mom:{name:'수경',role:'인도주의·연대',image:'assets/sugyeong-idle-v3.png',asset:'sugyeong'},son:{name:'준호',role:'미래 신뢰',image:'assets/junho-idle-v3.png',asset:'junho'},daughter:{name:'서연',role:'기후 멘탈',image:'assets/seoyeon-idle-v3.png',asset:'seoyeon'}};
const characterArt=PEOPLE;
const RESOURCE_NAMES={food:'식량',water:'식수',money:'비상금',medicine:'구급약',battery:'배터리'};
const EQUIPMENT={mask:{name:'방독면',cost:{medicine:2,money:4},detail:'오염 지역 원정 성공률 +40%p · 감염 예방'},map:{name:'지도·나침반',cost:{money:3,battery:1},detail:'길을 잃어 2~3일 지연되는 일을 방지'},barricade:{name:'바리케이드',cost:{battery:3,food:2},detail:'침입 시 물자 소비 없이 방어'},radio:{name:'라디오',cost:{battery:4,money:3},detail:'배터리 2로 하루 한 번 구조 방송 수신'}};
const ZONES={service:{name:'이웃이 알려준 관리 통로',days:1,base:.85,loot:{food:4,water:5},detail:'연대 현실 전용 · 지연 없음'},market:{name:'침수된 시장',days:2,base:.65,loot:{food:12,water:10},detail:'물과 식량 / 기본 성공률 65%'},hospital:{name:'폐쇄된 진료소',days:2,base:.55,loot:{medicine:8,money:5},detail:'약과 비상금 / 기본 성공률 55%'},industrial:{name:'오염 산업단지',days:3,base:.4,loot:{food:14,water:12,battery:8},detail:'풍부한 물자 / 방독면 성공률 +40%p'}};
let state,timerHandle;
function clamp(n){return Math.max(0,Math.min(100,Math.round(n)));}
function random(s=state){s.rng=(Math.imul(s.rng,1664525)+1013904223)>>>0;return s.rng/4294967296;}
function shuffle(s,array){for(let i=array.length-1;i>0;i--){const j=Math.floor(random(s)*(i+1));[array[i],array[j]]=[array[j],array[i]];}return array;}
function fresh(seed=Date.now()>>>0){
 const s={day:1,event:0,food:40,water:44,money:22,medicine:14,battery:24,selfishness:18,trust:30,dayLimit:30,timeLeft:60,started:false,paused:false,transitioning:false,gameOverReason:null,phase:'decision',panel:null,selectedResource:null,rng:seed||1,deck:[],deckIndex:0,currentEvent:null,visitor:null,expedition:null,equipment:{radio:true,mask:false,map:false,barricade:false},radioProgress:0,radioDay:0,communityBenefitClaimed:false,communityBenefitNotice:'',rations:{},members:{},logs:[],lastOutcome:'',notice:'',seen:[]};
 for(const id of Object.keys(PEOPLE)){s.members[id]={health:80,mental:70,hunger:0,thirst:0,dryDays:0,hungryDays:0,illness:false,injury:0,alive:true,escaped:false,missing:false,away:false,value:id==='son'?65:60,treatedDay:0,comfortDay:0,returningDay:0,deathDay:null,lastLoss:0};s.rations[id]={food:true,water:true};}
 s.deck=shuffle(s,EVENTS.map(e=>e.id));s.currentEvent=s.deck[0];s.seen=[s.currentEvent];s.logs=['DAY 01 · 가족이 거실에 모였다. 식수는 매일, 식량은 허기를 보며 배급하자.'];return s;
}
function log(message){state.logs.unshift(`DAY ${String(state.day).padStart(2,'0')} · ${message}`);state.logs=state.logs.slice(0,100);}
function alive(id){const m=state.members[id];return m&&m.alive&&!m.escaped&&!m.missing;}
function home(id){return alive(id)&&!state.members[id].away;}
function survivors(){return Object.keys(PEOPLE).filter(alive);}
function isGameOver(){return Boolean(state.gameOverReason);}
function canManage(){return state.started&&!state.transitioning&&!isGameOver();}
function affordable(cost={}){return Object.entries(cost).every(([k,v])=>Number.isFinite(v)&&state[k]>=v);}
function spend(cost={}){if(!affordable(cost))return false;for(const [k,v]of Object.entries(cost))state[k]-=v;return true;}
function grant(gain={}){for(const [k,v]of Object.entries(gain))state[k]=Math.min(10000,state[k]+v);}
function currentEvent(){return EVENTS.find(e=>e.id===state.currentEvent)||EVENTS[0];}
function currentChoices(){return state.visitor?visitorChoices():currentEvent().choices;}
function canAfford(eventIndex,index){const c=currentChoices()[index];return Boolean(c)&&affordable(c.cost)&&(!c.equipment||state.equipment[c.equipment]);}
function checkTerminal(){
 for(const [id,m]of Object.entries(state.members))if(m.alive&&m.health<=0){m.health=0;m.alive=false;m.away=false;m.deathDay=state.day;log(`${PEOPLE[id].name}이(가) 사망했다. 남은 자리는 비어 있다.`);}
 if(!survivors().length&&!state.gameOverReason){state.gameOverReason='family-lost';log('거실에 돌아올 가족이 더는 없다.');}
 if(state.gameOverReason)clearInterval(timerHandle);
 return isGameOver();
}
function checkNoChoices(){
 checkTerminal();
 if(state.started&&!isGameOver()&&state.phase==='decision'&&!currentChoices().some((_,i)=>canAfford(0,i))){state.gameOverReason='no-choices';log('모든 선택에 필요한 자원이 부족해 생존 기록이 종료되었다.');}
 return isGameOver();
}
function changed(){checkNoChoices();saveGame();render();}
function startTimer(){clearInterval(timerHandle);if(!canManage())return;timerHandle=setInterval(()=>{
 if(!canManage()||state.paused||state.panel!=='journal'||state.phase!=='decision')return;
 state.timeLeft--;if(state.timeLeft<=0){const i=currentChoices().findIndex((_,i)=>canAfford(0,i));if(i<0){checkNoChoices();changed();}else if(typeof viewReality==='function')viewReality(i,true);else choose(i,true);return;}
 saveGame();document.querySelectorAll('.clock-ring').forEach(el=>el.textContent=state.timeLeft);
},1000);}
function startGame(){if(state.started)return;state.started=true;state.transitioning=true;state.panel=null;saveGame();render();const active=state;showDayTransition(state.day,()=>{if(state!==active)return;state.transitioning=false;checkNoChoices();changed();startTimer();});}
function togglePause(){if(!canManage())return;state.paused=!state.paused;changed();startTimer();}
function openPanel(panel){if(!canManage())return;state.panel=state.panel===panel?null:panel;render();}
function choiceSummary(c){const bits=[];for(const[k,v]of Object.entries(c.cost||{}))bits.push(`${RESOURCE_NAMES[k]} −${v}`);for(const[k,v]of Object.entries(c.gain||{}))bits.push(`${RESOURCE_NAMES[k]} +${v}`);for(const[id,v]of Object.entries(c.values||{}))bits.push(`${PEOPLE[id].name} ${PEOPLE[id].role} ${v>0?'+':''}${v}`);if(c.selfishness)bits.push(`이기심 ${c.selfishness>0?'+':''}${c.selfishness}`);return bits.join(' · ');}
function choose(index,timedOut=false){
 if(!canManage()||state.paused||state.phase!=='decision'||!canAfford(0,index))return;
 applyDailyChoice(index,timedOut);changed();
}
function applyDailyChoice(index,timedOut=false){
 const c=currentChoices()[index];state.realityShared=Boolean(c.selfishness<0||(!c.selfishness&&index>0));spend(c.cost);grant(c.gain);state.selfishness=clamp(state.selfishness+(c.selfishness||0));
 for(const[id,v]of Object.entries(c.values||{}))if(alive(id)){state.members[id].value=clamp(state.members[id].value+v);}
 for(const[id,v]of Object.entries(c.mental||{}))if(alive(id)){state.members[id].mental=clamp(state.members[id].mental+v);state.members[id].lastLoss=v<0?Math.abs(v):0;}
 state.trust=clamp(state.trust-(c.selfishness||0));
 state.lastOutcome=c.result||'';
 if(state.visitor)resolveVisitor(index);
 log(`${timedOut?'시간 초과 · 가능한 선택 자동 실행 / ':''}${c.text} / ${choiceSummary(c)}`);
 state.phase='night';state.panel='journal';state.timeLeft=60;
}
function setRation(id,key){if(!canManage()||!home(id)||!['food','water'].includes(key))return;state.rations[id][key]=!state.rations[id][key];state.notice=`${PEOPLE[id].name} · 오늘 밤 ${RESOURCE_NAMES[key]} ${state.rations[id][key]?'배급 예정':'배급 제외'}. 하루 마감 때 실제 수치가 반영됩니다.`;changed();}
function heal(id){if(!canManage()||!home(id)||state.members[id].treatedDay===state.day||!spend({medicine:2}))return;const m=state.members[id],beforeHealth=m.health,beforeInjury=m.injury,wasIll=m.illness;m.health=clamp(m.health+18);m.injury=Math.max(0,m.injury-12);m.illness=false;m.treatedDay=state.day;const result=`${PEOPLE[id].name} 치료 완료 · 건강 ${beforeHealth}→${m.health} · 부상 ${beforeInjury}→${m.injury}${wasIll?' · 감염 제거':''}`;state.notice=result;log(`${result} · 구급약 2 사용.`);changed();}
function comfort(id){if(!canManage()||!home(id)||state.members[id].comfortDay===state.day||!spend({food:1}))return;const m=state.members[id],before=m.mental;m.mental=clamp(m.mental+15);m.comfortDay=state.day;state.notice=`${PEOPLE[id].name} 대화 완료 · 멘탈 ${before}→${m.mental}`;log(`${PEOPLE[id].name}과 식사를 나누며 대화했다. 멘탈 ${before}→${m.mental}.`);changed();}
function craft(key){if(!canManage()||!EQUIPMENT[key]||state.equipment[key]||!spend(EQUIPMENT[key].cost))return;state.equipment[key]=true;log(`${EQUIPMENT[key].name} 확보.`);changed();}
function listenRadio(){if(!canManage()||!state.equipment.radio||state.radioDay===state.day||!spend({battery:2}))return;state.radioDay=state.day;state.radioProgress=Math.min(3,state.radioProgress+1);log(`구조 방송 수신 ${state.radioProgress}/3. ${state.radioProgress===3?'좌표 확보. DAY 20 이후 구조대가 접근한다.':'다른 날에 다음 신호를 수신해야 한다.'}`);changed();}
function expeditionChance(id,zone){const z=ZONES[zone],m=state.members[id];return Math.max(.1,Math.min(.95,z.base+(zone==='industrial'&&state.equipment.mask?.4:0)+(m.value>=70?.1:0)-(m.injury>0?.15:0)));}
function expeditionZoneAvailable(zone){return Boolean(ZONES[zone]) && (zone!=='service' || (state.phase==='night' && state.realityShared===true));}
function dispatch(id,zone){
 if(!canManage()||state.expedition||!home(id)||!expeditionZoneAvailable(zone)||state.members[id].health<30||state.members[id].mental<20||!spend({food:2,water:2}))return;
 const z=ZONES[zone],chance=expeditionChance(id,zone);const success=random()<chance;const delay=zone!=='service'&&!state.equipment.map&&random()<.55?2+Math.floor(random()*2):0;
 state.expedition={id,zone,depart:state.day,due:state.day+z.days+delay,expected:state.day+z.days,delay,chance,success,missing:zone!=='service'&&!success&&random()<(state.equipment.map?.05:.15),infected:zone==='industrial'&&!state.equipment.mask&&random()<.4,mask:state.equipment.mask,map:state.equipment.map};
 state.members[id].away=true;state.rations[id]={food:false,water:false};log(`${PEOPLE[id].name} · ${z.name} 원정 출발. 기본 ${z.days}일, 식량·식수 각 2 휴대.${zone!=='service'&&!state.equipment.map?' 지도 없음: 귀환 2~3일 지연 가능.':''}`);changed();
}
function returnExpedition(){const x=state.expedition;if(!x||state.day<x.due)return;const m=state.members[x.id],report=[];m.away=false;
 if(x.missing){m.missing=true;report.push(`${PEOPLE[x.id].name} 실종 · 원정지에서 연락이 끊겼습니다.`);log(`${PEOPLE[x.id].name}의 원정 연락이 끊겼다. 실종 처리.`);}else if(alive(x.id)){
  m.returningDay=state.day;
  if(x.success){grant(ZONES[x.zone].loot);m.value=clamp(m.value+5);const loot=Object.entries(ZONES[x.zone].loot).map(([k,v])=>`${RESOURCE_NAMES[k]} +${v}`).join(' · ');report.push(`${PEOPLE[x.id].name} 무사 귀환 · 획득: ${loot}`);log(`${PEOPLE[x.id].name} 귀환 · ${loot}`);}else{const before=m.health;m.health=clamp(m.health-18);m.injury=Math.min(100,m.injury+12);m.mental=clamp(m.mental-10);report.push(`${PEOPLE[x.id].name} 부상 귀환 · 빈손 · 건강 ${before}→${m.health} · 부상 +12`);log(`${PEOPLE[x.id].name}이(가) 부상당한 채 빈손으로 돌아왔다. 건강 −18.`);}
  if(x.infected){m.illness=true;report.push(`오염 감염 발생 · 구급약 치료 필요`);log(`${PEOPLE[x.id].name}에게 오염 노출 증상이 나타났다. 구급약으로 치료해야 한다.`);}
  if(x.delay){m.health=clamp(m.health-5*x.delay);m.thirst=clamp(m.thirst+20*x.delay);m.mental=clamp(m.mental-6);report.push(`길을 잃어 ${x.delay}일 지연 · 건강 −${5*x.delay} · 갈증 +${20*x.delay}`);log(`길을 잃어 ${x.delay}일 지연됐다. 휴대 물자가 부족했다.`);}
  state.rations[x.id]={food:false,water:false};
 }state.notice=`원정 귀환 보고 · ${report.join(' / ')}`;state.expedition=null;}
function breakdown(id){const m=state.members[id];if(!home(id)||m.mental>0)return;
 if(random()<.5||Object.keys(PEOPLE).filter(home).length===1){const f=Math.min(3,state.food),w=Math.min(2,state.water);state.food-=f;state.water-=w;m.escaped=true;log(`${PEOPLE[id].name}이(가) 멘탈 붕괴로 식량 ${f}, 식수 ${w}를 들고 밤중에 떠났다.`);}else{const others=Object.keys(PEOPLE).filter(k=>home(k)&&k!==id);const victim=others[Math.floor(random()*others.length)];state.members[victim].health=clamp(state.members[victim].health-12);state.members[victim].injury=Math.min(100,state.members[victim].injury+8);m.mental=20;log(`${PEOPLE[id].name}의 폭력적 충돌로 ${PEOPLE[victim].name}이(가) 다쳤다. 건강 −12.`);}}
function runNight(){
 const reports=[];
 for(const[id,m]of Object.entries(state.members)){
  if(!home(id))continue;m.lastLoss=0;const r=state.rations[id],fed=r.food&&state.food>0,watered=r.water&&state.water>0,beforeHunger=m.hunger,beforeThirst=m.thirst;
  if(watered){state.water--;m.thirst=clamp(m.thirst-80);m.dryDays=0;reports.push(`${PEOPLE[id].name} 물 ✓ 갈증 ${beforeThirst}→${m.thirst}`);}else{m.thirst=clamp(m.thirst+38);m.dryDays++;m.mental=clamp(m.mental-7);reports.push(`${PEOPLE[id].name} 물 × 갈증 ${beforeThirst}→${m.thirst}`);log(`${PEOPLE[id].name} · 식수 미배급 ${m.dryDays}일.`);}
  if(fed){state.food--;m.hunger=clamp(m.hunger-70);m.hungryDays=0;reports.push(`${PEOPLE[id].name} 식사 ✓ 허기 ${beforeHunger}→${m.hunger}`);}else{m.hunger=clamp(m.hunger+32);m.hungryDays++;m.mental=clamp(m.mental-6);reports.push(`${PEOPLE[id].name} 식사 × 허기 ${beforeHunger}→${m.hunger}`);log(`${PEOPLE[id].name} · 식량 미배급 ${m.hungryDays}일.`);}
  const hungerLoss=m.hungryDays?Math.min(24,4+(m.hungryDays-1)*6):0;const thirstLoss=m.dryDays?Math.min(28,6+(m.dryDays-1)*8):0;
  let loss=(m.illness?6:0)+(m.injury>0?3:0)+hungerLoss+thirstLoss;
  if(m.dryDays>=3){loss+=35;log(`${PEOPLE[id].name} · 심한 탈수. 오늘부터 사망 위험이 있다.`);if(m.dryDays>=4||random()<.35)loss=100;}
  m.health=clamp(m.health-loss);m.lastLoss=loss;
  if(!loss&&fed&&watered&&m.hunger<30&&m.thirst<30){m.health=clamp(m.health+2);if(m.mental>0)m.mental=clamp(m.mental+1);}
 }
 state.notice=`밤 배급 결과 · ${reports.join(' / ')}`;
 checkTerminal();for(const id of Object.keys(PEOPLE))breakdown(id);checkTerminal();
}
function makeVisitor(){const types=['medic','refugee','raider','soldier'];return {type:types[Math.floor(random()*types.length)]};}
function visitorChoices(){return [
 {text:'문을 열고 방문자를 맞는다',cost:{},gain:{},values:{mom:3},mental:{},selfishness:-2,result:'잠금장치가 풀렸다. 문 너머의 사람이 모습을 드러낸다.'},
 {text:'문을 잠근 채 물자를 건네며 신원을 확인한다',cost:{food:1},gain:{},values:{dad:3,son:2},mental:{},result:'문틈으로 식량을 내밀고 방문자의 이야기를 듣는다.'},
 {text:'응답하지 않고 문을 지킨다',cost:{},gain:{},values:{mom:-3,dad:2},mental:{mom:-2},selfishness:2,result:'가족이 숨을 죽인다. 바깥의 발소리에 귀를 기울인다.'}
 ];}
function resolveVisitor(index){const type=state.visitor.type;let result='';
 if(type==='raider'){
  if(state.equipment.barricade){result='약탈자였다. 바리케이드가 버텨 물자 손실 없이 막았다.';}
  else if(index===0){const target=Object.keys(PEOPLE).find(home);state.food=Math.max(0,state.food-6);state.water=Math.max(0,state.water-4);if(target){state.members[target].health=clamp(state.members[target].health-15);state.members[target].injury+=8;}result='약탈자가 밀고 들어왔다. 식량 최대 6, 식수 최대 4를 빼앗기고 부상을 입었다.';}
  else{state.battery=Math.max(0,state.battery-1);result='침입을 시도한 약탈자였다. 비상 경보로 쫓았다. 배터리 최대 1 소모.';}
 }else if(index===2){result='방문자는 응답을 기다리다 떠났다. 누구였는지는 알 수 없다.';}
 else if(type==='medic'){grant({medicine:4});result='순회 의료인이었다. 구급약 4를 건넸다.';}
 else if(type==='soldier'){grant({water:5});state.radioProgress=Math.min(3,state.radioProgress+1);result='구호대 연락병이었다. 식수 5와 구조 주파수 단서를 남겼다.';}
 else{grant({food:4});state.trust=clamp(state.trust+8);result='길을 잃은 피난민이었다. 식량 4를 나누고 다른 생존자들의 소식을 전했다.';}
 state.lastOutcome=result;log(result);
}
function nextEvent(){
 if(state.day%5===0){state.visitor=makeVisitor();return;}
 state.visitor=null;state.deckIndex++;state.currentEvent=state.deck[state.deckIndex%state.deck.length];state.seen.push(state.currentEvent);
}
function applyCommunityBenefit(){
 if(state.communityBenefitClaimed||state.day<18||state.selfishness>30)return false;
 state.communityBenefitClaimed=true;grant({food:6,water:6,medicine:2,battery:2});state.trust=clamp(state.trust+10);
 for(const id of survivors())state.members[id].mental=clamp(state.members[id].mental+10);
 state.communityBenefitNotice='그동안 도움을 받았던 이웃들이 문 앞에 공동 배급 상자를 두고 갔습니다. 식량 +6 · 식수 +6 · 구급약 +2 · 배터리 +2 · 공동체 신뢰 +10 · 생존 가족 멘탈 +10';
 state.notice='숨겨진 연대 이벤트 발생 · 이웃의 공동 배급 상자';state.lastOutcome=state.communityBenefitNotice;
 log('숨겨진 연대 이벤트 · 베푼 선택이 돌아왔다. 식량 +6, 식수 +6, 구급약 +2, 배터리 +2, 신뢰 +10, 생존 가족 멘탈 +10.');return true;
}
function dismissCommunityBenefit(){if(!state.communityBenefitNotice)return;state.communityBenefitNotice='';changed();}
function endDay(){
 if(!canManage()||state.paused||state.phase!=='night')return;
 if(typeof finishReality==='function')finishReality();
 runNight();if(checkTerminal()){changed();return;}
 if(state.radioProgress>=3&&state.day>=20&&!state.expedition){state.gameOverReason='rescued';log('확인한 좌표로 구조대가 도착했다. 생존 가족이 거실을 떠났다.');changed();return;}
 if(state.day>=30){state.gameOverReason='survived';log('30번째 밤을 버텼다. 남은 가족의 새로운 생활이 시작된다.');changed();return;}
 state.day++;state.event=state.day-1;for(const id of Object.keys(PEOPLE))if(home(id))state.rations[id]={food:false,water:false};returnExpedition();checkTerminal();if(isGameOver()){changed();return;}
 nextEvent();state.phase='decision';state.timeLeft=60;state.lastOutcome='';state.panel=null;applyCommunityBenefit();checkNoChoices();
 if(isGameOver()){changed();return;}state.transitioning=true;changed();const active=state;showDayTransition(state.day,()=>{if(state!==active)return;state.transitioning=false;changed();startTimer();});
}
function survivedEnding(){const count=survivors().length;
 if(count===1)return ['마지막 식탁','한 사람만이 서른 번째 아침을 맞았습니다. 살아남기 위해 치른 대가가 빈 의자마다 남아 있습니다.'];
 if(state.selfishness<=30&&state.trust>=60)return ['함께 남긴 불빛',`가족 ${count}명은 이웃과 물자를 나누며 살아남았습니다. 닫힌 문 밖에서도 서로의 이름을 기억하는 공동체가 다시 시작됩니다.`];
 if(state.selfishness>=80||state.trust<=10)return ['잠긴 문 안의 생존자',`가족 ${count}명은 살아남았지만 물자보다 먼저 믿음이 바닥났습니다. 문밖에는 함께 다음 계절을 준비할 사람이 남지 않았습니다.`];
 if(state.selfishness>=60||state.trust<30)return ['살아남았으나 혼자가 되었다',`가족 ${count}명은 살아남았습니다. 그러나 빼앗고 외면한 선택 때문에 도움을 청하거나 건넬 이웃이 남지 않았습니다.`];
 if(state.selfishness<=50&&state.trust>=35)return ['서로를 놓지 않은 사람들',`가족 ${count}명은 완벽하지 않은 선택 속에서도 타인의 고통을 외면하지 않았습니다. 남은 신뢰가 다음 삶의 기반이 됩니다.`];
 return ['불완전한 생존',`가족 ${count}명이 서른 번째 아침을 맞았습니다. 살아남았지만 나누었던 순간과 외면했던 순간이 함께 새로운 공동체의 모습을 결정합니다.`];
}
function ending(){const count=survivors().length;if(state.gameOverReason==='survived')return survivedEnding();return {rescued:['응답한 구조 신호',`가족 ${count}명이 구조를 기다린 끝에 거실을 떠납니다.`],'family-lost':['텅 빈 거실','사망, 이탈 또는 실종으로 돌아올 가족이 더는 없습니다.'],'no-choices':['더 이상 선택할 수 없습니다','어떤 선택도 실행할 자원이 남지 않아 게임이 종료되었습니다.']}[state.gameOverReason]||['생존 기록','오늘의 기록이 저장되었습니다.'];}
