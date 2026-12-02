import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
const js=readFileSync('clinic.js','utf8');
const css=readFileSync('clinic.css','utf8');
const modules=JSON.parse(js.match(/const modules=(\[[^\n]+\]);/)[1]);
assert.equal(new Set(modules).size,modules.length);
for(const m of modules)assert.ok(js.includes('page==="'+m+'"'), 'Missing route: '+m);
for(const file of ['index.html','demo.html']){
 const html=readFileSync(file,'utf8');
 for(const id of ['nav','view','title','message','menu','reset','logout','sessionInfo'])assert.ok(html.includes('id="'+id+'"'),file+': missing '+id);
 assert.ok(html.includes('src="clinic.js"'));
 assert.ok(html.includes('href="clinic.css"'));
}
for(const marker of ['e.patient!==d.patient','x.source===r.id','+d.amount>balance(b)','PBKDF2','roleModules','permissionOverrides','profile-tabs','data-module','status-pill'])assert.ok(js.includes(marker),'Missing source guard: '+marker);
for(const marker of ['@media(max-width:800px)','@media print','.nav-group','.status-pill','[hidden]'])assert.ok(css.includes(marker),'Missing layout rule: '+marker);
console.log('Static source checks passed for '+modules.length+' modules. Browser behavior is not covered.');
