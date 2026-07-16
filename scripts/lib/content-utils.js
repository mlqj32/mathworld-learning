/**
 * 共享内容生成工具
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '../..');
const CONTENT_DIR = path.join(ROOT, 'content');

function sectionIdToContentPath(sectionId) {
  let m = sectionId.match(/^primary-g(\d+)-(up|down)-c(\d+)-s(\d+)$/);
  if (m) return `primary/g${m[1]}-${m[2]}/c${m[3]}-s${m[4]}.json`;
  m = sectionId.match(/^junior-g(\d+)-(up|down)-c(\d+)-s(\d+)$/);
  if (m) return `junior/g${m[1]}-${m[2]}/c${m[3]}-s${m[4]}.json`;
  m = sectionId.match(/^senior-(bx\d+|xx\d+)-c(\d+)-s(\d+)$/);
  if (m) return `senior/${m[1]}/c${m[2]}-s${m[3]}.json`;
  m = sectionId.match(/^uni-calc-(up|down)-c(\d+)-s(\d+)$/);
  if (m) return `university/calculus/c${m[2]}-s${m[3]}.json`;
  m = sectionId.match(/^uni-la-c(\d+)-s(\d+)$/);
  if (m) return `university/linear-algebra/c${m[1]}-s${m[2]}.json`;
  m = sectionId.match(/^uni-prob-c(\d+)-s(\d+)$/);
  if (m) return `university/probability/c${m[1]}-s${m[2]}.json`;
  return null;
}

function getDifficulty(sectionId, segmentId) {
  if (segmentId === 'primary') {
    const g = parseInt(sectionId.match(/primary-g(\d+)/)?.[1] || '1', 10);
    return g <= 2 ? 1 : 2;
  }
  if (segmentId === 'junior') {
    const g = parseInt(sectionId.match(/junior-g(\d+)/)?.[1] || '7', 10);
    return g <= 7 ? 2 : 3;
  }
  if (segmentId === 'senior') {
    if (sectionId.includes('-xx')) return sectionId.includes('-xx2') || sectionId.includes('-xx3') ? 4 : 3;
    return 3;
  }
  if (segmentId === 'university') {
    if (sectionId.includes('uni-la') || sectionId.includes('uni-prob')) return 4;
    const ch = parseInt(sectionId.match(/-c(\d+)-s/)?.[1] || '1', 10);
    return ch >= 3 ? 5 : 4;
  }
  return 3;
}

function pickRelated(sectionId, allIds) {
  const m = sectionId.match(/^(.*-c\d+)-s(\d+)$/);
  if (!m) return [];
  const prefix = m[1];
  const cur = parseInt(m[2], 10);
  const siblings = allIds
    .filter((id) => id.startsWith(`${prefix}-s`) && id !== sectionId)
    .sort((a, b) => parseInt(a.match(/-s(\d+)$/)[1], 10) - parseInt(b.match(/-s(\d+)$/)[1], 10));

  if (siblings.length >= 2) {
    const scored = siblings.map((id) => ({
      id,
      dist: Math.abs(parseInt(id.match(/-s(\d+)$/)[1], 10) - cur),
    }));
    scored.sort((a, b) => a.dist - b.dist);
    return scored.slice(0, Math.min(3, siblings.length)).map((s) => s.id);
  }

  const gradeMatch = sectionId.match(/^((?:primary|junior)-g\d+-(?:up|down)|senior-(?:bx|xx)\d+|uni-(?:calc-(?:up|down)|la|prob))/);
  if (!gradeMatch) return siblings.slice(0, 2);
  const gradePrefix = gradeMatch[1];
  const chapterNum = parseInt(sectionId.match(/-c(\d+)-s/)[1], 10);
  return allIds
    .filter((id) => id.startsWith(gradePrefix) && id !== sectionId)
    .map((id) => ({ id, dist: Math.abs(parseInt(id.match(/-c(\d+)-s/)[1], 10) - chapterNum) }))
    .sort((a, b) => a.dist - b.dist || a.id.localeCompare(b.id))
    .slice(0, Math.min(3, Math.max(2, allIds.length)))
    .map((s) => s.id);
}

function buildTopic(id, title, body, relatedTopics, segmentId) {
  return {
    id,
    title,
    level: 'topic',
    parentSection: id,
    relatedTopics,
    difficulty: body.difficulty ?? getDifficulty(id, segmentId),
    ...body,
  };
}

function writeTopic(id, title, body, allIds, segmentId, options = {}) {
  const { skipExisting = process.env.SKIP_EXISTING === '1', force = process.env.FORCE === '1' } = options;
  const relPath = sectionIdToContentPath(id);
  if (!relPath) throw new Error(`无法解析路径: ${id}`);
  const filePath = path.join(CONTENT_DIR, relPath);
  if (skipExisting && !force && fs.existsSync(filePath)) return 'skipped';
  const relatedTopics = pickRelated(id, allIds);
  const topic = buildTopic(id, title, body, relatedTopics, segmentId);
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  fs.writeFileSync(filePath, `${JSON.stringify(topic, null, 2)}\n`, 'utf8');
  return 'written';
}

module.exports = {
  ROOT,
  CONTENT_DIR,
  sectionIdToContentPath,
  getDifficulty,
  pickRelated,
  buildTopic,
  writeTopic,
};
