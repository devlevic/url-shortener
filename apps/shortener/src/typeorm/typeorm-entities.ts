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
      type: 'timestamptz',
      default: () => 'NOW()',
    },
    updatedAt: {
      type: 'timestamptz',
      nullable: true,
      updateDate: true,
    },
    deletedAt: {
      type: 'timestamptz',
      nullable: true,
      deleteDate: true,
    },
  },
  uniques: [
    {
      columns: ['code', 'deletedAt'],
    },
  ],
  relations: {
    user: {
      type: 'one-to-many',
      target: 'User',
      nullable: true,
      joinColumn: true,
    },
  },
});
