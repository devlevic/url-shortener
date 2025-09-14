import { captureException } from '@sentry/nestjs';
import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
} from '@nestjs/common';
import { Request, Response } from 'express';

interface Exception {
  error: string;
  message: string;
}

@Catch()
export class SentryExceptionFilter implements ExceptionFilter {
  catch(exception: Exception, host: ArgumentsHost) {
    const shouldCaptureOnlyUnhandledExceptions =
      process.env.SENTRY_CATCH_ONLY_UNHANDLED_EXCEPTIONS === '1';

    if (exception instanceof HttpException) {
      if (!shouldCaptureOnlyUnhandledExceptions) captureException(exception);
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

    // is uncaunght exception
    captureException(exception);

    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const request = ctx.getRequest<Request>();

    response.status(500).json({
      statusCode: 500,
      error: exception.error as unknown as string,
      message: exception.message,
      timestamp: new Date().toISOString(),
      path: request.url,
    });
  }
}
