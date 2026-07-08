import { Controller, Get, Post, Patch, Param, Body, Query, Request } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { IssuesService } from './issues.service';
@ApiTags('issues')
@Controller('api/v1/issues')
export class IssuesController {
  constructor(private readonly service: IssuesService) {}
  @Get() findAll(@Query() q: any) { return this.service.findAll(q); }
  @Post() create(@Body() dto: any, @Request() req: any) { return this.service.create(dto, req.user?.id ?? 'system'); }
  @Patch(':id/status') updateStatus(@Param('id') id: string, @Body() body: any, @Request() req: any) { return this.service.updateStatus(id, body.status, req.user?.id ?? 'system'); }
}
