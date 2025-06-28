import { Module } from '@nestjs/common';
import { ShortenerController } from './shortener.controller';
import { ShortenerService } from './shortener.service';
import { ShortenedURLRepository } from './repositories/shortened-url.repository';
import { ShortenedURLTypeORMRepository } from './repositories/implementation/shortened-url-typeorm.entity';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ShortenedURLSchema } from './typeorm/typeorm-entities';
import { RandomKeyGeneratorService } from './random-key-generator/random-key-generator.service';

@Module({
  imports: [TypeOrmModule.forFeature([ShortenedURLSchema])],
  controllers: [ShortenerController],
  providers: [
    ShortenerService,
    RandomKeyGeneratorService,
    {
      provide: ShortenedURLRepository,
      useClass: ShortenedURLTypeORMRepository,
    },
  ],
})
export class KeyGeneratorModule {}
