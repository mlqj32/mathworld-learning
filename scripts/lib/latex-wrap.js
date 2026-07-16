/**
 * 安全的 LaTeX 包裹逻辑（供内容批量修复脚本使用）
 */

const ENV_NAMES = 'cases|pmatrix|vmatrix|matrix|bmatrix|Bmatrix|aligned|array|split|gather';

function readBalancedBraces(text, start) {
  if (text[start] !== '{') return start;
  let depth = 0;
  for (let i = start; i < text.length; i++) {
    if (text[i] === '{') depth++;
    else if (text[i] === '}') {
      depth--;
      if (depth === 0) return i + 1;
    }
  }
  return text.length;
}

function readEnvironment(text, start) {
  const m = text.slice(start).match(new RegExp(`^\\\\begin\\{(${ENV_NAMES})\\}`));
  if (!m) return start;
  const env = m[1];
  const endTag = `\\end{${env}}`;
  const idx = text.indexOf(endTag, start + m[0].length);
  if (idx === -1) return start;
  return idx + endTag.length;
}

function readLatexRun(text, start) {
  if (text.slice(start, start + 6) === '\\begin') {
    const envEnd = readEnvironment(text, start);
    if (envEnd > start) return envEnd;
  }

  let i = start;
  while (i < text.length) {
    const ch = text[i];
    if (ch === '\\') {
      if (text.slice(i, i + 6) === '\\begin') {
        const envEnd = readEnvironment(text, i);
        if (envEnd > i) {
          i = envEnd;
          continue;
        }
      }
      const m = text.slice(i).match(/^\\[a-zA-Z]+/);
      if (!m) break;
      i += m[0].length;
      if (i < text.length && text[i] === '[') {
        i++;
        while (i < text.length && text[i] !== ']') i++;
        if (i < text.length) i++;
      }
      while (i < text.length && text[i] === '{') {
        i = readBalancedBraces(text, i);
      }
      continue;
    }
    if (ch === '_' || ch === '^') {
      i++;
      if (i < text.length && text[i] === '{') {
        i = readBalancedBraces(text, i);
      } else if (i < text.length) {
        i++;
      }
      continue;
    }
    if (ch === '{') {
      i = readBalancedBraces(text, i);
      continue;
    }
    if (/[0-9a-zA-Z=+\-*/.,;:()| \t<>≤≥≠&']/.test(ch)) {
      i++;
      continue;
    }
    break;
  }
  return i;
}

function isMathRun(s) {
  const t = s.trim();
  if (!t || t.length < 2) return false;
  if (hasNaturalLang(t)) return false;
  if (/^[\u4e00-\u9fff]+$/.test(t)) return false;
  if (/\\begin\{/.test(t)) return true;
  if (/[\^_<>=≤≥≠/]|\\[a-zA-Z]/.test(t)) return /[0-9a-zA-Z]/.test(t);
  if (/^[a-zA-Z]\([a-zA-Z0-9,\s]+\)$/.test(t)) return true;
  if (/^[a-zA-Z0-9]+=[a-zA-Z0-9+\-*^/().]+$/.test(t)) return true;
  if (/^\d[\d.\-+*/^()a-zA-Z<>=≤≥≠\s]+$/.test(t) && /[\^<>=/+\-*]/.test(t)) return true;
  return false;
}

function readBareMathRun(text, start) {
  if (text.slice(start, start + 6) === '\\begin') {
    const envEnd = readEnvironment(text, start);
    if (envEnd > start) return envEnd;
  }

  let i = start;
  while (i < text.length && text[i] === ' ') i++;
  if (i >= text.length || !/[0-9a-zA-Z(\\]/.test(text[i])) return start;

  const begin = i;
  while (i < text.length) {
    if (text.slice(i, i + 6) === '\\begin') {
      const envEnd = readEnvironment(text, i);
      if (envEnd > i) {
        i = envEnd;
        continue;
      }
    }
    if (text[i] === '\\' && /^\\[a-zA-Z]/.test(text.slice(i))) {
      i = readLatexRun(text, i);
      continue;
    }
    const ch = text[i];
    if (ch === '_' || ch === '^') {
      i++;
      if (i < text.length && text[i] === '{') {
        i = readBalancedBraces(text, i);
      } else if (i < text.length) {
        i++;
      }
      continue;
    }
    if (ch === '{') {
      i = readBalancedBraces(text, i);
      continue;
    }
    if (/[0-9a-zA-Z=+\-*/.^_()<>≤≥≠,| \t']/.test(ch)) {
      i++;
    } else {
      break;
    }
  }
  while (i > begin && text[i - 1] === ' ') i--;

  const run = text.slice(begin, i).trim();
  return isMathRun(run) ? i : start;
}

function autoWrapBareLatex(text) {
  if (!text) return text;

  let result = '';
  let i = 0;

  while (i < text.length) {
    if (text[i] === '$') {
      const isDouble = text[i + 1] === '$';
      const delim = isDouble ? '$$' : '$';
      const start = i;
      i += delim.length;
      while (i < text.length) {
        if (text.slice(i, i + delim.length) === delim) {
          i += delim.length;
          break;
        }
        i++;
      }
      result += text.slice(start, i);
      continue;
    }

    if (text.slice(i, i + 6) === '\\begin') {
      const end = readEnvironment(text, i);
      if (end > i) {
        result += `$${text.slice(i, end).trim()}$`;
        i = end;
        continue;
      }
    }

    if (text[i] === '\\' && /^\\[a-zA-Z]/.test(text.slice(i))) {
      const end = readLatexRun(text, i);
      const expr = text.slice(i, end).trim();
      if (expr) result += `$${expr}$`;
      i = end;
      continue;
    }

    const bareEnd = readBareMathRun(text, i);
    if (bareEnd > i) {
      const chunk = text.slice(i, bareEnd);
      const expr = chunk.trim();
      const lead = chunk.match(/^\s*/)[0];
      const trail = chunk.slice(lead.length + expr.length);
      result += `${lead}$${expr}$${trail}`;
      i = bareEnd;
      continue;
    }

    result += text[i];
    i++;
  }

  return result;
}

function isStructuralId(text) {
  return /^[a-z][a-z0-9]*(-[a-z0-9]+)+$/i.test(String(text || '').trim());
}

function hasMathSignals(text) {
  if (!text || isStructuralId(text)) return false;
  if (text.includes('\\') || text.includes('$')) return true;
  return /[\^_<>=≤≥≠/]|\d[a-zA-Z(]|[a-zA-Z]\d|[a-zA-Z]\([a-zA-Z0-9,\s]+\)|[a-zA-Z]=[a-zA-Z0-9]/.test(text);
}

function stripDollar(text) {
  return String(text || '').replace(/\$/g, '');
}

function stripDollarInsideText(text) {
  return text.replace(/\\text\{([^}]*)\}/g, (_, inner) => `\\text{${inner.replace(/\$/g, '')}}`);
}

/** 清除 LaTeX 环境块内误入的 $ */
function cleanEnvironmentBlocks(text) {
  const re = new RegExp(`\\\\begin\\{(${ENV_NAMES})\\}([\\s\\S]*?)\\\\end\\{\\1\\}`, 'g');
  return text.replace(re, (_, env, body) => {
    const clean = body
      .replace(/\$/g, '')
      .replace(/\s*'\s*=\s*/g, "'=")
      .replace(/\$\s*\\\\/g, '\\\\');
    return `\\begin{${env}}${clean}\\end{${env}}`;
  });
}

function deepPreRepair(text) {
  let s = text;
  s = s.replace(/\\text\{\$/g, '\\text{');
  s = s.replace(/\$\（/g, '（');
  s = s.replace(/;\$\$/g, ';\\quad ');
  s = s.replace(/;\s*\$\$/g, ';\\quad ');
  s = s.replace(/\$\$/g, '');

  // 被拆碎的换行：,$\ $ 或 $\\ $
  s = s.replace(/,\s*\$\s*\\\\\s*\$?\s*/g, ', \\\\ ');
  s = s.replace(/,\s*\$\s*\\\s+(?=\$)/g, ', \\\\ ');
  s = s.replace(/\$\s*\\\s+(?=\$)/g, ' \\\\ ');
  s = s.replace(/,\s*\\\\\s+\$/g, ', \\\\ ');
  s = s.replace(/(?<![\\])\$\s*\\\\\s*\$?\s*/g, ' \\\\ ');

  // 撇号在 $ 外：$\mathbf y$' -> $\mathbf{y}'$
  s = s.replace(/\$([^$]+)\$'/g, (_, inner) => `$${inner}'$`);

  // 环境内/外的 $'=$ 碎片
  s = s.replace(/\$\s*'\s*=\s*/g, "'=");
  s = s.replace(/'\s*=\s*\$/g, "'=");

  // 清理矩阵/方程组环境内的 $
  s = cleanEnvironmentBlocks(s);

  // 指数嵌套 e^${$...$}$ 或 e^${...}$
  s = s.replace(/\^\$\{\s*\$([^$]+)\$\s*\}/g, '^{$1}');
  s = s.replace(/\^\$\{([^}]*)\}/g, '^{$1}');
  s = s.replace(/e\^\$\{([^}]*)\}/g, (_, inner) => `e^{${inner.replace(/\$/g, '')}}`);

  // \sqrt$[3] 误插入 $
  s = s.replace(/\\sqrt\s*\$\s*\[/g, '\\sqrt[');
  s = s.replace(/\\sqrt(\d+)(?=[^[{])/g, '\\sqrt{$1}');
  s = s.replace(/\\cis\b/g, '\\operatorname{cis}');
  s = s.replace(/\$\s*(\\[,;!])\s*\$/g, '$1');
  s = s.replace(/(\d)\$(?=\\end)/g, '$1');
  s = s.replace(/\$&/g, '&');
  s = s.replace(/&\$/g, '&');

  // A^${-1} 类
  s = s.replace(/\$\{([^}$]+)\}\$/g, '{$1}');

  return s;
}

function hasNaturalLang(text) {
  return /[\u4e00-\u9fff\u3000-\u303f\uff00-\uffef]/.test(text);
}

function isMostlyMath(text) {
  const withoutText = text.replace(/\\text\{[^}]*\}/g, '');
  return !hasNaturalLang(withoutText) && /\\[a-zA-Z]/.test(text);
}

function wrapFormulaLists(text) {
  return text.replace(
    /([\dA-Za-z_^{}\\=+\-<>()/.,\s]*\\quad[\dA-Za-z_^{}\\=+\-<>()/.,\s\\text{}\\（\\）\u4e00-\u9fff]*)/g,
    (m) => {
      const t = m.trim();
      if (!t.includes('\\quad') || m.includes('$')) return m;
      return `$${t}$`;
    },
  );
}

function wrapMathString(text) {
  const t = stripDollar(text).trim();
  if (!t) return t;
  if (!t.includes('\\') && !/[=<>≤≥≠^_]/.test(t)) return t;
  if (!hasNaturalLang(t)) {
    return `$${t}$`;
  }
  return autoWrapBareLatex(t);
}

function fixAdjacentDollars(text) {
  let out = text;
  let prev;
  do {
    prev = out;
    out = out.replace(/\$\s*\\\\\s*\$/g, ' \\\\ ');
    out = out.replace(/(\$[^$]+\$)\$\$([^$]+\$)/g, '$1 $2');
    out = out.replace(/(\$[^$]+\$)\$([^$\\][^$]*\$)/g, '$1 $2');
  } while (out !== prev);
  return out.replace(/\$\$/g, '');
}

function balanceOuterDollars(text) {
  const t = text.trim();
  if (!t.includes('$')) return t;
  const opens = (t.match(/\$/g) || []).length;
  if (opens % 2 !== 0) {
    if (!t.startsWith('$')) return `$${t}$`;
    return `${t}$`;
  }
  return t;
}

function unwrapMixedMathBlock(text) {
  const t = text.trim();
  if (!t.startsWith('$') || !t.endsWith('$') || t.length < 2) return text;
  const inner = t.slice(1, -1);
  if (hasNaturalLang(inner) && inner.includes('\\')) {
    return inner;
  }
  return text;
}

function fixString(s) {
  if (typeof s !== 'string' || !s) return s;
  if (isStructuralId(s)) return s;
  if (!hasMathSignals(s)) return s.replace(/。{2,}/g, '。');

  s = unwrapMixedMathBlock(s);
  let stripped = deepPreRepair(s);
  stripped = stripDollar(stripped);
  stripped = stripDollarInsideText(stripped);

  let out = stripped;
  if (stripped.includes('\\')) {
    if (isMostlyMath(stripped)) {
      out = `$${stripped.trim()}$`;
    } else {
      out = wrapFormulaLists(stripped);
      out = hasNaturalLang(out.replace(/\$[^$]*\$/g, ''))
        ? autoWrapBareLatex(out)
        : wrapMathString(out);
    }
  } else if (hasMathSignals(stripped)) {
    out = hasNaturalLang(stripped) ? autoWrapBareLatex(stripped) : `$${stripped.trim()}$`;
  }

  out = fixAdjacentDollars(out);
  out = balanceOuterDollars(out);
  out = out.replace(/。{2,}/g, '。');
  return out;
}

function hasExposedLatex(text) {
  if (!text || !text.includes('\\')) return false;
  const without = text.replace(/\$[^$]+\$/g, ' ');
  if (new RegExp(`\\\\begin\\{(${ENV_NAMES})\\}`).test(without)) return true;
  if (/\\end\{/.test(without)) return true;
  if (/\\[a-zA-Z]{2,}/.test(without)) return true;
  return false;
}

function hasBrokenLatex(text) {
  if (!text) return false;
  if (/\$&|&\$/.test(text)) return true;
  if (/\$\s*\\\\\s*\$/.test(text)) return true;
  if (/\$\s*'\s*=/.test(text)) return true;
  if (/\\sqrt\s*\$\s*\[/.test(text)) return true;
  if (/\$\{[^}]*\$/.test(text)) return true;
  if (/\$\$/.test(text)) return true;
  if (/\\text\{\$/.test(text)) return true;
  if (/\$\\[a-zA-Z]+_\$/.test(text)) return true;
  if (hasExposedLatex(text)) return true;
  if (text.includes('$')) {
    const opens = (text.match(/\$/g) || []).length;
    if (opens % 2 !== 0) return true;
  }
  return false;
}

function hasBareLatex(text) {
  if (!text || !hasMathSignals(text)) return false;
  const fixed = fixString(text);
  return fixed !== text;
}

module.exports = {
  autoWrapBareLatex,
  stripDollar,
  wrapMathString,
  fixString,
  hasBareLatex,
  hasBrokenLatex,
  hasExposedLatex,
};
