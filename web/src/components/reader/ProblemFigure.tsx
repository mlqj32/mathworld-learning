interface ProblemFigureProps {
  question: string;
  solution?: string;
}

function extractCount(text: string | undefined, fallback = 4): number {
  if (!text) return fallback;
  const m = text.match(/(\d+)\s*[只个条根朵块张本支]/);
  return m ? Math.min(parseInt(m[1], 10), 12) : fallback;
}

function BirdsFigure({ count }: { count: number }) {
  return (
    <figure className="my-3 rounded-[var(--radius-md)] border border-dashed border-border bg-surface/80 p-4 not-prose">
      <figcaption className="text-xs font-sans text-muted mb-3 text-center">示意图</figcaption>
      <svg viewBox="0 0 280 80" className="w-full max-w-xs mx-auto" aria-hidden>
        {Array.from({ length: count }, (_, i) => {
          const x = 20 + i * (240 / Math.max(count - 1, 1));
          return (
            <g key={i} transform={`translate(${count === 1 ? 130 : x}, 40)`}>
              <ellipse cx="0" cy="8" rx="14" ry="10" fill="var(--color-accent)" opacity="0.85" />
              <circle cx="10" cy="-2" r="6" fill="var(--color-accent)" />
              <polygon points="14,-4 22,-8 14,-10" fill="var(--color-gold)" />
              <ellipse cx="-8" cy="4" rx="10" ry="5" fill="var(--color-accent)" opacity="0.5" transform="rotate(-30)" />
            </g>
          );
        })}
      </svg>
    </figure>
  );
}

function CirclesFigure({ count }: { count: number }) {
  return (
    <figure className="my-3 rounded-[var(--radius-md)] border border-dashed border-border bg-surface/80 p-4 not-prose">
      <figcaption className="text-xs font-sans text-muted mb-3 text-center">示意图</figcaption>
      <div className="flex flex-wrap justify-center gap-2">
        {Array.from({ length: count }, (_, i) => (
          <span
            key={i}
            className="w-8 h-8 rounded-full border-2 border-accent bg-accent/10"
          />
        ))}
      </div>
    </figure>
  );
}

function ShapesFigure({ label }: { label: string }) {
  return (
    <figure className="my-3 rounded-[var(--radius-md)] border border-dashed border-border bg-surface/80 p-4 not-prose">
      <figcaption className="text-xs font-sans text-muted mb-3 text-center">{label}</figcaption>
      <svg viewBox="0 0 200 100" className="w-full max-w-[200px] mx-auto" aria-hidden>
        <rect x="20" y="20" width="50" height="50" rx="4" fill="none" stroke="var(--color-accent)" strokeWidth="2" />
        <circle cx="120" cy="45" r="25" fill="none" stroke="var(--color-accent)" strokeWidth="2" />
        <polygon points="170,70 185,30 200,70" fill="none" stroke="var(--color-accent)" strokeWidth="2" />
      </svg>
    </figure>
  );
}

/** 题目含「图」字时自动生成示意图 */
export function ProblemFigure({ question, solution }: ProblemFigureProps) {
  const q = question.replace(/\$/g, '');
  if (!/图|如图/.test(q)) return null;

  if (/小鸟|几只鸟|鸟/.test(q)) {
    return <BirdsFigure count={extractCount(solution, 4)} />;
  }
  if (/圆片|圆形|几个圆|圆/.test(q)) {
    const count = extractCount(solution, extractCount(q, 3));
    return <CirclesFigure count={count} />;
  }
  if (/三角形|正方形|长方形|图形/.test(q)) {
    return <ShapesFigure label="示意图" />;
  }
  if (/图/.test(q)) {
    return <ShapesFigure label="参考图" />;
  }
  return null;
}
