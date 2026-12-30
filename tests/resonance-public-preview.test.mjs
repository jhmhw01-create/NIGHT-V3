import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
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
