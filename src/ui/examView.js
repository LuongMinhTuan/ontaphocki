import { getSubjectData, getQuestionPage } from '../data/catalog.js';
import { getPresetsForSubject } from '../engine/exam.js';
import {
  escapeHtml,
  formatScore,
  formatTime,
  getTopicLabel,
  renderTimelineDiagram,
  renderQuestionFigures
} from './components.js';
import { icon } from './icons.js';

const LETTERS = ['A', 'B', 'C', 'D'];

export function renderExamView(uiState) {
  const subjectData = getSubjectData(uiState.currentSubjectId);
  const examState = uiState.exam;

  if (!examState.activeExam) {
    return renderExamSetup(examState, subjectData);
  }

  if (examState.submittedResult) {
    return renderExamResult(examState, subjectData);
  }

  return renderExamTaking(examState, subjectData);
}

function renderExamSetup(examState, subjectData) {
  const presets = getPresetsForSubject(subjectData);
  const activePresetId = presets.some((p) => p.id === examState.selectedPresetId)
    ? examState.selectedPresetId
    : presets[0].id;

  return `
    <div class="section-header">
      <div>
        <h2 class="section-title">Phòng Thi Thử • ${escapeHtml(subjectData.name)} (${escapeHtml(subjectData.termLabel)})</h2>
        <p class="section-sub">Chọn cấu trúc đề thi theo đúng định dạng Bộ GD&amp;ĐT hoặc theo đề cương nhà trường.</p>
      </div>
    </div>

    <div class="preset-grid">
      ${presets
        .map(
          (p) => `
        <button
          class="preset-card ${activePresetId === p.id ? 'selected' : ''}"
          data-action="select-preset"
          data-preset="${p.id}"
        >
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;width:100%;">
            <span class="badge ${p.id === 'moet_2025_short' ? 'badge-ready' : p.id === 'moet_2025' ? 'badge-topic' : 'badge-part'}">${p.durationMinutes} phút • Thang ${p.totalPoints}đ</span>
            ${activePresetId === p.id ? '<span class="badge badge-ready">Đang chọn</span>' : ''}
          </div>
          <strong style="font-size:16.5px;">${escapeHtml(p.name)}</strong>
          <span style="font-size:13.5px;color:var(--text-muted);">${escapeHtml(p.description)}</span>
        </button>
      `
        )
        .join('')}
    </div>

    <div class="card" style="display:flex;align-items:center;justify-content:space-between;gap:16px;flex-wrap:wrap;">
      <div>
        <label style="display:inline-flex;align-items:center;gap:8px;font-size:14px;font-weight:600;cursor:pointer;">
          <input
            type="checkbox"
            data-action="toggle-shuffle-options"
            ${examState.shuffleOptions ? 'checked' : ''}
          />
          Trộn ngẫu nhiên thứ tự phương án A, B, C, D (tránh học vẹt vị trí đáp án)
        </label>
        <div style="font-size:13px;color:var(--text-soft);margin-top:4px;">
          Đề thi tự động rút câu hỏi cân đối từ tất cả chuyên đề của đề cương.
        </div>
      </div>

      <button class="btn btn-primary" data-action="start-exam">
        ${icon('clipboard')} Bắt đầu làm bài
      </button>
    </div>
  `;
}

function renderExamTaking(examState, subjectData) {
  const { activeExam, responses, flagged, secondsLeft } = examState;
  const isLowTime = secondsLeft <= 300;
  const shortList = activeExam.shortAnswers || [];

  const totalObjective = activeExam.mcqs.length + activeExam.trueFalse.length + shortList.length;
  const answeredMcq = activeExam.mcqs.filter((q) => responses.mcq[q.id] !== undefined).length;
  const answeredTf = activeExam.trueFalse.filter((q) => {
    const map = responses.tf[q.id];
    return map && Object.keys(map).length === 4;
  }).length;
  const answeredShort = shortList.filter((q) => String(responses.short?.[q.id] ?? '').trim().length > 0).length;

  return `
    <div class="section-header">
      <div>
        <h2 class="section-title">${escapeHtml(activeExam.preset.name)}</h2>
        <p class="section-sub">
          Hoàn thành: ${answeredMcq}/${activeExam.mcqs.length} TN • ${answeredTf}/${activeExam.trueFalse.length} Đ/S
          ${shortList.length > 0 ? ` • ${answeredShort}/${shortList.length} TLN` : ''}
          ${activeExam.essays.length > 0 ? ` • ${activeExam.essays.length} Tự luận` : ''}
        </p>
      </div>
      <button class="btn btn-sm" data-action="cancel-exam">Thoát phòng thi</button>
    </div>

    <div class="mobile-exam-bar">
      <div style="display:flex;align-items:center;gap:8px;">
        <span class="badge ${isLowTime ? 'badge-danger' : 'badge-part'}" style="font-size:13.5px;padding:5px 10px;">
          ${icon('clock')} <span id="mobile-exam-timer">${formatTime(secondsLeft)}</span>
        </span>
        <span style="font-size:12.5px;font-weight:700;color:var(--text-muted);">
          ${answeredMcq + answeredTf + answeredShort}/${totalObjective} câu
        </span>
      </div>
      <div style="display:flex;gap:6px;">
        <button class="btn btn-sm" data-action="scroll-to" data-target="exam-sidebar-box">Phiếu câu</button>
        <button class="btn btn-sm btn-primary" data-action="submit-exam">Nộp bài</button>
      </div>
    </div>

    <div class="exam-layout">
      <div class="questions-stack">
        <div class="passage-box" style="margin-bottom:0;">
          <strong>Phần I. Trắc nghiệm nhiều phương án lựa chọn (${formatScore(activeExam.mcqs.length * activeExam.preset.mcqPointsEach)} điểm)</strong>
          <div style="font-size:13px;color:var(--text-muted);margin-top:2px;">
            Mỗi câu chọn 1 phương án đúng nhất (${formatScore(activeExam.preset.mcqPointsEach)} điểm/câu).
          </div>
        </div>

        ${activeExam.mcqs
          .map((q, idx) => {
            const chosen = responses.mcq[q.id];
            const isFlagged = flagged.includes(q.id);
            return `
              <article class="q-card" id="exam-mcq-${idx + 1}">
                <div class="q-header">
                  <div class="q-tags">
                    <span class="q-number">Câu ${idx + 1}</span>
                    <span class="badge badge-topic">${escapeHtml(getTopicLabel(q.topic, subjectData))}</span>
                  </div>
                  <button
                    class="btn btn-sm ${isFlagged ? 'btn-amber-soft' : ''}"
                    data-action="toggle-exam-flag"
                    data-qid="${q.id}"
                  >
                    ${icon('flag')} ${isFlagged ? 'Đã gắn cờ' : 'Xem lại'}
                  </button>
                </div>

                <p class="q-prompt">${escapeHtml(q.question)}</p>
                ${renderQuestionFigures(q)}

                <div class="options-grid">
                  ${q.options
                    .map(
                      (opt, optIdx) => `
                    <button
                      class="option-btn ${chosen === optIdx ? 'selected' : ''}"
                      data-action="exam-answer-mcq"
                      data-qid="${q.id}"
                      data-idx="${optIdx}"
                    >
                      <span class="option-letter">${LETTERS[optIdx]}</span>
                      <span>${escapeHtml(opt)}</span>
                    </button>
                  `
                    )
                    .join('')}
                </div>
              </article>
            `;
          })
          .join('')}

        <div class="passage-box" style="margin-top:8px;margin-bottom:0;">
          <strong>Phần II. Trắc nghiệm Đúng - Sai (${formatScore(activeExam.trueFalse.length * activeExam.preset.tfPointsMaxEach)} điểm)</strong>
          <div style="font-size:13px;color:var(--text-muted);margin-top:2px;">
            Chấm lũy tiến chuẩn Bộ GD&amp;ĐT: đúng 1 ý (0,1đ) • 2 ý (0,25đ) • 3 ý (0,5đ) • 4 ý (1,0đ).
          </div>
        </div>

        ${activeExam.trueFalse
          .map((q, idx) => {
            const userMap = responses.tf[q.id] || {};
            const isFlagged = flagged.includes(q.id);
            return `
              <article class="q-card" id="exam-tf-${idx + 1}">
                <div class="q-header">
                  <div class="q-tags">
                    <span class="q-number">Phần II • Câu ${idx + 1}</span>
                    <span class="badge badge-topic">${escapeHtml(getTopicLabel(q.topic, subjectData))}</span>
                  </div>
                  <button
                    class="btn btn-sm ${isFlagged ? 'btn-amber-soft' : ''}"
                    data-action="toggle-exam-flag"
                    data-qid="${q.id}"
                  >
                    ${icon('flag')} ${isFlagged ? 'Đã gắn cờ' : 'Xem lại'}
                  </button>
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
                      const chosen = userMap[st.key];
                      return `
                        <div class="tf-row">
                          <div class="tf-main">
                            <div class="tf-text">
                              <span class="tf-key">${st.key})</span> ${escapeHtml(st.text)}
                            </div>
                            <div class="tf-controls">
                              <button
                                class="tf-btn ${chosen === true ? 'active-true' : ''}"
                                data-action="exam-answer-tf"
                                data-qid="${q.id}"
                                data-key="${st.key}"
                                data-val="true"
                              >
                                Đúng
                              </button>
                              <button
                                class="tf-btn ${chosen === false ? 'active-false' : ''}"
                                data-action="exam-answer-tf"
                                data-qid="${q.id}"
                                data-key="${st.key}"
                                data-val="false"
                              >
                                Sai
                              </button>
                            </div>
                          </div>
                        </div>
                      `;
                    })
                    .join('')}
                </div>
              </article>
            `;
          })
          .join('')}

        ${
          shortList.length > 0
            ? `
          <div class="passage-box" style="margin-top:8px;margin-bottom:0;">
            <strong>Phần III. Trắc nghiệm trả lời ngắn (${formatScore(shortList.length * (activeExam.preset.shortPointsEach || 0.25))} điểm)</strong>
            <div style="font-size:13px;color:var(--text-muted);margin-top:2px;">
              Mỗi câu đúng được ${formatScore(activeExam.preset.shortPointsEach || 0.25)} điểm. Chấp nhận cả dấu phẩy và dấu chấm thập phân.
            </div>
          </div>

          ${shortList
            .map((q, idx) => {
              const val = responses.short?.[q.id] || '';
              const isFlagged = flagged.includes(q.id);
              return `
                <article class="q-card" id="exam-short-${idx + 1}">
                  <div class="q-header">
                    <div class="q-tags">
                      <span class="q-number">Phần III • Câu ${idx + 1}</span>
                      <span class="badge badge-topic">${escapeHtml(getTopicLabel(q.topic, subjectData))}</span>
                    </div>
                    <button
                      class="btn btn-sm ${isFlagged ? 'btn-amber-soft' : ''}"
                      data-action="toggle-exam-flag"
                      data-qid="${q.id}"
                    >
                      ${icon('flag')} ${isFlagged ? 'Đã gắn cờ' : 'Xem lại'}
                    </button>
                  </div>
                  <p class="q-prompt">${escapeHtml(q.question)}</p>
                  ${renderQuestionFigures(q)}
                  <div class="short-answer-box">
                    <input
                      type="text"
                      class="short-answer-input"
                      placeholder="Nhập kết quả của bạn..."
                      value="${escapeHtml(val)}"
                      data-action="exam-short-input"
                      data-qid="${q.id}"
                    />
                  </div>
                </article>
              `;
            })
            .join('')}
        `
            : ''
        }

        ${
          activeExam.essays.length > 0
            ? `
          <div class="passage-box" style="margin-top:8px;margin-bottom:0;">
            <strong>Phần III. Tự luận (${formatScore(activeExam.essays.length * activeExam.preset.essayPointsEach)} điểm)</strong>
            <div style="font-size:13px;color:var(--text-muted);margin-top:2px;">
              Trình bày ngắn gọn ý chính; sau khi nộp bài bạn sẽ đối chiếu với barem chuẩn để tự chấm điểm phần này.
            </div>
          </div>

          ${activeExam.essays
            .map(
              (q, idx) => `
            <article class="q-card" id="exam-essay-${idx + 1}">
              <div class="q-header">
                <div class="q-tags">
                  <span class="q-number">Tự luận ${idx + 1}</span>
                  <span class="badge badge-part">${formatScore(activeExam.preset.essayPointsEach)} điểm</span>
                </div>
              </div>
              <p class="q-prompt">${escapeHtml(q.title)}</p>
              ${renderQuestionFigures(q)}
              <textarea
                class="essay-textarea"
                placeholder="Nhập dàn ý hoặc bài làm tự luận của bạn..."
                data-action="exam-essay-input"
                data-qid="${q.id}"
              >${escapeHtml(responses.essayTexts[q.id] || '')}</textarea>
            </article>
          `
            )
            .join('')}
        `
            : ''
        }
      </div>

      <aside class="exam-sidebar" id="exam-sidebar-box">
        <div class="timer-box ${isLowTime ? 'low-time' : ''}">
          <span style="display:inline-flex;align-items:center;gap:6px;font-size:13px;font-weight:600;">
            ${icon('clock')} Thời gian còn lại
          </span>
          <span class="timer-value" id="exam-timer-display">${formatTime(secondsLeft)}</span>
        </div>

        <div style="font-size:13px;font-weight:700;">Phiếu câu hỏi (${answeredMcq + answeredTf + answeredShort}/${totalObjective})</div>

        <div style="font-size:12px;color:var(--text-soft);margin-top:8px;">Phần I: Trắc nghiệm</div>
        <div class="nav-dots-grid">
          ${activeExam.mcqs
            .map((q, idx) => {
              const isAns = responses.mcq[q.id] !== undefined;
              const isFlag = flagged.includes(q.id);
              return `
                <button
                  class="nav-dot ${isAns ? 'answered' : ''} ${isFlag ? 'flagged' : ''}"
                  data-action="scroll-to"
                  data-target="exam-mcq-${idx + 1}"
                >
                  ${idx + 1}
                </button>
              `;
            })
            .join('')}
        </div>

        <div style="font-size:12px;color:var(--text-soft);">Phần II: Đúng - Sai</div>
        <div class="nav-dots-grid">
          ${activeExam.trueFalse
            .map((q, idx) => {
              const map = responses.tf[q.id];
              const isAns = map && Object.keys(map).length === 4;
              const isFlag = flagged.includes(q.id);
              return `
                <button
                  class="nav-dot ${isAns ? 'answered' : ''} ${isFlag ? 'flagged' : ''}"
                  data-action="scroll-to"
                  data-target="exam-tf-${idx + 1}"
                >
                  Đ${idx + 1}
                </button>
              `;
            })
            .join('')}
        </div>

        ${
          shortList.length > 0
            ? `
          <div style="font-size:12px;color:var(--text-soft);">Phần III: Trả lời ngắn</div>
          <div class="nav-dots-grid">
            ${shortList
              .map((q, idx) => {
                const isAns = String(responses.short?.[q.id] ?? '').trim().length > 0;
                const isFlag = flagged.includes(q.id);
                return `
                  <button
                    class="nav-dot ${isAns ? 'answered' : ''} ${isFlag ? 'flagged' : ''}"
                    data-action="scroll-to"
                    data-target="exam-short-${idx + 1}"
                  >
                    N${idx + 1}
                  </button>
                `;
              })
              .join('')}
          </div>
        `
            : ''
        }

        <button class="btn btn-primary" style="width:100%;margin-top:6px;" data-action="submit-exam">
          Nộp bài &amp; Chấm điểm
        </button>
      </aside>
    </div>
  `;
}

function renderExamResult(examState, subjectData) {
  const { activeExam, responses, submittedResult } = examState;
  const shortList = activeExam.shortAnswers || [];
  const radius = 40;
  const circumference = 2 * Math.PI * radius;
  const ratio = Math.max(0, Math.min(1, submittedResult.totalScore / 10));
  const dashOffset = circumference * (1 - ratio);

  return `
    <div class="score-hero">
      <div class="score-gauge-wrap">
        <div class="score-ring">
          <svg width="96" height="96" viewBox="0 0 96 96">
            <circle cx="48" cy="48" r="${radius}" fill="none" stroke="rgba(255,255,255,0.16)" stroke-width="8" />
            <circle
              cx="48"
              cy="48"
              r="${radius}"
              fill="none"
              stroke="#fbbf24"
              stroke-width="8"
              stroke-linecap="round"
              stroke-dasharray="${circumference}"
              stroke-dashoffset="${dashOffset}"
            />
          </svg>
          <div class="score-ring-text">
            <div class="score-big">${formatScore(submittedResult.totalScore)}</div>
            <div style="font-size:11px;color:#cbd5e1;">/ 10 điểm</div>
          </div>
        </div>

        <div>
          <div style="font-size:12.5px;color:#fde68a;font-weight:700;">KẾT QUẢ THI THỬ</div>
          <div style="font-size:17px;font-weight:700;margin-top:2px;">${escapeHtml(activeExam.preset.name)}</div>
          ${
            submittedResult.essayMax > 0
              ? `<div style="font-size:12.5px;color:#cbd5e1;margin-top:4px;">
                  Điểm khách quan: <strong>${formatScore(submittedResult.objectiveScore)}/${formatScore(submittedResult.mcqMax + submittedResult.tfMax + submittedResult.shortMax)}đ</strong> • Hãy tự chấm Phần Tự luận bên dưới.
                 </div>`
              : ''
          }
        </div>
      </div>

      <div class="score-breakdown">
        <div class="score-stat">
          <div class="score-stat-label">Phần I: Trắc nghiệm</div>
          <div class="score-stat-val">${formatScore(submittedResult.mcqScore)} / ${formatScore(submittedResult.mcqMax)}đ</div>
          <div class="score-stat-label">${submittedResult.mcqCorrect}/${submittedResult.mcqTotal} câu đúng</div>
        </div>
        <div class="score-stat">
          <div class="score-stat-label">Phần II: Đúng - Sai</div>
          <div class="score-stat-val">${formatScore(submittedResult.tfScore)} / ${formatScore(submittedResult.tfMax)}đ</div>
          <div class="score-stat-label">Lũy tiến chuẩn Bộ GD&amp;ĐT</div>
        </div>
        ${
          submittedResult.shortMax > 0
            ? `
          <div class="score-stat">
            <div class="score-stat-label">Phần III: Trả lời ngắn</div>
            <div class="score-stat-val">${formatScore(submittedResult.shortScore)} / ${formatScore(submittedResult.shortMax)}đ</div>
            <div class="score-stat-label">${submittedResult.shortCorrect}/${submittedResult.shortTotal} câu đúng</div>
          </div>
        `
            : ''
        }
        ${
          submittedResult.essayMax > 0
            ? `
          <div class="score-stat">
            <div class="score-stat-label">Phần III: Tự luận</div>
            <div class="score-stat-val">${formatScore(submittedResult.essayScore)} / ${formatScore(submittedResult.essayMax)}đ</div>
            <div class="score-stat-label">Tự chấm theo barem</div>
          </div>
        `
            : ''
        }
      </div>

      <div style="display:flex;gap:8px;flex-wrap:wrap;">
        <button class="btn btn-amber-soft" data-action="restart-exam">Thi đề mới</button>
        <button class="btn" data-action="go" data-view="practice">Về ôn đề cương</button>
      </div>
    </div>

    <div class="questions-stack">
      <div class="section-header">
        <h3 class="section-title">Chi tiết bài làm &amp; Giải thích đáp án</h3>
      </div>

      ${activeExam.mcqs
        .map((q, idx) => {
          const detail = submittedResult.mcqDetails[idx];
          return `
            <article class="q-card">
              <div class="q-header">
                <div class="q-tags">
                  <span class="q-number">Phần I • Câu ${idx + 1} (Đề cương: Câu ${q.number})</span>
                  <span class="badge ${detail.isCorrect ? 'badge-ready' : 'badge-danger'}">
                    ${detail.isCorrect ? `+${formatScore(detail.points)}đ` : '0đ'}
                  </span>
                </div>
                <button class="btn btn-sm" data-action="open-scan" data-page="${getQuestionPage(subjectData, q)}">
                  ${icon('image')} Trang ${getQuestionPage(subjectData, q)}
                </button>
              </div>
              <p class="q-prompt">${escapeHtml(q.question)}</p>
              ${renderQuestionFigures(q)}
              <div class="options-grid">
                ${q.options
                  .map((opt, optIdx) => {
                    let cls = 'option-btn';
                    if (optIdx === q.answer) cls += ' correct';
                    else if (detail.chosen === optIdx) cls += ' wrong';
                    return `
                      <div class="${cls}">
                        <span class="option-letter">${LETTERS[optIdx]}</span>
                        <span>${escapeHtml(opt)}</span>
                      </div>
                    `;
                  })
                  .join('')}
              </div>
              <div class="explanation-box">
                <strong>Đáp án đúng: ${LETTERS[q.answer]}.</strong>
                ${detail.chosen === undefined ? ' (Bạn chưa chọn đáp án). ' : ' '}
                ${escapeHtml(q.explanation)}
              </div>
            </article>
          `;
        })
        .join('')}

      ${activeExam.trueFalse
        .map((q, idx) => {
          const detail = submittedResult.tfDetails[idx];
          return `
            <article class="q-card">
              <div class="q-header">
                <div class="q-tags">
                  <span class="q-number">Phần II • Câu ${idx + 1} (Đề cương: Câu ${q.number})</span>
                  <span class="badge ${detail.correctCount === 4 ? 'badge-ready' : detail.correctCount > 0 ? 'badge-part' : 'badge-danger'}">
                    Đúng ${detail.correctCount}/4 ý • +${formatScore(detail.points)}đ
                  </span>
                </div>
                <button class="btn btn-sm" data-action="open-scan" data-page="${q.page}">
                  ${icon('image')} Trang ${q.page}
                </button>
              </div>

              <div class="passage-box">
                <div>${escapeHtml(q.passageSummary)}</div>
                <div class="passage-source">Nguồn: ${escapeHtml(q.source)}</div>
              </div>

              ${q.timeline ? renderTimelineDiagram(q.timeline) : ''}
              ${renderQuestionFigures(q)}

              <div class="tf-list">
                ${q.statements
                  .map((st, sIdx) => {
                    const res = detail.statementResults[sIdx];
                    const rowCls = res.isCorrect ? 'tf-row is-correct' : 'tf-row is-wrong';
                    return `
                      <div class="${rowCls}">
                        <div class="tf-main">
                          <div class="tf-text">
                            <span class="tf-key">${st.key})</span> ${escapeHtml(st.text)}
                          </div>
                          <div class="tf-controls">
                            <span class="badge ${res.isCorrect ? 'badge-ready' : 'badge-danger'}">
                              Bạn chọn: ${res.chosen === undefined ? 'Bỏ trống' : res.chosen ? 'Đúng' : 'Sai'} • Đáp án: ${st.answer ? 'Đúng' : 'Sai'}
                            </span>
                          </div>
                        </div>
                        <div class="tf-explain">${escapeHtml(st.explanation)}</div>
                      </div>
                    `;
                  })
                  .join('')}
              </div>
            </article>
          `;
        })
        .join('')}

      ${shortList
        .map((q, idx) => {
          const detail = submittedResult.shortDetails[idx];
          return `
            <article class="q-card">
              <div class="q-header">
                <div class="q-tags">
                  <span class="q-number">Phần III • Câu ${idx + 1} (TLN: Câu ${q.number})</span>
                  <span class="badge ${detail.isCorrect ? 'badge-ready' : 'badge-danger'}">
                    ${detail.isCorrect ? `+${formatScore(detail.points)}đ` : '0đ'}
                  </span>
                </div>
                <button class="btn btn-sm" data-action="open-scan" data-page="${getQuestionPage(subjectData, q)}">
                  ${icon('image')} Trang ${getQuestionPage(subjectData, q)}
                </button>
              </div>
              <p class="q-prompt">${escapeHtml(q.question)}</p>
              ${renderQuestionFigures(q)}
              <div class="explanation-box">
                <strong>Bạn nhập:</strong> ${escapeHtml(detail.value || '(Bỏ trống)')} •
                <strong>Đáp án đúng: ${escapeHtml(detail.correct)}.</strong>
                ${escapeHtml(q.explanation)}
              </div>
            </article>
          `;
        })
        .join('')}

      ${
        activeExam.essays.length > 0
          ? activeExam.essays
              .map((q, idx) => {
                const selfRubricChecks = responses.essayRubricChecks?.[q.id] || {};
                const currentSelfScore = responses.essaySelfScores?.[q.id] ?? 0;
                return `
                  <article class="q-card">
                    <div class="q-header">
                      <div class="q-tags">
                        <span class="q-number">Phần III • Tự luận ${idx + 1}</span>
                        <span class="badge badge-part">Tự chấm: ${formatScore(currentSelfScore)} / ${formatScore(activeExam.preset.essayPointsEach)}đ</span>
                      </div>
                      <button class="btn btn-sm" data-action="open-scan" data-page="${q.page || subjectData.essayScanPage}">${icon('image')} Trang ${q.page || subjectData.essayScanPage}</button>
                    </div>
                    <p class="q-prompt">${escapeHtml(q.title)}</p>
                    ${renderQuestionFigures(q)}

                    <div class="passage-box">
                      <strong>Bài làm của bạn:</strong>
                      <div style="margin-top:4px;white-space:pre-wrap;">${escapeHtml(responses.essayTexts[q.id] || '(Chưa nhập nội dung)')}</div>
                    </div>

                    <div style="font-size:13.5px;font-weight:700;margin-bottom:6px;">Tick các ý bạn đã làm đúng để tính điểm Phần III:</div>
                    <div class="rubric-list">
                      ${q.rubric
                        .map((r, rIdx) => {
                          const checked = Boolean(selfRubricChecks[rIdx]);
                          return `
                            <label class="rubric-item" style="cursor:pointer;display:block;">
                              <div class="rubric-head">
                                <span>
                                  <input
                                    type="checkbox"
                                    data-action="toggle-essay-rubric"
                                    data-qid="${q.id}"
                                    data-ridx="${rIdx}"
                                    ${checked ? 'checked' : ''}
                                  />
                                  ${escapeHtml(r.label)}
                                </span>
                                <span class="rubric-pts">+${formatScore(r.points)}đ</span>
                              </div>
                              <div>${escapeHtml(r.detail)}</div>
                            </label>
                          `;
                        })
                        .join('')}
                    </div>
                  </article>
                `;
              })
              .join('')
          : ''
      }
    </div>
  `;
}
