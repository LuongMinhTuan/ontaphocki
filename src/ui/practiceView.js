import { getSubjectData, getQuestionPage } from '../data/catalog.js';
import { calculateMoetTrueFalseScore } from '../engine/exam.js';
import { escapeHtml, getTopicLabel, renderTimelineDiagram, renderQuestionFigures, formatScore } from './components.js';
import { icon } from './icons.js';

const LETTERS = ['A', 'B', 'C', 'D'];

export function renderPracticeView(appState, uiState) {
  const subjectData = getSubjectData(uiState.currentSubjectId);
  const shortList = subjectData.shortAnswers || [];
  const hasShort = shortList.length > 0;

  const { partFilter, topicFilter, searchQuery, revealAll, viewMode, focusIndex } = uiState.practice;
  const wrongSet = new Set(appState.wrongBank);
  const query = searchQuery.trim().toLowerCase();

  const matchesTopicAndQuery = (item, textFields) => {
    if (topicFilter !== 'all' && item.topic !== topicFilter) return false;
    if (partFilter === 'wrong' && !wrongSet.has(item.id)) return false;
    if (!query) return true;
    return textFields.some((t) => String(t || '').toLowerCase().includes(query));
  };

  const showMcq = partFilter === 'all' || partFilter === 'mcq' || partFilter === 'wrong';
  const showTf = partFilter === 'all' || partFilter === 'tf' || partFilter === 'wrong';
  const showShort = hasShort && (partFilter === 'all' || partFilter === 'short' || partFilter === 'wrong');
  const showEssay = partFilter === 'all' || partFilter === 'essay';

  const filteredMcq = showMcq
    ? subjectData.mcqs.filter((q) => matchesTopicAndQuery(q, [q.question, ...q.options, `câu ${q.number}`]))
    : [];

  const filteredTf = showTf
    ? subjectData.trueFalse.filter((q) =>
        matchesTopicAndQuery(q, [
          q.passageSummary,
          q.source,
          ...q.statements.map((s) => s.text),
          `câu ${q.number}`
        ])
      )
    : [];

  const filteredShort = showShort
    ? shortList.filter((q) => matchesTopicAndQuery(q, [q.question, q.answer, `câu ${q.number}`]))
    : [];

  const filteredEssay = showEssay
    ? subjectData.essays.filter((q) => matchesTopicAndQuery(q, [q.title, ...q.sampleOutline]))
    : [];

  const combinedItems = [
    ...filteredMcq.map((item) => ({ kind: 'mcq', item })),
    ...filteredTf.map((item) => ({ kind: 'tf', item })),
    ...filteredShort.map((item) => ({ kind: 'short', item })),
    ...filteredEssay.map((item) => ({ kind: 'essay', item }))
  ];

  const safeFocusIndex =
    combinedItems.length > 0 ? Math.max(0, Math.min(focusIndex, combinedItems.length - 1)) : 0;

  const mcqAnsweredCount = subjectData.mcqs.filter((q) => appState.practice.mcqAnswers[q.id] !== undefined).length;
  const mcqCorrectCount = subjectData.mcqs.filter((q) => appState.practice.mcqAnswers[q.id]?.isCorrect).length;
  const wrongCountInSubject =
    subjectData.mcqs.filter((q) => wrongSet.has(q.id)).length +
    subjectData.trueFalse.filter((q) => wrongSet.has(q.id)).length +
    shortList.filter((q) => wrongSet.has(q.id)).length;

  const totalCount =
    subjectData.mcqs.length + subjectData.trueFalse.length + shortList.length + subjectData.essays.length;

  return `
    <div class="section-header">
      <div>
        <h2 class="section-title">Ôn tập Đề cương ${escapeHtml(subjectData.termLabel)} • ${escapeHtml(subjectData.name)}</h2>
        <p class="section-sub">
          Đã trả lời ${mcqAnsweredCount}/${subjectData.mcqs.length} câu Trắc nghiệm (${mcqCorrectCount} đúng) •
          ${wrongCountInSubject} câu cần ôn lại.
        </p>
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;">
        <button class="btn btn-sm ${viewMode === 'focus' ? 'btn-primary' : ''}" data-action="toggle-view-mode">
          ${viewMode === 'focus' ? 'Đang xem: Từng câu' : 'Chế độ từng câu'}
        </button>
        <button class="btn btn-sm ${revealAll ? 'btn-amber-soft' : ''}" data-action="toggle-reveal-all">
          ${revealAll ? 'Đang hiện đáp án' : 'Hiện nhanh đáp án'}
        </button>
        <button class="btn btn-sm" data-action="reset-practice">Làm lại từ đầu</button>
      </div>
    </div>

    <div class="filter-panel">
      <div class="filter-row">
        <div class="chip-group">
          <button class="chip ${partFilter === 'all' ? 'active' : ''}" data-action="set-part" data-part="all">
            Tất cả (${totalCount})
          </button>
          <button class="chip ${partFilter === 'mcq' ? 'active' : ''}" data-action="set-part" data-part="mcq">
            Phần I: Trắc nghiệm (${subjectData.mcqs.length})
          </button>
          <button class="chip ${partFilter === 'tf' ? 'active' : ''}" data-action="set-part" data-part="tf">
            Phần II: Đúng - Sai (${subjectData.trueFalse.length})
          </button>
          ${
            hasShort
              ? `
            <button class="chip ${partFilter === 'short' ? 'active' : ''}" data-action="set-part" data-part="short">
              Phần III: Trả lời ngắn (${shortList.length})
            </button>
          `
              : ''
          }
          ${
            subjectData.essays.length > 0
              ? `
            <button class="chip ${partFilter === 'essay' ? 'active' : ''}" data-action="set-part" data-part="essay">
              ${hasShort ? 'Phần IV' : 'Phần III'}: Tự luận (${subjectData.essays.length})
            </button>
          `
              : ''
          }
          <button class="chip ${partFilter === 'wrong' ? 'active' : ''}" data-action="set-part" data-part="wrong">
            Cần ôn lại (${wrongCountInSubject})
          </button>
        </div>
      </div>

      <div class="filter-row">
        <select class="select-input" data-action="set-topic" aria-label="Lọc theo chuyên đề">
          ${subjectData.topics.map(
            (t) => `<option value="${t.id}" ${topicFilter === t.id ? 'selected' : ''}>${escapeHtml(t.label)}</option>`
          ).join('')}
        </select>

        <input
          type="search"
          class="search-input"
          placeholder="Tìm theo từ khóa, số câu..."
          value="${escapeHtml(searchQuery)}"
          data-action="set-search"
        />
      </div>
    </div>

    ${
      combinedItems.length === 0
        ? `<div class="empty-state">Không có câu hỏi nào phù hợp với bộ lọc hiện tại.</div>`
        : viewMode === 'focus'
          ? renderFocusMode(combinedItems, safeFocusIndex, appState, uiState, revealAll, subjectData)
          : renderListMode(filteredMcq, filteredTf, filteredShort, filteredEssay, appState, uiState, revealAll, subjectData)
    }
  `;
}

function renderFocusMode(combinedItems, focusIndex, appState, uiState, revealAll, subjectData) {
  const current = combinedItems[focusIndex];
  const pct = Math.round(((focusIndex + 1) / combinedItems.length) * 100);

  let cardHtml = '';
  if (current.kind === 'mcq') cardHtml = renderMcqCard(current.item, appState, revealAll, subjectData);
  else if (current.kind === 'tf') cardHtml = renderTfCard(current.item, appState, revealAll, subjectData);
  else if (current.kind === 'short') cardHtml = renderShortCard(current.item, appState, revealAll, subjectData);
  else cardHtml = renderEssayStudyCard(current.item, appState, uiState, subjectData);

  return `
    <div class="focus-toolbar">
      <div style="flex:1;min-width:180px;">
        <div class="progress-row" style="margin-bottom:5px;">
          <span>Mục <strong>${focusIndex + 1}</strong> / ${combinedItems.length}</span>
          <span>${pct}%</span>
        </div>
        <div class="progress-track">
          <div class="progress-fill" style="width:${pct}%"></div>
        </div>
      </div>

      <div style="display:flex;gap:8px;align-items:center;">
        <button class="btn btn-sm" data-action="focus-prev" ${focusIndex <= 0 ? 'disabled' : ''}>
          ${icon('chevronLeft')} Câu trước
        </button>
        <button class="btn btn-sm btn-primary" data-action="focus-next" ${focusIndex >= combinedItems.length - 1 ? 'disabled' : ''}>
          Câu tiếp ${icon('chevronRight')}
        </button>
      </div>
    </div>

    ${cardHtml}
  `;
}

function renderListMode(filteredMcq, filteredTf, filteredShort, filteredEssay, appState, uiState, revealAll, subjectData) {
  const hasShort = (subjectData.shortAnswers || []).length > 0;
  return `
    ${
      filteredMcq.length > 0
        ? `
      <div class="section-header" style="margin-top:8px;">
        <div>
          <h3 class="section-title" style="font-size:16.5px;">I. Trắc nghiệm nhiều phương án lựa chọn</h3>
          <p class="section-sub">${escapeHtml(subjectData.mcqNote)}</p>
        </div>
      </div>
      <div class="questions-stack" style="margin-bottom:28px;">
        ${filteredMcq.map((q) => renderMcqCard(q, appState, revealAll, subjectData)).join('')}
      </div>
    `
        : ''
    }

    ${
      filteredTf.length > 0
        ? `
      <div class="section-header">
        <div>
          <h3 class="section-title" style="font-size:16.5px;">II. Trắc nghiệm Đúng - Sai (Chuẩn chấm lũy tiến Bộ GD&amp;ĐT)</h3>
          <p class="section-sub">Đúng 1 ý: 0,10đ • 2 ý: 0,25đ • 3 ý: 0,50đ • 4 ý: 1,00đ. Bấm “Trang X” để xem nguyên văn ảnh chụp.</p>
        </div>
      </div>
      <div class="questions-stack" style="margin-bottom:28px;">
        ${filteredTf.map((q) => renderTfCard(q, appState, revealAll, subjectData)).join('')}
      </div>
    `
        : ''
    }

    ${
      filteredShort.length > 0
        ? `
      <div class="section-header">
        <div>
          <h3 class="section-title" style="font-size:16.5px;">III. Trắc nghiệm Trả lời ngắn (Chuẩn Bộ GD&amp;ĐT 2025)</h3>
          <p class="section-sub">Nhập kết quả số/ngắn gọn rồi bấm “Kiểm tra” (chấp nhận cả dấu phẩy và dấu chấm thập phân).</p>
        </div>
      </div>
      <div class="questions-stack" style="margin-bottom:28px;">
        ${filteredShort.map((q) => renderShortCard(q, appState, revealAll, subjectData)).join('')}
      </div>
    `
        : ''
    }

    ${
      filteredEssay.length > 0
        ? `
      <div class="section-header">
        <div>
          <h3 class="section-title" style="font-size:16.5px;">${hasShort ? 'IV' : 'III'}. Tự luận trọng tâm</h3>
          <p class="section-sub">Ôn theo dàn ý gợi ý và barem chấm điểm từng ý.</p>
        </div>
      </div>
      <div class="questions-stack">
        ${filteredEssay.map((q) => renderEssayStudyCard(q, appState, uiState, subjectData)).join('')}
      </div>
    `
        : ''
    }
  `;
}

function renderMcqCard(q, appState, revealAll, subjectData) {
  const saved = appState.practice.mcqAnswers[q.id];
  const isWrongMarked = appState.wrongBank.includes(q.id);
  const showResult = Boolean(saved) || revealAll;
  const pageNum = getQuestionPage(subjectData, q);

  return `
    <article class="q-card" id="${q.id}">
      <div class="q-header">
        <div class="q-tags">
          <span class="q-number">Câu ${q.number}</span>
          <span class="badge badge-topic">${escapeHtml(getTopicLabel(q.topic, subjectData))}</span>
        </div>
        <div class="q-tools">
          <button class="btn btn-sm" data-action="open-scan" data-page="${pageNum}" title="Xem ảnh trang đề gốc">
            ${icon('image')} Trang ${pageNum}
          </button>
          <button
            class="btn btn-sm ${isWrongMarked ? 'btn-amber-soft' : ''}"
            data-action="toggle-bookmark"
            data-qid="${q.id}"
            title="Đánh dấu cần ôn lại"
          >
            ${icon('flag')} ${isWrongMarked ? 'Đã lưu ôn' : 'Lưu ôn'}
          </button>
        </div>
      </div>

      <p class="q-prompt">${escapeHtml(q.question)}</p>
      ${renderQuestionFigures(q)}

      <div class="options-grid">
        ${q.options
          .map((opt, idx) => {
            let cls = 'option-btn';
            if (showResult) {
              if (idx === q.answer) cls += ' correct';
              else if (saved && saved.chosen === idx) cls += ' wrong';
            } else if (saved && saved.chosen === idx) {
              cls += ' selected';
            }
            return `
              <button
                class="${cls}"
                data-action="answer-practice-mcq"
                data-qid="${q.id}"
                data-idx="${idx}"
              >
                <span class="option-letter">${LETTERS[idx]}</span>
                <span>${escapeHtml(opt)}</span>
              </button>
            `;
          })
          .join('')}
      </div>

      ${
        showResult
          ? `
        <div class="explanation-box">
          <strong>Đáp án đúng: ${LETTERS[q.answer]}.</strong> ${escapeHtml(q.explanation)}
        </div>
      `
          : ''
      }
    </article>
  `;
}

function renderTfCard(q, appState, revealAll, subjectData) {
  const userAns = appState.practice.tfAnswers[q.id] || {};
  const answeredCount = Object.keys(userAns).length;
  const allAnswered = answeredCount === 4;
  const isWrongMarked = appState.wrongBank.includes(q.id);

  let correctCount = 0;
  if (allAnswered) {
    for (const st of q.statements) {
      if (userAns[st.key] === st.answer) correctCount++;
    }
  }
  const earnedPoints = allAnswered ? calculateMoetTrueFalseScore(correctCount) : 0;

  return `
    <article class="q-card" id="${q.id}">
      <div class="q-header">
        <div class="q-tags">
          <span class="q-number">Phần II • Câu ${q.number}</span>
          <span class="badge badge-topic">${escapeHtml(getTopicLabel(q.topic, subjectData))}</span>
          ${
            allAnswered
              ? `<span class="badge ${correctCount === 4 ? 'badge-ready' : 'badge-part'}">Đúng ${correctCount}/4 ý • ${formatScore(earnedPoints)}đ</span>`
              : ''
          }
        </div>
        <div class="q-tools">
          <button class="btn btn-sm" data-action="open-scan" data-page="${q.page}">
            ${icon('image')} Trang ${q.page}
          </button>
          <button
            class="btn btn-sm ${isWrongMarked ? 'btn-amber-soft' : ''}"
            data-action="toggle-bookmark"
            data-qid="${q.id}"
          >
            ${icon('flag')} ${isWrongMarked ? 'Đã lưu ôn' : 'Lưu ôn'}
          </button>
        </div>
      </div>

      <div class="passage-box">
        <div>${escapeHtml(q.passageSummary)}</div>
        <div class="passage-source">Nguồn: ${escapeHtml(q.source)}</div>
      </div>

      ${q.timeline ? renderTimelineDiagram(q.timeline) : ''}
      ${renderQuestionFigures(q)}

      <div class="tf-list">
        ${q.statements
          .map((st) => {
            const chosen = userAns[st.key];
            const hasChoice = chosen !== undefined;
            const showStatementResult = hasChoice || revealAll;
            const isCorrect = hasChoice && chosen === st.answer;

            let rowCls = 'tf-row';
            if (hasChoice) rowCls += isCorrect ? ' is-correct' : ' is-wrong';

            return `
              <div class="${rowCls}">
                <div class="tf-main">
                  <div class="tf-text">
                    <span class="tf-key">${st.key})</span> ${escapeHtml(st.text)}
                  </div>
                  <div class="tf-controls">
                    <button
                      class="tf-btn ${
                        chosen === true
                          ? st.answer === true
                            ? 'result-correct'
                            : 'result-wrong'
                          : revealAll && st.answer === true
                            ? 'result-correct'
                            : ''
                      }"
                      data-action="answer-practice-tf"
                      data-qid="${q.id}"
                      data-key="${st.key}"
                      data-val="true"
                    >
                      Đúng
                    </button>
                    <button
                      class="tf-btn ${
                        chosen === false
                          ? st.answer === false
                            ? 'result-correct'
                            : 'result-wrong'
                          : revealAll && st.answer === false
                            ? 'result-correct'
                            : ''
                      }"
                      data-action="answer-practice-tf"
                      data-qid="${q.id}"
                      data-key="${st.key}"
                      data-val="false"
                    >
                      Sai
                    </button>
                  </div>
                </div>
                ${
                  showStatementResult
                    ? `
                  <div class="tf-explain">
                    <strong>Đáp án: ${st.answer ? 'Đúng' : 'Sai'}.</strong> ${escapeHtml(st.explanation)}
                  </div>
                `
                    : ''
                }
              </div>
            `;
          })
          .join('')}
      </div>
    </article>
  `;
}

function renderShortCard(q, appState, revealAll, subjectData) {
  const saved = appState.practice.shortAnswers?.[q.id];
  const isWrongMarked = appState.wrongBank.includes(q.id);
  const showResult = Boolean(saved) || revealAll;
  const pageNum = getQuestionPage(subjectData, q);
  const inputCls = saved
    ? saved.isCorrect
      ? 'short-answer-input is-correct'
      : 'short-answer-input is-wrong'
    : 'short-answer-input';

  return `
    <article class="q-card" id="${q.id}">
      <div class="q-header">
        <div class="q-tags">
          <span class="q-number">Trả lời ngắn • Câu ${q.number}</span>
          <span class="badge badge-topic">${escapeHtml(getTopicLabel(q.topic, subjectData))}</span>
          ${saved ? `<span class="badge ${saved.isCorrect ? 'badge-ready' : 'badge-danger'}">${saved.isCorrect ? 'Chính xác' : 'Chưa đúng'}</span>` : ''}
        </div>
        <div class="q-tools">
          <button class="btn btn-sm" data-action="open-scan" data-page="${pageNum}">
            ${icon('image')} Trang ${pageNum}
          </button>
          <button
            class="btn btn-sm ${isWrongMarked ? 'btn-amber-soft' : ''}"
            data-action="toggle-bookmark"
            data-qid="${q.id}"
          >
            ${icon('flag')} ${isWrongMarked ? 'Đã lưu ôn' : 'Lưu ôn'}
          </button>
        </div>
      </div>

      <p class="q-prompt">${escapeHtml(q.question)}</p>
      ${renderQuestionFigures(q)}

      <div class="short-answer-box">
        <input
          type="text"
          class="${inputCls}"
          id="input-${q.id}"
          placeholder="Nhập đáp án (ví dụ: 3, 42, 35,96...)"
          value="${escapeHtml(saved?.value || '')}"
          data-short-input="${q.id}"
        />
        <button class="btn btn-primary btn-sm" data-action="check-practice-short" data-qid="${q.id}">
          ${icon('check')} Kiểm tra
        </button>
      </div>

      ${
        showResult
          ? `
        <div class="explanation-box">
          <strong>Đáp án chuẩn: ${escapeHtml(q.answer)}.</strong> ${escapeHtml(q.explanation)}
        </div>
      `
          : ''
      }
    </article>
  `;
}

function renderEssayStudyCard(q, appState, uiState, subjectData) {
  const rating = appState.practice.essayRatings[q.id];
  const isOpen = uiState.practice.openEssays[q.id] !== false;
  const pageNum = q.page || subjectData.essayScanPage;

  return `
    <article class="q-card" id="${q.id}">
      <div class="q-header">
        <div class="q-tags">
          <span class="q-number">Tự luận ${q.number}</span>
          <span class="badge badge-part">Thang điểm gợi ý: ${formatScore(q.maxPoints)}đ</span>
          ${rating === 'mastered' ? '<span class="badge badge-ready">Đã thuộc ý chính</span>' : ''}
        </div>
        <div class="q-tools">
          <button class="btn btn-sm" data-action="open-scan" data-page="${pageNum}">${icon('image')} Trang ${pageNum}</button>
          <button class="btn btn-sm" data-action="toggle-essay-open" data-qid="${q.id}">
            ${isOpen ? 'Thu gọn gợi ý' : 'Xem dàn ý & barem'}
          </button>
        </div>
      </div>

      <p class="q-prompt">${escapeHtml(q.title)}</p>
      ${renderQuestionFigures(q)}

      ${
        isOpen
          ? `
        <div class="passage-box" style="margin-bottom:12px;">
          <strong>Dàn ý / Câu lệnh gợi ý:</strong>
          <ul class="knowledge-list">
            ${q.sampleOutline.map((line) => `<li>${escapeHtml(line)}</li>`).join('')}
          </ul>
        </div>
        <div class="rubric-list">
          ${q.rubric
            .map(
              (r) => `
            <div class="rubric-item">
              <div class="rubric-head">
                <span>${escapeHtml(r.label)}</span>
                <span class="rubric-pts">+${formatScore(r.points)}đ</span>
              </div>
              <div>${escapeHtml(r.detail)}</div>
            </div>
          `
            )
            .join('')}
        </div>
        <div style="display:flex;gap:8px;margin-top:12px;flex-wrap:wrap;">
          <button
            class="btn btn-sm ${rating === 'mastered' ? 'btn-success' : ''}"
            data-action="rate-essay"
            data-qid="${q.id}"
            data-rating="mastered"
          >
            ${icon('check')} Đánh dấu đã nắm vững
          </button>
          <button
            class="btn btn-sm ${rating === 'review' ? 'btn-amber-soft' : ''}"
            data-action="rate-essay"
            data-qid="${q.id}"
            data-rating="review"
          >
            Cần ôn thêm
          </button>
        </div>
      `
          : ''
      }
    </article>
  `;
}
