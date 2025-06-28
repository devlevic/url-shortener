import { BadRequestException, Injectable } from '@nestjs/common';
import { ShortenedURLRepository } from './repositories/shortened-url.repository';
import { RandomKeyGeneratorService } from './random-key-generator/random-key-generator.service';

@Injectable()
export class KeyGeneratorService {
  constructor(
    private shortenedUrlRepository: ShortenedURLRepository,
    private randomKeyGeneratorService: RandomKeyGeneratorService,
  ) {}

  async visitURL(code: string) {
    const url = await this.shortenedUrlRepository.findOneByCode(code);

    if (!url) throw new BadRequestException('URL was not found');

    await this.shortenedUrlRepository.update(url.id, {
      accessCount: url.accessCount + 1,
    });

    return url;
  }

  async findManyUrlsByUserId(userId: string) {
    const urls =
      await this.shortenedUrlRepository.findManyActiveUrlsByUserId(userId);

    return urls;
  }

  async create(data: { url: string; userId?: string }) {
    let code = this.randomKeyGeneratorService.generate();
    let codeAlreadyExists =
      await this.shortenedUrlRepository.findOneByCode(code);

    while (codeAlreadyExists) {
      code = this.randomKeyGeneratorService.generate();

      codeAlreadyExists = await this.shortenedUrlRepository.findOneByCode(code);
    }

    const insertedURL = await this.shortenedUrlRepository.create({
      urlOrigin: data.url,
      userId: data.userId,
      code,
    });

    return insertedURL;
  }

  async update(
    conditions: { userId: string; urlId: string },
    data: { url: string },
  ) {
    const shortenedURL = await this.shortenedUrlRepository.findOneById(
      conditions.urlId,
    );
    if (!shortenedURL) throw new BadRequestException('Url does not exists');

    if (conditions.userId !== shortenedURL.userId)
      throw new BadRequestException(
        'You cannot update an url that is not yours',
      );

    const updatedURL = await this.shortenedUrlRepository.update(
      conditions.urlId,
      { urlOrigin: data.url },
    );

    return updatedURL;
  }

  async delete(conditions: { userId: string; urlId: string }) {
    const shortenedURL = await this.shortenedUrlRepository.findOneById(
      conditions.urlId,
    );
    if (!shortenedURL) throw new BadRequestException('Url does not exists');

    if (conditions.userId !== shortenedURL.userId)
      throw new BadRequestException(
        'You cannot delete an url that is not yours',
      );

    await this.shortenedUrlRepository.delete(conditions.urlId);
  }
}
