const characterArt = {
  dad: { name: '민우', role: '아빠 · 생존과 효율', image: 'assets/minwoo.png' },
  mom: { name: '수경', role: '엄마 · 인도주의와 연대', image: 'assets/sugyeong.png' },
  son: { name: '준호', role: '아들 · 미래 세대', image: 'assets/junho.png' },
  daughter: { name: '서연', role: '딸 · 기후 멘탈', image: 'assets/seoyeon.png' }
};

function updateResidentCondition(effects,eventIndex){
  const affected={3:['daughter'],6:['mom'],7:['dad']}[eventIndex] || Object.keys(state.members);
  for(const [id,member] of Object.entries(state.members)){
    member.lastHealth=member.health; member.lastMorale=member.morale;
    if(affected.includes(id)) member.health=clamp(member.health+(effects.health||0));
    member.morale=clamp(member.morale+(effects.morale||0));
  }
}
function residentMarkup(id){
  const c=characterArt[id],m=state.members[id];
  const level=Math.min(m.health,m.morale), tired=level<50,critical=level<25;
  const hurt=(m.lastHealth!==undefined&&m.health<m.lastHealth)||(m.lastMorale!==undefined&&m.morale<m.lastMorale);
  const status=critical?'위태로움':tired?'지침':'안정';
  const tiredImage=c.image.replace('.png','-tired.png');
  return `<div class="family family-${id} ${tired?'is-tired':''} ${critical?'is-critical':''} ${hurt?'condition-hit':''}" style="--resident-delay:${Object.keys(characterArt).indexOf(id)*.4}s"><div class="resident-portrait"><img class="family-avatar portrait-normal" src="${c.image}" alt="${c.name} · ${status}"><img class="family-avatar portrait-tired" src="${tiredImage}" alt="" aria-hidden="true"></div><span>${c.name} · ${c.role.split(' · ')[0]}</span><div class="resident-stats"><div class="resident-stat health-stat"><label>체력 <b>${m.health}<small>/100</small></b></label><div role="meter" aria-label="${c.name} 체력" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${m.health}"><i style="width:${m.health}%"></i></div></div><div class="resident-stat morale-stat"><label>사기 <b>${m.morale}<small>/100</small></b></label><div role="meter" aria-label="${c.name} 사기" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${m.morale}"><i style="width:${m.morale}%"></i></div></div><small class="resident-condition">${status}${hurt?' · 상태 저하':''}</small></div></div>`;
}

function applyCharacterPresentation() {
  if (typeof state === 'undefined' || !document.querySelector('.family')) return;
  const lowMorality = state.morality < 35;
  const highSelfishness = state.selfishness > 65;
  document.querySelectorAll('.family').forEach((family) => {
    family.classList.toggle('morality-low', lowMorality);
    family.classList.toggle('selfish-high', highSelfishness);
  });
  const allocation = document.querySelector('.allocation');
  if (allocation && !allocation.querySelector('.character-ethics')) {
    allocation.insertAdjacentHTML('beforeend', '<div class="character-ethics"><div class="alloc-row"><span>가족 도덕심</span><span class="ethics-morality"></span></div><div class="alloc-row"><span>가족 이기심</span><span class="ethics-selfishness"></span></div></div>');
  }
  const morality = document.querySelector('.ethics-morality');
  const selfishness = document.querySelector('.ethics-selfishness');
  if (morality && morality.textContent !== `${state.morality} / 100`) morality.textContent = `${state.morality} / 100`;
  if (selfishness && selfishness.textContent !== `${state.selfishness} / 100`) selfishness.textContent = `${state.selfishness} / 100`;
  if (typeof canAfford === 'function') {
    const eventIndex = state.event % events.length;
    document.querySelectorAll('.choice').forEach((choice, index) => {
      const unavailable = state.started && !canAfford(eventIndex, index);
      choice.disabled = !state.started || isGameOver() || state.paused || state.transitioning || unavailable;
      choice.classList.toggle('unaffordable', unavailable);
      if (unavailable) choice.title = affordabilityText(eventIndex, index);
    });
  }
}

const characterObserver = new MutationObserver(() => window.setTimeout(applyCharacterPresentation, 0));
characterObserver.observe(document.getElementById('app'), { childList: true, subtree: true });

