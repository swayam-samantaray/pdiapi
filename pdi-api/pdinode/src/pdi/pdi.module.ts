import { Module } from '@nestjs/common';
import { PdiController } from './pdi.controller';
import { PdiService } from './pdi.service';
import { OracleService } from 'src/database/oracle.service';

@Module({
  controllers: [PdiController],
  providers: [PdiService,OracleService],
  exports: [PdiService], // optional, but good practice
})
export class PdiModule {}
