import { getDatabase } from '../config/database.js';
import { findTaskById } from './findTaskById.js';

export function switchTaskStatus(id) {
  const existing = findTaskById(id);
  const nextStatus = existing.is_completed ? 0 : 1;
  const db = getDatabase();

  db.prepare('UPDATE tasks SET is_completed = ? WHERE id = ?').run(nextStatus, id);
  return findTaskById(id);
}
