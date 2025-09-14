import { ApiProperty } from '@nestjs/swagger';
import { Expose } from 'class-transformer';
import { IsString } from 'class-validator';

export class SignInResponseDto {
  @Expose()
  @ApiProperty()
  @IsString()
  token: string;
}
