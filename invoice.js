// Invoice arithmetic in whole minor units (cents, tiyin), so totals never drift.
(function (root) {
  /** Parse "1 250,5" into an integer scaled by 10^digits, or null when invalid. */
  function parseDecimal(value, digits) {
    const m = /^(\d+)(?:[.,](\d+))?$/.exec(String(value).replace(/[\s\u00a0]/g, ''));
    if (!m || (m[2] ?? '').length > digits) return null;
    return BigInt(m[1] + (m[2] ?? '').padEnd(digits, '0'));
  }
  const divRound = (a, b) => (a + b / 2n) / b;

  function calculate(items, taxPercent = '0') {
    const lines = items.map(({ quantity, price }) => {
      const q = parseDecimal(quantity, 3);
      const p = parseDecimal(price, 2);
      return q === null || p === null ? null : divRound(q * p, 1000n);
    });
    const rate = parseDecimal(taxPercent, 2);
    const valid = rate !== null && !lines.includes(null);
    const subtotal = lines.reduce((sum, l) => sum + (l ?? 0n), 0n);
    const tax = divRound(subtotal * (rate ?? 0n), 10000n);
    return { lines, subtotal, tax, total: subtotal + tax, valid };
  }

  function formatMoney(minor) {
    const s = minor.toString().padStart(3, '0');
    return s.slice(0, -2).replace(/\B(?=(\d{3})+$)/g, '\u00a0') + '.' + s.slice(-2);
  }

  const api = { parseDecimal, calculate, formatMoney };
  if (typeof module !== 'undefined') module.exports = api;
  else root.Invoice = api;
})(globalThis);
