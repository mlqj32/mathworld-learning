import { Link } from 'react-router-dom';
import { useAppStore } from '../../stores/useAppStore';

const THEMES = [
  { id: 'light' as const, label: '浅色' },
  { id: 'dark' as const, label: '深色' },
  { id: 'eye-care' as const, label: '护眼' },
];

export function Header() {
  const { theme, setTheme, setSidebarOpen } = useAppStore();

  return (
    <header className="sticky top-0 z-40 shrink-0 border-b border-border bg-card">
      <div className="mx-auto flex h-14 max-w-[1400px] items-center gap-4 px-4 lg:px-6">
        <button
          type="button"
          className="lg:hidden p-2 -ml-2 rounded-md hover:bg-card-hover"
          onClick={() => setSidebarOpen(true)}
          aria-label="打开目录"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>

        <Link to="/" className="flex items-center gap-2 shrink-0 group">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent text-[var(--color-gold)] font-bold text-lg">
            ∑
          </span>
          <span className="font-semibold text-accent text-lg hidden sm:block group-hover:opacity-80 transition-opacity">
            数学世界
          </span>
        </Link>

        <div className="flex-1 max-w-md mx-auto hidden md:block">
          <Link
            to="/search"
            className="flex items-center gap-2 px-4 py-2 rounded-full bg-surface border border-border text-sm text-muted hover:border-accent/30 transition-colors"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            搜索知识点、公式…
            <kbd className="hidden lg:inline ml-1 px-1 py-0.5 rounded border border-border/50 text-[10px] opacity-70">Ctrl+K</kbd>
          </Link>
        </div>

        <div className="flex items-center gap-2 ml-auto">
          <Link
            to="/bookmarks"
            className="p-2 rounded-md text-muted hover:text-[var(--color-gold)] hover:bg-card-hover transition-colors"
            aria-label="书签"
            title="书签"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
            </svg>
          </Link>
          <div className="flex rounded-lg border border-border overflow-hidden" role="group" aria-label="主题切换">
            {THEMES.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setTheme(t.id)}
                className={`px-2.5 py-1.5 text-xs font-sans transition-colors ${
                  theme === t.id
                    ? 'bg-accent text-white'
                    : 'bg-card text-muted hover:bg-card-hover'
                }`}
                aria-pressed={theme === t.id}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
}
