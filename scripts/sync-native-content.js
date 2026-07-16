/**
 * 将 content/ 同步到原生 Android assets（599 节 + toc + search-index）
 * node scripts/sync-native-content.js
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const SRC = path.join(ROOT, 'content');
const DEST = path.join(ROOT, 'native-android', 'app', 'src', 'main', 'assets', 'content');

function copyDir(src, dest) {
  fs.mkdirSync(dest, { recursive: true });
  for (const name of fs.readdirSync(src, { withFileTypes: true })) {
    const s = path.join(src, name.name);
    const d = path.join(dest, name.name);
    if (name.isDirectory()) copyDir(s, d);
    else if (name.name.endsWith('.json')) fs.copyFileSync(s, d);
  }
}

if (fs.existsSync(DEST)) fs.rmSync(DEST, { recursive: true, force: true });
copyDir(SRC, DEST);

let sections = 0;
function countSections(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) countSections(p);
    else if (/c\d+-s\d+\.json$/.test(e.name)) sections++;
  }
}
countSections(DEST);

const toc = JSON.parse(fs.readFileSync(path.join(DEST, 'toc.json'), 'utf8'));
const expected = toc.statistics?.total?.sections ?? 599;
console.log(`Synced content → ${DEST}`);
console.log(`Section files: ${sections} (expected ${expected})`);
if (sections !== expected) {
  console.error('Section count mismatch!');
  process.exit(1);
}
