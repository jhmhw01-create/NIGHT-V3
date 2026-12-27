import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile,readdir} from 'node:fs/promises';
const read=async path=>readFile(new URL('../'+path,import.meta.url),'utf8');
const html=JSON.parse(await read('src/pages/eternal-night-2031.json')).contentHtml;
test('Eternal Night concert order and public image inventory',async()=>{
  const shots=[...html.matchAll(/data-title="([^"]+)" data-full="([^"]+)"/g)];
  assert.equal(shots.length,96);
  assert.equal(new Set(shots.map(m=>m[2])).size,96);
  assert.deepEqual([...html.matchAll(/<details>([\s\S]*?)<\/details>/g)].map(m=>(m[1].match(/data-full=/g)||[]).length).filter(Boolean),[6,11,5,12,12,5,13,12,6,9,5]);
  for(const [i,caption] of [[64,'MOONLIGHT 12-1'],[82,'FINAL MENT 06'],[83,'SPECIAL EVENT 01'],[90,'SPECIAL EVENT 08'],[91,'SPECIAL EVENT 09'],[92,'FINAL MENT 07'],[96,'FINAL MENT 11']]){
    assert.ok(shots[i-1][1].startsWith(caption));
  }
  const media=await readdir(new URL('../public/assets/images/eternal-night/',import.meta.url));
  assert.equal(media.length,104);
  for(const name of media)assert.ok(html.includes('assets/images/eternal-night/'+name));
  const stages=[...html.matchAll(/<li><span>([\d-]+)<\/span><div><strong>(.*?)<\/strong>/g)];
  assert.equal(stages.length,27);
  assert.equal(stages[18][1],'18-1');
  assert.equal(stages.filter(m=>m[2].includes('→')).length,4);
  assert.equal(stages.flatMap(m=>m[2].split('→')).length,33);
});
test('home, history, concerts and gallery lead to the same concert',async()=>{
  for(const path of ['src/react/HomePage.jsx','src/pages/history.json','src/pages/concert-archive.json','src/data/galleryCards.json'])assert.ok((await read(path)).includes('eternal-night-2031.html'),path);
});

test('concert merchandise uses five product previews',async()=>{
  const names=await readdir(new URL('../public/assets/images/eternal-md/',import.meta.url));
  assert.deepEqual(names.sort(),['md-03.webp','md-04.webp','md-05.webp']);
  const md=html.split('<section id="md">')[1].split('</section>')[0];
  assert.deepEqual([...md.matchAll(/<img src="[^"]+md-(\d+).webp"/g)].map(m=>m[1]),['01','02','03','04','05']);
});
