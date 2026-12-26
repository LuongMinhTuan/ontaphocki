/**
 * Phần II: Trắc nghiệm Đúng - Sai – Đề cương Cuối kì I Vật lí 11 (4 câu Bài 12, pages 5–6).
 */

export const VATLY_TRUE_FALSE = [
  {
    id: 'vl-tf-1',
    number: 1,
    page: 5,
    topic: 'giao-thoa-song-dung',
    source: 'Đề cương Cuối kì I Vật lí 11 – Bài 12, trang 5',
    passageSummary:
      'Thực hiện thí nghiệm Young về giao thoa ánh sáng đơn sắc có bước sóng λ = 0,4 µm, khoảng cách hai khe a = 0,5 mm, khoảng cách hai khe đến màn D = 1 m.',
    statements: [
      { key: 'a', text: 'Trên màn quan sát hai vân sáng liên tiếp cách nhau 0,6 mm.', answer: false, explanation: 'Sai. Khoảng vân i = λD/a = (0,4 × 1) / 0,5 = 0,8 mm (không phải 0,6 mm).' },
      { key: 'b', text: 'Trên màn quan sát, vân sáng bậc 4 cách vân sáng trung tâm là 3,2 mm.', answer: true, explanation: 'Đúng. x₄ = 4i = 4 × 0,8 = 3,2 mm.' },
      { key: 'c', text: 'Tại điểm M trên màn cách vân sáng trung tâm một khoảng 5,6 mm có vân sáng bậc (thứ) 9.', answer: false, explanation: 'Sai. x_M / i = 5,6 / 0,8 = 7 ⇒ vân sáng bậc 7 (không phải 9).' },
      { key: 'd', text: 'Tại điểm N trên màn cách vân sáng trung tâm một khoảng 2,0 mm có vân tối thứ 2.', answer: false, explanation: 'Sai. x_N / i = 2,0 / 0,8 = 2,5 = (3 − 0,5) ⇒ vân tối thứ 3 (không phải 2).' }
    ]
  },
  {
    id: 'vl-tf-2',
    number: 2,
    page: 5,
    topic: 'giao-thoa-song-dung',
    source: 'Đề cương Cuối kì I Vật lí 11 – Bài 12, trang 5–6',
    passageSummary:
      'Hai điểm M và N trên mặt chất lỏng cách 2 nguồn O₁, O₂ các đoạn O₁M = 3,25 cm, O₂M = 9,25 cm, O₁N = 33 cm, O₂N = 67 cm. Hai nguồn dao động cùng tần số f = 20 Hz, cùng pha, tốc độ truyền sóng v = 80 cm/s.',
    statements: [
      { key: 'a', text: 'Bước sóng: λ = 16 m.', answer: false, explanation: 'Sai. λ = v/f = 80 / 20 = 4 cm.' },
      { key: 'b', text: 'M đứng yên không dao động.', answer: true, explanation: 'Đúng. Δd_M = 9,25 − 3,25 = 6 cm = 1,5λ ⇒ M thuộc vân cực tiểu (đứng yên).' },
      { key: 'c', text: 'N dao động với biên độ cực đại.', answer: false, explanation: 'Sai. Δd_N = 67 − 33 = 34 cm = 8,5λ ⇒ N thuộc vân cực tiểu.' },
      { key: 'd', text: 'N thuộc cực tiểu thứ 9 kể từ trung trực.', answer: true, explanation: 'Đúng. Δd_N = 8,5λ = (9 − 0,5)λ ⇒ cực tiểu thứ 9.' }
    ]
  },
  {
    id: 'vl-tf-3',
    number: 3,
    page: 6,
    topic: 'giao-thoa-song-dung',
    source: 'Đề cương Cuối kì I Vật lí 11 – Bài 12, trang 6',
    passageSummary:
      'Thí nghiệm Young có khoảng cách 2 khe là a, khoảng cách đến màn D = 2 m. Điểm M cách vân trung tâm 6 mm có vân sáng bậc 5. Thay đổi a một đoạn 0,2 mm (giữ nguyên trung tâm) thì M có vân sáng bậc 6.',
    statements: [
      { key: 'a', text: 'Tại M chuyển thành vân sáng bậc 6 chứng tỏ khoảng cách giữa hai khe hẹp tăng.', answer: true, explanation: 'Đúng. Bậc vân tăng từ 5 lên 6 ⇒ i giảm ⇒ a tăng (vì i = λD/a).' },
      { key: 'b', text: 'Khoảng cách giữa hai khe là 1 mm.', answer: true, explanation: 'Đúng. 5/a = 6/(a + 0,2) ⇒ a = 1 mm.' },
      { key: 'c', text: 'Ánh sáng đơn sắc dùng trong thí nghiệm có bước sóng bằng 6 µm.', answer: false, explanation: 'Sai. i = 6/5 = 1,2 mm ⇒ λ = ia/D = (1,2 × 1) / 2 = 0,6 µm (không phải 6 µm).' },
      { key: 'd', text: 'Khoảng vân ban đầu là 1 mm.', answer: false, explanation: 'Sai. Khoảng vân ban đầu i = 6/5 = 1,2 mm.' }
    ]
  },
  {
    id: 'vl-tf-4',
    number: 4,
    page: 6,
    topic: 'giao-thoa-song-dung',
    source: 'Đề cương Cuối kì I Vật lí 11 – Bài 12, trang 6',
    passageSummary:
      'Hai nguồn sóng A, B trên mặt nước dao động điều hòa cùng pha với f = 15 Hz. Điểm M cách hai nguồn d₁ = 14,5 cm, d₂ = 17,5 cm có biên độ cực đại. Giữa M và trung trực của AB có hai dãy cực đại khác.',
    statements: [
      { key: 'a', text: 'Những điểm thuộc đường trung trực của đoạn nối hai nguồn là những điểm đứng yên không dao động.', answer: false, explanation: 'Sai. Hai nguồn cùng pha nên đường trung trực là dãy cực đại bậc 0.' },
      { key: 'b', text: 'M thuộc dãy cực đại bậc 2.', answer: false, explanation: 'Sai. Giữa M và trung trực có 2 dãy cực đại (bậc 1, bậc 2) ⇒ M là cực đại bậc 3.' },
      { key: 'c', text: 'Bước sóng: λ = 1 cm.', answer: true, explanation: 'Đúng. d₂ − d₁ = 3 cm = 3λ ⇒ λ = 1 cm.' },
      { key: 'd', text: 'Tốc độ truyền sóng trên mặt nước là 15 cm/s.', answer: true, explanation: 'Đúng. v = λf = 1 × 15 = 15 cm/s.' }
    ]
  }
];
