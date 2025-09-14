import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
  Logger,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { Request } from 'express';
import { RequestAuthenticated } from './express-type';

@Injectable()
export class AuthGuard implements CanActivate {
  private readonly logger = new Logger(AuthGuard.name);

  constructor(
    private jwtService: JwtService,
    private configService: ConfigService,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request: RequestAuthenticated = context.switchToHttp().getRequest();
    const token = this.extractTokenFromHeader(request);

    if (!token) {
      this.logger.warn('Authentication failed: No token provided');
      throw new UnauthorizedException('Access token is required');
    }

    const payload: RequestAuthenticated['user'] =
      await this.jwtService.verifyAsync(token, {
        secret: this.configService.get('JWT_SECRET'),
        algorithms: ['HS256'],
        issuer: 'url-shortener-app',
        audience: 'url-shortener-users',
        clockTolerance: 30,
        maxAge: '15m',
      });

    if (!payload.id || typeof payload.id !== 'string') {
      this.logger.warn(
        'Authentication failed: Invalid token payload structure',
      );
      throw new UnauthorizedException('Invalid token payload');
    }

    request['user'] = payload;
    return true;
  }

  private extractTokenFromHeader(request: Request): string | undefined {
    const authHeader = request.headers.authorization;

    if (!authHeader) {
      return undefined;
    }

    const [type, token] = authHeader.split(' ');

    if (type !== 'Bearer') {
      this.logger.warn(
        'Authentication failed: Invalid authorization header format',
      );
      return undefined;
    }

    if (!token || token.trim() === '') {
      this.logger.warn(
        'Authentication failed: Empty token in authorization header',
      );
      return undefined;
    }

    return token;
  }
}
