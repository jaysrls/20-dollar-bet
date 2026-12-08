import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { shuffle } from '../src/lib/shuffle.js';

const dir = new URL('../src/data/categories/', import.meta.url);
const files = readdirSync(dir).filter((file) => file.endsWith('.json'));

test('there is at least one category', () => {
  assert.ok(files.length > 0);
});

for (const file of files) {
  test(`category file ${file} is valid`, () => {
    const { name, emoji, items } = JSON.parse(readFileSync(new URL(file, dir), 'utf8'));
    assert.ok(typeof name === 'string' && name.trim(), 'needs a "name"');
    assert.ok(typeof emoji === 'string' && emoji.trim(), 'needs an "emoji"');
    assert.ok(Array.isArray(items) && items.length > 0, 'needs a non-empty "items" list');
    assert.ok(items.every((item) => typeof item === 'string' && item.trim()), 'items must be text');

    const seen = new Set();
    for (const item of items) {
      const key = item.trim().toLowerCase();
      assert.ok(!seen.has(key), `duplicate item: ${item}`);
      seen.add(key);
    }
  });
}

test('shuffle keeps every item exactly once', () => {
  const input = Array.from({ length: 100 }, (_, i) => i);
  const output = shuffle(input);
  assert.deepEqual([...output].sort((a, b) => a - b), input);
  assert.deepEqual(input, Array.from({ length: 100 }, (_, i) => i));
});
