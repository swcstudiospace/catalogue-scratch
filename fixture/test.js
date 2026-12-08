const assert = require('node:assert');
const { add, subtract } = require('./calc');
assert.strictEqual(add(2, 3), 5);
assert.strictEqual(add(-2, 3), 1, 'add must handle a negative first operand');
assert.strictEqual(add(2, -3), -1, 'add must handle a negative second operand');
assert.strictEqual(add(-2, -3), -5, 'add must handle two negative operands');
assert.strictEqual(subtract(5, 3), 2);
console.log('all fixture tests pass');
