import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class CommunityService {
  constructor(private prisma: PrismaService) {}

  async getCategories() {
    const categories = await this.prisma.forumCategory.findMany({
      include: {
        _count: { select: { questions: true } },
      },
      orderBy: { name: 'asc' },
    });
    return { data: categories };
  }

  async getQuestions(params: {
    categoryId?: string;
    userId?: string;
    page?: number;
    limit?: number;
    sort?: 'recent' | 'popular';
  }) {
    const { categoryId, userId, page = 1, limit = 20, sort = 'recent' } = params;

    const where: any = {};
    if (categoryId) where.categoryId = categoryId;
    if (userId) where.userId = userId;

    const orderBy: any = sort === 'popular' ? { viewCount: 'desc' } : { createdAt: 'desc' };

    const [questions, total] = await Promise.all([
      this.prisma.forumQuestion.findMany({
        where,
        include: {
          user: { select: { id: true, name: true } },
          category: true,
          _count: { select: { answers: true, votes: true } },
          votes: true,
        },
        orderBy,
        skip: (page - 1) * limit,
        take: limit,
      }),
      this.prisma.forumQuestion.count({ where }),
    ]);

    return {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
      data: questions,
    };
  }

  async getQuestion(id: string) {
    const question = await this.prisma.forumQuestion.findUnique({
      where: { id },
      include: {
        user: { select: { id: true, name: true } },
        category: true,
        answers: {
          include: {
            user: { select: { id: true, name: true } },
            _count: { select: { votes: true, comments: true } },
            votes: true,
          },
          orderBy: { createdAt: 'asc' },
        },
        comments: {
          include: {
            user: { select: { id: true, name: true } },
          },
          orderBy: { createdAt: 'asc' },
        },
        questionTags: { include: { tag: true } },
        _count: { select: { answers: true, votes: true } },
      },
    });

    if (!question) {
      throw new NotFoundException('Question not found');
    }

    await this.prisma.forumQuestion.update({
      where: { id },
      data: { viewCount: { increment: 1 } },
    });

    return { data: question };
  }

  async createQuestion(userId: string, data: { title: string; content: string; categoryId?: string; tags?: string[] }) {
    const { tags, ...rest } = data;

    const question = await this.prisma.forumQuestion.create({
      data: {
        ...rest,
        userId,
        questionTags: tags?.length ? {
          create: tags.map((name) => ({
            tag: {
              connectOrCreate: {
                where: { name },
                create: { name },
              },
            },
          })),
        } : undefined,
      },
      include: {
        user: { select: { id: true, name: true } },
        category: true,
        questionTags: { include: { tag: true } },
      },
    });

    return { success: true, data: question };
  }

  async updateQuestion(id: string, userId: string, data: { title?: string; content?: string; categoryId?: string }) {
    const question = await this.prisma.forumQuestion.findUnique({ where: { id } });

    if (!question) {
      throw new NotFoundException('Question not found');
    }

    if (question.userId !== userId) {
      throw new ForbiddenException('Not authorized');
    }

    const updated = await this.prisma.forumQuestion.update({
      where: { id },
      data,
      include: {
        user: { select: { id: true, name: true } },
        category: true,
      },
    });

    return { success: true, data: updated };
  }

  async deleteQuestion(id: string, userId: string) {
    const question = await this.prisma.forumQuestion.findUnique({ where: { id } });

    if (!question) {
      throw new NotFoundException('Question not found');
    }

    if (question.userId !== userId) {
      throw new ForbiddenException('Not authorized');
    }

    await this.prisma.forumQuestion.delete({ where: { id } });

    return { success: true, message: 'Question deleted' };
  }

  async addAnswer(questionId: string, userId: string, content: string) {
    const question = await this.prisma.forumQuestion.findUnique({ where: { id: questionId } });

    if (!question) {
      throw new NotFoundException('Question not found');
    }

    const answer = await this.prisma.forumAnswer.create({
      data: { questionId, userId, content },
      include: {
        user: { select: { id: true, name: true } },
      },
    });

    return { success: true, data: answer };
  }

  async updateAnswer(id: string, userId: string, content: string) {
    const answer = await this.prisma.forumAnswer.findUnique({ where: { id } });

    if (!answer) {
      throw new NotFoundException('Answer not found');
    }

    if (answer.userId !== userId) {
      throw new ForbiddenException('Not authorized');
    }

    const updated = await this.prisma.forumAnswer.update({
      where: { id },
      data: { content },
      include: {
        user: { select: { id: true, name: true } },
      },
    });

    return { success: true, data: updated };
  }

  async deleteAnswer(id: string, userId: string) {
    const answer = await this.prisma.forumAnswer.findUnique({ where: { id } });

    if (!answer) {
      throw new NotFoundException('Answer not found');
    }

    if (answer.userId !== userId) {
      throw new ForbiddenException('Not authorized');
    }

    await this.prisma.forumAnswer.delete({ where: { id } });

    return { success: true, message: 'Answer deleted' };
  }

  async acceptAnswer(answerId: string, userId: string) {
    const answer = await this.prisma.forumAnswer.findUnique({
      where: { id: answerId },
      include: { question: true },
    });

    if (!answer) {
      throw new NotFoundException('Answer not found');
    }

    if (answer.question.userId !== userId) {
      throw new ForbiddenException('Only question author can accept answers');
    }

    await this.prisma.forumAnswer.updateMany({
      where: { questionId: answer.questionId },
      data: { isAccepted: false },
    });

    const updated = await this.prisma.forumAnswer.update({
      where: { id: answerId },
      data: { isAccepted: true },
    });

    return { success: true, data: updated };
  }

  async addComment(userId: string, data: { questionId?: string; answerId?: string; content: string }) {
    const comment = await this.prisma.comment.create({
      data: {
        userId,
        questionId: data.questionId || null,
        answerId: data.answerId || null,
        content: data.content,
      },
      include: {
        user: { select: { id: true, name: true } },
      },
    });

    return { success: true, data: comment };
  }

  async vote(userId: string, data: { questionId?: string; answerId?: string; value: number }) {
    if (!data.questionId && !data.answerId) {
      throw new ForbiddenException('Must specify questionId or answerId');
    }

    const where: any = {};
    if (data.questionId) {
      where.questionId = data.questionId;
      where.userId = userId;
    } else {
      where.answerId = data.answerId;
      where.userId = userId;
    }

    const existingVote = await this.prisma.vote.findFirst({ where });

    if (existingVote) {
      if (existingVote.value === data.value) {
        await this.prisma.vote.delete({ where: { id: existingVote.id } });
        return { success: true, message: 'Vote removed' };
      } else {
        const updated = await this.prisma.vote.update({
          where: { id: existingVote.id },
          data: { value: data.value },
        });
        return { success: true, data: updated };
      }
    }

    const vote = await this.prisma.vote.create({
      data: {
        userId,
        questionId: data.questionId || null,
        answerId: data.answerId || null,
        value: data.value,
      },
    });

    return { success: true, data: vote };
  }
}
