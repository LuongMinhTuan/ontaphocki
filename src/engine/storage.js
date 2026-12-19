/**
 * Lưu trữ tiến độ ôn tập, câu làm sai, tự đánh giá tự luận và lịch sử thi thử trong localStorage.
 */

const STORAGE_KEY = 'ontaphocki_v1_state';

function createDefaultState() {
  return {
    practice: {
      mcqAnswers: {}, // { [id]: { chosen: number, isCorrect: boolean } }
      tfAnswers: {},  // { [id]: { a?: boolean, b?: boolean, c?: boolean, d?: boolean } }
      essayRatings: {} // { [id]: 'mastered' | 'review' }
    },
    wrongBank: [], // Array of question IDs
    examHistory: [] // Array of past exam summaries
  };
}

export function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createDefaultState();
    const parsed = JSON.parse(raw);
    return {
      practice: {
        mcqAnswers: parsed?.practice?.mcqAnswers || {},
        tfAnswers: parsed?.practice?.tfAnswers || {},
        essayRatings: parsed?.practice?.essayRatings || {}
      },
      wrongBank: Array.isArray(parsed?.wrongBank) ? parsed.wrongBank : [],
      examHistory: Array.isArray(parsed?.examHistory) ? parsed.examHistory : []
    };
  } catch {
    return createDefaultState();
  }
}

export function saveState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Bỏ qua nếu môi trường không hỗ trợ hoặc đầy quota
  }
}

export function toggleWrongBank(state, questionId, shouldBePresent) {
  const set = new Set(state.wrongBank);
  if (shouldBePresent) set.add(questionId);
  else set.delete(questionId);
  state.wrongBank = Array.from(set);
  saveState(state);
}

export function recordExamResult(state, entry) {
  state.examHistory = [entry, ...state.examHistory].slice(0, 20);
  saveState(state);
}

export function resetPracticeProgress(state) {
  state.practice = {
    mcqAnswers: {},
    tfAnswers: {},
    essayRatings: {}
  };
  saveState(state);
}
