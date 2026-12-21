import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {routes} from '../src/data/seo.js';
const read=p=>readFileSync('dist/'+p,'utf8');
const titles=new Set(), descriptions=new Set();
for(const route of ['',...routes.map(r=>r.route)]){
 const html=read((route?route+'/':'')+'index.html');
 assert.equal([...html.matchAll(/<h1(?:\s|>)/gi)].length,1,`H1: ${route}`);
 const title=html.match(/<title>(.*?)<\/title>/s)?.[1];
 const description=html.match(/<meta\s+name="description"\s+content="([^"]+)"/)?.[1];
 const canonical=html.match(/<link\s+rel="canonical"\s+href="([^"]+)"/)?.[1];
 assert(title&&description&&canonical,`SEO: ${route}`);
 assert(title.length<=60 && description.length>=120 && description.length<=160,`Longitud SEO: ${route}`);
 assert.equal(new URL(canonical).origin, "https://fef-voluntarios-tc1-2.pages.dev");
 assert(!titles.has(title)&&!descriptions.has(description),`SEO duplicado: ${route}`);
 titles.add(title);descriptions.add(description);
 assert.equal(new URL(canonical).pathname,route?`/${route}/`:'/');
 assert(read('sitemap-0.xml').includes(canonical));
}
assert(read('robots.txt').includes('sitemap-index.xml'));
assert(read('sitemap-index.xml').includes('sitemap-0.xml'));
assert(read('404.html').includes('noindex'));
assert(read('_headers').includes('X-Frame-Options: DENY'));
console.log('SEO: títulos, descripciones, canonical, H1, sitemap, robots, 404 y cabeceras comprobados.');
