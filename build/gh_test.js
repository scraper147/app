const {chromium}=require('playwright');const fs=require('fs'),path=require('path'),crypto=require('crypto');
const OUT=require('path').resolve(__dirname,'../out')+'/';const STORE={'scraper147/app':{},'ami/donnees':{}};const TOK={'scraper147/app':'tok-sa','ami/donnees':'tok-ami'};
(function walk(d,rel){fs.readdirSync(d).forEach(n=>{const f=d+'/'+n,r=rel?rel+'/'+n:n;if(fs.statSync(f).isDirectory())walk(f,r);else STORE['scraper147/app'][r]=fs.readFileSync(f);});})(OUT+'app/demo','demo');
function sha(buf){return crypto.createHash('sha1').update(Buffer.concat([Buffer.from('blob '+buf.length+'\0'),buf])).digest('hex');}
let puts=0;const HIST={};
async function handler(route){const req=route.request();const u=new URL(req.url());const m=/^\/repos\/([^/]+\/[^/]+)(?:\/(.*))?$/.exec(u.pathname);
 const j=(st,o)=>route.fulfill({status:st,contentType:'application/json',body:JSON.stringify(o)});
 if(!m||!STORE[m[1]])return j(404,{message:'Not Found'});const repo=m[1],st=STORE[repo];
 if((req.headers()['authorization']||'')!=='Bearer '+TOK[repo]){if(process.env.DBG)console.log('401',req.url(),req.headers()['authorization']);return j(401,{message:'Bad credentials'});}if(0)return j(401,{message:'Bad credentials'});
 const rest=m[2]||'';if(!rest)return j(200,{full_name:repo,private:true,permissions:{push:true}});
 if(rest.startsWith('commits')){const pth=u.searchParams.get('path');return j(200,(HIST[repo+':'+pth]||[]).map(h=>({sha:h.sha,commit:{committer:{date:h.date}}})));}
 if(rest.startsWith('contents')&&u.searchParams.get('ref')){const fp=decodeURIComponent(rest.slice(9));const h=(HIST[repo+':'+fp]||[]).find(x=>x.sha===u.searchParams.get('ref'));return h?j(200,{sha:sha(h.buf),content:h.buf.toString('base64'),encoding:'base64'}):j(404,{});}
 if(rest.startsWith('contents')){const fp=decodeURIComponent(rest.slice(9));const meth=req.method();
  if(meth==='GET'){if(st[fp]){if(/raw/.test(req.headers()['accept']||''))return route.fulfill({status:200,contentType:'application/vnd.github.raw',body:st[fp]});return j(200,{type:'file',name:path.basename(fp),path:fp,sha:sha(st[fp]),size:st[fp].length,encoding:'base64',content:st[fp].toString('base64')});}
   const seen={},list=[];Object.keys(st).forEach(k=>{if(fp&&!k.startsWith(fp+'/'))return;const r=fp?k.slice(fp.length+1):k,parts=r.split('/'),n=parts[0],full=(fp?fp+'/':'')+n;if(seen[n])return;seen[n]=1;list.push(parts.length>1?{type:'dir',name:n,path:full,sha:'d'}:{type:'file',name:n,path:full,sha:sha(st[full])});});
   return list.length?j(200,list):j(404,{message:'Not Found'});}
  const body=JSON.parse(req.postData()||'{}');
  if(meth==='PUT'){if(st[fp]&&body.sha!==sha(st[fp]))return j(409,{message:'conflict'});if(!st[fp]&&body.sha)return j(422,{message:'sha'});st[fp]=Buffer.from(body.content,'base64');puts++;(HIST[repo+':'+fp]=HIST[repo+':'+fp]||[]).unshift({sha:'c'+puts+Math.random().toString(16).slice(2,8),buf:st[fp],date:new Date().toISOString()});
   if(repo==='scraper147/app'){const dst=OUT+'app/'+fp;fs.mkdirSync(path.dirname(dst),{recursive:true});fs.writeFileSync(dst,st[fp]);}
   return j(200,{content:{path:fp,sha:sha(st[fp])}});}
  if(meth==='DELETE'){if(!st[fp])return j(404,{});if(body.sha!==sha(st[fp]))return j(409,{});delete st[fp];if(repo==='scraper147/app')fs.rmSync(OUT+'app/'+fp,{force:true});return j(200,{});}}
 if(rest.startsWith('git/trees')){const ks=Object.keys(st);if(!ks.length)return j(409,{message:'Git Repository is empty.'});return j(200,{sha:'x',truncated:false,tree:ks.map(k=>({path:k,type:'blob',sha:sha(st[k]),size:st[k].length}))});}
 if(rest.startsWith('git/blobs/')){const s=rest.slice(10);const k=Object.keys(st).find(k=>sha(st[k])===s);return k?j(200,{sha:s,encoding:'base64',content:st[k].toString('base64')}):j(404,{});}
 return j(404,{message:'nf'});}
(async()=>{fs.rmSync(OUT+'app/jardin',{recursive:true,force:true});fs.rmSync(OUT+'app/jardin-de-marie-srl',{recursive:true,force:true});fs.rmSync(OUT+'app/client',{recursive:true,force:true});fs.rmSync(OUT+'app/marie',{recursive:true,force:true});
const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:1280,height:900}});await ctx.route('https://api.github.com/**',handler);
const errs=[];const watch=(pg,n)=>pg.on('pageerror',e=>errs.push(n+' '+e.message));
const B='http://localhost:8765/app/';
// 1. clé de l'ami
const k=await ctx.newPage();watch(k,'CLE');await k.goto(B+'cle.html');
await k.fill('#depot','ami/donnees');await k.fill('#tok','tok-ami');await k.click('#test');await k.waitForTimeout(500);console.log('test',await k.$eval('#tmsg',e=>e.textContent));
await k.fill('#p1','cheval bleu porte lampe nuage');await k.fill('#p2','cheval bleu porte lampe nuage');await k.click('#go');await k.waitForFunction(()=>document.getElementById('cle').value.length>20,null,{timeout:20000});
const cle=await k.$eval('#cle',e=>e.value);console.log('cle ok',cle.slice(0,30));
// 2. superAdmin
const s=await ctx.newPage();watch(s,'SA');await s.goto(B+'superadmin/');
await s.fill('#st','tok-sa');await s.fill('#p1','ma phrase super admin longue');await s.fill('#p2','ma phrase super admin longue');await s.click('[data-a="setup"]');
await s.waitForSelector('.card',{timeout:20000});console.log('amis',await s.$$eval('.card h3',e=>e.map(x=>x.textContent).join(',')));
await s.click('[data-a="new"]');await s.fill('[data-f="id"]','jardin');await s.fill('[data-f="nom"]','Jardin de Marie');await s.selectOption('[data-f="donnees"]','github');await s.fill('[data-f="cle"]',cle);
await s.click('[data-a="create"]');await s.waitForFunction(()=>document.querySelectorAll('.card').length===2,null,{timeout:20000});
console.log('après création',await s.$$eval('.card h3',e=>e.map(x=>x.textContent).join(',')),'puts',puts,'fichiers',fs.readdirSync(OUT+'app/jardin').join(','));
// clients
await s.click('[data-a="tab"][data-v="clients"]');await s.click('[data-a="cnew"]');await s.fill('[data-cf="nom"]','Jardin de Marie SRL');await s.fill('[data-cf="email"]','marie@exemple.be');await s.click('[data-a="csave"]');
await s.waitForFunction(()=>document.querySelectorAll('.card').length===1,null,{timeout:20000});
const cf=STORE['scraper147/app']['superadmin/clients.json'].toString();console.log('clients.json chiffré',!/Marie/.test(cf),cf.length);
await s.click('[data-a="cnewApp"]');await s.waitForTimeout(300);console.log('form client présélectionné',await s.$eval('[data-f="client"]',e=>e.selectedOptions[0].textContent));await s.click('[data-a="cancel"]');
await s.click('[data-a="edit"][data-v="jardin"]');await s.selectOption('[data-f="client"]',{label:'Jardin de Marie SRL'});await s.click('[data-a="update"]');await s.waitForTimeout(4000);
let APP='jardin-de-marie-srl/jardin/';console.log('après liaison',await s.$$eval('.card',e=>e.map(x=>x.textContent.replace(/\s+/g,' ').slice(0,90)).join(' || ')),'soiree?',fs.existsSync(OUT+'app/'+APP+'soiree/index.html'),'ancien dossier retiré',!fs.existsSync(OUT+'app/jardin/client.js'));
// session rechargée : clients toujours lisibles
await s.reload();await s.waitForSelector('.card',{timeout:20000});await s.click('[data-a="tab"][data-v="clients"]');const pg=STORE['scraper147/app']['jardin-de-marie-srl/index.html'];console.log('page client',!!pg,pg&&/\.\/jardin\/caisse\//.test(pg.toString()),pg&&/marie@/.test(pg.toString())?'FUITE e-mail':'sans coordonnées');
const cp=await ctx.newPage();await cp.goto(B+'jardin-de-marie-srl/');console.log('page en ligne',await cp.title(),await cp.$$eval('.app a',e=>e.map(x=>x.textContent).join(',')));await cp.click('.app a.b >> text=Admin');await cp.waitForTimeout(800);console.log('lien →',cp.url());await cp.close();
console.log('clients après rechargement',await s.$$eval('.card h3',e=>e.map(x=>x.textContent).join(',')));await s.click('[data-a="tab"][data-v="apps"]');
// changement d'adresse du client : ses apps sont déplacées
await s.click('[data-a="tab"][data-v="clients"]');await s.click('[data-a="cedit"]');await s.fill('[data-cf="page"]','marie');await s.click('[data-a="csave"]');
await s.waitForFunction(()=>/Sa page : marie/.test(document.body.textContent),null,{timeout:30000});
console.log('renommage',fs.existsSync(OUT+'app/marie/jardin/client.js'),fs.existsSync(OUT+'app/marie/index.html'),!fs.existsSync(OUT+'app/jardin-de-marie-srl/jardin/client.js'),!fs.existsSync(OUT+'app/jardin-de-marie-srl/index.html'));
APP='marie/jardin/';await s.click('[data-a="tab"][data-v="apps"]');await s.waitForTimeout(1500);
delete STORE['scraper147/app']['marie/index.html'];fs.rmSync(OUT+'app/marie/index.html',{force:true});await s.reload();await s.waitForSelector('.card',{timeout:20000});await s.waitForTimeout(3000);
console.log('page manquante recréée au chargement',!!STORE['scraper147/app']['marie/index.html']);
// resync = rien à changer
await s.click('[data-a="sync"]');await s.waitForTimeout(1500);console.log('sync',await s.$eval('main',e=>e.textContent.match(/(Tous les dossiers sont à jour|\d+ fichier\(s\) remis à jour)/)?.[0]));
// logo du client
const png=require('path').join(require('os').tmpdir(),'logo.png');if(!fs.existsSync(png)){fs.writeFileSync(png,Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAIAAAACCAYAAABytg0kAAAAEklEQVR4nGP4z8DwHwQZYAwAj+cH+XY6ZtUAAAAASUVORK5CYII=','base64'));}
await s.click('[data-a="tab"][data-v="clients"]');await s.click('[data-a="cedit"]');await s.setInputFiles('#clogo',png);await s.waitForSelector('[data-a="clogoDel"]');await s.click('[data-a="csave"]');
await s.waitForFunction(()=>/enregistré/.test(document.body.textContent),null,{timeout:30000});await s.waitForTimeout(1500);
console.log('logo client.js',/logoClient/.test(STORE['scraper147/app']['marie/jardin/client.js']||''),'page',/<img src="data:image\/png/.test(STORE['scraper147/app']['marie/index.html']||''),'icône page',/rel="icon" href="data:image/.test(STORE['scraper147/app']['marie/index.html']||''));
// liste des clients écrasée par un dépôt (fichier d'une autre phrase de passe) puis récupérée depuis l'historique
STORE['scraper147/app']['superadmin/clients.json']=Buffer.from(JSON.stringify({format:'caisse/clients',iv:'AAAAAAAAAAAAAAAA',data:'AAAAAAAAAAAAAAAAAAAAAAAA'}));
await s.reload();await s.waitForSelector('.card',{timeout:20000});await s.click('[data-a="tab"][data-v="clients"]');console.log('illisible',/illisible/.test(await s.$eval('main',e=>e.textContent)));
await s.click('[data-a="chist"]');await s.waitForSelector('[data-a="chistGo"]',{timeout:20000});await s.waitForTimeout(5000);await s.click('[data-a="chistGo"]');
await s.waitForFunction(()=>/récupéré/.test(document.body.textContent),null,{timeout:20000});console.log('récupéré',await s.$$eval('.card h3',e=>e.map(x=>x.textContent).join(',')));
// 3. Admin de l'ami : déverrouillage
const a=await ctx.newPage();watch(a,'ADMIN');await a.goto(B+APP+'admin/#parametres/securite');await a.waitForSelector('#caisse-unlock input');
await a.fill('#caisse-unlock input','mauvaise phrase de passe longue');await a.click('#caisse-unlock button');await a.waitForTimeout(3000);console.log('erreur',await a.$eval('#caisse-unlock .err',e=>e.textContent));
await a.fill('#caisse-unlock input','Cheval  bleu porte lampe nuage');await a.click('#caisse-unlock button');await a.waitForTimeout(5000);console.log('err2',await a.$eval('#caisse-unlock .err',e=>e.textContent).catch(()=>'(pas d’écran)'),await a.evaluate(()=>localStorage.getItem(KP+'acces')));
console.log('dbg',await a.evaluate(()=>caisseDecrypt(CLIENT.cle,'cheval bleu porte lampe nuage').then(x=>JSON.stringify(x)).catch(e=>'E '+e)));console.log('déverrouillé',!(await a.$('#caisse-unlock')),'section',await a.$$eval('main h3',e=>e.map(x=>x.textContent).join(' | ')),await a.$eval('main',e=>e.textContent.match(/Dépôt : [^ ]+/)?.[0]));
console.log('admin onglet logo',await a.evaluate(()=>/^data:image/.test(document.querySelector('link[rel=icon]').href)),'en-tête',await a.evaluate(()=>[...document.images].some(i=>/^data:image\/png/.test(i.src)&&i.src===CLIENT.logoClient)));
// apparence + fonctionnalités + catalogue
await a.goto(B+APP+'admin/#parametres/apparence');await a.waitForTimeout(800);await a.fill('[data-ap="nom"]','Jardin de Marie');await a.waitForTimeout(2500);
await a.goto(B+APP+'admin/#sapin/catalogue');await a.waitForTimeout(1500);
await a.click('[data-c="catAdd"]');await a.fill('[data-cf="c.nom"]','Plantes');await a.click('[data-c="pAdd"]');await a.fill('[data-cf="p.libelle"]','Basilic');await a.fill('[data-cf="p.prix"]','3.5');await a.waitForTimeout(300);
await a.click('[data-c="askPublish"]');await a.waitForTimeout(300);await a.click('[data-c="publish"]');await a.waitForTimeout(2000);
console.log('dépôt ami',Object.keys(STORE['ami/donnees']).join(', '));
await a.goto(B+APP+'admin/#parametres/fonctionnalites');await a.reload();await a.waitForTimeout(1500);await a.click('[data-p="feat"][data-v="raccourci"]');await a.waitForTimeout(2500);console.log('raccourci : articles',await a.$$eval('#featRac option',e=>e.map(x=>x.textContent).join(',')));await a.click('[data-p="feat"][data-v="raccourci"]');await a.waitForTimeout(1500);
// 4. caisse de l'ami (même appareil : accès partagé par l'ami)
const c=await ctx.newPage();watch(c,'CAISSE');await c.goto(B+APP+'caisse/');await c.waitForTimeout(2500);
console.log('caisse',await c.title(),'unlock?',!!(await c.$('#caisse-unlock')));
await c.click('[data-a="goSetup"]');await c.click('[data-a="pickPending"]');await c.click('[data-a="saveSetup"]');await c.click('[data-a="openPos"]');await c.waitForTimeout(600);await c.click('[data-a="close"]').catch(()=>{});
await c.click('[data-a="add"]');await c.click('[data-a="openPay"]');await c.click('[data-a="mode"][data-v="cash"]');await c.click('[data-a="exact"]');await c.click('[data-a="validate"]');await c.waitForTimeout(500);
await c.click('.overlay [data-a="close"], .overlay [data-a="ticketNo"]').catch(()=>{});await c.click('[data-a="toggleMenu"]');await c.click('[data-a="ghSend"]');await c.waitForTimeout(2500);
console.log('ventes',Object.keys(STORE['ami/donnees']).filter(x=>x.startsWith('ventes/')).join(', '));
await a.goto(B+APP+'admin/#sapin/hist');await a.reload();await a.waitForTimeout(2500);console.log('hist',await a.$eval('main',e=>e.textContent.replace(/\s+/g,' ').slice(0,200)));
// clés séparées
console.log('clés demo/jardin',await a.evaluate(()=>Object.keys(localStorage).filter(k=>k.startsWith('caisse:jardin:')).length+' / '+Object.keys(localStorage).filter(k=>k.startsWith('caisse:demo:')).length));
// type caisse complexe (soirée) : soiree/ + admin/, plus de caisse/
await s.click('[data-a="tab"][data-v="apps"]');await s.click('[data-a="edit"][data-v="jardin"]');await s.check('input[data-f="type"][value="soiree"]');console.log('avertissement type',await s.$eval('main',e=>/Changer le type/.test(e.textContent)));await s.click('[data-a="update"]');await s.waitForTimeout(4000);
console.log('soirée : soiree/',fs.existsSync(OUT+'app/'+APP+'soiree/index.html'),'caisse/ retiré',!fs.existsSync(OUT+'app/'+APP+'caisse/index.html'),'page client',/\.\/jardin\/soiree\//.test(STORE['scraper147/app']['marie/index.html'].toString())&&!/\.\/jardin\/caisse\//.test(STORE['scraper147/app']['marie/index.html'].toString()));
// Caisse Soirée en mode GitHub : catalogue de la soirée publié par l'Admin, vente d'une entrée envoyée dans ventes/soiree/
const sb=await ctx.newPage();watch(sb,'SOIREE0');await sb.goto(B+APP+'soiree/');await sb.waitForTimeout(3000);console.log('soirée sans catalogue publié :',await sb.$eval('.catblock',e=>e.textContent.slice(0,90)).catch(()=>'PAS BLOQUÉE'));await sb.click('[data-a="open"][data-v="entrees"]',{force:true}).catch(()=>{});await sb.waitForTimeout(400);console.log('toujours sur l’accueil après clic',!!(await sb.$('.ctiles')));
await a.goto(B+APP+'admin/#chloro/catalogue');await a.reload();await a.waitForTimeout(2500);await a.click('[data-c="askPublish"]').catch(()=>{});await a.waitForTimeout(300);await a.click('[data-c="publish"]').catch(e=>console.log('publish soirée ?',e.message.slice(0,50)));await a.waitForTimeout(2000);
console.log('catalogue soirée publié',!!STORE['ami/donnees']['soiree/catalogue.json']);
await sb.click('[data-a="catRetry"]');await sb.waitForTimeout(2500);console.log('après publication + Réessayer : bloquée ?',!!(await sb.$('.catblock')));await sb.close();
const so=await ctx.newPage();watch(so,'SOIREE');await so.goto(B+APP+'soiree/');await so.waitForTimeout(3000);console.log('soirée unlock?',!!(await so.$('#caisse-unlock')),'catalogue',await so.$eval('.homelinks',e=>e.textContent.replace(/\s+/g,' ').slice(0,80)));
await so.click('[data-a="open"][data-v="entrees"]');await so.click('[data-a="addE"]');await so.click('[data-a="openPay"]');await so.click('[data-a="mode"][data-v="cash"]').catch(()=>{});await so.click('[data-a="exact"]').catch(()=>{});await so.click('[data-a="validate"]');await so.waitForTimeout(800);await so.click('[data-a="close"]').catch(()=>{});
await so.click('[data-a="toggleMenu"]').catch(()=>{});await so.click('[data-a="ghSend"]').catch(()=>{});await so.waitForTimeout(3000);
console.log('ventes soirée',Object.keys(STORE['ami/donnees']).filter(x=>x.startsWith('ventes/soiree/')).join(', ')||'AUCUNE');
// Profils en mode GitHub (app soirée) : profil « Bar » sans Boissons, choisi au lancement de la Caisse Soirée
await a.goto(B+APP+'admin/#parametres/profils');await a.reload();await a.waitForTimeout(1500);await a.click('[data-p="prfOn"]');await a.waitForTimeout(500);
await a.click('[data-p="prfNew"]');await a.fill('#prfNom','Bar');await a.click('[data-p="prfFeat"][data-v="boissons"]');await a.click('[data-p="prfSave"]');await a.waitForTimeout(3500);
console.log('config.json profils',JSON.parse(STORE['ami/donnees']['caisse/config.json'].toString()).profils.map(x=>x.nom).join(','));
await so.reload();await so.waitForTimeout(3500);console.log('soirée : écran profil',await so.$$eval('#caisse-profil [data-pf] b',e=>e.map(x=>x.textContent).join(' | ')).catch(()=>'AUCUN'));
await so.click('#caisse-profil [data-pf="bar"]');await so.waitForTimeout(3500);console.log('profil Bar : tuiles',await so.$$eval('[data-a="open"]',e=>e.map(x=>x.getAttribute('data-v')).join(',')));
// 5. verrouiller
await a.goto(B+APP+'admin/#parametres/securite');await a.waitForTimeout(500);await a.click('[data-p="caisseLock"]');await a.waitForTimeout(1500);console.log('reverrouillé',!!(await a.$('#caisse-unlock')));
// 6. supprimer l'ami
await s.click('[data-a="tab"][data-v="apps"]');await s.click('[data-a="del"][data-v="jardin"]');await s.click('[data-a="delGo"]');await s.waitForFunction(()=>document.querySelectorAll('.card').length===1,null,{timeout:20000});console.log('supprimé',fs.existsSync(OUT+'app/'+APP+'client.js'),'page sans l’app',!/\.\/jardin\/caisse\//.test(STORE['scraper147/app']['marie/index.html'].toString()));
console.log(errs.join('\n')||'no errors');await b.close();})();
