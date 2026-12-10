import assert from 'node:assert/strict';
import {readFile,readdir} from 'node:fs/promises';
import path from 'node:path';
import {load} from 'cheerio';
import {localeInfo} from '../src/lib/locales.mjs';
const root=path.resolve('dist');
const ads=(await readFile(path.join(root,'ads.txt'),'utf8')).trim();
const record=ads.match(/^google\.com,\s*(pub-\d+),\s*DIRECT,\s*f08c47fec0942fa0$/);
assert(record,'ads.txt doit contenir le compte Google DIRECT attendu');
const account='ca-'+record[1];
let total=0;
async function checkPages(folder){
 for(const entry of await readdir(folder,{withFileTypes:true})){
  const file=path.join(folder,entry.name);
  if(entry.isDirectory())await checkPages(file);
  else if(entry.name.endsWith('.html')){
   const $=load(await readFile(file,'utf8'));
   assert.equal($('meta[name="google-adsense-account"]').attr('content'),account,file);
   assert($('.privacy-links a[href*="confidentialite"]').length>=2,file+' choix de confidentialité manquants');
   assert($('.privacy-links a[href$="/contact/"]').length===1,file+' contact manquant');
   if(/(?:confidentialite|contact|editeur|404)(?:[\\/]|\.html)/.test(file))assert.equal($('script[src*="adsbygoogle"]').length,0,'Pas de diffusion publicitaire sur les pages utilitaires');
   total++;
  }
 }
}
await checkPages(root);
for(const {prefix} of Object.values(localeInfo)){
 const privacy=load(await readFile(path.join(root,prefix,'confidentialite/index.html'),'utf8'));
 const editor=load(await readFile(path.join(root,prefix,'editeur/index.html'),'utf8'));
 const contact=load(await readFile(path.join(root,prefix,'contact/index.html'),'utf8'));
 for(const $ of [privacy,contact,editor]){
  assert($('main').text().includes('Neuryza Limited'),prefix+' éditeur manquant');
  assert($('main a[href="mailto:support@inskillacademy.com"]').length>0,prefix+' adresse de contact manquante');
 }
 assert(privacy('main a[href*="policies.google.com/technologies/partner-sites"]').length>0);
 assert(privacy('main a[href="https://myadcenter.google.com/"]').length>0);
 assert(privacy('main a[href="https://optout.aboutads.info/"]').length>0);
 assert(privacy('#choix').length===1);
 assert(privacy('main').text().includes('inskill-motion'));
 assert(privacy('[data-consent-reopen]').attr('hidden')!==undefined,'La commande CMP attend le chargement réel du service Google');
}
console.log(`${total} pages : compte AdSense, ads.txt, éditeur, contact, confidentialité et choix vérifiés dans neuf langues.`);
