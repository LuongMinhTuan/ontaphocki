/**
 * Phần III (Trả lời ngắn 14 câu) & Phần IV (Tự luận 7 câu + Câu 37 nhận biết) – Hoá học 11 Cuối kì I.
 */

export const HOAHOC_ESSAYS = [
  {
    id: 'hh-essay-1',
    number: 1,
    page: 7,
    topic: 'nitrogen-sulfur',
    title: 'IV. Tự luận Câu 1: Viết PTHH thực hiện dãy chuyển hóa (a) FeS₂ → SO₂ → SO₃ → H₂SO₄ → BaSO₄; (b) N₂ → NH₃ → NO → NO₂ → HNO₃ → Cu(NO₃)₂.',
    maxPoints: 1.5,
    rubric: [
      { label: 'Dãy (a) Sulfur', points: 0.75, detail: '4FeS₂ + 11O₂ (t°) → 2Fe₂O₃ + 8SO₂; 2SO₂ + O₂ (V₂O₅, 450°C) ⇌ 2SO₃; SO₃ + H₂O → H₂SO₄; H₂SO₄ + BaCl₂ → BaSO₄↓ + 2HCl.' },
      { label: 'Dãy (b) Nitrogen', points: 0.75, detail: 'N₂ + 3H₂ (t°, p, xt) ⇌ 2NH₃; 4NH₃ + 5O₂ (Pt, t°) → 4NO + 6H₂O; 2NO + O₂ → 2NO₂; 4NO₂ + O₂ + 2H₂O → 4HNO₃; 3Cu + 8HNO₃(l) → 3Cu(NO₃)₂ + 2NO + 4H₂O.' }
    ],
    sampleOutline: [
      'Ghi đầy đủ điều kiện nhiệt độ, áp suất, xúc tác (V₂O₅, Pt, Fe).',
      'Cân bằng đúng hệ số phản ứng oxi hóa – khử.'
    ]
  },
  {
    id: 'hh-essay-2',
    number: 2,
    page: 7,
    topic: 'can-bang-hoa-hoc',
    title: 'IV. Tự luận Câu 2: Giải thích ứng dụng thực tiễn (bảo quản dd Fe³⁺ bằng acid; bón vôi CaO cho đất chua; rắc vôi ao cá; SO₂ bảo quản thực phẩm; giấm làm sạch cặn ấm; Mg(OH)₂ trị ợ nóng).',
    maxPoints: 1.5,
    rubric: [
      { label: 'Cân bằng Fe³⁺ & đất chua/ao cá', points: 0.75, detail: 'Thêm acid tăng [H⁺] đẩy cân bằng Fe³⁺ + 3H₂O ⇌ Fe(OH)₃ + 3H⁺ sang nghịch, tránh kết tủa Fe(OH)₃. CaO tạo môi trường kiềm trung hòa H⁺ trong đất/nước chua.' },
      { label: 'Sulfur, giấm ăn & Mg(OH)₂', points: 0.75, detail: 'SO₂ diệt nấm mốc nhưng tồn dư gây hại hô hấp/gan. Acetic acid hòa tan cặn CaCO₃/MgCO₃. Mg(OH)₂ trung hòa HCl dư trong dạ dày.' }
    ],
    sampleOutline: [
      'a) Fe³⁺ + 3H₂O ⇌ Fe(OH)₃↓ + 3H⁺ ⇒ thêm HCl/H₂SO₄ loãng để chống thủy phân.',
      'b, c) Dùng CaO (không dùng P₂O₅) để trung hòa acid.',
      'e) 2CH₃COOH + CaCO₃ → (CH₃COO)₂Ca + CO₂↑ + H₂O.',
      'f) Mg(OH)₂ + 2HCl → MgCl₂ + 2H₂O.'
    ]
  },
  {
    id: 'hh-essay-3',
    number: 3,
    page: 8,
    topic: 'dai-cuong-huu-co',
    images: [
      { src: './assets/hoahoc/fig/essay-5-ms-ether.jpg', caption: 'Phổ MS của diethyl ether (Câu 5)' },
      { src: './assets/hoahoc/fig/essay-7-ms-x.jpg', caption: 'Phổ MS của chất X (Câu 7)' }
    ],
    title: 'IV. Tự luận Câu 3–7: Xác định CTPT, CTCT dựa trên % khối lượng, phổ MS và phổ IR.',
    maxPoints: 1.5,
    rubric: [
      { label: 'Câu 3 & 4 (C, H, N, O)', points: 0.5, detail: 'Câu 3: 85,7% C, 14,3% H ⇒ CTĐGN CH₂ (alkene/cycloalkane). Câu 4: 61,02% C, 15,25% H, 23,73% N, M = 59 ⇒ C₃H₉N.' },
      { label: 'Câu 5 (Diethyl ether, M = 74)', points: 0.5, detail: '64,86% C, 13,51% H, 21,63% O; m/z max = 74 ⇒ CTPT C₄H₁₀O ⇒ CTCT: CH₃–CH₂–O–CH₂–CH₃.' },
      { label: 'Câu 6 (M = 60, IR) & Câu 7 (MS)', points: 0.5, detail: 'Câu 6: 40% C, 6,67% H, 53,33% O; M = 60 ⇒ C₂H₄O₂; peak IR 1715 cm⁻¹ (C=O) và 3400–2500 cm⁻¹ (–OH acid) ⇒ CH₃COOH. Câu 7: C₄H₁₀O (M=74).' }
    ],
    sampleOutline: [
      'Đặt công thức CₓHᵧO𝓏Nₜ, lập tỉ lệ mol x : y : z : t = (%C/12) : (%H/1) : (%O/16) : (%N/14).',
      'Xác định M từ peak ion phân tử [M⁺] lớn nhất trên phổ MS.',
      'Dùng tín hiệu đặc trưng phổ IR: 1715 cm⁻¹ (C=O), 2500–3400 cm⁻¹ (O–H carboxylic acid).'
    ]
  },
  {
    id: 'hh-essay-4',
    number: 4,
    page: 3,
    topic: 'can-bang-hoa-hoc',
    title: 'Câu 37 (Nhận biết): Có 4 mẫu NaOH, HCl, H₂SO₄, H₂O kí hiệu A, B, C, D. Kết quả: A (quỳ đỏ, BaCl₂ trắng); B (quỳ xanh, không kết tủa); C (quỳ tím, không kết tủa); D (quỳ đỏ, không kết tủa).',
    maxPoints: 1.5,
    rubric: [
      { label: 'Nhận đúng 4 mẫu A, B, C, D', points: 1.0, detail: 'A là H₂SO₄; B là NaOH; C là H₂O; D là HCl.' },
      { label: 'Viết đúng PTHH nhận biết SO₄²⁻', points: 0.5, detail: 'H₂SO₄ + BaCl₂ → BaSO₄↓ (trắng) + 2HCl.' }
    ],
    sampleOutline: [
      'Quỳ hóa xanh ⇒ B là NaOH.',
      'Quỳ không đổi màu (tím) ⇒ C là H₂O.',
      'Quỳ hóa đỏ ⇒ A, D là acid. A tạo kết tủa trắng với BaCl₂ ⇒ A là H₂SO₄, D là HCl.'
    ]
  },
  {
    id: 'hh-essay-5',
    number: 5,
    page: 7,
    topic: 'can-bang-hoa-hoc',
    image: './assets/hoahoc/fig/sa-14-structures.jpg',
    imageCaption: 'Các công thức cấu tạo hợp chất hữu cơ (Phần III – Câu 14)',
    title: 'III. Trả lời ngắn (Tổng hợp Câu 1–14): Tóm tắt đáp án nhanh các câu tính toán & đếm chất.',
    maxPoints: 1.5,
    rubric: [
      { label: 'Cân bằng & pH (Câu 1–4)', points: 0.5, detail: 'Câu 1: 3 yếu tố (nồng độ, nhiệt độ, áp suất). Câu 2: 3 yếu tố (nhiệt độ, hơi nước, H₂). Câu 3: các ý đúng (1), (4), (5). Câu 4: 1,5 m³ từ pH 3→7 cần n(H⁺) = 1,5·10⁻³×10³ = 1,5 mol ⇒ m(CaO) = 0,75×56 = 42 g.' },
      { label: 'N, S & Oleum (Câu 5–12)', points: 0.5, detail: 'Câu 5: N₂ có 3 cặp e dùng chung. Câu 6: 4 tính chất (khử, oxi hóa, không duy trì sự sống/hô hấp). Câu 7: 3 TN kết tủa (a, b, c). Câu 8: 4 chất (CuSO₄, HCl, HNO₃, AlCl₃). Câu 9: 3 giai đoạn. Câu 10: 6 chất. Câu 11: 6 chất (KBr, S, P, FeO, Cu; H₂SO₄ đặc oxi hóa). Câu 12: %S trong oleum = 35,96%.' },
      { label: 'Đồng phân & CTPT (Câu 13–14)', points: 0.5, detail: 'Câu 13: C₃H₈O có 3 đồng phân (2 alcohol, 1 ether); C₄H₉Cl có 4; C₅H₁₂ có 3.' }
    ],
    sampleOutline: [
      'Xem chi tiết Câu 1–14 ở ảnh Trang 6–7.',
      'Chú ý bài oleum Câu 12: n(H⁺) = 2×0,2×0,15 = 0,06 mol trong 200 mL; áp dụng bảo toàn S để tính %S.'
    ]
  }
];

export const HOAHOC_KNOWLEDGE = [
  {
    id: 'hh-km-1',
    topic: 'can-bang-hoa-hoc',
    title: '1. Cân bằng hóa học, pH & Sự thủy phân của muối',
    highlights: [
      {
        heading: 'Chuyển dịch cân bằng (Le Chatelier)',
        points: [
          'Chỉ 3 yếu tố làm chuyển dịch cân bằng: Nồng độ, Nhiệt độ, Áp suất (với hệ khí Δn ≠ 0). Chất xúc tác & diện tích bề mặt KHÔNG làm chuyển dịch cân bằng.',
          'Kc chỉ phụ thuộc vào nhiệt độ và bản chất phản ứng. Tăng nhiệt độ ⇒ cân bằng đi theo chiều thu nhiệt (ΔrH° > 0).'
        ]
      },
      {
        heading: 'Môi trường dung dịch muối',
        points: [
          'Base mạnh + Acid mạnh (NaCl, Na₂SO₄, KNO₃): trung tính (pH = 7).',
          'Base mạnh + Acid yếu (K₂CO₃, Na₃PO₄, NaNO₂): môi trường base (pH > 7).',
          'Base yếu/TB + Acid mạnh (NH₄Cl, FeBr₂, AlCl₃): môi trường acid (pH < 7).'
        ]
      }
    ]
  },
  {
    id: 'hh-km-2',
    topic: 'nitrogen-sulfur',
    title: '2. Nitrogen, Ammonia, Nitric acid & Sulfur, Sulfuric acid',
    highlights: [
      {
        heading: 'Nitrogen & Hợp chất',
        points: [
          'N₂ có liên kết ba bền vững, chiếm ~78% thể tích không khí, tác dụng với Li ở nhiệt độ thường.',
          'NH₃ có tính base yếu (làm quỳ xanh, phenolphthalein hồng) và tính khử.',
          'HNO₃ là acid mạnh và chất oxi hóa mạnh (tác dụng với Cu loãng tạo NO không màu hóa nâu).'
        ]
      },
      {
        heading: 'Sulfur, SO₂ & H₂SO₄',
        points: [
          'Hg + S ngay nhiệt độ thường. SO₂ làm mất màu nước Br₂ và tạo vẩn đục vàng với H₂S.',
          'Sản xuất H₂SO₄ tiếp xúc: FeS₂ → SO₂ → SO₃ → oleum (dùng H₂SO₄ 98% hấp thụ) → H₂SO₄.',
          'Sơ cứu bỏng H₂SO₄: rửa ngay bằng nước lạnh nhiều lần, sau đó dùng NaHCO₃ loãng.'
        ]
      }
    ]
  },
  {
    id: 'hh-km-3',
    topic: 'dai-cuong-huu-co',
    title: '3. Đại cương Hoá học hữu cơ (Tách chất, Phổ MS/IR, Đồng phân)',
    highlights: [
      {
        heading: 'Phương pháp tách biệt & tinh chế',
        points: [
          'Chưng cất: tách chất lỏng khác nhiệt độ sôi (ethanol – nước). Lôi cuốn hơi nước: tinh dầu không tan.',
          'Chiết: tách chất tan vào dung môi (nước lá chàm). Kết tinh: đường kính từ nước mía. Sắc kí: tách chất màu.'
        ]
      },
      {
        heading: 'Phổ khối lượng (MS) & Phổ hồng ngoại (IR)',
        points: [
          'Peak [M⁺] lớn nhất trên phổ MS cho biết phân tử khối M.',
          'Peak IR đặc trưng: –OH (alcohol) ~3200–3600 cm⁻¹, C=O ~1715 cm⁻¹, –OH (acid) 2500–3400 cm⁻¹.',
          'Đồng phân: cùng CTPT khác CTCT (vd CH₃COOH & HCOOCH₃). Đồng đẳng: cùng dãy, hơn kém nhau nhóm –CH₂–.'
        ]
      }
    ]
  }
];
