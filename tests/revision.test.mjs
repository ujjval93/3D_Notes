import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { revision } from '../scripts/revision.mjs';

test('Every Class 9 Science chapter ships a bilingual worked application', () => {
  const { chapters } = JSON.parse(readFileSync('dist/data/class-9.json'));
  assert.equal(Object.keys(revision).length, chapters.length);
  for (const chapter of chapters) {
    assert.deepEqual(chapter.revision, revision[chapter.id]);
    for (const field of ['question', 'solution', 'takeaway']) {
      const pair = chapter.revision[field];
      assert.match(pair.en, /[a-z]/i);
      assert.match(pair.hi, /[अ-ह]/);
    }
  }
});
