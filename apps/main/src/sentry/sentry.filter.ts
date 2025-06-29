import * as Sentry from '@sentry/nestjs';
import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
} from '@nestjs/common';
import { Request, Response } from 'express';

@Catch()
export class SentryExceptionFilter implements ExceptionFilter {
  catch(exception: any, host: ArgumentsHost) {
    const shouldCaptureOnlyUnhandledExceptions =
      process.env.SENTRY_CATCH_ONLY_UNHANDLED_EXCEPTIONS === '1';

    if (exception instanceof HttpException) {
      if (!shouldCaptureOnlyUnhandledExceptions)
        Sentry.captureException(exception);
      const ctx = host.switchToHttp();
      const response = ctx.getResponse<Response>();
      const request = ctx.getRequest<Request>();
      const status = exception?.getStatus();

      response.status(status).json({
        error: exception.name,
        message: exception.message,
        statusCode: status,
        timestamp: new Date().toISOString(),
        path: request.url,
      });
      return;
    }

    Sentry.captureException(exception);
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const request = ctx.getRequest<Request>();

    response.status(500).json({
      statusCode: 500,
      error: exception.error,
      message: exception.message,
      timestamp: new Date().toISOString(),
      path: request.url,
    });
  }
}
