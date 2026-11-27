import { useState } from 'react'

function TaskInput({ onAdd }) {
  const [text, setText] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    const trimmed = text.trim()
    if (!trimmed) return
    onAdd(trimmed)
    setText('')
  }

  return (
    <form onSubmit={handleSubmit} className="flex gap-3">
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Tambah tugas baru..."
        className="flex-1 rounded-xl bg-[var(--bg-card)] px-4 py-3 text-[var(--text-primary)] placeholder-[var(--text-secondary)] outline-none ring-2 ring-transparent transition-all duration-200 focus:ring-[var(--accent)]"
      />
      <button
        type="submit"
        className="cursor-pointer rounded-xl bg-[var(--accent)] px-6 py-3 font-semibold text-[var(--bg-primary)] transition-all duration-200 hover:bg-[var(--accent-hover)] hover:shadow-lg hover:shadow-[var(--accent)]/20 active:scale-95"
      >
        Tambah
      </button>
    </form>
  )
}

export default TaskInput
