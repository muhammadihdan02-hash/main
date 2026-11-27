import TaskRow from '../components/TaskRow'
import {
  formatDateLong,
  getTodayISO,
  getTomorrowISO,
} from '../data/initialData'

export default function DashboardPage({
  tasks,
  categories,
  settings,
  onToggle,
  onDelete,
  onCompleteToday,
  onNavigate,
}) {
  const today = getTodayISO()
  const tomorrow = getTomorrowISO()

  const categoryMap = Object.fromEntries(categories.map((c) => [c.id, c]))

  const filterVisible = (list) =>
    settings.showCompletedInDashboard ? list : list.filter((t) => !t.done)

  const todayTasks = filterVisible(tasks.filter((t) => t.dueDate === today))
  const tomorrowTasks = filterVisible(tasks.filter((t) => t.dueDate === tomorrow))
  const otherTasks = filterVisible(
    tasks.filter((t) => t.dueDate !== today && t.dueDate !== tomorrow)
  )

  const totalCount = tasks.length
  const doneCount = tasks.filter((t) => t.done).length
  const activeCount = totalCount - doneCount
  const hasActiveToday = tasks.some((t) => t.dueDate === today && !t.done)

  return (
    <div className="space-y-8">
      {/* Greeting */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-[var(--text-primary)]">
            Selamat datang kembali, {settings.userName || 'Ihdan'}!
          </h1>
          <p className="mt-1 text-sm text-[var(--text-secondary)]">
            Ringkasan aktivitas dan jadwal tugas harianmu.
          </p>
        </div>

        <div className="flex gap-2">
          <div className="rounded-xl border border-[var(--border-color)] bg-[var(--bg-surface)] px-3.5 py-2 text-center">
            <div className="text-lg font-bold text-[var(--accent)]">{totalCount}</div>
            <div className="text-[11px] text-[var(--text-secondary)]">Total</div>
          </div>
          <div className="rounded-xl border border-[var(--border-color)] bg-[var(--bg-surface)] px-3.5 py-2 text-center">
            <div className="text-lg font-bold text-[var(--warning)]">{activeCount}</div>
            <div className="text-[11px] text-[var(--text-secondary)]">Aktif</div>
          </div>
          <div className="rounded-xl border border-[var(--border-color)] bg-[var(--bg-surface)] px-3.5 py-2 text-center">
            <div className="text-lg font-bold text-[var(--success)]">{doneCount}</div>
            <div className="text-[11px] text-[var(--text-secondary)]">Selesai</div>
          </div>
        </div>
      </div>

      {/* Today Section */}
      <section>
        <div className="mb-3">
          <h2 className="text-xl font-bold text-[var(--text-primary)]">Hari Ini</h2>
          <p className="text-sm text-[var(--text-secondary)]">
            {formatDateLong(today)}
          </p>
        </div>

        <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-5 shadow-xs">
          <div className="mb-2 text-xs font-semibold tracking-wide text-[var(--text-secondary)] uppercase">
            Daftar Tugas
          </div>

          {todayTasks.length === 0 ? (
            <div className="py-8 text-center text-sm text-[var(--text-secondary)]">
              Belum ada tugas untuk hari ini.
            </div>
          ) : (
            <div>
              {todayTasks.map((task) => (
                <TaskRow
                  key={task.id}
                  task={task}
                  category={categoryMap[task.categoryId]}
                  onToggle={onToggle}
                  onDelete={onDelete}
                />
              ))}
            </div>
          )}

          {/* Action Buttons like reference */}
          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
            <button
              onClick={() => onCompleteToday(today)}
              disabled={!hasActiveToday}
              className="cursor-pointer rounded-xl bg-[var(--accent)] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[var(--accent-hover)] disabled:cursor-not-allowed disabled:opacity-50"
            >
              Selesaikan Hari Ini
            </button>
            <button
              onClick={() => onNavigate('add')}
              className="cursor-pointer rounded-xl border border-[var(--border-color)] bg-[var(--bg-surface)] px-4 py-2.5 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-subtle)]"
            >
              + Tambah tugas baru
            </button>
          </div>
        </div>
      </section>

      {/* Tomorrow Section */}
      <section>
        <div className="mb-3">
          <h2 className="text-xl font-bold text-[var(--text-primary)]">Besok</h2>
          <p className="text-sm text-[var(--text-secondary)]">
            {formatDateLong(tomorrow)}
          </p>
        </div>

        <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-5 shadow-xs">
          <div className="mb-2 text-xs font-semibold tracking-wide text-[var(--text-secondary)] uppercase">
            Agenda Besok
          </div>

          {tomorrowTasks.length === 0 ? (
            <div className="py-6 text-center text-sm text-[var(--text-secondary)]">
              Belum ada tugas terjadwal untuk besok.
            </div>
          ) : (
            <div>
              {tomorrowTasks.map((task) => (
                <TaskRow
                  key={task.id}
                  task={task}
                  category={categoryMap[task.categoryId]}
                  onToggle={onToggle}
                  onDelete={onDelete}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Other Tasks Preview */}
      {otherTasks.length > 0 && (
        <section>
          <div className="mb-3 flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold text-[var(--text-primary)]">
                Tugas Lainnya
              </h2>
              <p className="text-xs text-[var(--text-secondary)]">
                Tugas dengan jadwal mendatang atau tanpa tanggal
              </p>
            </div>
            <button
              onClick={() => onNavigate('all')}
              className="cursor-pointer text-sm font-medium text-[var(--accent)] hover:underline"
            >
              Lihat semua →
            </button>
          </div>

          <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-5 shadow-xs">
            {otherTasks.slice(0, 4).map((task) => (
              <TaskRow
                key={task.id}
                task={task}
                category={categoryMap[task.categoryId]}
                onToggle={onToggle}
                onDelete={onDelete}
              />
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
