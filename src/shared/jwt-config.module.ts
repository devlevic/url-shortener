import { Global, Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { JwtModule } from '@nestjs/jwt';

@Global()
@Module({
  imports: [
    ConfigModule,
    JwtModule.registerAsync({
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => {
        const jwtSecret = configService.get<string>('JWT_SECRET');

        if (!jwtSecret) {
          throw new Error('JWT_SECRET environment variable is required');
        }

        if (jwtSecret.length < 32) {
          throw new Error(
            'JWT_SECRET must be at least 32 characters long for security',
          );
        }

        const weakSecrets = [
          'secret',
          'password',
          'test',
          'dev',
          'development',
        ];
        if (weakSecrets.includes(jwtSecret.toLowerCase())) {
          throw new Error('JWT_SECRET cannot be a common weak secret');
        }

        return {
          global: true,
          secret: jwtSecret,
          signOptions: {
            algorithm: 'HS256',
            expiresIn: '15m',
            issuer: 'url-shortener-app',
            audience: 'url-shortener-users',
          },
          verifyOptions: {
            algorithms: ['HS256'],
            issuer: 'url-shortener-app',
            audience: 'url-shortener-users',
            clockTolerance: 30,
            maxAge: '15m',
          },
        };
      },
    }),
  ],
  exports: [JwtModule],
})
export class JwtConfigModule {}
