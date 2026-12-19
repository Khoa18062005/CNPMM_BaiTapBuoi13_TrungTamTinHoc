import { requestJson } from './httpClient';

export async function fetchCourses({ status = 'all' } = {}, options) {
  const query = status === 'open' ? '?status=true' : status === 'closed' ? '?status=false' : '';
  return requestJson(`/api/courses${query}`, options);
}

export async function searchCoursesByName(name, options) {
  const params = new URLSearchParams({ name: name.trim() });
  return requestJson(`/api/courses/search?${params.toString()}`, options);
}

export async function fetchCourseById(id, options) {
  return requestJson(`/api/courses/${encodeURIComponent(String(id).trim())}`, options);
}
