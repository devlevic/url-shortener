/* eslint-disable @typescript-eslint/require-await */
import { randomUUID } from 'crypto';
import { User } from '../../entities/user';
import { ICreateUser, UserRepository } from '../user.repository';

export class UserInMemoryRepository implements UserRepository {
  data: User[] = [];

  async create(data: ICreateUser): Promise<User> {
    const newUser = new User({
      id: randomUUID(),
      email: data.email,
      password: data.password,
      createdAt: new Date(),
    });

    this.data.push(newUser);

    return newUser;
  }

  async findOneByEmail(email: string): Promise<User | undefined> {
    return this.data.find((item) => item.email === email);
  }
}
