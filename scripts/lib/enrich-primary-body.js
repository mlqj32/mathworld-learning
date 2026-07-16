/**
 * 将小学低年级内容扩写到与 g3–g6 知识库相同的详细程度
 */

function enrichConcept(c) {
  let definition = String(c.definition || '').trim();
  const intuition = String(c.intuition || '').trim();
  const example = String(c.example || '').trim();
  const formula = c.formula ? String(c.formula).trim() : '';

  if (definition.length < 55) {
    const parts = [
      definition,
      intuition,
      example,
      formula ? `相关公式：${formula}` : '',
    ].filter(Boolean);
    definition = parts.join('。').replace(/[。.]{2,}/g, '。');
    if (definition.length < 55) {
      definition += '。练习时应结合具体情境验算，并说清楚每一步的道理。';
    }
  }

  const out = {
    name: c.name,
    definition,
    intuition,
    example,
  };
  if (c.counterexample) out.counterexample = c.counterexample;
  if (formula) out.formula = formula;
  return out;
}

const KEY_POINT_TAIL = [
  { test: /认识|读写|数的|组成|分与合|比大小|第几|0|10|11|20|100|1000|10000|数数/, point: '能在生活情境中指认数量并正确读写' },
  { test: /加|减|混合|连加|连减|口算|笔算|凑十|退位|进位/, point: '会检查计算结果并用逆运算验算' },
  { test: /图形|拼|立体|平面|角|线段|厘米|米|长度|观察/, point: '能在实物或图中找出对应特征并描述' },
  { test: /解决问题|求剩余|求总数|求相差|购物|推理|数量关系/, point: '能分清已知与未知，先想再列式' },
  { test: /乘法|除法|口诀|求商|有余数/, point: '能联系口诀或分与合解释算理' },
  { test: /统计|数据|收集/, point: '能读懂表格或图例中的信息' },
  { test: /运算|复习|关联/, point: '能用自己的话举例说明核心方法' },
];

function pickKeyPointTail(title, chapterTitle) {
  const blob = `${title} ${chapterTitle}`;
  for (const rule of KEY_POINT_TAIL) {
    if (rule.test.test(blob)) return rule.point;
  }
  return '能用自己的话举例说明核心方法';
}

function enrichKeyPoints(keyPoints, title, chapterTitle) {
  const list = [...(keyPoints || [])].filter(Boolean);
  if (list.length >= 4) return list.slice(0, 6);
  const tail = pickKeyPointTail(title, chapterTitle);
  if (!list.includes(tail)) list.push(tail);
  while (list.length < 4) {
    const extra = '独立完成一道典型题并讲清道理';
    if (!list.includes(extra)) list.push(extra);
    else break;
  }
  return list.slice(0, 6);
}

function enrichSummary(summary, title) {
  let s = String(summary || '').trim();
  if (s.length >= 25) return s;
  return `掌握「${title}」的核心方法：${s || '理解概念并完成基本练习'}。`;
}

function enrichBody(body, meta = {}) {
  const { title = '', chapterTitle = '' } = meta;
  const concepts = (body.concepts || []).map(enrichConcept);
  if (concepts.length >= 2 && !concepts[1].counterexample) {
    const m = body.commonMistakes?.[0];
    if (m?.mistake) concepts[1].counterexample = m.mistake;
  }
  return {
    summary: enrichSummary(body.summary, title),
    readingTimeMinutes: body.readingTimeMinutes,
    concepts,
    keyPoints: enrichKeyPoints(body.keyPoints, title, chapterTitle),
    ...(body.formulas?.length ? { formulas: body.formulas } : {}),
    typicalProblems: body.typicalProblems || [],
    commonMistakes: body.commonMistakes || [],
  };
}

function needsEnrich(body) {
  const concepts = body.concepts || [];
  if (concepts.length < 2) return true;
  if (concepts.some((c) => String(c.definition || '').length < 55)) return true;
  if ((body.keyPoints || []).length < 4) return true;
  if (String(body.summary || '').length < 25) return true;
  return false;
}

module.exports = { enrichConcept, enrichBody, enrichKeyPoints, needsEnrich };
