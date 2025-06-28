import { Module } from '@nestjs/common';
import { MainController } from './main.controller';
import { MainService } from './main.service';
import { KeyGeneratorModule } from 'apps/key-generator/src/key-generator.module';

@Module({
  imports: [KeyGeneratorModule],
  controllers: [MainController],
  providers: [MainService],
})
export class MainModule {}
