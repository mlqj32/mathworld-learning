import { useEffect, useRef } from 'react';
import { TocTree } from '../toc/TocTree';
import { toc } from '../../lib/content';
import { useAppStore } from '../../stores/useAppStore';
import { findPathToNode } from '@shared/toc-utils';

interface SidebarProps {
  activeId?: string;
}

export function Sidebar({ activeId }: SidebarProps) {
  const { sidebarOpen, setSidebarOpen, setNodeExpanded } = useAppStore();
  const scrollRef = useRef<HTMLDivElement>(null);
  const lastScrolledId = useRef<string | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSidebarOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [setSidebarOpen]);

  useEffect(() => {
    if (!activeId) {
      lastScrolledId.current = null;
      return;
    }

    const path = findPathToNode(toc.tree, activeId);
    path.slice(0, -1).forEach((node) => setNodeExpanded(node.id, true));

    // 仅当目标节变化时，把当前项滚入可视区（不重置到顶部）
    if (lastScrolledId.current === activeId) return;
    lastScrolledId.current = activeId;

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        const el = scrollRef.current?.querySelector(`[data-toc-id="${activeId}"]`);
        el?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
      });
    });
  }, [activeId, setNodeExpanded]);

  const sidebarContent = (
    <aside className="flex flex-col h-full">
      <div className="flex items-center justify-between px-4 py-3 border-b border-border lg:hidden">
        <span className="font-medium text-accent">目录</span>
        <button
          type="button"
          onClick={() => setSidebarOpen(false)}
          className="p-2 rounded-md hover:bg-card-hover"
          aria-label="关闭目录"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>
      <div ref={scrollRef} className="flex-1 min-h-0 overflow-y-auto overscroll-contain p-3">
        <TocTree nodes={toc.tree} activeId={activeId} />
      </div>
    </aside>
  );

  return (
    <>
      <div className="hidden lg:flex lg:flex-col w-[var(--sidebar-width)] shrink-0 border-r border-border bg-card h-full min-h-0 overflow-hidden">
        {sidebarContent}
      </div>

      {sidebarOpen && (
        <>
          <div
            className="fixed inset-0 z-50 bg-black/40 lg:hidden"
            onClick={() => setSidebarOpen(false)}
            aria-hidden
          />
          <div className="fixed inset-y-0 left-0 z-50 w-[min(320px,85vw)] bg-card shadow-elevated lg:hidden animate-[slideIn_250ms_ease]">
            {sidebarContent}
          </div>
        </>
      )}
    </>
  );
}
