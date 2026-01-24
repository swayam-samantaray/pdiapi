import { Module } from '@nestjs/common';
import { WebController } from './web.controller';
import { PortalService } from './portal.service';
import { OracleModule } from '../database/oracle.module';

@Module({
  imports: [OracleModule], // reuse OracleService
  controllers: [WebController],
  providers: [PortalService],
  exports: [PortalService],

})
export class PortalModule {}
