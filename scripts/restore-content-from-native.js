/**
 * 从 native-android assets 恢复 content/（备份早于错误修复时使用）
 * node scripts/restore-content-from-native.js
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const SRC = path.join(ROOT, 'native-android', 'app', 'src', 'main', 'assets', 'content');
const DEST = path.join(ROOT, 'content');

function copyDir(src, dest) {
  fs.mkdirSync(dest, { recursive: true });
  for (const name of fs.readdirSync(src, { withFileTypes: true })) {
    const s = path.join(src, name.name);
    const d = path.join(dest, name.name);
    if (name.isDirectory()) copyDir(s, d);
    else if (name.name.endsWith('.json')) fs.copyFileSync(s, d);
  }
}

if (!fs.existsSync(SRC)) {
  console.error('Missing native assets content:', SRC);
  process.exit(1);
}

copyDir(SRC, DEST);
console.log(`Restored ${DEST} from ${SRC}`);
