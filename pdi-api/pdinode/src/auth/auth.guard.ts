import { Injectable, CanActivate, ExecutionContext } from '@nestjs/common';
import { AuthService } from './auth.service';
import { ConfigService } from '@nestjs/config';
import { Observable } from 'rxjs';

@Injectable()
export class AuthGuard implements CanActivate {
  constructor(
    private readonly authService: AuthService,
    private readonly config: ConfigService, // inject ConfigService
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest();
    const authHeader = request.headers['authorization'];

    if (!authHeader) {
      return false;
    }

    const [scheme, token] = authHeader.split(' ');

    // check scheme matches config
    const expectedScheme = this.config.get<string>('AUTH_SCHEME');
    if (scheme !== expectedScheme) {
      return false;
    }

    // validate token
    const isValid = await this.authService.validateBearerToken(token);
    return isValid;
  }
}
