import { Controller, Get, Post, Body, Query, Request } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { TestsService } from './tests.service';
@ApiTags('tests')
@Controller('api/v1')
export class TestsController {
  constructor(private readonly service: TestsService) {}
  @Get('test-plans') findPlans(@Query() q: any) { return this.service.findPlans(q); }
  @Post('test-plans') createPlan(@Body() dto: any, @Request() req: any) { return this.service.createPlan(dto, req.user?.id ?? 'system'); }
  @Post('test-results') createResult(@Body() dto: any, @Request() req: any) { return this.service.createResult(dto, req.user?.id ?? 'system'); }
}
