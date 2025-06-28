import {
  Body,
  Controller,
  Delete,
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
import type { Response } from 'express';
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

  @Post('/api/shorten-urls')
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

  @Get('/api/shorten-urls')
  @UseGuards(AuthGuard)
  async listAllUserURLs(@Req() req: RequestAuthenticated) {
    const user = req.user;
    const shortenedUrl = await this.keyGeneratorService.findManyUrlsByUserId(
      user.id,
    );

    return shortenedUrl;
  }

  @Patch('/api/shorten-urls/:id')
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

  @Delete('/api/shorten-urls/:urlId')
  @UseGuards(AuthGuard)
  async deleteURL(@Req() req: RequestAuthenticated) {
    const user = req.user;
    const urlId = req.params.urlId;
    const shortenedUrl = await this.keyGeneratorService.delete({
      userId: user.id,
      urlId,
    });

    return shortenedUrl;
  }
}
