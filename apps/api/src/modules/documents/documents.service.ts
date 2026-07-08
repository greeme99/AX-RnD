import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { IsString, IsOptional, IsBoolean } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { DocumentStatus } from '@prisma/client';

export class CreateDocumentDto {
  @ApiProperty() @IsString() projectId: string;
  @ApiProperty() @IsString() docType: string;
  @ApiProperty() @IsString() title: string;
  @ApiPropertyOptional() @IsOptional() @IsString() version?: string;
}

export class CreateApprovalRequestDto {
  @ApiProperty() @IsString() approverId: string;
  @ApiPropertyOptional() @IsOptional() @IsString() comment?: string;
}

@Injectable()
export class DocumentsService {
  constructor(private prisma: PrismaService) {}

  async findAll(query: { projectId?: string; status?: string; page?: number; limit?: number }) {
    const { projectId, status, page = 1, limit = 20 } = query;
    const where: any = { deletedAt: null };
    if (projectId) where.projectId = projectId;
    if (status) where.status = status;
    const [data, total] = await Promise.all([
      this.prisma.document.findMany({ where, orderBy: { createdAt: 'desc' }, skip: (page - 1) * limit, take: limit }),
      this.prisma.document.count({ where }),
    ]);
    return { data, meta: { total, page, limit } };
  }

  async findOne(id: string) {
    const doc = await this.prisma.document.findFirst({ where: { id, deletedAt: null }, include: { approvalRequests: { orderBy: { requestedAt: 'desc' } } } });
    if (!doc) throw new NotFoundException(`Document ${id} not found`);
    return doc;
  }

  async create(dto: CreateDocumentDto, userId: string) {
    return this.prisma.document.create({ data: { ...dto, version: dto.version ?? 'v1.0', createdBy: userId, updatedBy: userId } });
  }

  async requestApproval(documentId: string, dto: CreateApprovalRequestDto, requesterId: string) {
    await this.findOne(documentId);
    const [approval] = await Promise.all([
      this.prisma.approvalRequest.create({ data: { documentId, requesterId, approverId: dto.approverId, comment: dto.comment } }),
      this.prisma.document.update({ where: { id: documentId }, data: { status: 'REQUESTED', updatedBy: requesterId } }),
    ]);
    return approval;
  }
}
