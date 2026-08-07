import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class CommoditiesService {
  constructor(private prisma: PrismaService) {}

  async findAll(params: {
    category?: string;
    page?: number;
    limit?: number;
  }) {
    const { category, page = 1, limit = 20 } = params;

    const where: any = {};
    if (category) where.category = { contains: category, mode: 'insensitive' };

    const [commodities, total] = await Promise.all([
      this.prisma.commodity.findMany({
        where,
        orderBy: { name: 'asc' },
        skip: (page - 1) * limit,
        take: limit,
      }),
      this.prisma.commodity.count({ where }),
    ]);

    return {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
      data: commodities,
    };
  }

  async findOne(id: string) {
    const commodity = await this.prisma.commodity.findUnique({
      where: { id },
      include: {
        priceHistory: {
          take: 30,
          orderBy: { recordedAt: 'desc' },
        },
        priceForecasts: {
          take: 7,
          orderBy: { forecastDate: 'asc' },
        },
      },
    });

    if (!commodity) {
      throw new NotFoundException('Commodity not found');
    }

    return commodity;
  }

  async getLatestPrices(commodityId?: string) {
    const where: any = {};
    if (commodityId) where.commodityId = commodityId;

    const prices = await this.prisma.commodityPrice.findMany({
      where,
      include: {
        commodity: true,
        market: { include: { county: true } },
      },
      orderBy: { recordedAt: 'desc' },
    });

    const latestByMarket = new Map();
    for (const price of prices) {
      if (!latestByMarket.has(price.marketId)) {
        latestByMarket.set(price.marketId, price);
      }
    }

    return { data: Array.from(latestByMarket.values()) };
  }
}
