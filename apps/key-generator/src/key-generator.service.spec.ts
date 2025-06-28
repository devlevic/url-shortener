import { Test, TestingModule } from '@nestjs/testing';
import { KeyGeneratorService } from './key-generator.service';
import { ShortenedURLRepositoryInMemory } from './repositories/implementation/shortened-url-in-memory.repository';
import { ShortenedURLRepository } from './repositories/shortened-url.repository';
import { ShortenedURL } from './entities/shortened-url';
import { BadRequestException } from '@nestjs/common';
import * as crypto from 'crypto';

describe('#KeyGeneratorService', () => {
  let service: KeyGeneratorService;
  let shortenedURLRepository: ShortenedURLRepositoryInMemory;

  beforeEach(async () => {
    shortenedURLRepository = new ShortenedURLRepositoryInMemory();
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        KeyGeneratorService,
        {
          provide: ShortenedURLRepository,
          useValue: shortenedURLRepository,
        },
      ],
      imports: [],
    }).compile();

    jest.clearAllTimers();
    service = module.get<KeyGeneratorService>(KeyGeneratorService);
  });

  describe('list', () => {
    it('should receive an invalid code and throw an error', async () => {
      const INVALID_CODE = '12345';

      expect(service.visitURL(INVALID_CODE)).rejects.toThrow(
        new BadRequestException('URL was not found'),
      );
    });

    it('should receive a valid code and return the stored url', async () => {
      const VALID_CODE = '123456';
      const expectedShortenedURL = new ShortenedURL({
        id: 1,
        code: VALID_CODE,
        accessCount: 0,
        urlOrigin: 'http://google.com',
        createdAt: new Date(),
      });
      shortenedURLRepository.data.push(expectedShortenedURL);

      const shortenedURL = await service.visitURL(VALID_CODE);

      expect(shortenedURL).toStrictEqual(expectedShortenedURL);
    });

    it('should increment the visit count each time the list method is called', async () => {
      const VALID_CODE = '123456';
      const expectedShortenedURL = new ShortenedURL({
        id: 1,
        code: VALID_CODE,
        accessCount: 0,
        urlOrigin: 'http://google.com',
        createdAt: new Date(),
      });
      shortenedURLRepository.data.push(expectedShortenedURL);

      expect(shortenedURLRepository.data[0].accessCount).toBe(0);
      await service.visitURL(VALID_CODE);
      expect(shortenedURLRepository.data[0].accessCount).toBe(1);
      await service.visitURL(VALID_CODE);
      await service.visitURL(VALID_CODE);
      expect(shortenedURLRepository.data[0].accessCount).toBe(3);
    });

    it("should list all user's urls", async () => {
      const shortenedURLUser1 = Array.from({ length: 5 }).map(
        (_, index) =>
          new ShortenedURL({
            id: index + 1,
            code: `12345${index}`,
            accessCount: 0,
            urlOrigin: 'http://google.com',
            userId: 1,
            createdAt: new Date(),
          }),
      );

      const indexOffset = shortenedURLUser1.length;
      const shortenedURLUser2 = Array.from({ length: 3 }).map(
        (_, index) =>
          new ShortenedURL({
            id: index + 1 + indexOffset,
            code: `12345${index + indexOffset}`,
            accessCount: 0,
            urlOrigin: 'http://google.com',
            userId: 2,
            createdAt: new Date(),
          }),
      );
      shortenedURLRepository.data.push(
        ...shortenedURLUser1,
        ...shortenedURLUser2,
      );

      const shortenedURLsUserId1 = await service.findManyUrlsByUserId(1);
      const shortenedURLsUserId2 = await service.findManyUrlsByUserId(2);

      expect(shortenedURLUser1).toStrictEqual(shortenedURLsUserId1);
      expect(shortenedURLUser2).toStrictEqual(shortenedURLsUserId2);
    });
  });

  describe('insert', () => {
    it('should receive a valid url without a user session and return a code with 6 digits', async () => {
      jest.useFakeTimers();
      jest.setSystemTime(new Date());

      const urlOrigin = 'https://teddydigital.io/';
      await service.create({
        url: urlOrigin,
      });

      expect(shortenedURLRepository.data[0].urlOrigin).toBe(urlOrigin);
      expect(shortenedURLRepository.data[0].userId).toBeUndefined();
      expect(shortenedURLRepository.data[0].code.length).toBe(6);
    });

    it('should receive a valid url with a user session and return a code with 6 digits', async () => {
      jest.useFakeTimers();
      jest.setSystemTime(new Date());

      const urlOrigin = 'https://teddydigital.io/';
      await service.create({
        userId: 1,
        url: urlOrigin,
      });

      expect(shortenedURLRepository.data[0].urlOrigin).toBe(urlOrigin);
      expect(shortenedURLRepository.data[0].userId).toBe(1);
      expect(shortenedURLRepository.data[0].code.length).toBe(6);
    });

    it('should generate a code that already exists and retry until it gets a unique number', async () => {
      jest.useFakeTimers();
      jest.setSystemTime(new Date());

      const urlOrigin = 'https://teddydigital.io/';
      let retryCount = 0;

      jest.spyOn(crypto, 'randomUUID').mockImplementation(() => {
        retryCount += 1;
        if (retryCount < 5)
          return `${123456}-${123456}-${123456}-${123456}-${123456}`;

        return `${123432}-${123456}-${123456}-${123456}-${123456}`;
      });

      const urls = Array.from({ length: 2 }).map(() => urlOrigin);

      for (const url of urls) {
        await service.create({ url });
      }

      expect(retryCount).toBe(5);
      expect(shortenedURLRepository.data.length).toBe(2);
    });
  });

  describe('update', () => {
    it('should throw an error when tries to udpate an url without being the owner', async () => {
      await service.create({
        userId: 1,
        url: 'https://teddydigital.io/',
      });

      expect(shortenedURLRepository.data[0]).not.toBeUndefined();

      const updatedURL = 'https://teddydigital.io/abc';
      expect(
        service.update(
          {
            userId: 2,
            urlId: 1,
          },
          {
            url: updatedURL,
          },
        ),
      ).rejects.toThrow(
        new BadRequestException('You cannot update an url that is not yours'),
      );
    });

    it('should update the url origin when the user is the owner', async () => {
      await service.create({
        userId: 1,
        url: 'https://teddydigital.io/',
      });

      expect(shortenedURLRepository.data[0]).not.toBeUndefined();

      const updatedURL = 'https://teddydigital.io/abc';
      await service.update(
        {
          userId: 1,
          urlId: 1,
        },
        {
          url: updatedURL,
        },
      );

      expect(shortenedURLRepository.data[0].urlOrigin).toStrictEqual(
        updatedURL,
      );
    });
  });
  describe('delete', () => {
    it('should throw an error when tries to delete an url without being the owner', async () => {
      await service.create({
        userId: 1,
        url: 'https://teddydigital.io/',
      });

      expect(shortenedURLRepository.data[0]).not.toBeUndefined();

      expect(
        service.delete({
          userId: 2,
          urlId: 1,
        }),
      ).rejects.toThrow(
        new BadRequestException('You cannot delete an url that is not yours'),
      );
    });

    it('should successfully delete the url adding the deletedAt field without loosing the register', async () => {
      await service.create({
        userId: 1,
        url: 'https://teddydigital.io/',
      });

      expect(shortenedURLRepository.data[0]).not.toBeUndefined();

      await service.delete({
        userId: 1,
        urlId: 1,
      });

      expect(shortenedURLRepository.data[0].deletedAt).not.toBeUndefined();
    });
  });
});
