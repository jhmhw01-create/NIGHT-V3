import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
test('archive fashion is scoped, responsive and preserves unmodified photo rendering',async()=>{
 const css=await readFile(new URL('../public/assets/css/archive-fashion.css',import.meta.url),'utf8');
 assert.ok(css.includes('body.archive-explorer'));
 assert.ok(css.includes('object-fit:contain;filter:none;opacity:1'));
 assert.ok(!css.includes('object-fit:cover'));
 assert.ok(!css.includes('url('));
 assert.ok(css.includes('grid-template-columns:1fr'));
 assert.ok(css.includes('input:focus-visible'));
 assert.ok(css.includes('button[aria-pressed=true]'));
 const build=await readFile(new URL('../scripts/build-react.mjs',import.meta.url),'utf8');
 assert.ok(build.includes("route==='archive.html'?'<link rel=\"stylesheet\" href=\"assets/css/archive-fashion.css?v='"));
});

test('archive cinematic hubs continue using existing public visuals and search controls',async()=>{
 const source=await readFile(new URL('../src/react/ArchivePages.jsx',import.meta.url),'utf8');
 const search=await readFile(new URL('../src/react/SearchArchive.jsx',import.meta.url),'utf8');
 assert.ok(source.includes('v3-archive-hero v3-archive-cinema'));
 assert.ok(source.includes('href="#archive-timeline"')&&source.includes('id="archive-timeline"'));
 assert.ok(source.includes("src:'assets/images/eternal-night/poster-01.webp'"));
 assert.ok(source.includes("src:'assets/images/resonance/10_F.webp'"));
 assert.ok(source.includes('code-night-behind.html')&&source.includes('wolhaya-behind.html'));
 assert.ok(search.includes('id="archive-query"')&&search.includes('id="archive-grid"')&&search.includes('id="archive-filters"'));
 for(const name of ['history-fashion.css','gallery-fashion.css','contents-fashion.css']){
  const css=await readFile(new URL('../public/assets/css/'+name,import.meta.url),'utf8');
  assert.match(css,/\.v3-archive-cinema \.archive-hub-grid\{width:min\(1480px,calc\(100% - 96px\)\)/);
 }
});
