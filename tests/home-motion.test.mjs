import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
const home=await readFile(new URL('../src/react/HomePage.jsx',import.meta.url),'utf8');
const css=await readFile(new URL('../public/assets/css/style.css',import.meta.url),'utf8');
test('HOME motion keeps five campaign destinations and uses a keyed containment frame',()=>{
 assert.match(home,/className="v3-motion-frame" key=\{campaign\.id\}/);
 for(const name of ['night','fever','luna','eternal','resonance'])assert(home.includes("id:'"+name+"'"));
 assert.match(css,/\.v3-motion-frame \.hero-image\s*\{[\s\S]*?object-fit:contain/);
 assert.match(css,/animation:nightHomeCinema 1\.05s/);
});
test('HOME member signatures reuse the published white signature and preserve profile links',()=>{
 const members=home.split('function Members()')[1].split('function ArchiveLinks()')[0];
 assert.equal((members.match(/className="home-motion-signature"/g)||[]).length,5);
 for(const name of ['DOHA','WOOHYUN','JIWOO','IHWAN','TAEHOON']){
   assert(members.includes('memberSignatures.'+name+'.white'));
   assert(members.includes('member-'+name.toLowerCase()+'.html'));
   assert(members.includes("portrait('"+name+"',true)"));
 }
 assert.match(css,/\.home-motion-signature\s*\{[\s\S]*?pointer-events:none/);
});
test('HOME scroll reveal is progressive, keyboard visible and respects reduced motion',()=>{
 assert(home.includes('.home-projects-heading, .home-project-card, .home-books header, .book-grid article'));
 assert(home.includes('prefers-reduced-motion: reduce'));
 assert.match(css,/body\[data-night-surface="home"\] #night-react-root \.home-motion-reveal:is\(\.is-visible,:focus-within\)/);
 const reduced=css.slice(css.lastIndexOf('@media(prefers-reduced-motion:reduce)'));
 assert.match(reduced,/animation:none;opacity:1;transform:none/);
 assert.match(reduced,/opacity:1;transform:none;transition:none/);
});

test('mobile campaign fades without changing the image bounds during transition',()=>{
 const mobile=css.split('@keyframes nightHomeCinemaMobile')[1].split('@media(max-width:700px)')[0];
 assert(mobile.includes('from {opacity:.18}')&&mobile.includes('to {opacity:1}'));
 assert(!mobile.includes('transform'));
 assert.match(css,/animation-name:nightHomeCinemaMobile;animation-duration:\.65s/);
});
