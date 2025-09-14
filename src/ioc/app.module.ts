import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';

import { TypeormConfigFactory } from '@/shared/typeorm-config';
import { AccountModule } from '@/modules/account/account.module';
import { ShortenertModule } from '@/modules/shortener/shortener.module';
import { JwtConfigModule } from '@/shared/jwt-config.module';

@Module({
  imports: [
    JwtConfigModule,
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    TypeormConfigFactory.forRootAsync(),

    AccountModule,
    ShortenertModule,
  ],
})
export class AppModule {}
