import { env } from '@/config/env';

export class ApiError extends Error {
  constructor(message, { status = 0, code = 'NETWORK_ERROR', details = null } = {}) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.code = code;
    this.details = details;
  }
}

export async function requestJson(path, { signal } = {}) {
  const url = `${env.apiBaseUrl}${path}`;
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), env.apiTimeoutMs);

  const onExternalAbort = () => controller.abort();
  if (signal) {
    if (signal.aborted) {
      clearTimeout(timeoutId);
      throw new DOMException('Aborted', 'AbortError');
    }
    signal.addEventListener('abort', onExternalAbort, { once: true });
  }

  try {
    const response = await fetch(url, {
      method: 'GET',
      headers: {
        Accept: 'application/json',
      },
      signal: controller.signal,
    });

    const contentType = response.headers.get('content-type') || '';
    const payload = contentType.includes('application/json') ? await response.json() : null;

    if (!response.ok) {
      throw new ApiError(
        payload?.message || payload?.error?.message || `Yêu cầu thất bại (HTTP ${response.status})`,
        {
          status: response.status,
          code: payload?.error?.code || `HTTP_${response.status}`,
          details: payload?.error?.details || null,
        }
      );
    }

    return payload;
  } catch (error) {
    if (error instanceof ApiError) {
      throw error;
    }
    if (error.name === 'AbortError') {
      if (signal?.aborted) {
        throw error;
      }
      throw new ApiError(
        'Máy chủ phản hồi quá lâu (có thể Render đang khởi động sau thời gian ngủ). Vui lòng thử lại.',
        { status: 408, code: 'TIMEOUT' }
      );
    }
    throw new ApiError(
      'Không thể kết nối tới máy chủ Backend. Kiểm tra mạng hoặc trạng thái server.',
      { status: 0, code: 'NETWORK_ERROR' }
    );
  } finally {
    clearTimeout(timeoutId);
    if (signal) {
      signal.removeEventListener('abort', onExternalAbort);
    }
  }
}
