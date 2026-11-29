import {test,expect} from '@playwright/test';
test('startup, navigation and reload preserve a working interface',async({page})=>{
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.goto('./');
 await expect(page.locator('#main')).not.toBeEmpty();
 await expect(page.locator('#app-version')).toHaveText('v0.5.6');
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

test('protected mission requires consent and permission expires on reload',async({page})=>{
 await page.goto('./');
 const chapters=page.locator('.sidebar > nav > button[data-view="chapitres"]');
 await chapters.click();
 const protectedList=page.locator('#main details.route-protected');
 await expect(protectedList).toBeVisible();
 await protectedList.locator('summary').click();
 const mission=protectedList.locator('button[data-mission]').first();
 await expect(mission).toContainText('Mission masquée');
 page.once('dialog',d=>d.dismiss());
 await mission.click();
 await expect(page.locator('#main .mission-detail')).toHaveCount(0);
 await expect(mission).toContainText('Mission masquée');
 page.once('dialog',d=>d.accept());
 await mission.click();
 await expect(page.locator('#main .mission-detail')).toBeVisible();
 await page.reload();await chapters.click();
 await expect(page.locator('#main .mission-detail')).toHaveCount(0);
 await expect(protectedList).toBeVisible();
 await protectedList.locator('summary').click();
 await expect(mission).toContainText('Mission masquée');
});
