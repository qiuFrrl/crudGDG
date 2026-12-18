export function validateTaskForm({ title, priority, due_date }) {
  const errors = [];
  const cleanTitle = typeof title === 'string' ? title.trim() : '';

  if (!cleanTitle) {
    errors.push({ field: 'title', message: 'Judul tugas wajib diisi' });
  } else if (cleanTitle.length > 150) {
    errors.push({ field: 'title', message: 'Judul tugas maksimal 150 karakter' });
  }

  if (priority && !['low', 'medium', 'high'].includes(priority)) {
    errors.push({ field: 'priority', message: 'Prioritas tidak valid' });
  }

  if (due_date && !/^\d{4}-\d{2}-\d{2}$/.test(due_date)) {
    errors.push({ field: 'due_date', message: 'Format tanggal harus YYYY-MM-DD' });
  }

  return errors;
}
