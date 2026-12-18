export function renderError(container, message, onRetry) {
  const box = document.createElement('div');
  box.className = 'state-box';

  const text = document.createElement('p');
  text.textContent = message || 'Gagal memuat daftar tugas.';

  const retryBtn = document.createElement('button');
  retryBtn.type = 'button';
  retryBtn.className = 'btn btn-secondary';
  retryBtn.textContent = 'Coba Lagi';
  retryBtn.addEventListener('click', onRetry);

  box.append(text, retryBtn);
  container.appendChild(box);
}
