import { Module } from '@nestjs/common';
import { KeyGeneratorModule } from 'apps/key-generator/src/key-generator.module';
import { ConfigModule } from '@nestjs/config';
import { TypeormConfigFactory } from 'apps/key-generator/src/typeorm/typeorm-config';

@Module({
  imports: [
    KeyGeneratorModule,
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    TypeormConfigFactory.forRootAsync(),
  ],
  controllers: [],
  providers: [],
})
export class MainModule {}
