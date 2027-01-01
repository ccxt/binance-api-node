import { BigNumberLike } from './shared';
import { CandleChartResult } from './market';
import { BinanceRestClient, OrderSide, OrderStatus, OrderType, TimeInForce } from './base';

export interface FuturesOrderResponse {
  symbol: string;
  orderId: number;
  orderListId: number;
  clientOrderId: string;
  transactTime: number;
  price: string;
  origQty: string;
  executedQty: string;
  cumQuote: string;
  status: OrderStatus;
  timeInForce: TimeInForce;
  type: OrderType;
  side: OrderSide;
  marginBuyBorrowAmount: string;
  marginBuyBorrowAsset: string;
  fills: Array<{
    price: string;
    qty: string;
    commission: string;
    commissionAsset: string;
  }>;
}

export interface FuturesAlgoOrderResponse {
  symbol: string;
  algoId: number | string | BigNumberLike;
  clientAlgoId: string;
  transactTime: number;
  algoType: string;
  side: OrderSide;
  type: string;
  status: OrderStatus;
}

export interface FuturesEndpoints extends BinanceRestClient {
  futuresPing(): Promise<boolean>;
  futuresTime(): Promise<number>;
  futuresExchangeInfo(payload?: { symbol?: string }): Promise<{
    timezone: string;
    serverTime: number;
    futuresType: string;
    rateLimits: Array<{
      rateLimitType: string;
      interval: string;
      intervalNum: number;
      limit: number;
    }>;
    exchangeFilters: string[];
    assets: Array<{
      asset: string;
      marginAvailable: boolean;
      autoAssetExchange: string;
    }>;
    symbols: Array<{
      symbol: string;
      pair: string;
      contractType: string;
      deliveryDate: number;
      onboardDate: number;
      status: string;
      maintMarginPercent: string;
      requiredMarginPercent: string;
      baseAsset: string;
      quoteAsset: string;
      marginAsset: string;
      pricePrecision: number;
      quantityPrecision: number;
      baseAssetPrecision: number;
      quotePrecision: number;
      underlyingType: string;
      underlyingSubType: string[];
      triggerProtect: string;
      liquidationFee: string;
      marketTakeBound: string;
      maxMoveOrderLimit: number;
      filters: Array<{
        maxPrice?: string;
        minPrice?: string;
        filterType: string;
        tickSize?: string;
        minQty?: string;
        stepSize?: string;
        maxQty?: string;
        limit?: number;
        notional?: string;
        multiplierUp?: string;
        multiplierDown?: string;
        multiplierDecimal?: string;
      }>;
      orderTypes: string[];
      timeInForce: string[];
      permissionSets: string[];
      settlePlan?: number;
    }>;
  }>;
  futuresBook(payload: { symbol: string; limit?: number }): Promise<{
    lastUpdateId: number;
    asks: Array<{
      price: string;
      quantity: string;
    }>;
    bids: Array<{
      price: string;
      quantity: string;
    }>;
    E?: number;
    T?: number;
  }>;
  futuresAggTrades(payload: { symbol: string; fromId?: number; startTime?: number; endTime?: number; limit?: number }): Promise<Array<{
    aggId: number;
    symbol: string;
    price: string;
    quantity: string;
    firstId: number;
    lastId: number;
    timestamp: number;
    isBuyerMaker: boolean;
    a?: number;
    p?: string;
    q?: string;
    nq?: string;
    f?: number;
    l?: number;
    T?: number;
    m?: boolean;
  }>>;
  futuresMarkPrice(payload: { symbol: string }): Promise<{
    symbol: string;
    markPrice: string;
    indexPrice: string;
    estimatedSettlePrice: string;
    lastFundingRate: string;
    interestRate: string;
    nextFundingTime: number;
    time: number;
  } | Array<{
    symbol: string;
    markPrice: string;
    indexPrice: string;
    estimatedSettlePrice: string;
    lastFundingRate: string;
    interestRate: string;
    nextFundingTime: number;
    time: number;
  }>>;
  futuresAllForceOrders(payload?: { symbol?: string; startTime?: number; endTime?: number; limit?: number }): Promise<Array<{
    orderId: number;
    symbol: string;
    status: OrderStatus;
    clientOrderId: string;
    price: string;
    avgPrice: string;
    origQty: string;
    executedQty: string;
    cumQuote: string;
    timeInForce: TimeInForce;
    type: OrderType;
    reduceOnly: boolean;
    closePosition: boolean;
    side: OrderSide;
    positionSide: string;
    stopPrice: string;
    workingType: string;
    priceProtect: boolean;
    origType: string;
    time: number;
    updateTime: number;
  }>>;
  futuresLongShortRatio(payload: { symbol: string; period?: string; limit?: number; startTime?: number; endTime?: number }): Promise<Array<{
    symbol: string;
    longAccount: string;
    longShortRatio: string;
    shortAccount: string;
    timestamp: number;
  }>>;
  futuresCandles(payload: { symbol: string; interval: string; startTime?: number; endTime?: number; limit?: number }): Promise<Array<{
    openTime: number;
    open: string;
    high: string;
    low: string;
    close: string;
    volume: string;
    closeTime: number;
    quoteVolume: string;
    trades: number;
    baseAssetVolume: string;
    quoteAssetVolume: string;
  }>>;
  futuresMarkPriceCandles(payload: { symbol: string; interval: string; startTime?: number; endTime?: number; limit?: number }): Promise<Array<{
    openTime: number;
    open: string;
    high: string;
    low: string;
    close: string;
    volume: string;
    closeTime: number;
    quoteVolume: string;
    trades: number;
    baseAssetVolume: string;
    quoteAssetVolume: string;
  }>>;
  futuresIndexPriceCandles(payload: { pair: string; interval: string; startTime?: number; endTime?: number; limit?: number }): Promise<Array<{
    openTime: number;
    open: string;
    high: string;
    low: string;
    close: string;
    volume: string;
    closeTime: number;
    quoteVolume: string;
    trades: number;
    baseAssetVolume: string;
    quoteAssetVolume: string;
  }>>;
  futuresTrades(payload: { symbol: string; limit?: number }): Promise<Array<{
    id: number;
    price: string;
    qty: string;
    quoteQty: string;
    time: number;
    isBuyerMaker: boolean;
    isRPITrade?: boolean;
  }>>;
  futuresDailyStats(payload?: { symbol?: string }): Promise<{
    closeTime: number;
    count: number;
    firstId: number;
    highPrice: string;
    lastId: number;
    lastPrice: string;
    lastQty: string;
    lowPrice: string;
    openPrice: string;
    openTime: number;
    priceChange: string;
    priceChangePercent: string;
    quoteVolume: string;
    symbol: string;
    volume: string;
    weightedAvgPrice: string;
  } | Array<{
    closeTime: number;
    count: number;
    firstId: number;
    highPrice: string;
    lastId: number;
    lastPrice: string;
    lastQty: string;
    lowPrice: string;
    openPrice: string;
    openTime: number;
    priceChange: string;
    priceChangePercent: string;
    quoteVolume: string;
    symbol: string;
    volume: string;
    weightedAvgPrice: string;
  }>>;
  futuresPrices(payload?: { symbol?: string }): Promise<{ [key: string]: string }>;
  futuresAllBookTickers(payload?: { symbol?: string }): Promise<{ [key: string]: {
    symbol: string;
    bidPrice: string;
    bidQty: string;
    askPrice: string;
    askQty: string;
    time: number;
    lastUpdateId: number;
  } }>;
  futuresFundingRate(payload: { symbol: string }): Promise<Array<{
    symbol: string;
    fundingTime: number;
    fundingRate: string;
    markPrice: string;
    rateType: string;
  }>>;
  futuresOrder(payload: {
    symbol: string;
    side: OrderSide;
    type: OrderType;
    quantity?: string;
    quoteOrderQty?: string;
    price?: string;
    newClientOrderId?: string;
    stopPrice?: string;
    triggerPrice?: string;
    trailingDelta?: number;
    trailingTime?: number;
    icebergQty?: string;
    newOrderRespType?: string;
    timeInForce?: TimeInForce;
    positionSide?: 'BOTH' | 'LONG' | 'SHORT';
    reduceOnly?: string;
    closePosition?: boolean;
    workingType?: 'MARK_PRICE' | 'CONTRACT_PRICE';
    priceProtect?: string;
    activationPrice?: string;
    callbackRate?: string;
    clientAlgoId?: string;
  }): Promise<{
    orderId: number;
    symbol: string;
    status: OrderStatus;
    clientOrderId: string;
    price: string;
    origQty: string;
    executedQty: string;
    cumQty: string;
    timeInForce: TimeInForce;
    type: OrderType;
    reduceOnly: boolean;
    closePosition: boolean;
    side: OrderSide;
    positionSide: string;
    stopPrice: string;
    workingType: string;
    priceProtect: boolean;
    origType: string;
    priceMatch: string;
    selfTradePreventionMode: string;
    goodTillDate: number;
    updateTime: number;
  }>;
  futuresUpdateOrder(payload: {
    orderId?: number;
    origClientOrderId?: string;
    symbol: string;
    side: OrderSide;
    type: OrderType;
    quantity?: string;
    price?: string;
    priceMatch?: string;
  }): Promise<{
    orderId: number;
    symbol: string;
    status: OrderStatus;
    clientOrderId: string;
    price: string;
    origQty: string;
    executedQty: string;
    cumQty: string;
    timeInForce: TimeInForce;
    type: OrderType;
    reduceOnly: boolean;
    closePosition: boolean;
    side: OrderSide;
    positionSide: string;
    stopPrice?: string;
    workingType?: string;
    priceProtect?: boolean;
    origType?: string;
    priceMatch?: string;
    selfTradePreventionMode?: string;
    goodTillDate?: number;
    updateTime?: number;
    orderListId?: number;
    transactTime?: number;
    cumQuote?: string;
    marginBuyBorrowAmount?: string;
    marginBuyBorrowAsset?: string;
    fills?: Array<{
      price: string;
      qty: string;
      commission: string;
      commissionAsset: string;
    }>;
  }>;
  futuresBatchOrders(payload: { batchOrders: Array<{
    symbol: string;
    side: OrderSide;
    type: OrderType;
    quantity?: string;
    quoteOrderQty?: string;
    price?: string;
    newClientOrderId?: string;
    stopPrice?: string;
    trailingDelta?: number;
    trailingTime?: number;
    icebergQty?: string;
    newOrderRespType?: string;
    timeInForce?: TimeInForce;
  }> }): Promise<Array<{
    orderId: number;
    symbol: string;
    status: OrderStatus;
    clientOrderId: string;
    price: string;
    origQty: string;
    executedQty: string;
    cumQty: string;
    timeInForce: TimeInForce;
    type: OrderType;
    reduceOnly: boolean;
    closePosition: boolean;
    side: OrderSide;
    positionSide: string;
    stopPrice: string;
    workingType: string;
    priceProtect: boolean;
    origType: string;
    priceMatch: string;
    selfTradePreventionMode: string;
    goodTillDate: number;
    updateTime: number;
    code?: number;
    msg?: string;
  }>>;
  futuresGetOrder(payload: { symbol: string; orderId?: number | string | BigNumberLike; origClientOrderId?: string; conditional?: boolean; algoId?: number | string | BigNumberLike; clientAlgoId?: string }): Promise<{
    orderId: number;
    symbol: string;
    status: OrderStatus;
    clientOrderId: string;
    price: string;
    avgPrice: string;
    origQty: string;
    executedQty: string;
    cumQuote: string;
    timeInForce: TimeInForce;
    type: OrderType;
    reduceOnly: boolean;
    closePosition: boolean;
    side: OrderSide;
    positionSide: string;
    stopPrice: string;
    workingType: string;
    priceProtect: boolean;
    origType: string;
    priceMatch: string;
    selfTradePreventionMode: string;
    goodTillDate: number;
    time: number;
    updateTime: number;
    algoId?: number | string | BigNumberLike;
    clientAlgoId?: string;
    algoType?: string;
    orderType?: string;
    quantity?: string;
    algoStatus?: string;
    actualOrderId?: string;
    actualPrice?: string;
    actualType?: string;
    actualQty?: string;
    triggerPrice?: string;
    icebergQuantity?: string;
    tpOrderType?: string;
    createTime?: number;
    triggerTime?: number;
  }>;
  futuresCancelOrder(payload: { symbol: string; orderId?: number | string | BigNumberLike; origClientOrderId?: string; conditional?: boolean; algoId?: number | string | BigNumberLike; clientAlgoId?: string }): Promise<{
    orderId: number;
    symbol: string;
    status: OrderStatus;
    clientOrderId: string;
    price: string;
    origQty: string;
    executedQty: string;
    cumQty: string;
    timeInForce: TimeInForce;
    type: OrderType;
    reduceOnly: boolean;
    closePosition: boolean;
    side: OrderSide;
    positionSide: string;
    stopPrice: string;
    workingType: string;
    priceProtect: boolean;
    origType: string;
    priceMatch: string;
    selfTradePreventionMode: string;
    goodTillDate: number;
    updateTime: number;
    algoId?: number | string | BigNumberLike;
    clientAlgoId?: string;
    code?: string;
    msg?: string;
  }>;
  futuresCancelAllOpenOrders(payload: { symbol: string; conditional?: boolean }): Promise<{
    code: number;
    msg: string;
  }>;
  futuresCancelBatchOrders(payload: { symbol: string; orderIdList: Array<number | BigNumberLike> }): Promise<Array<{
    orderId: number;
    symbol: string;
    status: OrderStatus;
    clientOrderId: string;
    price: string;
    origQty: string;
    executedQty: string;
    cumQty: string;
    timeInForce: TimeInForce;
    type: OrderType;
    reduceOnly: boolean;
    closePosition: boolean;
    side: OrderSide;
    positionSide: string;
    stopPrice: string;
    workingType: string;
    priceProtect: boolean;
    origType: string;
    priceMatch: string;
    selfTradePreventionMode: string;
    goodTillDate: number;
    updateTime: number;
    activatePrice?: string;
    priceRate?: string;
    code?: number;
    msg?: string;
  }>>;
  futuresOpenOrders(payload?: { symbol?: string; conditional?: boolean }): Promise<Array<{
    orderId: number;
    symbol: string;
    status: OrderStatus;
    clientOrderId: string;
    price: string;
    avgPrice: string;
    origQty: string;
    executedQty: string;
    cumQuote: string;
    timeInForce: TimeInForce;
    type: OrderType;
    reduceOnly: boolean;
    closePosition: boolean;
    side: OrderSide;
    positionSide: string;
    stopPrice: string;
    workingType: string;
    priceProtect: boolean;
    origType: string;
    priceMatch: string;
    selfTradePreventionMode: string;
    goodTillDate: number;
    time: number;
    strategyType: string;
    updateTime: number;
    algoId?: number | string | BigNumberLike;
    clientAlgoId?: string;
    algoType?: string;
    orderType?: string;
    quantity?: string;
    algoStatus?: string;
    actualOrderId?: string;
    actualPrice?: string;
    triggerPrice?: string;
    icebergQuantity?: string;
    tpTriggerPrice?: string;
    tpPrice?: string;
    slTriggerPrice?: string;
    slPrice?: string;
    tpOrderType?: string;
    createTime?: number;
    triggerTime?: number;
  }>>;
  futuresAllOrders(payload: { symbol: string; orderId?: number | string | BigNumberLike; startTime?: number; endTime?: number; limit?: number; conditional?: boolean }): Promise<Array<{
    orderId: number;
    symbol: string;
    status: OrderStatus;
    clientOrderId: string;
    price: string;
    avgPrice: string;
    origQty: string;
    executedQty: string;
    cumQuote: string;
    cumBase: string;
    timeInForce: TimeInForce;
    type: OrderType;
    reduceOnly: boolean;
    closePosition: boolean;
    side: OrderSide;
    positionSide: string;
    stopPrice: string;
    workingType: string;
    priceMatch: string;
    selfTradePreventionMode: string;
    goodTillDate: number;
    priceProtect: boolean;
    origType: string;
    time: number;
    updateTime: number;
    pair: string;
    algoId?: number | string | BigNumberLike;
    clientAlgoId?: string;
    algoType?: string;
    orderType?: string;
    quantity?: string;
    algoStatus?: string;
    actualOrderId?: string;
    actualPrice?: string;
    triggerPrice?: string;
    icebergQuantity?: string;
    tpTriggerPrice?: string;
    tpPrice?: string;
    slTriggerPrice?: string;
    slPrice?: string;
    tpOrderType?: string;
    createTime?: number;
    triggerTime?: number;
  }>>;
  futuresPositionRisk(payload?: { symbol?: string }): Promise<Array<{
    symbol: string;
    positionAmt: string;
    entryPrice: string;
    breakEvenPrice: string;
    markPrice: string;
    unRealizedProfit: string;
    liquidationPrice: string;
    leverage: string;
    maxNotionalValue: string;
    marginType: string;
    isolatedMargin: string;
    isAutoAddMargin: string;
    positionSide: string;
    notional: string;
    isolatedWallet: string;
    updateTime: number;
    isolated: boolean;
    adlQuantile: number;
  }>>;
  futuresLeverageBracket(payload: { symbol?: string }): Promise<Array<{
    symbol: string;
    brackets: Array<{
      bracket: number;
      initialLeverage: number;
      notionalCap: number;
      notionalFloor: number;
      maintMarginRatio: number;
      cum: number;
    }>;
    notionalCoef?: number;
  }> | {
    symbol: string;
    brackets: Array<{
      bracket: number;
      initialLeverage: number;
      notionalCap: number;
      notionalFloor: number;
      maintMarginRatio: number;
      cum: number;
    }>;
    notionalCoef?: number;
  }>;
  futuresAccountBalance(): Promise<Array<{
    accountAlias: string;
    asset: string;
    balance: string;
    crossWalletBalance: string;
    crossUnPnl: string;
    availableBalance: string;
    maxWithdrawAmount: string;
    marginAvailable: boolean;
    updateTime: number;
  }>>;
  futuresAccountInfo(): Promise<{
    feeTier: number;
    canTrade: boolean;
    canDeposit: boolean;
    canWithdraw: boolean;
    feeBurn: boolean;
    tradeGroupId: number;
    updateTime: number;
    multiAssetsMargin: boolean;
    totalInitialMargin: string;
    totalMaintMargin: string;
    totalWalletBalance: string;
    totalUnrealizedProfit: string;
    totalMarginBalance: string;
    totalPositionInitialMargin: string;
    totalOpenOrderInitialMargin: string;
    totalCrossWalletBalance: string;
    totalCrossUnPnl: string;
    availableBalance: string;
    maxWithdrawAmount: string;
    assets: Array<{
      asset: string;
      walletBalance: string;
      unrealizedProfit: string;
      marginBalance: string;
      maintMargin: string;
      initialMargin: string;
      positionInitialMargin: string;
      openOrderInitialMargin: string;
      maxWithdrawAmount: string;
      crossWalletBalance: string;
      crossUnPnl: string;
      availableBalance: string;
      marginAvailable: boolean;
      updateTime: number;
    }>;
    positions: Array<{
      symbol: string;
      initialMargin: string;
      maintMargin: string;
      unrealizedProfit: string;
      positionInitialMargin: string;
      openOrderInitialMargin: string;
      leverage: string;
      isolated: boolean;
      entryPrice: string;
      breakEvenPrice: string;
      maxNotional: string;
      positionSide: string;
      positionAmt: string;
      notional: string;
      isolatedWallet: string;
      updateTime: number;
      bidNotional: string;
      askNotional: string;
    }>;
  }>;
  futuresUserTrades(payload: { symbol: string; startTime?: number; endTime?: number; fromId?: number; limit?: number }): Promise<Array<{
    symbol: string;
    id: number;
    orderId: number;
    pair: string;
    side: OrderSide;
    price: string;
    qty: string;
    realizedPnl: string;
    quoteQty: string;
    commission: string;
    commissionAsset: string;
    time: number;
    buyer: boolean;
    maker: boolean;
    positionSide: string;
    baseQty: string;
    marginAsset: string;
  }>>;
  futuresPositionMode(payload: { dualSidePosition: boolean }): Promise<{
    dualSidePosition: boolean;
  }>;
  futuresPositionModeChange(payload: { dualSidePosition: boolean }): Promise<{
    code: number;
    msg: string;
  }>;
  futuresLeverage(payload: { symbol: string; leverage: number }): Promise<{
    symbol: string;
    leverage: number;
    maxNotionalValue: string;
  }>;
  futuresMarginType(payload: { symbol: string; marginType: string }): Promise<{
    code: number;
    msg: string;
  }>;
  futuresPositionMargin(payload: { symbol: string; positionSide: string; amount: string; type: number }): Promise<{
    code: number;
    msg: string;
  }>;
  futuresMarginHistory(payload: { symbol: string }): Promise<Array<{
    symbol: string;
    positionSide: string;
    marginType: string;
    amount: string;
    asset: string;
    time: number;
  }>>;
  futuresIncome(payload?: { symbol?: string; incomeType?: string; startTime?: number; endTime?: number; limit?: number }): Promise<Array<{
    symbol: string;
    incomeType: string;
    income: string;
    asset: string;
    time: number;
    info: string;
    tranId: number;
    tradeId: string;
  }>>;
  getMultiAssetsMargin(payload: { multiAssetsMargin: boolean }): Promise<{
    multiAssetsMargin: boolean;
  }>;
  setMultiAssetsMargin(payload: { multiAssetsMargin: boolean }): Promise<{
    code: number;
    msg: string;
  }>;

  // Algo Orders (Conditional Orders)
  futuresCreateAlgoOrder(payload: {
    symbol: string;
    side: OrderSide;
    type: 'STOP' | 'TAKE_PROFIT' | 'STOP_MARKET' | 'TAKE_PROFIT_MARKET' | 'TRAILING_STOP_MARKET';
    algoType?: 'CONDITIONAL';
    positionSide?: 'BOTH' | 'LONG' | 'SHORT';
    timeInForce?: TimeInForce;
    quantity?: string;
    price?: string;
    triggerPrice?: string;
    workingType?: 'MARK_PRICE' | 'CONTRACT_PRICE';
    priceMatch?: string;
    closePosition?: boolean;
    priceProtect?: string;
    reduceOnly?: string;
    activationPrice?: string;
    callbackRate?: string;
    clientAlgoId?: string;
    selfTradePreventionMode?: 'EXPIRE_TAKER' | 'EXPIRE_MAKER' | 'EXPIRE_BOTH' | 'NONE';
    goodTillDate?: number;
    newOrderRespType?: 'ACK' | 'RESULT';
    recvWindow?: number;
  }): Promise<{
    algoId: number | BigNumberLike;
    clientAlgoId: string;
    algoType: string;
    orderType: string;
    symbol: string;
    side: OrderSide;
    positionSide: string;
    timeInForce: string;
    quantity: string;
    algoStatus: string;
    triggerPrice: string;
    price: string;
    icebergQuantity: string | null;
    selfTradePreventionMode: string;
    workingType: string;
    priceMatch: string;
    closePosition: boolean;
    priceProtect: boolean;
    reduceOnly: boolean;
    createTime: number;
    updateTime: number;
    triggerTime: number;
    goodTillDate: number;
    activatePrice?: string;
    callbackRate?: string;
  }>;

  futuresCancelAlgoOrder(payload: {
    symbol: string;
    algoId?: number | string | BigNumberLike;
    clientAlgoId?: string;
    recvWindow?: number;
  }): Promise<{
    algoId: number | BigNumberLike;
    clientAlgoId: string;
    code: string;
    msg: string;
  }>;

  futuresCancelAllAlgoOpenOrders(payload: {
    symbol: string;
    recvWindow?: number;
  }): Promise<{
    code: number;
    msg: string;
  }>;

  futuresGetAlgoOrder(payload: {
    symbol: string;
    algoId?: number | string | BigNumberLike;
    clientAlgoId?: string;
    recvWindow?: number;
  }): Promise<{
    algoId: number | BigNumberLike;
    clientAlgoId: string;
    algoType: string;
    orderType: string;
    symbol: string;
    side: OrderSide;
    positionSide: string;
    timeInForce: string;
    quantity: string;
    algoStatus: string;
    actualOrderId: string;
    actualPrice: string;
    triggerPrice?: string;
    price?: string;
    icebergQuantity: string | null;
    tpOrderType: string;
    selfTradePreventionMode: string;
    workingType: string;
    priceMatch: string;
    closePosition: boolean;
    priceProtect: boolean;
    reduceOnly: boolean;
    createTime: number;
    updateTime: number;
    triggerTime: number;
    goodTillDate: number;
    isActivated: boolean;
    actualType?: string;
    actualQty?: string;
  }>;

  futuresGetOpenAlgoOrders(payload?: {
    symbol?: string;
    recvWindow?: number;
  }): Promise<Array<{
    algoId: number | BigNumberLike;
    clientAlgoId: string;
    algoType: string;
    orderType: string;
    symbol: string;
    side: OrderSide;
    positionSide: string;
    timeInForce: string;
    quantity: string;
    algoStatus: string;
    actualOrderId: string;
    actualQty: string;
    triggerPrice?: string;
    price?: string;
    icebergQuantity: string | null;
    selfTradePreventionMode: string;
    workingType: string;
    priceMatch: string;
    closePosition: boolean;
    priceProtect: boolean;
    reduceOnly: boolean;
    createTime: number;
    updateTime: number;
    triggerTime: number;
    goodTillDate: number;
    isActivated: boolean;
    actualPrice?: string;
    tpTriggerPrice?: string;
    tpPrice?: string;
    slTriggerPrice?: string;
    slPrice?: string;
    tpOrderType?: string;
  }>>;

  futuresGetAllAlgoOrders(payload: {
    symbol: string;
    startTime?: number;
    endTime?: number;
    limit?: number;
    recvWindow?: number;
  }): Promise<Array<{
    algoId: number | BigNumberLike;
    clientAlgoId: string;
    algoType: string;
    orderType: string;
    symbol: string;
    side: OrderSide;
    positionSide: string;
    timeInForce: string;
    quantity: string;
    algoStatus: string;
    actualOrderId: string;
    actualPrice: string;
    triggerPrice?: string;
    price?: string;
    icebergQuantity: string | null;
    tpOrderType: string;
    selfTradePreventionMode: string;
    workingType: string;
    priceMatch: string;
    closePosition: boolean;
    priceProtect: boolean;
    reduceOnly: boolean;
    createTime: number;
    updateTime: number;
    triggerTime: number;
    goodTillDate: number;
    isActivated: boolean;
    tpTriggerPrice?: string;
    tpPrice?: string;
    slTriggerPrice?: string;
    slPrice?: string;
  }>>;
  futuresRpiDepth(payload: { symbol: string; limit?: number }): Promise<{
    lastUpdateId: number;
    asks: Array<[string, string]>;
    bids: Array<[string, string]>;
  }>;
  futuresSymbolAdlRisk(payload?: { symbol?: string }): Promise<{
    symbol: string;
    adlRisk: string;
    updateTime: number;
  } | Array<{
    symbol: string;
    adlRisk: string;
    updateTime: number;
  }>>;
  futuresCommissionRate(payload: { symbol: string }): Promise<{
    symbol: string;
    makerCommissionRate: string;
    takerCommissionRate: string;
    rpiCommissionRate?: string;
  }>;

  futuresTradesHistory(payload: { symbol: string; limit?: number | string; fromId?: number | string; }): Promise<Array<{
    id: number;
    price: string;
    qty: string;
    quoteQty: string;
    time: number;
    isBuyerMaker: boolean;
    isRPITrade: boolean;
  }>>;
  futuresContinuousCandles(payload: { pair: string; contractType: string; interval: string; startTime?: number | string; endTime?: number | string; limit?: number | string; }): Promise<Array<{
    openTime: number;
    open: string;
    high: string;
    low: string;
    close: string;
    volume: string;
    closeTime: number;
    quoteVolume: string;
    trades: number;
    baseAssetVolume: string;
    quoteAssetVolume: string;
  }>>;
  futuresPremiumIndexCandles(payload: { symbol: string; interval: string; startTime?: number | string; endTime?: number | string; limit?: number | string; }): Promise<Array<{
    openTime: number;
    open: string;
    high: string;
    low: string;
    close: string;
    volume: string;
    closeTime: number;
    quoteVolume: string;
    trades: number;
    baseAssetVolume: string;
    quoteAssetVolume: string;
  }>>;
  futuresPriceTicker(payload?: { symbol?: string; }): Promise<{
    symbol: string;
    price: string;
    time: number;
  } | Array<{
    symbol: string;
    price: string;
    time: number;
  }>>;
  futuresFundingInfo(): Promise<Array<{
    symbol: string;
    adjustedFundingRateCap: string;
    adjustedFundingRateFloor: string;
    fundingIntervalHours: number;
    disclaimer: boolean;
    updateTime: any;
  }>>;
  futuresOpenInterest(payload: { symbol: string; }): Promise<{
    symbol: string;
    openInterest: string;
    time: number;
  }>;
  futuresOpenInterestHistory(payload: { symbol: string; period: string; limit?: number | string; startTime?: number | string; endTime?: number | string; }): Promise<Array<{
    symbol: string;
    sumOpenInterest: string;
    sumOpenInterestValue: string;
    CMCCirculatingSupply: string;
    timestamp: number;
  }>>;
  futuresTopLongShortAccountRatio(payload: { symbol: string; period: string; limit?: number | string; startTime?: number | string; endTime?: number | string; }): Promise<Array<{
    symbol: string;
    longAccount: string;
    longShortRatio: string;
    shortAccount: string;
    timestamp: number;
  }>>;
  futuresTopLongShortPositionRatio(payload: { symbol: string; period: string; limit?: number | string; startTime?: number | string; endTime?: number | string; }): Promise<Array<{
    symbol: string;
    longAccount: string;
    longShortRatio: string;
    shortAccount: string;
    timestamp: number;
  }>>;
  futuresTakerBuySellVolume(payload: { symbol: string; period: string; limit?: number | string; startTime?: number | string; endTime?: number | string; }): Promise<Array<{
    buySellRatio: string;
    sellVol: string;
    buyVol: string;
    timestamp: number;
  }>>;
  futuresBasis(payload: { pair: string; contractType: string; period: string; limit?: number | string; startTime?: number | string; endTime?: number | string; }): Promise<Array<{
    indexPrice: string;
    contractType: string;
    basisRate: string;
    futuresPrice: string;
    annualizedBasisRate: string;
    basis: string;
    pair: string;
    timestamp: number;
  }>>;
  futuresDeliveryPrice(payload: { pair: string; }): Promise<Array<{
    deliveryTime: number;
    deliveryPrice: number;
  }>>;
  futuresIndexInfo(payload?: { symbol?: string; }): Promise<Array<{
    symbol: string;
    time: number;
    component: string;
    baseAssetList: Array<{
      baseAsset: string;
      quoteAsset: string;
      weightInQuantity: string;
      weightInPercentage: string;
    }>;
  }>>;
  futuresAssetIndex(payload?: { symbol?: string; }): Promise<{
    symbol: string;
    time: number;
    index: string;
    bidBuffer: string;
    askBuffer: string;
    bidRate: string;
    askRate: string;
    autoExchangeBidBuffer: string;
    autoExchangeAskBuffer: string;
    autoExchangeBidRate: string;
    autoExchangeAskRate: string;
  } | Array<{
    symbol: string;
    time: number;
    index: string;
    bidBuffer: string;
    askBuffer: string;
    bidRate: string;
    askRate: string;
    autoExchangeBidBuffer: string;
    autoExchangeAskBuffer: string;
    autoExchangeBidRate: string;
    autoExchangeAskRate: string;
  }>>;
  futuresConstituents(payload: { symbol: string; }): Promise<{
    symbol: string;
    time: number;
    constituents: Array<{
      exchange: string;
      symbol: string;
      price: string;
      weight: string;
    }>;
  }>;
  futuresInsuranceBalance(payload?: { symbol?: string; }): Promise<{
    symbols: string[];
    assets: Array<{
      asset: string;
      marginBalance: string;
      updateTime: number;
    }>;
  } | Array<{
    symbols: string[];
    assets: Array<{
      asset: string;
      marginBalance: string;
      updateTime: number;
    }>;
  }>>;
  futuresTradingSchedule(): Promise<{
    updateTime: number;
    marketSchedules: {
      EQUITY: {
        sessions: Array<{
          startTime: number;
          endTime: number;
          type: string;
        }>;
      };
      FX: {
        sessions: Array<{
          startTime: number;
          endTime: number;
          type: string;
        }>;
      };
      HK_EQUITY: {
        sessions: Array<{
          startTime: number;
          endTime: number;
          type: string;
        }>;
      };
      KR_EQUITY: {
        sessions: Array<{
          startTime: number;
          endTime: number;
          type: string;
        }>;
      };
      TW_EQUITY: {
        sessions: Array<{
          startTime: number;
          endTime: number;
          type: string;
        }>;
      };
      COMMODITY: {
        sessions: Array<{
          startTime: number;
          endTime: number;
          type: string;
        }>;
      };
      CN_EQUITY: {
        sessions: Array<{
          startTime: number;
          endTime: number;
          type: string;
        }>;
      };
    };
  }>;
  futuresConvertExchangeInfo(payload?: { fromAsset?: string; toAsset?: string; }): Promise<Array<{
    fromAsset: string;
    toAsset: string;
    fromAssetMinAmount: string;
    fromAssetMaxAmount: string;
    toAssetMinAmount: string;
    toAssetMaxAmount: string;
    fromIsBase: boolean;
  }>>;
  futuresOrderTest(payload: { symbol: string; side: string; type: string; positionSide?: string; reduceOnly?: string; quantity?: number | string; price?: number | string; newClientOrderId?: string; stopPrice?: number | string; closePosition?: string; activationPrice?: number | string; callbackRate?: number | string; timeInForce?: string; workingType?: string; priceProtect?: string; newOrderRespType?: string; priceMatch?: string; selfTradePreventionMode?: string; goodTillDate?: number | string; recvWindow?: number | string; }): Promise<{
    orderId: number;
    symbol: string;
    status: string;
    clientOrderId: string;
    price: string;
    origQty: string;
    executedQty: string;
    timeInForce: string;
    type: string;
    reduceOnly: boolean;
    closePosition: boolean;
    side: string;
    stopPrice: string;
    priceProtect: boolean;
    origType: string;
    updateTime: number;
    cumQty?: string;
    cumQuote?: string;
    avgPrice?: string;
    positionSide?: string;
    activatePrice?: string;
    priceRate?: string;
    workingType?: string;
    priceMatch?: string;
    selfTradePreventionMode?: string;
    goodTillDate?: number;
  }>;
  futuresUpdateBatchOrders(payload: { batchOrders: any[]; recvWindow?: number | string; }): Promise<Array<{
    orderId: number;
    symbol: string;
    status: string;
    clientOrderId: string;
    price: string;
    origQty: string;
    executedQty: string;
    cumQty: string;
    timeInForce: string;
    type: string;
    reduceOnly: boolean;
    closePosition: boolean;
    side: string;
    positionSide: string;
    stopPrice: string;
    workingType: string;
    priceProtect: boolean;
    origType: string;
    priceMatch: string;
    selfTradePreventionMode: string;
    goodTillDate: number;
    updateTime: number;
    pair?: string;
    modifyId?: number;
    code?: number;
    msg?: string;
  }>>;
  futuresOrderAmendments(payload: { symbol: string; orderId?: number | string | BigNumberLike; origClientOrderId?: string; startTime?: number | string; endTime?: number | string; limit?: number | string; recvWindow?: number | string; }): Promise<Array<{
    amendment: {
      count: number;
      origQty: {
        after: string;
        before: string;
      };
      price: {
        after: string;
        before: string;
      };
      modifyId?: number;
    };
    amendmentId: number;
    clientOrderId: string;
    orderId: number;
    pair: string;
    priceMatch: string;
    symbol: string;
    time: number;
  }>>;
  futuresCountdownCancelAll(payload: { symbol: string; countdownTime: number | string; recvWindow?: number | string; }): Promise<{
    symbol: string;
    countdownTime: string;
  }>;
  futuresOpenOrder(payload: { symbol: string; orderId?: number | string | BigNumberLike; origClientOrderId?: string; recvWindow?: number | string; }): Promise<{
    orderId: number;
    symbol: string;
    status: string;
    clientOrderId: string;
    price: string;
    avgPrice: string;
    origQty: string;
    executedQty: string;
    cumQuote: string;
    timeInForce: string;
    type: string;
    reduceOnly: boolean;
    closePosition: boolean;
    side: string;
    positionSide: string;
    stopPrice: string;
    workingType: string;
    priceProtect: boolean;
    origType: string;
    priceMatch: string;
    selfTradePreventionMode: string;
    goodTillDate: number;
    time: number;
    strategyType: string;
    updateTime: number;
    activatePrice?: string;
    priceRate?: string;
  }>;
  futuresForceOrders(payload?: { symbol?: string; autoCloseType?: string; startTime?: number | string; endTime?: number | string; limit?: number | string; recvWindow?: number | string; }): Promise<Array<{
    orderId: number;
    symbol: string;
    pair: string;
    status: string;
    clientOrderId: string;
    price: string;
    avgPrice: string;
    origQty: string;
    executedQty: string;
    cumQuote: string;
    cumBase: string;
    timeInForce: string;
    type: string;
    reduceOnly: boolean;
    closePosition: boolean;
    side: string;
    positionSide: string;
    stopPrice: string;
    workingType: string;
    origType: string;
    time: number;
    updateTime: number;
  }>>;
  futuresAdlQuantile(payload?: { symbol?: string; recvWindow?: number | string; }): Promise<{ [key: string]: any }>;
  futuresPositionRiskV3(payload?: { symbol?: string; recvWindow?: number | string; }): Promise<Array<{
    symbol: string;
    positionSide: string;
    positionAmt: string;
    entryPrice: string;
    breakEvenPrice: string;
    markPrice: string;
    unRealizedProfit: string;
    liquidationPrice: string;
    isolatedMargin: string;
    notional: string;
    marginAsset: string;
    isolatedWallet: string;
    initialMargin: string;
    maintMargin: string;
    positionInitialMargin: string;
    openOrderInitialMargin: string;
    adl: number;
    bidNotional: string;
    askNotional: string;
    updateTime: number;
  }>>;
  futuresAccountInfoV3(payload?: { recvWindow?: number | string; }): Promise<{
    totalInitialMargin: string;
    totalMaintMargin: string;
    totalWalletBalance: string;
    totalUnrealizedProfit: string;
    totalMarginBalance: string;
    totalPositionInitialMargin: string;
    totalOpenOrderInitialMargin: string;
    totalCrossWalletBalance: string;
    totalCrossUnPnl: string;
    availableBalance: string;
    maxWithdrawAmount: string;
    assets: Array<{
      asset: string;
      walletBalance: string;
      unrealizedProfit: string;
      marginBalance: string;
      maintMargin: string;
      initialMargin: string;
      positionInitialMargin: string;
      openOrderInitialMargin: string;
      crossWalletBalance: string;
      crossUnPnl: string;
      availableBalance: string;
      maxWithdrawAmount: string;
      updateTime: number;
    }>;
    positions: Array<{
      symbol: string;
      positionSide: string;
      positionAmt: string;
      unrealizedProfit: string;
      isolatedMargin: string;
      notional: string;
      isolatedWallet: string;
      initialMargin: string;
      maintMargin: string;
      updateTime: number;
    }>;
  }>;
  futuresAccountBalanceV3(payload?: { recvWindow?: number | string; }): Promise<Array<{
    accountAlias: string;
    asset: string;
    balance: string;
    crossWalletBalance: string;
    crossUnPnl: string;
    availableBalance: string;
    maxWithdrawAmount: string;
    marginAvailable: boolean;
    updateTime: number;
  }>>;
  futuresAccountConfig(payload?: { recvWindow?: number | string; }): Promise<{
    feeTier: number;
    canTrade: boolean;
    canDeposit: boolean;
    canWithdraw: boolean;
    dualSidePosition: boolean;
    updateTime: number;
    multiAssetsMargin: boolean;
    tradeGroupId: number;
  }>;
  futuresSymbolConfig(payload?: { symbol?: string; recvWindow?: number | string; }): Promise<Array<{
    symbol: string;
    marginType: string;
    isAutoAddMargin: boolean;
    leverage: number;
    maxNotionalValue: string;
  }>>;
  futuresApiTradingStatus(payload?: { symbol?: string; recvWindow?: number | string; }): Promise<{
    indicators: {
      BTCUSDT?: Array<{
        isLocked: boolean;
        plannedRecoverTime: number;
        indicator: string;
        value: number;
        triggerValue: number;
      }>;
      ETHUSDT?: Array<{
        isLocked: boolean;
        plannedRecoverTime: number;
        indicator: string;
        value: number;
        triggerValue: number;
      }>;
      ACCOUNT?: Array<{
        indicator: string;
        value: number;
        triggerValue: number;
        plannedRecoverTime: number;
        isLocked: boolean;
      }>;
    };
    updateTime: number;
  }>;
  futuresOrderRateLimit(payload?: { recvWindow?: number | string; }): Promise<Array<{
    rateLimitType: string;
    interval: string;
    intervalNum: number;
    limit: number;
  }>>;
  futuresGetFeeBurn(payload?: { recvWindow?: number | string; }): Promise<{
    feeBurn: boolean;
  }>;
  futuresSetFeeBurn(payload: { feeBurn: string; recvWindow?: number | string; }): Promise<{
    code: number;
    msg: string;
  }>;
  futuresPmAccountInfo(payload: { asset: string; recvWindow?: number | string; }): Promise<{
    maxWithdrawAmountUSD: string;
    asset: string;
    maxWithdrawAmount: string;
  }>;
  futuresStockContract(payload?: { recvWindow?: number | string; }): Promise<{
    code: number;
    msg: string;
  }>;
  futuresOrderHistoryDownloadId(payload: { startTime: number | string; endTime: number | string; recvWindow?: number | string; }): Promise<{
    avgCostTimestampOfLast30d: number;
    downloadId: string;
  }>;
  futuresOrderHistoryDownloadLink(payload: { downloadId: string; recvWindow?: number | string; }): Promise<{
    downloadId: string;
    status: string;
    url: string;
    notified: boolean;
    expirationTimestamp: number;
    isExpired: string;
  }>;
  futuresTradeHistoryDownloadId(payload: { startTime: number | string; endTime: number | string; recvWindow?: number | string; }): Promise<{
    avgCostTimestampOfLast30d: number;
    downloadId: string;
  }>;
  futuresTradeHistoryDownloadLink(payload: { downloadId: string; recvWindow?: number | string; }): Promise<{
    downloadId: string;
    status: string;
    url: string;
    notified: boolean;
    expirationTimestamp: number;
    isExpired: string;
  }>;
  futuresIncomeHistoryDownloadId(payload: { startTime: number | string; endTime: number | string; recvWindow?: number | string; }): Promise<{
    avgCostTimestampOfLast30d: number;
    downloadId: string;
  }>;
  futuresIncomeHistoryDownloadLink(payload: { downloadId: string; recvWindow?: number | string; }): Promise<{
    downloadId: string;
    status: string;
    url: string;
    notified: boolean;
    expirationTimestamp: number;
    isExpired: string;
  }>;
  futuresConvertGetQuote(payload: { fromAsset: string; toAsset: string; fromAmount?: number | string; toAmount?: number | string; validTime?: string; recvWindow?: number | string; }): Promise<{
    quoteId: string;
    ratio: string;
    inverseRatio: string;
    validTimestamp: number;
    toAmount: string;
    fromAmount: string;
  }>;
  futuresConvertAcceptQuote(payload: { quoteId: string; recvWindow?: number | string; }): Promise<{
    orderId: string;
    createTime: number;
    orderStatus: string;
  }>;
  futuresConvertOrderStatus(payload?: { orderId?: string; quoteId?: string; }): Promise<{
    orderId: number;
    orderStatus: string;
    fromAsset: string;
    fromAmount: string;
    toAsset: string;
    toAmount: string;
    ratio: string;
    inverseRatio: string;
    createTime: number;
  }>;
}
