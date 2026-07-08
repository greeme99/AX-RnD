import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class DashboardService {
  constructor(private prisma: PrismaService) {}

  async getKpi() {
    const now = new Date();
    const [
      totalProjects,
      inProgressProjects,
      delayedProjects,
      pendingApprovals,
      plannedTests,
      openIssues,
      criticalIssues,
      requestedChanges,
      recentAuditLogs,
    ] = await Promise.all([
      this.prisma.project.count({ where: { deletedAt: null } }),
      this.prisma.project.count({ where: { status: 'IN_PROGRESS', deletedAt: null } }),
      this.prisma.project.count({ where: { status: 'DELAYED', deletedAt: null } }),
      this.prisma.approvalRequest.count({ where: { decision: 'PENDING' } }),
      this.prisma.testPlan.count({ where: { status: 'PLANNED', deletedAt: null } }),
      this.prisma.issue.count({ where: { status: { in: ['OPEN', 'IN_PROGRESS', 'REOPENED'] }, deletedAt: null } }),
      this.prisma.issue.count({ where: { severity: 'CRITICAL', status: { in: ['OPEN', 'IN_PROGRESS'] }, deletedAt: null } }),
      this.prisma.changeRequest.count({ where: { status: { in: ['REQUESTED', 'REVIEWING'] }, deletedAt: null } }),
      this.prisma.auditLog.findMany({
        take: 10,
        orderBy: { createdAt: 'desc' },
        include: { user: { select: { name: true, role: true } } },
      }),
    ]);

    // 최근 7일 과제별 활동 집계
    const sevenDaysAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
    const recentActivity = await this.prisma.auditLog.groupBy({
      by: ['entityType'],
      where: { createdAt: { gte: sevenDaysAgo } },
      _count: { _all: true },
    });

    return {
      kpi: {
        totalProjects,
        inProgressProjects,
        delayedProjects,
        pendingApprovals,
        plannedTests,
        openIssues,
        criticalIssues,
        requestedChanges,
      },
      recentActivity: recentActivity.map((a) => ({
        entityType: a.entityType,
        count: a._count._all,
      })),
      recentAuditLogs: recentAuditLogs.map((log) => ({
        id: log.id,
        action: log.action,
        entityType: log.entityType,
        entityId: log.entityId,
        userName: (log.user as any)?.name ?? '시스템',
        createdAt: log.createdAt,
      })),
    };
  }

  async getProjectStatus() {
    const statusGroups = await this.prisma.project.groupBy({
      by: ['status'],
      where: { deletedAt: null },
      _count: { _all: true },
    });
    return statusGroups.map((g) => ({ status: g.status, count: g._count._all }));
  }
}
