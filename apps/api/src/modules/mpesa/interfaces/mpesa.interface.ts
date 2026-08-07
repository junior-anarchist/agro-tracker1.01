export interface MpesaConfig {
  consumerKey: string;
  consumerSecret: string;
  shortcode: string;
  initiatorName: string;
  securityCredential: string;
  callbackUrl: string;
  baseUrl: string;
}

export interface MpesaAuthResponse {
  access_token: string;
  expires_in: string;
}

export interface MpesaStkPushRequest {
  amount: number;
  phoneNumber: string;
  accountReference: string;
  transactionDesc?: string;
}

export interface MpesaStkPushResponse {
  MerchantRequestID: string;
  CheckoutRequestID: string;
  ResponseCode: string;
  ResponseDescription: string;
  CustomerMessage: string;
}

export interface MpesaStkQueryResponse {
  ResponseCode: string;
  ResponseDescription: string;
  MerchantRequestID: string;
  CheckoutRequestID: string;
  ResultCode: string;
  ResultDesc: string;
}

export interface MpesaCallback {
  Body: {
    stkCallback: {
      MerchantRequestID: string;
      CheckoutRequestID: string;
      ResultCode: number;
      ResultDesc: string;
      CallbackMetadata?: {
        Item: Array<{
          Name: string;
          Value: string | number;
        }>;
      };
    };
  };
}

export interface MpesaTransaction {
  id: string;
  transactionType: 'STK_PUSH' | 'C2B' | 'B2C' | 'REVERSAL';
  transactionId?: string;
  amount?: number;
  phoneNumber?: string;
  accountReference?: string;
  status: 'PENDING' | 'COMPLETED' | 'FAILED' | 'CANCELLED';
  resultCode?: number;
  resultDesc?: string;
  merchantRequestId?: string;
  checkoutRequestId?: string;
  rawResponse?: Record<string, unknown>;
  processedAt?: Date;
  createdAt: Date;
}

export interface MpesaB2CRequest {
  amount: number;
  phoneNumber: string;
  remarks?: string;
  occasion?: string;
}

export interface MpesaB2CResponse {
  ConversationID: string;
  OriginatorConversationID: string;
  ResponseCode: string;
  ResponseDescription: string;
}

export interface MpesaTransactionStatusResponse {
  ResponseCode: string;
  ResponseDescription: string;
  OriginatorConversationID: string;
  ConversationID: string;
  ResultCode: string;
  ResultDesc: string;
}
