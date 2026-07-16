import { Link, useParams } from 'react-router-dom';
import { findPathToNode } from '@shared/toc-utils';
import { toc } from '../lib/content';
import { allSections } from '../lib/toc';
import { Breadcrumb } from '../components/layout/Breadcrumb';
import { pathToBreadcrumbs } from '@shared/toc-utils';
import { useAppStore } from '../stores/useAppStore';

export function GradePage() {
  const { gradeId } = useParams<{ gradeId: string }>();
  const { readingProgress } = useAppStore();
  const path = findPathToNode(toc.tree, gradeId!);
  const grade = path[path.length - 1];

  if (!grade || grade.level !== 'grade') {
    return <p className="p-8 text-center text-muted">未找到该册</p>;
  }

  const breadcrumbs = pathToBreadcrumbs(path);
  const gradeSections = allSections.filter((s) => s.gradeId === gradeId);
  const readCount = gradeSections.filter((s) => (readingProgress[s.id] ?? 0) >= 100).length;
  const progressPct = gradeSections.length
    ? Math.round((readCount / gradeSections.length) * 100)
    : 0;

  return (
    <div className="max-w-3xl mx-auto px-4 py-8 lg:py-10">
      <Breadcrumb items={breadcrumbs} />
      <header className="mt-6 mb-8">
        <h1 className="text-2xl lg:text-3xl font-bold text-accent mb-2">{grade.title}</h1>
        {grade.edition && <p className="text-sm text-muted font-sans">{grade.edition}</p>}
        {grade.note && <p className="text-xs text-muted mt-1 font-sans">📝 {grade.note}</p>}

        <div className="mt-4 flex items-center gap-3">
          <div className="flex-1 h-2 rounded-full bg-border overflow-hidden">
            <div
              className="h-full bg-accent transition-all duration-300 rounded-full"
              style={{ width: `${progressPct}%` }}
            />
          </div>
          <span className="text-xs font-sans text-muted shrink-0">
            已读 {readCount}/{gradeSections.length}
          </span>
        </div>
      </header>

      <div className="space-y-6">
        {grade.children?.map((chapter) => (
          <section
            key={chapter.id}
            id={chapter.id}
            className="rounded-[var(--radius-lg)] border border-border bg-card overflow-hidden shadow-card"
          >
            <h2 className="px-5 py-3 bg-highlight/50 font-semibold text-accent border-b border-border">
              {chapter.title}
            </h2>
            <ul className="divide-y divide-border">
              {chapter.children?.map((section) => {
                const done = (readingProgress[section.id] ?? 0) >= 100;
                return (
                  <li key={section.id}>
                    <Link
                      to={`/read/${section.id}`}
                      className="flex items-center gap-3 px-5 py-3 hover:bg-card-hover transition-colors group"
                    >
                      <span
                        className={`w-1.5 h-1.5 rounded-full shrink-0 ${done ? 'bg-accent' : 'bg-border'}`}
                        aria-hidden
                      />
                      <span className="flex-1 text-sm group-hover:text-accent transition-colors">
                        {section.title}
                      </span>
                      <span className="text-xs font-sans text-muted opacity-0 group-hover:opacity-100 transition-opacity">
                        阅读 →
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
