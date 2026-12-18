import { postTask } from '../api/postTask.js';
import { putTask } from '../api/putTask.js';
import { resetForm } from '../ui/resetForm.js';
import { showFieldErrors } from '../ui/showFieldErrors.js';
import { showToast } from '../ui/showToast.js';
import { validateTaskForm } from '../utils/validateTaskForm.js';

export function handleSubmit({ store, form, reloadTasks }) {
  return async (event) => {
    event.preventDefault();
    if (store.getState().submitting) return;

    const payload = {
      title: form.elements.title.value,
      description: form.elements.description.value.trim() || null,
      priority: form.elements.priority.value,
      due_date: form.elements.due_date.value || null
    };

    const validationErrors = validateTaskForm(payload);
    showFieldErrors(form, validationErrors);
    if (validationErrors.length > 0) return;

    const submitBtn = form.querySelector('#submit-btn');
    const { editingTaskId } = store.getState();
    store.setState({ submitting: true });
    if (submitBtn) submitBtn.disabled = true;

    try {
      if (editingTaskId) {
        await putTask(editingTaskId, payload);
        showToast('Tugas berhasil diperbarui');
      } else {
        await postTask(payload);
        showToast('Tugas berhasil ditambahkan');
      }
      store.setState({ editingTaskId: null });
      resetForm(form);
      await reloadTasks();
    } catch (error) {
      if (error.errors?.length) showFieldErrors(form, error.errors);
      showToast(error.message || 'Gagal menyimpan tugas', 'error');
    } finally {
      store.setState({ submitting: false });
      if (submitBtn) submitBtn.disabled = false;
    }
  };
}
