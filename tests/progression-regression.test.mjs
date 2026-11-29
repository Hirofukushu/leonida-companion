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
