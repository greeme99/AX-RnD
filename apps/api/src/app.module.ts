import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaModule } from './prisma/prisma.module';
import { AuthModule } from './modules/auth/auth.module';
import { ProjectsModule } from './modules/projects/projects.module';
import { DocumentsModule } from './modules/documents/documents.module';
import { ApprovalsModule } from './modules/approvals/approvals.module';
import { TestsModule } from './modules/tests/tests.module';
import { ChangesModule } from './modules/changes/changes.module';
import { IssuesModule } from './modules/issues/issues.module';
import { DashboardModule } from './modules/dashboard/dashboard.module';
import { FilesModule } from './modules/files/files.module';
import { MdmSyncModule } from './modules/mdm-sync/mdm-sync.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    PrismaModule,
    AuthModule,
    ProjectsModule,
    DocumentsModule,
    ApprovalsModule,
    TestsModule,
    ChangesModule,
    IssuesModule,
    DashboardModule,
    FilesModule,
    MdmSyncModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
