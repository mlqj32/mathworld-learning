import { renderLatex } from '../../lib/katex';

interface LatexTextProps {
  text: string;
  className?: string;
  as?: 'span' | 'div' | 'p';
}

export function LatexText({ text, className = '', as: Tag = 'span' }: LatexTextProps) {
  return (
    <Tag
      className={className}
      dangerouslySetInnerHTML={{ __html: renderLatex(text) }}
    />
  );
}
