import { removeTaskById } from '../api/removeTaskById.js';
import { resetForm } from '../ui/resetForm.js';
import { showToast } from '../ui/showToast.js';

export function handleDelete({ store, form, reloadTasks }) {
  return async (task) => {
    const confirmed = window.confirm(`Hapus tugas "${task.title}"?`);
    if (!confirmed) return;

    try {
      await removeTaskById(task.id);
      if (store.getState().editingTaskId === task.id) {
        store.setState({ editingTaskId: null });
        resetForm(form);
      }
      showToast('Tugas berhasil dihapus');
      await reloadTasks();
    } catch (error) {
      showToast(error.message || 'Gagal menghapus tugas', 'error');
    }
  };
}
