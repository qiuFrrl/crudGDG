import { getDatabase } from '../config/database.js';
import { findTaskById } from './findTaskById.js';

export function insertTask({ title, description = null, priority = 'medium', due_date = null }) {
  const db = getDatabase();
  const stmt = db.prepare(`
    INSERT INTO tasks (title, description, priority, due_date)
    VALUES (?, ?, ?, ?)
  `);

  const result = stmt.run(title, description, priority, due_date);
  return findTaskById(result.lastInsertRowid);
}
