import { Module } from '@nestjs/common';
import { AccountController } from './account.controller';
import { AccountService } from './account.service';
import { JwtConfigModule } from 'apps/shared/jwt-config.module';
import { UserRepository } from './repositories/user.repository';
import { UserTypeORMRepository } from './repositories/implementation/user-typeorm.repository';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UserSchema } from './typeorm/typeorm-entities';

@Module({
  imports: [JwtConfigModule, TypeOrmModule.forFeature([UserSchema])],
  controllers: [AccountController],
  providers: [
    AccountService,
    {
      provide: UserRepository,
      useClass: UserTypeORMRepository,
    },
  ],
})
export class AccountModule {}
