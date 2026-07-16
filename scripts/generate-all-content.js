/**
 * 一键生成全部缺失内容（调用各批次脚本）
 * 运行: node scripts/generate-all-content.js
 */
const { execSync } = require('child_process');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const scripts = [
  'generate-batch1-content.js',
  'generate-batch-primary-rest.js',
  'generate-batch-junior.js',
  'generate-batch-senior.js',
  'generate-batch-university.js',
];

console.log('数学世界 · 全量内容生成\n');

for (const script of scripts) {
  const fp = path.join(__dirname, script);
  try {
    require('fs').accessSync(fp);
  } catch {
    console.log(`⏭  跳过（尚未创建）: ${script}`);
    continue;
  }
  console.log(`\n▶ 运行 ${script}...`);
  execSync(`node "${fp}"`, { cwd: ROOT, stdio: 'inherit' });
}

console.log('\n▶ 运行校验...');
execSync('node scripts/validate-content.js', { cwd: ROOT, stdio: 'inherit' });

console.log('\n▶ 统计缺失...');
execSync('node scripts/list-missing.js', { cwd: ROOT, stdio: 'inherit' });
