import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { Request } from 'express';
import { RequestOptionalAuthenticated, UserTokenProps } from './express-type';

@Injectable()
export class OptionalAuthGuard implements CanActivate {
  constructor(
    private jwtService: JwtService,
    private configService: ConfigService,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request: RequestOptionalAuthenticated = context
      .switchToHttp()
      .getRequest();
    const token = this.extractTokenFromHeader(request);

    const parsedToken = await this.parseToken(token);

    request['user'] = parsedToken;

    return true;
  }

  private async parseToken(
    token: string | undefined,
  ): Promise<RequestOptionalAuthenticated['user']> {
    if (!token) return null;

    try {
      const payload: RequestOptionalAuthenticated['user'] =
        await this.jwtService.verifyAsync<UserTokenProps>(token, {
          secret: this.configService.get('JWT_SECRET'),
          algorithms: ['HS256'],
          issuer: 'url-shortener-app',
          audience: 'url-shortener-users',
          clockTolerance: 30,
          maxAge: '15m',
        });

      return payload;
    } catch {
      return null;
    }
  }

  private extractTokenFromHeader(request: Request): string | undefined {
    const [type, token] = request.headers.authorization?.split(' ') ?? [];
    return type === 'Bearer' ? token : undefined;
  }
}
