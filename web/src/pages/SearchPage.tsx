import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { searchContent } from '../lib/content';
import { allSections } from '../lib/toc';

interface SearchHit {
  id: string;
  title: string;
  snippet: string;
}

const HOT_TAGS = ['分数', '方程', '函数', '导数', '三角形', '概率'];

function highlight(text: string, query: string) {
  if (!query.trim()) return text;
  const idx = text.toLowerCase().indexOf(query.trim().toLowerCase());
  if (idx === -1) return text;
  const before = text.slice(0, idx);
  const match = text.slice(idx, idx + query.trim().length);
  const after = text.slice(idx + query.trim().length);
  return (
    <>
      {before}
      <mark className="bg-[var(--color-gold)]/25 text-accent rounded px-0.5 not-italic">{match}</mark>
      {after}
    </>
  );
}

export function SearchPage() {
  const [query, setQuery] = useState('');
  const [contentResults, setContentResults] = useState<SearchHit[]>([]);
  const [searching, setSearching] = useState(false);
  const [searchError, setSearchError] = useState<string | null>(null);

  const trimmed = query.trim();
  const contentIds = useMemo(() => new Set(contentResults.map((r) => r.id)), [contentResults]);

  const sectionResults = trimmed
    ? allSections
        .filter(
          (s) =>
            !contentIds.has(s.id) &&
            (s.title.toLowerCase().includes(trimmed.toLowerCase()) ||
              s.chapterTitle.toLowerCase().includes(trimmed.toLowerCase()) ||
              s.gradeTitle.toLowerCase().includes(trimmed.toLowerCase())),
        )
        .slice(0, 20)
    : [];

  useEffect(() => {
    if (!trimmed) {
      setContentResults([]);
      setSearchError(null);
      return;
    }
    let cancelled = false;
    setSearching(true);
    setSearchError(null);
    const timer = setTimeout(() => {
      searchContent(trimmed)
        .then((r) => {
          if (!cancelled) setContentResults(r);
        })
        .catch(() => {
          if (!cancelled) {
            setSearchError('搜索索引加载失败，请刷新页面后重试');
            setContentResults([]);
          }
        })
        .finally(() => {
          if (!cancelled) setSearching(false);
        });
    }, 200);
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [trimmed]);

  const totalResults = contentResults.length + sectionResults.length;

  return (
    <div className="min-h-full bg-gradient-to-b from-highlight/40 to-surface">
      <div className="max-w-2xl mx-auto px-4 py-10 lg:py-14">
        {/* 返回首页 */}
        <Link
          to="/"
          className="inline-flex items-center gap-2 mb-6 px-4 py-2 rounded-full border border-border bg-card text-sm font-sans text-accent shadow-card hover:bg-card-hover hover:border-accent/30 hover:shadow-elevated transition-all"
        >
          <svg className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          返回首页
        </Link>

        {/* 搜索头部 */}
        <div className="text-center mb-8">
          <h1 className="text-2xl lg:text-3xl font-bold text-accent mb-2">搜索知识点</h1>
          <p className="text-sm font-sans text-muted">
            标题 · 概念 · 公式关键词
            <span className="mx-2 opacity-30">|</span>
            <kbd className="px-1.5 py-0.5 rounded border border-border bg-card text-xs">Ctrl+K</kbd>
          </p>
        </div>

        {/* 搜索框 */}
        <div className="relative mb-6">
          <div className="absolute inset-0 rounded-2xl bg-accent/5 blur-xl" aria-hidden />
          <div className="relative flex items-center gap-3 px-5 py-4 rounded-2xl border border-border bg-card shadow-card focus-within:border-accent/40 focus-within:shadow-elevated transition-all">
            <svg className="w-5 h-5 text-muted shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              id="search-input"
              type="text"
              inputMode="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="输入关键词，如「一元二次方程」「导数」…"
              className="flex-1 bg-transparent text-ink placeholder:text-muted font-sans text-base outline-none appearance-none"
              autoFocus
              autoComplete="off"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                className="p-1 rounded-md text-muted hover:text-accent hover:bg-card-hover transition-colors"
                aria-label="清空"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            )}
          </div>
        </div>

        {/* 热门标签 */}
        {!trimmed && (
          <div className="flex flex-wrap justify-center gap-2 mb-8">
            {HOT_TAGS.map((tag) => (
              <button
                key={tag}
                type="button"
                onClick={() => setQuery(tag)}
                className="px-3 py-1.5 rounded-full border border-border bg-card text-sm font-sans text-muted hover:text-accent hover:border-accent/30 transition-colors"
              >
                {tag}
              </button>
            ))}
          </div>
        )}

        {searchError && (
          <p className="text-sm text-red-600 font-sans mb-4 text-center">{searchError}</p>
        )}

        {trimmed && searching && (
          <div className="flex items-center justify-center gap-2 py-12 text-sm text-muted font-sans">
            <span className="w-4 h-4 border-2 border-accent/30 border-t-accent rounded-full animate-spin" />
            搜索中…
          </div>
        )}

        {trimmed && !searching && totalResults > 0 && (
          <p className="text-xs font-sans text-muted mb-4">
            找到 {totalResults} 条结果
          </p>
        )}

        {trimmed && !searching && (
          <div className="space-y-8">
            {contentResults.length > 0 && (
              <section>
                <h2 className="text-xs font-sans font-semibold text-muted uppercase tracking-wider mb-3">
                  正文匹配
                </h2>
                <ul className="space-y-2">
                  {contentResults.map((r) => (
                    <li key={r.id}>
                      <Link
                        to={`/read/${r.id}`}
                        className="group block p-4 rounded-xl border border-border bg-card hover:border-accent/25 hover:shadow-card transition-all"
                      >
                        <p className="font-medium text-accent group-hover:underline">{highlight(r.title, trimmed)}</p>
                        <p className="text-sm text-muted mt-1.5 line-clamp-2">{highlight(r.snippet, trimmed)}</p>
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {sectionResults.length > 0 && (
              <section>
                <h2 className="text-xs font-sans font-semibold text-muted uppercase tracking-wider mb-3">
                  目录匹配
                </h2>
                <ul className="space-y-2">
                  {sectionResults.map((s) => (
                    <li key={s.id}>
                      <Link
                        to={`/read/${s.id}`}
                        className="group flex items-center gap-3 p-4 rounded-xl border border-border bg-card hover:border-accent/25 hover:shadow-card transition-all"
                      >
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-accent/10 text-accent text-xs font-sans font-bold">
                          {s.segmentTitle.charAt(0)}
                        </span>
                        <div className="min-w-0">
                          <p className="font-medium text-accent group-hover:underline truncate">{highlight(s.title, trimmed)}</p>
                          <p className="text-xs text-muted font-sans mt-0.5 truncate">
                            {s.segmentTitle} › {s.gradeTitle} › {s.chapterTitle}
                          </p>
                        </div>
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {!searchError && contentResults.length === 0 && sectionResults.length === 0 && (
              <div className="text-center py-16">
                <p className="text-4xl mb-3 opacity-20">🔍</p>
                <p className="text-muted">未找到「{trimmed}」相关结果</p>
                <p className="text-xs text-muted font-sans mt-2">试试更短的关键词，或点击上方热门标签</p>
              </div>
            )}
          </div>
        )}

        {!trimmed && (
          <p className="text-center text-sm text-muted font-sans py-8">
            全库 599 节内容可供搜索
          </p>
        )}

        <div className="mt-12 pt-8 border-t border-border flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            to="/"
            className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-6 py-3 rounded-full bg-accent text-white text-sm font-sans font-medium shadow-elevated hover:opacity-90 transition-opacity"
          >
            <svg className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
            </svg>
            返回首页
          </Link>
          <Link
            to="/segment/primary"
            className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-6 py-3 rounded-full border border-border bg-card text-sm font-sans text-muted hover:text-accent hover:border-accent/30 transition-colors"
          >
            浏览目录
          </Link>
        </div>
      </div>
    </div>
  );
}
