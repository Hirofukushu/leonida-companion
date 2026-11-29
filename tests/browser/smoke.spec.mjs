import {test,expect} from '@playwright/test';
test('startup, navigation and reload preserve a working interface',async({page})=>{
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.goto('./');
 await expect(page.locator('#main')).not.toBeEmpty();
 await expect(page.locator('#app-version')).toHaveText('v1.0.0-rc.1');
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

test('hint levels reveal progressively and detailed sources require consent',async({page})=>{
 await page.goto('./');
 await page.locator('.sidebar > nav > button[data-view="chapitres"]').click();
 await page.locator('#main details.route-protected summary').click();
 page.once('dialog',d=>d.accept());
 await page.locator('#main .mission-picker button[data-mission]').first().click();
 const objective=page.locator('#main .mission-detail .objective').first();
 await expect(objective.locator('.detail-block')).toHaveCount(0);
 await expect(objective.locator('[data-deep]')).toHaveCount(0);
 await objective.locator('[data-hint]').click();
 await expect(objective.locator('[data-deep]')).toBeVisible();
 await expect(objective.locator('.detail-block')).toHaveCount(0);
 page.once('dialog',d=>d.dismiss());
 await objective.locator('[data-deep]').click();
 await expect(objective.locator('.detail-block')).toHaveCount(0);
 page.once('dialog',d=>d.accept());
 await objective.locator('[data-deep]').click();
 await expect(objective.locator('.detail-block')).toBeVisible();
 await objective.locator('[data-hide]').click();
 await expect(objective.locator('.detail-block')).toHaveCount(0);
 await expect(objective.locator('[data-hint]')).toBeVisible();
});

test('all main and secondary views render without runtime errors or page overflow',async({page})=>{
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.goto('./');
 const nav=view=>page.locator('.sidebar > nav > button[data-view="'+view+'"]');
 const verify=async()=>{await expect(page.locator('#main')).not.toBeEmpty();expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBe(true);};
 for(const view of ['accueil','chapitres','duo','alertes','journal','parametres']){await nav(view).click();await verify();}
 await nav('chapitres').click();
 for(const view of ['urgents','uniques','exploration','recherche']){await page.locator('.adventure-tools [data-view="'+view+'"]').click();await verify();}
 await nav('duo').click();
 for(const view of ['profils','couple','finances']){await page.locator('.duo-tabs [data-view="'+view+'"]').click();await verify();}
 expect(errors).toEqual([]);
});

test('contextual advice stays behind the hint reveal and future chapters stay hidden',async({page})=>{
 await page.goto('./');
 await page.evaluate(()=>{const k='leonida-companion-state-v1';const s=JSON.parse(localStorage.getItem(k)||'{}');s.chapter='1';s.progressChapter='1';s.currentMission={'1':'route-earth'};localStorage.setItem(k,JSON.stringify(s));});
 await page.reload();
 await page.locator('.sidebar > nav > button[data-view="chapitres"]').click();
 await page.locator('.adventure-tools [data-view="recherche"]').click();
 await page.locator('#searchBox').fill('');
 await expect(page.locator('.contextual-guidance')).toHaveCount(0);
 await page.locator('#searchBox').fill('Earth');
 const objective=page.locator('.objective').filter({has:page.locator('[data-task="route-earth"]')});
 await expect(objective).toHaveCount(1);
 await expect(objective.locator('.contextual-guidance')).toHaveCount(0);
 await objective.locator('[data-hint]').click();
 await expect(objective.locator('.contextual-guidance')).toContainText('non létales');
 await objective.locator('[data-hide]').click();
 await expect(objective.locator('.contextual-guidance')).toHaveCount(0);
 await page.locator('#searchBox').fill('Felipe');
 await expect(page.locator('[data-task="c4-felipe-choice"]')).toHaveCount(0);
});

test('passive companion supports two-step progression without exposing future missions',async({page})=>{
 await page.goto('./');
 await page.evaluate(()=>{const k='leonida-companion-state-v1';const s=JSON.parse(localStorage.getItem(k)||'{}');s.chapter='1';s.progressChapter='1';s.currentMission={'1':'route-gear-up'};s.checked={};localStorage.setItem(k,JSON.stringify(s));});
 await page.reload();
 await page.locator('[data-dashboard-resume]').click();
 await expect(page.locator('.mission-briefing')).toBeVisible();
 await page.locator('[data-passive-toggle]').click();
 const panel=page.locator('.passive-panel');
 await expect(panel).toBeVisible();
 await expect(page.locator('.mission-detail')).toHaveCount(0);
 await expect(panel.locator('[data-passive-finish]')).toHaveText('Mission terminée');
 await panel.locator('[data-passive-finish]').click();
 await expect(panel.locator('[data-passive-finish]')).toHaveText('Passer à la suite');
 expect(await page.evaluate(()=>JSON.parse(localStorage.getItem('leonida-companion-state-v1')).checked['route-gear-up'])).toBe(true);
 page.on('dialog',d=>d.accept());
 await panel.locator('[data-passive-finish]').click();
 expect(await page.evaluate(()=>JSON.parse(localStorage.getItem('leonida-companion-state-v1')).currentMission['1'])).toBe('route-lab-fees');
 await expect(panel).toBeVisible();
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBe(true);
 await panel.locator('[data-passive-toggle]').click();
 await expect(page.locator('.mission-detail')).toBeVisible();
 await page.reload();
 await expect(page.locator('.passive-panel')).toHaveCount(0);
});

test('stage recommendations respect after-mission gating and retain expiring opportunities',async({page})=>{
 await page.goto('./');
 const seed=async(done)=>{await page.evaluate(done=>{const k='leonida-companion-state-v1';const s=JSON.parse(localStorage.getItem(k)||'{}');s.chapter='1';s.progressChapter='1';s.currentMission={'1':'route-recalibration'};s.checked=done?{'route-recalibration':true}:{};localStorage.setItem(k,JSON.stringify(s));},done);await page.reload();await page.locator('[data-dashboard-resume]').click();};
 await seed(false);
 await expect(page.locator('.mission-briefing')).not.toContainText('Vérifier la réserve du domicile');
 await seed(true);
 await expect(page.locator('.mission-briefing')).toContainText('Vérifier la réserve du domicile');
 await page.locator('[data-passive-toggle]').click();
 await expect(page.locator('.passive-panel')).toContainText('Vérifier la réserve du domicile');
 await expect(page.locator('.passive-panel [data-task]')).toHaveCount(0);
});

test('direct companion launch and reversible mission completion',async({page})=>{
 await page.addInitScript(()=>Object.defineProperty(navigator,'wakeLock',{configurable:true,value:undefined}));
 await page.goto('./');
 await page.evaluate(()=>{const k='leonida-companion-state-v1';const s=JSON.parse(localStorage.getItem(k)||'{}');s.chapter='1';s.progressChapter='1';s.currentMission={'1':'route-gear-up'};s.checked={};localStorage.setItem(k,JSON.stringify(s));});
 await page.reload();
 await page.locator('[data-passive-start]').click();
 await expect(page.locator('[data-lock-status]')).toContainText('non disponible');
 await page.locator('[data-passive-finish]').click();
 await page.locator('[data-passive-undo]').click();
 await expect(page.locator('[data-passive-finish]')).toHaveText('Mission terminée');
 expect(await page.evaluate(()=>!!JSON.parse(localStorage.getItem('leonida-companion-state-v1')).checked['route-gear-up'])).toBe(false);
});
