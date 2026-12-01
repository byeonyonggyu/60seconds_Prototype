'use strict';
const {app,BrowserWindow,ipcMain}=require('electron');
const fs=require('node:fs');
const path=require('node:path');
const {pathToFileURL}=require('node:url');
const root=path.resolve(__dirname,'..');
const output=path.join(root,'assets','steam-media');
const buildLog=path.join(output,'steam-media-build.log');
const wait=ms=>new Promise(resolve=>setTimeout(resolve,ms));
function log(message){try{fs.mkdirSync(output,{recursive:true});fs.appendFileSync(buildLog,`[${new Date().toISOString()}] ${message}\n`)}catch{}}
for(const stream of [process.stdout,process.stderr])stream?.on?.('error',error=>{if(error.code!=='EPIPE')log(String(error?.stack||error))});
app.commandLine.appendSwitch('autoplay-policy','no-user-gesture-required');
app.commandLine.appendSwitch('disable-gpu-vsync');
app.commandLine.appendSwitch('force-device-scale-factor','1');
const screenshotsOnly=process.argv.includes('--screenshots-only');

async function capture(win,name){
 await wait(700);const image=await win.webContents.capturePage();const file=path.join(output,name);fs.writeFileSync(file,image.toPNG());log(`Screenshot: ${file}`);
}

async function makeScreenshots(){
 const expected=['screen-01-title.png','screen-02-living-room.png','screen-03-journal.png','screen-04-family-status.png','screen-05-expedition.png'];
 if(expected.every(name=>fs.existsSync(path.join(output,name)))){log('Screenshots already exist; reusing them.');return;}
 const win=new BrowserWindow({width:1920,height:1080,show:false,frame:false,webPreferences:{offscreen:true,backgroundThrottling:false}});
 await win.loadFile(path.join(root,'index.html'));await wait(1400);
 await win.webContents.executeJavaScript(`finishIntroTrailer();`);await wait(1700);
 await capture(win,'screen-01-title.png');
 await win.webContents.executeJavaScript(`state=fresh(24051);startGame();`);await wait(2400);
 await win.webContents.executeJavaScript(`state.paused=false;state.panel=null;state.notice='';render();`);
 await capture(win,'screen-02-living-room.png');
 await win.webContents.executeJavaScript(`state.panel='journal';state.paused=true;render();`);
 await capture(win,'screen-03-journal.png');
 await win.webContents.executeJavaScript(`state.members.daughter.health=48;state.members.daughter.mental=52;state.members.daughter.hunger=72;state.members.daughter.thirst=65;state.members.daughter.injury=18;selectedResident='daughter';state.panel='family';state.paused=true;render();`);
 await capture(win,'screen-04-family-status.png');
 await win.webContents.executeJavaScript(`state.equipment.mask=true;state.equipment.map=true;expeditionPerson='son';expeditionZone='industrial';state.panel='expedition';state.paused=true;render();`);
 await capture(win,'screen-05-expedition.png');
 win.destroy();
}

async function makeVideo(){
 return new Promise((resolve,reject)=>{
  const recorder=new BrowserWindow({width:960,height:540,show:false,webPreferences:{nodeIntegration:true,contextIsolation:false,backgroundThrottling:false}});
  const timeout=setTimeout(()=>reject(new Error('Media recording timed out')),90000);
  ipcMain.once('steam-media-done',(_event,result)=>{clearTimeout(timeout);log(`Video: ${result.out} / Format: ${result.mimeType} / Bytes: ${result.size}`);recorder.destroy();resolve(result);});
  ipcMain.once('steam-media-error',(_event,error)=>{clearTimeout(timeout);recorder.destroy();reject(new Error(error));});
  recorder.loadURL(pathToFileURL(path.join(__dirname,'steam-media-recorder.html')).href).catch(reject);
 });
}

app.whenReady().then(async()=>{
 try{fs.mkdirSync(output,{recursive:true});try{fs.unlinkSync(path.join(output,'steam-media-error.log'))}catch{}await makeScreenshots();if(!screenshotsOnly)await makeVideo();log('Steam media package complete.');app.exit(0);}
 catch(error){const message=String(error?.stack||error);log(`ERROR: ${message}`);try{fs.writeFileSync(path.join(output,'steam-media-error.log'),message)}catch{}app.exit(1);}
});
