import { NestFactory } from '@nestjs/core';
import { MainModule } from './main.module';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  if (!process.env.NEST_PORT) throw new Error('Missing variable NEST_PORT');

  const app = await NestFactory.create(MainModule);

  app.useGlobalPipes(new ValidationPipe());

  await app.listen(process.env.NEST_PORT);
}
bootstrap();
