import { getTodayISO } from '../data/initialData'

export default function StatisticsPage({ tasks, categories }) {
  const total = tasks.length
  const done = tasks.filter((t) => t.done).length
  const active = total - done
  const todayISO = getTodayISO()
  const overdue = tasks.filter(
    (t) => !t.done && t.dueDate && t.dueDate < todayISO
  ).length

  const completionRate = total > 0 ? Math.round((done / total) * 100) : 0

  const priorityCounts = [
    { key: 'high', label: 'Prioritas Tinggi', color: '#ef4444' },
    { key: 'medium', label: 'Prioritas Sedang', color: '#f59e0b' },
    { key: 'low', label: 'Prioritas Rendah', color: '#10b981' },
  ].map((p) => {
    const count = tasks.filter((t) => t.priority === p.key).length
    const pct = total > 0 ? Math.round((count / total) * 100) : 0
    return { ...p, count, pct }
  })

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[var(--text-primary)]">
          Statistik
        </h1>
        <p className="mt-1 text-sm text-[var(--text-secondary)]">
          Pantau perkembangan dan produktivitas penyelesaian tugasmu.
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-5 shadow-xs">
          <div className="text-xs font-medium text-[var(--text-secondary)]">
            Total Tugas
          </div>
          <div className="mt-1 text-3xl font-bold text-[var(--text-primary)]">
            {total}
          </div>
        </div>
        <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-5 shadow-xs">
          <div className="text-xs font-medium text-[var(--text-secondary)]">
            Tugas Aktif
          </div>
          <div className="mt-1 text-3xl font-bold text-[var(--accent)]">
            {active}
          </div>
        </div>
        <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-5 shadow-xs">
          <div className="text-xs font-medium text-[var(--text-secondary)]">
            Selesai
          </div>
          <div className="mt-1 text-3xl font-bold text-[var(--success)]">
            {done}
          </div>
        </div>
        <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-5 shadow-xs">
          <div className="text-xs font-medium text-[var(--text-secondary)]">
            Melewati Deadline
          </div>
          <div className="mt-1 text-3xl font-bold text-[var(--danger)]">
            {overdue}
          </div>
        </div>
      </div>

      {/* Overall Progress */}
      <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-6 shadow-xs">
        <div className="mb-2 flex items-center justify-between">
          <h2 className="text-base font-bold text-[var(--text-primary)]">
            Tingkat Penyelesaian
          </h2>
          <span className="text-lg font-bold text-[var(--accent)]">
            {completionRate}%
          </span>
        </div>
        <div className="h-3 w-full overflow-hidden rounded-full bg-[var(--bg-subtle)]">
          <div
            className="h-full rounded-full bg-[var(--accent)] transition-all duration-300"
            style={{ width: `${completionRate}%` }}
          />
        </div>
        <p className="mt-2 text-xs text-[var(--text-secondary)]">
          {done} dari {total} tugas telah diselesaikan.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Breakdown by Category */}
        <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-6 shadow-xs">
          <h2 className="mb-4 text-base font-bold text-[var(--text-primary)]">
            Berdasarkan Kategori
          </h2>
          <div className="space-y-4">
            {categories.map((cat) => {
              const catTotal = tasks.filter((t) => t.categoryId === cat.id).length
              const catDone = tasks.filter(
                (t) => t.categoryId === cat.id && t.done
              ).length
              const pct = catTotal > 0 ? Math.round((catDone / catTotal) * 100) : 0

              return (
                <div key={cat.id}>
                  <div className="mb-1 flex items-center justify-between text-sm">
                    <span className="flex items-center gap-2 font-medium text-[var(--text-primary)]">
                      <span
                        className="h-2.5 w-2.5 rounded-full"
                        style={{ backgroundColor: cat.color }}
                      />
                      {cat.name}
                    </span>
                    <span className="text-xs text-[var(--text-secondary)]">
                      {catDone}/{catTotal} selesai
                    </span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-[var(--bg-subtle)]">
                    <div
                      className="h-full rounded-full transition-all duration-300"
                      style={{
                        width: `${pct}%`,
                        backgroundColor: cat.color,
                      }}
                    />
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Breakdown by Priority */}
        <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-6 shadow-xs">
          <h2 className="mb-4 text-base font-bold text-[var(--text-primary)]">
            Berdasarkan Prioritas
          </h2>
          <div className="space-y-4">
            {priorityCounts.map((item) => (
              <div key={item.key}>
                <div className="mb-1 flex items-center justify-between text-sm">
                  <span className="font-medium text-[var(--text-primary)]">
                    {item.label}
                  </span>
                  <span className="text-xs text-[var(--text-secondary)]">
                    {item.count} tugas ({item.pct}%)
                  </span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-[var(--bg-subtle)]">
                  <div
                    className="h-full rounded-full transition-all duration-300"
                    style={{
                      width: `${item.pct}%`,
                      backgroundColor: item.color,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
