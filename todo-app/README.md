> **Catatan Konfigurasi:** File `backend/.env` sengaja disertakan ke repositori GitHub karena proyek ini tidak menyimpan password, API key, atau kredensial sensitif apa pun (database memakai file SQLite lokal). Dengan begitu, aplikasi dapat langsung dijalankan setelah di-clone tanpa perlu konfigurasi manual.

# JadwalKu — Cara Menjalankan Aplikasi Web

Ikuti langkah berikut secara berurutan di terminal (PowerShell / Command Prompt / Terminal VS Code):

## 1. Pastikan Node.js Sudah Terpasang
Cek di terminal dengan perintah:
```bash
node -v
```
Jika muncul nomor versi (minimal `v18.x.x`), lanjut ke langkah 2.  
Jika belum terpasang, download dan install **Node.js LTS** di [nodejs.org](https://nodejs.org/).

## 2. Masuk ke Folder Backend
Jika posisi terminal berada di folder `todo-app`, jalankan:
```bash
cd backend
```

## 3. Install Dependensi
Jalankan perintah berikut (hanya perlu dilakukan sekali):
```bash
npm install
```

## 4. Jalankan Server
Jalankan server pengembangan dengan perintah:
```bash
npm run dev
```
Jika berhasil, akan muncul pesan:
```text
Server berjalan di http://localhost:3000
```
*(Biarkan terminal tetap terbuka selama web digunakan. Tekan `Ctrl + C` untuk menghentikan server.)*

## 5. Buka di Browser
Buka browser dan kunjungi alamat:
```text
http://localhost:3000
```

Aplikasi **JadwalKu** siap digunakan. Semua data tugas tersimpan otomatis di database SQLite (`backend/data/todo.db`).
