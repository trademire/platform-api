# platform-api

TypeScript SDK for the TradeMire Platform API: public market data, and the vaults, strategies, nodes and orders of your own pool, every call signed with HMAC-SHA256. Every endpoint, with its fields and examples, is on the API page: https://trademire.ai/papi.html

## Install

The package is not on npm yet, so install it straight from GitHub. npm builds it while it installs:

```
npm install --allow-git=root github:trademire/platform-api
```

npm 12 and newer fetch packages from git only when you allow it, and `--allow-git=root` allows it for the packages your project names itself. Add the same setting to your project's `.npmrc`, so later installs keep working:

```
allow-git=root
```

npm 12 may also say the package's `prepare` script was blocked. The package is built by then, so there is nothing to approve.

It installs under the name `@trademire/platform-api`, the one the API page's examples import, and needs Node.js 18 or newer for its built-in `fetch`.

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

## Two address shapes

The platform answers the same endpoints on two addresses. The short one carries the version in front of your API key, and the client calls it by default:

```
https://trademire.ai/api/v1/{apiKey}/markets/list
```

The longer feature address puts your API key first and stays open for integrations already built on it:

```
https://trademire.ai/api/platform-api/{apiKey}/v1/markets/list
```

`baseUrl` holds everything in front of those segments: `https://trademire.ai/api` for the short address, and `https://trademire.ai/api/platform-api` for the feature one, which also takes `addressStyle: "feature"`:

```ts
let client = new PlatformApiClient({
  baseUrl:      "https://trademire.ai/api/platform-api",
  addressStyle: "feature",
  apiKey:       process.env.API_KEY!,
  apiSecret:    process.env.API_SECRET!,
});
```

Both reach the same servers, with the same rate limits and the same signature. `{apiKey}` is your public API key, the value sent in `X-API-Key`.

## Signing

The client signs every request for you. Each one carries three headers:

- `X-API-Key`: your public API key.
- `X-API-Signature`: the HMAC-SHA256 of the request body, keyed with your API secret, in lowercase hex.
- `X-API-Timestamp`: the time of the request in milliseconds. The server refuses one more than 5 seconds from its own clock.

Only the body is signed, never the address, and an empty body is signed as `{}`. The server checks the signature against the body in one form: keys sorted at every level, no spaces, arrays in their own order, undefined values left out, and numbers written by one rule:

- Whole numbers below 1e21 stay as they are: `42`, `-7`.
- Any other number is written as JavaScript's `toPrecision(17)` writes it, with trailing zeros dropped down to one decimal: `0.5` stays `0.5`, while `0.1` is written `0.10000000000000001`, `0.00001` `0.000010000000000000001` and `1e21` `1.0e+21`.

A decimal sent as text, such as `"0.3"`, is signed exactly as written, and a directive that takes a number reads it as one, so a signer of your own needs no number rule at all.

The client sends that form, exactly the string it signed. It exports what it uses, `canonicalize`, `formatNumber` and `signRequest`, to check a signer of your own against.

A request signed by hand may also carry `X-API-RecvWindow`, in milliseconds up to 60000: the server then takes a request up to that old, and at most 1 second ahead of its clock. The client never sends it, so its requests have the 5 seconds.

A refused call gets the same answer whatever the reason. Check that you signed the body in that form, that your clock is within 5 seconds of the right time, and that you signed with the secret, not the key.

## License

See [LICENSE](LICENSE).
