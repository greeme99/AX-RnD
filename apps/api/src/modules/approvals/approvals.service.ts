import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class ApprovalsService {
  constructor(private prisma: PrismaService) {}

  async findAll(q: { status?: string; page?: number; limit?: number }) {
    const { status, page = 1, limit = 20 } = q;
    const where: any = {};
    if (status) where.decision = status;
    const [data, total] = await Promise.all([
      this.prisma.approvalRequest.findMany({ where, include: { document: true, requester: { select: { id: true, name: true } }, approver: { select: { id: true, name: true } } }, orderBy: { requestedAt: 'desc' }, skip: (page - 1) * limit, take: limit }),
      this.prisma.approvalRequest.count({ where }),
    ]);
    return { data, meta: { total, page, limit } };
  }

  async approve(id: string, comment: string, userId: string) {
    const req = await this.prisma.approvalRequest.findUnique({ where: { id } });
    if (!req) throw new NotFoundException();
    return this.prisma.approvalRequest.update({ where: { id }, data: { decision: 'APPROVED', comment, decidedAt: new Date() } });
  }

  async reject(id: string, rejectReason: string, userId: string) {
    const req = await this.prisma.approvalRequest.findUnique({ where: { id } });
    if (!req) throw new NotFoundException();
    return this.prisma.approvalRequest.update({ where: { id }, data: { decision: 'REJECTED', rejectReason, decidedAt: new Date() } });
  }
}
