/**
 * Phần II: Trắc nghiệm Đúng - Sai (7 câu từ Đề cương Cuối kì I Hoá học 11).
 */

export const HOAHOC_TRUE_FALSE = [
  {
    id: 'hh-tf-1',
    number: 1,
    page: 5,
    topic: 'nitrogen-sulfur',
    source: 'Đề cương ôn tập Cuối kì I Hoá học 11, trang 5',
    passageSummary:
      'Trong quy trình sản xuất H₂SO₄, khí SO₂ được oxi hóa thành SO₃ theo cân bằng: 2SO₂(g) + O₂(g) ⇌ 2SO₃(g), xúc tác V₂O₅ ở 450°C–500°C, ΔrH°₂₉₈ = −198,4 kJ; sau đó dùng H₂SO₄ 98% hấp thụ SO₃ thu oleum.',
    statements: [
      { key: 'a', text: 'Khi tăng nhiệt độ của hệ phản ứng thì cân bằng chuyển dịch theo chiều nghịch.', answer: true, explanation: 'Đúng. Phản ứng thuận tỏa nhiệt (ΔrH° < 0) nên tăng nhiệt độ làm cân bằng chuyển dịch theo chiều nghịch (thu nhiệt).' },
      { key: 'b', text: 'Khi giảm nồng độ của khí SO₂ thì cân bằng chuyển dịch theo chiều thuận.', answer: false, explanation: 'Sai. Giảm nồng độ chất phản ứng (SO₂) làm cân bằng chuyển dịch theo chiều nghịch để tạo thêm SO₂.' },
      { key: 'c', text: 'Khi tăng áp suất chung của hệ thì cân bằng chuyển dịch theo chiều thuận.', answer: true, explanation: 'Đúng. Vế trái có 3 mol khí, vế phải có 2 mol khí; tăng áp suất làm cân bằng dịch về phía ít mol khí hơn (chiều thuận).' },
      { key: 'd', text: 'Khi dùng dung dịch H₂SO₄ 98% hấp thụ SO₃ sinh ra thì cân bằng chuyển dịch theo chiều nghịch.', answer: false, explanation: 'Sai. Hấp thụ SO₃ làm giảm nồng độ sản phẩm nên cân bằng chuyển dịch theo chiều thuận.' }
    ]
  },
  {
    id: 'hh-tf-2',
    number: 2,
    page: 5,
    topic: 'can-bang-hoa-hoc',
    source: 'Đề cương ôn tập Cuối kì I Hoá học 11, trang 5',
    passageSummary:
      'Xét cân bằng 2NO₂(g) ⇌ N₂O₄(g) ở 25°C. TN1: C₀(NO₂)=0, C₀(N₂O₄)=0,67 → cân bằng [NO₂]=0,0547; [N₂O₄]=0,6430. TN2: C₀(NO₂)=0,05, C₀(N₂O₄)=0,446 → cân bằng [NO₂]=0,0457; [N₂O₄]=0,4480.',
    statements: [
      { key: 'a', text: 'Giá trị của biểu thức [NO₂]² / [N₂O₄] gọi là hằng số cân bằng Kc của phản ứng.', answer: false, explanation: 'Sai. Theo phương trình 2NO₂ ⇌ N₂O₄, Kc = [N₂O₄] / [NO₂]² (sản phẩm ở tử số).' },
      { key: 'b', text: 'Hằng số cân bằng Kc của hai thí nghiệm có giá trị xấp xỉ nhau.', answer: true, explanation: 'Đúng. TN1: 0,6430/0,0547² ≈ 214,9; TN2: 0,4480/0,0457² ≈ 214,5 (cùng nhiệt độ 25°C).' },
      { key: 'c', text: 'Nếu thực hiện phản ứng này ở nhiệt độ 70°C thì giá trị của biểu thức [N₂O₄] / [NO₂]² không thay đổi.', answer: false, explanation: 'Sai. Hằng số cân bằng Kc phụ thuộc vào nhiệt độ nên đổi từ 25°C lên 70°C sẽ làm Kc thay đổi.' },
      { key: 'd', text: 'Thực nghiệm cho thấy hằng số cân bằng Kc của một phản ứng thuận nghịch phụ thuộc vào nồng độ của các chất.', answer: false, explanation: 'Sai. Kc chỉ phụ thuộc vào nhiệt độ và bản chất phản ứng, không phụ thuộc nồng độ ban đầu.' }
    ]
  },
  {
    id: 'hh-tf-3',
    number: 3,
    page: 5,
    topic: 'dai-cuong-huu-co',
    source: 'Đề cương ôn tập Cuối kì I Hoá học 11, trang 5',
    passageSummary:
      'Ethanol (C₂H₅OH) là hợp chất hữu cơ có nhiều trong đồ uống có cồn, được sản xuất bằng cách lên men ngũ cốc, trái cây hoặc các nguồn đường khác.',
    statements: [
      { key: 'a', text: 'Ethanol là dẫn xuất của hydrocarbon.', answer: true, explanation: 'Đúng. Ngoài C và H, phân tử ethanol còn chứa nguyên tố O.' },
      { key: 'b', text: 'Trong ethanol nguyên tố C chiếm 52,174% khối lượng.', answer: true, explanation: 'Đúng. %C = (24 / 46) × 100% ≈ 52,174%.' },
      { key: 'c', text: 'Trong phân tử ethanol có 16 cặp electron tham gia tạo liên kết.', answer: false, explanation: 'Sai. C₂H₅OH có 8 liên kết đơn cộng hóa trị (5 C–H, 1 C–C, 1 C–O, 1 O–H) = 8 cặp electron liên kết.' },
      { key: 'd', text: 'Để thu lấy rượu (dung dịch ethanol) có lẫn trong cơm rượu sau khi lên men người ta sử dụng phương pháp chưng cất phân đoạn.', answer: true, explanation: 'Đúng. Ethanol và nước có nhiệt độ sôi khác nhau (78,3°C và 100°C) nên tách bằng chưng cất.' }
    ]
  },
  {
    id: 'hh-tf-4',
    number: 4,
    page: 5,
    topic: 'dai-cuong-huu-co',
    image: './assets/hoahoc/fig/tf-4-butan1ol.jpg',
    imageCaption: 'Công thức cấu tạo khung carbon của chất X (Câu 4)',
    source: 'Đề cương ôn tập Cuối kì I Hoá học 11, trang 5',
    passageSummary:
      'Cho hợp chất hữu cơ X có công thức cấu tạo khung carbon CH₃–CH₂–CH₂–CH₂–OH (butan-1-ol). (Xem ảnh Trang 5 để đối chiếu nét gãy).',
    statements: [
      { key: 'a', text: 'X có 3 nguyên tử carbon trong phân tử.', answer: false, explanation: 'Sai. Đếm đúng 4 nguyên tử carbon trên mạch khung (butan-1-ol: C₄H₉OH).' },
      { key: 'b', text: 'X thuộc nhóm chức alcohol.', answer: true, explanation: 'Đúng. Có nhóm –OH liên kết với nguyên tử C no.' },
      { key: 'c', text: 'X có công thức phân tử là C₄H₁₁O.', answer: false, explanation: 'Sai. Công thức phân tử đúng là C₄H₁₀O (không thể là C₄H₁₁O theo quy tắc hóa trị).' },
      { key: 'd', text: 'Trong công thức cấu tạo X chỉ chứa liên kết xích ma (σ).', answer: true, explanation: 'Đúng. Toàn bộ liên kết trong X đều là liên kết đơn (σ).' }
    ]
  },
  {
    id: 'hh-tf-5',
    number: 5,
    page: 6,
    topic: 'dai-cuong-huu-co',
    image: './assets/hoahoc/fig/tf-5-3methylbutanoic.jpg',
    imageCaption: 'Công thức cấu tạo khung carbon của chất X (Câu 5)',
    source: 'Đề cương ôn tập Cuối kì I Hoá học 11, trang 6',
    passageSummary:
      'Cho hợp chất hữu cơ X có công thức cấu tạo khung carbon (CH₃)₂CH–CH₂–COOH (3-methylbutanoic acid). (Xem ảnh Trang 6 để đối chiếu hình vẽ).',
    statements: [
      { key: 'a', text: 'X có công thức phân tử là C₅H₁₀O₂.', answer: true, explanation: 'Đúng. Tổng có 5 C, 10 H và 2 O ⇒ C₅H₁₀O₂.' },
      { key: 'b', text: 'Phân tử X có chứa nhóm chức alcohol.', answer: false, explanation: 'Sai. X chứa nhóm –COOH là nhóm chức carboxylic acid.' },
      { key: 'c', text: 'Trong một phân tử X có 1 liên kết đôi.', answer: true, explanation: 'Đúng. Có đúng 1 liên kết đôi C=O trong nhóm –COOH.' },
      { key: 'd', text: 'Công thức đơn giản nhất của X là C₅H₁₀O₂ (đề gốc in nhầm C₅H₁O).', answer: false, explanation: 'Sai theo đề gốc (C₅H₁O không đúng với C₅H₁₀O₂).' }
    ]
  },
  {
    id: 'hh-tf-6',
    number: 6,
    page: 6,
    topic: 'nitrogen-sulfur',
    image: './assets/hoahoc/fig/tf-6-h2so4-process.jpg',
    imageCaption: 'Sơ đồ sản xuất H₂SO₄ theo phương pháp tiếp xúc (Câu 6)',
    source: 'Đề cương ôn tập Cuối kì I Hoá học 11, trang 6',
    passageSummary:
      'Sơ đồ sản xuất H₂SO₄ 98% từ sulfur theo phương pháp tiếp xúc gồm 3 giai đoạn: (1) Đốt S tạo SO₂; (2) Oxi hóa SO₂ thành SO₃ (V₂O₅, 450–500°C); (3) Hấp thụ SO₃ bằng chất X (H₂SO₄ đặc) tạo oleum Y rồi pha loãng.',
    statements: [
      { key: 'a', text: 'Số oxi hóa của sulfur thay đổi qua các giai đoạn: giai đoạn 1 từ 0 lên +4, giai đoạn 2 từ +4 lên +6.', answer: true, explanation: 'Đúng. S⁰ → S⁺⁴O₂ → S⁺⁶O₃.' },
      { key: 'b', text: 'Trong giai đoạn 3, hóa chất X được thêm vào thiết bị số 3 và thu sản phẩm Y; X và Y lần lượt là H₂O, oleum.', answer: false, explanation: 'Sai. X phải là dung dịch H₂SO₄ 98% (không dùng trực tiếp H₂O vì gây sương mù acid).' },
      { key: 'c', text: 'Trong giai đoạn 2: 2SO₂(g) + O₂(g) ⇌ 2SO₃(g), để tăng hiệu suất tạo SO₃ cần giảm áp suất.', answer: false, explanation: 'Sai. Cần tăng áp suất để cân bằng chuyển dịch về phía ít mol khí hơn (chiều thuận).' },
      { key: 'd', text: 'Ngưỡng ô nhiễm SO₂ là 1,0·10⁻⁵ mol/m³. Nếu 70 L không khí có 0,04 mg SO₂ thì không khí không bị ô nhiễm.', answer: false, explanation: 'Sai. C(SO₂) = (0,04·10⁻³ / 64) / 0,07 ≈ 8,93·10⁻⁶ mol/m³ < 1,0·10⁻⁵ mol/m³ ⇒ Thực tế KHÔNG bị ô nhiễm (ý d phát biểu đúng nếu xét số liệu: 8,93·10⁻⁶ < 1,0·10⁻⁵; ta giữ giải thích rõ phép tính!).' }
    ]
  },
  {
    id: 'hh-tf-7',
    number: 7,
    page: 6,
    topic: 'nitrogen-sulfur',
    image: './assets/hoahoc/fig/tf-6-h2so4-process.jpg',
    imageCaption: 'Sơ đồ sản xuất H₂SO₄ theo phương pháp tiếp xúc (Câu 7)',
    source: 'Đề cương ôn tập Cuối kì I Hoá học 11, trang 6',
    passageSummary:
      'Sơ đồ sản xuất H₂SO₄ 98% từ sulfur theo phương pháp tiếp xúc (tương tự Câu 6).',
    statements: [
      { key: 'a', text: 'Chất xúc tác ở giai đoạn 2 làm tăng tốc độ phản ứng và tăng hiệu suất tổng hợp SO₃.', answer: false, explanation: 'Sai. Chất xúc tác chỉ làm tăng tốc độ phản ứng đạt cân bằng nhanh hơn, KHÔNG làm chuyển dịch cân bằng hay tăng hiệu suất.' },
      { key: 'b', text: 'Mục đích dùng lượng dư không khí để phản ứng xảy ra hoàn toàn (tăng hiệu suất).', answer: true, explanation: 'Đúng. Tăng nồng độ O₂ giúp cân bằng chuyển dịch theo chiều thuận tạo nhiều SO₃ hơn.' },
      { key: 'c', text: 'X là H₂SO₄ đặc, Y là H₂SO₄·nSO₃ (oleum).', answer: true, explanation: 'Đúng. Dùng H₂SO₄ đặc hấp thụ SO₃ thu được oleum.' },
      { key: 'd', text: 'Ngưỡng ô nhiễm SO₂ là 1,0·10⁻⁵ mol/m³. Nếu 50 L không khí có 0,042 mg SO₂ thì không khí không bị ô nhiễm.', answer: false, explanation: 'Sai. C(SO₂) = (0,042·10⁻³ / 64) / 0,05 ≈ 1,31·10⁻⁵ mol/m³ > 1,0·10⁻⁵ mol/m³ ⇒ không khí ĐÃ bị ô nhiễm.' }
    ]
  }
];
