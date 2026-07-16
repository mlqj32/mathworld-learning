import { Link, useLocation, useNavigate } from 'react-router-dom';
import type { TocNode } from '@shared/types';
import { useAppStore } from '../../stores/useAppStore';
import { TocTitle } from './TocTitle';

interface TocTreeProps {
  nodes: TocNode[];
  depth?: number;
  activeId?: string;
}

const SEGMENT_ICONS: Record<string, string> = {
  primary: '📐',
  junior: '📏',
  senior: '📊',
  university: '∑',
};

function Chevron({ expanded }: { expanded: boolean }) {
  return (
    <svg
      className={`w-3 h-3 shrink-0 mt-0.5 transition-transform ${expanded ? 'rotate-90' : ''}`}
      fill="currentColor"
      viewBox="0 0 20 20"
      aria-hidden
    >
      <path d="M6 6l8 4-8 4V6z" />
    </svg>
  );
}

export function TocTree({ nodes, depth = 0, activeId }: TocTreeProps) {
  const { expandedNodes, toggleNode, readingProgress } = useAppStore();
  const location = useLocation();
  const navigate = useNavigate();

  const isActive = (node: TocNode) =>
    activeId === node.id ||
    location.pathname === `/read/${node.id}` ||
    location.pathname === `/grade/${node.id}` ||
    location.pathname === `/segment/${node.id}`;

  const defaultExpanded = (node: TocNode, d: number) =>
    expandedNodes[node.id] ?? (node.level === 'segment' ? false : d < 2);

  return (
    <ul className={depth === 0 ? 'toc-root space-y-3' : 'toc-nested'}>
      {nodes.map((node) => {
        const hasChildren = !!node.children?.length;
        const expanded = defaultExpanded(node, depth);
        const active = isActive(node);

        if (node.level === 'section') {
          const done = (readingProgress[node.id] ?? 0) >= 100;
          return (
            <li key={node.id} className="toc-section">
              <Link
                to={`/read/${node.id}`}
                data-toc-id={node.id}
                title={node.title}
                aria-current={active ? 'page' : undefined}
                aria-label={node.title}
                className={`toc-section-link ${active ? 'toc-section-link--active' : ''} ${done && !active ? 'toc-section-link--done' : ''}`}
              >
                <span
                  className={`toc-section-dot ${active ? 'toc-section-dot--active' : done ? 'toc-section-dot--done' : ''}`}
                  aria-hidden
                />
                <TocTitle title={node.title} />
              </Link>
            </li>
          );
        }

        if (node.level === 'chapter') {
          return (
            <li key={node.id} className="toc-chapter">
              <button
                type="button"
                onClick={() => hasChildren && toggleNode(node.id)}
                className="toc-chapter-btn"
                aria-expanded={hasChildren ? expanded : undefined}
                aria-label={node.title}
                disabled={!hasChildren}
              >
                {hasChildren ? <Chevron expanded={expanded} /> : <span className="w-3 shrink-0" />}
                <TocTitle title={node.title} compact />
              </button>
              {hasChildren && expanded && (
                <TocTree nodes={node.children!} depth={depth + 1} activeId={activeId} />
              )}
            </li>
          );
        }

        if (node.level === 'segment') {
          return (
            <li key={node.id} className="toc-segment">
              <div className="toc-segment-block">
                <button
                  type="button"
                  onClick={() => {
                    if (hasChildren) toggleNode(node.id);
                    navigate(`/segment/${node.id}`);
                  }}
                  data-toc-id={node.id}
                  className={`toc-segment-btn ${active ? 'toc-segment-btn--active' : ''}`}
                  aria-expanded={hasChildren ? expanded : undefined}
                  aria-label={node.title}
                >
                  {hasChildren && <Chevron expanded={expanded} />}
                  <span className="text-base leading-none mt-0.5" aria-hidden>
                    {SEGMENT_ICONS[node.id] ?? '📚'}
                  </span>
                  <TocTitle title={node.title} />
                </button>
                {hasChildren && expanded && (
                  <div className="toc-segment-body">
                    <TocTree nodes={node.children!} depth={depth + 1} activeId={activeId} />
                  </div>
                )}
              </div>
            </li>
          );
        }

        return (
          <li key={node.id} className="toc-grade">
            <button
              type="button"
              onClick={() => {
                if (hasChildren) toggleNode(node.id);
                navigate(`/grade/${node.id}`);
              }}
              data-toc-id={node.id}
              aria-label={node.title}
              className={`toc-grade-btn ${active ? 'toc-grade-btn--active' : ''}`}
              aria-expanded={hasChildren ? expanded : undefined}
            >
              {hasChildren && <Chevron expanded={expanded} />}
              <span className="toc-grade-badge mt-0.5">册</span>
              <TocTitle title={node.title} />
            </button>
            {hasChildren && expanded && (
              <div className="toc-grade-body">
                <TocTree nodes={node.children!} depth={depth + 1} activeId={activeId} />
              </div>
            )}
          </li>
        );
      })}
    </ul>
  );
}
