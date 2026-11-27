import { formatDateLong } from '../data/initialData'

const PRIORITY_STYLES = {
  high: { label: 'Tinggi', cls: 'bg-red-500/10 text-red-500' },
  medium: { label: 'Sedang', cls: 'bg-amber-500/10 text-amber-500' },
  low: { label: 'Rendah', cls: 'bg-emerald-500/10 text-emerald-500' },
}

export default function TaskRow({
  task,
  category,
  onToggle,
  onDelete,
  onEdit,
}) {
  const priority = PRIORITY_STYLES[task.priority] ?? PRIORITY_STYLES.medium

  return (
    <div className="task-enter group flex items-start justify-between gap-3 border-b border-[var(--border-color)] py-3.5 last:border-b-0">
      <div className="flex min-w-0 flex-1 items-start gap-3">
        <input
          type="checkbox"
          checked={task.done}
          onChange={() => onToggle(task.id)}
          className="checkbox-square mt-0.5"
          aria-label={`Tandai ${task.text}`}
        />

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`text-sm font-medium transition-colors ${
                task.done
                  ? 'text-[var(--text-secondary)] line-through'
                  : 'text-[var(--text-primary)]'
              }`}
            >
              {task.text}
            </span>
            {task.dueTime && (
              <span className="text-xs text-[var(--text-secondary)]">
                ({task.dueTime})
              </span>
            )}
          </div>

          {task.notes && (
            <p className="mt-0.5 truncate text-xs text-[var(--text-secondary)]">
              {task.notes}
            </p>
          )}

          <div className="mt-2 flex flex-wrap items-center gap-2">
            {category && (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--bg-subtle)] px-2.5 py-0.5 text-xs font-medium text-[var(--text-secondary)]">
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: category.color }}
                />
                {category.name}
              </span>
            )}

            <span
              className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${priority.cls}`}
            >
              {priority.label}
            </span>

            {task.dueDate && (
              <span className="text-xs text-[var(--text-secondary)]">
                📅 {formatDateLong(task.dueDate)}
              </span>
            )}
          </div>
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-1 opacity-100 transition-opacity sm:opacity-0 sm:group-hover:opacity-100">
        {onEdit && (
          <button
            onClick={() => onEdit(task)}
            className="cursor-pointer rounded-lg p-1.5 text-xs text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)]"
            title="Edit tugas"
          >
            ✏️
          </button>
        )}
        {onDelete && (
          <button
            onClick={() => onDelete(task.id)}
            className="cursor-pointer rounded-lg p-1.5 text-xs text-[var(--text-secondary)] hover:bg-red-500/10 hover:text-[var(--danger)]"
            title="Hapus tugas"
          >
            🗑️
          </button>
        )}
      </div>
    </div>
  )
}
