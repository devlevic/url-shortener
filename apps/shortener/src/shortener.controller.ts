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
import { ShortenerService } from './shortener.service';
import { CreateShortenedUrlDto } from './dto/create-shortened-url.dto';
import type { Response } from 'express';
import { AuthGuard } from 'apps/shared/auth.guard';
import { OptionalAuthGuard } from 'apps/shared/optional-auth.guard';
import {
  RequestAuthenticated,
  RequestOptionalAuthenticated,
} from 'apps/shared/express-type';
import {
  ApiBadRequestResponse,
  ApiBearerAuth,
  ApiOkResponse,
  ApiParam,
  ApiPermanentRedirectResponse,
  ApiResponse,
  ApiUnauthorizedResponse,
} from '@nestjs/swagger';
import { ShortenedUrlResponseDto } from './dto/shortened-url-object-response.dto';
import { plainToInstance } from 'class-transformer';
import { ShortenedUrlEndpointResponseDto } from './dto/shortened-url-endpoint-response.dto';

@Controller()
export class ShortenerController {
  constructor(private readonly keyGeneratorService: ShortenerService) {}

  @Get(':code')
  @ApiPermanentRedirectResponse({
    description:
      'Redirects to the stored original URL (You will get redirect so swagger will not show you the original URL)',
  })
  @ApiBadRequestResponse({
    description: 'Returns "URL was not found" if you provided an invalid code',
  })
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

  @ApiBearerAuth()
  @ApiResponse({
    status: 201,
    type: ShortenedUrlEndpointResponseDto,
  })
  @Post('/api/shortener')
  @UseGuards(OptionalAuthGuard)
  async createURL(
    @Req() req: RequestOptionalAuthenticated,
    @Body() createShortenedUrlDto: CreateShortenedUrlDto,
  ) {
    const user = req.user;
    const createdShortenedUrl = await this.keyGeneratorService.create({
      ...createShortenedUrlDto,
      userId: user?.id,
    });

    const endpoint = new URL(
      createdShortenedUrl.code,
      `${req.protocol}://${req.host}`,
    );

    return plainToInstance(ShortenedUrlEndpointResponseDto, {
      endpoint: endpoint.toString(),
    });
  }

  @ApiBearerAuth()
  @ApiResponse({
    status: 200,
    description: "List all user's URLs",
    isArray: true,
    type: ShortenedUrlResponseDto,
  })
  @ApiUnauthorizedResponse()
  @Get('/api/shortener')
  @UseGuards(AuthGuard)
  async listAllUserURLs(@Req() req: RequestAuthenticated) {
    const user = req.user;
    const shortenedUrl = await this.keyGeneratorService.findManyUrlsByUserId(
      user.id,
    );

    return plainToInstance(ShortenedUrlResponseDto, shortenedUrl);
  }

  @ApiBearerAuth()
  @ApiUnauthorizedResponse()
  @ApiBadRequestResponse({
    description: 'Returns "Url does not exists" if you provided an invalid id',
  })
  @ApiResponse({
    status: 413,
    description:
      'Returns "You cannot update an url that is not yours" if you provided an id that is not yours',
  })
  @ApiParam({
    description: 'An shortened url id (uuid)',
    name: 'id',
    type: 'string',
  })
  @ApiOkResponse({
    description: 'Show updated url',
    isArray: true,
    type: ShortenedUrlResponseDto,
  })
  @Patch('/api/shortener/:id')
  @UseGuards(AuthGuard)
  async updateURL(
    @Req() req: RequestAuthenticated,
    @Body() createShortenedUrlDto: CreateShortenedUrlDto,
  ) {
    const user = req.user;
    const id = req.params.id;

    const updatedURL = await this.keyGeneratorService.update(
      {
        userId: user.id,
        urlId: id,
      },
      createShortenedUrlDto,
    );
    return plainToInstance(ShortenedUrlResponseDto, updatedURL);
  }

  @ApiBearerAuth()
  @ApiUnauthorizedResponse()
  @ApiParam({
    description: 'An shortened url id (uuid)',
    name: 'id',
    type: 'string',
  })
  @ApiBadRequestResponse({
    description: 'Returns "Url does not exists" if you provided an invalid id',
  })
  @ApiResponse({
    status: 413,
    description:
      'Returns "You cannot delete an url that is not yours" if you provided an id that is not yours',
  })
  @ApiOkResponse()
  @Delete('/api/shortener/:id')
  @UseGuards(AuthGuard)
  async deleteURL(@Req() req: RequestAuthenticated) {
    const user = req.user;
    const urlId = req.params.id;
    await this.keyGeneratorService.delete({
      userId: user.id,
      urlId,
    });

    return;
  }
}
