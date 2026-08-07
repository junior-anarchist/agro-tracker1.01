import { Controller, Get, Patch, Body, UseGuards, Request } from '@nestjs/common';
import { UsersService } from './users.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@Controller('users')
@UseGuards(JwtAuthGuard)
export class UsersController {
  constructor(private usersService: UsersService) {}

  @Get('me')
  async getProfile(@Request() req) {
    const user = await this.usersService.findById(req.user.userId);
    return {
      success: true,
      data: user,
    };
  }

  @Patch('me')
  async updateProfile(@Request() req, @Body() body: { name?: string; phone?: string }) {
    const user = await this.usersService.updateProfile(req.user.userId, body);
    return {
      success: true,
      data: user,
    };
  }
}
