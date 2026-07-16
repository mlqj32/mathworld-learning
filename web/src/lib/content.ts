import type { TocDocument, TopicContent } from '@shared/types';
import { sectionIdToContentPath } from '@shared/toc-utils';
import tocData from '../../../content/toc.json';

export const toc = tocData as TocDocument;

export interface SearchIndexItem {
  id: string;
  title: string;
  summary: string;
  segment?: string;
  grade?: string;
  chapter?: string;
  text: string;
}

let searchIndexCache: SearchIndexItem[] | null = null;
let searchIndexPromise: Promise<SearchIndexItem[]> | null = null;

const contentModules = import.meta.glob([
  '../../../content/**/*.json',
  '!../../../content/search-index.json',
  '!../../../content/toc.json',
]);

export function hasTopicContent(sectionId: string): boolean {
  const rel = sectionIdToContentPath(sectionId);
  if (!rel) return false;
  return `../../../content/${rel}` in contentModules;
}

export async function loadTopicContent(sectionId: string): Promise<TopicContent | null> {
  const relPath = sectionIdToContentPath(sectionId);
  if (!relPath) return null;
  const key = `../../../content/${relPath}`;
  const loader = contentModules[key];
  if (!loader) return null;
  const mod = (await loader()) as { default?: TopicContent } | TopicContent;
  return ('default' in (mod as object) ? (mod as { default: TopicContent }).default : mod) as TopicContent;
}

/** 懒加载搜索索引（不打入主包） */
export async function loadSearchIndex(): Promise<SearchIndexItem[]> {
  if (searchIndexCache) return searchIndexCache;
  if (!searchIndexPromise) {
    searchIndexPromise = fetch(`${import.meta.env.BASE_URL}search-index.json`)
      .then((r) => {
        if (!r.ok) throw new Error('搜索索引加载失败');
        return r.json();
      })
      .then((data: { items: SearchIndexItem[] }) => {
        searchIndexCache = data.items;
        return data.items;
      });
  }
  return searchIndexPromise;
}

export async function searchContent(query: string): Promise<Array<{ id: string; title: string; snippet: string }>> {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  const items = await loadSearchIndex();
  return items
    .filter((item) => item.text.toLowerCase().includes(q) || item.title.toLowerCase().includes(q))
    .slice(0, 30)
    .map((item) => ({
      id: item.id,
      title: item.title,
      snippet: item.summary.slice(0, 80),
    }));
}

export function getContentStats() {
  const total = (toc.statistics as { total?: { sections?: number } }).total?.sections ?? 599;
  return { total };
}
