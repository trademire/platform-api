import crypto from 'crypto';

// Writes a number as the server rebuilds it before checking a signature: integers below 1e21 in their shortest form, others as JavaScript toPrecision(17) with trailing zeros trimmed to one decimal, so 0.00001 is written 0.000010000000000000001 and 1e21 is written 1.0e+21
export const formatNumber = (value: number): string => {
  // Not finite: null, as JSON.stringify writes it
  if (!isFinite(value)) {
    return 'null';
  }

  // Integers below 1e21: their shortest form
  if (Number.isInteger(value) && Math.abs(value) < 1e21) {
    return String(value);
  }

  // Others: 17 significant digits, split into mantissa and exponent
  let raw = value.toPrecision(17);
  let expIdx = raw.indexOf('e');
  let mantissa = expIdx >= 0 ? raw.substring(0, expIdx) : raw;
  let exponent = expIdx >= 0 ? raw.substring(expIdx) : '';

  // Trailing zeros of the mantissa dropped, one digit kept after the point
  let dotIdx = mantissa.indexOf('.');
  if (dotIdx >= 0) {
    let end = mantissa.length - 1;

    // Walk back over the trailing zeros
    while (end > dotIdx + 1 && mantissa.charCodeAt(end) === 48) {
      end -= 1;
    }
    mantissa = mantissa.substring(0, end + 1);
  }

  // Return the written number
  return mantissa + exponent;
};

// Produces a canonical JSON string with object keys sorted ascending so that
// caller and server compute the exact same byte sequence over the body
// regardless of property insertion order on either side. Arrays preserve
// their original ordering; undefined object values are omitted to match
// JSON.stringify behavior.
export const canonicalize = (value: any): string => {
  // Scalars: numbers as the server rebuilds them, the rest as JSON.stringify writes them
  if (value === null || typeof value !== 'object') {
    if (typeof value === 'number') {
      // Return the number as the server writes it
      return formatNumber(value);
    }

    // Return any other scalar as JSON.stringify writes it
    return JSON.stringify(value);
  }

  // Arrays: keep order, replace undefined entries with null
  if (Array.isArray(value)) {
    let items: string[] = [];

    // Iterate entries and serialize each
    for (let entry of value) {
      items.push(entry === undefined ? 'null' : canonicalize(entry));
    }

    // Return canonical array form
    return '[' + items.join(',') + ']';
  }

  // Objects: sort keys ascending and skip undefined values
  let keys = Object.keys(value).sort();
  let parts: string[] = [];

  // Iterate sorted keys and serialize each (key, value) pair
  for (let key of keys) {
    let propVal = value[key];
    if (propVal === undefined) continue;
    parts.push(JSON.stringify(key) + ':' + canonicalize(propVal));
  }

  // Return canonical object form
  return '{' + parts.join(',') + '}';
};

// Computes HMAC-SHA256 authentication headers for a platform API request
export const signRequest = (
  apiKey: string,
  apiSecret: string,
  body: string,
): {
  'X-API-Key': string;
  'X-API-Signature': string;
  'X-API-Timestamp': string;
} => {
  // Generate current timestamp in milliseconds
  let timestamp = Date.now().toString();

  // Compute HMAC-SHA256 signature over the raw request body
  let signature = crypto
    .createHmac('sha256', apiSecret)
    .update(body)
    .digest('hex');

  // Return authentication headers
  return {
    'X-API-Key': apiKey,
    'X-API-Signature': signature,
    'X-API-Timestamp': timestamp,
  };
};

