import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { ThrottlerModule } from '@nestjs/throttler';
import { AuthModule } from './modules/auth/auth.module';
import { UsersModule } from './modules/users/users.module';
import { HealthModule } from './modules/health/health.module';
import { MarketsModule } from './modules/markets/markets.module';
import { CommoditiesModule } from './modules/commodities/commodities.module';
import { FarmsModule } from './modules/farms/farms.module';
import { CommunityModule } from './modules/community/community.module';
import { MpesaModule } from './modules/mpesa/mpesa.module';
import { PrismaModule } from './prisma/prisma.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: ['.env.local', '.env.development', '.env'],
    }),
    ThrottlerModule.forRoot([
      {
        ttl: 60000,
        limit: 100,
      },
    ]),
    PrismaModule,
    AuthModule,
    UsersModule,
    HealthModule,
    MarketsModule,
    CommoditiesModule,
    FarmsModule,
    CommunityModule,
    MpesaModule,
  ],
})
export class AppModule {}
