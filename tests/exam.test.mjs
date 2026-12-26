import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

import {
  HISTORY_MCQ,
  HISTORY_TRUE_FALSE,
  HISTORY_ESSAYS,
  KNOWLEDGE_MODULES
} from '../src/data/history11.js';
import {
  TINHOC_MCQ,
  TINHOC_TRUE_FALSE,
  TINHOC_ESSAYS,
  TINHOC_KNOWLEDGE
} from '../src/data/tinhoc11.js';
import {
  HOAHOC_MCQ,
  HOAHOC_TRUE_FALSE,
  HOAHOC_SHORT,
  HOAHOC_ESSAYS,
  HOAHOC_KNOWLEDGE
} from '../src/data/hoahoc11.js';
import {
  SINH_MCQ,
  SINH_TRUE_FALSE,
  SINH_SHORT,
  SINH_ESSAYS,
  SINH_KNOWLEDGE
} from '../src/data/sinh11.js';
import {
  VATLY_MCQ,
  VATLY_TRUE_FALSE,
  VATLY_SHORT,
  VATLY_ESSAYS,
  VATLY_KNOWLEDGE
} from '../src/data/vatly11.js';
import {
  EXAM_PRESETS,
  calculateMoetTrueFalseScore,
  checkShortAnswer,
  shuffleMcqOptions,
  generateMockExam,
  gradeMockExam
} from '../src/engine/exam.js';

test('History 11 question bank integrity', () => {
  assert.equal(HISTORY_MCQ.length, 39, 'Expected 39 MCQs (Câu 1..30, 32..40)');
  assert.equal(HISTORY_TRUE_FALSE.length, 13, 'Expected 13 True/False passage questions');
  assert.equal(HISTORY_ESSAYS.length, 3, 'Expected 3 Essay topics');
  assert.equal(KNOWLEDGE_MODULES.length, 3, 'Expected 3 Knowledge summary modules');

  const mcqIds = new Set();
  for (const q of HISTORY_MCQ) {
    assert.ok(!mcqIds.has(q.id), `Duplicate MCQ id ${q.id}`);
    mcqIds.add(q.id);
    assert.equal(q.options.length, 4, `MCQ ${q.id} must have 4 options`);
    assert.ok(q.answer >= 0 && q.answer <= 3, `MCQ ${q.id} answer out of bounds`);
    assert.ok(q.question.trim().length > 5);
    assert.ok(q.explanation.trim().length > 5);
  }

  const tfIds = new Set();
  for (const q of HISTORY_TRUE_FALSE) {
    assert.ok(!tfIds.has(q.id), `Duplicate TF id ${q.id}`);
    tfIds.add(q.id);
    assert.equal(q.statements.length, 4, `TF ${q.id} must have 4 statements`);
    assert.deepEqual(
      q.statements.map((s) => s.key),
      ['a', 'b', 'c', 'd']
    );
    for (const st of q.statements) {
      assert.equal(typeof st.answer, 'boolean');
      assert.ok(st.text.trim().length > 5);
      assert.ok(st.explanation.trim().length > 5);
    }
  }

  const tf10 = HISTORY_TRUE_FALSE.find((q) => q.number === 10);
  assert.ok(tf10?.timeline, 'Câu 10 must include structured timeline diagram data');
  assert.equal(tf10.timeline.events.length, 5);

  for (const es of HISTORY_ESSAYS) {
    const rubricSum = es.rubric.reduce((acc, r) => acc + r.points, 0);
    assert.equal(Math.round(rubricSum * 100) / 100, es.maxPoints, `Essay ${es.id} rubric sum must match maxPoints`);
  }
});

test('MOET progressive True/False scoring rules', () => {
  assert.equal(calculateMoetTrueFalseScore(0), 0);
  assert.equal(calculateMoetTrueFalseScore(1), 0.1);
  assert.equal(calculateMoetTrueFalseScore(2), 0.25);
  assert.equal(calculateMoetTrueFalseScore(3), 0.5);
  assert.equal(calculateMoetTrueFalseScore(4), 1.0);
});

test('shuffleMcqOptions preserves the exact correct option text', () => {
  const sample = HISTORY_MCQ[0];
  const expectedText = sample.options[sample.answer];
  const shuffled = shuffleMcqOptions(sample);
  assert.equal(shuffled.options[shuffled.answer], expectedText);
  assert.equal(shuffled.options.length, 4);
});

test('generateMockExam & gradeMockExam for hk1_outline (3-4-3 = 10.0)', () => {
  const exam = generateMockExam({
    presetId: 'hk1_outline',
    mcqPool: HISTORY_MCQ,
    tfPool: HISTORY_TRUE_FALSE,
    essayPool: HISTORY_ESSAYS
  });

  assert.equal(exam.mcqs.length, EXAM_PRESETS.hk1_outline.mcqCount);
  assert.equal(exam.trueFalse.length, EXAM_PRESETS.hk1_outline.tfCount);
  assert.equal(exam.essays.length, EXAM_PRESETS.hk1_outline.essayCount);

  const perfectResponses = {
    mcq: Object.fromEntries(exam.mcqs.map((q) => [q.id, q.answer])),
    tf: Object.fromEntries(
      exam.trueFalse.map((q) => [
        q.id,
        Object.fromEntries(q.statements.map((st) => [st.key, st.answer]))
      ])
    ),
    essaySelfScores: Object.fromEntries(exam.essays.map((e) => [e.id, e.maxPoints]))
  };

  const perfect = gradeMockExam(exam, perfectResponses);
  assert.equal(perfect.mcqScore, 3.0);
  assert.equal(perfect.tfScore, 4.0);
  assert.equal(perfect.essayScore, 3.0);
  assert.equal(perfect.totalScore, 10.0);
});

test('generateMockExam & gradeMockExam for moet_2025 (24 TN + 4 TF = 10.0)', () => {
  const exam = generateMockExam({
    presetId: 'moet_2025',
    mcqPool: HISTORY_MCQ,
    tfPool: HISTORY_TRUE_FALSE,
    essayPool: HISTORY_ESSAYS
  });

  assert.equal(exam.mcqs.length, 24);
  assert.equal(exam.trueFalse.length, 4);
  assert.equal(exam.essays.length, 0);

  // Partial score test: 10 MCQ right (2.5), TF with 1, 2, 3, 4 statements right (0.1 + 0.25 + 0.5 + 1.0 = 1.85)
  const responses = {
    mcq: Object.fromEntries(
      exam.mcqs.map((q, idx) => [q.id, idx < 10 ? q.answer : (q.answer + 1) % 4])
    ),
    tf: Object.fromEntries(
      exam.trueFalse.map((q, idx) => {
        const rightTarget = idx + 1; // 1, 2, 3, 4
        const map = {};
        q.statements.forEach((st, sIdx) => {
          map[st.key] = sIdx < rightTarget ? st.answer : !st.answer;
        });
        return [q.id, map];
      })
    )
  };

  const graded = gradeMockExam(exam, responses);
  assert.equal(graded.mcqScore, 2.5);
  assert.equal(graded.tfScore, 1.85);
  assert.equal(graded.totalScore, 4.35);
});

test('All referenced question figure images exist on disk', () => {
  const allItems = [
    ...HOAHOC_MCQ,
    ...HOAHOC_TRUE_FALSE,
    ...HOAHOC_SHORT,
    ...HOAHOC_ESSAYS,
    ...SINH_MCQ,
    ...SINH_TRUE_FALSE,
    ...SINH_SHORT,
    ...SINH_ESSAYS,
    ...VATLY_MCQ,
    ...VATLY_TRUE_FALSE,
    ...VATLY_SHORT,
    ...VATLY_ESSAYS
  ];
  let checkedCount = 0;
  for (const item of allItems) {
    const figs = item.images || (item.image ? [{ src: item.image }] : []);
    for (const fig of figs) {
      const diskPath = path.resolve(process.cwd(), fig.src);
      assert.ok(fs.existsSync(diskPath), `Missing image asset: ${fig.src} (from ${item.id})`);
      checkedCount++;
    }
  }
  assert.ok(checkedCount >= 18, `Expected at least 18 figure references, found ${checkedCount}`);
});

test('Tin hoc 11 question bank integrity & mock exam scoring', () => {
  assert.equal(TINHOC_MCQ.length, 30, 'Expected 30 MCQs');
  assert.equal(TINHOC_TRUE_FALSE.length, 10, 'Expected 10 True/False questions');
  assert.equal(TINHOC_ESSAYS.length, 6, 'Expected 6 Essay topics');
  assert.equal(TINHOC_KNOWLEDGE.length, 3, 'Expected 3 Knowledge modules');

  const ids = new Set();
  for (const q of TINHOC_MCQ) {
    assert.ok(!ids.has(q.id), `Duplicate id ${q.id}`);
    ids.add(q.id);
    assert.equal(q.options.length, 4);
    assert.ok(q.answer >= 0 && q.answer <= 3);
  }
  for (const q of TINHOC_TRUE_FALSE) {
    assert.ok(!ids.has(q.id), `Duplicate id ${q.id}`);
    ids.add(q.id);
    assert.equal(q.statements.length, 4);
    for (const st of q.statements) assert.equal(typeof st.answer, 'boolean');
  }
  for (const es of TINHOC_ESSAYS) {
    const sum = es.rubric.reduce((a, r) => a + r.points, 0);
    assert.equal(Math.round(sum * 100) / 100, es.maxPoints);
  }

  const exam = generateMockExam({
    presetId: 'moet_2025',
    mcqPool: TINHOC_MCQ,
    tfPool: TINHOC_TRUE_FALSE,
    essayPool: TINHOC_ESSAYS
  });
  const perfect = gradeMockExam(exam, {
    mcq: Object.fromEntries(exam.mcqs.map((q) => [q.id, q.answer])),
    tf: Object.fromEntries(
      exam.trueFalse.map((q) => [q.id, Object.fromEntries(q.statements.map((st) => [st.key, st.answer]))])
    )
  });
  assert.equal(perfect.totalScore, 10.0);
});

test('Sinh hoc 11 question bank integrity & mock exam scoring', () => {
  assert.equal(SINH_MCQ.length, 45, 'Expected 45 MCQs');
  assert.equal(SINH_TRUE_FALSE.length, 4, 'Expected 4 True/False questions');
  assert.equal(SINH_SHORT.length, 10, 'Expected 10 Short Answer questions');
  assert.equal(SINH_ESSAYS.length, 3, 'Expected 3 Essay topics');
  assert.equal(SINH_KNOWLEDGE.length, 3, 'Expected 3 Knowledge modules');

  const ids = new Set();
  for (const q of SINH_MCQ) {
    assert.ok(!ids.has(q.id), `Duplicate id ${q.id}`);
    ids.add(q.id);
    assert.equal(q.options.length, 4);
    assert.ok(q.answer >= 0 && q.answer <= 3);
  }
  for (const q of SINH_TRUE_FALSE) {
    assert.ok(!ids.has(q.id), `Duplicate id ${q.id}`);
    ids.add(q.id);
    assert.equal(q.statements.length, 4);
    for (const st of q.statements) assert.equal(typeof st.answer, 'boolean');
  }
  for (const es of SINH_ESSAYS) {
    const sum = es.rubric.reduce((a, r) => a + r.points, 0);
    assert.equal(Math.round(sum * 100) / 100, es.maxPoints);
  }

  const exam = generateMockExam({
    presetId: 'moet_2025',
    mcqPool: SINH_MCQ,
    tfPool: SINH_TRUE_FALSE,
    essayPool: SINH_ESSAYS
  });
  const perfect = gradeMockExam(exam, {
    mcq: Object.fromEntries(exam.mcqs.map((q) => [q.id, q.answer])),
    tf: Object.fromEntries(
      exam.trueFalse.map((q) => [q.id, Object.fromEntries(q.statements.map((st) => [st.key, st.answer]))])
    )
  });
  assert.equal(perfect.totalScore, 10.0);
});

test('Hoa hoc 11 question bank integrity & mock exam scoring', () => {
  assert.equal(HOAHOC_MCQ.length, 51, 'Expected 51 MCQs');
  assert.equal(HOAHOC_TRUE_FALSE.length, 7, 'Expected 7 True/False questions');
  assert.equal(HOAHOC_SHORT.length, 14, 'Expected 14 Short Answer questions');
  assert.equal(HOAHOC_ESSAYS.length, 4, 'Expected 4 Essay topics');
  assert.equal(HOAHOC_KNOWLEDGE.length, 3, 'Expected 3 Knowledge modules');

  const ids = new Set();
  for (const q of HOAHOC_MCQ) {
    assert.ok(!ids.has(q.id), `Duplicate id ${q.id}`);
    ids.add(q.id);
    assert.equal(q.options.length, 4);
    assert.ok(q.answer >= 0 && q.answer <= 3);
  }
  for (const q of HOAHOC_TRUE_FALSE) {
    assert.ok(!ids.has(q.id), `Duplicate id ${q.id}`);
    ids.add(q.id);
    assert.equal(q.statements.length, 4);
    for (const st of q.statements) assert.equal(typeof st.answer, 'boolean');
  }
  for (const es of HOAHOC_ESSAYS) {
    const sum = es.rubric.reduce((a, r) => a + r.points, 0);
    assert.equal(Math.round(sum * 100) / 100, es.maxPoints);
  }

  const exam = generateMockExam({
    presetId: 'moet_2025',
    mcqPool: HOAHOC_MCQ,
    tfPool: HOAHOC_TRUE_FALSE,
    essayPool: HOAHOC_ESSAYS
  });
  const perfect = gradeMockExam(exam, {
    mcq: Object.fromEntries(exam.mcqs.map((q) => [q.id, q.answer])),
    tf: Object.fromEntries(
      exam.trueFalse.map((q) => [q.id, Object.fromEntries(q.statements.map((st) => [st.key, st.answer]))])
    )
  });
  assert.equal(perfect.totalScore, 10.0);
});

test('Short answer normalization and moet_2025_short scoring (18 TN + 4 TF + 6 TLN = 10.0)', () => {
  const oleumQ = HOAHOC_SHORT.find((q) => q.number === 12);
  assert.ok(checkShortAnswer(oleumQ, '35,96'));
  assert.ok(checkShortAnswer(oleumQ, '35.96%'));
  assert.ok(checkShortAnswer(oleumQ, '  35,96 %  '));
  assert.ok(!checkShortAnswer(oleumQ, '36'));

  const exam = generateMockExam({
    presetId: 'moet_2025_short',
    mcqPool: HOAHOC_MCQ,
    tfPool: HOAHOC_TRUE_FALSE,
    shortPool: HOAHOC_SHORT
  });
  assert.equal(exam.mcqs.length, 18);
  assert.equal(exam.trueFalse.length, 4);
  assert.equal(exam.shortAnswers.length, 6);

  const perfect = gradeMockExam(exam, {
    mcq: Object.fromEntries(exam.mcqs.map((q) => [q.id, q.answer])),
    tf: Object.fromEntries(
      exam.trueFalse.map((q) => [q.id, Object.fromEntries(q.statements.map((st) => [st.key, st.answer]))])
    ),
    short: Object.fromEntries(exam.shortAnswers.map((q) => [q.id, q.answer]))
  });
  assert.equal(perfect.mcqScore, 4.5);
  assert.equal(perfect.tfScore, 4.0);
  assert.equal(perfect.shortScore, 1.5);
  assert.equal(perfect.totalScore, 10.0);
});

test('Vat ly 11 question bank integrity & moet_2025_short scoring', () => {
  assert.equal(VATLY_MCQ.length, 52, 'Expected 52 MCQs');
  assert.equal(VATLY_TRUE_FALSE.length, 4, 'Expected 4 True/False questions');
  assert.equal(VATLY_SHORT.length, 13, 'Expected 13 Short Answer questions');
  assert.equal(VATLY_ESSAYS.length, 0, 'All essays converted to Short Answer');
  assert.equal(VATLY_KNOWLEDGE.length, 3, 'Expected 3 Knowledge modules');

  const ids = new Set();
  for (const q of VATLY_MCQ) {
    assert.ok(!ids.has(q.id), `Duplicate id ${q.id}`);
    ids.add(q.id);
    assert.equal(q.options.length, 4);
    assert.ok(q.answer >= 0 && q.answer <= 3);
  }
  for (const q of VATLY_TRUE_FALSE) {
    assert.ok(!ids.has(q.id), `Duplicate id ${q.id}`);
    ids.add(q.id);
    assert.equal(q.statements.length, 4);
    for (const st of q.statements) assert.equal(typeof st.answer, 'boolean');
  }
  for (const q of VATLY_SHORT) {
    assert.ok(!ids.has(q.id), `Duplicate id ${q.id}`);
    ids.add(q.id);
    assert.ok(checkShortAnswer(q, q.answer), `Short answer self-check failed: ${q.id}`);
  }

  const exam = generateMockExam({
    presetId: 'moet_2025_short',
    mcqPool: VATLY_MCQ,
    tfPool: VATLY_TRUE_FALSE,
    shortPool: VATLY_SHORT,
    essayPool: VATLY_ESSAYS
  });
  const perfect = gradeMockExam(exam, {
    mcq: Object.fromEntries(exam.mcqs.map((q) => [q.id, q.answer])),
    tf: Object.fromEntries(
      exam.trueFalse.map((q) => [q.id, Object.fromEntries(q.statements.map((st) => [st.key, st.answer]))])
    ),
    short: Object.fromEntries(exam.shortAnswers.map((q) => [q.id, q.answer]))
  });
  assert.equal(perfect.totalScore, 10.0);
});
