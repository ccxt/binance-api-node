import { BigNumberLike } from './shared';
import { BinanceRestClient } from './base';
import { OrderType, OrderSide, TimeInForce } from './base';

export interface MarginAsset {
  asset: string;
  borrowed: string;
  free: string;
  interest: string;
  locked: string;
  netAsset: string;
}

export type CapitalFlowType =
  | 'TRANSFER'
  | 'BORROW'
  | 'REPAY'
  | 'BUY_INCOME'
  | 'BUY_EXPENSE'
  | 'SELL_INCOME'
  | 'SELL_EXPENSE'
  | 'TRADING_COMMISSION'
  | 'BUY_LIQUIDATION'
  | 'SELL_LIQUIDATION'
  | 'REPAY_LIQUIDATION'
  | 'OTHER_LIQUIDATION'
  | 'LIQUIDATION_FEE'
  | 'SMALL_BALANCE_CONVERT'
  | 'COMMISSION_RETURN'
  | 'SMALL_CONVERT'


export interface MarginAccountInfo {
  borrowEnabled: boolean;
  marginLevel: string;
  totalAssetOfBtc: string;
  totalLiabilityOfBtc: string;
  totalNetAssetOfBtc: string;
  tradeEnabled: boolean;
  transferEnabled: boolean;
  userAssets: MarginAsset[];
}

export interface MarginIsolatedAsset {
  asset: string;
  borrowEnabled: boolean;
  borrowed: string;
  free: string;
  interest: string;
  locked: string;
  netAsset: string;
  netAssetOfBtc: string;
  repayEnabled: boolean;
  totalAsset: string;
}

export interface MarginIsolatedSymbol {
  baseAsset: MarginIsolatedAsset;
  quoteAsset: MarginIsolatedAsset;
  symbol: string;
  isolatedCreated: boolean;
  marginLevel: string;
  marginLevelStatus: 'EXCESSIVE' | 'NORMAL' | 'MARGIN_CALL' | 'PRE_LIQUIDATION' | 'FORCE_LIQUIDATION';
  marginRatio: string;
  indexPrice: string;
  liquidatePrice: string;
  liquidateRate: string;
  tradeEnabled: boolean;
}

export interface MarginIsolatedAccount {
  assets: MarginIsolatedSymbol[];
  totalAssetOfBtc: string;
  totalLiabilityOfBtc: string;
  totalNetAssetOfBtc: string;
}

export interface MarginMaxBorrow {
  amount: string;
  borrowLimit: string;
}

export interface MarginOrderParams {
  symbol: string;
  isIsolated?: 'TRUE' | 'FALSE';
  side: OrderSide;
  type: OrderType;
  quantity?: string;
  quoteOrderQty?: string;
  price?: string;
  stopPrice?: string;
  newClientOrderId?: string;
  icebergQty?: string;
  newOrderRespType?: 'ACK' | 'RESULT' | 'FULL';
  sideEffectType?: 'NO_SIDE_EFFECT' | 'MARGIN_BUY' | 'AUTO_REPAY';
  timeInForce?: TimeInForce;
  recvWindow?: number;
}

export interface MarginOrderOcoParams extends Omit<MarginOrderParams, 'type'> {
  stopLimitPrice?: string;
  stopLimitTimeInForce?: TimeInForce;
  takeProfitPrice?: string;
  takeProfitLimitPrice?: string;
  takeProfitLimitTimeInForce?: TimeInForce;
  takeProfitIcebergQty?: string;
  stopLossPrice?: string;
  stopLossLimitPrice?: string;
  stopLossLimitTimeInForce?: TimeInForce;
  stopLossIcebergQty?: string;
  stopIcebergQty?: string;
  limitIcebergQty?: string;
  limitTimeInForce?: TimeInForce;
}

export interface MarginInterestHistory {
  txId: string;
  interestAccuredTime: number;
  asset: string;
  rawAsset?: string;
  principal: string;
  interest: string;
  interestRate: string;
  type: string;
  isolatedSymbol: string;
}

export interface MarginEndpoints extends BinanceRestClient {
  // Account endpoints
  marginAccountInfo(): Promise<MarginAccountInfo>;
  marginCapitalFlow(params?: {
    asset?: string;
    /**
     * Required when querying isolated data
     */
    symbol?: string;
    type?: CapitalFlowType;
    /**
     * Only supports querying the data of the last 90 days
     */
    startTime?: number;
    endTime?: number;
    fromId?: number;
    /**
     * The number of data items returned each time is limited. Default 500; Max 1000.
     */
    limit?: number;
    recvWindow?: number;
  }): Promise<
    {
      id: number;
      tranId: number;
      timestamp: number;
      asset: string;
      symbol: string;
      type: CapitalFlowType;
      amount: number;
    }[]
  >;
  marginIsolatedAccount(params: { symbols: string }): Promise<MarginIsolatedAccount>;
  marginMaxBorrow(params: { asset: string; isolatedSymbol?: string }): Promise<MarginMaxBorrow>;
  marginInterestHistory(params: {
    asset?: string;
    isolatedSymbol?: string;
    startTime?: number;
    endTime?: number;
    current?: number;
    size?: number;
    timestamp?: number;
  }): Promise<{ total: number; rows: MarginInterestHistory[] }>;
  marginCreateIsolated(params: { base: string; quote: string }): Promise<{ success: boolean; symbol: string }>;
  marginIsolatedTransfer(params: {
    asset: string;
    symbol: string;
    transFrom: 'SPOT' | 'ISOLATED_MARGIN';
    transTo: 'SPOT' | 'ISOLATED_MARGIN';
    amount: string;
  }): Promise<{ tranId: number }>;
  marginIsolatedTransferHistory(params: {
    symbol: string;
    asset?: string;
    transFrom?: 'SPOT' | 'ISOLATED_MARGIN';
    transTo?: 'SPOT' | 'ISOLATED_MARGIN';
    startTime?: number;
    endTime?: number;
    current?: number;
    size?: number;
  }): Promise<{
    rows: Array<{
      amount: string;
      asset: string;
      status: string;
      timestamp: number;
      txId: number;
      transFrom: string;
      transTo: string;
    }>;
    total: number;
  }>;
  disableMarginAccount(params: { symbol: string }): Promise<{ success: boolean; symbol: string }>;
  enableMarginAccount(params: { symbol: string }): Promise<{ success: boolean; symbol: string }>;
  isolatedMarginAllPairs(params: {
    symbol?: string
  }): Promise<
    {
      base: string;
      isBuyAllowed: boolean;
      isMarginTrade: boolean;
      isSellAllowed: boolean;
      quote: string;
      symbol: string;
    }[]
  >;
  isolatedMarginAccount(params: {
    /**
     * Max 5 symbols can be sent; separated by ",". e.g. "BTCUSDT,BNBUSDT,ADAUSDT"
     */
    symbols?: string;
    recvWindow?: number;
  }): Promise<{
    assets: {
      baseAsset: {
        asset: string;
        borrowEnabled: boolean;
        borrowed: number;
        free: number;
        interest: number;
        locked: number;
        netAsset: number;
        netAssetOfBtc: number;
        repayEnabled: boolean;
        totalAsset: number;
      },
      quoteAsset: {
        asset: string;
        borrowEnabled: boolean;
        borrowed: number;
        free: number;
        interest: number;
        locked: number;
        netAsset: number;
        netAssetOfBtc: number;
        repayEnabled: boolean;
        totalAsset: number;
      };
      symbol: string;
      isolatedCreated: boolean;
      enabled: boolean;
      marginLevel: number;
      marginLevelStatus:
      | 'EXCESSIVE'
      | 'NORMAL'
      | 'MARGIN_CALL'
      | 'PRE_LIQUIDATION'
      | 'FORCE_LIQUIDATION';
      marginRatio: number;
      indexPrice: number;
      liquidatePrice: number;
      liquidateRate: number;
      tradeEnabled: boolean;
    }[]
  }>;
  marginAccount(): Promise<MarginAccountInfo>;

  // Order endpoints
  marginOrder(params: MarginOrderParams): Promise<{
    symbol: string;
    orderId: number;
    clientOrderId: string;
    isIsolated: boolean;
    transactTime: number;
    price: string;
    origQty: string;
    executedQty: string;
    cummulativeQuoteQty: string;
    status: string;
    timeInForce: string;
    type: string;
    side: string;
    selfTradePreventionMode: string;
    marginBuyBorrowAmount: number;
    marginBuyBorrowAsset: string;
    fills: Array<{
      price: string;
      qty: string;
      commission: string;
      commissionAsset: string;
      tradeId: number;
    }>;
  }>;
  marginOrderOco(params: MarginOrderOcoParams): Promise<{
    orderListId: number;
    contingencyType: string;
    listStatusType: string;
    listOrderStatus: string;
    listClientOrderId: string;
    transactionTime: number;
    symbol: string;
    marginBuyBorrowAmount: string;
    marginBuyBorrowAsset: string;
    isIsolated: boolean;
    orders: Array<{
      symbol: string;
      orderId: number;
      clientOrderId: string;
    }>;
    orderReports: Array<{
      symbol: string;
      orderId: number;
      orderListId: number;
      clientOrderId: string;
      transactTime: number;
      price: string;
      origQty: string;
      executedQty: string;
      cummulativeQuoteQty: string;
      status: string;
      timeInForce: string;
      type: string;
      side: string;
      stopPrice: string;
      selfTradePreventionMode: string;
    }>;
  }>;
  marginCancelOrder(params: {
    symbol: string;
    orderId?: number;
    origClientOrderId?: string;
    newClientOrderId?: string;
  }): Promise<{
    symbol: string;
    orderId: string;
    origClientOrderId: string;
    clientOrderId: string;
    price: string;
    origQty: string;
    executedQty: string;
    cummulativeQuoteQty: string;
    status: string;
    timeInForce: string;
    type: string;
    side: string;
    isIsolated: boolean;
  }>;
  marginOpenOrders(params?: { symbol?: string; isIsolated?: string }): Promise<any[]>;
  marginCancelOpenOrders(params: { symbol: string; isIsolated?: string }): Promise<any[]>;
  marginGetOrder(params: {
    symbol: string;
    isIsolated?: string;
    orderId?: string;
    origClientOrderId?: string;
  }): Promise<{
    clientOrderId: string;
    cummulativeQuoteQty: string;
    executedQty: string;
    icebergQty: string;
    isWorking: boolean;
    orderId: number;
    origQty: string;
    price: string;
    side: string;
    status: string;
    stopPrice: string;
    symbol: string;
    isIsolated: boolean;
    time: number;
    timeInForce: string;
    type: string;
    selfTradePreventionMode: string;
    updateTime: number;
  }>;
  marginGetOrderOco(params: {
    orderListId?: number;
    symbol?: string;
    isIsolated?: boolean;
    listClientOrderId?: string;
  }): Promise<{
    orderListId: number;
    contingencyType: string;
    listStatusType: string;
    listOrderStatus: string;
    listClientOrderId: string;
    transactionTime: number;
    symbol: string;
    isIsolated: boolean;
    orders: Array<{
      symbol: string;
      orderId: number;
      clientOrderId: string;
    }>;
  }>;

  // Loan endpoints
  marginLoan(params: { asset: string; amount: string; isIsolated?: string; symbol?: string }): Promise<{ tranId: number }>;
  marginRepay(params: { asset: string; amount: string; isIsolated?: string; symbol?: string }): Promise<{ tranId: number }>;

  marginBorrowRepay(payload: { asset: string; isIsolated: string; amount: string; type: string; symbol?: string; recvWindow?: number | string; }): Promise<{
    tranId: number;
  }>;
  marginBorrowRepayHistory(payload: { type: string; asset?: string; isolatedSymbol?: string; txId?: number | string; startTime?: number | string; endTime?: number | string; current?: number | string; size?: number | string; recvWindow?: number | string; }): Promise<{
    rows: Array<{
      type: string;
      isolatedSymbol: string;
      amount: string;
      asset: string;
      interest: string;
      principal: string;
      status: string;
      timestamp: number;
      txId: number;
    }>;
    total: number;
  }>;
  marginTransferHistory(payload?: { asset?: string; type?: string; startTime?: number | string; endTime?: number | string; current?: number | string; size?: number | string; isolatedSymbol?: string; recvWindow?: number | string; }): Promise<{
    rows: Array<{
      amount: string;
      asset: string;
      status: string;
      timestamp: number;
      txId: number;
      type: string;
      transFrom: string;
      transTo: string;
      fromSymbol: string;
      toSymbol: string;
    }>;
    total: number;
  }>;
  marginMaxTransferable(payload: { asset: string; isolatedSymbol?: string; recvWindow?: number | string; }): Promise<{
    amount: string;
  }>;
  marginSetMaxLeverage(payload: { maxLeverage: number | string; }): Promise<{
    success: boolean;
  }>;
  marginTradeCoeff(payload?: { recvWindow?: number | string; }): Promise<{
    normalBar: string;
    marginCallBar: string;
    forceLiquidationBar: string;
  }>;
  marginCapitalFlowV2(payload?: { asset?: string; symbol?: string; type?: string; startTime?: number | string; endTime?: number | string; fromId?: number | string; limit?: number | string; recvWindow?: number | string; }): Promise<{
    rows: Array<{
      id: number;
      tranId: number;
      timestamp: number;
      asset: string;
      symbol: string;
      type: string;
      amount: string;
      note: string;
    }>;
    nextFromId: number;
  }>;
  marginCrossFeeData(payload?: { vipLevel?: number | string; coin?: string; recvWindow?: number | string; }): Promise<Array<{
    vipLevel: number;
    coin: string;
    transferIn: boolean;
    borrowable: boolean;
    dailyInterest: string;
    yearlyInterest: string;
    borrowLimit: string;
    marginablePairs: string[];
  }>>;
  marginIsolatedFeeData(payload?: { vipLevel?: number | string; symbol?: string; recvWindow?: number | string; }): Promise<Array<{
    vipLevel: number;
    symbol: string;
    leverage: string;
    data: Array<{
      coin: string;
      dailyInterest: string;
      borrowLimit: string;
    }>;
  }>>;
  marginIsolatedAccountLimit(payload?: { recvWindow?: number | string; }): Promise<{
    enabledAccount: number;
    maxAccount: number;
  }>;
  marginIsolatedTier(payload: { symbol: string; tier?: number | string; recvWindow?: number | string; }): Promise<Array<{
    symbol: string;
    tier: number;
    effectiveMultiple: string;
    initialRiskRatio: string;
    liquidationRiskRatio: string;
    baseAssetMaxBorrowable: string;
    quoteAssetMaxBorrowable: string;
  }>>;
  marginNextHourlyInterestRate(payload: { assets: string; isIsolated: string; }): Promise<Array<{
    asset: string;
    nextHourlyInterestRate: string;
  }>>;
  marginInterestRateHistory(payload: { asset: string; vipLevel?: number | string; startTime?: number | string; endTime?: number | string; recvWindow?: number | string; }): Promise<Array<{
    asset: string;
    dailyInterestRate: string;
    timestamp: number;
    vipLevel: number;
  }>>;
  marginAllAssets(payload?: { asset?: string; }): Promise<Array<{
    assetFullName: string;
    assetName: string;
    isBorrowable: boolean;
    isMortgageable: boolean;
    userMinBorrow: string;
    userMinRepay: string;
    delistTime: number;
  }>>;
  marginAllPairs(payload?: { symbol?: string; }): Promise<Array<{
    base: string;
    id: number;
    isBuyAllowed: boolean;
    isMarginTrade: boolean;
    isSellAllowed: boolean;
    quote: string;
    symbol: string;
    delistTime: number;
  }>>;
  marginPriceIndex(payload: { symbol: string; }): Promise<{
    calcTime: number;
    price: string;
    symbol: string;
  }>;
  marginCrossCollateralRatio(): Promise<Array<{
    collaterals: Array<{
      minUsdValue: string;
      maxUsdValue: string;
      discountRate: string;
    }>;
    assetNames: string[];
  }>>;
  marginLeverageBracket(): Promise<any>;
  marginRiskBasedLiquidationRatio(): Promise<any>;
  marginRestrictedAssets(): Promise<{
    openLongRestrictedAsset: string[];
    maxCollateralExceededAsset: string[];
  }>;
  marginAvailableInventory(payload: { type: string; }): Promise<{
    assets: any;
    updateTime: number;
  }>;
  marginDelistSchedule(payload?: { recvWindow?: number | string; }): Promise<Array<{
    delistTime: number;
    crossMarginAssets: string[];
    isolatedMarginSymbols: string[];
  }>>;
  marginListSchedule(payload?: { recvWindow?: number | string; }): Promise<Array<{
    listTime: number;
    crossMarginAssets: string[];
    isolatedMarginSymbols: string[];
  }>>;
  marginLimitPricePairs(): Promise<{
    crossMarginSymbols: string[];
  }>;
  marginOrderOto(payload: { symbol: string; workingType: string; workingSide: string; workingPrice: number | string; workingQuantity: number | string; workingIcebergQty: number | string; pendingType: string; pendingSide: string; pendingQuantity: number | string; isIsolated?: string; listClientOrderId?: string; newOrderRespType?: string; sideEffectType?: string; selfTradePreventionMode?: string; autoRepayAtCancel?: boolean | string; workingClientOrderId?: string; workingTimeInForce?: string; pendingClientOrderId?: string; pendingPrice?: number | string; pendingStopPrice?: number | string; pendingTrailingDelta?: number | string; pendingIcebergQty?: number | string; pendingTimeInForce?: string; }): Promise<{
    orderListId: number;
    contingencyType: string;
    listStatusType: string;
    listOrderStatus: string;
    listClientOrderId: string;
    transactionTime: number;
    symbol: string;
    isIsolated: boolean;
    orders: Array<{
      symbol: string;
      orderId: number;
      clientOrderId: string;
    }>;
    orderReports: Array<{
      symbol: string;
      orderId: number;
      orderListId: number;
      clientOrderId: string;
      transactTime: number;
      price: string;
      origQty: string;
      executedQty: string;
      cummulativeQuoteQty: string;
      status: string;
      timeInForce: string;
      type: string;
      side: string;
      selfTradePreventionMode: string;
    }>;
  }>;
  marginOrderOtoco(payload: { symbol: string; workingType: string; workingSide: string; workingPrice: number | string; workingQuantity: number | string; pendingSide: string; pendingQuantity: number | string; pendingAboveType: string; isIsolated?: string; sideEffectType?: string; autoRepayAtCancel?: boolean | string; listClientOrderId?: string; newOrderRespType?: string; selfTradePreventionMode?: string; workingClientOrderId?: string; workingIcebergQty?: number | string; workingTimeInForce?: string; pendingAboveClientOrderId?: string; pendingAbovePrice?: number | string; pendingAboveStopPrice?: number | string; pendingAboveTrailingDelta?: number | string; pendingAboveIcebergQty?: number | string; pendingAboveTimeInForce?: string; pendingBelowType?: string; pendingBelowClientOrderId?: string; pendingBelowPrice?: number | string; pendingBelowStopPrice?: number | string; pendingBelowTrailingDelta?: number | string; pendingBelowIcebergQty?: number | string; pendingBelowTimeInForce?: string; }): Promise<{
    orderListId: number;
    contingencyType: string;
    listStatusType: string;
    listOrderStatus: string;
    listClientOrderId: string;
    transactionTime: number;
    symbol: string;
    isIsolated: boolean;
    orders: Array<{
      symbol: string;
      orderId: number;
      clientOrderId: string;
    }>;
    orderReports: Array<{
      symbol: string;
      orderId: number;
      orderListId: number;
      clientOrderId: string;
      transactTime: number;
      price: string;
      origQty: string;
      executedQty: string;
      cummulativeQuoteQty: string;
      status: string;
      timeInForce: string;
      type: string;
      side: string;
      selfTradePreventionMode: string;
      stopPrice: string;
    }>;
  }>;
  marginCancelOrderOco(payload: { symbol: string; isIsolated?: string; orderListId?: number | string; listClientOrderId?: string; newClientOrderId?: string; recvWindow?: number | string; }): Promise<{
    orderListId: number;
    contingencyType: string;
    listStatusType: string;
    listOrderStatus: string;
    listClientOrderId: string;
    transactionTime: number;
    symbol: string;
    isIsolated: boolean;
    orders: Array<{
      symbol: string;
      orderId: number;
      clientOrderId: string;
    }>;
    orderReports: Array<{
      symbol: string;
      origClientOrderId: string;
      orderId: number;
      orderListId: number;
      clientOrderId: string;
      price: string;
      origQty: string;
      executedQty: string;
      cummulativeQuoteQty: string;
      status: string;
      timeInForce: string;
      type: string;
      side: string;
      stopPrice: string;
      selfTradePreventionMode: string;
    }>;
  }>;
  marginAllOrdersOco(payload?: { isIsolated?: string; symbol?: string; fromId?: number | string; startTime?: number | string; endTime?: number | string; limit?: number | string; recvWindow?: number | string; }): Promise<Array<{
    orderListId: number;
    contingencyType: string;
    listStatusType: string;
    listOrderStatus: string;
    listClientOrderId: string;
    transactionTime: number;
    symbol: string;
    isIsolated: boolean;
    orders: Array<{
      symbol: string;
      orderId: number;
      clientOrderId: string;
    }>;
  }>>;
  marginOpenOrdersOco(payload?: { isIsolated?: string; symbol?: string; recvWindow?: number | string; }): Promise<Array<{
    orderListId: number;
    contingencyType: string;
    listStatusType: string;
    listOrderStatus: string;
    listClientOrderId: string;
    transactionTime: number;
    symbol: string;
    isIsolated: boolean;
    orders: Array<{
      symbol: string;
      orderId: number;
      clientOrderId: string;
    }>;
  }>>;
  marginOpenOrdersOto(payload?: { symbol?: string; recvWindow?: number | string; }): Promise<Array<{
    orderListId: number;
    contingencyType: string;
    listStatusType: string;
    listOrderStatus: string;
    listClientOrderId: string;
    transactionTime: number;
    symbol: string;
    orders: Array<{
      symbol: string;
      orderId: number;
      status: string;
      clientOrderId: string;
    }>;
  }>>;
  marginOrderRateLimit(payload?: { isIsolated?: string; symbol?: string; recvWindow?: number | string; }): Promise<Array<{
    rateLimitType: string;
    interval: string;
    intervalNum: number;
    limit: number;
    count: number;
  }>>;
  marginMyPreventedMatches(payload: { symbol: string; preventedMatchId?: number | string; orderId?: number | string | BigNumberLike; fromPreventedMatchId?: number | string; isIsolated?: string; recvWindow?: number | string; }): Promise<Array<{
    symbol: string;
    preventedMatchId: number;
    takerOrderId: number;
    makerSymbol: string;
    makerOrderId: number;
    tradeGroupId: number;
    selfTradePreventionMode: string;
    price: string;
    makerPreventedQuantity: string;
    transactTime: number;
  }>>;
  marginForceLiquidationRecord(payload?: { startTime?: number | string; endTime?: number | string; isolatedSymbol?: string; current?: number | string; size?: number | string; recvWindow?: number | string; }): Promise<{
    rows: Array<{
      avgPrice: string;
      executedQty: string;
      orderId: number;
      price: string;
      qty: string;
      side: string;
      symbol: string;
      timeInForce: string;
      isIsolated: boolean;
      updatedTime: number;
    }>;
    total: number;
  }>;
  marginManualLiquidation(payload: { type: string; symbol?: string; recvWindow?: number | string; }): Promise<{
    asset: string;
    interest: string;
    principal: string;
    liabilityAsset: string;
    liabilityQty: number;
  }>;
  marginSmallLiabilityExchangeCoins(payload?: { recvWindow?: number | string; }): Promise<Array<{
    asset: string;
    interest: string;
    principal: string;
    liabilityAsset: string;
    liabilityQty: number;
  }>>;
  marginSmallLiabilityExchange(payload: { assetNames: string; recvWindow?: number | string; }): Promise<any>;
  marginSmallLiabilityExchangeHistory(payload: { current: number | string; size: number | string; startTime?: number | string; endTime?: number | string; recvWindow?: number | string; }): Promise<{
    total: number;
    rows: Array<{
      asset: string;
      amount: string;
      targetAsset: string;
      targetAmount: string;
      bizType: string;
      timestamp: number;
    }>;
  }>;
  marginLiquidationLoan(payload?: { recvWindow?: number | string; }): Promise<{
    asset: string;
    amount: string;
    repaidAmount: string;
    remainingAmount: string;
  }>;
  marginLiquidationLoanRepay(payload: { asset: string; amount: number | string; recvWindow?: number | string; }): Promise<{
    repayId: number;
    asset: string;
    amount: string;
    status: string;
    createTime: number;
  }>;
  marginLiquidationLoanRepayHistory(payload?: { startTime?: number | string; endTime?: number | string; current?: number | string; size?: number | string; recvWindow?: number | string; }): Promise<{
    total: number;
    rows: Array<{
      repayId: number;
      asset: string;
      amount: string;
      status: string;
      createTime: number;
    }>;
  }>;
  marginCreateSpecialKey(payload: { apiName: string; symbol?: string; ip?: string; publicKey?: string; permissionMode?: string; recvWindow?: number | string; }): Promise<{
    apiKey: string;
    secretKey: string;
    type: string;
  }>;
  marginGetSpecialKey(payload?: { symbol?: string; recvWindow?: number | string; }): Promise<{
    apiKey: string;
    ip: string;
    apiName: string;
    type: string;
    permissionMode: string;
  }>;
  marginSpecialKeyList(payload?: { symbol?: string; recvWindow?: number | string; }): Promise<Array<{
    apiName: string;
    apiKey: string;
    ip: string;
    type: string;
    permissionMode: string;
  }>>;
  marginDeleteSpecialKey(payload?: { apiName?: string; symbol?: string; recvWindow?: number | string; }): Promise<any>;
  marginEditSpecialKeyIp(payload: { ip: string; symbol?: string; recvWindow?: number | string; }): Promise<any>;
  marginExitSpecialKeyMode(payload?: { recvWindow?: number | string; }): Promise<any>;
  marginGetDataStream(): Promise<{
    listenKey: string;
  }>;
  marginKeepDataStream(payload: { listenKey: string; }): Promise<any>;
  marginCloseDataStream(): Promise<any>;
  marginGetDataStreamV2(): Promise<{
    listenKey: string;
  }>;
  marginKeepDataStreamV2(): Promise<any>;
  marginCloseDataStreamV2(): Promise<any>;
  marginAllOrders(payload?: any): Promise<Array<{
    clientOrderId: string;
    cummulativeQuoteQty: string;
    executedQty: string;
    icebergQty: string;
    isWorking: boolean;
    orderId: number;
    origQty: string;
    price: string;
    side: string;
    status: string;
    stopPrice: string;
    symbol: string;
    isIsolated: boolean;
    time: number;
    timeInForce: string;
    type: string;
    selfTradePreventionMode: string;
    updateTime: number;
  }>>;
  marginMyTrades(payload?: any): Promise<Array<{
    commission: string;
    commissionAsset: string;
    id: number;
    isBestMatch: boolean;
    isBuyer: boolean;
    isMaker: boolean;
    orderId: number;
    price: string;
    qty: string;
    symbol: string;
    isIsolated: boolean;
    time: number;
  }>>;
}
