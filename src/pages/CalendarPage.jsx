import { useState } from 'react'
import TaskRow from '../components/TaskRow'
import { formatDateLong, getTodayISO } from '../data/initialData'

const DAY_NAMES = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab']

export default function CalendarPage({
  tasks,
  categories,
  onToggle,
  onDelete,
}) {
  const todayISO = getTodayISO()
  const now = new Date()
  const [viewYear, setViewYear] = useState(now.getFullYear())
  const [viewMonth, setViewMonth] = useState(now.getMonth())
  const [selectedDate, setSelectedDate] = useState(todayISO)

  const categoryMap = Object.fromEntries(categories.map((c) => [c.id, c]))

  const firstDayOfMonth = new Date(viewYear, viewMonth, 1).getDay()
  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate()

  const monthLabel = new Date(viewYear, viewMonth, 1).toLocaleDateString('id-ID', {
    month: 'long',
    year: 'numeric',
  })

  const prevMonth = () => {
    if (viewMonth === 0) {
      setViewYear((y) => y - 1)
      setViewMonth(11)
    } else {
      setViewMonth((m) => m - 1)
    }
  }

  const nextMonth = () => {
    if (viewMonth === 11) {
      setViewYear((y) => y + 1)
      setViewMonth(0)
    } else {
      setViewMonth((m) => m + 1)
    }
  }

  const tasksByDate = {}
  for (const t of tasks) {
    if (!t.dueDate) continue
    if (!tasksByDate[t.dueDate]) tasksByDate[t.dueDate] = []
    tasksByDate[t.dueDate].push(t)
  }

  const selectedTasks = tasksByDate[selectedDate] || []
  const overdueTasks = tasks.filter(
    (t) => !t.done && t.dueDate && t.dueDate < todayISO
  )

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[var(--text-primary)]">
          Kalender Deadline
        </h1>
        <p className="mt-1 text-sm text-[var(--text-secondary)]">
          Pantau jadwal dan tenggat waktu tugas berdasarkan tanggal.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        {/* Calendar Grid */}
        <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-5 shadow-xs xl:col-span-2">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-base font-bold capitalize text-[var(--text-primary)]">
              {monthLabel}
            </h2>
            <div className="flex gap-1.5">
              <button
                onClick={prevMonth}
                className="cursor-pointer rounded-lg border border-[var(--border-color)] px-3 py-1 text-sm text-[var(--text-primary)] hover:bg-[var(--bg-subtle)]"
              >
                ←
              </button>
              <button
                onClick={() => {
                  setViewYear(now.getFullYear())
                  setViewMonth(now.getMonth())
                  setSelectedDate(todayISO)
                }}
                className="cursor-pointer rounded-lg border border-[var(--border-color)] px-3 py-1 text-xs font-semibold text-[var(--text-primary)] hover:bg-[var(--bg-subtle)]"
              >
                Hari Ini
              </button>
              <button
                onClick={nextMonth}
                className="cursor-pointer rounded-lg border border-[var(--border-color)] px-3 py-1 text-sm text-[var(--text-primary)] hover:bg-[var(--bg-subtle)]"
              >
                →
              </button>
            </div>
          </div>

          <div className="grid grid-cols-7 gap-1 text-center text-xs font-semibold text-[var(--text-secondary)]">
            {DAY_NAMES.map((d) => (
              <div key={d} className="py-2">
                {d}
              </div>
            ))}
          </div>

          <div className="grid grid-cols-7 gap-1">
            {Array.from({ length: firstDayOfMonth }).map((_, idx) => (
              <div key={`empty-${idx}`} className="h-16 rounded-xl" />
            ))}

            {Array.from({ length: daysInMonth }).map((_, idx) => {
              const day = idx + 1
              const iso = `${viewYear}-${String(viewMonth + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`
              const dayTasks = tasksByDate[iso] || []
              const isSelected = selectedDate === iso
              const isToday = iso === todayISO

              return (
                <button
                  key={iso}
                  onClick={() => setSelectedDate(iso)}
                  className={`flex h-16 cursor-pointer flex-col items-start justify-between rounded-xl border p-2 text-left transition-colors ${
                    isSelected
                      ? 'border-[var(--accent)] bg-[var(--accent-soft)]'
                      : 'border-transparent hover:bg-[var(--bg-subtle)]'
                  }`}
                >
                  <span
                    className={`flex h-6 w-6 items-center justify-center rounded-full text-xs font-semibold ${
                      isToday
                        ? 'bg-[var(--accent)] text-white'
                        : 'text-[var(--text-primary)]'
                    }`}
                  >
                    {day}
                  </span>

                  {dayTasks.length > 0 && (
                    <div className="flex w-full items-center gap-1">
                      {dayTasks.slice(0, 3).map((t) => (
                        <span
                          key={t.id}
                          className="h-1.5 w-1.5 rounded-full"
                          style={{
                            backgroundColor:
                              categoryMap[t.categoryId]?.color || 'var(--accent)',
                          }}
                        />
                      ))}
                      {dayTasks.length > 3 && (
                        <span className="text-[10px] text-[var(--text-secondary)]">
                          +{dayTasks.length - 3}
                        </span>
                      )}
                    </div>
                  )}
                </button>
              )
            })}
          </div>
        </div>

        {/* Selected Date Detail */}
        <div className="space-y-4">
          <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-5 shadow-xs">
            <h3 className="text-base font-bold text-[var(--text-primary)]">
              {formatDateLong(selectedDate)}
            </h3>
            <p className="mb-3 text-xs text-[var(--text-secondary)]">
              {selectedTasks.length} tugas pada tanggal ini
            </p>

            {selectedTasks.length === 0 ? (
              <div className="py-6 text-center text-sm text-[var(--text-secondary)]">
                Tidak ada deadline pada tanggal ini.
              </div>
            ) : (
              selectedTasks.map((task) => (
                <TaskRow
                  key={task.id}
                  task={task}
                  category={categoryMap[task.categoryId]}
                  onToggle={onToggle}
                  onDelete={onDelete}
                />
              ))
            )}
          </div>

          {overdueTasks.length > 0 && (
            <div className="rounded-2xl border border-red-500/30 bg-[var(--bg-surface)] p-5 shadow-xs">
              <h3 className="text-sm font-bold text-[var(--danger)]">
                Melewati Deadline ({overdueTasks.length})
              </h3>
              <div className="mt-2">
                {overdueTasks.map((task) => (
                  <TaskRow
                    key={task.id}
                    task={task}
                    category={categoryMap[task.categoryId]}
                    onToggle={onToggle}
                    onDelete={onDelete}
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
