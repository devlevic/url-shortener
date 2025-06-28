import { Test, TestingModule } from '@nestjs/testing';
import { KeyGeneratorController } from './key-generator.controller';
import { KeyGeneratorService } from './key-generator.service';

describe('KeyGeneratorController', () => {
  let keyGeneratorController: KeyGeneratorController;

  beforeEach(async () => {
    const app: TestingModule = await Test.createTestingModule({
      controllers: [KeyGeneratorController],
      providers: [KeyGeneratorService],
    }).compile();

    keyGeneratorController = app.get<KeyGeneratorController>(KeyGeneratorController);
  });

  describe('root', () => {
    it('should return "Hello World!"', () => {
      expect(keyGeneratorController.getHello()).toBe('Hello World!');
    });
  });
});
