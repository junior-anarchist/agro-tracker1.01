import {
  Controller,
  Post,
  Get,
  Body,
  Query,
  UseGuards,
  Request,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { MpesaService } from './mpesa.service';
import { StkPushDto, StkQueryDto, B2CDto } from './dto/mpesa.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@ApiTags('M-Pesa')
@Controller('mpesa')
export class MpesaController {
  constructor(private readonly mpesaService: MpesaService) {}

  @Post('stk-push')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Initiate STK Push payment' })
  @HttpCode(HttpStatus.OK)
  async stkPush(@Body() dto: StkPushDto, @Request() req: { user: { userId: string } }) {
    const result = await this.mpesaService.stkPush(
      dto.amount,
      dto.phoneNumber,
      dto.accountReference,
      dto.transactionDesc,
      req.user.userId,
    );

    return {
      success: result.success,
      checkoutRequestId: result.checkoutRequestId,
      message: result.success ? 'Payment initiated' : 'Payment failed',
    };
  }

  @Post('stk-query')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Query STK Push payment status' })
  async stkQuery(@Body() dto: StkQueryDto) {
    const result = await this.mpesaService.stkQuery(dto.checkoutRequestId);

    if (!result.success) {
      return { success: false, message: 'Query failed' };
    }

    return {
      success: true,
      resultCode: result.data?.ResultCode,
      resultDesc: result.data?.ResultDesc,
    };
  }

  @Post('b2c')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Send B2C payment (disbursement)' })
  @HttpCode(HttpStatus.OK)
  async b2cPayment(@Body() dto: B2CDto) {
    const result = await this.mpesaService.b2cPayment(
      dto.amount,
      dto.phoneNumber,
      dto.remarks,
      dto.occasion,
    );

    return {
      success: result.success,
      conversationId: result.data?.ConversationID,
      message: result.success ? 'Payment sent' : 'Payment failed',
    };
  }

  @Post('callback')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'M-Pesa callback URL (no auth required)' })
  async callback(@Body() callback: Record<string, unknown>) {
    await this.mpesaService.processCallback(callback);
    return { ResultCode: 0, ResultDesc: 'Accepted' };
  }

  @Get('transaction/:checkoutRequestId')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get transaction status' })
  async getTransaction(@Query('checkoutRequestId') checkoutRequestId: string) {
    const transaction = await this.mpesaService.getTransactionStatus(checkoutRequestId);

    if (!transaction) {
      return { success: false, message: 'Transaction not found' };
    }

    return {
      success: true,
      transaction: {
        id: transaction.id,
        type: transaction.transactionType,
        status: transaction.status,
        amount: transaction.amount,
        phoneNumber: transaction.phoneNumber,
        resultCode: transaction.resultCode,
        resultDesc: transaction.resultDesc,
        createdAt: transaction.createdAt,
        processedAt: transaction.processedAt,
      },
    };
  }
}
