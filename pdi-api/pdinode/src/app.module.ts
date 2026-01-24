import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import path from 'path';

import { AuthModule } from './auth/auth.module';
import { PdiModule } from './pdi/pdi.module';
import { OracleModule } from './database/oracle.module';
import { TestController } from './test.controller';
import { PdiController } from './pdi/pdi.controller';
import { WebController } from './portal/web.controller';
import { PortalModule } from './portal/portal.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: path.resolve(process.cwd(), '.env'),
    }),
    AuthModule,
    PdiModule,
    OracleModule,
    PortalModule
  ],
  controllers: [TestController, PdiController,WebController],
})
export class AppModule {}
