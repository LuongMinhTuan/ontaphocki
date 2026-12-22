/**
 * Phần II: Trắc nghiệm Đúng - Sai (4 câu từ Đề cương Cuối kì I Sinh học 11).
 */

export const SINH_TRUE_FALSE = [
  {
    id: 'sh-tf-1',
    number: 1,
    page: 4,
    topic: 'trao-doi-chat-tv',
    image: './assets/sinh/fig/tf-1-calvin.jpg',
    imageCaption: 'Sơ đồ chu trình Calvin – C₃ (Câu 1)',
    source: 'Đề cương ôn tập Cuối kì I Sinh học 11, trang 4–5 (xem sơ đồ chu trình Calvin)',
    passageSummary:
      'Hình ảnh mô tả con đường cố định CO₂ ở thực vật (chu trình Calvin – C₃) gồm 3 giai đoạn: Giai đoạn I (cố định CO₂ tạo 3-PGA), Giai đoạn II (khử 3-PGA thành G3P sử dụng ATP và NADPH), Giai đoạn III (tái sinh chất nhận RuBP).',
    statements: [
      { key: 'a', text: 'Chu trình Calvin còn được gọi là chu trình C₃ vì sản phẩm đầu tiên trong chu trình là hợp chất có 3 carbon.', answer: true, explanation: 'Đúng. Sản phẩm ổn định đầu tiên là 3-PGA (3 carbon).' },
      { key: 'b', text: 'Giả sử có một chất độc ức chế enzyme trong chu trình Calvin thì pha tối có thể không cung cấp đủ ADP, NADP⁺ để tổng hợp ATP và NADPH trong pha sáng.', answer: true, explanation: 'Đúng. Pha sáng và pha tối gắn bó chặt chẽ; chu trình Calvin dừng sẽ thiếu ADP, NADP⁺ quay lại pha sáng.' },
      { key: 'c', text: 'Các nhóm thực vật C₃, thực vật C₄, thực vật CAM đều phải trải qua chu trình Calvin.', answer: true, explanation: 'Đúng. Chu trình Calvin diễn ra ở cả 3 nhóm thực vật để tổng hợp chất hữu cơ.' },
      { key: 'd', text: 'Giai đoạn I là giai đoạn cố định CO₂; giai đoạn II là giai đoạn tái sinh chất nhận; giai đoạn III là giai đoạn khử.', answer: false, explanation: 'Sai. Giai đoạn II là giai đoạn khử; giai đoạn III mới là tái sinh chất nhận RuBP.' }
    ]
  },
  {
    id: 'sh-tf-2',
    number: 2,
    page: 5,
    topic: 'trao-doi-chat-tv',
    image: './assets/sinh/fig/tf-2-c4.jpg',
    imageCaption: 'Con đường cố định CO₂ ở thực vật C₄ (Câu 2)',
    source: 'Đề cương ôn tập Cuối kì I Sinh học 11, trang 5 (sơ đồ thực vật C₄)',
    passageSummary:
      'Sơ đồ mô tả con đường cố định CO₂ ở thực vật C₄ diễn ra ở hai loại tế bào: tế bào nhu mô thịt lá (A) cố định CO₂ nhờ PEP carboxylase tạo OAA (4C) → malic acid; tế bào bao bó mạch (B) nhận malic acid giải phóng CO₂ vào chu trình Calvin.',
    statements: [
      { key: 'a', text: 'Tế bào [B] là tế bào nhu mô thịt lá, tế bào [A] là tế bào bao bó mạch.', answer: false, explanation: 'Sai. Ngược lại: [A] là tế bào nhu mô thịt lá, [B] là tế bào bao bó mạch.' },
      { key: 'b', text: 'Chất nhận CO₂ đầu tiên [M] là PEP, sản phẩm cố định CO₂ đầu tiên [N] là OAA (4C).', answer: true, explanation: 'Đúng. PEP (phosphoenolpyruvate) nhận CO₂ tạo hợp chất 4C là OAA (oxaloacetic acid).' },
      { key: 'c', text: 'Thực vật C₄ tích lũy CO₂ trong không gian rộng (nhu mô thịt lá) nên dự trữ được nhiều CO₂, vì thế là nhóm thực vật cho năng suất cao.', answer: true, explanation: 'Đúng. Cơ chế tập trung CO₂ giúp thực vật C₄ hạn chế hô hấp sáng và đạt năng suất cao.' },
      { key: 'd', text: 'Nếu điều kiện khí hậu thay đổi trở nên nóng và khô hơn thì các loài thực vật C₄ sẽ giảm dần số lượng.', answer: false, explanation: 'Sai. Thực vật C₄ thích nghi tốt với khí hậu nóng, sáng mạnh, khô hạn nên có lợi thế cạnh tranh.' }
    ]
  },
  {
    id: 'sh-tf-3',
    number: 3,
    page: 5,
    topic: 'tieu-hoa-ho-hap-dv',
    image: './assets/sinh/fig/tf-3-trachea.jpg',
    imageCaption: 'Hệ thống ống khí ở côn trùng (Câu 3)',
    source: 'Đề cương ôn tập Cuối kì I Sinh học 11, trang 5 (hệ thống ống khí ở côn trùng)',
    passageSummary:
      'Hình ảnh mô tả quá trình trao đổi khí bằng hệ thống ống khí ở côn trùng (châu chấu): lỗ thở → ống khí lớn → ống khí nhỏ → ống khí tận → tế bào cơ thể.',
    statements: [
      { key: 'a', text: 'Sự thông khí diễn ra theo trình tự: O₂ ngoài → lỗ thở → ống khí lớn → ống khí tận → ống khí nhỏ → tế bào → CO₂ → ống khí nhỏ → ống khí tận → ống khí lớn → lỗ thở → ra ngoài.', answer: false, explanation: 'Sai. Ống khí nhỏ nằm trước ống khí tận (ống khí tận mới tiếp xúc trực tiếp với tế bào).' },
      { key: 'b', text: 'Các ống khí thông với bên ngoài thông qua các lỗ thở trên mũi.', answer: false, explanation: 'Sai. Lỗ thở nằm dọc hai bên thành cơ thể (bụng/ngực), không phải trên mũi.' },
      { key: 'c', text: 'Tốc độ vận chuyển khí ở côn trùng nhanh và ít tốn năng lượng hơn do không cần thông qua hệ tuần hoàn (máu).', answer: true, explanation: 'Đúng. O₂ và CO₂ khuếch tán trực tiếp qua hệ thống ống khí đến tận tế bào.' },
      { key: 'd', text: 'Lỗ thở là nơi trực tiếp trao đổi khí O₂ và CO₂ với tế bào theo nguyên lí khuếch tán.', answer: false, explanation: 'Sai. Nơi trực tiếp trao đổi khí với tế bào là ống khí tận (đầu ống khí nhỏ nhất).' }
    ]
  },
  {
    id: 'sh-tf-4',
    number: 4,
    page: 5,
    topic: 'tuan-hoan-mien-dich-can-bang',
    image: './assets/sinh/fig/tf-4-circulation.jpg',
    imageCaption: 'Hệ tuần hoàn hở (A) và hệ tuần hoàn kín (B) (Câu 4)',
    source: 'Đề cương ôn tập Cuối kì I Sinh học 11, trang 5 (so sánh hệ tuần hoàn hở và kín)',
    passageSummary:
      'Hình A mô tả hệ tuần hoàn hở (tim bơm máu vào xoang cơ thể chứa dịch mô, không có mao mạch). Hình B mô tả hệ tuần hoàn kín (tim bơm máu qua mạch và mao mạch len lỏi giữa các mô và cơ quan).',
    statements: [
      { key: 'a', text: 'Hình A là hệ tuần hoàn hở và hình B là hệ tuần hoàn kín.', answer: true, explanation: 'Đúng.' },
      { key: 'b', text: 'Đa số các loài động vật thuộc ngành thân mềm và chân khớp có hệ tuần hoàn như hình A.', answer: true, explanation: 'Đúng. Hầu hết thân mềm (trừ mực, bạch tuộc) và chân khớp có hệ tuần hoàn hở.' },
      { key: 'c', text: 'Dịch tuần hoàn được mô tả ở hình B có máu hòa trộn với dịch mô.', answer: false, explanation: 'Sai. Ở hệ tuần hoàn kín (B), máu lưu thông liên tục trong mạch kín, không hòa trộn với dịch mô.' },
      { key: 'd', text: 'Áp lực máu trong động mạch ở hệ tuần hoàn A cao hơn so với áp lực máu trong động mạch ở hệ tuần hoàn B.', answer: false, explanation: 'Sai. Hệ tuần hoàn kín (B) có áp lực và tốc độ máu cao hơn hệ tuần hoàn hở (A).' }
    ]
  }
];
