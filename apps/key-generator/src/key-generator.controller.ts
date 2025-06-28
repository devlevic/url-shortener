import { Controller, Get } from '@nestjs/common';
import { KeyGeneratorService } from './key-generator.service';

@Controller()
export class KeyGeneratorController {
  constructor(private readonly keyGeneratorService: KeyGeneratorService) {}

  @Get()
  getHello(): string {
    return this.keyGeneratorService.getHello();
  }
}
