import { request } from './request.js';

export function patchToggleTask(id) {
  return request(`/tasks/${id}/toggle`, {
    method: 'PATCH'
  });
}
