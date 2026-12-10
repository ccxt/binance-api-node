# Guidance for coding agents

`binance-api-node` is a Promise-based Binance API client for Node.js and browsers. It is a thin wrapper: almost every REST method is a one-line mapping from a method name to an HTTP verb and path.

## Commands

| Task | Command |
| --- | --- |
| Install | `npm install` |
| Build (`src` → `dist`, Babel) | `npm run build` |
| Lint | `npm run lint` |
| Format / check format | `npm run prettier` / `npm run prettier:check` |
| Typecheck declarations and `test/types.ts` | `npm run typecheck` |
| Offline request-shape tests | `npx ava test/static-tests.js test/static-new-endpoints.js` |
| One live test file | `npx ava test/futures.js --timeout=90s` |
| All AVA tests (live, slow) | `npm run test:ava` |

CI runs typecheck, lint, the prettier check, `npm run static-tests` and `npm run test:ava`. Run the first four before finishing any change.

## Layout

- `src/http-client.js`: every REST method, in one object returned by the default export. Helpers at the top: `publicCall`, `keyCall`, `privateCall`, `order`, `orderList`, `algoOrder`, `candles`, `book`, `aggTrades`.
- `src/websocket.js`, `src/open-websocket.js`: WebSocket streams exposed as `client.ws`.
- `src/signature.js`: HMAC and RSA / Ed25519 signing for Node.js and browsers.
- `src/index.js`: entry point, plus the exported `ErrorCodes` and enums.
- `index.d.ts` and `types/*.d.ts`: hand-maintained TypeScript declarations, one file per product family. They are not generated from the source.
- `test/`: AVA tests. `static-*.js` mock HTTP with nock; the rest call the Binance demo environment.
- `README.md`, `llms.txt`, `llms-full.txt`: user-facing documentation.
- `dist/` is build output and is not committed.

## Adding or changing a REST method

1. Add the method to `src/http-client.js` in the section for its product. Pick the call helper by the endpoint's security type:
   - `pubCall`: public
   - `optKeyCall`: market data where the API key is optional (`/sapi` market data)
   - `kCall`: API key required, no signature
   - `privCall`: signed
   - `streamCall`: listen-key endpoints
   - `deliveryPubCall`: `/futures/data/*` statistics for COIN-M, which share their path with USDⓈ-M and need the delivery host
2. Follow the naming scheme: no prefix for spot, `futures*`, `delivery*`, `margin*`, `papi*`, `portfolioMargin*`.
3. Declare it in the matching `types/*.d.ts` interface.
4. Document it in `README.md` (section plus table-of-contents entry) and add its line to `llms-full.txt`.
5. Add a row to the `ENDPOINTS` fixture in `test/static-new-endpoints.js` (method, verb, host, path, example payload, signed). Add a live test when the demo environment serves the endpoint.

Pass payloads through untouched unless there is a reason not to. Parameter names are Binance's own, and the response is returned as parsed.

## Behaviour to preserve

- Arrays and plain objects in a payload are JSON-encoded (`symbols`, `orderIdList`, `batchOrders`). Strings are sent as given, so pre-stringified lists keep working.
- `batchOrders` is the exception: an array or a stringified list is parsed, its values are converted to strings (Binance treats numbers inside the list as missing), and it is encoded again.
- Responses are parsed with `json-bigint`, so integers above 15 digits are BigNumber objects. Do not replace it with `JSON.parse`, and do not `JSON.stringify` payload values (use `JSONbig.stringify`).
- Every method that places an order fills in the client order id the caller left out, using `spotP()` for spot and margin (including `/papi/v1/margin/*`) and `futuresP()` for USDⓈ-M, COIN-M and PAPI um/cm. This covers `newClientOrderId`, `clientAlgoId`, `newClientStrategyId`, each order in a POST `batchOrders`, and `listClientOrderId` plus every leg id of an order list. Do not remove or change these prefixes, and give any new order-placing method the same treatment (`withClientIds`). `test/static-new-endpoints.js` asserts the prefix for every such method.
- Return types in `types/*.d.ts` were checked against live demo responses. Fields that can exceed 15 digits are typed `number | BigNumberLike`.
- Helpers must not mutate the caller's payload object.
- `futuresOrder` routes conditional order types to `/fapi/v1/algoOrder`.

## Testing notes

- `test/config.js` reads `API_KEY`, `API_SECRET` and `PROXY_URL` from the environment or a `.env` file, and falls back to shared demo credentials and a shared proxy. Never commit real credentials.
- `testnet: true` uses Binance demo trading, which serves `/api`, `/fapi` and `/dapi` only. `/sapi` and `/papi` return 404 there, and `/futures/data/*` returns a non-JSON body, so margin, wallet and portfolio margin methods can only be covered by the nock tests.
- Live tests place real orders on the demo account. Price them from the current ticker, away from the market, and cancel them in a `finally` block.
- The history download-id endpoints (`*HistoryDownloadId`) are heavily rate-limited by Binance. Do not call them in live tests.
- Live tests go through a shared proxy and occasionally fail with a socket reset. Rerun before treating that as a regression.

## Style

Prettier settings are in `.prettierrc`: 4 spaces, no semicolons, single quotes, trailing commas, 100 columns. Source is ES modules compiled by Babel, with `src` as a module root (tests import `'index'`).
