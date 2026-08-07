import { Controller, Get, Param, Query } from '@nestjs/common';
import { CommoditiesService } from './commodities.service';

@Controller('commodities')
export class CommoditiesController {
  constructor(private commoditiesService: CommoditiesService) {}

  @Get()
  async findAll(
    @Query('category') category?: string,
    @Query('page') page?: string,
    @Query('limit') limit?: string,
  ) {
    const result = await this.commoditiesService.findAll({
      category,
      page: page ? parseInt(page, 10) : undefined,
      limit: limit ? parseInt(limit, 10) : undefined,
    });
    return { success: true, ...result };
  }

  @Get('prices/latest')
  async getLatestPrices(@Query('commodityId') commodityId?: string) {
    const result = await this.commoditiesService.getLatestPrices(commodityId);
    return { success: true, ...result };
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    const commodity = await this.commoditiesService.findOne(id);
    return { success: true, data: commodity };
  }
}
