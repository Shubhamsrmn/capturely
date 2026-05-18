import { z } from 'zod';

import { env } from '@/config/env';
import { createAppError } from '@/core/errors/app-error';

import type {
  ApiClient,
  ApiRequestOptions,
  ApiValidationSchema,
} from './api-types';
import { getTokenProvider } from './token-provider';

const ErrorResponseSchema = z
  .object({
    code: z.string().optional(),
    message: z.string().optional(),
  })
  .passthrough();

async function parseJson(response: Response) {
  const text = await response.text();

  if (!text) {
    return null;
  }

  try {
    return JSON.parse(text) as unknown;
  } catch (error) {
    throw createAppError({
      cause: error,
      code: 'UNKNOWN',
      message: 'The server returned invalid JSON.',
      status: response.status,
    });
  }
}

function statusToCode(status: number) {
  if (status === 400) return 'BAD_REQUEST';
  if (status === 401) return 'UNAUTHORIZED';
  if (status === 403) return 'FORBIDDEN';
  if (status === 404) return 'NOT_FOUND';
  if (status >= 500) return 'SERVER_ERROR';

  return 'UNKNOWN';
}

async function request<TResponse, TBody = unknown>(
  path: string,
  schema: ApiValidationSchema<TResponse>,
  options: ApiRequestOptions<TBody> = {},
): Promise<TResponse> {
  const tokenProvider = getTokenProvider();
  const headers = new Headers(options.headers);

  headers.set('Accept', 'application/json');

  if (options.body !== undefined) {
    headers.set('Content-Type', 'application/json');
  }

  if (options.auth !== false) {
    const accessToken = await tokenProvider?.getAccessToken();

    if (accessToken) {
      headers.set('Authorization', `Bearer ${accessToken}`);
    }
  }

  const requestInit: RequestInit = {
    headers,
    method: options.method ?? 'GET',
  };

  if (options.body !== undefined) {
    requestInit.body = JSON.stringify(options.body);
  }

  if (options.signal) {
    requestInit.signal = options.signal;
  }

  const response = await fetch(`${env.apiBaseUrl}${path}`, requestInit);

  if (response.status === 401 && options.auth !== false) {
    const nextTokens = await tokenProvider?.refreshTokens();

    if (nextTokens?.accessToken) {
      return request(path, schema, options);
    }

    await tokenProvider?.clearTokens();
  }

  const payload = await parseJson(response);

  if (!response.ok) {
    const parsedError = ErrorResponseSchema.safeParse(payload);

    throw createAppError({
      code: statusToCode(response.status),
      message:
        parsedError.success && parsedError.data.message
          ? parsedError.data.message
          : 'Request failed.',
      status: response.status,
    });
  }

  const parsed = schema.safeParse(payload);

  if (!parsed.success) {
    throw createAppError({
      cause: parsed.error,
      code: 'VALIDATION_ERROR',
      message: 'The server response did not match the expected contract.',
      status: response.status,
    });
  }

  return parsed.data;
}

export const apiClient: ApiClient = {
  delete: (path, schema, options) =>
    request(path, schema, { ...options, method: 'DELETE' }),
  get: (path, schema, options) =>
    request(path, schema, { ...options, method: 'GET' }),
  patch: (path, body, schema, options) =>
    request(path, schema, { ...options, body, method: 'PATCH' }),
  post: (path, body, schema, options) =>
    request(path, schema, { ...options, body, method: 'POST' }),
  put: (path, body, schema, options) =>
    request(path, schema, { ...options, body, method: 'PUT' }),
};
