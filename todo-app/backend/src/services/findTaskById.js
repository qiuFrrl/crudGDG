import { getDatabase } from '../config/database.js';
import { AppError } from '../utils/AppError.js';
import { mapTaskRow } from '../utils/mapTaskRow.js';

export function findTaskById(id) {
  const db = getDatabase();
  const row = db.prepare('SELECT * FROM tasks WHERE id = ?').get(id);

  if (!row) {
    throw new AppError('Task tidak ditemukan', 404);
  }

  return mapTaskRow(row);
}
