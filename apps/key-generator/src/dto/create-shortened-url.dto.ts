import { IsString } from 'class-validator';

export class CreateShortenedUrlDto {
  @IsString()
  url: string;
}
