/**
 * Danh mục các môn học trong hệ thống Ôn tập Học kì (Chuẩn cấu trúc Bộ GD&ĐT).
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
    status: 'ready',
    accent: 'sky',
    icon: 'cpu',
    shortDesc: 'Hệ điều hành, phần mềm nguồn mở, lưu trữ trực tuyến, an toàn thông tin, CSDL & SQL.',
    sourceLabel: 'Nguồn: Đề cương kiểm tra Cuối kì I Tin học 11 (6 trang)',
    statsSummary: '30 câu Trắc nghiệm • 10 câu Đúng/Sai • 6 bài Tự luận & SQL',
    moetStructure: {
      note: 'Hỗ trợ cả 2 cấu trúc: Đề chuẩn Bộ GD&ĐT 2025 (24 TN + 4 Đ/S) và Đề Học kì (12 TN + 4 Đ/S + 2 Tự luận).'
    }
  },
  {
    id: 'hoa-hoc',
    name: 'Hoá học',
    grade: 'Lớp 11 • Cuối kì I',
    status: 'ready',
    accent: 'emerald',
    icon: 'flask',
    shortDesc: 'Cân bằng hoá học, Nitrogen – Sulfur và đại cương Hoá học hữu cơ (MS/IR, tách chất).',
    sourceLabel: 'Nguồn: Đề cương ôn tập Cuối kì I Hoá học 11 (8 trang)',
    statsSummary: '51 câu Trắc nghiệm • 7 câu Đúng/Sai • 14 câu Trả lời ngắn • 4 Tự luận',
    moetStructure: {
      note: 'Hỗ trợ cấu trúc Bộ GD&ĐT 2025: 18 TN (4,5đ) + 4 Đ/S (4,0đ) + 6 Trả lời ngắn (1,5đ) và Đề Học kì.'
    }
  },
  {
    id: 'sinh-hoc',
    name: 'Sinh học',
    grade: 'Lớp 11 • Cuối kì I',
    status: 'ready',
    accent: 'emerald',
    icon: 'leaf',
    shortDesc: 'Trao đổi chất & chuyển hoá ở thực vật, tiêu hoá, hô hấp, tuần hoàn, miễn dịch & nội môi.',
    sourceLabel: 'Nguồn: Đề cương ôn tập Cuối kì I Sinh học 11 (6 trang)',
    statsSummary: '45 câu Trắc nghiệm • 4 câu Đúng/Sai • 10 câu Trả lời ngắn • 3 Tự luận',
    moetStructure: {
      note: 'Hỗ trợ cấu trúc Bộ GD&ĐT 2025: 18 TN (4,5đ) + 4 Đ/S (4,0đ) + 6 Trả lời ngắn (1,5đ) và Đề Học kì.'
    }
  },
  {
    id: 'vat-ly',
    name: 'Vật lí',
    grade: 'Lớp 11 • Cuối kì I',
    status: 'ready',
    accent: 'violet',
    icon: 'atom',
    shortDesc: 'Mô tả sóng, sóng ngang/dọc, sóng điện từ, giao thoa sóng, sóng dừng & đo tốc độ truyền âm.',
    sourceLabel: 'Nguồn: Đề cương Cuối kì I Vật lí 11 (8 trang)',
    statsSummary: '52 câu Trắc nghiệm • 4 câu Đúng/Sai • 13 câu Trả lời ngắn',
    moetStructure: {
      note: 'Chuẩn Bộ GD&ĐT 2025: 18 TN (4,5đ) + 4 Đ/S (4,0đ) + 6 Trả lời ngắn (1,5đ) = 10,0 điểm.'
    }
  }
];

export const HISTORY_TOPICS = [
  { id: 'all', label: 'Tất cả chuyên đề' },
  { id: 'dna-xam-luoc', label: 'Quá trình xâm lược & cai trị Đông Nam Á' },
  { id: 'dna-doc-lap-xiem', label: 'Cải cách Xiêm & Độc lập dân tộc ĐNÁ' },
  { id: 'chien-tranh-bv-to-quoc', label: 'Chiến tranh bảo vệ Tổ quốc (trước 1945)' }
];

export const TINHOC_TOPICS = [
  { id: 'all', label: 'Tất cả chuyên đề' },
  { id: 'he-dieu-hanh-phan-cung', label: 'Hệ điều hành, Phần mềm & Phần cứng' },
  { id: 'internet-an-toan', label: 'Lưu trữ trực tuyến & An toàn thông tin' },
  { id: 'csdl-quan-tri-sql', label: 'Cơ sở dữ liệu, Bảo mật & SQL' }
];

export const HOAHOC_TOPICS = [
  { id: 'all', label: 'Tất cả chuyên đề' },
  { id: 'can-bang-hoa-hoc', label: 'Cân bằng hoá học & pH' },
  { id: 'nitrogen-sulfur', label: 'Nitrogen – Sulfur & H₂SO₄' },
  { id: 'dai-cuong-huu-co', label: 'Đại cương Hoá học hữu cơ' }
];

export const SINH_TOPICS = [
  { id: 'all', label: 'Tất cả chuyên đề' },
  { id: 'trao-doi-chat-tv', label: 'Trao đổi nước, Quang hợp & Hô hấp TV' },
  { id: 'tieu-hoa-ho-hap-dv', label: 'Tiêu hoá & Hô hấp ở động vật' },
  { id: 'tuan-hoan-mien-dich-can-bang', label: 'Tuần hoàn, Miễn dịch & Cân bằng nội môi' }
];

export const VATLY_TOPICS = [
  { id: 'all', label: 'Tất cả chuyên đề' },
  { id: 'mo-ta-song', label: 'Mô tả sóng, Sóng ngang/dọc & Đo tần số' },
  { id: 'song-dien-tu', label: 'Sóng điện từ (Bài 11)' },
  { id: 'giao-thoa-song-dung', label: 'Giao thoa sóng, Sóng dừng & Đo tốc độ âm' }
];
