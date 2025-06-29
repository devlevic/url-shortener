import { DynamicModule, Module, Provider } from '@nestjs/common';
import { APP_FILTER } from '@nestjs/core';
import { SentryGlobalFilter, SentryModule } from '@sentry/nestjs/setup';

@Module({})
export class SentryWrapperModule {
  static forRoot(): DynamicModule {
    const isDisabled = process.env.DISABLE_SENTRY === '1';
    const providers: Provider[] = [];

    if (isDisabled) {
      return {
        module: SentryWrapperModule,
        providers: [],
        exports: [],
      };
    }

    if (process.env.SENTRY_CATCH_ONLY_UNHANDLED_EXCEPTIONS !== '1')
      providers.push({ provide: APP_FILTER, useClass: SentryGlobalFilter });

    return {
      providers: providers,
      module: SentryModule,
      imports: [SentryModule.forRoot()],
      exports: [SentryModule],
    };
  }
}
