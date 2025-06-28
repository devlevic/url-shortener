import { EntitySchema } from 'typeorm';
import { ShortenedURL } from '../entities/shortened-url';
import { User } from 'apps/account/src/entities/user';
import { UserSchema } from 'apps/account/src/typeorm/typeorm-entities';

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
  relations: {
    user: {
      type: 'one-to-one',
      target: 'User',
      nullable: true,
      joinColumn: true,
    },
  },
});
