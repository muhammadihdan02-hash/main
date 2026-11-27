# Daily Task Manager

**Tetap fokus dan atur harimu dengan lebih rapi.**

Daily Task Manager adalah aplikasi web produktivitas yang dirancang untuk membantu pengguna mencatat, mengelompokkan, menjadwalkan, dan memantau tugas harian dalam satu ruang kerja yang bersih.

Dengan 8 halaman terstruktur—mulai dari Dashboard ringkas, Kalender deadline, Kategori warna, hingga Statistik perkembangan dan Pengaturan tema—Daily Task Manager menghadirkan pengalaman manajemen tugas yang lengkap tanpa perlu akun atau database eksternal.

> **Status:** Aktif / Fungsional

## Ringkasan

Mengelola tanggung jawab harian sering kali terasa merepotkan ketika catatan tersebar di berbagai tempat atau aplikasi yang terlalu kompleks.

Daily Task Manager hadir untuk menyederhanakan pengelolaan tugas ke dalam ruang kerja berbasis browser yang cepat. Seluruh data tugas, kategori, dan preferensi tersimpan otomatis di `localStorage`, sehingga tetap terjaga setiap kali halaman dibuka kembali.

Tujuannya adalah membuat perencanaan harian menjadi terstruktur, responsif, dan praktis.

## Fitur

Aplikasi ini terdiri dari **8 halaman utama** yang saling terhubung melalui sidebar navigasi dan kolom pencarian cepat:

- **Dashboard** — Ringkasan tugas hari ini dan besok, sapaan personal, statistik cepat, serta aksi **Selesaikan Hari Ini** dan **+ Tambah tugas baru**.
- **Semua Tugas** — Melihat seluruh tugas dengan fitur pencarian, filter status (**Semua** / **Aktif** / **Selesai**), filter kategori, filter prioritas, serta edit tugas.
- **Tambah Tugas** — Form lengkap untuk membuat tugas baru dengan judul, catatan, tanggal deadline, waktu/sesi, kategori, dan tingkat prioritas (**Tinggi**, **Sedang**, **Rendah**).
- **Kalender** — Kalender bulanan interaktif untuk memantau deadline per tanggal beserta daftar tugas yang melewati deadline.
- **Tugas Selesai** — Arsip khusus tugas yang telah diselesaikan, lengkap dengan opsi mengembalikan status atau menghapus semua tugas selesai sekaligus.
- **Kategori** — Mengelompokkan tugas ke dalam kategori bertitik warna (seperti *Personal*, *Kerja*, *Kuliah*, *Proyek*), membuat kategori baru, atau menghapus kategori.
- **Statistik** — Grafik progres tingkat penyelesaian tugas, ringkasan jumlah tugas, serta breakdown berdasarkan kategori dan prioritas.
- **Pengaturan** — Mengatur tema (**Mode Terang** / **Mode Gelap**), nama pengguna, preferensi tampilan Dashboard, dan reset data ke kondisi awal.

## Tech Stack

### Frontend
- React 19
- Vite 8
- JavaScript
- Tailwind CSS v4 (`@tailwindcss/vite`)

### Tooling & Penyimpanan
- ESLint 10
- Browser `localStorage` API (`daily-tasks`, `daily-task-categories`, `daily-task-settings`)

## Arah Desain

Daily Task Manager mengusung konsep visual yang terinspirasi dari:

- Antarmuka Produktivitas SaaS Modern
- Workspace Minimalis dengan Sidebar Navigasi
- Dukungan Dual-Theme (Terang & Gelap)

Pada **Mode Terang**, tampilan menggunakan latar bersih (`#f8fafc`, `#ffffff`, `#f4f5f7`) dengan aksen biru (`#1d4ed8`) dan badge kategori berwarna. Pada **Mode Gelap**, aplikasi beralih ke palet dark slate (`#0f172a`, `#1e293b`, `#334155`) dengan aksen `#3b82f6` yang nyaman di mata.

## Memulai

### Prasyarat

- Node.js
- npm

### Instalasi

1. Clone repositori ini:

   ```bash
   git clone https://github.com/muhammadihdan02-hash/main.git
   ```

2. Masuk ke direktori project:

   ```bash
   cd main
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Jalankan server pengembangan:

   ```bash
   npm run dev
   ```

### Script yang Tersedia

| Perintah | Deskripsi |
|---|---|
| `npm run dev` | Menjalankan server pengembangan |
| `npm run build` | Melakukan build aplikasi untuk produksi |
| `npm run lint` | Menjalankan pengecekan ESLint |

## Struktur Project

```text
public/
├── favicon.svg
└── icons.svg
src/
├── assets/
├── components/
│   ├── Sidebar.jsx
│   └── TaskRow.jsx
├── data/
│   └── initialData.js
├── pages/
│   ├── DashboardPage.jsx
│   ├── AllTasksPage.jsx
│   ├── AddTaskPage.jsx
│   ├── CalendarPage.jsx
│   ├── CompletedTasksPage.jsx
│   ├── CategoriesPage.jsx
│   ├── StatisticsPage.jsx
│   └── SettingsPage.jsx
├── App.jsx
├── App.css
├── index.css
└── main.jsx
```

## Roadmap

- [x] Setup awal project dengan React + Vite + Tailwind CSS v4
- [x] 8 halaman navigasi lengkap (Dashboard, Semua Tugas, Tambah Tugas, Kalender, Tugas Selesai, Kategori, Statistik, Pengaturan)
- [x] Edit tugas secara langsung
- [x] Prioritas tugas, catatan, dan tenggat waktu
- [x] Pengelompokan kategori dengan warna kustom
- [x] Pilihan tema Terang / Gelap
- [x] Penyimpanan otomatis dengan `localStorage`
- [ ] Ekspor & impor data tugas (JSON / CSV)
- [ ] Notifikasi pengingat deadline

## Tujuan Project

Daily Task Manager dikembangkan sebagai project aplikasi web frontend dengan fokus pada:

- Arsitektur React berbasis komponen dan halaman
- Pengelolaan state menggunakan React hooks (`useState`, `useEffect`)
- Styling utility-first dengan Tailwind CSS v4 dan CSS variables untuk tema
- Penyimpanan data sisi klien menggunakan `localStorage`
- Desain antarmuka yang bersih, terstruktur, dan responsif

## Pembuat

**Muhammad Ihdan** — [@muhammadihdan02-hash](https://github.com/muhammadihdan02-hash)

## Lisensi

Project ini saat ini dikembangkan untuk tujuan pembelajaran dan pengembangan pribadi. Detail lisensi akan ditambahkan di kemudian hari.
