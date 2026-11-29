import {readFile} from 'node:fs/promises';
import {test,expect} from '@playwright/test';
const key='leonida-companion-state-v1';
const settings=page=>page.locator('.sidebar > nav > button[data-view="parametres"]');
test('appearance survives reload and invalid import preserves data',async({page})=>{
 await page.goto('./');await settings(page).click();
 await page.locator('#text-size').selectOption('large');
 await expect.poll(()=>page.evaluate(k=>JSON.parse(localStorage.getItem(k)).appearance.text,key)).toBe('large');
 await page.reload();await settings(page).click();
 await expect(page.locator('#text-size')).toHaveValue('large');
 const before=await page.evaluate(k=>localStorage.getItem(k),key);
 await page.locator('#importFile').setInputFiles({name:'invalid.json',mimeType:'application/json',buffer:Buffer.from('{"format":"invalid"}')});
 await expect(page.locator('#toast')).toContainText('invalide');
 expect(await page.evaluate(k=>localStorage.getItem(k),key)).toBe(before);
});
test('valid import and restoration preserve the previous snapshot',async({page})=>{
 await page.goto('./');await settings(page).click();
 await page.locator('#text-size').selectOption('large');
 page.on('dialog',d=>d.accept());
 await page.locator('#importFile').setInputFiles({name:'valid.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify({format:'leonida-companion',version:1,checked:{},appearance:{text:'larger'}}))});
 await expect(page.locator('#text-size')).toHaveValue('larger');
 await page.reload();await settings(page).click();
 await expect(page.locator('#text-size')).toHaveValue('larger');
 await page.locator('[data-restore-backup]').click();
 await expect(page.locator('#text-size')).toHaveValue('large');
 await page.reload();await settings(page).click();
 await expect(page.locator('#text-size')).toHaveValue('large');
});
test.describe('offline cache',()=>{
 test.use({serviceWorkers:'allow'});
 test('cached app survives network or origin outage with saved appearance',async({page,context,browserName,request})=>{
 await page.goto('./');await settings(page).click();
 await page.locator('#text-size').selectOption('large');
 await expect.poll(()=>page.evaluate(async()=>!!(await navigator.serviceWorker.getRegistration())?.active),{timeout:20000}).toBe(true);
 await expect.poll(()=>page.evaluate(()=>!!navigator.serviceWorker.controller),{timeout:20000}).toBe(true);
 const chromium=browserName==='chromium';
 if(chromium) await context.setOffline(true);else expect((await request.post('/__test/outage/on')).status()).toBe(204);
 try{if(!chromium) expect((await request.get('/?origin-probe=1')).status()).toBe(503);await page.reload();await expect(page.locator('#main')).not.toBeEmpty();await settings(page).click();await expect(page.locator('#text-size')).toHaveValue('large');await expect(page.locator('#app-version')).toHaveText('v1.0.0-rc.1');}finally{if(chromium) await context.setOffline(false);else expect((await request.post('/__test/outage/off')).status()).toBe(204);}
 });
});

test('objective completion and undo survive reload',async({page})=>{
 await page.goto('./');
 const chapters=page.locator('.sidebar > nav > button[data-view="chapitres"]');
 page.on('dialog',d=>d.accept());
 const openMission=async()=>{
  await chapters.click();
  const protectedList=page.locator('#main details.route-protected');
  if(await protectedList.count()) await protectedList.locator('summary').click();
  await page.locator('#main .mission-picker button[data-mission]').first().click();
 };
 await openMission();
 const first=page.locator('#main input[data-task]:visible').first();
 await expect(first).toBeVisible();
 const id=await first.getAttribute('data-task');
 expect(id).toBeTruthy();
 const task=page.locator('#main input[data-task='+JSON.stringify(id)+']').first();
 await expect(task).not.toBeChecked();
 await task.check();
 await expect.poll(()=>page.evaluate(({key,id})=>JSON.parse(localStorage.getItem(key)).checked[id],{key,id})).toBe(true);
 await page.reload();await openMission();
 await expect(task).toBeChecked();
 await task.uncheck();
 await expect.poll(()=>page.evaluate(({key,id})=>JSON.parse(localStorage.getItem(key)).checked[id],{key,id})).toBe(false);
 await page.reload();await openMission();
 await expect(task).not.toBeChecked();
});

test('declared stage resumes and advances only after explicit confirmation',async({page})=>{
 await page.goto('./');
 page.on('dialog',d=>d.accept());
 await page.locator('.sidebar > nav > button[data-view="chapitres"]').click();
 await page.locator('#main details.route-protected summary').click();
 const mission=page.locator('#main .mission-picker button[data-mission]').first();
 const id=await mission.getAttribute('data-mission');
 await mission.click();
 await page.locator('[data-current-mission]').click();
 const current=()=>page.evaluate(k=>JSON.parse(localStorage.getItem(k)).currentMission['1'],key);
 await expect.poll(current).toBe(id);
 await page.reload();
 await page.locator('#main [data-dashboard-resume]').first().click();
 await expect(page.locator('#main .mission-detail')).toBeVisible();
 const task=page.locator('#main input[data-task='+JSON.stringify(id)+']').first();
 await expect(task).not.toBeChecked();
 await expect(page.locator('[data-progress-next]')).toHaveCount(0);
 await task.check();
 await expect.poll(current).toBe(id);
 await expect(page.locator('[data-progress-next]')).toBeVisible();
 await page.locator('[data-progress-next]').click();
 await expect.poll(current).not.toBe(id);
 const next=await current();
 expect(next).toBeTruthy();
 await page.reload();
 await page.locator('#main [data-dashboard-resume]').first().click();
 await expect(page.locator('#main input[data-task='+JSON.stringify(next)+']').first()).toBeVisible();
});

test('journal create, search, edit and confirmed deletion persist',async({page})=>{
 await page.goto('./');
 const journal=page.locator('.sidebar > nav > button[data-view="journal"]');
 await journal.click();
 await page.locator('[data-journal-new]').click();
 await page.locator('#journal-title').fill('Note de test');
 await page.locator('#journal-body').fill('Souvenir de test');
 await page.locator('[data-journal-save]').click();
 const entries=()=>page.evaluate(k=>JSON.parse(localStorage.getItem(k)).journal,key);
 await expect.poll(async()=>(await entries()).length).toBe(1);
 await page.reload();await journal.click();
 await page.locator('#journal-search').fill('introuvable');
 await expect(page.locator('[data-journal-open]')).toHaveCount(0);
 await page.locator('#journal-search').fill('Note de test');
 await page.locator('[data-journal-open]').click();
 await expect(page.locator('.journal-paper')).toContainText('Souvenir de test');
 await page.locator('.journal-paper [data-journal-edit]').click();
 await page.locator('#journal-body').fill('Souvenir modifié');
 await page.locator('[data-journal-save]').click();
 await page.reload();await journal.click();
 await page.locator('[data-journal-open]').click();
 await expect(page.locator('.journal-paper')).toContainText('Souvenir modifié');
 page.once('dialog',d=>d.dismiss());
 await page.locator('.journal-paper [data-journal-delete]').click();
 await expect(page.locator('.journal-paper')).toBeVisible();
 page.once('dialog',d=>d.accept());
 await page.locator('.journal-paper [data-journal-delete]').click();
 await expect.poll(async()=>(await entries()).length).toBe(0);
 await page.reload();await journal.click();
 await expect(page.locator('[data-journal-open]')).toHaveCount(0);
});

const seedGuideStage=async(page,mission,checked={})=>{
 await page.goto('./');
 await page.evaluate(({k,mission,checked})=>{
  const s=JSON.parse(localStorage.getItem(k)||'{}');
  localStorage.setItem(k,JSON.stringify({...s,chapter:'1',progressChapter:'1',currentMission:{'1':mission},checked}));
 },{k:key,mission,checked});
 await page.reload();
};
const adventureTab=async(page,view)=>{
 await page.locator('.sidebar > nav > button[data-view="chapitres"]').click();
 await page.locator('.adventure-tools [data-view="'+view+'"]').click();
};
test('search excludes future missions and respects prerequisite completion',async({page})=>{
 await seedGuideStage(page,'route-feng',{'route-feng':true});
 await adventureTab(page,'recherche');
 const search=page.locator('#searchBox');
 await search.fill('Piège à Touristes');
 await expect(page.locator('#searchResults .objective')).toHaveCount(0);
 await search.fill('  ASHES OF GLORY  ');
 await expect(page.locator('#searchResults input[data-task="ashes"]')).toBeVisible();
 await search.fill('Retour auprès');
 await expect(page.locator('#searchResults input[data-task="explore-freddie-return"]')).toHaveCount(0);
 await search.fill('Une rencontre dans le nord');
 await page.locator('#searchResults input[data-task="explore-freddie"]').check();
 await search.fill('Retour auprès');
 await expect(page.locator('#searchResults input[data-task="explore-freddie-return"]')).toBeVisible();
});
test('exploration unlocks after stage completion and preserves expanded region',async({page})=>{
 await seedGuideStage(page,'route-feng');
 await adventureTab(page,'exploration');
 await expect(page.locator('[data-toggle="exploration-Leonida Keys"]')).toHaveCount(0);
 await seedGuideStage(page,'route-feng',{'route-feng':true});
 await adventureTab(page,'exploration');
 const region=page.locator('[data-toggle="exploration-Leonida Keys"]');
 await region.click();
 const encounter=page.locator('input[data-task="enc-alan"]');
 await encounter.check();
 await expect(region).toHaveAttribute('aria-expanded','true');
 await expect(encounter).toBeChecked();
 await page.reload();await adventureTab(page,'exploration');await region.click();
 await expect(encounter).toBeChecked();
 await encounter.uncheck();
 await expect(region).toHaveAttribute('aria-expanded','true');
});
test('vigilance hides completed alerts and restores unchecked alerts',async({page})=>{
 await seedGuideStage(page,'route-recalibration');
 const nav=page.locator('.sidebar > nav > button[data-view="alertes"]');
 await nav.click();
 const alert=page.locator('.alert-section input[data-task="ch1-save"]');
 await expect(alert).toBeVisible();
 await alert.click();
 await expect.poll(()=>page.evaluate(k=>JSON.parse(localStorage.getItem(k)).checked['ch1-save'],key)).toBe(true);
 await expect(alert).toHaveCount(0);
 await page.reload();await nav.click();
 await expect(alert).toHaveCount(0);
 await page.evaluate(k=>{const s=JSON.parse(localStorage.getItem(k));delete s.checked['ch1-save'];localStorage.setItem(k,JSON.stringify(s));},key);
 await page.reload();await nav.click();
 await expect(alert).toBeVisible();
});

const duoTab=async(page,view)=>{
 await page.locator('.sidebar > nav > button[data-view="duo"]').click();
 await page.locator('.duo-tabs [data-view="'+view+'"]').click();
};
const storedDuo=page=>page.evaluate(k=>JSON.parse(localStorage.getItem(k)),key);
test('independent character profiles persist, deduplicate and undo',async({page})=>{
 await page.goto('./');await duoTab(page,'profils');
 const save=id=>page.locator('[data-profile-save="'+id+'"]').click();
 await page.locator('#profile-jason').selectOption('Professionnel');await save('jason');
 await save('jason');
 await page.locator('#profile-lucia').selectOption('Endurci');await save('lucia');
 await page.locator('#profile-jason').selectOption('Violent');await save('jason');
 await page.reload();await duoTab(page,'profils');
 await expect(page.locator('#profile-jason')).toHaveValue('Violent');
 await expect(page.locator('#profile-lucia')).toHaveValue('Endurci');
 expect((await storedDuo(page)).profiles.jason.map(e=>e.label)).toEqual(['Professionnel','Violent']);
 await page.locator('[data-toggle="profile-history-jason"]').click();
 page.once('dialog',d=>d.accept());await page.locator('[data-profile-undo="jason"]').click();
 await expect(page.locator('#profile-jason')).toHaveValue('Professionnel');
 expect((await storedDuo(page)).profiles.lucia.map(e=>e.label)).toEqual(['Endurci']);
});
test('relationship observations persist and update personal vigilance',async({page})=>{
 await page.goto('./');await duoTab(page,'couple');
 const save=page.locator('[data-relationship-save]');
 await page.locator('#relationship-level').selectOption('2');await save.click();
 await page.locator('#relationship-level').selectOption('4');await save.click();await save.click();
 await page.reload();await duoTab(page,'couple');
 await expect(page.locator('#relationship-level')).toHaveValue('4');
 await expect(page.locator('.relation-copy')).toContainText('Objectif déclaré atteint');
 expect((await storedDuo(page)).relationship.map(e=>e.level)).toEqual(['2','4']);
 await page.locator('.sidebar > nav > button[data-view="alertes"]').click();
 await expect(page.getByText('Relation · niveau à vérifier',{exact:true})).toHaveCount(0);
 await duoTab(page,'couple');await page.locator('[data-toggle="relationship-history"]').click();
 page.once('dialog',d=>d.accept());await page.locator('[data-relationship-undo]').click();
 await expect(page.locator('#relationship-level')).toHaveValue('2');
 await page.locator('.sidebar > nav > button[data-view="alertes"]').click();
 await expect(page.getByText('Relation · niveau à vérifier',{exact:true})).toBeVisible();
});
test('financial observations validate, persist and support goal removal and undo',async({page})=>{
 await page.goto('./');await duoTab(page,'finances');
 const available=page.locator('#finance-available'),savings=page.locator('#finance-savings'),goal=page.locator('#finance-goal'),save=page.locator('[data-finance-save]');
 await available.fill('100');await savings.fill('');await save.click();
 await available.fill('-5');await save.click();
 expect((await storedDuo(page)).finances.history.map(e=>[e.available,e.savings])).toEqual([[100,null]]);
 await available.fill('200');await savings.fill('50');await save.click();await save.click();
 await goal.fill('75');await page.locator('[data-finance-goal]').click();
 await page.reload();await duoTab(page,'finances');
 await expect(available).toHaveValue('200');await expect(savings).toHaveValue('50');await expect(goal).toHaveValue('75');
 expect((await storedDuo(page)).finances.history.map(e=>[e.available,e.savings])).toEqual([[100,null],[200,50]]);
 await page.locator('[data-toggle="finance-history"]').click();
 page.once('dialog',d=>d.accept());await page.locator('[data-finance-undo]').click();
 await expect(available).toHaveValue('100');await expect(savings).toHaveValue('');
 page.once('dialog',d=>d.accept());await page.locator('[data-finance-clear-goal]').click();
 await expect(goal).toHaveValue('');
 await page.reload();await duoTab(page,'finances');
 await expect(available).toHaveValue('100');await expect(goal).toHaveValue('');
 expect((await storedDuo(page)).finances.goal).toBeNull();
});

test('full exported backup round trip preserves all personal modules',async({page})=>{
 await seedGuideStage(page,'route-feng',{'route-feng':true});
 await duoTab(page,'profils');await page.locator('#profile-jason').selectOption('Professionnel');await page.locator('[data-profile-save="jason"]').click();
 await duoTab(page,'couple');await page.locator('#relationship-level').selectOption('4');await page.locator('[data-relationship-save]').click();
 await duoTab(page,'finances');await page.locator('#finance-available').fill('200');await page.locator('#finance-savings').fill('50');await page.locator('[data-finance-save]').click();
 await page.locator('.sidebar > nav > button[data-view="journal"]').click();await page.locator('[data-journal-new]').click();await page.locator('#journal-title').fill('Audit de test');await page.locator('#journal-body').fill('Données fictives');await page.locator('[data-journal-save]').click();
 await settings(page).click();await page.locator('#text-size').selectOption('large');
 const original=await storedDuo(page);
 const [download]=await Promise.all([page.waitForEvent('download'),page.locator('[data-export]').click()]);
 const bytes=await readFile(await download.path());const exported=JSON.parse(bytes.toString());
 expect(exported.format).toBe('leonida-companion');expect(exported.version).toBe(1);
 for(const k of Object.keys(original))expect(exported[k]).toEqual(original[k]);
 await page.evaluate(k=>localStorage.removeItem(k),key);await page.reload();await settings(page).click();
 page.once('dialog',d=>d.accept());await page.locator('#importFile').setInputFiles({name:'roundtrip.json',mimeType:'application/json',buffer:bytes});
 await expect(page.locator('#text-size')).toHaveValue('large');
 await page.reload();await settings(page).click();
 expect(await storedDuo(page)).toEqual(original);
});
