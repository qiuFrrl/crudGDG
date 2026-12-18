export function handleFilter({ store, reloadTasks }) {
  return (patch) => {
    store.setState(patch);
    reloadTasks();
  };
}
