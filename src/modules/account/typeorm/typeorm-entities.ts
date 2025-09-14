import { EntitySchema } from 'typeorm';
import { User } from '../entities/user';

export const UserSchema = new EntitySchema<User>({
  name: 'User',
  columns: {
    id: {
      primary: true,
      type: 'uuid',
    },
    email: {
      type: 'varchar',
      unique: true,
    },
    password: {
      type: 'varchar',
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
});
