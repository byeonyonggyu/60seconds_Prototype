const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const memory=new Map(),listeners={};
class FakeAudio{constructor(src){this.src=src;this.volume=1;this.currentTime=9;this.paused=true;this.playCount=0;}play(){this.paused=false;this.playCount++;return Promise.resolve();}pause(){this.paused=true;}}
const document={addEventListener:()=>{},removeEventListener:()=>{},querySelector:()=>null,querySelectorAll:()=>[],createElement:()=>({setAttribute(){},classList:{add(){},remove(){}},textContent:''}),body:{appendChild(){}}};
const ctx=vm.createContext({console,Audio:FakeAudio,state:{started:false,gameOverReason:null},gameStorage:{read:k=>memory.has(k)?memory.get(k):null,write:(k,v)=>memory.set(k,v)},document,window:{addEventListener:(name,fn)=>listeners[name]=fn},setTimeout:()=>1,clearTimeout:()=>{}});
vm.runInContext(fs.readFileSync('audio-ui.js','utf8'),ctx);const run=code=>vm.runInContext(code,ctx);
assert.equal(run('storedBgmEnabled()'),true);assert.equal(run('storedBgmVolume()'),.45);
run('syncBgm()');assert.equal(run('activeBgmKey'),'lobby');assert.equal(run('bgmPlayers.lobby.src'),'GamePlayLobby_Bgm.mp3');assert.equal(run('bgmPlayers.lobby.paused'),false);
run('state.started=true;syncBgm()');assert.equal(run('activeBgmKey'),'gameplay');assert.equal(run('bgmPlayers.gameplay.src'),'GamePlay_Bgm.mp3');assert.equal(run('bgmPlayers.lobby.paused'),true);
run('state.gameOverReason="family-lost";syncBgm()');assert.equal(run('activeBgmKey'),'despair');assert.equal(run('bgmPlayers.despair.src'),'GameOverDespair_Bgm.mp3');
run('state.gameOverReason="survived";syncBgm()');assert.equal(run('activeBgmKey'),'ending');assert.equal(run('bgmPlayers.ending.src'),'GameEnding_Bgm.mp3');assert.equal(run('bgmPlayers.despair.paused'),true);
run('setBgmVolume(.7)');assert.equal(run('bgmPlayers.ending.volume'),.7);assert.equal(memory.get('boiling-living-room.bgm.volume'),'0.7');
run('setBgmEnabled(false)');assert.equal(run('bgmPlayers.ending.paused'),true);assert.equal(run('storedBgmEnabled()'),false);
run('setBgmEnabled(true)');assert.equal(run('bgmPlayers.ending.paused'),false);
assert.match(run('audioSettingsMarkup()'),/type="range"/);assert.match(run('audioSettingsMarkup()'),/현재 음악 · 30일 생존/);
console.log('PASS lobby, gameplay, despair and DAY 30 ending BGM switching with persistent controls.');
