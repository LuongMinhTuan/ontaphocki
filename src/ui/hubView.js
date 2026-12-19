import { SUBJECTS } from '../data/subjects.js';
import { HISTORY_MCQ, HISTORY_TRUE_FALSE, HISTORY_ESSAYS } from '../data/history11.js';
import { escapeHtml, formatScore } from './components.js';
import { icon } from './icons.js';

export function renderHubView(appState) {
  const mcqDone = Object.keys(appState.practice.mcqAnswers).length;
  const tfDone = Object.keys(appState.practice.tfAnswers).filter((id) => {
    const ans = appState.practice.tfAnswers[id];
    return ans && Object.keys(ans).length === 4;
  }).length;
  const essayDone = Object.values(appState.practice.essayRatings).filter((v) => v === 'mastered').length;

  const totalItems = HISTORY_MCQ.length + HISTORY_TRUE_FALSE.length + HISTORY_ESSAYS.length;
  const completedItems = mcqDone + tfDone + essayDone;
  const pct = totalItems > 0 ? Math.round((completedItems / totalItems) * 100) : 0;

  return `
    <section class="hero">
      <div>
        <div class="hero-badge">Chương trình GDPT 2018 • Chuẩn cấu trúc Bộ GD&amp;ĐT</div>
        <h1>Cổng Ôn Tập &amp; Thi Thử Học Kì</h1>
        <p>
          Hệ thống ôn luyện theo đề cương thực tế và định dạng đề thi mới của Bộ Giáo dục &amp; Đào tạo:
          trắc nghiệm 4 lựa chọn, trắc nghiệm Đúng/Sai tính điểm lũy tiến và tự luận kèm barem chấm điểm.
        </p>
      </div>
      <div class="hero-actions">
        <button class="btn btn-primary" data-action="go" data-view="practice">
          ${icon('book')} Ôn tập Lịch sử 11
        </button>
        <button class="btn btn-amber-soft" data-action="go" data-view="exam">
          ${icon('clipboard')} Thi thử ngay
        </button>
      </div>
    </section>

    <div class="section-header">
      <div>
        <h2 class="section-title">Danh sách môn học</h2>
        <p class="section-sub">Hiện đã hoàn thiện dữ liệu môn Lịch sử 11 từ đề cương gốc; các môn còn lại đã sẵn sàng khung cấu trúc.</p>
      </div>
    </div>

    <div class="subjects-grid">
      ${SUBJECTS.map((sub) => {
        const isReady = sub.status === 'ready';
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
              <div style="margin-top:4px;">${escapeHtml(sub.moetStructure.note)}</div>
            </div>

            ${
              isReady
                ? `
              <div class="progress-wrap">
                <div class="progress-row">
                  <span>Tiến độ đề cương</span>
                  <span>${completedItems}/${totalItems} mục (${pct}%)</span>
                </div>
                <div class="progress-track">
                  <div class="progress-fill" style="width:${pct}%"></div>
                </div>
              </div>
              <div class="subject-actions">
                <button class="btn btn-primary btn-sm" data-action="go" data-view="practice">Ôn đề cương</button>
                <button class="btn btn-amber-soft btn-sm" data-action="go" data-view="exam">Thi thử</button>
                <button class="btn btn-sm" data-action="go" data-view="knowledge">Kiến thức</button>
              </div>
            `
                : `
              <div class="subject-actions">
                <button class="btn btn-sm" disabled>Chờ bổ sung đề cương</button>
              </div>
            `
            }
          </article>
        `;
      }).join('')}
    </div>

    <div class="section-header">
      <div>
        <h2 class="section-title">Cấu trúc đề thi chuẩn Bộ GD&amp;ĐT (Áp dụng từ 2025)</h2>
        <p class="section-sub">Quy chuẩn thang điểm và định dạng đang tích hợp trong phòng thi thử Lịch sử 11.</p>
      </div>
    </div>

    <div class="subjects-grid" style="grid-template-columns: repeat(auto-fit, minmax(290px, 1fr));">
      <div class="card">
        <span class="badge badge-part">Chế độ 1 • Theo Đề cương 3-4-3 (45 phút)</span>
        <h3 style="margin:10px 0 6px;font-size:16px;">Đề Học kì I kết hợp Trắc nghiệm &amp; Tự luận</h3>
        <ul class="knowledge-list">
          <li><strong>Phần I (3,0 điểm):</strong> 12 câu Trắc nghiệm 4 lựa chọn (0,25đ/câu).</li>
          <li><strong>Phần II (4,0 điểm):</strong> 4 câu Đúng - Sai, mỗi câu 4 ý a, b, c, d (tối đa 1,0đ/câu).</li>
          <li><strong>Phần III (3,0 điểm):</strong> 2 câu Tự luận kèm gợi ý dàn ý &amp; barem tự chấm.</li>
        </ul>
      </div>

      <div class="card">
        <span class="badge badge-topic">Chế độ 2 • Chuẩn Bộ GD&amp;ĐT 2025 (50 phút)</span>
        <h3 style="margin:10px 0 6px;font-size:16px;">Đề thi 100% Trắc nghiệm (24 TN + 4 Đ/S)</h3>
        <ul class="knowledge-list">
          <li><strong>Phần I (6,0 điểm):</strong> 24 câu Trắc nghiệm 4 lựa chọn (0,25đ/câu).</li>
          <li><strong>Phần II (4,0 điểm):</strong> 4 câu Đúng - Sai theo đoạn tư liệu/sơ đồ (tối đa 1,0đ/câu).</li>
          <li><strong>Chấm điểm lũy tiến Phần II:</strong> Đúng 1 ý = <strong>0,10đ</strong> • 2 ý = <strong>0,25đ</strong> • 3 ý = <strong>0,50đ</strong> • 4 ý = <strong>1,00đ</strong>.</li>
        </ul>
      </div>
    </div>

    <div class="section-header">
      <div>
        <h2 class="section-title">Lịch sử thi thử gần đây</h2>
      </div>
      ${appState.wrongBank.length > 0 ? `<button class="btn btn-sm btn-amber-soft" data-action="practice-wrong">Ôn lại ${appState.wrongBank.length} câu làm sai</button>` : ''}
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
                <td>${escapeHtml(item.presetName)}</td>
                <td>${formatScore(item.mcqScore)} / ${formatScore(item.mcqMax)}</td>
                <td>${formatScore(item.tfScore)} / ${formatScore(item.tfMax)}</td>
                <td>${item.essayMax > 0 ? `${formatScore(item.essayScore)} / ${formatScore(item.essayMax)}` : '—'}</td>
                <td><strong>${formatScore(item.totalScore)} / 10</strong></td>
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
