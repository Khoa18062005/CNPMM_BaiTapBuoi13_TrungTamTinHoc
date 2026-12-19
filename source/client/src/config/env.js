const rawBaseUrl = (import.meta.env.VITE_API_BASE_URL || '').trim().replace(/\/+$/, '');
const parsedTimeout = Number.parseInt(import.meta.env.VITE_API_TIMEOUT_MS, 10);

export const env = Object.freeze({
  apiBaseUrl: rawBaseUrl,
  apiTimeoutMs: Number.isInteger(parsedTimeout) && parsedTimeout > 0 ? parsedTimeout : 25000,
  displayEndpoint: rawBaseUrl || 'http://localhost:3000 (Vite proxy)',
});
