import { ShortenedURL } from '../entities/shortened-url';

export interface ICreateShortenedURL {
  urlOrigin: string;
  userId?: number;
  code: string;
}

export interface IUpdateShortenedURL {
  urlOrigin?: string;
  accessCount?: number;
}

export abstract class ShortenedURLRepository {
  abstract findOneById(id: number): Promise<ShortenedURL | undefined>;
  abstract findOneByCode(code: string): Promise<ShortenedURL | undefined>;
  abstract findManyByUserId(userId: number): Promise<ShortenedURL[]>;
  abstract create(user: ICreateShortenedURL): Promise<ShortenedURL>;
  abstract update(id: number, data: IUpdateShortenedURL): Promise<ShortenedURL>;
  abstract delete(id: number): Promise<void>;
}
