/**
 * Bộ máy tạo đề & chấm điểm chuẩn cấu trúc Bộ Giáo dục và Đào tạo (Chương trình GDPT 2018).
 */

export const EXAM_PRESETS = {
  hk1_outline: {
    id: 'hk1_outline',
    name: 'Đề Học kì I (Theo Đề cương 3-4-3)',
    description: 'Cấu trúc kết hợp theo đúng đề cương: 12 câu Trắc nghiệm (3,0đ) + 4 câu Đúng/Sai (4,0đ) + 2 câu Tự luận (3,0đ).',
    durationMinutes: 45,
    mcqCount: 12,
    mcqPointsEach: 0.25,
    tfCount: 4,
    tfPointsMaxEach: 1.0,
    shortCount: 0,
    shortPointsEach: 0,
    essayCount: 2,
    essayPointsEach: 1.5,
    totalPoints: 10.0
  },
  moet_2025: {
    id: 'moet_2025',
    name: 'Đề chuẩn Bộ GD&ĐT (24 TN + 4 Đ/S)',
    description: 'Định dạng đề thi 100% trắc nghiệm theo cấu trúc Bộ GD&ĐT từ năm 2025: 24 câu Trắc nghiệm (6,0đ) + 4 câu Đúng/Sai (4,0đ).',
    durationMinutes: 50,
    mcqCount: 24,
    mcqPointsEach: 0.25,
    tfCount: 4,
    tfPointsMaxEach: 1.0,
    shortCount: 0,
    shortPointsEach: 0,
    essayCount: 0,
    essayPointsEach: 0,
    totalPoints: 10.0
  },
  moet_2025_short: {
    id: 'moet_2025_short',
    name: 'Đề chuẩn Bộ GD&ĐT KHTN (18 TN + 4 Đ/S + 6 TLN)',
    description: 'Chuẩn Bộ GD&ĐT từ 2025 cho môn Hoá học, Sinh học, Vật lí: 18 câu Trắc nghiệm (4,5đ) + 4 câu Đúng/Sai (4,0đ) + 6 câu Trả lời ngắn (1,5đ).',
    durationMinutes: 50,
    mcqCount: 18,
    mcqPointsEach: 0.25,
    tfCount: 4,
    tfPointsMaxEach: 1.0,
    shortCount: 6,
    shortPointsEach: 0.25,
    essayCount: 0,
    essayPointsEach: 0,
    totalPoints: 10.0
  }
};

/**
 * Chuẩn hóa đáp án Trả lời ngắn để so khớp linh hoạt (dấu phẩy/chấm thập phân, khoảng trắng, chữ hoa/thường, đơn vị).
 */
export function normalizeShortAnswer(raw) {
  return String(raw ?? '')
    .trim()
    .toLowerCase()
    .replaceAll(',', '.')
    .replaceAll('%', '')
    .replace(/\s+/g, ' ');
}

/**
 * Kiểm tra đáp án Trả lời ngắn người dùng nhập có khớp với đáp án chuẩn hay không.
 */
export function checkShortAnswer(question, userInput) {
  const normUser = normalizeShortAnswer(userInput);
  if (!normUser) return false;
  const acceptedList = question.acceptedAnswers?.length
    ? question.acceptedAnswers
    : [question.answer];

  for (const acc of acceptedList) {
    const normAcc = normalizeShortAnswer(acc);
    if (normUser === normAcc) return true;
    const numUser = Number(normUser);
    const numAcc = Number(normAcc);
    if (Number.isFinite(numUser) && Number.isFinite(numAcc) && Math.abs(numUser - numAcc) < 1e-6) {
      return true;
    }
  }
  return false;
}

/**
 * Quy tắc tính điểm lũy tiến cho mỗi câu Trắc nghiệm Đúng - Sai theo Bộ GD&ĐT:
 * - Đúng 1 ý: 0,10 điểm
 * - Đúng 2 ý: 0,25 điểm
 * - Đúng 3 ý: 0,50 điểm
 * - Đúng 4 ý: 1,00 điểm
 * - Đúng 0 ý: 0,00 điểm
 */
export function calculateMoetTrueFalseScore(correctStatementsCount) {
  switch (correctStatementsCount) {
    case 1:
      return 0.1;
    case 2:
      return 0.25;
    case 3:
      return 0.5;
    case 4:
      return 1.0;
    default:
      return 0;
  }
}

export function shuffleArray(items, rng = Math.random) {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/**
 * Trộn thứ tự 4 phương án A, B, C, D của một câu hỏi và cập nhật lại chỉ số đáp án đúng.
 */
export function shuffleMcqOptions(question, rng = Math.random) {
  const indexed = question.options.map((text, idx) => ({
    text,
    isCorrect: idx === question.answer
  }));
  const shuffled = shuffleArray(indexed, rng);
  return {
    ...question,
    options: shuffled.map((item) => item.text),
    answer: shuffled.findIndex((item) => item.isCorrect)
  };
}

/**
 * Chọn câu hỏi phân bổ đều theo các chuyên đề để đề thi thử cân đối kiến thức.
 */
function pickBalanced(items, count, rng = Math.random) {
  if (count <= 0) return [];
  if (count >= items.length) return shuffleArray(items, rng);

  const byTopic = new Map();
  for (const item of shuffleArray(items, rng)) {
    const key = item.topic || 'general';
    if (!byTopic.has(key)) byTopic.set(key, []);
    byTopic.get(key).push(item);
  }

  const picked = [];
  const topicQueues = Array.from(byTopic.values());
  let round = 0;
  while (picked.length < count) {
    let addedInRound = false;
    for (const queue of topicQueues) {
      if (picked.length >= count) break;
      if (round < queue.length) {
        picked.push(queue[round]);
        addedInRound = true;
      }
    }
    if (!addedInRound) break;
    round++;
  }
  return shuffleArray(picked, rng);
}

/**
 * Lấy danh sách preset phù hợp với ngân hàng câu hỏi của môn học.
 */
export function getPresetsForSubject(subjectData) {
  const hasShort = (subjectData?.shortAnswers?.length || 0) >= 6;
  const hasEssay = (subjectData?.essays?.length || 0) >= 2;
  if (hasShort && !hasEssay) {
    return [EXAM_PRESETS.moet_2025_short, EXAM_PRESETS.moet_2025];
  }
  if (hasShort) {
    return [EXAM_PRESETS.moet_2025_short, EXAM_PRESETS.hk1_outline, EXAM_PRESETS.moet_2025];
  }
  return [EXAM_PRESETS.hk1_outline, EXAM_PRESETS.moet_2025];
}

/**
 * Tạo đề thi thử hoàn chỉnh từ ngân hàng câu hỏi.
 */
export function generateMockExam({
  presetId = 'hk1_outline',
  mcqPool,
  tfPool,
  shortPool = [],
  essayPool = [],
  shuffleOptions = true,
  rng = Math.random
}) {
  const preset = EXAM_PRESETS[presetId] || EXAM_PRESETS.hk1_outline;
  const selectedMcq = pickBalanced(mcqPool, preset.mcqCount, rng).map((q) =>
    shuffleOptions ? shuffleMcqOptions(q, rng) : { ...q }
  );
  const selectedTf = pickBalanced(tfPool, preset.tfCount, rng).map((q) => ({ ...q }));
  const selectedShort =
    preset.shortCount > 0 && shortPool.length > 0
      ? pickBalanced(shortPool, preset.shortCount, rng).map((q) => ({ ...q }))
      : [];
  const selectedEssay =
    preset.essayCount > 0 ? shuffleArray(essayPool, rng).slice(0, preset.essayCount) : [];

  return {
    id: `exam-${Date.now()}`,
    presetId: preset.id,
    preset,
    createdAt: new Date().toISOString(),
    mcqs: selectedMcq,
    trueFalse: selectedTf,
    shortAnswers: selectedShort,
    essays: selectedEssay
  };
}

export function roundScore(value) {
  return Math.round(value * 100) / 100;
}

/**
 * Chấm điểm bài thi thử theo đúng quy chuẩn Bộ GD&ĐT.
 */
export function gradeMockExam(exam, responses = {}) {
  const mcqAnswers = responses.mcq || {};
  const tfAnswers = responses.tf || {};
  const shortResponses = responses.short || {};
  const essaySelfScores = responses.essaySelfScores || {};

  let mcqCorrect = 0;
  const mcqDetails = exam.mcqs.map((q) => {
    const chosen = mcqAnswers[q.id];
    const isCorrect = chosen === q.answer;
    if (isCorrect) mcqCorrect++;
    return {
      id: q.id,
      number: q.number,
      topic: q.topic,
      chosen,
      correct: q.answer,
      isCorrect,
      points: isCorrect ? exam.preset.mcqPointsEach : 0
    };
  });
  const mcqScore = roundScore(mcqCorrect * exam.preset.mcqPointsEach);

  let tfScore = 0;
  const tfDetails = exam.trueFalse.map((q) => {
    const userMap = tfAnswers[q.id] || {};
    let correctCount = 0;
    const statementResults = q.statements.map((st) => {
      const chosen = userMap[st.key];
      const isCorrect = chosen === st.answer;
      if (isCorrect) correctCount++;
      return {
        key: st.key,
        chosen,
        correct: st.answer,
        isCorrect
      };
    });
    const points = calculateMoetTrueFalseScore(correctCount);
    tfScore += points;
    return {
      id: q.id,
      number: q.number,
      topic: q.topic,
      correctCount,
      points,
      statementResults
    };
  });
  tfScore = roundScore(tfScore);

  const shortList = exam.shortAnswers || [];
  let shortCorrect = 0;
  const shortDetails = shortList.map((q) => {
    const value = shortResponses[q.id] ?? '';
    const isCorrect = checkShortAnswer(q, value);
    if (isCorrect) shortCorrect++;
    return {
      id: q.id,
      number: q.number,
      topic: q.topic,
      value,
      correct: q.answer,
      isCorrect,
      points: isCorrect ? (exam.preset.shortPointsEach || 0.25) : 0
    };
  });
  const shortScore = roundScore(shortCorrect * (exam.preset.shortPointsEach || 0));

  let essayScore = 0;
  const essayDetails = exam.essays.map((q) => {
    const maxPoints = exam.preset.essayPointsEach;
    const rawSelf = Number(essaySelfScores[q.id] ?? 0);
    const points = roundScore(Math.max(0, Math.min(maxPoints, rawSelf)));
    essayScore += points;
    return {
      id: q.id,
      title: q.title,
      points,
      maxPoints
    };
  });
  essayScore = roundScore(essayScore);

  const objectiveScore = roundScore(mcqScore + tfScore + shortScore);
  const totalScore = roundScore(objectiveScore + essayScore);

  return {
    presetId: exam.presetId,
    mcqCorrect,
    mcqTotal: exam.mcqs.length,
    mcqScore,
    mcqMax: roundScore(exam.mcqs.length * exam.preset.mcqPointsEach),
    tfScore,
    tfMax: roundScore(exam.trueFalse.length * exam.preset.tfPointsMaxEach),
    shortCorrect,
    shortTotal: shortList.length,
    shortScore,
    shortMax: roundScore(shortList.length * (exam.preset.shortPointsEach || 0)),
    essayScore,
    essayMax: roundScore(exam.essays.length * exam.preset.essayPointsEach),
    objectiveScore,
    totalScore,
    mcqDetails,
    tfDetails,
    shortDetails,
    essayDetails
  };
}
