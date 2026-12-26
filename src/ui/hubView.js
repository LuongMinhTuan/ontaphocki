import { SUBJECTS } from '../data/subjects.js';
import { getSubjectData } from '../data/catalog.js';
import { escapeHtml, formatScore } from './components.js';
import { icon } from './icons.js';

function getSubjectProgress(appState, subjectId) {
  const data = getSubjectData(subjectId);
  const mcqDone = data.mcqs.filter((q) => appState.practice.mcqAnswers[q.id] !== undefined).length;
  const mcqCorrect = data.mcqs.filter((q) => appState.practice.mcqAnswers[q.id]?.isCorrect).length;
  const tfDone = data.trueFalse.filter((q) => {
    const ans = appState.practice.tfAnswers[q.id];
    return ans && Object.keys(ans).length === 4;
  }).length;
  const shortList = data.shortAnswers || [];
  const shortDone = shortList.filter((q) => appState.practice.shortAnswers?.[q.id] !== undefined).length;
  const essayDone = data.essays.filter((q) => appState.practice.essayRatings[q.id] === 'mastered').length;
  const totalItems = data.mcqs.length + data.trueFalse.length + shortList.length + data.essays.length;
  const completedItems = mcqDone + tfDone + shortDone + essayDone;
  const pct = totalItems > 0 ? Math.round((completedItems / totalItems) * 100) : 0;
  return { mcqDone, mcqCorrect, totalItems, completedItems, pct };
}

export function renderHubView(appState, uiState) {
  const readyIds = ['lich-su', 'tin-hoc', 'hoa-hoc', 'sinh-hoc', 'vat-ly'];
  const progs = readyIds.map((id) => getSubjectProgress(appState, id));
  const totalDone = progs.reduce((s, p) => s + p.completedItems, 0);
  const totalAll = progs.reduce((s, p) => s + p.totalItems, 0);
  const totalPct = totalAll > 0 ? Math.round((totalDone / totalAll) * 100) : 0;

  const totalMcqDone = progs.reduce((s, p) => s + p.mcqDone, 0);
  const totalMcqCorrect = progs.reduce((s, p) => s + p.mcqCorrect, 0);
  const accuracy = totalMcqDone > 0 ? Math.round((totalMcqCorrect / totalMcqDone) * 100) : 0;

  const bestExam =
    appState.examHistory.length > 0
      ? Math.max(...appState.examHistory.map((e) => Number(e.totalScore || 0)))
      : null;

  return `
    <section class="hero">
      <div>
        <div class="hero-badge">${icon('sparkles')} Chương trình GDPT 2018 • Chuẩn cấu trúc Bộ GD&amp;ĐT</div>
        <h1>Cổng Ôn Tập &amp; Thi Thử Học Kì</h1>
        <p>
          Luyện tập theo đề cương thực tế và mô phỏng phòng thi chuẩn Bộ Giáo dục &amp; Đào tạo cho
          <strong>Lịch sử 11</strong>, <strong>Tin học 11</strong>, <strong>Hoá học 11</strong>, <strong>Sinh học 11</strong> và <strong>Vật lí 11</strong>.
        </p>
      </div>
      <div class="hero-actions">
        <button class="btn btn-primary" data-action="open-subject" data-subject="vat-ly" data-view="practice">
          ${icon('atom')} Ôn Vật lí 11 (Mới)
        </button>
        <button class="btn btn-amber-soft" data-action="open-subject" data-subject="sinh-hoc" data-view="practice">
          ${icon('leaf')} Sinh học 11
        </button>
        <button class="btn btn-amber-soft" data-action="open-subject" data-subject="hoa-hoc" data-view="practice">
          ${icon('flask')} Hoá học 11
        </button>
        <button class="btn btn-amber-soft" data-action="open-subject" data-subject="tin-hoc" data-view="practice">
          ${icon('cpu')} Tin học 11
        </button>
        <button class="btn btn-amber-soft" data-action="open-subject" data-subject="lich-su" data-view="practice">
          ${icon('landmark')} Lịch sử 11
        </button>
      </div>
    </section>

    <section class="stats-strip" aria-label="Thống kê nhanh">
      <div class="stat-tile">
        <div class="stat-tile-label">Tiến độ chung (5 môn)</div>
        <div class="stat-tile-val">${totalPct}%</div>
        <div class="stat-tile-sub">${totalDone}/${totalAll} câu &amp; chuyên đề</div>
      </div>
      <div class="stat-tile">
        <div class="stat-tile-label">Độ chính xác TN</div>
        <div class="stat-tile-val">${totalMcqDone > 0 ? `${accuracy}%` : '—'}</div>
        <div class="stat-tile-sub">${totalMcqCorrect}/${totalMcqDone} câu đúng</div>
      </div>
      <div class="stat-tile">
        <div class="stat-tile-label">Cần ôn lại</div>
        <div class="stat-tile-val">${appState.wrongBank.length}</div>
        <div class="stat-tile-sub">
          ${
            appState.wrongBank.length > 0
              ? `<button class="btn btn-sm btn-amber-soft" style="margin-top:4px;" data-action="practice-wrong">Luyện ngay</button>`
              : 'Chưa có câu sai/đánh dấu'
          }
        </div>
      </div>
      <div class="stat-tile">
        <div class="stat-tile-label">Điểm thi cao nhất</div>
        <div class="stat-tile-val">${bestExam !== null ? `${formatScore(bestExam)}/10` : '—'}</div>
        <div class="stat-tile-sub">${appState.examHistory.length} lượt thi thử</div>
      </div>
    </section>

    <div class="section-header">
      <div>
        <h2 class="section-title">Danh sách môn học</h2>
        <p class="section-sub">Đã hoàn thiện đầy đủ cả 5 môn: <strong>Lịch sử 11</strong>, <strong>Tin học 11</strong>, <strong>Hoá học 11</strong>, <strong>Sinh học 11</strong> &amp; <strong>Vật lí 11</strong>.</p>
      </div>
    </div>

    <div class="subjects-grid">
      ${SUBJECTS.map((sub) => {
        const isReady = sub.status === 'ready';
        const isExpanded = uiState.expandedSoonSubject === sub.id;
        const prog = isReady ? getSubjectProgress(appState, sub.id) : null;
        return `
          <article class="subject-card accent-${sub.accent} ${sub.status}">
            <div class="subject-top">
              <div class="subject-icon">${icon(sub.icon)}</div>
              <span class="badge ${isReady ? 'badge-ready' : 'badge-soon'}">
                ${isReady ? 'Sẵn sàng ôn tập' : 'Đang cập nhật'}
              </span>
            </div>

            <div>
              <div class="subject-grade">${escapeHtml(sub.grade)}</div>
              <h3 class="subject-name">${escapeHtml(sub.name)}</h3>
            </div>

            <p class="subject-desc">${escapeHtml(sub.shortDesc)}</p>

            <div class="subject-meta">
              <div><strong>${escapeHtml(sub.statsSummary)}</strong></div>
              ${isExpanded || isReady ? `<div style="margin-top:5px;">${escapeHtml(sub.moetStructure.note)}</div>` : ''}
            </div>

            ${
              isReady
                ? `
              <div class="progress-wrap">
                <div class="progress-row">
                  <span>Tiến độ hoàn thành</span>
                  <span>${prog.completedItems}/${prog.totalItems} (${prog.pct}%)</span>
                </div>
                <div class="progress-track">
                  <div class="progress-fill" style="width:${prog.pct}%"></div>
                </div>
              </div>
              <div class="subject-actions">
                <button class="btn btn-primary btn-sm" data-action="open-subject" data-subject="${sub.id}" data-view="practice">Ôn đề cương</button>
                <button class="btn btn-amber-soft btn-sm" data-action="open-subject" data-subject="${sub.id}" data-view="exam">Thi thử</button>
                <button class="btn btn-sm" data-action="open-subject" data-subject="${sub.id}" data-view="knowledge">Kiến thức</button>
              </div>
            `
                : `
              <div class="subject-actions">
                <button class="btn btn-sm" data-action="toggle-soon-info" data-subid="${sub.id}">
                  ${isExpanded ? 'Ẩn cấu trúc Bộ GD&ĐT' : 'Xem cấu trúc Bộ GD&ĐT'}
                </button>
              </div>
            `
            }
          </article>
        `;
      }).join('')}
    </div>

    <div class="section-header">
      <div>
        <h2 class="section-title">Cấu trúc đề thi chuẩn Bộ GD&amp;ĐT (Từ 2025)</h2>
        <p class="section-sub">Áp dụng chung cho phòng thi thử cả Lịch sử 11 và Tin học 11.</p>
      </div>
    </div>

    <div class="subjects-grid" style="grid-template-columns: repeat(auto-fit, minmax(290px, 1fr));">
      <div class="card">
        <span class="badge badge-part">Chế độ 1 • Đề Học kì 3-4-3 (45 phút)</span>
        <h3 style="margin:10px 0 6px;font-size:16px;">Kết hợp Trắc nghiệm &amp; Tự luận</h3>
        <ul class="knowledge-list">
          <li><strong>Phần I (3,0 điểm):</strong> 12 câu Trắc nghiệm 4 lựa chọn (0,25đ/câu).</li>
          <li><strong>Phần II (4,0 điểm):</strong> 4 câu Đúng - Sai, mỗi câu 4 ý a, b, c, d (tối đa 1,0đ/câu).</li>
          <li><strong>Phần III (3,0 điểm):</strong> 2 câu Tự luận kèm dàn ý &amp; barem tự chấm điểm.</li>
        </ul>
      </div>

      <div class="card">
        <span class="badge badge-topic">Chế độ 2 • Chuẩn Bộ GD&amp;ĐT 2025 (50 phút)</span>
        <h3 style="margin:10px 0 6px;font-size:16px;">100% Trắc nghiệm (24 TN + 4 Đ/S)</h3>
        <ul class="knowledge-list">
          <li><strong>Phần I (6,0 điểm):</strong> 24 câu Trắc nghiệm 4 lựa chọn (0,25đ/câu).</li>
          <li><strong>Phần II (4,0 điểm):</strong> 4 câu Đúng - Sai (tối đa 1,0đ/câu).</li>
          <li><strong>Chấm điểm lũy tiến Phần II:</strong> Đúng 1 ý = <strong>0,10đ</strong> • 2 ý = <strong>0,25đ</strong> • 3 ý = <strong>0,50đ</strong> • 4 ý = <strong>1,00đ</strong>.</li>
        </ul>
      </div>
    </div>

    <div class="section-header">
      <div>
        <h2 class="section-title">Lịch sử thi thử gần đây</h2>
      </div>
    </div>

    ${
      appState.examHistory.length === 0
        ? `<div class="empty-state">Bạn chưa hoàn thành bài thi thử nào. Hãy vào mục <strong>Thi thử</strong> để làm bài kiểm tra đầu tiên!</div>`
        : `
      <div class="card" style="overflow-x:auto;">
        <table class="data-table">
          <thead>
            <tr>
              <th>Thời gian</th>
              <th>Môn</th>
              <th>Cấu trúc đề</th>
              <th>Phần I</th>
              <th>Phần II</th>
              <th>Phần III</th>
              <th>Tổng điểm</th>
            </tr>
          </thead>
          <tbody>
            ${appState.examHistory
              .map(
                (item) => `
              <tr>
                <td>${escapeHtml(new Date(item.finishedAt).toLocaleString('vi-VN'))}</td>
                <td><strong>${escapeHtml(item.subjectName || 'Lịch sử 11')}</strong></td>
                <td>${escapeHtml(item.presetName)}</td>
                <td>${formatScore(item.mcqScore)} / ${formatScore(item.mcqMax)}</td>
                <td>${formatScore(item.tfScore)} / ${formatScore(item.tfMax)}</td>
                <td>${
                  item.shortMax > 0
                    ? `${formatScore(item.shortScore)} / ${formatScore(item.shortMax)} (TLN)`
                    : item.essayMax > 0
                      ? `${formatScore(item.essayScore)} / ${formatScore(item.essayMax)}`
                      : '—'
                }</td>
                <td><span class="badge ${item.totalScore >= 8 ? 'badge-ready' : item.totalScore >= 5 ? 'badge-part' : 'badge-danger'}">${formatScore(item.totalScore)} / 10</span></td>
              </tr>
            `
              )
              .join('')}
          </tbody>
        </table>
      </div>
    `
    }
  `;
}
