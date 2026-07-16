import katex from 'katex';

const BLOCK_REGEX = /\$\$([\s\S]+?)\$\$/g;
const INLINE_REGEX = /\$([^$\n]+?)\$/g;

/** 若已是 $...$ 或 $$...$$ 则原样返回，否则包裹为行内公式 */
export function wrapLatex(text: string): string {
  const t = text.trim();
  if (!t) return '';
  if (t.startsWith('$$') && t.endsWith('$$')) return t;
  if (t.startsWith('$') && t.endsWith('$')) return t;
  return `$${t}$`;
}

/**
 * 仅渲染 $...$ / $$...$$ 中的 LaTeX，不做自动包裹（避免二次破坏与 HTML 泄漏）。
 */
export function renderLatex(text: string): string {
  if (!text) return '';
  let result = text.replace(BLOCK_REGEX, (_, tex) => {
    try {
      return katex.renderToString(tex.trim(), { displayMode: true, throwOnError: false });
    } catch {
      return `<span class="text-red-500">[公式错误]</span>`;
    }
  });
  result = result.replace(INLINE_REGEX, (_, tex) => {
    try {
      return katex.renderToString(tex.trim(), { displayMode: false, throwOnError: false });
    } catch {
      return `<span class="text-red-500">[公式错误]</span>`;
    }
  });
  return result;
}

export function hasLatex(text: string): boolean {
  return text.includes('$') || /\\[a-zA-Z]+/.test(text);
}
