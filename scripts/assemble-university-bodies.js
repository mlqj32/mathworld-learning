/**
 * 组装 batch-university-bodies.js（146 个小节正文）
 * 运行: node scripts/assemble-university-bodies.js
 */
const fs = require('fs');
const path = require('path');

const sections = JSON.parse(
  fs.readFileSync(path.join(__dirname, 'uni-sections-list.json'), 'utf8'),
);

const calcUp1 = require('./bodies-specs/calc-up');
const calcUp2 = require('./bodies-specs/calc-up-c3-c7');
const calcDown1 = require('./bodies-specs/calc-down-c8-c9');
const calcDown2 = require('./bodies-specs/calc-down-c10-c12');
const linearAlgebra = require('./bodies-specs/linear-algebra');
const probability = require('./bodies-specs/probability');

const CONTENT_BODIES = {
  ...calcUp1,
  ...calcUp2,
  ...calcDown1,
  ...calcDown2,
  ...linearAlgebra,
  ...probability,
};

const ids = sections.map((s) => s.id);
const missing = ids.filter((id) => !CONTENT_BODIES[id]);
const extra = Object.keys(CONTENT_BODIES).filter((id) => !ids.includes(id));

if (missing.length) {
  console.error('Missing bodies:', missing);
  process.exit(1);
}
if (extra.length) {
  console.warn('Extra keys (ignored):', extra);
}

const out = `/**
 * 大学内容正文 · 146 个小节
 * 与 generate-batch-university.js 配合使用
 */
const CONTENT_BODIES = ${JSON.stringify(CONTENT_BODIES, null, 2)};

module.exports = { CONTENT_BODIES };
`;

const outPath = path.join(__dirname, 'batch-university-bodies.js');
fs.writeFileSync(outPath, out, 'utf8');

const stat = fs.statSync(outPath);
console.log(`Written ${Object.keys(CONTENT_BODIES).length} bodies`);
console.log(`File size: ${stat.size} bytes (${(stat.size / 1024).toFixed(1)} KB)`);
