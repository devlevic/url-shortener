import { Module } from '@nestjs/common';
import { KeyGeneratorController } from './key-generator.controller';
import { KeyGeneratorService } from './key-generator.service';
import { ShortenedURLRepositoryInMemory } from './repositories/implementation/shortened-url-in-memory.repository';
import { ShortenedURLRepository } from './repositories/shortened-url.repository';

@Module({
  imports: [],
  controllers: [KeyGeneratorController],
  providers: [
    KeyGeneratorService,
    {
      provide: ShortenedURLRepository,
      useClass: ShortenedURLRepositoryInMemory,
    },
  ],
})
export class KeyGeneratorModule {}
