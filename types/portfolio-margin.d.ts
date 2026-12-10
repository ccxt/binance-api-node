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
  portfolioMarginLoan(payload: { asset: string; amount: string }): Promise<{
    asset: string;
    amount: string;
  }>;
  portfolioMarginLoanRepay(payload: { asset: string; amount: string }): Promise<{
    tranId: number;
  }>;
  portfolioMarginInterestHistory(payload: { asset: string }): Promise<Array<{
    asset: string;
    interest: string;
    interestAccruedTime: number;
    interestRate: string;
    principal: string;
  }>>;

  portfolioMarginSpanAccountInfo(payload?: { recvWindow?: number | string; }): Promise<{
    uniMMR: string;
    accountEquity: string;
    actualEquity: string;
    accountMaintMargin: string;
    riskUnitMMList: Array<{
      asset: string;
      uniMaintainUsd: string;
    }>;
    marginMM: string;
    otherMM: string;
    accountStatus: string;
    accountType: string;
  }>;
  portfolioMarginBalance(payload?: { asset?: string; recvWindow?: number | string; }): Promise<Array<{
    asset: string;
    totalWalletBalance: string;
    crossMarginAsset: string;
    crossMarginBorrowed: string;
    crossMarginFree: string;
    crossMarginInterest: string;
    crossMarginLocked: string;
    umWalletBalance: string;
    umUnrealizedPNL: string;
    cmWalletBalance: string;
    cmUnrealizedPNL: string;
    updateTime: number;
    negativeBalance: string;
    optionWalletBalance: string;
    optionEquity: string;
  }>>;
  portfolioMarginTieredCollateralRate(payload?: { recvWindow?: number | string; }): Promise<Array<{
    asset: string;
    collateralInfo: Array<{
      tierFloor: string;
      tierCap: string;
      collateralRate: string;
      cum: string;
    }>;
  }>>;
  portfolioMarginRetailCollateralRate(): Promise<any>;
  portfolioMarginAssetIndexPrice(payload?: { asset?: string; }): Promise<Array<{
    asset: string;
    assetIndexPrice: string;
    time: number;
  }>>;
  portfolioMarginAssetLeverage(payload?: { recvWindow?: number }): Promise<any>;
  portfolioMarginLoanRepayHistory(payload?: { startTime?: number | string; endTime?: number | string; size?: number | string; current?: number | string; recvWindow?: number | string; }): Promise<{
    total: number;
    rows: Array<{
      asset: string;
      amount: string;
      repayTime: number;
    }>;
  }>;
  portfolioMarginBnbTransfer(payload: { amount: number | string; transferSide: string; recvWindow?: number | string; }): Promise<{
    tranId: number;
  }>;
  portfolioMarginGetAutoRepayFutures(payload?: { recvWindow?: number | string; }): Promise<{
    autoRepay: boolean;
  }>;
  portfolioMarginSetAutoRepayFutures(payload: { autoRepay: string; recvWindow?: number | string; }): Promise<{
    msg: string;
  }>;
  portfolioMarginRepayFuturesNegativeBalance(payload?: { recvWindow?: number | string; }): Promise<{
    msg: string;
  }>;
  portfolioMarginAutoCollection(payload?: { recvWindow?: number | string; }): Promise<{
    msg: string;
  }>;
  portfolioMarginAssetCollection(payload: { asset: string; amount?: number | string; futureType?: string; recvWindow?: number | string; }): Promise<{
    msg: string;
  }>;
  portfolioMarginGetMarginCallLevel(payload?: { recvWindow?: number | string; }): Promise<{
    marginCallLevel: string;
  }>;
  portfolioMarginSetMarginCallLevel(payload: { marginCallLevel: number | string; recvWindow?: number | string; }): Promise<{
    marginCallLevel: string;
  }>;
  portfolioMarginDeleteMarginCallLevel(payload?: { recvWindow?: number | string; }): Promise<{
    msg: string;
  }>;
  portfolioMarginGetDeltaMode(payload?: { recvWindow?: number | string; }): Promise<{
    deltaEnabled: boolean;
  }>;
  portfolioMarginSetDeltaMode(payload: { deltaEnabled: string; recvWindow?: number | string; }): Promise<{
    msg: string;
  }>;
  portfolioMarginEarnAssetBalance(payload: { asset: string; transferType: string; recvWindow?: number | string; }): Promise<{
    asset: string;
    amount: string;
  }>;
  portfolioMarginEarnAssetTransfer(payload: { asset: string; transferType: string; amount: number | string; recvWindow?: number | string; }): Promise<{
    msg: string;
  }>;
}
