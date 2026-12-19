import { requestJson } from './httpClient';

export async function fetchCenterInfo(options) {
  return requestJson('/api/center', options);
}
