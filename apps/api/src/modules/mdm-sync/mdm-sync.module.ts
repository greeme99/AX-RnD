// AX-R&D MDM 품목·거래처 이벤트 멱등 수신 및 참조 조회 컨트롤러(MASTER_DATA_STANDARD Phase 3).
import {
  Body,
  Controller,
  Get,
  Headers,
  HttpCode,
  Logger,
  Module,
  Post,
  Query,
  UnauthorizedException,
} from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';

@Controller('api/v1/internal/events')
export class MdmEventsController {
  private readonly logger = new Logger(MdmEventsController.name);
  private readonly expectedSecret = process.env.INTERNAL_EVENT_SECRET?.trim() || '';

  constructor(private readonly prisma: PrismaService) {}

  private verifySecret(provided: string | undefined): void {
    if (this.expectedSecret && provided !== this.expectedSecret) {
      throw new UnauthorizedException('유효하지 않은 X-Internal-Event-Secret 헤더입니다');
    }
  }

  private parseVersion(event: Record<string, unknown>, data: Record<string, unknown>): bigint {
    const raw = data.version ?? data.sourceVersion;
    if (typeof raw === 'number' && Number.isFinite(raw)) return BigInt(Math.trunc(raw));
    if (typeof raw === 'string' && /^\d+$/.test(raw)) return BigInt(raw);
    const t = typeof event.time === 'string' ? Date.parse(event.time) : NaN;
    return Number.isFinite(t) ? BigInt(t) : BigInt(Date.now());
  }

  @Post('mdm-item-upserted')
  @HttpCode(200)
  async itemUpserted(
    @Headers('x-internal-event-secret') secret: string | undefined,
    @Body() event: Record<string, unknown>,
  ) {
    this.verifySecret(secret);
    const eventId = String(event?.id ?? '').trim();
    const eventType = String(event?.type ?? 'com.ax.mdm.item.updated.v1');
    const data = (event?.data ?? {}) as Record<string, unknown>;
    const id = String(data.id ?? data.itemId ?? '').trim();
    const itemCode = String(data.itemCode ?? '').trim();
    const itemName = String(data.itemName ?? '').trim();
    if (!eventId || !id || !itemCode || !itemName) {
      return { status: 'INVALID', reason: 'item payload 필수 필드 누락' };
    }
    const ver = this.parseVersion(event, data);
    const itemType = String(data.itemType ?? 'PRODUCT');
    const baseUom = String(data.baseUom ?? 'EA');
    const revision = String(data.revision ?? 'A');
    const status = String(data.status ?? 'ACTIVE');
    const companyCode = String(data.companyCode ?? 'AX');

    return this.prisma.$transaction(async (tx) => {
      const inserted = await tx.$executeRaw`
        INSERT INTO public.rnd_processed_events (event_id, event_type)
        VALUES (${eventId}::uuid, ${eventType})
        ON CONFLICT (event_id) DO NOTHING
      `;
      if (inserted === 0) return { status: 'DUPLICATE' as const };

      const updated = await tx.$executeRaw`
        INSERT INTO public.mdm_item_references
          (mdm_item_id, item_code, item_name, item_type, base_uom, revision, status, company_code, source_version, updated_at)
        VALUES
          (${id}::uuid, ${itemCode}, ${itemName}, ${itemType}, ${baseUom}, ${revision}, ${status}, ${companyCode}, ${ver}, now())
        ON CONFLICT (item_code) DO UPDATE SET
          mdm_item_id = EXCLUDED.mdm_item_id,
          item_name = EXCLUDED.item_name,
          item_type = EXCLUDED.item_type,
          base_uom = EXCLUDED.base_uom,
          revision = EXCLUDED.revision,
          status = EXCLUDED.status,
          company_code = EXCLUDED.company_code,
          source_version = EXCLUDED.source_version,
          updated_at = now()
        WHERE public.mdm_item_references.source_version <= EXCLUDED.source_version
      `;
      this.logger.log(`MDM item synced: ${itemCode} (updated=${updated})`);
      return { status: updated > 0 ? ('APPLIED' as const) : ('NOOP_STALE' as const), itemCode };
    });
  }

  @Post('mdm-item-deactivated')
  @HttpCode(200)
  async itemDeactivated(
    @Headers('x-internal-event-secret') secret: string | undefined,
    @Body() event: Record<string, unknown>,
  ) {
    this.verifySecret(secret);
    const eventId = String(event?.id ?? '').trim();
    const eventType = String(event?.type ?? 'com.ax.mdm.item.deactivated.v1');
    const data = (event?.data ?? {}) as Record<string, unknown>;
    const itemCode = String(data.itemCode ?? '').trim();
    if (!eventId || !itemCode) {
      return { status: 'INVALID', reason: 'item deactivated payload 필수 필드 누락' };
    }
    const ver = this.parseVersion(event, data);
    const status = String(data.status ?? 'INACTIVE');

    return this.prisma.$transaction(async (tx) => {
      const inserted = await tx.$executeRaw`
        INSERT INTO public.rnd_processed_events (event_id, event_type)
        VALUES (${eventId}::uuid, ${eventType})
        ON CONFLICT (event_id) DO NOTHING
      `;
      if (inserted === 0) return { status: 'DUPLICATE' as const };

      const updated = await tx.$executeRaw`
        UPDATE public.mdm_item_references
        SET status = ${status}, source_version = ${ver}, updated_at = now()
        WHERE item_code = ${itemCode} AND source_version <= ${ver}
      `;
      return { status: updated > 0 ? ('APPLIED' as const) : ('NOOP_STALE' as const), itemCode };
    });
  }

  @Post('mdm-partner-upserted')
  @HttpCode(200)
  async partnerUpserted(
    @Headers('x-internal-event-secret') secret: string | undefined,
    @Body() event: Record<string, unknown>,
  ) {
    this.verifySecret(secret);
    const eventId = String(event?.id ?? '').trim();
    const eventType = String(event?.type ?? 'com.ax.mdm.partner.updated.v1');
    const data = (event?.data ?? {}) as Record<string, unknown>;
    const id = String(data.id ?? data.partnerId ?? '').trim();
    const partnerCode = String(data.partnerCode ?? '').trim();
    const partnerName = String(data.partnerName ?? '').trim();
    if (!eventId || !id || !partnerCode || !partnerName) {
      return { status: 'INVALID', reason: 'partner payload 필수 필드 누락' };
    }
    const ver = this.parseVersion(event, data);
    const rolesJson = JSON.stringify(Array.isArray(data.roles) ? data.roles : []);
    const status = String(data.status ?? 'ACTIVE');
    const companyCode = String(data.companyCode ?? 'AX');

    return this.prisma.$transaction(async (tx) => {
      const inserted = await tx.$executeRaw`
        INSERT INTO public.rnd_processed_events (event_id, event_type)
        VALUES (${eventId}::uuid, ${eventType})
        ON CONFLICT (event_id) DO NOTHING
      `;
      if (inserted === 0) return { status: 'DUPLICATE' as const };

      const updated = await tx.$executeRaw`
        INSERT INTO public.mdm_partner_references
          (mdm_partner_id, partner_code, partner_name, roles, status, company_code, source_version, updated_at)
        VALUES
          (${id}::uuid, ${partnerCode}, ${partnerName}, ${rolesJson}::jsonb, ${status}, ${companyCode}, ${ver}, now())
        ON CONFLICT (partner_code) DO UPDATE SET
          mdm_partner_id = EXCLUDED.mdm_partner_id,
          partner_name = EXCLUDED.partner_name,
          roles = EXCLUDED.roles,
          status = EXCLUDED.status,
          company_code = EXCLUDED.company_code,
          source_version = EXCLUDED.source_version,
          updated_at = now()
        WHERE public.mdm_partner_references.source_version <= EXCLUDED.source_version
      `;
      this.logger.log(`MDM partner synced: ${partnerCode} (updated=${updated})`);
      return { status: updated > 0 ? ('APPLIED' as const) : ('NOOP_STALE' as const), partnerCode };
    });
  }
}

@Controller('api/v1/mdm-references')
export class MdmReferencesController {
  constructor(private readonly prisma: PrismaService) {}

  @Get('items')
  async listItems(@Query('companyCode') companyCode = 'AX') {
    const items = await this.prisma.$queryRaw`
      SELECT mdm_item_id, item_code, item_name, item_type, base_uom, revision, status, company_code, updated_at
      FROM public.mdm_item_references
      WHERE company_code = ${companyCode}
      ORDER BY item_code ASC
    `;
    return { items };
  }

  @Get('partners')
  async listPartners(@Query('companyCode') companyCode = 'AX') {
    const partners = await this.prisma.$queryRaw`
      SELECT mdm_partner_id, partner_code, partner_name, roles, status, company_code, updated_at
      FROM public.mdm_partner_references
      WHERE company_code = ${companyCode}
      ORDER BY partner_code ASC
    `;
    return { items: partners };
  }
}

@Module({
  controllers: [MdmEventsController, MdmReferencesController],
})
export class MdmSyncModule {}
