const assert = require('assert');
const add = require('./add');

assert.strictEqual(add(1, 2), 3, '1 + 2 should equal 3');
assert.strictEqual(add(-5, 5), 0, '-5 + 5 should equal 0');
assert.strictEqual(add(0, 0), 0, '0 + 0 should equal 0');
assert.strictEqual(add(2.5, 1.5), 4, '2.5 + 1.5 should equal 4');

console.log('All add() unit tests passed.');
