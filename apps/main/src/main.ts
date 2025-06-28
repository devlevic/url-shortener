import { NestFactory } from '@nestjs/core';
import { MainModule } from './main.module';

async function bootstrap() {
  if (!process.env.NEST_PORT) throw new Error('Missing variable NEST_PORT');

  const app = await NestFactory.create(MainModule);
  await app.listen(process.env.NEST_PORT);
}
bootstrap();
