import { Controller, Get, Post, Patch, Delete, Param, Body, Query, UseGuards, Request } from '@nestjs/common';
import { FarmsService } from './farms.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@Controller('farms')
@UseGuards(JwtAuthGuard)
export class FarmsController {
  constructor(private farmsService: FarmsService) {}

  @Get()
  async findAll(@Request() req) {
    const result = await this.farmsService.findAllByUser(req.user.userId);
    return { success: true, ...result };
  }

  @Get('analytics')
  async getAnalytics(@Request() req, @Query('farmId') farmId?: string) {
    const result = await this.farmsService.getAnalytics(req.user.userId, farmId);
    return { success: true, ...result };
  }

  @Get(':id')
  async findOne(@Param('id') id: string, @Request() req) {
    const farm = await this.farmsService.findOne(id, req.user.userId);
    return { success: true, data: farm };
  }

  @Post()
  async create(@Request() req, @Body() body: { name: string; size: number; sizeUnit: string; location: string }) {
    const result = await this.farmsService.create(req.user.userId, body);
    return result;
  }

  @Patch(':id')
  async update(@Param('id') id: string, @Request() req, @Body() body: { name?: string; size?: number; sizeUnit?: string; location?: string }) {
    const result = await this.farmsService.update(id, req.user.userId, body);
    return result;
  }

  @Delete(':id')
  async delete(@Param('id') id: string, @Request() req) {
    const result = await this.farmsService.delete(id, req.user.userId);
    return result;
  }

  @Post(':id/fields')
  async addField(@Param('id') id: string, @Request() req, @Body() body: { name: string; size: number; sizeUnit: string; soilType?: string }) {
    const result = await this.farmsService.addField(id, req.user.userId, body);
    return result;
  }

  @Post(':id/records')
  async addRecord(@Param('id') id: string, @Request() req, @Body() body: { fieldId?: string; crop: string; activity: string; notes?: string; recordedAt?: string }) {
    const result = await this.farmsService.addRecord(id, req.user.userId, {
      ...body,
      recordedAt: body.recordedAt ? new Date(body.recordedAt) : undefined,
    });
    return result;
  }

  @Post(':id/harvests')
  async addHarvest(@Param('id') id: string, @Request() req, @Body() body: { crop: string; quantity: number; unit: string; quality?: string; harvestDate: string }) {
    const result = await this.farmsService.addHarvest(id, req.user.userId, {
      ...body,
      harvestDate: new Date(body.harvestDate),
    });
    return result;
  }

  @Post(':id/expenses')
  async addExpense(@Param('id') id: string, @Request() req, @Body() body: { category: string; amount: number; currency?: string; description?: string; expenseDate: string }) {
    const result = await this.farmsService.addExpense(id, req.user.userId, {
      ...body,
      expenseDate: new Date(body.expenseDate),
    });
    return result;
  }

  @Post(':id/sales')
  async addSale(@Param('id') id: string, @Request() req, @Body() body: { crop: string; quantity: number; unit: string; pricePerUnit: number; buyer?: string; saleDate: string }) {
    const result = await this.farmsService.addSale(id, req.user.userId, {
      ...body,
      saleDate: new Date(body.saleDate),
    });
    return result;
  }
}
