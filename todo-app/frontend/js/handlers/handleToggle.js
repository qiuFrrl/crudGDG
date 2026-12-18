import { patchToggleTask } from '../api/patchToggleTask.js';
import { showToast } from '../ui/showToast.js';

export function handleToggle({ reloadTasks }) {
  return async (id) => {
    try {
      const response = await patchToggleTask(id);
      const isDone = response.data?.is_completed;
      showToast(isDone ? 'Tugas ditandai selesai' : 'Tugas ditandai aktif');
      await reloadTasks();
    } catch (error) {
      showToast(error.message || 'Gagal mengubah status tugas', 'error');
      await reloadTasks();
    }
  };
}
