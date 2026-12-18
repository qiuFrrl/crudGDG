import { showFieldErrors } from './showFieldErrors.js';

export function resetForm(form) {
  form.reset();
  form.elements.priority.value = 'medium';
  showFieldErrors(form, []);

  const heading = document.getElementById('form-heading');
  const submitBtn = document.getElementById('submit-btn');
  const cancelBtn = document.getElementById('cancel-edit-btn');

  if (heading) heading.textContent = 'Tambah Tugas Baru';
  if (submitBtn) submitBtn.textContent = 'Simpan Tugas';
  if (cancelBtn) cancelBtn.hidden = true;
}
