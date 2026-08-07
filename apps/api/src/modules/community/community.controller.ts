import { Controller, Get, Post, Patch, Delete, Param, Body, Query, UseGuards, Request } from '@nestjs/common';
import { CommunityService } from './community.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@Controller('community')
export class CommunityController {
  constructor(private communityService: CommunityService) {}

  @Get('categories')
  async getCategories() {
    const result = await this.communityService.getCategories();
    return { success: true, ...result };
  }

  @Get('questions')
  async getQuestions(
    @Query('categoryId') categoryId?: string,
    @Query('userId') userId?: string,
    @Query('page') page?: string,
    @Query('limit') limit?: string,
    @Query('sort') sort?: 'recent' | 'popular',
  ) {
    const result = await this.communityService.getQuestions({
      categoryId,
      userId,
      page: page ? parseInt(page, 10) : undefined,
      limit: limit ? parseInt(limit, 10) : undefined,
      sort,
    });
    return { success: true, ...result };
  }

  @Get('questions/:id')
  async getQuestion(@Param('id') id: string) {
    const result = await this.communityService.getQuestion(id);
    return result;
  }

  @Post('questions')
  @UseGuards(JwtAuthGuard)
  async createQuestion(
    @Request() req,
    @Body() body: { title: string; content: string; categoryId?: string; tags?: string[] },
  ) {
    const result = await this.communityService.createQuestion(req.user.userId, body);
    return result;
  }

  @Patch('questions/:id')
  @UseGuards(JwtAuthGuard)
  async updateQuestion(
    @Param('id') id: string,
    @Request() req,
    @Body() body: { title?: string; content?: string; categoryId?: string },
  ) {
    const result = await this.communityService.updateQuestion(id, req.user.userId, body);
    return result;
  }

  @Delete('questions/:id')
  @UseGuards(JwtAuthGuard)
  async deleteQuestion(@Param('id') id: string, @Request() req) {
    const result = await this.communityService.deleteQuestion(id, req.user.userId);
    return result;
  }

  @Post('questions/:id/answers')
  @UseGuards(JwtAuthGuard)
  async addAnswer(@Param('id') id: string, @Request() req, @Body() body: { content: string }) {
    const result = await this.communityService.addAnswer(id, req.user.userId, body.content);
    return result;
  }

  @Patch('answers/:id')
  @UseGuards(JwtAuthGuard)
  async updateAnswer(@Param('id') id: string, @Request() req, @Body() body: { content: string }) {
    const result = await this.communityService.updateAnswer(id, req.user.userId, body.content);
    return result;
  }

  @Delete('answers/:id')
  @UseGuards(JwtAuthGuard)
  async deleteAnswer(@Param('id') id: string, @Request() req) {
    const result = await this.communityService.deleteAnswer(id, req.user.userId);
    return result;
  }

  @Post('answers/:id/accept')
  @UseGuards(JwtAuthGuard)
  async acceptAnswer(@Param('id') id: string, @Request() req) {
    const result = await this.communityService.acceptAnswer(id, req.user.userId);
    return result;
  }

  @Post('comments')
  @UseGuards(JwtAuthGuard)
  async addComment(@Request() req, @Body() body: { questionId?: string; answerId?: string; content: string }) {
    const result = await this.communityService.addComment(req.user.userId, body);
    return result;
  }

  @Post('votes')
  @UseGuards(JwtAuthGuard)
  async vote(@Request() req, @Body() body: { questionId?: string; answerId?: string; value: number }) {
    const result = await this.communityService.vote(req.user.userId, body);
    return result;
  }
}
