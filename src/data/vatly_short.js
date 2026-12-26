/**
 * Phần III: Trả lời ngắn – Đề cương Cuối kì I Vật lí 11 (chuyển toàn bộ phần Tự luận thành Trả lời ngắn: 13 câu).
 */

export const VATLY_SHORT = [
  // Bài 11: Sóng điện từ (4 câu, page 4)
  {
    id: 'vl-sa-1',
    number: 1,
    page: 4,
    topic: 'song-dien-tu',
    question: '[Bài 11] Một sóng vô tuyến có tần số 10⁸ Hz được truyền trong không trung với tốc độ 3·10⁸ m/s. Bước sóng của sóng đó là bao nhiêu m?',
    answer: '3',
    acceptedAnswers: ['3', '3m', '3 m'],
    explanation: 'λ = c / f = (3·10⁸) / 10⁸ = 3 m.'
  },
  {
    id: 'vl-sa-2',
    number: 2,
    page: 4,
    topic: 'song-dien-tu',
    question: '[Bài 11] Sóng vô tuyến truyền trong không trung với tốc độ 3·10⁸ m/s. Một đài phát sóng radio có tần số 10⁸ Hz. Bước sóng của sóng radio này là bao nhiêu m?',
    answer: '3',
    acceptedAnswers: ['3', '3m', '3 m'],
    explanation: 'λ = c / f = (3·10⁸) / 10⁸ = 3 m.'
  },
  {
    id: 'vl-sa-3',
    number: 3,
    page: 4,
    topic: 'song-dien-tu',
    question: '[Bài 11] Khoảng cách từ anten đến vệ tinh địa tĩnh là 36 000 km. Lấy tốc độ sóng điện từ là 3·10⁸ m/s. Thời gian truyền một tín hiệu sóng vô tuyến từ vệ tinh đến anten bằng bao nhiêu giây?',
    answer: '0,12',
    acceptedAnswers: ['0,12', '0.12', '0,12s', '0.12s', '0,12 s'],
    explanation: 's = 36 000 km = 3,6·10⁷ m ⇒ t = s / c = 3,6·10⁷ / (3·10⁸) = 0,12 s.'
  },
  {
    id: 'vl-sa-4',
    number: 4,
    page: 4,
    topic: 'song-dien-tu',
    question: '[Bài 11] Biết c = 3·10⁸ m/s. Khi truyền trong nước có chiết suất 4/3 thì bước sóng của ánh sáng có tần số 5,6·10¹⁴ Hz bằng bao nhiêu µm? (Làm tròn 1 chữ số thập phân).',
    answer: '0,4',
    acceptedAnswers: ['0,4', '0.4', '0,40', '0.40'],
    explanation: 'λ₀ = c/f = 3·10⁸ / (5,6·10¹⁴) ≈ 0,536 µm ⇒ λ = λ₀ / n = 0,536 / (4/3) ≈ 0,40 µm.'
  },

  // Bài 12: Giao thoa sóng (5 câu, page 6)
  {
    id: 'vl-sa-5',
    number: 5,
    page: 6,
    topic: 'giao-thoa-song-dung',
    question: '[Bài 12] Thí nghiệm Young: λ = 500 nm, a = 1 mm, D = 1 m. Trên màn, khoảng cách giữa một vân sáng và một vân tối liên tiếp bằng bao nhiêu mm? (Làm tròn 2 chữ số thập phân).',
    answer: '0,25',
    acceptedAnswers: ['0,25', '0.25', '0,25mm', '0.25mm'],
    explanation: 'i = λD/a = (0,5 × 1)/1 = 0,5 mm. Khoảng cách giữa 1 vân sáng và 1 vân tối liên tiếp là i/2 = 0,25 mm.'
  },
  {
    id: 'vl-sa-6',
    number: 6,
    page: 6,
    topic: 'giao-thoa-song-dung',
    question: '[Bài 12] Thí nghiệm giao thoa sóng mặt nước (f = 50 Hz), đo được khoảng cách giữa hai cực tiểu liên tiếp trên đường nối hai tâm dao động là 2 mm. Bước sóng bằng bao nhiêu mm?',
    answer: '4',
    acceptedAnswers: ['4', '4mm', '4 mm'],
    explanation: 'Hai cực tiểu liên tiếp trên đường nối hai nguồn cách nhau λ/2 = 2 mm ⇒ λ = 4 mm.'
  },
  {
    id: 'vl-sa-7',
    number: 7,
    page: 6,
    topic: 'giao-thoa-song-dung',
    question: '[Bài 12] Hai nguồn A, B cách nhau 8 cm, f = 20 Hz. Giữa A và B có 11 gợn lồi chia AB thành 12 đoạn mà hai đoạn ở hai đầu mỗi đoạn dài bằng 1/3 các đoạn còn lại. Tốc độ truyền sóng bằng bao nhiêu cm/s?',
    answer: '30',
    acceptedAnswers: ['30', '30cm/s', '30 cm/s'],
    explanation: 'Có 10 đoạn giữa dài λ/2 và 2 đoạn đầu/cuối dài λ/6: 10·(λ/2) + 2·(λ/6) = (16/3)λ = 8 ⇒ λ = 1,5 cm ⇒ v = λf = 1,5 × 20 = 30 cm/s.'
  },
  {
    id: 'vl-sa-8',
    number: 8,
    page: 6,
    topic: 'giao-thoa-song-dung',
    question: '[Bài 12] Hai nguồn kết hợp cùng pha A, B cách nhau 16 cm, bước sóng λ = 3 cm. Trên đoạn AB, số điểm dao động với biên độ cực đại là bao nhiêu?',
    answer: '11',
    acceptedAnswers: ['11'],
    explanation: '−AB < kλ < AB ⇒ −16 < 3k < 16 ⇒ −5,33 < k < 5,33 ⇒ k ∈ {−5, ..., 5} ⇒ có 11 điểm cực đại.'
  },
  {
    id: 'vl-sa-9',
    number: 9,
    page: 6,
    topic: 'giao-thoa-song-dung',
    question: '[Bài 12] Thí nghiệm Young: a = 0,5 mm, D = 2 m, λ₁ = 450 nm và λ₂ = 600 nm. Trên đoạn MN cùng phía vân trung tâm (5,5 mm ≤ x ≤ 22 mm), số vị trí vân sáng trùng nhau của hai bức xạ là bao nhiêu?',
    answer: '3',
    acceptedAnswers: ['3'],
    explanation: 'i₁ = 1,8 mm, i₂ = 2,4 mm ⇒ i_trùng = BCNN(1,8; 2,4) = 7,2 mm. Có 3 vị trí trong [5,5; 22]: 7,2 mm; 14,4 mm và 21,6 mm.'
  },

  // Bài 13: Sóng dừng (4 câu, pages 7–8)
  {
    id: 'vl-sa-10',
    number: 10,
    page: 8,
    topic: 'giao-thoa-song-dung',
    image: './assets/vatly/fig/b13-tl1-standing.jpg',
    imageCaption: 'Hình sóng dừng trên sợi dây OB (Bài 13 – Câu 1)',
    question: '[Bài 13] Sóng truyền trên sợi dây OB như hình vẽ. Bề rộng của một bụng sóng có giá trị bằng bao nhiêu cm?',
    answer: '6',
    acceptedAnswers: ['6', '6cm', '6 cm'],
    explanation: 'Biên độ tại bụng sóng là 3 cm ⇒ bề rộng của một bụng sóng = 2 × 3 = 6 cm.'
  },
  {
    id: 'vl-sa-11',
    number: 11,
    page: 8,
    topic: 'giao-thoa-song-dung',
    question: '[Bài 13] Sợi dây AB dài 100 cm, đầu B cố định, đầu A coi là nút, f = 40 Hz, v = 20 m/s. Kể cả A và B, tổng số nút và số bụng của sợi dây là bao nhiêu?',
    answer: '9',
    acceptedAnswers: ['9'],
    explanation: 'λ = v/f = 20/40 = 0,5 m. L = 1 m = 4·(λ/2) ⇒ 4 bó sóng (4 bụng, 5 nút) ⇒ tổng = 5 + 4 = 9.'
  },
  {
    id: 'vl-sa-12',
    number: 12,
    page: 7,
    topic: 'giao-thoa-song-dung',
    question: '[Bài 13] Sợi dây sắt dài 1,21 m (1 đầu cố định, 1 đầu tự do) có nam châm điện nuôi bằng nguồn xoay chiều. Trên dây có sóng dừng với 6 bụng sóng, v = 66 m/s. Tần số của dòng điện xoay chiều là bao nhiêu Hz?',
    answer: '75',
    acceptedAnswers: ['75', '75hz', '75 hz'],
    explanation: '1 đầu cố định, 1 đầu tự do có 6 bụng: L = (6 − 0,5)·(λ/2) = 2,75λ = 1,21 ⇒ λ = 0,44 m ⇒ f_sóng = 66/0,44 = 150 Hz. Nam châm điện dao động gấp đôi tần số dòng điện ⇒ f_điện = 150/2 = 75 Hz.'
  },
  {
    id: 'vl-sa-13',
    number: 13,
    page: 7,
    topic: 'giao-thoa-song-dung',
    question: '[Bài 13] Sóng dừng trên dây AB (A là nút). Khi đầu B tự do và f = 22 Hz thì trên dây có 6 nút. Nếu đầu B cố định (v không đổi), để vẫn có 6 nút thì tần số của đầu A phải bằng bao nhiêu Hz?',
    answer: '20',
    acceptedAnswers: ['20', '20hz', '20 hz'],
    explanation: 'B tự do, 6 nút ⇒ L = (5 + 0,5)λ₁/2 = 11v/(4·22) = v/8 ⇒ v = 8L. Khi B cố định, 6 nút ⇒ 5 bó ⇒ L = 5v/(2f₂) ⇒ f₂ = 5·8L/(2L) = 20 Hz.'
  }
];

export const VATLY_ESSAYS = [];

export const VATLY_KNOWLEDGE = [
  {
    id: 'vl-km-1',
    topic: 'mo-ta-song',
    title: '1. Mô tả sóng, Sóng ngang / dọc & Đo tần số sóng âm (Bài 8, 9, 10)',
    highlights: [
      {
        heading: 'Khái niệm & Công thức cơ bản',
        points: [
          'Bước sóng λ: khoảng cách giữa hai điểm gần nhau nhất trên cùng phương truyền sóng dao động cùng pha.',
          'Hệ thức: v = λf = λ/T. Sóng cơ không truyền trong chân không và không mang theo vật chất.',
          'Sóng ngang: dao động vuông góc phương truyền. Sóng dọc: dao động trùng phương truyền (sóng âm trong khí, lò xo).'
        ]
      },
      {
        heading: 'Thí nghiệm đo tần số sóng âm',
        points: [
          'Âm thoa tạo sóng âm → micro chuyển thành dao động điện → dao động kí điện tử hiển thị đồ thị.',
          '1 chu kì = khoảng cách giữa 3 vị trí cân bằng liên tiếp trên đồ thị.'
        ]
      }
    ]
  },
  {
    id: 'vl-km-2',
    topic: 'song-dien-tu',
    title: '2. Sóng điện từ & Thang sóng điện từ (Bài 11)',
    highlights: [
      {
        heading: 'Tính chất chung',
        points: [
          'Là sóng ngang, truyền được trong chân không với tốc độ c ≈ 3·10⁸ m/s.',
          'Khi truyền từ không khí vào môi trường có chiết suất n > 1: f không đổi, v = c/n và λ = λ₀/n đều giảm.'
        ]
      },
      {
        heading: 'Thứ tự bước sóng tăng dần',
        points: [
          'Tia gamma < Tia X (Röntgen) < Tia tử ngoại < Ánh sáng nhìn thấy (0,38–0,76 µm) < Tia hồng ngoại < Vi sóng < Sóng vô tuyến.',
          'Cơ thể người (37°C) phát tia hồng ngoại; điện thoại di động phát sóng vô tuyến.'
        ]
      }
    ]
  },
  {
    id: 'vl-km-3',
    topic: 'giao-thoa-song-dung',
    title: '3. Giao thoa sóng, Sóng dừng & Đo tốc độ truyền âm (Bài 12, 13)',
    highlights: [
      {
        heading: 'Giao thoa (hai nguồn cùng pha & Young)',
        points: [
          'Cực đại: d₂ − d₁ = kλ; Cực tiểu: d₂ − d₁ = (k + 0,5)λ. Hai cực đại (hoặc cực tiểu) liên tiếp trên đoạn nối hai nguồn cách nhau λ/2.',
          'Giao thoa ánh sáng Young: i = λD/a; vân sáng x = ki; vân tối x = (k + 0,5)i; trùng vân i_trùng = BCNN(i₁, i₂).'
        ]
      },
      {
        heading: 'Sóng dừng & Đo tốc độ âm',
        points: [
          'Hai đầu cố định: L = n·λ/2 (n bụng, n + 1 nút). Một đầu cố định – một đầu tự do: L = (2n − 1)λ/4.',
          'Khoảng cách nút – bụng kề nhau là λ/4. Bề rộng 1 bụng sóng = 2·a_bụng. TN đo tốc độ âm: v = 2(l₂ − l₁)f.'
        ]
      }
    ]
  }
];
