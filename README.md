# 📋 Daily Task Manager

Web sederhana untuk mencatat dan mengelola tugas harian, dibuat dengan React + Vite + Tailwind CSS.

## ✨ Fitur

- ➕ **Tambah tugas** — ketik lalu klik "Tambah" atau tekan Enter
- ✅ **Tandai selesai** — klik checkbox di samping tugas
- 🗑️ **Hapus tugas** — klik icon hapus
- 🔍 **Filter** — tampilkan Semua / Aktif / Selesai
- 💾 **Simpan otomatis** — data tersimpan di browser (localStorage)
- 📊 **Statistik** — lihat jumlah total, aktif, dan selesai

## 🛠️ Tech Stack

- [React 19](https://react.dev/)
- [Vite 8](https://vite.dev/)
- [Tailwind CSS 4](https://tailwindcss.com/)

## 🚀 Cara Menjalankan

```bash
# Install dependencies
npm install

# Jalankan dev server
npm run dev

# Build untuk production
npm run build
```

## 📁 Struktur Project

```
src/
├── assets/          # Gambar & icon
├── component/
│   ├── TaskInput.jsx   # Form input tugas baru
│   └── TaskItem.jsx    # Komponen per-tugas
├── App.jsx          # Komponen utama
├── App.css          # Custom styles & animasi
├── index.css        # Global styles & theme
└── main.jsx         # Entry point
```

## 👤 Author

**Muhammad Ihdan** — [@muhammadihdan02-hash](https://github.com/muhammadihdan02-hash)
