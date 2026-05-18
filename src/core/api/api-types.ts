import type { z } from 'zod';

export type HttpMethod = 'DELETE' | 'GET' | 'PATCH' | 'POST' | 'PUT';

export type ApiRequestOptions<TBody = unknown> = {
  auth?: boolean;
  body?: TBody;
  headers?: HeadersInit;
  method?: HttpMethod;
  signal?: AbortSignal;
};

export type ApiValidationSchema<T> = z.ZodType<T>;

export type ApiClient = {
  delete: <TResponse>(
    path: string,
    schema: ApiValidationSchema<TResponse>,
    options?: Omit<ApiRequestOptions, 'method'>,
  ) => Promise<TResponse>;
  get: <TResponse>(
    path: string,
    schema: ApiValidationSchema<TResponse>,
    options?: Omit<ApiRequestOptions, 'method'>,
  ) => Promise<TResponse>;
  patch: <TResponse, TBody = unknown>(
    path: string,
    body: TBody,
    schema: ApiValidationSchema<TResponse>,
    options?: Omit<ApiRequestOptions<TBody>, 'body' | 'method'>,
  ) => Promise<TResponse>;
  post: <TResponse, TBody = unknown>(
    path: string,
    body: TBody,
    schema: ApiValidationSchema<TResponse>,
    options?: Omit<ApiRequestOptions<TBody>, 'body' | 'method'>,
  ) => Promise<TResponse>;
  put: <TResponse, TBody = unknown>(
    path: string,
    body: TBody,
    schema: ApiValidationSchema<TResponse>,
    options?: Omit<ApiRequestOptions<TBody>, 'body' | 'method'>,
  ) => Promise<TResponse>;
};
