# binance-api-node [![telegram](https://patrolavia.github.io/telegram-badge/chat.png)](https://t.me/binance_api_node)[![build](https://img.shields.io/github/actions/workflow/status/viewblock/binance-api-node/ci.yml?style=flat-square)](https://github.com/ViewBlock/binance-api-node/actions) [![bnb](https://img.shields.io/badge/binance-winner-yellow.svg?style=flat-square)](https://github.com/binance-exchange/binance-api-node)

> A complete API wrapper for the [Binance](https://accounts.binance.com/register?ref=CCXTCOM) API.

Note: This wrapper uses Promises, if they are not supported in your environment, you might
want to add [a polyfill](https://github.com/stefanpenner/es6-promise) for them.

For PRs or issues, head over to the [source repository](https://github.com/Ashlar/binance-api-node).

For contribution guidelines and development instructions, see [CONTRIBUTING.md](CONTRIBUTING.md).

#### Need to create a Binance account?

Use this [link](https://accounts.binance.com/register?ref=CCXTCOM) to help the project. It is a referral link: signing up through it supports the maintainers at no cost to you.

#### Community Telegram Chat
https://t.me/binance_api_node

### Installation

```
npm install binance-api-node
```
[![NPM](https://nodei.co/npm/binance-api-node.png?compact=false)](https://npmjs.org/package/binance-api-node)
<!-- [![npm install binance-api-node](https://nodei.co/npm/binance-api-node.png?mini=true)](https://npmjs.org/package/binance-api-node) -->

**This project is powered by** <a href="https://github.com/ccxt/ccxt"><img src="https://avatars.githubusercontent.com/u/31901609" width=4% height=4%></a>

### Getting started

Import the module and create a new client. Passing api keys is optional only if
you don't plan on doing authenticated calls. You can create an api key
[here](https://www.binance.com/userCenter/createApi.html). If you want to create demo/testnet keys click [here](https://demo.binance.com/)


```js
import Binance from 'binance-api-node'

const client = Binance()

// Authenticated client, can make signed calls
const client2 = Binance({
  apiKey: 'xxx',
  apiSecret: 'xxx',
  getTime: xxx,
})

client.time().then(time => console.log(time))
```

To use testnet, initialize it with the testnet boolean set to true.

```js
const client = Binance({
  apiKey: 'xxx',
  apiSecret: 'xxx',
  getTime: xxx,
  testnet: true,
})
```

### Browser vs Node.js

This library works in both browsers and Node.js environments:


### RSA/ECDSA support

This library supports RSA and ED25519 keys out of the box. The usage is straightforward, just provide `privateKey` instead of `apiSecret`.

```js

const apiKey = "ZymCbCxu1LiYIW8IcYSbXQOaAtHaeW3ioCU5qFf5QvUyTfP1runCaY8AwzCaoOaq"
const privateKey = "-----BEGIN PRIVATE KEY-----\ndMC4CAfAwafYDK2cwaCIEIa+Ax8dMK50wcIcD0Zdf2jaCDoRdaoc7KaadRUh+aLdt\n-----END PRIVATE KEY-----"
const client = Binance({
    privateKey,
    apiKey,
})

```

### Proxy Support (Node.js only)

Proxy support for HTTP and WebSocket connections is available in Node.js:

```js
const client = Binance({
  apiKey: 'xxx',
  apiSecret: 'xxx',
  proxy: 'http://proxy-host:port',
})

// All HTTP requests and WebSocket connections will use the proxy
await client.time()
client.ws.ticker('BTCUSDT', ticker => console.log(ticker))
```

**Notes:**
- `binance-api-node` fully supports the new algo service introduced on the Decemeber 9th of 2025
- Proxy support is only available in Node.js environment
- Browsers use system/OS proxy settings automatically
- Supports HTTP and HTTPS proxies (use `http://` or `https://` protocol)
- Supports authenticated proxies: `http://username:password@proxy-host:port`

If you do not have an appropriate babel config, you will need to use the basic commonjs requires.

```js
const Binance = require('binance-api-node').default
```

Every REST method returns a Promise, making this library [async await](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/async_function) ready.
Following examples will use the `await` form, which requires some configuration you will have to lookup.

### Table of Contents
- [binance-api-node  ](#binance-api-node--)
      - [Community Telegram Chat](#community-telegram-chat)
    - [Installation](#installation)
    - [Getting started](#getting-started)
    - [Browser vs Node.js](#browser-vs-nodejs)
    - [Proxy Support (Node.js only)](#proxy-support-nodejs-only)
    - [Table of Contents](#table-of-contents)
    - [Init](#init)
    - [Public REST Endpoints](#public-rest-endpoints)
      - [ping](#ping)
      - [time](#time)
      - [exchangeInfo](#exchangeinfo)
      - [book](#book)
      - [candles](#candles)
      - [aggTrades](#aggtrades)
      - [trades](#trades)
      - [dailyStats](#dailystats)
      - [avgPrice](#avgprice)
      - [prices](#prices)
      - [allBookTickers](#allbooktickers)
      - [executionRules](#executionrules)
      - [uiCandles](#uicandles)
      - [ticker24hr](#ticker24hr)
      - [tickerPrice](#tickerprice)
      - [bookTicker](#bookticker)
      - [rollingWindowTicker](#rollingwindowticker)
      - [tradingDayTicker](#tradingdayticker)
      - [referencePrice](#referenceprice)
      - [referencePriceCalculation](#referencepricecalculation)
      - [historicalBlockTrades](#historicalblocktrades)
    - [Futures Public REST Endpoints](#futures-public-rest-endpoints)
      - [futures ping](#futures-ping)
      - [futures time](#futures-time)
      - [futures exchangeInfo](#futures-exchangeinfo)
      - [futures book](#futures-book)
      - [futures candles](#futures-candles)
      - [futures aggTrades](#futures-aggtrades)
      - [futures trades](#futures-trades)
      - [futures dailyStats](#futures-dailystats)
      - [futures prices](#futures-prices)
      - [futures allBookTickers](#futures-allbooktickers)
      - [futures markPrice](#futures-markprice)
      - [futures AllForceOrders](#futures-allforceorders)
      - [futuresTradesHistory](#futurestradeshistory)
      - [futuresContinuousCandles](#futurescontinuouscandles)
      - [futuresPremiumIndexCandles](#futurespremiumindexcandles)
      - [futuresPriceTicker](#futurespriceticker)
      - [futuresFundingInfo](#futuresfundinginfo)
      - [futuresOpenInterest](#futuresopeninterest)
      - [futuresOpenInterestHistory](#futuresopeninteresthistory)
      - [futuresTopLongShortAccountRatio](#futurestoplongshortaccountratio)
      - [futuresTopLongShortPositionRatio](#futurestoplongshortpositionratio)
      - [futuresTakerBuySellVolume](#futurestakerbuysellvolume)
      - [futuresBasis](#futuresbasis)
      - [futuresDeliveryPrice](#futuresdeliveryprice)
      - [futuresIndexInfo](#futuresindexinfo)
      - [futuresAssetIndex](#futuresassetindex)
      - [futuresConstituents](#futuresconstituents)
      - [futuresInsuranceBalance](#futuresinsurancebalance)
      - [futuresTradingSchedule](#futurestradingschedule)
      - [futuresConvertExchangeInfo](#futuresconvertexchangeinfo)
    - [Delivery Public REST Endpoints](#delivery-public-rest-endpoints)
      - [delivery ping](#delivery-ping)
      - [delivery time](#delivery-time)
      - [delivery exchangeInfo](#delivery-exchangeinfo)
      - [delivery book](#delivery-book)
      - [delivery candles](#delivery-candles)
      - [delivery aggTrades](#delivery-aggtrades)
      - [delivery trades](#delivery-trades)
      - [delivery dailyStats](#delivery-dailystats)
      - [delivery prices](#delivery-prices)
      - [delivery allBookTickers](#delivery-allbooktickers)
      - [delivery markPrice](#delivery-markprice)
      - [deliveryTradesHistory](#deliverytradeshistory)
      - [deliveryContinuousCandles](#deliverycontinuouscandles)
      - [deliveryPremiumIndexCandles](#deliverypremiumindexcandles)
      - [deliveryFundingInfo](#deliveryfundinginfo)
      - [deliveryOpenInterest](#deliveryopeninterest)
      - [deliveryOpenInterestHistory](#deliveryopeninteresthistory)
      - [deliveryTopLongShortAccountRatio](#deliverytoplongshortaccountratio)
      - [deliveryTopLongShortPositionRatio](#deliverytoplongshortpositionratio)
      - [deliveryTakerBuySellVolume](#deliverytakerbuysellvolume)
      - [deliveryBasis](#deliverybasis)
      - [deliveryConstituents](#deliveryconstituents)
    - [Authenticated REST Endpoints](#authenticated-rest-endpoints)
      - [order](#order)
      - [updateOrder](#updateorder)
      - [orderTest](#ordertest)
      - [orderOco](#orderoco)
      - [getOrder](#getorder)
      - [getOrderOco](#getorderoco)
      - [cancelOrder](#cancelorder)
      - [cancelOrderOco](#cancelorderoco)
      - [cancelOpenOrders](#cancelopenorders)
      - [openOrders](#openorders)
      - [allOrders](#allorders)
      - [allOrdersOCO](#allordersoco)
      - [accountInfo](#accountinfo)
      - [myTrades](#mytrades)
      - [dailyAccountSnapshot](#dailyaccountsnapshot)
      - [tradesHistory](#tradeshistory)
      - [withdrawHistory](#withdrawhistory)
      - [withdraw](#withdraw)
      - [depositAddress](#depositaddress)
      - [depositHistory](#deposithistory)
      - [tradeFee](#tradefee)
      - [capitalConfigs](#capitalconfigs)
      - [universalTransfer](#universaltransfer)
      - [universalTransferHistory](#universaltransferhistory)
      - [assetDetail](#assetdetail)
      - [getBnbBurn](#getbnbburn)
      - [setBnbBurn](#setbnbburn)
      - [dustLog](#dustlog)
      - [dustTransfer](#dusttransfer)
      - [accountCoins](#accountcoins)
      - [lendingAccount](#lendingaccount)
      - [fundingWallet](#fundingwallet)
      - [apiPermission](#apipermission)
      - [orderListOco](#orderlistoco)
      - [orderListOto](#orderlistoto)
      - [orderListOtoco](#orderlistotoco)
      - [orderListOpo](#orderlistopo)
      - [orderListOpoco](#orderlistopoco)
      - [sorOrder](#sororder)
      - [sorOrderTest](#sorordertest)
      - [orderAmendKeepPriority](#orderamendkeeppriority)
      - [orderAmendments](#orderamendments)
      - [openOrderLists](#openorderlists)
      - [orderRateLimit](#orderratelimit)
      - [accountCommission](#accountcommission)
      - [myAllocations](#myallocations)
      - [myPreventedMatches](#mypreventedmatches)
      - [myFilters](#myfilters)
      - [Wallet endpoints](#wallet-endpoints)
      - [Convert endpoints](#convert-endpoints)
      - [Mining endpoints](#mining-endpoints)
    - [Margin](#margin)
      - [marginAccountInfo](#marginaccountinfo)
      - [marginLoan](#marginloan)
      - [marginRepay](#marginrepay)
      - [marginIsolatedAccount](#marginisolatedaccount)
      - [disableMarginAccount](#disablemarginaccount)
      - [enableMarginAccount](#enablemarginaccount)
      - [marginMaxBorrow](#marginmaxborrow)
      - [marginCreateIsolated](#margincreateisolated)
      - [marginIsolatedTransfer](#marginisolatedtransfer)
      - [marginIsolatedTransferHistory](#marginisolatedtransferhistory)
      - [marginOrder](#marginorder)
      - [marginCancelOrder](#margincancelorder)
      - [marginOrderOco](#marginorderoco)
      - [marginOpenOrders](#marginopenorders)
      - [marginCancelOpenOrders](#margincancelopenorders)
      - [marginGetOrder](#margingetorder)
      - [marginGetOrderOco](#margingetorderoco)
      - [More margin endpoints](#more-margin-endpoints)
    - [Portfolio Margin Endpoints](#portfolio-margin-endpoints)
      - [getPortfolioMarginAccountInfo](#getportfoliomarginaccountinfo)
      - [More portfolio margin (PM Pro) endpoints](#more-portfolio-margin-pm-pro-endpoints)
      - [PAPI (Portfolio Margin API) endpoints](#papi-portfolio-margin-api-endpoints)
    - [Futures Authenticated REST endpoints](#futures-authenticated-rest-endpoints)
      - [futuresOrder](#futuresorder)
      - [futuresUpdateOrder](#futuresupdateorder)
      - [futuresGetOrder](#futuresgetorder)
      - [futuresAllOrders](#futuresallorders)
      - [futuresBatchOrders](#futuresbatchorders)
      - [futuresCancelBatchOrders](#futurescancelbatchorders)
      - [futuresLeverage](#futuresleverage)
      - [futuresMarginType](#futuresmargintype)
      - [futuresPositionMargin](#futurespositionmargin)
      - [futuresMarginHistory](#futuresmarginhistory)
      - [futuresIncome](#futuresincome)
      - [futuresAccountBalance](#futuresaccountbalance)
      - [futuresUserTrades](#futuresusertrades)
      - [futuresLeverageBracket](#futuresleveragebracket)
      - [futuresOrderTest](#futuresordertest)
      - [futuresUpdateBatchOrders](#futuresupdatebatchorders)
      - [futuresOrderAmendments](#futuresorderamendments)
      - [futuresCountdownCancelAll](#futurescountdowncancelall)
      - [futuresOpenOrder](#futuresopenorder)
      - [futuresForceOrders](#futuresforceorders)
      - [futuresAdlQuantile](#futuresadlquantile)
      - [futuresPositionRiskV3](#futurespositionriskv3)
      - [futuresAccountInfoV3](#futuresaccountinfov3)
      - [futuresAccountBalanceV3](#futuresaccountbalancev3)
      - [futuresAccountConfig](#futuresaccountconfig)
      - [futuresSymbolConfig](#futuressymbolconfig)
      - [futuresApiTradingStatus](#futuresapitradingstatus)
      - [futuresOrderRateLimit](#futuresorderratelimit)
      - [futuresGetFeeBurn](#futuresgetfeeburn)
      - [futuresSetFeeBurn](#futuressetfeeburn)
      - [futuresPmAccountInfo](#futurespmaccountinfo)
      - [futuresStockContract](#futuresstockcontract)
      - [futuresOrderHistoryDownloadId](#futuresorderhistorydownloadid)
      - [futuresOrderHistoryDownloadLink](#futuresorderhistorydownloadlink)
      - [futuresTradeHistoryDownloadId](#futurestradehistorydownloadid)
      - [futuresTradeHistoryDownloadLink](#futurestradehistorydownloadlink)
      - [futuresIncomeHistoryDownloadId](#futuresincomehistorydownloadid)
      - [futuresIncomeHistoryDownloadLink](#futuresincomehistorydownloadlink)
      - [futuresConvertGetQuote](#futuresconvertgetquote)
      - [futuresConvertAcceptQuote](#futuresconvertacceptquote)
      - [futuresConvertOrderStatus](#futuresconvertorderstatus)
    - [Delivery Authenticated REST endpoints](#delivery-authenticated-rest-endpoints)
      - [deliveryGetOrder](#deliverygetorder)
      - [deliveryAllOrders](#deliveryallorders)
      - [deliveryBatchOrders](#deliverybatchorders)
      - [deliveryCancelBatchOrders](#deliverycancelbatchorders)
      - [deliveryLeverage](#deliveryleverage)
      - [deliveryMarginType](#deliverymargintype)
      - [deliveryPositionMargin](#deliverypositionmargin)
      - [deliveryMarginHistory](#deliverymarginhistory)
      - [deliveryIncome](#deliveryincome)
      - [deliveryAccountBalance](#deliveryaccountbalance)
      - [deliveryUserTrades](#deliveryusertrades)
      - [deliveryLeverageBracket](#deliveryleveragebracket)
      - [deliveryUpdateOrder](#deliveryupdateorder)
      - [deliveryUpdateBatchOrders](#deliveryupdatebatchorders)
      - [deliveryOrderAmendments](#deliveryorderamendments)
      - [deliveryCountdownCancelAll](#deliverycountdowncancelall)
      - [deliveryOpenOrder](#deliveryopenorder)
      - [deliveryForceOrders](#deliveryforceorders)
      - [deliveryAdlQuantile](#deliveryadlquantile)
      - [deliveryCreateAlgoOrder](#deliverycreatealgoorder)
      - [deliveryCancelAlgoOrder](#deliverycancelalgoorder)
      - [deliveryCancelAllAlgoOpenOrders](#deliverycancelallalgoopenorders)
      - [deliveryGetAlgoOrder](#deliverygetalgoorder)
      - [deliveryGetOpenAlgoOrders](#deliverygetopenalgoorders)
      - [deliveryGetAllAlgoOrders](#deliverygetallalgoorders)
      - [deliveryLeverageBracketV2](#deliveryleveragebracketv2)
      - [deliveryCommissionRate](#deliverycommissionrate)
      - [deliveryOrderHistoryDownloadId](#deliveryorderhistorydownloadid)
      - [deliveryOrderHistoryDownloadLink](#deliveryorderhistorydownloadlink)
      - [deliveryTradeHistoryDownloadId](#deliverytradehistorydownloadid)
      - [deliveryTradeHistoryDownloadLink](#deliverytradehistorydownloadlink)
      - [deliveryIncomeHistoryDownloadId](#deliveryincomehistorydownloadid)
      - [deliveryIncomeHistoryDownloadLink](#deliveryincomehistorydownloadlink)
    - [WebSockets](#websockets)
      - [depth](#depth)
      - [customSubStream](#customsubstream)
      - [partialDepth](#partialdepth)
      - [ticker](#ticker)
      - [allTickers](#alltickers)
      - [miniTicker](#miniticker)
      - [allMiniTickers](#allminitickers)
      - [bookTicker](#bookticker-1)
      - [candles](#candles-1)
      - [trades](#trades-1)
      - [aggTrades](#aggtrades-1)
      - [user](#user)
    - [Futures WebSockets](#futures-websockets)
      - [futuresDepth](#futuresdepth)
      - [futuresPartialDepth](#futurespartialdepth)
      - [futuresTicker](#futuresticker)
      - [futuresAllTickers](#futuresalltickers)
      - [futuresCandles](#futurescandles)
      - [futuresAggTrades](#futuresaggtrades)
      - [futuresLiquidations](#futuresliquidations)
      - [futuresAllLiquidations](#futuresallliquidations)
      - [futuresCustomSubStream](#futurescustomsubstream)
      - [futuresUser](#futuresuser)
    - [Delivery WebSockets](#delivery-websockets)
      - [deliveryDepth](#deliverydepth)
      - [deliveryPartialDepth](#deliverypartialdepth)
      - [deliveryTicker](#deliveryticker)
      - [deliveryAllTickers](#deliveryalltickers)
      - [deliveryCandles](#deliverycandles)
      - [deliveryAggTrades](#deliveryaggtrades)
      - [deliveryCustomSubStream](#deliverycustomsubstream)
      - [deliveryUser](#deliveryuser)
      - [Common](#common)
      - [getInfo](#getinfo)
    - [ErrorCodes](#errorcodes)

### Init

| Param       | Type     | Required | Info                                         |
| ----------- | -------- | -------- | -------------------------------------------- |
| apiKey      | String   | false    | Required when making private calls           |
| apiSecret   | String   | false    | Required when making private calls           |
| privateKey  | String   | false    | Required when using RSA/Ed25519 calls        |
| getTime     | Function | false    | Time generator, defaults to () => Date.now() |
| httpBase    | String   | false    | Changes the default endpoint                 |
| httpFutures | String   | false    | Changes the default endpoint                 |
| wsBase      | String   | false    | Changes the default endpoint                 |
| wsFutures   | String   | false    | Changes the default endpoint                 |
| httpDelivery | String  | false    | Changes the default COIN-M futures endpoint  |
| httpPortfolioMargin | String | false | Changes the default portfolio margin (PAPI) endpoint |
| testnet     | Boolean  | false    | Use the Binance demo trading environment (spot, USDⓈ-M and COIN-M futures) |
| proxy       | String   | false    | HTTP(S) proxy URL (Node.js only)             |
| timeout     | Number   | false    | Milliseconds before a REST request is aborted and its promise rejected, no timeout by default. An order can still have been placed when its request times out |

List parameters such as `symbols`, `orderIdList` or `batchOrders` can be passed as plain arrays, they are JSON-encoded automatically:

```js
await client.exchangeInfo({ symbols: ['BTCUSDT', 'ETHUSDT'] })
await client.futuresCancelBatchOrders({ symbol: 'BTCUSDT', orderIdList: [123, 456] })
```

### Public REST Endpoints

#### ping

Test connectivity to the API.

```js
console.log(await client.ping())
```

#### time

Test connectivity to the Rest API and get the current server time.

```js
console.log(await client.time())
```

<details>
<summary>Output</summary>

```js
1508478457643
```

</details>

#### exchangeInfo

Get the current exchange trading rules and symbol information. You can optionally
pass a symbol to only retrieve info of this specific one.

```js
console.log(await client.exchangeInfo())
```

| Param  | Type   | Required | Default |
| ------ | ------ | -------- | ------- |
| symbol | String | false    |         |

<details>
<summary>Output</summary>

```js
{
  "timezone": "UTC",
  "serverTime": 1508631584636,
  "rateLimits": [
    {
      "rateLimitType": "REQUEST_WEIGHT",
      "interval": "MINUTE",
      "intervalNum": 1,
      "limit": 1200
    },
    {
      "rateLimitType": "ORDERS",
      "interval": "SECOND",
      "intervalNum": 1,
      "limit": 10
    },
    {
      "rateLimitType": "ORDERS",
      "interval": "DAY",
      "intervalNum": 1,
      "limit": 100000
    }
  ],
  "exchangeFilters": [],
  "symbols": [{
    "symbol": "ETHBTC",
    "status": "TRADING",
    "baseAsset": "ETH",
    "baseAssetPrecision": 8,
    "quoteAsset": "BTC",
    "quotePrecision": 8,
    "orderTypes": ["LIMIT", "MARKET"],
    "icebergAllowed": false,
    "filters": [{
      "filterType": "PRICE_FILTER",
      "minPrice": "0.00000100",
      "maxPrice": "100000.00000000",
      "tickSize": "0.00000100"
    }, {
      "filterType": "LOT_SIZE",
      "minQty": "0.00100000",
      "maxQty": "100000.00000000",
      "stepSize": "0.00100000"
    }, {
      "filterType": "MIN_NOTIONAL",
      "minNotional": "0.00100000"
    }]
  }]
}
```

</details>

#### book

Get the order book for a symbol.

```js
console.log(await client.book({ symbol: 'ETHBTC' }))
```

| Param  | Type   | Required | Default |
| ------ | ------ | -------- | ------- |
| symbol | String | true     |
| limit  | Number | false    | `100`   |

<details>
<summary>Output</summary>

```js
{
  lastUpdateId: 17647759,
  asks:
   [
     { price: '0.05411500', quantity: '5.55000000' },
     { price: '0.05416700', quantity: '11.80100000' }
   ],
  bids:
   [
     { price: '0.05395500', quantity: '2.70000000' },
     { price: '0.05395100', quantity: '11.84100000' }
   ]
}
```

</details>

#### candles

Retrieves Candlestick for a symbol. Candlesticks are uniquely identified by their open time.

```js
console.log(await client.candles({ symbol: 'ETHBTC' }))
```

| Param     | Type   | Required | Default | Description                                                                                    |
| --------- | ------ | -------- | ------- | ---------------------------------------------------------------------------------------------- |
| symbol    | String | true     |
| interval  | String | false    | `5m`    | `1m`, `3m`, `5m`, `15m`, `30m`, `1h`, `2h`,<br>`4h`, `6h`, `8h`, `12h`, `1d`, `3d`, `1w`, `1M` |
| limit     | Number | false    | `500`   | Max `1000`                                                                                     |
| startTime | Number | false    |
| endTime   | Number | false    |

<details>
<summary>Output</summary>

```js
;[
  {
    openTime: 1508328900000,
    open: '0.05655000',
    high: '0.05656500',
    low: '0.05613200',
    close: '0.05632400',
    volume: '68.88800000',
    closeTime: 1508329199999,
    quoteAssetVolume: '2.29500857',
    trades: 85,
    baseAssetVolume: '40.61900000',
  },
]
```

</details>

#### aggTrades

Get compressed, aggregate trades. Trades that fill at the time, from the same order, with the same price will have the quantity aggregated.

```js
console.log(await client.aggTrades({ symbol: 'ETHBTC' }))
```

| Param     | Type   | Required | Default | Description                                              |
| --------- | ------ | -------- | ------- | -------------------------------------------------------- |
| symbol    | String | true     |
| fromId    | String | false    |         | ID to get aggregate trades from INCLUSIVE.               |
| startTime | Number | false    |         | Timestamp in ms to get aggregate trades from INCLUSIVE.  |
| endTime   | Number | false    |         | Timestamp in ms to get aggregate trades until INCLUSIVE. |
| limit     | Number | false    | `500`   | Max `500`                                                |

Note: If both `startTime` and `endTime` are sent, `limit` should not be sent AND the distance between `startTime` and `endTime` must be less than 1 hour.

Note: If `frondId`, `startTime`, and `endTime` are not sent, the most recent aggregate trades will be returned.

<details>
<summary>Output</summary>

```js
;[
  {
    aggId: 2107132,
    symbol: 'ETHBTC',
    price: '0.05390400',
    quantity: '1.31000000',
    firstId: 2215345,
    lastId: 2215345,
    timestamp: 1508478599481,
    isBuyerMaker: true,
    wasBestPrice: true,
  },
]
```

</details>

#### trades

Get recent trades of a symbol.

```js
console.log(await client.trades({ symbol: 'ETHBTC' }))
```

| Param  | Type   | Required | Default | Description |
| ------ | ------ | -------- | ------- | ----------- |
| symbol | String | true     |
| limit  | Number | false    | `500`   | Max `500`   |

<details>
<summary>Output</summary>

```js
;[
  {
    id: 28457,
    price: '4.00000100',
    qty: '12.00000000',
    time: 1499865549590,
    isBuyerMaker: true,
    isBestMatch: true,
  },
]
```

</details>

#### dailyStats

24 hour price change statistics, not providing a symbol will return all tickers and is resource-expensive.

```js
console.log(await client.dailyStats({ symbol: 'ETHBTC' }))
```

| Param  | Type   | Required |
| ------ | ------ | -------- |
| symbol | String | false    |

<details>
<summary>Output</summary>

```js
{
  symbol: 'ETHBTC',
  priceChange: '-0.00112000',
  priceChangePercent: '-1.751',
  weightedAvgPrice: '0.06324784',
  prevClosePrice: '0.06397400',
  lastPrice: '0.06285500',
  lastQty: '0.63500000',
  bidPrice: '0.06285500',
  bidQty: '0.81900000',
  askPrice: '0.06291900',
  askQty: '2.93800000',
  openPrice: '0.06397500',
  highPrice: '0.06419100',
  lowPrice: '0.06205300',
  volume: '126240.37200000',
  quoteVolume: '7984.43091340',
  openTime: 1521622289427,
  closeTime: 1521708689427,
  firstId: 45409308, // First tradeId
  lastId: 45724293, // Last tradeId
  count: 314986 // Trade count
}
```

</details>

#### avgPrice

Current average price for a symbol.

```js
console.log(await client.avgPrice({ symbol: 'ETHBTC' }))
```

| Param  | Type   | Required |
| ------ | ------ | -------- |
| symbol | String | true     |

<details>
<summary>Output</summary>

```js
{
  "mins": 5,
  "price": "9.35751834"
}
```

</details>

#### prices

Latest price for a symbol, not providing the symbol will return prices for all symbols.

```js
console.log(await client.prices())
```

| Param  | Type   | Required |
| ------ | ------ | -------- |
| symbol | String | false    |

<details>
<summary>Output</summary>

```js
{
  ETHBTC: '0.05392500',
  LTCBTC: '0.01041100',
  ...
}
```

</details>

#### allBookTickers

Best price/qty on the order book for all symbols.

```js
console.log(await client.allBookTickers())
```

<details>
<summary>Output</summary>

```js
{
  DASHBTC: {
    symbol: 'DASHBTC',
    bidPrice: '0.04890400',
    bidQty: '0.74100000',
    askPrice: '0.05230000',
    askQty: '0.79900000'
  },
  DASHETH: {
    symbol: 'DASHETH',
    bidPrice: '0.89582000',
    bidQty: '0.63300000',
    askPrice: '1.02328000',
    askQty: '0.99900000'
  }
  ...
}
```

</details>

#### executionRules

Query Execution Rules. Calls `GET /api/v3/executionRules`.

```js
console.log(
  await client.executionRules({
    symbol: 'BTCUSDT',
  }),
)
```

| Param | Type | Mandatory | Description |
| --- | --- | --- | --- |
| symbol | string | NO | Query for specified symbol. |
| symbols | Array<string> | NO | Query for multiple symbols. |
| symbolStatus | enum | NO | Query for all symbols with the specified status. |

<details>
<summary>Output</summary>

```js
{
  "symbolRules": [
    {
      "symbol": "BTCUSDT",
      "rules": [
        {
          "ruleType": "PRICE_RANGE",
          "bidLimitMultUp": "1.1500",
          "bidLimitMultDown": "0.8500",
          "askLimitMultUp": "1.1500",
          "askLimitMultDown": "0.8500"
        }
      ]
    }
  ]
}
```

</details>

#### uiCandles

UIKlines. Calls `GET /api/v3/uiKlines`.

```js
console.log(
  await client.uiCandles({
    symbol: 'BTCUSDT',
    interval: '1h',
    limit: 2,
  }),
)
```

| Param | Type | Mandatory | Description |
| --- | --- | --- | --- |
| symbol | string | YES |  |
| interval | enum | YES |  |
| startTime | number | NO |  |
| endTime | number | NO |  |
| timeZone | string | NO | Default: 0 (UTC) |
| limit | number | NO |  |

<details>
<summary>Output</summary>

```js
[
  {
    "openTime": 1796886000000,
    "open": "48840.15000000",
    "high": "48883.20000000",
    "low": "48392.09000000",
    "close": "48494.71000000",
    "volume": "1103.51209000",
    "closeTime": 1796889599999,
    "quoteVolume": "53583145.26587340",
    "trades": 37933,
    "baseAssetVolume": "425.08892000",
    "quoteAssetVolume": "20643802.88101450"
  },
  {
    "openTime": 1796889600000,
    "open": "48477.45000000",
    "high": "48520.64000000",
    "low": "47634.89000000",
    "close": "47685.61000000",
    "volume": "1669.55501000",
    "closeTime": 1796893199999,
    "quoteVolume": "80293447.84343780",
    "trades": 56555,
    "baseAssetVolume": "660.27835000",
    "quoteAssetVolume": "31766823.30800100"
  }
]
```

</details>

#### ticker24hr

24hr ticker price change statistics. Calls `GET /api/v3/ticker/24hr`.

```js
console.log(
  await client.ticker24hr({
    symbol: 'BTCUSDT',
  }),
)
```

| Param | Type | Mandatory | Description |
| --- | --- | --- | --- |
| symbol | string | NO | Either `symbol` or `symbols` must be provided |
| symbols | Array<string> | NO | Either `symbol` or `symbols` must be provided |
| type | enum | NO |  |
| symbolStatus | enum | NO |  |

<details>
<summary>Output</summary>

```js
{
  "symbol": "BTCUSDT",
  "priceChange": "-824.13000000",
  "priceChangePercent": "-1.700",
  "weightedAvgPrice": "49646.24962247",
  "prevClosePrice": "48485.27000000",
  "lastPrice": "47661.14000000",
  "lastQty": "0.11956000",
  "bidPrice": "47656.52000000",
  "bidQty": "0.01993000",
  "askPrice": "47661.14000000",
  "askQty": "1.47528000",
  "openPrice": "48485.27000000",
  "highPrice": "51063.14000000",
  "lowPrice": "47634.89000000",
  "volume": "45210.59662000",
  "quoteVolume": "2244536565.37713870",
  "openTime": 1796806355946,
  "closeTime": 1796892755946,
  "firstId": 375757718,
  "lastId": 377212995,
  "count": 1455278
}
```

</details>

#### tickerPrice

Symbol price ticker. Calls `GET /api/v3/ticker/price`.

```js
console.log(
  await client.tickerPrice({
    symbol: 'BTCUSDT',
  }),
)
```

| Param | Type | Mandatory | Description |
| --- | --- | --- | --- |
| symbol | string | NO | Parameter symbol and symbols cannot be used in combination. |
| symbols | Array<string> | NO | Parameter symbol and symbols cannot be used in combination. |
| symbolStatus | enum | NO | Filters for symbols that have this `tradingStatus`. |

<details>
<summary>Output</summary>

```js
{
  "symbol": "BTCUSDT",
  "price": "47656.43000000"
}
```

</details>

#### bookTicker

Symbol order book ticker. Calls `GET /api/v3/ticker/bookTicker`.

```js
console.log(
  await client.bookTicker({
    symbol: 'BTCUSDT',
  }),
)
```

| Param | Type | Mandatory | Description |
| --- | --- | --- | --- |
| symbol | string | NO | Parameter symbol and symbols cannot be used in combination. |
| symbols | Array<string> | NO | Parameter symbol and symbols cannot be used in combination. |
| symbolStatus | enum | NO | Filters for symbols that have this `tradingStatus`. |

<details>
<summary>Output</summary>

```js
{
  "symbol": "BTCUSDT",
  "bidPrice": "47660.06000000",
  "bidQty": "0.00382000",
  "askPrice": "47660.07000000",
  "askQty": "3.61222000"
}
```

</details>

#### rollingWindowTicker

Rolling window price change statistics. Calls `GET /api/v3/ticker`.

```js
console.log(
  await client.rollingWindowTicker({
    symbol: 'BTCUSDT',
    windowSize: '4h',
  }),
)
```

| Param | Type | Mandatory | Description |
| --- | --- | --- | --- |
| symbol | string | NO | Either `symbol` or `symbols` must be provided |
| symbols | Array<string> | NO | Either `symbol` or `symbols` must be provided |
| windowSize | enum | NO | Units cannot be combined (e.g. `1d2h` is not allowed). |
| type | enum | NO |  |
| symbolStatus | enum | NO |  |

<details>
<summary>Output</summary>

```js
{
  "symbol": "BTCUSDT",
  "priceChange": "-1275.73000000",
  "priceChangePercent": "-2.607",
  "weightedAvgPrice": "48500.30742819",
  "openPrice": "48936.86000000",
  "highPrice": "48969.47000000",
  "lowPrice": "47634.89000000",
  "lastPrice": "47661.13000000",
  "volume": "5600.76553000",
  "quoteVolume": "271638850.03818510",
  "openTime": 1796878320000,
  "closeTime": 1796892757863,
  "firstId": 377025155,
  "lastId": 377212972,
  "count": 187818
}
```

</details>

#### tradingDayTicker

Trading Day Ticker. Calls `GET /api/v3/ticker/tradingDay`.

```js
console.log(
  await client.tradingDayTicker({
    symbol: 'BTCUSDT',
  }),
)
```

| Param | Type | Mandatory | Description |
| --- | --- | --- | --- |
| symbol | string | NO | Either `symbol` or `symbols` must be provided. |
| symbols | Array<string> | NO | Either `symbol` or `symbols` must be provided. |
| timeZone | string | NO | Default: 0 (UTC) |
| type | enum | NO |  |
| symbolStatus | enum | NO | Filters for symbols that have this `tradingStatus`. |

<details>
<summary>Output</summary>

```js
{
  "symbol": "BTCUSDT",
  "priceChange": "-2771.87000000",
  "priceChangePercent": "-5.496",
  "weightedAvgPrice": "48931.95886271",
  "openPrice": "50431.94000000",
  "highPrice": "50431.95000000",
  "lowPrice": "47634.89000000",
  "lastPrice": "47660.07000000",
  "volume": "12446.20710000",
  "quoteVolume": "609017293.81393190",
  "openTime": 1796860800000,
  "closeTime": 1796947199999,
  "firstId": 376786810,
  "lastId": 377213038,
  "count": 426229
}
```

</details>

#### referencePrice

Query Reference Price. Calls `GET /api/v3/referencePrice`.

```js
console.log(
  await client.referencePrice({
    symbol: 'BTCUSDT',
  }),
)
```

| Param | Type | Mandatory | Description |
| --- | --- | --- | --- |
| symbol | string | YES |  |

<details>
<summary>Output</summary>

```js
{
  "symbol": "BTCUSDT",
  "referencePrice": "47779.12486829",
  "timestamp": 1796892757933
}
```

</details>

#### referencePriceCalculation

Query Reference Price Calculation. Calls `GET /api/v3/referencePrice/calculation`.

```js
console.log(
  await client.referencePriceCalculation({
    symbol: 'BTCUSDT',
  }),
)
```

| Param | Type | Mandatory | Description |
| --- | --- | --- | --- |
| symbol | string | YES |  |
| symbolStatus | enum | NO | Supported values: `TRADING`, `HALT`, `BREAK`, `CANCEL_ONLY` |

<details>
<summary>Output</summary>

```js
{
  "symbol": "BTCUSDT",
  "calculationType": "ARITHMETIC_MEAN",
  "bucketCount": 80,
  "bucketWidthMs": 3750
}
```

</details>

#### historicalBlockTrades

Historical Block Trades. Calls `GET /api/v3/historicalBlockTrades`.

```js
console.log(
  await client.historicalBlockTrades({
    symbol: 'BTCUSDT',
    fromId: 0,
    limit: 5,
  }),
)
```

| Param | Type | Mandatory | Description |
| --- | --- | --- | --- |
| symbol | string | YES |  |
| fromId | number | YES | Block trade ID to fetch from |
| limit | number | NO | Default: 500; Maximum: 1000 |

### Futures Public REST Endpoints

#### futures ping

Test connectivity to the API.

```js
console.log(await client.futuresPing())
```

#### futures time

Test connectivity to the Rest API and get the current server time.

```js
console.log(await client.futuresTime())
```

<details>
<summary>Output</summary>

```js
1508478457643
```

</details>

#### futures exchangeInfo

Get the current exchange trading rules and symbol information.

```js
console.log(await client.futuresExchangeInfo())
```

<details>
<summary>Output</summary>

```js
{
  "timezone": "UTC",
  "serverTime": 1508631584636,
  "rateLimits": [
    {
      "rateLimitType": "REQUEST_WEIGHT",
      "interval": "MINUTE",
      "intervalNum": 1,
      "limit": 1200
    },
    {
      "rateLimitType": "ORDERS",
      "interval": "SECOND",
      "intervalNum": 1,
      "limit": 10
    },
    {
      "rateLimitType": "ORDERS",
      "interval": "DAY",
      "intervalNum": 1,
      "limit": 100000
    }
  ],
  "exchangeFilters": [],
  "symbols": [...]
}
```

</details>

#### futures book

Get the order book for a symbol.

```js
console.log(await client.futuresBook({ symbol: 'BTCUSDT' }))
```

| Param  | Type   | Required | Default |
| ------ | ------ | -------- | ------- |
| symbol | String | true     |
| limit  | Number | false    | `100`   |

<details>
<summary>Output</summary>

```js
{
  lastUpdateId: 17647759,
  asks:
   [
     { price: '8000.05411500', quantity: '54.55000000' },
     { price: '8000.05416700', quantity: '1111.80100000' }
   ],
  bids:
   [
     { price: '8000.05395500', quantity: '223.70000000' },
     { price: '8000.05395100', quantity: '1134.84100000' }
   ]
}
```

</details>

#### futures candles

Retrieves Candlestick for a symbol. Candlesticks are uniquely identified by their open time.

```js
console.log(await client.futuresCandles({ symbol: 'BTCUSDT' }))
```

| Param     | Type   | Required | Default | Description                                                                                    |
| --------- | ------ | -------- | ------- | ---------------------------------------------------------------------------------------------- |
| symbol    | String | true     |
| interval  | String | false    | `5m`    | `1m`, `3m`, `5m`, `15m`, `30m`, `1h`, `2h`,<br>`4h`, `6h`, `8h`, `12h`, `1d`, `3d`, `1w`, `1M` |
| limit     | Number | false    | `500`   | Max `1000`                                                                                     |
| startTime | Number | false    |
| endTime   | Number | false    |

<details>
<summary>Output</summary>

```js
;[
  {
    openTime: 1508328900000,
    open: '0.05655000',
    high: '0.05656500',
    low: '0.05613200',
    close: '0.05632400',
    volume: '68.88800000',
    closeTime: 1508329199999,
    quoteAssetVolume: '2.29500857',
    trades: 85,
    baseAssetVolume: '40.61900000',
  },
]
```

</details>

#### futures aggTrades

Get compressed, aggregate trades. Trades that fill at the time, from the same order, with the same price will have the quantity aggregated.

```js
console.log(await client.futuresAggTrades({ symbol: 'ETHBTC' }))
```

| Param     | Type   | Required | Default | Description                                              |
| --------- | ------ | -------- | ------- | -------------------------------------------------------- |
| symbol    | String | true     |         |                                                          |
| fromId    | String | false    |         | ID to get aggregate trades from INCLUSIVE.               |
| startTime | Number | false    |         | Timestamp in ms to get aggregate trades from INCLUSIVE.  |
| endTime   | Number | false    |         | Timestamp in ms to get aggregate trades until INCLUSIVE. |
| limit     | Number | false    | `500`   | Max `500`                                                |

Note: If both `startTime` and `endTime` are sent, `limit` should not be sent AND the distance between `startTime` and `endTime` must be less than 24 hours.

Note: If `frondId`, `startTime`, and `endTime` are not sent, the most recent aggregate trades will be returned.

<details>
<summary>Output</summary>

```js
;[
  {
    aggId: 2107132,
    price: '0.05390400',
    quantity: '1.31000000',
    firstId: 2215345,
    lastId: 2215345,
    timestamp: 1508478599481,
    isBuyerMaker: true,
    wasBestPrice: true,
  },
]
```

</details>

#### futures trades

Get recent trades of a symbol.

```js
console.log(await client.futuresTrades({ symbol: 'ETHBTC' }))
```

| Param  | Type   | Required | Default | Description |
| ------ | ------ | -------- | ------- | ----------- |
| symbol | String | true     |
| limit  | Number | false    | `500`   | Max `500`   |

<details>
<summary>Output</summary>

```js
;[
  {
    id: 28457,
    price: '4.00000100',
    qty: '12.00000000',
    time: 1499865549590,
    isBuyerMaker: true,
    isBestMatch: true,
  },
]
```

</details>

#### futures dailyStats

24 hour price change statistics, not providing a symbol will return all tickers and is resource-expensive.

```js
console.log(await client.futuresDailyStats({ symbol: 'ETHBTC' }))
```

| Param  | Type   | Required |
| ------ | ------ | -------- |
| symbol | String | false    |

<details>
<summary>Output</summary>

```js
{
  symbol: 'BTCUSDT',
  priceChange: '-0.00112000',
  priceChangePercent: '-1.751',
  weightedAvgPrice: '0.06324784',
  prevClosePrice: '0.06397400',
  lastPrice: '0.06285500',
  lastQty: '0.63500000',
  bidPrice: '0.06285500',
  bidQty: '0.81900000',
  askPrice: '0.06291900',
  askQty: '2.93800000',
  openPrice: '0.06397500',
  highPrice: '0.06419100',
  lowPrice: '0.06205300',
  volume: '126240.37200000',
  quoteVolume: '7984.43091340',
  openTime: 1521622289427,
  closeTime: 1521708689427,
  firstId: 45409308, // First tradeId
  lastId: 45724293, // Last tradeId
  count: 314986 // Trade count
}
```

</details>

#### futures prices

Latest price for symbol, not providing a symbol will return latest price for all symbols and is resource-expensive.

```js
console.log(await client.futuresPrices())
```

| Param  | Type   | Required |
| ------ | ------ | -------- |
| symbol | String | false    |

<details>
<summary>Output</summary>

```js
{
  BTCUSDT: '8590.05392500',
  ETHUSDT: '154.1100',
  ...
}
```

</details>

#### futures allBookTickers

Best price/qty on the order book for all symbols.

```js
console.log(await client.futuresAllBookTickers())
```

<details>
<summary>Output</summary>

```js
{
  BTCUSDT: {
    symbol: 'BTCUSDT',
    bidPrice: '0.04890400',
    bidQty: '0.74100000',
    askPrice: '0.05230000',
    askQty: '0.79900000'
  },
  ETHUSDT: {
    symbol: 'ETHUSDT',
    bidPrice: '0.89582000',
    bidQty: '0.63300000',
    askPrice: '1.02328000',
    askQty: '0.99900000'
  }
  ...
}
```

</details>

#### futures markPrice

Mark Price and Funding Rate.

```js
console.log(await client.futuresMarkPrice())
```

<details>
<summary>Output</summary>

```js
{
    "symbol": "BTCUSDT",
    "markPrice": "11012.80409769",
    "lastFundingRate": "-0.03750000",
    "nextFundingTime": 1562569200000,
    "time": 1562566020000
}
```

</details>

#### futures AllForceOrders

Get all Liquidation Orders.

```js
console.log(await client.futuresAllForceOrders())
```

| Param     | Type   | Required |
| --------- | ------ | -------- |
| symbol    | String | false    |
| startTime | Long   | false    |
| endTime   | Long   | false    |
| limit     | Long   | false    |

<details>
<summary>Output</summary>

```js
;[
  {
    symbol: 'BTCUSDT', // SYMBOL
    price: '7918.33', // ORDER_PRICE
    origQty: '0.014', // ORDER_AMOUNT
    executedQty: '0.014', // FILLED_AMOUNT
    avragePrice: '7918.33', // AVG_PRICE
    status: 'FILLED', // STATUS
    timeInForce: 'IOC', // TIME_IN_FORCE
    type: 'LIMIT',
    side: 'SELL', // DIRECTION
    time: 1568014460893,
  },
]
```

</details>

#### futuresTradesHistory

Old Trades Lookup. Calls `GET /fapi/v1/historicalTrades`.

```js
console.log(
  await client.futuresTradesHistory({
    symbol: 'BTCUSDT',
    limit: 5,
  }),
)
```

| Param | Type | Mandatory | Description |
| --- | --- | --- | --- |
| symbol | string | YES |  |
| limit | number | NO |  |
| fromId | number | NO | TradeId to fetch from. Default gets most recent trades. |

<details>
<summary>Output</summary>

```js
[
  {
    "id": 567700471,
    "price": "47792.60",
    "qty": "0.0001",
    "quoteQty": "4.77",
    "time": 1796892766930,
    "isBuyerMaker": true,
    "isRPITrade": false
  },
  {
    "id": 567700472,
    "price": "47792.60",
    "qty": "0.0010",
    "quoteQty": "47.79",
    "time": 1796892767034,
    "isBuyerMaker": true,
    "isRPITrade": false
  }
]
```

</details>

#### futuresContinuousCandles

Continuous Contract Kline/Candlestick Data. Calls `GET /fapi/v1/continuousKlines`.

```js
console.log(
  await client.futuresContinuousCandles({
    pair: 'BTCUSDT',
    contractType: 'PERPETUAL',
    interval: '1h',
    limit: 2,
  }),
)
```

| Param | Type | Mandatory | Description |
| --- | --- | --- | --- |
| pair | string | YES | After CM migration, accepts both UM and CM pair values. |
| contractType | enum | YES | Futurestype |
| interval | enum | YES |  |
| startTime | number | NO | Start time |
| endTime | number | NO | End time |
| limit | number | NO |  |

<details>
<summary>Output</summary>

```js
[
  {
    "openTime": 1796886000000,
    "open": "48797.10",
    "high": "48826.20",
    "low": "48467.90",
    "close": "48478.40",
    "volume": "125945.6086",
    "closeTime": 1796889599999,
    "quoteVolume": "6119137339.093080",
    "trades": 17283,
    "baseAssetVolume": "26124.0357",
    "quoteAssetVolume": "1269889051.161830"
  },
  {
    "openTime": 1796889600000,
    "open": "48478.40",
    "high": "48491.20",
    "low": "47682.60",
    "close": "47682.60",
    "volume": "152188.6730",
    "closeTime": 1796893199999,
    "quoteVolume": "7334288494.250590",
    "trades": 20342,
    "baseAssetVolume": "21942.8502",
    "quoteAssetVolume": "1058163565.789780"
  }
]
```

</details>

#### futuresPremiumIndexCandles

Premium index Kline Data. Calls `GET /fapi/v1/premiumIndexKlines`.

```js
console.log(
  await client.futuresPremiumIndexCandles({
    symbol: 'BTCUSDT',
    interval: '1h',
    limit: 2,
  }),
)
```

| Param | Type | Mandatory | Description |
| --- | --- | --- | --- |
| symbol | string | YES | After CM migration, accepts both UM and CM symbols. |
| interval | enum | YES |  |
| startTime | number | NO | Start time |
| endTime | number | NO | End time |
| limit | number | NO |  |

<details>
<summary>Output</summary>

```js
[
  {
    "openTime": 1796886000000,
    "open": "-0.00076093",
    "high": "0.00154311",
    "low": "-0.00105930",
    "close": "-0.00017189",
    "volume": "0",
    "closeTime": 1796889599999,
    "quoteVolume": "0",
    "trades": 60,
    "baseAssetVolume": "0",
    "quoteAssetVolume": "0"
  },
  {
    "openTime": 1796889600000,
    "open": "-0.00009823",
    "high": "0.00240095",
    "low": "-0.00161466",
    "close": "0.00102057",
    "volume": "0",
    "closeTime": 1796893199999,
    "quoteVolume": "0",
    "trades": 53,
    "baseAssetVolume": "0",
    "quoteAssetVolume": "0"
  }
]
```

</details>

#### futuresPriceTicker

Symbol Price Ticker V2. Calls `GET /fapi/v2/ticker/price`.

```js
console.log(
  await client.futuresPriceTicker({
    symbol: 'BTCUSDT',
  }),
)
```

| Param | Type | Mandatory | Description |
| --- | --- | --- | --- |
| symbol | string | NO |  |

<details>
<summary>Output</summary>

```js
{
  "symbol": "BTCUSDT",
  "price": "47678.60",
  "time": 1796892768149
}
```

</details>

#### futuresFundingInfo

Get Funding Rate Info. Calls `GET /fapi/v1/fundingInfo`.

```js
console.log(
  await client.futuresFundingInfo(),
)
```

<details>
<summary>Output</summary>

```js
[
  {
    "symbol": "SUSHIUSDT",
    "adjustedFundingRateCap": "0.0075",
    "adjustedFundingRateFloor": "-0.0075",
    "fundingIntervalHours": 8,
    "disclaimer": true,
    "updateTime": null
  },
  {
    "symbol": "CGPTUSDT",
    "adjustedFundingRateCap": "0.0075",
    "adjustedFundingRateFloor": "-0.0075",
    "fundingIntervalHours": 8,
    "disclaimer": true,
    "updateTime": null
  }
]
```

</details>

#### futuresOpenInterest

Open Interest. Calls `GET /fapi/v1/openInterest`.

```js
console.log(
  await client.futuresOpenInterest({
    symbol: 'BTCUSDT',
  }),
)
```

| Param | Type | Mandatory | Description |
| --- | --- | --- | --- |
| symbol | string | YES |  |

<details>
<summary>Output</summary>

```js
{
  "symbol": "BTCUSDT",
  "openInterest": "540084423.7971",
  "time": 1796892761136
}
```

</details>

#### futuresOpenInterestHistory

Open Interest Statistics. Calls `GET /futures/data/openInterestHist`.

```js
console.log(
  await client.futuresOpenInterestHistory({
    symbol: 'BTCUSDT',
    period: '5m',
    limit: 2,
  }),
)
```

| Param | Type | Mandatory | Description |
| --- | --- | --- | --- |
| symbol | string | YES |  |
| period | enum | YES |  |
| limit | number | NO |  |
| startTime | number | NO |  |
| endTime | number | NO |  |

<details>
<summary>Output</summary>

```js
[
  {
    "symbol": "BTCUSDT",
    "sumOpenInterest": "110160.00800000",
    "sumOpenInterestValue": "5288392820.70271600",
    "CMCCirculatingSupply": "20119925.00000000",
    "timestamp": 1796892300000
  },
  {
    "symbol": "BTCUSDT",
    "sumOpenInterest": "110259.50900000",
    "sumOpenInterestValue": "5258070935.87902100",
    "CMCCirculatingSupply": "20119925.00000000",
    "timestamp": 1796892600000
  }
]
```

</details>

#### futuresTopLongShortAccountRatio

Top Trader Long/Short Account Ratio. Calls `GET /futures/data/topLongShortAccountRatio`.

```js
console.log(
  await client.futuresTopLongShortAccountRatio({
    symbol: 'BTCUSDT',
    period: '5m',
    limit: 2,
  }),
)
```

| Param | Type | Mandatory | Description |
| --- | --- | --- | --- |
| symbol | string | YES |  |
| period | enum | YES |  |
| limit | number | NO |  |
| startTime | number | NO |  |
| endTime | number | NO |  |

<details>
<summary>Output</summary>

```js
[
  {
    "symbol": "BTCUSDT",
    "longAccount": "0.6755",
    "longShortRatio": "2.0817",
    "shortAccount": "0.3245",
    "timestamp": 1796892300000
  },
  {
    "symbol": "BTCUSDT",
    "longAccount": "0.6753",
    "longShortRatio": "2.0798",
    "shortAccount": "0.3247",
    "timestamp": 1796892600000
  }
]
```

</details>

#### futuresTopLongShortPositionRatio

Top Trader Long/Short Position Ratio. Calls `GET /futures/data/topLongShortPositionRatio`.

```js
console.log(
  await client.futuresTopLongShortPositionRatio({
    symbol: 'BTCUSDT',
    period: '5m',
    limit: 2,
  }),
)
```

| Param | Type | Mandatory | Description |
| --- | --- | --- | --- |
| symbol | string | YES |  |
| period | enum | YES |  |
| limit | number | NO |  |
| startTime | number | NO |  |
| endTime | number | NO |  |

<details>
<summary>Output</summary>

```js
[
  {
    "symbol": "BTCUSDT",
    "longAccount": "0.6182",
    "longShortRatio": "1.6191",
    "shortAccount": "0.3818",
    "timestamp": 1796892300000
  },
  {
    "symbol": "BTCUSDT",
    "longAccount": "0.6180",
    "longShortRatio": "1.6176",
    "shortAccount": "0.3820",
    "timestamp": 1796892600000
  }
]
```

</details>

#### futuresTakerBuySellVolume

Taker Buy/Sell Volume. Calls `GET /futures/data/takerlongshortRatio`.

```js
console.log(
  await client.futuresTakerBuySellVolume({
    symbol: 'BTCUSDT',
    period: '5m',
    limit: 2,
  }),
)
```

| Param | Type | Mandatory | Description |
| --- | --- | --- | --- |
| symbol | string | YES |  |
| period | enum | YES |  |
| limit | number | NO |  |
| startTime | number | NO |  |
| endTime | number | NO |  |

<details>
<summary>Output</summary>

```js
[
  {
    "buySellRatio": "0.7683",
    "sellVol": "414.3430",
    "buyVol": "318.3380",
    "timestamp": 1796891700000
  },
  {
    "buySellRatio": "1.3051",
    "sellVol": "1420.1760",
    "buyVol": "1853.4190",
    "timestamp": 1796892000000
  }
]
```

</details>

#### futuresBasis

Basis. Calls `GET /futures/data/basis`.

```js
console.log(
  await client.futuresBasis({
    pair: 'BTCUSDT',
    contractType: 'PERPETUAL',
    period: '5m',
    limit: 2,
  }),
)
```

| Param | Type | Mandatory | Description |
| --- | --- | --- | --- |
| pair | string | YES |  |
| contractType | enum | YES |  |
| period | enum | YES |  |
| limit | number | NO |  |
| startTime | number | NO |  |
| endTime | number | NO |  |

<details>
<summary>Output</summary>

```js
[
  {
    "indexPrice": "48118.72326087",
    "contractType": "PERPETUAL",
    "basisRate": "-0.0005",
    "futuresPrice": "48094.80",
    "annualizedBasisRate": "",
    "basis": "-23.92326087",
    "pair": "BTCUSDT",
    "timestamp": 1796892000000
  },
  {
    "indexPrice": "48027.08826087",
    "contractType": "PERPETUAL",
    "basisRate": "-0.0004",
    "futuresPrice": "48005.80",
    "annualizedBasisRate": "",
    "basis": "-21.28826087",
    "pair": "BTCUSDT",
    "timestamp": 1796892300000
  }
]
```

</details>

#### futuresDeliveryPrice

Quarterly Contract Settlement Price. Calls `GET /futures/data/delivery-price`.

```js
console.log(
  await client.futuresDeliveryPrice({
    pair: 'BTCUSDT',
  }),
)
```

| Param | Type | Mandatory | Description |
| --- | --- | --- | --- |
| pair | string | YES |  |

<details>
<summary>Output</summary>

```js
[
  {
    "deliveryTime": 1782432000000,
    "deliveryPrice": 60608.3
  },
  {
    "deliveryTime": 1774569600000,
    "deliveryPrice": 68656.7
  }
]
```

</details>

#### futuresIndexInfo

Composite Index Symbol Information. Calls `GET /fapi/v1/indexInfo`.

```js
console.log(
  await client.futuresIndexInfo(),
)
```

| Param | Type | Mandatory | Description |
| --- | --- | --- | --- |
| symbol | string | NO |  |

<details>
<summary>Output</summary>

```js
[
  {
    "symbol": "ALLUSDT",
    "time": 1796892770000,
    "component": "baseAsset",
    "baseAssetList": [
      {
        "baseAsset": "1000000BOB",
        "quoteAsset": "USDT",
        "weightInQuantity": "32.46917480",
        "weightInPercentage": "0.00217391"
      },
      {
        "baseAsset": "1000000MOG",
        "quoteAsset": "USDT",
        "weightInQuantity": "1.79955965",
        "weightInPercentage": "0.00217391"
      },
      {
        "baseAsset": "1000BONK",
        "quoteAsset": "USDT",
        "weightInQuantity": "91.15962751",
        "weightInPercentage": "0.00217391"
      },
      {
        "baseAsset": "1000CAT",
        "quoteAsset": "USDT",
        "weightInQuantity": "243.79888232",
        "weightInPercentage": "0.00217391"
      },
      {
        "baseAsset": "1000CHEEMS",
        "quoteAsset": "USDT",
        "weightInQuantity": "1915.69295825",
        "weightInPercentage": "0.00217391"
      },
      {
        "baseAsset": "1000FLOKI",
        "quoteAsset": "USDT",
        "weightInQuantity": "20.99620525",
  // ...
```

</details>

#### futuresAssetIndex

Multi-Assets Mode Asset Index. Calls `GET /fapi/v1/assetIndex`.

```js
console.log(
  await client.futuresAssetIndex({
    symbol: 'BTCUSD',
  }),
)
```

| Param | Type | Mandatory | Description |
| --- | --- | --- | --- |
| symbol | string | NO | Asset pair |

<details>
<summary>Output</summary>

```js
{
  "symbol": "BTCUSD",
  "time": 1796892772000,
  "index": "47655.03791385",
  "bidBuffer": "0.05000000",
  "askBuffer": "0.05000000",
  "bidRate": "45272.28601816",
  "askRate": "50037.78980954",
  "autoExchangeBidBuffer": "0.05000000",
  "autoExchangeAskBuffer": "0.05000000",
  "autoExchangeBidRate": "45272.28601816",
  "autoExchangeAskRate": "50037.78980954"
}
```

</details>

#### futuresConstituents

Query Index Price Constituents. Calls `GET /fapi/v1/constituents`.

```js
console.log(
  await client.futuresConstituents({
    symbol: 'BTCUSDT',
  }),
)
```

| Param | Type | Mandatory | Description |
| --- | --- | --- | --- |
| symbol | string | YES |  |

<details>
<summary>Output</summary>

```js
{
  "symbol": "BTCUSDT",
  "time": 1796892750537,
  "constituents": [
    {
      "exchange": "binance",
      "symbol": "BTCUSDT",
      "price": "47699.74000000",
      "weight": "0.43478261"
    },
    {
      "exchange": "okex",
      "symbol": "BTC-USDT",
      "price": "47700.80000000",
      "weight": "0.13043478"
    },
    {
      "exchange": "coinbase",
      "symbol": "BTC-USDT",
      "price": "47682.62000000",
      "weight": "0.13043478"
    },
    {
      "exchange": "gateio",
      "symbol": "BTC_USDT",
      "price": "47699.80000000",
      "weight": "0.04347826"
    },
    {
      "exchange": "kucoin",
      "symbol": "BTC-USDT",
      "price": "47734.40000000",
      "weight": "0.06521739"
    },
    {
      "exchange": "mexc",
      "symbol": "BTCUSDT",
      "price": "47729.23000000",
      "weight": "0.06521739"
    },
  // ...
```

</details>

#### futuresInsuranceBalance

Query Insurance Fund Balance Snapshot. Calls `GET /fapi/v1/insuranceBalance`.

```js
console.log(
  await client.futuresInsuranceBalance({
    symbol: 'BTCUSDT',
  }),
)
```

| Param | Type | Mandatory | Description |
| --- | --- | --- | --- |
| symbol | string | NO | Symbol |

<details>
<summary>Output</summary>

```js
{
  "symbols": [
    "0GUSDT",
    "1000000BOBUSDT",
    "1000000MOGUSDT",
    "1000BONKUSDC",
    "1000BONKUSDT",
    "1000CATUSDT",
    "1000CHEEMSUSDT",
    "1000FLOKIUSDT",
    "1000LUNCUSDT",
    "1000PEPEUSDC",
    "1000PEPEUSDT",
    "1000RATSUSDT",
    "1000SATSUSDT",
    "1000SHIBUSDC",
    "1000SHIBUSDT",
    "1000WHYUSDT",
    "1000XECUSDT",
    "1000XUSDT",
    "1INCHUSDT",
    "1MBABYDOGEUSDT",
    "2ZUSDT",
    "42USDT",
    "4USDT",
    "AAVEUSDC",
    "ABCCCUSDT",
    "ACEUSDT",
    "ACHUSDT",
    "ACTUSDT",
    "ACUUSDT",
    "ACXUSDT",
    "ADAUSDC",
    "AEROUSDT",
    "AEVOUSDT",
    "AGLDUSDT",
    "AGTUSDT",
    "AIAUSDT",
    "AINUSDT",
    "AIOTUSDT",
  // ...
```

</details>

#### futuresTradingSchedule

Trading Schedule. Calls `GET /fapi/v1/tradingSchedule`.

```js
console.log(
  await client.futuresTradingSchedule(),
)
```

<details>
<summary>Output</summary>

```js
{
  "updateTime": 1796876463505,
  "marketSchedules": {
    "COMMODITY": {
      "sessions": [
        {
          "startTime": 1796187600000,
          "endTime": 1796421600000,
          "type": "REGULAR"
        },
        {
          "startTime": 1796421600000,
          "endTime": 1796598000000,
          "type": "NO_TRADING"
        },
        {
          "startTime": 1796598000000,
          "endTime": 1797026400000,
          "type": "REGULAR"
        },
        {
          "startTime": 1797026400000,
          "endTime": 1797202800000,
          "type": "NO_TRADING"
        },
        {
          "startTime": 1797202800000,
          "endTime": 1797570000000,
          "type": "REGULAR"
        }
      ]
    },
    "CN_EQUITY": {
      "sessions": [
        {
          "startTime": 1796140800000,
          "endTime": 1796175000000,
          "type": "NO_TRADING"
        },
        {
  // ...
```

</details>

#### futuresConvertExchangeInfo

List All Convert Pairs. Calls `GET /fapi/v1/convert/exchangeInfo`.

```js
console.log(
  await client.futuresConvertExchangeInfo({
    fromAsset: 'USDT',
  }),
)
```

| Param | Type | Mandatory | Description |
| --- | --- | --- | --- |
| fromAsset | string | NO | User spends coin |
| toAsset | string | NO | User receives coin |

### Delivery Public REST Endpoints

#### delivery ping

Test connectivity to the API.

```js
console.log(await client.deliveryPing())
```

#### delivery time

Test connectivity to the Rest API and get the current server time.

```js
console.log(await client.deliveryTime())
```

<details>
<summary>Output</summary>

```js
1508478457643
```

</details>

#### delivery exchangeInfo

Get the current exchange trading rules and symbol information.

```js
console.log(await client.deliveryExchangeInfo())
```

<details>
<summary>Output</summary>

```js
{
  timezone: 'UTC',
  serverTime: 1663099219744,
  rateLimits: [
    {
      rateLimitType: 'REQUEST_WEIGHT',
      interval: 'MINUTE',
      intervalNum: 1,
      limit: 2400
    },
    {
      rateLimitType: 'ORDERS',
      interval: 'MINUTE',
      intervalNum: 1,
      limit: 1200
    }
  ],
  exchangeFilters: [],
  symbols: [...]
}
```

</details>

#### delivery book

Get the order book for a symbol.

```js
console.log(await client.deliveryBook({ symbol: 'TRXUSD_PERP' }))
```

| Param  | Type   | Required | Default |
| ------ | ------ | -------- | ------- |
| symbol | String | true     |
| limit  | Number | false    | `500`   |

<details>
<summary>Output</summary>

```js
{
  lastUpdateId: 17647759,
  asks:
   [
     { price: '8000.05411500', quantity: '54.55000000' },
     { price: '8000.05416700', quantity: '1111.80100000' }
   ],
  bids:
   [
     { price: '8000.05395500', quantity: '223.70000000' },
     { price: '8000.05395100', quantity: '1134.84100000' }
   ]
}
```

</details>

#### delivery candles

Retrieves Candlestick for a symbol. Candlesticks are uniquely identified by their open time.

```js
console.log(await client.deliveryCandles({ symbol: 'TRXUSD_PERP' }))
```

| Param     | Type   | Required | Default | Description                                                                                    |
| --------- | ------ | -------- | ------- | ---------------------------------------------------------------------------------------------- |
| symbol    | String | true     |
| interval  | String | false    | `5m`    | `1m`, `3m`, `5m`, `15m`, `30m`, `1h`, `2h`,<br>`4h`, `6h`, `8h`, `12h`, `1d`, `3d`, `1w`, `1M` |
| limit     | Number | false    | `500`   | Max `1000`                                                                                     |
| startTime | Number | false    |
| endTime   | Number | false    |

<details>
<summary>Output</summary>

```js
[
  {
    openTime: 1663104600000,
    open: '0.06091',
    high: '0.06091',
    low: '0.06086',
    close: '0.06090',
    volume: '7927',
    closeTime: 1663104899999,
    baseVolume: '1302212.12820796',
    trades: 75,
    quoteAssetVolume: '386',
    baseAssetVolume: '63382.78318786'
  }
]
```

</details>

#### delivery aggTrades

Get compressed, aggregate trades. Trades that fill at the time, from the same order, with the same price will have the quantity aggregated.

```js
console.log(await client.deliveryAggTrades({ symbol: 'TRXUSD_PERP' }))
```

| Param     | Type   | Required | Default | Description                                              |
| --------- | ------ | -------- | ------- | -------------------------------------------------------- |
| symbol    | String | true     |         |                                                          |
| fromId    | String | false    |         | ID to get aggregate trades from INCLUSIVE.               |
| startTime | Number | false    |         | Timestamp in ms to get aggregate trades from INCLUSIVE.  |
| endTime   | Number | false    |         | Timestamp in ms to get aggregate trades until INCLUSIVE. |
| limit     | Number | false    | `500`   | Max `1000`                                               |

Note: If both `startTime` and `endTime` are sent, `limit` should not be sent AND the distance between `startTime` and `endTime` must be less than 24 hours.

Note: If `fromId`, `startTime`, and `endTime` are not sent, the most recent aggregate trades will be returned.

Note : Only market trades will be aggregated and returned, which means the insurance fund trades and ADL trades won't be aggregated.

<details>
<summary>Output</summary>

```js
[
  {
    aggId: 14642023,
    symbol: 'TRXUSD_PERP',
    price: '0.06087',
    quantity: '50',
    firstId: 26319898,
    lastId: 26319898,
    timestamp: 1663105187120,
    isBuyerMaker: false,
  }
]
```

</details>

#### delivery trades

Get recent trades of a symbol.

```js
console.log(await client.deliveryTrades({ symbol: 'TRXUSD_PERP' }))
```

| Param  | Type   | Required | Default | Description |
| ------ | ------ | -------- | ------- | ----------- |
| symbol | String | true     |
| limit  | Number | false    | `500`   | Max `1000`  |

<details>
<summary>Output</summary>

```js
;[
  {
    id: 26319660,
    price: '0.06097',
    qty: '28',
    baseQty: '4592.42250287',
    time: 1663103746267,
    isBuyerMaker: true
  },
]
```

</details>

#### delivery dailyStats

24 hour price change statistics, not providing a symbol will return all tickers and is resource-expensive.

```js
console.log(await client.deliveryDailyStats({ symbol: 'TRXUSD_PERP' }))
```

| Param  | Type   | Required |
| ------ | ------ | -------- |
| symbol | String | false    |
| pair   | String | false    |

<details>
<summary>Output</summary>

```js
{
  symbol: 'TRXUSD_PERP',
  pair: 'TRXUSD',
  priceChange: '-0.00277',
  priceChangePercent: '-4.353',
  weightedAvgPrice: '0.06248010',
  lastPrice: '0.06087',
  lastQty: '4',
  openPrice: '0.06364',
  highPrice: '0.06395',
  lowPrice: '0.06069',
  volume: '545316',
  baseVolume: '87278342.48218514',
  openTime: 1663019640000,
  closeTime: 1663106045576,
  firstId: 26308774,
  lastId: 26320065,
  count: 11292
}
```

</details>

#### delivery prices

Latest price for all symbols.

```js
console.log(await client.futuresPrices())
```

<details>
<summary>Output</summary>

```js
{
  BTCUSDT: '8590.05392500',
  ETHUSDT: '154.1100',
  ...
}
```

</details>

#### delivery allBookTickers

Best price/qty on the order book for all symbols.

```js
console.log(await client.deliveryAllBookTickers())
```

<details>
<summary>Output</summary>

```js
{
  BTCUSD_PERP: {
    symbol: 'BTCUSD_PERP',
    pair: 'BTCUSD',
    bidPrice: '20120.9',
    bidQty: '13673',
    askPrice: '20121.0',
    askQty: '2628',
    time: 1663106372658
  },
  ETHUSD_PERP: {
    symbol: 'ETHUSD_PERP',
    pair: 'ETHUSD',
    bidPrice: '1593.63',
    bidQty: '7210',
    askPrice: '1593.64',
    askQty: '27547',
    time: 1663106372667
  }
  ...
}
```

</details>

#### delivery markPrice

Mark Price and Funding Rate.

```js
console.log(await client.deliveryMarkPrice())
```

<details>
<summary>Output</summary>

```js
[
  {
    symbol: 'BTCUSD_221230',
    pair: 'BTCUSD',
    markPrice: '20158.81560758',
    indexPrice: '20152.05327273',
    estimatedSettlePrice: '20147.96717735',
    lastFundingRate: '',
    interestRate: '',
    nextFundingTime: 0,
    time: 1663106459005
  },
  {
    symbol: 'FILUSD_PERP',
    pair: 'FILUSD',
    markPrice: '5.88720470',
    indexPrice: '5.89106242',
    estimatedSettlePrice: '5.89377086',
    lastFundingRate: '0.00010000',
    interestRate: '0.00010000',
    nextFundingTime: 1663113600000,
    time: 1663106459005
  }
  ...
]
```

</details>

#### deliveryTradesHistory

Old Trades Lookup. Calls `GET /dapi/v1/historicalTrades`.

```js
console.log(
  await client.deliveryTradesHistory({
    symbol: 'BTCUSD_PERP',
    limit: 5,
  }),
)
```

| Param | Type | Mandatory | Description |
| --- | --- | --- | --- |
| symbol | string | YES | Symbol |
| limit | number | NO | Maximum number of records to return. |
| fromId | number | NO | TradeId to fetch from. Default gets most recent trades. |

<details>
<summary>Output</summary>

```js
[
  {
    "id": 880780637,
    "price": "47651.4",
    "qty": "8",
    "baseQty": "0.01678859",
    "time": 1796892790575,
    "isBuyerMaker": true
  },
  {
    "id": 880780638,
    "price": "47651.4",
    "qty": "2",
    "baseQty": "0.00419714",
    "time": 1796892790619,
    "isBuyerMaker": true
  }
]
```

</details>

#### deliveryContinuousCandles

Continuous Contract Kline/Candlestick Data. Calls `GET /dapi/v1/continuousKlines`.

```js
console.log(
  await client.deliveryContinuousCandles({
    pair: 'BTCUSD',
    contractType: 'PERPETUAL',
    interval: '1h',
    limit: 2,
  }),
)
```

| Param | Type | Mandatory | Description |
| --- | --- | --- | --- |
| pair | string | YES | After CM migration, accepts both CM and UM pair values. |
| contractType | enum | YES |  |
| interval | enum | YES | Interval |
| startTime | number | NO | Start time |
| endTime | number | NO | End time |
| limit | number | NO | Maximum number of records to return. |

<details>
<summary>Output</summary>

```js
[
  {
    "openTime": 1796886000000,
    "open": "48784.0",
    "high": "48830.4",
    "low": "48348.2",
    "close": "48445.1",
    "volume": "88482853",
    "closeTime": 1796889599999,
    "baseVolume": "182224.39955582",
    "trades": 106554,
    "quoteAssetVolume": "35034179",
    "baseAssetVolume": "72116.87872676"
  },
  {
    "openTime": 1796889600000,
    "open": "48445.1",
    "high": "48460.9",
    "low": "47611.9",
    "close": "47635.2",
    "volume": "137358178",
    "closeTime": 1796893199999,
    "baseVolume": "285609.22558522",
    "trades": 108568,
    "quoteAssetVolume": "60620227",
    "baseAssetVolume": "125959.46506342"
  }
]
```

</details>

#### deliveryPremiumIndexCandles

Premium index Kline Data. Calls `GET /dapi/v1/premiumIndexKlines`.

```js
console.log(
  await client.deliveryPremiumIndexCandles({
    symbol: 'BTCUSD_PERP',
    interval: '1h',
    limit: 2,
  }),
)
```

| Param | Type | Mandatory | Description |
| --- | --- | --- | --- |
| symbol | string | YES | After CM migration, accepts both CM and UM symbols. |
| interval | enum | YES | Interval |
| startTime | number | NO | Start time |
| endTime | number | NO | End time |
| limit | number | NO | Maximum number of records to return. |

<details>
<summary>Output</summary>

```js
[
  {
    "openTime": 1796886000000,
    "open": "-0.00072158",
    "high": "0.00000000",
    "low": "-0.00094947",
    "close": "-0.00015262",
    "volume": "0",
    "closeTime": 1796889599999,
    "baseVolume": "0",
    "trades": 60,
    "quoteAssetVolume": "0",
    "baseAssetVolume": "0"
  },
  {
    "openTime": 1796889600000,
    "open": "-0.00037412",
    "high": "0.00000000",
    "low": "-0.00124545",
    "close": "-0.00095771",
    "volume": "0",
    "closeTime": 1796893199999,
    "baseVolume": "0",
    "trades": 53,
    "quoteAssetVolume": "0",
    "baseAssetVolume": "0"
  }
]
```

</details>

#### deliveryFundingInfo

Get Funding Rate Info. Calls `GET /dapi/v1/fundingInfo`.

```js
console.log(
  await client.deliveryFundingInfo(),
)
```

<details>
<summary>Output</summary>

```js
[
  {
    "symbol": "SUSHIUSDT",
    "adjustedFundingRateCap": "0.0075",
    "adjustedFundingRateFloor": "-0.0075",
    "fundingIntervalHours": 8,
    "disclaimer": true,
    "updateTime": null
  },
  {
    "symbol": "CGPTUSDT",
    "adjustedFundingRateCap": "0.0075",
    "adjustedFundingRateFloor": "-0.0075",
    "fundingIntervalHours": 8,
    "disclaimer": true,
    "updateTime": null
  }
]
```

</details>

#### deliveryOpenInterest

Open Interest. Calls `GET /dapi/v1/openInterest`.

```js
console.log(
  await client.deliveryOpenInterest({
    symbol: 'BTCUSD_PERP',
  }),
)
```

| Param | Type | Mandatory | Description |
| --- | --- | --- | --- |
| symbol | string | YES | Symbol |

<details>
<summary>Output</summary>

```js
{
  "symbol": "BTCUSD_PERP",
  "pair": "BTCUSD",
  "openInterest": "196174376536",
  "contractType": "PERPETUAL",
  "time": 1796892784050
}
```

</details>

#### deliveryOpenInterestHistory

Open Interest Statistics. Calls `GET /futures/data/openInterestHist`.

```js
console.log(
  await client.deliveryOpenInterestHistory({
    pair: 'BTCUSD',
    contractType: 'PERPETUAL',
    period: '5m',
    limit: 2,
  }),
)
```

| Param | Type | Mandatory | Description |
| --- | --- | --- | --- |
| pair | string | YES |  |
| period | enum | YES |  |
| contractType | enum | NO | Contract type filter. If omitted, returns aggregated data across all contract types. |
| limit | number | NO | Maximum number of records to return. |
| startTime | number | NO |  |
| endTime | number | NO |  |

<details>
<summary>Output</summary>

```js
[
  {
    "contractType": "PERPETUAL",
    "sumOpenInterest": "7417214.00000000",
    "sumOpenInterestValue": "15426.40070048",
    "pair": "BTCUSD",
    "timestamp": 1796892000000
  },
  {
    "contractType": "PERPETUAL",
    "sumOpenInterest": "7407479.00000000",
    "sumOpenInterestValue": "15446.92249304",
    "pair": "BTCUSD",
    "timestamp": 1796892300000
  }
]
```

</details>

#### deliveryTopLongShortAccountRatio

Top Trader Long/Short Account Ratio. Calls `GET /futures/data/topLongShortAccountRatio`.

```js
console.log(
  await client.deliveryTopLongShortAccountRatio({
    pair: 'BTCUSD',
    period: '5m',
    limit: 2,
  }),
)
```

| Param | Type | Mandatory | Description |
| --- | --- | --- | --- |
| pair | string | YES | Pair |
| period | enum | YES |  |
| contractType | enum | NO | Contract type filter. If omitted, returns aggregated data across all contract types. |
| limit | number | NO | Maximum number of records to return. |
| startTime | number | NO |  |
| endTime | number | NO |  |

<details>
<summary>Output</summary>

```js
[
  {
    "longAccount": "0.7677",
    "longShortRatio": "3.4880",
    "shortAccount": "0.2201",
    "pair": "BTCUSD",
    "timestamp": 1796892000000
  },
  {
    "longAccount": "0.7677",
    "longShortRatio": "3.4864",
    "shortAccount": "0.2202",
    "pair": "BTCUSD",
    "timestamp": 1796892300000
  }
]
```

</details>

#### deliveryTopLongShortPositionRatio

Top Trader Long/Short Position Ratio. Calls `GET /futures/data/topLongShortPositionRatio`.

```js
console.log(
  await client.deliveryTopLongShortPositionRatio({
    pair: 'BTCUSD',
    period: '5m',
    limit: 2,
  }),
)
```

| Param | Type | Mandatory | Description |
| --- | --- | --- | --- |
| pair | string | YES |  |
| period | enum | YES |  |
| contractType | enum | NO | Contract type filter. If omitted, returns aggregated data across all contract types. |
| limit | number | NO | Maximum number of records to return. |
| startTime | number | NO |  |
| endTime | number | NO |  |

<details>
<summary>Output</summary>

```js
[
  {
    "shortPosition": "0.4335",
    "longShortRatio": "1.3067",
    "longPosition": "0.5665",
    "pair": "BTCUSD",
    "timestamp": 1796892000000
  },
  {
    "shortPosition": "0.4333",
    "longShortRatio": "1.3078",
    "longPosition": "0.5667",
    "pair": "BTCUSD",
    "timestamp": 1796892300000
  }
]
```

</details>

#### deliveryTakerBuySellVolume

Taker Buy/Sell Volume. Calls `GET /futures/data/takerBuySellVol`.

```js
console.log(
  await client.deliveryTakerBuySellVolume({
    pair: 'BTCUSD',
    contractType: 'PERPETUAL',
    period: '5m',
    limit: 2,
  }),
)
```

| Param | Type | Mandatory | Description |
| --- | --- | --- | --- |
| pair | string | YES |  |
| contractType | enum | YES |  |
| period | enum | YES |  |
| limit | number | NO | Maximum number of records to return. |
| startTime | number | NO |  |
| endTime | number | NO |  |

<details>
<summary>Output</summary>

```js
[
  {
    "takerBuyVolValue": "0.5041",
    "contractType": "PERPETUAL",
    "takerSellVol": "30313",
    "takerSellVolValue": "0.6320",
    "takerBuyVol": "24181",
    "pair": "BTCUSD",
    "timestamp": 1796892000000
  },
  {
    "takerBuyVolValue": "0.7933",
    "contractType": "PERPETUAL",
    "takerSellVol": "33374",
    "takerSellVolValue": "0.6981",
    "takerBuyVol": "37951",
    "pair": "BTCUSD",
    "timestamp": 1796892300000
  }
]
```

</details>

#### deliveryBasis

Basis. Calls `GET /futures/data/basis`.

```js
console.log(
  await client.deliveryBasis({
    pair: 'BTCUSD',
    contractType: 'PERPETUAL',
    period: '5m',
    limit: 2,
  }),
)
```

| Param | Type | Mandatory | Description |
| --- | --- | --- | --- |
| pair | string | YES | Pair. |
| contractType | enum | YES | Contract type. |
| period | enum | YES | Period interval. |
| limit | number | NO | Maximum number of records to return. |
| startTime | number | NO |  |
| endTime | number | NO |  |

<details>
<summary>Output</summary>

```js
[
  {
    "indexPrice": "47997.33874742",
    "contractType": "PERPETUAL",
    "basisRate": "-0.0005",
    "futuresPrice": "47973.5",
    "annualizedBasisRate": "",
    "basis": "-23.83874742",
    "pair": "BTCUSD",
    "timestamp": 1796892300000
  },
  {
    "indexPrice": "47697.25077714",
    "contractType": "PERPETUAL",
    "basisRate": "-0.0004",
    "futuresPrice": "47676.0",
    "annualizedBasisRate": "",
    "basis": "-21.25077714",
    "pair": "BTCUSD",
    "timestamp": 1796892600000
  }
]
```

</details>

#### deliveryConstituents

Query Index Price Constituents. Calls `GET /dapi/v1/constituents`.

```js
console.log(
  await client.deliveryConstituents({
    symbol: 'BTCUSD',
  }),
)
```

| Param | Type | Mandatory | Description |
| --- | --- | --- | --- |
| symbol | string | YES | Symbol |

<details>
<summary>Output</summary>

```js
{
  "symbol": "BTCUSD",
  "time": 1796892750534,
  "constituents": [
    {
      "exchange": "binance_cross",
      "symbol": "BTCUSDT*uindex(USDTUSD)",
      "price": "47676.78341854",
      "weight": "0.17142857"
    },
    {
      "exchange": "okex",
      "symbol": "BTC-USDT*uindex(USDTUSD)",
      "price": "47677.84290839",
      "weight": "0.17142857"
    },
    {
      "exchange": "bitfinex",
      "symbol": "BTCUSD",
      "price": "47815.00000000",
      "weight": "0.08571429"
    },
    {
      "exchange": "coinbase",
      "symbol": "BTC-USD",
      "price": "47674.32000000",
      "weight": "0.17142857"
    },
    {
      "exchange": "gateio",
      "symbol": "BTC_USDT*uindex(USDTUSD)",
      "price": "47676.84338967",
      "weight": "0.05714286"
    },
    {
      "exchange": "mexc",
      "symbol": "BTCUSDT*uindex(USDTUSD)",
      "price": "47706.25922581",
      "weight": "0.08571429"
    },
  // ...
```

</details>

### Authenticated REST Endpoints

Note that for all authenticated endpoints, you can pass an extra parameter
`useServerTime` set to `true` in order to fetch the server time before making
the request.

#### order

- Creates a new order.
- see https://developers.binance.com/docs/binance-spot-api-docs/rest-api/trading-endpoints#new-order-trade

```js
console.log(
  await client.order({
    symbol: 'XLMETH',
    side: 'BUY',
    quantity: '100',
    price: '0.0002',
  }),
)
```

| Param            | Type   | Required | Default  | Description                                                         |
| ---------------- | ------ | -------- | -------- | ------------------------------------------------------------------- |
| symbol           | String | true     |          |                                                                     |
| side             | String | true     |          | `BUY`,`SELL`                                                        |
| type             | String | false    | `LIMIT`  | `LIMIT`, `MARKET`                                                   |
| quantity         | String | true     |          |                                                                     |
| price            | String | true     |          | Optional for `MARKET` orders                                        |
| timeInForce      | String | false    | `GTC`    | `FOK`, `GTC`, `IOC`                                                 |
| newClientOrderId | String | false    |          | A unique id for the order. Automatically generated if not sent.     |
| stopPrice        | Number | false    |          | Used with stop orders                                               |
| activationPrice  | Number | false    |          | Used with `TRAILING_STOP_MARKET`                                    |
| callbackRate     | Number | false    |          | Used with `TRAILING_STOP_MARKET`                                    |
| newOrderRespType | String | false    | `RESULT` | Returns more complete info of the order. `ACK`, `RESULT`, or `FULL` |
| icebergQty       | Number | false    |          | Used with iceberg orders                                            |
| recvWindow       | Number | false    |          |                                                                     |

Additional mandatory parameters based on `type`:

| Type                   | Additional mandatory parameters                 |
| -----------------------| ----------------------------------------------- |
| `LIMIT`                | `timeInForce`, `quantity`, `price`              |
| `MARKET`               | `quantity`                                      |
| `STOP`                 | `quantity`, `price`, `stopPrice`                |
| `STOP_LOSS_LIMIT`      | `timeInForce`, `quantity`, `price`, `stopPrice` |
| `STOP_LOSS_MARKET`     | `stopPrice`                                     |
| `TAKE_PROFIT`          | `quantity`, `price`, `stopPrice`                |
| `TAKE_PROFIT_MARKET`   | `stopPrice`                                     |
| `STOP_PROFIT_LIMIT`    | `timeInForce`, `quantity`, `price`, `stopPrice` |
| `LIMIT_MAKER`          | `quantity`, `price`                             |
| `TRAILING_STOP_MARKET` | `callbackRate`, `activationPrice`               |

- `LIMIT_MAKER` are `LIMIT` orders that will be rejected if they would immediately match and trade as a taker.
- `STOP` and `TAKE_PROFIT` will execute a `MARKET` order when the `stopPrice` is reached.
- Any `LIMIT` or `LIMIT_MAKER` type order can be made an iceberg order by sending an `icebergQty`.
- Any order with an `icebergQty` MUST have `timeInForce` set to `GTC`.

<details>
<summary>Output</summary>

```js
{
  symbol: 'XLMETH',
  orderId: 1740797,
  clientOrderId: '1XZTVBTGS4K1e',
  transactTime: 1514418413947,
  price: '0.00020000',
  origQty: '100.00000000',
  executedQty: '0.00000000',
  status: 'NEW',
  timeInForce: 'GTC',
  type: 'LIMIT',
  side: 'BUY'
}
```

</details>

#### orderTest

Test new order creation and signature/recvWindow. Creates and validates a new order but does not send it into the matching engine.

Same API as above, but does not return any output on success.


#### updateOrder

- updates an order
- see https://developers.binance.com/docs/binance-spot-api-docs/rest-api/trading-endpoints#cancel-an-existing-order-and-send-a-new-order-trade

```Js

  const order = await client.updateOrder({
        symbol: 'LTCUSDT',
        cancelOrderId: 12345678,
        side: 'BUY',
        type: 'LIMIT',
        quantity: 1,
        price: 80,
        timeInForce: 'GTC',
    })

```

#### orderOco

Creates a new OCO order.

> Binance has deprecated `POST /api/v3/order/oco`. Prefer [orderListOco](#orderlistoco), which uses `POST /api/v3/orderList/oco`.

```js
console.log(
  await client.orderOco({
    symbol: 'XLMETH',
    side: 'SELL',
    quantity: 100,
    price: 0.0002,
    stopPrice: 0.0001,
    stopLimitPrice: 0.0001,
  }),
)
```

| Param                | Type   | Required | Description
|----------------------|--------|----------|------------
| symbol               | String | true     |
| listClientOrderId    | String | false    | A unique Id for the entire orderList
| side                 | String | true     | `BUY`,`SELL`
| quantity             | Number | true     |
| limitClientOrderId   | String | false    | A unique Id for the limit order
| price                | Number | true     |
| limitIcebergQty      | Number | false    | Used to make the `LIMIT_MAKER` leg an iceberg order.
| stopClientOrderId    | String | false    | A unique Id for the stop loss/stop loss limit leg
| stopPrice            | Number | true
| stopLimitPrice       | Number | false    | If provided, `stopLimitTimeInForce` is required.
| stopIcebergQty       | Number | false    | Used with `STOP_LOSS_LIMIT` leg to make an iceberg order.
| stopLimitTimeInForce | String | false    | `FOK`, `GTC`, `IOC`
| newOrderRespType     | String | false    | Returns more complete info of the order. `ACK`, `RESULT`, or `FULL`
| recvWindow           | Number | false    | The value cannot be greater than `60000`

Additional Info:
- Price Restrictions:
    - `SELL`: Limit Price > Last Price > Stop Price
    - `BUY`: Limit Price < Last Price < Stop Price
- Quantity Restrictions:
    - Both legs must have the same quantity.
    - ```ICEBERG``` quantities however do not have to be the same

<details>
<summary>Output</summary>

```js
{
  "orderListId": 0,
  "contingencyType": "OCO",
  "listStatusType": "EXEC_STARTED",
  "listOrderStatus": "EXECUTING",
  "listClientOrderId": "JYVpp3F0f5CAG15DhtrqLp",
  "transactionTime": 1514418413947,
  "symbol": "XLMETH",
  "orders": [
    {
      "symbol": "XLMETH",
      "orderId": 1740797,
      "clientOrderId": "1XZTVBTGS4K1e"
    },
    {
      "symbol": "XLMETH",
      "orderId": 1740798,
      "clientOrderId": "1XZTVBTGS4K1f"
    }
  ],
  "orderReports": [
    {
      "symbol": "XLMETH",
      "orderId": 1740797,
      "orderListId": 0,
      "clientOrderId": "1XZTVBTGS4K1e",
      "transactTime": 1514418413947,
      "price": "0.000000",
      "origQty": "100",
      "executedQty": "0.000000",
      "cummulativeQuoteQty": "0.000000",
      "status": "NEW",
      "timeInForce": "GTC",
      "type": "STOP_LOSS",
      "side": "SELL",
      "stopPrice": "0.0001"
    },
    {
      "symbol": "XLMETH",
      "orderId": 1740798,
      "orderListId": 0,
      "clientOrderId": "1XZTVBTGS4K1f",
      "transactTime": 1514418413947,
      "price": "0.0002",
      "origQty": "100",
      "executedQty": "0.000000",
      "cummulativeQuoteQty": "0.000000",
      "status": "NEW",
      "timeInForce": "GTC",
      "type": "LIMIT_MAKER",
      "side": "SELL"
    }
  ]
}
```

</details>

#### getOrder

Check an order's status.

```js
console.log(
  await client.getOrder({
    symbol: 'BNBETH',
    orderId: 50167927,
  }),
)
```

| Param             | Type   | Required | Description                                 |
| ----------------- | ------ | -------- | ------------------------------------------- |
| symbol            | String | true     |
| orderId           | Number | true     | Not required if `origClientOrderId` is used |
| origClientOrderId | String | false    |
| recvWindow        | Number | false    |

<details>
<summary>Output</summary>

```js
{
  clientOrderId: 'NkQnNkdBV1RGjUALLhAzNy',
  cummulativeQuoteQty: '0.16961580',
  executedQty: '3.91000000',
  icebergQty: '0.00000000',
  isWorking: true,
  orderId: 50167927,
  origQty: '3.91000000',
  price: '0.04338000',
  side: 'SELL',
  status: 'FILLED',
  stopPrice: '0.00000000',
  symbol: 'BNBETH',
  time: 1547075007821,
  timeInForce: 'GTC',
  type: 'LIMIT',
  updateTime: 1547075016737
}

```

</details>

#### getOrderOco

Retrieves a specific OCO based on provided optional parameters

```js
console.log(
  await client.getOrderOco({
    orderListId: 27,
  }),
)
```

| Param             | Type   | Required | Description                                 |
| ----------------- | ------ | -------- | ------------------------------------------- |
| orderListId       | Number | true     | Not required if `listClientOrderId` is used |
| listClientOrderId | String | false    |
| recvWindow        | Number | false    |

<details>
<summary>Output</summary>

```js
{
  orderListId: 27,
  contingencyType: 'OCO',
  listStatusType: 'EXEC_STARTED',
  listOrderStatus: 'EXECUTING',
  listClientOrderId: 'h2USkA5YQpaXHPIrkd96xE',
  transactionTime: 1565245656253,
  symbol: 'LTCBTC',
  orders: [
    {
      symbol: 'LTCBTC',
      orderId: 4,
      clientOrderId: 'qD1gy3kc3Gx0rihm9Y3xwS'
    },
    {
      symbol: 'LTCBTC',
      orderId: 5,
      clientOrderId: 'ARzZ9I00CPM8i3NhmU9Ega'
    }
  ]
}
```

</details>

#### cancelOrder

Cancels an active order.

```js
console.log(
  await client.cancelOrder({
    symbol: 'ETHBTC',
    orderId: 1,
  }),
)
```

| Param             | Type   | Required | Description                                                                |
| ----------------- | ------ | -------- | -------------------------------------------------------------------------- |
| symbol            | String | true     |
| orderId           | Number | true     | Not required if `origClientOrderId` is used                                |
| origClientOrderId | String | false    |
| newClientOrderId  | String | false    | Used to uniquely identify this cancel. Automatically generated by default. |
| recvWindow        | Number | false    |

<details>
<summary>Output</summary>

```js
{
  symbol: 'ETHBTC',
  origClientOrderId: 'bnAoRHgI18gRD80FJmsfNP',
  orderId: 1,
  clientOrderId: 'RViSsQPTp1v3WmLYpeKT11'
}
```

</details>

#### cancelOrderOco

Cancel an entire Order List.

```js
console.log(
  await client.cancelOrderOco({
    symbol: 'ETHBTC',
    orderListId: 0,
  }),
)
```

| Param             | Type   | Required | Description                                                                |
| ----------------- | ------ | -------- | -------------------------------------------------------------------------- |
| symbol            | String | true     |
| orderListId       | Number | true     | Not required if `listClientOrderId` is used                                |
| listClientOrderId | String | false    |
| newClientOrderId  | String | false    | Used to uniquely identify this cancel. Automatically generated by default. |
| recvWindow        | Number | false    |

<details>
<summary>Output</summary>

```js
{
  orderListId: 0,
  contingencyType: 'OCO',
  listStatusType: 'ALL_DONE',
  listOrderStatus: 'ALL_DONE',
  listClientOrderId: 'C3wyj4WVEktd7u9aVBRXcN',
  transactionTime: 1574040868128,
  symbol: 'LTCBTC',
  orders: [
    {
      symbol: 'LTCBTC',
      orderId: 2,
      clientOrderId: 'pO9ufTiFGg3nw2fOdgeOXa'
    },
    {
      symbol: 'LTCBTC',
      orderId: 3,
      clientOrderId: 'TXOvglzXuaubXAaENpaRCB'
    }
  ],
  orderReports: [
    {
      symbol: 'LTCBTC',
      origClientOrderId: 'pO9ufTiFGg3nw2fOdgeOXa',
      orderId: 2,
      orderListId: 0,
      clientOrderId: 'unfWT8ig8i0uj6lPuYLez6',
      price: '1.00000000',
      origQty: '10.00000000',
      executedQty: '0.00000000',
      cummulativeQuoteQty: '0.00000000',
      status: 'CANCELED',
      timeInForce: 'GTC',
      type: 'STOP_LOSS_LIMIT',
      side: 'SELL',
      stopPrice: '1.00000000'
    },
    {
      symbol: 'LTCBTC',
      origClientOrderId: 'TXOvglzXuaubXAaENpaRCB',
      orderId: 3,
      orderListId: 0,
      clientOrderId: 'unfWT8ig8i0uj6lPuYLez6',
      price: '3.00000000',
      origQty: '10.00000000',
      executedQty: '0.00000000',
      cummulativeQuoteQty: '0.00000000',
      status: 'CANCELED',
      timeInForce: 'GTC',
      type: 'LIMIT_MAKER',
      side: 'SELL'
    }
  ]
}
```

</details>

#### cancelOpenOrders

Cancels all active orders on a symbol.
This includes OCO orders.

```js
console.log(
  await client.cancelOpenOrders({
    symbol: 'ETHBTC'
  }),
)
```
| Param      | Type     | Required  |
|------------|----------|-----------|
| symbol     | String   | true      |

<details>
<summary>Output</summary>

```js
[
  {
    symbol: 'ETHBTC',
    origClientOrderId: 'bnAoRHgI18gRD80FJmsfNP',
    orderId: 1,
    clientOrderId: 'RViSsQPTp1v3WmLYpeKT11'
  },
  {
    symbol: 'ETHBTC',
    origClientOrderId: 'IDbzcGmfwSCKihxILK1snu',
    orderId: 2,
    clientOrderId: 'HKFcuWAm9euMgRuwVGR8CL'
  }
]
```

</details>

#### openOrders

Get all open orders on a symbol.

```js
console.log(
  await client.openOrders({
    symbol: 'XLMBTC',
  }),
)
```

| Param      | Type   | Required |
| ---------- | ------ | -------- |
| symbol     | String | true     |
| recvWindow | Number | false    |

<details>
<summary>Output</summary>

```js
;[
  {
    symbol: 'XLMBTC',
    orderId: 11271740,
    clientOrderId: 'ekHkROfW98gBN80LTfufQZ',
    price: '0.00001081',
    origQty: '1331.00000000',
    executedQty: '0.00000000',
    status: 'NEW',
    timeInForce: 'GTC',
    type: 'LIMIT',
    side: 'BUY',
    stopPrice: '0.00000000',
    icebergQty: '0.00000000',
    time: 1522682290485,
    isWorking: true,
  },
]
```

</details>

#### allOrders

Get all account orders on a symbol; active, canceled, or filled.

```js
console.log(
  await client.allOrders({
    symbol: 'ETHBTC',
  }),
)
```

| Param      | Type   | Required | Default | Description                                                                            |
| ---------- | ------ | -------- | ------- | -------------------------------------------------------------------------------------- |
| symbol     | String | true     |
| orderId    | Number | false    |         | If set, it will get orders >= that orderId. Otherwise most recent orders are returned. |
| limit      | Number | false    | `500`   | Max `500`                                                                              |
| recvWindow | Number | false    |

<details>
<summary>Output</summary>

```js
;[
  {
    symbol: 'ENGETH',
    orderId: 191938,
    clientOrderId: '1XZTVBTGS4K1e',
    price: '0.00138000',
    origQty: '1.00000000',
    executedQty: '1.00000000',
    status: 'FILLED',
    timeInForce: 'GTC',
    type: 'LIMIT',
    side: 'SELL',
    stopPrice: '0.00000000',
    icebergQty: '0.00000000',
    time: 1508611114735,
    isWorking: true,
  },
]
```

</details>


#### allOrdersOCO

Retrieves all OCO based on provided optional parameters

```js
console.log(
  await client.allOrdersOCO({
    timestamp: 1565245913483,
  }),
)
```

| Param      | Type    | Required | Default | Description                                               |
|------------|---------|----------|---------|-----------------------------------------------------------|
| timestamp  | Number  | true     |         |                                                           |
| startTime  | Number  | false    |         |                                                           |
| endTime    | Number  | false    |         |                                                           |
| limit      | Integer | false    | `500`   | Max `1000`                                                |
| recvWindow | Number  | false    |         | The value cannot be greater than 60000                    |
| formId     | Number  | false    |         | If supplied, neither startTime or endTime can be provided |

<details>
<summary>Output</summary>

```js
;[
  {
    "orderListId": 29,
    "contingencyType": "OCO",
    "listStatusType": "EXEC_STARTED",
    "listOrderStatus": "EXECUTING",
    "listClientOrderId": "amEEAXryFzFwYF1FeRpUoZ",
    "transactionTime": 1565245913483,
    "symbol": "LTCBTC",
    "orders": [
      {
        "symbol": "LTCBTC",
        "orderId": 4,
        "clientOrderId": "oD7aesZqjEGlZrbtRpy5zB"
      },
      {
        "symbol": "LTCBTC",
        "orderId": 5,
        "clientOrderId": "Jr1h6xirOxgeJOUuYQS7V3"
      }
    ]
  },
  {
    "orderListId": 28,
    "contingencyType": "OCO",
    "listStatusType": "EXEC_STARTED",
    "listOrderStatus": "EXECUTING",
    "listClientOrderId": "hG7hFNxJV6cZy3Ze4AUT4d",
    "transactionTime": 1565245913407,
    "symbol": "LTCBTC",
    "orders": [
      {
        "symbol": "LTCBTC",
        "orderId": 2,
        "clientOrderId": "j6lFOfbmFMRjTYA7rRJ0LP"
      },
      {
        "symbol": "LTCBTC",
        "orderId": 3,
        "clientOrderId": "z0KCjOdditiLS5ekAFtK81"
      }
    ]
  }
]
```

</details>


#### accountInfo

Get current account information.

```js
console.log(await client.accountInfo())
```

| Param      | Type   | Required |
| ---------- | ------ | -------- |
| recvWindow | Number | false    |

<details>
<summary>Output</summary>

```js
{
  makerCommission: 10,
  takerCommission: 10,
  buyerCommission: 0,
  sellerCommission: 0,
  canTrade: true,
  canWithdraw: true,
  canDeposit: true,
  balances: [
    { asset: 'BTC', free: '0.00000000', locked: '0.00000000' },
    { asset: 'LTC', free: '0.00000000', locked: '0.00000000' },
  ]
}
```

</details>

#### myTrades

Get trades for the current authenticated account and symbol.

```js
console.log(
  await client.myTrades({
    symbol: 'ETHBTC',
  }),
)
```

| Param      | Type   | Required | Default | Description                                             |
| ---------- | ------ | -------- | ------- | ------------------------------------------------------- |
| symbol     | String | true     |
| limit      | Number | false    | `500`   | Max `1000`                                              |
| fromId     | Number | false    |         | TradeId to fetch from. Default gets most recent trades. |
| orderId    | Number | false    |         | This can only be used in combination with symbol.       |
| startTime  | Number | false    |         |                                                         |
| endTime    | Number | false    |         |                                                         |
| recvWindow | Number | false    | `5000`  | The value cannot be greater than `60000`.               |

<details>
<summary>Output</summary>

```js
;[
  {
    id: 9960,
    orderId: 191939,
    price: '0.00138000',
    qty: '10.00000000',
    commission: '0.00001380',
    commissionAsset: 'ETH',
    time: 1508611114735,
    isBuyer: false,
    isMaker: false,
    isBestMatch: true,
  },
]
```

</details>

#### dailyAccountSnapshot

Get asset snapshot for the current authenticated account.

```js
console.log(
  await client.accountSnapshot({
    "type": "SPOT"
  });
)
```

| Param      | Type   | Required | Default | Description                                             |
| ---------- | ------ | -------- | ------- | ------------------------------------------------------- |
| type       | String | true     |
| startTime  | Number | false    |
| endTime    | Number | false    |
| limit      | Number | false    | `5`     | min `5`, max `30`, default `5`                          |
| recvWindow | Number | false    |

<details>
<summary>Output</summary>

```js
{
   "code":200, // 200 for success; others are error codes
   "msg":"", // error message
   "snapshotVos":[
      {
         "data":{
            "balances":[
               {
                  "asset":"BTC",
                  "free":"0.09905021",
                  "locked":"0.00000000"
               },
               {
                  "asset":"USDT",
                  "free":"1.89109409",
                  "locked":"0.00000000"
               }
            ],
            "totalAssetOfBtc":"0.09942700"
         },
         "type":"spot",
         "updateTime":1576281599000
      }
   ]
}
```

</details>

#### tradesHistory

Lookup symbol trades history.

```js
console.log(await client.tradesHistory({ symbol: 'ETHBTC' }))
```

| Param  | Type   | Required | Default | Description                                             |
| ------ | ------ | -------- | ------- | ------------------------------------------------------- |
| symbol | String | true     |
| limit  | Number | false    | `500`   | Max `500`                                               |
| fromId | Number | false    | `null`  | TradeId to fetch from. Default gets most recent trades. |

<details>
<summary>Output</summary>

```js
;[
  {
    id: 28457,
    price: '4.00000100',
    qty: '12.00000000',
    time: 1499865549590,
    isBuyerMaker: true,
    isBestMatch: true,
  },
]
```

</details>

#### withdrawHistory

Get the account withdraw history.

```js
console.log(await client.withdrawHistory())
```

| Param      | Type   | Required | Description                                                                                                |
| ---------- | ------ | -------- | ---------------------------------------------------------------------------------------------------------- |
| asset      | String | false    |                                                                                                            |
| status     | Number | false    | 0 (0: Email Sent, 1: Cancelled 2: Awaiting Approval, 3: Rejected, 4: Processing, 5: Failure, 6: Completed) |
| offset     | Number | false    |                                                                                                            |
| limit      | Number | false    |                                                                                                            |
| startTime  | Number | false    |                                                                                                            |
| endTime    | Number | false    |                                                                                                            |
| recvWindow | Number | false    |                                                                                                            |

<details>
<summary>Output</summary>

```js
[
    {
        "address": "0x94df8b352de7f46f64b01d3666bf6e936e44ce60",
        "amount": "8.91000000",
        "applyTime": "2019-10-12 11:12:02",
        "coin": "USDT",
        "id": "b6ae22b3aa844210a7041aee7589627c",
        "withdrawOrderId": "WITHDRAWtest123", // will not be returned if there's no withdrawOrderId for this withdraw.
        "network": "ETH",
        "transferType": 0,   // 1 for internal transfer, 0 for external transfer
        "status": 6,
        "txId": "0xb5ef8c13b968a406cc62a93a8bd80f9e9a906ef1b3fcf20a2e48573c17659268"
    },
    {
        "address": "1FZdVHtiBqMrWdjPyRPULCUceZPJ2WLCsB",
        "amount": "0.00150000",
        "applyTime": "2019-09-24 12:43:45",
        "coin": "BTC",
        "id": "156ec387f49b41df8724fa744fa82719",
        "network": "BTC",
        "status": 6,
        "txId": "60fd9007ebfddc753455f95fafa808c4302c836e4d1eebc5a132c36c1d8ac354"
    }
]
```

</details>

#### withdraw

Triggers the withdraw process.

```js
console.log(
  await client.withdraw({
    coin: 'ETH',
    network: 'ETH',
    address: '0xfa97c22a03d8522988c709c24283c0918a59c795',
    amount: 100,
    // addressTag: '' // MEMO
  }),
)
```

| Param      | Type   | Required | Description                |
| ---------- | ------ | -------- | -------------------------- |
| asset      | String | true     |
| address    | String | true     |
| amount     | Number | true     |
| name       | String | false    | Description of the address |
| recvWindow | Number | false    |

<details>
<summary>Output</summary>

```js
{
    "id":"7213fea8e94b4a5593d507237e5a555b"
}
```

</details>

#### depositAddress

Fetch deposit address with network.

```js
console.log(await client.depositAddress({ coin: 'NEO' }))
```

| Param    | Type   | Required | Description      |
| -------- | ------ | -------- | ---------------- |
| coin     | String | true     | The coin name    |
| network  | String | false    | The network name |

<details>
<summary>Output</summary>

```js
{
  address: 'AM6ytPW78KYxQCmU2pHYGcee7GypZ7Yhhc',
  coin: 'NEO',
  tag: '',
  url: 'https://neoscan.io/address/AM6ytPW78KYxQCmU2pHYGcee7GypZ7Yhhc'
}
```

</details>


#### depositHistory

Fetch deposit address with network.

```js
console.log(await client.depositHistory())
```

| Param      | Type   | Required | Description      |
| ---------- | ------ | -------- | ---------------- |
| coin       | String | false    | The coin name    |
| status     | Number | false    | 0 (0:pending, 6: credited but cannot withdraw, 1:success) |
| startTime  | Number | false    | Default: 90 days from current timestamp |
| endTime    | Number | false    | Default: present timestamp |
| offset     | Number | false    | default: 0       |
| limit      | Number | false    |                  |
| recvWindow | Number | false    |                  |

<details>
<summary>Output</summary>

```js
[
    {
        "amount": "0.00999800",
        "coin": "PAXG",
        "network": "ETH",
        "status": 1,
        "address": "0x788cabe9236ce061e5a892e1a59395a81fc8d62c",
        "addressTag": "",
        "txId": "0xaad4654a3234aa6118af9b4b335f5ae81c360b2394721c019b5d1e75328b09f3",
        "insertTime": 1599621997000,
        "transferType": 0,
        "confirmTimes": "12/12"
    },
    {
        "amount": "0.50000000",
        "coin": "IOTA",
        "network": "IOTA",
        "status": 1,
        "address": "SIZ9VLMHWATXKV99LH99CIGFJFUMLEHGWVZVNNZXRJJVWBPHYWPPBOSDORZ9EQSHCZAMPVAPGFYQAUUV9DROOXJLNW",
        "addressTag": "",
        "txId": "ESBFVQUTPIWQNJSPXFNHNYHSQNTGKRVKPRABQWTAXCDWOAKDKYWPTVG9BGXNVNKTLEJGESAVXIKIZ9999",
        "insertTime": 1599620082000,
        "transferType": 0,
        "confirmTimes": "1/1"
    }
]
```

</details>

#### tradeFee

Retrieve the account trade Fee per asset.

```js
console.log(await client.tradeFee())
```

<details>
<summary>Output</summary>

```js
[
    {
      "symbol": "ADABNB",
      "makerCommission": 0.9000,
      "takerCommission": 1.0000
    },
    {
      "symbol": "BNBBTC",
      "makerCommission": 0.3000,
      "takerCommission": 0.3000
    }
]

```

</details>

#### capitalConfigs

Get information of coins (available for deposit and withdraw) for user.

```js
console.log(await client.capitalConfigs())
```

<details>
<summary>Output</summary>

```js
[
  {
    'coin': 'CTR',
    'depositAllEnable': false,
    'free': '0.00000000',
    'freeze': '0.00000000',
    'ipoable': '0.00000000',
    'ipoing': '0.00000000',
    'isLegalMoney': false,
    'locked': '0.00000000',
    'name': 'Centra',
    'networkList': [
      {
        'addressRegex': '^(0x)[0-9A-Fa-f]{40}$',
        'coin': 'CTR',
        'depositDesc': 'Delisted, Deposit Suspended',
        'depositEnable': false,
        'isDefault': true,
        'memoRegex': '',
        'minConfirm': 12,
        'name': 'ERC20',
        'network': 'ETH',
        'resetAddressStatus': false,
        'specialTips': '',
        'unLockConfirm': 0,
        'withdrawDesc': '',
        'withdrawEnable': true,
        'withdrawFee': '35.00000000',
        'withdrawIntegerMultiple': '0.00000001',
        'withdrawMax': '0.00000000',
        'withdrawMin': '70.00000000'
      }
    ],
    'storage': '0.00000000',
    'trading': false,
    'withdrawAllEnable': true,
    'withdrawing': '0.00000000'
  }
]
```

</details>

#### universalTransfer

You need to enable Permits Universal Transfer option for the api key which requests this endpoint.

```js
console.log(await client.universalTransfer({ type: 'MAIN_C2C', asset: 'USDT', amount: '1000' }))
```

| Param      | Type   | Required | Description      |
| ---------- | ------ | -------- | ---------------- |
| type       | String | true     |
| asset      | String | true     |
| amount     | String | true     |
| recvWindow | Number | false    |

<details>
<summary>Output</summary>

```js
{
  tranId:13526853623
}
```

</details>

#### universalTransferHistory

```js
console.log(await client.universalTransferHistory({ type: 'MAIN_C2C' }))
```

| Param      | Type   | Required | Description         |
| ---------- | ------ | -------- | ------------------- |
| type       | String | true     |
| startTime  | Number | false    |
| endTime    | Number | false    |
| current    | Number | false    | Default 1           |
| size       | Number | false    | Default 10, Max 100 |
| recvWindow | Number | false    |

<details>
<summary>Output</summary>

```js
{
  "total": 2,
  "rows": [
    {
      "asset":"USDT",
      "amount":"1",
      "type":"MAIN_C2C"
      "status": "CONFIRMED",
      "tranId": 11415955596,
      "timestamp":1544433328000
    },
    {
      "asset":"USDT",
      "amount":"2",
      "type":"MAIN_C2C",
      "status": "CONFIRMED",
      "tranId": 11366865406,
      "timestamp":1544433328000
    }
  ]
}
```

</details>

#### assetDetail

```js
console.log(await client.assetDetail())
```

| Param      | Type     | Required | Description         |
| ---------- | -------- | -------- | ------------------- |
| recvWindow | Number   | false    |

<details>
<summary>Output</summary>

```js
{
        "CTR": {
            "minWithdrawAmount": "70.00000000", //min withdraw amount
            "depositStatus": false,//deposit status (false if ALL of networks' are false)
            "withdrawFee": 35, // withdraw fee
            "withdrawStatus": true, //withdraw status (false if ALL of networks' are false)
            "depositTip": "Delisted, Deposit Suspended" //reason
        },
        "SKY": {
            "minWithdrawAmount": "0.02000000",
            "depositStatus": true,
            "withdrawFee": 0.01,
            "withdrawStatus": true
        }
}
```

</details>

#### getBnbBurn

```js
console.log(await client.getBnbBurn())
```

| Param      | Type     | Required | Description         |
| ---------- | -------- | -------- | ------------------- |
| recvWindow | Number   | false    | No more than 60000  |

<details>
<summary>Output</summary>

```js
{
   "spotBNBBurn":true,
   "interestBNBBurn": false
}
```

</details>

#### setBnbBurn

```js
console.log(await client.setBnbBurn({ spotBNBBurn: "true" }))
```

| Param           | Type     | Required | Description         |
| --------------- | -------- | -------- | ------------------- |
| spotBNBBurn     | String   | false    | "true" or "false"; Determines whether to use BNB to pay for trading fees on SPOT |
| interestBNBBurn | String   | false    | "true" or "false"; Determines whether to use BNB to pay for margin loan's interest  |
| recvWindow      | Number   | false    | No more than 60000 |

<details>
<summary>Output</summary>

```js
{
   "spotBNBBurn":true,
   "interestBNBBurn": false
}
```

</details>

#### dustLog

```js
console.log(await client.dustLog())
```

| Param      | Type     | Required | Description         |
| ---------- | -------- | -------- | ------------------- |
| startTime  | Number   | false    |
| endTime    | Number   | false    |
| recvWindow | Number   | false    |

<details>
<summary>Output</summary>

```js
{
        "total": 8,   //Total counts of exchange
        "userAssetDribblets": [
            {
                "operateTime": 1615985535000,
                "totalTransferedAmount": "0.00132256",
                "totalServiceChargeAmount": "0.00002699",
                "transId": 45178372831,
                "userAssetDribbletDetails": [
                    {
                        "transId": 4359321,
                        "serviceChargeAmount": "0.000009",
                        "amount": "0.0009",
                        "operateTime": 1615985535000,
                        "transferedAmount": "0.000441",
                        "fromAsset": "USDT"
                    },
                    {
                        "transId": 4359321,
                        "serviceChargeAmount": "0.00001799",
                        "amount": "0.0009",
                        "operateTime": 1615985535000,
                        "transferedAmount": "0.00088156",
                        "fromAsset": "ETH"
                    }
                ]
            },
            {
                "operateTime":1616203180000,
                "totalTransferedAmount": "0.00058795",
                "totalServiceChargeAmount": "0.000012",
                "transId": 4357015,
                "userAssetDribbletDetails": [
                    {
                        "transId": 4357015,
                        "serviceChargeAmount": "0.00001",
                        "amount": "0.001",
                        "operateTime": 1616203180000,
                        "transferedAmount": "0.00049",
                        "fromAsset": "USDT"
                    },
                    {
                        "transId": 4357015,
                        "serviceChargeAmount": "0.000002",
                        "amount": "0.0001",
                        "operateTime": 1616203180000,
                        "transferedAmount": "0.00009795",
                        "fromAsset": "ETH"
                    }
                ]
            }
        ]
    }
}
```

</details>

#### dustTransfer

```js
console.log(await client.dustTransfer({ asset: ['ETH', 'LTC', 'TRX'] }))
```

| Param      | Type     | Required | Description         |
| ---------- | -------- | -------- | ------------------- |
| asset      | [String] | true     |
| recvWindow | Number   | false    |

<details>
<summary>Output</summary>

```js
{
    "totalServiceCharge":"0.02102542",
    "totalTransfered":"1.05127099",
    "transferResult":[
        {
            "amount":"0.03000000",
            "fromAsset":"ETH",
            "operateTime":1563368549307,
            "serviceChargeAmount":"0.00500000",
            "tranId":2970932918,
            "transferedAmount":"0.25000000"
        },
        {
            "amount":"0.09000000",
            "fromAsset":"LTC",
            "operateTime":1563368549404,
            "serviceChargeAmount":"0.01548000",
            "tranId":2970932918,
            "transferedAmount":"0.77400000"
        },
        {
            "amount":"248.61878453",
            "fromAsset":"TRX",
            "operateTime":1563368549489,
            "serviceChargeAmount":"0.00054542",
            "tranId":2970932918,
            "transferedAmount":"0.02727099"
        }
    ]
}
```

</details>

#### accountCoins

Retrieve account coins related information. Implemented as `getAll` in Binance Docs.

```js
console.log(await client.accountCoins())
```

| Param      | Type     | Required | Description         |
| ---------- | -------- | -------- | ------------------- |
| recvWindow | Number   | false    |

<details>
<summary>Output</summary>

```js
[
    {
        "coin": "BTC",
        "depositAllEnable": true,
        "free": "0.08074558",
        "freeze": "0.00000000",
        "ipoable": "0.00000000",
        "ipoing": "0.00000000",
        "isLegalMoney": false,
        "locked": "0.00000000",
        "name": "Bitcoin",
        "networkList": [
            {
                "addressRegex": "^(bnb1)[0-9a-z]{38}$",
                "coin": "BTC",
                "depositDesc": "Wallet Maintenance, Deposit Suspended", // shown only when "depositEnable" is false.
                "depositEnable": false,
                "isDefault": false,
                "memoRegex": "^[0-9A-Za-z\\-_]{1,120}$",
                "minConfirm": 1,  // min number for balance confirmation
                "name": "BEP2",
                "network": "BNB",
                "resetAddressStatus": false,
                "specialTips": "Both a MEMO and an Address are required to successfully deposit your BEP2-BTCB tokens to Binance.",
                "unLockConfirm": 0,  // confirmation number for balance unlock
                "withdrawDesc": "Wallet Maintenance, Withdrawal Suspended", // shown only when "withdrawEnable" is false.
                "withdrawEnable": false,
                "withdrawFee": "0.00000220",
                "withdrawMin": "0.00000440"
            },
            {
                "addressRegex": "^[13][a-km-zA-HJ-NP-Z1-9]{25,34}$|^(bc1)[0-9A-Za-z]{39,59}$",
                "coin": "BTC",
                "depositEnable": true,
                "insertTime": 1563532929000,
                "isDefault": true,
                "memoRegex": "",
                "minConfirm": 1,
                "name": "BTC",
                "network": "BTC",
                "resetAddressStatus": false,
                "specialTips": "",
                "unLockConfirm": 2,
                "updateTime": 1571014804000,
                "withdrawEnable": true,
                "withdrawFee": "0.00050000",
                "withdrawIntegerMultiple": "0.00000001",
                "withdrawMin": "0.00100000"
            }
        ],
        "storage": "0.00000000",
        "trading": true,
        "withdrawAllEnable": true,
        "withdrawing": "0.00000000"
    }
]
```

</details>

#### lendingAccount

Get information of lending assets for user.

```js
console.log(await client.lendingAccount())
```

<details>
<summary>Output</summary>

```js
{
    "positionAmountVos": [
        {
            "amount": "75.46000000",
            "amountInBTC": "0.01044819",
            "amountInUSDT": "75.46000000",
            "asset": "USDT"
        },
        {
            "amount": "1.67072036",
            "amountInBTC": "0.00023163",
            "amountInUSDT": "1.67289230",
            "asset": "BUSD"
        }
    ],
    "totalAmountInBTC": "0.01067982",
    "totalAmountInUSDT": "77.13289230",
    "totalFixedAmountInBTC": "0.00000000",
    "totalFixedAmountInUSDT": "0.00000000",
    "totalFlexibleInBTC": "0.01067982",
    "totalFlexibleInUSDT": "77.13289230"
 }
```

</details>

#### fundingWallet

Query funding wallet, includes Binance Pay, Binance Card, Binance Gift Card, Stock Token.

```js
console.log(await client.fundingWallet())
```

| Param      | Type     | Required | Description         |
| ---------- | -------- | -------- | ------------------- |
| asset      | String   | false    |
| needBtcValuation      | String   | false    | 'true' or 'false'

<details>
<summary>Output</summary>

```js
[
    {
        "asset": "USDT",
        "free": "1",
        "locked": "0",
        "freeze": "0",
        "withdrawing": "0",
        "btcValuation": "0.00000091"
    }
]
```

</details>

#### apiPermission

Get API Key Permission.

```js
console.log(await client.apiPermission())
```

| Param      | Type     | Required | Description         |
| ---------- | -------- | -------- | ------------------- |
| recvWindow      | Number   | false    |

<details>
<summary>Output</summary>

```js
{
   "ipRestrict": false,
   "createTime": 1623840271000,
   "enableWithdrawals": false,   // This option allows you to withdraw via API. You must apply the IP Access Restriction filter in order to withdrawals
   "enableInternalTransfer": true,  // This option authorizes this key to transfer funds between your master account and your sub account instantly
   "permitsUniversalTransfer": true,  // Authorizes this key to be used for a dedicated universal transfer API to transfer multiple supported currencies. Each business's own transfer API rights are not affected by this authorization
   "enableVanillaOptions": false,  //  Authorizes this key to Vanilla options trading
   "enableReading": true,
   "enableFutures": false,  //  API Key created before your futures account opened does not support futures API service
   "enableMargin": false,   //  This option can be adjusted after the Cross Margin account transfer is completed
   "enableSpotAndMarginTrading": false, // Spot and margin trading
   "tradingAuthorityExpirationTime": 1628985600000  // Expiration time for spot and margin trading permission
}
```

</details>

#### orderListOco

New Order list - OCO. Calls `POST /api/v3/orderList/oco`.

```js
console.log(
  await client.orderListOco({
    symbol: 'BTCUSDT',
    side: 'SELL',
    quantity: '0.001',
    aboveType: 'LIMIT_MAKER',
    abovePrice: '150000',
    belowType: 'STOP_LOSS_LIMIT',
    belowStopPrice: '50000',
    belowPrice: '49000',
    belowTimeInForce: 'GTC',
  }),
)
```

| Param | Type | Mandatory | Description |
| --- | --- | --- | --- |
| symbol | string | YES |  |
| side | enum | YES |  |
| quantity | number | YES | Quantity for both orders of the order list. |
| aboveType | enum | YES |  |
| belowType | enum | YES | Supported values: `STOP_LOSS`, `STOP_LOSS_LIMIT`, `TAKE_PROFIT`, `TAKE_PROFIT_LIMIT` |
| listClientOrderId | string | NO | Arbitrary unique ID among open order lists. Automatically generated if not sent. A new order list with the same `listClientOrderId` is accepted only when the previous one is filled or completely expired. `listClientOr... |
| aboveClientOrderId | string | NO | Arbitrary unique ID among open orders for the above order. Automatically generated if not sent. |
| aboveIcebergQty | number | NO | Note that this can only be used if `aboveTimeInForce` is `GTC`. |
| abovePrice | number | NO | Can be used if `aboveType` is `STOP_LOSS_LIMIT`, `LIMIT_MAKER`, or `TAKE_PROFIT_LIMIT` to specify the limit price. |
| aboveStopPrice | number | NO | Can be used if `aboveType` is `STOP_LOSS`, `STOP_LOSS_LIMIT`, `TAKE_PROFIT`, `TAKE_PROFIT_LIMIT`. Either `aboveStopPrice` or `aboveTrailingDelta` or both, must be specified. |
| aboveTrailingDelta | number | NO | See Trailing Stop order FAQ |
| aboveTimeInForce | enum | NO | Required if `aboveType` is `STOP_LOSS_LIMIT` or `TAKE_PROFIT_LIMIT`. |
| aboveStrategyId | number | NO | Arbitrary numeric value identifying the above order within an order strategy. |
| aboveStrategyType | number | NO | Arbitrary numeric value identifying the above order strategy. Values smaller than `1000000` are reserved and cannot be used. |
| abovePegPriceType | enum | NO | `PRIMARY_PEG` or `MARKET_PEG`. See Pegged Orders |
| abovePegOffsetType | enum | NO |  |
| abovePegOffsetValue | number | NO |  |
| belowClientOrderId | string | NO | Arbitrary unique ID among open orders for the below order. Automatically generated if not sent. |
| belowIcebergQty | number | NO | Note that this can only be used if `belowTimeInForce` is `GTC`. |
| belowPrice | number | NO | Can be used if `belowType` is `STOP_LOSS_LIMIT`, `LIMIT_MAKER`, or `TAKE_PROFIT_LIMIT` to specify the limit price. |
| belowStopPrice | number | NO | Can be used if `belowType` is `STOP_LOSS`, `STOP_LOSS_LIMIT`, `TAKE_PROFIT`, `TAKE_PROFIT_LIMIT`. Either `belowStopPrice` or `belowTrailingDelta` or both, must be specified. |
| belowTrailingDelta | number | NO | See Trailing Stop order FAQ |
| belowTimeInForce | enum | NO | Required if `belowType` is `STOP_LOSS_LIMIT` or `TAKE_PROFIT_LIMIT`. |
| belowStrategyId | number | NO | Arbitrary numeric value identifying the below order within an order strategy. |
| belowStrategyType | number | NO | Arbitrary numeric value identifying the below order strategy. Values smaller than `1000000` are reserved and cannot be used. |
| belowPegPriceType | enum | NO | See Pegged Orders |
| belowPegOffsetType | enum | NO |  |
| belowPegOffsetValue | number | NO |  |
| newOrderRespType | enum | NO | Select response format: `ACK`, `RESULT`, `FULL`. |
| selfTradePreventionMode | enum | NO | The allowed enums is dependent on what is configured on the symbol. Supported values: STP Modes |
| aboveQuoteNotionalLimit | number | NO | Quote notional limit for the above order (only for orders on the BUY side). See Quote Notional Limit. |
| belowQuoteNotionalLimit | number | NO | Quote notional limit for the below order (only for orders on the BUY side). See Quote Notional Limit. |
| recvWindow | number | NO | The value cannot be greater than `60000`. Supports up to three decimal places of precision (e.g., 6000.346) so that microseconds may be specified. |

<details>
<summary>Output</summary>

```js
{
  "orderListId": 4965750,
  "contingencyType": "OCO",
  "listStatusType": "EXEC_STARTED",
  "listOrderStatus": "EXECUTING",
  "listClientOrderId": "x-TKT5PX2F62e9bf4c12fa412ba40026",
  "transactionTime": 1796892865545,
  "symbol": "BTCUSDT",
  "orders": [
    {
      "symbol": "BTCUSDT",
      "orderId": 90168575600,
      "clientOrderId": "BsKkWdhBLWbn2cSWqz986D"
    },
    {
      "symbol": "BTCUSDT",
      "orderId": 90168575601,
      "clientOrderId": "spF0uWl7NDEhcKXIekesQ8"
    }
  ],
  "orderReports": [
    {
      "symbol": "BTCUSDT",
      "orderId": 90168575600,
      "orderListId": 4965750,
      "clientOrderId": "BsKkWdhBLWbn2cSWqz986D",
      "transactTime": 1796892865545,
      "price": "42394.83000000",
      "origQty": "0.00100000",
      "executedQty": "0.00000000",
      "origQuoteOrderQty": "0.00000000",
      "cummulativeQuoteQty": "0.00000000",
      "status": "NEW",
      "timeInForce": "GTC",
      "type": "STOP_LOSS_LIMIT",
      "side": "SELL",
      "stopPrice": "42871.18000000",
      "workingTime": -1,
      "selfTradePreventionMode": "EXPIRE_MAKER"
    },
  // ...
```

</details>

#### orderListOto

New Order list - OTO. Calls `POST /api/v3/orderList/oto`.

```js
console.log(
  await client.orderListOto({
    symbol: 'BTCUSDT',
    workingType: 'LIMIT',
    workingSide: 'BUY',
    workingPrice: '50000',
    workingQuantity: '0.001',
    workingTimeInForce: 'GTC',
    pendingType: 'LIMIT',
    pendingSide: 'SELL',
    pendingPrice: '150000',
    pendingQuantity: '0.001',
    pendingTimeInForce: 'GTC',
  }),
)
```

| Param | Type | Mandatory | Description |
| --- | --- | --- | --- |
| symbol | string | YES |  |
| workingType | enum | YES | Supported values: `LIMIT`, `LIMIT_MAKER` |
| workingSide | enum | YES | Supported values: Order Side |
| workingPrice | number | YES |  |
| workingQuantity | number | YES | Sets the quantity for the working order. |
| pendingType | enum | YES | Supported values: Order Types. Note that `MARKET` orders using `quoteOrderQty` are not supported. |
| pendingSide | enum | YES | Supported values: Order Side |
| pendingQuantity | number | YES | Sets the quantity for the pending order. |
| listClientOrderId | string | NO | Arbitrary unique ID among open order lists. Automatically generated if not sent. A new order list with the same `listClientOrderId` is accepted only when the previous one is filled or completely expired. `listClientOr... |
| newOrderRespType | enum | NO | Format of the JSON response. Supported values: Order Response Type |
| selfTradePreventionMode | enum | NO | The allowed enums is dependent on what is configured on the symbol. Supported values: STP Modes |
| workingClientOrderId | string | NO | Arbitrary unique ID among open orders for the working order. Automatically generated if not sent. |
| workingIcebergQty | number | NO | This can only be used if `workingTimeInForce` is `GTC`, or if `workingType` is `LIMIT_MAKER`. |
| workingTimeInForce | enum | NO | Supported values: Time In Force |
| workingStrategyId | number | NO | Arbitrary numeric value identifying the working order within an order strategy. |
| workingStrategyType | number | NO | Arbitrary numeric value identifying the working order strategy. Values smaller than `1000000` are reserved and cannot be used. |
| workingPegPriceType | enum | NO | See Pegged Orders |
| workingPegOffsetType | enum | NO |  |
| workingPegOffsetValue | number | NO |  |
| pendingClientOrderId | string | NO | Arbitrary unique ID among open orders for the pending order. Automatically generated if not sent. |
| pendingPrice | number | NO |  |
| pendingStopPrice | number | NO |  |
| pendingTrailingDelta | number | NO |  |
| pendingIcebergQty | number | NO | This can only be used if `pendingTimeInForce` is `GTC` or if `pendingType` is `LIMIT_MAKER`. |
| pendingTimeInForce | enum | NO | Supported values: Time In Force |
| pendingStrategyId | number | NO | Arbitrary numeric value identifying the pending order within an order strategy. |
| pendingStrategyType | number | NO | Arbitrary numeric value identifying the pending order strategy. Values smaller than `1000000` are reserved and cannot be used. |
| pendingPegPriceType | enum | NO | See Pegged Orders |
| pendingPegOffsetType | enum | NO |  |
| pendingPegOffsetValue | number | NO |  |
| workingQuoteNotionalLimit | number | NO | Quote notional limit for the working order (only for orders on the BUY side). See Quote Notional Limit. |
| pendingQuoteNotionalLimit | number | NO | Quote notional limit for the pending order (only for orders on the BUY side). See Quote Notional Limit. |
| recvWindow | number | NO | The value cannot be greater than `60000`. Supports up to three decimal places of precision (e.g., 6000.346) so that microseconds may be specified. |

<details>
<summary>Output</summary>

```js
{
  "orderListId": 4965751,
  "contingencyType": "OTO",
  "listStatusType": "EXEC_STARTED",
  "listOrderStatus": "EXECUTING",
  "listClientOrderId": "x-TKT5PX2Fb55c3b04cdfe49b5b2f063",
  "transactionTime": 1796892866717,
  "symbol": "BTCUSDT",
  "orders": [
    {
      "symbol": "BTCUSDT",
      "orderId": 90168578786,
      "clientOrderId": "SpnMBfmwAnTibBmOgHXnAm"
    },
    {
      "symbol": "BTCUSDT",
      "orderId": 90168578787,
      "clientOrderId": "AsY99aLyKdbK8tK04dHQkX"
    }
  ],
  "orderReports": [
    {
      "symbol": "BTCUSDT",
      "orderId": 90168578786,
      "orderListId": 4965751,
      "clientOrderId": "SpnMBfmwAnTibBmOgHXnAm",
      "transactTime": 1796892866717,
      "price": "42871.18000000",
      "origQty": "0.00100000",
      "executedQty": "0.00000000",
      "origQuoteOrderQty": "0.00000000",
      "cummulativeQuoteQty": "0.00000000",
      "status": "NEW",
      "timeInForce": "GTC",
      "type": "LIMIT",
      "side": "BUY",
      "workingTime": 1796892866717,
      "selfTradePreventionMode": "EXPIRE_MAKER"
    },
    {
  // ...
```

</details>

#### orderListOtoco

New Order list - OTOCO. Calls `POST /api/v3/orderList/otoco`.

```js
console.log(
  await client.orderListOtoco({
    symbol: 'BTCUSDT',
    workingType: 'LIMIT',
    workingSide: 'BUY',
    workingPrice: '50000',
    workingQuantity: '0.001',
    workingTimeInForce: 'GTC',
    pendingSide: 'SELL',
    pendingQuantity: '0.001',
    pendingAboveType: 'LIMIT_MAKER',
    pendingAbovePrice: '150000',
    pendingBelowType: 'STOP_LOSS_LIMIT',
    pendingBelowStopPrice: '45000',
    pendingBelowPrice: '44000',
    pendingBelowTimeInForce: 'GTC',
  }),
)
```

| Param | Type | Mandatory | Description |
| --- | --- | --- | --- |
| symbol | string | YES |  |
| workingType | enum | YES | Supported values: `LIMIT`, `LIMIT_MAKER` |
| workingSide | enum | YES | Supported values: Order Side |
| workingPrice | number | YES |  |
| workingQuantity | number | YES | Sets the quantity for the working order. |
| pendingSide | enum | YES | Supported values: Order Side |
| pendingQuantity | number | YES | Sets the quantity for the pending orders. |
| pendingAboveType | enum | YES | Supported values: `STOP_LOSS_LIMIT`, `STOP_LOSS`, `LIMIT_MAKER`, `TAKE_PROFIT`, `TAKE_PROFIT_LIMIT` |
| listClientOrderId | string | NO | Arbitrary unique ID among open order lists. Automatically generated if not sent. A new order list with the same `listClientOrderId` is accepted only when the previous one is filled or completely expired. `listClientOr... |
| newOrderRespType | enum | NO | Format of the JSON response. Supported values: Order Response Type |
| selfTradePreventionMode | enum | NO | The allowed enums is dependent on what is configured on the symbol. Supported values: STP Modes |
| workingClientOrderId | string | NO | Arbitrary unique ID among open orders for the working order. Automatically generated if not sent. |
| workingIcebergQty | number | NO | This can only be used if `workingTimeInForce` is `GTC`, or if `workingType` is `LIMIT_MAKER`. |
| workingTimeInForce | enum | NO | Supported values: Time In Force |
| workingStrategyId | number | NO | Arbitrary numeric value identifying the working order within an order strategy. |
| workingStrategyType | number | NO | Arbitrary numeric value identifying the working order strategy. Values smaller than `1000000` are reserved and cannot be used. |
| workingPegPriceType | enum | NO | See Pegged Orders |
| workingPegOffsetType | enum | NO |  |
| workingPegOffsetValue | number | NO |  |
| pendingAboveClientOrderId | string | NO | Arbitrary unique ID among open orders for the pending above order. Automatically generated if not sent. |
| pendingAbovePrice | number | NO | Can be used if `pendingAboveType` is `STOP_LOSS_LIMIT`, `LIMIT_MAKER`, or `TAKE_PROFIT_LIMIT` to specify the limit price. |
| pendingAboveStopPrice | number | NO | Can be used if `pendingAboveType` is `STOP_LOSS`, `STOP_LOSS_LIMIT`, `TAKE_PROFIT`, `TAKE_PROFIT_LIMIT`. |
| pendingAboveTrailingDelta | number | NO | See Trailing Stop order FAQ |
| pendingAboveIcebergQty | number | NO | This can only be used if `pendingAboveTimeInForce` is `GTC` or if `pendingAboveType` is `LIMIT_MAKER`. |
| pendingAboveTimeInForce | enum | NO | Required if `pendingAboveType` is `STOP_LOSS_LIMIT` or `TAKE_PROFIT_LIMIT`. |
| pendingAboveStrategyId | number | NO | Arbitrary numeric value identifying the pending above order within an order strategy. |
| pendingAboveStrategyType | number | NO | Arbitrary numeric value identifying the pending above order strategy. Values smaller than `1000000` are reserved and cannot be used. |
| pendingAbovePegPriceType | enum | NO | See Pegged Orders |
| pendingAbovePegOffsetType | enum | NO |  |
| pendingAbovePegOffsetValue | number | NO |  |
| pendingBelowType | enum | NO | Supported values: `STOP_LOSS`, `STOP_LOSS_LIMIT`, `TAKE_PROFIT`, `TAKE_PROFIT_LIMIT` |
| pendingBelowClientOrderId | string | NO | Arbitrary unique ID among open orders for the pending below order. Automatically generated if not sent. |
| pendingBelowPrice | number | NO | Can be used if `pendingBelowType` is `STOP_LOSS_LIMIT` or `TAKE_PROFIT_LIMIT` to specify the limit price. |
| pendingBelowStopPrice | number | NO | Can be used if `pendingBelowType` is `STOP_LOSS`, `STOP_LOSS_LIMIT`, `TAKE_PROFIT`, `TAKE_PROFIT_LIMIT`. Either `pendingBelowStopPrice` or `pendingBelowTrailingDelta` or both, must be specified. |
| pendingBelowTrailingDelta | number | NO | See Trailing Stop order FAQ |
| pendingBelowIcebergQty | number | NO | This can only be used if `pendingBelowTimeInForce` is `GTC`, or if `pendingBelowType` is `LIMIT_MAKER`. |
| pendingBelowTimeInForce | enum | NO | Required if `pendingBelowType` is `STOP_LOSS_LIMIT` or `TAKE_PROFIT_LIMIT`. |
| pendingBelowStrategyId | number | NO | Arbitrary numeric value identifying the pending below order within an order strategy. |
| pendingBelowStrategyType | number | NO | Arbitrary numeric value identifying the pending below order strategy. Values smaller than `1000000` are reserved and cannot be used. |
| pendingBelowPegPriceType | enum | NO | See Pegged Orders |
| pendingBelowPegOffsetType | enum | NO |  |
| pendingBelowPegOffsetValue | number | NO |  |
| workingQuoteNotionalLimit | number | NO | Quote notional limit for the working order (only for orders on the BUY side). See Quote Notional Limit. |
| pendingAboveQuoteNotionalLimit | number | NO | Quote notional limit for the pending above order (only for orders on the BUY side). See Quote Notional Limit. |
| pendingBelowQuoteNotionalLimit | number | NO | Quote notional limit for the pending below order (only for orders on the BUY side). See Quote Notional Limit. |
| recvWindow | number | NO | The value cannot be greater than `60000`. Supports up to three decimal places of precision (e.g., 6000.346) so that microseconds may be specified. |

<details>
<summary>Output</summary>

```js
{
  "orderListId": 4965752,
  "contingencyType": "OTO",
  "listStatusType": "EXEC_STARTED",
  "listOrderStatus": "EXECUTING",
  "listClientOrderId": "x-TKT5PX2F856016a9df6a4b73b1db7a",
  "transactionTime": 1796892867441,
  "symbol": "BTCUSDT",
  "orders": [
    {
      "symbol": "BTCUSDT",
      "orderId": 90168582017,
      "clientOrderId": "C1bde208IQrwWdNeBNoHP5"
    },
    {
      "symbol": "BTCUSDT",
      "orderId": 90168582018,
      "clientOrderId": "Y2aqkXpGqpBSj8DqeaDDh5"
    },
    {
      "symbol": "BTCUSDT",
      "orderId": 90168582019,
      "clientOrderId": "B7fPGNQGySy5WpfuHIjjAv"
    }
  ],
  "orderReports": [
    {
      "symbol": "BTCUSDT",
      "orderId": 90168582017,
      "orderListId": 4965752,
      "clientOrderId": "C1bde208IQrwWdNeBNoHP5",
      "transactTime": 1796892867441,
      "price": "42871.18000000",
      "origQty": "0.00100000",
      "executedQty": "0.00000000",
      "origQuoteOrderQty": "0.00000000",
      "cummulativeQuoteQty": "0.00000000",
      "status": "NEW",
      "timeInForce": "GTC",
      "type": "LIMIT",
  // ...
```

</details>

#### orderListOpo

New Order List - OPO. Calls `POST /api/v3/orderList/opo`.

```js
console.log(
  await client.orderListOpo({
    symbol: 'BTCUSDT',
    workingType: 'LIMIT',
    workingSide: 'BUY',
    workingPrice: '50000',
    workingQuantity: '0.001',
    workingTimeInForce: 'GTC',
    pendingType: 'LIMIT',
    pendingSide: 'SELL',
    pendingPrice: '150000',
    pendingTimeInForce: 'GTC',
  }),
)
```

| Param | Type | Mandatory | Description |
| --- | --- | --- | --- |
| symbol | string | YES |  |
| workingType | enum | YES | Supported values: `LIMIT`, `LIMIT_MAKER` |
| workingSide | enum | YES | Supported values: Order Side |
| workingPrice | number | YES | Price for the working order. |
| workingQuantity | number | YES | Sets the quantity for the working order. |
| pendingType | enum | YES | Supported values: Order Types. Note that `MARKET` orders using `quoteOrderQty` are not supported. |
| pendingSide | enum | YES | Supported values: Order Side |
| listClientOrderId | string | NO | Arbitrary unique ID among open order lists. Automatically generated if not sent. A new order list with the same `listClientOrderId` is accepted only when the previous one is filled or completely expired. `listClientOr... |
| newOrderRespType | enum | NO | Format of the JSON response. Supported values: Order Response Type |
| selfTradePreventionMode | enum | NO | The allowed enums is dependent on what is configured on the symbol. Supported values: STP Modes |
| workingClientOrderId | string | NO | Arbitrary unique ID among open orders for the working order. Automatically generated if not sent. |
| workingIcebergQty | number | NO | This can only be used if `workingTimeInForce` is `GTC`, or if `workingType` is `LIMIT_MAKER`. |
| workingTimeInForce | enum | NO | Supported values: Time In Force |
| workingStrategyId | number | NO | Arbitrary numeric value identifying the working order within an order strategy. |
| workingStrategyType | number | NO | Arbitrary numeric value identifying the working order strategy. Values smaller than `1000000` are reserved and cannot be used. |
| workingPegPriceType | enum | NO | See Pegged Orders |
| workingPegOffsetType | enum | NO |  |
| workingPegOffsetValue | number | NO |  |
| pendingClientOrderId | string | NO | Arbitrary unique ID among open orders for the pending order. Automatically generated if not sent. |
| pendingPrice | number | NO | Price for the pending order. |
| pendingStopPrice | number | NO | Stop price for the pending order. |
| pendingTrailingDelta | number | NO | Trailing delta for the pending order. |
| pendingIcebergQty | number | NO | This can only be used if `pendingTimeInForce` is `GTC` or if `pendingType` is `LIMIT_MAKER`. |
| pendingTimeInForce | enum | NO | Supported values: Time In Force |
| pendingStrategyId | number | NO | Arbitrary numeric value identifying the pending order within an order strategy. |
| pendingStrategyType | number | NO | Arbitrary numeric value identifying the pending order strategy. Values smaller than `1000000` are reserved and cannot be used. |
| pendingPegPriceType | enum | NO | See Pegged Orders |
| pendingPegOffsetType | enum | NO |  |
| pendingPegOffsetValue | number | NO |  |
| workingQuoteNotionalLimit | number | NO | Quote notional limit for the working LIMIT order on the BUY side. See Quote Notional Limit. |
| recvWindow | number | NO | Supports up to three decimal places of precision (e.g., 6000.346) so that microseconds may be specified. |

<details>
<summary>Output</summary>

```js
{
  "orderListId": 4965753,
  "contingencyType": "OTO",
  "listStatusType": "EXEC_STARTED",
  "listOrderStatus": "EXECUTING",
  "listClientOrderId": "x-TKT5PX2F026f663043194a468ae1c2",
  "transactionTime": 1796892868234,
  "symbol": "BTCUSDT",
  "orders": [
    {
      "symbol": "BTCUSDT",
      "orderId": 90168585470,
      "clientOrderId": "9Vn71ti12g0ZDSiHpTbrXp"
    },
    {
      "symbol": "BTCUSDT",
      "orderId": 90168585471,
      "clientOrderId": "3CsKTPJrBXOVxIRMqT4Ppc"
    }
  ],
  "orderReports": [
    {
      "symbol": "BTCUSDT",
      "orderId": 90168585470,
      "orderListId": 4965753,
      "clientOrderId": "9Vn71ti12g0ZDSiHpTbrXp",
      "transactTime": 1796892868234,
      "price": "42871.18000000",
      "origQty": "0.00100000",
      "executedQty": "0.00000000",
      "origQuoteOrderQty": "0.00000000",
      "cummulativeQuoteQty": "0.00000000",
      "status": "NEW",
      "timeInForce": "GTC",
      "type": "LIMIT",
      "side": "BUY",
      "workingTime": 1796892868234,
      "selfTradePreventionMode": "EXPIRE_MAKER"
    },
    {
  // ...
```

</details>

#### orderListOpoco

New Order List - OPOCO. Calls `POST /api/v3/orderList/opoco`.

```js
console.log(
  await client.orderListOpoco({
    symbol: 'BTCUSDT',
    workingType: 'LIMIT',
    workingSide: 'BUY',
    workingPrice: '50000',
    workingQuantity: '0.001',
    workingTimeInForce: 'GTC',
    pendingSide: 'SELL',
    pendingAboveType: 'LIMIT_MAKER',
    pendingAbovePrice: '150000',
    pendingBelowType: 'STOP_LOSS_LIMIT',
    pendingBelowStopPrice: '45000',
    pendingBelowPrice: '44000',
    pendingBelowTimeInForce: 'GTC',
  }),
)
```

| Param | Type | Mandatory | Description |
| --- | --- | --- | --- |
| symbol | string | YES |  |
| workingType | enum | YES | Supported values: `LIMIT`, `LIMIT_MAKER` |
| workingSide | enum | YES | Supported values: Order Side |
| workingPrice | number | YES | Price for the working order. |
| workingQuantity | number | YES | Sets the quantity for the working order. |
| pendingSide | enum | YES | Supported values: Order Side |
| pendingAboveType | enum | YES | Supported values: `STOP_LOSS_LIMIT`, `STOP_LOSS`, `LIMIT_MAKER`, `TAKE_PROFIT`, `TAKE_PROFIT_LIMIT` |
| listClientOrderId | string | NO | Arbitrary unique ID among open order lists. Automatically generated if not sent. A new order list with the same `listClientOrderId` is accepted only when the previous one is filled or completely expired. `listClientOr... |
| newOrderRespType | enum | NO | Format of the JSON response. Supported values: Order Response Type |
| selfTradePreventionMode | enum | NO | The allowed enums is dependent on what is configured on the symbol. Supported values: STP Modes |
| workingClientOrderId | string | NO | Arbitrary unique ID among open orders for the working order. Automatically generated if not sent. |
| workingIcebergQty | number | NO | This can only be used if `workingTimeInForce` is `GTC`, or if `workingType` is `LIMIT_MAKER`. |
| workingTimeInForce | enum | NO | Supported values: Time In Force |
| workingStrategyId | number | NO | Arbitrary numeric value identifying the working order within an order strategy. |
| workingStrategyType | number | NO | Arbitrary numeric value identifying the working order strategy. Values smaller than `1000000` are reserved and cannot be used. |
| workingPegPriceType | enum | NO | See Pegged Orders |
| workingPegOffsetType | enum | NO | See Pegged Orders |
| workingPegOffsetValue | number | NO | Price level for pegging (max: 100). See Pegged Orders |
| pendingAboveClientOrderId | string | NO | Arbitrary unique ID among open orders for the pending above order. Automatically generated if not sent. |
| pendingAbovePrice | number | NO | Can be used if `pendingAboveType` is `STOP_LOSS_LIMIT`, `LIMIT_MAKER`, or `TAKE_PROFIT_LIMIT` to specify the limit price. |
| pendingAboveStopPrice | number | NO | Can be used if `pendingAboveType` is `STOP_LOSS`, `STOP_LOSS_LIMIT`, `TAKE_PROFIT`, `TAKE_PROFIT_LIMIT`. |
| pendingAboveTrailingDelta | number | NO | See Trailing Stop order FAQ |
| pendingAboveIcebergQty | number | NO | This can only be used if `pendingAboveTimeInForce` is `GTC` or `pendingAboveType` is `LIMIT_MAKER`. |
| pendingAboveTimeInForce | enum | NO | Required if `pendingAboveType` is `STOP_LOSS_LIMIT` or `TAKE_PROFIT_LIMIT`. |
| pendingAboveStrategyId | number | NO | Arbitrary numeric value identifying the pending above order within an order strategy. |
| pendingAboveStrategyType | number | NO | Arbitrary numeric value identifying the pending above order strategy. Values smaller than `1000000` are reserved and cannot be used. |
| pendingAbovePegPriceType | enum | NO | See Pegged Orders |
| pendingAbovePegOffsetType | enum | NO | See Pegged Orders |
| pendingAbovePegOffsetValue | number | NO | Price level for pegging (max: 100). See Pegged Orders |
| pendingBelowType | enum | NO | Supported values: `STOP_LOSS`, `STOP_LOSS_LIMIT`, `TAKE_PROFIT`, `TAKE_PROFIT_LIMIT` |
| pendingBelowClientOrderId | string | NO | Arbitrary unique ID among open orders for the pending below order. Automatically generated if not sent. |
| pendingBelowPrice | number | NO | Can be used if `pendingBelowType` is `STOP_LOSS_LIMIT` or `TAKE_PROFIT_LIMIT` to specify the limit price. |
| pendingBelowStopPrice | number | NO | Can be used if `pendingBelowType` is `STOP_LOSS`, `STOP_LOSS_LIMIT`, `TAKE_PROFIT`, `TAKE_PROFIT_LIMIT`. Either `pendingBelowStopPrice` or `pendingBelowTrailingDelta` or both, must be specified. |
| pendingBelowTrailingDelta | number | NO | See Trailing Stop order FAQ |
| pendingBelowIcebergQty | number | NO | This can only be used if `pendingBelowTimeInForce` is `GTC` or `pendingBelowType` is `LIMIT_MAKER`. |
| pendingBelowTimeInForce | enum | NO | Supported values: Time In Force |
| pendingBelowStrategyId | number | NO | Arbitrary numeric value identifying the pending below order within an order strategy. |
| pendingBelowStrategyType | number | NO | Arbitrary numeric value identifying the pending below order strategy. Values smaller than `1000000` are reserved and cannot be used. |
| pendingBelowPegPriceType | enum | NO | See Pegged Orders |
| pendingBelowPegOffsetType | enum | NO |  |
| pendingBelowPegOffsetValue | number | NO |  |
| workingQuoteNotionalLimit | number | NO | Quote notional limit for the working LIMIT order on the BUY side. See Quote Notional Limit. |
| recvWindow | number | NO | The value cannot be greater than `60000`. Supports up to three decimal places of precision (e.g., 6000.346) so that microseconds may be specified. |

<details>
<summary>Output</summary>

```js
{
  "orderListId": 4965754,
  "contingencyType": "OTO",
  "listStatusType": "EXEC_STARTED",
  "listOrderStatus": "EXECUTING",
  "listClientOrderId": "x-TKT5PX2Fb416e0ee99be41eb9eb452",
  "transactionTime": 1796892868915,
  "symbol": "BTCUSDT",
  "orders": [
    {
      "symbol": "BTCUSDT",
      "orderId": 90168585497,
      "clientOrderId": "aCw26KxyIWHQFpMbCVyTDx"
    },
    {
      "symbol": "BTCUSDT",
      "orderId": 90168585498,
      "clientOrderId": "5OmZF4m6jI7lA0vnGWKwvA"
    },
    {
      "symbol": "BTCUSDT",
      "orderId": 90168585499,
      "clientOrderId": "SirQaFgVxzWl0Bjas22ONk"
    }
  ],
  "orderReports": [
    {
      "symbol": "BTCUSDT",
      "orderId": 90168585497,
      "orderListId": 4965754,
      "clientOrderId": "aCw26KxyIWHQFpMbCVyTDx",
      "transactTime": 1796892868915,
      "price": "42871.18000000",
      "origQty": "0.00100000",
      "executedQty": "0.00000000",
      "origQuoteOrderQty": "0.00000000",
      "cummulativeQuoteQty": "0.00000000",
      "status": "NEW",
      "timeInForce": "GTC",
      "type": "LIMIT",
  // ...
```

</details>

#### sorOrder

New order using SOR. Calls `POST /api/v3/sor/order`.

```js
console.log(
  await client.sorOrder({
    symbol: 'BTCUSDT',
    side: 'BUY',
    type: 'LIMIT',
    quantity: '0.001',
    price: '50000',
  }),
)
```

| Param | Type | Mandatory | Description |
| --- | --- | --- | --- |
| symbol | string | YES |  |
| side | enum | YES |  |
| type | enum | YES |  |
| quantity | number | YES |  |
| timeInForce | enum | NO |  |
| price | number | NO |  |
| newClientOrderId | string | NO | A unique id among open orders. Automatically generated if not sent.<br/> Orders with the same `newClientOrderID` can be accepted only when the previous one is filled, otherwise the order will be rejected. |
| strategyId | number | NO |  |
| strategyType | number | NO | The value cannot be less than `1000000`. |
| icebergQty | number | NO | Used with `LIMIT` to create an iceberg order. |
| newOrderRespType | enum | NO | Set the response JSON. `ACK`, `RESULT`, or `FULL`. Default to `FULL` |
| selfTradePreventionMode | enum | NO | The allowed enums is dependent on what is configured on the symbol. The possible supported values are: STP Modes. |
| recvWindow | number | NO | The value cannot be greater than `60000`. Supports up to three decimal places of precision (e.g., 6000.346) so that microseconds may be specified. |

#### sorOrderTest

Test new order using SOR. Calls `POST /api/v3/sor/order/test`.

```js
console.log(
  await client.sorOrderTest({
    symbol: 'BTCUSDT',
    side: 'BUY',
    type: 'LIMIT',
    quantity: '0.001',
    price: '50000',
  }),
)
```

| Param | Type | Mandatory | Description |
| --- | --- | --- | --- |
| symbol | string | YES |  |
| side | enum | YES | Please see Enums for supported values. |
| type | enum | YES | Please see Enums for supported values. |
| quantity | number | YES |  |
| computeCommissionRates | boolean | NO |  |
| timeInForce | enum | NO | Please see Enums for supported values. |
| price | number | NO |  |
| newClientOrderId | string | NO | A unique id among open orders. Automatically generated if not sent. Orders with the same `newClientOrderID` can be accepted only when the previous one is filled, otherwise the order will be rejected. |
| strategyId | number | NO |  |
| strategyType | number | NO | The value cannot be less than `1000000`. |
| icebergQty | number | NO | Used with `LIMIT` to create an iceberg order. |
| newOrderRespType | enum | NO | Set the response JSON. `ACK`, `RESULT`, or `FULL`. Default to `FULL`. |
| selfTradePreventionMode | enum | NO | The allowed enums is dependent on what is configured on the symbol. Supported values: STP Modes |
| recvWindow | number | NO | The value cannot be greater than `60000`. Supports up to three decimal places of precision (e.g., 6000.346) so that microseconds may be specified. |

#### orderAmendKeepPriority

Order Amend Keep Priority. Calls `PUT /api/v3/order/amend/keepPriority`.

```js
console.log(
  await client.orderAmendKeepPriority({
    symbol: 'BTCUSDT',
    orderId: 12345,
    newQty: '0.001',
  }),
)
```

| Param | Type | Mandatory | Description |
| --- | --- | --- | --- |
| symbol | string | YES |  |
| newQty | number | YES | `newQty` must be greater than 0 and less than the order's quantity. |
| orderId | number | NO | `orderId` or `origClientOrderId` must be sent |
| origClientOrderId | string | NO | `orderId` or `origClientOrderId` must be sent |
| newClientOrderId | string | NO | The new client order ID for the order after being amended. If not sent, one will be randomly generated. It is possible to reuse the current clientOrderId by sending it as the `newClientOrderId`. |
| recvWindow | number | NO | The value cannot be greater than `60000`. Supports up to three decimal places of precision (e.g., 6000.346) so that microseconds may be specified. |

<details>
<summary>Output</summary>

```js
{
  "transactTime": 1796892870013,
  "executionId": 181289689108,
  "amendedOrder": {
    "symbol": "BTCUSDT",
    "orderId": 90168588775,
    "orderListId": -1,
    "origClientOrderId": "x-TKT5PX2F6caaecd343f847a89f8d85",
    "clientOrderId": "63EEtReei6o1z0TlF0wkSK",
    "price": "42871.18000000",
    "qty": "0.00100000",
    "executedQty": "0.00000000",
    "preventedQty": "0.00000000",
    "quoteOrderQty": "0.00000000",
    "cumulativeQuoteQty": "0.00000000",
    "status": "NEW",
    "timeInForce": "GTC",
    "type": "LIMIT",
    "side": "BUY",
    "workingTime": 1796892869680,
    "selfTradePreventionMode": "EXPIRE_MAKER"
  }
}
```

</details>

#### orderAmendments

Query Order Amendments. Calls `GET /api/v3/order/amendments`.

```js
console.log(
  await client.orderAmendments({
    symbol: 'BTCUSDT',
    orderId: 12345,
  }),
)
```

| Param | Type | Mandatory | Description |
| --- | --- | --- | --- |
| symbol | string | YES |  |
| orderId | number | YES |  |
| fromExecutionId | number | NO |  |
| limit | number | NO |  |
| recvWindow | number | NO | Supports up to three decimal places of precision (e.g., 6000.346) so that microseconds may be specified. |

<details>
<summary>Output</summary>

```js
[
  {
    "symbol": "BTCUSDT",
    "orderId": 90168588775,
    "executionId": 181289689108,
    "origClientOrderId": "x-TKT5PX2F6caaecd343f847a89f8d85",
    "newClientOrderId": "63EEtReei6o1z0TlF0wkSK",
    "origQty": "0.00200000",
    "newQty": "0.00100000",
    "time": 1796892870013
  }
]
```

</details>

#### openOrderLists

Query Open Order lists. Calls `GET /api/v3/openOrderList`.

```js
console.log(
  await client.openOrderLists(),
)
```

| Param | Type | Mandatory | Description |
| --- | --- | --- | --- |
| recvWindow | number | NO | Supports up to three decimal places of precision (e.g., 6000.346) so that microseconds may be specified. |

<details>
<summary>Output</summary>

```js
[
  {
    "orderListId": 4965750,
    "contingencyType": "OCO",
    "listStatusType": "EXEC_STARTED",
    "listOrderStatus": "EXECUTING",
    "listClientOrderId": "x-TKT5PX2F62e9bf4c12fa412ba40026",
    "transactionTime": 1796892865545,
    "symbol": "BTCUSDT",
    "orders": [
      {
        "symbol": "BTCUSDT",
        "orderId": 90168575600,
        "clientOrderId": "BsKkWdhBLWbn2cSWqz986D"
      },
      {
        "symbol": "BTCUSDT",
        "orderId": 90168575601,
        "clientOrderId": "spF0uWl7NDEhcKXIekesQ8"
      }
    ]
  }
]
```

</details>

#### orderRateLimit

Query Unfilled Order Count. Calls `GET /api/v3/rateLimit/order`.

```js
console.log(
  await client.orderRateLimit(),
)
```

| Param | Type | Mandatory | Description |
| --- | --- | --- | --- |
| recvWindow | number | NO | Supports up to three decimal places of precision (e.g., 6000.346) so that microseconds may be specified. |

<details>
<summary>Output</summary>

```js
[
  {
    "rateLimitType": "ORDERS",
    "interval": "SECOND",
    "intervalNum": 10,
    "limit": 100,
    "count": 0
  },
  {
    "rateLimitType": "ORDERS",
    "interval": "DAY",
    "intervalNum": 1,
    "limit": 200000,
    "count": 108
  }
]
```

</details>

#### accountCommission

Query Commission Rates. Calls `GET /api/v3/account/commission`.

```js
console.log(
  await client.accountCommission({
    symbol: 'BTCUSDT',
  }),
)
```

| Param | Type | Mandatory | Description |
| --- | --- | --- | --- |
| symbol | string | YES |  |

<details>
<summary>Output</summary>

```js
{
  "symbol": "BTCUSDT",
  "standardCommission": {
    "maker": "0.00100000",
    "taker": "0.00100000",
    "buyer": "0.00000000",
    "seller": "0.00000000"
  },
  "specialCommission": {
    "maker": "0.00000000",
    "taker": "0.00000000",
    "buyer": "0.00000000",
    "seller": "0.00000000"
  },
  "taxCommission": {
    "maker": "0.00000000",
    "taker": "0.00000000",
    "buyer": "0.00000000",
    "seller": "0.00000000"
  },
  "discount": {
    "enabledForAccount": true,
    "enabledForSymbol": true,
    "discountAsset": "BNB",
    "discount": "0.75000000"
  }
}
```

</details>

#### myAllocations

Query Allocations. Calls `GET /api/v3/myAllocations`.

```js
console.log(
  await client.myAllocations({
    symbol: 'BTCUSDT',
  }),
)
```

| Param | Type | Mandatory | Description |
| --- | --- | --- | --- |
| symbol | string | YES |  |
| startTime | number | NO |  |
| endTime | number | NO |  |
| fromAllocationId | number | NO |  |
| limit | number | NO |  |
| orderId | number | NO |  |
| recvWindow | number | NO | Supports up to three decimal places of precision (e.g., 6000.346) so that microseconds may be specified. |

#### myPreventedMatches

Query Prevented Matches. Calls `GET /api/v3/myPreventedMatches`.

```js
console.log(
  await client.myPreventedMatches({
    symbol: 'BTCUSDT',
    orderId: 12345,
  }),
)
```

| Param | Type | Mandatory | Description |
| --- | --- | --- | --- |
| symbol | string | YES |  |
| preventedMatchId | number | NO |  |
| orderId | number | NO |  |
| fromPreventedMatchId | number | NO |  |
| limit | number | NO |  |
| recvWindow | number | NO | Supports up to three decimal places of precision (e.g., 6000.346) so that microseconds may be specified. |

#### myFilters

Query relevant filters. Calls `GET /api/v3/myFilters`.

```js
console.log(
  await client.myFilters({
    symbol: 'BTCUSDT',
  }),
)
```

| Param | Type | Mandatory | Description |
| --- | --- | --- | --- |
| symbol | string | YES |  |
| recvWindow | number | NO | Supports up to three decimal places of precision (e.g., 6000.346) so that microseconds may be specified. |

<details>
<summary>Output</summary>

```js
{
  "exchangeFilters": [],
  "symbolFilters": [
    {
      "filterType": "PRICE_FILTER",
      "minPrice": "0.01000000",
      "maxPrice": "1000000.00000000",
      "tickSize": "0.01000000"
    },
    {
      "filterType": "LOT_SIZE",
      "minQty": "0.00001000",
      "maxQty": "9000.00000000",
      "stepSize": "0.00001000"
    },
    {
      "filterType": "ICEBERG_PARTS",
      "limit": 100
    },
    {
      "filterType": "MARKET_LOT_SIZE",
      "minQty": "0.00000000",
      "maxQty": "184.29796995",
      "stepSize": "0.00000000"
    },
    {
      "filterType": "TRAILING_DELTA",
      "minTrailingAboveDelta": 10,
      "maxTrailingAboveDelta": 2000,
      "minTrailingBelowDelta": 10,
      "maxTrailingBelowDelta": 2000
    },
    {
      "filterType": "PERCENT_PRICE_BY_SIDE",
      "bidMultiplierUp": "1.2",
      "bidMultiplierDown": "0.5",
      "askMultiplierUp": "2",
      "askMultiplierDown": "0.8",
      "avgPriceMins": 5
    },
  // ...
```

</details>


#### Wallet endpoints

Each method takes a single optional payload object with the parameters listed in the Binance documentation of the underlying endpoint, and returns the raw response.

| Method | Endpoint | Description | Mandatory params |
| --- | --- | --- | --- |
| `systemStatus` | `GET /sapi/v1/system/status` | System Status | - |
| `accountStatus` | `GET /sapi/v1/account/status` | Account Status | - |
| `accountApiTradingStatus` | `GET /sapi/v1/account/apiTradingStatus` | Account API Trading Status | - |
| `walletAccountInfo` | `GET /sapi/v1/account/info` | Account info | - |
| `enableFastWithdrawSwitch` | `POST /sapi/v1/account/enableFastWithdrawSwitch` | Enable Fast Withdraw Switch | - |
| `disableFastWithdrawSwitch` | `POST /sapi/v1/account/disableFastWithdrawSwitch` | Disable Fast Withdraw Switch | - |
| `userAsset` | `POST /sapi/v3/asset/getUserAsset` | User Asset | - |
| `walletBalance` | `GET /sapi/v1/asset/wallet/balance` | Query User Wallet Balance | - |
| `assetDividend` | `GET /sapi/v1/asset/assetDividend` | Asset Dividend Record | - |
| `dustAssets` | `POST /sapi/v1/asset/dust-btc` | Get Assets That Can Be Converted Into BNB | - |
| `dustConvert` | `POST /sapi/v1/asset/dust-convert/convert` | Dust Convert | asset |
| `dustConvertibleAssets` | `POST /sapi/v1/asset/dust-convert/query-convertible-assets` | Dust Convertible Assets | targetAsset |
| `cloudMiningHistory` | `GET /sapi/v1/asset/ledger-transfer/cloud-mining/queryByPage` | Get Cloud-Mining payment and refund history | startTime, endTime |
| `custodyTransferHistory` | `GET /sapi/v1/asset/custody/transfer-history` | Query User Delegation History(For Master Account) | email, startTime, endTime |
| `spotOpenSymbolList` | `GET /sapi/v1/spot/open-symbol-list` | Get Open Symbol List | - |
| `spotAssetTags` | `GET /sapi/v1/spot/asset/tags` | Get Spot Asset Tags | - |
| `spotDelistSchedule` | `GET /sapi/v1/spot/delist-schedule` | Get Spot Delist Schedule | - |
| `depositAddressList` | `GET /sapi/v1/capital/deposit/address/list` | Fetch deposit address list with network | coin |
| `withdrawAddressList` | `GET /sapi/v1/capital/withdraw/address/list` | Fetch withdraw address list | - |
| `withdrawQuota` | `GET /sapi/v1/capital/withdraw/quota` | Fetch withdraw quota | - |
| `depositCreditApply` | `POST /sapi/v1/capital/deposit/credit-apply` | One click arrival deposit apply (for expired address deposit) | - |
| `addressVerifyList` | `GET /sapi/v1/addressVerify/list` | Fetch address verification list | - |
| `travelRuleWithdraw` | `POST /sapi/v1/localentity/withdraw/apply` | Withdraw Travel Rule | coin, address, amount, questionnaire |
| `travelRuleWithdrawHistory` | `GET /sapi/v1/localentity/withdraw/history` | Withdraw History Travel Rule (supporting network) | - |
| `travelRuleWithdrawHistoryV2` | `GET /sapi/v2/localentity/withdraw/history` | Withdraw History V2 (for local entities that require travel rule) (supporting network) | - |
| `travelRuleDepositHistory` | `GET /sapi/v1/localentity/deposit/history` | Deposit History Travel Rule (for local entities that required travel rule) (supporting network) | - |
| `travelRuleDepositHistoryV2` | `GET /sapi/v2/localentity/deposit/history` | Deposit History V2 (for local entities that required travel rule) (supporting network) | - |
| `travelRuleDepositProvideInfo` | `PUT /sapi/v1/localentity/deposit/provide-info` | Submit Deposit Questionnaire (For local entities that require travel rule) (supporting network) | tranId, questionnaire |
| `travelRuleDepositProvideInfoV2` | `PUT /sapi/v2/localentity/deposit/provide-info` | Submit Deposit Questionnaire V2 (For local entities that require travel rule) (supporting network) | depositId, questionnaire |
| `travelRuleBrokerWithdraw` | `POST /sapi/v1/localentity/broker/withdraw/apply` | Broker Withdraw (for brokers of local entities that require travel rule) | address, coin, amount, withdrawOrderId, questionnaire, originatorPii |
| `travelRuleBrokerDepositProvideInfo` | `PUT /sapi/v1/localentity/broker/deposit/provide-info` | Submit Deposit Questionnaire Broker (For local entities that require travel rule) (supporting network) | subAccountId, depositId, questionnaire, beneficiaryPii |
| `travelRuleQuestionnaireRequirements` | `GET /sapi/v1/localentity/questionnaire-requirements` | Check Questionnaire Requirements (for local entities that require travel rule) (supporting network) | - |
| `travelRuleVaspList` | `GET /sapi/v1/localentity/vasp` | VASP list (for local entities that require travel rule) (supporting network) | - |
| `travelRuleCountryList` | `GET /sapi/v1/localentity/country/list` | Get Country List | - |
| `travelRuleRegionList` | `GET /sapi/v1/localentity/region/list` | Get Region List | countryCode |


#### Convert endpoints

Each method takes a single optional payload object with the parameters listed in the Binance documentation of the underlying endpoint, and returns the raw response.

| Method | Endpoint | Description | Mandatory params |
| --- | --- | --- | --- |
| `convertExchangeInfo` | `GET /sapi/v1/convert/exchangeInfo` | List All Convert Pairs | - |
| `convertAssetInfo` | `GET /sapi/v1/convert/assetInfo` | Query order quantity precision per asset | - |
| `convertGetQuote` | `POST /sapi/v1/convert/getQuote` | Send Quote Request | fromAsset, toAsset |
| `convertAcceptQuote` | `POST /sapi/v1/convert/acceptQuote` | Accept Quote | quoteId |
| `convertOrderStatus` | `GET /sapi/v1/convert/orderStatus` | Order status | - |
| `convertLimitPlaceOrder` | `POST /sapi/v1/convert/limit/placeOrder` | Place limit order | baseAsset, quoteAsset, limitPrice, side, expiredType |
| `convertLimitCancelOrder` | `POST /sapi/v1/convert/limit/cancelOrder` | Cancel limit order | orderId |
| `convertLimitOpenOrders` | `GET /sapi/v1/convert/limit/queryOpenOrders` | Query limit open orders | - |


#### Mining endpoints

Each method takes a single optional payload object with the parameters listed in the Binance documentation of the underlying endpoint, and returns the raw response.

| Method | Endpoint | Description | Mandatory params |
| --- | --- | --- | --- |
| `miningAlgorithms` | `GET /sapi/v1/mining/pub/algoList` | Acquiring Algorithm | - |
| `miningCoinName` | `GET /sapi/v1/mining/pub/coinList` | Acquiring CoinName | - |
| `miningWorkerList` | `GET /sapi/v1/mining/worker/list` | Request for Miner List | algo, userName |
| `miningDetails` | `GET /sapi/v1/mining/worker/detail` | Request for Detail Miner List | algo, userName, workerName |
| `miningEarnings` | `GET /sapi/v1/mining/payment/list` | Earnings List | algo, userName |
| `miningPaymentList` | `GET /sapi/v1/mining/payment/list` | Earnings List | algo, userName |
| `miningExtraBonusList` | `GET /sapi/v1/mining/payment/other` | Extra Bonus List | algo, userName |
| `miningAccountEarning` | `GET /sapi/v1/mining/payment/uid` | Mining Account Earning | algo |
| `miningAccountList` | `GET /sapi/v1/mining/statistics/user/list` | Account List | algo, userName |
| `miningHashrateResaleList` | `GET /sapi/v1/mining/hash-transfer/config/details/list` | Hashrate Resale List | - |
| `miningHashrateResaleDetails` | `GET /sapi/v1/mining/hash-transfer/profit/details` | Hashrate Resale Detail | configId |

### Margin

#### marginAccountInfo

Query cross margin account details (USER_DATA)

```js
console.log(await client.marginAccountInfo());
```

| Param | Type   | Required | Description    |
| ----- | ------ | -------- | -------------- |
| recvWindow | Number | false     | No more than 60000 |

<details>
<summary>Output</summary>

```js
{
      "borrowEnabled": true,
      "marginLevel": "11.64405625",
      "totalAssetOfBtc": "6.82728457",
      "totalLiabilityOfBtc": "0.58633215",
      "totalNetAssetOfBtc": "6.24095242",
      "tradeEnabled": true,
      "transferEnabled": true,
      "userAssets": [
          {
              "asset": "BTC",
              "borrowed": "0.00000000",
              "free": "0.00499500",
              "interest": "0.00000000",
              "locked": "0.00000000",
              "netAsset": "0.00499500"
          },
          {
              "asset": "BNB",
              "borrowed": "201.66666672",
              "free": "2346.50000000",
              "interest": "0.00000000",
              "locked": "0.00000000",
              "netAsset": "2144.83333328"
          },
          {
              "asset": "ETH",
              "borrowed": "0.00000000",
              "free": "0.00000000",
              "interest": "0.00000000",
              "locked": "0.00000000",
              "netAsset": "0.00000000"
          },
          {
              "asset": "USDT",
              "borrowed": "0.00000000",
              "free": "0.00000000",
              "interest": "0.00000000",
              "locked": "0.00000000",
              "netAsset": "0.00000000"
          }
      ]
}
```

</details>


#### marginLoan

Create a loan for margin account.

> Binance removed `POST /sapi/v1/margin/loan` and `POST /sapi/v1/margin/repay`. `marginLoan` and `marginRepay` now call `POST /sapi/v1/margin/borrow-repay` with `type: 'BORROW'` / `type: 'REPAY'` (`isIsolated` defaults to `'FALSE'`). Use `marginBorrowRepay` to control every parameter.

```js
console.log(await client.marginLoan({ asset: 'BTC', amount:'0.0001' }));
```

| Param  | Type   | Required | Description    |
| ------ | ------ | -------- | -------------- |
| asset  | String | true     | The asset name |
| amount | Number | true     |


<details>
<summary>Output</summary>

```js
{
    "tranId": 100000001 //transaction id
}
```

</details>

#### marginRepay

Repay loan for margin account.

```js
console.log(await client.marginRepay({ asset: 'BTC', amount:'0.0001' }));
```

| Param  | Type   | Required | Description    |
| ------ | ------ | -------- | -------------- |
| asset  | String | true     | The asset name |
| amount | Number | true     |


<details>
<summary>Output</summary>

```js
{
    "tranId": 100000001 //transaction id
}
```

</details>

#### marginIsolatedAccount

Query Isolated Margin Account Info

```js
console.log(await client.marginIsolatedAccount({ symbols: 'BTCUSDT'}));
```

| Param | Type   | Required | Description    |
| ----- | ------ | -------- | -------------- |
| symbols | String | false     | Max 5 symbols can be sent; separated by "," |
| recvWindow | Number | false     | No more than 60000 |

<details>
<summary>Output</summary>

```js
{
   "assets":[
      {
        "baseAsset":
        {
          "asset": "BTC",
          "borrowEnabled": true,
          "borrowed": "0.00000000",
          "free": "0.00000000",
          "interest": "0.00000000",
          "locked": "0.00000000",
          "netAsset": "0.00000000",
          "netAssetOfBtc": "0.00000000",
          "repayEnabled": true,
          "totalAsset": "0.00000000"
        },
        "quoteAsset":
        {
          "asset": "USDT",
          "borrowEnabled": true,
          "borrowed": "0.00000000",
          "free": "0.00000000",
          "interest": "0.00000000",
          "locked": "0.00000000",
          "netAsset": "0.00000000",
          "netAssetOfBtc": "0.00000000",
          "repayEnabled": true,
          "totalAsset": "0.00000000"
        },
        "symbol": "BTCUSDT"
        "isolatedCreated": true,
        "marginLevel": "0.00000000",
        "marginLevelStatus": "EXCESSIVE", // "EXCESSIVE", "NORMAL", "MARGIN_CALL", "PRE_LIQUIDATION", "FORCE_LIQUIDATION"
        "marginRatio": "0.00000000",
        "indexPrice": "10000.00000000"
        "liquidatePrice": "1000.00000000",
        "liquidateRate": "1.00000000"
        "tradeEnabled": true
      }
    ],
    "totalAssetOfBtc": "0.00000000",
    "totalLiabilityOfBtc": "0.00000000",
    "totalNetAssetOfBtc": "0.00000000"
}
```

</details>

#### disableMarginAccount

Inactive Isolated Margin trading pair for symbol

```js
console.log(await client.disableMarginAccount({ symbol: 'BTCUSDT' }));
```

| Param | Type   | Required | Description    |
| ----- | ------ | -------- | -------------- |
| symbol | String | true     |  |
| recvWindow | Number | false     | No more than 60000 |

<details>
<summary>Output</summary>

```js
{
   "success": true,
   "symbol": "BTCUSDT"
}
```

</details>
#### enableMarginAccount

Active Isolated Margin trading pair for symbol

```js
console.log(await client.enableMarginAccount({ symbol: 'BTCUSDT' }));
```

| Param | Type   | Required | Description    |
| ----- | ------ | -------- | -------------- |
| symbol | String | true     |  |
| recvWindow | Number | false     | No more than 60000 |

<details>
<summary>Output</summary>

```js
{
   "success": true,
   "symbol": "BTCUSDT"
}
```

</details>

#### marginMaxBorrow

If isolatedSymbol is not sent, crossed margin data will be sent.

```js
console.log(await client.marginMaxBorrow({ asset: 'BTC', isolatedSymbol: 'BTCUSDT'}));
```

| Param | Type   | Required | Description    |
| ----- | ------ | -------- | -------------- |
| asset | String | true     |
| isolatedSymbol| String | false |
| recvWindow | Number | false     | No more than 60000 |

<details>
<summary>Output</summary>

```js
{
  "amount": "1.69248805", // account's currently max borrowable amount with sufficient system availability
  "borrowLimit": "60" // max borrowable amount limited by the account level
}
```

</details>

#### marginCreateIsolated

```js
console.log(await client.marginCreateIsolated({ base: 'BTC', quote: 'USDT'}));
```

| Param      | Type   | Required | Description           |
| ---------- | ------ | -------- | --------------------- |
| base       | String | true     | Base asset of symbol  |
| quote      | String | true     | Quote asset of symbol |
| recvWindow | Number | false    | No more than 60000    |

<details>
<summary>Output</summary>

```js
{
    "success": true,
    "symbol": "BTCUSDT"
}
```
</details>

#### marginIsolatedTransfer

```js
console.log(await client.marginIsolatedTransfer({ asset: 'USDT', symbol: 'BNBUSDT', transFrom: 'ISOLATED_MARGIN', transTo: 'SPOT', amount: 1}));
```

| Param      | Type   | Required | Description               |
| ---------- | ------ | -------- | ------------------------- |
| asset      | String | true     | asset,such as BTC         |
| symbol     | String | true     |
| transFrom  | String | true     | "SPOT", "ISOLATED_MARGIN" |
| transTo    | String | true     | "SPOT", "ISOLATED_MARGIN" |
| amount     | Number | true     |
| recvWindow | Number | false    | No more than 60000        |

<details>
<summary>Output</summary>

```js
{
    //transaction id
    "tranId": 100000001
}
```

</details>

#### marginIsolatedTransferHistory

```js
console.log(await client.marginIsolatedTransferHistory({ symbol: 'BNBUSDT'}));
```

| Param      | Type   | Required | Description               |
| ---------- | ------ | -------- | ------------------------- |
| asset      | String | false    | asset,such as BTC         |
| symbol     | String | true     |
| transFrom  | String | false    | "SPOT", "ISOLATED_MARGIN" |
| transTo    | String | false    | "SPOT", "ISOLATED_MARGIN" |
| startTime  | Number | false    |
| endTime    | Number | false    |
| current    | Number | false    | Current page, default 1   |
| size       | Number | false    | Default 10, max 100       |
| recvWindow | Number | false    | No more than 60000        |

<details>
<summary>Output</summary>

```js
{
  "rows": [
    {
      "amount": "0.10000000",
      "asset": "BNB",
      "status": "CONFIRMED",
      "timestamp": 1566898617000,
      "txId": 5240372201,
      "transFrom": "SPOT",
      "transTo": "ISOLATED_MARGIN"
    },
    {
      "amount": "5.00000000",
      "asset": "USDT",
      "status": "CONFIRMED",
      "timestamp": 1566888436123,
      "txId": 5239810406,
      "transFrom": "ISOLATED_MARGIN",
      "transTo": "SPOT"
    }
  ],
  "total": 2
}
```

</details>

#### marginOrder

```js
console.log(await client.marginOrder({
  symbol: 'BTCUSDT',
  type: 'MARKET',
  side: 'SELL',
  quantity: '10',
  }));
```

| Param             | Type    | Required | Description               |
| ----------------- | ------- | -------- | ------------------------- |
| symbol            | String  | true     | asset, such as `BTC`      |
| isIsolated        | String  | false    | for isolated margin or not, `TRUE`, `FALSE`, default `FALSE`
| side              | String  | true     | `BUY` `SELL` |
| type              | String  | true     |
| quantity          | String  | false    |
| quoteOrderQty     | String  | false    |
| price             | String  | false    |
| stopPrice         | String  | false    | Used with `STOP_LOSS`, `STOP_LOSS_LIMIT`, `TAKE_PROFIT`, and `TAKE_PROFIT_LIMIT` orders.
| newClientOrderId  | String  | false    | A unique id among open orders. Automatically generated if not sent.
| icebergQty        | Boolean | false    | Used with `LIMIT`, `STOP_LOSS_LIMIT`, and `TAKE_PROFIT_LIMIT` to create an iceberg order.
| newOrderRespType  | String  | false    | Set the response JSON. `ACK`, `RESULT`, or `FULL`; `MARKET` and `LIMIT` order types default to `FULL`, all other orders default to `ACK`.
| sideEffectType    | String  | false    | `NO_SIDE_EFFECT`, `MARGIN_BUY`, `AUTO_REPAY`; default `NO_SIDE_EFFECT`.
| timeInForce       | String  | false    | `GTC`,`IOC`,`FOK`        |
| recvWindow        | Number  | false    | No more than 60000        |

<details>
<summary>Output</summary>

```js
{
  "symbol": "BTCUSDT",
  "orderId": 28,
  "clientOrderId": "6gCrw2kRUAF9CvJDGP16IP",
  "transactTime": 1507725176595,
  "price": "1.00000000",
  "origQty": "10.00000000",
  "executedQty": "10.00000000",
  "cummulativeQuoteQty": "10.00000000",
  "status": "FILLED",
  "timeInForce": "GTC",
  "type": "MARKET",
  "side": "SELL",
  "marginBuyBorrowAmount": 5,       // will not return if no margin trade happens
  "marginBuyBorrowAsset": "BTC",    // will not return if no margin trade happens
  "isIsolated": true,       // if isolated margin
  "fills": [
    {
      "price": "4000.00000000",
      "qty": "1.00000000",
      "commission": "4.00000000",
      "commissionAsset": "USDT"
    },
    {
      "price": "3999.00000000",
      "qty": "5.00000000",
      "commission": "19.99500000",
      "commissionAsset": "USDT"
    },
    {
      "price": "3998.00000000",
      "qty": "2.00000000",
      "commission": "7.99600000",
      "commissionAsset": "USDT"
    },
    {
      "price": "3997.00000000",
      "qty": "1.00000000",
      "commission": "3.99700000",
      "commissionAsset": "USDT"
    },
    {
      "price": "3995.00000000",
      "qty": "1.00000000",
      "commission": "3.99500000",
      "commissionAsset": "USDT"
    }
  ]
}
```

</details>

#### marginCancelOrder

Cancels an active margin order.

```js
console.log(
  await client.marginCancelOrder({
    symbol: 'ETHBTC',
    orderId: 1,
  }),
)
```

| Param             | Type   | Required | Description                                                                |
| ----------------- | ------ | -------- | -------------------------------------------------------------------------- |
| symbol            | String | true     |
| orderId           | Number | true     | Not required if `origClientOrderId` is used                                |
| origClientOrderId | String | false    |
| newClientOrderId  | String | false    | Used to uniquely identify this cancel. Automatically generated by default. |
| recvWindow        | Number | false    |

<details>
<summary>Output</summary>

```js
{
  symbol: "LTCBTC",
  orderId: 28,
  origClientOrderId: "myOrder1",
  clientOrderId: "cancelMyOrder1",
  price: "1.00000000",
  origQty: "10.00000000",
  executedQty: "8.00000000",
  cummulativeQuoteQty: "8.00000000",
  status: "CANCELED",
  timeInForce: "GTC",
  type: "LIMIT",
  side: "SELL"
}
```

</details>

#### marginOrderOco

```js
console.log(await client.marginOrderOco({
  symbol: 'AUDIOUSDT',
  type: 'MARKET',
  side: 'SELL',
  quantity: '10',
  }));
```

| Param             | Type    | Required | Description               |
| ----------------- | ------- | -------- | ------------------------- |
| symbol            | String  | true     | asset, such as `BTC`      |
| isIsolated        | String  | false    | for isolated margin or not, `TRUE`, `FALSE`, default `FALSE`
| side              | String  | true     | `BUY` `SELL` |
| type              | String  | true     |
| quantity          | String  | false    |
| quoteOrderQty     | String  | false    |
| price             | String  | false    |
| stopPrice         | String  | false    | Used with `STOP_LOSS`, `STOP_LOSS_LIMIT`, `TAKE_PROFIT`, and `TAKE_PROFIT_LIMIT` orders.
| stopLimitPrice    | String  | false    | Used with `STOP_LOSS_LIMIT` orders.
| newClientOrderId  | String  | false    | A unique id among open orders. Automatically generated if not sent.
| icebergQty        | Boolean | false    | Used with `LIMIT`, `STOP_LOSS_LIMIT`, and `TAKE_PROFIT_LIMIT` to create an iceberg order.
| newOrderRespType  | String  | false    | Set the response JSON. `ACK`, `RESULT`, or `FULL`; `MARKET` and `LIMIT` order types default to `FULL`, all other orders default to `ACK`.
| sideEffectType    | String  | false    | `NO_SIDE_EFFECT`, `MARGIN_BUY`, `AUTO_REPAY`; default `NO_SIDE_EFFECT`.
| timeInForce       | String  | false    | `GTC`,`IOC`,`FOK`        |
| recvWindow        | Number  | false    | No more than 60000        |

<details>
<summary>Output</summary>

```js
{
  "orderListId": 45514668,
  "contingencyType": 'OCO',
  "listStatusType": 'EXEC_STARTED',
  "listOrderStatus": 'EXECUTING',
  "listClientOrderId": 'CD9UzEJfmcGZ4kLfZT2ga2',
  "transactionTime": 1632192162785,
  "symbol": 'AUDIOUSDT',
  "isIsolated": true,
  "orders": [
    {
      "symbol": 'AUDIOUSDT',
      "orderId": 239313661,
      "clientOrderId": 'ZbUwgKv6UB8eMzf2yfXENl'
    },
    {
      "symbol": 'AUDIOUSDT',
      "orderId": 239313662,
      "clientOrderId": 'f5u1RIHAPRd4W3fFhFykBo'
    }
  ],
  "orderReports": [
    {
      "symbol": 'AUDIOUSDT',
      "orderId": 239313661,
      "orderListId": 45514668,
      "clientOrderId": 'ZbUwgKv6UB8eMzf2yfXENl',
      "transactTime": 1632192162785,
      "price": '2.20000000',
      "origQty": '12.80000000',
      "executedQty": '0',
      "cummulativeQuoteQty": '0',
      "status": 'NEW',
      "timeInForce": 'GTC',
      "type": 'STOP_LOSS_LIMIT',
      "side": 'SELL',
      "stopPrice": '2.20000000'
    },
    {
      "symbol": 'AUDIOUSDT',
      "orderId": 239313662,
      "orderListId": 45514668,
      "clientOrderId": 'f5u1RIHAPRd4W3fFhFykBo',
      "transactTime": 1632192162785,
      "price": '2.50000000',
      "origQty": '12.80000000',
      "executedQty": '0',
      "cummulativeQuoteQty": '0',
      "status": 'NEW',
      "timeInForce": 'GTC',
      "type": 'LIMIT_MAKER',
      "side": 'SELL'
    }
  ]
}
```

</details>

#### marginOpenOrders

Query Margin Account's Open Orders

```js
console.log(
  await client.marginOpenOrders({
    symbol: 'XLMBTC',
  }),
)
```

| Param      | Type   | Required |
| ---------- | ------ | -------- |
| symbol     | String | false    |
| isIsolated | String | false    |
| recvWindow | Number | false    |

<details>
<summary>Output</summary>

```js
;[
  {
    clientOrderId: "qhcZw71gAkCCTv0t0k8LUK",
    cummulativeQuoteQty: "0.00000000",
    executedQty: "0.00000000",
    icebergQty: "0.00000000",
    isWorking: true,
    orderId: 211842552,
    origQty: "0.30000000",
    price: "0.00475010",
    side: "SELL",
    status: "NEW",
    stopPrice: "0.00000000",
    symbol: "BNBBTC",
    isIsolated: true,
    time: 1562040170089,
    timeInForce: "GTC",
    type: "LIMIT",
    selfTradePreventionMode: "NONE",
    updateTime: 1562040170089
	}
]
```

</details>

#### marginCancelOpenOrders

Cancels all active orders on a symbol for margin account.
This includes OCO orders.

```js
console.log(
  await client.marginCancelOpenOrders({
    symbol: 'ETHBTC'
  }),
)
```
| Param      | Type     | Required  |
|------------|----------|-----------|
| symbol     | String   | true      |
| isIsolated | String   | false     |

<details>
<summary>Output</summary>

```js
[
  {
    symbol: 'ETHBTC',
    isIsolated: false,
    origClientOrderId: 'bnAoRHgI18gRD80FJmsfNP',
    orderId: 1,
    clientOrderId: 'RViSsQPTp1v3WmLYpeKT11'
  },
  {
    symbol: 'ETHBTC',
    isIsolated: false,
    origClientOrderId: 'IDbzcGmfwSCKihxILK1snu',
    orderId: 2,
    clientOrderId: 'HKFcuWAm9euMgRuwVGR8CL'
  }
]
```

</details>

#### marginGetOrder

Query Margin Account's Order

```js
console.log(await client.marginGetOrder({
  symbol: 'BNBBTC',
  orderId: '213205622',
  }));
```

| Param                | Type   | Required | Description               |
| -------------------- | ------ | -------- | ------------------------- |
| symbol               | String | true     | asset,such as BTC         |
| isIsolated           | String | false    | for isolated margin or not, `TRUE`, `FALSE`, default `FALSE`
| orderId              | String | false    |
| origClientOrderId    | String | false    |
| recvWindow           | Number | false    | The value cannot be greater than `60000`

<details>
<summary>Output</summary>

```js
{
   "clientOrderId": "ZwfQzuDIGpceVhKW5DvCmO",
   "cummulativeQuoteQty": "0.00000000",
   "executedQty": "0.00000000",
   "icebergQty": "0.00000000",
   "isWorking": true,
   "orderId": 213205622,
   "origQty": "0.30000000",
   "price": "0.00493630",
   "side": "SELL",
   "status": "NEW",
   "stopPrice": "0.00000000",
   "symbol": "BNBBTC",
   "isIsolated": true,
   "time": 1562133008725,
   "timeInForce": "GTC",
   "type": "LIMIT",
   "updateTime": 1562133008725
}
```

</details>

#### marginGetOrderOco

Retrieves a specific Margin OCO based on provided optional parameters

```js
console.log(
  await client.getMarginOrderOco({
    orderListId: 27,
  }),
)
```

| Param             | Type   | Required | Description                                 |
| ----------------- | ------ | -------- | ------------------------------------------- |
| orderListId       | Number | true     | Not required if `listClientOrderId` is used |
| symbol            | Boolean| false    | mandatory for isolated margin, not supported for cross margin
| isIsolated        | Boolean| false    |
| listClientOrderId | String | false    |
| recvWindow        | Number | false    |

<details>
<summary>Output</summary>

```js
{
  orderListId: 27,
  contingencyType: 'OCO',
  listStatusType: 'EXEC_STARTED',
  listOrderStatus: 'EXECUTING',
  listClientOrderId: 'h2USkA5YQpaXHPIrkd96xE',
  transactionTime: 1565245656253,
  symbol: 'LTCBTC',
  isIsolated: false,
  orders: [
    {
      symbol: 'LTCBTC',
      orderId: 4,
      clientOrderId: 'qD1gy3kc3Gx0rihm9Y3xwS'
    },
    {
      symbol: 'LTCBTC',
      orderId: 5,
      clientOrderId: 'ARzZ9I00CPM8i3NhmU9Ega'
    }
  ]
}
```
</details>

#### More margin endpoints

Each method takes a single optional payload object with the parameters listed in the Binance documentation of the underlying endpoint, and returns the raw response.

| Method | Endpoint | Description | Mandatory params |
| --- | --- | --- | --- |
| `marginBorrowRepay` | `POST /sapi/v1/margin/borrow-repay` | Margin account borrow/repay | asset, isIsolated, amount, type |
| `marginBorrowRepayHistory` | `GET /sapi/v1/margin/borrow-repay` | Query borrow/repay records in Margin account | type |
| `marginTransferHistory` | `GET /sapi/v1/margin/transfer` | Get Cross Margin Transfer History | - |
| `marginMaxTransferable` | `GET /sapi/v1/margin/maxTransferable` | Query Max Transfer-Out Amount | asset |
| `marginSetMaxLeverage` | `POST /sapi/v1/margin/max-leverage` | Adjust cross margin max leverage | maxLeverage |
| `marginTradeCoeff` | `GET /sapi/v1/margin/tradeCoeff` | Get Summary of Margin account | - |
| `marginCapitalFlowV2` | `GET /sapi/v2/margin/capital-flow` | Query Cross Isolated Margin Capital Flow V2 | - |
| `marginCrossFeeData` | `GET /sapi/v1/margin/crossMarginData` | Query Cross Margin Fee Data | - |
| `marginIsolatedFeeData` | `GET /sapi/v1/margin/isolatedMarginData` | Query Isolated Margin Fee Data | - |
| `marginIsolatedAccountLimit` | `GET /sapi/v1/margin/isolated/accountLimit` | Query Enabled Isolated Margin Account Limit | - |
| `marginIsolatedTier` | `GET /sapi/v1/margin/isolatedMarginTier` | Query Isolated Margin Tier Data | symbol |
| `marginNextHourlyInterestRate` | `GET /sapi/v1/margin/next-hourly-interest-rate` | Get future hourly interest rate | assets, isIsolated |
| `marginInterestRateHistory` | `GET /sapi/v1/margin/interestRateHistory` | Query Margin Interest Rate History | asset |
| `marginAllAssets` | `GET /sapi/v1/margin/allAssets` | Get All Margin Assets | - |
| `marginAllPairs` | `GET /sapi/v1/margin/allPairs` | Get All Cross Margin Pairs | - |
| `marginPriceIndex` | `GET /sapi/v1/margin/priceIndex` | Query Margin PriceIndex | symbol |
| `marginCrossCollateralRatio` | `GET /sapi/v1/margin/crossMarginCollateralRatio` | Cross margin collateral ratio | - |
| `marginLeverageBracket` | `GET /sapi/v1/margin/leverageBracket` | Query Liability Coin Leverage Bracket in Cross Margin Pro Mode | - |
| `marginRiskBasedLiquidationRatio` | `GET /sapi/v1/margin/risk-based-liquidation-ratio` | Get Margin Asset Risk-Based Liquidation Ratio | - |
| `marginRestrictedAssets` | `GET /sapi/v1/margin/restricted-asset` | Get Margin Restricted Assets | - |
| `marginAvailableInventory` | `GET /sapi/v1/margin/available-inventory` | Query Margin Available Inventory | type |
| `marginDelistSchedule` | `GET /sapi/v1/margin/delist-schedule` | Get Delist Schedule | - |
| `marginListSchedule` | `GET /sapi/v1/margin/list-schedule` | Get list Schedule | - |
| `marginLimitPricePairs` | `GET /sapi/v1/margin/limit-price-pairs` | Get Limit Price Pairs | - |
| `marginOrderOto` | `POST /sapi/v1/margin/order/oto` | Margin Account New OTO | symbol, workingType, workingSide, workingPrice, workingQuantity, workingIcebergQty, pendingType, pendingSide, pendingQuantity |
| `marginOrderOtoco` | `POST /sapi/v1/margin/order/otoco` | Margin Account New OTOCO | symbol, workingType, workingSide, workingPrice, workingQuantity, pendingSide, pendingQuantity, pendingAboveType |
| `marginCancelOrderOco` | `DELETE /sapi/v1/margin/orderList` | Margin Account Cancel OCO | symbol |
| `marginAllOrdersOco` | `GET /sapi/v1/margin/allOrderList` | Query Margin Account's all OCO | - |
| `marginOpenOrdersOco` | `GET /sapi/v1/margin/openOrderList` | Query Margin Account's Open OCO | - |
| `marginOpenOrdersOto` | `GET /sapi/v1/margin/oto/openOrderList` | Query Margin Account's Open OTO/OTOCO Order Lists | - |
| `marginOrderRateLimit` | `GET /sapi/v1/margin/rateLimit/order` | Query Current Margin Order Count Usage | - |
| `marginMyPreventedMatches` | `GET /sapi/v1/margin/myPreventedMatches` | Query Prevented Matches | symbol |
| `marginForceLiquidationRecord` | `GET /sapi/v1/margin/forceLiquidationRec` | Get Force Liquidation Record | - |
| `marginManualLiquidation` | `POST /sapi/v1/margin/manual-liquidation` | Margin Manual Liquidation | type |
| `marginSmallLiabilityExchangeCoins` | `GET /sapi/v1/margin/exchange-small-liability` | Get Small Liability Exchange Coin List | - |
| `marginSmallLiabilityExchange` | `POST /sapi/v1/margin/exchange-small-liability` | Small Liability Exchange | assetNames |
| `marginSmallLiabilityExchangeHistory` | `GET /sapi/v1/margin/exchange-small-liability-history` | Get Small Liability Exchange History | current, size |
| `marginLiquidationLoan` | `GET /sapi/v1/margin/liquidation-loan` | Query Liquidation Loan | - |
| `marginLiquidationLoanRepay` | `POST /sapi/v1/margin/liquidation-loan/repay` | Liquidation Loan Repay | asset, amount |
| `marginLiquidationLoanRepayHistory` | `GET /sapi/v1/margin/liquidation-loan/repay-history` | Query Liquidation Loan Repay History | - |
| `marginCreateSpecialKey` | `POST /sapi/v1/margin/apiKey` | Create Special Key(Low-Latency Trading) | apiName |
| `marginGetSpecialKey` | `GET /sapi/v1/margin/apiKey` | Query Special key(Low Latency Trading) | - |
| `marginSpecialKeyList` | `GET /sapi/v1/margin/api-key-list` | Query Special key List(Low Latency Trading) | - |
| `marginDeleteSpecialKey` | `DELETE /sapi/v1/margin/apiKey` | Delete Special Key(Low-Latency Trading) | - |
| `marginEditSpecialKeyIp` | `PUT /sapi/v1/margin/apiKey/ip` | Edit ip for Special Key(Low-Latency Trading) | ip |
| `marginExitSpecialKeyMode` | `POST /sapi/v1/margin/exit-special-key-mode` | Exit Special Key Mode | - |
| `marginGetDataStream` | `POST /sapi/v1/margin/listen-key` | Start User Data Stream | - |
| `marginKeepDataStream` | `PUT /sapi/v1/margin/listen-key` | Keepalive User Data Stream | listenKey |
| `marginCloseDataStream` | `DELETE /sapi/v1/margin/listen-key` | Close User Data Stream | - |
| `marginGetDataStreamV2` | `POST /sapi/v2/margin/listen-key` | Start User Data Stream V2 | - |
| `marginKeepDataStreamV2` | `PUT /sapi/v2/margin/listen-key` | Keepalive User Data Stream V2 | - |
| `marginCloseDataStreamV2` | `DELETE /sapi/v2/margin/listen-key` | Close User Data Stream V2 | - |

### Portfolio Margin Endpoints

Only Portfolio Margin Account is accessible to these endpoints.

#### getPortfolioMarginAccountInfo

Get a Portfolio Margin Account Info.

```js
console.log(await client.getPortfolioMarginAccountInfo())
```

<details>
<summary>Output</summary>

```js
{
    "uniMMR": "1.87987800",        // Portfolio margin account maintenance margin rate
    "accountEquity": "122607.35137903",   // Account equity, unit：USD
    "accountMaintMargin": "23.72469206", // Portfolio margin account maintenance margin, unit：USD
    "accountStatus": "NORMAL"   // Portfolio margin account status:"NORMAL", "MARGIN_CALL", "SUPPLY_MARGIN", "REDUCE_ONLY", "ACTIVE_LIQUIDATION", "FORCE_LIQUIDATION", "BANKRUPTED"
}
```
</details>

#### More portfolio margin (PM Pro) endpoints

Each method takes a single optional payload object with the parameters listed in the Binance documentation of the underlying endpoint, and returns the raw response.

| Method | Endpoint | Description | Mandatory params |
| --- | --- | --- | --- |
| `portfolioMarginSpanAccountInfo` | `GET /sapi/v2/portfolio/account` | Get Portfolio Margin Pro SPAN Account Info | - |
| `portfolioMarginBalance` | `GET /sapi/v1/portfolio/balance` | Get Portfolio Margin Pro Account Balance | - |
| `portfolioMarginTieredCollateralRate` | `GET /sapi/v2/portfolio/collateralRate` | Portfolio Margin Pro Tiered Collateral Rate | - |
| `portfolioMarginRetailCollateralRate` | `GET /sapi/v2/portfolio/retail/collateralRate` | Get Portfolio Margin Tiered Collateral Rates | - |
| `portfolioMarginAssetIndexPrice` | `GET /sapi/v1/portfolio/asset-index-price` | Query Portfolio Margin Asset Index Price | - |
| `portfolioMarginAssetLeverage` | `GET /sapi/v1/portfolio/margin-asset-leverage` | Get Portfolio Margin Asset Leverage | - |
| `portfolioMarginLoanRepayHistory` | `GET /sapi/v1/portfolio/pmloan-history` | Query Portfolio Margin Pro Bankruptcy Loan Repay History | - |
| `portfolioMarginBnbTransfer` | `POST /sapi/v1/portfolio/bnb-transfer` | BNB transfer | amount, transferSide |
| `portfolioMarginGetAutoRepayFutures` | `GET /sapi/v1/portfolio/repay-futures-switch` | Get Auto-repay-futures Status | - |
| `portfolioMarginSetAutoRepayFutures` | `POST /sapi/v1/portfolio/repay-futures-switch` | Change Auto-repay-futures Status | autoRepay |
| `portfolioMarginRepayFuturesNegativeBalance` | `POST /sapi/v1/portfolio/repay-futures-negative-balance` | Repay futures Negative Balance | - |
| `portfolioMarginAutoCollection` | `POST /sapi/v1/portfolio/auto-collection` | Fund Auto-collection | - |
| `portfolioMarginAssetCollection` | `POST /sapi/v1/portfolio/asset-collection` | Fund Collection by Asset | asset |
| `portfolioMarginGetMarginCallLevel` | `GET /sapi/v1/portfolio/margin-call-level` | Get Margin Call Level | - |
| `portfolioMarginSetMarginCallLevel` | `POST /sapi/v1/portfolio/margin-call-level` | Set Margin Call Level | marginCallLevel |
| `portfolioMarginDeleteMarginCallLevel` | `DELETE /sapi/v1/portfolio/margin-call-level` | Delete Margin Call Level | - |
| `portfolioMarginGetDeltaMode` | `GET /sapi/v1/portfolio/delta-mode` | Get Delta Mode Status | - |
| `portfolioMarginSetDeltaMode` | `POST /sapi/v1/portfolio/delta-mode` | Switch Delta Mode | deltaEnabled |
| `portfolioMarginEarnAssetBalance` | `GET /sapi/v1/portfolio/earn-asset-balance` | Get Transferable Earn Asset Balance for Portfolio Margin | asset, transferType |
| `portfolioMarginEarnAssetTransfer` | `POST /sapi/v1/portfolio/earn-asset-transfer` | Transfer LDUSDT/RWUSD for Portfolio Margin | asset, transferType, amount |


#### PAPI (Portfolio Margin API) endpoints

Each method takes a single optional payload object with the parameters listed in the Binance documentation of the underlying endpoint, and returns the raw response.

| Method | Endpoint | Description | Mandatory params |
| --- | --- | --- | --- |
| `papiUmAccount` | `GET /papi/v1/um/account` | Get UM Account Detail | - |
| `papiUmAccountV2` | `GET /papi/v2/um/account` | Get UM Account Detail V2 | - |
| `papiCmAccount` | `GET /papi/v1/cm/account` | Get CM Account Detail | - |
| `papiUmPositionRisk` | `GET /papi/v1/um/positionRisk` | Query UM Position Information | - |
| `papiCmPositionRisk` | `GET /papi/v1/cm/positionRisk` | Query CM Position Information | - |
| `papiUmAccountConfig` | `GET /papi/v1/um/accountConfig` | UM Futures Account Configuration | - |
| `papiUmSymbolConfig` | `GET /papi/v1/um/symbolConfig` | UM Futures Symbol Configuration | - |
| `papiUmLeverage` | `POST /papi/v1/um/leverage` | Change UM Initial Leverage | symbol, leverage |
| `papiCmLeverage` | `POST /papi/v1/cm/leverage` | Change CM Initial Leverage | symbol, leverage |
| `papiUmLeverageBracket` | `GET /papi/v1/um/leverageBracket` | UM Notional and Leverage Brackets | - |
| `papiCmLeverageBracket` | `GET /papi/v1/cm/leverageBracket` | CM Notional and Leverage Brackets | - |
| `papiUmPositionMode` | `GET /papi/v1/um/positionSide/dual` | Get UM Current Position Mode | - |
| `papiUmPositionModeChange` | `POST /papi/v1/um/positionSide/dual` | Change UM Position Mode | dualSidePosition |
| `papiCmPositionMode` | `GET /papi/v1/cm/positionSide/dual` | Get CM Current Position Mode | - |
| `papiCmPositionModeChange` | `POST /papi/v1/cm/positionSide/dual` | Change CM Position Mode | dualSidePosition |
| `papiUmCommissionRate` | `GET /papi/v1/um/commissionRate` | Get User Commission Rate for UM | symbol |
| `papiCmCommissionRate` | `GET /papi/v1/cm/commissionRate` | Get User Commission Rate for CM | symbol |
| `papiUmIncome` | `GET /papi/v1/um/income` | Get UM Income History | - |
| `papiCmIncome` | `GET /papi/v1/cm/income` | Get CM Income History | - |
| `papiUmApiTradingStatus` | `GET /papi/v1/um/apiTradingStatus` | Portfolio Margin UM Trading Quantitative Rules Indicators | - |
| `papiOrderRateLimit` | `GET /papi/v1/rateLimit/order` | Query User Rate Limit | - |
| `papiUmAlgoOrder` | `POST /papi/v1/um/algo/order` | New UM Algo Order | algoType, symbol, side, type |
| `papiCmAlgoOrder` | `POST /papi/v1/cm/algo/order` | New CM Algo Order | algoType, symbol, side, type |
| `papiUmCancelAlgoOrder` | `DELETE /papi/v1/um/algo/order` | Cancel UM Algo Order | - |
| `papiCmCancelAlgoOrder` | `DELETE /papi/v1/cm/algo/order` | Cancel CM Algo Order | - |
| `papiUmCancelAllAlgoOpenOrders` | `DELETE /papi/v1/um/algo/allOpenOrders` | Cancel All UM Algo Open Orders | symbol |
| `papiCmCancelAllAlgoOpenOrders` | `DELETE /papi/v1/cm/algo/allOpenOrders` | Cancel All CM Algo Open Orders | symbol |
| `papiUmGetAlgoOrder` | `GET /papi/v1/um/algo/algoOrder` | Query Current UM Open Algo Order | - |
| `papiCmGetAlgoOrder` | `GET /papi/v1/cm/algo/algoOrder` | Query Current CM Open Algo Order | - |
| `papiUmGetOpenAlgoOrders` | `GET /papi/v1/um/algo/openAlgoOrders` | Query All Current UM Open Algo Orders | - |
| `papiCmGetOpenAlgoOrders` | `GET /papi/v1/cm/algo/openAlgoOrders` | Query All Current CM Open Algo Orders | - |
| `papiUmGetAllAlgoOrders` | `GET /papi/v1/um/algo/allAlgoOrders` | Query UM Algo Order History | symbol |
| `papiCmGetAllAlgoOrders` | `GET /papi/v1/cm/algo/allAlgoOrders` | Query CM Algo Order History | symbol |
| `papiUmStockContract` | `POST /papi/v1/um/stock/contract` | Futures TradFi Perps Contract | - |
| `papiMarginMaxBorrow` | `GET /papi/v1/margin/maxBorrowable` | Margin Max Borrow | asset |
| `papiMarginMaxWithdraw` | `GET /papi/v1/margin/maxWithdraw` | Query Margin Max Withdraw | asset |
| `papiMarginLoanHistory` | `GET /papi/v1/margin/marginLoan` | Query Margin Loan Record | asset |
| `papiMarginRepayHistory` | `GET /papi/v1/margin/repayLoan` | Query Margin repay Record | asset |
| `papiMarginInterestHistory` | `GET /papi/v1/margin/marginInterestHistory` | Get Margin Borrow/Loan Interest History | - |
| `papiNegativeBalanceInterestHistory` | `GET /papi/v1/portfolio/interest-history` | Query Portfolio Margin Negative Balance Interest History | - |
| `papiNegativeBalanceExchangeRecord` | `GET /papi/v1/portfolio/negative-balance-exchange-record` | Query User Negative Balance Auto Exchange Record | startTime, endTime |
| `papiRepayFuturesNegativeBalance` | `POST /papi/v1/repay-futures-negative-balance` | Repay futures Negative Balance | - |
| `papiGetAutoRepayFutures` | `GET /papi/v1/repay-futures-switch` | Get Auto-repay-futures Status | - |
| `papiSetAutoRepayFutures` | `POST /papi/v1/repay-futures-switch` | Change Auto-repay-futures Status | autoRepay |
| `papiBnbTransfer` | `POST /papi/v1/bnb-transfer` | BNB transfer | amount, transferSide |
| `papiAutoCollection` | `POST /papi/v1/auto-collection` | Fund Auto-collection | - |
| `papiAssetCollection` | `POST /papi/v1/asset-collection` | Fund Collection by Asset | asset |
| `papiUmOrderHistoryDownloadId` | `GET /papi/v1/um/order/asyn` | Get Download Id For UM Futures Order History | startTime, endTime |
| `papiUmOrderHistoryDownloadLink` | `GET /papi/v1/um/order/asyn/id` | Get UM Futures Order Download Link by Id | downloadId |
| `papiUmTradeHistoryDownloadId` | `GET /papi/v1/um/trade/asyn` | Get Download Id For UM Futures Trade History | startTime, endTime |
| `papiUmTradeHistoryDownloadLink` | `GET /papi/v1/um/trade/asyn/id` | Get UM Futures Trade Download Link by Id | downloadId |
| `papiUmIncomeHistoryDownloadId` | `GET /papi/v1/um/income/asyn` | Get Download Id For UM Futures Transaction History | startTime, endTime |
| `papiUmIncomeHistoryDownloadLink` | `GET /papi/v1/um/income/asyn/id` | Get UM Futures Transaction Download Link by Id | downloadId |
| `papiCmOrderHistoryDownloadId` | `GET /papi/v1/cm/order/asyn` | Get Download Id For CM Futures Order History | startTime, endTime |
| `papiCmOrderHistoryDownloadLink` | `GET /papi/v1/cm/order/asyn/id` | Get CM Futures Order Download Link by Id | downloadId |
| `papiCmTradeHistoryDownloadId` | `GET /papi/v1/cm/trade/asyn` | Get Download Id For CM Futures Trade History | startTime, endTime |
| `papiCmTradeHistoryDownloadLink` | `GET /papi/v1/cm/trade/asyn/id` | Get CM Futures Trade Download Link by Id | downloadId |
| `papiCmIncomeHistoryDownloadId` | `GET /papi/v1/cm/income/asyn` | Get Download Id For CM Futures Transaction History | startTime, endTime |
| `papiCmIncomeHistoryDownloadLink` | `GET /papi/v1/cm/income/asyn/id` | Get CM Futures Transaction Download Link by Id | downloadId |
| `papiGetDataStream` | `POST /papi/v1/listenKey` | Start User Data Stream | - |
| `papiKeepDataStream` | `PUT /papi/v1/listenKey` | Keepalive User Data Stream | - |
| `papiCloseDataStream` | `DELETE /papi/v1/listenKey` | Close User Data Stream | - |

The order, query and account methods below were already available and follow the same convention:

| Method | Endpoint | Description |
| --- | --- | --- |
| `papiPing` | `GET /papi/v1/ping` | Test Connectivity |
| `papiAccount` | `GET /papi/v1/account` | Account Information |
| `papiBalance` | `GET /papi/v1/balance` | Account Balance |
| `papiUmOrder` | `POST /papi/v1/um/order` | New UM Order |
| `papiUmConditionalOrder` | `POST /papi/v1/um/conditional/order` |  |
| `papiCmOrder` | `POST /papi/v1/cm/order` | New CM Order |
| `papiCmConditionalOrder` | `POST /papi/v1/cm/conditional/order` | New CM Conditional Order |
| `papiMarginOrder` | `POST /papi/v1/margin/order` | New Margin Order |
| `papiMarginLoan` | `POST /papi/v1/marginLoan` | Margin Account Borrow |
| `papiRepayLoan` | `POST /papi/v1/repayLoan` | Margin Account Repay |
| `papiMarginOrderOco` | `POST /papi/v1/margin/order/oco` | Margin Account New OCO |
| `papiUmCancelOrder` | `DELETE /papi/v1/um/order` | Cancel UM Order |
| `papiUmCancelAllOpenOrders` | `DELETE /papi/v1/um/allOpenOrders` | Cancel All UM Open Orders |
| `papiUmCancelConditionalOrder` | `DELETE /papi/v1/um/conditional/order` |  |
| `papiUmCancelConditionalAllOpenOrders` | `DELETE /papi/v1/um/conditional/allOpenOrders` |  |
| `papiCmCancelOrder` | `DELETE /papi/v1/cm/order` | Cancel CM Order |
| `papiCmCancelAllOpenOrders` | `DELETE /papi/v1/cm/allOpenOrders` | Cancel All CM Open Orders |
| `papiCmCancelConditionalOrder` | `DELETE /papi/v1/cm/conditional/order` | Cancel CM Conditional Order |
| `papiCmCancelConditionalAllOpenOrders` | `DELETE /papi/v1/cm/conditional/allOpenOrders` | Cancel All CM Open Conditional Orders |
| `papiMarginCancelOrder` | `DELETE /papi/v1/margin/order` | Cancel Margin Account Order |
| `papiMarginCancelOrderList` | `DELETE /papi/v1/margin/orderList` | Cancel Margin Account OCO Orders |
| `papiMarginCancelAllOpenOrders` | `DELETE /papi/v1/margin/allOpenOrders` | Cancel Margin Account All Open Orders on a Symbol |
| `papiUmUpdateOrder` | `PUT /papi/v1/um/order` | Modify UM Order |
| `papiCmUpdateOrder` | `PUT /papi/v1/cm/order` | Modify CM Order |
| `papiUmGetOrder` | `GET /papi/v1/um/order` | Query UM Order |
| `papiUmGetAllOrders` | `GET /papi/v1/um/allOrders` | Query All UM Orders |
| `papiUmGetOpenOrder` | `GET /papi/v1/um/openOrder` | Query Current UM Open Order |
| `papiUmGetOpenOrders` | `GET /papi/v1/um/openOrders` | Query All Current UM Open Orders |
| `papiUmGetConditionalAllOrders` | `GET /papi/v1/um/conditional/allOrders` |  |
| `papiUmGetConditionalOpenOrders` | `GET /papi/v1/um/conditional/openOrders` |  |
| `papiUmGetConditionalOpenOrder` | `GET /papi/v1/um/conditional/openOrder` |  |
| `papiUmGetConditionalOrderHistory` | `GET /papi/v1/um/conditional/orderHistory` |  |
| `papiCmGetOrder` | `GET /papi/v1/cm/order` | Query CM Order |
| `papiCmGetAllOrders` | `GET /papi/v1/cm/allOrders` | Query All CM Orders |
| `papiCmGetOpenOrder` | `GET /papi/v1/cm/openOrder` | Query Current CM Open Order |
| `papiCmGetOpenOrders` | `GET /papi/v1/cm/openOrders` | Query All Current CM Open Orders |
| `papiCmGetConditionalOpenOrders` | `GET /papi/v1/cm/conditional/openOrders` | Query All Current CM Open Conditional Orders |
| `papiCmGetConditionalOpenOrder` | `GET /papi/v1/cm/conditional/openOrder` | Query Current CM Open Conditional Order |
| `papiCmGetConditionalAllOrders` | `GET /papi/v1/cm/conditional/allOrders` | Query All CM Conditional Orders |
| `papiCmGetConditionalOrderHistory` | `GET /papi/v1/cm/conditional/orderHistory` | Query CM Conditional Order History |
| `papiUmGetForceOrders` | `GET /papi/v1/um/forceOrders` | Query User's UM Force Orders |
| `papiCmGetForceOrders` | `GET /papi/v1/cm/forceOrders` | Query User's CM Force Orders |
| `papiUmGetOrderAmendment` | `GET /papi/v1/um/orderAmendment` | Query UM Modify Order History |
| `papiCmGetOrderAmendment` | `GET /papi/v1/cm/orderAmendment` | Query CM Modify Order History |
| `papiMarginGetForceOrders` | `GET /papi/v1/margin/forceOrders` | Query User's Margin Force Orders |
| `papiUmGetUserTrades` | `GET /papi/v1/um/userTrades` | UM Account Trade List |
| `papiCmGetUserTrades` | `GET /papi/v1/cm/userTrades` | CM Account Trade List |
| `papiUmGetAdlQuantile` | `GET /papi/v1/um/adlQuantile` | UM Position ADL Quantile Estimation |
| `papiCmGetAdlQuantile` | `GET /papi/v1/cm/adlQuantile` | CM Position ADL Quantile Estimation |
| `papiUmFeeBurn` | `POST /papi/v1/um/feeBurn` | Toggle BNB Burn On UM Futures Trade |
| `papiUmGetFeeBurn` | `GET /papi/v1/um/feeBurn` | Get UM Futures BNB Burn Status |
| `papiMarginGetOrder` | `GET /papi/v1/margin/order` | Query Margin Account Order |
| `papiMarginGetOpenOrders` | `GET /papi/v1/margin/openOrders` | Query Current Margin Open Order |
| `papiMarginGetAllOrders` | `GET /papi/v1/margin/allOrders` | Query All Margin Account Orders |
| `papiMarginGetOrderList` | `GET /papi/v1/margin/orderList` | Query Margin Account's OCO |
| `papiMarginGetAllOrderList` | `GET /papi/v1/margin/allOrderList` | Query Margin Account's all OCO |
| `papiMarginGetOpenOrderList` | `GET /papi/v1/margin/openOrderList` | Query Margin Account's Open OCO |
| `papiMarginGetMyTrades` | `GET /papi/v1/margin/myTrades` | Margin Account Trade List |
| `papiMarginRepayDebt` | `POST /papi/v1/margin/repay-debt` | Margin Account Repay Debt |

### Futures Authenticated REST endpoints

#### futuresOrder

- Creates a futures order
- see https://developers.binance.com/docs/derivatives/usds-margined-futures/trade/rest-api

```js
console.log(
  await client.futuresOrder({
      symbol: 'LTCUSDT',
      side: 'BUY',
      type: 'LIMIT',
      quantity: 1,
      price: 80,
      timeInForce: 'GTC',
  })
)
```

#### futuresUpdateOrder
- Updates a futures order
- see https://developers.binance.com/docs/derivatives/usds-margined-futures/trade/rest-api/Modify-Order

```js
console.log(
  await client.futuresUpdateOrder({
      orderId: 23423423423,
      symbol: 'LTCUSDT',
      side: 'BUY',
      type: 'LIMIT',
      quantity: 1,
      price: 80,
      timeInForce: 'GTC',
  })
)
```

#### futuresGetOrder

Check an order's status.

- These orders will not be found
  - order status is CANCELED or EXPIRED, <b>AND</b>
  - order has NO filled trade, <b>AND</b>
  - created time + 7 days < current time


| Name              | Type   | Mandatory | Description      |
| ----------------- | ------ | --------  | ---------------- |
| symbol            | STRING | YES       | The pair name    |
| orderId           | LONG   | NO        |                  |
| origClientOrderId | STRING | NO        |                  |
| recvWindow        | LONG   | NO        |                  |


Either <b>orderId</b> or <b>origClientOrderId</b> must be sent.

```js
console.log(
  await client.futuresGetOrder({
    symbol: 'BNBETH',
    orderId: 50167927,
  })
)
```

<details>
<summary>Output</summary>

```js
{
    "avgPrice": "0.00000",
    "clientOrderId": "abc",
    "cumQuote": "0",
    "executedQty": "0",
    "orderId": 1917641,
    "origQty": "0.40",
    "origType": "TRAILING_STOP_MARKET",
    "price": "0",
    "reduceOnly": false,
    "side": "BUY",
    "positionSide": "SHORT",
    "status": "NEW",
    "stopPrice": "9300",                // please ignore when order type is TRAILING_STOP_MARKET
    "closePosition": false,             // if Close-All
    "symbol": "BTCUSDT",
    "time": 1579276756075,              // order time
    "timeInForce": "GTC",
    "type": "TRAILING_STOP_MARKET",
    "activatePrice": "9020",            // activation price, only return with TRAILING_STOP_MARKET order
    "priceRate": "0.3",                 // callback rate, only return with TRAILING_STOP_MARKET order
    "updateTime": 1579276756075,        // update time
    "workingType": "CONTRACT_PRICE",
    "priceProtect": false               // if conditional order trigger is protected
}
```
</details>

#### futuresAllOrders

Get all account orders; active, canceled, or filled.

- These orders will not be found
  - order status is CANCELED or EXPIRED, <b>AND</b>
  - order has NO filled trade, <b>AND</b>
  - created time + 7 days < current time

| Name              | Type   | Mandatory | Description            |
| ----------------- | ------ | --------  | ---------------------- |
| symbol            | STRING | YES       | The pair name          |
| orderId           | LONG   | NO        |                        |
| startTime         | LONG   | NO        |                        |
| endTime           | LONG   | NO        |                        |
| limit             | INT    | NO        | Default 500; max 1000. |
| recvWindow        | LONG   | NO        |                        |

If <b>orderId</b> is set, it will get orders >= that <b>orderId</b>. Otherwise most recent orders are returned.

```js
console.log(
  await client.futuresAllOrders({
    symbol: 'BNBETH',
    orderId: 50167927,
    startTime: 1579276756075,
    limit: 700,
  })
)
```

<details>
<summary>Output</summary>

```js
[
  {
    "avgPrice": "0.00000",
    "clientOrderId": "abc",
    "cumQuote": "0",
    "executedQty": "0",
    "orderId": 1917641,
    "origQty": "0.40",
    "origType": "TRAILING_STOP_MARKET",
    "price": "0",
    "reduceOnly": false,
    "side": "BUY",
    "positionSide": "SHORT",
    "status": "NEW",
    "stopPrice": "9300",                // please ignore when order type is TRAILING_STOP_MARKET
    "closePosition": false,             // if Close-All
    "symbol": "BTCUSDT",
    "time": 1579276756075,              // order time
    "timeInForce": "GTC",
    "type": "TRAILING_STOP_MARKET",
    "activatePrice": "9020",            // activation price, only return with TRAILING_STOP_MARKET order
    "priceRate": "0.3",                 // callback rate, only return with TRAILING_STOP_MARKET order
    "updateTime": 1579276756075,        // update time
    "workingType": "CONTRACT_PRICE",
    "priceProtect": false               // if conditional order trigger is protected
  }
]
```
</details>

#### futuresBatchOrders

Place multiple orders. `batchOrders` can be passed as a plain array of order objects (it is JSON-encoded for you, and numbers are converted to the strings Binance requires) or as an already stringified JSON list. Each order that has no `newClientOrderId` gets a generated one.

```js
console.log(
  await client.futuresBatchOrders({
    batchOrders: [
      { symbol: 'BTCUSDT', side: 'BUY', type: 'LIMIT', quantity: 0.01, price: 40000, timeInForce: 'GTC' },
      { symbol: 'BTCUSDT', side: 'BUY', type: 'LIMIT', quantity: 0.01, price: 39000, timeInForce: 'GTC' },
    ],
  }),
)
```

| Name                  | Type   | Mandatory | Description                                                                               |
|-----------------------|--------|-----------|-------------------------------------------------------------------------------------------|
| batchOrders           | LIST   | YES       | order list. Max 5 orders                                                                             |



#### futuresCancelBatchOrders

Cancel multiple orders

| Name                  | Type   | Mandatory | Description                                                                               |
|-----------------------|--------|-----------|-------------------------------------------------------------------------------------------|
| symbol                | STRING | YES       | The pair name                                                                             |
| orderIdList           | STRING | NO        | max length 10<br/>e.g. `'[1234567,2345678]'`                                                |
| origClientOrderIdList | STRING | NO        | max length 10<br/> e.g. `'["my_id_1","my_id_2"]'`, encode the double quotes. No space after comma. |


#### futuresLeverage

Change user's initial leverage of specific symbol market.


| Name              | Type   | Mandatory | Description                                |
| ----------------- | ------ | --------  | ------------------------------------------ |
| symbol            | STRING | YES       | The pair name                              |
| leverage          | INT    | YES       | target initial leverage: int from 1 to 125 |
| recvWindow        | LONG   | NO        |                                            |

```js
console.log(
  await client.futuresLeverage({
    symbol: 'BTCUSDT',
    leverage: 21,
  })
)
```

<details>
<summary>Output</summary>

```js
{
    "leverage": 21,
    "maxNotionalValue": "1000000",
    "symbol": "BTCUSDT"
}
```
</details>

#### futuresMarginType

Change margin type.

| Name              | Type   | Mandatory | Description       |
| ----------------- | ------ | --------  | ----------------- |
| symbol            | STRING | YES       | The pair name     |
| marginType        | ENUM   | YES       | ISOLATED, CROSSED |
| recvWindow        | LONG   | NO        |                   |

```js
console.log(
  await client.futuresMarginType({
    symbol: 'BTCUSDT',
    marginType: 'ISOLATED',
  })
)
```

<details>
<summary>Output</summary>

```js
{
    "code": 200,
    "msg": "success"
}
```
</details>

#### futuresPositionMargin

Modify isolated position margin.

| Name              | Type    | Mandatory | Description                                       |
| ----------------- | ------- | --------  | ------------------------------------------------- |
| symbol            | STRING  | YES       | The pair name                                     |
| positionSide      | ENUM    | NO        | Default BOTH for One-way Mode; <br>LONG or SHORT for Hedge Mode. <br>It must be sent with Hedge Mode. |
| amount            | DECIMAL | YES       |                                                   |
| type              | INT     | YES       | 1: Add position margin，2: Reduce position margin |
| recvWindow        | LONG    | NO        |                                                   |

Only for isolated symbol.

```js
console.log(
  await client.futuresPositionMargin({
    symbol: 'BTCUSDT',
    amount: 100,
    type: 1,
  })
)
```

<details>
<summary>Output</summary>

```js
{
    "amount": 100.0,
    "code": 200,
    "msg": "Successfully modify position margin.",
    "type": 1
}
```
</details>

#### futuresMarginHistory

Get position margin change history.

| Name              | Type   | Mandatory | Description                                       |
| ----------------- | ------ | --------  | ------------------------------------------------- |
| symbol            | STRING | YES       | The pair name                                     |
| type              | INT    | NO        | 1: Add position margin，2: Reduce position margin |
| startTime         | LONG   | NO        |                                                   |
| endTime           | LONG   | NO        |                                                   |
| limit             | INT    | NO        | Default 500;                                      |
| recvWindow        | LONG   | NO        |                                                   |

```js
console.log(
  await client.futuresMarginHistory({
    symbol: 'BTCUSDT',
    type: 1,
    startTime: 1579276756075,
    limit: 700,
  })
)
```

<details>
<summary>Output</summary>

```js
[
    {
        "amount": "23.36332311",
        "asset": "USDT",
        "symbol": "BTCUSDT",
        "time": 1578047897183,
        "type": 1,
        "positionSide": "BOTH"
    },
    {
        "amount": "100",
        "asset": "USDT",
        "symbol": "BTCUSDT",
        "time": 1578047900425,
        "type": 1,
        "positionSide": "LONG"
    }
]
```
</details>

#### futuresIncome

Get income history.

| Name              | Type   | Mandatory | Description                                       |
| ----------------- | ------ | --------  | ------------------------------------------------- |
| symbol            | STRING | NO        | The pair name                                     |
| incomeType        | STRING | NO        | "TRANSFER"，"WELCOME_BONUS", "REALIZED_PNL"，<br>"FUNDING_FEE", "COMMISSION", and "INSURANCE_CLEAR" |
| startTime         | LONG   | NO        | Timestamp in ms to get funding from INCLUSIVE.    |
| endTime           | LONG   | NO        | Timestamp in ms to get funding until INCLUSIVE.   |
| limit             | INT    | NO        | Default 100; max 1000                             |
| recvWindow        | LONG   | NO        |                                                   |

- If incomeType is not sent, all kinds of flow will be returned
- "trandId" is unique in the same incomeType for a user

```js
console.log(
  await client.futuresIncome({
    symbol: 'BTCUSDT',
    startTime: 1579276756075,
    limit: 700,
  })
)
```

<details>
<summary>Output</summary>

```js
[
    {
        "symbol": "",                   // trade symbol, if existing
        "incomeType": "TRANSFER",       // income type
        "income": "-0.37500000",        // income amount
        "asset": "USDT",                // income asset
        "info":"TRANSFER",              // extra information
        "time": 1570608000000,
        "tranId":"9689322392",          // transaction id
        "tradeId":""                    // trade id, if existing
    },
    {
        "symbol": "BTCUSDT",
        "incomeType": "COMMISSION",
        "income": "-0.01000000",
        "asset": "USDT",
        "info":"COMMISSION",
        "time": 1570636800000,
        "tranId":"9689322392",
        "tradeId":"2059192"
    }
]
```
</details>

#### futuresAccountBalance

Get futures account balance

```js
console.log(await client.futuresAccountBalance());
```

<details>
<summary>Output</summary>

```js
[
  {
    "accountAlias": "SgsR",    // unique account code
    "asset": "USDT",    // asset name
    "balance": "122607.35137903", // wallet balance
    "crossWalletBalance": "23.72469206", // crossed wallet balance
    "crossUnPnl": "0.00000000"  // unrealized profit of crossed positions
    "availableBalance": "23.72469206",       // available balance
    "maxWithdrawAmount": "23.72469206"     // maximum amount for transfer out
  }
]
```

</details>

#### futuresUserTrades

Get trades for a specific account and symbol.

```js
console.log(
  await client.futuresUserTrades({
    symbol: 'ETHBTC',
  }),
)
```

| Param      | Type   | Mandatory | Description                                              |
| ---------- | ------ | --------- | -------------------------------------------------------- |
| symbol     | STRING | YES       |                                                          |
| startTime  | LONG   | NO        |                                                          |
| endTime    | LONG   | NO        |                                                          |
| limit      | INT    | NO        | Default 500; max 1000.                                   |
| fromId     | LONG   | NO        | Trade id to fetch from. Default gets most recent trades. |
| recvWindow | LONG   | NO        |                                                          |

<details>
<summary>Output</summary>

```js
[
  {
    "buyer": false,
    "commission": "-0.07819010",
    "commissionAsset": "USDT",
    "id": 698759,
    "maker": false,
    "orderId": 25851813,
    "price": "7819.01",
    "qty": "0.002",
    "quoteQty": "15.63802",
    "realizedPnl": "-0.91539999",
    "side": "SELL",
    "positionSide": "SHORT",
    "symbol": "BTCUSDT",
    "time": 1569514978020
  }
]
```

</details>

#### futuresLeverageBracket

Get notional and leverage brackets.

```js
console.log(
  await client.futuresLeverageBracket({
    symbol: 'ETHBTC', // Optional
  }),
)
```

| Param      | Type   | Mandatory | Description                                               |
| ---------- | ------ | --------- | ----------------------------------------------------------|
| symbol     | STRING | NO        | Use if you are only interested in brackets for one symbol |
| recvWindow | LONG   | NO        |                                                           |

<details>
<summary>Output</summary>

```js
[
    {
        "symbol": "ETHUSDT",
        "brackets": [
            {
                "bracket": 1,   // Notional bracket
                "initialLeverage": 75,  // Max initial leverage for this bracket
                "notionalCap": 10000,  // Cap notional of this bracket
                "notionalFloor": 0,  // Notional threshold of this bracket
                "maintMarginRatio": 0.0065, // Maintenance ratio for this bracket
                "cum":0 // Auxiliary number for quick calculation

            },
        ]
    }
]
```
</details>

#### futuresOrderTest

Test Order. Calls `POST /fapi/v1/order/test`.

```js
console.log(
  await client.futuresOrderTest({
    symbol: 'BTCUSDT',
    side: 'BUY',
    type: 'LIMIT',
    quantity: '0.01',
    price: '50000',
  }),
)
```

| Param | Type | Mandatory | Description |
| --- | --- | --- | --- |
| symbol | string | YES |  |
| side | enum | YES |  |
| type | enum | YES |  |
| positionSide | enum | NO | Default `BOTH` for One-way Mode ; `LONG` or `SHORT` for Hedge Mode. It must be sent in Hedge Mode. |
| reduceOnly | enum | NO | Cannot be sent in Hedge Mode; cannot be sent with `closePosition`=`true` |
| quantity | number | NO | Cannot be sent with `closePosition`=`true`(Close-All) |
| price | number | NO |  |
| newClientOrderId | string | NO | A unique id among open orders. Automatically generated if not sent. Can only be string following the rule: `^[\.A-Z\:/a-z0-9_-]{1,36}$` |
| stopPrice | number | NO | Used with `STOP/STOP_MARKET` or `TAKE_PROFIT/TAKE_PROFIT_MARKET` orders. |
| closePosition | enum | NO | Close-All，used with `STOP_MARKET` or `TAKE_PROFIT_MARKET`." |
| activationPrice | number | NO | Used with `TRAILING_STOP_MARKET` orders, default as the latest price(supporting different `workingType`) |
| callbackRate | number | NO | Used with `TRAILING_STOP_MARKET` orders |
| timeInForce | enum | NO |  |
| workingType | enum | NO |  |
| priceProtect | enum | NO |  |
| newOrderRespType | enum | NO |  |
| priceMatch | enum | NO | only avaliable for `LIMIT`/`STOP`/`TAKE_PROFIT` order; Can't be passed together with `price` |
| selfTradePreventionMode | enum | NO | `NONE`: No STP / `EXPIRE_TAKER`: expire taker order when STP triggers/ `EXPIRE_MAKER`: expire taker order when STP triggers/ `EXPIRE_BOTH`: expire both orders when STP triggers; default `NONE` |
| goodTillDate | number | NO | order cancel time for timeInForce `GTD`, mandatory when `timeInforce` set to `GTD`; order the timestamp only retains second-level precision, ms part will be ignored; The goodTillDate timestamp must be greater than the... |
| recvWindow | number | NO |  |

<details>
<summary>Output</summary>

```js
{
  "orderId": 0,
  "symbol": "",
  "status": "",
  "clientOrderId": "",
  "price": "",
  "origQty": "",
  "executedQty": "",
  "timeInForce": "",
  "type": "",
  "reduceOnly": false,
  "closePosition": false,
  "side": "",
  "stopPrice": "",
  "priceProtect": false,
  "origType": "",
  "updateTime": 0
}
```

</details>

#### futuresUpdateBatchOrders

Modify Multiple Orders. Calls `PUT /fapi/v1/batchOrders`.

```js
console.log(
  await client.futuresUpdateBatchOrders({
    batchOrders: [{ orderId: 12345, symbol: 'BTCUSDT', side: 'BUY', quantity: '0.01', price: '50000' }],
  }),
)
```

| Param | Type | Mandatory | Description |
| --- | --- | --- | --- |
| batchOrders | Array<ModifyMultipleOrdersBatchOrdersParameterInner> | YES | order list. Max 5 orders |
| recvWindow | number | NO |  |

<details>
<summary>Output</summary>

```js
[
  {
    "orderId": 28722598478,
    "symbol": "BTCUSDT",
    "status": "NEW",
    "clientOrderId": "VAYg2RWlGcUjlFTCizzxHG",
    "price": "37146.30",
    "origQty": "0.0100",
    "executedQty": "0.0000",
    "cumQty": "0.0000",
    "timeInForce": "GTC",
    "type": "LIMIT",
    "reduceOnly": false,
    "closePosition": false,
    "side": "BUY",
    "positionSide": "BOTH",
    "stopPrice": "0.00",
    "workingType": "CONTRACT_PRICE",
    "priceProtect": false,
    "origType": "LIMIT",
    "priceMatch": "NONE",
    "selfTradePreventionMode": "EXPIRE_MAKER",
    "goodTillDate": 0,
    "updateTime": 1796892947879
  }
]
```

</details>

#### futuresOrderAmendments

Get Order Modify History. Calls `GET /fapi/v1/orderAmendment`.

```js
console.log(
  await client.futuresOrderAmendments({
    symbol: 'BTCUSDT',
    orderId: 12345,
  }),
)
```

| Param | Type | Mandatory | Description |
| --- | --- | --- | --- |
| symbol | string | YES |  |
| orderId | number | NO |  |
| origClientOrderId | string | NO |  |
| startTime | number | NO | Timestamp in ms to get modification history from INCLUSIVE |
| endTime | number | NO | Timestamp in ms to get modification history until INCLUSIVE |
| limit | number | NO |  |
| recvWindow | number | NO |  |

<details>
<summary>Output</summary>

```js
[
  {
    "amendment": {
      "count": 1,
      "origQty": {
        "after": "0.0100",
        "before": "0.0100"
      },
      "price": {
        "after": "37146.30",
        "before": "38098.70"
      }
    },
    "amendmentId": 12249996,
    "clientOrderId": "VAYg2RWlGcUjlFTCizzxHG",
    "orderId": 28722598478,
    "pair": "BTCUSDT",
    "priceMatch": "NONE",
    "symbol": "BTCUSDT",
    "time": 1796892947889
  }
]
```

</details>

#### futuresCountdownCancelAll

Auto-Cancel All Open Orders. Calls `POST /fapi/v1/countdownCancelAll`.

```js
console.log(
  await client.futuresCountdownCancelAll({
    symbol: 'BTCUSDT',
    countdownTime: 10000,
  }),
)
```

| Param | Type | Mandatory | Description |
| --- | --- | --- | --- |
| symbol | string | YES |  |
| countdownTime | number | YES | Countdown in milliseconds. `1000` means 1 second; `0` disables countdown cancel-all. |
| recvWindow | number | NO |  |

<details>
<summary>Output</summary>

```js
{
  "symbol": "BTCUSDT",
  "countdownTime": "10000"
}
```

</details>

#### futuresOpenOrder

Query Current Open Order. Calls `GET /fapi/v1/openOrder`.

```js
console.log(
  await client.futuresOpenOrder({
    symbol: 'BTCUSDT',
    orderId: 12345,
  }),
)
```

| Param | Type | Mandatory | Description |
| --- | --- | --- | --- |
| symbol | string | YES |  |
| orderId | number | NO |  |
| origClientOrderId | string | NO |  |
| recvWindow | number | NO |  |

<details>
<summary>Output</summary>

```js
{
  "orderId": 28722596007,
  "symbol": "BTCUSDT",
  "status": "NEW",
  "clientOrderId": "rZ2ogWBspLuxf7tNhejGBy",
  "price": "38142.60",
  "avgPrice": "0",
  "origQty": "0.0100",
  "executedQty": "0",
  "cumQuote": "0.000000",
  "timeInForce": "GTC",
  "type": "LIMIT",
  "reduceOnly": false,
  "closePosition": false,
  "side": "BUY",
  "positionSide": "BOTH",
  "stopPrice": "0",
  "workingType": "CONTRACT_PRICE",
  "priceProtect": false,
  "origType": "LIMIT",
  "priceMatch": "NONE",
  "selfTradePreventionMode": "EXPIRE_MAKER",
  "goodTillDate": 0,
  "time": 1796892875073,
  "strategyType": "",
  "updateTime": 1796892875073
}
```

</details>

#### futuresForceOrders

User's Force Orders. Calls `GET /fapi/v1/forceOrders`.

```js
console.log(
  await client.futuresForceOrders({
    symbol: 'BTCUSDT',
  }),
)
```

| Param | Type | Mandatory | Description |
| --- | --- | --- | --- |
| symbol | string | NO |  |
| autoCloseType | enum | NO | "LIQUIDATION" for liquidation orders, "ADL" for ADL orders. |
| startTime | number | NO |  |
| endTime | number | NO |  |
| limit | number | NO |  |
| recvWindow | number | NO |  |

#### futuresAdlQuantile

Position ADL Quantile Estimation. Calls `GET /fapi/v1/adlQuantile`.

```js
console.log(
  await client.futuresAdlQuantile({
    symbol: 'BTCUSDT',
  }),
)
```

| Param | Type | Mandatory | Description |
| --- | --- | --- | --- |
| symbol | string | NO |  |
| recvWindow | number | NO |  |

#### futuresPositionRiskV3

Position Information V3. Calls `GET /fapi/v3/positionRisk`.

```js
console.log(
  await client.futuresPositionRiskV3({
    symbol: 'BTCUSDT',
  }),
)
```

| Param | Type | Mandatory | Description |
| --- | --- | --- | --- |
| symbol | string | NO |  |
| recvWindow | number | NO |  |

#### futuresAccountInfoV3

Account Information V3. Calls `GET /fapi/v3/account`.

```js
console.log(
  await client.futuresAccountInfoV3(),
)
```

| Param | Type | Mandatory | Description |
| --- | --- | --- | --- |
| recvWindow | number | NO |  |

<details>
<summary>Output</summary>

```js
{
  "totalInitialMargin": "7.64274069",
  "totalMaintMargin": "0.75180039",
  "totalWalletBalance": "4501.04956842",
  "totalUnrealizedProfit": "-4.79694355",
  "totalMarginBalance": "4496.25262487",
  "totalPositionInitialMargin": "7.64274069",
  "totalOpenOrderInitialMargin": "0.00000000",
  "totalCrossWalletBalance": "4501.04956842",
  "totalCrossUnPnl": "-4.79694355",
  "availableBalance": "4488.60988418",
  "maxWithdrawAmount": "4488.60988418",
  "assets": [
    {
      "asset": "FDUSD",
      "walletBalance": "0.00000000",
      "unrealizedProfit": "0.00000000",
      "marginBalance": "0.00000000",
      "maintMargin": "0.00000000",
      "initialMargin": "0.00000000",
      "positionInitialMargin": "0.00000000",
      "openOrderInitialMargin": "0.00000000",
      "crossWalletBalance": "0.00000000",
      "crossUnPnl": "0.00000000",
      "availableBalance": "0.00000000",
      "maxWithdrawAmount": "0.00000000",
      "updateTime": 0
    },
    {
      "asset": "U",
      "walletBalance": "0.00000000",
      "unrealizedProfit": "0.00000000",
      "marginBalance": "0.00000000",
      "maintMargin": "0.00000000",
      "initialMargin": "0.00000000",
      "positionInitialMargin": "0.00000000",
      "openOrderInitialMargin": "0.00000000",
      "crossWalletBalance": "0.00000000",
      "crossUnPnl": "0.00000000",
      "availableBalance": "0.00000000",
  // ...
```

</details>

#### futuresAccountBalanceV3

Futures Account Balance V3. Calls `GET /fapi/v3/balance`.

```js
console.log(
  await client.futuresAccountBalanceV3(),
)
```

| Param | Type | Mandatory | Description |
| --- | --- | --- | --- |
| recvWindow | number | NO |  |

<details>
<summary>Output</summary>

```js
[
  {
    "accountAlias": "uX",
    "asset": "FDUSD",
    "balance": "0.00000000",
    "crossWalletBalance": "0.00000000",
    "crossUnPnl": "0.00000000",
    "availableBalance": "0.00000000",
    "maxWithdrawAmount": "0.00000000",
    "marginAvailable": true,
    "updateTime": 0
  },
  {
    "accountAlias": "uX",
    "asset": "U",
    "balance": "0.00000000",
    "crossWalletBalance": "0.00000000",
    "crossUnPnl": "0.00000000",
    "availableBalance": "0.00000000",
    "maxWithdrawAmount": "0.00000000",
    "marginAvailable": true,
    "updateTime": 0
  }
]
```

</details>

#### futuresAccountConfig

Futures Account Configuration. Calls `GET /fapi/v1/accountConfig`.

```js
console.log(
  await client.futuresAccountConfig(),
)
```

| Param | Type | Mandatory | Description |
| --- | --- | --- | --- |
| recvWindow | number | NO |  |

<details>
<summary>Output</summary>

```js
{
  "feeTier": 0,
  "canTrade": true,
  "canDeposit": true,
  "canWithdraw": true,
  "dualSidePosition": false,
  "updateTime": 1796822354799,
  "multiAssetsMargin": false,
  "tradeGroupId": -1
}
```

</details>

#### futuresSymbolConfig

Symbol Configuration. Calls `GET /fapi/v1/symbolConfig`.

```js
console.log(
  await client.futuresSymbolConfig({
    symbol: 'BTCUSDT',
  }),
)
```

| Param | Type | Mandatory | Description |
| --- | --- | --- | --- |
| symbol | string | NO | Symbol |
| recvWindow | number | NO |  |

<details>
<summary>Output</summary>

```js
[
  {
    "symbol": "BTCUSDT",
    "marginType": "CROSSED",
    "isAutoAddMargin": false,
    "leverage": 20,
    "maxNotionalValue": "20000000"
  }
]
```

</details>

#### futuresApiTradingStatus

Futures Trading Quantitative Rules Indicators. Calls `GET /fapi/v1/apiTradingStatus`.

```js
console.log(
  await client.futuresApiTradingStatus(),
)
```

| Param | Type | Mandatory | Description |
| --- | --- | --- | --- |
| symbol | string | NO |  |
| recvWindow | number | NO |  |

<details>
<summary>Output</summary>

```js
{
  "indicators": {},
  "updateTime": 1796892781650
}
```

</details>

#### futuresOrderRateLimit

Query User Rate Limit. Calls `GET /fapi/v1/rateLimit/order`.

```js
console.log(
  await client.futuresOrderRateLimit(),
)
```

| Param | Type | Mandatory | Description |
| --- | --- | --- | --- |
| recvWindow | number | NO |  |

<details>
<summary>Output</summary>

```js
[
  {
    "rateLimitType": "ORDERS",
    "interval": "MINUTE",
    "intervalNum": 1,
    "limit": 1200
  },
  {
    "rateLimitType": "ORDERS",
    "interval": "SECOND",
    "intervalNum": 10,
    "limit": 300
  }
]
```

</details>

#### futuresGetFeeBurn

Get BNB Burn Status. Calls `GET /fapi/v1/feeBurn`.

```js
console.log(
  await client.futuresGetFeeBurn(),
)
```

| Param | Type | Mandatory | Description |
| --- | --- | --- | --- |
| recvWindow | number | NO |  |

<details>
<summary>Output</summary>

```js
{
  "feeBurn": true
}
```

</details>

#### futuresSetFeeBurn

Toggle BNB Burn On Futures Trade. Calls `POST /fapi/v1/feeBurn`.

```js
console.log(
  await client.futuresSetFeeBurn({
    feeBurn: 'true',
  }),
)
```

| Param | Type | Mandatory | Description |
| --- | --- | --- | --- |
| feeBurn | string | YES | "true": Fee Discount On; "false": Fee Discount Off |
| recvWindow | number | NO |  |

#### futuresPmAccountInfo

Classic Portfolio Margin Account Information. Calls `GET /fapi/v1/pmAccountInfo`.

```js
console.log(
  await client.futuresPmAccountInfo({
    asset: 'USDT',
  }),
)
```

| Param | Type | Mandatory | Description |
| --- | --- | --- | --- |
| asset | string | YES |  |
| recvWindow | number | NO |  |

#### futuresStockContract

Futures TradFi Perps Contract. Calls `POST /fapi/v1/stock/contract`.

```js
console.log(
  await client.futuresStockContract(),
)
```

| Param | Type | Mandatory | Description |
| --- | --- | --- | --- |
| recvWindow | number | NO |  |

#### futuresOrderHistoryDownloadId

Get Download Id For Futures Order History. Calls `GET /fapi/v1/order/asyn`.

```js
console.log(
  await client.futuresOrderHistoryDownloadId({
    startTime: 1796800000000,
    endTime: 1796886400000,
  }),
)
```

| Param | Type | Mandatory | Description |
| --- | --- | --- | --- |
| startTime | number | YES | Timestamp in ms |
| endTime | number | YES | Timestamp in ms |
| recvWindow | number | NO |  |

#### futuresOrderHistoryDownloadLink

Get Futures Order History Download Link by Id. Calls `GET /fapi/v1/order/asyn/id`.

```js
console.log(
  await client.futuresOrderHistoryDownloadLink({
    downloadId: '545923594199212032',
  }),
)
```

| Param | Type | Mandatory | Description |
| --- | --- | --- | --- |
| downloadId | string | YES | get by download id api |
| recvWindow | number | NO |  |

#### futuresTradeHistoryDownloadId

Get Download Id For Futures Trade History. Calls `GET /fapi/v1/trade/asyn`.

```js
console.log(
  await client.futuresTradeHistoryDownloadId({
    startTime: 1796800000000,
    endTime: 1796886400000,
  }),
)
```

| Param | Type | Mandatory | Description |
| --- | --- | --- | --- |
| startTime | number | YES | Timestamp in ms |
| endTime | number | YES | Timestamp in ms |
| recvWindow | number | NO |  |

#### futuresTradeHistoryDownloadLink

Get Futures Trade Download Link by Id. Calls `GET /fapi/v1/trade/asyn/id`.

```js
console.log(
  await client.futuresTradeHistoryDownloadLink({
    downloadId: '545923594199212032',
  }),
)
```

| Param | Type | Mandatory | Description |
| --- | --- | --- | --- |
| downloadId | string | YES | get by download id api |
| recvWindow | number | NO |  |

#### futuresIncomeHistoryDownloadId

Get Download Id For Futures Transaction History. Calls `GET /fapi/v1/income/asyn`.

```js
console.log(
  await client.futuresIncomeHistoryDownloadId({
    startTime: 1796800000000,
    endTime: 1796886400000,
  }),
)
```

| Param | Type | Mandatory | Description |
| --- | --- | --- | --- |
| startTime | number | YES | Timestamp in ms |
| endTime | number | YES | Timestamp in ms |
| recvWindow | number | NO |  |

#### futuresIncomeHistoryDownloadLink

Get Futures Transaction History Download Link by Id. Calls `GET /fapi/v1/income/asyn/id`.

```js
console.log(
  await client.futuresIncomeHistoryDownloadLink({
    downloadId: '545923594199212032',
  }),
)
```

| Param | Type | Mandatory | Description |
| --- | --- | --- | --- |
| downloadId | string | YES | get by download id api |
| recvWindow | number | NO |  |

#### futuresConvertGetQuote

Send Quote Request. Calls `POST /fapi/v1/convert/getQuote`.

```js
console.log(
  await client.futuresConvertGetQuote({
    fromAsset: 'USDT',
    toAsset: 'BTC',
    fromAmount: '100',
  }),
)
```

| Param | Type | Mandatory | Description |
| --- | --- | --- | --- |
| fromAsset | string | YES |  |
| toAsset | string | YES |  |
| fromAmount | number | NO | When specified, it is the amount you will be debited after the conversion |
| toAmount | number | NO | When specified, it is the amount you will be credited after the conversion |
| validTime | string | NO | 10s, default 10s |
| recvWindow | number | NO |  |

#### futuresConvertAcceptQuote

Accept the offered quote. Calls `POST /fapi/v1/convert/acceptQuote`.

```js
console.log(
  await client.futuresConvertAcceptQuote({
    quoteId: '12415572564',
  }),
)
```

| Param | Type | Mandatory | Description |
| --- | --- | --- | --- |
| quoteId | string | YES |  |
| recvWindow | number | NO |  |

#### futuresConvertOrderStatus

Order status. Calls `GET /fapi/v1/convert/orderStatus`.

```js
console.log(
  await client.futuresConvertOrderStatus({
    orderId: '933256278426274426',
  }),
)
```

| Param | Type | Mandatory | Description |
| --- | --- | --- | --- |
| orderId | string | NO | Either orderId or quoteId is required |
| quoteId | string | NO | Either orderId or quoteId is required |

### Delivery Authenticated REST endpoints

#### deliveryGetOrder

Check an order's status.

- These orders will not be found
  - order status is CANCELED or EXPIRED, <b>AND</b>
  - order has NO filled trade, <b>AND</b>
  - created time + 7 days < current time


| Name              | Type   | Mandatory | Description      |
| ----------------- | ------ | --------  | ---------------- |
| symbol            | STRING | YES       |                  |
| orderId           | LONG   | NO        |                  |
| origClientOrderId | STRING | NO        |                  |
| recvWindow        | LONG   | NO        |                  |


Either <b>orderId</b> or <b>origClientOrderId</b> must be sent.

```js
console.log(
  await client.deliveryGetOrder({
    symbol: 'BTCUSD_200925',
    orderId: 1917641,
  })
)
```

<details>
<summary>Output</summary>

```js
{
    "avgPrice": "0.0",
    "clientOrderId": "abc",
    "cumBase": "0",
    "executedQty": "0",
    "orderId": 1917641,
    "origQty": "0.40",
    "origType": "TRAILING_STOP_MARKET",
    "price": "0",
    "reduceOnly": false,
    "side": "BUY",
    "status": "NEW",
    "stopPrice": "9300",                // please ignore when order type is TRAILING_STOP_MARKET
    "closePosition": false,             // if Close-All
    "symbol": "BTCUSD_200925",
    "pair": "BTCUSD",
    "time": 1579276756075,              // order time
    "timeInForce": "GTC",
    "type": "TRAILING_STOP_MARKET",
    "activatePrice": "9020",            // activation price, only return with TRAILING_STOP_MARKET order
    "priceRate": "0.3",                 // callback rate, only return with TRAILING_STOP_MARKET order
    "updateTime": 1579276756075,        // update time
    "workingType": "CONTRACT_PRICE",
    "priceProtect": false               // if conditional order trigger is protected
}
```
</details>

#### deliveryAllOrders

Get all account orders; active, canceled, or filled.

- These orders will not be found
  - order status is CANCELED or EXPIRED, <b>AND</b>
  - order has NO filled trade, <b>AND</b>
  - created time + 7 days < current time

| Name              | Type   | Mandatory | Description            |
| ----------------- | ------ | --------  | ---------------------- |
| symbol            | STRING | YES       | The pair name          |
| orderId           | LONG   | NO        |                        |
| startTime         | LONG   | NO        |                        |
| endTime           | LONG   | NO        |                        |
| limit             | INT    | NO        | Default 500; max 1000. |
| recvWindow        | LONG   | NO        |                        |

If <b>orderId</b> is set, it will get orders >= that <b>orderId</b>. Otherwise most recent orders are returned.

```js
console.log(
  await client.deliveryAllOrders({ symbol: 'BTCUSD_200925' })
)
```

<details>
<summary>Output</summary>

```js
[
  {
    "avgPrice": "0.0",
    "clientOrderId": "abc",
    "cumBase": "0",
    "executedQty": "0",
    "orderId": 1917641,
    "origQty": "0.40",
    "origType": "TRAILING_STOP_MARKET",
    "price": "0",
    "reduceOnly": false,
    "side": "BUY",
    "positionSide": "SHORT",
    "status": "NEW",
    "stopPrice": "9300",                // please ignore when order type is TRAILING_STOP_MARKET
    "closePosition": false,             // if Close-All
    "symbol": "BTCUSD_200925",
    "pair": "BTCUSD",
    "time": 1579276756075,              // order time
    "timeInForce": "GTC",
    "type": "TRAILING_STOP_MARKET",
    "activatePrice": "9020",            // activation price, only return with TRAILING_STOP_MARKET order
    "priceRate": "0.3",                 // callback rate, only return with TRAILING_STOP_MARKET order
    "updateTime": 1579276756075,        // update time
    "workingType": "CONTRACT_PRICE",
    "priceProtect": false               // if conditional order trigger is protected
  }
  ...
]
```
</details>

#### deliveryBatchOrders

Place multiple orders

| Name                  | Type   | Mandatory | Description                                                                               |
|-----------------------|--------|-----------|-------------------------------------------------------------------------------------------|
| batchOrders           | LIST   | YES       | order list. Max 5 orders                                                                             |



#### deliveryCancelBatchOrders

Cancel multiple orders

| Name                  | Type   | Mandatory | Description                                                                               |
|-----------------------|--------|-----------|-------------------------------------------------------------------------------------------|
| symbol                | STRING | YES       | The pair name                                                                             |
| orderIdList           | STRING | NO        | max length 10<br/>e.g. `'[1234567,2345678]'`                                                |
| origClientOrderIdList | STRING | NO        | max length 10<br/> e.g. `'["my_id_1","my_id_2"]'`, encode the double quotes. No space after comma. |


#### deliveryLeverage

Change user's initial leverage of specific symbol market.


| Name              | Type   | Mandatory | Description                                |
| ----------------- | ------ | --------  | ------------------------------------------ |
| symbol            | STRING | YES       | The pair name                              |
| leverage          | INT    | YES       | target initial leverage: int from 1 to 125 |
| recvWindow        | LONG   | NO        |                                            |

```js
console.log(
  await client.deliveryLeverage({
    symbol: 'BTCUSD_200925',
    leverage: 21,
  })
)
```

<details>
<summary>Output</summary>

```js
{
    "leverage": 21,
    "maxQty": "1000",  // maximum quantity of base asset
    "symbol": "BTCUSD_200925"
}
```
</details>

#### deliveryMarginType

Change margin type.

| Name              | Type   | Mandatory | Description       |
| ----------------- | ------ | --------  | ----------------- |
| symbol            | STRING | YES       | The pair name     |
| marginType        | ENUM   | YES       | ISOLATED, CROSSED |
| recvWindow        | LONG   | NO        |                   |

```js
console.log(
  await client.futuresMarginType({
    symbol: 'BTCUSD_200925',
    marginType: 'ISOLATED',
  })
)
```

<details>
<summary>Output</summary>

```js
{
    "code": 200,
    "msg": "success"
}
```
</details>

#### deliveryPositionMargin

Modify isolated position margin.

| Name              | Type    | Mandatory | Description                                       |
| ----------------- | ------- | --------  | ------------------------------------------------- |
| symbol            | STRING  | YES       | The pair name                                     |
| positionSide      | ENUM    | NO        | Default BOTH for One-way Mode; <br>LONG or SHORT for Hedge Mode. <br>It must be sent with Hedge Mode. |
| amount            | DECIMAL | YES       |                                                   |
| type              | INT     | YES       | 1: Add position margin，2: Reduce position margin |
| recvWindow        | LONG    | NO        |                                                   |

Only for isolated symbol.

```js
console.log(
  await client.deliveryPositionMargin({
    symbol: 'BTCUSD_200925',
    amount: 100,
    type: 1,
  })
)
```

<details>
<summary>Output</summary>

```js
{
    "amount": 100.0,
    "code": 200,
    "msg": "Successfully modify position margin.",
    "type": 1
}
```
</details>

#### deliveryMarginHistory

Get position margin change history.

| Name              | Type   | Mandatory | Description                                       |
| ----------------- | ------ | --------  | ------------------------------------------------- |
| symbol            | STRING | YES       | The pair name                                     |
| type              | INT    | NO        | 1: Add position margin，2: Reduce position margin |
| startTime         | LONG   | NO        |                                                   |
| endTime           | LONG   | NO        |                                                   |
| limit             | INT    | NO        | Default 50;                                      |
| recvWindow        | LONG   | NO        |                                                   |

```js
console.log(
  await client.deliveryMarginHistory({
    symbol: 'BTCUSD_200925',
    type: 1,
    startTime: 1578047897180,
    limit: 10,
  })
)
```

<details>
<summary>Output</summary>

```js
[
    {
        "amount": "23.36332311",
        "asset": "BTC",
        "symbol": "BTCUSD_200925",
        "time": 1578047897183,
        "type": 1,
        "positionSide": "BOTH"
    },
    {
        "amount": "100",
        "asset": "BTC",
        "symbol": "BTCUSD_200925",
        "time": 1578047900425,
        "type": 1,
        "positionSide": "LONG"
    }
    ...
]
```
</details>

#### deliveryIncome

Get income history.

| Name              | Type   | Mandatory | Description                                       |
| ----------------- | ------ | --------  | ------------------------------------------------- |
| symbol            | STRING | NO        | The pair name                                     |
| incomeType        | STRING | NO        | "TRANSFER"，"WELCOME_BONUS", "REALIZED_PNL"，<br>"FUNDING_FEE", "COMMISSION", and "INSURANCE_CLEAR" |
| startTime         | LONG   | NO        | Timestamp in ms to get funding from INCLUSIVE.    |
| endTime           | LONG   | NO        | Timestamp in ms to get funding until INCLUSIVE.   |
| limit             | INT    | NO        | Default 100; max 1000                             |
| recvWindow        | LONG   | NO        |                                                   |

- If `incomeType` is not sent, all kinds of flow will be returned
- `trandId` is unique in the same incomeType for a user
- The interval between `startTime` and `endTime` can not exceed 200 days:
    - If `startTime` and `endTime` are not sent, the last 200 days will be returned

```js
console.log(
  await client.deliveryIncome({
    symbol: 'BTCUSD_200925',
    startTime: 1570608000000,
    limit: 700,
  })
)
```

<details>
<summary>Output</summary>

```js
[
    {
        "symbol": "",               // trade symbol, if existing
        "incomeType": "TRANSFER",   // income type
        "income": "-0.37500000",    // income amount
        "asset": "BTC",             // income asset
        "info":"WITHDRAW",          // extra information
        "time": 1570608000000,
        "tranId":"9689322392",      // transaction id
        "tradeId":""                // trade id, if existing
    },
    {
        "symbol": "BTCUSD_200925",
        "incomeType": "COMMISSION",
        "income": "-0.01000000",
        "asset": "BTC",
        "info":"",
        "time": 1570636800000,
        "tranId":"9689322392",
        "tradeId":"2059192"
    }
]
```
</details>

#### deliveryAccountBalance

Get delivery account balance

```js
console.log(await client.deliveryAccountBalance());
```

<details>
<summary>Output</summary>

```js
[
  {
    "accountAlias": "SgsR",    // unique account code
    "asset": "BTC",
    "balance": "0.00250000",
    "withdrawAvailable": "0.00250000",
    "crossWalletBalance": "0.00241969",
    "crossUnPnl": "0.00000000",
    "availableBalance": "0.00241969",
    "updateTime": 1592468353979
  }
  ...
]
```

</details>

#### deliveryUserTrades

Get trades for a specific account and symbol.

```js
console.log(
  await client.deliveryUserTrades({
    symbol: 'BTCUSD_200626',
  }),
)
```

| Param      | Type   | Mandatory | Description                                              |
| ---------- | ------ | --------- | -------------------------------------------------------- |
| symbol     | STRING | NO        |                                                          |
| pair       | STRING | NO        |                                                          |
| startTime  | LONG   | NO        |                                                          |
| endTime    | LONG   | NO        |                                                          |
| limit      | INT    | NO        | Default 50; max 1000.                                    |
| fromId     | LONG   | NO        | Trade id to fetch from. Default gets most recent trades. |
| recvWindow | LONG   | NO        |                                                          |

- Either symbol or pair must be sent
- Symbol and pair cannot be sent together
- Pair and fromId cannot be sent together
- If a pair is sent,tickers for all symbols of the pair will be returned
- The parameter `fromId` cannot be sent with `startTime` or `endTime`

<details>
<summary>Output</summary>

```js
[
  {
    'symbol': 'BTCUSD_200626',
    'id': 6,
    'orderId': 28,
    'pair': 'BTCUSD',
    'side': 'SELL',
    'price': '8800',
    'qty': '1',
    'realizedPnl': '0',
    'marginAsset': 'BTC',
    'baseQty': '0.01136364',
    'commission': '0.00000454',
    'commissionAsset': 'BTC',
    'time': 1590743483586,
    'positionSide': 'BOTH',
    'buyer': false,
    'maker': false
  }
    ...
]

```

</details>

#### deliveryLeverageBracket

Get the pair's default notional bracket list.

```js
console.log(
  await client.deliveryLeverageBracket({
    pair: 'BTCUSD', // Optional
  }),
)
```

| Param      | Type   | Mandatory | Description                                               |
| ---------- | ------ | --------- | ----------------------------------------------------------|
| symbol     | STRING | NO        | Use if you are only interested in brackets for one symbol |
| recvWindow | LONG   | NO        |                                                           |

<details>
<summary>Output</summary>

```js
[
    {
        "pair": "BTCUSD",
        "brackets": [
            {
                "bracket": 1,   // bracket level
                "initialLeverage": 125,  // the maximum leverage
                "qtyCap": 50,  // upper edge of base asset quantity
                "qtylFloor": 0,  // lower edge of base asset quantity
                "maintMarginRatio": 0.004 // maintenance margin rate
                "cum": 0.0  // Auxiliary number for quick calculation
            },
        ]
    }
]
```
</details>

#### deliveryUpdateOrder

Modify Order. Calls `PUT /dapi/v1/order`.

```js
console.log(
  await client.deliveryUpdateOrder({
    symbol: 'BTCUSD_PERP',
    side: 'BUY',
    orderId: 12345,
    quantity: 1,
    price: '50000',
  }),
)
```

| Param | Type | Mandatory | Description |
| --- | --- | --- | --- |
| symbol | string | YES | Symbol |
| side | enum | YES |  |
| orderId | number | NO | Order ID |
| origClientOrderId | string | NO | Client order ID |
| quantity | number | NO | Order quantity, cannot be sent with `closePosition=true`. **After CM migration, this parameter becomes mandatory** (must be sent together with `price`). |
| price | number | NO | Order price. **After CM migration, this parameter becomes mandatory** (must be sent together with `quantity`). |
| priceMatch | enum | NO | only avaliable for `LIMIT`/`STOP`/`TAKE_PROFIT` order; Can't be passed together with `price` |
| modifyId | number | NO | User-defined modification identifier, returned as-is in the response. Optional; not validated for uniqueness. |
| recvWindow | number | NO |  |

<details>
<summary>Output</summary>

```js
{
  "orderId": 4734316500,
  "symbol": "BTCUSD_PERP",
  "status": "NEW",
  "clientOrderId": "x-cvBPrNm97c392dd01f8046c9ab8908",
  "price": "37588.8",
  "origQty": "1",
  "executedQty": "0",
  "cumQty": "0",
  "timeInForce": "GTC",
  "type": "LIMIT",
  "reduceOnly": false,
  "closePosition": false,
  "side": "BUY",
  "positionSide": "BOTH",
  "stopPrice": "0.0",
  "workingType": "CONTRACT_PRICE",
  "priceProtect": false,
  "origType": "LIMIT",
  "priceMatch": "NONE",
  "selfTradePreventionMode": "EXPIRE_MAKER",
  "goodTillDate": 0,
  "pair": "BTCUSD",
  "updateTime": 1796892881634
}
```

</details>

#### deliveryUpdateBatchOrders

Modify Multiple Orders. Calls `PUT /dapi/v1/batchOrders`.

```js
console.log(
  await client.deliveryUpdateBatchOrders({
    batchOrders: [{ orderId: 12345, symbol: 'BTCUSD_PERP', side: 'BUY', quantity: 1, price: '50000' }],
  }),
)
```

| Param | Type | Mandatory | Description |
| --- | --- | --- | --- |
| batchOrders | Array<ModifyMultipleOrdersBatchOrdersParameterInner> | YES | order list. Max 5 orders |
| recvWindow | number | NO |  |

<details>
<summary>Output</summary>

```js
[
  {
    "orderId": 4734320753,
    "symbol": "BTCUSD_PERP",
    "status": "NEW",
    "clientOrderId": "Pz2qTQ4sDOTsn4zbSWCZfC",
    "price": "37072.6",
    "origQty": "1",
    "executedQty": "0",
    "cumQty": "0",
    "timeInForce": "GTC",
    "type": "LIMIT",
    "reduceOnly": false,
    "closePosition": false,
    "side": "BUY",
    "positionSide": "BOTH",
    "stopPrice": "0.0",
    "workingType": "CONTRACT_PRICE",
    "priceProtect": false,
    "origType": "LIMIT",
    "priceMatch": "NONE",
    "selfTradePreventionMode": "EXPIRE_MAKER",
    "goodTillDate": 0,
    "pair": "BTCUSD",
    "updateTime": 1796892952905
  }
]
```

</details>

#### deliveryOrderAmendments

Get Order Modify History. Calls `GET /dapi/v1/orderAmendment`.

```js
console.log(
  await client.deliveryOrderAmendments({
    symbol: 'BTCUSD_PERP',
    orderId: 12345,
  }),
)
```

| Param | Type | Mandatory | Description |
| --- | --- | --- | --- |
| symbol | string | YES | Symbol |
| orderId | number | NO | Order ID |
| origClientOrderId | string | NO | Client order ID |
| startTime | number | NO | Timestamp in ms to get modification history from INCLUSIVE |
| endTime | number | NO | Timestamp in ms to get modification history until INCLUSIVE |
| limit | number | NO | Maximum number of records to return. |
| recvWindow | number | NO |  |

<details>
<summary>Output</summary>

```js
[
  {
    "amendment": {
      "count": 1,
      "origQty": {
        "after": "1",
        "before": "1"
      },
      "price": {
        "after": "37588.8",
        "before": "38064.6"
      }
    },
    "amendmentId": 108,
    "clientOrderId": "x-cvBPrNm97c392dd01f8046c9ab8908",
    "orderId": 4734316500,
    "pair": "BTCUSD",
    "priceMatch": "NONE",
    "symbol": "BTCUSD_PERP",
    "time": 1796892881645
  }
]
```

</details>

#### deliveryCountdownCancelAll

Auto-Cancel All Open Orders. Calls `POST /dapi/v1/countdownCancelAll`.

```js
console.log(
  await client.deliveryCountdownCancelAll({
    symbol: 'BTCUSD_PERP',
    countdownTime: 10000,
  }),
)
```

| Param | Type | Mandatory | Description |
| --- | --- | --- | --- |
| symbol | string | YES |  |
| countdownTime | number | YES | countdown time, 1000 for 1 second. 0 to cancel the timer |
| recvWindow | number | NO |  |

<details>
<summary>Output</summary>

```js
{
  "symbol": "BTCUSD_PERP",
  "countdownTime": "10000"
}
```

</details>

#### deliveryOpenOrder

Query Current Open Order. Calls `GET /dapi/v1/openOrder`.

```js
console.log(
  await client.deliveryOpenOrder({
    symbol: 'BTCUSD_PERP',
    orderId: 12345,
  }),
)
```

| Param | Type | Mandatory | Description |
| --- | --- | --- | --- |
| symbol | string | YES | Symbol |
| orderId | number | NO | Order ID |
| origClientOrderId | string | NO | Client order ID |
| recvWindow | number | NO |  |

<details>
<summary>Output</summary>

```js
{
  "orderId": 4734316500,
  "symbol": "BTCUSD_PERP",
  "status": "NEW",
  "clientOrderId": "x-cvBPrNm97c392dd01f8046c9ab8908",
  "price": "37588.8",
  "avgPrice": "0",
  "origQty": "1",
  "executedQty": "0",
  "timeInForce": "GTC",
  "type": "LIMIT",
  "reduceOnly": false,
  "closePosition": false,
  "side": "BUY",
  "positionSide": "BOTH",
  "stopPrice": "0",
  "workingType": "CONTRACT_PRICE",
  "priceProtect": false,
  "origType": "LIMIT",
  "priceMatch": "NONE",
  "selfTradePreventionMode": "EXPIRE_MAKER",
  "goodTillDate": 0,
  "pair": "BTCUSD",
  "cumBase": "0.00000000",
  "time": 1796892881238,
  "strategyType": "",
  "updateTime": 1796892881634
}
```

</details>

#### deliveryForceOrders

User's Force Orders. Calls `GET /dapi/v1/forceOrders`.

```js
console.log(
  await client.deliveryForceOrders({
    symbol: 'BTCUSD_PERP',
  }),
)
```

| Param | Type | Mandatory | Description |
| --- | --- | --- | --- |
| symbol | string | NO |  |
| autoCloseType | enum | NO |  |
| startTime | number | NO |  |
| endTime | number | NO |  |
| limit | number | NO | Maximum number of records to return. |
| recvWindow | number | NO |  |

#### deliveryAdlQuantile

Position ADL Quantile Estimation. Calls `GET /dapi/v1/adlQuantile`.

```js
console.log(
  await client.deliveryAdlQuantile({
    symbol: 'BTCUSD_PERP',
  }),
)
```

| Param | Type | Mandatory | Description |
| --- | --- | --- | --- |
| symbol | string | NO |  |
| recvWindow | number | NO |  |

#### deliveryCreateAlgoOrder

New Algo Order. Calls `POST /dapi/v1/algoOrder`.

```js
console.log(
  await client.deliveryCreateAlgoOrder({
    symbol: 'BTCUSD_PERP',
    side: 'SELL',
    type: 'STOP_MARKET',
    quantity: 1,
    triggerPrice: '50000',
  }),
)
```

| Param | Type | Mandatory | Description |
| --- | --- | --- | --- |
| algoType | enum | NO | Defaults to `CONDITIONAL` |
| symbol | string | YES |  |
| side | enum | YES |  |
| type | enum | YES |  |
| positionSide | string | NO | Default `BOTH` for One-way Mode ; `LONG` or `SHORT` for Hedge Mode. It must be sent in Hedge Mode. |
| timeInForce | enum | NO |  |
| quantity | number | NO | quantity measured by contract number, Cannot be sent with `closePosition`=`true`(Close-All) |
| price | number | NO |  |
| triggerPrice | number | NO | Trigger price |
| workingType | enum | NO |  |
| priceMatch | enum | NO | only available for `LIMIT`/`STOP`/`TAKE_PROFIT` order; Can't be passed together with `price` |
| closePosition | enum | NO | Close-All，used with `STOP_MARKET` or `TAKE_PROFIT_MARKET`. |
| priceProtect | enum | NO | Used with `STOP_MARKET` or `TAKE_PROFIT_MARKET` order. when price reaches the triggerPrice ，the difference rate between "MARK_PRICE" and "CONTRACT_PRICE" cannot be larger than the Price Protection Threshold of the sym... |
| reduceOnly | enum | NO | Cannot be sent in Hedge Mode; cannot be sent with `closePosition`=`true` |
| activatePrice | number | NO | Used with `TRAILING_STOP_MARKET` orders, default as the latest price(supporting different `workingType`) |
| callbackRate | number | NO | Used with `TRAILING_STOP_MARKET` orders |
| clientAlgoId | string | NO | A unique id among open orders. Automatically generated if not sent. Can only be string following the rule: `^[\.A-Z\:/a-z0-9_-]{1,36}$` |
| newOrderRespType | enum | NO |  |
| selfTradePreventionMode | enum | NO | `EXPIRE_TAKER`: expire taker order when STP triggers / `EXPIRE_MAKER`: expire maker order when STP triggers/ `EXPIRE_BOTH`: expire both orders when STP triggers; default `NONE` |
| recvWindow | number | NO |  |

<details>
<summary>Output</summary>

```js
{
  "algoId": "1000000322599154",
  "clientAlgoId": "x-cvBPrNm98b4d620eab004490b1c05d",
  "algoType": "CONDITIONAL",
  "orderType": "STOP_MARKET",
  "symbol": "BTCUSD_PERP",
  "side": "SELL",
  "positionSide": "BOTH",
  "timeInForce": "GTC",
  "quantity": "1",
  "algoStatus": "NEW",
  "triggerPrice": "33270.3",
  "price": "0.0",
  "icebergQuantity": null,
  "selfTradePreventionMode": "EXPIRE_MAKER",
  "workingType": "CONTRACT_PRICE",
  "priceMatch": "NONE",
  "closePosition": false,
  "priceProtect": false,
  "reduceOnly": false,
  "createTime": 1796892954248,
  "updateTime": 1796892954250,
  "triggerTime": 0,
  "goodTillDate": 0
}
```

</details>

#### deliveryCancelAlgoOrder

Cancel Algo Order. Calls `DELETE /dapi/v1/algoOrder`.

```js
console.log(
  await client.deliveryCancelAlgoOrder({
    algoId: 12345,
  }),
)
```

| Param | Type | Mandatory | Description |
| --- | --- | --- | --- |
| algoId | number | NO |  |
| clientAlgoId | string | NO |  |
| recvWindow | number | NO |  |

<details>
<summary>Output</summary>

```js
{
  "algoId": "1000000322599154",
  "clientAlgoId": "x-cvBPrNm98b4d620eab004490b1c05d",
  "code": "200",
  "msg": "success"
}
```

</details>

#### deliveryCancelAllAlgoOpenOrders

Cancel All Algo Open Orders. Calls `DELETE /dapi/v1/algoOpenOrders`.

```js
console.log(
  await client.deliveryCancelAllAlgoOpenOrders({
    symbol: 'BTCUSD_PERP',
  }),
)
```

| Param | Type | Mandatory | Description |
| --- | --- | --- | --- |
| symbol | string | YES |  |
| recvWindow | number | NO |  |

<details>
<summary>Output</summary>

```js
{
  "code": 200,
  "msg": "The operation of cancel all open order is done."
}
```

</details>

#### deliveryGetAlgoOrder

Query Algo Order. Calls `GET /dapi/v1/algoOrder`.

```js
console.log(
  await client.deliveryGetAlgoOrder({
    algoId: 12345,
  }),
)
```

| Param | Type | Mandatory | Description |
| --- | --- | --- | --- |
| algoId | number | NO | Order ID |
| clientAlgoId | string | NO | Client order ID |
| recvWindow | number | NO |  |

<details>
<summary>Output</summary>

```js
{
  "algoId": "1000000322599154",
  "clientAlgoId": "x-cvBPrNm98b4d620eab004490b1c05d",
  "algoType": "CONDITIONAL",
  "orderType": "STOP_MARKET",
  "symbol": "BTCUSD_PERP",
  "side": "SELL",
  "positionSide": "BOTH",
  "timeInForce": "GTC",
  "quantity": "1",
  "algoStatus": "NEW",
  "actualOrderId": "",
  "actualPrice": "0.0",
  "triggerPrice": "33270.3",
  "price": "0.0",
  "icebergQuantity": null,
  "tpOrderType": "",
  "selfTradePreventionMode": "EXPIRE_MAKER",
  "workingType": "CONTRACT_PRICE",
  "priceMatch": "NONE",
  "closePosition": false,
  "priceProtect": false,
  "reduceOnly": false,
  "createTime": 1796892954248,
  "updateTime": 1796892954250,
  "triggerTime": 0,
  "goodTillDate": 0,
  "isActivated": false
}
```

</details>

#### deliveryGetOpenAlgoOrders

Current All Algo Open Orders. Calls `GET /dapi/v1/openAlgoOrders`.

```js
console.log(
  await client.deliveryGetOpenAlgoOrders({
    symbol: 'BTCUSD_PERP',
  }),
)
```

| Param | Type | Mandatory | Description |
| --- | --- | --- | --- |
| algoType | string | NO |  |
| symbol | string | NO |  |
| algoId | number | NO |  |
| recvWindow | number | NO |  |

<details>
<summary>Output</summary>

```js
[
  {
    "algoId": "1000000322598205",
    "clientAlgoId": "x-cvBPrNm96788b4672cbb4c5db0bfa5",
    "algoType": "CONDITIONAL",
    "orderType": "STOP_MARKET",
    "symbol": "BTCUSD_PERP",
    "side": "SELL",
    "positionSide": "BOTH",
    "timeInForce": "GTC",
    "quantity": "1.0",
    "algoStatus": "NEW",
    "actualOrderId": "",
    "actualQty": "0.0",
    "triggerPrice": "33306.5",
    "price": "0.0",
    "icebergQuantity": null,
    "selfTradePreventionMode": "EXPIRE_MAKER",
    "workingType": "CONTRACT_PRICE",
    "priceMatch": "NONE",
    "closePosition": false,
    "priceProtect": false,
    "reduceOnly": false,
    "createTime": 1796892884344,
    "updateTime": 1796892884344,
    "triggerTime": 0,
    "goodTillDate": 0,
    "isActivated": false
  }
]
```

</details>

#### deliveryGetAllAlgoOrders

Query All Algo Orders. Calls `GET /dapi/v1/allAlgoOrders`.

```js
console.log(
  await client.deliveryGetAllAlgoOrders({
    symbol: 'BTCUSD_PERP',
  }),
)
```

| Param | Type | Mandatory | Description |
| --- | --- | --- | --- |
| symbol | string | YES | Symbol |
| algoId | number | NO |  |
| startTime | number | NO |  |
| endTime | number | NO |  |
| limit | number | NO |  |
| recvWindow | number | NO |  |

<details>
<summary>Output</summary>

```js
[
  {
    "algoId": "1000000322563437",
    "clientAlgoId": "x-cvBPrNm97fae01b108eaa032ed1ad",
    "algoType": "CONDITIONAL",
    "orderType": "STOP_MARKET",
    "symbol": "BTCUSD_PERP",
    "side": "BUY",
    "positionSide": "BOTH",
    "timeInForce": "GTC",
    "quantity": "1",
    "algoStatus": "CANCELED",
    "actualOrderId": "",
    "actualPrice": "0.0",
    "triggerPrice": "62936.6",
    "price": "0.0",
    "icebergQuantity": null,
    "tpOrderType": "",
    "selfTradePreventionMode": "EXPIRE_MAKER",
    "workingType": "CONTRACT_PRICE",
    "priceMatch": "NONE",
    "closePosition": false,
    "priceProtect": false,
    "reduceOnly": false,
    "createTime": 1796890131535,
    "updateTime": 1796890132785,
    "triggerTime": 0,
    "goodTillDate": 0,
    "isActivated": false
  },
  {
    "algoId": "1000000322563146",
    "clientAlgoId": "x-cvBPrNm9798cd0604e20710e9d00ef",
    "algoType": "CONDITIONAL",
    "orderType": "STOP_MARKET",
    "symbol": "BTCUSD_PERP",
    "side": "BUY",
    "positionSide": "BOTH",
    "timeInForce": "GTC",
    "quantity": "1",
  // ...
```

</details>

#### deliveryLeverageBracketV2

Notional Bracket for Symbol. Calls `GET /dapi/v2/leverageBracket`.

```js
console.log(
  await client.deliveryLeverageBracketV2({
    symbol: 'BTCUSD_PERP',
  }),
)
```

| Param | Type | Mandatory | Description |
| --- | --- | --- | --- |
| symbol | string | NO |  |
| recvWindow | number | NO |  |

<details>
<summary>Output</summary>

```js
[
  {
    "symbol": "BTCUSD_PERP",
    "brackets": [
      {
        "bracket": 1,
        "initialLeverage": 125,
        "qtyCap": 5,
        "qtyFloor": 0,
        "maintMarginRatio": 0.004,
        "cum": 0
      },
      {
        "bracket": 2,
        "initialLeverage": 100,
        "qtyCap": 10,
        "qtyFloor": 5,
        "maintMarginRatio": 0.005,
        "cum": 0.005
      },
      {
        "bracket": 3,
        "initialLeverage": 50,
        "qtyCap": 20,
        "qtyFloor": 10,
        "maintMarginRatio": 0.01,
        "cum": 0.055
      },
      {
        "bracket": 4,
        "initialLeverage": 20,
        "qtyCap": 50,
        "qtyFloor": 20,
        "maintMarginRatio": 0.025,
        "cum": 0.355
      },
      {
        "bracket": 5,
        "initialLeverage": 10,
        "qtyCap": 100,
  // ...
```

</details>

#### deliveryCommissionRate

User Commission Rate. Calls `GET /dapi/v1/commissionRate`.

```js
console.log(
  await client.deliveryCommissionRate({
    symbol: 'BTCUSD_PERP',
  }),
)
```

| Param | Type | Mandatory | Description |
| --- | --- | --- | --- |
| symbol | string | YES | Symbol |
| recvWindow | number | NO |  |

<details>
<summary>Output</summary>

```js
{
  "symbol": "BTCUSD_PERP",
  "makerCommissionRate": "0.000200",
  "takerCommissionRate": "0.000400",
  "rpiCommissionRate": "0"
}
```

</details>

#### deliveryOrderHistoryDownloadId

Get Download Id For Futures Order History. Calls `GET /dapi/v1/order/asyn`.

```js
console.log(
  await client.deliveryOrderHistoryDownloadId({
    startTime: 1796800000000,
    endTime: 1796886400000,
  }),
)
```

| Param | Type | Mandatory | Description |
| --- | --- | --- | --- |
| startTime | number | YES | Timestamp in ms |
| endTime | number | YES | Timestamp in ms |
| recvWindow | number | NO |  |

#### deliveryOrderHistoryDownloadLink

Get Futures Order History Download Link by Id. Calls `GET /dapi/v1/order/asyn/id`.

```js
console.log(
  await client.deliveryOrderHistoryDownloadLink({
    downloadId: '545923594199212032',
  }),
)
```

| Param | Type | Mandatory | Description |
| --- | --- | --- | --- |
| downloadId | string | YES | get by download id api |
| recvWindow | number | NO |  |

#### deliveryTradeHistoryDownloadId

Get Download Id For Futures Trade History. Calls `GET /dapi/v1/trade/asyn`.

```js
console.log(
  await client.deliveryTradeHistoryDownloadId({
    startTime: 1796800000000,
    endTime: 1796886400000,
  }),
)
```

| Param | Type | Mandatory | Description |
| --- | --- | --- | --- |
| startTime | number | YES | Timestamp in ms |
| endTime | number | YES | Timestamp in ms |
| recvWindow | number | NO |  |

#### deliveryTradeHistoryDownloadLink

Get Futures Trade Download Link by Id. Calls `GET /dapi/v1/trade/asyn/id`.

```js
console.log(
  await client.deliveryTradeHistoryDownloadLink({
    downloadId: '545923594199212032',
  }),
)
```

| Param | Type | Mandatory | Description |
| --- | --- | --- | --- |
| downloadId | string | YES | get by download id api |
| recvWindow | number | NO |  |

#### deliveryIncomeHistoryDownloadId

Get Download Id For Futures Transaction History. Calls `GET /dapi/v1/income/asyn`.

```js
console.log(
  await client.deliveryIncomeHistoryDownloadId({
    startTime: 1796800000000,
    endTime: 1796886400000,
  }),
)
```

| Param | Type | Mandatory | Description |
| --- | --- | --- | --- |
| startTime | number | YES | Timestamp in ms |
| endTime | number | YES | Timestamp in ms |
| recvWindow | number | NO |  |

#### deliveryIncomeHistoryDownloadLink

Get Futures Transaction History Download Link by Id. Calls `GET /dapi/v1/income/asyn/id`.

```js
console.log(
  await client.deliveryIncomeHistoryDownloadLink({
    downloadId: '545923594199212032',
  }),
)
```

| Param | Type | Mandatory | Description |
| --- | --- | --- | --- |
| downloadId | string | YES | get by download id api |
| recvWindow | number | NO |  |

### WebSockets

Every websocket utility returns a function you can call to close the opened
connection and avoid memory issues.

```js
const clean = client.ws.depth('ETHBTC', depth => {
  console.log(depth)
})

// After you're done
clean()
```

#### depth

Live depth market data feed. The first parameter can either
be a single symbol string or an array of symbols. If you wish
to specify the update speed (can either be `1000ms` or `100ms`)
of the stream then append the speed at the end of the symbol
string as follows: `ETHBTC@100ms`

```js
client.ws.depth('ETHBTC', depth => {
  console.log(depth)
})
```

<details>
<summary>Output</summary>

```js
{
  eventType: 'depthUpdate',
  eventTime: 1508612956950,
  symbol: 'ETHBTC',
  firstUpdateId: 18331140,
  finalUpdateId: 18331145,
  bidDepth: [
    { price: '0.04896500', quantity: '0.00000000' },
    { price: '0.04891100', quantity: '15.00000000' },
    { price: '0.04891000', quantity: '0.00000000' } ],
  askDepth: [
    { price: '0.04910600', quantity: '0.00000000' },
    { price: '0.04910700', quantity: '11.24900000' }
  ]
}
```

</details>

#### customSubStream

You can add custom sub streams by view [docs](#https://binance-docs.github.io/apidocs/futures/cn/#websocket)

```js
client.ws.customSubStream('!markPrice@arr@1s', console.log)
```

#### partialDepth

Top levels bids and asks, pushed every second. Valid levels are 5, 10, or 20.
Accepts an array of objects for multiple depths. If you wish
to specify the update speed (can either be `1000ms` or `100ms`)
of the stream then append the speed at the end of the symbol
string as follows: `ETHBTC@100ms`

```js
client.ws.partialDepth({ symbol: 'ETHBTC', level: 10 }, depth => {
  console.log(depth)
})
```

<details>
<summary>Output</summary>

```js
{
  symbol: 'ETHBTC',
  level: 10,
  bids: [
    { price: '0.04896500', quantity: '0.00000000' },
    { price: '0.04891100', quantity: '15.00000000' },
    { price: '0.04891000', quantity: '0.00000000' }
  ],
  asks: [
    { price: '0.04910600', quantity: '0.00000000' },
    { price: '0.04910700', quantity: '11.24900000' }
  ]
}
```

</details>

#### ticker

24hr Ticker statistics for a symbol pushed every second. Accepts an array of symbols.

```js
client.ws.ticker('HSRETH', ticker => {
  console.log(ticker)
})
```

<details>
<summary>Output</summary>

```js
{
  eventType: '24hrTicker',
  eventTime: 1514670820924,
  symbol: 'HSRETH',
  priceChange: '-0.00409700',
  priceChangePercent: '-11.307',
  weightedAvg: '0.03394946',
  prevDayClose: '0.03623500',
  curDayClose: '0.03213800',
  closeTradeQuantity: '7.02000000',
  bestBid: '0.03204200',
  bestBidQnt: '78.00000000',
  bestAsk: '0.03239800',
  bestAskQnt: '7.00000000',
  open: '0.03623500',
  high: '0.03659900',
  low: '0.03126000',
  volume: '100605.15000000',
  volumeQuote: '3415.49097353',
  openTime: 1514584420922,
  closeTime: 1514670820922,
  firstTradeId: 344803,
  lastTradeId: 351380,
  totalTrades: 6578
}
```

</details>

#### allTickers

Retrieves all the tickers.

```js
client.ws.allTickers(tickers => {
  console.log(tickers)
})
```
#### miniTicker

24hr Mini Ticker statistics for a symbol pushed every second. Accepts an array of symbols.

```js
client.ws.miniTicker('HSRETH', ticker => {
  console.log(ticker)
})
```

<details>
<summary>Output</summary>

```js
{
  eventType: '24hrMiniTicker',
  eventTime: 1514670820924,
  symbol: 'HSRETH',
  curDayClose: '0.03213800',
  open: '0.03623500',
  high: '0.03659900',
  low: '0.03126000',
  volume: '100605.15000000',
  volumeQuote: '3415.49097353'
}
```

</details>

#### allMiniTickers

Retrieves all the mini tickers.

```js
client.ws.allMiniTickers(tickers => {
  console.log(tickers)
})
```

#### bookTicker

Pushes any update to the best bid or ask's price or quantity in real-time for a specified symbol. Accepts a single symbol or an array of symbols.

```js
client.ws.bookTicker('BTCUSDT', ticker => {
  console.log(ticker)
})
```

<details>
<summary>Output</summary>

```js
{
  updateId: 23099391508,
  symbol: 'BTCUSDT',
  bestBid: '21620.03000000',
  bestBidQnt: '0.09918000',
  bestAsk: '21621.65000000',
  bestAskQnt: '0.06919000'
}
```

</details>

#### candles

Live candle data feed for a given interval. You can pass either a symbol string
or a symbol array.

```js
client.ws.candles('ETHBTC', '1m', candle => {
  console.log(candle)
})
```

<details>
<summary>Output</summary>

```js
{
  eventType: 'kline',
  eventTime: 1508613366276,
  symbol: 'ETHBTC',
  open: '0.04898000',
  high: '0.04902700',
  low: '0.04898000',
  close: '0.04901900',
  volume: '37.89600000',
  trades: 30,
  interval: '5m',
  isFinal: false,
  quoteVolume: '1.85728874',
  buyVolume: '21.79900000',
  quoteBuyVolume: '1.06838790'
}
```

</details>

#### trades

Live trade data feed. Pass either a single symbol string or an array of symbols. The trade streams push raw trade information; each trade has a unique buyer and seller.

```js
client.ws.trades(['ETHBTC', 'BNBBTC'], trade => {
  console.log(trade)
})
```

<details>
<summary>Output</summary>

```js
{
  eventType: 'trade',
  eventTime: 1508614495052,
  tradeTime: 1508614495050,
  symbol: 'ETHBTC',
  price: '0.04923600',
  quantity: '3.43500000',
  isBuyerMaker: true,
  maker: true,
  tradeId: 2148226,
  buyerOrderId: 390876,
  sellerOrderId: 390752
}
```

</details>

#### aggTrades

Live trade data feed. Pass either a single symbol string or an array of symbols. The aggregate trade streams push trade information that is aggregated for a single taker order.

```js
client.ws.aggTrades(['ETHBTC', 'BNBBTC'], trade => {
  console.log(trade)
})
```

<details>
<summary>Output</summary>

```js
{
  eventType: 'aggTrade',
  eventTime: 1508614495052,
  aggId: 2148226,
  price: '0.04923600',
  quantity: '3.43500000',
  firstId: 37856,
  lastId: 37904,
  timestamp: 1508614495050,
  symbol: 'ETHBTC',
  isBuyerMaker: false,
  wasBestPrice: true
}
```

</details>

#### user

Live user messages data feed.

**Requires authentication**

```js
const clean = await client.ws.user(msg => {
  console.log(msg)
})
```

There is also equivalent function to query the margin wallet:

```js
client.ws.marginUser()
```

Note that this method return a promise which will resolve the `clean` callback.

<details>
<summary>Output</summary>

```js
{
  eventType: 'account',
  eventTime: 1508614885818,
  balances: {
    '123': { available: '0.00000000', locked: '0.00000000' },
    '456': { available: '0.00000000', locked: '0.00000000' },
    BTC: { available: '0.00000000', locked: '0.00000000' },
  }
}
```

</details>

### Futures WebSockets

Every websocket utility returns a function you can call to close the opened
connection and avoid memory issues.

```js
const clean = client.ws.futuresDepth('ETHBTC', depth => {
  console.log(depth)
})

// After you're done
clean()
```

Each websocket utility supports the ability to get a clean callback without data transformation, for this, pass the third attribute FALSE.

```js
const clean = client.ws.futuresDepth('ETHBTC', depth => {
  console.log(depth)
}, false)
```

<details>
<summary>Output</summary>

```js
{
  "e": "depthUpdate", // Event type
  "E": 123456789,     // Event time
  "T": 123456788,     // transaction time
  "s": "BTCUSDT",      // Symbol
  "U": 157,           // First update ID in event
  "u": 160,           // Final update ID in event
  "pu": 149,          // Final update Id in last stream(ie `u` in last stream)
  "b": [              // Bids to be updated
    [
      "0.0024",       // Price level to be updated
      "10"            // Quantity
    ]
  ],
  "a": [              // Asks to be updated
    [
      "0.0026",       // Price level to be updated
      "100"          // Quantity
    ]
  ]
}
```
</details>

#### futuresDepth

Live futuresDepth market data feed. The first parameter can either
be a single symbol string or an array of symbols.

```js
client.ws.futuresDepth('ETHBTC', depth => {
  console.log(depth)
})
```

<details>
<summary>Output</summary>

```js
{
  eventType: 'depthUpdate',
  eventTime: 1508612956950,
  symbol: 'ETHBTC',
  firstUpdateId: 18331140,
  finalUpdateId: 18331145,
  bidDepth: [
    { price: '0.04896500', quantity: '0.00000000' },
    { price: '0.04891100', quantity: '15.00000000' },
    { price: '0.04891000', quantity: '0.00000000' } ],
  askDepth: [
    { price: '0.04910600', quantity: '0.00000000' },
    { price: '0.04910700', quantity: '11.24900000' }
  ]
}
```
</details>

#### futuresPartialDepth

Top levels bids and asks, pushed every second. Valid levels are 5, 10, or 20.
Accepts an array of objects for multiple depths.

```js
client.ws.futuresPartialDepth({ symbol: 'ETHBTC', level: 10 }, depth => {
  console.log(depth)
})
```

<details>
<summary>Output</summary>

```js
{

  eventType: 'depthUpdate',
  eventTime: 1508612956950,
  symbol: 'ETHBTC',
  level: 10,
  firstUpdateId: 18331140,
  finalUpdateId: 18331145,
  bidDepth: [
    { price: '0.04896500', quantity: '0.00000000' },
    { price: '0.04891100', quantity: '15.00000000' },
    { price: '0.04891000', quantity: '0.00000000' } ],
  askDepth: [
    { price: '0.04910600', quantity: '0.00000000' },
    { price: '0.04910700', quantity: '11.24900000' }
  ]
}
```
</details>

#### futuresTicker

24hr Ticker statistics for a symbol pushed every 500ms. Accepts an array of symbols.

```js
client.ws.futuresTicker('HSRETH', ticker => {
  console.log(ticker)
})
```

<details>
<summary>Output</summary>

```js
{
  eventType: '24hrTicker',
  eventTime: 123456789,
  symbol: 'BTCUSDT',
  priceChange: '0.0015',
  priceChangePercent: '250.00',
  weightedAvg: '0.0018',
  curDayClose: '0.0025',
  closeTradeQuantity: '10',
  open: '0.0010',
  high: '0.0025',
  low: '0.0010',
  volume: '10000',
  volumeQuote: '18',
  openTime: 0,
  closeTime: 86400000,
  firstTradeId: 0,
  lastTradeId: 18150,
  totalTrades: 18151,
}
```
</details>

#### futuresAllTickers

Retrieves all the tickers.

```js
client.ws.futuresAllTickers(tickers => {
  console.log(tickers)
})
```

#### futuresCandles

Live candle data feed for a given interval. You can pass either a symbol string
or a symbol array.

```js
client.ws.futuresCandles('ETHBTC', '1m', candle => {
  console.log(candle)
})
```

<details>
<summary>Output</summary>

```js
{
  eventType: 'kline',
  eventTime: 1508613366276,
  symbol: 'ETHBTC',
  open: '0.04898000',
  high: '0.04902700',
  low: '0.04898000',
  close: '0.04901900',
  volume: '37.89600000',
  trades: 30,
  interval: '5m',
  isFinal: false,
  quoteVolume: '1.85728874',
  buyVolume: '21.79900000',
  quoteBuyVolume: '1.06838790'
}
```
</details>

#### futuresAggTrades

Live trade data feed. Pass either a single symbol string or an array of symbols. The Aggregate Trade Streams push trade information that is aggregated for a single taker order every 100 milliseconds.

```js
client.ws.futuresAggTrades(['ETHBTC', 'BNBBTC'], trade => {
  console.log(trade)
})
```

<details>
<summary>Output</summary>

```js
{
  eventType: 'aggTrade',
  eventTime: 1508614495052,
  aggId: 2148226,
  price: '0.04923600',
  quantity: '3.43500000',
  firstId: 37856,
  lastId: 37904,
  timestamp: 1508614495050,
  symbol: 'ETHBTC',
  isBuyerMaker: false,
}
```
</details>


#### futuresLiquidations

Live liquidation data feed. Pass either a single symbol string or an array of symbols. The Liquidation Order Streams push force liquidation order information for specific symbol(s).

```js
client.ws.futuresLiquidations(['ETHBTC', 'BNBBTC'], liquidation => {
  console.log(liquidation)
})
```

<details>
<summary>Output</summary>

```js
{
  symbol: string
  price: '0.04923600',
  origQty: '3.43500000',
  lastFilledQty: '3.43500000',
  accumulatedQty: '3.43500000',
  averagePrice: '0.04923600',
  status: 'FILLED',
  timeInForce: 'IOC',
  type: 'LIMIT',
  side: 'SELL',
  time: 1508614495050
}
```

</details>

#### futuresAllLiquidations

Live liquidation data feed. Pass either a single symbol string or an array of symbols. The All Liquidation Order Streams push force liquidation order information for all symbols in the market.

```js
client.ws.futuresAllLiquidations(liquidation => {
  console.log(liquidation)
})
```

<details>
<summary>Output</summary>

```js
{
  symbol: string
  price: '0.04923600',
  origQty: '3.43500000',
  lastFilledQty: '3.43500000',
  accumulatedQty: '3.43500000',
  averagePrice: '0.04923600',
  status: 'FILLED',
  timeInForce: 'IOC',
  type: 'LIMIT',
  side: 'SELL',
  time: 1508614495050
}
```

</details>

#### futuresCustomSubStream

You can add custom sub streams by view [docs](#https://binance-docs.github.io/apidocs/futures/cn/#websocket)

```js
client.ws.futuresCustomSubStream(['!markPrice@arr','ETHBTC@markPrice@1s'], console.log)
```

#### futuresUser

Live user messages data feed.

**Requires authentication**

```js
const futuresUser = await client.ws.futuresUser(msg => {
  console.log(msg)
})
```

<details>
<summary>Output</summary>

```js
{
  eventTime: 1564745798939,
  transactionTime: 1564745798938,
  eventType: 'ACCOUNT_UPDATE',
  eventReasonType: 'ORDER',
  balances: [
    {
      asset:'USDT',
      walletBalance:'122624.12345678',
      crossWalletBalance:'100.12345678'
    },
    {
      asset:'BNB',
      walletBalance:'1.00000000',
      crossWalletBalance:'0.00000000'
    }
  ],
  positions: [
    {
      symbol:'BTCUSDT',
      positionAmount:'0',
      entryPrice:'0.00000',
      accumulatedRealized:'200',
      unrealizedPnL:'0',
      marginType:'isolated',
      isolatedWallet:'0.00000000',
      positionSide:'BOTH'
    },
    {
      symbol:'BTCUSDT',
      positionAmount:'20',
      entryPrice:'6563.66500',
      accumulatedRealized:'0',
      unrealizedPnL:'2850.21200',
      marginType:'isolated',
      isolatedWallet:'13200.70726908',
      positionSide:'LONG'
    }
  ],
}
```
</details>

### Delivery WebSockets

Every websocket utility returns a function you can call to close the opened
connection and avoid memory issues.

```js
const clean = client.ws.deliveryDepth('BTCUSD_200626', depth => {
  console.log(depth)
})

// After you're done
clean()
```

Each websocket utility supports the ability to get a clean callback without data transformation, for this, pass the third attribute FALSE.

```js
const clean = client.ws.deliveryDepth('BTCUSD_200626', depth => {
  console.log(depth)
}, false)
```

<details>
<summary>Output</summary>

```js
{
  "e": "depthUpdate",           // Event type
  "E": 1591270260907,           // Event time
  "T": 1591270260891,           // Transction time
  "s": "BTCUSD_200626",         // Symbol
  "ps": "BTCUSD",               // Pair
  "U": 17285681,                // First update ID in event
  "u": 17285702,                // Final update ID in event
  "pu": 17285675,               // Final update Id in last stream(ie `u` in last stream)
  "b": [                        // Bids to be updated
    [
      "9517.6",                 // Price level to be updated
      "10"                      // Quantity
    ]
  ],
  "a": [                        // Asks to be updated
    [
      "9518.5",                 // Price level to be updated
      "45"                      // Quantity
    ]
  ]
}
```
</details>

#### deliveryDepth

Live futuresDepth market data feed. The first parameter can either
be a single symbol string or an array of symbols.

```js
client.ws.deliveryDepth('TRXUSD_PERP', depth => {
  console.log(depth)
})
```

<details>
<summary>Output</summary>

```js
{
  eventType: 'depthUpdate',
  eventTime: 1663111254317,
  transactionTime: 1663111254138,
  symbol: 'TRXUSD_PERP',
  pair: 'TRXUSD',
  firstUpdateId: 558024151999,
  finalUpdateId: 558024152633,
  prevFinalUpdateId: 558024150524,
  bidDepth: [
    { price: '0.06052', quantity: '1805' },
    { price: '0.06061', quantity: '313' }
  ],
  askDepth: [
    { price: '0.06062', quantity: '314' },
    { price: '0.06063', quantity: '790' },
    { price: '0.06065', quantity: '1665' },
    { price: '0.06066', quantity: '2420' }
  ]
}
```
</details>

#### deliveryPartialDepth

Top bids and asks. Valid levels are 5, 10, or 20.
Update Speed : 250ms, 500ms or 100ms.
Accepts an array of objects for multiple depths.

```js
client.ws.deliveryPartialDepth({ symbol: 'TRXUSD_PERP', level: 10 }, depth => {
  console.log(depth)
})
```

<details>
<summary>Output</summary>

```js
{
  level: 10,
  eventType: 'depthUpdate',
  eventTime: 1663111554598,
  transactionTime: 1663111554498,
  symbol: 'TRXUSD_PERP',
  pair: 'TRXUSD',
  firstUpdateId: 558027933795,
  finalUpdateId: 558027935097,
  prevFinalUpdateId: 558027932895,
  bidDepth: [
    { price: '0.06063', quantity: '604' },
    { price: '0.06062', quantity: '227' },
    { price: '0.06061', quantity: '327' }
  ],
  askDepth: [
    { price: '0.06064', quantity: '468' },
    { price: '0.06065', quantity: '131' }
  ]
}
```
</details>

#### deliveryTicker

24hr rollwing window ticker statistics for a single symbol. These are NOT the statistics of the UTC day, but a 24hr rolling window from requestTime to 24hrs before.
Accepts an array of symbols.

```js
client.ws.deliveryTicker('BNBUSD_PERP', ticker => {
  console.log(ticker)
})
```

<details>
<summary>Output</summary>

```js
{
  eventType: '24hrTicker',
  eventTime: 1664834148221,
  symbol: 'BNBUSD_PERP',
  pair: 'BNBUSD',
  priceChange: '0.130',
  priceChangePercent: '0.046',
  weightedAvg: '286.02648763',
  curDayClose: '285.745',
  closeTradeQuantity: '1',
  open: '285.615',
  high: '289.050',
  low: '282.910',
  volume: '9220364',
  volumeBase: '322360.49452795',
  openTime: 1664747700000,
  closeTime: 1664834148215,
  firstTradeId: 179381113,
  lastTradeId: 179462069,
  totalTrades: 80957
}
```
</details>

#### deliveryAllTickers

Retrieves all the tickers.

```js
client.ws.deliveryAllTickers(tickers => {
  console.log(tickers)
})
```

#### deliveryCandles

Live candle data feed for a given interval. You can pass either a symbol string
or a symbol array.

```js
client.ws.deliveryCandles('ETHUSD_PERP', '1m', candle => {
  console.log(candle)
})
```

<details>
<summary>Output</summary>

```js
{
  eventType: 'kline',
  eventTime: 1664834318306,
  symbol: 'ETHUSD_PERP',
  startTime: 1664834280000,
  closeTime: 1664834339999,
  firstTradeId: 545784425,
  lastTradeId: 545784494,
  open: '1317.68',
  high: '1317.91',
  low: '1317.68',
  close: '1317.91',
  volume: '6180',
  trades: 70,
  interval: '1m',
  isFinal: false,
  baseVolume: '46.89730466',
  buyVolume: '5822',
  baseBuyVolume: '44.18040830'
}
```
</details>

#### deliveryAggTrades

Live trade data feed. Pass either a single symbol string or an array of symbols. The Aggregate Trade Streams push trade information that is aggregated for a single taker order every 100 milliseconds.

```js
client.ws.deliveryAggTrades(['ETHUSD_PERP', 'BNBUSD_PERP'], trade => {
  console.log(trade)
})
```

<details>
<summary>Output</summary>

```js
{
  eventType: 'aggTrade',
  eventTime: 1664834403682,
  symbol: 'ETHUSD_PERP',
  aggId: 216344302,
  price: '1317.57',
  quantity: '1318',
  firstId: 545784591,
  lastId: 545784591,
  timestamp: 1664834403523,
  isBuyerMaker: false
}
```
</details>


#### deliveryCustomSubStream

You can add custom sub streams by view [docs](https://binance-docs.github.io/apidocs/delivery/en/#websocket-market-streams)

```js
client.ws.deliveryCustomSubStream(['!miniTicker@arr','ETHUSD_PERP@markPrice@1s'], console.log)
```

#### deliveryUser

Live user messages data feed.
For different event types, see [official documentation](https://binance-docs.github.io/apidocs/delivery/en/#user-data-streams)

**Requires authentication**

```js
const deliveryUser = await client.ws.deliveryUser(msg => {
  console.log(msg)
})
```

<details>
<summary>Output</summary>

```js
{
  eventTime: 1664834883117,
  transactionTime: 1664834883101,
  eventType: 'ACCOUNT_UPDATE',
  eventReasonType: 'ORDER',
  balances: [
    {
      asset: 'BUSD',
      walletBalance: '123.45678901',
      crossWalletBalance: '123.45678901',
      balanceChange: '0'
    },
    {
      asset: 'BNB',
      walletBalance: '0.12345678',
      crossWalletBalance: '0.12345678',
      balanceChange: '0'
    }
  ],
  positions: [
    {
      symbol: 'ETHBUSD',
      positionAmount: '420.024',
      entryPrice: '1234.56789',
      accumulatedRealized: '9000.12345678',
      unrealizedPnL: '0.38498800',
      marginType: 'cross',
      isolatedWallet: '0',
      positionSide: 'BOTH'
    }
  ]
}
```
</details>

#### Common

#### getInfo

To get information about limits from response headers call getInfo()

```js
console.log(client.getInfo())
```

<details>
<summary>Output</summary>

```js
{
  futures: {
     futuresLatency: "2ms",
     orderCount1m: "10",
     usedWeigh1m: "1",
  },
  spot: {
     orderCount1d: "347",
     orderCount10s: "1",
     usedWeigh1m: "15",
  },
  delivery: {
    usedWeight1m: '13',
    responseTime: '4ms',
    orderCount1m: '1'
  }
}
```
</details>

### ErrorCodes

An utility error code map is also being exported by the package in order for you to make readable
conditionals upon specific errors that could occur while using the API.

```js
import Binance, { ErrorCodes } from 'binance-api-node'

console.log(ErrorCodes.INVALID_ORDER_TYPE) // -1116
```
