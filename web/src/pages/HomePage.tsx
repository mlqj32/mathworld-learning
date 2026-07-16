import { Link } from 'react-router-dom';
import { getAdjacentSections } from '@shared/toc-utils';
import { toc, getContentStats } from '../lib/content';
import { allSections } from '../lib/toc';
import { useAppStore } from '../stores/useAppStore';

const SEGMENTS = [
  { id: 'primary', title: '小学', desc: '1–6 年级 · 人教版', icon: '📐', color: 'from-blue-600/20 to-blue-400/5' },
  { id: 'junior', title: '初中', desc: '7–9 年级 · 人教版', icon: '📏', color: 'from-emerald-600/20 to-emerald-400/5' },
  { id: 'senior', title: '高中', desc: '人教A版 2019', icon: '📊', color: 'from-violet-600/20 to-violet-400/5' },
  { id: 'university', title: '大学', desc: '高数 · 线代 · 概率', icon: '∑', color: 'from-amber-600/20 to-amber-400/5' },
];

function segmentReadCount(segmentId: string, progress: Record<string, number>) {
  const sections = allSections.filter((s) => s.segmentId === segmentId);
  const read = sections.filter((s) => (progress[s.id] ?? 0) >= 100).length;
  return { read, total: sections.length };
}

export function HomePage() {
  const { lastReadSectionId, readingProgress } = useAppStore();
  const lastSection = lastReadSectionId ? allSections.find((s) => s.id === lastReadSectionId) : null;
  const { next: nextSection } = lastReadSectionId
    ? getAdjacentSections(allSections, lastReadSectionId)
    : { next: null };
  const completedCount = Object.values(readingProgress).filter((p) => p >= 100).length;
  const { total: contentTotal } = getContentStats();
  const totalSections = allSections.length;
  const progressPercent = totalSections > 0 ? Math.round((completedCount / totalSections) * 100) : 0;

  return (
    <div className="max-w-5xl mx-auto px-4 py-10 lg:py-16">
      <section className="text-center mb-12 lg:mb-16">
        <h1 className="text-3xl lg:text-5xl font-bold text-accent mb-4 tracking-tight">
          数学世界
        </h1>
        <p className="text-lg text-muted max-w-xl mx-auto mb-4">
          从小学到大学高数，章章有内容、节节可复习的数学知识库
        </p>
        <p className="text-sm font-sans text-[var(--color-gold)]">
          全库 {contentTotal} 节内容已上线 · 100% 覆盖目录
        </p>

        <Link
          to="/search"
          className="inline-flex items-center gap-2 px-5 py-2.5 mt-6 rounded-full border border-border bg-card text-sm text-muted hover:border-accent/30 hover:text-accent transition-colors font-sans max-w-md mx-auto w-full md:w-auto justify-center"
        >
          <svg className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <span className="truncate">搜索知识点、公式…</span>
          <kbd className="hidden sm:inline shrink-0 px-1.5 py-0.5 rounded border border-border bg-surface text-[10px]">Ctrl+K</kbd>
        </Link>
      </section>

      <div className="grid md:grid-cols-2 gap-4 mb-12">
        <div className="rounded-[var(--radius-xl)] border border-border bg-card p-6 shadow-card flex items-center gap-6">
          <div className="relative w-20 h-20 shrink-0">
            <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
              <circle cx="18" cy="18" r="15.5" fill="none" stroke="var(--color-border)" strokeWidth="3" />
              <circle
                cx="18" cy="18" r="15.5" fill="none"
                stroke="var(--color-accent)" strokeWidth="3"
                strokeDasharray={`${progressPercent} 100`}
                strokeLinecap="round"
              />
            </svg>
            <span className="absolute inset-0 flex items-center justify-center text-sm font-sans font-bold text-accent">
              {progressPercent}%
            </span>
          </div>
          <div>
            <p className="font-medium text-accent mb-1">学习进度</p>
            <p className="text-sm text-muted">
              已读 {completedCount} / {totalSections} 节
            </p>
          </div>
        </div>

        {lastSection ? (
          <div className="rounded-[var(--radius-xl)] border border-border bg-card p-6 shadow-card space-y-3">
            <Link
              to={`/read/${lastSection.id}`}
              className="block hover:bg-card-hover -m-2 p-2 rounded-lg transition-colors group"
            >
              <p className="text-xs font-sans text-muted mb-2">最近阅读</p>
              <p className="font-medium text-accent group-hover:underline">{lastSection.title}</p>
              <p className="text-sm text-muted mt-1">{lastSection.gradeTitle}</p>
            </Link>
            {nextSection && (
              <Link
                to={`/read/${nextSection.id}`}
                className="inline-flex items-center gap-1 text-sm font-sans text-accent hover:underline"
              >
                继续下一节：{nextSection.title} →
              </Link>
            )}
          </div>
        ) : (
          <Link
            to="/segment/primary"
            className="rounded-[var(--radius-xl)] border border-border bg-card p-6 shadow-card hover:bg-card-hover transition-colors group"
          >
            <p className="text-xs font-sans text-muted mb-2">开始阅读</p>
            <p className="font-medium text-accent group-hover:underline">从小学段启程</p>
            <p className="text-sm text-muted mt-1">290 节小学内容</p>
          </Link>
        )}
      </div>

      <section>
        <h2 className="text-xl font-semibold text-accent mb-4">选择学段</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {SEGMENTS.map((seg) => {
            const stat = toc.statistics[seg.id];
            const { read, total } = segmentReadCount(seg.id, readingProgress);
            return (
              <Link
                key={seg.id}
                to={`/segment/${seg.id}`}
                className={`group rounded-[var(--radius-xl)] border border-border bg-gradient-to-br ${seg.color} p-5 hover:shadow-elevated hover:-translate-y-0.5 transition-all duration-page`}
              >
                <span className="text-3xl mb-3 block">{seg.icon}</span>
                <h3 className="text-lg font-semibold text-accent mb-1">{seg.title}</h3>
                <p className="text-sm text-muted mb-3">{seg.desc}</p>
                <p className="text-xs font-sans text-muted">
                  {stat?.sections ?? total} 节 · 已读 {read}/{total}
                </p>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}
