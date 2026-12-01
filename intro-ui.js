'use strict';
let introPlaying=true,introFinished=false,introOverlay=null;
function finishIntroTrailer(){
 if(introFinished)return;introFinished=true;introPlaying=false;
 if(introOverlay){const video=introOverlay.querySelector('video');if(video)video.pause();introOverlay.classList.add('fade-out');setTimeout(()=>{introOverlay?.remove();introOverlay=null;},1500);}
 syncBgm();
}
function showIntroTrailer(){
 if(introFinished||introOverlay||typeof document==='undefined')return;
 introOverlay=document.createElement('section');introOverlay.className='intro-trailer';introOverlay.setAttribute('aria-label','게임 소개 영상');
 introOverlay.innerHTML=`<video src="GameTrailerVideo.mp4" preload="auto" playsinline aria-label="임계점의 거실 게임 트레일러"></video><div class="intro-vignette"></div><div class="intro-curtain" aria-hidden="true"></div><button class="intro-start" type="button">트레일러 재생</button><button class="intro-skip" type="button" aria-label="트레일러 건너뛰기. F11은 전체화면 전환">ESC · 건너뛰기 <i></i> F11 · 전체화면</button>`;
 if(typeof localizeGame==='function')localizeGame(introOverlay);
 document.body.appendChild(introOverlay);const video=introOverlay.querySelector('video'),start=introOverlay.querySelector('.intro-start');
 video.addEventListener('ended',finishIntroTrailer,{once:true});video.addEventListener('error',finishIntroTrailer,{once:true});introOverlay.querySelector('.intro-skip').addEventListener('click',finishIntroTrailer);
 start.addEventListener('click',()=>{introOverlay.classList.remove('waiting');introOverlay.classList.add('reveal');video.play().catch(finishIntroTrailer);});
 setTimeout(()=>{if(introFinished||!introOverlay)return;introOverlay.classList.add('reveal');const attempt=video.play();if(attempt&&typeof attempt.catch==='function')attempt.catch(()=>introOverlay?.classList.add('waiting'));},400);
}
if(typeof document!=='undefined')document.addEventListener('keydown',event=>{if(introPlaying&&event.key==='Escape'){event.preventDefault();finishIntroTrailer();}});
