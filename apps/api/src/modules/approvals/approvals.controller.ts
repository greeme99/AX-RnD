import { Controller, Get, Post, Param, Body, Query, Request } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { ApprovalsService } from './approvals.service';

@ApiTags('approvals')
@Controller('api/v1/approval-requests')
export class ApprovalsController {
  constructor(private readonly service: ApprovalsService) {}
  @Get() findAll(@Query() q: any) { return this.service.findAll(q); }
  @Post(':id/approve') approve(@Param('id') id: string, @Body() body: any, @Request() req: any) { return this.service.approve(id, body.comment, req.user?.id ?? 'system'); }
  @Post(':id/reject') reject(@Param('id') id: string, @Body() body: any, @Request() req: any) { return this.service.reject(id, body.rejectReason, req.user?.id ?? 'system'); }
}
