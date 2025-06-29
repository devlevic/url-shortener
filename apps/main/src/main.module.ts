import { Module } from '@nestjs/common';
import { KeyGeneratorModule } from 'apps/shortener/src/shortener.module';
import { ConfigModule } from '@nestjs/config';
import { JwtConfigModule } from 'apps/shared/jwt-config.module';
import { AccountModule } from 'apps/account/src/account.module';
import { TypeormConfigFactory } from 'apps/shared/typeorm-config';
import { SentryWrapperModule } from './sentry/sentry-wrapper.module';

@Module({
  imports: [
    SentryWrapperModule.forRoot(),
    AccountModule,
    KeyGeneratorModule,
    JwtConfigModule,
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    TypeormConfigFactory.forRootAsync(),
  ],
  controllers: [],
  providers: [],
})
export class MainModule {}
