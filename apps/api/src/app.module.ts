import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { PrismaModule } from './prisma/prisma.module';
import { ProjectsModule } from './modules/projects/projects.module';
import { DocumentsModule } from './modules/documents/documents.module';
import { ApprovalsModule } from './modules/approvals/approvals.module';
import { TestsModule } from './modules/tests/tests.module';
import { ChangesModule } from './modules/changes/changes.module';
import { IssuesModule } from './modules/issues/issues.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    PrismaModule,
    ProjectsModule,
    DocumentsModule,
    ApprovalsModule,
    TestsModule,
    ChangesModule,
    IssuesModule,
  ],
})
export class AppModule {}
