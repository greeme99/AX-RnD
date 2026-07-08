import { Controller, Get, Post, Patch, Param, Body, Query, Request } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { ProjectsService } from './projects.service';
import { CreateProjectDto, UpdateProjectDto, CreateStageDto } from './projects.dto';

@ApiTags('projects')
@Controller('api/v1/projects')
export class ProjectsController {
  constructor(private readonly service: ProjectsService) {}

  @Get()
  @ApiOperation({ summary: '과제 목록 조회' })
  findAll(@Query() query: { page?: number; limit?: number; status?: string; dept?: string }) {
    return this.service.findAll(query);
  }

  @Get(':id')
  @ApiOperation({ summary: '과제 상세 조회' })
  findOne(@Param('id') id: string) {
    return this.service.findOne(id);
  }

  @Post()
  @ApiOperation({ summary: '과제 등록' })
  create(@Body() dto: CreateProjectDto, @Request() req: any) {
    const userId = req.user?.id ?? 'system';
    return this.service.create(dto, userId);
  }

  @Patch(':id')
  @ApiOperation({ summary: '과제 수정' })
  update(@Param('id') id: string, @Body() dto: UpdateProjectDto, @Request() req: any) {
    const userId = req.user?.id ?? 'system';
    return this.service.update(id, dto, userId);
  }

  @Post(':id/stages')
  @ApiOperation({ summary: '단계 추가' })
  addStage(@Param('id') projectId: string, @Body() dto: CreateStageDto, @Request() req: any) {
    const userId = req.user?.id ?? 'system';
    return this.service.addStage(projectId, dto, userId);
  }
}
