import { getDatabase } from '../config/database.js';
import { findTaskById } from './findTaskById.js';

export function modifyTask(id, { title, description = null, priority = 'medium', due_date = null }) {
  findTaskById(id);
  const db = getDatabase();

  db.prepare(`
    UPDATE tasks
    SET title = ?, description = ?, priority = ?, due_date = ?
    WHERE id = ?
  `).run(title, description, priority, due_date, id);

  return findTaskById(id);
}
