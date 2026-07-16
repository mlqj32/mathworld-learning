/** 从标题解析难度后缀，便于侧栏分行展示 */
export function parseTocTitle(title: string) {
  if (title.endsWith('（极难）')) {
    return { text: title.slice(0, -4), tag: 'extreme' as const };
  }
  if (title.endsWith('（困难）')) {
    return { text: title.slice(0, -4), tag: 'hard' as const };
  }
  return { text: title, tag: null };
}

interface TocTitleProps {
  title: string;
  /** 章标题用较小字号 */
  compact?: boolean;
}

export function TocTitle({ title, compact }: TocTitleProps) {
  const { text, tag } = parseTocTitle(title);
  return (
    <span className="toc-title-wrap">
      <span className={`toc-title-text ${compact ? 'toc-title-text--compact' : ''}`}>{text}</span>
      {tag && (
        <span className={`toc-diff-tag ${tag === 'extreme' ? 'toc-diff-tag--extreme' : 'toc-diff-tag--hard'}`}>
          {tag === 'extreme' ? '极难' : '困难'}
        </span>
      )}
    </span>
  );
}
