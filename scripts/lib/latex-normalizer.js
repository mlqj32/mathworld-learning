/** 与 Android LatexNormalizer / Web katex.ts 对齐 */

function wrapLatex(text) {
  const t = (text || '').trim();
  if (!t) return t;
  if (t.startsWith('$$') && t.endsWith('$$')) return t;
  if (t.startsWith('$') && t.endsWith('$') && t.indexOf('$', 1) === t.length - 1) return t;
  if (t.includes('$')) return t;
  return `$${t}$`;
}

function consolidateSplitDollars(text) {
  let s = text || '';
  s = s.replace(/\\，/g, '，');
  s = s.replace(/\$\$/g, '');
  const n = (s.match(/\$/g) || []).length;
  // 偶数个 $ 且 ≥4：多为「$式1$，$式2$」并列，不合并
  if (n >= 4 && n % 2 === 0) return s;
  // 奇数个 $ 且 >2：多为「$a，$b$」误拆，合并
  if (n > 2 && n % 2 === 1) {
    s = s.replace(/，\$/g, '，');
    s = s.replace(/;\s*\$/g, '; ');
    s = s.replace(/\\,\s*\$/g, '\\, ');
  }
  return s;
}

function normalizeForKatex(raw) {
  let s = (raw || '').trim();
  if (!s) return s;
  s = s.replace(/\\dfrac/g, '\\frac').replace(/\\tfrac/g, '\\frac');
  return s;
}

/** 公式片段是否含 LaTeX / 数学特征 */
function looksLikeMath(segment) {
  const t = (segment || '').trim();
  if (!t) return false;
  if (/\\[a-zA-Z]/.test(t)) return true;
  if (/[=^_]/.test(t) && /[a-zA-Z0-9\\]/.test(t)) return true;
  return false;
}

/** 合并误拆的 $a$，b$（中间段无 $ 开头） */
function mergeErroneousSplitFormula(text) {
  return text.replace(/\$([^$]{1,120})\$，([^$][^$]{0,200})\$/g, (full, a, b) => {
    if (!/\\|[_=^]|\\\\/.test(b)) return full;
    return `$${a}，${b}$`;
  });
}

/** 删除 ]^$n 等误插 $ */
function fixStrayDollarAfterCaret(text) {
  return text.replace(/\]\^\$([A-Za-z0-9]+)/g, ']$1');
}

/** $式$[\\cos...] → $式[\\cos...]$ */
function fixBracketLatexContinuation(text) {
  return text.replace(/\$([^$]+)\$(\[[^\]]*\\[^\]]*\])/g, (_, a, b) => `$${a}${b}$`);
}

/** $\sin30$°、\sin60$° → 合并度数进公式 */
function fixDegreeDelimiter(text) {
  let s = text.replace(/\$([^$]+)\$°/g, (_, inner) => `$${inner}°$`);
  s = s.replace(
    /(^|[^$\\])(\\(?:[^$\\]|\\.)+?\$)(?=°)/g,
    (_, before, chunk) => `${before}$${chunk.slice(0, -1)}°$`,
  );
  s = s.replace(
    /(^|[^$\\])(\\angle\s*[A-Za-z]\s*=\s*\d+)°/g,
    (_, before, chunk) => `${before}$${chunk}°$`,
  );
  return s;
}

/** \{ $...$ \} 集合（仅半开/裸花括号，跳过已包好的 $\\{...\\}$） */
function fixSetBraceNotation(text) {
  return text.replace(/(^|[^$])\\{((?:[^}\\]|\\.)+?)\\}/g, (match, before, inner) => {
    if (before === '$') return match;
    if (!/\\|\$/.test(inner)) return match;
    const body = inner.replace(/\$/g, '');
    return `${before}$\\{${body}\\}$`;
  });
}

/** 50$% → $50\%$ */
function fixPercentAfterDollar(text) {
  return text.replace(/(\d+)\$%/g, (_, n) => `$${n}\\%$`);
}

/** 合并误插入 TeX 命令内部的 $：\fr$ac→\frac，f$_$Z→f_Z，$P$($→$P($ */
function removeDollarInsideCommandNames(text) {
  let s = text || '';
  for (let i = 0; i < 12; i++) {
    const next = s.replace(/\\([a-zA-Z]{0,12})\$([a-zA-Z]+)/g, '\\$1$2');
    if (next === s) break;
    s = next;
  }
  s = s.replace(/([A-Za-z0-9])\$_\$/g, '$1_');
  s = s.replace(/([A-Za-z0-9])\$_\{/g, '$1_{');
  s = s.replace(/\$([A-Za-z])\$\(/g, '$$1(');
  return s;
}

/** 删除公式中间误插的 $，如 \varphi$，dv=\rho */
function removeStrayMidFormulaDollar(text) {
  return text.replace(
    /(\\(?:[^$\\]|\\.)*?)\$(?=，(?:(?!\$).)*?(?:\\|[a-zA-Z]\s*[=+\-*]|[_^]|\\frac|[0-9]+\^))/g,
    '$1',
  );
}

/** 全串修复半开 $（仅在 $ 外生效，避免破坏 $...$ 闭合定界符） */
function fixHalfOpenTrailingGlobally(text) {
  let result = '';
  let i = 0;
  let inMath = false;

  while (i < text.length) {
    const ch = text[i];
    if (ch === '$' && text[i + 1] !== '$') {
      inMath = !inMath;
      result += ch;
      i += 1;
      continue;
    }

    if (!inMath) {
      const rest = text.slice(i);
      const cmdMatch = rest.match(/^(\\(?:[^$\\]|\\.)+?\$)(?=\s*[\u4e00-\u9fff，。；：！？（）、°]|$)/);
      const cmdBody = cmdMatch ? cmdMatch[1].slice(0, -1) : '';
      if (cmdMatch && /\\[a-zA-Z]{2,}/.test(cmdBody)) {
        result += `$${cmdMatch[1].slice(0, -1)}$`;
        i += cmdMatch[1].length;
        continue;
      }
    }

    result += ch;
    i += 1;
  }
  return result;
}

/** $a$，b$，c$ → $a$，$b$，$c$ */
function splitCommaSeparatedMath(text) {
  return text.replace(/\$([^$]+)\$/g, (match, inner) => {
    if (!inner.includes('，') || !/\\/.test(inner)) return match;
    if (/\\text\{[^}]*，/.test(inner)) return match;
    const parts = inner.split('，');
    if (parts.length < 2) return match;
    if (parts.filter((p) => /\\[a-zA-Z]/.test(p.trim())).length < 2) return match;
    const wrapped = parts.map((part) => {
      const t = part.trim();
      if (!t) return t;
      if (!looksLikeMath(t)) return t;
      const core = t.replace(/^\$|\$$/g, '');
      return `$${core}$`;
    });
    if (!wrapped.some((p) => p.startsWith('$') && p.endsWith('$'))) return match;
    return wrapped.join('，');
  });
}

/** 去掉误包的中文假公式块 */
function unwrapFalseMathBlocks(text) {
  return text.replace(/\$([^$]*)\$/g, (match, inner) => {
    if (/\\/.test(inner)) return match;
    if (/[\u4e00-\u9fff]/.test(inner) && !/[=^_^{}]/.test(inner)) return inner;
    return match;
  });
}

/** 纯文本段内裸露 \cmd 片段外包 $ */
function wrapNakedLatexOutsideMath(text) {
  return transformOutsideMath(text, (plain) => {
    if (!plain.includes('\\')) return plain;
    return plain
      .split(/([，；。：！？、])/)
      .map((part) => {
        if (/^[，；。：！？、]$/.test(part)) return part;
        const t = part.trim();
        if (!t || t.includes('$')) return part;
        if (!looksLikeMath(t)) return part;
        return part.replace(t, `$${t}$`);
      })
      .join('');
  });
}

/** $\\{ $...$ \\} → $\\{...\\}$ */
function fixSetBraceHalfOpen(text) {
  return text.replace(/\\{(\$[^}]+\$)\\}/g, (_, inner) => {
    return `$\\{${inner.replace(/\$/g, '')}\\}$`;
  });
}

/** [\\hat\\theta_L,\\hat\\theta_U] 置信区间 */
function fixHatIntervalBracket(text) {
  return text.replace(/\[\\hat[^\]]+\]/g, (m) => `$[${m.slice(1, -1)}]$`);
}

/** 构建前统一修复 $ 定界符错乱（须在 transformOutsideMath 配对之前执行） */
function fixDelimiterCorruption(text) {
  if (!text || !text.includes('\\')) return text || '';
  let s = text;
  s = removeDollarInsideCommandNames(s);
  s = fixStrayDollarAfterCaret(s);
  s = mergeErroneousSplitFormula(s);
  s = removeStrayMidFormulaDollar(s);
  s = fixHalfOpenTrailingGlobally(s);
  s = fixDegreeDelimiter(s);
  s = fixSetBraceHalfOpen(s);
  s = fixHatIntervalBracket(s);
  s = fixBracketLatexContinuation(s);
  s = splitCommaSeparatedMath(s);
  s = unwrapFalseMathBlocks(s);
  s = consolidateSplitDollars(s);
  return s;
}

/** 仅在 $ / $$ 定界符之外做定界符修复，避免破坏已正确的公式 */
function transformOutsideMath(input, transformPlain) {
  const src = input || '';
  const out = [];
  let i = 0;

  while (i < src.length) {
    if (src[i] === '$' && i + 1 < src.length && src[i + 1] === '$') {
      const end = src.indexOf('$$', i + 2);
      if (end === -1) {
        out.push(src.slice(i));
        break;
      }
      out.push('$$', src.slice(i + 2, end), '$$');
      i = end + 2;
      continue;
    }
    if (src[i] === '$') {
      const end = src.indexOf('$', i + 1);
      if (end === -1) {
        out.push(transformPlain(src.slice(i)));
        break;
      }
      out.push('$', src.slice(i + 1, end), '$');
      i = end + 1;
      continue;
    }
    const nextDollar = src.indexOf('$', i);
    const plain = nextDollar === -1 ? src.slice(i) : src.slice(i, nextDollar);
    out.push(transformPlain(plain));
    i = nextDollar === -1 ? src.length : nextDollar;
  }
  return out.join('');
}

function fixPlainDelimiters(plain) {
  let s = plain;
  // \{ $...$ \} → $\{...\}$
  s = s.replace(/\\\{\$([^$]+)\$\}/g, (_, inner) => `$\\{${inner}\\}$`);
  // 纯文本 \{1,2,3\} → $\{1,2,3\}$
  s = s.replace(/\\{([^{}$]{1,120})\\}/g, (_, inner) => `$\\{${inner}\\}$`);
  // |$...$| → $|...|$
  s = s.replace(/\|(\$[^$]+\$)\|/g, (_, inner) => {
    const body = inner.slice(1, -1);
    return `$|${body}|$`;
  });
  for (let n = 0; n < 8; n++) {
    const next = s.replace(
      /(^|[^$\\])(\\(?:[^$\\]|\\.)+?\$)(?=[\u4e00-\u9fff，。；：！？（）、]|$)/g,
      (_, before, chunk) => {
        const body = chunk.slice(0, -1);
        if (!/\\[a-zA-Z]/.test(body)) return _;
        return `${before}$${body}$`;
      },
    );
    if (next === s) break;
    s = next;
  }
  return s;
}

function fixSplitDelimiters(input) {
  return transformOutsideMath(input, fixPlainDelimiters);
}

function escapeHtml(s) {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/\n/g, '<br/>');
}

function escapeHtmlOutsideMath(input) {
  return transformOutsideMath(input, escapeHtml);
}

function prepareForKatex(input, displayMode = false) {
  const raw = input || '';
  if (displayMode) {
    let t = raw.trim();
    if (t.startsWith('$$') && t.endsWith('$$')) t = t.slice(2, -2);
    else if (t.startsWith('$') && t.endsWith('$') && t.indexOf('$', 1) === t.length - 1) t = t.slice(1, -1);
    return normalizeForKatex(t);
  }
  return escapeHtmlOutsideMath(fixSplitDelimiters(raw));
}

module.exports = {
  wrapLatex,
  fixSplitDelimiters,
  fixDelimiterCorruption,
  prepareForKatex,
  normalizeForKatex,
  transformOutsideMath,
  consolidateSplitDollars,
};
