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
 try{if(!chromium) expect((await request.get('/?origin-probe=1')).status()).toBe(503);await page.reload();await expect(page.locator('#main')).not.toBeEmpty();await settings(page).click();await expect(page.locator('#text-size')).toHaveValue('large');await expect(page.locator('#app-version')).toHaveText('v0.5.5');}finally{if(chromium) await context.setOffline(false);else expect((await request.post('/__test/outage/off')).status()).toBe(204);}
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
