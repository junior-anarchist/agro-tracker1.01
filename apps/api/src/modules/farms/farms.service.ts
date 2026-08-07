import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class FarmsService {
  constructor(private prisma: PrismaService) {}

  async findAllByUser(userId: string) {
    const farms = await this.prisma.farmProfile.findMany({
      where: { userId },
      include: {
        fields: true,
        _count: {
          select: {
            records: true,
            harvests: true,
            expenses: true,
            sales: true,
          },
        },
      },
      orderBy: { createdAt: 'desc' },
    });

    return { data: farms };
  }

  async findOne(id: string, userId: string) {
    const farm = await this.prisma.farmProfile.findUnique({
      where: { id },
      include: {
        fields: { include: { records: true } },
        records: { take: 20, orderBy: { recordedAt: 'desc' } },
        harvests: { take: 10, orderBy: { harvestDate: 'desc' } },
        expenses: { take: 10, orderBy: { expenseDate: 'desc' } },
        sales: { take: 10, orderBy: { saleDate: 'desc' } },
      },
    });

    if (!farm) {
      throw new NotFoundException('Farm not found');
    }

    if (farm.userId !== userId) {
      throw new ForbiddenException('Access denied');
    }

    return farm;
  }

  async create(userId: string, data: { name: string; size: number; sizeUnit: string; location: string }) {
    const farm = await this.prisma.farmProfile.create({
      data: {
        ...data,
        userId,
      },
      include: { fields: true },
    });

    return { success: true, data: farm };
  }

  async update(id: string, userId: string, data: { name?: string; size?: number; sizeUnit?: string; location?: string }) {
    const farm = await this.prisma.farmProfile.findUnique({ where: { id } });

    if (!farm) {
      throw new NotFoundException('Farm not found');
    }

    if (farm.userId !== userId) {
      throw new ForbiddenException('Access denied');
    }

    const updated = await this.prisma.farmProfile.update({
      where: { id },
      data,
    });

    return { success: true, data: updated };
  }

  async delete(id: string, userId: string) {
    const farm = await this.prisma.farmProfile.findUnique({ where: { id } });

    if (!farm) {
      throw new NotFoundException('Farm not found');
    }

    if (farm.userId !== userId) {
      throw new ForbiddenException('Access denied');
    }

    await this.prisma.farmProfile.delete({ where: { id } });

    return { success: true, message: 'Farm deleted' };
  }

  async addField(farmId: string, userId: string, data: { name: string; size: number; sizeUnit: string; soilType?: string }) {
    const farm = await this.prisma.farmProfile.findUnique({ where: { id: farmId } });

    if (!farm) {
      throw new NotFoundException('Farm not found');
    }

    if (farm.userId !== userId) {
      throw new ForbiddenException('Access denied');
    }

    const field = await this.prisma.field.create({
      data: { ...data, farmId },
    });

    return { success: true, data: field };
  }

  async addRecord(farmId: string, userId: string, data: { fieldId?: string; crop: string; activity: string; notes?: string; recordedAt?: Date }) {
    const farm = await this.prisma.farmProfile.findUnique({ where: { id: farmId } });

    if (!farm) {
      throw new NotFoundException('Farm not found');
    }

    if (farm.userId !== userId) {
      throw new ForbiddenException('Access denied');
    }

    if (data.fieldId) {
      const field = await this.prisma.field.findUnique({ where: { id: data.fieldId } });
      if (field && field.farmId !== farmId) {
        throw new NotFoundException('Field not found in this farm');
      }
    }

    const record = await this.prisma.farmRecord.create({
      data: { ...data, farmId },
    });

    return { success: true, data: record };
  }

  async addHarvest(farmId: string, userId: string, data: { crop: string; quantity: number; unit: string; quality?: string; harvestDate: Date }) {
    const farm = await this.prisma.farmProfile.findUnique({ where: { id: farmId } });

    if (!farm) {
      throw new NotFoundException('Farm not found');
    }

    if (farm.userId !== userId) {
      throw new ForbiddenException('Access denied');
    }

    const harvest = await this.prisma.harvest.create({
      data: { ...data, farmId },
    });

    return { success: true, data: harvest };
  }

  async addExpense(farmId: string, userId: string, data: { category: string; amount: number; currency?: string; description?: string; expenseDate: Date }) {
    const farm = await this.prisma.farmProfile.findUnique({ where: { id: farmId } });

    if (!farm) {
      throw new NotFoundException('Farm not found');
    }

    if (farm.userId !== userId) {
      throw new ForbiddenException('Access denied');
    }

    const expense = await this.prisma.expense.create({
      data: { ...data, farmId },
    });

    return { success: true, data: expense };
  }

  async addSale(farmId: string, userId: string, data: { crop: string; quantity: number; unit: string; pricePerUnit: number; buyer?: string; saleDate: Date }) {
    const farm = await this.prisma.farmProfile.findUnique({ where: { id: farmId } });

    if (!farm) {
      throw new NotFoundException('Farm not found');
    }

    if (farm.userId !== userId) {
      throw new ForbiddenException('Access denied');
    }

    const totalAmount = data.quantity * data.pricePerUnit;

    const sale = await this.prisma.sale.create({
      data: { ...data, totalAmount, farmId },
    });

    return { success: true, data: sale };
  }

  async getAnalytics(userId: string, farmId?: string) {
    const where: any = { userId };
    if (farmId) where.id = farmId;

    const farms = await this.prisma.farmProfile.findMany({
      where,
      include: {
        harvests: true,
        expenses: true,
        sales: true,
      },
    });

    let totalRevenue = 0;
    let totalExpenses = 0;
    let totalHarvests = 0;

    for (const farm of farms) {
      for (const sale of farm.sales) {
        totalRevenue += Number(sale.totalAmount);
      }
      for (const expense of farm.expenses) {
        totalExpenses += Number(expense.amount);
      }
      totalHarvests += farm.harvests.length;
    }

    const netProfit = totalRevenue - totalExpenses;

    return {
      data: {
        totalFarms: farms.length,
        totalRevenue,
        totalExpenses,
        netProfit,
        totalHarvests,
      },
    };
  }
}
