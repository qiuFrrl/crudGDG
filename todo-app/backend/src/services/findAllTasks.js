import { getDatabase } from '../config/database.js';
import { mapTaskRow } from '../utils/mapTaskRow.js';

export function findAllTasks({ status = 'all', search = '', priority = '' } = {}) {
  const db = getDatabase();
  const conditions = [];
  const params = [];

  if (status === 'active') conditions.push('is_completed = 0');
  if (status === 'completed') conditions.push('is_completed = 1');
  if (['low', 'medium', 'high'].includes(priority)) {
    conditions.push('priority = ?');
    params.push(priority);
  }
  if (typeof search === 'string' && search.trim() !== '') {
    const keyword = `%${search.trim()}%`;
    conditions.push('(title LIKE ? OR COALESCE(description, \'\') LIKE ?)');
    params.push(keyword, keyword);
  }

  const whereClause = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '';
  const sql = `SELECT * FROM tasks ${whereClause} ORDER BY is_completed ASC, created_at DESC, id DESC`;
  const rows = db.prepare(sql).all(...params);

  return rows.map(mapTaskRow);
}
