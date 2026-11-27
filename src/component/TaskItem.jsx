function TaskItem({ task, onToggle, onDelete }) {
  return (
    <div className={`task-enter flex items-center gap-3 rounded-xl bg-[var(--bg-card)] px-4 py-3 transition-all duration-200 hover:bg-[var(--bg-card)]/80 ${task.done ? 'opacity-60' : ''}`}>
      <input
        type="checkbox"
        checked={task.done}
        onChange={() => onToggle(task.id)}
        className="checkbox-custom"
      />
      <span
        className={`flex-1 text-base transition-all duration-200 ${task.done ? 'text-[var(--text-secondary)] line-through' : 'text-[var(--text-primary)]'}`}
      >
        {task.text}
      </span>
      <button
        onClick={() => onDelete(task.id)}
        className="cursor-pointer rounded-lg bg-transparent p-1.5 text-[var(--text-secondary)] transition-all duration-200 hover:bg-[var(--danger)]/20 hover:text-[var(--danger)]"
        title="Hapus tugas"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="3 6 5 6 21 6"></polyline>
          <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
          <line x1="10" y1="11" x2="10" y2="17"></line>
          <line x1="14" y1="11" x2="14" y2="17"></line>
        </svg>
      </button>
    </div>
  )
}

export default TaskItem
