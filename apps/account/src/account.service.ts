import { BadRequestException, Injectable } from '@nestjs/common';
import { SignUpDto } from './dto/sign-up.dto';
import { SignInDto } from './dto/sign-in.dto';
import { UserRepository } from './repositories/user.repository';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AccountService {
  constructor(
    private jwtService: JwtService,
    private userRepository: UserRepository,
  ) {}
  async createUserAccount(data: SignUpDto) {
    const salt = await bcrypt.genSalt();
    const hashedPassword = await bcrypt.hash(data.password, salt);

    const isEmailInUse = await this.userRepository.findOneByEmail(data.email);

    if (isEmailInUse) throw new BadRequestException('Email already in use');

    await this.userRepository.create({
      email: data.email,
      password: hashedPassword,
    });
  }

  async createUserSession(data: SignInDto) {
    const userData = await this.userRepository.findOneByEmail(data.email);

    if (!userData)
      throw new BadRequestException('Email or password is invalid');

    const isPasswordValid = await bcrypt.compare(
      data.password,
      userData.password,
    );

    if (!isPasswordValid)
      throw new BadRequestException('Email or password is invalid');

    const token = this.jwtService.sign({ id: userData.id });
    return { token };
  }
}
