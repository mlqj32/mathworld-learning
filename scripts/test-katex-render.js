const katex = require('katex');
const fs = require('fs');
const path = require('path');

function renderLatex(text) {
  const BLOCK_REGEX = /\$\$([\s\S]+?)\$\$/g;
  const INLINE_REGEX = /\$([^$\n]+?)\$/g;
  let result = text.replace(BLOCK_REGEX, (_, tex) =>
    katex.renderToString(tex.trim(), { displayMode: true, throwOnError: false }),
  );
  result = result.replace(INLINE_REGEX, (_, tex) =>
    katex.renderToString(tex.trim(), { displayMode: false, throwOnError: false }),
  );
  return result;
}

const file = process.argv[2] || 'content/university/calculus/c9-s1.json';
const data = JSON.parse(fs.readFileSync(file, 'utf8'));
const samples = [
  ...(data.formulas || []),
  ...(data.concepts || []).flatMap((c) => [c.definition, c.formula, c.example].filter(Boolean)),
  ...(data.typicalProblems || []).flatMap((p) => [p.question, p.solution].filter(Boolean)),
];

let bad = 0;
for (const s of samples) {
  const html = renderLatex(s);
  const issues = [];
  if (html.includes('spanclass') || html.includes('class="katex') && s.includes('class="katex'))
    issues.push('html-in-source');
  if (/\$[^$]+\$/.test(html)) issues.push('unrendered-$');
  if (html.includes('[公式错误]')) issues.push('katex-error');
  if (issues.length) {
    bad++;
    console.log('BAD:', issues.join(','));
    console.log('  in:', s.slice(0, 120));
    console.log('  out:', html.slice(0, 200));
  }
}
console.log(`\n${path.basename(file)}: ${samples.length} samples, ${bad} issues`);
