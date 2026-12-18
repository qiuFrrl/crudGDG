import { AppError } from '../utils/AppError.js';

export function validateTaskBody(req, res, next) {
  const { title, description, priority, due_date } = req.body ?? {};
  const errors = [];

  const cleanTitle = typeof title === 'string' ? title.trim() : '';
  if (!cleanTitle) {
    errors.push({ field: 'title', message: 'Judul task wajib diisi' });
  } else if (cleanTitle.length > 150) {
    errors.push({ field: 'title', message: 'Judul task maksimal 150 karakter' });
  }

  if (description !== undefined && description !== null && typeof description !== 'string') {
    errors.push({ field: 'description', message: 'Deskripsi harus berupa teks' });
  }

  const cleanPriority = priority === undefined || priority === '' ? 'medium' : priority;
  if (!['low', 'medium', 'high'].includes(cleanPriority)) {
    errors.push({ field: 'priority', message: 'Prioritas harus low, medium, atau high' });
  }

  const cleanDueDate = due_date === undefined || due_date === '' ? null : due_date;
  if (cleanDueDate !== null) {
    const isValidFormat = typeof cleanDueDate === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(cleanDueDate);
    const parsed = isValidFormat ? new Date(`${cleanDueDate}T00:00:00Z`) : null;
    const isValidDate = parsed && !Number.isNaN(parsed.getTime()) && parsed.toISOString().startsWith(cleanDueDate);
    if (!isValidDate) {
      errors.push({ field: 'due_date', message: 'Format tanggal harus YYYY-MM-DD yang valid' });
    }
  }

  if (errors.length > 0) {
    return next(new AppError('Validasi data gagal', 400, errors));
  }

  const cleanDescription = typeof description === 'string' && description.trim() !== '' ? description.trim() : null;
  req.validatedTask = { title: cleanTitle, description: cleanDescription, priority: cleanPriority, due_date: cleanDueDate };
  return next();
}
