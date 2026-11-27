export const STORAGE_KEYS = {
  TASKS: 'daily-tasks',
  CATEGORIES: 'daily-task-categories',
  SETTINGS: 'daily-task-settings',
}

export const DEFAULT_CATEGORIES = [
  { id: 'personal', name: 'Personal', color: '#10b981' },
  { id: 'work', name: 'Kerja', color: '#f97316' },
  { id: 'study', name: 'Kuliah', color: '#3b82f6' },
  { id: 'project', name: 'Proyek', color: '#d946ef' },
]

export const DEFAULT_SETTINGS = {
  userName: 'Ihdan',
  theme: 'light',
  showCompletedInDashboard: true,
}

export function getTodayISO() {
  const d = new Date()
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${y}-${m}-${day}`
}

export function getTomorrowISO() {
  const d = new Date()
  d.setDate(d.getDate() + 1)
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${y}-${m}-${day}`
}

export function createSampleTasks() {
  const today = getTodayISO()
  const tomorrow = getTomorrowISO()
  return [
    {
      id: 1,
      text: 'Deep Work: Selesaikan tugas harian',
      notes: 'Fokus tanpa distraksi selama 2 jam',
      done: true,
      categoryId: 'personal',
      priority: 'high',
      dueDate: today,
      dueTime: '09:00 - 11:00',
      createdAt: new Date().toISOString(),
    },
    {
      id: 2,
      text: 'Review progress proyek web',
      notes: 'Cek komponen UI dan responsivitas',
      done: false,
      categoryId: 'project',
      priority: 'medium',
      dueDate: today,
      dueTime: '14:00 - 16:00',
      createdAt: new Date().toISOString(),
    },
    {
      id: 3,
      text: 'Rapat koordinasi tim',
      notes: 'Siapkan catatan sprint',
      done: false,
      categoryId: 'work',
      priority: 'high',
      dueDate: tomorrow,
      dueTime: '10:00 - 11:30',
      createdAt: new Date().toISOString(),
    },
  ]
}

export function loadFromStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key)
    if (!raw) return fallback
    const parsed = JSON.parse(raw)
    return parsed ?? fallback
  } catch {
    return fallback
  }
}

export function normalizeTasks(rawTasks) {
  if (!Array.isArray(rawTasks)) return createSampleTasks()
  return rawTasks.map((t) => ({
    id: t.id ?? Date.now() + Math.random(),
    text: t.text ?? '',
    notes: t.notes ?? '',
    done: Boolean(t.done),
    categoryId: t.categoryId ?? 'personal',
    priority: t.priority ?? 'medium',
    dueDate: t.dueDate ?? '',
    dueTime: t.dueTime ?? '',
    createdAt: t.createdAt ?? new Date().toISOString(),
    completedAt: t.completedAt ?? null,
  }))
}

export function formatDateLong(isoDate) {
  if (!isoDate) return 'Tanpa tanggal'
  const [y, m, d] = isoDate.split('-').map(Number)
  const date = new Date(y, m - 1, d)
  return date.toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}
