import { Body, Controller, Get, Param, Post, Req, Res } from '@nestjs/common';
import { KeyGeneratorService } from './key-generator.service';
import { CreateShortenedUrlDto } from './dto/create-shortened-url.dto';
import type { Response } from 'express';

@Controller()
export class KeyGeneratorController {
  constructor(private readonly keyGeneratorService: KeyGeneratorService) {}

  @Get('/:code')
  async findByCode(@Param('code') code: string, @Res() res: Response) {
    const shortenedUrl = await this.keyGeneratorService.findOneUrlByCode(code);

    res.status(302).redirect(shortenedUrl.urlOrigin);
  }

  @Post('/api/shorten')
  createURl(@Body() createShortenedUrlDto: CreateShortenedUrlDto) {
    return this.keyGeneratorService.create(createShortenedUrlDto);
  }
}
