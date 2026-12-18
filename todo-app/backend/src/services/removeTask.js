import { getDatabase } from '../config/database.js';
import { findTaskById } from './findTaskById.js';

export function removeTask(id) {
  const deletedTask = findTaskById(id);
  const db = getDatabase();

  db.prepare('DELETE FROM tasks WHERE id = ?').run(id);
  return deletedTask;
}
