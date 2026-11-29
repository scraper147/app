const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:1280,height:850}});const errs=[];
const W=pg=>pg.on('pageerror',e=>errs.push(e.message));
for (const [app,feat,caisse] of [['demo','remiseTicket','caisse'],['demo-soiree','boissons','soiree']]){
const B='http://localhost:8765/app/'+app+'/';
const p=await ctx.newPage();W(p);await p.goto(B+'admin/#parametres/securite');await p.waitForTimeout(1000);await p.click('[data-p="demoSeed"]');await p.click('[data-p="demoGo"]');await p.waitForTimeout(1500);await p.goto(B+'admin/#parametres/profils');await p.reload();await p.waitForTimeout(1200);
console.log(app,'sous-menus',await p.$$eval('.subnav button, nav button',e=>e.map(x=>x.textContent.trim()).filter(t=>/Fonction|Profils|Sécu|Appar/.test(t)).join(',')));
await p.click('[data-p="prfOn"]');await p.waitForTimeout(800);
// profil Bar sans la fonctionnalité, avec mot de passe
await p.click('[data-p="prfNew"]');await p.fill('#prfNom','Bar');await p.fill('#prfMdp','1234');await p.click('[data-p="prfFeat"][data-v="'+feat+'"]');await p.waitForTimeout(200);
console.log(' mdp gardé après clic',await p.$eval('#prfMdp',e=>e.value));
await p.click('[data-p="prfSave"]');await p.waitForTimeout(500);
await p.click('[data-p="prfNew"]');await p.fill('#prfNom','Bénévole');await p.click('[data-p="prfSave"]');await p.waitForTimeout(2500);
console.log(' liste',await p.$$eval('.featg h4',e=>e.map(x=>x.textContent).join(' | ')),'·',await p.$eval('#mod',e=>/Publié pour les caisses/.test(e.textContent)));
const c=await ctx.newPage();W(c);await c.goto(B+caisse+'/');await c.waitForTimeout(2500);
console.log(' écran profil',await c.$$eval('#caisse-profil [data-pf] b',e=>e.map(x=>x.textContent).join(' | ')).catch(()=>'AUCUN'));
await c.click('#caisse-profil [data-pf="bar"]');await c.fill('#caisse-profil input','0000');await c.click('#caisse-profil .go');await c.waitForTimeout(500);
console.log(' mauvais mdp',await c.$eval('#caisse-profil .err',e=>!e.hidden));
await c.fill('#caisse-profil input','1234');await c.click('#caisse-profil .go');await c.waitForTimeout(3000);
console.log(' après bon mdp : écran ?',!!(await c.$('#caisse-profil')),'profil',await c.evaluate(()=>profilNom()),'FEAT',await c.evaluate(f=>FEAT(f),feat));
if(caisse==='soiree'){console.log(' tuiles',await c.$$eval('[data-a="open"]',e=>e.map(x=>x.getAttribute('data-v')).join(',')));}
await c.reload();await c.waitForTimeout(2000);console.log(' rechargé : écran ?',!!(await c.$('#caisse-profil')),'(retenu)');
if(caisse==='caisse'){await c.click('[data-a="goSetup"]').catch(()=>{});await c.click('[data-a="pickPending"]').catch(()=>{});await c.click('[data-a="place"]').catch(()=>{});await c.click('[data-a="saveSetup"]').catch(()=>{});await c.click('[data-a="openPos"]').catch(()=>{});await c.waitForTimeout(600);await c.click('[data-a="close"]').catch(()=>{});console.log(' bouton Remise ticket présent ?',!!(await c.$('[data-a="ticketDisc"]')));}
if(caisse==='caisse')await c.click('[data-a="toggleMenu"]').catch(()=>{});await c.waitForTimeout(300);
await c.click('[data-a="profilChange"]',{timeout:4000}).catch(e=>console.log(' menu ?',e.message.slice(0,50)));await c.waitForTimeout(400);
console.log(' changer de profil → écran',!!(await c.$('#caisse-profil')));
await c.click('#caisse-profil [data-pf="benevole"]');await c.waitForTimeout(2500);console.log(' Bénévole',await c.evaluate(()=>profilNom()),await c.evaluate(f=>FEAT(f),feat));
await p.close();await c.close();}
console.log(errs.join('\n')||'no errors');await b.close();})();
