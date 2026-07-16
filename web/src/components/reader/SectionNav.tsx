import { Link } from 'react-router-dom';
import type { FlatSection } from '@shared/types';

interface SectionNavProps {
  prev: FlatSection | null;
  next: FlatSection | null;
  gradeId: string;
}

export function SectionNav({ prev, next, gradeId }: SectionNavProps) {
  return (
    <nav
      aria-label="章节导航"
      className="max-w-reader mx-auto px-4 lg:px-8 py-6 border-t border-border"
    >
      <div className="flex justify-center mb-4">
        <Link
          to={`/grade/${gradeId}`}
          className="inline-flex items-center gap-1 text-sm text-muted hover:text-accent transition-colors font-sans"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 10h16M4 14h16M4 18h16" />
          </svg>
          返回目录
        </Link>
      </div>
      <div className="flex flex-col sm:flex-row gap-3 justify-between">
        {prev ? (
          <Link
            to={`/read/${prev.id}`}
            className="flex-1 sm:max-w-[48%] p-4 rounded-[var(--radius-lg)] border border-border bg-card hover:bg-card-hover transition-colors group"
          >
            <p className="text-xs text-muted font-sans mb-1">← 上一节</p>
            <p className="text-sm text-accent group-hover:underline truncate">{prev.title}</p>
          </Link>
        ) : (
          <div className="flex-1 sm:max-w-[48%]" />
        )}
        {next ? (
          <Link
            to={`/read/${next.id}`}
            className="flex-1 sm:max-w-[48%] p-4 rounded-[var(--radius-lg)] border border-border bg-card hover:bg-card-hover transition-colors text-right group"
          >
            <p className="text-xs text-muted font-sans mb-1">下一节 →</p>
            <p className="text-sm text-accent group-hover:underline truncate">{next.title}</p>
          </Link>
        ) : (
          <div className="flex-1 sm:max-w-[48%]" />
        )}
      </div>
    </nav>
  );
}
