const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:8765/app/demo/admin/');await p.waitForTimeout(1200);console.log('simple modules',await p.$$eval('.mod h3',e=>e.map(x=>x.textContent).join(' | ')));
await p.goto('http://localhost:8765/app/demo/admin/#parametres/fonctionnalites');await p.waitForTimeout(800);console.log('soiree option?',await p.$eval('#mod',e=>/Soirée à tickets/.test(e.textContent)));
await p.goto('http://localhost:8765/app/demo/');console.log('accueil',await p.$$eval('.row a b',e=>e.map(x=>x.textContent).join(',')));
console.log(errs.join('\n')||'no errors');await b.close();})();
