import { useState } from 'react'
import TaskRow from '../components/TaskRow'

export default function AllTasksPage({
  tasks,
  categories,
  searchQuery,
  onSearchChange,
  onToggle,
  onDelete,
  onUpdateTask,
  onNavigate,
}) {
  const [statusFilter, setStatusFilter] = useState('all')
  const [categoryFilter, setCategoryFilter] = useState('all')
  const [priorityFilter, setPriorityFilter] = useState('all')
  const [editingTask, setEditingTask] = useState(null)

  const categoryMap = Object.fromEntries(categories.map((c) => [c.id, c]))

  const filtered = tasks.filter((t) => {
    if (statusFilter === 'active' && t.done) return false
    if (statusFilter === 'done' && !t.done) return false
    if (categoryFilter !== 'all' && t.categoryId !== categoryFilter) return false
    if (priorityFilter !== 'all' && t.priority !== priorityFilter) return false
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase()
      const matchText = t.text.toLowerCase().includes(q)
      const matchNotes = (t.notes || '').toLowerCase().includes(q)
      if (!matchText && !matchNotes) return false
    }
    return true
  })

  const handleSaveEdit = (e) => {
    e.preventDefault()
    if (!editingTask || !editingTask.text.trim()) return
    onUpdateTask(editingTask.id, {
      ...editingTask,
      text: editingTask.text.trim(),
    })
    setEditingTask(null)
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-[var(--text-primary)]">
            Semua Tugas
          </h1>
          <p className="mt-1 text-sm text-[var(--text-secondary)]">
            Menampilkan {filtered.length} dari {tasks.length} tugas.
          </p>
        </div>
        <button
          onClick={() => onNavigate('add')}
          className="cursor-pointer rounded-xl bg-[var(--accent)] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[var(--accent-hover)]"
        >
          + Tambah Tugas
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-4">
        <div className="flex gap-1 rounded-xl bg-[var(--bg-subtle)] p-1">
          {[
            { key: 'all', label: 'Semua' },
            { key: 'active', label: 'Aktif' },
            { key: 'done', label: 'Selesai' },
          ].map((item) => (
            <button
              key={item.key}
              onClick={() => setStatusFilter(item.key)}
              className={`cursor-pointer rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                statusFilter === item.key
                  ? 'bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-xs'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          className="rounded-xl border border-[var(--border-color)] bg-[var(--bg-surface)] px-3 py-1.5 text-xs font-medium text-[var(--text-primary)] outline-none"
        >
          <option value="all">Semua Kategori</option>
          {categories.map((cat) => (
            <option key={cat.id} value={cat.id}>
              {cat.name}
            </option>
          ))}
        </select>

        <select
          value={priorityFilter}
          onChange={(e) => setPriorityFilter(e.target.value)}
          className="rounded-xl border border-[var(--border-color)] bg-[var(--bg-surface)] px-3 py-1.5 text-xs font-medium text-[var(--text-primary)] outline-none"
        >
          <option value="all">Semua Prioritas</option>
          <option value="high">Prioritas Tinggi</option>
          <option value="medium">Prioritas Sedang</option>
          <option value="low">Prioritas Rendah</option>
        </select>

        {searchQuery && (
          <button
            onClick={() => onSearchChange('')}
            className="cursor-pointer rounded-lg bg-[var(--bg-subtle)] px-2.5 py-1 text-xs text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
          >
            Reset pencarian: "{searchQuery}" ✕
          </button>
        )}
      </div>

      {/* Edit Modal */}
      {editingTask && (
        <form
          onSubmit={handleSaveEdit}
          className="space-y-4 rounded-2xl border border-[var(--accent)] bg-[var(--bg-surface)] p-5 shadow-sm"
        >
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold text-[var(--text-primary)]">
              Edit Tugas
            </h2>
            <button
              type="button"
              onClick={() => setEditingTask(null)}
              className="cursor-pointer text-xs text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            >
              Batal
            </button>
          </div>

          <input
            type="text"
            value={editingTask.text}
            onChange={(e) =>
              setEditingTask({ ...editingTask, text: e.target.value })
            }
            placeholder="Judul tugas"
            className="w-full rounded-xl border border-[var(--border-color)] bg-[var(--bg-primary)] px-3.5 py-2 text-sm text-[var(--text-primary)] outline-none focus:border-[var(--accent)]"
          />

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <input
              type="date"
              value={editingTask.dueDate || ''}
              onChange={(e) =>
                setEditingTask({ ...editingTask, dueDate: e.target.value })
              }
              className="rounded-xl border border-[var(--border-color)] bg-[var(--bg-primary)] px-3 py-2 text-sm text-[var(--text-primary)] outline-none"
            />
            <select
              value={editingTask.categoryId}
              onChange={(e) =>
                setEditingTask({ ...editingTask, categoryId: e.target.value })
              }
              className="rounded-xl border border-[var(--border-color)] bg-[var(--bg-primary)] px-3 py-2 text-sm text-[var(--text-primary)] outline-none"
            >
              {categories.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.name}
                </option>
              ))}
            </select>
            <select
              value={editingTask.priority}
              onChange={(e) =>
                setEditingTask({ ...editingTask, priority: e.target.value })
              }
              className="rounded-xl border border-[var(--border-color)] bg-[var(--bg-primary)] px-3 py-2 text-sm text-[var(--text-primary)] outline-none"
            >
              <option value="high">Tinggi</option>
              <option value="medium">Sedang</option>
              <option value="low">Rendah</option>
            </select>
          </div>

          <div className="flex justify-end gap-2">
            <button
              type="submit"
              className="cursor-pointer rounded-xl bg-[var(--accent)] px-4 py-2 text-sm font-semibold text-white hover:bg-[var(--accent-hover)]"
            >
              Simpan Perubahan
            </button>
          </div>
        </form>
      )}

      {/* List */}
      <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-5 shadow-xs">
        {filtered.length === 0 ? (
          <div className="py-12 text-center text-sm text-[var(--text-secondary)]">
            Tidak ada tugas yang sesuai dengan filter.
          </div>
        ) : (
          filtered.map((task) => (
            <TaskRow
              key={task.id}
              task={task}
              category={categoryMap[task.categoryId]}
              onToggle={onToggle}
              onDelete={onDelete}
              onEdit={setEditingTask}
            />
          ))
        )}
      </div>
    </div>
  )
}
