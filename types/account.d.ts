import { BinanceRestClient } from './base';

export interface Account {
  accountType: TradingType.MARGIN | TradingType.SPOT;
  balances: AssetBalance[];
  buyerCommission: number;
  canDeposit: boolean;
  canTrade: boolean;
  canWithdraw: boolean;
  makerCommission: number;
  permissions: TradingType_LT[];
  sellerCommission: number;
  takerCommission: number;
  updateTime: number;
}

export interface AssetBalance {
  asset: string;
  free: string;
  locked: string;
}

export interface TradeFee {
  symbol: string;
  makerCommission: number;
  takerCommission: number;
}

export interface DepositAddress {
  address: string;
  tag: string;
  coin: string;
  url: string;
}

export interface WithdrawResponse {
  id: string;
}

export type DepositStatus_LT = 0 | 1;

export const enum DepositStatus {
  PENDING = 0,
  SUCCESS = 1,
}

export interface UserAssetDribbletDetails {
  transId: number;
  serviceChargeAmount: string;
  amount: string;
  operateTime: number;
  transferedAmount: string;
  fromAsset: string;
}

export interface UserAssetDribblets {
  operateTime: number;
  totalTransferedAmount: string;
  totalServiceChargeAmount: string;
  transId: number;
  userAssetDribbletDetails: UserAssetDribbletDetails[];
}

export interface DustLog {
  total: number;
  userAssetDribblets: UserAssetDribblets[];
}

export interface DustTransferResult {
  amount: string;
  fromAsset: string;
  operateTime: number;
  serviceChargeAmount: string;
  tranId: number;
  transferedAmount: string;
}

export interface DustTransfer {
  totalServiceCharge: string;
  totalTransfered: string;
  transferResult: DustTransferResult[];
}

export interface DepositHistoryResponse {
  [index: number]: {
    insertTime: number;
    amount: string;
    coin: string;
    network: string;
    address: string;
    txId: string;
    status: DepositStatus_LT;
    addressTag?: string;
    transferType?: number;
    confirmTimes?: string;
  };
}

export type WithdrawStatus_LT = 0 | 1 | 2 | 3 | 4 | 5 | 6;

export const enum WithdrawStatus {
  EMAIL_SENT = 0,
  CANCELLED = 1,
  AWAITING_APPROVAL = 2,
  REJECTED = 3,
  PROCESSING = 4,
  FAILURE = 5,
  COMPLETED = 6,
}

export interface WithdrawHistoryResponse {
  [index: number]: {
    id: string;
    amount: string;
    transactionFee: string;
    address: string;
    coin: string;
    txId: string;
    applyTime: number;
    status: WithdrawStatus_LT;
    network: string;
    transferType?: number;
    withdrawOrderId?: string;
  };
}

export interface AccountEndpoints extends BinanceRestClient {
  accountInfo(payload?: { omitZeroBalances?: boolean; recvWindow?: number }): Promise<{
    makerCommission: number;
    takerCommission: number;
    buyerCommission: number;
    sellerCommission: number;
    commissionRates: {
      maker: string;
      taker: string;
      buyer: string;
      seller: string;
    };
    canTrade: boolean;
    canWithdraw: boolean;
    canDeposit: boolean;
    brokered: boolean;
    requireSelfTradePrevention: boolean;
    preventSor: boolean;
    updateTime: number;
    accountType: string;
    balances: Array<{
      asset: string;
      free: string;
      locked: string;
    }>;
    permissions: string[];
    uid: number;
  }>;
  myTrades(payload: { symbol: string; startTime?: number; endTime?: number; fromId?: number; limit?: number }): Promise<Array<{
    symbol: string;
    id: number;
    orderId: number;
    orderListId: number;
    price: string;
    qty: string;
    quoteQty: string;
    commission: string;
    commissionAsset: string;
    time: number;
    isBuyer: boolean;
    isMaker: boolean;
    isBestMatch: boolean;
  }>>;
  withdraw(payload: { coin: string; address: string; amount: string; network?: string; addressTag?: string; name?: string }): Promise<{
    id: string;
    msg: string;
    amount: string;
    address: string;
    network: string;
    addressTag: string;
    transactionFee: string;
    transactionId: string;
    applyTime: string;
    status: number;
  }>;
  withdrawHistory(payload?: { coin?: string; status?: number; startTime?: number; endTime?: number; offset?: number; limit?: number }): Promise<WithdrawHistoryResponse>;
  depositHistory(payload?: { coin?: string; status?: number; startTime?: number; endTime?: number; offset?: number; limit?: number }): Promise<DepositHistoryResponse>;
  depositAddress(payload: { coin: string; network?: string }): Promise<DepositAddress>;
  tradeFee(payload?: { symbol?: string }): Promise<TradeFee[]>;
  assetDetail(payload?: { asset?: string }): Promise<{
    [key: string]: {
      minWithdrawAmount: string;
      depositStatus: boolean;
      withdrawFee: number;
      withdrawStatus: boolean;
      depositTip?: string;
    };
  }>;
  accountSnapshot(payload: { type: string; startTime?: number; endTime?: number; limit?: number }): Promise<{
    code: number;
    msg: string;
    snapshotVos: Array<{
      data: {
        totalAssetOfBtc: string;
        balances: Array<{
          asset: string;
          free: string;
          locked: string;
        }>;
      };
      type: string;
      updateTime: number;
    }>;
  }>;
  universalTransfer(payload: { type: string; asset: string; amount: string; fromSymbol?: string; toSymbol?: string }): Promise<{
    tranId: number;
    status: string;
    type: string;
    asset: string;
    amount: string;
    timestamp: number;
  }>;
  universalTransferHistory(payload: { type: string; startTime?: number; endTime?: number; current?: number; size?: number; fromSymbol?: string; toSymbol?: string }): Promise<{
    total: number;
    rows: Array<{
      asset: string;
      amount: string;
      type: string;
      status: string;
      timestamp: number;
      tranId: number;
      fromSymbol: string;
      toSymbol: string;
    }>;
  }>;
  dustLog(payload?: { startTime?: number; endTime?: number }): Promise<DustLog>;
  dustTransfer(payload: { asset: string[] }): Promise<DustTransfer>;
  accountCoins(): Promise<Array<{
    coin: string;
    depositAllEnable: boolean;
    free: string;
    freeze: string;
    ipoable: string;
    ipoing: string;
    isLegalMoney: boolean;
    locked: string;
    name: string;
    networkList: Array<{
      addressRegex: string;
      coin: string;
      depositDesc: string;
      depositEnable: boolean;
      isDefault: boolean;
      memoRegex: string;
      minConfirm: number;
      name: string;
      network: string;
      resetAddressStatus: boolean;
      specialTips: string;
      unLockConfirm: number;
      withdrawDesc: string;
      withdrawEnable: boolean;
      withdrawFee: string;
      withdrawMin: string;
    }>;
    storage: string;
    trading: boolean;
    withdrawAllEnable: boolean;
    withdrawing: string;
  }>>;
  getBnbBurn(): Promise<{
    msg: string;
    code: number;
    data: {
      spotBNBBurn: boolean;
      interestBNBBurn: boolean;
    };
  }>;
  setBnbBurn(payload: { spotBNBBurn?: boolean; interestBNBBurn?: boolean }): Promise<{
    msg: string;
    code: number;
    data: {
      spotBNBBurn: boolean;
      interestBNBBurn: boolean;
    };
  }>;

  systemStatus(): Promise<{
    status: number;
    msg: string;
  }>;
  accountStatus(payload?: { recvWindow?: number | string; }): Promise<{
    data: string;
  }>;
  accountApiTradingStatus(payload?: { recvWindow?: number | string; }): Promise<{
    data: {
      isLocked: boolean;
      plannedRecoverTime: number;
      triggerCondition: {
        GCR: number;
        IFER: number;
        UFR: number;
      };
      updateTime: number;
    };
  }>;
  walletAccountInfo(payload?: { recvWindow?: number | string; }): Promise<{
    vipLevel: number;
    isMarginEnabled: boolean;
    isFutureEnabled: boolean;
    isOptionsEnabled: boolean;
    isPortfolioMarginRetailEnabled: boolean;
  }>;
  enableFastWithdrawSwitch(payload?: { recvWindow?: number | string; }): Promise<any>;
  disableFastWithdrawSwitch(payload?: { recvWindow?: number | string; }): Promise<any>;
  userAsset(payload?: { asset?: string; needBtcValuation?: boolean | string; recvWindow?: number | string; }): Promise<Array<{
    asset: string;
    free: string;
    locked: string;
    freeze: string;
    withdrawing: string;
    ipoable: string;
    btcValuation: string;
  }>>;
  walletBalance(payload?: { quoteAsset?: string; needBalanceDetail?: boolean | string; recvWindow?: number | string; }): Promise<Array<{
    activate: boolean;
    balance: string;
    walletName: string;
    assetBalances: Array<{
      asset: string;
      assetName: string;
      free: string;
      locked: string;
      freeze: string;
      withdrawing: string;
      btcValuation: string;
    }>;
  }>>;
  assetDividend(payload?: { asset?: string; startTime?: number | string; endTime?: number | string; limit?: number | string; recvWindow?: number | string; }): Promise<{
    rows: Array<{
      id: number;
      amount: string;
      asset: string;
      divTime: number;
      enInfo: string;
      tranId: number;
      direction: number;
    }>;
    total: number;
  }>;
  dustAssets(payload?: { accountType?: string; recvWindow?: number | string; }): Promise<{
    details: Array<{
      asset: string;
      assetFullName: string;
      amountFree: string;
      toBTC: string;
      toBNB: string;
      toBNBOffExchange: string;
      exchange: string;
    }>;
    totalTransferBtc: string;
    totalTransferBNB: string;
    dribbletPercentage: string;
  }>;
  dustConvert(payload: { asset: string; accountType?: string; clientId?: string; targetAsset?: string; thirdPartyClientId?: string; dustQuotaAssetToTargetAssetPrice?: number | string; }): Promise<{
    totalTransfered: string;
    totalServiceCharge: string;
    transferResult: Array<{
      tranId: number;
      fromAsset: string;
      amount: string;
      transferedAmount: string;
      serviceChargeAmount: string;
      operateTime: number;
    }>;
  }>;
  dustConvertibleAssets(payload: { targetAsset: string; accountType?: string; dustQuotaAssetToTargetAssetPrice?: number | string; }): Promise<{
    dribbletPercentage: string;
    totalTransferQuotaAssetAmount: string;
    totalTransferTargetAssetAmount: string;
    dribbletBase: string;
    details: Array<{
      asset: string;
      assetFullName: string;
      amountFree: string;
      exchange: string;
      toQuotaAssetAmount: string;
      toTargetAssetAmount: string;
      toTargetAssetOffExchange: string;
    }>;
  }>;
  cloudMiningHistory(payload: { startTime: number | string; endTime: number | string; tranId?: number | string; clientTranId?: string; asset?: string; current?: number | string; size?: number | string; }): Promise<{
    total: number;
    rows: Array<{
      createTime: number;
      tranId: number;
      type: number;
      asset: string;
      amount: string;
      status: string;
    }>;
  }>;
  custodyTransferHistory(payload: { email: string; startTime: number | string; endTime: number | string; type?: string; asset?: string; current?: number | string; size?: number | string; recvWindow?: number | string; }): Promise<{
    total: number;
    rows: Array<{
      clientTranId: string;
      transferType: string;
      asset: string;
      amount: string;
      time: number;
    }>;
  }>;
  spotOpenSymbolList(): Promise<Array<{
    openTime: number;
    symbols: string[];
  }>>;
  spotAssetTags(payload?: { tag?: string; }): Promise<Array<{
    assetCode: string;
    assetName: string;
    trading: boolean;
    tags: string[];
  }>>;
  spotDelistSchedule(payload?: { recvWindow?: number | string; }): Promise<Array<{
    delistTime: number;
    symbols: string[];
  }>>;
  depositAddressList(payload: { coin: string; network?: string; }): Promise<Array<{
    coin: string;
    address: string;
    tag: string;
    isDefault: number;
  }>>;
  withdrawAddressList(payload?: { recvWindow?: number }): Promise<Array<{
    address: string;
    addressTag: string;
    coin: string;
    name: string;
    network: string;
    origin: string;
    originType: string;
    whiteStatus: boolean;
  }>>;
  withdrawQuota(payload?: { recvWindow?: number }): Promise<{
    wdQuota: string;
    usedWdQuota: string;
  }>;
  depositCreditApply(payload?: { depositId?: number | string; txId?: string; subAccountId?: string; subUserId?: number | string; }): Promise<{
    code: string;
    message: string;
    data: boolean;
    success: boolean;
  }>;
  addressVerifyList(payload?: { recvWindow?: number | string; }): Promise<Array<{
    status: string;
    token: string;
    network: string;
    walletAddress: string;
    addressQuestionnaire: {
      sendTo: number;
      satoshiToken: string;
      isAddressOwner: number;
      verifyMethod: number;
    };
  }>>;
  travelRuleWithdraw(payload: { coin: string; address: string; amount: number | string; questionnaire: string; withdrawOrderId?: string; network?: string; addressTag?: string; transactionFeeFlag?: boolean | string; name?: string; walletType?: number | string; recvWindow?: number | string; }): Promise<{
    trId: number;
    accepted: boolean;
    info: string;
  }>;
  travelRuleWithdrawHistory(payload?: { trId?: string; txId?: string; withdrawOrderId?: string; network?: string; coin?: string; travelRuleStatus?: number | string; offset?: number | string; limit?: number | string; startTime?: number | string; endTime?: number | string; recvWindow?: number | string; }): Promise<Array<{
    id: string;
    trId: number;
    amount: string;
    transactionFee: string;
    coin: string;
    withdrawalStatus: number;
    travelRuleStatus: number;
    address: string;
    txId: string;
    applyTime: string;
    network: string;
    transferType: number;
    withdrawOrderId: string;
    info: string;
    confirmNo: number;
    walletType: number;
    txKey: string;
    questionnaire: string;
    completeTime: string;
  }>>;
  travelRuleWithdrawHistoryV2(payload?: { trId?: string; txId?: string; withdrawOrderId?: string; network?: string; coin?: string; travelRuleStatus?: number | string; offset?: number | string; limit?: number | string; startTime?: number | string; endTime?: number | string; recvWindow?: number | string; }): Promise<Array<{
    id: string;
    trId: number;
    amount: string;
    transactionFee: string;
    coin: string;
    withdrawalStatus: number;
    travelRuleStatus: number;
    address: string;
    txId: string;
    applyTime: string;
    network: string;
    transferType: number;
    withdrawOrderId: string;
    info: string;
    confirmNo: number;
    walletType: number;
    txKey: string;
    questionnaire: string;
    completeTime: string;
  }>>;
  travelRuleDepositHistory(payload?: { trId?: string; txId?: string; tranId?: string; network?: string; coin?: string; travelRuleStatus?: number | string; pendingQuestionnaire?: boolean | string; startTime?: number | string; endTime?: number | string; offset?: number | string; limit?: number | string; }): Promise<Array<{
    trId: number;
    tranId: number;
    amount: string;
    coin: string;
    network: string;
    depositStatus: number;
    travelRuleStatus: number;
    travelRuleStatusV2: string;
    address: string;
    addressTag: string;
    txId: string;
    insertTime: number;
    completeTime: number;
    transferType: number;
    confirmTimes: string;
    requireQuestionnaire: boolean;
    questionnaire: string;
  }>>;
  travelRuleDepositHistoryV2(payload?: { depositId?: number | string; txId?: string; network?: string; coin?: string; retrieveQuestionnaire?: boolean | string; startTime?: number | string; endTime?: number | string; offset?: number | string; limit?: number | string; }): Promise<Array<{
    depositId: string;
    amount: string;
    network: string;
    coin: string;
    depositStatus: number;
    travelRuleReqStatus: number;
    address: string;
    addressTag: string;
    txId: string;
    transferType: number;
    confirmTimes: string;
    requireQuestionnaire: boolean;
    questionnaire: {
      vaspName: string;
      depositOriginator: number;
    };
    insertTime: number;
  }>>;
  travelRuleDepositProvideInfo(payload: { tranId: number | string; questionnaire: string; }): Promise<{
    trId: number;
    accepted: boolean;
    info: string;
  }>;
  travelRuleDepositProvideInfoV2(payload: { depositId: number | string; questionnaire: string; }): Promise<{
    trId: number;
    accepted: boolean;
    info: string;
  }>;
  travelRuleBrokerWithdraw(payload: { address: string; coin: string; amount: number | string; withdrawOrderId: string; questionnaire: string; originatorPii: string; addressTag?: string; network?: string; addressName?: string; transactionFeeFlag?: boolean | string; walletType?: number | string; }): Promise<{
    trId: number;
    accepted: boolean;
    info: string;
  }>;
  travelRuleBrokerDepositProvideInfo(payload: { subAccountId: string; depositId: number | string; questionnaire: string; beneficiaryPii: string; network?: string; coin?: string; amount?: number | string; address?: string; addressTag?: string; }): Promise<{
    trId: number;
    accepted: boolean;
    info: string;
  }>;
  travelRuleQuestionnaireRequirements(payload?: { recvWindow?: number | string; }): Promise<{
    questionnaireCountryCode: string;
  }>;
  travelRuleVaspList(payload?: { recvWindow?: number | string; }): Promise<Array<{
    vaspName: string;
    vaspCode: string;
    identifier: string;
  }>>;
  travelRuleCountryList(payload?: { recvWindow?: number | string; }): Promise<{
    countries: Array<{
      countryCode: string;
      countryName: string;
      blockType: string;
      depositAllowed: boolean;
      withdrawalAllowed: boolean;
      hasRegionRestrictions: boolean;
    }>;
    lastUpdated: number;
  }>;
  travelRuleRegionList(payload: { countryCode: string; recvWindow?: number | string; }): Promise<{
    countryCode: string;
    regions: Array<{
      regionName: string;
      blockType: string;
      depositAllowed: boolean;
      withdrawalAllowed: boolean;
    }>;
    lastUpdated: number;
  }>;
  convertExchangeInfo(payload?: { fromAsset?: string; toAsset?: string; }): Promise<Array<{
    fromAsset: string;
    toAsset: string;
    fromAssetMinAmount: string;
    fromAssetMaxAmount: string;
    toAssetMinAmount: string;
    toAssetMaxAmount: string;
  }>>;
  convertAssetInfo(payload?: { recvWindow?: number | string; }): Promise<Array<{
    asset: string;
    fraction: number;
  }>>;
  convertGetQuote(payload: { fromAsset: string; toAsset: string; fromAmount?: number | string; toAmount?: number | string; walletType?: string; validTime?: string; recvWindow?: number | string; }): Promise<{
    quoteId: string;
    ratio: string;
    inverseRatio: string;
    validTimestamp: number;
    toAmount: string;
    fromAmount: string;
  }>;
  convertAcceptQuote(payload: { quoteId: string; recvWindow?: number | string; }): Promise<{
    orderId: string;
    createTime: number;
    orderStatus: string;
  }>;
  convertOrderStatus(payload?: { orderId?: string; quoteId?: string; }): Promise<{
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
  convertLimitPlaceOrder(payload: { baseAsset: string; quoteAsset: string; limitPrice: number | string; side: string; expiredType: string; baseAmount?: number | string; quoteAmount?: number | string; walletType?: string; recvWindow?: number | string; }): Promise<{
    orderId: number;
    status: string;
  }>;
  convertLimitCancelOrder(payload: { orderId: number | string; recvWindow?: number | string; }): Promise<{
    orderId: number;
    status: string;
  }>;
  convertLimitOpenOrders(payload?: { recvWindow?: number | string; }): Promise<{
    list: Array<{
      quoteId: string;
      orderId: number;
      orderStatus: string;
      fromAsset: string;
      fromAmount: string;
      toAsset: string;
      toAmount: string;
      ratio: string;
      inverseRatio: string;
      createTime: number;
      expiredTimestamp: number;
    }>;
  }>;
  capitalConfigs(payload?: any): Promise<Array<{
    coin: string;
    depositAllEnable: boolean;
    withdrawAllEnable: boolean;
    name: string;
    free: string;
    locked: string;
    freeze: string;
    withdrawing: string;
    ipoing: string;
    ipoable: string;
    storage: string;
    isLegalMoney: boolean;
    trading: boolean;
    networkList: Array<{
      network: string;
      coin: string;
      withdrawIntegerMultiple: string;
      isDefault: boolean;
      depositEnable: boolean;
      withdrawEnable: boolean;
      depositDesc: string;
      withdrawDesc: string;
      specialTips: string;
      specialWithdrawTips: string;
      name: string;
      resetAddressStatus: boolean;
      addressRegex: string;
      memoRegex: string;
      withdrawFee: string;
      withdrawMin: string;
      withdrawMax: string;
      withdrawInternalMin: string;
      depositDust: string;
      minConfirm: number;
      unLockConfirm: number;
      sameAddress: boolean;
      withdrawTag: boolean;
      estimatedArrivalTime: number;
      busy: boolean;
      contractAddressUrl: string;
      contractAddress: string;
      denomination: number;
    }>;
  }>>;
  fundingWallet(payload?: any): Promise<Array<{
    asset: string;
    free: string;
    locked: string;
    freeze: string;
    withdrawing: string;
    btcValuation: string;
  }>>;
  convertTradeFlow(payload?: any): Promise<{
    list: Array<{
      quoteId: string;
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
    startTime: number;
    endTime: number;
    limit: number;
    moreData: boolean;
  }>;
  rebateTaxQuery(payload?: any): Promise<{
    status: string;
    type: string;
    code: string;
    data: {
      page: number;
      totalRecords: number;
      totalPageNum: number;
      data: Array<{
        asset: string;
        type: number;
        amount: string;
        updateTime: number;
      }>;
    };
  }>;
  payTradeHistory(payload?: any): Promise<{
    code: string;
    message: string;
    data: Array<{
      orderType: string;
      transactionId: string;
      transactionTime: number;
      amount: string;
      currency: string;
      walletType: number;
      walletTypes: number[];
      fundsDetail: Array<{
        currency: string;
        amount: string;
        walletAssetCost: any;
      }>;
      payerInfo: {
        name: string;
        type: string;
        binanceId: string;
      };
      receiverInfo: {
        name: string;
        type: string;
        email: string;
        binanceId: string;
        accountId: string;
        countryCode: string;
        phoneNumber: string;
        mobileCode: string;
        extend: {
          institutionName: string;
          cardNumber: string;
          digitalWalletId: string;
        };
      };
    }>;
    success: boolean;
  }>;
  apiRestrictions(payload?: any): Promise<{
    ipRestrict: boolean;
    createTime: number;
    enableReading: boolean;
    enableWithdrawals: boolean;
    enableInternalTransfer: boolean;
    enableMargin: boolean;
    enableFutures: boolean;
    permitsUniversalTransfer: boolean;
    enableVanillaOptions: boolean;
    enableFixApiTrade: boolean;
    enableFixReadOnly: boolean;
    enableSpotAndMarginTrading: boolean;
    enablePortfolioMarginTrading: boolean;
  }>;
}
