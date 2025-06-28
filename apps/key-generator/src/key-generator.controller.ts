import {
  Body,
  Controller,
  Get,
  HttpStatus,
  Param,
  Patch,
  Post,
  Res,
} from '@nestjs/common';
import { KeyGeneratorService } from './key-generator.service';
import { CreateShortenedUrlDto } from './dto/create-shortened-url.dto';
import type { Response } from 'express';

@Controller()
export class KeyGeneratorController {
  constructor(private readonly keyGeneratorService: KeyGeneratorService) {}

  @Get(':code')
  async findByCode(@Param('code') code: string, @Res() res: Response) {
    if (!code) return res.end();
    const shortenedUrl = await this.keyGeneratorService.visitURL(code);

    return res
      .status(HttpStatus.PERMANENT_REDIRECT)
      .redirect(shortenedUrl.urlOrigin);
  }

  @Post('/api/shorten')
  createURL(@Body() createShortenedUrlDto: CreateShortenedUrlDto) {
    return this.keyGeneratorService.create(createShortenedUrlDto);
  }

  @Patch('/api/shorten/:id')
  updateURL(
    @Param(':id') id: string,
    @Body() createShortenedUrlDto: CreateShortenedUrlDto,
  ) {
    return this.keyGeneratorService.update(
      {
        userId: '1',
        urlId: id,
      },
      createShortenedUrlDto,
    );
  }
}
