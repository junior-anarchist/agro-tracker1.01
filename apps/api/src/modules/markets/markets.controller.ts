import { Controller, Get, Param, Query, UseGuards } from '@nestjs/common';
import { MarketsService } from './markets.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@Controller('markets')
export class MarketsController {
  constructor(private marketsService: MarketsService) {}

  @Get()
  async findAll(
    @Query('county') county?: string,
    @Query('region') region?: string,
    @Query('page') page?: string,
    @Query('limit') limit?: string,
  ) {
    const result = await this.marketsService.findAll({
      county,
      region,
      page: page ? parseInt(page, 10) : undefined,
      limit: limit ? parseInt(limit, 10) : undefined,
    });
    return { success: true, ...result };
  }

  @Get('prices')
  async getPrices(
    @Query('commodityId') commodityId?: string,
    @Query('marketId') marketId?: string,
    @Query('startDate') startDate?: string,
    @Query('endDate') endDate?: string,
    @Query('page') page?: string,
    @Query('limit') limit?: string,
  ) {
    const result = await this.marketsService.getPrices({
      commodityId,
      marketId,
      startDate: startDate ? new Date(startDate) : undefined,
      endDate: endDate ? new Date(endDate) : undefined,
      page: page ? parseInt(page, 10) : undefined,
      limit: limit ? parseInt(limit, 10) : undefined,
    });
    return { success: true, ...result };
  }

  @Get('history')
  async getHistory(
    @Query('commodityId') commodityId?: string,
    @Query('marketId') marketId?: string,
    @Query('days') days?: string,
  ) {
    const result = await this.marketsService.getHistory({
      commodityId,
      marketId,
      days: days ? parseInt(days, 10) : undefined,
    });
    return { success: true, ...result };
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    const market = await this.marketsService.findOne(id);
    return { success: true, data: market };
  }
}
