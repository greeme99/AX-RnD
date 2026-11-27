import { Injectable, NotFoundException, BadRequestException, Optional } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { RdmRelayService } from '../../common/rdm-relay.service';
import { ApprovalDecision, DocumentStatus } from '@prisma/client';

@Injectable()
export class ApprovalsService {
  constructor(
    private prisma: PrismaService,
    @Optional() private rdmRelay?: RdmRelayService,
  ) {}

  async findAll(q: { status?: string; page?: number; limit?: number; projectId?: string }) {
    const { status, page = 1, limit = 20, projectId } = q;
    const where: any = {};
    if (status) where.decision = status;
    if (projectId) where.document = { projectId };

    const [data, total] = await Promise.all([
      this.prisma.approvalRequest.findMany({
        where,
        include: {
          document: { select: { id: true, title: true, docType: true, projectId: true } },
          requester: { select: { id: true, name: true, deptCode: true } },
          approver:  { select: { id: true, name: true, deptCode: true } },
        },
        orderBy: { requestedAt: 'desc' },
        skip: (page - 1) * limit,
        take: +limit,
      }),
      this.prisma.approvalRequest.count({ where }),
    ]);
    return { data, meta: { total, page: +page, limit: +limit } };
  }

  async findOne(id: string) {
    const req = await this.prisma.approvalRequest.findUnique({
      where: { id },
      include: {
        document: true,
        requester: { select: { id: true, name: true, email: true, deptCode: true } },
        approver:  { select: { id: true, name: true, email: true, deptCode: true } },
      },
    });
    if (!req) throw new NotFoundException('승인 요청을 찾을 수 없습니다.');
    return req;
  }

  /** 승인 상신 — Document에서 approverId를 받아 ApprovalRequest 생성 */
  async submit(dto: { documentId: string; approverId: string; comment?: string }, requesterId: string) {
    const doc = await this.prisma.document.findUnique({ where: { id: dto.documentId } });
    if (!doc) throw new NotFoundException('문서를 찾을 수 없습니다.');

    // 이미 PENDING/IN_REVIEW 상태인 요청이 있으면 거부
    const existing = await this.prisma.approvalRequest.findFirst({
      where: { documentId: dto.documentId, decision: { in: ['PENDING', 'ON_HOLD'] } },
    });
    if (existing) throw new BadRequestException('이미 진행 중인 승인 요청이 있습니다.');

    const [approvalReq] = await this.prisma.$transaction([
      this.prisma.approvalRequest.create({
        data: {
          documentId: dto.documentId,
          requesterId,
          approverId: dto.approverId,
          decision: ApprovalDecision.PENDING,
          comment: dto.comment,
        },
      }),
      this.prisma.document.update({
        where: { id: dto.documentId },
        data: { status: DocumentStatus.REQUESTED },
      }),
    ]);
    return approvalReq;
  }

  /** 재상신 — REJECTED 상태인 요청을 PENDING으로 리셋 */
  async resubmit(id: string, dto: { comment?: string }, requesterId: string) {
    const req = await this.prisma.approvalRequest.findUnique({ where: { id } });
    if (!req) throw new NotFoundException('승인 요청을 찾을 수 없습니다.');
    if (req.decision !== ApprovalDecision.REJECTED) {
      throw new BadRequestException('반려된 요청만 재상신할 수 있습니다.');
    }
    if (req.requesterId !== requesterId) {
      throw new BadRequestException('본인의 요청만 재상신할 수 있습니다.');
    }

    const [updated] = await this.prisma.$transaction([
      this.prisma.approvalRequest.update({
        where: { id },
        data: {
          decision: ApprovalDecision.PENDING,
          comment: dto.comment ?? req.comment,
          rejectReason: null,
          decidedAt: null,
          requestedAt: new Date(),
        },
      }),
      this.prisma.document.update({
        where: { id: req.documentId },
        data: { status: DocumentStatus.REQUESTED },
      }),
    ]);
    return updated;
  }

  /** 승인 처리 */
  async approve(id: string, comment: string, approverId: string) {
    const req = await this.prisma.approvalRequest.findUnique({ where: { id } });
    if (!req) throw new NotFoundException('승인 요청을 찾을 수 없습니다.');
    if (req.decision !== ApprovalDecision.PENDING) {
      throw new BadRequestException('대기 중인 요청만 승인할 수 있습니다.');
    }

    const [updated] = await this.prisma.$transaction([
      this.prisma.approvalRequest.update({
        where: { id },
        data: { decision: ApprovalDecision.APPROVED, comment, decidedAt: new Date() },
      }),
      this.prisma.document.update({
        where: { id: req.documentId },
        data: { status: DocumentStatus.APPROVED },
      }),
    ]);

    if (this.rdmRelay) {
      const doc = await this.prisma.document.findUnique({ where: { id: req.documentId } });
      await this.rdmRelay.publishDesignApproved({
        approvalId: updated.id,
        documentId: req.documentId,
        projectCode: `RDM-${req.documentId.slice(0, 8).toUpperCase()}`,
        title: doc?.title ?? `R&D 승인문서 ${req.documentId}`,
        approvedBy: approverId,
      });
    }

    return updated;
  }

  /** 반려 처리 */
  async reject(id: string, rejectReason: string, approverId: string) {
    const req = await this.prisma.approvalRequest.findUnique({ where: { id } });
    if (!req) throw new NotFoundException('승인 요청을 찾을 수 없습니다.');
    if (req.decision !== ApprovalDecision.PENDING) {
      throw new BadRequestException('대기 중인 요청만 반려할 수 있습니다.');
    }

    const [updated] = await this.prisma.$transaction([
      this.prisma.approvalRequest.update({
        where: { id },
        data: { decision: ApprovalDecision.REJECTED, rejectReason, decidedAt: new Date() },
      }),
      this.prisma.document.update({
        where: { id: req.documentId },
        data: { status: DocumentStatus.REJECTED },
      }),
    ]);
    return updated;
  }

  /** 보류 처리 */
  async hold(id: string, comment: string, approverId: string) {
    const req = await this.prisma.approvalRequest.findUnique({ where: { id } });
    if (!req) throw new NotFoundException();
    return this.prisma.approvalRequest.update({
      where: { id },
      data: { decision: ApprovalDecision.ON_HOLD, comment },
    });
  }
}
