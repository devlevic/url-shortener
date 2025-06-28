import { Injectable } from '@nestjs/common';

@Injectable()
export class KeyGeneratorService {
  getHello(): string {
    return 'Hello World!';
  }
}
