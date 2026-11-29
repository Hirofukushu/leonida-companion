import {test,expect} from '@playwright/test';
test('startup, navigation and reload preserve a working interface',async({page})=>{
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.goto('./');
 await expect(page.locator('#main')).not.toBeEmpty();
 await expect(page.locator('#app-version')).toHaveText('v0.5.2');
 await page.locator('.sidebar > nav > button[data-view="chapitres"]').click();
 await expect(page.locator('.sidebar > nav > button[data-view="chapitres"]')).toHaveClass(/active/);
 await expect(page.locator('#main')).not.toBeEmpty();
 await page.locator('.sidebar > nav > button[data-view="parametres"]').click();
 await expect(page.locator('.sidebar > nav > button[data-view="parametres"]')).toHaveClass(/active/);
 await expect(page.locator('#main')).not.toBeEmpty();
 await page.reload();
 await expect(page.locator('#main')).not.toBeEmpty();
 expect(errors).toEqual([]);
});
test('no horizontal overflow on the initial view',async({page})=>{
 await page.goto('./');
 await expect(page.locator('#main')).not.toBeEmpty();
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBe(true);
});
