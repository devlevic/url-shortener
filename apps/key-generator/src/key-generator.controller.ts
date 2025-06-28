import {
  Body,
  Controller,
  Get,
  HttpStatus,
  Param,
  Patch,
  Post,
  Req,
  Res,
  UseGuards,
} from '@nestjs/common';
import { KeyGeneratorService } from './key-generator.service';
import { CreateShortenedUrlDto } from './dto/create-shortened-url.dto';
import type { Request, Response } from 'express';
import { AuthGuard } from 'apps/shared/auth.guard';
import { OptionalAuthGuard } from 'apps/shared/optional-auth.guard';
import {
  RequestAuthenticated,
  RequestOptionalAuthenticated,
} from 'apps/shared/express-type';

@Controller()
export class KeyGeneratorController {
  constructor(private readonly keyGeneratorService: KeyGeneratorService) {}

  @Get(':code')
  async findByCode(
    @Param('code') code: string,

    @Res() res: Response,
  ) {
    if (!code) return res.end();
    const shortenedUrl = await this.keyGeneratorService.visitURL(code);

    return res
      .status(HttpStatus.PERMANENT_REDIRECT)
      .redirect(shortenedUrl.urlOrigin);
  }

  @Post('/api/shorten')
  @UseGuards(OptionalAuthGuard)
  createURL(
    @Req() req: RequestOptionalAuthenticated,
    @Body() createShortenedUrlDto: CreateShortenedUrlDto,
  ) {
    const user = req.user;
    return this.keyGeneratorService.create({
      ...createShortenedUrlDto,
      userId: user?.id,
    });
  }

  @Patch('/api/shorten/:id')
  @UseGuards(AuthGuard)
  updateURL(
    @Req() req: RequestAuthenticated,
    @Body() createShortenedUrlDto: CreateShortenedUrlDto,
  ) {
    const user = req.user;
    const id = req.params.id;

    return this.keyGeneratorService.update(
      {
        userId: user.id,
        urlId: id,
      },
      createShortenedUrlDto,
    );
  }
}
