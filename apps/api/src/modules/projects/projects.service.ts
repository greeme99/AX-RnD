import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { CreateProjectDto, UpdateProjectDto, CreateStageDto } from './projects.dto';

@Injectable()
export class ProjectsService {
  constructor(private prisma: PrismaService) {}

  async findAll(query: { page?: number; limit?: number; status?: string; dept?: string }) {
    const { page = 1, limit = 20, status, dept } = query;
    const where: any = { deletedAt: null };
    if (status) where.status = status;
    if (dept) where.deptCode = dept;

    const [data, total] = await Promise.all([
      this.prisma.project.findMany({
        where,
        include: { owner: { select: { id: true, name: true } }, stages: true },
        orderBy: { createdAt: 'desc' },
        skip: (page - 1) * limit,
        take: limit,
      }),
      this.prisma.project.count({ where }),
    ]);

    return { data, meta: { total, page, limit, totalPages: Math.ceil(total / limit) } };
  }

  async findOne(id: string) {
    const project = await this.prisma.project.findFirst({
      where: { id, deletedAt: null },
      include: {
        owner: { select: { id: true, name: true, deptCode: true } },
        stages: { orderBy: { stageOrder: 'asc' } },
        documents: { where: { deletedAt: null }, orderBy: { createdAt: 'desc' } },
        testPlans: { where: { deletedAt: null }, orderBy: { createdAt: 'desc' } },
        changeRequests: { where: { deletedAt: null }, orderBy: { createdAt: 'desc' } },
        issues: { where: { deletedAt: null }, orderBy: { createdAt: 'desc' } },
      },
    });
    if (!project) throw new NotFoundException(`Project ${id} not found`);
    return project;
  }

  async create(dto: CreateProjectDto, userId: string) {
    const count = await this.prisma.project.count();
    const projectCode = `PRJ-${String(count + 1).padStart(3, '0')}`;
    return this.prisma.project.create({
      data: {
        ...dto,
        projectCode,
        startDate: dto.startDate ? new Date(dto.startDate) : null,
        endDate: dto.endDate ? new Date(dto.endDate) : null,
        createdBy: userId,
        updatedBy: userId,
      },
      include: { owner: { select: { id: true, name: true } } },
    });
  }

  async update(id: string, dto: UpdateProjectDto, userId: string) {
    await this.findOne(id);
    return this.prisma.project.update({
      where: { id },
      data: { ...dto, updatedBy: userId },
    });
  }

  async addStage(projectId: string, dto: CreateStageDto, userId: string) {
    await this.findOne(projectId);
    const count = await this.prisma.projectStage.count({ where: { projectId } });
    return this.prisma.projectStage.create({
      data: {
        ...dto,
        projectId,
        stageOrder: count + 1,
        startDate: dto.startDate ? new Date(dto.startDate) : null,
        endDate: dto.endDate ? new Date(dto.endDate) : null,
      },
    });
  }
}
