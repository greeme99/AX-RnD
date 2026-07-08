import { Controller, Get, Post, Param, Body, Query, Request } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { DocumentsService, CreateDocumentDto, CreateApprovalRequestDto } from './documents.service';

@ApiTags('documents')
@Controller('api/v1/documents')
export class DocumentsController {
  constructor(private readonly service: DocumentsService) {}

  @Get()
  @ApiOperation({ summary: '문서 목록 조회' })
  findAll(@Query() q: { projectId?: string; status?: string; page?: number; limit?: number }) {
    return this.service.findAll(q);
  }

  @Get(':id')
  @ApiOperation({ summary: '문서 상세 조회' })
  findOne(@Param('id') id: string) { return this.service.findOne(id); }

  @Post()
  @ApiOperation({ summary: '문서 등록' })
  create(@Body() dto: CreateDocumentDto, @Request() req: any) {
    return this.service.create(dto, req.user?.id ?? 'system');
  }

  @Post(':id/approval-requests')
  @ApiOperation({ summary: '승인 상신' })
  requestApproval(@Param('id') id: string, @Body() dto: CreateApprovalRequestDto, @Request() req: any) {
    return this.service.requestApproval(id, dto, req.user?.id ?? 'system');
  }
}
