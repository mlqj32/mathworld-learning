function body(summary, concepts, keyPoints, typicalProblems, commonMistakes, opts = {}) {
  return {
    summary,
    readingTimeMinutes: opts.readingTimeMinutes || (opts.difficultyHint === 5 ? 25 : 20),
    concepts,
    keyPoints,
    ...(opts.formulas ? { formulas: opts.formulas } : {}),
    typicalProblems,
    commonMistakes,
  };
}

function def(name, definition, intuition, example, counterexample, formula) {
  const c = { name, definition, intuition, example };
  if (counterexample) c.counterexample = counterexample;
  if (formula) c.formula = formula;
  return c;
}

function prob(question, approach, solution) {
  return { question, approach, solution };
}

function mistake(mistakeText, reason) {
  return { mistake: mistakeText, reason };
}

module.exports = { body, def, prob, mistake };
