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
 test('installed app reloads offline with saved appearance',async({page,context})=>{
 await page.goto('./');await settings(page).click();
 await page.locator('#text-size').selectOption('large');
 await expect.poll(()=>page.evaluate(async()=>!!(await navigator.serviceWorker.getRegistration())?.active),{timeout:20000}).toBe(true);
 await expect.poll(()=>page.evaluate(()=>!!navigator.serviceWorker.controller),{timeout:20000}).toBe(true);
 await context.setOffline(true);
 try{await page.goto(new URL('./?offline-check=1',page.url()).href);await expect(page.locator('#main')).not.toBeEmpty();await settings(page).click();await expect(page.locator('#text-size')).toHaveValue('large');await expect(page.locator('#app-version')).toHaveText('v0.5.4');}finally{await context.setOffline(false);}
 });
});
