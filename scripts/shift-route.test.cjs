const vm=require('vm'),fs=require('fs'),a=require('assert/strict');
const c=vm.createContext({a,structuredClone,clearInterval(){},setInterval(){},saveGame(){},render(){},showDayTransition(d,cb){cb()},document:{documentElement:{classList:{contains:()=>true}},querySelector(){}}});
for(const f of ['events.js','survival-engine.js','shift-integration.js'])vm.runInContext(fs.readFileSync(f,'utf8'),c);
vm.runInContext(`for(const id of Object.keys(PEOPLE)){
 state=fresh(42);state.started=true;chooseJournalOption(0);
 const open=realities.find(x=>x.state.realityShared), closed=realities.find(x=>!x.state.realityShared);a.ok(open&&closed);
 viewReality(closed.index);dispatch(id,'service');a.equal(state.expedition,null);
 viewReality(open.index);dispatch(id,'service');a.equal(state.expedition.id,id);a.equal(state.expedition.due,2);a.equal(state.expedition.delay,0);a.equal(state.expedition.missing,false);
 viewReality(closed.index);a.equal(state.members[id].away,false);viewReality(open.index);endDay();a.equal(state.day,2);a.equal(state.expedition,null);a.equal(state.members[id].away,false);
}`,c);
console.log('PASS all four residents: exclusive route, isolated state, next-day return');
