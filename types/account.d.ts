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
  accountInfo(payload?: { omitZeroBalances?: boolean; recvWindow?: number }): Promise<Account>;
  myTrades(payload: { symbol: string; startTime?: number; endTime?: number; fromId?: number; limit?: number }): Promise<Trade[]>;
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

  systemStatus(): Promise<any>;
  accountStatus(payload?: { recvWindow?: number | string; }): Promise<any>;
  accountApiTradingStatus(payload?: { recvWindow?: number | string; }): Promise<any>;
  walletAccountInfo(payload?: { recvWindow?: number | string; }): Promise<any>;
  enableFastWithdrawSwitch(payload?: { recvWindow?: number | string; }): Promise<any>;
  disableFastWithdrawSwitch(payload?: { recvWindow?: number | string; }): Promise<any>;
  userAsset(payload?: { asset?: string; needBtcValuation?: boolean | string; recvWindow?: number | string; }): Promise<any>;
  walletBalance(payload?: { quoteAsset?: string; needBalanceDetail?: boolean | string; recvWindow?: number | string; }): Promise<any>;
  assetDividend(payload?: { asset?: string; startTime?: number | string; endTime?: number | string; limit?: number | string; recvWindow?: number | string; }): Promise<any>;
  dustAssets(payload?: { accountType?: string; recvWindow?: number | string; }): Promise<any>;
  dustConvert(payload: { asset: string; accountType?: string; clientId?: string; targetAsset?: string; thirdPartyClientId?: string; dustQuotaAssetToTargetAssetPrice?: number | string; }): Promise<any>;
  dustConvertibleAssets(payload: { targetAsset: string; accountType?: string; dustQuotaAssetToTargetAssetPrice?: number | string; }): Promise<any>;
  cloudMiningHistory(payload: { startTime: number | string; endTime: number | string; tranId?: number | string; clientTranId?: string; asset?: string; current?: number | string; size?: number | string; }): Promise<any>;
  custodyTransferHistory(payload: { email: string; startTime: number | string; endTime: number | string; type?: string; asset?: string; current?: number | string; size?: number | string; recvWindow?: number | string; }): Promise<any>;
  spotOpenSymbolList(): Promise<any>;
  spotAssetTags(payload?: { tag?: string; }): Promise<any>;
  spotDelistSchedule(payload?: { recvWindow?: number | string; }): Promise<any>;
  depositAddressList(payload: { coin: string; network?: string; }): Promise<any>;
  withdrawAddressList(payload?: { recvWindow?: number }): Promise<any>;
  withdrawQuota(payload?: { recvWindow?: number }): Promise<any>;
  depositCreditApply(payload?: { depositId?: number | string; txId?: string; subAccountId?: string; subUserId?: number | string; }): Promise<any>;
  addressVerifyList(payload?: { recvWindow?: number | string; }): Promise<any>;
  travelRuleWithdraw(payload: { coin: string; address: string; amount: number | string; questionnaire: string; withdrawOrderId?: string; network?: string; addressTag?: string; transactionFeeFlag?: boolean | string; name?: string; walletType?: number | string; recvWindow?: number | string; }): Promise<any>;
  travelRuleWithdrawHistory(payload?: { trId?: string; txId?: string; withdrawOrderId?: string; network?: string; coin?: string; travelRuleStatus?: number | string; offset?: number | string; limit?: number | string; startTime?: number | string; endTime?: number | string; recvWindow?: number | string; }): Promise<any>;
  travelRuleWithdrawHistoryV2(payload?: { trId?: string; txId?: string; withdrawOrderId?: string; network?: string; coin?: string; travelRuleStatus?: number | string; offset?: number | string; limit?: number | string; startTime?: number | string; endTime?: number | string; recvWindow?: number | string; }): Promise<any>;
  travelRuleDepositHistory(payload?: { trId?: string; txId?: string; tranId?: string; network?: string; coin?: string; travelRuleStatus?: number | string; pendingQuestionnaire?: boolean | string; startTime?: number | string; endTime?: number | string; offset?: number | string; limit?: number | string; }): Promise<any>;
  travelRuleDepositHistoryV2(payload?: { depositId?: number | string; txId?: string; network?: string; coin?: string; retrieveQuestionnaire?: boolean | string; startTime?: number | string; endTime?: number | string; offset?: number | string; limit?: number | string; }): Promise<any>;
  travelRuleDepositProvideInfo(payload: { tranId: number | string; questionnaire: string; }): Promise<any>;
  travelRuleDepositProvideInfoV2(payload: { depositId: number | string; questionnaire: string; }): Promise<any>;
  travelRuleBrokerWithdraw(payload: { address: string; coin: string; amount: number | string; withdrawOrderId: string; questionnaire: string; originatorPii: string; addressTag?: string; network?: string; addressName?: string; transactionFeeFlag?: boolean | string; walletType?: number | string; }): Promise<any>;
  travelRuleBrokerDepositProvideInfo(payload: { subAccountId: string; depositId: number | string; questionnaire: string; beneficiaryPii: string; network?: string; coin?: string; amount?: number | string; address?: string; addressTag?: string; }): Promise<any>;
  travelRuleQuestionnaireRequirements(payload?: { recvWindow?: number | string; }): Promise<any>;
  travelRuleVaspList(payload?: { recvWindow?: number | string; }): Promise<any>;
  travelRuleCountryList(payload?: { recvWindow?: number | string; }): Promise<any>;
  travelRuleRegionList(payload: { countryCode: string; recvWindow?: number | string; }): Promise<any>;
  convertExchangeInfo(payload?: { fromAsset?: string; toAsset?: string; }): Promise<any>;
  convertAssetInfo(payload?: { recvWindow?: number | string; }): Promise<any>;
  convertGetQuote(payload: { fromAsset: string; toAsset: string; fromAmount?: number | string; toAmount?: number | string; walletType?: string; validTime?: string; recvWindow?: number | string; }): Promise<any>;
  convertAcceptQuote(payload: { quoteId: string; recvWindow?: number | string; }): Promise<any>;
  convertOrderStatus(payload?: { orderId?: string; quoteId?: string; }): Promise<any>;
  convertLimitPlaceOrder(payload: { baseAsset: string; quoteAsset: string; limitPrice: number | string; side: string; expiredType: string; baseAmount?: number | string; quoteAmount?: number | string; walletType?: string; recvWindow?: number | string; }): Promise<any>;
  convertLimitCancelOrder(payload: { orderId: number | string; recvWindow?: number | string; }): Promise<any>;
  convertLimitOpenOrders(payload?: { recvWindow?: number | string; }): Promise<any>;
  capitalConfigs(payload?: any): Promise<any>;
  fundingWallet(payload?: any): Promise<any>;
  convertTradeFlow(payload?: any): Promise<any>;
  rebateTaxQuery(payload?: any): Promise<any>;
  payTradeHistory(payload?: any): Promise<any>;
  apiRestrictions(payload?: any): Promise<any>;
}
