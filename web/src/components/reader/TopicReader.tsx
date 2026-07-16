import type { TopicContent } from '@shared/types';
import { wrapLatex } from '../../lib/katex';
import { ConceptCard } from './ConceptCard';
import { ProblemCard } from './ProblemCard';
import { LatexText } from './LatexText';
import { RelatedTopicsGraph } from './RelatedTopicsGraph';

interface TopicReaderProps {
  content: TopicContent;
}

const DIFFICULTY_LABELS = ['', '基础认读', '运算应用', '单章综合', '综合提高', '证明综合'];

export function TopicReader({ content }: TopicReaderProps) {
  return (
    <article className="reader-prose max-w-reader mx-auto px-4 py-8 lg:px-8">
      <header className="mb-8">
        <div className="flex flex-wrap items-center gap-2 mb-3 font-sans text-xs">
          <span className="px-2 py-0.5 rounded-full bg-accent/10 text-accent">
            难度 {content.difficulty} · {DIFFICULTY_LABELS[content.difficulty]}
          </span>
          <span className="text-muted">约 {content.readingTimeMinutes} 分钟</span>
        </div>
        <h1 className="text-2xl lg:text-3xl font-bold text-accent mb-4 leading-tight">
          {content.title}
        </h1>
        <blockquote className="border-l-4 pl-4 text-muted italic text-base">
          <LatexText text={content.summary} as="span" />
        </blockquote>
      </header>

      <section aria-labelledby="sec-concepts">
        <h2 id="sec-concepts">是什么</h2>
        <div className="grid gap-4 not-prose">
          {content.concepts.map((c, i) => (
            <ConceptCard key={c.name} concept={c} index={i} />
          ))}
        </div>
      </section>

      <section aria-labelledby="sec-importance">
        <h2 id="sec-importance">为什么重要</h2>
        <ul>
          {content.keyPoints.map((p) => (
            <li key={p}><LatexText text={p} as="span" /></li>
          ))}
        </ul>
      </section>

      {content.formulas && content.formulas.length > 0 && (
        <section aria-labelledby="sec-formulas">
          <h2 id="sec-formulas">核心公式 / 规则</h2>
          <div className="rounded-[var(--radius-lg)] border border-border bg-card p-5 shadow-card space-y-3 not-prose">
            {content.formulas.map((f) => (
              <div key={f} className="text-center py-1">
                <LatexText text={wrapLatex(f)} />
              </div>
            ))}
          </div>
        </section>
      )}

      <section aria-labelledby="sec-problems">
        <h2 id="sec-problems">典型题型</h2>
        <div className="grid gap-3 not-prose">
          {content.typicalProblems.map((p, i) => (
            <ProblemCard key={i} problem={p} index={i} />
          ))}
        </div>
      </section>

      <section aria-labelledby="sec-mistakes">
        <h2 id="sec-mistakes">易错点</h2>
        <div className="space-y-3 not-prose">
          {content.commonMistakes.map((m) => (
            <div
              key={m.mistake}
              className="rounded-[var(--radius-md)] border border-[var(--color-warning-border)] bg-[var(--color-warning-bg)] p-4"
            >
              <p className="font-medium text-ink mb-1">❌ <LatexText text={m.mistake} as="span" /></p>
              <LatexText text={m.reason} className="text-sm text-muted" as="p" />
            </div>
          ))}
        </div>
      </section>

      {content.relatedTopics.length > 0 && (
        <section aria-labelledby="sec-related">
          <h2 id="sec-related">和前后知识的联系</h2>
          <RelatedTopicsGraph
            currentId={content.parentSection ?? content.id}
            relatedIds={content.relatedTopics}
          />
        </section>
      )}
    </article>
  );
}
