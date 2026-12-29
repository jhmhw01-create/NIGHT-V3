import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile, access} from 'node:fs/promises';
import {createHash} from 'node:crypto';

// The three publication derivatives must retain the reviewed, opaque redaction.
// Do not replace them with private report artwork or unredacted package images.
const publicPreviews = {
  "assets/images/resonance/package-public-v2.webp": "f99467a16054d314d1d498724e370e09072f72c01eda4c8fbb5824ef31051bab",
  "assets/images/resonance/unboxing-public-v2.webp": "0b7be52f643c6a685178f56cc0b70ba68224450f15736e9ad504c980919dd6d9",
  "assets/images/resonance/report-public-v2.webp": "0be20b4a82c4f9d40c3e16bfc6136fb6018ac0ecf9a5535dfaef161b7b5745f8"
};

test('RESONANCE report and package previews use the reviewed buyer-exclusive redactions', async () => {
  const page = JSON.parse(await readFile(new URL('../src/pages/season-greetings-2032.json', import.meta.url), 'utf8'));
  for (const [path, expected] of Object.entries(publicPreviews)) {
    const bytes = await readFile(new URL('../public/'+path, import.meta.url));
    assert.equal(createHash('sha256').update(bytes).digest('hex'), expected, path);
    assert.ok(page.contentHtml.includes('data-full="'+path+'"'), 'lightbox: '+path);
    assert.ok(page.contentHtml.includes('src="'+path+'"'), 'thumbnail: '+path);
  }
});

// Only the approved group poster and official identity portraits are public.
test('RESONANCE excludes the five unapproved solo dress-uniform photos', async () => {
  const {contentHtml} = JSON.parse(await readFile(new URL('../src/pages/season-greetings-2032.json', import.meta.url), 'utf8'));
  const uniformSection = contentHtml.split('01 · SENTINEL OFFICIAL UNIFORM')[1].split('</details>')[0];
  assert.equal((uniformSection.match(/data-full=/g) || []).length, 1);
  assert.ok(uniformSection.includes('assets/images/resonance/10_F.webp'));
  for (const name of ["r49.webp","r50.webp","r51.webp","r52.webp","r53.webp"]) {
    const path = 'assets/images/resonance/'+name;
    assert.ok(!contentHtml.includes(path));
    await assert.rejects(access(new URL('../public/'+path, import.meta.url)), {code: 'ENOENT'});
  }
});
