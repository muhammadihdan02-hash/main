import { useState } from 'react'
import TaskRow from '../components/TaskRow'

const COLOR_OPTIONS = [
  '#10b981',
  '#f97316',
  '#3b82f6',
  '#d946ef',
  '#ef4444',
  '#eab308',
  '#06b6d4',
]

export default function CategoriesPage({
  tasks,
  categories,
  selectedCategoryId,
  onSelectCategory,
  onAddCategory,
  onDeleteCategory,
  onToggle,
  onDelete,
}) {
  const [name, setName] = useState('')
  const [color, setColor] = useState(COLOR_OPTIONS[0])

  const activeCategory =
    categories.find((c) => c.id === selectedCategoryId) || categories[0]
  const categoryTasks = activeCategory
    ? tasks.filter((t) => t.categoryId === activeCategory.id)
    : []

  const handleCreate = (e) => {
    e.preventDefault()
    if (!name.trim()) return
    onAddCategory({ name: name.trim(), color })
    setName('')
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[var(--text-primary)]">
          Kategori
        </h1>
        <p className="mt-1 text-sm text-[var(--text-secondary)]">
          Kelompokkan tugas ke dalam ruang kerja sesuai fokusmu.
        </p>
      </div>

      {/* Create Category */}
      <form
        onSubmit={handleCreate}
        className="flex flex-wrap items-center gap-3 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-4 shadow-xs"
      >
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Nama kategori baru..."
          className="min-w-48 flex-1 rounded-xl border border-[var(--border-color)] bg-[var(--bg-primary)] px-3.5 py-2 text-sm text-[var(--text-primary)] outline-none focus:border-[var(--accent)]"
        />

        <div className="flex items-center gap-1.5">
          {COLOR_OPTIONS.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setColor(c)}
              className={`h-6 w-6 cursor-pointer rounded-full transition-transform ${
                color === c ? 'scale-110 ring-2 ring-[var(--text-primary)] ring-offset-2' : ''
              }`}
              style={{ backgroundColor: c }}
              aria-label={`Pilih warna ${c}`}
            />
          ))}
        </div>

        <button
          type="submit"
          className="cursor-pointer rounded-xl bg-[var(--accent)] px-4 py-2 text-sm font-semibold text-white hover:bg-[var(--accent-hover)]"
        >
          + Buat Kategori
        </button>
      </form>

      {/* Category Cards */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {categories.map((cat) => {
          const count = tasks.filter((t) => t.categoryId === cat.id).length
          const doneCount = tasks.filter(
            (t) => t.categoryId === cat.id && t.done
          ).length
          const isSelected = activeCategory?.id === cat.id

          return (
            <div
              key={cat.id}
              onClick={() => onSelectCategory(cat.id)}
              className={`cursor-pointer rounded-2xl border p-4 transition-all ${
                isSelected
                  ? 'border-[var(--accent)] bg-[var(--accent-soft)]'
                  : 'border-[var(--border-color)] bg-[var(--bg-surface)] hover:bg-[var(--bg-subtle)]'
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span
                    className="h-3 w-3 rounded-full"
                    style={{ backgroundColor: cat.color }}
                  />
                  <span className="font-semibold text-[var(--text-primary)]">
                    {cat.name}
                  </span>
                </div>

                {categories.length > 1 && (
                  <button
                    onClick={(e) => {
                      e.stopPropagation()
                      onDeleteCategory(cat.id)
                    }}
                    className="cursor-pointer rounded px-1.5 py-0.5 text-xs text-[var(--text-secondary)] hover:bg-red-500/10 hover:text-[var(--danger)]"
                    title="Hapus kategori"
                  >
                    ✕
                  </button>
                )}
              </div>

              <div className="mt-2 text-xs text-[var(--text-secondary)]">
                {count} tugas ({doneCount} selesai)
              </div>
            </div>
          )
        })}
      </div>

      {/* Tasks in Active Category */}
      {activeCategory && (
        <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-5 shadow-xs">
          <div className="mb-3 flex items-center gap-2">
            <span
              className="h-3 w-3 rounded-full"
              style={{ backgroundColor: activeCategory.color }}
            />
            <h2 className="text-base font-bold text-[var(--text-primary)]">
              Tugas di {activeCategory.name}
            </h2>
          </div>

          {categoryTasks.length === 0 ? (
            <div className="py-8 text-center text-sm text-[var(--text-secondary)]">
              Belum ada tugas di kategori ini.
            </div>
          ) : (
            categoryTasks.map((task) => (
              <TaskRow
                key={task.id}
                task={task}
                category={activeCategory}
                onToggle={onToggle}
                onDelete={onDelete}
              />
            ))
          )}
        </div>
      )}
    </div>
  )
}
