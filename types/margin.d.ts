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
  marginOrder(params: MarginOrderParams): Promise<any>;
  marginOrderOco(params: MarginOrderOcoParams): Promise<any>;
  marginCancelOrder(params: {
    symbol: string;
    orderId?: number;
    origClientOrderId?: string;
    newClientOrderId?: string;
  }): Promise<any>;
  marginOpenOrders(params?: { symbol?: string; isIsolated?: string }): Promise<any[]>;
  marginCancelOpenOrders(params: { symbol: string; isIsolated?: string }): Promise<any[]>;
  marginGetOrder(params: {
    symbol: string;
    isIsolated?: string;
    orderId?: string;
    origClientOrderId?: string;
  }): Promise<any>;
  marginGetOrderOco(params: {
    orderListId?: number;
    symbol?: string;
    isIsolated?: boolean;
    listClientOrderId?: string;
  }): Promise<any>;

  // Loan endpoints
  marginLoan(params: { asset: string; amount: string; isIsolated?: string; symbol?: string }): Promise<{ tranId: number }>;
  marginRepay(params: { asset: string; amount: string; isIsolated?: string; symbol?: string }): Promise<{ tranId: number }>;

  marginBorrowRepay(payload: { asset: string; isIsolated: string; amount: string; type: string; symbol?: string; recvWindow?: number | string; }): Promise<any>;
  marginBorrowRepayHistory(payload: { type: string; asset?: string; isolatedSymbol?: string; txId?: number | string; startTime?: number | string; endTime?: number | string; current?: number | string; size?: number | string; recvWindow?: number | string; }): Promise<any>;
  marginTransferHistory(payload?: { asset?: string; type?: string; startTime?: number | string; endTime?: number | string; current?: number | string; size?: number | string; isolatedSymbol?: string; recvWindow?: number | string; }): Promise<any>;
  marginMaxTransferable(payload: { asset: string; isolatedSymbol?: string; recvWindow?: number | string; }): Promise<any>;
  marginSetMaxLeverage(payload: { maxLeverage: number | string; }): Promise<any>;
  marginTradeCoeff(payload?: { recvWindow?: number | string; }): Promise<any>;
  marginCapitalFlowV2(payload?: { asset?: string; symbol?: string; type?: string; startTime?: number | string; endTime?: number | string; fromId?: number | string; limit?: number | string; recvWindow?: number | string; }): Promise<any>;
  marginCrossFeeData(payload?: { vipLevel?: number | string; coin?: string; recvWindow?: number | string; }): Promise<any>;
  marginIsolatedFeeData(payload?: { vipLevel?: number | string; symbol?: string; recvWindow?: number | string; }): Promise<any>;
  marginIsolatedAccountLimit(payload?: { recvWindow?: number | string; }): Promise<any>;
  marginIsolatedTier(payload: { symbol: string; tier?: number | string; recvWindow?: number | string; }): Promise<any>;
  marginNextHourlyInterestRate(payload: { assets: string; isIsolated: string; }): Promise<any>;
  marginInterestRateHistory(payload: { asset: string; vipLevel?: number | string; startTime?: number | string; endTime?: number | string; recvWindow?: number | string; }): Promise<any>;
  marginAllAssets(payload?: { asset?: string; }): Promise<any>;
  marginAllPairs(payload?: { symbol?: string; }): Promise<any>;
  marginPriceIndex(payload: { symbol: string; }): Promise<any>;
  marginCrossCollateralRatio(): Promise<any>;
  marginLeverageBracket(): Promise<any>;
  marginRiskBasedLiquidationRatio(): Promise<any>;
  marginRestrictedAssets(): Promise<any>;
  marginAvailableInventory(payload: { type: string; }): Promise<any>;
  marginDelistSchedule(payload?: { recvWindow?: number | string; }): Promise<any>;
  marginListSchedule(payload?: { recvWindow?: number | string; }): Promise<any>;
  marginLimitPricePairs(): Promise<any>;
  marginOrderOto(payload: { symbol: string; workingType: string; workingSide: string; workingPrice: number | string; workingQuantity: number | string; workingIcebergQty: number | string; pendingType: string; pendingSide: string; pendingQuantity: number | string; isIsolated?: string; listClientOrderId?: string; newOrderRespType?: string; sideEffectType?: string; selfTradePreventionMode?: string; autoRepayAtCancel?: boolean | string; workingClientOrderId?: string; workingTimeInForce?: string; pendingClientOrderId?: string; pendingPrice?: number | string; pendingStopPrice?: number | string; pendingTrailingDelta?: number | string; pendingIcebergQty?: number | string; pendingTimeInForce?: string; }): Promise<any>;
  marginOrderOtoco(payload: { symbol: string; workingType: string; workingSide: string; workingPrice: number | string; workingQuantity: number | string; pendingSide: string; pendingQuantity: number | string; pendingAboveType: string; isIsolated?: string; sideEffectType?: string; autoRepayAtCancel?: boolean | string; listClientOrderId?: string; newOrderRespType?: string; selfTradePreventionMode?: string; workingClientOrderId?: string; workingIcebergQty?: number | string; workingTimeInForce?: string; pendingAboveClientOrderId?: string; pendingAbovePrice?: number | string; pendingAboveStopPrice?: number | string; pendingAboveTrailingDelta?: number | string; pendingAboveIcebergQty?: number | string; pendingAboveTimeInForce?: string; pendingBelowType?: string; pendingBelowClientOrderId?: string; pendingBelowPrice?: number | string; pendingBelowStopPrice?: number | string; pendingBelowTrailingDelta?: number | string; pendingBelowIcebergQty?: number | string; pendingBelowTimeInForce?: string; }): Promise<any>;
  marginCancelOrderOco(payload: { symbol: string; isIsolated?: string; orderListId?: number | string; listClientOrderId?: string; newClientOrderId?: string; recvWindow?: number | string; }): Promise<any>;
  marginAllOrdersOco(payload?: { isIsolated?: string; symbol?: string; fromId?: number | string; startTime?: number | string; endTime?: number | string; limit?: number | string; recvWindow?: number | string; }): Promise<any>;
  marginOpenOrdersOco(payload?: { isIsolated?: string; symbol?: string; recvWindow?: number | string; }): Promise<any>;
  marginOpenOrdersOto(payload?: { symbol?: string; recvWindow?: number | string; }): Promise<any>;
  marginOrderRateLimit(payload?: { isIsolated?: string; symbol?: string; recvWindow?: number | string; }): Promise<any>;
  marginMyPreventedMatches(payload: { symbol: string; preventedMatchId?: number | string; orderId?: number | string; fromPreventedMatchId?: number | string; isIsolated?: string; recvWindow?: number | string; }): Promise<any>;
  marginForceLiquidationRecord(payload?: { startTime?: number | string; endTime?: number | string; isolatedSymbol?: string; current?: number | string; size?: number | string; recvWindow?: number | string; }): Promise<any>;
  marginManualLiquidation(payload: { type: string; symbol?: string; recvWindow?: number | string; }): Promise<any>;
  marginSmallLiabilityExchangeCoins(payload?: { recvWindow?: number | string; }): Promise<any>;
  marginSmallLiabilityExchange(payload: { assetNames: string; recvWindow?: number | string; }): Promise<any>;
  marginSmallLiabilityExchangeHistory(payload: { current: number | string; size: number | string; startTime?: number | string; endTime?: number | string; recvWindow?: number | string; }): Promise<any>;
  marginLiquidationLoan(payload?: { recvWindow?: number | string; }): Promise<any>;
  marginLiquidationLoanRepay(payload: { asset: string; amount: number | string; recvWindow?: number | string; }): Promise<any>;
  marginLiquidationLoanRepayHistory(payload?: { startTime?: number | string; endTime?: number | string; current?: number | string; size?: number | string; recvWindow?: number | string; }): Promise<any>;
  marginCreateSpecialKey(payload: { apiName: string; symbol?: string; ip?: string; publicKey?: string; permissionMode?: string; recvWindow?: number | string; }): Promise<any>;
  marginGetSpecialKey(payload?: { symbol?: string; recvWindow?: number | string; }): Promise<any>;
  marginSpecialKeyList(payload?: { symbol?: string; recvWindow?: number | string; }): Promise<any>;
  marginDeleteSpecialKey(payload?: { apiName?: string; symbol?: string; recvWindow?: number | string; }): Promise<any>;
  marginEditSpecialKeyIp(payload: { ip: string; symbol?: string; recvWindow?: number | string; }): Promise<any>;
  marginExitSpecialKeyMode(payload?: { recvWindow?: number | string; }): Promise<any>;
  marginGetDataStream(): Promise<any>;
  marginKeepDataStream(payload: { listenKey: string; }): Promise<any>;
  marginCloseDataStream(): Promise<any>;
  marginGetDataStreamV2(): Promise<any>;
  marginKeepDataStreamV2(): Promise<any>;
  marginCloseDataStreamV2(): Promise<any>;
  marginAllOrders(payload?: any): Promise<any>;
  marginMyTrades(payload?: any): Promise<any>;
}
