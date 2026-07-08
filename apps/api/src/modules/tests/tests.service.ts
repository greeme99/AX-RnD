import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class TestsService {
  constructor(private prisma: PrismaService) {}
  async findPlans(q: any) {
    const { projectId, page = 1, limit = 20 } = q;
    const where: any = { deletedAt: null };
    if (projectId) where.projectId = projectId;
    const [data, total] = await Promise.all([this.prisma.testPlan.findMany({ where, orderBy: { createdAt: 'desc' }, skip: (page-1)*limit, take: limit }), this.prisma.testPlan.count({ where })]);
    return { data, meta: { total, page, limit } };
  }
  async createPlan(dto: any, userId: string) { return this.prisma.testPlan.create({ data: { ...dto, plannedDate: dto.plannedDate ? new Date(dto.plannedDate) : null, createdBy: userId, updatedBy: userId } }); }
  async createResult(dto: any, userId: string) { return this.prisma.testResult.create({ data: { ...dto, testerId: userId, testedAt: new Date() } }); }
}
