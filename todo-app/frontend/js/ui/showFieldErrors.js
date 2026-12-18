export function showFieldErrors(form, errors = []) {
  const errorMap = new Map(errors.map((err) => [err.field, err.message]));
  const errorNodes = form.querySelectorAll('[data-error-for]');

  errorNodes.forEach((node) => {
    const field = node.dataset.errorFor;
    const message = errorMap.get(field) || '';
    const input = form.elements[field];

    node.textContent = message;
    if (input) {
      input.classList.toggle('is-invalid', Boolean(message));
      input.setAttribute('aria-invalid', message ? 'true' : 'false');
    }
  });
}
