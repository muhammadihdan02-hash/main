import { useState } from 'react'

export default function SettingsPage({
  settings,
  onUpdateSettings,
  onResetData,
}) {
  const [nameInput, setNameInput] = useState(settings.userName || 'Ihdan')
  const [savedNotice, setSavedNotice] = useState(false)

  const handleSaveName = (e) => {
    e.preventDefault()
    onUpdateSettings({ userName: nameInput.trim() || 'Ihdan' })
    setSavedNotice(true)
    setTimeout(() => setSavedNotice(false), 2000)
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[var(--text-primary)]">
          Pengaturan
        </h1>
        <p className="mt-1 text-sm text-[var(--text-secondary)]">
          Atur tema tampilan, profil pengguna, dan preferensi aplikasi.
        </p>
      </div>

      {/* Theme */}
      <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-6 shadow-xs">
        <h2 className="text-base font-bold text-[var(--text-primary)]">
          Tema Tampilan
        </h2>
        <p className="mt-1 text-sm text-[var(--text-secondary)]">
          Pilih mode terang yang bersih atau mode gelap untuk kenyamanan mata.
        </p>

        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <button
            onClick={() => onUpdateSettings({ theme: 'light' })}
            className={`flex cursor-pointer items-center justify-between rounded-xl border p-4 text-left transition-all ${
              settings.theme === 'light'
                ? 'border-[var(--accent)] bg-[var(--accent-soft)]'
                : 'border-[var(--border-color)] hover:bg-[var(--bg-subtle)]'
            }`}
          >
            <div>
              <div className="font-semibold text-[var(--text-primary)]">
                ☀️ Mode Terang
              </div>
              <div className="text-xs text-[var(--text-secondary)]">
                Tampilan putih bersih & minimalis
              </div>
            </div>
            {settings.theme === 'light' && (
              <span className="text-xs font-bold text-[var(--accent)]">Aktif</span>
            )}
          </button>

          <button
            onClick={() => onUpdateSettings({ theme: 'dark' })}
            className={`flex cursor-pointer items-center justify-between rounded-xl border p-4 text-left transition-all ${
              settings.theme === 'dark'
                ? 'border-[var(--accent)] bg-[var(--accent-soft)]'
                : 'border-[var(--border-color)] hover:bg-[var(--bg-subtle)]'
            }`}
          >
            <div>
              <div className="font-semibold text-[var(--text-primary)]">
                🌙 Mode Gelap
              </div>
              <div className="text-xs text-[var(--text-secondary)]">
                Dark slate nyaman untuk malam hari
              </div>
            </div>
            {settings.theme === 'dark' && (
              <span className="text-xs font-bold text-[var(--accent)]">Aktif</span>
            )}
          </button>
        </div>
      </div>

      {/* User Profile */}
      <form
        onSubmit={handleSaveName}
        className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-6 shadow-xs"
      >
        <h2 className="text-base font-bold text-[var(--text-primary)]">
          Profil Pengguna
        </h2>
        <p className="mt-1 text-sm text-[var(--text-secondary)]">
          Nama yang ditampilkan pada sapaan di halaman Dashboard.
        </p>

        <div className="mt-4 flex flex-wrap gap-3">
          <input
            type="text"
            value={nameInput}
            onChange={(e) => setNameInput(e.target.value)}
            placeholder="Nama kamu"
            className="min-w-52 flex-1 rounded-xl border border-[var(--border-color)] bg-[var(--bg-primary)] px-4 py-2 text-sm text-[var(--text-primary)] outline-none focus:border-[var(--accent)]"
          />
          <button
            type="submit"
            className="cursor-pointer rounded-xl bg-[var(--accent)] px-5 py-2 text-sm font-semibold text-white hover:bg-[var(--accent-hover)]"
          >
            Simpan Nama
          </button>
        </div>

        {savedNotice && (
          <p className="mt-2 text-xs font-medium text-[var(--success)]">
            ✓ Nama berhasil diperbarui!
          </p>
        )}
      </form>

      {/* Dashboard Preference */}
      <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-6 shadow-xs">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h2 className="text-base font-bold text-[var(--text-primary)]">
              Tampilkan Tugas Selesai di Dashboard
            </h2>
            <p className="mt-0.5 text-sm text-[var(--text-secondary)]">
              Tampilkan tugas yang sudah dicentang di daftar Hari Ini & Besok.
            </p>
          </div>
          <input
            type="checkbox"
            checked={Boolean(settings.showCompletedInDashboard)}
            onChange={(e) =>
              onUpdateSettings({ showCompletedInDashboard: e.target.checked })
            }
            className="checkbox-square"
          />
        </div>
      </div>

      {/* Reset Data */}
      <div className="rounded-2xl border border-red-500/30 bg-[var(--bg-surface)] p-6 shadow-xs">
        <h2 className="text-base font-bold text-[var(--danger)]">
          Reset Data Aplikasi
        </h2>
        <p className="mt-1 text-sm text-[var(--text-secondary)]">
          Kembalikan semua tugas, kategori, dan pengaturan ke kondisi awal.
        </p>
        <button
          onClick={onResetData}
          className="mt-4 cursor-pointer rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-2 text-sm font-semibold text-[var(--danger)] hover:bg-red-500/20"
        >
          Reset ke Data Awal
        </button>
      </div>
    </div>
  )
}
