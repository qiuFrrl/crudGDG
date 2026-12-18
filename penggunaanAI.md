# Catatan Penggunaan AI dalam Pengembangan Proyek

Dokumen ini merangkum proses kolaborasi bersama asisten AI dalam merancang dan membangun aplikasi web **JadwalKu (Aplikasi Pengatur Jadwal / To Do List)** secara bertahap.

## 1. Tahap Perencanaan & Arsitektur
- **Penyusunan Struktur Proyek:** Merancang pemisahan penuh antara `backend/` (Node.js, Express, SQLite `better-sqlite3`) dan `frontend/` (HTML, CSS, dan JavaScript native ES Modules tanpa framework atau bundler).
- **Penetapan Prinsip Clean Code:** Menerapkan aturan satu fungsi per file (*named export*), tanggung jawab tunggal per modul, serta pemisahan lapisan `routes`, `controllers`, `services`, `middlewares`, dan `utils` di backend maupun `api`, `state`, `ui`, `handlers`, dan `utils` di frontend.
- **Klarifikasi Kebutuhan:** Menyesuaikan filter UI (status, prioritas, pencarian), mekanisme konfirmasi hapus, serta arah visual aplikasi sebelum penulisan kode dimulai.

## 2. Tahap Pengembangan Backend
- **Konfigurasi & Database:** Membangun modul lingkungan (`env.js`), koneksi SQLite mode WAL (`database.js`), dan skrip migrasi idempoten (`migrate.js`) lengkap dengan *constraint*, indeks (`is_completed`, `created_at`), serta *trigger* pembaruan `updated_at` otomatis.
- **REST API & Keamanan:** Mengimplementasikan endpoint CRUD (`/api/tasks` dan `/api/health`) menggunakan *prepared statement*, validasi input per field (`validateTaskBody.js`), validasi parameter ID (`validateTaskId.js`), pembatasan ukuran body JSON, serta penanganan error terpusat (`errorHandler.js`) tanpa membocorkan *stack trace* pada mode produksi.

## 3. Tahap Pengembangan Frontend
- **Desain Antarmuka:** Mengarahkan tampilan agar tetap minimalis dan responsif dengan palet warna pink lembut (`#fff7fa`, `#ffffff`, `#f2d5e2`, dan aksen `#ec4899`) untuk tata letak desktop maupun mobile (`≤480px`, `≤768px`, `≥1024px`).
- **Modularitas & Keamanan DOM:** Membangun komponen UI yang dapat dipakai ulang (`createTaskElement`, `renderTaskList`, `showToast`, `showFieldErrors`) dengan manipulasi DOM aman (`createElement` dan `textContent` tanpa `innerHTML`), *debounce* pencarian 300 ms, serta pencegahan *double submit*.

## 4. Tahap Dokumentasi & Finalisasi
- Menyiapkan `.gitignore`, file konfigurasi `.env`, `README.md` yang berfokus pada panduan menjalankan aplikasi web, serta dokumen rekap penggunaan AI ini.
