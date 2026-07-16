import type { Concept } from '@shared/types';
import { wrapLatex } from '../../lib/katex';
import { LatexText } from './LatexText';

interface ConceptCardProps {
  concept: Concept;
  index: number;
}

export function ConceptCard({ concept, index }: ConceptCardProps) {
  return (
    <article className="rounded-[var(--radius-lg)] border border-border bg-card p-5 shadow-card">
      <div className="flex items-start gap-3 mb-3">
        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-accent/10 text-accent text-sm font-semibold font-sans">
          {index + 1}
        </span>
        <h3 className="text-lg font-semibold text-accent flex-1 min-w-0">
          <LatexText text={concept.name} as="span" />
        </h3>
      </div>

      <div className="space-y-3 text-sm">
        <div>
          <p className="text-xs font-sans font-medium text-muted uppercase tracking-wide mb-1">定义</p>
          <LatexText text={concept.definition} className="text-ink leading-relaxed" as="p" />
        </div>
        <div>
          <p className="text-xs font-sans font-medium text-muted uppercase tracking-wide mb-1">直观理解</p>
          <LatexText text={concept.intuition} className="text-muted leading-relaxed" as="p" />
        </div>
        {concept.formula && (
          <div className="rounded-[var(--radius-md)] bg-highlight px-4 py-3 text-center">
            <LatexText text={wrapLatex(concept.formula)} />
          </div>
        )}
        <div>
          <p className="text-xs font-sans font-medium text-muted uppercase tracking-wide mb-1">例题</p>
          <LatexText text={concept.example} className="text-ink" as="p" />
        </div>
        {concept.counterexample && (
          <div className="rounded-[var(--radius-md)] border border-[var(--color-warning-border)] bg-[var(--color-warning-bg)] px-3 py-2">
            <p className="text-xs font-sans font-medium text-[var(--color-gold)] mb-1">易错 / 反例</p>
            <LatexText text={concept.counterexample} className="text-sm" as="p" />
          </div>
        )}
      </div>
    </article>
  );
}
