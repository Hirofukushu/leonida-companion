import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const w={}; for(const p of ['data.js','timeline.js']) new Function('window',readFileSync(new URL('../'+p,import.meta.url),'utf8'))(w);
const chapters=w.LEONIDA_DATA, all=chapters.flatMap(c=>c.groups.flatMap(g=>g.items)), ids=new Set(all.map(i=>i.id));
test('unique stable catalogue IDs',()=>{assert.equal(ids.size,all.length);assert.equal(all.length,294)});
test('source URL syntax and confidence',()=>{for(const i of all){assert.ok(['general','sourced','crosschecked','check'].includes(i.confidence));if(i.confidence!=='general')assert.ok(i.sources?.length,i.id);for(const s of i.sources||[])assert.equal(new URL(s).protocol,'https:')}});
test('timeline references and cross chapter prerequisites',()=>{const t=w.LEONIDA_TIMELINE;for(const c of chapters){const r=c.id==='1'?t:t.chapters[c.id];if(!r)continue;const local=new Set(c.groups.flatMap(g=>g.items.map(i=>i.id)));for(const m of r.missions)assert.ok(local.has(m),m);for(const [id,l] of Object.entries(r.links)){assert.ok(local.has(id),id);assert.ok(r.missions.includes(l.mission),id);if(l.reminderUntil)assert.ok(r.missions.includes(l.reminderUntil),id);if(l.requires)assert.ok(ids.has(l.requires),id)}}});
