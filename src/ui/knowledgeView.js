import { KNOWLEDGE_MODULES, HISTORY_ESSAYS } from '../data/history11.js';
import { escapeHtml, formatScore } from './components.js';
import { icon } from './icons.js';

export function renderKnowledgeView() {
  return `
    <div class="section-header">
      <div>
        <h2 class="section-title">Hệ thống Kiến thức Trọng tâm • Lịch sử 11 (Cuối kì I)</h2>
        <p class="section-sub">Tóm tắt cô đọng theo 3 chuyên đề lớn trong đề cương và 3 câu Tự luận trọng tâm.</p>
      </div>
      <div style="display:flex;gap:8px;">
        <button class="btn btn-sm btn-primary" data-action="go" data-view="practice">${icon('book')} Làm bài tập ngay</button>
        <button class="btn btn-sm btn-amber-soft" data-action="go" data-view="exam">${icon('clipboard')} Thi thử</button>
      </div>
    </div>

    <div class="questions-stack" style="margin-bottom:28px;">
      ${KNOWLEDGE_MODULES.map(
        (mod) => `
        <section class="card">
          <h3 style="margin:0 0 12px;font-size:17px;color:var(--primary);">${escapeHtml(mod.title)}</h3>
          <div class="knowledge-grid">
            ${mod.highlights
              .map(
                (hl) => `
              <div style="background:var(--surface-muted);border-radius:10px;padding:13px 15px;">
                <strong style="font-size:14.5px;">${escapeHtml(hl.heading)}</strong>
                <ul class="knowledge-list">
                  ${hl.points.map((p) => `<li>${escapeHtml(p)}</li>`).join('')}
                </ul>
              </div>
            `
              )
              .join('')}
          </div>
        </section>
      `
      ).join('')}
    </div>

    <div class="section-header">
      <div>
        <h3 class="section-title">Bảng tổng hợp 3 chuyên đề Tự luận (Phần III • 3,0 điểm)</h3>
      </div>
      <button class="btn btn-sm" data-action="open-scan" data-page="8">${icon('image')} Xem trang 8 gốc</button>
    </div>

    <div class="questions-stack" style="margin-bottom:28px;">
      ${HISTORY_ESSAYS.map(
        (es) => `
        <article class="card">
          <div class="q-header">
            <span class="q-number">Câu ${es.number}: ${escapeHtml(es.title)}</span>
            <span class="badge badge-part">${formatScore(es.maxPoints)} điểm</span>
          </div>
          <div class="rubric-list">
            ${es.rubric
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
        </article>
      `
      ).join('')}
    </div>

    <div class="card">
      <h3 style="margin:0 0 8px;font-size:16.5px;">Thư viện ảnh gốc Đề cương (8 trang từ Camera.zip)</h3>
      <p style="margin:0 0 12px;font-size:13.5px;color:var(--text-soft);">Bấm vào từng trang để kiểm tra nguyên văn câu hỏi và hình ảnh sơ đồ.</p>
      <div style="display:flex;gap:8px;flex-wrap:wrap;">
        ${[1, 2, 3, 4, 5, 6, 7, 8]
          .map(
            (p) => `
          <button class="btn btn-sm" data-action="open-scan" data-page="${p}">
            ${icon('image')} Trang ${p}
          </button>
        `
          )
          .join('')}
      </div>
    </div>
  `;
}
