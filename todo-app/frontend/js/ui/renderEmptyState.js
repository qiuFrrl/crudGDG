export function renderEmptyState(container, hasActiveFilter) {
  const box = document.createElement('div');
  box.className = 'state-box';

  const message = document.createElement('p');
  message.textContent = hasActiveFilter
    ? 'Tidak ada tugas yang cocok dengan filter atau pencarian.'
    : 'Belum ada tugas. Tambahkan tugas pertamamu di atas!';

  box.appendChild(message);
  container.appendChild(box);
}
