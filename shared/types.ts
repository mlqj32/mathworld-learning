/** 数学世界 · 共享类型定义 */

export type NodeLevel = 'segment' | 'grade' | 'chapter' | 'section' | 'topic';
export type ThemeMode = 'light' | 'dark' | 'eye-care';
export type SegmentId = 'primary' | 'junior' | 'senior' | 'university';

export interface TocNode {
  id: string;
  title: string;
  level: NodeLevel;
  children?: TocNode[];
  edition?: string;
  isbn?: string;
  note?: string;
  textbookSeries?: string;
  sectionNum?: number;
}

export interface TocMeta {
  project: string;
  version: string;
  generatedAt: string;
  description: string;
  nodeLevels: NodeLevel[];
  contentLeafLevel: string;
  sources: string[];
}

export interface TocStatistics {
  title?: string;
  totalNodes: number;
  sections: number;
}

export interface TocDocument {
  meta: TocMeta;
  statistics: Record<string, TocStatistics>;
  tree: TocNode[];
}

export interface Concept {
  name: string;
  definition: string;
  intuition: string;
  formula?: string;
  example: string;
  counterexample?: string;
}

export interface TypicalProblem {
  question: string;
  approach: string;
  solution: string;
}

export interface CommonMistake {
  mistake: string;
  reason: string;
}

export interface TopicContent {
  id: string;
  title: string;
  level: 'topic';
  parentSection: string;
  summary: string;
  concepts: Concept[];
  keyPoints: string[];
  formulas?: string[];
  typicalProblems: TypicalProblem[];
  commonMistakes: CommonMistake[];
  relatedTopics: string[];
  difficulty: 1 | 2 | 3 | 4 | 5;
  readingTimeMinutes: number;
}

export interface BreadcrumbItem {
  id: string;
  title: string;
  path: string;
}

export interface FlatSection {
  id: string;
  title: string;
  segmentId: string;
  segmentTitle: string;
  gradeId: string;
  gradeTitle: string;
  chapterId: string;
  chapterTitle: string;
  path: BreadcrumbItem[];
}

export interface SearchResult {
  id: string;
  title: string;
  path: string;
  snippet: string;
  type: 'section' | 'content';
}
