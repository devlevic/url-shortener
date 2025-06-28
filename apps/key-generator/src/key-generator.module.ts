import { Module } from '@nestjs/common';
import { KeyGeneratorController } from './key-generator.controller';
import { KeyGeneratorService } from './key-generator.service';
import { ShortenedURLRepository } from './repositories/shortened-url.repository';
import { ShortenedURLTypeORMRepository } from './repositories/implementation/shortened-url-typeorm.entity';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ShortenedURLSchema } from './typeorm/typeorm-entities';

@Module({
  imports: [TypeOrmModule.forFeature([ShortenedURLSchema])],
  controllers: [KeyGeneratorController],
  providers: [
    KeyGeneratorService,
    {
      provide: ShortenedURLRepository,
      useClass: ShortenedURLTypeORMRepository,
    },
  ],
})
export class KeyGeneratorModule {}
