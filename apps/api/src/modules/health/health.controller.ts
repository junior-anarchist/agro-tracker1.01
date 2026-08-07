import { Controller, Get } from '@nestjs/common';

@Controller('health')
export class HealthController {
  @Get()
  check() {
    return {
      success: true,
      message: 'OK',
      timestamp: new Date().toISOString(),
    };
  }
}
