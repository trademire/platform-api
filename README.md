# TradeMire Platform API

TypeScript client for the TradeMire Platform API: public market data, and the vaults, strategies, nodes and orders of your own pool. Every endpoint, with its fields and examples, is on the API page: https://trademire.ai/papi

## Install

```
npm install @trademire/platform-api
```

It needs Node.js 18 or newer.

## First call

Create an API key in the platform's dashboard and keep its secret to yourself. Then:

```ts
import { PlatformApiClient } from "@trademire/platform-api";

let client = new PlatformApiClient({
  baseUrl:   "https://trademire.ai/api",
  apiKey:    process.env.API_KEY!,
  apiSecret: process.env.API_SECRET!,
});

let res = await client.markets.list({ pagination: { page: 1, limit: 10 } });

if (!res.success) {
  console.error("Auth or upstream failure:", res.message);
} else {
  for (let m of res.items) {
    console.log(m.pair, m.lastPrice, m.priceQuote);
  }
}
```

Every answer carries `success`, and a `message` when it fails. Private calls, such as `client.vaults.list()` or `client.strategies.list()`, answer for the pool your API key is bound to.

## Signing

The client signs every request for you, with HMAC-SHA256 and your API secret. The secret itself is never sent.

A refused call gets the same answer whatever the reason. Check that your clock is within 5 seconds of the right time, that `apiSecret` holds the secret and not the key, and that your IP is on the key's allowlist if you set one.

To sign requests yourself, follow the Authentication section of the API page: https://trademire.ai/papi#authentication. Send decimals as text, such as `"0.3"`, since text is signed exactly as written. The client exports `canonicalize` and `signRequest` to check a signer of your own against.

## License

See [LICENSE](LICENSE).
