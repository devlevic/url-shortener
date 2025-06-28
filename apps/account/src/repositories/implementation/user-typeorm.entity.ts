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
    private shortenedURLRepository: Repository<User>,
  ) {}

  async findOneByEmail(email: string): Promise<User | undefined> {
    const shortenedURL = await this.shortenedURLRepository.findOne({
      where: {
        email,
      },
    });

    return shortenedURL || undefined;
  }

  async create(data: ICreateUser): Promise<User> {
    const shortenedURL = new User({
      id: randomUUID(),
      email: data.email,
      password: data.password,
      createdAt: new Date(),
    });

    await this.shortenedURLRepository.save(shortenedURL);

    return shortenedURL;
  }
}
