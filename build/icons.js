const {chromium}=require('playwright');const fs=require('fs');
const ICON='<g fill="none" stroke="#fff" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"><rect x="14" y="40" width="72" height="44" rx="8"/><path d="M26 40V22h48v18"/><path d="M34 30h32"/><path d="M28 58h12M48 58h12M28 70h12M48 70h12"/><path d="M68 58h6v12h-6z"/></g>';
const svg=(bg,pad,rx)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100%" height="100%"><rect width="100" height="100" rx="${rx}" fill="${bg}"/><g transform="translate(${pad},${pad}) scale(${(100-2*pad)/100})">${ICON}</g></svg>`;
(async()=>{const b=await chromium.launch();const p=await b.newPage();
for(const [app,bg] of [['admin','#111A26'],['caisse','#2F5D8A'],['soiree','#1A2330']]){
 for(const [name,size,pad,rx] of [['192',192,8,0],['512',512,8,0],['maskable-512',512,20,0],['apple',180,8,0]]){
  await p.setViewportSize({width:size,height:size});
  await p.setContent(`<html><body style="margin:0;background:transparent">${svg(bg,pad,rx)}</body></html>`);
  fs.writeFileSync(`${__dirname}/../out/app/core/icons/${app}-${name}.png`,await p.screenshot({omitBackground:true}));
 }}
await b.close();})();
