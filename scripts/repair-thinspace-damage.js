/**
 * 针对性修复：仅处理 $\\,$ / $\\, / ]_$ 等已知损坏（不跑完整 fix-latex-content）
 * node scripts/repair-thinspace-damage.js [--dry-run]
 */
const fs = require('fs');
const path = require('path');

const CONTENT = path.join(__dirname, '..', 'content');
const DRY = process.argv.includes('--dry-run');

/** 仅修复已确认的损坏模式 */
function repairThinSpaceBreak(s) {
  if (!s || typeof s !== 'string') return s;
  if (!/\$\\,|\$\\,\$|\]_\$|=\$\[/.test(s)) return s;

  let r = s;
  // $\,$ → \,
  r = r.replace(/\$\s*\\,\s*\$/g, '\\,');
  // 过早闭合的 $ 紧跟 \,
  r = r.replace(/\$\\,/g, '\\,');
  // [uv]_$a^b → [uv]_a^b
  r = r.replace(/\]_\$/g, ']_');
  // \,$dx → \,dx（去掉微分前多余 $）
  r = r.replace(/\\,\$(d[a-zA-Z\\{}]+)/g, '\\,$1');
  // =$[ → =[
  r = r.replace(/=\$\[/g, '=[');
  // [-$expr$]_ → [$-expr$]_ 或合并（常见定积分边界）
  r = r.replace(/\[\-\$([^$]+)\$\]_/g, '[-$1]_');
  r = r.replace(/\[\-\$([^$]+)\$\]_\$/g, '[-$1]_');

  return r;
}

function needsRepair(s) {
  return typeof s === 'string' && /\$\\,|\$\\,\$|\]_\$|=\$\[/.test(s);
}

function walkRepair(obj) {
  if (typeof obj === 'string') return repairThinSpaceBreak(obj);
  if (Array.isArray(obj)) return obj.map(walkRepair);
  if (obj && typeof obj === 'object') {
    const out = {};
    for (const [k, v] of Object.entries(obj)) out[k] = walkRepair(v);
    return out;
  }
  return obj;
}

function treeHasRepair(obj) {
  if (typeof obj === 'string') return needsRepair(obj);
  if (Array.isArray(obj)) return obj.some(treeHasRepair);
  if (obj && typeof obj === 'object') return Object.values(obj).some(treeHasRepair);
  return false;
}

function findFiles(dir, files = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) findFiles(p, files);
    else if (e.name.endsWith('.json') && !['toc.json', 'search-index.json'].includes(e.name)) {
      files.push(p);
    }
  }
  return files;
}

function main() {
  const changed = [];
  for (const file of findFiles(CONTENT)) {
    const raw = fs.readFileSync(file, 'utf8');
    const data = JSON.parse(raw);
    if (!treeHasRepair(data)) continue;

    const fixed = walkRepair(data);
    const out = JSON.stringify(fixed, null, 2) + '\n';
    if (out !== raw) {
      const rel = path.relative(CONTENT, file).replace(/\\/g, '/');
      changed.push(rel);
      if (!DRY) fs.writeFileSync(file, out);
    }
  }

  console.log(DRY ? '[dry-run] ' : '', `Repaired ${changed.length} files:`);
  changed.forEach((f) => console.log(' ', f));
}

if (require.main === module) main();

module.exports = { repairThinSpaceBreak };
