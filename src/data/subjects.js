/**
 * Danh mục các môn học trong hệ thống Ôn tập Học kì (Chuẩn cấu trúc Bộ GD&ĐT).
 * Thêm môn mới bằng cách bổ sung module dữ liệu và cập nhật `status: 'ready'`.
 */

export const SUBJECTS = [
  {
    id: 'lich-su',
    name: 'Lịch sử',
    grade: 'Lớp 11 • Cuối kì I',
    status: 'ready',
    accent: 'amber',
    icon: 'landmark',
    shortDesc: 'Đề cương Cuối kì I: Đông Nam Á cận - hiện đại & Chiến tranh bảo vệ Tổ quốc trước 1945.',
    sourceLabel: 'Nguồn: Đề cương ôn tập Cuối kì I Lịch sử 11 (8 trang)',
    statsSummary: '39 câu Trắc nghiệm • 13 câu Đúng/Sai • 3 chuyên đề Tự luận',
    moetStructure: {
      note: 'Hỗ trợ cả 2 cấu trúc: Đề chuẩn Bộ GD&ĐT 2025 (24 TN + 4 Đ/S) và Đề Học kì theo Đề cương (12 TN + 4 Đ/S + 2 Tự luận).'
    }
  },
  {
    id: 'tin-hoc',
    name: 'Tin học',
    grade: 'Lớp 11 • Cuối kì I',
    status: 'coming_soon',
    accent: 'sky',
    icon: 'cpu',
    shortDesc: 'Hệ điều hành, phần mềm nguồn mở, lưu trữ dữ liệu trực tuyến & cơ sở dữ liệu.',
    sourceLabel: 'Đang chờ tài liệu đề cương môn Tin học',
    statsSummary: 'Sắp cập nhật ngân hàng câu hỏi',
    moetStructure: {
      note: 'Cấu trúc dự kiến Bộ GD&ĐT: 24 câu Trắc nghiệm (6,0đ) + 4 câu Đúng/Sai gồm phần chung & phần định hướng KHMT/Tin học ứng dụng (4,0đ).'
    }
  },
  {
    id: 'hoa-hoc',
    name: 'Hoá học',
    grade: 'Lớp 11 • Cuối kì I',
    status: 'coming_soon',
    accent: 'emerald',
    icon: 'flask',
    shortDesc: 'Cân bằng hoá học, Nitrogen – Sulfur và đại cương Hoá học hữu cơ.',
    sourceLabel: 'Đang chờ tài liệu đề cương môn Hoá học',
    statsSummary: 'Sắp cập nhật ngân hàng câu hỏi',
    moetStructure: {
      note: 'Cấu trúc dự kiến Bộ GD&ĐT: 18 câu Trắc nghiệm (4,5đ) + 4 câu Đúng/Sai (4,0đ) + 6 câu Trả lời ngắn (1,5đ).'
    }
  },
  {
    id: 'vat-ly',
    name: 'Vật lí',
    grade: 'Lớp 11 • Cuối kì I',
    status: 'coming_soon',
    accent: 'violet',
    icon: 'atom',
    shortDesc: 'Dao động điều hoà, sóng cơ, giao thoa sóng và điện trường.',
    sourceLabel: 'Đang chờ tài liệu đề cương môn Vật lí',
    statsSummary: 'Sắp cập nhật ngân hàng câu hỏi',
    moetStructure: {
      note: 'Cấu trúc dự kiến Bộ GD&ĐT: 18 câu Trắc nghiệm (4,5đ) + 4 câu Đúng/Sai (4,0đ) + 6 câu Trả lời ngắn (1,5đ).'
    }
  }
];

export const HISTORY_TOPICS = [
  {
    id: 'all',
    label: 'Tất cả chuyên đề'
  },
  {
    id: 'dna-xam-luoc',
    label: 'Quá trình xâm lược & cai trị Đông Nam Á'
  },
  {
    id: 'dna-doc-lap-xiem',
    label: 'Cải cách Xiêm & Độc lập dân tộc ĐNÁ'
  },
  {
    id: 'chien-tranh-bv-to-quoc',
    label: 'Chiến tranh bảo vệ Tổ quốc (trước 1945)'
  }
];
