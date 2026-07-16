const fs = require('fs');
const path = require('path');

const dir = path.join(__dirname, '..', 'content', 'senior');
const issues = [];

function walk(d) {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, e.name);
    if (e.isDirectory()) walk(p);
    else if (e.name.endsWith('.json')) {
      let data;
      try {
        data = JSON.parse(fs.readFileSync(p, 'utf8'));
      } catch (err) {
        issues.push({ file: p, err: 'parse: ' + err.message });
        continue;
      }
      const req = ['id', 'title', 'summary', 'concepts', 'keyPoints', 'typicalProblems', 'commonMistakes', 'relatedTopics', 'difficulty', 'readingTimeMinutes'];
      for (const k of req) {
        if (data[k] == null) issues.push({ id: data.id, field: k });
      }
      for (const c of data.concepts || []) {
        if (c.example == null) issues.push({ id: data.id, concept: c.name, field: 'example' });
      }
    }
  }
}
walk(dir);
console.log('issues', issues.length);
issues.slice(0, 40).forEach((i) => console.log(i));
