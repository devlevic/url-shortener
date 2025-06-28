import { User } from 'apps/account/src/entities/user';

export class ShortenedURL {
  id: string;
  userId?: string;
  urlOrigin: string;
  code: string;
  accessCount: number;

  createdAt: Date;
  updatedAt?: Date;
  deletedAt?: Date;

  user?: User;

  constructor(props: ShortenedURL) {
    this.id = props.id;
    this.urlOrigin = props.urlOrigin;
    this.userId = props.userId;
    this.code = props.code;
    this.accessCount = props.accessCount;

    this.createdAt = props.createdAt;
    this.updatedAt = props.updatedAt;
    this.deletedAt = props.deletedAt;
  }
}
