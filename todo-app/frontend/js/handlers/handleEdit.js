import { fillForm } from '../ui/fillForm.js';

export function handleEdit({ store, form }) {
  return (task) => {
    store.setState({ editingTaskId: task.id });
    fillForm(form, task);
  };
}
