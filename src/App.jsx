import { useState, useEffect } from 'react'
import './App.css'
import Sidebar from './components/Sidebar'
import DashboardPage from './pages/DashboardPage'
import AllTasksPage from './pages/AllTasksPage'
import AddTaskPage from './pages/AddTaskPage'
import CalendarPage from './pages/CalendarPage'
import CompletedTasksPage from './pages/CompletedTasksPage'
import CategoriesPage from './pages/CategoriesPage'
import StatisticsPage from './pages/StatisticsPage'
import SettingsPage from './pages/SettingsPage'
import {
  STORAGE_KEYS,
  DEFAULT_CATEGORIES,
  DEFAULT_SETTINGS,
  createSampleTasks,
  loadFromStorage,
  normalizeTasks,
} from './data/initialData'

function App() {
  const [activePage, setActivePage] = useState('dashboard')
  const [mobileOpen, setMobileOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')

  const [tasks, setTasks] = useState(() => {
    const raw = loadFromStorage(STORAGE_KEYS.TASKS, null)
    return raw ? normalizeTasks(raw) : createSampleTasks()
  })

  const [categories, setCategories] = useState(() =>
    loadFromStorage(STORAGE_KEYS.CATEGORIES, DEFAULT_CATEGORIES)
  )

  const [settings, setSettings] = useState(() => ({
    ...DEFAULT_SETTINGS,
    ...loadFromStorage(STORAGE_KEYS.SETTINGS, DEFAULT_SETTINGS),
  }))

  const [selectedCategoryId, setSelectedCategoryId] = useState(
    () => categories[0]?.id || 'personal'
  )

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.TASKS, JSON.stringify(tasks))
  }, [tasks])

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.CATEGORIES, JSON.stringify(categories))
  }, [categories])

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(settings))
    document.documentElement.setAttribute('data-theme', settings.theme)
  }, [settings])

  const addTask = (taskInput) => {
    const newTask = {
      id: Date.now(),
      text: taskInput.text,
      notes: taskInput.notes || '',
      done: false,
      categoryId: taskInput.categoryId || categories[0]?.id || 'personal',
      priority: taskInput.priority || 'medium',
      dueDate: taskInput.dueDate || '',
      dueTime: taskInput.dueTime || '',
      createdAt: new Date().toISOString(),
      completedAt: null,
    }
    setTasks((prev) => [newTask, ...prev])
  }

  const toggleTask = (id) => {
    setTasks((prev) =>
      prev.map((t) =>
        t.id === id
          ? {
              ...t,
              done: !t.done,
              completedAt: !t.done ? new Date().toISOString() : null,
            }
          : t
      )
    )
  }

  const deleteTask = (id) => {
    setTasks((prev) => prev.filter((t) => t.id !== id))
  }

  const updateTask = (id, updatedFields) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, ...updatedFields } : t))
    )
  }

  const completeToday = (todayISO) => {
    setTasks((prev) =>
      prev.map((t) =>
        t.dueDate === todayISO && !t.done
          ? { ...t, done: true, completedAt: new Date().toISOString() }
          : t
      )
    )
  }

  const clearCompleted = () => {
    setTasks((prev) => prev.filter((t) => !t.done))
  }

  const addCategory = ({ name, color }) => {
    const newCat = {
      id: `cat-${Date.now()}`,
      name,
      color,
    }
    setCategories((prev) => [...prev, newCat])
    setSelectedCategoryId(newCat.id)
  }

  const deleteCategory = (catId) => {
    if (categories.length <= 1) return
    const fallbackId = categories.find((c) => c.id !== catId)?.id
    setCategories((prev) => prev.filter((c) => c.id !== catId))
    setTasks((prev) =>
      prev.map((t) =>
        t.categoryId === catId ? { ...t, categoryId: fallbackId } : t
      )
    )
    if (selectedCategoryId === catId) {
      setSelectedCategoryId(fallbackId)
    }
  }

  const updateSettings = (partial) => {
    setSettings((prev) => ({ ...prev, ...partial }))
  }

  const resetData = () => {
    setTasks(createSampleTasks())
    setCategories(DEFAULT_CATEGORIES)
    setSettings(DEFAULT_SETTINGS)
    setSelectedCategoryId(DEFAULT_CATEGORIES[0].id)
  }

  return (
    <div className="flex min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)]">
      <Sidebar
        activePage={activePage}
        onNavigate={setActivePage}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        categories={categories}
        tasks={tasks}
        selectedCategoryId={selectedCategoryId}
        onSelectCategory={setSelectedCategoryId}
        mobileOpen={mobileOpen}
        onCloseMobile={() => setMobileOpen(false)}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top Mobile Header */}
        <header className="flex items-center justify-between border-b border-[var(--border-color)] bg-[var(--bg-surface)] px-4 py-3 lg:hidden">
          <button
            onClick={() => setMobileOpen(true)}
            className="cursor-pointer rounded-lg border border-[var(--border-color)] px-2.5 py-1.5 text-sm font-medium text-[var(--text-primary)]"
          >
            ☰ Menu
          </button>
          <span className="text-sm font-bold text-[var(--text-primary)]">
            Daily Task Manager
          </span>
          <button
            onClick={() => setActivePage('settings')}
            className="cursor-pointer rounded-lg p-1.5 text-sm text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)]"
            aria-label="Pengaturan"
          >
            ⚙️
          </button>
        </header>

        {/* Main Content Area */}
        <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-6 sm:px-8 sm:py-8">
          {activePage === 'dashboard' && (
            <DashboardPage
              tasks={tasks}
              categories={categories}
              settings={settings}
              onToggle={toggleTask}
              onDelete={deleteTask}
              onCompleteToday={completeToday}
              onNavigate={setActivePage}
            />
          )}

          {activePage === 'all' && (
            <AllTasksPage
              tasks={tasks}
              categories={categories}
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              onToggle={toggleTask}
              onDelete={deleteTask}
              onUpdateTask={updateTask}
              onNavigate={setActivePage}
            />
          )}

          {activePage === 'add' && (
            <AddTaskPage
              categories={categories}
              onAddTask={addTask}
              onNavigate={setActivePage}
            />
          )}

          {activePage === 'calendar' && (
            <CalendarPage
              tasks={tasks}
              categories={categories}
              onToggle={toggleTask}
              onDelete={deleteTask}
            />
          )}

          {activePage === 'completed' && (
            <CompletedTasksPage
              tasks={tasks}
              categories={categories}
              onToggle={toggleTask}
              onDelete={deleteTask}
              onClearCompleted={clearCompleted}
            />
          )}

          {activePage === 'categories' && (
            <CategoriesPage
              tasks={tasks}
              categories={categories}
              selectedCategoryId={selectedCategoryId}
              onSelectCategory={setSelectedCategoryId}
              onAddCategory={addCategory}
              onDeleteCategory={deleteCategory}
              onToggle={toggleTask}
              onDelete={deleteTask}
            />
          )}

          {activePage === 'stats' && (
            <StatisticsPage tasks={tasks} categories={categories} />
          )}

          {activePage === 'settings' && (
            <SettingsPage
              settings={settings}
              onUpdateSettings={updateSettings}
              onResetData={resetData}
            />
          )}
        </main>
      </div>
    </div>
  )
}

export default App
