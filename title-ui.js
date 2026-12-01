function titleMarkup(){return `<section class="title-screen" aria-label="게임 시작 화면">
  <div class="title-city" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>
  <div class="title-rain" aria-hidden="true"></div>
  <header class="title-top"><span class="title-brand">TLR <span>／</span> NARRATIVE SURVIVAL</span><span class="fullscreen-hint">F11 · 전체화면 전환</span><span class="broadcast"><i></i> 비상 방송 수신 중</span></header>
  <div class="title-layout"><div class="title-copy"><div class="title-location">2038 · 신송도 침수구역 / SHELTER 04</div><div class="title-sigil" aria-hidden="true"><span>04</span><i></i></div><div class="title-rule"></div>
    <p class="title-prelude">외부 수위 상승 · 가족 생존 기록 접속</p><h2>임계점의<br><span>거실</span><small>THE BOILING LIVING ROOM</small></h2>
    <p class="title-description">문이 닫힌 뒤에도 선택은 계속된다.<br>네 사람과 30일을 버텨라.</p>
    ${mainMenuMarkup()}
    ${languageMarkup()}
    <div class="title-rules"><span><b>04</b> 가족 구성원</span><span><b>30</b> 생존 일수</span><span><b>60</b> 선택 제한 / 초</span></div>
  </div><div class="title-art" aria-hidden="true"><div class="title-halo"></div><div class="title-family">${Object.entries(characterArt).map(([id,c])=>`<img class="title-person title-${id}" src="${c.image}" alt="">`).join('')}</div><div class="title-caption"><span>RESIDENT FILE / 04</span><p>우리는 아직, 이곳에 있다.</p></div></div></div>
  <footer class="title-footer"><span>▰ &nbsp; 외부 통신 불안정 <em>／</em> 대피 명령 대기</span><span>매일 한 번의 선택. 되돌릴 수 없는 결과.</span></footer>
</section>`;}
