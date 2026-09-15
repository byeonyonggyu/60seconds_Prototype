/* Versioned save format; replace this adapter with a native file adapter when packaging. */
const SAVE_KEY='boiling-living-room.save.v1';
const BACKUP_KEY=SAVE_KEY+'.backup';
let saveNotice='', menuPanel='', confirmNewGame=false;
const gameStorage={ read:key=>localStorage.getItem(key), write:(key,value)=>localStorage.setItem(key,value) };
function escapeHTML(value){return String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function validateSave(raw){
  if(!raw) return null;
  const data=JSON.parse(raw), s=data.state;
  if(data.version!==1 || !s || !Number.isFinite(data.savedAt)) throw Error('Invalid version');
  const limits={day:[1,31],event:[0,30],food:[0,10000],water:[0,10000],medicine:[0,10000],battery:[0,10000],money:[0,10000],morale:[0,100],health:[0,100],trust:[0,100],danger:[0,100],morality:[0,100],selfishness:[0,100],timeLeft:[1,60]};
  for(const [key,[min,max]] of Object.entries(limits)) if(!Number.isInteger(s[key]) || s[key]<min || s[key]>max) throw Error('Invalid '+key);
  if(s.event!==s.day-1 || !Array.isArray(s.logs) || s.logs.length>100 || s.logs.some(x=>typeof x!=='string'||x.length>2000)) throw Error('Invalid progress');
  if(![null,'no-choices'].includes(s.gameOverReason)) throw Error('Invalid ending');
  if(!s.members || Object.keys(s.members).length!==4) throw Error('Invalid residents');
  for(const id of ['dad','mom','son','daughter']) for(const key of ['health','morale']) if(!Number.isInteger(s.members[id]?.[key]) || s.members[id][key]<0 || s.members[id][key]>100) throw Error('Invalid resident');
  return data;
}
function readSave(){
  let primary;
  try {primary=gameStorage.read(SAVE_KEY); const valid=validateSave(primary); if(valid) return valid;} catch(error){saveNotice='저장 기록을 읽지 못했습니다. 백업을 확인합니다.';}
  try {const backup=validateSave(gameStorage.read(BACKUP_KEY)); if(backup){saveNotice='이전 자동 저장 기록을 복구했습니다.';return backup;}} catch(error){}
  if(primary) saveNotice='저장 기록이 손상되어 이어할 수 없습니다. 새 게임을 시작할 수 있습니다.';
  return null;
}
function saveGame(){
  if(!state.started) return false;
  try {
    const record={version:1,savedAt:Date.now(),state:{...state,timeLeft:Math.max(1,state.timeLeft),transitioning:false,paused:true,selectedResource:null,members:Object.fromEntries(Object.entries(state.members).map(([id,m])=>[id,{health:m.health,morale:m.morale}])),logs:state.logs.slice(0,100)}};
    const raw=JSON.stringify(record);validateSave(raw);
    const old=gameStorage.read(SAVE_KEY);
    try {if(validateSave(old)) gameStorage.write(BACKUP_KEY,old);} catch(error){}
    gameStorage.write(SAVE_KEY,raw);saveNotice='자동 저장됨';
    document.querySelectorAll('.save-status').forEach(el=>el.textContent=saveNotice);
    return true;
  } catch(error){saveNotice='저장 실패 · 기기 저장 공간 또는 브라우저 권한을 확인해 주세요.';document.querySelectorAll('.save-status').forEach(el=>el.textContent=saveNotice);return false;}
}
function continueGame(){
  const saved=readSave(); if(!saved || saved.state.day>30 || saved.state.gameOverReason){render();return;}
  clearInterval(timerHandle);state={...fresh(),...saved.state,started:true,paused:true,transitioning:false};menuPanel='';confirmNewGame=false;render();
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
  const saved=readSave(), canContinue=saved && saved.state.day<=30 && !saved.state.gameOverReason;
  const info=saved?`DAY ${String(saved.state.day).padStart(2,'0')} · ${new Date(saved.savedAt).toLocaleString('ko-KR')}${canContinue?'':' · 종료된 기록'}`:'저장된 생존 기록이 없습니다';
  return `<nav class="main-menu" aria-label="메인 메뉴"><button class="menu-item menu-continue" onclick="continueGame()" ${canContinue?'':'disabled'}><span>계속하기</span><small>${escapeHTML(info)}</small></button><button class="menu-item" onclick="requestNewGame()">새 게임 <small>새로운 생존 기록</small></button><button class="menu-item" onclick="setMenuPanel('settings')" aria-expanded="${menuPanel==='settings'}">설정</button><button class="menu-item" onclick="setMenuPanel('help')" aria-expanded="${menuPanel==='help'}">플레이 안내</button></nav><div class="menu-detail" role="status">${confirmNewGame?`<p>새 게임을 시작하면 기존 진행 기록이 교체됩니다.</p><div class="menu-actions"><button onclick="confirmNewRun()">새 게임 시작</button><button onclick="confirmNewGame=false;render()">취소</button></div>`:menuPanel==='settings'?`<h3>화면 설정</h3><label><input type="checkbox" ${typeof document!=='undefined'&&document.documentElement?.classList.contains('reduce-motion')?'checked':''} onchange="setMotion(this.checked)"> 캐릭터 움직임 줄이기</label><p>체력과 사기는 색상·수치·표정으로도 표시됩니다.</p>`:menuPanel==='help'?`<h3>생존 안내</h3><p>A · B · C 선택 / SPACE 일시정지<br>자원 아이콘 클릭 / ESC 설명 닫기<br>체력: 신체 상태 · 사기: 심리 상태<br>선택과 남은 시간이 자동 저장됩니다.<br>이어하기는 일시정지 상태로 시작합니다.</p>`:`<p>${escapeHTML(saveNotice||'기기에 자동 저장 · 같은 실행 환경에서 이어하기')}</p>`}</div>`;
}
if(typeof window!=='undefined'){
  window.addEventListener('pagehide',()=>saveGame());
  document.addEventListener('visibilitychange',()=>{if(document.hidden && state.started && !isGameOver()){state.paused=true;clearInterval(timerHandle);saveGame();render();}});
  try{if(gameStorage.read('boiling-living-room.motion')==='reduced') document.documentElement.classList.add('reduce-motion');}catch(error){}
}
