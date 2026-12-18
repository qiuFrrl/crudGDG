import { request } from './request.js';

export function fetchTasks({ status = 'all', search = '', priority = '' } = {}) {
  const params = new URLSearchParams();
  if (status) params.set('status', status);
  if (search) params.set('search', search);
  if (priority) params.set('priority', priority);

  const query = params.toString();
  return request(`/tasks${query ? `?${query}` : ''}`);
}
