import { getSubjectData } from '../data/catalog.js';
import { icon } from './icons.js';

export function escapeHtml(str) {
  return String(str ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

export function getTopicLabel(topicId, subjectData) {
  const topics = subjectData?.topics || [];
  const found = topics.find((t) => t.id === topicId);
  return found ? found.label : 'Tổng hợp';
}

export function getMcqPage(number) {
  if (number <= 12) return 1;
  if (number <= 23) return 2;
  if (number <= 35) return 3;
  return 4;
}

export function formatTime(totalSeconds) {
  const s = Math.max(0, Math.floor(totalSeconds));
  const mm = String(Math.floor(s / 60)).padStart(2, '0');
  const ss = String(s % 60).padStart(2, '0');
  return `${mm}:${ss}`;
}

export function formatScore(num) {
  return Number(num || 0).toFixed(2).replace(/\.00$/, '').replace(/(\.\d)0$/, '$1');
}

/**
 * Hiển thị sơ đồ dòng thời gian cho Câu 10 Phần II (kháng chiến chống Nguyên 1287-1288).
 */
export function renderTimelineDiagram(timeline) {
  if (!timeline) return '';
  return `
    <div class="timeline-box">
      <div class="timeline-lead">${escapeHtml(timeline.header)}</div>
      <div class="timeline-grid">
        ${timeline.events
          .map(
            (ev) => `
          <div class="timeline-step">
            <div class="timeline-time">${escapeHtml(ev.time)}</div>
            <div>${escapeHtml(ev.detail)}</div>
          </div>
        `
          )
          .join('')}
      </div>
    </div>
  `;
}

export function renderScanModal(modalPage, subjectId = 'lich-su') {
  if (!modalPage) return '';
  const data = getSubjectData(subjectId);
  return `
    <div class="modal-backdrop" data-action="close-modal">
      <div class="modal-panel" onclick="event.stopPropagation()">
        <div class="modal-head">
          <strong>${icon('image')} Trang ${modalPage}/${data.pageCount} • ${escapeHtml(data.name)} (${escapeHtml(data.sourceName)})</strong>
          <div style="display:flex;gap:8px;align-items:center;">
            ${modalPage > 1 ? `<button class="btn btn-sm" data-action="open-scan" data-page="${modalPage - 1}">← Trang ${modalPage - 1}</button>` : ''}
            ${modalPage < data.pageCount ? `<button class="btn btn-sm" data-action="open-scan" data-page="${modalPage + 1}">Trang ${modalPage + 1} →</button>` : ''}
            <button class="btn btn-sm" data-action="close-modal">Đóng</button>
          </div>
        </div>
        <div class="modal-body">
          <img src="${data.scanDir}/page-${modalPage}.jpg" alt="Đề cương ${escapeHtml(data.name)} trang ${modalPage}" />
        </div>
      </div>
    </div>
  `;
}
