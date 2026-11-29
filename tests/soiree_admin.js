const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:1280,height:900}});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push('A '+e.message));
const B='http://localhost:8765/app/demo-soiree/';
await p.goto(B+'admin/');await p.waitForTimeout(1500);
console.log('modules',await p.$$eval('.mod h3',e=>e.map(x=>x.textContent).join(' | ')));
console.log('hero',await p.$eval('.home-hero h2',e=>e.textContent),'apps',await p.$eval('main, #mod',e=>/Caisse Soirée/.test(e.textContent)&&!/App de vente/.test(e.textContent)));
await p.goto(B+'admin/#parametres/apparence');await p.waitForTimeout(800);
console.log('param subs',await p.$$eval('.subnav button, .subs button, nav button',e=>e.map(x=>x.textContent.trim()).filter(Boolean).join(' | ')));
console.log('catégories?',await p.$$eval('.aph',e=>e.map(x=>x.textContent).join(',')));
await p.goto(B+'admin/#parametres/securite');await p.waitForTimeout(600);console.log('sécu',await p.$$eval('main h3',e=>e.map(x=>x.textContent).join(' | ')));
await p.click('[data-p="demoSeed"]');await p.click('[data-p="demoGo"]');await p.waitForTimeout(2000);
for (const s of ['catalogue','stock','bilan']){await p.goto(B+'admin/#chloro/'+s);await p.waitForTimeout(1500);console.log(s,(await p.$eval('#mod',e=>e.textContent.replace(/\s+/g,' '))).slice(0,160));}
const ix=await ctx.newPage();await ix.goto(B);console.log('accueil app',await ix.$$eval('.row a b',e=>e.map(x=>x.textContent).join(',')));
const s=await ctx.newPage();s.on('pageerror',e=>errs.push('S '+e.message));await s.goto(B+'soiree/');await s.waitForTimeout(2000);console.log('soirée',(await s.$eval('body',e=>e.textContent.replace(/\s+/g,' '))).slice(0,160));
console.log(errs.join('\n')||'no errors');await b.close();})();
