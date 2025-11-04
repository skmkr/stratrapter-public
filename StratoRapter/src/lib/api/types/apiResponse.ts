import type { operations } from './types';
import { routeMap } from '../generated/routeMap';

export type ApiArgs = {
  path?: Record<string, string>;
  query?: Record<string, string | number | boolean>;
  body?: unknown;
  headers?: Record<string, string>;
};

type SuccessStatus = 200 | 201;

type JsonContent<T> = T extends { content: Record<string, infer V> } ? V : never;

type JsonResponse<P extends keyof operations> = keyof operations[P]['responses'] extends infer R
  ? Extract<R, SuccessStatus> extends infer S
    ? S extends keyof operations[P]['responses']
      ? JsonContent<operations[P]['responses'][S]>
      : never
    : never
  : never;

type BlobResponse<P extends keyof typeof routeMap> = (typeof routeMap)[P] extends {
  responseType: 'blob';
}
  ? Blob
  : never;

export type ApiResponse<P extends keyof typeof routeMap> =
  BlobResponse<P> extends never ? JsonResponse<P & keyof operations> : BlobResponse<P>;
