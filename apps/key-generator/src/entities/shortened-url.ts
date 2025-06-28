export class ShortenedURL {
  id: number;
  urlOrigin: string;
  userId?: number;
  code: string;
  accessCount: number;

  createdAt: Date;
  updatedAt?: Date;
  deletedAt?: Date;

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
