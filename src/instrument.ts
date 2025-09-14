import * as Sentry from '@sentry/nestjs';
import { nodeProfilingIntegration } from '@sentry/profiling-node';

function initSentry() {
  const isDisabled = process.env.DISABLE_SENTRY === '1';

  if (isDisabled) return;

  Sentry.init({
    dsn: process.env.SENTRY_DSN,
    integrations: [nodeProfilingIntegration()],
    environment: process.env.NODE_ENV,
    tracesSampleRate: 1.0,
    profilesSampleRate: 1.0,
    profileLifecycle: 'trace',
    sendDefaultPii: true,
  });
}

initSentry();
