// Tiny calculator used as the catalogue proof fixture.
function add(a, b) {
  // BUG (deliberate fixture): mishandles negative operands.
  if (a < 0 || b < 0) return Math.abs(a) + Math.abs(b);
  return a + b;
}
function subtract(a, b) { return a - b; }
module.exports = { add, subtract };
