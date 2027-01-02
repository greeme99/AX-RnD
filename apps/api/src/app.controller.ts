// AX-R&D 루트 헬스체크(/api/v1/health) 및 Playbook 진도 저장(/api/v1/playbook-progress) 컨트롤러.
import { Body, Controller, Get, Patch, Put } from '@nestjs/common';
import { AppService } from './app.service';
import { PrismaService } from './prisma/prisma.service';

@Controller()
export class AppController {
  constructor(
    private readonly appService: AppService,
    private readonly prisma: PrismaService,
  ) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  @Get('api/v1/health')
  async getHealth() {
    await this.prisma.$queryRawUnsafe('SELECT 1');
    return { status: 'ok', service: 'ax-rnd-api' };
  }

  private tableEnsured = false;

  private async ensureProgressTable() {
    if (this.tableEnsured) return;
    await this.prisma.$executeRawUnsafe(`
      CREATE TABLE IF NOT EXISTS rnd_playbook_progress (
        actor_key TEXT PRIMARY KEY,
        cases_json JSONB NOT NULL DEFAULT '{}'::jsonb,
        updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
      )
    `);
    this.tableEnsured = true;
  }

  @Get('api/v1/playbook-progress')
  async getPlaybookProgress() {
    await this.ensureProgressTable();
    const rows = await this.prisma.$queryRawUnsafe<Array<{ cases_json: Record<string, number[]> }>>(
      `SELECT cases_json FROM rnd_playbook_progress WHERE actor_key = 'default'`,
    );
    return { progress: rows[0]?.cases_json ?? {} };
  }

  @Put('api/v1/playbook-progress')
  @Patch('api/v1/playbook-progress')
  async savePlaybookProgress(@Body() body: { cases?: Record<string, number[]> }) {
    await this.ensureProgressTable();
    const currentRows = await this.prisma.$queryRawUnsafe<Array<{ cases_json: Record<string, number[]> }>>(
      `SELECT cases_json FROM rnd_playbook_progress WHERE actor_key = 'default'`,
    );
    const merged = { ...(currentRows[0]?.cases_json ?? {}), ...(body?.cases ?? {}) };
    await this.prisma.$executeRawUnsafe(
      `INSERT INTO rnd_playbook_progress (actor_key, cases_json, updated_at)
       VALUES ('default', $1::jsonb, NOW())
       ON CONFLICT (actor_key) DO UPDATE SET cases_json = EXCLUDED.cases_json, updated_at = NOW()`,
      JSON.stringify(merged),
    );
    return { progress: merged };
  }
}
