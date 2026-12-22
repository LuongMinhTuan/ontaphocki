/**
 * Lưu trữ tiến độ ôn tập, câu làm sai, tự đánh giá tự luận, giao diện sáng/tối và lịch sử thi thử trong localStorage.
 */

const STORAGE_KEY = 'ontaphocki_v1_state';

function createDefaultState() {
  return {
    theme: 'light',
    practice: {
      mcqAnswers: {},
      tfAnswers: {},
      shortAnswers: {}, // { [id]: { value: string, isCorrect: boolean } }
      essayRatings: {}
    },
    wrongBank: [],
    examHistory: []
  };
}

export function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createDefaultState();
    const parsed = JSON.parse(raw);
    return {
      theme: parsed?.theme === 'dark' ? 'dark' : 'light',
      practice: {
        mcqAnswers: parsed?.practice?.mcqAnswers || {},
        tfAnswers: parsed?.practice?.tfAnswers || {},
        shortAnswers: parsed?.practice?.shortAnswers || {},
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
    shortAnswers: {},
    essayRatings: {}
  };
  saveState(state);
}
