import { BinanceRestClient } from './base';

export interface PortfolioMarginEndpoints extends BinanceRestClient {
  portfolioMarginAccountInfo(): Promise<{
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
      positionAmt: string;
      entryPrice: string;
      markPrice: string;
      unRealizedProfit: string;
      liquidationPrice: string;
      leverage: string;
      maxNotionalValue: string;
      marginType: string;
      isolatedMargin: string;
      isolatedWallet: string;
      isolatedUnrealizedProfit: string;
      isolatedMarginLevel: string;
      isolatedMaintMargin: string;
      isolatedMaxNotionalValue: string;
      notional: string;
      unrealizedPnl: string;
      marginLevel: string;
    }>;
  }>;
  portfolioMarginCollateralRate(): Promise<Array<{
    asset: string;
    collateralRate: string;
  }>>;
  portfolioMarginLoan(payload: { asset: string; amount: string }): Promise<any>;
  portfolioMarginLoanRepay(payload: { asset: string; amount: string }): Promise<any>;
  portfolioMarginInterestHistory(payload: { asset: string }): Promise<any>;

  portfolioMarginSpanAccountInfo(payload?: { recvWindow?: number | string; }): Promise<any>;
  portfolioMarginBalance(payload?: { asset?: string; recvWindow?: number | string; }): Promise<any>;
  portfolioMarginTieredCollateralRate(payload?: { recvWindow?: number | string; }): Promise<any>;
  portfolioMarginRetailCollateralRate(): Promise<any>;
  portfolioMarginAssetIndexPrice(payload?: { asset?: string; }): Promise<any>;
  portfolioMarginAssetLeverage(payload?: { recvWindow?: number }): Promise<any>;
  portfolioMarginLoanRepayHistory(payload?: { startTime?: number | string; endTime?: number | string; size?: number | string; current?: number | string; recvWindow?: number | string; }): Promise<any>;
  portfolioMarginBnbTransfer(payload: { amount: number | string; transferSide: string; recvWindow?: number | string; }): Promise<any>;
  portfolioMarginGetAutoRepayFutures(payload?: { recvWindow?: number | string; }): Promise<any>;
  portfolioMarginSetAutoRepayFutures(payload: { autoRepay: string; recvWindow?: number | string; }): Promise<any>;
  portfolioMarginRepayFuturesNegativeBalance(payload?: { recvWindow?: number | string; }): Promise<any>;
  portfolioMarginAutoCollection(payload?: { recvWindow?: number | string; }): Promise<any>;
  portfolioMarginAssetCollection(payload: { asset: string; amount?: number | string; futureType?: string; recvWindow?: number | string; }): Promise<any>;
  portfolioMarginGetMarginCallLevel(payload?: { recvWindow?: number | string; }): Promise<any>;
  portfolioMarginSetMarginCallLevel(payload: { marginCallLevel: number | string; recvWindow?: number | string; }): Promise<any>;
  portfolioMarginDeleteMarginCallLevel(payload?: { recvWindow?: number | string; }): Promise<any>;
  portfolioMarginGetDeltaMode(payload?: { recvWindow?: number | string; }): Promise<any>;
  portfolioMarginSetDeltaMode(payload: { deltaEnabled: string; recvWindow?: number | string; }): Promise<any>;
  portfolioMarginEarnAssetBalance(payload: { asset: string; transferType: string; recvWindow?: number | string; }): Promise<any>;
  portfolioMarginEarnAssetTransfer(payload: { asset: string; transferType: string; amount: number | string; recvWindow?: number | string; }): Promise<any>;
}
