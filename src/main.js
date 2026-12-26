import { getSubjectData } from './data/catalog.js';
import {
  EXAM_PRESETS,
  getPresetsForSubject,
  checkShortAnswer,
  generateMockExam,
  gradeMockExam,
  roundScore
} from './engine/exam.js';
import {
  loadState,
  saveState,
  toggleWrongBank,
  recordExamResult,
  resetPracticeProgress
} from './engine/storage.js';
import { renderHubView } from './ui/hubView.js';
import { renderPracticeView } from './ui/practiceView.js';
import { renderExamView } from './ui/examView.js';
import { renderKnowledgeView } from './ui/knowledgeView.js';
import { renderScanModal, formatTime } from './ui/components.js';
import { icon } from './ui/icons.js';

const appRoot = document.getElementById('app');

let persistedState = loadState();

function applyTheme() {
  document.documentElement.setAttribute('data-theme', persistedState.theme || 'light');
}
applyTheme();

const uiState = {
  view: 'hub', // 'hub' | 'practice' | 'exam' | 'knowledge'
  currentSubjectId: 'lich-su',
  modalPage: null,
  modalFigure: null,
  expandedSoonSubject: null,
  practice: {
    partFilter: 'all',
    topicFilter: 'all',
    searchQuery: '',
    revealAll: false,
    viewMode: 'list', // 'list' | 'focus'
    focusIndex: 0,
    openEssays: {}
  },
  exam: {
    selectedPresetId: 'hk1_outline',
    shuffleOptions: true,
    activeExam: null,
    responses: {
      mcq: {},
      tf: {},
      short: {},
      essayTexts: {},
      essayRubricChecks: {},
      essaySelfScores: {}
    },
    flagged: [],
    secondsLeft: 0,
    timerId: null,
    submittedResult: null
  }
};

function stopExamTimer() {
  if (uiState.exam.timerId) {
    clearInterval(uiState.exam.timerId);
    uiState.exam.timerId = null;
  }
}

function startExamTimer() {
  stopExamTimer();
  uiState.exam.timerId = setInterval(() => {
    if (!uiState.exam.activeExam || uiState.exam.submittedResult) {
      stopExamTimer();
      return;
    }
    uiState.exam.secondsLeft -= 1;
    const formatted = formatTime(uiState.exam.secondsLeft);

    const timerEl = document.getElementById('exam-timer-display');
    if (timerEl) {
      timerEl.textContent = formatted;
      if (uiState.exam.secondsLeft <= 300) {
        timerEl.closest('.timer-box')?.classList.add('low-time');
      }
    }

    const mobileTimerEl = document.getElementById('mobile-exam-timer');
    if (mobileTimerEl) {
      mobileTimerEl.textContent = formatted;
    }

    if (uiState.exam.secondsLeft <= 0) {
      finalizeExamSubmission();
    }
  }, 1000);
}

function finalizeExamSubmission() {
  if (!uiState.exam.activeExam || uiState.exam.submittedResult) return;
  stopExamTimer();
  const result = gradeMockExam(uiState.exam.activeExam, uiState.exam.responses);
  uiState.exam.submittedResult = result;

  for (const d of result.mcqDetails) {
    if (!d.isCorrect) toggleWrongBank(persistedState, d.id, true);
  }
  for (const d of result.tfDetails) {
    if (d.correctCount < 4) toggleWrongBank(persistedState, d.id, true);
  }
  for (const d of result.shortDetails || []) {
    if (!d.isCorrect) toggleWrongBank(persistedState, d.id, true);
  }

  const curSubject = getSubjectData(uiState.currentSubjectId);
  recordExamResult(persistedState, {
    id: uiState.exam.activeExam.id,
    subjectId: curSubject.id,
    subjectName: curSubject.name,
    presetId: uiState.exam.activeExam.presetId,
    presetName: uiState.exam.activeExam.preset.name,
    finishedAt: new Date().toISOString(),
    mcqScore: result.mcqScore,
    mcqMax: result.mcqMax,
    tfScore: result.tfScore,
    tfMax: result.tfMax,
    shortScore: result.shortScore,
    shortMax: result.shortMax,
    essayScore: result.essayScore,
    essayMax: result.essayMax,
    totalScore: result.totalScore
  });

  render();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function renderTopbar() {
  const { view } = uiState;
  const isDark = persistedState.theme === 'dark';

  return `
    <header class="topbar">
      <div class="container topbar-inner">
        <button class="brand" data-action="go" data-view="hub">
          <span class="brand-mark">${icon('landmark')}</span>
          <span>
            <span class="brand-title">Ôn Tập Học Kì</span>
            <span class="brand-sub">Chuẩn Cấu Trúc Bộ GD&amp;ĐT</span>
          </span>
        </button>

        <div class="nav-right">
          <nav class="nav-pills" aria-label="Điều hướng chính">
            <button class="nav-pill ${view === 'hub' ? 'active' : ''}" data-action="go" data-view="hub">
              ${icon('home')} Môn học
            </button>
            <button class="nav-pill ${view === 'practice' ? 'active' : ''}" data-action="go" data-view="practice">
              ${icon('book')} Ôn đề cương
            </button>
            <button class="nav-pill ${view === 'exam' ? 'active' : ''}" data-action="go" data-view="exam">
              ${icon('clipboard')} Thi thử
            </button>
            <button class="nav-pill ${view === 'knowledge' ? 'active' : ''}" data-action="go" data-view="knowledge">
              ${icon('layers')} Kiến thức
            </button>
          </nav>

          <button
            class="theme-toggle"
            data-action="toggle-theme"
            title="${isDark ? 'Chuyển sang giao diện sáng' : 'Chuyển sang giao diện tối'}"
            aria-label="Đổi giao diện sáng tối"
          >
            ${isDark ? icon('sun') : icon('moon')}
          </button>
        </div>
      </div>
      ${
        view !== 'hub'
          ? `
        <div class="container" style="padding:0 16px 8px;display:flex;gap:6px;align-items:center;flex-wrap:wrap;">
          <span style="font-size:12px;color:var(--text-soft);font-weight:600;">Môn đang học:</span>
          <button class="chip ${uiState.currentSubjectId === 'lich-su' ? 'active' : ''}" data-action="switch-subject" data-subject="lich-su">Lịch sử 11</button>
          <button class="chip ${uiState.currentSubjectId === 'tin-hoc' ? 'active' : ''}" data-action="switch-subject" data-subject="tin-hoc">Tin học 11</button>
          <button class="chip ${uiState.currentSubjectId === 'hoa-hoc' ? 'active' : ''}" data-action="switch-subject" data-subject="hoa-hoc">Hoá học 11</button>
          <button class="chip ${uiState.currentSubjectId === 'sinh-hoc' ? 'active' : ''}" data-action="switch-subject" data-subject="sinh-hoc">Sinh học 11</button>
          <button class="chip ${uiState.currentSubjectId === 'vat-ly' ? 'active' : ''}" data-action="switch-subject" data-subject="vat-ly">Vật lí 11</button>
        </div>
      `
          : ''
      }
    </header>
  `;
}

function render() {
  let bodyHtml = '';
  if (uiState.view === 'hub') bodyHtml = renderHubView(persistedState, uiState);
  else if (uiState.view === 'practice') bodyHtml = renderPracticeView(persistedState, uiState);
  else if (uiState.view === 'exam') bodyHtml = renderExamView(uiState);
  else if (uiState.view === 'knowledge') bodyHtml = renderKnowledgeView(uiState.currentSubjectId);

  appRoot.innerHTML = `
    ${renderTopbar()}
    <main class="container main-content">
      ${bodyHtml}
    </main>
    ${renderScanModal(uiState.modalPage, uiState.currentSubjectId, uiState.modalFigure)}
  `;
}

function handleAction(target) {
  const action = target.dataset.action;
  if (!action) return;

  switch (action) {
    case 'toggle-theme': {
      persistedState.theme = persistedState.theme === 'dark' ? 'light' : 'dark';
      saveState(persistedState);
      applyTheme();
      render();
      break;
    }
    case 'toggle-soon-info': {
      const subId = target.dataset.subid;
      uiState.expandedSoonSubject = uiState.expandedSoonSubject === subId ? null : subId;
      render();
      break;
    }
    case 'open-subject': {
      uiState.currentSubjectId = target.dataset.subject || 'lich-su';
      uiState.view = target.dataset.view || 'practice';
      uiState.practice.topicFilter = 'all';
      uiState.practice.partFilter = 'all';
      uiState.practice.focusIndex = 0;
      uiState.modalPage = null;
      uiState.modalFigure = null;
      stopExamTimer();
      uiState.exam.activeExam = null;
      uiState.exam.submittedResult = null;
      uiState.exam.selectedPresetId = getPresetsForSubject(getSubjectData(uiState.currentSubjectId))[0].id;
      render();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      break;
    }
    case 'switch-subject': {
      const nextSub = target.dataset.subject || 'lich-su';
      if (nextSub !== uiState.currentSubjectId) {
        uiState.currentSubjectId = nextSub;
        uiState.practice.topicFilter = 'all';
        uiState.practice.partFilter = 'all';
        uiState.practice.focusIndex = 0;
        uiState.modalPage = null;
        uiState.modalFigure = null;
        stopExamTimer();
        uiState.exam.activeExam = null;
        uiState.exam.submittedResult = null;
        uiState.exam.selectedPresetId = getPresetsForSubject(getSubjectData(nextSub))[0].id;
      }
      render();
      break;
    }
    case 'go': {
      uiState.view = target.dataset.view;
      render();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      break;
    }
    case 'practice-wrong': {
      uiState.view = 'practice';
      uiState.practice.partFilter = 'wrong';
      uiState.practice.topicFilter = 'all';
      uiState.practice.focusIndex = 0;
      render();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      break;
    }
    case 'open-scan': {
      uiState.modalFigure = null;
      uiState.modalPage = Number(target.dataset.page);
      render();
      break;
    }
    case 'open-figure': {
      uiState.modalPage = null;
      uiState.modalFigure = {
        src: target.dataset.src,
        caption: target.dataset.caption
      };
      render();
      break;
    }
    case 'close-modal': {
      uiState.modalPage = null;
      uiState.modalFigure = null;
      render();
      break;
    }
    case 'set-part': {
      uiState.practice.partFilter = target.dataset.part;
      uiState.practice.focusIndex = 0;
      render();
      break;
    }
    case 'set-topic': {
      uiState.practice.topicFilter = target.value;
      uiState.practice.focusIndex = 0;
      render();
      break;
    }
    case 'set-search': {
      const selStart = target.selectionStart;
      uiState.practice.searchQuery = target.value;
      uiState.practice.focusIndex = 0;
      render();
      const input = document.querySelector('[data-action="set-search"]');
      if (input) {
        input.focus();
        if (typeof selStart === 'number') input.setSelectionRange(selStart, selStart);
      }
      break;
    }
    case 'toggle-view-mode': {
      uiState.practice.viewMode = uiState.practice.viewMode === 'focus' ? 'list' : 'focus';
      uiState.practice.focusIndex = 0;
      render();
      break;
    }
    case 'focus-prev': {
      uiState.practice.focusIndex = Math.max(0, uiState.practice.focusIndex - 1);
      render();
      break;
    }
    case 'focus-next': {
      uiState.practice.focusIndex += 1;
      render();
      break;
    }
    case 'toggle-reveal-all': {
      uiState.practice.revealAll = !uiState.practice.revealAll;
      render();
      break;
    }
    case 'reset-practice': {
      resetPracticeProgress(persistedState);
      render();
      break;
    }
    case 'toggle-bookmark': {
      const qid = target.dataset.qid;
      const exists = persistedState.wrongBank.includes(qid);
      toggleWrongBank(persistedState, qid, !exists);
      render();
      break;
    }
    case 'answer-practice-mcq': {
      const qid = target.dataset.qid;
      const idx = Number(target.dataset.idx);
      const subjectData = getSubjectData(uiState.currentSubjectId);
      const q = subjectData.mcqs.find((item) => item.id === qid);
      if (!q) return;
      const isCorrect = idx === q.answer;
      persistedState.practice.mcqAnswers[qid] = { chosen: idx, isCorrect };
      saveState(persistedState);
      toggleWrongBank(persistedState, qid, !isCorrect);
      render();
      break;
    }
    case 'answer-practice-tf': {
      const qid = target.dataset.qid;
      const key = target.dataset.key;
      const val = target.dataset.val === 'true';
      const subjectData = getSubjectData(uiState.currentSubjectId);
      const q = subjectData.trueFalse.find((item) => item.id === qid);
      if (!q) return;
      if (!persistedState.practice.tfAnswers[qid]) {
        persistedState.practice.tfAnswers[qid] = {};
      }
      persistedState.practice.tfAnswers[qid][key] = val;
      saveState(persistedState);

      const ansMap = persistedState.practice.tfAnswers[qid];
      if (Object.keys(ansMap).length === 4) {
        const allOk = q.statements.every((st) => ansMap[st.key] === st.answer);
        toggleWrongBank(persistedState, qid, !allOk);
      }
      render();
      break;
    }
    case 'check-practice-short': {
      const qid = target.dataset.qid;
      const subjectData = getSubjectData(uiState.currentSubjectId);
      const q = (subjectData.shortAnswers || []).find((item) => item.id === qid);
      if (!q) return;
      const inputEl = document.getElementById(`input-${qid}`);
      const value = inputEl ? inputEl.value : '';
      const isCorrect = checkShortAnswer(q, value);
      if (!persistedState.practice.shortAnswers) persistedState.practice.shortAnswers = {};
      persistedState.practice.shortAnswers[qid] = { value, isCorrect };
      saveState(persistedState);
      toggleWrongBank(persistedState, qid, !isCorrect);
      render();
      break;
    }
    case 'toggle-essay-open': {
      const qid = target.dataset.qid;
      const cur = uiState.practice.openEssays[qid] !== false;
      uiState.practice.openEssays[qid] = !cur;
      render();
      break;
    }
    case 'rate-essay': {
      const qid = target.dataset.qid;
      const rating = target.dataset.rating;
      persistedState.practice.essayRatings[qid] = rating;
      saveState(persistedState);
      render();
      break;
    }
    case 'select-preset': {
      uiState.exam.selectedPresetId = target.dataset.preset;
      render();
      break;
    }
    case 'toggle-shuffle-options': {
      uiState.exam.shuffleOptions = Boolean(target.checked);
      break;
    }
    case 'start-exam': {
      const subjectData = getSubjectData(uiState.currentSubjectId);
      const compatiblePresets = getPresetsForSubject(subjectData);
      const preset = compatiblePresets.find((p) => p.id === uiState.exam.selectedPresetId) || compatiblePresets[0];
      uiState.exam.selectedPresetId = preset.id;
      const exam = generateMockExam({
        presetId: preset.id,
        mcqPool: subjectData.mcqs,
        tfPool: subjectData.trueFalse,
        shortPool: subjectData.shortAnswers || [],
        essayPool: subjectData.essays,
        shuffleOptions: uiState.exam.shuffleOptions
      });
      uiState.exam.activeExam = exam;
      uiState.exam.responses = {
        mcq: {},
        tf: {},
        short: {},
        essayTexts: {},
        essayRubricChecks: {},
        essaySelfScores: {}
      };
      uiState.exam.flagged = [];
      uiState.exam.submittedResult = null;
      uiState.exam.secondsLeft = preset.durationMinutes * 60;
      startExamTimer();
      render();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      break;
    }
    case 'cancel-exam': {
      stopExamTimer();
      uiState.exam.activeExam = null;
      uiState.exam.submittedResult = null;
      render();
      break;
    }
    case 'restart-exam': {
      stopExamTimer();
      uiState.exam.activeExam = null;
      uiState.exam.submittedResult = null;
      render();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      break;
    }
    case 'exam-answer-mcq': {
      const qid = target.dataset.qid;
      const idx = Number(target.dataset.idx);
      uiState.exam.responses.mcq[qid] = idx;
      render();
      break;
    }
    case 'exam-answer-tf': {
      const qid = target.dataset.qid;
      const key = target.dataset.key;
      const val = target.dataset.val === 'true';
      if (!uiState.exam.responses.tf[qid]) uiState.exam.responses.tf[qid] = {};
      uiState.exam.responses.tf[qid][key] = val;
      render();
      break;
    }
    case 'exam-short-input': {
      const qid = target.dataset.qid;
      if (!uiState.exam.responses.short) uiState.exam.responses.short = {};
      uiState.exam.responses.short[qid] = target.value;
      break;
    }
    case 'exam-essay-input': {
      const qid = target.dataset.qid;
      uiState.exam.responses.essayTexts[qid] = target.value;
      break;
    }
    case 'toggle-exam-flag': {
      const qid = target.dataset.qid;
      const set = new Set(uiState.exam.flagged);
      if (set.has(qid)) set.delete(qid);
      else set.add(qid);
      uiState.exam.flagged = Array.from(set);
      render();
      break;
    }
    case 'scroll-to': {
      const el = document.getElementById(target.dataset.target);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      break;
    }
    case 'submit-exam': {
      finalizeExamSubmission();
      break;
    }
    case 'toggle-essay-rubric': {
      const qid = target.dataset.qid;
      const rIdx = Number(target.dataset.ridx);
      const essay = uiState.exam.activeExam?.essays.find((e) => e.id === qid);
      if (!essay) return;

      if (!uiState.exam.responses.essayRubricChecks[qid]) {
        uiState.exam.responses.essayRubricChecks[qid] = {};
      }
      uiState.exam.responses.essayRubricChecks[qid][rIdx] = Boolean(target.checked);

      let sum = 0;
      essay.rubric.forEach((r, idx) => {
        if (uiState.exam.responses.essayRubricChecks[qid][idx]) sum += r.points;
      });
      uiState.exam.responses.essaySelfScores[qid] = roundScore(sum);

      const newResult = gradeMockExam(uiState.exam.activeExam, uiState.exam.responses);
      uiState.exam.submittedResult = newResult;

      if (persistedState.examHistory.length > 0 && persistedState.examHistory[0].id === uiState.exam.activeExam.id) {
        persistedState.examHistory[0].essayScore = newResult.essayScore;
        persistedState.examHistory[0].totalScore = newResult.totalScore;
        saveState(persistedState);
      }

      render();
      break;
    }
  }
}

appRoot.addEventListener('click', (event) => {
  const target = event.target.closest('[data-action]');
  if (!target) return;
  const tag = target.tagName;
  if (tag === 'INPUT' && (target.type === 'search' || target.type === 'text')) return;
  if (tag === 'SELECT' || tag === 'TEXTAREA') return;
  handleAction(target);
});

appRoot.addEventListener('input', (event) => {
  const target = event.target.closest('[data-action]');
  if (!target) return;
  if (
    target.dataset.action === 'set-search' ||
    target.dataset.action === 'exam-essay-input' ||
    target.dataset.action === 'exam-short-input'
  ) {
    handleAction(target);
  }
});

appRoot.addEventListener('keydown', (event) => {
  if (event.key === 'Enter' && event.target.dataset?.shortInput) {
    event.preventDefault();
    const btn = appRoot.querySelector(`[data-action="check-practice-short"][data-qid="${event.target.dataset.shortInput}"]`);
    if (btn) handleAction(btn);
  }
});

appRoot.addEventListener('change', (event) => {
  const target = event.target.closest('[data-action]');
  if (!target) return;
  if (
    target.dataset.action === 'set-topic' ||
    target.dataset.action === 'toggle-shuffle-options' ||
    target.dataset.action === 'toggle-essay-rubric'
  ) {
    handleAction(target);
  }
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && (uiState.modalPage || uiState.modalFigure)) {
    uiState.modalPage = null;
    uiState.modalFigure = null;
    render();
  }
});

render();
