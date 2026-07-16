import { flattenSections } from '@shared/toc-utils';
import { toc } from './content';

export const allSections = flattenSections(toc.tree);

export function getSectionById(id: string) {
  return allSections.find((s) => s.id === id) ?? null;
}

export function getSegmentStats(segmentId: string) {
  const sections = allSections.filter((s) => s.segmentId === segmentId);
  return { total: sections.length, segmentId };
}
