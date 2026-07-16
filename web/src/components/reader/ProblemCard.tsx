import { useState } from 'react';
import type { TypicalProblem } from '@shared/types';
import { LatexText } from './LatexText';
import { ProblemFigure } from './ProblemFigure';

interface ProblemCardProps {
  problem: TypicalProblem;
  index: number;
}

export function ProblemCard({ problem, index }: ProblemCardProps) {
  const [open, setOpen] = useState(false);

  return (
    <article className="rounded-[var(--radius-lg)] border border-border bg-card overflow-hidden shadow-card">
      <button
        type="button"
        className="w-full flex items-start gap-3 p-4 text-left hover:bg-card-hover transition-colors"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
      >
        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded bg-accent text-white text-xs font-sans font-bold">
          {index + 1}
        </span>
        <div className="flex-1 min-w-0">
          <LatexText text={problem.question} className="text-ink font-medium" as="p" />
          <ProblemFigure question={problem.question} solution={problem.solution} />
          <p className="text-xs text-muted mt-1 font-sans">{open ? '点击收起解答' : '点击展开解答'}</p>
        </div>
        <svg
          className={`w-5 h-5 text-muted shrink-0 transition-transform ${open ? 'rotate-180' : ''}`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>
      {open && (
        <div className="px-4 pb-4 pt-0 border-t border-border bg-surface/50">
          <div className="mt-3 space-y-2 text-sm">
            <div>
              <p className="text-xs font-sans font-medium text-accent mb-1">思路</p>
              <LatexText text={problem.approach} as="p" />
            </div>
            <div>
              <p className="text-xs font-sans font-medium text-accent mb-1">解答</p>
              <LatexText text={problem.solution} as="p" />
            </div>
          </div>
        </div>
      )}
    </article>
  );
}
