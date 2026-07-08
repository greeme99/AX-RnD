import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
@Injectable()
export class ChangesService {
  constructor(private prisma: PrismaService) {}
  async findAll(q: any) {
    const { projectId, status, page = 1, limit = 20 } = q;
    const where: any = { deletedAt: null };
    if (projectId) where.projectId = projectId;
    if (status) where.status = status;
    const [data, total] = await Promise.all([this.prisma.changeRequest.findMany({ where, orderBy: { createdAt: 'desc' }, skip: (page-1)*limit, take: limit }), this.prisma.changeRequest.count({ where })]);
    return { data, meta: { total, page, limit } };
  }
  async create(dto: any, userId: string) { return this.prisma.changeRequest.create({ data: { ...dto, requesterId: userId, createdBy: userId, updatedBy: userId } }); }
  async review(id: string, dto: any, userId: string) {
    const cr = await this.prisma.changeRequest.findUnique({ where: { id } });
    if (!cr) throw new NotFoundException();
    return this.prisma.changeRequest.update({ where: { id }, data: { status: dto.approved ? 'APPROVED' : 'REJECTED', reviewComment: dto.comment, updatedBy: userId } });
  }
}
