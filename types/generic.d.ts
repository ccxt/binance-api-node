import { BinanceRestClient, RateLimitType, RateLimitInterval } from './base';

export interface GenericEndpoints extends BinanceRestClient {
  getInfo(): Promise<{
    timezone: string;
    serverTime: number;
    rateLimits: Array<{
      rateLimitType: RateLimitType;
      interval: RateLimitInterval;
      intervalNum: number;
      limit: number;
    }>;
    exchangeFilters: any[];
    symbols: Array<{
      symbol: string;
      status: string;
      baseAsset: string;
      quoteAsset: string;
      orderTypes: string[];
      icebergAllowed: boolean;
      ocoAllowed: boolean;
      isSpotTradingAllowed: boolean;
      isMarginTradingAllowed: boolean;
      filters: any[];
      permissions: string[];
    }>;
  }>;
  ping(): Promise<boolean>;
  time(): Promise<number>;
  exchangeInfo(payload?: { symbol?: string; symbols?: string[]; permissions?: string | string[]; showPermissionSets?: boolean; symbolStatus?: string }): Promise<{
    timezone: string;
    serverTime: number;
    rateLimits: Array<{
      rateLimitType: string;
      interval: string;
      intervalNum: number;
      limit: number;
      count?: number;
    }>;
    exchangeFilters: any[];
    symbols: Array<{
      symbol: string;
      status: string;
      baseAsset: string;
      baseAssetPrecision: number;
      quoteAsset: string;
      quotePrecision: number;
      quoteAssetPrecision: number;
      baseCommissionPrecision: number;
      quoteCommissionPrecision: number;
      orderTypes: string[];
      icebergAllowed: boolean;
      ocoAllowed: boolean;
      otoAllowed: boolean;
      opoAllowed: boolean;
      quoteOrderQtyMarketAllowed: boolean;
      allowTrailingStop: boolean;
      cancelReplaceAllowed: boolean;
      amendAllowed: boolean;
      pegInstructionsAllowed: boolean;
      marketQuoteNotionalLimitAllowed: boolean;
      limitQuoteNotionalLimitAllowed: boolean;
      isSpotTradingAllowed: boolean;
      isMarginTradingAllowed: boolean;
      filters: Array<{
        filterType: string;
        minPrice?: string;
        maxPrice?: string;
        tickSize?: string;
        minQty?: string;
        maxQty?: string;
        stepSize?: string;
        limit?: number;
        multiplierUp?: string;
        multiplierDown?: string;
        bidMultiplierUp?: string;
        bidMultiplierDown?: string;
        askMultiplierUp?: string;
        askMultiplierDown?: string;
        avgPriceMins?: number;
        minNotional?: string;
        maxNotional?: string;
        applyToMarket?: boolean;
        applyMinToMarket?: boolean;
        applyMaxToMarket?: boolean;
        maxNumOrders?: number;
        maxNumAlgoOrders?: number;
        maxNumIcebergOrders?: number;
        maxNumOrderAmends?: number;
        maxNumOrderLists?: number;
        maxPosition?: string;
        minTrailingAboveDelta?: number;
        maxTrailingAboveDelta?: number;
        minTrailingBelowDelta?: number;
        maxTrailingBelowDelta?: number;
      }>;
      permissions: string[];
      permissionSets: string[][];
      defaultSelfTradePreventionMode: string;
      allowedSelfTradePreventionModes: string[];
    }>;
    sors?: Array<{
      baseAsset: string;
      symbols: string[];
    }>;
  }>;
  privateRequest(method: string, url: string, payload: any): Promise<any>;
  publicRequest(method: string, url: string, payload: any): Promise<any>;
} 