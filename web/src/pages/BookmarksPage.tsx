import { useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { allSections } from '../lib/toc';
import { useAppStore } from '../stores/useAppStore';

export function BookmarksPage() {
  const { bookmarks, toggleBookmark, readingProgress, pruneBookmarks } = useAppStore();

  useEffect(() => {
    pruneBookmarks(allSections.map((s) => s.id));
  }, [pruneBookmarks]);

  const items = useMemo(
    () =>
      [...bookmarks]
        .reverse()
        .map((id) => allSections.find((s) => s.id === id))
        .filter((s): s is NonNullable<typeof s> => !!s),
    [bookmarks],
  );

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold text-accent mb-2">我的书签</h1>
      <p className="text-sm text-muted font-sans mb-8">共 {items.length} 个收藏</p>

      {items.length === 0 ? (
        <div className="text-center py-16 rounded-[var(--radius-xl)] border border-border bg-card">
          <p className="text-muted mb-4">还没有书签</p>
          <p className="text-xs text-muted font-sans mb-4">在阅读页点击 ☆ 即可收藏</p>
          <Link to="/" className="text-accent hover:underline text-sm">去首页浏览</Link>
        </div>
      ) : (
        <ul className="space-y-3">
          {items.map((s) => {
            const done = (readingProgress[s.id] ?? 0) >= 100;
            return (
              <li
                key={s.id}
                className="flex items-center gap-3 p-4 rounded-[var(--radius-lg)] border border-border bg-card hover:bg-card-hover transition-colors"
              >
                <Link to={`/read/${s.id}`} className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <p className="font-medium text-accent truncate">{s.title}</p>
                    {done && (
                      <span className="shrink-0 text-[10px] font-sans px-1.5 py-0.5 rounded bg-accent/10 text-accent">
                        已读
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-muted font-sans truncate">
                    {s.segmentTitle} › {s.gradeTitle} › {s.chapterTitle}
                  </p>
                </Link>
                <button
                  type="button"
                  onClick={() => toggleBookmark(s.id)}
                  className="p-2 text-[var(--color-gold)] hover:opacity-70 shrink-0"
                  aria-label="移除书签"
                >
                  ★
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
