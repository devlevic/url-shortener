import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { Request } from 'express';
import { RequestOptionalAuthenticated } from './express-type';

@Injectable()
export class OptionalAuthGuard implements CanActivate {
  constructor(private jwtService: JwtService) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request: RequestOptionalAuthenticated = context
      .switchToHttp()
      .getRequest();
    const token = this.extractTokenFromHeader(request);

    if (token) {
      const payload: RequestOptionalAuthenticated['user'] =
        await this.jwtService.decode(token);
      request['user'] = payload;
    }

    return true;
  }

  private extractTokenFromHeader(request: Request): string | undefined {
    const [type, token] = request.headers.authorization?.split(' ') ?? [];
    return type === 'Bearer' ? token : undefined;
  }
}
