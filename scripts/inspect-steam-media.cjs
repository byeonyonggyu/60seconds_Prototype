'use strict';
const {app,BrowserWindow}=require('electron');
const fs=require('node:fs');
const path=require('node:path');
const {pathToFileURL}=require('node:url');
const root=path.resolve(__dirname,'..');
const output=path.join(root,'assets','steam-media');
const video=path.join(output,'Boiling-Living-Room-Gameplay-60s.mp4');
app.whenReady().then(async()=>{
 const win=new BrowserWindow({show:false,width:960,height:540,webPreferences:{offscreen:true,webSecurity:false,backgroundThrottling:false}});
 const src=pathToFileURL(video).href;
 await win.loadURL(`data:text/html;charset=utf-8,${encodeURIComponent(`<video id="v" src="${src}" preload="auto"></video>`)}`);
 const metadata=await win.webContents.executeJavaScript(`new Promise((resolve,reject)=>{const v=document.querySelector('#v');const done=()=>resolve({duration:v.duration,width:v.videoWidth,height:v.videoHeight});if(v.readyState>=1)done();else{v.onloadedmetadata=done;v.onerror=()=>reject(new Error('video metadata failed'));}})`);
 const times=[1,11,20,30,45,58];
 for(const second of times){
  const data=await win.webContents.executeJavaScript(`new Promise((resolve,reject)=>{const v=document.querySelector('#v');v.currentTime=${second};v.onseeked=()=>{const c=document.createElement('canvas');c.width=v.videoWidth;c.height=v.videoHeight;c.getContext('2d').drawImage(v,0,0);resolve(c.toDataURL('image/png'));};v.onerror=()=>reject(new Error('seek failed'));})`);
  fs.writeFileSync(path.join(output,`qa-frame-${String(second).padStart(2,'0')}s.png`),Buffer.from(data.split(',')[1],'base64'));
 }
 fs.writeFileSync(path.join(output,'media-info.json'),JSON.stringify(metadata,null,2));
 console.log(JSON.stringify(metadata));win.destroy();app.exit(0);
}).catch(error=>{console.error(error);app.exit(1)});
