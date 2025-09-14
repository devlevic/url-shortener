import { Repository } from 'typeorm';
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { randomUUID } from 'crypto';
import { User } from '../../entities/user';
import { ICreateUser, UserRepository } from '../user.repository';

@Injectable()
export class UserTypeORMRepository implements UserRepository {
  constructor(
    @InjectRepository(User)
    private userRepository: Repository<User>,
  ) {}

  async findOneByEmail(email: string): Promise<User | undefined> {
    const user = await this.userRepository.findOne({
      where: {
        email,
      },
    });

    return user || undefined;
  }

  async create(data: ICreateUser): Promise<User> {
    const user = new User({
      id: randomUUID(),
      email: data.email,
      password: data.password,
      createdAt: new Date(),
    });

    await this.userRepository.save(user);

    return user;
  }
}
