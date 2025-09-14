import { BadRequestException } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { Test, TestingModule } from '@nestjs/testing';
import { AccountService } from './account.service';
import { UserInMemoryRepository } from './repositories/implementation/user-in-memory.repository';
import { UserRepository } from './repositories/user.repository';

describe('#KeyGeneratorService', () => {
  let service: AccountService;

  let userInMemoryRepository: UserInMemoryRepository;
  beforeEach(async () => {
    userInMemoryRepository = new UserInMemoryRepository();
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AccountService,
        {
          provide: UserRepository,
          useValue: userInMemoryRepository,
        },
      ],
      imports: [
        JwtModule.register({
          secret: 'secret',
          signOptions: { expiresIn: '40s' },
        }),
      ],
    }).compile();

    jest.clearAllTimers();
    jest.clearAllMocks();
    jest.restoreAllMocks();
    jest.resetAllMocks();
    service = module.get<AccountService>(AccountService);
  });

  it('should create a user account and the password must be hashed', async () => {
    jest.useFakeTimers();
    jest.setSystemTime(new Date());

    expect(userInMemoryRepository.data.length).toBe(0);
    const userMail = 'XtGZ0@example.com';
    const userPassword = '123456';

    await service.createUserAccount({
      email: userMail,
      password: userPassword,
    });

    expect(userInMemoryRepository.data.length).toBe(1);
    expect(userInMemoryRepository.data[0].email).toBe(userMail);
    expect(userInMemoryRepository.data[0].password).not.toBe(userPassword);
  });
  it('should throw an error if the email is already in use', async () => {
    const userMail = 'XtGZ0@example.com';
    const userPassword = '123456';

    await service.createUserAccount({
      email: userMail,
      password: userPassword,
    });

    expect(userInMemoryRepository.data.length).toBe(1);

    await expect(
      service.createUserAccount({
        email: userMail,
        password: userPassword,
      }),
    ).rejects.toThrow(new BadRequestException('Email already in use'));
  });

  it('should throw an error when the user provides invalid credentials', async () => {
    const userMail = 'XtGZ0@example.com';
    const userPassword = '123456';

    await service.createUserAccount({
      email: userMail,
      password: userPassword,
    });

    expect(userInMemoryRepository.data.length).toBe(1);

    await expect(
      service.createUserSession({
        email: userMail,
        password: 'invalid_password',
      }),
    ).rejects.toThrow(new BadRequestException('Email or password is invalid'));
  });

  it('should return a valid token when user provides valid credentials', async () => {
    const userMail = 'XtGZ0@example.com';
    const userPassword = '123456';

    await service.createUserAccount({
      email: userMail,
      password: userPassword,
    });

    expect(userInMemoryRepository.data.length).toBe(1);

    const session = await service.createUserSession({
      email: userMail,
      password: userPassword,
    });

    expect(session.token).toBeDefined();
  });
});
