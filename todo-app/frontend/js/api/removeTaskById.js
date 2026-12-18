import { request } from './request.js';

export function removeTaskById(id) {
  return request(`/tasks/${id}`, {
    method: 'DELETE'
  });
}
