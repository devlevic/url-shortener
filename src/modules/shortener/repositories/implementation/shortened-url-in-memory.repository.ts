/* eslint-disable @typescript-eslint/require-await */
import { randomUUID } from 'crypto';
import { ShortenedURL } from '../../entities/shortened-url';
import {
  ICreateShortenedURL,
  IUpdateShortenedURL,
  ShortenedURLRepository,
} from '../shortened-url.repository';

export class ShortenedURLRepositoryInMemory implements ShortenedURLRepository {
  data: ShortenedURL[] = [];

  async findOneById(id: string): Promise<ShortenedURL | undefined> {
    return this.data.find((item) => item.id === id);
  }

  async findOneByCode(code: string): Promise<ShortenedURL | undefined> {
    return this.data.find((item) => item.code === code);
  }

  async findManyUrlsByUserId(userId: string): Promise<ShortenedURL[]> {
    return this.data.filter((item) => item.userId === userId);
  }

  async findManyActiveUrlsByUserId(userId: string): Promise<ShortenedURL[]> {
    return this.data.filter(
      (item) => item.userId === userId && item.deletedAt === undefined,
    );
  }

  async create(data: ICreateShortenedURL): Promise<ShortenedURL> {
    const newURL = new ShortenedURL({
      id: randomUUID(),
      urlOrigin: data.urlOrigin,
      userId: data.userId,
      code: data.code,
      accessCount: 0,
      createdAt: new Date(),
    });
    this.data.push(newURL);

    return newURL;
  }

  async update(id: string, data: IUpdateShortenedURL): Promise<ShortenedURL> {
    const updatedURL = this.data.find((item) => item.id === id);

    if (!updatedURL)
      throw Error('Error trying to udpate url that does not exists');

    if (data.urlOrigin !== undefined) {
      updatedURL.urlOrigin = data.urlOrigin;
    }
    if (data.accessCount !== undefined) {
      updatedURL.accessCount = data.accessCount;
    }

    return updatedURL;
  }

  async delete(id: string): Promise<void> {
    const updatedURL = this.data.find((item) => item.id === id);
    if (!updatedURL)
      throw Error('Error trying to delete url that does not exists');

    updatedURL.deletedAt = new Date();
  }
}
