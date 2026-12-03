import { readFileSync, existsSync, statSync } from 'node:fs';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
const html = readFileSync('dist/index.html','utf8');
const head = html.match(/<head\b[^>]*>([\s\S]*?)<\/head>/i)?.[1];
assert(head,'Falta el head compilado');
const tags = [...head.matchAll(/<(?:link|meta)\b[^>]*>/gi)].map(([tag])=>Object.fromEntries([...tag.matchAll(/([\w:-]+)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/g)].map(([,k,a,b,c])=>[k,a??b??c])));
for(const name of ['favicon.ico','favicon.svg','favicon-96x96.png','apple-touch-icon.png','site.webmanifest','web-app-manifest-192x192.png','web-app-manifest-512x512.png','og.jpg','fef-tc1-20261126.png']) assert(existsSync(`dist/${name}`),`Falta ${name}`);
for(const name of ['favicon.ico','favicon.svg','favicon-96x96.png','apple-touch-icon.png','site.webmanifest']) assert(tags.some(t=>t.href===`/${name}`),`Falta enlace de ${name}`);
const png = readFileSync('dist/favicon-96x96.png');
assert.equal(png.readUInt32BE(16),96);assert.equal(png.readUInt32BE(20),96);
const og = Object.fromEntries(tags.filter(t=>t.property?.startsWith('og:')).map(t=>[t.property,t.content]));
for(const key of ['og:type','og:site_name','og:title','og:description','og:url','og:image']) assert(og[key],`Falta ${key}`);
assert.equal(og['og:image:width'],'1200');assert.equal(og['og:image:height'],'630');
assert.equal(new URL(og['og:image']).pathname,'/og.jpg');assert.equal(new URL(og['og:url']).origin,new URL(og['og:image']).origin);
assert(statSync('dist/og.jpg').size<300000,'og.jpg supera 300 KB');
assert(tags.some(t=>t.name==='twitter:card'&&t.content==='summary_large_image'));
console.log('TC1: favicon, icono de Google y Open Graph presentes en la compilación.');
try { execFileSync('git',['rev-parse','--is-inside-work-tree'],{stdio:'ignore'}); const files=execFileSync('git',['ls-files'],{encoding:'utf8'}); assert(!files.split('\n').some(p=>/^(node_modules|dist)\//.test(p)),'Git contiene node_modules o dist'); console.log('Git: node_modules y dist no están rastreados.'); } catch(e) { if(e.code==='ERR_ASSERTION')throw e; console.log('Git: verifica el repositorio original por separado.'); }
