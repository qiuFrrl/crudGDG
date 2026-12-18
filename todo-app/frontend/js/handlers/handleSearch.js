import { debounce } from '../utils/debounce.js';

export function handleSearch({ store, reloadTasks }) {
  return debounce((search) => {
    store.setState({ search: search.trim() });
    reloadTasks();
  }, 300);
}
