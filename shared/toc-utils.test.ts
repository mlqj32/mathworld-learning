import { describe, expect, it } from 'vitest';
import {
  flattenSections,
  getAdjacentSections,
  sectionIdToContentPath,
  findPathToNode,
} from './toc-utils';
import type { TocNode } from './types';

const miniTree: TocNode[] = [
  {
    id: 'primary',
    title: '小学',
    level: 'segment',
    children: [
      {
        id: 'primary-g1-up',
        title: '一年级上',
        level: 'grade',
        children: [
          {
            id: 'primary-g1-up-c1',
            title: '第一章',
            level: 'chapter',
            children: [
              { id: 'primary-g1-up-c1-s1', title: '第一节', level: 'section' },
              { id: 'primary-g1-up-c1-s2', title: '第二节', level: 'section' },
            ],
          },
        ],
      },
    ],
  },
];

describe('sectionIdToContentPath', () => {
  it('maps section id to content path', () => {
    expect(sectionIdToContentPath('primary-g1-up-c1-s1')).toBe('primary/g1-up/c1-s1.json');
  });

  it('returns null for invalid id', () => {
    expect(sectionIdToContentPath('invalid')).toBeNull();
  });
});

describe('flattenSections', () => {
  it('flattens section nodes with ancestry', () => {
    const sections = flattenSections(miniTree);
    expect(sections).toHaveLength(2);
    expect(sections[0].gradeTitle).toBe('一年级上');
  });
});

describe('getAdjacentSections', () => {
  it('returns prev and next', () => {
    const sections = flattenSections(miniTree);
    const { prev, next } = getAdjacentSections(sections, 'primary-g1-up-c1-s2');
    expect(prev?.id).toBe('primary-g1-up-c1-s1');
    expect(next).toBeNull();
  });
});

describe('findPathToNode', () => {
  it('finds path from root to node', () => {
    const path = findPathToNode(miniTree, 'primary-g1-up-c1-s1');
    expect(path.map((n) => n.id)).toEqual([
      'primary',
      'primary-g1-up',
      'primary-g1-up-c1',
      'primary-g1-up-c1-s1',
    ]);
  });
});
