import test from 'ava'
import nock from 'nock'
import Binance from 'index'

/**
 * Request-shape tests (no network) for the endpoints added from the official
 * Binance REST catalogue: each method must hit the documented host, path and
 * HTTP verb, forward its payload, and sign the request when required.
 *
 * Fixture columns: method name, HTTP verb, host, path, example payload, signed
 */
const ENDPOINTS = [
    [
        'executionRules',
        'GET',
        'api.binance.com',
        '/api/v3/executionRules',
        { symbol: 'BTCUSDT' },
        false,
    ],
    [
        'uiCandles',
        'GET',
        'api.binance.com',
        '/api/v3/uiKlines',
        { symbol: 'BTCUSDT', interval: '1h', limit: 2 },
        false,
    ],
    ['ticker24hr', 'GET', 'api.binance.com', '/api/v3/ticker/24hr', { symbol: 'BTCUSDT' }, false],
    ['tickerPrice', 'GET', 'api.binance.com', '/api/v3/ticker/price', { symbol: 'BTCUSDT' }, false],
    [
        'bookTicker',
        'GET',
        'api.binance.com',
        '/api/v3/ticker/bookTicker',
        { symbol: 'BTCUSDT' },
        false,
    ],
    [
        'rollingWindowTicker',
        'GET',
        'api.binance.com',
        '/api/v3/ticker',
        { symbol: 'BTCUSDT', windowSize: '4h' },
        false,
    ],
    [
        'tradingDayTicker',
        'GET',
        'api.binance.com',
        '/api/v3/ticker/tradingDay',
        { symbol: 'BTCUSDT' },
        false,
    ],
    [
        'referencePrice',
        'GET',
        'api.binance.com',
        '/api/v3/referencePrice',
        { symbol: 'BTCUSDT' },
        false,
    ],
    [
        'referencePriceCalculation',
        'GET',
        'api.binance.com',
        '/api/v3/referencePrice/calculation',
        { symbol: 'BTCUSDT' },
        false,
    ],
    [
        'historicalBlockTrades',
        'GET',
        'api.binance.com',
        '/api/v3/historicalBlockTrades',
        { symbol: 'BTCUSDT', fromId: 0, limit: 5 },
        false,
    ],
    [
        'orderListOco',
        'POST',
        'api.binance.com',
        '/api/v3/orderList/oco',
        {
            symbol: 'BTCUSDT',
            side: 'SELL',
            quantity: '0.001',
            aboveType: 'LIMIT_MAKER',
            abovePrice: '150000',
            belowType: 'STOP_LOSS_LIMIT',
            belowStopPrice: '50000',
            belowPrice: '49000',
            belowTimeInForce: 'GTC',
        },
        true,
    ],
    [
        'orderListOto',
        'POST',
        'api.binance.com',
        '/api/v3/orderList/oto',
        {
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
        },
        true,
    ],
    [
        'orderListOtoco',
        'POST',
        'api.binance.com',
        '/api/v3/orderList/otoco',
        {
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
        },
        true,
    ],
    [
        'orderListOpo',
        'POST',
        'api.binance.com',
        '/api/v3/orderList/opo',
        {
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
        },
        true,
    ],
    [
        'orderListOpoco',
        'POST',
        'api.binance.com',
        '/api/v3/orderList/opoco',
        {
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
        },
        true,
    ],
    [
        'sorOrder',
        'POST',
        'api.binance.com',
        '/api/v3/sor/order',
        { symbol: 'BTCUSDT', side: 'BUY', type: 'LIMIT', quantity: '0.001', price: '50000' },
        true,
    ],
    [
        'sorOrderTest',
        'POST',
        'api.binance.com',
        '/api/v3/sor/order/test',
        { symbol: 'BTCUSDT', side: 'BUY', type: 'LIMIT', quantity: '0.001', price: '50000' },
        true,
    ],
    [
        'orderAmendKeepPriority',
        'PUT',
        'api.binance.com',
        '/api/v3/order/amend/keepPriority',
        { symbol: 'BTCUSDT', orderId: 12345, newQty: '0.001' },
        true,
    ],
    [
        'orderAmendments',
        'GET',
        'api.binance.com',
        '/api/v3/order/amendments',
        { symbol: 'BTCUSDT', orderId: 12345 },
        true,
    ],
    ['openOrderLists', 'GET', 'api.binance.com', '/api/v3/openOrderList', {}, true],
    ['orderRateLimit', 'GET', 'api.binance.com', '/api/v3/rateLimit/order', {}, true],
    [
        'accountCommission',
        'GET',
        'api.binance.com',
        '/api/v3/account/commission',
        { symbol: 'BTCUSDT' },
        true,
    ],
    [
        'myAllocations',
        'GET',
        'api.binance.com',
        '/api/v3/myAllocations',
        { symbol: 'BTCUSDT' },
        true,
    ],
    [
        'myPreventedMatches',
        'GET',
        'api.binance.com',
        '/api/v3/myPreventedMatches',
        { symbol: 'BTCUSDT', orderId: 12345 },
        true,
    ],
    ['myFilters', 'GET', 'api.binance.com', '/api/v3/myFilters', { symbol: 'BTCUSDT' }, true],
    [
        'futuresTradesHistory',
        'GET',
        'fapi.binance.com',
        '/fapi/v1/historicalTrades',
        { symbol: 'BTCUSDT', limit: 5 },
        false,
    ],
    [
        'futuresContinuousCandles',
        'GET',
        'fapi.binance.com',
        '/fapi/v1/continuousKlines',
        { pair: 'BTCUSDT', contractType: 'PERPETUAL', interval: '1h', limit: 2 },
        false,
    ],
    [
        'futuresPremiumIndexCandles',
        'GET',
        'fapi.binance.com',
        '/fapi/v1/premiumIndexKlines',
        { symbol: 'BTCUSDT', interval: '1h', limit: 2 },
        false,
    ],
    [
        'futuresPriceTicker',
        'GET',
        'fapi.binance.com',
        '/fapi/v2/ticker/price',
        { symbol: 'BTCUSDT' },
        false,
    ],
    ['futuresFundingInfo', 'GET', 'fapi.binance.com', '/fapi/v1/fundingInfo', {}, false],
    [
        'futuresOpenInterest',
        'GET',
        'fapi.binance.com',
        '/fapi/v1/openInterest',
        { symbol: 'BTCUSDT' },
        false,
    ],
    [
        'futuresOpenInterestHistory',
        'GET',
        'fapi.binance.com',
        '/futures/data/openInterestHist',
        { symbol: 'BTCUSDT', period: '5m', limit: 2 },
        false,
    ],
    [
        'futuresTopLongShortAccountRatio',
        'GET',
        'fapi.binance.com',
        '/futures/data/topLongShortAccountRatio',
        { symbol: 'BTCUSDT', period: '5m', limit: 2 },
        false,
    ],
    [
        'futuresTopLongShortPositionRatio',
        'GET',
        'fapi.binance.com',
        '/futures/data/topLongShortPositionRatio',
        { symbol: 'BTCUSDT', period: '5m', limit: 2 },
        false,
    ],
    [
        'futuresTakerBuySellVolume',
        'GET',
        'fapi.binance.com',
        '/futures/data/takerlongshortRatio',
        { symbol: 'BTCUSDT', period: '5m', limit: 2 },
        false,
    ],
    [
        'futuresBasis',
        'GET',
        'fapi.binance.com',
        '/futures/data/basis',
        { pair: 'BTCUSDT', contractType: 'PERPETUAL', period: '5m', limit: 2 },
        false,
    ],
    [
        'futuresDeliveryPrice',
        'GET',
        'fapi.binance.com',
        '/futures/data/delivery-price',
        { pair: 'BTCUSDT' },
        false,
    ],
    ['futuresIndexInfo', 'GET', 'fapi.binance.com', '/fapi/v1/indexInfo', {}, false],
    [
        'futuresAssetIndex',
        'GET',
        'fapi.binance.com',
        '/fapi/v1/assetIndex',
        { symbol: 'BTCUSD' },
        false,
    ],
    [
        'futuresConstituents',
        'GET',
        'fapi.binance.com',
        '/fapi/v1/constituents',
        { symbol: 'BTCUSDT' },
        false,
    ],
    [
        'futuresInsuranceBalance',
        'GET',
        'fapi.binance.com',
        '/fapi/v1/insuranceBalance',
        { symbol: 'BTCUSDT' },
        false,
    ],
    ['futuresTradingSchedule', 'GET', 'fapi.binance.com', '/fapi/v1/tradingSchedule', {}, false],
    [
        'futuresConvertExchangeInfo',
        'GET',
        'fapi.binance.com',
        '/fapi/v1/convert/exchangeInfo',
        { fromAsset: 'USDT' },
        false,
    ],
    [
        'futuresOrderTest',
        'POST',
        'fapi.binance.com',
        '/fapi/v1/order/test',
        { symbol: 'BTCUSDT', side: 'BUY', type: 'LIMIT', quantity: '0.01', price: '50000' },
        true,
    ],
    [
        'futuresUpdateBatchOrders',
        'PUT',
        'fapi.binance.com',
        '/fapi/v1/batchOrders',
        {
            batchOrders: [
                {
                    orderId: 12345,
                    symbol: 'BTCUSDT',
                    side: 'BUY',
                    quantity: '0.01',
                    price: '50000',
                },
            ],
        },
        true,
    ],
    [
        'futuresOrderAmendments',
        'GET',
        'fapi.binance.com',
        '/fapi/v1/orderAmendment',
        { symbol: 'BTCUSDT', orderId: 12345 },
        true,
    ],
    [
        'futuresCountdownCancelAll',
        'POST',
        'fapi.binance.com',
        '/fapi/v1/countdownCancelAll',
        { symbol: 'BTCUSDT', countdownTime: 10000 },
        true,
    ],
    [
        'futuresOpenOrder',
        'GET',
        'fapi.binance.com',
        '/fapi/v1/openOrder',
        { symbol: 'BTCUSDT', orderId: 12345 },
        true,
    ],
    [
        'futuresForceOrders',
        'GET',
        'fapi.binance.com',
        '/fapi/v1/forceOrders',
        { symbol: 'BTCUSDT' },
        true,
    ],
    [
        'futuresAdlQuantile',
        'GET',
        'fapi.binance.com',
        '/fapi/v1/adlQuantile',
        { symbol: 'BTCUSDT' },
        true,
    ],
    [
        'futuresPositionRiskV3',
        'GET',
        'fapi.binance.com',
        '/fapi/v3/positionRisk',
        { symbol: 'BTCUSDT' },
        true,
    ],
    ['futuresAccountInfoV3', 'GET', 'fapi.binance.com', '/fapi/v3/account', {}, true],
    ['futuresAccountBalanceV3', 'GET', 'fapi.binance.com', '/fapi/v3/balance', {}, true],
    ['futuresAccountConfig', 'GET', 'fapi.binance.com', '/fapi/v1/accountConfig', {}, true],
    [
        'futuresSymbolConfig',
        'GET',
        'fapi.binance.com',
        '/fapi/v1/symbolConfig',
        { symbol: 'BTCUSDT' },
        true,
    ],
    ['futuresApiTradingStatus', 'GET', 'fapi.binance.com', '/fapi/v1/apiTradingStatus', {}, true],
    ['futuresOrderRateLimit', 'GET', 'fapi.binance.com', '/fapi/v1/rateLimit/order', {}, true],
    ['futuresGetFeeBurn', 'GET', 'fapi.binance.com', '/fapi/v1/feeBurn', {}, true],
    [
        'futuresSetFeeBurn',
        'POST',
        'fapi.binance.com',
        '/fapi/v1/feeBurn',
        { feeBurn: 'true' },
        true,
    ],
    [
        'futuresPmAccountInfo',
        'GET',
        'fapi.binance.com',
        '/fapi/v1/pmAccountInfo',
        { asset: 'USDT' },
        true,
    ],
    ['futuresStockContract', 'POST', 'fapi.binance.com', '/fapi/v1/stock/contract', {}, true],
    [
        'futuresOrderHistoryDownloadId',
        'GET',
        'fapi.binance.com',
        '/fapi/v1/order/asyn',
        { startTime: 1796800000000, endTime: 1796886400000 },
        true,
    ],
    [
        'futuresOrderHistoryDownloadLink',
        'GET',
        'fapi.binance.com',
        '/fapi/v1/order/asyn/id',
        { downloadId: '545923594199212032' },
        true,
    ],
    [
        'futuresTradeHistoryDownloadId',
        'GET',
        'fapi.binance.com',
        '/fapi/v1/trade/asyn',
        { startTime: 1796800000000, endTime: 1796886400000 },
        true,
    ],
    [
        'futuresTradeHistoryDownloadLink',
        'GET',
        'fapi.binance.com',
        '/fapi/v1/trade/asyn/id',
        { downloadId: '545923594199212032' },
        true,
    ],
    [
        'futuresIncomeHistoryDownloadId',
        'GET',
        'fapi.binance.com',
        '/fapi/v1/income/asyn',
        { startTime: 1796800000000, endTime: 1796886400000 },
        true,
    ],
    [
        'futuresIncomeHistoryDownloadLink',
        'GET',
        'fapi.binance.com',
        '/fapi/v1/income/asyn/id',
        { downloadId: '545923594199212032' },
        true,
    ],
    [
        'futuresConvertGetQuote',
        'POST',
        'fapi.binance.com',
        '/fapi/v1/convert/getQuote',
        { fromAsset: 'USDT', toAsset: 'BTC', fromAmount: '100' },
        true,
    ],
    [
        'futuresConvertAcceptQuote',
        'POST',
        'fapi.binance.com',
        '/fapi/v1/convert/acceptQuote',
        { quoteId: '12415572564' },
        true,
    ],
    [
        'futuresConvertOrderStatus',
        'GET',
        'fapi.binance.com',
        '/fapi/v1/convert/orderStatus',
        { orderId: '933256278426274426' },
        true,
    ],
    [
        'deliveryTradesHistory',
        'GET',
        'dapi.binance.com',
        '/dapi/v1/historicalTrades',
        { symbol: 'BTCUSD_PERP', limit: 5 },
        false,
    ],
    [
        'deliveryContinuousCandles',
        'GET',
        'dapi.binance.com',
        '/dapi/v1/continuousKlines',
        { pair: 'BTCUSD', contractType: 'PERPETUAL', interval: '1h', limit: 2 },
        false,
    ],
    [
        'deliveryPremiumIndexCandles',
        'GET',
        'dapi.binance.com',
        '/dapi/v1/premiumIndexKlines',
        { symbol: 'BTCUSD_PERP', interval: '1h', limit: 2 },
        false,
    ],
    ['deliveryFundingInfo', 'GET', 'dapi.binance.com', '/dapi/v1/fundingInfo', {}, false],
    [
        'deliveryOpenInterest',
        'GET',
        'dapi.binance.com',
        '/dapi/v1/openInterest',
        { symbol: 'BTCUSD_PERP' },
        false,
    ],
    [
        'deliveryOpenInterestHistory',
        'GET',
        'dapi.binance.com',
        '/futures/data/openInterestHist',
        { pair: 'BTCUSD', contractType: 'PERPETUAL', period: '5m', limit: 2 },
        false,
    ],
    [
        'deliveryTopLongShortAccountRatio',
        'GET',
        'dapi.binance.com',
        '/futures/data/topLongShortAccountRatio',
        { pair: 'BTCUSD', period: '5m', limit: 2 },
        false,
    ],
    [
        'deliveryTopLongShortPositionRatio',
        'GET',
        'dapi.binance.com',
        '/futures/data/topLongShortPositionRatio',
        { pair: 'BTCUSD', period: '5m', limit: 2 },
        false,
    ],
    [
        'deliveryTakerBuySellVolume',
        'GET',
        'dapi.binance.com',
        '/futures/data/takerBuySellVol',
        { pair: 'BTCUSD', contractType: 'PERPETUAL', period: '5m', limit: 2 },
        false,
    ],
    [
        'deliveryBasis',
        'GET',
        'dapi.binance.com',
        '/futures/data/basis',
        { pair: 'BTCUSD', contractType: 'PERPETUAL', period: '5m', limit: 2 },
        false,
    ],
    [
        'deliveryConstituents',
        'GET',
        'dapi.binance.com',
        '/dapi/v1/constituents',
        { symbol: 'BTCUSD' },
        false,
    ],
    [
        'deliveryUpdateOrder',
        'PUT',
        'dapi.binance.com',
        '/dapi/v1/order',
        { symbol: 'BTCUSD_PERP', side: 'BUY', orderId: 12345, quantity: 1, price: '50000' },
        true,
    ],
    [
        'deliveryUpdateBatchOrders',
        'PUT',
        'dapi.binance.com',
        '/dapi/v1/batchOrders',
        {
            batchOrders: [
                { orderId: 12345, symbol: 'BTCUSD_PERP', side: 'BUY', quantity: 1, price: '50000' },
            ],
        },
        true,
    ],
    [
        'deliveryOrderAmendments',
        'GET',
        'dapi.binance.com',
        '/dapi/v1/orderAmendment',
        { symbol: 'BTCUSD_PERP', orderId: 12345 },
        true,
    ],
    [
        'deliveryCountdownCancelAll',
        'POST',
        'dapi.binance.com',
        '/dapi/v1/countdownCancelAll',
        { symbol: 'BTCUSD_PERP', countdownTime: 10000 },
        true,
    ],
    [
        'deliveryOpenOrder',
        'GET',
        'dapi.binance.com',
        '/dapi/v1/openOrder',
        { symbol: 'BTCUSD_PERP', orderId: 12345 },
        true,
    ],
    [
        'deliveryForceOrders',
        'GET',
        'dapi.binance.com',
        '/dapi/v1/forceOrders',
        { symbol: 'BTCUSD_PERP' },
        true,
    ],
    [
        'deliveryAdlQuantile',
        'GET',
        'dapi.binance.com',
        '/dapi/v1/adlQuantile',
        { symbol: 'BTCUSD_PERP' },
        true,
    ],
    [
        'deliveryCreateAlgoOrder',
        'POST',
        'dapi.binance.com',
        '/dapi/v1/algoOrder',
        {
            symbol: 'BTCUSD_PERP',
            side: 'SELL',
            type: 'STOP_MARKET',
            quantity: 1,
            triggerPrice: '50000',
        },
        true,
    ],
    [
        'deliveryCancelAlgoOrder',
        'DELETE',
        'dapi.binance.com',
        '/dapi/v1/algoOrder',
        { algoId: 12345 },
        true,
    ],
    [
        'deliveryCancelAllAlgoOpenOrders',
        'DELETE',
        'dapi.binance.com',
        '/dapi/v1/algoOpenOrders',
        { symbol: 'BTCUSD_PERP' },
        true,
    ],
    [
        'deliveryGetAlgoOrder',
        'GET',
        'dapi.binance.com',
        '/dapi/v1/algoOrder',
        { algoId: 12345 },
        true,
    ],
    [
        'deliveryGetOpenAlgoOrders',
        'GET',
        'dapi.binance.com',
        '/dapi/v1/openAlgoOrders',
        { symbol: 'BTCUSD_PERP' },
        true,
    ],
    [
        'deliveryGetAllAlgoOrders',
        'GET',
        'dapi.binance.com',
        '/dapi/v1/allAlgoOrders',
        { symbol: 'BTCUSD_PERP' },
        true,
    ],
    [
        'deliveryLeverageBracketV2',
        'GET',
        'dapi.binance.com',
        '/dapi/v2/leverageBracket',
        { symbol: 'BTCUSD_PERP' },
        true,
    ],
    [
        'deliveryCommissionRate',
        'GET',
        'dapi.binance.com',
        '/dapi/v1/commissionRate',
        { symbol: 'BTCUSD_PERP' },
        true,
    ],
    [
        'deliveryOrderHistoryDownloadId',
        'GET',
        'dapi.binance.com',
        '/dapi/v1/order/asyn',
        { startTime: 1796800000000, endTime: 1796886400000 },
        true,
    ],
    [
        'deliveryOrderHistoryDownloadLink',
        'GET',
        'dapi.binance.com',
        '/dapi/v1/order/asyn/id',
        { downloadId: '545923594199212032' },
        true,
    ],
    [
        'deliveryTradeHistoryDownloadId',
        'GET',
        'dapi.binance.com',
        '/dapi/v1/trade/asyn',
        { startTime: 1796800000000, endTime: 1796886400000 },
        true,
    ],
    [
        'deliveryTradeHistoryDownloadLink',
        'GET',
        'dapi.binance.com',
        '/dapi/v1/trade/asyn/id',
        { downloadId: '545923594199212032' },
        true,
    ],
    [
        'deliveryIncomeHistoryDownloadId',
        'GET',
        'dapi.binance.com',
        '/dapi/v1/income/asyn',
        { startTime: 1796800000000, endTime: 1796886400000 },
        true,
    ],
    [
        'deliveryIncomeHistoryDownloadLink',
        'GET',
        'dapi.binance.com',
        '/dapi/v1/income/asyn/id',
        { downloadId: '545923594199212032' },
        true,
    ],
    ['systemStatus', 'GET', 'api.binance.com', '/sapi/v1/system/status', {}, false],
    ['accountStatus', 'GET', 'api.binance.com', '/sapi/v1/account/status', {}, true],
    [
        'accountApiTradingStatus',
        'GET',
        'api.binance.com',
        '/sapi/v1/account/apiTradingStatus',
        {},
        true,
    ],
    ['walletAccountInfo', 'GET', 'api.binance.com', '/sapi/v1/account/info', {}, true],
    [
        'enableFastWithdrawSwitch',
        'POST',
        'api.binance.com',
        '/sapi/v1/account/enableFastWithdrawSwitch',
        {},
        true,
    ],
    [
        'disableFastWithdrawSwitch',
        'POST',
        'api.binance.com',
        '/sapi/v1/account/disableFastWithdrawSwitch',
        {},
        true,
    ],
    ['userAsset', 'POST', 'api.binance.com', '/sapi/v3/asset/getUserAsset', {}, true],
    ['walletBalance', 'GET', 'api.binance.com', '/sapi/v1/asset/wallet/balance', {}, true],
    ['assetDividend', 'GET', 'api.binance.com', '/sapi/v1/asset/assetDividend', {}, true],
    ['dustAssets', 'POST', 'api.binance.com', '/sapi/v1/asset/dust-btc', {}, true],
    [
        'dustConvert',
        'POST',
        'api.binance.com',
        '/sapi/v1/asset/dust-convert/convert',
        { asset: 'USDT' },
        true,
    ],
    [
        'dustConvertibleAssets',
        'POST',
        'api.binance.com',
        '/sapi/v1/asset/dust-convert/query-convertible-assets',
        { targetAsset: 'x' },
        true,
    ],
    [
        'cloudMiningHistory',
        'GET',
        'api.binance.com',
        '/sapi/v1/asset/ledger-transfer/cloud-mining/queryByPage',
        { startTime: 1796800000000, endTime: 1796886400000 },
        true,
    ],
    [
        'custodyTransferHistory',
        'GET',
        'api.binance.com',
        '/sapi/v1/asset/custody/transfer-history',
        { email: 'x', startTime: 1796800000000, endTime: 1796886400000 },
        true,
    ],
    ['spotOpenSymbolList', 'GET', 'api.binance.com', '/sapi/v1/spot/open-symbol-list', {}, false],
    ['spotAssetTags', 'GET', 'api.binance.com', '/sapi/v1/spot/asset/tags', {}, false],
    ['spotDelistSchedule', 'GET', 'api.binance.com', '/sapi/v1/spot/delist-schedule', {}, false],
    [
        'depositAddressList',
        'GET',
        'api.binance.com',
        '/sapi/v1/capital/deposit/address/list',
        { coin: 'USDT' },
        true,
    ],
    [
        'withdrawAddressList',
        'GET',
        'api.binance.com',
        '/sapi/v1/capital/withdraw/address/list',
        {},
        true,
    ],
    ['withdrawQuota', 'GET', 'api.binance.com', '/sapi/v1/capital/withdraw/quota', {}, true],
    [
        'depositCreditApply',
        'POST',
        'api.binance.com',
        '/sapi/v1/capital/deposit/credit-apply',
        {},
        true,
    ],
    ['addressVerifyList', 'GET', 'api.binance.com', '/sapi/v1/addressVerify/list', {}, true],
    [
        'travelRuleWithdraw',
        'POST',
        'api.binance.com',
        '/sapi/v1/localentity/withdraw/apply',
        { coin: 'USDT', address: 'x', amount: '1', questionnaire: 'x' },
        true,
    ],
    [
        'travelRuleWithdrawHistory',
        'GET',
        'api.binance.com',
        '/sapi/v1/localentity/withdraw/history',
        {},
        true,
    ],
    [
        'travelRuleWithdrawHistoryV2',
        'GET',
        'api.binance.com',
        '/sapi/v2/localentity/withdraw/history',
        {},
        true,
    ],
    [
        'travelRuleDepositHistory',
        'GET',
        'api.binance.com',
        '/sapi/v1/localentity/deposit/history',
        {},
        true,
    ],
    [
        'travelRuleDepositHistoryV2',
        'GET',
        'api.binance.com',
        '/sapi/v2/localentity/deposit/history',
        {},
        true,
    ],
    [
        'travelRuleDepositProvideInfo',
        'PUT',
        'api.binance.com',
        '/sapi/v1/localentity/deposit/provide-info',
        { tranId: 'x', questionnaire: 'x' },
        true,
    ],
    [
        'travelRuleDepositProvideInfoV2',
        'PUT',
        'api.binance.com',
        '/sapi/v2/localentity/deposit/provide-info',
        { depositId: 'x', questionnaire: 'x' },
        true,
    ],
    [
        'travelRuleBrokerWithdraw',
        'POST',
        'api.binance.com',
        '/sapi/v1/localentity/broker/withdraw/apply',
        {
            address: 'x',
            coin: 'USDT',
            amount: '1',
            withdrawOrderId: 'x',
            questionnaire: 'x',
            originatorPii: 'x',
        },
        true,
    ],
    [
        'travelRuleBrokerDepositProvideInfo',
        'PUT',
        'api.binance.com',
        '/sapi/v1/localentity/broker/deposit/provide-info',
        { subAccountId: 'x', depositId: 'x', questionnaire: 'x', beneficiaryPii: 'x' },
        true,
    ],
    [
        'travelRuleQuestionnaireRequirements',
        'GET',
        'api.binance.com',
        '/sapi/v1/localentity/questionnaire-requirements',
        {},
        true,
    ],
    ['travelRuleVaspList', 'GET', 'api.binance.com', '/sapi/v1/localentity/vasp', {}, true],
    [
        'travelRuleCountryList',
        'GET',
        'api.binance.com',
        '/sapi/v1/localentity/country/list',
        {},
        true,
    ],
    [
        'travelRuleRegionList',
        'GET',
        'api.binance.com',
        '/sapi/v1/localentity/region/list',
        { countryCode: 'x' },
        true,
    ],
    ['convertExchangeInfo', 'GET', 'api.binance.com', '/sapi/v1/convert/exchangeInfo', {}, false],
    ['convertAssetInfo', 'GET', 'api.binance.com', '/sapi/v1/convert/assetInfo', {}, true],
    [
        'convertGetQuote',
        'POST',
        'api.binance.com',
        '/sapi/v1/convert/getQuote',
        { fromAsset: 'x', toAsset: 'x' },
        true,
    ],
    [
        'convertAcceptQuote',
        'POST',
        'api.binance.com',
        '/sapi/v1/convert/acceptQuote',
        { quoteId: 'x' },
        true,
    ],
    ['convertOrderStatus', 'GET', 'api.binance.com', '/sapi/v1/convert/orderStatus', {}, true],
    [
        'convertLimitPlaceOrder',
        'POST',
        'api.binance.com',
        '/sapi/v1/convert/limit/placeOrder',
        { baseAsset: 'x', quoteAsset: 'x', limitPrice: 'x', side: 'x', expiredType: 'x' },
        true,
    ],
    [
        'convertLimitCancelOrder',
        'POST',
        'api.binance.com',
        '/sapi/v1/convert/limit/cancelOrder',
        { orderId: 'x' },
        true,
    ],
    [
        'convertLimitOpenOrders',
        'GET',
        'api.binance.com',
        '/sapi/v1/convert/limit/queryOpenOrders',
        {},
        true,
    ],
    ['miningAlgorithms', 'GET', 'api.binance.com', '/sapi/v1/mining/pub/algoList', {}, false],
    ['miningCoinName', 'GET', 'api.binance.com', '/sapi/v1/mining/pub/coinList', {}, false],
    [
        'miningWorkerList',
        'GET',
        'api.binance.com',
        '/sapi/v1/mining/worker/list',
        { algo: 'x', userName: 'x' },
        true,
    ],
    [
        'miningDetails',
        'GET',
        'api.binance.com',
        '/sapi/v1/mining/worker/detail',
        { algo: 'x', userName: 'x', workerName: 'x' },
        true,
    ],
    [
        'miningEarnings',
        'GET',
        'api.binance.com',
        '/sapi/v1/mining/payment/list',
        { algo: 'x', userName: 'x' },
        true,
    ],
    [
        'miningPaymentList',
        'GET',
        'api.binance.com',
        '/sapi/v1/mining/payment/list',
        { algo: 'x', userName: 'x' },
        true,
    ],
    [
        'miningExtraBonusList',
        'GET',
        'api.binance.com',
        '/sapi/v1/mining/payment/other',
        { algo: 'x', userName: 'x' },
        true,
    ],
    [
        'miningAccountEarning',
        'GET',
        'api.binance.com',
        '/sapi/v1/mining/payment/uid',
        { algo: 'x' },
        true,
    ],
    [
        'miningAccountList',
        'GET',
        'api.binance.com',
        '/sapi/v1/mining/statistics/user/list',
        { algo: 'x', userName: 'x' },
        true,
    ],
    [
        'miningHashrateResaleList',
        'GET',
        'api.binance.com',
        '/sapi/v1/mining/hash-transfer/config/details/list',
        {},
        true,
    ],
    [
        'miningHashrateResaleDetails',
        'GET',
        'api.binance.com',
        '/sapi/v1/mining/hash-transfer/profit/details',
        { configId: 'x' },
        true,
    ],
    [
        'marginBorrowRepay',
        'POST',
        'api.binance.com',
        '/sapi/v1/margin/borrow-repay',
        { asset: 'USDT', isIsolated: 'x', amount: '1', type: 'x' },
        true,
    ],
    [
        'marginBorrowRepayHistory',
        'GET',
        'api.binance.com',
        '/sapi/v1/margin/borrow-repay',
        { type: 'x' },
        true,
    ],
    ['marginTransferHistory', 'GET', 'api.binance.com', '/sapi/v1/margin/transfer', {}, true],
    [
        'marginMaxTransferable',
        'GET',
        'api.binance.com',
        '/sapi/v1/margin/maxTransferable',
        { asset: 'USDT' },
        true,
    ],
    [
        'marginSetMaxLeverage',
        'POST',
        'api.binance.com',
        '/sapi/v1/margin/max-leverage',
        { maxLeverage: 'x' },
        true,
    ],
    ['marginTradeCoeff', 'GET', 'api.binance.com', '/sapi/v1/margin/tradeCoeff', {}, true],
    ['marginCapitalFlowV2', 'GET', 'api.binance.com', '/sapi/v2/margin/capital-flow', {}, true],
    ['marginCrossFeeData', 'GET', 'api.binance.com', '/sapi/v1/margin/crossMarginData', {}, true],
    [
        'marginIsolatedFeeData',
        'GET',
        'api.binance.com',
        '/sapi/v1/margin/isolatedMarginData',
        {},
        true,
    ],
    [
        'marginIsolatedAccountLimit',
        'GET',
        'api.binance.com',
        '/sapi/v1/margin/isolated/accountLimit',
        {},
        true,
    ],
    [
        'marginIsolatedTier',
        'GET',
        'api.binance.com',
        '/sapi/v1/margin/isolatedMarginTier',
        { symbol: 'BTCUSDT' },
        true,
    ],
    [
        'marginNextHourlyInterestRate',
        'GET',
        'api.binance.com',
        '/sapi/v1/margin/next-hourly-interest-rate',
        { assets: 'x', isIsolated: 'x' },
        true,
    ],
    [
        'marginInterestRateHistory',
        'GET',
        'api.binance.com',
        '/sapi/v1/margin/interestRateHistory',
        { asset: 'USDT' },
        true,
    ],
    ['marginAllAssets', 'GET', 'api.binance.com', '/sapi/v1/margin/allAssets', {}, false],
    ['marginAllPairs', 'GET', 'api.binance.com', '/sapi/v1/margin/allPairs', {}, false],
    [
        'marginPriceIndex',
        'GET',
        'api.binance.com',
        '/sapi/v1/margin/priceIndex',
        { symbol: 'BTCUSDT' },
        false,
    ],
    [
        'marginCrossCollateralRatio',
        'GET',
        'api.binance.com',
        '/sapi/v1/margin/crossMarginCollateralRatio',
        {},
        false,
    ],
    [
        'marginLeverageBracket',
        'GET',
        'api.binance.com',
        '/sapi/v1/margin/leverageBracket',
        {},
        false,
    ],
    [
        'marginRiskBasedLiquidationRatio',
        'GET',
        'api.binance.com',
        '/sapi/v1/margin/risk-based-liquidation-ratio',
        {},
        false,
    ],
    [
        'marginRestrictedAssets',
        'GET',
        'api.binance.com',
        '/sapi/v1/margin/restricted-asset',
        {},
        false,
    ],
    [
        'marginAvailableInventory',
        'GET',
        'api.binance.com',
        '/sapi/v1/margin/available-inventory',
        { type: 'x' },
        true,
    ],
    [
        'marginDelistSchedule',
        'GET',
        'api.binance.com',
        '/sapi/v1/margin/delist-schedule',
        {},
        false,
    ],
    ['marginListSchedule', 'GET', 'api.binance.com', '/sapi/v1/margin/list-schedule', {}, false],
    [
        'marginLimitPricePairs',
        'GET',
        'api.binance.com',
        '/sapi/v1/margin/limit-price-pairs',
        {},
        false,
    ],
    [
        'marginOrderOto',
        'POST',
        'api.binance.com',
        '/sapi/v1/margin/order/oto',
        {
            symbol: 'BTCUSDT',
            workingType: 'x',
            workingSide: 'x',
            workingPrice: 'x',
            workingQuantity: 'x',
            workingIcebergQty: 'x',
            pendingType: 'x',
            pendingSide: 'x',
            pendingQuantity: 'x',
        },
        true,
    ],
    [
        'marginOrderOtoco',
        'POST',
        'api.binance.com',
        '/sapi/v1/margin/order/otoco',
        {
            symbol: 'BTCUSDT',
            workingType: 'x',
            workingSide: 'x',
            workingPrice: 'x',
            workingQuantity: 'x',
            pendingSide: 'x',
            pendingQuantity: 'x',
            pendingAboveType: 'x',
        },
        true,
    ],
    [
        'marginCancelOrderOco',
        'DELETE',
        'api.binance.com',
        '/sapi/v1/margin/orderList',
        { symbol: 'BTCUSDT' },
        true,
    ],
    ['marginAllOrdersOco', 'GET', 'api.binance.com', '/sapi/v1/margin/allOrderList', {}, true],
    ['marginOpenOrdersOco', 'GET', 'api.binance.com', '/sapi/v1/margin/openOrderList', {}, true],
    [
        'marginOpenOrdersOto',
        'GET',
        'api.binance.com',
        '/sapi/v1/margin/oto/openOrderList',
        {},
        true,
    ],
    ['marginOrderRateLimit', 'GET', 'api.binance.com', '/sapi/v1/margin/rateLimit/order', {}, true],
    [
        'marginMyPreventedMatches',
        'GET',
        'api.binance.com',
        '/sapi/v1/margin/myPreventedMatches',
        { symbol: 'BTCUSDT' },
        true,
    ],
    [
        'marginForceLiquidationRecord',
        'GET',
        'api.binance.com',
        '/sapi/v1/margin/forceLiquidationRec',
        {},
        true,
    ],
    [
        'marginManualLiquidation',
        'POST',
        'api.binance.com',
        '/sapi/v1/margin/manual-liquidation',
        { type: 'x' },
        true,
    ],
    [
        'marginSmallLiabilityExchangeCoins',
        'GET',
        'api.binance.com',
        '/sapi/v1/margin/exchange-small-liability',
        {},
        true,
    ],
    [
        'marginSmallLiabilityExchange',
        'POST',
        'api.binance.com',
        '/sapi/v1/margin/exchange-small-liability',
        { assetNames: 'x' },
        true,
    ],
    [
        'marginSmallLiabilityExchangeHistory',
        'GET',
        'api.binance.com',
        '/sapi/v1/margin/exchange-small-liability-history',
        { current: 'x', size: 'x' },
        true,
    ],
    [
        'marginLiquidationLoan',
        'GET',
        'api.binance.com',
        '/sapi/v1/margin/liquidation-loan',
        {},
        true,
    ],
    [
        'marginLiquidationLoanRepay',
        'POST',
        'api.binance.com',
        '/sapi/v1/margin/liquidation-loan/repay',
        { asset: 'USDT', amount: '1' },
        true,
    ],
    [
        'marginLiquidationLoanRepayHistory',
        'GET',
        'api.binance.com',
        '/sapi/v1/margin/liquidation-loan/repay-history',
        {},
        true,
    ],
    [
        'marginCreateSpecialKey',
        'POST',
        'api.binance.com',
        '/sapi/v1/margin/apiKey',
        { apiName: 'x' },
        true,
    ],
    ['marginGetSpecialKey', 'GET', 'api.binance.com', '/sapi/v1/margin/apiKey', {}, true],
    ['marginSpecialKeyList', 'GET', 'api.binance.com', '/sapi/v1/margin/api-key-list', {}, true],
    ['marginDeleteSpecialKey', 'DELETE', 'api.binance.com', '/sapi/v1/margin/apiKey', {}, true],
    [
        'marginEditSpecialKeyIp',
        'PUT',
        'api.binance.com',
        '/sapi/v1/margin/apiKey/ip',
        { ip: 'x' },
        true,
    ],
    [
        'marginExitSpecialKeyMode',
        'POST',
        'api.binance.com',
        '/sapi/v1/margin/exit-special-key-mode',
        {},
        true,
    ],
    ['marginGetDataStream', 'POST', 'api.binance.com', '/sapi/v1/margin/listen-key', {}, false],
    [
        'marginKeepDataStream',
        'PUT',
        'api.binance.com',
        '/sapi/v1/margin/listen-key',
        { listenKey: 'x' },
        false,
    ],
    ['marginCloseDataStream', 'DELETE', 'api.binance.com', '/sapi/v1/margin/listen-key', {}, false],
    ['marginGetDataStreamV2', 'POST', 'api.binance.com', '/sapi/v2/margin/listen-key', {}, false],
    ['marginKeepDataStreamV2', 'PUT', 'api.binance.com', '/sapi/v2/margin/listen-key', {}, false],
    [
        'marginCloseDataStreamV2',
        'DELETE',
        'api.binance.com',
        '/sapi/v2/margin/listen-key',
        {},
        false,
    ],
    [
        'portfolioMarginSpanAccountInfo',
        'GET',
        'api.binance.com',
        '/sapi/v2/portfolio/account',
        {},
        true,
    ],
    ['portfolioMarginBalance', 'GET', 'api.binance.com', '/sapi/v1/portfolio/balance', {}, true],
    [
        'portfolioMarginTieredCollateralRate',
        'GET',
        'api.binance.com',
        '/sapi/v2/portfolio/collateralRate',
        {},
        true,
    ],
    [
        'portfolioMarginRetailCollateralRate',
        'GET',
        'api.binance.com',
        '/sapi/v2/portfolio/retail/collateralRate',
        {},
        false,
    ],
    [
        'portfolioMarginAssetIndexPrice',
        'GET',
        'api.binance.com',
        '/sapi/v1/portfolio/asset-index-price',
        {},
        false,
    ],
    [
        'portfolioMarginAssetLeverage',
        'GET',
        'api.binance.com',
        '/sapi/v1/portfolio/margin-asset-leverage',
        {},
        true,
    ],
    [
        'portfolioMarginLoanRepayHistory',
        'GET',
        'api.binance.com',
        '/sapi/v1/portfolio/pmloan-history',
        {},
        true,
    ],
    [
        'portfolioMarginBnbTransfer',
        'POST',
        'api.binance.com',
        '/sapi/v1/portfolio/bnb-transfer',
        { amount: '1', transferSide: 'x' },
        true,
    ],
    [
        'portfolioMarginGetAutoRepayFutures',
        'GET',
        'api.binance.com',
        '/sapi/v1/portfolio/repay-futures-switch',
        {},
        true,
    ],
    [
        'portfolioMarginSetAutoRepayFutures',
        'POST',
        'api.binance.com',
        '/sapi/v1/portfolio/repay-futures-switch',
        { autoRepay: 'x' },
        true,
    ],
    [
        'portfolioMarginRepayFuturesNegativeBalance',
        'POST',
        'api.binance.com',
        '/sapi/v1/portfolio/repay-futures-negative-balance',
        {},
        true,
    ],
    [
        'portfolioMarginAutoCollection',
        'POST',
        'api.binance.com',
        '/sapi/v1/portfolio/auto-collection',
        {},
        true,
    ],
    [
        'portfolioMarginAssetCollection',
        'POST',
        'api.binance.com',
        '/sapi/v1/portfolio/asset-collection',
        { asset: 'USDT' },
        true,
    ],
    [
        'portfolioMarginGetMarginCallLevel',
        'GET',
        'api.binance.com',
        '/sapi/v1/portfolio/margin-call-level',
        {},
        true,
    ],
    [
        'portfolioMarginSetMarginCallLevel',
        'POST',
        'api.binance.com',
        '/sapi/v1/portfolio/margin-call-level',
        { marginCallLevel: 'x' },
        true,
    ],
    [
        'portfolioMarginDeleteMarginCallLevel',
        'DELETE',
        'api.binance.com',
        '/sapi/v1/portfolio/margin-call-level',
        {},
        true,
    ],
    [
        'portfolioMarginGetDeltaMode',
        'GET',
        'api.binance.com',
        '/sapi/v1/portfolio/delta-mode',
        {},
        true,
    ],
    [
        'portfolioMarginSetDeltaMode',
        'POST',
        'api.binance.com',
        '/sapi/v1/portfolio/delta-mode',
        { deltaEnabled: 'x' },
        true,
    ],
    [
        'portfolioMarginEarnAssetBalance',
        'GET',
        'api.binance.com',
        '/sapi/v1/portfolio/earn-asset-balance',
        { asset: 'USDT', transferType: 'x' },
        true,
    ],
    [
        'portfolioMarginEarnAssetTransfer',
        'POST',
        'api.binance.com',
        '/sapi/v1/portfolio/earn-asset-transfer',
        { asset: 'USDT', transferType: 'x', amount: '1' },
        true,
    ],
    ['papiUmAccount', 'GET', 'papi.binance.com', '/papi/v1/um/account', {}, true],
    ['papiUmAccountV2', 'GET', 'papi.binance.com', '/papi/v2/um/account', {}, true],
    ['papiCmAccount', 'GET', 'papi.binance.com', '/papi/v1/cm/account', {}, true],
    ['papiUmPositionRisk', 'GET', 'papi.binance.com', '/papi/v1/um/positionRisk', {}, true],
    ['papiCmPositionRisk', 'GET', 'papi.binance.com', '/papi/v1/cm/positionRisk', {}, true],
    ['papiUmAccountConfig', 'GET', 'papi.binance.com', '/papi/v1/um/accountConfig', {}, true],
    ['papiUmSymbolConfig', 'GET', 'papi.binance.com', '/papi/v1/um/symbolConfig', {}, true],
    [
        'papiUmLeverage',
        'POST',
        'papi.binance.com',
        '/papi/v1/um/leverage',
        { symbol: 'BTCUSDT', leverage: 'x' },
        true,
    ],
    [
        'papiCmLeverage',
        'POST',
        'papi.binance.com',
        '/papi/v1/cm/leverage',
        { symbol: 'BTCUSDT', leverage: 'x' },
        true,
    ],
    ['papiUmLeverageBracket', 'GET', 'papi.binance.com', '/papi/v1/um/leverageBracket', {}, true],
    ['papiCmLeverageBracket', 'GET', 'papi.binance.com', '/papi/v1/cm/leverageBracket', {}, true],
    ['papiUmPositionMode', 'GET', 'papi.binance.com', '/papi/v1/um/positionSide/dual', {}, true],
    [
        'papiUmPositionModeChange',
        'POST',
        'papi.binance.com',
        '/papi/v1/um/positionSide/dual',
        { dualSidePosition: 'x' },
        true,
    ],
    ['papiCmPositionMode', 'GET', 'papi.binance.com', '/papi/v1/cm/positionSide/dual', {}, true],
    [
        'papiCmPositionModeChange',
        'POST',
        'papi.binance.com',
        '/papi/v1/cm/positionSide/dual',
        { dualSidePosition: 'x' },
        true,
    ],
    [
        'papiUmCommissionRate',
        'GET',
        'papi.binance.com',
        '/papi/v1/um/commissionRate',
        { symbol: 'BTCUSDT' },
        true,
    ],
    [
        'papiCmCommissionRate',
        'GET',
        'papi.binance.com',
        '/papi/v1/cm/commissionRate',
        { symbol: 'BTCUSDT' },
        true,
    ],
    ['papiUmIncome', 'GET', 'papi.binance.com', '/papi/v1/um/income', {}, true],
    ['papiCmIncome', 'GET', 'papi.binance.com', '/papi/v1/cm/income', {}, true],
    ['papiUmApiTradingStatus', 'GET', 'papi.binance.com', '/papi/v1/um/apiTradingStatus', {}, true],
    ['papiOrderRateLimit', 'GET', 'papi.binance.com', '/papi/v1/rateLimit/order', {}, true],
    [
        'papiUmAlgoOrder',
        'POST',
        'papi.binance.com',
        '/papi/v1/um/algo/order',
        { algoType: 'x', symbol: 'BTCUSDT', side: 'x', type: 'x' },
        true,
    ],
    [
        'papiCmAlgoOrder',
        'POST',
        'papi.binance.com',
        '/papi/v1/cm/algo/order',
        { algoType: 'x', symbol: 'BTCUSDT', side: 'x', type: 'x' },
        true,
    ],
    ['papiUmCancelAlgoOrder', 'DELETE', 'papi.binance.com', '/papi/v1/um/algo/order', {}, true],
    ['papiCmCancelAlgoOrder', 'DELETE', 'papi.binance.com', '/papi/v1/cm/algo/order', {}, true],
    [
        'papiUmCancelAllAlgoOpenOrders',
        'DELETE',
        'papi.binance.com',
        '/papi/v1/um/algo/allOpenOrders',
        { symbol: 'BTCUSDT' },
        true,
    ],
    [
        'papiCmCancelAllAlgoOpenOrders',
        'DELETE',
        'papi.binance.com',
        '/papi/v1/cm/algo/allOpenOrders',
        { symbol: 'BTCUSDT' },
        true,
    ],
    ['papiUmGetAlgoOrder', 'GET', 'papi.binance.com', '/papi/v1/um/algo/algoOrder', {}, true],
    ['papiCmGetAlgoOrder', 'GET', 'papi.binance.com', '/papi/v1/cm/algo/algoOrder', {}, true],
    [
        'papiUmGetOpenAlgoOrders',
        'GET',
        'papi.binance.com',
        '/papi/v1/um/algo/openAlgoOrders',
        {},
        true,
    ],
    [
        'papiCmGetOpenAlgoOrders',
        'GET',
        'papi.binance.com',
        '/papi/v1/cm/algo/openAlgoOrders',
        {},
        true,
    ],
    [
        'papiUmGetAllAlgoOrders',
        'GET',
        'papi.binance.com',
        '/papi/v1/um/algo/allAlgoOrders',
        { symbol: 'BTCUSDT' },
        true,
    ],
    [
        'papiCmGetAllAlgoOrders',
        'GET',
        'papi.binance.com',
        '/papi/v1/cm/algo/allAlgoOrders',
        { symbol: 'BTCUSDT' },
        true,
    ],
    ['papiUmStockContract', 'POST', 'papi.binance.com', '/papi/v1/um/stock/contract', {}, true],
    [
        'papiMarginMaxBorrow',
        'GET',
        'papi.binance.com',
        '/papi/v1/margin/maxBorrowable',
        { asset: 'USDT' },
        true,
    ],
    [
        'papiMarginMaxWithdraw',
        'GET',
        'papi.binance.com',
        '/papi/v1/margin/maxWithdraw',
        { asset: 'USDT' },
        true,
    ],
    [
        'papiMarginLoanHistory',
        'GET',
        'papi.binance.com',
        '/papi/v1/margin/marginLoan',
        { asset: 'USDT' },
        true,
    ],
    [
        'papiMarginRepayHistory',
        'GET',
        'papi.binance.com',
        '/papi/v1/margin/repayLoan',
        { asset: 'USDT' },
        true,
    ],
    [
        'papiMarginInterestHistory',
        'GET',
        'papi.binance.com',
        '/papi/v1/margin/marginInterestHistory',
        {},
        true,
    ],
    [
        'papiNegativeBalanceInterestHistory',
        'GET',
        'papi.binance.com',
        '/papi/v1/portfolio/interest-history',
        {},
        true,
    ],
    [
        'papiNegativeBalanceExchangeRecord',
        'GET',
        'papi.binance.com',
        '/papi/v1/portfolio/negative-balance-exchange-record',
        { startTime: 1796800000000, endTime: 1796886400000 },
        true,
    ],
    [
        'papiRepayFuturesNegativeBalance',
        'POST',
        'papi.binance.com',
        '/papi/v1/repay-futures-negative-balance',
        {},
        true,
    ],
    [
        'papiGetAutoRepayFutures',
        'GET',
        'papi.binance.com',
        '/papi/v1/repay-futures-switch',
        {},
        true,
    ],
    [
        'papiSetAutoRepayFutures',
        'POST',
        'papi.binance.com',
        '/papi/v1/repay-futures-switch',
        { autoRepay: 'x' },
        true,
    ],
    [
        'papiBnbTransfer',
        'POST',
        'papi.binance.com',
        '/papi/v1/bnb-transfer',
        { amount: '1', transferSide: 'x' },
        true,
    ],
    ['papiAutoCollection', 'POST', 'papi.binance.com', '/papi/v1/auto-collection', {}, true],
    [
        'papiAssetCollection',
        'POST',
        'papi.binance.com',
        '/papi/v1/asset-collection',
        { asset: 'USDT' },
        true,
    ],
    [
        'papiUmOrderHistoryDownloadId',
        'GET',
        'papi.binance.com',
        '/papi/v1/um/order/asyn',
        { startTime: 1796800000000, endTime: 1796886400000 },
        true,
    ],
    [
        'papiUmOrderHistoryDownloadLink',
        'GET',
        'papi.binance.com',
        '/papi/v1/um/order/asyn/id',
        { downloadId: 'x' },
        true,
    ],
    [
        'papiUmTradeHistoryDownloadId',
        'GET',
        'papi.binance.com',
        '/papi/v1/um/trade/asyn',
        { startTime: 1796800000000, endTime: 1796886400000 },
        true,
    ],
    [
        'papiUmTradeHistoryDownloadLink',
        'GET',
        'papi.binance.com',
        '/papi/v1/um/trade/asyn/id',
        { downloadId: 'x' },
        true,
    ],
    [
        'papiUmIncomeHistoryDownloadId',
        'GET',
        'papi.binance.com',
        '/papi/v1/um/income/asyn',
        { startTime: 1796800000000, endTime: 1796886400000 },
        true,
    ],
    [
        'papiUmIncomeHistoryDownloadLink',
        'GET',
        'papi.binance.com',
        '/papi/v1/um/income/asyn/id',
        { downloadId: 'x' },
        true,
    ],
    [
        'papiCmOrderHistoryDownloadId',
        'GET',
        'papi.binance.com',
        '/papi/v1/cm/order/asyn',
        { startTime: 1796800000000, endTime: 1796886400000 },
        true,
    ],
    [
        'papiCmOrderHistoryDownloadLink',
        'GET',
        'papi.binance.com',
        '/papi/v1/cm/order/asyn/id',
        { downloadId: 'x' },
        true,
    ],
    [
        'papiCmTradeHistoryDownloadId',
        'GET',
        'papi.binance.com',
        '/papi/v1/cm/trade/asyn',
        { startTime: 1796800000000, endTime: 1796886400000 },
        true,
    ],
    [
        'papiCmTradeHistoryDownloadLink',
        'GET',
        'papi.binance.com',
        '/papi/v1/cm/trade/asyn/id',
        { downloadId: 'x' },
        true,
    ],
    [
        'papiCmIncomeHistoryDownloadId',
        'GET',
        'papi.binance.com',
        '/papi/v1/cm/income/asyn',
        { startTime: 1796800000000, endTime: 1796886400000 },
        true,
    ],
    [
        'papiCmIncomeHistoryDownloadLink',
        'GET',
        'papi.binance.com',
        '/papi/v1/cm/income/asyn/id',
        { downloadId: 'x' },
        true,
    ],
    ['papiGetDataStream', 'POST', 'papi.binance.com', '/papi/v1/listenKey', {}, false],
    ['papiKeepDataStream', 'PUT', 'papi.binance.com', '/papi/v1/listenKey', {}, false],
    ['papiCloseDataStream', 'DELETE', 'papi.binance.com', '/papi/v1/listenKey', {}, false],
]

const binance = Binance({ apiKey: 'testkey', apiSecret: 'test' })
const demoBinance = Binance({ apiKey: 'testkey', apiSecret: 'test', testnet: true })
const publicBinance = Binance({})

let intercepted = null

const record = function (uri) {
    intercepted = {
        method: this.req.method,
        host: this.req.options.hostname,
        path: uri.split('?')[0],
        query: Object.fromEntries(new URLSearchParams(uri.split('?')[1] || '').entries()),
        headers: this.req.headers,
    }
    return { success: true }
}

test.serial.beforeEach(() => {
    intercepted = null
    nock.cleanAll()
    for (const verb of ['get', 'post', 'put', 'delete']) {
        nock(/.*/).persist()[verb](/.*/).reply(200, record)
    }
})

test.after.always(() => nock.cleanAll())

// Some helpers (candles) post-process the response and choke on the mocked body
const call = async (client, name, payload) => {
    try {
        await client[name](payload)
    } catch (e) {
        if (!intercepted) throw e
    }
}

for (const [name, method, host, path, payload, signed] of ENDPOINTS) {
    test.serial(`[REST] ${name} -> ${method} ${path}`, async t => {
        t.is(typeof binance[name], 'function')
        await call(binance, name, Object.keys(payload).length ? { ...payload } : undefined)

        t.truthy(intercepted, 'a request was sent')
        t.is(intercepted.method, method)
        t.is(intercepted.host, host)
        t.is(intercepted.path, path)

        for (const key of Object.keys(payload)) {
            const expected = typeof payload[key] === 'object' ? undefined : String(payload[key])
            if (expected !== undefined) t.is(intercepted.query[key], expected)
            else t.truthy(intercepted.query[key])
        }

        if (signed) {
            t.truthy(intercepted.query.signature)
            t.truthy(intercepted.query.timestamp)
            t.is(intercepted.headers['x-mbx-apikey'], 'testkey')
        } else {
            t.falsy(intercepted.query.signature)
        }
    })
}

test.serial('[REST] list params are JSON encoded', async t => {
    await publicBinance.exchangeInfo({ symbols: ['BTCUSDT', 'ETHUSDT'] })
    t.is(intercepted.query.symbols, '["BTCUSDT","ETHUSDT"]')

    await binance.futuresCancelBatchOrders({ symbol: 'BTCUSDT', orderIdList: [1, 2] })
    t.is(intercepted.query.orderIdList, '[1,2]')

    // already stringified lists are left untouched
    await binance.futuresCancelBatchOrders({ symbol: 'BTCUSDT', orderIdList: '[1,2]' })
    t.is(intercepted.query.orderIdList, '[1,2]')
})

test.serial('[REST] undefined params are not sent', async t => {
    await publicBinance.ticker24hr({ symbol: 'BTCUSDT', type: undefined })
    t.deepEqual(intercepted.query, { symbol: 'BTCUSDT' })
})

const SPOT_PREFIX = 'x-TKT5PX2F'
const FUTURES_PREFIX = 'x-cvBPrNm9'

test.serial('[REST] batchOrders values are sent as strings', async t => {
    const sample = { orderId: 123, symbol: 'BTCUSDT', quantity: 0.01, price: 40000 }
    const asStrings = { orderId: '123', symbol: 'BTCUSDT', quantity: '0.01', price: '40000' }

    // modifying orders: the list is sent as given, with string values
    for (const name of ['futuresUpdateBatchOrders', 'deliveryUpdateBatchOrders']) {
        await binance[name]({ batchOrders: [sample] })
        t.is(intercepted.method, 'PUT')
        t.deepEqual(JSON.parse(intercepted.query.batchOrders), [asStrings])
    }

    // placing orders: every order also gets a client order id
    for (const name of ['futuresBatchOrders', 'deliveryBatchOrders']) {
        const batchOrders = [sample, { ...sample, newClientOrderId: 'mine' }]
        await binance[name]({ batchOrders })
        t.is(intercepted.method, 'POST')
        const sent = JSON.parse(intercepted.query.batchOrders)
        t.true(sent[0].newClientOrderId.startsWith(FUTURES_PREFIX), name)
        t.is(sent[1].newClientOrderId, 'mine')
        t.deepEqual(
            { ...sent[0], newClientOrderId: undefined },
            {
                ...asStrings,
                newClientOrderId: undefined,
            },
        )
        // the caller's orders are not mutated
        t.deepEqual(batchOrders[0], sample)
    }

    // a list that is already a JSON string is handled the same way
    const raw = JSON.stringify([{ symbol: 'BTCUSDT', quantity: 1 }])
    await binance.futuresBatchOrders({ batchOrders: raw })
    const fromString = JSON.parse(intercepted.query.batchOrders)
    t.is(fromString[0].quantity, '1')
    t.true(fromString[0].newClientOrderId.startsWith(FUTURES_PREFIX))

    await binance.futuresUpdateBatchOrders({ batchOrders: raw })
    t.deepEqual(JSON.parse(intercepted.query.batchOrders), [{ symbol: 'BTCUSDT', quantity: '1' }])
})

test.serial('[REST] single orders carry the spot or futures prefix', async t => {
    const base = { symbol: 'BTCUSDT', side: 'BUY', type: 'LIMIT', quantity: '1', price: '1' }
    const cases = [
        ['order', SPOT_PREFIX, 'newClientOrderId'],
        ['orderTest', SPOT_PREFIX, 'newClientOrderId'],
        ['sorOrder', SPOT_PREFIX, 'newClientOrderId'],
        ['sorOrderTest', SPOT_PREFIX, 'newClientOrderId'],
        ['marginOrder', SPOT_PREFIX, 'newClientOrderId'],
        ['papiMarginOrder', SPOT_PREFIX, 'newClientOrderId'],
        ['futuresOrder', FUTURES_PREFIX, 'newClientOrderId'],
        ['futuresOrderTest', FUTURES_PREFIX, 'newClientOrderId'],
        ['deliveryOrder', FUTURES_PREFIX, 'newClientOrderId'],
        ['papiUmOrder', FUTURES_PREFIX, 'newClientOrderId'],
        ['papiCmOrder', FUTURES_PREFIX, 'newClientOrderId'],
        ['papiUmConditionalOrder', FUTURES_PREFIX, 'newClientStrategyId'],
        ['papiCmConditionalOrder', FUTURES_PREFIX, 'newClientStrategyId'],
    ]
    for (const [name, prefix, key] of cases) {
        const payload = { ...base }
        await binance[name](payload)
        t.is(intercepted.method, 'POST', name)
        t.true(intercepted.query[key].startsWith(prefix), `${name}: ${intercepted.query[key]}`)
        t.deepEqual(payload, base, `${name} must not mutate the payload`)

        await binance[name]({ ...base, [key]: 'mine' })
        t.is(intercepted.query[key], 'mine', name)
    }

    // conditional futures orders are routed to the algo endpoint
    await binance.futuresOrder({ ...base, type: 'STOP_MARKET', stopPrice: '2' })
    t.is(intercepted.path, '/fapi/v1/algoOrder')
    t.true(intercepted.query.clientAlgoId.startsWith(FUTURES_PREFIX))

    for (const name of [
        'futuresCreateAlgoOrder',
        'deliveryCreateAlgoOrder',
        'papiUmAlgoOrder',
        'papiCmAlgoOrder',
    ]) {
        await binance[name]({ ...base, type: 'STOP_MARKET' })
        t.true(intercepted.query.clientAlgoId.startsWith(FUTURES_PREFIX), name)
    }

    await binance.orderAmendKeepPriority({ symbol: 'BTCUSDT', orderId: 1, newQty: '1' })
    t.true(intercepted.query.newClientOrderId.startsWith(SPOT_PREFIX))

    await binance.updateOrder({ ...base, cancelReplaceMode: 'STOP_ON_FAILURE' })
    t.true(intercepted.query.newClientOrderId.startsWith(SPOT_PREFIX))
})

test.serial('[REST] every leg of an order list carries the spot prefix', async t => {
    const tagged = keys => {
        keys.forEach(key =>
            t.true(
                (intercepted.query[key] || '').startsWith(SPOT_PREFIX),
                `${intercepted.path} ${key}: ${intercepted.query[key]}`,
            ),
        )
        const others = Object.keys(intercepted.query).filter(
            key =>
                key.endsWith('ClientOrderId') &&
                !keys.includes(key) &&
                intercepted.query[key] !== 'mine',
        )
        t.deepEqual(others, [], intercepted.path)
    }
    const base = { symbol: 'BTCUSDT', side: 'SELL', quantity: '1' }

    await binance.orderListOco({ ...base, aboveType: 'LIMIT_MAKER', belowType: 'STOP_LOSS' })
    tagged(['listClientOrderId', 'aboveClientOrderId', 'belowClientOrderId'])

    const oto = { symbol: 'BTCUSDT', workingType: 'LIMIT', pendingType: 'MARKET' }
    for (const name of ['orderListOto', 'orderListOpo', 'marginOrderOto']) {
        await binance[name](oto)
        tagged(['listClientOrderId', 'workingClientOrderId', 'pendingClientOrderId'])
    }

    for (const name of ['orderListOtoco', 'orderListOpoco', 'marginOrderOtoco']) {
        // the below leg is optional: it only gets an id when it is part of the order
        await binance[name]({ symbol: 'BTCUSDT', workingType: 'LIMIT', pendingAboveType: 'LIMIT' })
        tagged(['listClientOrderId', 'workingClientOrderId', 'pendingAboveClientOrderId'])

        await binance[name]({
            symbol: 'BTCUSDT',
            workingType: 'LIMIT',
            pendingAboveType: 'LIMIT_MAKER',
            pendingBelowType: 'STOP_LOSS',
            workingClientOrderId: 'mine',
        })
        tagged(['listClientOrderId', 'pendingAboveClientOrderId', 'pendingBelowClientOrderId'])
        t.is(intercepted.query.workingClientOrderId, 'mine')
    }

    const oco = { ...base, price: '2', stopPrice: '1', stopLimitPrice: '1' }
    for (const name of ['orderOco', 'marginOrderOco', 'papiMarginOrderOco']) {
        await binance[name](oco)
        tagged(['listClientOrderId', 'limitClientOrderId', 'stopClientOrderId'])
    }
})

test.serial('[REST] order lists get a default listClientOrderId', async t => {
    await binance.orderListOto({ symbol: 'BTCUSDT', workingType: 'LIMIT' })
    t.true(intercepted.query.listClientOrderId.startsWith('x-'))

    await binance.orderListOto({ symbol: 'BTCUSDT', listClientOrderId: 'mine' })
    t.is(intercepted.query.listClientOrderId, 'mine')

    await t.throwsAsync(async () => binance.orderListOco({ symbol: 'BTCUSDT' }), {
        message: /requires side parameter/,
    })
})

test.serial('[REST] algo orders get default clientAlgoId and algoType', async t => {
    for (const name of ['futuresCreateAlgoOrder', 'deliveryCreateAlgoOrder', 'papiUmAlgoOrder']) {
        const payload = { symbol: 'BTCUSDT', side: 'SELL', type: 'STOP_MARKET' }
        await binance[name](payload)
        t.is(intercepted.method, 'POST')
        t.is(intercepted.query.algoType, 'CONDITIONAL')
        t.true(intercepted.query.clientAlgoId.startsWith('x-'))
        // the caller's payload is not mutated
        t.deepEqual(payload, { symbol: 'BTCUSDT', side: 'SELL', type: 'STOP_MARKET' })
    }
})

test.serial('[REST] marginLoan / marginRepay use borrow-repay', async t => {
    await binance.marginLoan({ asset: 'BTC', amount: '0.01' })
    t.is(intercepted.method, 'POST')
    t.is(intercepted.path, '/sapi/v1/margin/borrow-repay')
    t.is(intercepted.query.type, 'BORROW')
    t.is(intercepted.query.isIsolated, 'FALSE')

    await binance.marginRepay({
        asset: 'BTC',
        amount: '0.01',
        isIsolated: 'TRUE',
        symbol: 'BTCUSDT',
    })
    t.is(intercepted.query.type, 'REPAY')
    t.is(intercepted.query.isIsolated, 'TRUE')
})

test.serial('[REST] papiUmOrder is a POST', async t => {
    await binance.papiUmOrder({ symbol: 'BTCUSDT', side: 'BUY', type: 'MARKET', quantity: '1' })
    t.is(intercepted.method, 'POST')
    t.is(intercepted.path, '/papi/v1/um/order')
})

test.serial('[REST] COIN-M statistics use the delivery host', async t => {
    await publicBinance.deliveryLongShortRatio({ pair: 'BTCUSD', period: '5m' })
    t.is(intercepted.host, 'dapi.binance.com')

    await demoBinance.deliveryBasis({ pair: 'BTCUSD', contractType: 'PERPETUAL', period: '5m' })
    t.is(intercepted.host, 'demo-dapi.binance.com')

    await publicBinance.futuresLongShortRatio({ symbol: 'BTCUSDT', period: '5m' })
    t.is(intercepted.host, 'fapi.binance.com')

    const custom = Binance({ httpDelivery: 'https://dapi.example.com' })
    await custom.deliveryOpenInterestHistory({ pair: 'BTCUSD', period: '5m' })
    t.is(intercepted.host, 'dapi.example.com')
})

test.serial('[REST] market data endpoints send the API key only when available', async t => {
    await binance.marginAllAssets()
    t.is(intercepted.headers['x-mbx-apikey'], 'testkey')

    await publicBinance.marginAllAssets()
    t.falsy(intercepted.headers['x-mbx-apikey'])

    // futures historical trades cannot be queried without an API key
    await binance.futuresTradesHistory({ symbol: 'BTCUSDT' })
    t.is(intercepted.headers['x-mbx-apikey'], 'testkey')
    t.throws(() => publicBinance.futuresTradesHistory({ symbol: 'BTCUSDT' }), {
        message: /API key/,
    })
})

test.serial('[REST] user data stream endpoints are not signed', async t => {
    await binance.papiGetDataStream()
    t.is(intercepted.method, 'POST')
    t.is(intercepted.path, '/papi/v1/listenKey')
    t.deepEqual(intercepted.query, {})
    t.is(intercepted.headers['x-mbx-apikey'], 'testkey')

    await binance.marginKeepDataStream({ listenKey: 'abc' })
    t.is(intercepted.method, 'PUT')
    t.deepEqual(intercepted.query, { listenKey: 'abc' })
})

test.serial('[REST] useServerTime is not sent and the payload is left untouched', async t => {
    nock.cleanAll()
    let timeCalls = 0
    nock('https://api.binance.com')
        .persist()
        .get('/api/v3/time')
        .reply(200, () => {
            timeCalls++
            return { serverTime: 1234567890123 }
        })
        .get(/account/)
        .reply(200, record)

    const payload = { useServerTime: true, recvWindow: 5000 }
    for (const calls of [1, 2]) {
        await binance.accountInfo(payload)
        t.is(timeCalls, calls)
        t.is(intercepted.query.timestamp, '1234567890123')
        t.is(intercepted.query.recvWindow, '5000')
        t.false('useServerTime' in intercepted.query)
    }
    t.deepEqual(payload, { useServerTime: true, recvWindow: 5000 })
})

test.serial('[REST] spot paths containing /futures use the spot host', async t => {
    await binance.privateRequest('GET', '/sapi/v1/copyTrading/futures/userStatus', {})
    t.is(intercepted.host, 'api.binance.com')

    await binance.publicRequest('GET', '/futures/data/openInterestHist', { symbol: 'BTCUSDT' })
    t.is(intercepted.host, 'fapi.binance.com')
})
