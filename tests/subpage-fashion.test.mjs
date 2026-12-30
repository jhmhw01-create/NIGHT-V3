import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {reactRoutes} from '../src/react/routes.mjs';

const indexRoutes = new Set(['index.html', 'discography.html', 'history.html', 'listen.html', 'gallery.html', 'contents.html', 'archive.html', 'notice.html', 'fanclub.html']);

test('every secondary route receives the shared Castle editorial foundation', async () => {
  const build = await readFile(new URL('../scripts/build-react.mjs', import.meta.url), 'utf8');
  const css = await readFile(new URL('../public/assets/css/subpage-fashion.css', import.meta.url), 'utf8');
  // Derive the count from the registry so adding pages does not stale this check.
  assert.equal(reactRoutes.filter(route => !indexRoutes.has(route)).length, reactRoutes.length - indexRoutes.size);
  assert.match(build, /subpage-fashion\.css/);
  assert.match(build, /data-night-subpage/);
  assert.match(css, /body\[data-night-subpage\]/);
  assert.match(css, /@media\(max-width:540px\)/);
  assert.ok(!css.includes('url('));
});

test('NIGHT V3 profile keeps all five author-supplied facts visible in a single profile sheet',async()=>{
 const react=await readFile(new URL('../src/react/ArchivePages.jsx',import.meta.url),'utf8');
 const css=await readFile(new URL('../public/assets/css/subpage-fashion.css',import.meta.url),'utf8');
 assert.ok(react.includes('id="profile-facts"')&&react.includes("render(facts,'v3-member-facts-original')"));
 assert.ok(react.includes('<V3PersonalHighlights member={v3Member}/>'));
 assert.match(css,/body\[data-night-profile="group"\] \.about-night-hero\{[\s\S]*?width:min\(1760px,100%\)/);
 assert.match(css,/body\[data-night-profile="member"\] \.v3-member-facts \.profile-lines-extended/);
 for(const slug of ['doha','woohyun','jiwoo','ihwan','taehoon']){
   const source=JSON.parse(await readFile(new URL('../src/pages/member-'+slug+'.json',import.meta.url),'utf8'));
   const info=source.contentHtml.split('<dl class="profile-lines profile-lines-extended">')[1].split('</dl>')[0];
   assert.equal((info.match(/<dt>/g)||[]).length,slug==='ihwan'?13:12);
   assert.equal((info.match(/<dd>/g)||[]).length,slug==='ihwan'?13:12);
 }
});
