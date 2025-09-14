import { Repository } from 'typeorm';
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import {
  ICreateShortenedURL,
  IUpdateShortenedURL,
  ShortenedURLRepository,
} from '../shortened-url.repository';
import { ShortenedURL } from '../../entities/shortened-url';
import { randomUUID } from 'crypto';

@Injectable()
export class ShortenedURLTypeORMRepository implements ShortenedURLRepository {
  constructor(
    @InjectRepository(ShortenedURL)
    private shortenedURLRepository: Repository<ShortenedURL>,
  ) {}

  async findOneByCode(code: string): Promise<ShortenedURL | undefined> {
    const shortenedURL = await this.shortenedURLRepository.findOne({
      where: {
        code,
      },
    });

    return shortenedURL || undefined;
  }
  async findOneById(id: string): Promise<ShortenedURL | undefined> {
    const shortenedURL = await this.shortenedURLRepository.findOne({
      where: {
        id,
      },
    });

    return shortenedURL || undefined;
  }
  async findManyUrlsByUserId(userId: string): Promise<ShortenedURL[]> {
    const shortenedURL = await this.shortenedURLRepository.find({
      where: {
        userId,
      },
      withDeleted: true,
    });

    return shortenedURL;
  }

  async findManyActiveUrlsByUserId(userId: string): Promise<ShortenedURL[]> {
    const shortenedURL = await this.shortenedURLRepository.find({
      where: {
        userId,
      },
    });

    return shortenedURL;
  }

  async create(data: ICreateShortenedURL): Promise<ShortenedURL> {
    const shortenedURL = new ShortenedURL({
      id: randomUUID(),
      urlOrigin: data.urlOrigin,
      userId: data.userId,
      code: data.code,
      accessCount: 0,
      createdAt: new Date(),
    });

    await this.shortenedURLRepository.save(shortenedURL);

    return shortenedURL;
  }

  async update(id: string, data: IUpdateShortenedURL): Promise<ShortenedURL> {
    const shortenedURL = await this.shortenedURLRepository.findOneByOrFail({
      id,
    });

    if (data.urlOrigin !== undefined) shortenedURL.urlOrigin = data.urlOrigin;
    if (data.accessCount !== undefined)
      shortenedURL.accessCount = data.accessCount;

    await this.shortenedURLRepository.save(shortenedURL);

    return shortenedURL;
  }

  async delete(id: string): Promise<void> {
    await this.shortenedURLRepository.update(id, {
      deletedAt: new Date(),
    });
  }
}
