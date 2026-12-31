import { BinanceRestClient } from './base';

export interface Trade {
  eventType: string;
  eventTime: number;
  symbol: string;
  price: string;
  quantity: string;
  maker: boolean;
  isBuyerMaker: boolean;
  tradeId: number;
}

export interface Ticker {
  eventType: string;
  eventTime: number;
  symbol: string;
  priceChange: string;
  priceChangePercent: string;
  weightedAvg: string;
  prevDayClose: string;
  curDayClose: string;
  closeTradeQuantity: string;
  bestBid: string;
  bestBidQnt: string;
  bestAsk: string;
  bestAskQnt: string;
  open: string;
  high: string;
  low: string;
  volume: string;
  volumeQuote: string;
  openTime: number;
  closeTime: number;
  firstTradeId: number;
  lastTradeId: number;
  totalTrades: number;
}

export interface BookTicker {
  symbol: string;
  bidPrice: string;
  bidQty: string;
  askPrice: string;
  askQty: string;
}

export interface CandleChartResult {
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
}

export interface AggregatedTrade {
  aggId: number;
  symbol: string;
  price: string;
  quantity: string;
  firstId: number;
  lastId: number;
  timestamp: number;
  isBuyerMaker: boolean;
  wasBestPrice: boolean;
}

export interface MarketEndpoints extends BinanceRestClient {
  book(payload: { symbol: string; limit?: number }): Promise<{
    lastUpdateId: number;
    asks: Array<{
      price: string;
      quantity: string;
    }>;
    bids: Array<{
      price: string;
      quantity: string;
    }>;
  }>;
  aggTrades(payload: {
    symbol: string;
    fromId?: number;
    startTime?: number;
    endTime?: number;
    limit?: number;
  }): Promise<AggregatedTrade[]>;
  candles(payload: {
    symbol: string;
    interval: string;
    startTime?: number;
    endTime?: number;
    limit?: number;
  }): Promise<Array<{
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
  trades(payload: { symbol: string; limit?: number }): Promise<Array<{
    id: number;
    price: string;
    qty: string;
    quoteQty: string;
    time: number;
    isBuyerMaker: boolean;
    isBestMatch: boolean;
  }>>;
  tradesHistory(payload: { symbol: string; limit?: number }): Promise<Array<{
    id: number;
    price: string;
    qty: string;
    quoteQty: string;
    time: number;
    isBuyerMaker: boolean;
    isBestMatch: boolean;
  }>>;
  dailyStats(payload: { symbol: string }): Promise<{
    symbol: string;
    priceChange: string;
    priceChangePercent: string;
    weightedAvgPrice: string;
    prevClosePrice: string;
    lastPrice: string;
    lastQty: string;
    bidPrice: string;
    bidQty: string;
    askPrice: string;
    askQty: string;
    openPrice: string;
    highPrice: string;
    lowPrice: string;
    volume: string;
    quoteVolume: string;
    openTime: number;
    closeTime: number;
    firstId: number;
    lastId: number;
    count: number;
  } | Array<{
    symbol: string;
    priceChange: string;
    priceChangePercent: string;
    weightedAvgPrice: string;
    prevClosePrice: string;
    lastPrice: string;
    lastQty: string;
    bidPrice: string;
    bidQty: string;
    askPrice: string;
    askQty: string;
    openPrice: string;
    highPrice: string;
    lowPrice: string;
    volume: string;
    quoteVolume: string;
    openTime: number;
    closeTime: number;
    firstId: number;
    lastId: number;
    count: number;
  }>>;
  prices(payload?: { symbol?: string; symbols?: string[] }): Promise<{ [key: string]: string }>;
  avgPrice(payload: { symbol: string }): Promise<{
    mins: number;
    price: string;
    closeTime: number;
  }>;
  allBookTickers(payload?: { symbol?: string; symbols?: string[] }): Promise<{ [key: string]: {
    symbol: string;
    bidPrice: string;
    bidQty: string;
    askPrice: string;
    askQty: string;
  } }>;
  ticker24hr(payload: { symbol: string }): Promise<{
    symbol: string;
    priceChange: string;
    priceChangePercent: string;
    weightedAvgPrice: string;
    prevClosePrice: string;
    lastPrice: string;
    lastQty: string;
    bidPrice: string;
    bidQty: string;
    askPrice: string;
    askQty: string;
    openPrice: string;
    highPrice: string;
    lowPrice: string;
    volume: string;
    quoteVolume: string;
    openTime: number;
    closeTime: number;
    firstId: number;
    lastId: number;
    count: number;
  } | Array<{
    symbol: string;
    priceChange: string;
    priceChangePercent: string;
    weightedAvgPrice: string;
    prevClosePrice: string;
    lastPrice: string;
    lastQty: string;
    bidPrice: string;
    bidQty: string;
    askPrice: string;
    askQty: string;
    openPrice: string;
    highPrice: string;
    lowPrice: string;
    volume: string;
    quoteVolume: string;
    openTime: number;
    closeTime: number;
    firstId: number;
    lastId: number;
    count: number;
  }>>;
  tickerPrice(payload: { symbol: string }): Promise<{
    symbol: string;
    price: string;
  } | Array<{
    symbol: string;
    price: string;
  }>>;
  bookTicker(payload: { symbol: string }): Promise<{
    symbol: string;
    bidPrice: string;
    bidQty: string;
    askPrice: string;
    askQty: string;
  } | Array<{
    symbol: string;
    bidPrice: string;
    bidQty: string;
    askPrice: string;
    askQty: string;
  }>>;

  executionRules(payload?: { symbol?: string; symbols?: string[]; symbolStatus?: string; }): Promise<{
    symbolRules: Array<{
      symbol: string;
      rules: Array<{
        ruleType: string;
        bidLimitMultUp: string;
        bidLimitMultDown: string;
        askLimitMultUp: string;
        askLimitMultDown: string;
      }>;
    }>;
  }>;
  uiCandles(payload: { symbol: string; interval: string; startTime?: number | string; endTime?: number | string; timeZone?: string; limit?: number | string; }): Promise<Array<{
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
  rollingWindowTicker(payload?: { symbol?: string; symbols?: string[]; windowSize?: string; type?: string; symbolStatus?: string; }): Promise<{
    symbol: string;
    priceChange: string;
    priceChangePercent: string;
    weightedAvgPrice: string;
    openPrice: string;
    highPrice: string;
    lowPrice: string;
    lastPrice: string;
    volume: string;
    quoteVolume: string;
    openTime: number;
    closeTime: number;
    firstId: number;
    lastId: number;
    count: number;
  } | Array<{
    symbol: string;
    priceChange: string;
    priceChangePercent: string;
    weightedAvgPrice: string;
    openPrice: string;
    highPrice: string;
    lowPrice: string;
    lastPrice: string;
    volume: string;
    quoteVolume: string;
    openTime: number;
    closeTime: number;
    firstId: number;
    lastId: number;
    count: number;
  }>>;
  tradingDayTicker(payload?: { symbol?: string; symbols?: string[]; timeZone?: string; type?: string; symbolStatus?: string; }): Promise<{
    symbol: string;
    priceChange: string;
    priceChangePercent: string;
    weightedAvgPrice: string;
    openPrice: string;
    highPrice: string;
    lowPrice: string;
    lastPrice: string;
    volume: string;
    quoteVolume: string;
    openTime: number;
    closeTime: number;
    firstId: number;
    lastId: number;
    count: number;
  } | Array<{
    symbol: string;
    priceChange: string;
    priceChangePercent: string;
    weightedAvgPrice: string;
    openPrice: string;
    highPrice: string;
    lowPrice: string;
    lastPrice: string;
    volume: string;
    quoteVolume: string;
    openTime: number;
    closeTime: number;
    firstId: number;
    lastId: number;
    count: number;
  }>>;
  referencePrice(payload: { symbol: string; }): Promise<{
    symbol: string;
    referencePrice: string;
    timestamp: number;
  }>;
  referencePriceCalculation(payload: { symbol: string; symbolStatus?: string; }): Promise<{
    symbol: string;
    calculationType: string;
    bucketCount: number;
    bucketWidthMs: number;
    externalCalculationId?: number;
  }>;
  historicalBlockTrades(payload: { symbol: string; fromId: number | string; limit?: number | string; }): Promise<Array<{
    id: number;
    price: string;
    qty: string;
    quoteQty: string;
    time: number;
    isBuyerMaker: boolean;
  }>>;
}
