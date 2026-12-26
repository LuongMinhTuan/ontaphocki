import { getSubjectData } from '../data/catalog.js';
import { escapeHtml, formatScore, renderQuestionFigures } from './components.js';
import { icon } from './icons.js';

const KEY_BATTLES = [
  {
    year: '938',
    event: 'Chiến thắng Bạch Đằng',
    leader: 'Ngô Quyền',
    enemy: 'Quân Nam Hán',
    note: 'Cắm cọc lợi dụng thủy triều; mở ra thời kì độc lập, tự chủ lâu dài.'
  },
  {
    year: '1075–1077',
    event: 'Kháng chiến chống Tống (Như Nguyệt)',
    leader: 'Lý Thường Kiệt',
    enemy: 'Quân Tống',
    note: '“Tiên phát chế nhân” (1075), phòng tuyến sông Như Nguyệt (1077), chủ động giảng hòa.'
  },
  {
    year: '1287–1288',
    event: 'Kháng chiến chống Nguyên (lần 3)',
    leader: 'Trần Quốc Tuấn',
    enemy: 'Quân Nguyên',
    note: '“Vườn không nhà trống”, Vân Đồn (2/1288), Bạch Đằng diệt cánh quân Ô Mã Nhi (4/1288).'
  },
  {
    year: '1785',
    event: 'Trận Rạch Gầm – Xoài Mút',
    leader: 'Nguyễn Huệ',
    enemy: 'Quân Xiêm',
    note: 'Đánh tan quân Xiêm từ hướng Tây Nam.'
  },
  {
    year: '1789',
    event: 'Trận Ngọc Hồi – Đống Đa',
    leader: 'Quang Trung (Nguyễn Huệ)',
    enemy: 'Quân Thanh',
    note: 'Hành quân thần tốc, đại phá 29 vạn quân Thanh.'
  }
];

export function renderKnowledgeView(subjectId = 'lich-su') {
  const subjectData = getSubjectData(subjectId);
  const pages = Array.from({ length: subjectData.pageCount }, (_, i) => i + 1);

  return `
    <div class="section-header">
      <div>
        <h2 class="section-title">Hệ thống Kiến thức Trọng tâm • ${escapeHtml(subjectData.name)} (${escapeHtml(subjectData.termLabel)})</h2>
        <p class="section-sub">Tóm tắt cô đọng 3 chuyên đề lớn và ${subjectData.essays.length} câu Tự luận trọng tâm.</p>
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;">
        <button class="btn btn-sm btn-primary" data-action="go" data-view="practice">${icon('book')} Làm bài tập ngay</button>
        <button class="btn btn-sm btn-amber-soft" data-action="go" data-view="exam">${icon('clipboard')} Thi thử</button>
      </div>
    </div>

    <div class="questions-stack" style="margin-bottom:28px;">
      ${subjectData.knowledge
        .map(
          (mod) => `
        <section class="card">
          <h3 style="margin:0 0 12px;font-size:17px;color:var(--primary);">${escapeHtml(mod.title)}</h3>
          <div class="knowledge-grid">
            ${mod.highlights
              .map(
                (hl) => `
              <div style="background:var(--surface-muted);border-radius:11px;padding:14px 16px;">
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
        )
        .join('')}
    </div>

    ${
      subjectData.id === 'lich-su'
        ? `
      <div class="section-header">
        <div>
          <h3 class="section-title">Bảng tổng hợp các trận quyết chiến chiến lược tiêu biểu</h3>
        </div>
      </div>

      <div class="card" style="overflow-x:auto;margin-bottom:28px;">
        <table class="data-table">
          <thead>
            <tr>
              <th>Thời gian</th>
              <th>Sự kiện / Trận quyết chiến</th>
              <th>Người lãnh đạo</th>
              <th>Đối tượng</th>
              <th>Điểm nhấn chiến lược &amp; Ý nghĩa</th>
            </tr>
          </thead>
          <tbody>
            ${KEY_BATTLES.map(
              (b) => `
              <tr>
                <td><strong>${escapeHtml(b.year)}</strong></td>
                <td>${escapeHtml(b.event)}</td>
                <td>${escapeHtml(b.leader)}</td>
                <td>${escapeHtml(b.enemy)}</td>
                <td>${escapeHtml(b.note)}</td>
              </tr>
            `
            ).join('')}
          </tbody>
        </table>
      </div>
    `
        : ''
    }

    ${
      subjectData.essays.length > 0
        ? `
      <div class="section-header">
        <div>
          <h3 class="section-title">${subjectData.essays.length} Chuyên đề Tự luận trọng tâm</h3>
        </div>
        <button class="btn btn-sm" data-action="open-scan" data-page="${subjectData.essayScanPage}">${icon('image')} Xem trang ${subjectData.essayScanPage} gốc</button>
      </div>

      <div class="questions-stack" style="margin-bottom:28px;">
        ${subjectData.essays
          .map(
            (es) => `
          <article class="card">
            <div class="q-header">
              <span class="q-number">Bài ${es.number}: ${escapeHtml(es.title)}</span>
              <span class="badge badge-part">${formatScore(es.maxPoints)} điểm</span>
            </div>
            ${renderQuestionFigures(es)}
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
          )
          .join('')}
      </div>
    `
        : ''
    }

    <div class="card">
      <h3 style="margin:0 0 8px;font-size:16.5px;">Thư viện ảnh Đề cương gốc (${subjectData.pageCount} trang từ ${escapeHtml(subjectData.sourceName)})</h3>
      <p style="margin:0 0 14px;font-size:13.5px;color:var(--text-soft);">Bấm vào từng trang để phóng to và đối chiếu nguyên văn câu hỏi.</p>
      <div class="scan-gallery">
        ${pages
          .map(
            (p) => `
          <button class="scan-thumb" data-action="open-scan" data-page="${p}">
            <img src="${subjectData.scanDir}/page-${p}.jpg" alt="Đề cương trang ${p}" loading="lazy" />
            <span>Trang ${p}</span>
          </button>
        `
          )
          .join('')}
      </div>
    </div>
  `;
}
