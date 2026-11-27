const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: 'home' },
  { id: 'all', label: 'Semua Tugas', icon: 'list' },
  { id: 'add', label: 'Tambah Tugas', icon: 'plus' },
  { id: 'calendar', label: 'Kalender', icon: 'calendar' },
  { id: 'completed', label: 'Tugas Selesai', icon: 'check' },
  { id: 'categories', label: 'Kategori', icon: 'folder' },
  { id: 'stats', label: 'Statistik', icon: 'chart' },
  { id: 'settings', label: 'Pengaturan', icon: 'settings' },
]

function NavIcon({ name }) {
  const props = {
    width: 17,
    height: 17,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: '1.8',
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
  }

  switch (name) {
    case 'home':
      return (
        <svg {...props}>
          <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
          <polyline points="9 22 9 12 15 12 15 22" />
        </svg>
      )
    case 'list':
      return (
        <svg {...props}>
          <rect x="3" y="4" width="18" height="16" rx="2" />
          <line x1="8" y1="9" x2="16" y2="9" />
          <line x1="8" y1="13" x2="16" y2="13" />
          <line x1="8" y1="17" x2="13" y2="17" />
        </svg>
      )
    case 'plus':
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="9" />
          <line x1="12" y1="8" x2="12" y2="16" />
          <line x1="8" y1="12" x2="16" y2="12" />
        </svg>
      )
    case 'calendar':
      return (
        <svg {...props}>
          <rect x="3" y="4" width="18" height="18" rx="2" />
          <line x1="16" y1="2" x2="16" y2="6" />
          <line x1="8" y1="2" x2="8" y2="6" />
          <line x1="3" y1="10" x2="21" y2="10" />
        </svg>
      )
    case 'check':
      return (
        <svg {...props}>
          <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
          <polyline points="22 4 12 14.01 9 11.01" />
        </svg>
      )
    case 'folder':
      return (
        <svg {...props}>
          <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" />
        </svg>
      )
    case 'chart':
      return (
        <svg {...props}>
          <line x1="18" y1="20" x2="18" y2="10" />
          <line x1="12" y1="20" x2="12" y2="4" />
          <line x1="6" y1="20" x2="6" y2="14" />
        </svg>
      )
    case 'settings':
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="3" />
          <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
        </svg>
      )
    default:
      return null
  }
}

export default function Sidebar({
  activePage,
  onNavigate,
  searchQuery,
  onSearchChange,
  categories,
  tasks,
  selectedCategoryId,
  onSelectCategory,
  mobileOpen,
  onCloseMobile,
}) {
  const activeCount = tasks.filter((t) => !t.done).length
  const doneCount = tasks.filter((t) => t.done).length

  const handleNav = (pageId) => {
    onNavigate(pageId)
    onCloseMobile()
  }

  return (
    <>
      {mobileOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/40 lg:hidden"
          onClick={onCloseMobile}
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-64 flex-col border-r border-[var(--border-color)] bg-[var(--bg-sidebar)] px-3 py-4 transition-transform duration-200 lg:static lg:translate-x-0 ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Brand Header */}
        <div className="mb-4 flex items-center justify-between px-2">
          <button
            onClick={() => handleNav('dashboard')}
            className="flex cursor-pointer items-center gap-2.5 text-left"
          >
            <img src="/favicon.svg" alt="Logo" className="h-7 w-7 rounded-lg" />
            <span className="text-base font-bold tracking-tight text-[var(--text-primary)]">
              Daily Task
            </span>
          </button>
          <button
            onClick={onCloseMobile}
            className="cursor-pointer rounded-lg p-1 text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)] lg:hidden"
            aria-label="Tutup menu"
          >
            ✕
          </button>
        </div>

        {/* Search Bar */}
        <div className="mb-4 px-1">
          <div className="flex items-center gap-2 rounded-lg border border-[var(--border-color)] bg-[var(--bg-surface)] px-2.5 py-1.5 text-sm text-[var(--text-secondary)] focus-within:border-[var(--accent)]">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                onSearchChange(e.target.value)
                if (activePage !== 'all' && e.target.value.trim()) {
                  onNavigate('all')
                }
              }}
              placeholder="Cari tugas..."
              className="w-full bg-transparent text-sm text-[var(--text-primary)] placeholder-[var(--text-secondary)] outline-none"
            />
            {searchQuery && (
              <button
                onClick={() => onSearchChange('')}
                className="cursor-pointer text-xs text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              >
                ✕
              </button>
            )}
          </div>
        </div>

        {/* Primary Navigation */}
        <nav className="flex-1 space-y-0.5 overflow-y-auto px-1">
          {NAV_ITEMS.map((item) => {
            const isActive = activePage === item.id
            const badge =
              item.id === 'all'
                ? activeCount
                : item.id === 'completed'
                  ? doneCount
                  : null

            return (
              <button
                key={item.id}
                onClick={() => handleNav(item.id)}
                className={`flex w-full cursor-pointer items-center justify-between rounded-lg px-2.5 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-xs ring-1 ring-[var(--border-color)]'
                    : 'text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)]'
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <NavIcon name={item.icon} />
                  <span>{item.label}</span>
                </span>
                {badge !== null && badge > 0 && (
                  <span className="rounded-full bg-[var(--bg-subtle)] px-2 py-0.5 text-xs font-semibold text-[var(--text-secondary)]">
                    {badge}
                  </span>
                )}
              </button>
            )
          })}

          {/* My Spaces / Kategori Quick List */}
          <div className="pt-5">
            <div className="mb-1.5 flex items-center justify-between px-2.5">
              <span className="text-xs font-semibold tracking-wide text-[var(--text-secondary)] uppercase">
                Kategori
              </span>
              <button
                onClick={() => handleNav('categories')}
                className="cursor-pointer rounded px-1.5 py-0.5 text-sm text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)]"
                title="Kelola kategori"
              >
                +
              </button>
            </div>

            <div className="space-y-0.5">
              {categories.map((cat) => {
                const count = tasks.filter(
                  (t) => t.categoryId === cat.id && !t.done
                ).length
                const isSelected =
                  activePage === 'categories' && selectedCategoryId === cat.id

                return (
                  <button
                    key={cat.id}
                    onClick={() => {
                      onSelectCategory(cat.id)
                      handleNav('categories')
                    }}
                    className={`flex w-full cursor-pointer items-center justify-between rounded-lg px-2.5 py-1.5 text-sm transition-colors ${
                      isSelected
                        ? 'bg-[var(--bg-surface)] font-medium text-[var(--text-primary)] ring-1 ring-[var(--border-color)]'
                        : 'text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    <span className="flex items-center gap-2.5 truncate">
                      <span
                        className="h-2.5 w-2.5 shrink-0 rounded-full"
                        style={{ backgroundColor: cat.color }}
                      />
                      <span className="truncate">{cat.name}</span>
                    </span>
                    {count > 0 && (
                      <span className="text-xs text-[var(--text-secondary)]">
                        {count}
                      </span>
                    )}
                  </button>
                )
              })}
            </div>
          </div>
        </nav>
      </aside>
    </>
  )
}
