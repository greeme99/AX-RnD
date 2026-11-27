import { Module } from '@nestjs/common';
import { RdmRelayService } from '../../common/rdm-relay.service';
import { ApprovalsController } from './approvals.controller';
import { ApprovalsService } from './approvals.service';
@Module({ controllers: [ApprovalsController], providers: [ApprovalsService, RdmRelayService] })
export class ApprovalsModule {}
