import assert from 'node:assert/strict';
import { test } from 'node:test';

import { countLiteralColors, compareWithBaseline } from './check-colors.mjs';

test('counts hex, rgb and named colors written by hand', () => {
  assert.equal(countLiteralColors('a { color: #fff; background: rgba(0, 0, 0, 0.4); border-color: white; }'), 3);
});

test('ignores a color that is only the fallback of a variable, also when nested', () => {
  const scss = 'a { color: var(--val-x, #fff); background: var(--val-a, var(--val-b, rgb(1, 2, 3))); }';

  assert.equal(countLiteralColors(scss), 0);
});

test('ignores comments, ids in templates and words that only contain a color name', () => {
  const source = '// #fff is white\n/* black */\n<div #box></div>\na { white-space: nowrap; }';

  assert.equal(countLiteralColors(source), 0);
});

test('fails a file with more literals than its baseline, and a new file with any', () => {
  const failures = compareWithBaseline({ 'a.scss': 3, 'new.scss': 1, 'b.scss': 0 }, { 'a.scss': 2 });

  assert.deepEqual(failures, [
    { file: 'a.scss', allowed: 2, found: 3 },
    { file: 'new.scss', allowed: 0, found: 1 },
  ]);
});

test('accepts a file that has fewer literals than before', () => {
  assert.deepEqual(compareWithBaseline({ 'a.scss': 1 }, { 'a.scss': 2 }), []);
});
