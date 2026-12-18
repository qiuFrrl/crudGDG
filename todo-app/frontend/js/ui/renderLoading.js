export function renderLoading(container) {
  const box = document.createElement('div');
  box.className = 'state-box';
  box.setAttribute('aria-busy', 'true');

  const message = document.createElement('p');
  message.textContent = 'Memuat daftar tugas...';

  box.appendChild(message);
  container.appendChild(box);
}
