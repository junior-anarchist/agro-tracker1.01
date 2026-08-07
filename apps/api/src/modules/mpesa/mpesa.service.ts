import { Injectable, Logger, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PrismaService } from '../../prisma/prisma.service';
import {
  MpesaConfig,
  MpesaAuthResponse,
  MpesaStkPushResponse,
  MpesaStkQueryResponse,
  MpesaB2CResponse,
  MpesaTransaction,
} from './interfaces/mpesa.interface';

@Injectable()
export class MpesaService {
  private readonly logger = new Logger(MpesaService.name);
  private config: MpesaConfig;
  private accessToken: string | null = null;
  private tokenExpiry: Date | null = null;

  constructor(
    private configService: ConfigService,
    private prisma: PrismaService,
  ) {
    this.config = this.getMpesaConfig();
  }

  private getMpesaConfig(): MpesaConfig {
    const consumerKey = this.configService.get<string>('MPESA_CONSUMER_KEY');
    const consumerSecret = this.configService.get<string>('MPESA_CONSUMER_SECRET');
    const shortcode = this.configService.get<string>('MPESA_SHORTCODE');
    const initiatorName = this.configService.get<string>('MPESA_INITIATOR_NAME');
    const securityCredential = this.configService.get<string>('MPESA_SECURITY_CREDENTIAL');
    const callbackUrl = this.configService.get<string>('MPESA_CALLBACK_URL');
    const baseUrl = this.configService.get<string>(
      'MPESA_BASE_URL',
      'https://sandbox.safaricom.co.ke',
    );

    if (!consumerKey || !consumerSecret) {
      this.logger.warn('M-Pesa credentials not configured - using mock mode');
      return {
        consumerKey: '',
        consumerSecret: '',
        shortcode: shortcode || '174379',
        initiatorName: initiatorName || '',
        securityCredential: securityCredential || '',
        callbackUrl: callbackUrl || '',
        baseUrl,
      };
    }

    return {
      consumerKey,
      consumerSecret,
      shortcode: shortcode || '174379',
      initiatorName: initiatorName || '',
      securityCredential: securityCredential || '',
      callbackUrl: callbackUrl || '',
      baseUrl,
    };
  }

  private isConfigured(): boolean {
    return !!(this.config.consumerKey && this.config.consumerSecret);
  }

  private async getAuthToken(): Promise<string> {
    if (this.accessToken && this.tokenExpiry && new Date() < this.tokenExpiry) {
      return this.accessToken;
    }

    if (!this.isConfigured()) {
      return 'mock_token';
    }

    const auth = Buffer.from(
      `${this.config.consumerKey}:${this.config.consumerSecret}`,
    ).toString('base64');

    try {
      const response = await fetch(`${this.config.baseUrl}/oauth/v1/generate?grant_type=client_credentials`, {
        method: 'GET',
        headers: {
          Authorization: `Basic ${auth}`,
        },
      });

      if (!response.ok) {
        throw new UnauthorizedException('Failed to authenticate with M-Pesa');
      }

      const data: MpesaAuthResponse = await response.json();
      this.accessToken = data.access_token;
      this.tokenExpiry = new Date(Date.now() + (parseInt(data.expires_in) - 60) * 1000);

      return this.accessToken;
    } catch (error) {
      this.logger.error('Failed to get M-Pesa auth token', error);
      throw error;
    }
  }

  async stkPush(
    amount: number,
    phoneNumber: string,
    accountReference: string,
    transactionDesc?: string,
    userId?: string,
  ): Promise<{ success: boolean; data?: MpesaStkPushResponse; checkoutRequestId?: string }> {
    const normalizedPhone = this.normalizePhoneNumber(phoneNumber);
    const timestamp = this.getTimestamp();
    const password = this.generatePassword(timestamp);

    if (!this.isConfigured()) {
      this.logger.log(`[MOCK] STK Push: ${amount} KES to ${normalizedPhone}`);
      const mockCheckoutId = `mock_${Date.now()}`;
      
      if (userId) {
        await this.createTransactionRecord({
          transactionType: 'STK_PUSH',
          amount,
          phoneNumber: normalizedPhone,
          accountReference,
          status: 'PENDING',
          merchantRequestId: `mock_merchant_${Date.now()}`,
          checkoutRequestId: mockCheckoutId,
          rawResponse: { mock: true },
        });
      }

      return {
        success: true,
        data: {
          MerchantRequestID: `mock_merchant_${Date.now()}`,
          CheckoutRequestID: mockCheckoutId,
          ResponseCode: '0',
          ResponseDescription: 'Mock success',
          CustomerMessage: 'Mock success - M-Pesa not configured',
        },
        checkoutRequestId: mockCheckoutId,
      };
    }

    const token = await this.getAuthToken();

    const payload = {
      BusinessShortCode: this.config.shortcode,
      Password: password,
      Timestamp: timestamp,
      TransactionType: 'CustomerPayBillOnline',
      Amount: Math.round(amount),
      PartyA: normalizedPhone,
      PartyB: this.config.shortcode,
      PhoneNumber: normalizedPhone,
      CallBackURL: this.config.callbackUrl,
      AccountReference: accountReference,
      TransactionDesc: transactionDesc || `Payment for ${accountReference}`,
    };

    try {
      const response = await fetch(`${this.config.baseUrl}/mpesa/stkpush/v1/processrequest`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      const data: MpesaStkPushResponse = await response.json();

      if (data.ResponseCode !== '0') {
        return { success: false };
      }

      if (userId) {
        await this.createTransactionRecord({
          transactionType: 'STK_PUSH',
          amount,
          phoneNumber: normalizedPhone,
          accountReference,
          status: 'PENDING',
          merchantRequestId: data.MerchantRequestID,
          checkoutRequestId: data.CheckoutRequestID,
          rawResponse: data as unknown as Record<string, unknown>,
        });
      }

      return {
        success: true,
        data,
        checkoutRequestId: data.CheckoutRequestID,
      };
    } catch (error) {
      this.logger.error('STK Push failed', error);
      return { success: false };
    }
  }

  async stkQuery(checkoutRequestId: string): Promise<{
    success: boolean;
    data?: MpesaStkQueryResponse;
  }> {
    if (!this.isConfigured()) {
      return {
        success: true,
        data: {
          ResponseCode: '0',
          ResponseDescription: 'Mock query success',
          MerchantRequestID: `mock_merchant`,
          CheckoutRequestID: checkoutRequestId,
          ResultCode: 0,
          ResultDesc: 'Mock - M-Pesa not configured',
        },
      };
    }

    const token = await this.getAuthToken();
    const timestamp = this.getTimestamp();
    const password = this.generatePassword(timestamp);

    const payload = {
      BusinessShortCode: this.config.shortcode,
      Password: password,
      Timestamp: timestamp,
      CheckoutRequestID: checkoutRequestId,
    };

    try {
      const response = await fetch(`${this.config.baseUrl}/mpesa/stkpush/v1/query`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      const data: MpesaStkQueryResponse = await response.json();
      return { success: data.ResponseCode === '0', data };
    } catch (error) {
      this.logger.error('STK Query failed', error);
      return { success: false };
    }
  }

  async processCallback(callback: Record<string, unknown>): Promise<void> {
    const body = callback?.Body as Record<string, unknown>;
    const stkCallback = (body?.stkCallback || body?.['stkCallback']) as Record<string, unknown> | undefined;

    if (!stkCallback) {
      this.logger.warn('Invalid M-Pesa callback received');
      return;
    }

    const resultCode = stkCallback?.ResultCode as number;
    const checkoutRequestId = stkCallback?.CheckoutRequestID as string;
    const merchantRequestId = stkCallback?.MerchantRequestID as string;

    const transaction = await this.prisma.mpesaTransaction.findFirst({
      where: { checkoutRequestId },
    });

    if (!transaction) {
      this.logger.warn(`Transaction not found for CheckoutRequestID: ${checkoutRequestId}`);
      return;
    }

    let status: 'COMPLETED' | 'FAILED' | 'CANCELLED' = 'FAILED';
    let amount: number | undefined;
    let transactionId: string | undefined;
    let rawResponse = stkCallback;

    if (resultCode === 0) {
      status = 'COMPLETED';
      const callbackMetadata = stkCallback?.CallbackMetadata as {
        Item: Array<{ Name: string; Value: string | number }>;
      } | undefined;

      if (callbackMetadata?.Item) {
        for (const item of callbackMetadata.Item) {
          switch (item.Name) {
            case 'Amount':
              amount = Number(item.Value);
              break;
            case 'MpesaReceiptNumber':
              transactionId = String(item.Value);
              break;
          }
        }
      }
    }

    await this.prisma.mpesaTransaction.update({
      where: { id: transaction.id },
      data: {
        status,
        resultCode,
        resultDesc: stkCallback?.ResultDesc as string,
        transactionId,
        amount,
        processedAt: new Date(),
        rawResponse: rawResponse as Record<string, unknown>,
      },
    });

    if (status === 'COMPLETED' && transaction.userId) {
      await this.prisma.payment.updateMany({
        where: {
          providerRef: checkoutRequestId,
          status: 'PENDING',
        },
        data: {
          status: 'COMPLETED',
          paidAt: new Date(),
        },
      });

      await this.prisma.notification.create({
        data: {
          userId: transaction.userId,
          type: 'PAYMENT_SUCCESS',
          title: 'Payment Received',
          message: `Your payment of KES ${amount} has been received successfully.`,
          data: { transactionId, amount },
        },
      });
    }

    this.logger.log(`M-Pesa callback processed: ${checkoutRequestId} -> ${status}`);
  }

  async b2cPayment(
    amount: number,
    phoneNumber: string,
    remarks?: string,
    occasion?: string,
  ): Promise<{ success: boolean; data?: MpesaB2CResponse }> {
    const normalizedPhone = this.normalizePhoneNumber(phoneNumber);

    if (!this.isConfigured()) {
      this.logger.log(`[MOCK] B2C Payment: ${amount} KES to ${normalizedPhone}`);
      return {
        success: true,
        data: {
          ConversationID: `mock_conv_${Date.now()}`,
          OriginatorConversationID: `mock_origin_${Date.now()}`,
          ResponseCode: '0',
          ResponseDescription: 'Mock B2C success',
        },
      };
    }

    const token = await this.getAuthToken();
    const timestamp = this.getTimestamp();
    const password = this.generatePassword(timestamp);

    const payload = {
      OriginatorConversationID: `AGRO_${Date.now()}`,
      ConversationID: '',
      ShortCode: this.config.shortcode,
      Remarks: remarks || 'Agro-Tracker disbursement',
      Amount: Math.round(amount),
      PartyA: this.config.shortcode,
      PartyB: normalizedPhone,
      PhoneNumber: normalizedPhone,
      CallBackURL: this.config.callbackUrl,
      Occasion: occasion || '',
    };

    try {
      const response = await fetch(`${this.config.baseUrl}/mpesa/b2c/v1/paymentrequest`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      const data: MpesaB2CResponse = await response.json();

      if (data.ResponseCode !== '0') {
        return { success: false, data };
      }

      return { success: true, data };
    } catch (error) {
      this.logger.error('B2C Payment failed', error);
      return { success: false };
    }
  }

  private async createTransactionRecord(data: {
    transactionType: 'STK_PUSH' | 'C2B' | 'B2C' | 'REVERSAL';
    amount?: number;
    phoneNumber?: string;
    accountReference?: string;
    status: 'PENDING' | 'COMPLETED' | 'FAILED' | 'CANCELLED';
    merchantRequestId?: string;
    checkoutRequestId?: string;
    rawResponse?: Record<string, unknown>;
    userId?: string;
  }): Promise<void> {
    try {
      await this.prisma.mpesaTransaction.create({
        data: {
          transactionType: data.transactionType,
          amount: data.amount,
          phoneNumber: data.phoneNumber,
          accountReference: data.accountReference,
          status: data.status,
          merchantRequestId: data.merchantRequestId,
          checkoutRequestId: data.checkoutRequestId,
          rawResponse: data.rawResponse,
          userId: data.userId,
        },
      });
    } catch (error) {
      this.logger.error('Failed to create transaction record', error);
    }
  }

  private normalizePhoneNumber(phone: string): string {
    let normalized = phone.replace(/[^0-9]/g, '');
    
    if (normalized.startsWith('0')) {
      normalized = '254' + normalized.slice(1);
    } else if (!normalized.startsWith('254')) {
      normalized = '254' + normalized;
    }
    
    return normalized;
  }

  private getTimestamp(): string {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const seconds = String(now.getSeconds()).padStart(2, '0');
    
    return `${year}${month}${day}${hours}${minutes}${seconds}`;
  }

  private generatePassword(timestamp: string): string {
    const shortcode = this.config.shortcode;
    const passkey = this.configService.get<string>('MPESA_PASSKEY') || '';
    return Buffer.from(`${shortcode}${passkey}${timestamp}`).toString('base64');
  }

  async getTransactionStatus(checkoutRequestId: string): Promise<MpesaTransaction | null> {
    return this.prisma.mpesaTransaction.findFirst({
      where: { checkoutRequestId },
    });
  }
}
