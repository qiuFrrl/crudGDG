import { fetchTasks } from './api/fetchTasks.js';
import { createStore } from './state/store.js';
import { renderTaskList } from './ui/renderTaskList.js';
import { resetForm } from './ui/resetForm.js';
import { handleSubmit } from './handlers/handleSubmit.js';
import { handleToggle } from './handlers/handleToggle.js';
import { handleEdit } from './handlers/handleEdit.js';
import { handleDelete } from './handlers/handleDelete.js';
import { handleFilter } from './handlers/handleFilter.js';
import { handleSearch } from './handlers/handleSearch.js';

export function initApp() {
  const form = document.getElementById('task-form');
  const cancelBtn = document.getElementById('cancel-edit-btn');
  const taskListEl = document.getElementById('task-list');
  const searchInput = document.getElementById('search-input');
  const prioritySelect = document.getElementById('priority-filter');
  const filterTabs = document.querySelectorAll('.filter-tab');

  const store = createStore({
    tasks: [], status: 'all', search: '', priority: '',
    editingTaskId: null, loading: false, error: null, submitting: false
  });

  async function reloadTasks() {
    const { status, search, priority } = store.getState();
    store.setState({ loading: true, error: null });
    try {
      const response = await fetchTasks({ status, search, priority });
      store.setState({ tasks: response.data || [], loading: false });
    } catch (error) {
      store.setState({ error: error.message || 'Gagal memuat tugas', loading: false });
    }
  }

  const callbacks = {
    onToggle: handleToggle({ reloadTasks }),
    onEdit: handleEdit({ store, form }),
    onDelete: handleDelete({ store, form, reloadTasks }),
    onRetry: reloadTasks
  };

  store.subscribe((state) => renderTaskList(taskListEl, state, callbacks));
  form.addEventListener('submit', handleSubmit({ store, form, reloadTasks }));
  cancelBtn.addEventListener('click', () => {
    store.setState({ editingTaskId: null });
    resetForm(form);
  });

  const onFilter = handleFilter({ store, reloadTasks });
  filterTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      filterTabs.forEach((btn) => {
        const active = btn === tab;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-pressed', String(active));
      });
      onFilter({ status: tab.dataset.status });
    });
  });

  prioritySelect.addEventListener('change', (e) => onFilter({ priority: e.target.value }));
  const onSearch = handleSearch({ store, reloadTasks });
  searchInput.addEventListener('input', (e) => onSearch(e.target.value));
  reloadTasks();
}

document.addEventListener('DOMContentLoaded', initApp);
