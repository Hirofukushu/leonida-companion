import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const source=readFileSync(new URL('../app.js',import.meta.url),'utf8');
function section(start,end){const a=source.indexOf(start),b=source.indexOf(end,a);assert.ok(a>=0&&b>a);return source.slice(a,b);}
const routes=[{id:'a'},{id:'b'},{id:'c'}];
const state={progressChapter:'1',currentMission:{'1':'a'},checked:{a:true},chapterPermit:null,missionPermit:null};
const guards=()=>new Function('state',section('const missionLimit=','const timelineView=')+'return {missionLimit,chapterAllowed,missionAllowed,clearPermits};')(state);
test('declared mission and temporary permits',()=>{const g=guards();assert.equal(g.missionAllowed('1','a',routes),true);assert.equal(g.missionAllowed('1','b',routes),false);assert.equal(g.chapterAllowed('2'),false);state.chapterPermit='2';assert.equal(g.missionAllowed('2','a',routes),false);state.missionPermit='2:a';assert.equal(g.missionAllowed('2','a',routes),true);assert.equal(g.missionAllowed('2','b',routes),false);g.clearPermits();assert.equal(g.chapterAllowed('2'),false);});
test('story count excludes future missions',()=>{const g=guards();const count=new Function('DATA','missionRoutes','missionLimit','state',section('const storyCompleted=','const dashboard=')+'return storyCompleted();')([{id:'1'},{id:'2'}],()=>routes,g.missionLimit,{...state,checked:{a:true,b:true}});assert.equal(count,1);});
test('jump warnings cover intermediate stages and deduplicate',()=>{const run=new Function('DATA','state','missionRoutes','alertItems',section('const progressionWarnings=','const confirmProgression=')+'return progressionWarnings;')([{id:'1'},{id:'2'}],state,()=>routes,(_,id)=>[{it:{id},level:'critical'},{it:{id:'shared'},level:'temporary'},{it:{id:'prep'},level:'preparation'}]);assert.deepEqual(run('1','c').map(x=>x.it.id),['a','shared','b']);assert.deepEqual(run('1','a'),[]);assert.deepEqual(run('2',null).map(x=>x.it.id),['a','shared','b','c']);});
test('permissions never serialized',()=>{const snap=new Function('state',section('const snapshot=','const persist=')+'return snapshot();')({...state,chapterPermit:'2',missionPermit:'2:a'});assert.equal('chapterPermit' in snap,false);assert.equal('missionPermit' in snap,false);});

for(const [name,options,expected] of [
 ['advance succeeds',{},'b'],
 ['cancel confirmation',{confirm:false},'a'],
 ['cancel vigilance',{vigilance:false},'a'],
 ['storage failure',{persist:false},'a'],
 ['unchecked mission',{unchecked:true},'a'],
 ['last mission',{last:true},'c'],
 ['wrong chapter',{wrong:true},'a']
]){
 test(name,()=>{
 const id=options.last?'c':'a';
 const st={chapter:options.wrong?'2':'1',progressChapter:'1',currentMission:{'1':id,'2':id},lastMission:{'1':id,'2':id},checked:{[id]:!options.unchecked}};
 let writes=0,renders=0;
 const run=new Function('n','state','missionRoutes','confirm','confirmProgression','snapshot','persist','render','window',section('if(n.dataset.progressNext)','if(n.dataset.currentMission)'));
 run({dataset:{progressNext:'1'}},st,()=>routes,()=>options.confirm!==false,()=>options.vigilance!==false,()=>({...st}),()=>{writes++;return options.persist!==false;},()=>renders++,{scrollTo(){}});
 assert.equal(st.currentMission['1'],expected);
 assert.equal(renders,expected==='b'?1:0);
 assert.equal(writes,expected==='b'||options.persist===false?1:0);
 });
}

test('prerequisites support legacy, all, any and combined conditions',()=>{const met=new Function(section('const prerequisitesMet=','const timelineView=')+'return prerequisitesMet;')();assert.equal(met(undefined,{}),true);assert.equal(met({requires:'a'},{a:true}),true);assert.equal(met({requires:['a','b']},{a:true}),false);assert.equal(met({requires:['a','b']},{b:true,a:true}),true);assert.equal(met({requiresAny:['a','b']},{b:true}),true);assert.equal(met({requiresAny:['a','b']},{}),false);assert.equal(met({requires:'a',requiresAny:['b','c']},{a:true,c:true}),true);assert.equal(met({requires:'a',requiresAny:['b','c']},{c:true}),false);assert.equal(met({requires:[]},{}),false);assert.equal(met({requires:'toString'},{}),false)});

test('narrative resume only includes started, visible, unfinished steps',()=>{const resume=new Function(section('const narrativeChains=','const narrativeResume=')+'return narrativeResumeItems;')();const chains=[{steps:['a','b','c']},{steps:['x','y']}];const items=['a','b','c','x','y'].map(id=>({id}));assert.deepEqual(resume(chains,items,{},()=>true),[]);assert.deepEqual(resume(chains,items,{a:true},it=>it.id==='b').map(it=>it.id),['b']);assert.deepEqual(resume(chains,items,{a:true,b:true},()=>true).map(it=>it.id),['c']);assert.deepEqual(resume(chains,items,{a:true,b:true,c:true},()=>true),[])});

test('resume supports out-of-order completion and excludes expired-risk entries',()=>{const resume=new Function(section('const narrativeChains=','const narrativeResume=')+'return narrativeResumeItems;')();const items=[{id:'a'},{id:'b'},{id:'c',availability:'missable'}];assert.deepEqual(resume([{steps:['a','b','c']}],items,{b:true},()=>true).map(i=>i.id),['a']);assert.deepEqual(resume([{steps:['a','b','c']}],items,{b:true},()=>false),[])});

test('indicative placement is not a confirmed unlock phase',()=>{const phase=new Function(section('const timelinePhase=','const timelineView=')+'return timelinePhase;')();assert.equal(phase({timing:'after',placement:'indicative'}),'indicative');assert.equal(phase({timing:'after'}),'after');assert.equal(phase(undefined),undefined);});

test('exploration respects visibility and excludes unrelated objectives',()=>{const select=new Function(section('const explorationItems=','const explorationView=')+'return explorationItems;')();const items=[{id:'a',encounterType:'interactive'},{id:'b',encounterType:'ambient'},{id:'c',encounterType:'interactive'},{id:'d'}];assert.deepEqual(select(items,i=>i.id!=='c').map(i=>i.id),['a','b']);});

test('ambient scenes never penalize adventure completion',()=>{const select=new Function(section('const progressionItems=','const percent=')+'return progressionItems;')();assert.deepEqual(select([{id:'story'},{id:'ambient',encounterType:'ambient'},{id:'side',encounterType:'interactive'}]).map(i=>i.id),['story','side']);});

test('unconfirmed interactive encounters do not count toward progress',()=>{const select=new Function(section('const progressionItems=','const percent=')+'return progressionItems;')();assert.deepEqual(select([{id:'story',confidence:'check'},{id:'lead',encounterType:'interactive',confidence:'check'},{id:'confirmed',encounterType:'interactive',confidence:'crosschecked'}]).map(i=>i.id),['story','confirmed']);});

test('expanded exploration renders visible cards, not NaN, and excludes future regions',()=>{const items=[{id:'a',chapter:'1',encounterRegion:'Keys',encounterType:'interactive'},{id:'b',chapter:'2',encounterRegion:'Future',encounterType:'ambient'}];const st={open:{'exploration-Keys':true}};const render=new Function('flat','visibleInCompanion','state','hero','esc','objective',section('const explorationItems=','const searchView=')+'return explorationView;')(items,i=>i.chapter==='1',st,()=>'',String,i=>'<article>'+i.id+'</article>');assert.match(render(),/<article>a<\/article>/);assert.doesNotMatch(render(),/NaN|Future/);st.open['exploration-Keys']=false;assert.doesNotMatch(render(),/<article>/);});
