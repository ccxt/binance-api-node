import zip from 'lodash.zipobject'
import JSONbig from 'json-bigint'
import { createHmacSignature, createAsymmetricSignature } from './signature'

// Robust environment detection for Node.js vs Browser
const isNode = (() => {
    // Check for Node.js specific features
    if (
        typeof process !== 'undefined' &&
        process.versions !== null &&
        process.versions.node !== null
    ) {
        return true
    }
    // Check for Deno
    /* eslint-disable no-undef */
    if (typeof Deno !== 'undefined' && Deno.version !== null) {
        return true
    }
    /* eslint-enable no-undef */
    // Browser or Web Worker
    return false
})()

// Platform-specific imports
let fetch
let HttpsProxyAgent

if (isNode) {
    // Node.js environment - use node-fetch for proper proxy support
    const nodeFetch = require('node-fetch')
    fetch = nodeFetch.default || nodeFetch
    const proxyAgent = require('https-proxy-agent')
    HttpsProxyAgent = proxyAgent.HttpsProxyAgent || proxyAgent.default || proxyAgent
} else {
    // Browser environment - use native APIs
    /* eslint-disable no-undef */
    fetch = globalThis.fetch?.bind(globalThis) || window.fetch?.bind(window)
    /* eslint-enable no-undef */
}

/**
 * Fetch options that abort a request after `timeout` milliseconds, body included
 */
const timeoutOptions = timeout => {
    if (!timeout) return {}
    // node-fetch has its own `timeout` option, the native fetch takes a signal
    return isNode ? { timeout } : { signal: AbortSignal.timeout(timeout) }
}

const getEndpoint = (endpoints, path, testnet, forceDelivery) => {
    // `/futures/data/*` statistics exist on both the USDⓈ-M and the COIN-M hosts,
    // `forceDelivery` selects the COIN-M one
    const isDelivery = path.includes('/dapi') || Boolean(forceDelivery)
    const isFutures = !isDelivery && (path.includes('/fapi') || path.includes('/futures'))
    const isPortfolioMargin = path.includes('/papi')

    if (testnet) {
        if (isFutures) return 'https://demo-fapi.binance.com'
        if (isDelivery) return 'https://demo-dapi.binance.com'
        if (isPortfolioMargin) return 'https://demo-papi.binance.com'
        return 'https://demo-api.binance.com'
    }

    if (isDelivery) return endpoints.delivery || 'https://dapi.binance.com'
    if (isFutures) return endpoints.futures || 'https://fapi.binance.com'
    if (isPortfolioMargin) return endpoints.portfolioMargin || 'https://papi.binance.com'

    return endpoints.base || 'https://api.binance.com'
}

const getDomainName = url => {
    const match = url.match(/^(?:https?:\/\/)?(?:www\.)?([\w-]+(\.[\w-]+)+)/)
    return match ? match[1] : null
}

const defaultGetTime = () => Date.now()

const uuid22 = a => {
    return a
        ? (a ^ ((Math.random() * 16) >> (a / 4))).toString(16)
        : ([1e7] + 1e3 + 4e3 + 8e5).replace(/[018]/g, uuid22)
}

// Singleton holding header data like rate limits.
const info = {}

/**
 * Build query string for uri encoded url based on json object
 */
// Objects parsed by JSONbig have no prototype, BigNumber instances are not plain objects
const isPlainObject = v => {
    if (v === null || typeof v !== 'object') return false
    const proto = Object.getPrototypeOf(v)
    return proto === Object.prototype || proto === null
}

// Binance expects list/object parameters (symbols, batchOrders, orderIdList, ...)
// as JSON, e.g. symbols=["BTCUSDT","ETHUSDT"]. JSONbig keeps big number ids intact.
const encodeValue = v =>
    encodeURIComponent(Array.isArray(v) || isPlainObject(v) ? JSONbig.stringify(v) : v)

const makeQueryString = q =>
    q
        ? `?${Object.keys(q)
              .filter(k => q[k] !== undefined)
              .map(k => `${encodeURIComponent(k)}=${encodeValue(q[k])}`)
              .join('&')}`
        : ''

/**
 * Get API limits info from headers
 */
const headersMapping = {
    'x-mbx-used-weight-1m': 'usedWeight1m',
    'x-mbx-order-count-10s': 'orderCount10s',
    'x-mbx-order-count-1m': 'orderCount1m',
    'x-mbx-order-count-1h': 'orderCount1h',
    'x-mbx-order-count-1d': 'orderCount1d',
    'x-response-time': 'responseTime',
}

const responseHandler = res => {
    if (!res.headers || !res.url) return

    const domain = getDomainName(res.url)
    if (!info[domain]) info[domain] = {}

    for (const key of Object.keys(headersMapping)) {
        const outKey = headersMapping[key]

        if (res.headers.has(key)) {
            info[domain][outKey] = res.headers.get(key)
        }
    }
}

/**
 * Finalize API response
 */
const sendResult = call =>
    call.then(res => {
        // Get API limits info from headers
        responseHandler(res)

        // If response is ok, we can safely assume it is valid JSON
        if (res.ok) return res.text().then(text => JSONbig.parse(text))

        // Errors might come from the API itself or the proxy Binance is using.
        // For API errors the response will be valid JSON,but for proxy errors
        // it will be HTML
        return res.text().then(text => {
            let error
            try {
                const json = JSONbig.parse(text)
                // The body was JSON parseable, assume it is an API response error
                error = new Error(json.msg || `${res.status} ${res.statusText}`)
                error.code = json.code
                error.url = res.url
            } catch (e) {
                // The body was not JSON parseable, assume it is proxy error
                error = new Error(`${res.status} ${res.statusText} ${text}`)
                error.response = res
                error.responseText = text
            }
            throw error
        })
    })

/**
 * Util to validate existence of required parameter(s)
 */
const checkParams = (name, payload, requires = []) => {
    if (!payload) {
        throw new Error('You need to pass a payload object.')
    }

    requires.forEach(r => {
        if (!payload[r] && isNaN(payload[r])) {
            throw new Error(`Method ${name} requires ${r} parameter.`)
        }
    })

    return true
}

const spotP = () => {
    return `x-TKT5PX2F${uuid22()}`
}

const futuresP = () => {
    return `x-cvBPrNm9${uuid22()}`
}

/**
 * Make public calls against the api
 *
 * @param {string} path Endpoint path
 * @param {object} data The payload to be sent
 * @param {string} method HTTB VERB, GET by default
 * @param {object} headers
 * @returns {object} The api response
 */
const publicCall =
    ({ proxy, endpoints, testnet, forceDelivery, timeout }) =>
    (path, data, method = 'GET', headers = {}) => {
        const fetchOptions = {
            method,
            json: true,
            headers,
            ...timeoutOptions(timeout),
        }

        // Only add proxy agent in Node.js environment
        if (proxy && isNode && HttpsProxyAgent) {
            fetchOptions.agent = new HttpsProxyAgent(proxy)
        }

        return sendResult(
            fetch(
                `${getEndpoint(endpoints, path, testnet, forceDelivery)}${path}${makeQueryString(data)}`,
                fetchOptions,
            ),
        )
    }

/**
 * Factory method for partial private calls against the api
 *
 * @param {string} path Endpoint path
 * @param {object} data The payload to be sent
 * @param {string} method HTTB VERB, GET by default
 * @returns {object} The api response
 */
const keyCall =
    ({ apiKey, pubCall }) =>
    (path, data, method = 'GET') => {
        if (!apiKey) {
            throw new Error('You need to pass an API key to make this call.')
        }

        return pubCall(path, data, method, {
            'X-MBX-APIKEY': apiKey,
        })
    }

/**
 * Factory method for private calls against the api
 *
 * @param {string} path Endpoint path
 * @param {object} data The payload to be sent
 * @param {string} method HTTB VERB, GET by default
 * @param {object} headers
 * @returns {object} The api response
 */
const privateCall =
    ({
        apiKey,
        apiSecret,
        privateKey,
        proxy,
        endpoints,
        getTime = defaultGetTime,
        pubCall,
        testnet,
        timeout,
    }) =>
    (path, data = {}, method = 'GET', noData, noExtra) => {
        if (!apiKey || (!apiSecret && !privateKey)) {
            throw new Error(
                'You need to pass an API key and secret/privateKey to make authenticated calls.',
            )
        }

        return (
            data && data.useServerTime
                ? pubCall('/api/v3/time').then(r => r.serverTime)
                : Promise.resolve(getTime())
        )
            .then(timestamp => {
                if (data) {
                    delete data.useServerTime
                }

                const queryString = makeQueryString({ ...data, timestamp })
                const dataToSign = queryString.substr(1)

                // Create signature (async in browser, sync in Node.js)
                if (apiSecret) {
                    return createHmacSignature(dataToSign, apiSecret).then(signature => ({
                        timestamp,
                        signature,
                    }))
                } else if (privateKey) {
                    const sig = createAsymmetricSignature(dataToSign, privateKey)
                    // .then(signature => ({
                    //     timestamp,
                    //     signature,
                    // }))
                    return {
                        timestamp,
                        signature: sig,
                    }
                }
            })
            .then(({ timestamp, signature }) => {
                const newData = noExtra ? data : { ...data, timestamp, signature }

                const fetchOptions = {
                    method,
                    headers: { 'X-MBX-APIKEY': apiKey },
                    json: true,
                    ...timeoutOptions(timeout),
                }

                // Only add proxy agent in Node.js environment
                if (proxy && isNode && HttpsProxyAgent) {
                    fetchOptions.agent = new HttpsProxyAgent(proxy)
                }

                return sendResult(
                    fetch(
                        `${getEndpoint(endpoints, path, testnet)}${path}${noData ? '' : makeQueryString(newData)}`,
                        fetchOptions,
                    ),
                )
            })
    }

export const candleFields = [
    'openTime',
    'open',
    'high',
    'low',
    'close',
    'volume',
    'closeTime',
    'quoteVolume',
    'trades',
    'baseAssetVolume',
    'quoteAssetVolume',
]

export const deliveryCandleFields = [
    'openTime',
    'open',
    'high',
    'low',
    'close',
    'volume',
    'closeTime',
    'baseVolume',
    'trades',
    'quoteAssetVolume',
    'baseAssetVolume',
]

/**
 * Get candles for a specific pair and interval and convert response
 * to a user friendly collection.
 */
const candles = (pubCall, payload, endpoint = '/api/v3/klines') =>
    checkParams(
        'candles',
        payload,
        endpoint.includes('indexPrice') || endpoint.includes('continuousKlines')
            ? ['pair']
            : ['symbol'],
    ) &&
    pubCall(endpoint, { interval: '5m', ...payload }).then(candles =>
        candles.map(candle =>
            zip(!endpoint.includes('dapi') ? candleFields : deliveryCandleFields, candle),
        ),
    )

/**
 * Returns a copy of the payload where every listed client id that the caller
 * did not provide is filled with a generated one (`spotP` / `futuresP`).
 */
const withClientIds = (payload, keys, generate) => {
    const newPayload = { ...payload }

    keys.forEach(key => {
        if (!newPayload[key]) {
            newPayload[key] = generate()
        }
    })

    return newPayload
}

/**
 * Prepares the `batchOrders` list of the batch endpoints. The list can be an array
 * or an already stringified JSON list.
 * - `generate` (new orders only) fills the missing `newClientOrderId` of each order
 * - values are converted to strings: Binance treats numbers inside the list as "not sent"
 */
const batchPayload = (payload, generate) => {
    if (!payload || !payload.batchOrders) return payload

    let orders = payload.batchOrders
    if (typeof orders === 'string') {
        try {
            orders = JSONbig.parse(orders)
        } catch (e) {
            return payload
        }
    }
    if (!Array.isArray(orders)) return payload

    return {
        ...payload,
        batchOrders: orders.map(o => {
            if (!isPlainObject(o)) return o

            const withId = generate ? withClientIds(o, ['newClientOrderId'], generate) : o

            return Object.keys(withId).reduce((out, k) => {
                const v = withId[k]
                out[k] = v !== null && v !== undefined && !isPlainObject(v) ? String(v) : v
                return out
            }, {})
        }),
    }
}

/**
 * Create a new order list (OCO, OTO, OTOCO, OPO, OPOCO).
 * `legs` are the client order id parameters of the orders of the list, a leg is only
 * tagged when the order it belongs to is part of the request (`<leg>Type` is sent).
 */
const orderList = (privCall, payload = {}, url, legs = [], requires = ['symbol']) => {
    const keys = ['listClientOrderId'].concat(
        legs.map(leg => `${leg}ClientOrderId`).filter((key, i) => payload[`${legs[i]}Type`]),
    )
    const newPayload = withClientIds(payload, keys, spotP)

    return checkParams('orderList', newPayload, requires) && privCall(url, newPayload, 'POST')
}

/**
 * Create a new algo (conditional) order
 */
const algoOrder = (privCall, payload = {}, url) => {
    const newPayload = withClientIds(payload, ['clientAlgoId'], futuresP)

    if (!newPayload.algoType) {
        newPayload.algoType = 'CONDITIONAL'
    }

    return privCall(url, newPayload, 'POST')
}

const isContractURL = path => {
    const isFutures = path.includes('/fapi') || path.includes('/futures')
    const isDelivery = path.includes('/dapi')
    // `/papi/v1/margin/*` are margin (spot) orders placed through the portfolio margin API
    const isPortfolioMargin = path.includes('/papi') && !path.includes('/papi/v1/margin')
    return isFutures || isDelivery || isPortfolioMargin
}

/**
 * Client id generator matching the product of the endpoint (spot/margin vs futures)
 */
const clientIdFor = path => (isContractURL(path) ? futuresP : spotP)

/**
 * Create a new order wrapper for market order simplicity
 */
const order = (privCall, payload = {}, url) => {
    const newPayload =
        ['LIMIT', 'STOP_LOSS_LIMIT', 'TAKE_PROFIT_LIMIT'].includes(payload.type) || !payload.type
            ? { timeInForce: 'GTC', ...payload }
            : { ...payload }

    const requires = ['symbol', 'side']

    if (
        !(newPayload.type === 'MARKET' && newPayload.quoteOrderQty) &&
        !(newPayload.type === 'STOP_MARKET') &&
        !(newPayload.type === 'TAKE_PROFIT_MARKET') &&
        !(newPayload.type === 'TRAILING_STOP_MARKET')
    ) {
        requires.push('quantity')
    }

    if (newPayload.type === 'TRAILING_STOP_MARKET') {
        requires.push('callbackRate')
    }

    if (!newPayload.newClientOrderId) {
        // check if this is spot or futures/delivery
        const isContract = isContractURL(url)
        if (isContract) {
            newPayload.newClientOrderId = futuresP()
        } else {
            newPayload.newClientOrderId = spotP()
        }
    }

    return (
        checkParams('order', newPayload, requires) &&
        privCall(url, { type: 'LIMIT', ...newPayload }, 'POST')
    )
}

const orderOco = (privCall, payload = {}, url) => {
    const newPayload =
        payload.stopLimitPrice && !payload.stopLimitTimeInForce
            ? { stopLimitTimeInForce: 'GTC', ...payload }
            : payload

    const tagged = withClientIds(
        newPayload,
        ['listClientOrderId', 'limitClientOrderId', 'stopClientOrderId'],
        spotP,
    )

    return (
        checkParams('order', tagged, ['symbol', 'side', 'quantity', 'price', 'stopPrice']) &&
        privCall(url, tagged, 'POST')
    )
}

const updateOrder = (privCall, payload = {}, url) => {
    const newPayload = { ...payload }

    if (!newPayload.cancelReplaceMode) {
        newPayload.cancelReplaceMode = 'STOP_ON_FAILURE'
    }

    if (!newPayload.timeInForce) {
        newPayload.timeInForce = 'GTC'
    }

    if (!newPayload.newClientOrderId) {
        newPayload.newClientOrderId = spotP()
    }

    return (
        checkParams('updateOrder', newPayload, ['symbol', 'side', 'type']) &&
        privCall(url, newPayload, 'POST')
    )
}

/**
 * Zip asks and bids reponse from order book
 */
const book = (pubCall, payload, endpoint = '/api/v3/depth') =>
    checkParams('book', payload, ['symbol']) &&
    pubCall(endpoint, payload).then(({ lastUpdateId, asks, bids }) => ({
        lastUpdateId,
        asks: asks.map(a => zip(['price', 'quantity'], a)),
        bids: bids.map(b => zip(['price', 'quantity'], b)),
    }))

const aggTrades = (pubCall, payload, endpoint = '/api/v3/aggTrades') =>
    checkParams('aggTrades', payload, ['symbol']) &&
    pubCall(endpoint, payload).then(trades =>
        trades.map(trade => {
            const transformed = {
                aggId: trade.a,
                symbol: payload.symbol,
                price: trade.p,
                quantity: trade.q,
                firstId: trade.f,
                lastId: trade.l,
                timestamp: trade.T,
                isBuyerMaker: trade.m,
            }
            if (trade.M) transformed.wasBestPrice = trade.M

            return transformed
        }),
    )

export default opts => {
    const endpoints = {
        base: opts && opts.httpBase,
        futures: opts && opts.httpFutures,
        delivery: opts && opts.httpDelivery,
        portfolioMargin: opts && opts.httpPortfolioMargin,
    }

    const pubCall = publicCall({ ...opts, endpoints })
    // Used for the `/futures/data/*` statistics of COIN-M futures
    const deliveryPubCall = publicCall({ ...opts, endpoints, forceDelivery: true })
    const privCall = privateCall({ ...opts, endpoints, pubCall })
    const kCall = keyCall({ ...opts, pubCall })
    // MARKET_DATA endpoints: the API key is sent when available, but is not mandatory
    const optKeyCall = (path, data, method = 'GET') =>
        opts && opts.apiKey ? kCall(path, data, method) : pubCall(path, data, method)
    // USER_STREAM endpoints: API key only, no signature
    const streamCall = (path, data, method) =>
        data ? privCall(path, data, method, false, true) : privCall(path, null, method, true)

    return {
        // Generic endpoints
        getInfo: () => info,
        ping: () => pubCall('/api/v3/ping').then(() => true),
        time: () => pubCall('/api/v3/time').then(r => r.serverTime),
        exchangeInfo: payload => pubCall('/api/v3/exchangeInfo', payload),

        // Market Data endpoints
        book: payload => book(pubCall, payload),
        aggTrades: payload => aggTrades(pubCall, payload),
        candles: payload => candles(pubCall, payload),
        trades: payload =>
            checkParams('trades', payload, ['symbol']) && pubCall('/api/v3/trades', payload),
        tradesHistory: payload =>
            checkParams('tradesHitory', payload, ['symbol']) &&
            kCall('/api/v3/historicalTrades', payload),
        dailyStats: payload => pubCall('/api/v3/ticker/24hr', payload),
        prices: payload =>
            pubCall('/api/v3/ticker/price', payload).then(r =>
                (Array.isArray(r) ? r : [r]).reduce(
                    (out, cur) => ((out[cur.symbol] = cur.price), out),
                    {},
                ),
            ),
        avgPrice: payload => pubCall('/api/v3/avgPrice', payload),
        allBookTickers: payload =>
            pubCall('/api/v3/ticker/bookTicker', payload).then(r =>
                (Array.isArray(r) ? r : [r]).reduce(
                    (out, cur) => ((out[cur.symbol] = cur), out),
                    {},
                ),
            ),

        executionRules: payload => pubCall('/api/v3/executionRules', payload),
        uiCandles: payload => candles(pubCall, payload, '/api/v3/uiKlines'),
        ticker24hr: payload => pubCall('/api/v3/ticker/24hr', payload),
        tickerPrice: payload => pubCall('/api/v3/ticker/price', payload),
        bookTicker: payload => pubCall('/api/v3/ticker/bookTicker', payload),
        rollingWindowTicker: payload => pubCall('/api/v3/ticker', payload),
        tradingDayTicker: payload => pubCall('/api/v3/ticker/tradingDay', payload),
        referencePrice: payload => pubCall('/api/v3/referencePrice', payload),
        referencePriceCalculation: payload =>
            pubCall('/api/v3/referencePrice/calculation', payload),
        historicalBlockTrades: payload => optKeyCall('/api/v3/historicalBlockTrades', payload),

        // Order endpoints
        order: payload => order(privCall, payload, '/api/v3/order'),
        updateOrder: payload => updateOrder(privCall, payload, '/api/v3/order/cancelReplace'),
        orderOco: payload => orderOco(privCall, payload, '/api/v3/order/oco'),
        orderTest: payload => order(privCall, payload, '/api/v3/order/test'),
        getOrder: payload => privCall('/api/v3/order', payload),
        getOrderOco: payload => privCall('/api/v3/orderList', payload),
        cancelOrder: payload => privCall('/api/v3/order', payload, 'DELETE'),
        cancelOrderOco: payload => privCall('/api/v3/orderList', payload, 'DELETE'),
        cancelOpenOrders: payload => privCall('/api/v3/openOrders', payload, 'DELETE'),
        openOrders: payload => privCall('/api/v3/openOrders', payload),
        allOrders: payload => privCall('/api/v3/allOrders', payload),
        allOrdersOCO: payload => privCall('/api/v3/allOrderList', payload),

        // Order lists, SOR and order/account queries
        orderListOco: payload =>
            orderList(
                privCall,
                payload,
                '/api/v3/orderList/oco',
                ['above', 'below'],
                ['symbol', 'side', 'quantity', 'aboveType', 'belowType'],
            ),
        orderListOto: payload =>
            orderList(privCall, payload, '/api/v3/orderList/oto', ['working', 'pending']),
        orderListOtoco: payload =>
            orderList(privCall, payload, '/api/v3/orderList/otoco', [
                'working',
                'pendingAbove',
                'pendingBelow',
            ]),
        orderListOpo: payload =>
            orderList(privCall, payload, '/api/v3/orderList/opo', ['working', 'pending']),
        orderListOpoco: payload =>
            orderList(privCall, payload, '/api/v3/orderList/opoco', [
                'working',
                'pendingAbove',
                'pendingBelow',
            ]),
        sorOrder: payload => order(privCall, payload, '/api/v3/sor/order'),
        sorOrderTest: payload => order(privCall, payload, '/api/v3/sor/order/test'),
        orderAmendKeepPriority: payload =>
            privCall(
                '/api/v3/order/amend/keepPriority',
                withClientIds(payload, ['newClientOrderId'], spotP),
                'PUT',
            ),
        orderAmendments: payload => privCall('/api/v3/order/amendments', payload),
        openOrderLists: payload => privCall('/api/v3/openOrderList', payload),
        orderRateLimit: payload => privCall('/api/v3/rateLimit/order', payload),
        accountCommission: payload => privCall('/api/v3/account/commission', payload),
        myAllocations: payload => privCall('/api/v3/myAllocations', payload),
        myPreventedMatches: payload => privCall('/api/v3/myPreventedMatches', payload),
        myFilters: payload => privCall('/api/v3/myFilters', payload),

        // Account endpoints
        accountInfo: payload => privCall('/api/v3/account', payload),
        myTrades: payload => privCall('/api/v3/myTrades', payload),
        withdraw: payload => privCall('/sapi/v1/capital/withdraw/apply', payload, 'POST'),
        withdrawHistory: payload => privCall('/sapi/v1/capital/withdraw/history', payload),
        depositHistory: payload => privCall('/sapi/v1/capital/deposit/hisrec', payload),
        depositAddress: payload => privCall('/sapi/v1/capital/deposit/address', payload),
        tradeFee: payload => privCall('/sapi/v1/asset/tradeFee', payload),
        assetDetail: payload => privCall('/sapi/v1/asset/assetDetail', payload),
        accountSnapshot: payload => privCall('/sapi/v1/accountSnapshot', payload),
        universalTransfer: payload => privCall('/sapi/v1/asset/transfer', payload, 'POST'),
        universalTransferHistory: payload => privCall('/sapi/v1/asset/transfer', payload),
        dustLog: payload => privCall('/sapi/v1/asset/dribblet', payload),
        dustTransfer: payload => privCall('/sapi/v1/asset/dust', payload, 'POST'),
        accountCoins: payload => privCall('/sapi/v1/capital/config/getall', payload),
        getBnbBurn: payload => privCall('/sapi/v1/bnbBurn', payload),
        setBnbBurn: payload => privCall('/sapi/v1/bnbBurn', payload, 'POST'),
        capitalConfigs: () => privCall('/sapi/v1/capital/config/getall'),

        // Wallet endpoints
        systemStatus: payload => optKeyCall('/sapi/v1/system/status', payload),
        accountStatus: payload => privCall('/sapi/v1/account/status', payload),
        accountApiTradingStatus: payload => privCall('/sapi/v1/account/apiTradingStatus', payload),
        walletAccountInfo: payload => privCall('/sapi/v1/account/info', payload),
        enableFastWithdrawSwitch: payload =>
            privCall('/sapi/v1/account/enableFastWithdrawSwitch', payload, 'POST'),
        disableFastWithdrawSwitch: payload =>
            privCall('/sapi/v1/account/disableFastWithdrawSwitch', payload, 'POST'),
        userAsset: payload => privCall('/sapi/v3/asset/getUserAsset', payload, 'POST'),
        walletBalance: payload => privCall('/sapi/v1/asset/wallet/balance', payload),
        assetDividend: payload => privCall('/sapi/v1/asset/assetDividend', payload),
        dustAssets: payload => privCall('/sapi/v1/asset/dust-btc', payload, 'POST'),
        dustConvert: payload => privCall('/sapi/v1/asset/dust-convert/convert', payload, 'POST'),
        dustConvertibleAssets: payload =>
            privCall('/sapi/v1/asset/dust-convert/query-convertible-assets', payload, 'POST'),
        cloudMiningHistory: payload =>
            privCall('/sapi/v1/asset/ledger-transfer/cloud-mining/queryByPage', payload),
        custodyTransferHistory: payload =>
            privCall('/sapi/v1/asset/custody/transfer-history', payload),
        spotOpenSymbolList: payload => optKeyCall('/sapi/v1/spot/open-symbol-list', payload),
        spotAssetTags: payload => optKeyCall('/sapi/v1/spot/asset/tags', payload),
        spotDelistSchedule: payload => optKeyCall('/sapi/v1/spot/delist-schedule', payload),
        depositAddressList: payload => privCall('/sapi/v1/capital/deposit/address/list', payload),
        withdrawAddressList: payload => privCall('/sapi/v1/capital/withdraw/address/list', payload),
        withdrawQuota: payload => privCall('/sapi/v1/capital/withdraw/quota', payload),
        depositCreditApply: payload =>
            privCall('/sapi/v1/capital/deposit/credit-apply', payload, 'POST'),
        addressVerifyList: payload => privCall('/sapi/v1/addressVerify/list', payload),
        travelRuleWithdraw: payload =>
            privCall('/sapi/v1/localentity/withdraw/apply', payload, 'POST'),
        travelRuleWithdrawHistory: payload =>
            privCall('/sapi/v1/localentity/withdraw/history', payload),
        travelRuleWithdrawHistoryV2: payload =>
            privCall('/sapi/v2/localentity/withdraw/history', payload),
        travelRuleDepositHistory: payload =>
            privCall('/sapi/v1/localentity/deposit/history', payload),
        travelRuleDepositHistoryV2: payload =>
            privCall('/sapi/v2/localentity/deposit/history', payload),
        travelRuleDepositProvideInfo: payload =>
            privCall('/sapi/v1/localentity/deposit/provide-info', payload, 'PUT'),
        travelRuleDepositProvideInfoV2: payload =>
            privCall('/sapi/v2/localentity/deposit/provide-info', payload, 'PUT'),
        travelRuleBrokerWithdraw: payload =>
            privCall('/sapi/v1/localentity/broker/withdraw/apply', payload, 'POST'),
        travelRuleBrokerDepositProvideInfo: payload =>
            privCall('/sapi/v1/localentity/broker/deposit/provide-info', payload, 'PUT'),
        travelRuleQuestionnaireRequirements: payload =>
            privCall('/sapi/v1/localentity/questionnaire-requirements', payload),
        travelRuleVaspList: payload => privCall('/sapi/v1/localentity/vasp', payload),
        travelRuleCountryList: payload => privCall('/sapi/v1/localentity/country/list', payload),
        travelRuleRegionList: payload => privCall('/sapi/v1/localentity/region/list', payload),

        // Convert endpoints
        convertExchangeInfo: payload => optKeyCall('/sapi/v1/convert/exchangeInfo', payload),
        convertAssetInfo: payload => privCall('/sapi/v1/convert/assetInfo', payload),
        convertGetQuote: payload => privCall('/sapi/v1/convert/getQuote', payload, 'POST'),
        convertAcceptQuote: payload => privCall('/sapi/v1/convert/acceptQuote', payload, 'POST'),
        convertOrderStatus: payload => privCall('/sapi/v1/convert/orderStatus', payload),
        convertLimitPlaceOrder: payload =>
            privCall('/sapi/v1/convert/limit/placeOrder', payload, 'POST'),
        convertLimitCancelOrder: payload =>
            privCall('/sapi/v1/convert/limit/cancelOrder', payload, 'POST'),
        convertLimitOpenOrders: payload =>
            privCall('/sapi/v1/convert/limit/queryOpenOrders', payload),

        // User Data Stream endpoints
        getDataStream: () => privCall('/api/v3/userDataStream', null, 'POST', true),
        keepDataStream: payload => privCall('/api/v3/userDataStream', payload, 'PUT', false, true),
        closeDataStream: payload =>
            privCall('/api/v3/userDataStream', payload, 'DELETE', false, true),
        marginGetListenToken: payload => privCall('/sapi/v1/userListenToken', payload, 'POST'),
        futuresGetDataStream: () => privCall('/fapi/v1/listenKey', null, 'POST', true),
        futuresKeepDataStream: payload =>
            privCall('/fapi/v1/listenKey', payload, 'PUT', false, true),
        futuresCloseDataStream: payload =>
            privCall('/fapi/v1/listenKey', payload, 'DELETE', false, true),
        deliveryGetDataStream: () => privCall('/dapi/v1/listenKey', null, 'POST', true),
        deliveryKeepDataStream: payload =>
            privCall('/dapi/v1/listenKey', payload, 'PUT', false, true),
        deliveryCloseDataStream: payload =>
            privCall('/dapi/v1/listenKey', payload, 'DELETE', false, true),

        // Futures endpoints
        futuresPing: () => pubCall('/fapi/v1/ping').then(() => true),
        futuresTime: () => pubCall('/fapi/v1/time').then(r => r.serverTime),
        futuresExchangeInfo: payload => pubCall('/fapi/v1/exchangeInfo', payload),
        futuresBook: payload => book(pubCall, payload, '/fapi/v1/depth'),
        futuresAggTrades: payload => aggTrades(pubCall, payload, '/fapi/v1/aggTrades'),
        futuresMarkPrice: payload => pubCall('/fapi/v1/premiumIndex', payload),
        futuresAllForceOrders: payload => pubCall('/fapi/v1/allForceOrders', payload),
        futuresLongShortRatio: payload =>
            pubCall('/futures/data/globalLongShortAccountRatio', payload),
        futuresCandles: payload => candles(pubCall, payload, '/fapi/v1/klines'),
        futuresMarkPriceCandles: payload => candles(pubCall, payload, '/fapi/v1/markPriceKlines'),
        futuresIndexPriceCandles: payload => candles(pubCall, payload, '/fapi/v1/indexPriceKlines'),
        futuresTrades: payload =>
            checkParams('trades', payload, ['symbol']) && pubCall('/fapi/v1/trades', payload),
        futuresDailyStats: payload => pubCall('/fapi/v1/ticker/24hr', payload),
        futuresPrices: payload =>
            pubCall('/fapi/v1/ticker/price', payload).then(r =>
                (Array.isArray(r) ? r : [r]).reduce(
                    (out, cur) => ((out[cur.symbol] = cur.price), out),
                    {},
                ),
            ),
        futuresAllBookTickers: payload =>
            pubCall('/fapi/v1/ticker/bookTicker', payload).then(r =>
                (Array.isArray(r) ? r : [r]).reduce(
                    (out, cur) => ((out[cur.symbol] = cur), out),
                    {},
                ),
            ),
        futuresFundingRate: payload =>
            checkParams('fundingRate', payload, ['symbol']) &&
            pubCall('/fapi/v1/fundingRate', payload),
        futuresOrder: payload => {
            // Check if this is a conditional order type that should be routed to algo endpoint
            const orderType = payload?.type?.toUpperCase()
            const conditionalTypes = [
                'STOP',
                'STOP_MARKET',
                'TAKE_PROFIT',
                'TAKE_PROFIT_MARKET',
                'TRAILING_STOP_MARKET',
            ]

            if (orderType && conditionalTypes.includes(orderType)) {
                // Route to algo order endpoint
                const algoPayload = { ...payload }
                if (!algoPayload.clientAlgoId) {
                    algoPayload.clientAlgoId = futuresP()
                }
                delete algoPayload.newClientOrderId
                algoPayload.algoType = 'CONDITIONAL'
                if (algoPayload.stopPrice && !algoPayload.triggerPrice) {
                    algoPayload.triggerPrice = algoPayload.stopPrice
                    delete algoPayload.stopPrice
                }
                return privCall('/fapi/v1/algoOrder', algoPayload, 'POST')
            }
            // Use regular order endpoint
            return order(privCall, payload, '/fapi/v1/order')
        },
        futuresUpdateOrder: payload => {
            if (payload && 'conditional' in payload) {
                // for now it is not supported
                // const payloadCopy = { ...payload }
                // delete payloadCopy.conditional
                // return privCall('/fapi/v1/algoOrder', payloadCopy, 'PUT')
            }
            return privCall('/fapi/v1/order', payload, 'PUT')
        },
        futuresBatchOrders: payload =>
            privCall('/fapi/v1/batchOrders', batchPayload(payload, futuresP), 'POST'),
        futuresGetOrder: payload => {
            // Check if this is a request for a conditional/algo order
            const isConditional = payload?.conditional
            const hasAlgoId = payload?.algoId || payload?.clientAlgoId
            let payloadCopy = payload
            if (payload && 'conditional' in payload) {
                payloadCopy = { ...payload }
                delete payloadCopy.conditional
            }

            if (isConditional || hasAlgoId) {
                return privCall('/fapi/v1/algoOrder', payloadCopy)
            }
            return privCall('/fapi/v1/order', payloadCopy)
        },
        futuresCancelOrder: payload => {
            // Check if this is a request for a conditional/algo order
            const isConditional = payload?.conditional
            const hasAlgoId = payload?.algoId || payload?.clientAlgoId
            let payloadCopy = payload
            if (payload && 'conditional' in payload) {
                payloadCopy = { ...payload }
                delete payloadCopy.conditional
            }

            if (isConditional || hasAlgoId) {
                return privCall('/fapi/v1/algoOrder', payloadCopy, 'DELETE')
            }
            return privCall('/fapi/v1/order', payloadCopy, 'DELETE')
        },
        futuresCancelAllOpenOrders: payload => {
            const isConditional = payload?.conditional
            let payloadCopy = payload
            if (payload && 'conditional' in payload) {
                payloadCopy = { ...payload }
                delete payloadCopy.conditional
            }

            if (isConditional) {
                return privCall('/fapi/v1/algoOpenOrders', payloadCopy, 'DELETE')
            }
            return privCall('/fapi/v1/allOpenOrders', payloadCopy, 'DELETE')
        },
        futuresCancelBatchOrders: payload => privCall('/fapi/v1/batchOrders', payload, 'DELETE'),
        futuresOpenOrders: payload => {
            const isConditional = payload?.conditional
            let payloadCopy = payload
            if (payload && 'conditional' in payload) {
                payloadCopy = { ...payload }
                delete payloadCopy.conditional
            }

            if (isConditional) {
                return privCall('/fapi/v1/openAlgoOrders', payloadCopy)
            }
            return privCall('/fapi/v1/openOrders', payloadCopy)
        },
        futuresAllOrders: payload => {
            const isConditional = payload?.conditional
            let payloadCopy = payload
            if (payload && 'conditional' in payload) {
                payloadCopy = { ...payload }
                delete payloadCopy.conditional
            }

            if (isConditional) {
                return privCall('/fapi/v1/allAlgoOrders', payloadCopy)
            }
            return privCall('/fapi/v1/allOrders', payloadCopy)
        },
        futuresPositionRisk: payload => privCall('/fapi/v2/positionRisk', payload),
        futuresLeverageBracket: payload => privCall('/fapi/v1/leverageBracket', payload),
        futuresAccountBalance: payload => privCall('/fapi/v2/balance', payload),
        futuresAccountInfo: payload => privCall('/fapi/v2/account', payload),
        futuresUserTrades: payload => privCall('/fapi/v1/userTrades', payload),
        futuresPositionMode: payload => privCall('/fapi/v1/positionSide/dual', payload),
        futuresPositionModeChange: payload =>
            privCall('/fapi/v1/positionSide/dual', payload, 'POST'),
        futuresLeverage: payload => privCall('/fapi/v1/leverage', payload, 'POST'),
        futuresMarginType: payload => privCall('/fapi/v1/marginType', payload, 'POST'),
        futuresPositionMargin: payload => privCall('/fapi/v1/positionMargin', payload, 'POST'),
        futuresMarginHistory: payload => privCall('/fapi/v1/positionMargin/history', payload),
        futuresIncome: payload => privCall('/fapi/v1/income', payload),
        getMultiAssetsMargin: payload => privCall('/fapi/v1/multiAssetsMargin', payload),
        setMultiAssetsMargin: payload => privCall('/fapi/v1/multiAssetsMargin', payload, 'POST'),
        futuresRpiDepth: payload => book(pubCall, payload, '/fapi/v1/rpiDepth'),
        futuresSymbolAdlRisk: payload => pubCall('/fapi/v1/symbolAdlRisk', payload),
        futuresCommissionRate: payload => privCall('/fapi/v1/commissionRate', payload),

        // Futures market data
        futuresTradesHistory: payload =>
            checkParams('tradesHistory', payload, ['symbol']) &&
            kCall('/fapi/v1/historicalTrades', payload),
        futuresContinuousCandles: payload => candles(pubCall, payload, '/fapi/v1/continuousKlines'),
        futuresPremiumIndexCandles: payload =>
            candles(pubCall, payload, '/fapi/v1/premiumIndexKlines'),
        futuresPriceTicker: payload => pubCall('/fapi/v2/ticker/price', payload),
        futuresFundingInfo: payload => pubCall('/fapi/v1/fundingInfo', payload),
        futuresOpenInterest: payload => pubCall('/fapi/v1/openInterest', payload),
        futuresOpenInterestHistory: payload => pubCall('/futures/data/openInterestHist', payload),
        futuresTopLongShortAccountRatio: payload =>
            pubCall('/futures/data/topLongShortAccountRatio', payload),
        futuresTopLongShortPositionRatio: payload =>
            pubCall('/futures/data/topLongShortPositionRatio', payload),
        futuresTakerBuySellVolume: payload => pubCall('/futures/data/takerlongshortRatio', payload),
        futuresBasis: payload => pubCall('/futures/data/basis', payload),
        futuresDeliveryPrice: payload => pubCall('/futures/data/delivery-price', payload),
        futuresIndexInfo: payload => pubCall('/fapi/v1/indexInfo', payload),
        futuresAssetIndex: payload => pubCall('/fapi/v1/assetIndex', payload),
        futuresConstituents: payload => pubCall('/fapi/v1/constituents', payload),
        futuresInsuranceBalance: payload => pubCall('/fapi/v1/insuranceBalance', payload),
        futuresTradingSchedule: payload => pubCall('/fapi/v1/tradingSchedule', payload),
        futuresConvertExchangeInfo: payload => pubCall('/fapi/v1/convert/exchangeInfo', payload),

        // Futures account & trade
        futuresOrderTest: payload => order(privCall, payload, '/fapi/v1/order/test'),
        futuresUpdateBatchOrders: payload =>
            privCall('/fapi/v1/batchOrders', batchPayload(payload), 'PUT'),
        futuresOrderAmendments: payload => privCall('/fapi/v1/orderAmendment', payload),
        futuresCountdownCancelAll: payload =>
            privCall('/fapi/v1/countdownCancelAll', payload, 'POST'),
        futuresOpenOrder: payload => privCall('/fapi/v1/openOrder', payload),
        futuresForceOrders: payload => privCall('/fapi/v1/forceOrders', payload),
        futuresAdlQuantile: payload => privCall('/fapi/v1/adlQuantile', payload),
        futuresPositionRiskV3: payload => privCall('/fapi/v3/positionRisk', payload),
        futuresAccountInfoV3: payload => privCall('/fapi/v3/account', payload),
        futuresAccountBalanceV3: payload => privCall('/fapi/v3/balance', payload),
        futuresAccountConfig: payload => privCall('/fapi/v1/accountConfig', payload),
        futuresSymbolConfig: payload => privCall('/fapi/v1/symbolConfig', payload),
        futuresApiTradingStatus: payload => privCall('/fapi/v1/apiTradingStatus', payload),
        futuresOrderRateLimit: payload => privCall('/fapi/v1/rateLimit/order', payload),
        futuresGetFeeBurn: payload => privCall('/fapi/v1/feeBurn', payload),
        futuresSetFeeBurn: payload => privCall('/fapi/v1/feeBurn', payload, 'POST'),
        futuresPmAccountInfo: payload => privCall('/fapi/v1/pmAccountInfo', payload),
        futuresStockContract: payload => privCall('/fapi/v1/stock/contract', payload, 'POST'),
        futuresOrderHistoryDownloadId: payload => privCall('/fapi/v1/order/asyn', payload),
        futuresOrderHistoryDownloadLink: payload => privCall('/fapi/v1/order/asyn/id', payload),
        futuresTradeHistoryDownloadId: payload => privCall('/fapi/v1/trade/asyn', payload),
        futuresTradeHistoryDownloadLink: payload => privCall('/fapi/v1/trade/asyn/id', payload),
        futuresIncomeHistoryDownloadId: payload => privCall('/fapi/v1/income/asyn', payload),
        futuresIncomeHistoryDownloadLink: payload => privCall('/fapi/v1/income/asyn/id', payload),
        futuresConvertGetQuote: payload => privCall('/fapi/v1/convert/getQuote', payload, 'POST'),
        futuresConvertAcceptQuote: payload =>
            privCall('/fapi/v1/convert/acceptQuote', payload, 'POST'),
        futuresConvertOrderStatus: payload => privCall('/fapi/v1/convert/orderStatus', payload),

        // Algo Orders (Conditional Orders)
        futuresCreateAlgoOrder: payload => algoOrder(privCall, payload, '/fapi/v1/algoOrder'),
        futuresCancelAlgoOrder: payload => privCall('/fapi/v1/algoOrder', payload, 'DELETE'),
        futuresCancelAllAlgoOpenOrders: payload =>
            privCall('/fapi/v1/algoOpenOrders', payload, 'DELETE'),
        futuresGetAlgoOrder: payload => privCall('/fapi/v1/algoOrder', payload),
        futuresGetOpenAlgoOrders: payload => privCall('/fapi/v1/openAlgoOrders', payload),
        futuresGetAllAlgoOrders: payload => privCall('/fapi/v1/allAlgoOrders', payload),

        // Delivery endpoints
        deliveryPing: () => pubCall('/dapi/v1/ping').then(() => true),
        deliveryTime: () => pubCall('/dapi/v1/time').then(r => r.serverTime),
        deliveryExchangeInfo: () => pubCall('/dapi/v1/exchangeInfo'),
        deliveryBook: payload => book(pubCall, payload, '/dapi/v1/depth'),
        deliveryAggTrades: payload => aggTrades(pubCall, payload, '/dapi/v1/aggTrades'),
        deliveryMarkPrice: payload => pubCall('/dapi/v1/premiumIndex', payload),
        deliveryAllForceOrders: payload => pubCall('/dapi/v1/allForceOrders', payload),
        deliveryLongShortRatio: payload =>
            deliveryPubCall('/futures/data/globalLongShortAccountRatio', payload),
        deliveryCandles: payload => candles(pubCall, payload, '/dapi/v1/klines'),
        deliveryMarkPriceCandles: payload => candles(pubCall, payload, '/dapi/v1/markPriceKlines'),
        deliveryIndexPriceCandles: payload =>
            candles(pubCall, payload, '/dapi/v1/indexPriceKlines'),
        deliveryTrades: payload =>
            checkParams('trades', payload, ['symbol']) && pubCall('/dapi/v1/trades', payload),
        deliveryDailyStats: payload => pubCall('/dapi/v1/ticker/24hr', payload),
        deliveryPrices: payload =>
            pubCall('/dapi/v1/ticker/price', payload).then(r =>
                (Array.isArray(r) ? r : [r]).reduce(
                    (out, cur) => ((out[cur.symbol] = cur.price), out),
                    {},
                ),
            ),
        deliveryAllBookTickers: payload =>
            pubCall('/dapi/v1/ticker/bookTicker', payload).then(r =>
                (Array.isArray(r) ? r : [r]).reduce(
                    (out, cur) => ((out[cur.symbol] = cur), out),
                    {},
                ),
            ),
        deliveryFundingRate: payload =>
            checkParams('fundingRate', payload, ['symbol']) &&
            pubCall('/dapi/v1/fundingRate', payload),
        deliveryOrder: payload => order(privCall, payload, '/dapi/v1/order'),
        deliveryBatchOrders: payload =>
            privCall('/dapi/v1/batchOrders', batchPayload(payload, futuresP), 'POST'),
        deliveryGetOrder: payload => privCall('/dapi/v1/order', payload),
        deliveryCancelOrder: payload => privCall('/dapi/v1/order', payload, 'DELETE'),
        deliveryCancelAllOpenOrders: payload =>
            privCall('/dapi/v1/allOpenOrders', payload, 'DELETE'),
        deliveryCancelBatchOrders: payload => privCall('/dapi/v1/batchOrders', payload, 'DELETE'),
        deliveryOpenOrders: payload => privCall('/dapi/v1/openOrders', payload),
        deliveryAllOrders: payload => privCall('/dapi/v1/allOrders', payload),
        deliveryPositionRisk: payload => privCall('/dapi/v1/positionRisk', payload),
        deliveryLeverageBracket: payload => privCall('/dapi/v1/leverageBracket', payload),
        deliveryAccountBalance: payload => privCall('/dapi/v1/balance', payload),
        deliveryAccountInfo: payload => privCall('/dapi/v1/account', payload),
        deliveryUserTrades: payload => privCall('/dapi/v1/userTrades', payload),
        deliveryPositionMode: payload => privCall('/dapi/v1/positionSide/dual', payload),
        deliveryPositionModeChange: payload =>
            privCall('/dapi/v1/positionSide/dual', payload, 'POST'),
        deliveryLeverage: payload => privCall('/dapi/v1/leverage', payload, 'POST'),
        deliveryMarginType: payload => privCall('/dapi/v1/marginType', payload, 'POST'),
        deliveryPositionMargin: payload => privCall('/dapi/v1/positionMargin', payload, 'POST'),
        deliveryMarginHistory: payload => privCall('/dapi/v1/positionMargin/history', payload),
        deliveryIncome: payload => privCall('/dapi/v1/income', payload),

        // Delivery market data
        deliveryTradesHistory: payload =>
            checkParams('tradesHistory', payload, ['symbol']) &&
            kCall('/dapi/v1/historicalTrades', payload),
        deliveryContinuousCandles: payload =>
            candles(pubCall, payload, '/dapi/v1/continuousKlines'),
        deliveryPremiumIndexCandles: payload =>
            candles(pubCall, payload, '/dapi/v1/premiumIndexKlines'),
        deliveryFundingInfo: payload => pubCall('/dapi/v1/fundingInfo', payload),
        deliveryOpenInterest: payload => pubCall('/dapi/v1/openInterest', payload),
        deliveryOpenInterestHistory: payload =>
            deliveryPubCall('/futures/data/openInterestHist', payload),
        deliveryTopLongShortAccountRatio: payload =>
            deliveryPubCall('/futures/data/topLongShortAccountRatio', payload),
        deliveryTopLongShortPositionRatio: payload =>
            deliveryPubCall('/futures/data/topLongShortPositionRatio', payload),
        deliveryTakerBuySellVolume: payload =>
            deliveryPubCall('/futures/data/takerBuySellVol', payload),
        deliveryBasis: payload => deliveryPubCall('/futures/data/basis', payload),
        deliveryConstituents: payload => pubCall('/dapi/v1/constituents', payload),

        // Delivery account & trade
        deliveryUpdateOrder: payload => privCall('/dapi/v1/order', payload, 'PUT'),
        deliveryUpdateBatchOrders: payload =>
            privCall('/dapi/v1/batchOrders', batchPayload(payload), 'PUT'),
        deliveryOrderAmendments: payload => privCall('/dapi/v1/orderAmendment', payload),
        deliveryCountdownCancelAll: payload =>
            privCall('/dapi/v1/countdownCancelAll', payload, 'POST'),
        deliveryOpenOrder: payload => privCall('/dapi/v1/openOrder', payload),
        deliveryForceOrders: payload => privCall('/dapi/v1/forceOrders', payload),
        deliveryAdlQuantile: payload => privCall('/dapi/v1/adlQuantile', payload),
        deliveryCreateAlgoOrder: payload => algoOrder(privCall, payload, '/dapi/v1/algoOrder'),
        deliveryCancelAlgoOrder: payload => privCall('/dapi/v1/algoOrder', payload, 'DELETE'),
        deliveryCancelAllAlgoOpenOrders: payload =>
            privCall('/dapi/v1/algoOpenOrders', payload, 'DELETE'),
        deliveryGetAlgoOrder: payload => privCall('/dapi/v1/algoOrder', payload),
        deliveryGetOpenAlgoOrders: payload => privCall('/dapi/v1/openAlgoOrders', payload),
        deliveryGetAllAlgoOrders: payload => privCall('/dapi/v1/allAlgoOrders', payload),
        deliveryLeverageBracketV2: payload => privCall('/dapi/v2/leverageBracket', payload),
        deliveryCommissionRate: payload => privCall('/dapi/v1/commissionRate', payload),
        deliveryOrderHistoryDownloadId: payload => privCall('/dapi/v1/order/asyn', payload),
        deliveryOrderHistoryDownloadLink: payload => privCall('/dapi/v1/order/asyn/id', payload),
        deliveryTradeHistoryDownloadId: payload => privCall('/dapi/v1/trade/asyn', payload),
        deliveryTradeHistoryDownloadLink: payload => privCall('/dapi/v1/trade/asyn/id', payload),
        deliveryIncomeHistoryDownloadId: payload => privCall('/dapi/v1/income/asyn', payload),
        deliveryIncomeHistoryDownloadLink: payload => privCall('/dapi/v1/income/asyn/id', payload),

        // PAPI endpoints
        papiPing: () => privCall('/papi/v1/ping'),
        papiAccount: () => privCall('/papi/v1/account'),
        papiBalance: payload => privCall('/papi/v1/balance', payload),
        papiUmOrder: payload =>
            privCall(
                '/papi/v1/um/order',
                withClientIds(payload, ['newClientOrderId'], clientIdFor('/papi/v1/um/order')),
                'POST',
            ),
        papiUmConditionalOrder: payload =>
            privCall(
                '/papi/v1/um/conditional/order',
                withClientIds(
                    payload,
                    ['newClientStrategyId'],
                    clientIdFor('/papi/v1/um/conditional/order'),
                ),
                'POST',
            ),
        papiCmOrder: payload =>
            privCall(
                '/papi/v1/cm/order',
                withClientIds(payload, ['newClientOrderId'], clientIdFor('/papi/v1/cm/order')),
                'POST',
            ),
        papiCmConditionalOrder: payload =>
            privCall(
                '/papi/v1/cm/conditional/order',
                withClientIds(
                    payload,
                    ['newClientStrategyId'],
                    clientIdFor('/papi/v1/cm/conditional/order'),
                ),
                'POST',
            ),
        papiMarginOrder: payload =>
            privCall(
                '/papi/v1/margin/order',
                withClientIds(payload, ['newClientOrderId'], clientIdFor('/papi/v1/margin/order')),
                'POST',
            ),
        papiMarginLoan: payload => privCall('/papi/v1/marginLoan', payload, 'POST'),
        papiRepayLoan: payload => privCall('/papi/v1/repayLoan', payload, 'POST'),
        papiMarginOrderOco: payload =>
            privCall(
                '/papi/v1/margin/order/oco',
                withClientIds(
                    payload,
                    ['listClientOrderId', 'limitClientOrderId', 'stopClientOrderId'],
                    spotP,
                ),
                'POST',
            ),
        papiUmCancelOrder: payload => privCall('/papi/v1/um/order', payload, 'DELETE'),
        papiUmCancelAllOpenOrders: payload =>
            privCall('/papi/v1/um/allOpenOrders', payload, 'DELETE'),
        papiUmCancelConditionalOrder: payload =>
            privCall('/papi/v1/um/conditional/order', payload, 'DELETE'),
        papiUmCancelConditionalAllOpenOrders: payload =>
            privCall('/papi/v1/um/conditional/allOpenOrders', payload, 'DELETE'),
        papiCmCancelOrder: payload => privCall('/papi/v1/cm/order', payload, 'DELETE'),
        papiCmCancelAllOpenOrders: payload =>
            privCall('/papi/v1/cm/allOpenOrders', payload, 'DELETE'),
        papiCmCancelConditionalOrder: payload =>
            privCall('/papi/v1/cm/conditional/order', payload, 'DELETE'),
        papiCmCancelConditionalAllOpenOrders: payload =>
            privCall('/papi/v1/cm/conditional/allOpenOrders', payload, 'DELETE'),
        papiMarginCancelOrder: payload => privCall('/papi/v1/margin/order', payload, 'DELETE'),
        papiMarginCancelOrderList: payload =>
            privCall('/papi/v1/margin/orderList', payload, 'DELETE'),
        papiMarginCancelAllOpenOrders: payload =>
            privCall('/papi/v1/margin/allOpenOrders', payload, 'DELETE'),
        papiUmUpdateOrder: payload => privCall('/papi/v1/um/order', payload, 'PUT'),
        papiCmUpdateOrder: payload => privCall('/papi/v1/cm/order', payload, 'PUT'),
        papiUmGetOrder: payload => privCall('/papi/v1/um/order', payload),
        papiUmGetAllOrders: payload => privCall('/papi/v1/um/allOrders', payload),
        papiUmGetOpenOrder: payload => privCall('/papi/v1/um/openOrder', payload),
        papiUmGetOpenOrders: payload => privCall('/papi/v1/um/openOrders', payload),
        papiUmGetConditionalAllOrders: payload =>
            privCall('/papi/v1/um/conditional/allOrders', payload),
        papiUmGetConditionalOpenOrders: payload =>
            privCall('/papi/v1/um/conditional/openOrders', payload),
        papiUmGetConditionalOpenOrder: payload =>
            privCall('/papi/v1/um/conditional/openOrder', payload),
        papiUmGetConditionalOrderHistory: payload =>
            privCall('/papi/v1/um/conditional/orderHistory', payload),
        papiCmGetOrder: payload => privCall('/papi/v1/cm/order', payload),
        papiCmGetAllOrders: payload => privCall('/papi/v1/cm/allOrders', payload),
        papiCmGetOpenOrder: payload => privCall('/papi/v1/cm/openOrder', payload),
        papiCmGetOpenOrders: payload => privCall('/papi/v1/cm/openOrders', payload),
        papiCmGetConditionalOpenOrders: payload =>
            privCall('/papi/v1/cm/conditional/openOrders', payload),
        papiCmGetConditionalOpenOrder: payload =>
            privCall('/papi/v1/cm/conditional/openOrder', payload),
        papiCmGetConditionalAllOrders: payload =>
            privCall('/papi/v1/cm/conditional/allOrders', payload),
        papiCmGetConditionalOrderHistory: payload =>
            privCall('/papi/v1/cm/conditional/orderHistory', payload),
        papiUmGetForceOrders: payload => privCall('/papi/v1/um/forceOrders', payload),
        papiCmGetForceOrders: payload => privCall('/papi/v1/cm/forceOrders', payload),
        papiUmGetOrderAmendment: payload => privCall('/papi/v1/um/orderAmendment', payload),
        papiCmGetOrderAmendment: payload => privCall('/papi/v1/cm/orderAmendment', payload),
        papiMarginGetForceOrders: payload => privCall('/papi/v1/margin/forceOrders', payload),
        papiUmGetUserTrades: payload => privCall('/papi/v1/um/userTrades', payload),
        papiCmGetUserTrades: payload => privCall('/papi/v1/cm/userTrades', payload),
        papiUmGetAdlQuantile: payload => privCall('/papi/v1/um/adlQuantile', payload),
        papiCmGetAdlQuantile: payload => privCall('/papi/v1/cm/adlQuantile', payload),
        papiUmFeeBurn: payload => privCall('/papi/v1/um/feeBurn', payload, 'POST'),
        papiUmGetFeeBurn: payload => privCall('/papi/v1/um/feeBurn', payload),
        papiMarginGetOrder: payload => privCall('/papi/v1/margin/order', payload),
        papiMarginGetOpenOrders: payload => privCall('/papi/v1/margin/openOrders', payload),
        papiMarginGetAllOrders: payload => privCall('/papi/v1/margin/allOrders', payload),
        papiMarginGetOrderList: payload => privCall('/papi/v1/margin/orderList', payload),
        papiMarginGetAllOrderList: payload => privCall('/papi/v1/margin/allOrderList', payload),
        papiMarginGetOpenOrderList: payload => privCall('/papi/v1/margin/openOrderList', payload),
        papiMarginGetMyTrades: payload => privCall('/papi/v1/margin/myTrades', payload),
        papiMarginRepayDebt: payload => privCall('/papi/v1/margin/repay-debt', payload, 'POST'),

        papiUmAccount: payload => privCall('/papi/v1/um/account', payload),
        papiUmAccountV2: payload => privCall('/papi/v2/um/account', payload),
        papiCmAccount: payload => privCall('/papi/v1/cm/account', payload),
        papiUmPositionRisk: payload => privCall('/papi/v1/um/positionRisk', payload),
        papiCmPositionRisk: payload => privCall('/papi/v1/cm/positionRisk', payload),
        papiUmAccountConfig: payload => privCall('/papi/v1/um/accountConfig', payload),
        papiUmSymbolConfig: payload => privCall('/papi/v1/um/symbolConfig', payload),
        papiUmLeverage: payload => privCall('/papi/v1/um/leverage', payload, 'POST'),
        papiCmLeverage: payload => privCall('/papi/v1/cm/leverage', payload, 'POST'),
        papiUmLeverageBracket: payload => privCall('/papi/v1/um/leverageBracket', payload),
        papiCmLeverageBracket: payload => privCall('/papi/v1/cm/leverageBracket', payload),
        papiUmPositionMode: payload => privCall('/papi/v1/um/positionSide/dual', payload),
        papiUmPositionModeChange: payload =>
            privCall('/papi/v1/um/positionSide/dual', payload, 'POST'),
        papiCmPositionMode: payload => privCall('/papi/v1/cm/positionSide/dual', payload),
        papiCmPositionModeChange: payload =>
            privCall('/papi/v1/cm/positionSide/dual', payload, 'POST'),
        papiUmCommissionRate: payload => privCall('/papi/v1/um/commissionRate', payload),
        papiCmCommissionRate: payload => privCall('/papi/v1/cm/commissionRate', payload),
        papiUmIncome: payload => privCall('/papi/v1/um/income', payload),
        papiCmIncome: payload => privCall('/papi/v1/cm/income', payload),
        papiUmApiTradingStatus: payload => privCall('/papi/v1/um/apiTradingStatus', payload),
        papiOrderRateLimit: payload => privCall('/papi/v1/rateLimit/order', payload),
        papiUmAlgoOrder: payload => algoOrder(privCall, payload, '/papi/v1/um/algo/order'),
        papiCmAlgoOrder: payload => algoOrder(privCall, payload, '/papi/v1/cm/algo/order'),
        papiUmCancelAlgoOrder: payload => privCall('/papi/v1/um/algo/order', payload, 'DELETE'),
        papiCmCancelAlgoOrder: payload => privCall('/papi/v1/cm/algo/order', payload, 'DELETE'),
        papiUmCancelAllAlgoOpenOrders: payload =>
            privCall('/papi/v1/um/algo/allOpenOrders', payload, 'DELETE'),
        papiCmCancelAllAlgoOpenOrders: payload =>
            privCall('/papi/v1/cm/algo/allOpenOrders', payload, 'DELETE'),
        papiUmGetAlgoOrder: payload => privCall('/papi/v1/um/algo/algoOrder', payload),
        papiCmGetAlgoOrder: payload => privCall('/papi/v1/cm/algo/algoOrder', payload),
        papiUmGetOpenAlgoOrders: payload => privCall('/papi/v1/um/algo/openAlgoOrders', payload),
        papiCmGetOpenAlgoOrders: payload => privCall('/papi/v1/cm/algo/openAlgoOrders', payload),
        papiUmGetAllAlgoOrders: payload => privCall('/papi/v1/um/algo/allAlgoOrders', payload),
        papiCmGetAllAlgoOrders: payload => privCall('/papi/v1/cm/algo/allAlgoOrders', payload),
        papiUmStockContract: payload => privCall('/papi/v1/um/stock/contract', payload, 'POST'),
        papiMarginMaxBorrow: payload => privCall('/papi/v1/margin/maxBorrowable', payload),
        papiMarginMaxWithdraw: payload => privCall('/papi/v1/margin/maxWithdraw', payload),
        papiMarginLoanHistory: payload => privCall('/papi/v1/margin/marginLoan', payload),
        papiMarginRepayHistory: payload => privCall('/papi/v1/margin/repayLoan', payload),
        papiMarginInterestHistory: payload =>
            privCall('/papi/v1/margin/marginInterestHistory', payload),
        papiNegativeBalanceInterestHistory: payload =>
            privCall('/papi/v1/portfolio/interest-history', payload),
        papiNegativeBalanceExchangeRecord: payload =>
            privCall('/papi/v1/portfolio/negative-balance-exchange-record', payload),
        papiRepayFuturesNegativeBalance: payload =>
            privCall('/papi/v1/repay-futures-negative-balance', payload, 'POST'),
        papiGetAutoRepayFutures: payload => privCall('/papi/v1/repay-futures-switch', payload),
        papiSetAutoRepayFutures: payload =>
            privCall('/papi/v1/repay-futures-switch', payload, 'POST'),
        papiBnbTransfer: payload => privCall('/papi/v1/bnb-transfer', payload, 'POST'),
        papiAutoCollection: payload => privCall('/papi/v1/auto-collection', payload, 'POST'),
        papiAssetCollection: payload => privCall('/papi/v1/asset-collection', payload, 'POST'),
        papiUmOrderHistoryDownloadId: payload => privCall('/papi/v1/um/order/asyn', payload),
        papiUmOrderHistoryDownloadLink: payload => privCall('/papi/v1/um/order/asyn/id', payload),
        papiUmTradeHistoryDownloadId: payload => privCall('/papi/v1/um/trade/asyn', payload),
        papiUmTradeHistoryDownloadLink: payload => privCall('/papi/v1/um/trade/asyn/id', payload),
        papiUmIncomeHistoryDownloadId: payload => privCall('/papi/v1/um/income/asyn', payload),
        papiUmIncomeHistoryDownloadLink: payload => privCall('/papi/v1/um/income/asyn/id', payload),
        papiCmOrderHistoryDownloadId: payload => privCall('/papi/v1/cm/order/asyn', payload),
        papiCmOrderHistoryDownloadLink: payload => privCall('/papi/v1/cm/order/asyn/id', payload),
        papiCmTradeHistoryDownloadId: payload => privCall('/papi/v1/cm/trade/asyn', payload),
        papiCmTradeHistoryDownloadLink: payload => privCall('/papi/v1/cm/trade/asyn/id', payload),
        papiCmIncomeHistoryDownloadId: payload => privCall('/papi/v1/cm/income/asyn', payload),
        papiCmIncomeHistoryDownloadLink: payload => privCall('/papi/v1/cm/income/asyn/id', payload),
        papiGetDataStream: () => streamCall('/papi/v1/listenKey', null, 'POST'),
        papiKeepDataStream: () => streamCall('/papi/v1/listenKey', null, 'PUT'),
        papiCloseDataStream: () => streamCall('/papi/v1/listenKey', null, 'DELETE'),

        // Margin endpoints
        marginAllOrders: payload => privCall('/sapi/v1/margin/allOrders', payload),
        marginOrder: payload => order(privCall, payload, '/sapi/v1/margin/order'),
        marginOrderOco: payload => orderOco(privCall, payload, '/sapi/v1/margin/order/oco'),
        marginGetOrder: payload => privCall('/sapi/v1/margin/order', payload),
        marginGetOrderOco: payload => privCall('/sapi/v1/margin/orderList', payload),
        marginCancelOrder: payload => privCall('/sapi/v1/margin/order', payload, 'DELETE'),
        marginOpenOrders: payload => privCall('/sapi/v1/margin/openOrders', payload),
        marginCancelOpenOrders: payload =>
            privCall('/sapi/v1/margin/openOrders', payload, 'DELETE'),
        marginAccountInfo: payload => privCall('/sapi/v1/margin/account', payload),
        marginMyTrades: payload => privCall('/sapi/v1/margin/myTrades', payload),
        // `/sapi/v1/margin/loan` and `/sapi/v1/margin/repay` were replaced by `borrow-repay`
        marginRepay: payload =>
            privCall(
                '/sapi/v1/margin/borrow-repay',
                { isIsolated: 'FALSE', ...payload, type: 'REPAY' },
                'POST',
            ),
        marginLoan: payload =>
            privCall(
                '/sapi/v1/margin/borrow-repay',
                { isIsolated: 'FALSE', ...payload, type: 'BORROW' },
                'POST',
            ),
        marginCapitalFlow: payload => privCall('/sapi/v1/margin/capital-flow', payload),
        marginInterestHistory: payload => privCall('/sapi/v1/margin/interestHistory', payload),
        marginIsolatedAccount: payload => privCall('/sapi/v1/margin/isolated/account', payload),
        marginMaxBorrow: payload => privCall('/sapi/v1/margin/maxBorrowable', payload),
        marginCreateIsolated: payload =>
            privCall('/sapi/v1/margin/isolated/create', payload, 'POST'),
        marginIsolatedTransfer: payload =>
            privCall('/sapi/v1/margin/isolated/transfer', payload, 'POST'),
        marginIsolatedTransferHistory: payload =>
            privCall('/sapi/v1/margin/isolated/transfer', payload),
        disableMarginAccount: payload =>
            privCall('/sapi/v1/margin/isolated/account', payload, 'DELETE'),
        enableMarginAccount: payload =>
            privCall('/sapi/v1/margin/isolated/account', payload, 'POST'),
        isolatedMarginAllPairs: payload => privCall('/sapi/v1/margin/isolated/allPairs', payload),
        isolatedMarginAccount: payload => privCall('/sapi/v1/margin/isolated/account', payload),
        marginAccount: () => privCall('/sapi/v1/margin/account'),

        marginBorrowRepay: payload => privCall('/sapi/v1/margin/borrow-repay', payload, 'POST'),
        marginBorrowRepayHistory: payload => privCall('/sapi/v1/margin/borrow-repay', payload),
        marginTransferHistory: payload => privCall('/sapi/v1/margin/transfer', payload),
        marginMaxTransferable: payload => privCall('/sapi/v1/margin/maxTransferable', payload),
        marginSetMaxLeverage: payload => privCall('/sapi/v1/margin/max-leverage', payload, 'POST'),
        marginTradeCoeff: payload => privCall('/sapi/v1/margin/tradeCoeff', payload),
        marginCapitalFlowV2: payload => privCall('/sapi/v2/margin/capital-flow', payload),
        marginCrossFeeData: payload => privCall('/sapi/v1/margin/crossMarginData', payload),
        marginIsolatedFeeData: payload => privCall('/sapi/v1/margin/isolatedMarginData', payload),
        marginIsolatedAccountLimit: payload =>
            privCall('/sapi/v1/margin/isolated/accountLimit', payload),
        marginIsolatedTier: payload => privCall('/sapi/v1/margin/isolatedMarginTier', payload),
        marginNextHourlyInterestRate: payload =>
            privCall('/sapi/v1/margin/next-hourly-interest-rate', payload),
        marginInterestRateHistory: payload =>
            privCall('/sapi/v1/margin/interestRateHistory', payload),
        marginAllAssets: payload => optKeyCall('/sapi/v1/margin/allAssets', payload),
        marginAllPairs: payload => optKeyCall('/sapi/v1/margin/allPairs', payload),
        marginPriceIndex: payload => optKeyCall('/sapi/v1/margin/priceIndex', payload),
        marginCrossCollateralRatio: payload =>
            optKeyCall('/sapi/v1/margin/crossMarginCollateralRatio', payload),
        marginLeverageBracket: payload => optKeyCall('/sapi/v1/margin/leverageBracket', payload),
        marginRiskBasedLiquidationRatio: payload =>
            optKeyCall('/sapi/v1/margin/risk-based-liquidation-ratio', payload),
        marginRestrictedAssets: payload => optKeyCall('/sapi/v1/margin/restricted-asset', payload),
        marginAvailableInventory: payload =>
            privCall('/sapi/v1/margin/available-inventory', payload),
        marginDelistSchedule: payload => optKeyCall('/sapi/v1/margin/delist-schedule', payload),
        marginListSchedule: payload => optKeyCall('/sapi/v1/margin/list-schedule', payload),
        marginLimitPricePairs: payload => optKeyCall('/sapi/v1/margin/limit-price-pairs', payload),
        marginOrderOto: payload =>
            orderList(privCall, payload, '/sapi/v1/margin/order/oto', ['working', 'pending']),
        marginOrderOtoco: payload =>
            orderList(privCall, payload, '/sapi/v1/margin/order/otoco', [
                'working',
                'pendingAbove',
                'pendingBelow',
            ]),
        marginCancelOrderOco: payload => privCall('/sapi/v1/margin/orderList', payload, 'DELETE'),
        marginAllOrdersOco: payload => privCall('/sapi/v1/margin/allOrderList', payload),
        marginOpenOrdersOco: payload => privCall('/sapi/v1/margin/openOrderList', payload),
        marginOpenOrdersOto: payload => privCall('/sapi/v1/margin/oto/openOrderList', payload),
        marginOrderRateLimit: payload => privCall('/sapi/v1/margin/rateLimit/order', payload),
        marginMyPreventedMatches: payload =>
            privCall('/sapi/v1/margin/myPreventedMatches', payload),
        marginForceLiquidationRecord: payload =>
            privCall('/sapi/v1/margin/forceLiquidationRec', payload),
        marginManualLiquidation: payload =>
            privCall('/sapi/v1/margin/manual-liquidation', payload, 'POST'),
        marginSmallLiabilityExchangeCoins: payload =>
            privCall('/sapi/v1/margin/exchange-small-liability', payload),
        marginSmallLiabilityExchange: payload =>
            privCall('/sapi/v1/margin/exchange-small-liability', payload, 'POST'),
        marginSmallLiabilityExchangeHistory: payload =>
            privCall('/sapi/v1/margin/exchange-small-liability-history', payload),
        marginLiquidationLoan: payload => privCall('/sapi/v1/margin/liquidation-loan', payload),
        marginLiquidationLoanRepay: payload =>
            privCall('/sapi/v1/margin/liquidation-loan/repay', payload, 'POST'),
        marginLiquidationLoanRepayHistory: payload =>
            privCall('/sapi/v1/margin/liquidation-loan/repay-history', payload),
        marginCreateSpecialKey: payload => privCall('/sapi/v1/margin/apiKey', payload, 'POST'),
        marginGetSpecialKey: payload => privCall('/sapi/v1/margin/apiKey', payload),
        marginSpecialKeyList: payload => privCall('/sapi/v1/margin/api-key-list', payload),
        marginDeleteSpecialKey: payload => privCall('/sapi/v1/margin/apiKey', payload, 'DELETE'),
        marginEditSpecialKeyIp: payload => privCall('/sapi/v1/margin/apiKey/ip', payload, 'PUT'),
        marginExitSpecialKeyMode: payload =>
            privCall('/sapi/v1/margin/exit-special-key-mode', payload, 'POST'),
        marginGetDataStream: () => streamCall('/sapi/v1/margin/listen-key', null, 'POST'),
        marginKeepDataStream: payload => streamCall('/sapi/v1/margin/listen-key', payload, 'PUT'),
        marginCloseDataStream: payload =>
            streamCall('/sapi/v1/margin/listen-key', payload, 'DELETE'),
        marginGetDataStreamV2: payload => streamCall('/sapi/v2/margin/listen-key', payload, 'POST'),
        marginKeepDataStreamV2: payload => streamCall('/sapi/v2/margin/listen-key', payload, 'PUT'),
        marginCloseDataStreamV2: payload =>
            streamCall('/sapi/v2/margin/listen-key', payload, 'DELETE'),

        // Portfolio Margin endpoints
        portfolioMarginAccountInfo: () => privCall('/sapi/v1/portfolio/account'),
        portfolioMarginCollateralRate: () => privCall('/sapi/v1/portfolio/collateralRate'),
        portfolioMarginLoan: payload => privCall('/sapi/v1/portfolio/pmLoan', payload),
        portfolioMarginLoanRepay: payload => privCall('/sapi/v1/portfolio/repay', payload, 'POST'),
        portfolioMarginInterestHistory: payload =>
            privCall('/sapi/v1/portfolio/interest-history', payload),

        portfolioMarginSpanAccountInfo: payload => privCall('/sapi/v2/portfolio/account', payload),
        portfolioMarginBalance: payload => privCall('/sapi/v1/portfolio/balance', payload),
        portfolioMarginTieredCollateralRate: payload =>
            privCall('/sapi/v2/portfolio/collateralRate', payload),
        portfolioMarginRetailCollateralRate: payload =>
            optKeyCall('/sapi/v2/portfolio/retail/collateralRate', payload),
        portfolioMarginAssetIndexPrice: payload =>
            optKeyCall('/sapi/v1/portfolio/asset-index-price', payload),
        portfolioMarginAssetLeverage: payload =>
            privCall('/sapi/v1/portfolio/margin-asset-leverage', payload),
        portfolioMarginLoanRepayHistory: payload =>
            privCall('/sapi/v1/portfolio/pmloan-history', payload),
        portfolioMarginBnbTransfer: payload =>
            privCall('/sapi/v1/portfolio/bnb-transfer', payload, 'POST'),
        portfolioMarginGetAutoRepayFutures: payload =>
            privCall('/sapi/v1/portfolio/repay-futures-switch', payload),
        portfolioMarginSetAutoRepayFutures: payload =>
            privCall('/sapi/v1/portfolio/repay-futures-switch', payload, 'POST'),
        portfolioMarginRepayFuturesNegativeBalance: payload =>
            privCall('/sapi/v1/portfolio/repay-futures-negative-balance', payload, 'POST'),
        portfolioMarginAutoCollection: payload =>
            privCall('/sapi/v1/portfolio/auto-collection', payload, 'POST'),
        portfolioMarginAssetCollection: payload =>
            privCall('/sapi/v1/portfolio/asset-collection', payload, 'POST'),
        portfolioMarginGetMarginCallLevel: payload =>
            privCall('/sapi/v1/portfolio/margin-call-level', payload),
        portfolioMarginSetMarginCallLevel: payload =>
            privCall('/sapi/v1/portfolio/margin-call-level', payload, 'POST'),
        portfolioMarginDeleteMarginCallLevel: payload =>
            privCall('/sapi/v1/portfolio/margin-call-level', payload, 'DELETE'),
        portfolioMarginGetDeltaMode: payload => privCall('/sapi/v1/portfolio/delta-mode', payload),
        portfolioMarginSetDeltaMode: payload =>
            privCall('/sapi/v1/portfolio/delta-mode', payload, 'POST'),
        portfolioMarginEarnAssetBalance: payload =>
            privCall('/sapi/v1/portfolio/earn-asset-balance', payload),
        portfolioMarginEarnAssetTransfer: payload =>
            privCall('/sapi/v1/portfolio/earn-asset-transfer', payload, 'POST'),

        // Savings endpoints
        savingsAccount: payload => privCall('/sapi/v1/lending/union/account', payload),
        savingsPurchase: payload => privCall('/sapi/v1/lending/union/purchase', payload, 'POST'),
        savingsRedeem: payload => privCall('/sapi/v1/lending/union/redeem', payload, 'POST'),
        fundingWallet: payload => privCall('/sapi/v1/asset/get-funding-asset', payload, 'POST'),
        convertTradeFlow: payload => privCall('/sapi/v1/convert/tradeFlow', payload),
        rebateTaxQuery: () => privCall('/sapi/v1/rebate/taxQuery'),
        payTradeHistory: payload => privCall('/sapi/v1/pay/transactions', payload),
        apiRestrictions: payload => privCall('/sapi/v1/account/apiRestrictions', payload),

        // Mining endpoints
        miningHashrateResaleRequest: payload =>
            privCall('/sapi/v1/mining/hash-transfer/config', payload, 'POST'),
        miningHashrateResaleCancel: payload =>
            privCall('/sapi/v1/mining/hash-transfer/config/cancel', payload, 'POST'),
        miningStatistics: payload => privCall('/sapi/v1/mining/statistics/user/status', payload),

        miningAlgorithms: payload => optKeyCall('/sapi/v1/mining/pub/algoList', payload),
        miningCoinName: payload => optKeyCall('/sapi/v1/mining/pub/coinList', payload),
        miningWorkerList: payload => privCall('/sapi/v1/mining/worker/list', payload),
        miningDetails: payload => privCall('/sapi/v1/mining/worker/detail', payload),
        miningEarnings: payload => privCall('/sapi/v1/mining/payment/list', payload),
        miningPaymentList: payload => privCall('/sapi/v1/mining/payment/list', payload),
        miningExtraBonusList: payload => privCall('/sapi/v1/mining/payment/other', payload),
        miningAccountEarning: payload => privCall('/sapi/v1/mining/payment/uid', payload),
        miningAccountList: payload => privCall('/sapi/v1/mining/statistics/user/list', payload),
        miningHashrateResaleList: payload =>
            privCall('/sapi/v1/mining/hash-transfer/config/details/list', payload),
        miningHashrateResaleDetails: payload =>
            privCall('/sapi/v1/mining/hash-transfer/profit/details', payload),

        // Utility endpoints
        privateRequest: (method, url, payload) => privCall(url, payload, method),
        publicRequest: (method, url, payload) => pubCall(url, payload, method),
    }
}
