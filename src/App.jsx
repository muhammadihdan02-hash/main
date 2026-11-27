import { useState, useEffect } from 'react'
import './App.css'
import TaskInput from './component/TaskInput'
import TaskItem from './component/TaskItem'

const STORAGE_KEY = 'daily-tasks'

function loadTasks() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    return saved ? JSON.parse(saved) : []
  } catch {
    return []
  }
}

function App() {
  const [tasks, setTasks] = useState(loadTasks)
  const [filter, setFilter] = useState('all') // 'all' | 'active' | 'done'

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
  }, [tasks])

  const addTask = (text) => {
    const newTask = {
      id: Date.now(),
      text,
      done: false,
      createdAt: new Date().toISOString(),
    }
    setTasks((prev) => [newTask, ...prev])
  }

  const toggleTask = (id) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t))
    )
  }

  const deleteTask = (id) => {
    setTasks((prev) => prev.filter((t) => t.id !== id))
  }

  const clearDone = () => {
    setTasks((prev) => prev.filter((t) => !t.done))
  }

  const filteredTasks = tasks.filter((t) => {
    if (filter === 'active') return !t.done
    if (filter === 'done') return t.done
    return true
  })

  const totalTasks = tasks.length
  const doneTasks = tasks.filter((t) => t.done).length
  const activeTasks = totalTasks - doneTasks

  return (
    <div className="mx-auto flex min-h-screen max-w-xl flex-col px-4 py-8">
      {/* Header */}
      <header className="mb-8 text-center">
        <h1 className="mb-2 text-3xl font-bold tracking-tight">
          📋 Daily Task Manager
        </h1>
        <p className="text-[var(--text-secondary)]">
          Catat, kelola, dan selesaikan tugas harianmu
        </p>
      </header>

      {/* Input */}
      <div className="mb-6">
        <TaskInput onAdd={addTask} />
      </div>

      {/* Stats */}
      <div className="mb-4 flex gap-3">
        <div className="flex-1 rounded-xl bg-[var(--bg-secondary)] px-4 py-3 text-center">
          <div className="text-2xl font-bold text-[var(--accent)]">{totalTasks}</div>
          <div className="text-xs text-[var(--text-secondary)]">Total</div>
        </div>
        <div className="flex-1 rounded-xl bg-[var(--bg-secondary)] px-4 py-3 text-center">
          <div className="text-2xl font-bold text-amber-400">{activeTasks}</div>
          <div className="text-xs text-[var(--text-secondary)]">Aktif</div>
        </div>
        <div className="flex-1 rounded-xl bg-[var(--bg-secondary)] px-4 py-3 text-center">
          <div className="text-2xl font-bold text-[var(--success)]">{doneTasks}</div>
          <div className="text-xs text-[var(--text-secondary)]">Selesai</div>
        </div>
      </div>

      {/* Filter */}
      <div className="mb-4 flex items-center justify-between">
        <div className="flex gap-1 rounded-xl bg-[var(--bg-secondary)] p-1">
          {[
            { key: 'all', label: 'Semua' },
            { key: 'active', label: 'Aktif' },
            { key: 'done', label: 'Selesai' },
          ].map((f) => (
            <button
              key={f.key}
              onClick={() => setFilter(f.key)}
              className={`cursor-pointer rounded-lg px-3 py-1.5 text-sm font-medium transition-all duration-200 ${
                filter === f.key
                  ? 'bg-[var(--accent)] text-[var(--bg-primary)]'
                  : 'bg-transparent text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
        {doneTasks > 0 && (
          <button
            onClick={clearDone}
            className="cursor-pointer rounded-lg bg-transparent px-3 py-1.5 text-sm text-[var(--danger)] transition-all duration-200 hover:bg-[var(--danger)]/10"
          >
            Hapus selesai
          </button>
        )}
      </div>

      {/* Task List */}
      <div className="flex flex-1 flex-col gap-2">
        {filteredTasks.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center py-16 text-center">
            <div className="mb-3 text-5xl">
              {filter === 'done' ? '🎯' : filter === 'active' ? '🎉' : '📝'}
            </div>
            <p className="text-[var(--text-secondary)]">
              {filter === 'done'
                ? 'Belum ada tugas yang selesai'
                : filter === 'active'
                  ? 'Semua tugas sudah selesai!'
                  : 'Belum ada tugas. Yuk tambah tugas baru!'}
            </p>
          </div>
        ) : (
          filteredTasks.map((task) => (
            <TaskItem
              key={task.id}
              task={task}
              onToggle={toggleTask}
              onDelete={deleteTask}
            />
          ))
        )}
      </div>

      {/* Footer */}
      <footer className="mt-8 text-center text-sm text-[var(--text-secondary)]">
        Data tersimpan otomatis di browser kamu 💾
      </footer>
    </div>
  )
}

export default App
