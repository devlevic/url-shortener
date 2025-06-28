import { Body, Controller, Post } from '@nestjs/common';
import { AccountService } from './account.service';
import { SignUpDto } from './dto/sign-up.dto';
import { SignInDto } from './dto/sign-in.dto';
import { plainToInstance } from 'class-transformer';
import { SignInResponseDto } from './dto/sign-in-response.dto';

@Controller('/api/account')
export class AccountController {
  constructor(private readonly accountService: AccountService) {}

  @Post('/sign-up')
  signUp(@Body() userData: SignUpDto) {
    return this.accountService.createUserAccount(userData);
  }

  @Post('/sign-in')
  async signIn(@Body() credentials: SignInDto) {
    const token = await this.accountService.createUserSession(credentials);

    return plainToInstance(SignInResponseDto, token);
  }
}
