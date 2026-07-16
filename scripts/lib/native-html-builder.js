const katex = require('katex');
const { wrapLatex, prepareForKatex, consolidateSplitDollars } = require('./latex-normalizer');

const DIFFICULTY = ['', '基础认读', '运算应用', '单章综合', '综合提高', '证明综合'];
const BLOCK_REGEX = /\$\$([\s\S]+?)\$\$/g;
const INLINE_REGEX = /\$([^$\n]+?)\$/g;

function esc(s) {
  return (s || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function renderLatex(text) {
  if (!text) return '';
  let result = text.replace(BLOCK_REGEX, (_, tex) => {
    try {
      return katex.renderToString(tex.trim(), {
        displayMode: true,
        throwOnError: false,
        strict: false,
        trust: true,
      });
    } catch {
      return '<span style="color:#c62828">[公式]</span>';
    }
  });
  result = result.replace(INLINE_REGEX, (_, tex) => {
    try {
      return katex.renderToString(tex.trim(), {
        displayMode: false,
        throwOnError: false,
        strict: false,
        trust: true,
      });
    } catch {
      return '<span style="color:#c62828">[公式]</span>';
    }
  });
  return result;
}

function mathInline(text, inline = false) {
  const prepared = prepareForKatex(text, false);
  const html = renderLatex(prepared);
  const tag = inline ? 'span' : 'div';
  const cls = inline ? 'math-inline math-inline--inline' : 'math-inline';
  return `<${tag} class="${cls}">${html}</${tag}>`;
}

function mathDisplay(text) {
  let raw = consolidateSplitDollars(text || '');
  if (!raw.includes('$')) raw = wrapLatex(raw);
  const prepared = prepareForKatex(raw, false);
  const html = renderLatex(prepared);
  return `<div class="math-display">${html}</div>`;
}

function badge(text) {
  return `<span class="badge">${esc(text)}</span>`;
}

function labelBlock(label, body) {
  if (!body || !body.trim()) return '';
  return `<div class="label-block"><div class="label">${esc(label)}</div>${mathInline(body)}</div>`;
}

function labelBlockDisplay(label, body) {
  if (!body || !body.trim()) return '';
  return `<div class="label-block"><div class="label">${esc(label)}</div>${mathDisplay(body)}</div>`;
}

function buildOverview(c) {
  const sb = [];
  sb.push('<div class="badges">');
  sb.push(badge(`难度 ${c.difficulty}`));
  sb.push(badge(DIFFICULTY[c.difficulty] || ''));
  sb.push(badge(`约 ${c.readingTimeMinutes || 5} 分钟`));
  sb.push('</div>');
  sb.push(`<div class="card">${mathInline(c.summary || '')}</div>`);
  if (c.formulas && c.formulas.length) {
    sb.push('<div class="section-title">核心公式</div>');
    for (const f of c.formulas) {
      sb.push('<div class="formula-card">');
      sb.push(mathDisplay(wrapLatex(f)));
      sb.push('</div>');
    }
  }
  return sb.join('');
}

function buildConcepts(concepts) {
  const sb = [];
  concepts
    .filter((c) => c.name && c.name.trim())
    .forEach((c, i) => {
      sb.push('<div class="card">');
      sb.push(`<div class="concept-title">${mathInline(`${i + 1}. ${c.name}`, true)}</div>`);
      sb.push(labelBlock('定义', c.definition));
      sb.push(labelBlock('直观', c.intuition));
      if (c.formula) sb.push(labelBlockDisplay('公式', c.formula));
      if (c.example) sb.push(labelBlock('例题', c.example));
      if (c.counterexample) sb.push(labelBlock('反例', c.counterexample));
      sb.push('</div>');
    });
  return sb.join('');
}

function buildKeyPoints(points) {
  return (points || [])
    .map(
      (p) =>
        `<div class="card row-item"><span class="bullet">•</span><div class="flex1">${mathInline(p)}</div></div>`,
    )
    .join('');
}

function buildProblems(problems) {
  const sb = [];
  (problems || []).forEach((p, i) => {
    sb.push('<div class="card">');
    sb.push(`<div class="concept-title">题 ${i + 1}</div>`);
    sb.push(labelBlock('题目', p.question));
    sb.push(labelBlock('思路', p.approach));
    sb.push(labelBlock('解答', p.solution));
    sb.push('</div>');
  });
  return sb.join('');
}

function buildMistakes(c, titleById) {
  const sb = [];
  for (const m of c.commonMistakes || []) {
    sb.push('<div class="card warn-card">');
    sb.push(`<div class="row-item"><span class="warn-x">✕</span><div class="flex1">${mathInline(m.mistake)}</div></div>`);
    sb.push(`<div class="muted pad-top">${mathInline(m.reason)}</div>`);
    sb.push('</div>');
  }
  if (c.relatedTopics && c.relatedTopics.length) {
    sb.push('<div class="section-title">关联知识</div>');
    for (const rid of c.relatedTopics) {
      const title = titleById[rid];
      if (title) {
        sb.push(`<a class="link-card" href="section://${rid}">${esc(title)}</a>`);
      }
    }
  }
  return sb.join('');
}

function buildTabBody(content, tab, titleById) {
  switch (tab) {
    case 0:
      return buildOverview(content);
    case 1:
      return buildConcepts(content.concepts || []);
    case 2:
      return buildKeyPoints(content.keyPoints);
    case 3:
      return buildProblems(content.typicalProblems);
    case 4:
      return buildMistakes(content, titleById);
    default:
      return '';
  }
}

module.exports = { buildTabBody };
