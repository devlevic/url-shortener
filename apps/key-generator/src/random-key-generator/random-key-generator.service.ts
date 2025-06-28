import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class RandomKeyGeneratorService {
  constructor(private configService: ConfigService) {}

  generate(): string {
    const ENCODE_CHARS = this.configService.get('ENCODE_CHARS');
    const ENCODE_LENGTH = this.configService.get('ENCODE_LENGTH');

    const code: string[] = [];

    for (let i = 0; i < Number(ENCODE_LENGTH); i++) {
      const char =
        ENCODE_CHARS[Math.floor(Math.random() * ENCODE_CHARS.length)];
      code.push(char);
    }

    return code.join('');
  }
}
