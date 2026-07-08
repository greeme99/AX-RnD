import { Controller, Get, Post, Param, Body, Query, Request } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { ChangesService } from './changes.service';
@ApiTags('changes')
@Controller('api/v1/change-requests')
export class ChangesController {
  constructor(private readonly service: ChangesService) {}
  @Get() findAll(@Query() q: any) { return this.service.findAll(q); }
  @Post() create(@Body() dto: any, @Request() req: any) { return this.service.create(dto, req.user?.id ?? 'system'); }
  @Post(':id/review') review(@Param('id') id: string, @Body() dto: any, @Request() req: any) { return this.service.review(id, dto, req.user?.id ?? 'system'); }
}
