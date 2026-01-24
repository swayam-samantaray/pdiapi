import { Controller, Get, UseGuards } from '@nestjs/common';
import { AuthGuard } from './auth/auth.guard';

@Controller('test')
export class TestController {
  @UseGuards(AuthGuard)
  @Get('health')
  healthCheck() {
    return { status: 'OK', Isdone:"1ex"
     };
  }
}
