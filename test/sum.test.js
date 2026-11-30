'use strict';

const test = require('node:test');
const assert = require('node:assert');
const { sum } = require('../src/sum.js');

test('adds an array of numbers', () => {
  assert.strictEqual(sum([1, 2, 3, 4]), 10);
});

test('returns 0 for an empty array', () => {
  assert.strictEqual(sum([]), 0);
});

test('handles negative and decimal numbers', () => {
  assert.strictEqual(sum([-1, 2.5, -0.5]), 1);
});

test('throws a TypeError when the argument is not an array', () => {
  for (const input of [undefined, null, 5, '1,2', { 0: 1, length: 1 }]) {
    assert.throws(() => sum(input), TypeError);
  }
});

test('throws a TypeError for non-number elements', () => {
  assert.throws(() => sum([1, '2', 3]), TypeError);
  assert.throws(() => sum([1, null]), TypeError);
  assert.throws(() => sum([1n, 2n]), TypeError);
});

test('throws a TypeError for non-finite numbers', () => {
  assert.throws(() => sum([1, NaN]), TypeError);
  assert.throws(() => sum([Infinity]), TypeError);
  assert.throws(() => sum([-Infinity, 1]), TypeError);
});
