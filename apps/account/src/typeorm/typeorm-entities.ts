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
    },
    password: {
      type: 'varchar',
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
