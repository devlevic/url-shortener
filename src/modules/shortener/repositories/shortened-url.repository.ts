import { ShortenedURL } from '../entities/shortened-url';

export interface ICreateShortenedURL {
  urlOrigin: string;
  userId?: string;
  code: string;
}

export interface IUpdateShortenedURL {
  urlOrigin?: string;
  accessCount?: number;
}

export abstract class ShortenedURLRepository {
  abstract findOneById(id: string): Promise<ShortenedURL | undefined>;
  abstract findOneByCode(code: string): Promise<ShortenedURL | undefined>;
  abstract findManyUrlsByUserId(userId: string): Promise<ShortenedURL[]>;
  abstract findManyActiveUrlsByUserId(userId: string): Promise<ShortenedURL[]>;
  abstract create(user: ICreateShortenedURL): Promise<ShortenedURL>;
  abstract update(id: string, data: IUpdateShortenedURL): Promise<ShortenedURL>;
  abstract delete(id: string): Promise<void>;
}
