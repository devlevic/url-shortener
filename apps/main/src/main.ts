import './instrument';

import { NestFactory, Reflector } from '@nestjs/core';
import { MainModule } from './main.module';

import { ClassSerializerInterceptor, ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { SentryExceptionFilter } from './sentry/sentry.filter';

async function bootstrap() {
  if (!process.env.NEST_PORT) throw new Error('Missing variable NEST_PORT');

  const app = await NestFactory.create(MainModule);

  app.useGlobalFilters(new SentryExceptionFilter());
  app.useGlobalPipes(new ValidationPipe({ transform: true, whitelist: true }));
  app.useGlobalInterceptors(
    new ClassSerializerInterceptor(app.get(Reflector), {
      strategy: 'excludeAll',
    }),
  );

  const config = new DocumentBuilder()
    .setTitle('Shortener URL')
    .setDescription('A simple shortener URL')
    .setVersion('0.4.0')
    .addBearerAuth()
    .build();

  const documentFactory = () => SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('docs', app, documentFactory);

  await app.listen(process.env.NEST_PORT);
}

void bootstrap();
