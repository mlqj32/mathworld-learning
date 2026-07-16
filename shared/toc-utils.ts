import type { BreadcrumbItem, FlatSection, TocNode } from './types';

export function walkToc(
  nodes: TocNode[],
  visitor: (node: TocNode, ancestors: TocNode[]) => void,
  ancestors: TocNode[] = [],
): void {
  for (const node of nodes) {
    visitor(node, ancestors);
    if (node.children?.length) {
      walkToc(node.children, visitor, [...ancestors, node]);
    }
  }
}

export function findNodeById(tree: TocNode[], id: string): TocNode | null {
  let found: TocNode | null = null;
  walkToc(tree, (node) => {
    if (node.id === id) found = node;
  });
  return found;
}

export function findPathToNode(tree: TocNode[], id: string): TocNode[] {
  let result: TocNode[] = [];
  function dfs(nodes: TocNode[], path: TocNode[]): boolean {
    for (const node of nodes) {
      const next = [...path, node];
      if (node.id === id) {
        result = next;
        return true;
      }
      if (node.children && dfs(node.children, next)) return true;
    }
    return false;
  }
  dfs(tree, []);
  return result;
}

export function flattenSections(tree: TocNode[]): FlatSection[] {
  const sections: FlatSection[] = [];
  walkToc(tree, (node, ancestors) => {
    if (node.level !== 'section') return;
    const segment = ancestors.find((a) => a.level === 'segment');
    const grade = ancestors.find((a) => a.level === 'grade');
    const chapter = ancestors.find((a) => a.level === 'chapter');
    if (!segment || !grade || !chapter) return;

    const path: BreadcrumbItem[] = [
      { id: 'home', title: '首页', path: '/' },
      { id: segment.id, title: segment.title, path: `/segment/${segment.id}` },
      { id: grade.id, title: grade.title, path: `/grade/${grade.id}` },
      { id: chapter.id, title: chapter.title, path: `/grade/${grade.id}#${chapter.id}` },
      { id: node.id, title: node.title, path: `/read/${node.id}` },
    ];

    sections.push({
      id: node.id,
      title: node.title,
      segmentId: segment.id,
      segmentTitle: segment.title,
      gradeId: grade.id,
      gradeTitle: grade.title,
      chapterId: chapter.id,
      chapterTitle: chapter.title,
      path,
    });
  });
  return sections;
}

export function getAdjacentSections(
  sections: FlatSection[],
  currentId: string,
): { prev: FlatSection | null; next: FlatSection | null } {
  const idx = sections.findIndex((s) => s.id === currentId);
  if (idx === -1) return { prev: null, next: null };
  return {
    prev: idx > 0 ? sections[idx - 1] : null,
    next: idx < sections.length - 1 ? sections[idx + 1] : null,
  };
}

export function getGradesBySegment(tree: TocNode[], segmentId: string): TocNode[] {
  const segment = tree.find((n) => n.id === segmentId);
  return segment?.children ?? [];
}

export function pathToBreadcrumbs(path: TocNode[]): BreadcrumbItem[] {
  const items: BreadcrumbItem[] = [{ id: 'home', title: '首页', path: '/' }];
  for (const node of path) {
    let route = '/';
    if (node.level === 'segment') route = `/segment/${node.id}`;
    else if (node.level === 'grade') route = `/grade/${node.id}`;
    else if (node.level === 'chapter') {
      const grade = path.find((p) => p.level === 'grade');
      route = grade ? `/grade/${grade.id}#${node.id}` : '/';
    } else if (node.level === 'section') route = `/read/${node.id}`;
    items.push({ id: node.id, title: node.title, path: route });
  }
  return items;
}

/** section id → content/ 下 JSON 相对路径（约定解析，无需手工维护） */
export function sectionIdToContentPath(sectionId: string): string | null {
  const primary = sectionId.match(/^primary-g(\d+)-(up|down)-c(\d+)-s(\d+)$/);
  if (primary) {
    return `primary/g${primary[1]}-${primary[2]}/c${primary[3]}-s${primary[4]}.json`;
  }
  const senior = sectionId.match(/^senior-(bx\d+|xx\d+)-c(\d+)-s(\d+)$/);
  if (senior) {
    return `senior/${senior[1]}/c${senior[2]}-s${senior[3]}.json`;
  }
  const uni = sectionId.match(/^uni-calc-(up|down)-c(\d+)-s(\d+)$/);
  if (uni) {
    return `university/calculus/c${uni[2]}-s${uni[3]}.json`;
  }
  const la = sectionId.match(/^uni-la-c(\d+)-s(\d+)$/);
  if (la) return `university/linear-algebra/c${la[1]}-s${la[2]}.json`;
  const prob = sectionId.match(/^uni-prob-c(\d+)-s(\d+)$/);
  if (prob) return `university/probability/c${prob[1]}-s${prob[2]}.json`;
  const junior = sectionId.match(/^junior-g(\d+)-(up|down)-c(\d+)-s(\d+)$/);
  if (junior) {
    return `junior/g${junior[1]}-${junior[2]}/c${junior[3]}-s${junior[4]}.json`;
  }
  return null;
}
