# Daily Task Manager

**Tetap fokus dan atur harimu dengan lebih rapi.**

Daily Task Manager adalah aplikasi web ringan yang dirancang untuk membantu pengguna mencatat, melacak, dan menyelesaikan tugas harian dalam satu ruang kerja yang bersih.

Mulai dari menambahkan daftar tugas baru, memfilter berdasarkan status, hingga memantau progres secara real-time, Daily Task Manager menyediakan tampilan bebas gangguan agar tetap produktif tanpa perlu akun atau database eksternal.

> **Status:** Aktif / Fungsional

## Ringkasan

Mengelola tanggung jawab harian sering kali terasa merepotkan ketika catatan tersebar di berbagai tempat atau aplikasi yang terlalu kompleks.

Daily Task Manager hadir untuk menyederhanakan pengelolaan tugas ke dalam ruang kerja berbasis browser yang cepat. Seluruh data tersimpan otomatis di `localStorage`, sehingga daftar tugas tetap terjaga setiap kali halaman dibuka kembali.

Tujuannya adalah membuat perencanaan harian menjadi sederhana, responsif, dan praktis.

## Fitur

Fitur yang sudah tersedia meliputi:

- **Tambah Tugas** — Tambahkan tugas baru dengan cepat melalui form input dengan menekan tombol **Tambah** atau tombol Enter, lengkap dengan pemangkasan spasi kosong otomatis.
- **Tandai Selesai** — Ubah status tugas menjadi selesai atau aktif menggunakan checkbox melingkar kustom dengan efek coret dan redup.
- **Hapus Tugas & Hapus Selesai** — Hapus tugas satu per satu atau bersihkan seluruh tugas yang sudah selesai sekaligus (**Hapus selesai**).
- **Filter Status** — Pindah tampilan antara **Semua**, **Aktif**, dan **Selesai**, lengkap dengan pesan kondisi kosong yang kontekstual.
- **Statistik Tugas Real-Time** — Lihat ringkasan jumlah tugas **Total**, **Aktif**, dan **Selesai** secara langsung.
- **Penyimpanan Lokal Otomatis** — Menyimpan dan memuat ulang daftar tugas secara otomatis di browser menggunakan `localStorage` (`daily-tasks`).
- **Animasi Halus** — Animasi masuk yang lembut saat tugas ditambahkan serta transisi interaktif saat hover dan klik.

## Tech Stack

### Frontend
- React 19
- Vite 8
- JavaScript
- Tailwind CSS v4 (`@tailwindcss/vite`)

### Tooling & Penyimpanan
- ESLint 10
- Browser `localStorage` API

## Arah Desain

Daily Task Manager mengusung konsep visual yang terinspirasi dari:

- Dark Slate Minimalism
- Antarmuka Produktivitas Modern
- Desain Utilitas yang Bersih

Tampilan menggunakan palet warna dark slate (`#0f172a`, `#1e293b`, `#334155`), tipografi system sans-serif yang bersih, serta aksen sky-blue (`#38bdf8`), emerald (`#34d399`), dan coral (`#f87171`) agar pengguna tetap fokus pada daftar tugasnya.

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
├── component/
│   ├── TaskInput.jsx
│   └── TaskItem.jsx
├── App.jsx
├── App.css
├── index.css
└── main.jsx
```

## Roadmap

- [x] Setup awal project dengan React + Vite + Tailwind CSS v4
- [x] Tambah dan hapus tugas
- [x] Toggle status selesai pada tugas
- [x] Statistik tugas real-time (Total, Aktif, Selesai)
- [x] Filter status (Semua, Aktif, Selesai) dan hapus tugas selesai sekaligus
- [x] Penyimpanan otomatis dengan `localStorage`
- [ ] Edit teks tugas secara langsung
- [ ] Prioritas tugas & tenggat waktu
- [ ] Pilihan tema terang / gelap

## Tujuan Project

Daily Task Manager dikembangkan sebagai project aplikasi web frontend dengan fokus pada:

- Arsitektur React berbasis komponen
- Pengelolaan state menggunakan React hooks (`useState`, `useEffect`)
- Styling utility-first dengan Tailwind CSS v4
- Penyimpanan data sisi klien menggunakan `localStorage`
- Desain antarmuka yang bersih dan responsif

## Pembuat

**Muhammad Ihdan** — [@muhammadihdan02-hash](https://github.com/muhammadihdan02-hash)

## Lisensi

Project ini saat ini dikembangkan untuk tujuan pembelajaran dan pengembangan pribadi. Detail lisensi akan ditambahkan di kemudian hari.
