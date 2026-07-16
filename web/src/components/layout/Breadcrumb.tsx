import { Link } from 'react-router-dom';
import type { BreadcrumbItem } from '@shared/types';

interface BreadcrumbProps {
  items: BreadcrumbItem[];
}

export function Breadcrumb({ items }: BreadcrumbProps) {
  return (
    <nav aria-label="面包屑导航" className="flex flex-wrap items-center gap-1 text-sm text-muted">
      {items.map((item, i) => (
        <span key={item.id} className="flex items-center gap-1">
          {i > 0 && <span aria-hidden className="opacity-40">›</span>}
          {i === items.length - 1 ? (
            <span className="text-ink font-medium truncate max-w-[min(280px,40vw)]" aria-current="page">
              {item.title}
            </span>
          ) : (
            <Link
              to={item.path}
              className="hover:text-accent transition-colors truncate max-w-[160px]"
            >
              {item.title}
            </Link>
          )}
        </span>
      ))}
    </nav>
  );
}
