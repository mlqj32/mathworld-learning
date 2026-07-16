import { Link } from 'react-router-dom';
import { allSections } from '../../lib/toc';

interface RelatedTopicsGraphProps {
  currentId: string;
  relatedIds: string[];
}

export function RelatedTopicsGraph({ currentId, relatedIds }: RelatedTopicsGraphProps) {
  const current = allSections.find((s) => s.id === currentId);
  const related = relatedIds
    .map((id) => allSections.find((s) => s.id === id))
    .filter((s): s is NonNullable<typeof s> => !!s);

  if (!current) return null;

  return (
    <div className="rounded-[var(--radius-lg)] border border-border bg-card p-5 not-prose">
      <p className="text-xs font-sans text-muted mb-4 text-center">知识关联</p>
      <div className="flex flex-col items-center gap-3">
        <div className="px-4 py-2 rounded-full bg-accent text-white text-sm font-medium text-center max-w-full truncate">
          {current.title}
        </div>
        {related.length > 0 && (
          <>
            <div className="flex items-center gap-2 w-full max-w-xs">
              <div className="flex-1 h-px bg-border" />
              <span className="text-[10px] font-sans text-muted shrink-0">关联</span>
              <div className="flex-1 h-px bg-border" />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 w-full">
              {related.map((s) => (
                <Link
                  key={s.id}
                  to={`/read/${s.id}`}
                  className="px-3 py-2 rounded-[var(--radius-md)] border border-border bg-surface text-sm text-accent hover:bg-highlight transition-colors text-center truncate"
                  title={s.title}
                >
                  {s.title}
                </Link>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
