import { Controller, Get, Post, Param, Body, Query, Request, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { ApprovalsService } from './approvals.service';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';

@ApiTags('approvals')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('api/v1/approval-requests')
export class ApprovalsController {
  constructor(private readonly service: ApprovalsService) {}

  @Get()
  @ApiOperation({ summary: '승인 요청 목록' })
  findAll(@Query() q: any) { return this.service.findAll(q); }

  @Get(':id')
  @ApiOperation({ summary: '승인 요청 상세' })
  findOne(@Param('id') id: string) { return this.service.findOne(id); }

  @Post()
  @ApiOperation({ summary: '승인 상신 (submit)' })
  submit(@Body() body: { documentId: string; approverId: string; comment?: string }, @Request() req: any) {
    return this.service.submit(body, req.user.id);
  }

  @Post(':id/resubmit')
  @ApiOperation({ summary: '재상신 (반려 후 재요청)' })
  resubmit(@Param('id') id: string, @Body() body: { comment?: string }, @Request() req: any) {
    return this.service.resubmit(id, body, req.user.id);
  }

  @Post(':id/approve')
  @ApiOperation({ summary: '승인' })
  approve(@Param('id') id: string, @Body() body: { comment?: string }, @Request() req: any) {
    return this.service.approve(id, body.comment ?? '', req.user.id);
  }

  @Post(':id/reject')
  @ApiOperation({ summary: '반려' })
  reject(@Param('id') id: string, @Body() body: { rejectReason: string }, @Request() req: any) {
    return this.service.reject(id, body.rejectReason, req.user.id);
  }

  @Post(':id/hold')
  @ApiOperation({ summary: '보류' })
  hold(@Param('id') id: string, @Body() body: { comment?: string }, @Request() req: any) {
    return this.service.hold(id, body.comment ?? '', req.user.id);
  }
}
