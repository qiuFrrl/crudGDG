import { formatDate } from '../utils/formatDate.js';
import { isOverdue } from '../utils/isOverdue.js';

const PRIORITY_LABELS = { low: 'Rendah', medium: 'Sedang', high: 'Tinggi' };

export function createTaskElement(task, { onToggle, onEdit, onDelete }) {
  const item = document.createElement('article');
  item.className = `task-item${task.is_completed ? ' is-completed' : ''}`;

  const main = document.createElement('div');
  main.className = 'task-main';

  const toggleLabel = document.createElement('label');
  toggleLabel.className = 'task-toggle-label';
  const checkbox = document.createElement('input');
  checkbox.type = 'checkbox';
  checkbox.className = 'task-checkbox';
  checkbox.checked = task.is_completed;
  checkbox.setAttribute('aria-label', `Tandai "${task.title}" ${task.is_completed ? 'belum selesai' : 'selesai'}`);
  checkbox.addEventListener('change', () => onToggle(task.id));
  toggleLabel.appendChild(checkbox);

  const content = document.createElement('div');
  content.className = 'task-content';
  const title = document.createElement('h3');
  title.className = 'task-title';
  title.textContent = task.title;
  content.appendChild(title);

  if (task.description) {
    const desc = document.createElement('p');
    desc.className = 'task-description';
    desc.textContent = task.description;
    content.appendChild(desc);
  }

  const meta = document.createElement('div');
  meta.className = 'task-meta';
  const priorityWrap = document.createElement('span');
  priorityWrap.className = 'task-priority';
  const dot = document.createElement('span');
  dot.className = `priority-dot priority-dot--${task.priority}`;
  dot.setAttribute('aria-hidden', 'true');
  const priorityText = document.createElement('span');
  priorityText.textContent = `Prioritas ${PRIORITY_LABELS[task.priority] || task.priority}`;
  priorityWrap.append(dot, priorityText);
  meta.appendChild(priorityWrap);

  if (task.due_date) {
    const due = document.createElement('span');
    const overdue = isOverdue(task.due_date, task.is_completed);
    due.className = `task-due${overdue ? ' is-overdue' : ''}`;
    due.textContent = `${overdue ? 'Terlambat: ' : 'Tenggat: '}${formatDate(task.due_date)}`;
    meta.appendChild(due);
  }

  content.appendChild(meta);
  main.append(toggleLabel, content);

  const actions = document.createElement('div');
  actions.className = 'task-actions';
  const editBtn = document.createElement('button');
  editBtn.type = 'button';
  editBtn.className = 'btn-icon';
  editBtn.textContent = 'Ubah';
  editBtn.setAttribute('aria-label', `Ubah tugas ${task.title}`);
  editBtn.addEventListener('click', () => onEdit(task));

  const deleteBtn = document.createElement('button');
  deleteBtn.type = 'button';
  deleteBtn.className = 'btn-icon btn-icon--danger';
  deleteBtn.textContent = 'Hapus';
  deleteBtn.setAttribute('aria-label', `Hapus tugas ${task.title}`);
  deleteBtn.addEventListener('click', () => onDelete(task));

  actions.append(editBtn, deleteBtn);
  item.append(main, actions);
  return item;
}
