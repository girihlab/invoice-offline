const test = require('node:test');
const assert = require('node:assert/strict');
const { parseDecimal, calculate, formatMoney } = require('./invoice.js');

test('parseDecimal', () => {
  for (const [v, d, r] of [['1 250,5', 2, 125050n], ['0.001', 3, 1n], ['7', 2, 700n], ['1.234', 2, null], ['-1', 2, null], ['', 2, null], ['abc', 2, null]]) assert.equal(parseDecimal(v, d), r);
});
test('calculate', () => {
  const r = calculate([{ quantity: '3', price: '0.10' }, { quantity: '1.5', price: '19.99' }], '12');
  assert.deepEqual(r, { lines: [30n, 2999n], subtotal: 3029n, tax: 363n, total: 3392n, valid: true });
});
test('invalid input is flagged', () => {
  assert.equal(calculate([{ quantity: 'x', price: '1' }]).valid, false);
  assert.equal(calculate([], '12%').valid, false);
});
test('formatMoney', () => {
  for (const [v, r] of [[0n, '0.00'], [5n, '0.05'], [125000050n, '1\u00a0250\u00a0000.50']]) assert.equal(formatMoney(v), r);
});
