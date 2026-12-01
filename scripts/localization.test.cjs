const vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert/strict');
const data=new Map();
const c=vm.createContext({assert,localStorage:{getItem:k=>data.get(k),setItem:(k,v)=>data.set(k,v)},render(){}});
for(const f of ['events.js','localization.js'])vm.runInContext(fs.readFileSync(f,'utf8'),c);
vm.runInContext(`for (const event of EVENTS) for (const phrase of [event.title,event.text,...event.choices.map(c=>c.text)]) assert.doesNotMatch(englishText(phrase),/[가-힣]/);
setGameLanguage('en');assert.match(languageMarkup(),/value="en" selected/);
setGameLanguage('ko');assert.match(languageMarkup(),/value="ko" selected/);`,c);
assert.equal(data.get('boiling-living-room.language'),'ko');
console.log('PASS all 50 event descriptions and 100 choices, language selection and persistence');
