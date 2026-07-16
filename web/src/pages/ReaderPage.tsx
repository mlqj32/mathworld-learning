import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { findPathToNode, getAdjacentSections, pathToBreadcrumbs } from '@shared/toc-utils';
import type { TopicContent } from '@shared/types';
import { toc, loadTopicContent } from '../lib/content';
import { allSections } from '../lib/toc';
import { Breadcrumb } from '../components/layout/Breadcrumb';
import { TopicReader } from '../components/reader/TopicReader';
import { SectionNav } from '../components/reader/SectionNav';
import { ReaderSkeleton } from '../components/ui/PageLoader';
import { useAppStore } from '../stores/useAppStore';

export function ReaderPage() {
  const { sectionId } = useParams<{ sectionId: string }>();
  const { setLastRead, setProgress, toggleBookmark, bookmarks } = useAppStore();
  const [content, setContent] = useState<TopicContent | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const section = allSections.find((s) => s.id === sectionId);
  const path = sectionId ? findPathToNode(toc.tree, sectionId) : [];
  const breadcrumbs = pathToBreadcrumbs(path);
  const { prev, next } = sectionId
    ? getAdjacentSections(allSections, sectionId)
    : { prev: null, next: null };

  useEffect(() => {
    if (!sectionId) return;
    setLoading(true);
    setError(false);
    loadTopicContent(sectionId)
      .then((data) => {
        setContent(data);
        if (data) {
          setLastRead(sectionId);
          setProgress(sectionId, 100);
        } else {
          setError(true);
        }
      })
      .catch(() => setError(true))
      .finally(() => setLoading(false));
  }, [sectionId, setLastRead, setProgress]);

  if (!section) {
    return (
      <div className="max-w-reader mx-auto px-4 py-16 text-center">
        <p className="text-muted mb-4">未找到该节</p>
        <Link to="/" className="text-accent hover:underline">返回首页</Link>
      </div>
    );
  }

  const isBookmarked = sectionId ? bookmarks.includes(sectionId) : false;

  return (
    <div className="relative">
      <div className="sticky top-0 z-30 bg-surface border-b border-border">
        <div className="max-w-reader mx-auto px-4 lg:px-8 py-3 flex items-center justify-between gap-4">
          <Breadcrumb items={breadcrumbs} />
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => sectionId && toggleBookmark(sectionId)}
              className={`p-2 rounded-md transition-colors font-sans text-sm ${
                isBookmarked ? 'text-[var(--color-gold)]' : 'text-muted hover:text-accent'
              }`}
              aria-label={isBookmarked ? '取消书签' : '添加书签'}
            >
              {isBookmarked ? '★' : '☆'}
            </button>
            <Link
              to={`/grade/${section.gradeId}`}
              className="hidden sm:inline-flex items-center gap-1 px-3 py-1.5 rounded-md border border-border text-xs font-sans text-muted hover:text-accent transition-colors"
            >
              返回目录
            </Link>
          </div>
        </div>
      </div>

      {loading && <ReaderSkeleton />}

      {!loading && error && (
        <div className="max-w-reader mx-auto px-4 py-16 text-center">
          <p className="text-muted mb-4">内容加载失败</p>
          <Link to={`/grade/${section.gradeId}`} className="text-accent hover:underline">返回目录</Link>
        </div>
      )}

      {!loading && content && <TopicReader content={content} />}

      <SectionNav prev={prev} next={next} gradeId={section.gradeId} />
    </div>
  );
}
