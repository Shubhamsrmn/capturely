import type { ErrorBoundaryProps } from 'expo-router';
import { router, usePathname } from 'expo-router';
import { useEffect, useMemo, useState } from 'react';
import { Linking } from 'react-native';

import { Box } from '../primitives/Box';
import { Screen } from '../primitives/Screen';
import { Stack } from '../primitives/Stack';
import { Text } from '../primitives/Text';
import { Button } from './Button';
import { Card } from './Card';

type ErrorReportStatus = 'idle' | 'submitting' | 'submitted' | 'failed';

type ErrorFallbackProps = ErrorBoundaryProps & {
  onResetApp?: () => Promise<void>;
};

type ErrorReportPayload = {
  message: string;
  name: string;
  pathname: string;
  stack?: string | undefined;
  timestamp: string;
};

const ERROR_REPORT_ENDPOINT = process.env.EXPO_PUBLIC_ERROR_REPORT_ENDPOINT;

function createErrorReportPayload(
  error: Error,
  pathname: string,
): ErrorReportPayload {
  return {
    message: error.message,
    name: error.name,
    pathname,
    stack: error.stack,
    timestamp: new Date().toISOString(),
  };
}

async function postErrorReport(payload: ErrorReportPayload) {
  if (!ERROR_REPORT_ENDPOINT) {
    throw new Error('Error reporting is not configured.');
  }

  const response = await fetch(ERROR_REPORT_ENDPOINT, {
    body: JSON.stringify(payload),
    headers: {
      'Content-Type': 'application/json',
    },
    method: 'POST',
  });

  if (!response.ok) {
    throw new Error(`Error reporting failed with status ${response.status}.`);
  }
}

export function ErrorFallback({
  error,
  onResetApp,
  retry,
}: ErrorFallbackProps) {
  const pathname = usePathname();
  const [reportStatus, setReportStatus] = useState<ErrorReportStatus>('idle');
  const [actionStatus, setActionStatus] = useState<
    'idle' | 'retrying' | 'resetting'
  >('idle');
  const [supportBody, setSupportBody] = useState<string | null>(null);

  useEffect(() => {
    console.error('Route error boundary intercepted an exception.', error);
  }, [error]);

  const payload = useMemo(
    () => createErrorReportPayload(error, pathname),
    [error, pathname],
  );

  useEffect(() => {
    setReportStatus('idle');
    setActionStatus('idle');
    setSupportBody(JSON.stringify(payload, null, 2));
  }, [payload]);

  async function handleRetry() {
    setActionStatus('retrying');

    try {
      await retry();
    } finally {
      setActionStatus('idle');
    }
  }

  async function handleResetApp() {
    setActionStatus('resetting');

    try {
      await (onResetApp ? onResetApp() : retry());
    } finally {
      setActionStatus('idle');
    }
  }

  async function handleReportError() {
    setReportStatus('submitting');

    try {
      await postErrorReport(payload);
      setReportStatus('submitted');
    } catch (reportError) {
      console.error(
        'Unable to report error to tracking endpoint.',
        reportError,
      );
      setReportStatus('failed');
    }
  }

  async function handleEmailFallback() {
    if (!supportBody) {
      return;
    }

    const mailtoUrl = `mailto:?subject=${encodeURIComponent(
      'Capturely error report',
    )}&body=${encodeURIComponent(supportBody)}`;

    try {
      await Linking.openURL(mailtoUrl);
    } catch (linkError) {
      console.error(
        'Unable to open mail composer for error report.',
        linkError,
      );
    }
  }

  return (
    <Screen scroll background="background">
      <Stack className="flex-1" justify="center" space="xl">
        <Stack align="center" space="sm">
          <Text align="center" variant="h2">
            Something went wrong
          </Text>
          <Text align="center" color="secondary">
            We hit an unexpected error on this screen. You can safely retry,
            restart the app state, or send the trace details to support.
          </Text>
        </Stack>

        <Card variant="elevated">
          <Stack space="sm">
            <Text variant="h3">Recovery options</Text>
            <Button
              loading={actionStatus === 'retrying'}
              onPress={handleRetry}
              variant="primary"
            >
              Try again
            </Button>
            <Button
              loading={actionStatus === 'resetting'}
              onPress={handleResetApp}
              variant="secondary"
            >
              Restart app state
            </Button>
          </Stack>
        </Card>

        <Card>
          <Stack space="sm">
            <Text variant="h3">Report this issue</Text>
            <Text color="secondary" variant="bodySmall">
              Route: {pathname}
            </Text>
            <Text color="secondary" variant="bodySmall">
              {error.name}: {error.message}
            </Text>
            <Button
              disabled={!ERROR_REPORT_ENDPOINT || reportStatus === 'submitted'}
              loading={reportStatus === 'submitting'}
              onPress={handleReportError}
              variant="secondary"
            >
              {reportStatus === 'submitted'
                ? 'Report sent'
                : ERROR_REPORT_ENDPOINT
                  ? 'Send error report'
                  : 'Reporting unavailable'}
            </Button>
            {reportStatus === 'failed' ? (
              <Button
                fullWidth={false}
                onPress={handleEmailFallback}
                size="sm"
                variant="ghost"
              >
                Open email draft instead
              </Button>
            ) : null}
          </Stack>
        </Card>

        <Card>
          <Stack space="xs">
            <Text variant="h3">Technical details</Text>
            <Box bg="surface" className="rounded-lg" p="md">
              <Text color="secondary" variant="caption">
                {supportBody}
              </Text>
            </Box>
          </Stack>
        </Card>
      </Stack>
    </Screen>
  );
}

export function RouteErrorBoundary(props: ErrorBoundaryProps) {
  return (
    <ErrorFallback
      {...props}
      onResetApp={async () => {
        router.replace('/');
        await props.retry();
      }}
    />
  );
}
