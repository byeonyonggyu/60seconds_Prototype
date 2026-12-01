const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const events = {};
let win, menu, dataPath, appUserModelId;
class Window {
  constructor(options) { this.options=options; win=this; this.webContents={on:(name,fn)=>events[name]=fn,setWindowOpenHandler:fn=>this.popup=fn,executeJavaScript:code=>{this.executed=code;return Promise.resolve();}}; }
  setMenuBarVisibility(value) { this.menu=value; }
  on(name,fn) { events[name]=fn; }
  once(name,fn) { events[name]=fn; }
  loadFile(file) { this.file=file; }
  isFullScreen() { return !!this.full; }
  setFullScreen(value) { this.full=value; }
}
let autoplay;
const app = {commandLine:{appendSwitch:(key,value)=>autoplay=[key,value]},setPath:(key,p)=>dataPath=p,getPath:()=> 'C:/Test/AppData',setAppUserModelId:value=>appUserModelId=value,requestSingleInstanceLock:()=>true,on:()=>{},whenReady:()=>({then:fn=>fn()})};
vm.runInNewContext(fs.readFileSync('main.js','utf8'), {require:name=>name==='electron'?{app,BrowserWindow:Window,Menu:{setApplicationMenu:value=>menu=value}}:require(name),__dirname:process.cwd()});
assert.equal(win.options.width,1280); assert.equal(win.options.height,720);
assert.equal(menu,null); assert.equal(win.menu,false);
assert.equal(win.options.webPreferences.nodeIntegration,false);
assert.match(win.options.icon,/assets[\\/]game-icon\.ico$/);assert.equal(appUserModelId,'com.boilinglivingroom.game');
assert.deepEqual(autoplay,['autoplay-policy','no-user-gesture-required']);
assert.match(dataPath,/BoilingLivingRoom$/); assert.ok(fs.existsSync(win.file));
let blocked=0;
const key=(type,repeat=false)=>events['before-input-event']({preventDefault:()=>blocked++},{key:'F11',type,isAutoRepeat:repeat});
key('keyDown'); assert.equal(win.full,true);
key('keyDown',true); key('keyUp'); assert.equal(win.full,true);
key('keyDown'); assert.equal(win.full,false); assert.equal(blocked,4);
events['enter-full-screen']();assert.match(win.executed,/detail:true/);events['leave-full-screen']();assert.match(win.executed,/detail:false/);
assert.equal(win.popup().action,'deny');
console.log('PASS Electron window, hidden menu, F11 toggle/repeat, isolation and stable save path');
