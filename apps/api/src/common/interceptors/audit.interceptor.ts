import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';
import { PrismaService } from '../../prisma/prisma.service';

/** 감사로그를 남길 엔티티 타입과 HTTP 메서드 매핑 */
const AUDIT_ROUTES: Record<string, { entityType: string; action: string }> = {
  'POST:/api/v1/projects':              { entityType: 'Project',        action: 'CREATE' },
  'PATCH:/api/v1/projects':             { entityType: 'Project',        action: 'UPDATE' },
  'POST:/api/v1/documents':             { entityType: 'Document',       action: 'CREATE' },
  'POST:/api/v1/approval-requests':     { entityType: 'ApprovalRequest', action: 'SUBMIT' },
  'POST:/api/v1/approval-requests/approve': { entityType: 'ApprovalRequest', action: 'APPROVE' },
  'POST:/api/v1/approval-requests/reject':  { entityType: 'ApprovalRequest', action: 'REJECT' },
  'POST:/api/v1/approval-requests/resubmit':{ entityType: 'ApprovalRequest', action: 'RESUBMIT' },
  'POST:/api/v1/test-plans':            { entityType: 'TestPlan',       action: 'CREATE' },
  'POST:/api/v1/test-results':          { entityType: 'TestResult',     action: 'CREATE' },
  'POST:/api/v1/changes':               { entityType: 'ChangeRequest',  action: 'CREATE' },
  'POST:/api/v1/changes/approve':       { entityType: 'ChangeRequest',  action: 'APPROVE' },
  'POST:/api/v1/changes/reject':        { entityType: 'ChangeRequest',  action: 'REJECT' },
  'POST:/api/v1/issues':                { entityType: 'Issue',          action: 'CREATE' },
  'PATCH:/api/v1/issues':               { entityType: 'Issue',          action: 'UPDATE' },
};

@Injectable()
export class AuditInterceptor implements NestInterceptor {
  constructor(private prisma: PrismaService) {}

  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const req = context.switchToHttp().getRequest();
    const method: string = req.method;
    const url: string = req.url?.split('?')[0] ?? '';

    // 경로 기반 매핑 (파라미터가 있는 경로 처리)
    const baseKey = this.resolveKey(method, url);
    const auditMeta = AUDIT_ROUTES[baseKey];

    const userId: string = req.user?.id;
    const ip: string = req.ip ?? req.headers['x-forwarded-for'] ?? '';

    return next.handle().pipe(
      tap(async (responseData) => {
        if (!auditMeta || !userId) return;
        const entityId = responseData?.id ?? req.params?.id ?? 'unknown';
        try {
          await this.prisma.auditLog.create({
            data: {
              userId,
              action: auditMeta.action,
              entityType: auditMeta.entityType,
              entityId,
              after: responseData ?? null,
              ipAddress: ip,
            },
          });
        } catch {
          // 감사로그 실패가 메인 응답에 영향주지 않도록 silently ignore
        }
      }),
    );
  }

  private resolveKey(method: string, url: string): string {
    // /api/v1/approval-requests/xxx/approve → /api/v1/approval-requests/approve
    const actionMatch = url.match(/\/api\/v1\/([^/]+)\/[^/]+\/(approve|reject|resubmit|hold|submit)/);
    if (actionMatch) return `${method}:/api/v1/${actionMatch[1]}/${actionMatch[2]}`;

    // /api/v1/projects/xxx → /api/v1/projects
    const baseMatch = url.match(/^(\/api\/v1\/[^/]+)/);
    if (baseMatch) return `${method}:${baseMatch[1]}`;

    return `${method}:${url}`;
  }
}
