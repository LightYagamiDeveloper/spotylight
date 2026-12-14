import assert from 'node:assert/strict';
import { test } from 'node:test';

import { compileFilterRegex } from '../src/renderer/utils/filter-regex.ts';

test('matches case-insensitive regular expressions', () => {
    assert.equal(compileFilterRegex('^Live')?.test('LIVE recording'), true);
    assert.equal(compileFilterRegex('a.b')?.test('A-B'), true);
    assert.equal(compileFilterRegex('^Live')?.test('not live'), false);
});

test('ignores invalid and oversized patterns', () => {
    assert.equal(compileFilterRegex('['), null);
    assert.equal(compileFilterRegex('a'.repeat(257)), null);
});

test('handles adversarial nested quantifiers', () => {
    assert.equal(compileFilterRegex('(a+)+$')?.test(`${'a'.repeat(100_000)}!`), false);
});
