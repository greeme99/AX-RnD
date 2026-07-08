import { Controller, Get, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { DashboardService } from './dashboard.service';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';

@ApiTags('dashboard')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('api/v1/dashboard')
export class DashboardController {
  constructor(private readonly service: DashboardService) {}

  @Get()
  @ApiOperation({ summary: '통합 대시보드 KPI 집계' })
  getKpi() { return this.service.getKpi(); }

  @Get('project-status')
  @ApiOperation({ summary: '과제 상태별 집계' })
  getProjectStatus() { return this.service.getProjectStatus(); }
}
