import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class MarketsService {
  constructor(private prisma: PrismaService) {}

  async findAll(params: {
    county?: string;
    region?: string;
    page?: number;
    limit?: number;
  }) {
    const { county, region, page = 1, limit = 20 } = params;

    const where: any = {};
    if (county) {
      where.county = { name: { contains: county, mode: 'insensitive' } };
    }
    if (region) {
      where.county = { ...where.county, region: { name: { contains: region, mode: 'insensitive' } } };
    }

    const [markets, total] = await Promise.all([
      this.prisma.market.findMany({
        where,
        include: {
          county: { include: { region: true } },
          commodityPrices: {
            take: 10,
            orderBy: { recordedAt: 'desc' },
            include: { commodity: true },
          },
        },
        skip: (page - 1) * limit,
        take: limit,
      }),
      this.prisma.market.count({ where }),
    ]);

    return {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
      data: markets,
    };
  }

  async findOne(id: string) {
    const market = await this.prisma.market.findUnique({
      where: { id },
      include: {
        county: { include: { region: true } },
        commodityPrices: {
          orderBy: { recordedAt: 'desc' },
          include: { commodity: true },
        },
      },
    });

    if (!market) {
      throw new NotFoundException('Market not found');
    }

    return market;
  }

  async getPrices(params: {
    commodityId?: string;
    marketId?: string;
    startDate?: Date;
    endDate?: Date;
    page?: number;
    limit?: number;
  }) {
    const { commodityId, marketId, startDate, endDate, page = 1, limit = 20 } = params;

    const where: any = {};
    if (commodityId) where.commodityId = commodityId;
    if (marketId) where.marketId = marketId;
    if (startDate || endDate) {
      where.recordedAt = {};
      if (startDate) where.recordedAt.gte = startDate;
      if (endDate) where.recordedAt.lte = endDate;
    }

    const [prices, total] = await Promise.all([
      this.prisma.commodityPrice.findMany({
        where,
        include: { commodity: true, market: true },
        orderBy: { recordedAt: 'desc' },
        skip: (page - 1) * limit,
        take: limit,
      }),
      this.prisma.commodityPrice.count({ where }),
    ]);

    return {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
      data: prices,
    };
  }

  async getHistory(params: {
    commodityId: string;
    marketId?: string;
    days?: number;
  }) {
    const { commodityId, marketId, days = 30 } = params;
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - days);

    const where: any = {
      commodityId,
      recordedAt: { gte: startDate },
    };
    if (marketId) where.marketId = marketId;

    const history = await this.prisma.priceHistory.findMany({
      where,
      orderBy: { recordedAt: 'asc' },
    });

    return { data: history };
  }
}
