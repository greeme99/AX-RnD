// RDM(R&D Hub) 설계 승인·변경 승인 시 PLM(4040)과 Event Archive(4050)로 CloudEvent를 전달한다.
import { Injectable, Logger } from '@nestjs/common';
import { randomUUID } from 'node:crypto';

export const RDM_DESIGN_APPROVED = 'com.ax.rdm.design.approved.v1';

export interface RdmDesignApprovedData {
  approvalId: string;
  documentId?: string;
  projectCode?: string;
  title: string;
  companyCode?: string;
  approvedBy: string;
}

@Injectable()
export class RdmRelayService {
  private readonly logger = new Logger(RdmRelayService.name);
  private tokenCache?: { value: string; expiresAt: number };

  async publishDesignApproved(data: RdmDesignApprovedData) {
    const now = new Date().toISOString();
    const event = {
      specversion: '1.0',
      id: randomUUID(),
      source: '/domains/rdm',
      type: RDM_DESIGN_APPROVED,
      time: now,
      datacontenttype: 'application/json',
      subject: data.projectCode ?? data.approvalId,
      data: {
        ...data,
        companyCode: data.companyCode ?? '1000',
        approvedAt: now,
      },
    };

    const plmUrl =
      process.env.PLM_RDM_EVENT_URL ?? 'http://127.0.0.1:4040/api/v1/internal/events/rdm-approved';
    const plm = await this.postJson(plmUrl, event);
    const archive = await this.sendToArchive(event);

    return { eventId: event.id, plm, archive };
  }

  private async postJson(url: string, body: unknown, bearer?: string) {
    try {
      const headers: Record<string, string> = { 'Content-Type': 'application/json' };
      if (bearer) headers.Authorization = `Bearer ${bearer}`;
      const res = await fetch(url, {
        method: 'POST',
        headers,
        body: JSON.stringify(body),
        signal: AbortSignal.timeout(5000),
      });
      const json = await res.json().catch(() => null);
      return { ok: res.ok, status: res.status, body: json };
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      this.logger.warn(`RDM 릴레이 실패 (${url}): ${msg}`);
      return { ok: false, status: 0, error: msg };
    }
  }

  private async sendToArchive(event: { id: string }) {
    const archiveUrl = process.env.ARCHIVE_URL ?? 'http://127.0.0.1:4050/api/v1/internal/events/archive';
    const tokenUrl = process.env.ARCHIVE_TOKEN_URL;
    const clientId = process.env.ARCHIVE_CLIENT_ID;
    const clientSecret = process.env.ARCHIVE_CLIENT_SECRET;
    if (!tokenUrl || !clientId || !clientSecret) {
      return { ok: false, status: 0, skipped: true };
    }
    try {
      const token = await this.getArchiveToken(tokenUrl, clientId, clientSecret);
      return await this.postJson(archiveUrl, event, token);
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      this.logger.warn(`RDM Archive 전달 실패: ${msg}`);
      return { ok: false, status: 0, error: msg };
    }
  }

  private async getArchiveToken(tokenUrl: string, clientId: string, clientSecret: string): Promise<string> {
    const now = Date.now();
    if (this.tokenCache && this.tokenCache.expiresAt > now) return this.tokenCache.value;
    const res = await fetch(tokenUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        grant_type: 'client_credentials',
        client_id: clientId,
        client_secret: clientSecret,
      }),
      signal: AbortSignal.timeout(5000),
    });
    if (!res.ok) throw new Error(`Token HTTP ${res.status}`);
    const body = (await res.json()) as { access_token?: string; expires_in?: number };
    if (!body.access_token) throw new Error('access_token 누락');
    this.tokenCache = {
      value: body.access_token,
      expiresAt: now + Math.max(0, (body.expires_in ?? 60) - 30) * 1000,
    };
    return this.tokenCache.value;
  }
}
