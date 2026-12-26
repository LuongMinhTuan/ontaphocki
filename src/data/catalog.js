import { HISTORY_TOPICS, TINHOC_TOPICS, HOAHOC_TOPICS, SINH_TOPICS, VATLY_TOPICS } from './subjects.js';
import {
  HISTORY_MCQ,
  HISTORY_TRUE_FALSE,
  HISTORY_ESSAYS,
  KNOWLEDGE_MODULES
} from './history11.js';
import {
  TINHOC_MCQ,
  TINHOC_TRUE_FALSE,
  TINHOC_ESSAYS,
  TINHOC_KNOWLEDGE
} from './tinhoc11.js';
import {
  HOAHOC_MCQ,
  HOAHOC_TRUE_FALSE,
  HOAHOC_SHORT,
  HOAHOC_ESSAYS,
  HOAHOC_KNOWLEDGE
} from './hoahoc11.js';
import {
  SINH_MCQ,
  SINH_TRUE_FALSE,
  SINH_SHORT,
  SINH_ESSAYS,
  SINH_KNOWLEDGE
} from './sinh11.js';
import {
  VATLY_MCQ,
  VATLY_TRUE_FALSE,
  VATLY_SHORT,
  VATLY_ESSAYS,
  VATLY_KNOWLEDGE
} from './vatly11.js';

export const SUBJECT_DATA = {
  'lich-su': {
    id: 'lich-su',
    name: 'Lịch sử 11',
    termLabel: 'Cuối kì I',
    topics: HISTORY_TOPICS,
    mcqs: HISTORY_MCQ,
    trueFalse: HISTORY_TRUE_FALSE,
    shortAnswers: [],
    essays: HISTORY_ESSAYS,
    knowledge: KNOWLEDGE_MODULES,
    scanDir: './assets/pages',
    pageCount: 8,
    mcqNote: 'Lưu ý: Đề cương in nhảy từ Câu 30 sang Câu 32 (không có Câu 31), tổng cộng 39 câu.',
    essayScanPage: 8,
    sourceName: 'Camera.zip'
  },
  'tin-hoc': {
    id: 'tin-hoc',
    name: 'Tin học 11',
    termLabel: 'Cuối kì I',
    topics: TINHOC_TOPICS,
    mcqs: TINHOC_MCQ,
    trueFalse: TINHOC_TRUE_FALSE,
    shortAnswers: [],
    essays: TINHOC_ESSAYS,
    knowledge: TINHOC_KNOWLEDGE,
    scanDir: './assets/tinhoc',
    pageCount: 6,
    mcqNote: 'Đề cương gồm 30 câu Trắc nghiệm nhiều lựa chọn (Câu 1–30).',
    essayScanPage: 6,
    sourceName: 'tinhoc.zip'
  },
  'hoa-hoc': {
    id: 'hoa-hoc',
    name: 'Hoá học 11',
    termLabel: 'Cuối kì I',
    topics: HOAHOC_TOPICS,
    mcqs: HOAHOC_MCQ,
    trueFalse: HOAHOC_TRUE_FALSE,
    shortAnswers: HOAHOC_SHORT,
    essays: HOAHOC_ESSAYS,
    knowledge: HOAHOC_KNOWLEDGE,
    scanDir: './assets/hoahoc',
    pageCount: 8,
    mcqNote: 'Gồm 51 câu Trắc nghiệm (Câu 37 là bài nhận biết nằm ở Phần III; Câu 53 trùng Câu 52).',
    essayScanPage: 7,
    sourceName: 'hoahoc.zip'
  },
  'sinh-hoc': {
    id: 'sinh-hoc',
    name: 'Sinh học 11',
    termLabel: 'Cuối kì I',
    topics: SINH_TOPICS,
    mcqs: SINH_MCQ,
    trueFalse: SINH_TRUE_FALSE,
    shortAnswers: SINH_SHORT,
    essays: SINH_ESSAYS,
    knowledge: SINH_KNOWLEDGE,
    scanDir: './assets/sinh',
    pageCount: 6,
    mcqNote: 'Gồm 45 câu Trắc nghiệm nhiều lựa chọn (Câu 1–45).',
    essayScanPage: 1,
    sourceName: 'sinh.zip'
  },
  'vat-ly': {
    id: 'vat-ly',
    name: 'Vật lí 11',
    termLabel: 'Cuối kì I',
    topics: VATLY_TOPICS,
    mcqs: VATLY_MCQ,
    trueFalse: VATLY_TRUE_FALSE,
    shortAnswers: VATLY_SHORT,
    essays: VATLY_ESSAYS,
    knowledge: VATLY_KNOWLEDGE,
    scanDir: './assets/vatly',
    pageCount: 8,
    mcqNote: 'Gồm 52 câu Trắc nghiệm (Bài 8–13 & Thí nghiệm đo tốc độ truyền âm). Toàn bộ phần Tự luận đã chuyển sang Trả lời ngắn.',
    essayScanPage: 6,
    sourceName: 'Vatly.zip'
  }
};

export function getSubjectData(subjectId) {
  return SUBJECT_DATA[subjectId] || SUBJECT_DATA['lich-su'];
}

export function getQuestionPage(subjectData, q) {
  if (q.page) return q.page;
  if (subjectData.id === 'lich-su') {
    if (q.number <= 12) return 1;
    if (q.number <= 23) return 2;
    if (q.number <= 35) return 3;
    return 4;
  }
  return 1;
}
