const assert = require('node:assert/strict');
const { Timestamp, GeoPoint } = require('firebase-admin/firestore');
const { encode, decode, canonical } = require('../tools/lib/firestore-backup');
describe('Firestore backup codec', () => {
  it('preserves typed values through JSON serialization', () => {
    const db = { doc: p => ({ path: p }) };
    const value = { time: new Timestamp(123, 987654321), geo: new GeoPoint(51, -1), bytes: Buffer.from([0, 255]), values: [null, true, 'hello', NaN, Infinity, -Infinity, -0], nested: { '__type': 'timestamp' } };
    const restored = decode(JSON.parse(JSON.stringify(encode(value))), db);
    assert.deepStrictEqual(restored, value);
  });
  it('decodes references against the target database', () => {
    assert.deepStrictEqual(decode(['reference', 'drivers/example'], { doc: p => ({ target: p }) }), { target: 'drivers/example' });
  });
  it('compares maps regardless of field ordering and rejects unsupported values', () => {
    assert.deepStrictEqual(canonical(encode({ b: 1, a: { d: 2, c: 3 } })), canonical(encode({ a: { c: 3, d: 2 }, b: 1 })));
    assert.throws(() => encode(undefined), /Unsupported/);
  });
});
