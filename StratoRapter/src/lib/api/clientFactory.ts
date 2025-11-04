import { ApiClient } from './apiClient';

let instance: ApiClient | null = null;
export function getApiClient(): ApiClient {
  if (!instance) {
    instance = new ApiClient();
  }
  return instance;
}
