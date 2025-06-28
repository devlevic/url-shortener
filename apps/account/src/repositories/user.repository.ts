import { User } from '../entities/user';

export interface ICreateUser {
  email: string;
  password: string;
}

export abstract class UserRepository {
  abstract create(user: ICreateUser): Promise<User>;
  abstract findOneByEmail(email: string): Promise<User | undefined>;
}
