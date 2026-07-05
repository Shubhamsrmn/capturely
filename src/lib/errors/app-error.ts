export type AppErrorCode =
  | 'BAD_REQUEST'
  | 'UNAUTHORIZED'
  | 'FORBIDDEN'
  | 'NOT_FOUND'
  | 'VALIDATION_ERROR'
  | 'NETWORK_ERROR'
  | 'SERVER_ERROR'
  | 'UNKNOWN';

export type AppError = {
  code: AppErrorCode;
  message: string;
  status?: number;
  cause?: unknown;
};

export function createAppError(error: AppError): AppError {
  return error;
}

export function normalizeUnknownError(error: unknown): AppError {
  if (typeof error === 'object' && error !== null && 'code' in error) {
    return error as AppError;
  }

  if (error instanceof Error) {
    return createAppError({
      cause: error,
      code: 'UNKNOWN',
      message: error.message,
    });
  }

  return createAppError({
    cause: error,
    code: 'UNKNOWN',
    message: 'Something went wrong.',
  });
}
