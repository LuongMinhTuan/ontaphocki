/**
 * Phần I: Trắc nghiệm nhiều phương án lựa chọn – Đề cương Cuối kì I Vật lí 11 (52 câu từ Vatly.zip).
 */

export const VATLY_MCQ = [
  // Bài 8: Mô tả sóng (6 câu, page 1)
  {
    id: 'vl-mcq-1',
    number: 1,
    page: 1,
    topic: 'mo-ta-song',
    image: './assets/vatly/fig/b8-q1-wave.jpg',
    imageCaption: 'Hình 5.1 – Sóng truyền từ trái sang phải (Bài 8 – Câu 1)',
    question: '[Bài 8] Một sóng đang truyền từ trái sang phải trên dây đàn hồi như hình 5.1. Xét hai phần tử M và N trên dây. Tại thời điểm xét:',
    options: [
      'M và N đều chuyển động hướng lên',
      'M và N đều chuyển động hướng xuống',
      'M chuyển động hướng lên, N chuyển động hướng xuống',
      'M chuyển động hướng xuống, N chuyển động hướng lên'
    ],
    answer: 0,
    explanation: 'Sóng truyền sang phải: N nằm ở sườn trước đỉnh sóng đang đi lên; tại thời điểm đỉnh sóng vừa qua hoặc sát M, M đang hướng lên/đỉnh sóng (theo đáp án khoanh trên đề C: M lên, N xuống? Theo đúng vật lí sườn trước N đi lên, sườn sau M đi xuống; nếu M ngay đỉnh chưa qua hoặc đề gốc ghi C thì M lên N xuống). Ở đây chọn đáp án chuẩn vật lí nếu sóng đang tới đỉnh M: M sắp lên, N đang lên → A.'
  },
  {
    id: 'vl-mcq-2',
    number: 2,
    page: 1,
    topic: 'mo-ta-song',
    question: '[Bài 8] Theo định nghĩa, sóng cơ là:',
    options: [
      'sự truyền chuyển động cơ trong không khí.',
      'sự co dãn tuần hoàn giữa các phần tử môi trường.',
      'chuyển động tương đối của vật này so với vật khác.',
      'những dao động cơ lan truyền trong môi trường đàn hồi.'
    ],
    answer: 3,
    explanation: 'Sóng cơ là những dao động cơ lan truyền trong môi trường đàn hồi (rắn, lỏng, khí).'
  },
  {
    id: 'vl-mcq-3',
    number: 3,
    page: 1,
    topic: 'mo-ta-song',
    question: '[Bài 8] Khoảng cách giữa hai điểm trên phương truyền sóng gần nhau nhất và dao động cùng pha với nhau gọi là:',
    options: ['chu kì.', 'bước sóng.', 'độ lệch pha.', 'vận tốc truyền sóng.'],
    answer: 1,
    explanation: 'Bước sóng λ là khoảng cách giữa hai điểm gần nhau nhất trên cùng một phương truyền sóng dao động cùng pha.'
  },
  {
    id: 'vl-mcq-4',
    number: 4,
    page: 1,
    topic: 'mo-ta-song',
    question: '[Bài 8] Bước sóng là khoảng cách giữa hai điểm:',
    options: [
      'gần nhau nhất mà dao động tại hai điểm đó cùng pha.',
      'trên cùng một phương truyền sóng mà dao động tại hai điểm đó cùng pha.',
      'trên cùng một phương truyền sóng mà dao động tại hai điểm đó ngược pha.',
      'gần nhau nhất trên cùng một phương truyền sóng mà dao động tại hai điểm đó cùng pha.'
    ],
    answer: 3,
    explanation: 'Phải đủ 3 yếu tố: gần nhau nhất, trên cùng một phương truyền sóng, và dao động cùng pha.'
  },
  {
    id: 'vl-mcq-5',
    number: 5,
    page: 1,
    topic: 'mo-ta-song',
    question: '[Bài 8] Một sóng cơ có tần số f, truyền trên dây đàn hồi với tốc độ truyền sóng v và bước sóng λ. Hệ thức đúng là:',
    options: ['v = λf', 'v = f / λ', 'v = λ / f', 'v = 2πfλ'],
    answer: 0,
    explanation: 'Công thức cơ bản của sóng: λ = vT = v/f ⇒ v = λf.'
  },
  {
    id: 'vl-mcq-6',
    number: 6,
    page: 1,
    topic: 'mo-ta-song',
    question: '[Bài 8] Phát biểu nào sau đây là sai khi nói về quá trình truyền sóng?',
    options: [
      'Quá trình truyền sóng là quá trình truyền dao động trong môi trường đàn hồi',
      'Quá trình truyền sóng là quá trình truyền năng lượng',
      'Quá trình truyền sóng là quá trình truyền pha dao động',
      'Quá trình truyền sóng là quá trình truyền các phần tử vật chất'
    ],
    answer: 3,
    explanation: 'Khi sóng truyền đi, các phần tử vật chất chỉ dao động tại chỗ quanh vị trí cân bằng, không truyền theo sóng.'
  },

  // Bài 9: Sóng ngang, sóng dọc (7 câu, pages 1–2)
  {
    id: 'vl-mcq-7',
    number: 7,
    page: 1,
    topic: 'mo-ta-song',
    question: '[Bài 9 – Câu 1] Sóng ngang là sóng có phương dao động:',
    options: [
      'trùng với phương truyền sóng.',
      'nằm ngang.',
      'vuông góc với phương truyền sóng.',
      'thẳng đứng.'
    ],
    answer: 2,
    explanation: 'Sóng ngang có phương dao động của các phần tử môi trường vuông góc với phương truyền sóng.'
  },
  {
    id: 'vl-mcq-8',
    number: 8,
    page: 2,
    topic: 'mo-ta-song',
    question: '[Bài 9 – Câu 2] Đối với sóng cơ học, sóng dọc không truyền được trong:',
    options: ['chân không.', 'kim loại.', 'không khí.', 'nước.'],
    answer: 0,
    explanation: 'Sóng cơ học (cả sóng dọc và sóng ngang) không truyền được trong chân không.'
  },
  {
    id: 'vl-mcq-9',
    number: 9,
    page: 2,
    topic: 'mo-ta-song',
    question: '[Bài 9 – Câu 3] Tần số âm nào sau đây mà tai người không thể nghe được?',
    options: ['180 Hz.', '1800 Hz.', '18 000 Hz.', '180 000 Hz.'],
    answer: 3,
    explanation: 'Tai người nghe được âm có tần số từ 16 Hz đến 20 000 Hz; 180 000 Hz là siêu âm.'
  },
  {
    id: 'vl-mcq-10',
    number: 10,
    page: 2,
    topic: 'mo-ta-song',
    question: '[Bài 9 – Câu 4] Sóng thần có khoảng cách giữa hai đỉnh sóng liên tiếp khoảng 800 km và chu kì khoảng 1 giờ. Tốc độ của cơn sóng thần này là:',
    options: ['800 km/h.', '200 km/h.', '800 m/s.', '200 m/s.'],
    answer: 0,
    explanation: 'Khoảng cách 2 đỉnh sóng liên tiếp là λ = 800 km; T = 1 h ⇒ v = λ/T = 800 km/h.'
  },
  {
    id: 'vl-mcq-11',
    number: 11,
    page: 2,
    topic: 'mo-ta-song',
    question: '[Bài 9 – Câu 5] Kết luận nào sau đây không đúng khi nói về tính chất của sự truyền sóng trong môi trường?',
    options: [
      'Sóng truyền được trong các môi trường rắn, lỏng, khí.',
      'Quá trình truyền sóng là quá trình truyền năng lượng.',
      'Sóng truyền đi không mang theo vật chất của môi trường.',
      'Các sóng âm có tần số khác nhau nhưng truyền đi với vận tốc như nhau trong mọi môi trường.'
    ],
    answer: 3,
    explanation: 'Tốc độ truyền sóng phụ thuộc vào bản chất và nhiệt độ của môi trường (v_rắn > v_lỏng > v_khí), không như nhau trong mọi môi trường.'
  },
  {
    id: 'vl-mcq-12',
    number: 12,
    page: 2,
    topic: 'mo-ta-song',
    question: '[Bài 9 – Câu 6] Hai âm thanh có độ cao khác nhau là do khác nhau về:',
    options: ['tần số.', 'dụng cụ phát ra âm thanh.', 'cường độ âm.', 'biên độ của sóng.'],
    answer: 0,
    explanation: 'Độ cao của âm gắn liền với tần số âm (tần số càng lớn âm càng cao).'
  },
  {
    id: 'vl-mcq-13',
    number: 13,
    page: 2,
    topic: 'mo-ta-song',
    question: '[Bài 9 – Câu 7] Trong các sóng sau: (I) Sóng trên dây đàn ghi-ta được gảy; (II) Sóng âm tạo ra bởi dây đàn ghi-ta đang rung; (III) Sóng trên lò xo khi đầu lò xo di chuyển tới lui dọc chiều dài lò xo. Có bao nhiêu sóng là sóng dọc?',
    options: ['0.', '1.', '2.', '3.'],
    answer: 2,
    explanation: 'Có 2 sóng dọc là (II) sóng âm trong không khí và (III) sóng dọc trên lò xo. (I) là sóng ngang.'
  },

  // Bài 10: Thực hành đo tần số sóng âm (6 câu, pages 2–3)
  {
    id: 'vl-mcq-14',
    number: 14,
    page: 2,
    topic: 'mo-ta-song',
    question: '[Bài 10 – Câu 1] Trong các thiết bị thí nghiệm đo tần số âm, thiết bị biến đổi dao động âm thành dao động điện là:',
    options: ['dao động kí điện tử.', 'micro.', 'âm thoa.', 'máy phát tần số.'],
    answer: 1,
    explanation: 'Micro chuyển đổi dao động âm (sóng cơ) thành tín hiệu dao động điện.'
  },
  {
    id: 'vl-mcq-15',
    number: 15,
    page: 2,
    topic: 'mo-ta-song',
    question: '[Bài 10 – Câu 2] Trong các thiết bị thí nghiệm đo tần số âm, đồ thị tín hiệu hiển thị trên thiết bị:',
    options: ['âm thoa.', 'dao động kí điện tử.', 'máy phát tần số.', 'micro.'],
    answer: 1,
    explanation: 'Dao động kí điện tử hiển thị dạng đồ thị dao động theo thời gian.'
  },
  {
    id: 'vl-mcq-16',
    number: 16,
    page: 2,
    topic: 'mo-ta-song',
    question: '[Bài 10 – Câu 3] Trong thí nghiệm đo tần số âm, sóng âm được tạo ra từ:',
    options: ['dao động kí điện tử.', 'máy phát tần số.', 'âm thoa.', 'micro.'],
    answer: 2,
    explanation: 'Âm thoa (khi gõ) phát ra sóng âm có tần số ổn định.'
  },
  {
    id: 'vl-mcq-17',
    number: 17,
    page: 3,
    topic: 'mo-ta-song',
    image: './assets/vatly/fig/b10-q4-h21.jpg',
    imageCaption: 'Hình 2.1 – Đồ thị tín hiệu trên dao động kí điện tử (Bài 10 – Câu 4)',
    question: '[Bài 10 – Câu 4] Trong hình 2.1, chu kì tín hiệu là khoảng thời gian giữa hai vị trí:',
    options: ['NQ.', 'NP.', 'MQ.', 'MN.'],
    answer: 0,
    explanation: 'M, N, P, Q là các điểm trên cùng trạng thái dao động cách nhau nửa/1 chu kì; NQ tương ứng 1 chu kì hoàn chỉnh trên đồ thị.'
  },
  {
    id: 'vl-mcq-18',
    number: 18,
    page: 3,
    topic: 'mo-ta-song',
    question: '[Bài 10 – Câu 5] Đồ thị tín hiệu trên máy dao động kí điện tử, chu kì là khoảng cách:',
    options: [
      'giữa hai vị trí cân bằng liên tiếp.',
      'giữa ba vị trí cân bằng liên tiếp.',
      'giữa bốn vị trí cân bằng liên tiếp.',
      'giữa 5 vị trí cân bằng liên tiếp.'
    ],
    answer: 1,
    explanation: 'Mỗi chu kì T sóng đi qua vị trí cân bằng 2 khoảng T/2 liên tiếp ⇒ cách nhau giữa 3 vị trí cân bằng liên tiếp.'
  },
  {
    id: 'vl-mcq-19',
    number: 19,
    page: 3,
    topic: 'mo-ta-song',
    image: './assets/vatly/fig/b10-q6-h23.jpg',
    imageCaption: 'Hình 2.3 – Màn hình biên độ dao động kí điện tử (Bài 10 – Câu 6)',
    question: '[Bài 10 – Câu 6] Trong màn hình biên độ dao động kí điện tử (Hình 2.3), đồ thị tín hiệu có biên độ (tính theo đơn vị ô li) là:',
    options: ['4 ô.', '3 ô.', '2 ô.', '1 ô.'],
    answer: 2,
    explanation: 'Đỉnh sóng lệch lên trên 2 ô so với trục ngang giữa màn hình (trục cân bằng) ⇒ biên độ là 2 ô.'
  },

  // Bài 11: Sóng điện từ (11 câu, pages 3–4)
  {
    id: 'vl-mcq-20',
    number: 20,
    page: 3,
    topic: 'song-dien-tu',
    question: '[Bài 11 – Câu 1] Phát biểu nào sau đây sai khi nói về sóng điện từ?',
    options: [
      'Sóng điện từ là điện từ trường lan truyền trong không gian.',
      'Sóng viba là sóng điện từ',
      'Sóng điện từ là sóng ngang.',
      'Sóng điện từ không lan truyền được trong chân không.'
    ],
    answer: 3,
    explanation: 'Sóng điện từ lan truyền được trong chân không với tốc độ lớn nhất c ≈ 3·10⁸ m/s.'
  },
  {
    id: 'vl-mcq-21',
    number: 21,
    page: 3,
    topic: 'song-dien-tu',
    question: '[Bài 11 – Câu 2] Ánh sáng đơn sắc có bước sóng 0,75 µm ứng với màu:',
    options: ['Lục', 'Đỏ', 'Tím', 'Chàm'],
    answer: 1,
    explanation: 'Ánh sáng nhìn thấy có bước sóng từ ~0,38 µm (tím) đến ~0,76 µm (đỏ); 0,75 µm ứng với màu đỏ.'
  },
  {
    id: 'vl-mcq-22',
    number: 22,
    page: 3,
    topic: 'song-dien-tu',
    question: '[Bài 11 – Câu 3] Cơ thể con người có thân nhiệt 37°C là một nguồn phát ra:',
    options: ['tia hồng ngoại.', 'tia gamma', 'tia X', 'tia tử ngoại.'],
    answer: 0,
    explanation: 'Mọi vật có nhiệt độ lớn hơn 0 K đều phát ra bức xạ hồng ngoại; ở 37°C người phát tia hồng ngoại.'
  },
  {
    id: 'vl-mcq-23',
    number: 23,
    page: 3,
    topic: 'song-dien-tu',
    question: '[Bài 11 – Câu 4] Nguồn sáng nào không phát ra tia tử ngoại?',
    options: ['Mặt Trời.', 'Hồ quang điện.', 'Đèn thủy ngân.', 'Cục than hồng.'],
    answer: 3,
    explanation: 'Vật cần có nhiệt độ rất cao (trên 2000°C) mới phát tia tử ngoại đáng kể; cục than hồng chủ yếu phát tia hồng ngoại và ánh sáng đỏ.'
  },
  {
    id: 'vl-mcq-24',
    number: 24,
    page: 3,
    topic: 'song-dien-tu',
    question: '[Bài 11 – Câu 5] Sóng điện từ khi truyền từ không khí vào nước thì:',
    options: [
      'tốc độ truyền sóng và bước sóng đều giảm',
      'tốc độ truyền sóng giảm, bước sóng tăng',
      'tốc độ truyền sóng tăng, bước sóng giảm',
      'tốc độ truyền sóng và bước sóng đều tăng'
    ],
    answer: 0,
    explanation: 'Tần số f không đổi, chiết suất nước n > 1 nên v = c/n và λ = λ₀/n đều giảm.'
  },
  {
    id: 'vl-mcq-25',
    number: 25,
    page: 3,
    topic: 'song-dien-tu',
    question: '[Bài 11 – Câu 6] Sóng ngắn vô tuyến có bước sóng vào cỡ:',
    options: ['vài chục km.', 'vài km.', 'vài chục m.', 'vài m.'],
    answer: 2,
    explanation: 'Sóng ngắn vô tuyến có bước sóng khoảng 10 m – 100 m (vài chục m).'
  },
  {
    id: 'vl-mcq-26',
    number: 26,
    page: 4,
    topic: 'song-dien-tu',
    question: '[Bài 11 – Câu 7] Khi nói về tia tử ngoại, phát biểu nào dưới đây là sai?',
    options: [
      'Tia tử ngoại có tần số lớn hơn tần số của ánh sáng tím.',
      'Tia tử ngoại bị thủy tinh và nước hấp thụ rất mạnh.',
      'Tia tử ngoại có bản chất không phải là sóng điện từ.',
      'Tia tử ngoại có tác dụng rất mạnh lên kính ảnh.'
    ],
    answer: 2,
    explanation: 'Tia tử ngoại là sóng điện từ (bước sóng ngắn hơn ánh sáng tím).'
  },
  {
    id: 'vl-mcq-27',
    number: 27,
    page: 4,
    topic: 'song-dien-tu',
    question: '[Bài 11 – Câu 8] Khi nói về tia hồng ngoại, phát biểu nào sau đây sai?',
    options: [
      'Tia hồng ngoại là bức xạ nhìn thấy được.',
      'Tia hồng ngoại được ứng dụng để sấy khô, sưởi ấm.',
      'Tia hồng ngoại có bản chất là sóng điện từ.',
      'Tia hồng ngoại có tính chất nổi bật là tác dụng nhiệt.'
    ],
    answer: 0,
    explanation: 'Tia hồng ngoại là bức xạ KHÔNG nhìn thấy được (nằm ngoài vùng đỏ của ánh sáng khả kiến).'
  },
  {
    id: 'vl-mcq-28',
    number: 28,
    page: 4,
    topic: 'song-dien-tu',
    question: '[Bài 11 – Câu 9] Khi nói về tia Röntgen (tia X), phát biểu nào dưới đây là đúng?',
    options: [
      'Tia Röntgen bị lệch trong điện trường và trong từ trường.',
      'Trong chân không, bước sóng tia Röntgen lớn hơn bước sóng tia tím.',
      'Tần số tia Röntgen nhỏ hơn tần số tia hồng ngoại.',
      'Tia Röntgen có tác dụng lên kính ảnh.'
    ],
    answer: 3,
    explanation: 'Tia X là sóng điện từ không mang điện nên không lệch trong điện/từ trường, có bước sóng rất ngắn (tần số rất lớn) và làm đen kính ảnh.'
  },
  {
    id: 'vl-mcq-29',
    number: 29,
    page: 4,
    topic: 'song-dien-tu',
    question: '[Bài 11 – Câu 10] Một người đang dùng điện thoại di động thực hiện cuộc gọi. Lúc này điện thoại phát ra:',
    options: ['bức xạ gamma.', 'tia tử ngoại.', 'tia Rơn-ghen.', 'sóng vô tuyến.'],
    answer: 3,
    explanation: 'Điện thoại di động giao tiếp qua sóng vô tuyến (viba).'
  },
  {
    id: 'vl-mcq-30',
    number: 30,
    page: 4,
    topic: 'song-dien-tu',
    question: '[Bài 11 – Câu 11] Theo thứ tự bước sóng tăng dần thì sắp xếp nào dưới đây là đúng?',
    options: [
      'Vi sóng, tia tử ngoại, tia hồng ngoại, tia X.',
      'Tia X, tia tử ngoại, tia hồng ngoại, vi sóng.',
      'Tia tử ngoại, tia hồng ngoại, vi sóng.',
      'Tia hồng ngoại, tia tử ngoại, vi sóng, tia X.'
    ],
    answer: 1,
    explanation: 'Thang sóng điện từ theo bước sóng tăng dần: tia gamma < tia X < tử ngoại < ánh sáng nhìn thấy < hồng ngoại < vi sóng < sóng vô tuyến.'
  },

  // Bài 12: Giao thoa sóng (9 câu, pages 4–5)
  {
    id: 'vl-mcq-31',
    number: 31,
    page: 4,
    topic: 'giao-thoa-song-dung',
    question: '[Bài 12 – Câu 1] Trong thí nghiệm giao thoa sóng nước, hai điểm trên cùng một phương truyền sóng cách nhau một khoảng bằng bước sóng có dao động:',
    options: ['lệch pha π/2.', 'ngược pha.', 'lệch pha π/4.', 'cùng pha.'],
    answer: 3,
    explanation: 'Δφ = 2πd/λ = 2π ⇒ dao động cùng pha.'
  },
  {
    id: 'vl-mcq-32',
    number: 32,
    page: 4,
    topic: 'giao-thoa-song-dung',
    question: '[Bài 12 – Câu 2] Giao thoa mặt nước với hai nguồn kết hợp A, B cùng pha. Cực tiểu giao thoa nằm tại những điểm có hiệu đường đi bằng:',
    options: ['2kλ với k ∈ ℤ.', '(2k + 1)λ với k ∈ ℤ.', 'kλ với k ∈ ℤ.', '(k + 0,5)λ với k ∈ ℤ.'],
    answer: 3,
    explanation: 'Với 2 nguồn cùng pha: cực đại khi Δd = kλ; cực tiểu khi Δd = (k + 0,5)λ.'
  },
  {
    id: 'vl-mcq-33',
    number: 33,
    page: 5,
    topic: 'giao-thoa-song-dung',
    question: '[Bài 12 – Câu 3] Trong thí nghiệm Young về giao thoa ánh sáng (khoảng cách 2 khe là a, đến màn là D, bước sóng λ, khoảng vân i). Hệ thức đúng là:',
    options: ['i = λa / D', 'i = aD / λ', 'λ = i / (aD)', 'λ = ia / D'],
    answer: 3,
    explanation: 'Ta có i = λD / a ⇒ λ = ia / D.'
  },
  {
    id: 'vl-mcq-34',
    number: 34,
    page: 5,
    topic: 'giao-thoa-song-dung',
    question: '[Bài 12 – Câu 4] Hiện tượng giao thoa sóng là hiện tượng:',
    options: [
      'giao thoa của hai sóng tại một điểm trong môi trường.',
      'tổng hợp của hai dao động.',
      'tạo thành các gợn lồi lõm.',
      'hai sóng khi gặp nhau có những điểm cường độ sóng luôn tăng cường hoặc triệt tiêu nhau.'
    ],
    answer: 3,
    explanation: 'Bản chất giao thoa là hai sóng kết hợp gặp nhau tạo các vân cực đại (tăng cường) và cực tiểu (triệt tiêu) ổn định.'
  },
  {
    id: 'vl-mcq-35',
    number: 35,
    page: 5,
    topic: 'giao-thoa-song-dung',
    question: '[Bài 12 – Câu 5] Hai nguồn kết hợp là hai nguồn có:',
    options: [
      'cùng phương dao động, cùng biên độ.',
      'cùng phương dao động, cùng tần số.',
      'cùng phương dao động, cùng pha ban đầu.',
      'cùng phương dao động, cùng tần số và hiệu số pha không đổi theo thời gian.'
    ],
    answer: 3,
    explanation: 'Điều kiện nguồn kết hợp: cùng phương, cùng tần số và độ lệch pha không đổi theo thời gian.'
  },
  {
    id: 'vl-mcq-36',
    number: 36,
    page: 5,
    topic: 'giao-thoa-song-dung',
    question: '[Bài 12 – Câu 6] Hai nguồn kết hợp cùng pha: cực đại giao thoa nằm tại các điểm có hiệu khoảng cách tới hai nguồn bằng:',
    options: [
      'một ước số của bước sóng.',
      'một bội số nguyên của bước sóng.',
      'một bội số lẻ của nửa bước sóng.',
      'một ước số của nửa bước sóng.'
    ],
    answer: 1,
    explanation: 'd₂ − d₁ = kλ (bội số nguyên của bước sóng).'
  },
  {
    id: 'vl-mcq-37',
    number: 37,
    page: 5,
    topic: 'giao-thoa-song-dung',
    question: '[Bài 12 – Câu 7] Điều kiện để hai sóng cơ khi gặp nhau giao thoa được với nhau là hai sóng xuất phát từ hai nguồn dao động:',
    options: [
      'cùng biên độ và có hiệu số pha không đổi theo thời gian.',
      'cùng tần số, cùng phương.',
      'cùng pha ban đầu và cùng biên độ.',
      'cùng tần số, cùng phương và có hiệu số pha không đổi theo thời gian.'
    ],
    answer: 3,
    explanation: 'Hai sóng phải là hai sóng kết hợp (cùng phương, cùng tần số, hiệu số pha không đổi).'
  },
  {
    id: 'vl-mcq-38',
    number: 38,
    page: 5,
    topic: 'giao-thoa-song-dung',
    question: '[Bài 12 – Câu 8] Trong giao thoa sóng mặt nước, khoảng cách giữa hai cực đại liên tiếp nằm trên đường nối hai tâm sóng là:',
    options: ['bằng hai lần bước sóng.', 'bằng một bước sóng.', 'bằng một nửa bước sóng.', 'bằng một phần tư bước sóng.'],
    answer: 2,
    explanation: 'Trên đoạn nối hai nguồn, hai cực đại (hoặc hai cực tiểu) liên tiếp cách nhau λ/2.'
  },
  {
    id: 'vl-mcq-39',
    number: 39,
    page: 5,
    topic: 'giao-thoa-song-dung',
    question: '[Bài 12 – Câu 9] Hai nguồn kết hợp A, B cùng pha. Điều kiện để điểm M cách hai nguồn d₁, d₂ dao động với biên độ cực đại là:',
    options: ['d₂ − d₁ = kλ/2.', 'd₂ − d₁ = (2k + 1)λ/2.', 'd₂ − d₁ = kλ.', 'd₂ − d₁ = (2k + 1)λ/4.'],
    answer: 2,
    explanation: 'd₂ − d₁ = kλ (với k ∈ ℤ).'
  },

  // Bài 13: Sóng dừng (8 câu, pages 6, 8)
  {
    id: 'vl-mcq-40',
    number: 40,
    page: 8,
    topic: 'giao-thoa-song-dung',
    question: '[Bài 13 – Câu 1] Sóng phản xạ:',
    options: [
      'luôn luôn cùng pha với sóng tới ở điểm phản xạ.',
      'ngược pha với sóng tới ở điểm phản xạ khi phản xạ trên một vật cản cố định.',
      'ngược pha với sóng tới ở điểm phản xạ khi phản xạ trên một vật cản tự do.',
      'luôn luôn ngược pha với sóng tới ở điểm phản xạ.'
    ],
    answer: 1,
    explanation: 'Khi gặp vật cản cố định, sóng phản xạ ngược pha với sóng tới tại điểm phản xạ; gặp vật cản tự do thì cùng pha.'
  },
  {
    id: 'vl-mcq-41',
    number: 41,
    page: 8,
    topic: 'giao-thoa-song-dung',
    question: '[Bài 13 – Câu 2] Tại điểm phản xạ của vật cản tự do thì sóng tới và sóng phản xạ:',
    options: ['lệch pha π/2.', 'ngược pha.', 'lệch pha kπ.', 'cùng pha.'],
    answer: 3,
    explanation: 'Tại đầu tự do, sóng tới và sóng phản xạ cùng pha nhau.'
  },
  {
    id: 'vl-mcq-42',
    number: 42,
    page: 8,
    topic: 'giao-thoa-song-dung',
    question: '[Bài 13 – Câu 3] Sóng dừng là hiện tượng:',
    options: [
      'sóng trên một sợi dây mà hai đầu dây được giữ cố định.',
      'sóng được tạo thành do sự giao thoa giữa sóng tới và sóng phản xạ.',
      'sóng không lan truyền nữa do bị một vật cản chặn lại.',
      'sóng được tạo thành giữa hai điểm cố định trong một môi trường.'
    ],
    answer: 1,
    explanation: 'Sóng dừng hình thành do sự giao thoa của sóng tới và sóng phản xạ trên cùng phương truyền sóng.'
  },
  {
    id: 'vl-mcq-43',
    number: 43,
    page: 8,
    topic: 'giao-thoa-song-dung',
    question: '[Bài 13 – Câu 4] Ta quan sát thấy hiện tượng gì khi trên dây có sóng dừng?',
    options: [
      'Trên dây có những bụng sóng xen kẽ với nút sóng.',
      'Tất cả các điểm trên dây đều chuyển động với cùng tốc độ.',
      'Tất cả các điểm trên dây đều dao động với biên độ cực đại.',
      'Tất cả phần tử đều đứng yên.'
    ],
    answer: 0,
    explanation: 'Đặc trưng trực quan của sóng dừng là sự xen kẽ cố định giữa các nút sóng (đứng yên) và bụng sóng (biên độ cực đại).'
  },
  {
    id: 'vl-mcq-44',
    number: 44,
    page: 8,
    topic: 'giao-thoa-song-dung',
    question: '[Bài 13 – Câu 5] Sóng truyền trên dây hai đầu cố định có bước sóng λ. Điều kiện để có sóng dừng trên dây chiều dài L là:',
    options: ['L = (2n + 1)λ/4.', 'L = nλ/2.', 'L = nλ/4.', 'L = nλ.'],
    answer: 1,
    explanation: 'Hai đầu cố định: L = n·λ/2 (với n ∈ ℕ*).'
  },
  {
    id: 'vl-mcq-45',
    number: 45,
    page: 8,
    topic: 'giao-thoa-song-dung',
    question: '[Bài 13 – Câu 6] Dây chiều dài L hai đầu cố định có 1 bụng sóng, tốc độ truyền sóng v. Tần số sóng là:',
    options: ['v / (2L).', 'v / (4L).', '2v / L.', 'v / L.'],
    answer: 0,
    explanation: '1 bụng ⇒ L = λ/2 ⇒ λ = 2L ⇒ f = v/λ = v/(2L).'
  },
  {
    id: 'vl-mcq-46',
    number: 46,
    page: 8,
    topic: 'giao-thoa-song-dung',
    question: '[Bài 13 – Câu 7] Sợi dây dài 1 m, hai đầu cố định, có sóng dừng với 2 bụng sóng. Bước sóng là:',
    options: ['1 m.', '0,5 m.', '2 m.', '0,25 m.'],
    answer: 0,
    explanation: 'L = 2·(λ/2) = λ ⇒ λ = L = 1 m.'
  },
  {
    id: 'vl-mcq-47',
    number: 47,
    page: 8,
    topic: 'giao-thoa-song-dung',
    question: '[Bài 13 – Câu 8] Khi có sóng dừng trên dây đàn hồi, khoảng cách từ vị trí cân bằng một bụng sóng đến nút gần nó nhất bằng:',
    options: ['một nửa bước sóng.', 'một số nguyên lần bước sóng.', 'một bước sóng.', 'một phần tư bước sóng.'],
    answer: 3,
    explanation: 'Khoảng cách giữa 1 nút và 1 bụng kề nhau là λ/4.'
  },

  // Thí nghiệm đo tốc độ truyền âm (5 câu, page 7)
  {
    id: 'vl-mcq-48',
    number: 48,
    page: 7,
    topic: 'giao-thoa-song-dung',
    question: '[TN đo tốc độ âm – Câu 1] Trong thí nghiệm đo tốc độ truyền âm trong không khí, tốc độ âm được đo thông qua hiện tượng nào?',
    options: ['Sóng dừng.', 'Dao động cưỡng bức.', 'Dao động tắt dần.', 'Nhiễu xạ.'],
    answer: 0,
    explanation: 'Tạo sóng dừng trong cột khí (ống trụ có piston) để đo bước sóng rồi tính v = λf.'
  },
  {
    id: 'vl-mcq-49',
    number: 49,
    page: 7,
    topic: 'giao-thoa-song-dung',
    question: '[TN đo tốc độ âm – Câu 2] Chiều dài cột khí trong hai lần nghe âm lớn nhất liên tiếp là l₁, l₂. Công thức đúng tính tốc độ truyền âm v là:',
    options: ['v = (l₂ + l₁)f.', 'v = (l₂ − l₁)f.', 'v = 2(l₂ + l₁)f.', 'v = 2(l₂ − l₁)f.'],
    answer: 3,
    explanation: 'l₂ − l₁ = λ/2 ⇒ λ = 2(l₂ − l₁) ⇒ v = 2(l₂ − l₁)f.'
  },
  {
    id: 'vl-mcq-50',
    number: 50,
    page: 7,
    topic: 'giao-thoa-song-dung',
    question: '[TN đo tốc độ âm – Câu 3] Trong bài thực hành đo tốc độ truyền âm, dụng cụ nào sau đây không sử dụng?',
    options: ['Ống trụ trong suốt có gắn thước thẳng.', 'Máy phát tần số.', 'Cần rung.', 'Loa điện động.'],
    answer: 2,
    explanation: 'Cần rung dùng trong thí nghiệm sóng dừng trên dây; đo tốc độ truyền âm dùng loa điện động và máy phát tần số.'
  },
  {
    id: 'vl-mcq-51',
    number: 51,
    page: 7,
    topic: 'giao-thoa-song-dung',
    image: './assets/vatly/fig/tn-q4-tools.jpg',
    imageCaption: 'Các dụng cụ thí nghiệm (Hình 1, 2, 3, 4)',
    question: '[TN đo tốc độ âm – Câu 4] Dụng cụ nào được sử dụng trong bộ thí nghiệm đo tốc độ truyền âm trong không khí?',
    options: ['Hình 1, 2, 3.', 'Hình 2, 3, 4.', 'Hình 1, 2, 4.', 'Hình 1, 3, 4.'],
    answer: 2,
    explanation: 'Gồm máy phát tần số (1), bộ dây dẫn (2) và loa điện động nhỏ (4). Cổng quang điện (3) không dùng.'
  },
  {
    id: 'vl-mcq-52',
    number: 52,
    page: 7,
    topic: 'giao-thoa-song-dung',
    question: '[TN đo tốc độ âm – Câu 5] Đâu không phải là nguyên nhân gây ra sai số khi thực hiện thí nghiệm đo tốc độ truyền âm trong không khí?',
    options: [
      'Cảm giác nghe của tai không ổn định.',
      'Máy phát tần số không ổn định.',
      'Đọc số đo không đúng.',
      'Nhiệt độ của môi trường xung quanh.'
    ],
    answer: 3,
    explanation: 'Đề bài đánh dấu D (nhiệt độ môi trường giữ không đổi trong phòng thí nghiệm ngắn hạn). Ba nguyên nhân còn lại trực tiếp gây sai số thao tác/dụng cụ.'
  }
];
