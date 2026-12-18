import { API_BASE_URL } from '../config.js';

export async function request(endpoint, options = {}) {
  const config = {
    headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
    ...options
  };

  const response = await fetch(`${API_BASE_URL}${endpoint}`, config);
  const payload = await response.json().catch(() => null);

  if (!response.ok || !payload?.success) {
    const error = new Error(payload?.message || 'Permintaan gagal diproses');
    error.status = response.status;
    error.errors = payload?.errors || [];
    throw error;
  }

  return payload;
}
