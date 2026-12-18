export function fillForm(form, task) {
  form.elements.title.value = task.title || '';
  form.elements.description.value = task.description || '';
  form.elements.priority.value = task.priority || 'medium';
  form.elements.due_date.value = task.due_date || '';

  const heading = document.getElementById('form-heading');
  const submitBtn = document.getElementById('submit-btn');
  const cancelBtn = document.getElementById('cancel-edit-btn');

  if (heading) heading.textContent = 'Ubah Tugas';
  if (submitBtn) submitBtn.textContent = 'Perbarui Tugas';
  if (cancelBtn) cancelBtn.hidden = false;

  form.elements.title.focus();
}
