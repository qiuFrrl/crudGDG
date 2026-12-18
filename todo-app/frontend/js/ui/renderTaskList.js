import { createTaskElement } from './createTaskElement.js';
import { renderEmptyState } from './renderEmptyState.js';
import { renderLoading } from './renderLoading.js';
import { renderError } from './renderError.js';

export function renderTaskList(container, state, callbacks) {
  container.replaceChildren();

  if (state.loading) {
    renderLoading(container);
    return;
  }

  if (state.error) {
    renderError(container, state.error, callbacks.onRetry);
    return;
  }

  if (state.tasks.length === 0) {
    const hasFilter = state.status !== 'all' || Boolean(state.search) || Boolean(state.priority);
    renderEmptyState(container, hasFilter);
    return;
  }

  const fragment = document.createDocumentFragment();
  state.tasks.forEach((task) => {
    fragment.appendChild(createTaskElement(task, callbacks));
  });
  container.appendChild(fragment);
}
