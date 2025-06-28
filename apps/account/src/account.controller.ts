import { Body, Controller, Post } from '@nestjs/common';
import { AccountService } from './account.service';
import { SignUpDto } from './dto/sign-up.dto';

@Controller('/api/account')
export class AccountController {
  constructor(private readonly accountService: AccountService) {}

  @Post('/sign-up')
  signUp(@Body() userData: SignUpDto) {
    return this.accountService.createUserAccount(userData);
  }

  @Post('/sign-in')
  signIn(@Body() credentials: SignUpDto) {
    return this.accountService.createUserSession(credentials);
  }
}
