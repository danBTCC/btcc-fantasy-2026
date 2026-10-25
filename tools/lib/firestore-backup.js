const { Timestamp, GeoPoint, DocumentReference } = require('firebase-admin/firestore');

// Tag every value so user objects cannot collide with special-type markers.
function encode(value) {
  if (value === null) return ['null'];
  if (value instanceof Timestamp) return ['timestamp', value.seconds, value.nanoseconds];
  if (value instanceof GeoPoint) return ['geo', value.latitude, value.longitude];
  if (value instanceof DocumentReference) return ['reference', value.path];
  if (Buffer.isBuffer(value) || value instanceof Uint8Array) return ['bytes', Buffer.from(value).toString('base64')];
  if (Array.isArray(value)) return ['array', value.map(encode)];
  if (typeof value === 'number') return ['number', Object.is(value, -0) ? '-0' : String(value)];
  if (typeof value === 'string' || typeof value === 'boolean') return [typeof value, value];
  if (value && Object.getPrototypeOf(value) === Object.prototype) return ['object', Object.entries(value).map(([k, v]) => [k, encode(v)])];
  throw new Error(`Unsupported Firestore value: ${typeof value}`);
}
function decode(value, db) {
  const [tag, a, b] = value;
  switch (tag) {
    case 'null': return null;
    case 'timestamp': return new Timestamp(a, b);
    case 'geo': return new GeoPoint(a, b);
    case 'reference': return db.doc(a);
    case 'bytes': return Buffer.from(a, 'base64');
    case 'array': return a.map(v => decode(v, db));
    case 'object': return Object.fromEntries(a.map(([k, v]) => [k, decode(v, db)]));
    case 'number': return Number(a);
    case 'string': case 'boolean': return a;
    default: throw new Error(`Unknown backup type: ${tag}`);
  }
}
function canonical(value) {
  if (!Array.isArray(value)) return value;
  if (value[0] === 'object') return ['object', value[1].map(([k, v]) => [k, canonical(v)]).sort(([a], [b]) => a < b ? -1 : a > b ? 1 : 0)];
  if (value[0] === 'array') return ['array', value[1].map(canonical)];
  return value;
}
module.exports = { encode, decode, canonical };
