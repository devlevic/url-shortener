import { EntitySchema } from 'typeorm';
import { ShortenedURL } from '../entities/shortened-url';

export const ShortenedURLSchema = new EntitySchema<ShortenedURL>({
  name: 'ShortenedURL',
  columns: {
    id: {
      primary: true,
      type: 'uuid',
    },
    userId: {
      type: 'uuid',
      nullable: true,
    },
    urlOrigin: {
      type: 'varchar',
    },
    accessCount: {
      type: 'int',
      default: 0,
    },
    code: {
      type: 'char',
      length: 6,
    },
    createdAt: {
      type: 'date',
      default: () => 'NOW()',
    },
    updatedAt: {
      type: 'date',
      nullable: true,
    },
    deletedAt: {
      type: 'date',
      nullable: true,
      deleteDate: true,
    },
  },
});
