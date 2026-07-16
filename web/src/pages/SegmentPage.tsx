import { Link, useParams } from 'react-router-dom';
import { toc } from '../lib/content';
import { Breadcrumb } from '../components/layout/Breadcrumb';

export function SegmentPage() {
  const { segmentId } = useParams<{ segmentId: string }>();
  const segment = toc.tree.find((s) => s.id === segmentId);

  if (!segment) {
    return <p className="p-8 text-center text-muted">未找到该学段</p>;
  }

  const stat = toc.statistics[segmentId!];

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <Breadcrumb
        items={[
          { id: 'home', title: '首页', path: '/' },
          { id: segment.id, title: segment.title, path: `/segment/${segment.id}` },
        ]}
      />
      <header className="mt-6 mb-8">
        <h1 className="text-2xl lg:text-3xl font-bold text-accent mb-2">{segment.title}</h1>
        <p className="text-muted">
          {segment.textbookSeries} · 共 {stat?.sections ?? 0} 节
        </p>
      </header>

      <div className="grid sm:grid-cols-2 gap-4">
        {segment.children?.map((grade) => (
          <Link
            key={grade.id}
            to={`/grade/${grade.id}`}
            className="rounded-[var(--radius-lg)] border border-border bg-card p-5 hover:bg-card-hover hover:shadow-card transition-all group"
          >
            <h2 className="font-semibold text-accent group-hover:underline mb-1">{grade.title}</h2>
            {grade.edition && (
              <p className="text-xs font-sans text-muted">{grade.edition}</p>
            )}
            <p className="text-sm text-muted mt-2">
              {grade.children?.length ?? 0} 章
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
}
