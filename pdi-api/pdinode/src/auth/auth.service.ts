import { Injectable } from '@nestjs/common';
import axios from 'axios';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class AuthService {
  private readonly authUrl: string;
  private readonly apiKey: string;
  private readonly clientId: string;
  private readonly appId: string;
  private readonly scheme: string;

  constructor(private readonly config: ConfigService) {
    // ✅ Read all env variables once and assert non-null
    this.authUrl = config.get<string>('AUTH_VALIDATE_URL')!;
    this.apiKey = config.get<string>('AUTH_API_KEY')!;
    this.clientId = config.get<string>('CLIENT_ID')!;
    this.appId = config.get<string>('APP_ID')!;
    this.scheme = config.get<string>('AUTH_SCHEME')!;

    // Optional: log for debug
    console.log('AuthService initialized with:', {
      authUrl: this.authUrl,
      apiKey: this.apiKey,
      clientId: this.clientId,
      appId: this.appId,
      scheme: this.scheme,
    });
  }

  async validateBearerToken(token: string): Promise<boolean> {
    if (!token) return false;

    try {
      const response = await axios.post(
        this.authUrl,
        { jwtToken: token },
        {
          headers: {
            APIKEY: this.apiKey,
            'Content-Type': 'application/json',
          },
        },
      );

      const result = response.data;
      console.log(result);
      return (
        result?.IsValid === true &&
        result?.ClientId === this.clientId &&
        result?.AppId === this.appId
      );
    } catch (err) {
      console.error('Error validating token:', err);
      return false;
    }
  }
}
