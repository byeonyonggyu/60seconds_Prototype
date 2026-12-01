/* Versioned save format; replace this adapter with a native file adapter when packaging. */
const SAVE_KEY='boiling-living-room.save.v2';
const BACKUP_KEY=SAVE_KEY+'.backup';
let saveNotice='', menuPanel='', confirmNewGame=false;
const gameStorage={ read:key=>localStorage.getItem(key), write:(key,value)=>localStorage.setItem(key,value) };
function escapeHTML(value){return String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function migrateV1(data){
  const old=data.state;
  if(!old || !Number.isInteger(old.day) || old.day<1 || old.day>31 || !Number.isFinite(data.savedAt)) throw Error('Invalid old save');
  const next=fresh(data.savedAt>>>0);next.day=Math.min(30,old.day);next.event=next.day-1;next.deckIndex=next.event;next.currentEvent=next.deck[next.deckIndex];next.seen=next.deck.slice(0,next.deckIndex+1);
  for(const key of ['food','water','money','medicine','battery','selfishness','trust','timeLeft']){if(!Number.isInteger(old[key])||old[key]<0||old[key]>10000)throw Error('Invalid old resource');next[key]=old[key];}
  next.timeLeft=Math.max(1,Math.min(60,next.timeLeft));next.started=true;next.paused=true;
  for(const id of Object.keys(PEOPLE)){const m=old.members?.[id];if(!m||!Number.isInteger(m.health)||!Number.isInteger(m.morale)||m.health<0||m.health>100||m.morale<0||m.morale>100)throw Error('Invalid old member');next.members[id].health=m.health;next.members[id].mental=m.morale;next.members[id].alive=m.health>0;}
  next.gameOverReason=old.day>30?'survived':old.gameOverReason==='no-choices'?'no-choices':null;
  if(!Object.values(next.members).some(m=>m.alive))next.gameOverReason='family-lost';
  if(Array.isArray(old.logs)&&old.logs.every(x=>typeof x==='string'&&x.length<2000))next.logs=old.logs.slice(0,99);
  next.logs.unshift('이전 버전 기록을 생존 시스템 v2로 옮겼습니다. 배급·장비·허기·갈증은 기본값으로 시작합니다.');
  return {version:2,savedAt:data.savedAt,state:next};
}
function validateSave(raw){
 if(!raw)return null;if(raw.length>500000)throw Error('Oversized save');
 let data=JSON.parse(raw);if(data.version===1)data=migrateV1(data);
 const s=data.state;if(data.version!==2||!s||!Number.isFinite(data.savedAt))throw Error('Invalid version');
 const integer=(n,min,max)=>Number.isInteger(n)&&n>=min&&n<=max;
 if(!integer(s.day,1,30)||s.event!==s.day-1||!integer(s.timeLeft,1,60)||!integer(s.rng,0,4294967295))throw Error('Invalid time');
 for(const key of Object.keys(RESOURCE_NAMES))if(!integer(s[key],0,10000))throw Error('Invalid resource');
 for(const key of ['selfishness','trust'])if(!integer(s[key],0,100))throw Error('Invalid social state');
 if(!['decision','night'].includes(s.phase)||![null,'no-choices','family-lost','rescued','survived'].includes(s.gameOverReason))throw Error('Invalid phase');
 if(!Array.isArray(s.deck)||s.deck.length!==50||new Set(s.deck).size!==50||s.deck.some(id=>!EVENTS.some(e=>e.id===id))||!integer(s.deckIndex,0,49)||!s.deck.includes(s.currentEvent))throw Error('Invalid deck');
 if(!Array.isArray(s.seen)||s.seen.length>50||s.seen.some(id=>!s.deck.includes(id)))throw Error('Invalid history');
 if(!Array.isArray(s.logs)||s.logs.length>100||s.logs.some(x=>typeof x!=='string'||x.length>2000))throw Error('Invalid logs');
 if(typeof s.lastOutcome!=='string'||s.lastOutcome.length>3000)throw Error('Invalid outcome');
 if(!integer(s.radioProgress,0,3)||!integer(s.radioDay,0,30))throw Error('Invalid radio');
 if(s.communityBenefitClaimed===undefined)s.communityBenefitClaimed=false;
 if(s.communityBenefitNotice===undefined)s.communityBenefitNotice='';
 if(typeof s.communityBenefitClaimed!=='boolean'||typeof s.communityBenefitNotice!=='string'||s.communityBenefitNotice.length>1000)throw Error('Invalid community benefit');
 for(const key of Object.keys(EQUIPMENT))if(typeof s.equipment?.[key]!=='boolean')throw Error('Invalid equipment');
 if(s.visitor!==null&&!['medic','refugee','raider','soldier'].includes(s.visitor?.type))throw Error('Invalid visitor');
 if(!s.members||Object.keys(s.members).length!==4)throw Error('Invalid members');
 for(const id of Object.keys(PEOPLE)){
  const m=s.members[id];if(!m)throw Error('Missing member');
  if(m.returningDay===undefined)m.returningDay=0;
  if(m.deathDay!==null&&!integer(m.deathDay,1,30))throw Error('Invalid death day');
  for(const key of ['health','mental','hunger','thirst','injury','value','lastLoss'])if(!integer(m[key],0,100))throw Error('Invalid vital');
  for(const key of ['dryDays','hungryDays','treatedDay','comfortDay','returningDay'])if(!integer(m[key],0,30))throw Error('Invalid resident days');
  for(const key of ['alive','escaped','missing','away','illness'])if(typeof m[key]!=='boolean')throw Error('Invalid resident status');
  if(m.alive&&m.health===0)throw Error('Inconsistent death');
  if(!s.rations?.[id]||typeof s.rations[id].food!=='boolean'||typeof s.rations[id].water!=='boolean')throw Error('Invalid rations');
 }
 if(s.expedition){const x=s.expedition;if(!PEOPLE[x.id]||!ZONES[x.zone]||!s.members[x.id].away||!integer(x.depart,1,30)||!integer(x.due,x.depart+1,36)||!integer(x.expected,x.depart+1,x.due)||!integer(x.delay,0,3)||!Number.isFinite(x.chance)||x.chance<.1||x.chance>.95)throw Error('Invalid expedition');for(const key of ['success','missing','infected','map','mask'])if(typeof x[key]!=='boolean')throw Error('Invalid roll');}
 if(Object.entries(s.members).some(([id,m])=>m.away&&s.expedition?.id!==id))throw Error('Orphan expedition');
 return data;
}
function readSave(){
  let primary;
  try {primary=gameStorage.read(SAVE_KEY); const valid=validateSave(primary); if(valid) return valid;} catch(error){saveNotice='저장 기록을 읽지 못했습니다. 백업을 확인합니다.';}
  try {const backup=validateSave(gameStorage.read(BACKUP_KEY)); if(backup){saveNotice='이전 자동 저장 기록을 복구했습니다.';return backup;}} catch(error){}
  if(!primary){
    for(const key of ['boiling-living-room.save.v1','boiling-living-room.save.v1.backup'])try{const legacy=validateSave(gameStorage.read(key));if(legacy){saveNotice='이전 버전 저장을 불러왔습니다. 새 생존 수치는 기본값으로 추가됩니다.';return legacy;}}catch(error){}
  }
  if(primary) saveNotice='저장 기록이 손상되어 이어할 수 없습니다. 새 게임을 시작할 수 있습니다.';
  return null;
}
function saveGame(){
  if(!state.started) return false;
  try {
    const record={version:2,savedAt:Date.now(),state:{...state,timeLeft:Math.max(1,state.timeLeft),transitioning:false,paused:true,selectedResource:null,panel:null,members:state.members,logs:state.logs.slice(0,100)}};
    if(typeof serializeRealities==='function')record.realities=serializeRealities(record.state);
    const raw=JSON.stringify(record);validateSave(raw);
    const old=gameStorage.read(SAVE_KEY);
    try {if(validateSave(old)) gameStorage.write(BACKUP_KEY,old);} catch(error){}
    gameStorage.write(SAVE_KEY,raw);saveNotice='자동 저장됨';
    document.querySelectorAll('.save-status').forEach(el=>el.textContent=saveNotice);
    return true;
  } catch(error){saveNotice='저장 실패 · 기기 저장 공간 또는 브라우저 권한을 확인해 주세요.';document.querySelectorAll('.save-status').forEach(el=>el.textContent=saveNotice);return false;}
}
function continueGame(){
  const saved=readSave(); if(!saved || saved.state.gameOverReason){render();return;}
  clearInterval(timerHandle);state={...fresh(),...saved.state,started:true,paused:true,transitioning:false,panel:null};menuPanel='';confirmNewGame=false;if(typeof restoreRealities==='function')restoreRealities(saved);render();startTimer();
}
function returnToTitle(){
  if(state.started && !saveGame()){render();return;}
  clearInterval(timerHandle);state=fresh();menuPanel='';confirmNewGame=false;render();
}
function requestNewGame(){
  if(readSave()){confirmNewGame=true;menuPanel='';render();} else startGame();
}
function confirmNewRun(){confirmNewGame=false;state=fresh();startGame();}
function setMenuPanel(panel){menuPanel=menuPanel===panel?'':panel;confirmNewGame=false;render();}
function setMotion(reduced){
  document.documentElement.classList.toggle('reduce-motion',reduced);
  try{gameStorage.write('boiling-living-room.motion',reduced?'reduced':'full');}catch(error){}
}
function saveStatusMarkup(){return `<span class="save-status" role="status">${escapeHTML(saveNotice||'선택 후 자동 저장')}</span>`;}
function mainMenuMarkup(){
  const saved=readSave(), canContinue=saved && !saved.state.gameOverReason;
  const info=saved?`DAY ${String(saved.state.day).padStart(2,'0')} · ${new Date(saved.savedAt).toLocaleString('ko-KR')}${canContinue?'':' · 종료된 기록'}`:'저장된 생존 기록이 없습니다';
  return `<nav class="main-menu" aria-label="메인 메뉴"><button class="menu-item menu-continue" onclick="continueGame()" ${canContinue?'':'disabled'}><span>계속하기</span><small>${escapeHTML(info)}</small></button><button class="menu-item" onclick="requestNewGame()">새 게임 <small>새로운 생존 기록</small></button><button class="menu-item" onclick="setMenuPanel('settings')" aria-expanded="${menuPanel==='settings'}">설정</button><button class="menu-item" onclick="setMenuPanel('help')" aria-expanded="${menuPanel==='help'}">플레이 안내</button></nav><div class="menu-detail" role="status">${confirmNewGame?`<p>새 게임을 시작하면 기존 진행 기록이 교체됩니다.</p><div class="menu-actions"><button onclick="confirmNewRun()">새 게임 시작</button><button onclick="confirmNewGame=false;render()">취소</button></div>`:menuPanel==='settings'?`<h3>화면 및 사운드 설정</h3><label><input type="checkbox" ${typeof document!=='undefined'&&document.documentElement?.classList.contains('reduce-motion')?'checked':''} onchange="setMotion(this.checked)"> 캐릭터 움직임 줄이기</label>${audioSettingsMarkup()}<p>음악과 음량 설정은 모든 화면에 적용되며 다음 실행에도 유지됩니다.</p>`:menuPanel==='help'?`<h3>생존 안내</h3><p>일지에서 사건 선택 → 배급·원정 준비 → 하루 마감<br>Shift 현실 전환 / J 일지 / R 배급 / E 원정 / SPACE 일시정지<br>F11 전체화면 전환<br>식수 3일 미배급: 탈수 사망 위험<br>건강 0: 사망 / 멘탈 0: 이탈·충돌<br>일지를 펼친 선택 시간에만 60초가 흐릅니다.<br>게임 중 설정·안내에서 전체 규칙을 확인할 수 있습니다.</p>`:`<p>${escapeHTML(saveNotice||'기기에 자동 저장 · 같은 실행 환경에서 이어하기')}</p>`}</div>`;
}
if(typeof window!=='undefined'){
  window.addEventListener('pagehide',()=>saveGame());
  document.addEventListener('visibilitychange',()=>{if(document.hidden && state.started && !isGameOver()){state.paused=true;clearInterval(timerHandle);saveGame();render();}});
  try{if(gameStorage.read('boiling-living-room.motion')==='reduced') document.documentElement.classList.add('reduce-motion');}catch(error){}
}
