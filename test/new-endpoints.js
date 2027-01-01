/**
 * Live tests (Binance demo trading environment) for the endpoints added from the
 * official REST catalogue: spot order lists / amend, market data, USDⓈ-M and COIN-M
 * futures account, statistics and algo orders.
 *
 * Statistics under `/futures/data/*` are not served by the demo environment, so they
 * are exercised against the production public API (no credentials involved).
 *
 * To run these tests:
 * 1. Optionally set API_KEY / API_SECRET (demo trading keys)
 * 2. Run: npm test test/new-endpoints.js
 */

import test from 'ava'

import Binance from 'index'

import { checkFields } from './utils'
import { binanceConfig, binancePublicConfig, hasTestCredentials } from './config'

const SPOT = 'BTCUSDT'
const DELIVERY = 'BTCUSD_PERP'

const publicClient = Binance(binancePublicConfig)
const demoPublicClient = Binance({ ...binancePublicConfig, testnet: true })

// ===== Spot market data =====

test('[NEW][SPOT] executionRules', async t => {
    const res = await demoPublicClient.executionRules({ symbol: SPOT })
    t.true(Array.isArray(res.symbolRules))
    t.is(res.symbolRules[0].symbol, SPOT)
})

test('[NEW][SPOT] uiCandles', async t => {
    const res = await demoPublicClient.uiCandles({ symbol: SPOT, interval: '1h', limit: 2 })
    t.is(res.length, 2)
    checkFields(t, res[0], ['openTime', 'open', 'high', 'low', 'close', 'volume'])
})

test('[NEW][SPOT] ticker24hr / tickerPrice / bookTicker', async t => {
    checkFields(t, await demoPublicClient.ticker24hr({ symbol: SPOT }), ['symbol', 'lastPrice'])
    checkFields(t, await demoPublicClient.tickerPrice({ symbol: SPOT }), ['symbol', 'price'])
    checkFields(t, await demoPublicClient.bookTicker({ symbol: SPOT }), ['bidPrice', 'askPrice'])
})

test('[NEW][SPOT] rollingWindowTicker / tradingDayTicker', async t => {
    const rolling = await demoPublicClient.rollingWindowTicker({ symbol: SPOT, windowSize: '4h' })
    checkFields(t, rolling, ['symbol', 'priceChange', 'openTime', 'closeTime'])
    const day = await demoPublicClient.tradingDayTicker({ symbol: SPOT })
    checkFields(t, day, ['symbol', 'priceChange', 'lastPrice'])
})

test('[NEW][SPOT] referencePrice / referencePriceCalculation', async t => {
    checkFields(t, await demoPublicClient.referencePrice({ symbol: SPOT }), ['symbol'])
    const calc = await demoPublicClient.referencePriceCalculation({ symbol: SPOT })
    checkFields(t, calc, ['symbol', 'calculationType'])
})

test('[NEW][SPOT] list params are accepted as arrays', async t => {
    const res = await demoPublicClient.exchangeInfo({ symbols: [SPOT, 'ETHUSDT'] })
    t.deepEqual(res.symbols.map(s => s.symbol).sort(), [SPOT, 'ETHUSDT'].sort())
    const tickers = await demoPublicClient.allBookTickers({ symbol: SPOT })
    t.deepEqual(Object.keys(tickers), [SPOT])
})

// ===== Futures / delivery market data =====

test('[NEW][FUTURES] market data', async t => {
    const c = demoPublicClient
    const candles = await c.futuresContinuousCandles({
        pair: SPOT,
        contractType: 'PERPETUAL',
        interval: '1h',
        limit: 2,
    })
    checkFields(t, candles[0], ['openTime', 'open', 'close'])
    t.is((await c.futuresPremiumIndexCandles({ symbol: SPOT, interval: '1h', limit: 2 })).length, 2)
    checkFields(t, await c.futuresPriceTicker({ symbol: SPOT }), ['symbol', 'price', 'time'])
    checkFields(t, await c.futuresOpenInterest({ symbol: SPOT }), ['symbol', 'openInterest'])
    t.true(Array.isArray(await c.futuresFundingInfo()))
    checkFields(t, await c.futuresConstituents({ symbol: SPOT }), ['symbol', 'constituents'])
    t.true(Array.isArray(await c.futuresIndexInfo()))
    t.truthy(await c.futuresTradingSchedule())
})

test('[NEW][FUTURES] statistics (/futures/data)', async t => {
    const c = publicClient
    const q = { symbol: SPOT, period: '5m', limit: 2 }
    checkFields(t, (await c.futuresOpenInterestHistory(q))[0], ['symbol', 'sumOpenInterest'])
    checkFields(t, (await c.futuresTopLongShortAccountRatio(q))[0], ['longShortRatio'])
    checkFields(t, (await c.futuresTopLongShortPositionRatio(q))[0], ['longShortRatio'])
    checkFields(t, (await c.futuresTakerBuySellVolume(q))[0], ['buySellRatio'])
    const basis = await c.futuresBasis({
        pair: SPOT,
        contractType: 'PERPETUAL',
        period: '5m',
        limit: 2,
    })
    checkFields(t, basis[0], ['basis', 'indexPrice'])
    t.true(Array.isArray(await c.futuresDeliveryPrice({ pair: SPOT })))
})

test('[NEW][DELIVERY] market data', async t => {
    const c = demoPublicClient
    const candles = await c.deliveryContinuousCandles({
        pair: 'BTCUSD',
        contractType: 'PERPETUAL',
        interval: '1h',
        limit: 2,
    })
    checkFields(t, candles[0], ['openTime', 'open', 'close', 'baseVolume'])
    t.is(
        (await c.deliveryPremiumIndexCandles({ symbol: DELIVERY, interval: '1h', limit: 2 }))
            .length,
        2,
    )
    checkFields(t, await c.deliveryOpenInterest({ symbol: DELIVERY }), ['symbol', 'openInterest'])
    checkFields(t, await c.deliveryConstituents({ symbol: 'BTCUSD' }), ['constituents'])
    t.deepEqual(Object.keys(await c.deliveryPrices({ symbol: DELIVERY })), [DELIVERY])
})

test('[NEW][DELIVERY] statistics (/futures/data) hit the COIN-M host', async t => {
    const c = publicClient
    const q = { pair: 'BTCUSD', period: '5m', limit: 2 }
    checkFields(t, (await c.deliveryLongShortRatio(q))[0], ['pair', 'longShortRatio'])
    checkFields(t, (await c.deliveryTopLongShortAccountRatio(q))[0], ['pair', 'longShortRatio'])
    checkFields(t, (await c.deliveryTopLongShortPositionRatio(q))[0], ['pair', 'longShortRatio'])
    const withType = { ...q, contractType: 'PERPETUAL' }
    checkFields(t, (await c.deliveryOpenInterestHistory(withType))[0], ['pair', 'sumOpenInterest'])
    checkFields(t, (await c.deliveryTakerBuySellVolume(withType))[0], ['pair', 'takerBuyVol'])
    checkFields(t, (await c.deliveryBasis(withType))[0], ['pair', 'basis'])
})

// ===== Authenticated =====

const main = () => {
    if (!hasTestCredentials()) {
        return test('[NEW] ⚠️  Skipping authenticated tests.', t => {
            t.log('Provide an API_KEY and API_SECRET to run these tests.')
            t.pass()
        })
    }

    const client = Binance(binanceConfig)

    const spotPrice = async mult => {
        const { price } = await client.tickerPrice({ symbol: SPOT })
        return (Number(price) * mult).toFixed(2)
    }
    const futuresPrice = async mult => {
        const { price } = await client.futuresPriceTicker({ symbol: SPOT })
        return (Number(price) * mult).toFixed(1)
    }
    const deliveryPrice = async mult => {
        const prices = await client.deliveryPrices({ symbol: DELIVERY })
        return (Number(prices[DELIVERY]) * mult).toFixed(1)
    }

    test.serial('[NEW][SPOT] account queries', async t => {
        checkFields(t, await client.accountCommission({ symbol: SPOT }), ['standardCommission'])
        checkFields(t, await client.myFilters({ symbol: SPOT }), ['symbolFilters'])
        t.true(Array.isArray(await client.orderRateLimit()))
        t.true(Array.isArray(await client.openOrderLists()))
        t.true(Array.isArray(await client.myAllocations({ symbol: SPOT })))
        t.true(Array.isArray(await client.myPreventedMatches({ symbol: SPOT, orderId: 1 })))
    })

    test.serial(
        '[NEW][SPOT] orderListOto / orderListOtoco / orderListOpo / orderListOpoco',
        async t => {
            const working = {
                symbol: SPOT,
                workingType: 'LIMIT',
                workingSide: 'BUY',
                workingPrice: await spotPrice(0.9),
                workingQuantity: '0.001',
                workingTimeInForce: 'GTC',
            }
            const pendingOco = {
                pendingSide: 'SELL',
                pendingAboveType: 'LIMIT_MAKER',
                pendingAbovePrice: await spotPrice(1.1),
                pendingBelowType: 'STOP_LOSS_LIMIT',
                pendingBelowStopPrice: await spotPrice(0.85),
                pendingBelowPrice: await spotPrice(0.84),
                pendingBelowTimeInForce: 'GTC',
            }
            const pendingLimit = {
                pendingType: 'LIMIT',
                pendingSide: 'SELL',
                pendingPrice: await spotPrice(1.1),
                pendingTimeInForce: 'GTC',
            }
            const cases = [
                ['orderListOto', { ...working, ...pendingLimit, pendingQuantity: '0.001' }],
                ['orderListOtoco', { ...working, ...pendingOco, pendingQuantity: '0.001' }],
                ['orderListOpo', { ...working, ...pendingLimit }],
                ['orderListOpoco', { ...working, ...pendingOco }],
            ]
            for (const [method, payload] of cases) {
                const res = await client[method](payload)
                try {
                    checkFields(t, res, ['orderListId', 'contingencyType', 'orders'])
                    t.true(res.listClientOrderId.startsWith('x-'), method)
                } finally {
                    await client.cancelOrderOco({ symbol: SPOT, orderListId: res.orderListId })
                }
            }
        },
    )

    test.serial('[NEW][SPOT] orderAmendKeepPriority / orderAmendments', async t => {
        const order = await client.order({
            symbol: SPOT,
            side: 'BUY',
            type: 'LIMIT',
            quantity: '0.002',
            price: await spotPrice(0.9),
        })
        try {
            const amended = await client.orderAmendKeepPriority({
                symbol: SPOT,
                orderId: order.orderId,
                newQty: '0.001',
            })
            t.is(Number(amended.amendedOrder.qty), 0.001)
            const history = await client.orderAmendments({ symbol: SPOT, orderId: order.orderId })
            t.is(history.length, 1)
        } finally {
            await client.cancelOrder({ symbol: SPOT, orderId: order.orderId })
        }
    })

    test.serial('[NEW][FUTURES] account queries', async t => {
        checkFields(t, await client.futuresAccountInfoV3(), ['totalWalletBalance', 'assets'])
        t.true(Array.isArray(await client.futuresAccountBalanceV3()))
        t.true(Array.isArray(await client.futuresPositionRiskV3({ symbol: SPOT })))
        checkFields(t, await client.futuresAccountConfig(), ['canTrade', 'dualSidePosition'])
        checkFields(t, (await client.futuresSymbolConfig({ symbol: SPOT }))[0], ['leverage'])
        t.true(Array.isArray(await client.futuresOrderRateLimit()))
        checkFields(t, await client.futuresGetFeeBurn(), ['feeBurn'])
        checkFields(t, await client.futuresApiTradingStatus(), ['indicators'])
        t.true(Array.isArray(await client.futuresForceOrders({ symbol: SPOT })))
        t.true(Array.isArray(await client.futuresTradesHistory({ symbol: SPOT, limit: 5 })))
        t.truthy(await client.futuresAdlQuantile({ symbol: SPOT }))
    })

    test.serial('[NEW][FUTURES] futuresOrderTest', async t => {
        const res = await client.futuresOrderTest({
            symbol: SPOT,
            side: 'BUY',
            type: 'LIMIT',
            quantity: '0.01',
            price: await futuresPrice(0.8),
        })
        t.truthy(res)
    })

    test.serial('[NEW][FUTURES] batch place (array) / modify / amendments / countdown', async t => {
        const [order] = await client.futuresBatchOrders({
            batchOrders: [
                {
                    symbol: SPOT,
                    side: 'BUY',
                    type: 'LIMIT',
                    quantity: 0.01,
                    price: Number(await futuresPrice(0.8)),
                    timeInForce: 'GTC',
                },
            ],
        })
        t.truthy(order.orderId, JSON.stringify(order))
        try {
            const newPrice = await futuresPrice(0.78)
            const [modified] = await client.futuresUpdateBatchOrders({
                batchOrders: [
                    {
                        orderId: order.orderId,
                        symbol: SPOT,
                        side: 'BUY',
                        quantity: 0.01,
                        price: newPrice,
                    },
                ],
            })
            t.is(Number(modified.price), Number(newPrice), JSON.stringify(modified))

            const open = await client.futuresOpenOrder({ symbol: SPOT, orderId: order.orderId })
            t.is(String(open.orderId), String(order.orderId))

            const amendments = await client.futuresOrderAmendments({
                symbol: SPOT,
                orderId: order.orderId,
            })
            t.true(amendments.length >= 1)

            const countdown = await client.futuresCountdownCancelAll({
                symbol: SPOT,
                countdownTime: 10000,
            })
            t.is(String(countdown.countdownTime), '10000')
            await client.futuresCountdownCancelAll({ symbol: SPOT, countdownTime: 0 })
        } finally {
            const [canceled] = await client.futuresCancelBatchOrders({
                symbol: SPOT,
                orderIdList: [order.orderId],
            })
            t.is(canceled.status, 'CANCELED')
        }
    })

    test.serial('[NEW][DELIVERY] account queries', async t => {
        checkFields(t, await client.deliveryCommissionRate({ symbol: DELIVERY }), [
            'makerCommissionRate',
        ])
        const brackets = await client.deliveryLeverageBracketV2({ symbol: DELIVERY })
        checkFields(t, brackets[0], ['symbol', 'brackets'])
        t.true(Array.isArray(await client.deliveryForceOrders({ symbol: DELIVERY })))
        t.true(Array.isArray(await client.deliveryTradesHistory({ symbol: DELIVERY, limit: 5 })))
        t.truthy(await client.deliveryAdlQuantile({ symbol: DELIVERY }))
        t.true(Array.isArray(await client.deliveryGetAllAlgoOrders({ symbol: DELIVERY })))
    })

    test.serial('[NEW][DELIVERY] modify order / batch modify / amendments', async t => {
        const order = await client.deliveryOrder({
            symbol: DELIVERY,
            side: 'BUY',
            type: 'LIMIT',
            quantity: 1,
            price: await deliveryPrice(0.8),
        })
        try {
            const price = await deliveryPrice(0.79)
            const modified = await client.deliveryUpdateOrder({
                symbol: DELIVERY,
                side: 'BUY',
                orderId: order.orderId,
                quantity: 1,
                price,
            })
            t.is(Number(modified.price), Number(price))

            const batchPrice = await deliveryPrice(0.78)
            const [batch] = await client.deliveryUpdateBatchOrders({
                batchOrders: [
                    {
                        orderId: order.orderId,
                        symbol: DELIVERY,
                        side: 'BUY',
                        quantity: 1,
                        price: batchPrice,
                    },
                ],
            })
            t.is(Number(batch.price), Number(batchPrice), JSON.stringify(batch))

            const open = await client.deliveryOpenOrder({
                symbol: DELIVERY,
                orderId: order.orderId,
            })
            t.is(String(open.orderId), String(order.orderId))
            t.is(Number(open.price), Number(batchPrice))

            const amendments = await client.deliveryOrderAmendments({
                symbol: DELIVERY,
                orderId: order.orderId,
            })
            // The demo environment currently returns an empty history for COIN-M orders even after
            // accepted changes, so only check the entries it does return.
            t.true(Array.isArray(amendments))
            amendments.forEach(amendment => {
                t.is(String(amendment.orderId), String(order.orderId))
            })
        } finally {
            await client.deliveryCancelBatchOrders({
                symbol: DELIVERY,
                orderIdList: [order.orderId],
            })
        }
    })

    test.serial('[NEW][DELIVERY] algo order lifecycle', async t => {
        const created = await client.deliveryCreateAlgoOrder({
            symbol: DELIVERY,
            side: 'SELL',
            type: 'STOP_MARKET',
            quantity: 1,
            triggerPrice: await deliveryPrice(0.7),
        })
        try {
            t.is(created.algoType, 'CONDITIONAL')
            t.true(created.clientAlgoId.startsWith('x-'))

            // algoId is a big number: it must round-trip untouched
            const fetched = await client.deliveryGetAlgoOrder({
                clientAlgoId: created.clientAlgoId,
            })
            t.is(String(fetched.algoId), String(created.algoId))

            const open = await client.deliveryGetOpenAlgoOrders({ symbol: DELIVERY })
            t.true(open.some(o => String(o.algoId) === String(created.algoId)))
        } finally {
            const canceled = await client.deliveryCancelAlgoOrder({ algoId: created.algoId })
            t.is(String(canceled.algoId), String(created.algoId))
        }
    })
}

main()
