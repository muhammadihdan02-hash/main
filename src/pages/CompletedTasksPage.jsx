import TaskRow from '../components/TaskRow'

export default function CompletedTasksPage({
  tasks,
  categories,
  onToggle,
  onDelete,
  onClearCompleted,
}) {
  const categoryMap = Object.fromEntries(categories.map((c) => [c.id, c]))
  const completed = tasks.filter((t) => t.done)

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-[var(--text-primary)]">
            Tugas Selesai
          </h1>
          <p className="mt-1 text-sm text-[var(--text-secondary)]">
            {completed.length} tugas telah diselesaikan.
          </p>
        </div>

        {completed.length > 0 && (
          <button
            onClick={onClearCompleted}
            className="cursor-pointer rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-2 text-sm font-semibold text-[var(--danger)] transition-colors hover:bg-red-500/20"
          >
            Hapus Semua Selesai
          </button>
        )}
      </div>

      <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-5 shadow-xs">
        {completed.length === 0 ? (
          <div className="py-12 text-center text-sm text-[var(--text-secondary)]">
            Belum ada tugas yang selesai. Centang tugas untuk memindahkannya ke sini.
          </div>
        ) : (
          completed.map((task) => (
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
    </div>
  )
}
