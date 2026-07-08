import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
@Injectable()
export class IssuesService {
  constructor(private prisma: PrismaService) {}
  async findAll(q: any) {
    const { projectId, status, page = 1, limit = 50 } = q;
    const where: any = { deletedAt: null };
    if (projectId) where.projectId = projectId;
    if (status) where.status = status;
    const [data, total] = await Promise.all([this.prisma.issue.findMany({ where, include: { owner: { select: { id: true, name: true } } }, orderBy: { createdAt: 'desc' }, skip: (page-1)*limit, take: limit }), this.prisma.issue.count({ where })]);
    return { data, meta: { total, page, limit } };
  }
  async create(dto: any, userId: string) { return this.prisma.issue.create({ data: { ...dto, dueDate: dto.dueDate ? new Date(dto.dueDate) : null, createdBy: userId, updatedBy: userId } }); }
  async updateStatus(id: string, status: string, userId: string) {
    const issue = await this.prisma.issue.findUnique({ where: { id } });
    if (!issue) throw new NotFoundException();
    return this.prisma.issue.update({ where: { id }, data: { status: status as any, updatedBy: userId } });
  }
}
