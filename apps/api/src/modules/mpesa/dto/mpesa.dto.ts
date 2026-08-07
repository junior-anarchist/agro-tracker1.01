import { IsNumber, IsString, IsOptional, Min, MaxLength } from 'class-validator';

export class StkPushDto {
  @IsNumber()
  @Min(1)
  amount: number;

  @IsString()
  @MaxLength(12)
  phoneNumber: string;

  @IsString()
  @MaxLength(100)
  accountReference: string;

  @IsOptional()
  @IsString()
  @MaxLength(100)
  transactionDesc?: string;
}

export class StkQueryDto {
  @IsString()
  checkoutRequestId: string;
}

export class B2CDto {
  @IsNumber()
  @Min(1)
  amount: number;

  @IsString()
  @MaxLength(12)
  phoneNumber: string;

  @IsOptional()
  @IsString()
  @MaxLength(100)
  remarks?: string;

  @IsOptional()
  @IsString()
  @MaxLength(100)
  occasion?: string;
}

export class TransactionStatusDto {
  @IsString()
  transactionId: string;
}

export class MpesaCallbackDto {
  Body: {
    stkCallback?: {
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
    'stkCallback'?: {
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
