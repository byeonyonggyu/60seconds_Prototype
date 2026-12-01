'use strict';

let realities = [];
let realitySwap = false;
let realityVisited = false;
function activeReality() {
  return realities.find(entry => entry.state === state);
}

function openRealities(preferred, timedOut) {
  const original = state;
  const entries = [];
  try {
    currentChoices().forEach((choice, index) => {
      state = original;
      if (!canAfford(0, index)) return;
      state = structuredClone(original);
      applyDailyChoice(index, timedOut && index === preferred);
      entries.push({index, label:String(index+1).padStart(2,'0'), title:choice.text, state});
    });
  } finally {
    state = original;
  }
  realities = entries;
  return entries.find(entry => entry.index === preferred) || entries[0];
}

function chooseJournalOption(index) {
  if (state.phase === 'decision') viewReality(index, false, false);
}

function viewReality(index, timedOut = false, animate = true) {
  if (realitySwap || !canManage() || state.paused) return;
  const current = activeReality();
  if (state.phase !== 'decision' && !current) return;
  const target = current
    ? (index === undefined ? realities[(realities.indexOf(current)+1)%realities.length] : realities.find(entry=>entry.index===index))
    : openRealities(index, timedOut);
  if (!target || target === current) return;
  const from = state;
  function swap() {
    if (state !== from) return;
    if (current) {
      target.state.panel = from.panel;
      target.state.paused = from.paused;
      target.state.selectedResource = null;
    }
    state = target.state;
    if (!current) realityVisited = false;
    if (animate && !timedOut) realityVisited = true;
    saveGame();
    render();
    const focusTarget = document.querySelector('.shift-switch[aria-pressed="true"]') ||
      document.querySelector('.reality-dock-switch:not(:disabled)');
    focusTarget?.focus({preventScroll:true});
  }
  if (!animate || timedOut || document.documentElement.classList.contains('reduce-motion') ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    swap();
    return;
  }
  realitySwap = true;
  const effect = document.createElement('div');
  effect.className = 'reality-transition';
  effect.setAttribute('aria-hidden','true');
  document.body.append(effect);
  const scene = document.querySelector('#app > .survival-screen');
  scene?.classList.add('reality-signal-out');
  setTimeout(() => {
    if (state !== from) return;
    swap();
    document.querySelector('#app > .survival-screen')?.classList.add('reality-signal-in');
  }, 240);
  setTimeout(() => {
    effect.remove();
    scene?.classList.remove('reality-signal-out');
    document.querySelector('.reality-signal-in')?.classList.remove('reality-signal-in');
    realitySwap = false;
  }, 560);
}

function finishReality() {
  realityVisited = false;
  realities = [];
}

function serializeRealities(snapshot) {
  const current = activeReality();
  if (!current) return undefined;
  return {
    active:current.index, visited:realityVisited,
    entries:realities.map(entry=>({
      index:entry.index, title:entry.title,
      state:entry===current ? snapshot : {...entry.state, paused:true, panel:null, selectedResource:null}
    }))
  };
}

function restoreRealities(record) {
  finishReality();
  const saved = record.realities;
  if (!saved || !Array.isArray(saved.entries) || saved.entries.length<1 || saved.entries.length>3) return;
  try {
    const indices = new Set();
    const entries = saved.entries.map(entry=>{
      if (![0,1,2].includes(entry.index) || indices.has(entry.index) ||
          typeof entry.title !== 'string' || entry.title.length > 3000) throw Error('Invalid reality');
      indices.add(entry.index);
      const restored = validateSave(JSON.stringify({version:2,savedAt:record.savedAt,state:entry.state})).state;
      if (restored.day!==state.day || restored.currentEvent!==state.currentEvent || restored.phase!=='night') throw Error('Unrelated reality');
      return {index:entry.index, label:String(entry.index+1).padStart(2,'0'), title:entry.title, state:entry.index===saved.active?state:restored};
    });
    if (indices.has(saved.active) && state.phase==='night') {
      realities = entries;
      realityVisited = Boolean(saved.visited);
    }
  } catch {}
}

function shiftControls() {
  const current = activeReality();
  if (current && !realityVisited) return realities.length>1 ? '<p class="book-note">다른 결과를 비교하려면 Shift를 누르세요.</p>' : '';
  if (!current) return state.phase==='decision' ? '<p class="book-note">선택지를 고르면 밤 준비가 시작됩니다. 다른 현실을 비교하려면 Shift를 누르세요.</p>' : '';
  return `<p class="reality-journal-note"><strong>현재 현실 ${current.label}</strong> · 준비 상태는 현실별로 유지됩니다.</p>
  <div class="journal-choices">${realities.map(entry=>`<button class="journal-choice shift-switch" aria-pressed="${entry===current}" onclick="viewReality(${entry.index})" ${state.paused?'disabled':''}><b>${entry.label}</b><span><strong>${escapeHTML(entry.title)}</strong><small>선택 ${'ABC'[entry.index]}의 결과 · 식수 ${entry.state.water} · 식량 ${entry.state.food} · 구급약 ${entry.state.medicine}</small></span></button>`).join('')}</div>`;
}

function realityArt() {
  const shared = state.phase==='night' && realityVisited && Boolean(state.realityShared);
  return {room:'room-'+(state.phase==='night'?'night':'day')+'-'+(shared?'open':'closed'),shared};
}


const realityClues = {
  open: {title:'젖은 관리 일지', icon:'map', key:'open', reward:'battery',
    text:'정전 문자만 받은 아래층 주민들은 물이 차오르는 동안 기다렸다. 관리인이 남긴 종이 대피 명단 사이에서 예비 배터리 하나를 찾았다.'},
  closed: {title:'찢어진 배급표', icon:'water', key:'closed', reward:'water',
    text:'배급 앱을 쓰지 못한 주민들의 이름이 종이에 남아 있다. 명단 끝의 보관 위치를 따라가자 공용 식수 한 병이 남아 있었다.'}
};

function realityClue() {
  if (!activeReality() || state.day < 2) return null;
  const clue = realityClues[state.realityShared ? 'open' : 'closed'];
  return state.realityFinds?.includes(clue.key) ? null : clue;
}

function inspectRealityClue() {
  const clue = realityClue();
  if (!clue || !canManage() || state.paused || realitySwap) return;
  state.realityFinds = [...(state.realityFinds || []), clue.key];
  grant({[clue.reward]:1});
  state.notice = clue.text + ' · ' + RESOURCE_NAMES[clue.reward] + ' +1';
  log(state.notice);
  changed();
}

function realityDockMarkup() {
  const current = activeReality();
  const clue = realityClue();
  const enabled = canManage() && !state.paused &&
    (state.phase === 'decision' || (current && realities.length > 1));
  return `<div class="reality-dock">
    <button class="reality-dock-switch" onclick="viewReality()" ${enabled?'':'disabled'}>
      <b>현실 전환</b><small>SHIFT / ${current && realityVisited?'현실 '+current.label:'현실 비교'}</small>
    </button></div>
    ${clue ? `<button class="reality-clue" onclick="inspectRealityClue()" ${state.paused?'disabled':''}>
    <img src="assets/shift/prop-${clue.icon}.png" alt=""><span><b>${clue.title}</b><small>거실 단서 조사</small></span></button>` : ''}`;
}
