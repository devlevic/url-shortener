import './instrument';

import { NestFactory, Reflector } from '@nestjs/core';

import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { AppModule } from './ioc/app.module';
import { ClassSerializerInterceptor, ValidationPipe } from '@nestjs/common';
import { SentryExceptionFilter } from './shared/sentry/sentry-exception.filter';

async function bootstrap() {
  if (!process.env.NEST_PORT) throw new Error('Missing variable NEST_PORT');

  const app = await NestFactory.create(AppModule);

  app.useGlobalFilters(new SentryExceptionFilter());
  app.useGlobalPipes(new ValidationPipe({ transform: true, whitelist: true }));
  app.useGlobalInterceptors(
    new ClassSerializerInterceptor(app.get(Reflector), {
      strategy: 'excludeAll',
    }),
  );

  // Documentation
  const config = new DocumentBuilder()
    .setTitle('Shortener URL')
    .setDescription('A simple shortener URL')
    .setVersion('0.4.0')
    .addBearerAuth()
    .build();

  const documentFactory = () => SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('docs', app, documentFactory);

  await app.listen(process.env.NEST_PORT ?? 3333);
}

void bootstrap();
