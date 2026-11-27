import { useState } from 'react'
import { getTodayISO } from '../data/initialData'

export default function AddTaskPage({
  categories,
  onAddTask,
  onNavigate,
}) {
  const [text, setText] = useState('')
  const [notes, setNotes] = useState('')
  const [dueDate, setDueDate] = useState(getTodayISO())
  const [dueTime, setDueTime] = useState('')
  const [priority, setPriority] = useState('medium')
  const [categoryId, setCategoryId] = useState(categories[0]?.id || 'personal')
  const [savedBanner, setSavedBanner] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!text.trim()) return

    onAddTask({
      text: text.trim(),
      notes: notes.trim(),
      dueDate,
      dueTime: dueTime.trim(),
      priority,
      categoryId,
    })

    setText('')
    setNotes('')
    setDueTime('')
    setSavedBanner(true)
    setTimeout(() => setSavedBanner(false), 2500)
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[var(--text-primary)]">
          Tambah Tugas
        </h1>
        <p className="mt-1 text-sm text-[var(--text-secondary)]">
          Buat tugas baru lengkap dengan deadline, kategori, dan prioritas.
        </p>
      </div>

      {savedBanner && (
        <div className="flex items-center justify-between rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm font-medium text-emerald-600">
          <span>✓ Tugas berhasil ditambahkan!</span>
          <button
            onClick={() => onNavigate('all')}
            className="cursor-pointer underline"
          >
            Lihat Semua Tugas
          </button>
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        className="space-y-5 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-6 shadow-xs"
      >
        <div>
          <label className="mb-1.5 block text-sm font-semibold text-[var(--text-primary)]">
            Judul Tugas *
          </label>
          <input
            type="text"
            required
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Contoh: Selesaikan laporan mingguan"
            className="w-full rounded-xl border border-[var(--border-color)] bg-[var(--bg-primary)] px-4 py-2.5 text-sm text-[var(--text-primary)] placeholder-[var(--text-secondary)] outline-none focus:border-[var(--accent)]"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-sm font-semibold text-[var(--text-primary)]">
            Catatan (Opsional)
          </label>
          <textarea
            rows={3}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Tambahkan detail atau langkah pengerjaan..."
            className="w-full rounded-xl border border-[var(--border-color)] bg-[var(--bg-primary)] px-4 py-2.5 text-sm text-[var(--text-primary)] placeholder-[var(--text-secondary)] outline-none focus:border-[var(--accent)]"
          />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-sm font-semibold text-[var(--text-primary)]">
              Tanggal Deadline
            </label>
            <input
              type="date"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
              className="w-full rounded-xl border border-[var(--border-color)] bg-[var(--bg-primary)] px-4 py-2.5 text-sm text-[var(--text-primary)] outline-none focus:border-[var(--accent)]"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-semibold text-[var(--text-primary)]">
              Waktu / Sesi (Opsional)
            </label>
            <input
              type="text"
              value={dueTime}
              onChange={(e) => setDueTime(e.target.value)}
              placeholder="Contoh: 09:00 - 11:00"
              className="w-full rounded-xl border border-[var(--border-color)] bg-[var(--bg-primary)] px-4 py-2.5 text-sm text-[var(--text-primary)] placeholder-[var(--text-secondary)] outline-none focus:border-[var(--accent)]"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-sm font-semibold text-[var(--text-primary)]">
              Kategori
            </label>
            <select
              value={categoryId}
              onChange={(e) => setCategoryId(e.target.value)}
              className="w-full rounded-xl border border-[var(--border-color)] bg-[var(--bg-primary)] px-4 py-2.5 text-sm text-[var(--text-primary)] outline-none focus:border-[var(--accent)]"
            >
              {categories.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-semibold text-[var(--text-primary)]">
              Prioritas
            </label>
            <select
              value={priority}
              onChange={(e) => setPriority(e.target.value)}
              className="w-full rounded-xl border border-[var(--border-color)] bg-[var(--bg-primary)] px-4 py-2.5 text-sm text-[var(--text-primary)] outline-none focus:border-[var(--accent)]"
            >
              <option value="high">Tinggi</option>
              <option value="medium">Sedang</option>
              <option value="low">Rendah</option>
            </select>
          </div>
        </div>

        <div className="flex flex-wrap justify-end gap-3 pt-2">
          <button
            type="button"
            onClick={() => onNavigate('dashboard')}
            className="cursor-pointer rounded-xl border border-[var(--border-color)] bg-[var(--bg-surface)] px-5 py-2.5 text-sm font-semibold text-[var(--text-primary)] hover:bg-[var(--bg-subtle)]"
          >
            Kembali ke Dashboard
          </button>
          <button
            type="submit"
            className="cursor-pointer rounded-xl bg-[var(--accent)] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[var(--accent-hover)]"
          >
            Simpan Tugas
          </button>
        </div>
      </form>
    </div>
  )
}
