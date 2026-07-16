/**
 * 同步 KaTeX 到 Android assets（外部字体，避免内嵌 CSS 撑爆内存）
 * node scripts/sync-katex-assets.js
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const KATEX_SRC = path.join(ROOT, 'node_modules', 'katex', 'dist');
const DEST = path.join(ROOT, 'native-android', 'app', 'src', 'main', 'assets', 'katex');

function copyFile(src, dest) {
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.copyFileSync(src, dest);
}

function copyDir(src, dest) {
  fs.mkdirSync(dest, { recursive: true });
  for (const name of fs.readdirSync(src, { withFileTypes: true })) {
    const s = path.join(src, name.name);
    const d = path.join(dest, name.name);
    if (name.isDirectory()) copyDir(s, d);
    else fs.copyFileSync(s, d);
  }
}

if (!fs.existsSync(KATEX_SRC)) {
  console.error('KaTeX not found. Run: npm install');
  process.exit(1);
}

if (fs.existsSync(DEST)) {
  for (const name of ['katex.min.js', 'katex.min.css']) {
    const p = path.join(DEST, name);
    if (fs.existsSync(p)) fs.unlinkSync(p);
  }
  const fontsDir = path.join(DEST, 'fonts');
  if (fs.existsSync(fontsDir)) fs.rmSync(fontsDir, { recursive: true, force: true });
}
fs.mkdirSync(DEST, { recursive: true });

copyFile(path.join(KATEX_SRC, 'katex.min.js'), path.join(DEST, 'katex.min.js'));
copyFile(path.join(KATEX_SRC, 'katex.min.css'), path.join(DEST, 'katex.min.css'));
copyDir(path.join(KATEX_SRC, 'fonts'), path.join(DEST, 'fonts'));

const fontCount = fs.readdirSync(path.join(DEST, 'fonts')).filter((f) => f.endsWith('.woff2')).length;
if (fontCount < 10) {
  console.error('KaTeX fonts incomplete');
  process.exit(1);
}

console.log('Synced KaTeX →', DEST);
console.log('KaTeX fonts:', fontCount);
