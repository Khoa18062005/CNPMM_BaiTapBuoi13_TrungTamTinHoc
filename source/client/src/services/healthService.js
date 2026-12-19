import { requestJson } from './httpClient';

export async function fetchHealth(options) {
  return requestJson('/health', options);
}
