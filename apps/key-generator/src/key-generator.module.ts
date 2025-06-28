import { Module } from '@nestjs/common';
import { KeyGeneratorController } from './key-generator.controller';
import { KeyGeneratorService } from './key-generator.service';

@Module({
  imports: [],
  controllers: [KeyGeneratorController],
  providers: [KeyGeneratorService],
})
export class KeyGeneratorModule {}
