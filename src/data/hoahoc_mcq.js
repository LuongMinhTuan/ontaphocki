/**
 * Phần I: Trắc nghiệm nhiều phương án lựa chọn – Đề cương Cuối kì I Hoá học 11 (từ hoahoc.zip).
 * Lưu ý: Câu 37 trên đề gốc là bài tự luận nhận biết nên được đưa vào mục Tự luận (hoahoc_essay.js).
 */

export const HOAHOC_MCQ = [
  {
    id: 'hh-mcq-1',
    number: 1,
    page: 1,
    topic: 'can-bang-hoa-hoc',
    question: 'Hệ cân bằng CO(g) + H₂O(g) ⇌ CO₂(g) + H₂(g); ΔrH°₂₉₈ < 0 chuyển dịch theo chiều thuận khi:',
    options: [
      'tăng áp suất chung của hệ.',
      'cho chất xúc tác vào hệ.',
      'thêm khí H₂ vào hệ.',
      'giảm nhiệt độ của hệ.'
    ],
    answer: 3,
    explanation: 'Phản ứng tỏa nhiệt (ΔrH° < 0) nên giảm nhiệt độ sẽ làm cân bằng chuyển dịch theo chiều thuận. Số mol khí hai vế bằng nhau (2 = 2) nên áp suất không làm chuyển dịch cân bằng.'
  },
  {
    id: 'hh-mcq-2',
    number: 2,
    page: 1,
    topic: 'can-bang-hoa-hoc',
    question: 'Cho 4 cân bằng: (1) 2NO₂ ⇌ N₂O₄ (Kc = 0,2); (2) H₂ + I₂ ⇌ 2HI (Kc = 50); (3) CO₂ + H₂ ⇌ CO + H₂O (Kc = 0,659); (4) N₂ + 3H₂ ⇌ 2NH₃ (Kc = 2,56). Phản ứng nào có hiệu suất thấp nhất?',
    options: ['(1).', '(2).', '(4).', '(3).'],
    answer: 0,
    explanation: 'Giá trị Kc càng nhỏ thì phản ứng xảy ra theo chiều thuận càng ít (hiệu suất thấp nhất). Ở đây Kc(1) = 0,2 là nhỏ nhất.'
  },
  {
    id: 'hh-mcq-3',
    number: 3,
    page: 1,
    topic: 'can-bang-hoa-hoc',
    question: 'Cho cân bằng CaCO₃(s) ⇌ CaO(s) + CO₂(g), phản ứng thuận thu nhiệt. Tác động nào làm cân bằng chuyển dịch theo chiều thuận?',
    options: [
      'Tăng nồng độ khí CO₂.',
      'Tăng áp suất.',
      'Giảm nhiệt độ.',
      'Tăng nhiệt độ.'
    ],
    answer: 3,
    explanation: 'Phản ứng thuận thu nhiệt nên khi tăng nhiệt độ, cân bằng chuyển dịch theo chiều thu nhiệt (chiều thuận).'
  },
  {
    id: 'hh-mcq-4',
    number: 4,
    page: 1,
    topic: 'can-bang-hoa-hoc',
    question: 'PCl₃(g) + Cl₂(g) ⇌ PCl₅(g). Ở trạng thái cân bằng: [PCl₅] = 0,059 M; [PCl₃] = [Cl₂] = 0,035 M. Hằng số cân bằng Kc là:',
    options: ['1,68.', '48,16.', '0,02.', '16,95.'],
    answer: 1,
    explanation: 'Kc = [PCl₅] / ([PCl₃]·[Cl₂]) = 0,059 / (0,035 × 0,035) ≈ 48,16.'
  },
  {
    id: 'hh-mcq-5',
    number: 5,
    page: 1,
    topic: 'can-bang-hoa-hoc',
    question: '2CO₂(g) ⇌ 2CO(g) + O₂(g). Ở trạng thái cân bằng: [CO₂] = 1,2 M; [CO] = 0,35 M; [O₂] = 0,15 M. Giá trị Kc là:',
    options: ['1,276·10⁻².', '4,375·10⁻².', '78,36.', '22,85.'],
    answer: 0,
    explanation: 'Kc = [CO]²·[O₂] / [CO₂]² = (0,35² × 0,15) / 1,2² = 0,018375 / 1,44 ≈ 1,276·10⁻².'
  },
  {
    id: 'hh-mcq-6',
    number: 6,
    page: 1,
    topic: 'can-bang-hoa-hoc',
    question: 'Trong dung dịch CH₃COOH (bỏ qua sự phân li của H₂O) có những phần tử nào?',
    options: [
      'H⁺, CH₃COO⁻.',
      'H⁺, CH₃COO⁻, H₂O.',
      'CH₃COOH, H⁺, CH₃COO⁻, H₂O.',
      'CH₃COOH, CH₃COO⁻, H⁺.'
    ],
    answer: 2,
    explanation: 'CH₃COOH là acid yếu điện li một phần trong nước nên trong dung dịch có cả phân tử CH₃COOH, ion H⁺, CH₃COO⁻ và phân tử nước H₂O.'
  },
  {
    id: 'hh-mcq-7',
    number: 7,
    page: 1,
    topic: 'can-bang-hoa-hoc',
    question: 'Dung dịch muối nào sau đây có pH > 7?',
    options: ['AgNO₃.', 'NaClO₃.', 'K₂CO₃.', 'SnCl₂.'],
    answer: 2,
    explanation: 'K₂CO₃ được tạo từ base mạnh (KOH) và acid yếu (H₂CO₃) nên gốc CO₃²⁻ thủy phân tạo môi trường base (pH > 7).'
  },
  {
    id: 'hh-mcq-8',
    number: 8,
    page: 1,
    topic: 'can-bang-hoa-hoc',
    question: 'Dung dịch chất nào sau đây có môi trường acid?',
    options: ['NaNO₃.', 'KClO₄.', 'Na₃PO₄.', 'NH₄Cl.'],
    answer: 3,
    explanation: 'NH₄Cl có cation NH₄⁺ bị thủy phân tạo ion H⁺ nên dung dịch có môi trường acid (pH < 7).'
  },
  {
    id: 'hh-mcq-9',
    number: 9,
    page: 1,
    topic: 'can-bang-hoa-hoc',
    question: 'Dung dịch chất nào sau đây có pH < 7?',
    options: ['NaI.', 'NaNO₂.', 'NaNO₃.', 'FeBr₂.'],
    answer: 3,
    explanation: 'FeBr₂ chứa ion kim loại trung bình Fe²⁺ bị thủy phân trong nước tạo môi trường acid (pH < 7).'
  },
  {
    id: 'hh-mcq-10',
    number: 10,
    page: 1,
    topic: 'can-bang-hoa-hoc',
    question: 'Dung dịch chất nào sau đây không làm đổi màu quỳ tím?',
    options: ['HCl.', 'Na₂SO₄.', 'Ba(OH)₂.', 'HClO₄.'],
    answer: 1,
    explanation: 'Na₂SO₄ là muối tạo từ base mạnh và acid mạnh nên trung tính (pH = 7), không làm đổi màu quỳ tím.'
  },
  {
    id: 'hh-mcq-11',
    number: 11,
    page: 1,
    topic: 'nitrogen-sulfur',
    question: 'Ở nhiệt độ thường, nitrogen tác dụng với kim loại nào sau đây?',
    options: ['Mg.', 'Al.', 'Fe.', 'Li.'],
    answer: 3,
    explanation: 'Ở điều kiện thường, N₂ chỉ tác dụng trực tiếp với lithium (Li) tạo Li₃N: 6Li + N₂ → 2Li₃N.'
  },
  {
    id: 'hh-mcq-12',
    number: 12,
    page: 1,
    topic: 'nitrogen-sulfur',
    question: 'Nitrogen trong không khí có vai trò nào sau đây?',
    options: [
      'Cung cấp đạm tự nhiên cho cây trồng.',
      'Hình thành sấm sét.',
      'Tham gia quá trình quang hợp của cây.',
      'Tham gia hình thành mây.'
    ],
    answer: 0,
    explanation: 'Nhờ hiện tượng sấm sét và vi khuẩn cố định đạm, nitrogen trong không khí được chuyển hóa thành nguồn đạm tự nhiên cho cây trồng.'
  },
  {
    id: 'hh-mcq-13',
    number: 13,
    page: 1,
    topic: 'nitrogen-sulfur',
    question: 'Phát biểu nào sau đây đúng về nitrogen?',
    options: [
      'Nitrogen tự do chiếm khoảng 20% thể tích không khí.',
      'Trong tự nhiên, nitrogen có ba đồng vị bền.',
      'Trong vỏ Trái Đất, nitrogen tồn tại chủ yếu ở dạng đơn chất.',
      'Trong cơ thể người và động vật, nitrogen là thành phần cấu tạo nên nucleic acid, protein, ...'
    ],
    answer: 3,
    explanation: 'Nitrogen tự do chiếm ~78% thể tích không khí, có 2 đồng vị bền (¹⁴N, ¹⁵N) và trong vỏ Trái Đất tồn tại chủ yếu ở dạng hợp chất. Phát biểu D đúng.'
  },
  {
    id: 'hh-mcq-14',
    number: 14,
    page: 2,
    topic: 'nitrogen-sulfur',
    question: 'Cho các phát biểu về nitrogen: (a) chiếm ~78% khối lượng không khí; (b) trơ ngay cả khi đun nóng; (c) N₂ lỏng bảo quản mẫu vật y học; (d) phần lớn N₂ dùng tổng hợp NH₃ sản xuất HNO₃, phân bón. Số phát biểu đúng là:',
    options: ['2.', '3.', '4.', '1.'],
    answer: 0,
    explanation: 'Có 2 phát biểu đúng là (c) và (d). Sai ở (a) phải là 78% thể tích (không phải khối lượng) và (b) khi đun nóng/áp suất cao hoặc tia lửa điện N₂ vẫn phản ứng.'
  },
  {
    id: 'hh-mcq-15',
    number: 15,
    page: 2,
    topic: 'nitrogen-sulfur',
    question: 'Ứng dụng nào sau đây không phải của nitrogen?',
    options: [
      'Tổng hợp ammonia.',
      'Bảo quản máu.',
      'Diệt khuẩn, khử trùng.',
      'Bảo quản thực phẩm.'
    ],
    answer: 2,
    explanation: 'Nitrogen không có tính diệt khuẩn, khử trùng (ứng dụng này thường là chlorine, ozone...).'
  },
  {
    id: 'hh-mcq-16',
    number: 16,
    page: 2,
    topic: 'nitrogen-sulfur',
    question: 'Tính chất hóa học đặc trưng của NH₃ là:',
    options: [
      'tính base, tính khử.',
      'tính base, tính oxi hóa.',
      'tính acid, tính base.',
      'tính acid, tính khử.'
    ],
    answer: 0,
    explanation: 'NH₃ có cặp electron chưa liên kết trên nguyên tử N (tính base) và số oxi hóa thấp nhất −3 (tính khử).'
  },
  {
    id: 'hh-mcq-17',
    number: 17,
    page: 2,
    topic: 'nitrogen-sulfur',
    question: 'Khi tác dụng với nước, ammonia đóng vai trò là:',
    options: ['acid.', 'base.', 'chất oxi hóa.', 'chất khử.'],
    answer: 1,
    explanation: 'NH₃ + H₂O ⇌ NH₄⁺ + OH⁻: NH₃ nhận proton H⁺ từ nước nên đóng vai trò base (theo Brønsted – Lowry).'
  },
  {
    id: 'hh-mcq-18',
    number: 18,
    page: 2,
    topic: 'nitrogen-sulfur',
    question: 'Cho vài giọt quỳ tím vào dung dịch NH₃ thì dung dịch chuyển thành:',
    options: ['màu hồng.', 'màu vàng.', 'màu đỏ.', 'màu xanh.'],
    answer: 3,
    explanation: 'Dung dịch NH₃ có tính base nên làm quỳ tím chuyển sang màu xanh.'
  },
  {
    id: 'hh-mcq-19',
    number: 19,
    page: 2,
    topic: 'nitrogen-sulfur',
    question: 'Cho vài giọt dung dịch phenolphthalein vào dung dịch NH₃, phenolphthalein chuyển sang màu nào?',
    options: ['Hồng.', 'Xanh.', 'Không màu.', 'Vàng.'],
    answer: 0,
    explanation: 'Trong môi trường base của dung dịch NH₃, phenolphthalein không màu chuyển sang màu hồng.'
  },
  {
    id: 'hh-mcq-20',
    number: 20,
    page: 2,
    topic: 'nitrogen-sulfur',
    question: 'Ammonium nitrate (NH₄NO₃) được thực hiện bằng phản ứng giữa dung dịch nitric acid với hợp chất nào?',
    options: ['NH₃.', 'CaO.', 'NaOH.', 'P.'],
    answer: 0,
    explanation: 'HNO₃ + NH₃ → NH₄NO₃.'
  },
  {
    id: 'hh-mcq-21',
    number: 21,
    page: 2,
    topic: 'nitrogen-sulfur',
    question: 'Trong công nghiệp, sản xuất Ca(NO₃)₂ được thực hiện bằng phản ứng giữa dung dịch HNO₃ với hợp chất phổ biến, giá rẻ nào?',
    options: ['CaO.', 'Ca(OH)₂.', 'CaCO₃.', 'CaSO₄.'],
    answer: 2,
    explanation: 'CaCO₃ (đá vôi) là nguyên liệu tự nhiên rất phổ biến và giá rẻ: CaCO₃ + 2HNO₃ → Ca(NO₃)₂ + CO₂ + H₂O.'
  },
  {
    id: 'hh-mcq-22',
    number: 22,
    page: 2,
    topic: 'nitrogen-sulfur',
    question: 'Nitric acid chỉ thể hiện tính acid khi tác dụng với chất nào sau đây?',
    options: ['FeO.', 'Cu.', 'P.', 'NaOH.'],
    answer: 3,
    explanation: 'HNO₃ + NaOH → NaNO₃ + H₂O là phản ứng trung hòa acid – base, không có sự thay đổi số oxi hóa. Các chất còn lại đều bị HNO₃ oxi hóa.'
  },
  {
    id: 'hh-mcq-23',
    number: 23,
    page: 2,
    topic: 'nitrogen-sulfur',
    question: 'Acid nào sau đây thể hiện tính oxi hóa mạnh khi tác dụng với chất khử?',
    options: ['HCl.', 'HNO₃.', 'HBr.', 'H₃PO₄.'],
    answer: 1,
    explanation: 'HNO₃ chứa N⁺⁵ nên có tính oxi hóa rất mạnh.'
  },
  {
    id: 'hh-mcq-24',
    number: 24,
    page: 2,
    topic: 'nitrogen-sulfur',
    question: 'Cho Cu phản ứng với dung dịch HNO₃ loãng, nóng thu được khí X không màu hóa nâu trong không khí. Khí X là:',
    options: ['NO.', 'N₂O.', 'N₂.', 'NH₃.'],
    answer: 0,
    explanation: 'NO là khí không màu, gặp O₂ không khí bị oxi hóa ngay thành NO₂ màu nâu đỏ.'
  },
  {
    id: 'hh-mcq-25',
    number: 25,
    page: 2,
    topic: 'nitrogen-sulfur',
    question: 'Sulfur (S) thể hiện tính khử khi tác dụng với chất nào dưới đây?',
    options: ['Fe.', 'Al.', 'Hg.', 'O₂.'],
    answer: 3,
    explanation: 'Khi tác dụng với O₂ (chất oxi hóa mạnh): S⁰ + O₂ → S⁺⁴O₂, số oxi hóa của S tăng từ 0 lên +4 nên S thể hiện tính khử.'
  },
  {
    id: 'hh-mcq-26',
    number: 26,
    page: 2,
    topic: 'nitrogen-sulfur',
    question: 'Kim loại nào sau đây phản ứng với sulfur ngay ở điều kiện thường?',
    options: ['Al.', 'Fe.', 'Hg.', 'Zn.'],
    answer: 2,
    explanation: 'Thủy ngân (Hg) phản ứng với S ngay ở nhiệt độ thường tạo HgS (dùng bột S để thu gom thủy ngân rơi vãi).'
  },
  {
    id: 'hh-mcq-27',
    number: 27,
    page: 2,
    topic: 'nitrogen-sulfur',
    question: 'Cho các phát biểu về sulfur: (a) tồn tại chủ yếu dạng muối sulfide, sulfate; (b) không có đơn chất trong tự nhiên; (c) trứng ung có mùi thối do hợp chất sulfur phân hủy; (d) có trong hành tây, sầu riêng...; (e) quặng pyrite là hợp chất của S và Pb. Số phát biểu đúng là:',
    options: ['2.', '3.', '4.', '5.'],
    answer: 1,
    explanation: 'Có 3 phát biểu đúng: (a), (c), (d). Sai ở (b) vì tự nhiên vẫn có mỏ lưu huỳnh đơn chất; (e) quặng pyrite là FeS₂ (sắt, không phải chì).'
  },
  {
    id: 'hh-mcq-28',
    number: 28,
    page: 2,
    topic: 'nitrogen-sulfur',
    question: 'Sulfur dioxide (SO₂) thể hiện tính chất của một acidic oxide khi tác dụng với dung dịch nào sau đây?',
    options: ['KCl.', 'CH₃OH.', 'KOH.', 'HCl.'],
    answer: 2,
    explanation: 'SO₂ là acidic oxide nên tác dụng với dung dịch base KOH tạo muối và nước.'
  },
  {
    id: 'hh-mcq-29',
    number: 29,
    page: 2,
    topic: 'nitrogen-sulfur',
    question: 'Chất khí (X) tan trong nước tạo dung dịch làm quỳ tím hóa đỏ và khí (X) có thể được dùng làm chất tẩy màu. Khí (X) là:',
    options: ['NH₃.', 'CO₂.', 'SO₂.', 'O₃.'],
    answer: 2,
    explanation: 'SO₂ tan trong nước tạo H₂SO₃ làm quỳ tím hóa đỏ và được dùng tẩy trắng bột giấy, đường, sợi...'
  },
  {
    id: 'hh-mcq-30',
    number: 30,
    page: 3,
    topic: 'nitrogen-sulfur',
    question: 'Khi sục khí SO₂ vào dung dịch H₂S thì có hiện tượng gì?',
    options: [
      'Dung dịch bị vẩn đục màu vàng.',
      'Không có hiện tượng gì.',
      'Dung dịch chuyển thành màu nâu đen.',
      'Tạo thành chất rắn màu đỏ.'
    ],
    answer: 0,
    explanation: 'SO₂ + 2H₂S → 3S↓ (màu vàng) + 2H₂O, làm dung dịch vẩn đục màu vàng.'
  },
  {
    id: 'hh-mcq-31',
    number: 31,
    page: 3,
    topic: 'nitrogen-sulfur',
    question: 'Khí nào sau đây có khả năng làm mất màu nước bromine?',
    options: ['N₂.', 'CO₂.', 'H₂.', 'SO₂.'],
    answer: 3,
    explanation: 'SO₂ có tính khử: SO₂ + Br₂ + 2H₂O → H₂SO₄ + 2HBr làm mất màu nâu đỏ của nước bromine.'
  },
  {
    id: 'hh-mcq-32',
    number: 32,
    page: 3,
    topic: 'nitrogen-sulfur',
    image: './assets/hoahoc/fig/mcq-32-so2-dry.jpg',
    imageCaption: 'Hình vẽ bình làm khô khí SO₂ (Câu 32)',
    question: 'Sau khi điều chế, khí SO₂ lẫn hơi nước được dẫn qua bình làm khô chứa hạt chất rắn T rồi thu vào bình chứa. Chất T có thể là:',
    options: ['KOH.', 'NaOH.', 'CaO.', 'P₂O₅.'],
    answer: 3,
    explanation: 'Chất làm khô phải hút ẩm nhưng KHÔNG phản ứng với khí acidic SO₂. P₂O₅ là acidic oxide nên phù hợp; KOH, NaOH, CaO đều phản ứng với SO₂.'
  },
  {
    id: 'hh-mcq-33',
    number: 33,
    page: 3,
    topic: 'nitrogen-sulfur',
    question: 'Bước sơ cứu đầu tiên cần làm ngay khi một người bị bỏng sulfuric acid là:',
    options: [
      'Rửa với nước lạnh nhiều lần.',
      'Trung hòa acid bằng NaHCO₃.',
      'Băng bó tạm thời vết bỏng.',
      'Đưa đến cơ sở y tế gần nhất.'
    ],
    answer: 0,
    explanation: 'Cần nhanh chóng rửa vết bỏng dưới vòi nước lạnh nhiều lần để làm loãng và rửa trôi acid.'
  },
  {
    id: 'hh-mcq-34',
    number: 34,
    page: 3,
    topic: 'nitrogen-sulfur',
    question: 'Khi bị bỏng sulfuric acid đặc nên rửa vết bỏng bằng dung dịch nào sau đây là tốt nhất (sau khi rửa nước)?',
    options: ['Ca(OH)₂.', 'NaCl.', 'NaHCO₃.', 'NaOH.'],
    answer: 2,
    explanation: 'Dung dịch NaHCO₃ loãng có tính kiềm nhẹ giúp trung hòa lượng acid còn sót mà không gây bỏng kiềm như NaOH/Ca(OH)₂.'
  },
  {
    id: 'hh-mcq-35',
    number: 35,
    page: 3,
    topic: 'nitrogen-sulfur',
    question: 'Khi lần lượt tác dụng với mỗi chất dưới đây, trường hợp nào H₂SO₄ đặc và H₂SO₄ loãng hình thành sản phẩm giống nhau?',
    options: ['Mg.', 'Fe(OH)₂.', 'Fe₃O₄.', 'CaCO₃.'],
    answer: 3,
    explanation: 'Trong CaCO₃, Ca và C đều đã ở số oxi hóa cao nhất nên cả H₂SO₄ đặc và loãng đều cho phản ứng trao đổi tạo CaSO₄ + CO₂ + H₂O.'
  },
  {
    id: 'hh-mcq-36',
    number: 36,
    page: 3,
    topic: 'can-bang-hoa-hoc',
    question: 'Hai ống nghiệm, mỗi ống 20 mL dd X (Mg²⁺, NH₄⁺, SO₄²⁻, Cl⁻). Ống 1 + NaOH dư, đun nóng thu 0,116 g kết tủa và 49,58 mL khí (đkc). Ống 2 + BaCl₂ dư thu 0,233 g kết tủa. Nồng độ mol Cl⁻ trong X là:',
    options: ['0,002.', '0,01.', '0,1.', '0,02.'],
    answer: 2,
    explanation: 'Trong 20 mL: n(Mg²⁺) = n(Mg(OH)₂) = 0,116/58 = 0,002 mol; n(NH₄⁺) = n(NH₃) = 0,04958/24,79 = 0,002 mol; n(SO₄²⁻) = n(BaSO₄) = 0,233/233 = 0,001 mol. Bảo toàn điện tích: 2(0,002) + 0,002 = 2(0,001) + n(Cl⁻) ⇒ n(Cl⁻) = 0,004 mol ⇒ [Cl⁻] = 0,004 / 0,02 = 0,2 M. (Lưu ý: đề gốc ghi 0,1 M / 0,02 M do lỗi đánh máy hệ số).'
  },
  {
    id: 'hh-mcq-38',
    number: 38,
    page: 3,
    topic: 'dai-cuong-huu-co',
    question: 'Trong thành phần phân tử hợp chất hữu cơ phải luôn có nguyên tố:',
    options: [
      'carbon và hydrogen.',
      'carbon.',
      'carbon, hydrogen và oxygen.',
      'carbon và nitrogen.'
    ],
    answer: 1,
    explanation: 'Hợp chất hữu cơ là hợp chất của carbon (trừ CO, CO₂, muối carbonate, cyanide...).'
  },
  {
    id: 'hh-mcq-39',
    number: 39,
    page: 3,
    topic: 'dai-cuong-huu-co',
    question: 'Liên kết hóa học trong hợp chất hữu cơ thường là:',
    options: [
      'liên kết cộng hóa trị.',
      'liên kết kim loại.',
      'liên kết hydrogen.',
      'liên kết ion.'
    ],
    answer: 0,
    explanation: 'Liên kết hóa học trong phân tử hợp chất hữu cơ chủ yếu là liên kết cộng hóa trị.'
  },
  {
    id: 'hh-mcq-40',
    number: 40,
    page: 3,
    topic: 'dai-cuong-huu-co',
    question: 'Nhận định nào sau đây không đúng?',
    options: [
      'CH₄, CH₂=CH₂ và CH≡CH là những hydrocarbon.',
      'CH₃OH và HOCH₂–CH₂OH là những alcohol.',
      'CH₃COOH và CH₂(COOH)₂ là những carboxylic acid.',
      'CH₃CH=O và CH₃COCH₃ là những ketone.'
    ],
    answer: 3,
    explanation: 'CH₃CH=O (ethanal) là aldehyde, KHÔNG phải ketone (chỉ CH₃COCH₃ là ketone).'
  },
  {
    id: 'hh-mcq-41',
    number: 41,
    page: 4,
    topic: 'dai-cuong-huu-co',
    image: './assets/hoahoc/fig/mcq-41-lactic.jpg',
    imageCaption: 'Công thức cấu tạo Lactic acid (Câu 41)',
    question: 'Lactic acid có công thức cấu tạo CH₃–CH(OH)–COOH. Nhóm chức có trong phân tử lactic acid là:',
    options: [
      'carboxylic acid và aldehyde.',
      'aldehyde và alcohol.',
      'alcohol và carboxylic acid.',
      'ketone và carboxylic acid.'
    ],
    answer: 2,
    explanation: 'Phân tử chứa nhóm –OH (alcohol) và nhóm –COOH (carboxylic acid).'
  },
  {
    id: 'hh-mcq-42',
    number: 42,
    page: 4,
    topic: 'dai-cuong-huu-co',
    question: 'Phương pháp chưng cất lôi cuốn hơi nước dùng tách các chất nhiệt độ sôi cao và không tan trong nước. KHÔNG thực hiện được cho quá trình nào?',
    options: [
      'Tinh dầu bưởi.',
      'Cồn (ethanol).',
      'Tinh dầu sả chanh.',
      'Tinh dầu tràm.'
    ],
    answer: 1,
    explanation: 'Cồn (ethanol) tan vô hạn trong nước nên tách bằng chưng cất phân đoạn, không dùng lôi cuốn hơi nước.'
  },
  {
    id: 'hh-mcq-43',
    number: 43,
    page: 4,
    topic: 'dai-cuong-huu-co',
    question: 'Giã lá cây chàm, cho vào nước, lọc lấy dung dịch màu để nhuộm sợi, vải thuộc phương pháp tách biệt nào?',
    options: [
      'Phương pháp chưng cất.',
      'Phương pháp chiết.',
      'Phương pháp kết tinh.',
      'Sắc kí cột.'
    ],
    answer: 1,
    explanation: 'Dùng nước để hòa tan chất màu từ nguyên liệu rắn (lá cây chàm) là phương pháp chiết lỏng – rắn.'
  },
  {
    id: 'hh-mcq-44',
    number: 44,
    page: 4,
    topic: 'dai-cuong-huu-co',
    question: 'Tách chất màu thực phẩm thành những chất màu riêng thì dùng phương pháp nào sau đây?',
    options: [
      'Phương pháp kết tinh.',
      'Phương pháp chưng cất.',
      'Phương pháp sắc kí.',
      'Phương pháp chiết.'
    ],
    answer: 2,
    explanation: 'Sắc kí (sắc kí cột/bản mỏng) dùng để tách các chất có độ hấp phụ khác nhau như hỗn hợp chất màu.'
  },
  {
    id: 'hh-mcq-45',
    number: 45,
    page: 4,
    topic: 'dai-cuong-huu-co',
    question: 'Nước mía ép chứa chất tan chủ yếu là đường saccharose. Cần dùng phương pháp nào để thu được đường kính từ nước mía?',
    options: [
      'Phương pháp kết tinh.',
      'Phương pháp chưng cất.',
      'Phương pháp sắc kí.',
      'Phương pháp chiết.'
    ],
    answer: 0,
    explanation: 'Cô cạn rồi làm nguội dung dịch đường bão hòa để đường tách ra dạng tinh thể là phương pháp kết tinh.'
  },
  {
    id: 'hh-mcq-46',
    number: 46,
    page: 4,
    topic: 'dai-cuong-huu-co',
    image: './assets/hoahoc/fig/mcq-46-ms-benzene.jpg',
    imageCaption: 'Phổ khối lượng (MS) của benzene (Câu 46)',
    question: 'Trên phổ khối lượng (MS) của benzene, peak ion phân tử [M⁺] có giá trị m/z lớn nhất (cường độ 100%) ở 78. Phân tử khối của benzene bằng:',
    options: ['76.', '77.', '78.', '79.'],
    answer: 2,
    explanation: 'Benzene (C₆H₆) có peak [M⁺] tại m/z = 78 nên M = 78.'
  },
  {
    id: 'hh-mcq-47',
    number: 47,
    page: 4,
    topic: 'dai-cuong-huu-co',
    question: 'Propene có công thức đơn giản nhất là CH₂ và phân tử khối là 42. Công thức phân tử của propene là:',
    options: ['C₃H₄.', 'C₄H₈.', 'C₃H₆.', 'C₂H₄.'],
    answer: 2,
    explanation: '(CH₂)n có M = 14n = 42 ⇒ n = 3 ⇒ CTPT là C₃H₆.'
  },
  {
    id: 'hh-mcq-48',
    number: 48,
    page: 4,
    topic: 'dai-cuong-huu-co',
    question: 'Hợp chất hữu cơ X có 82,76% khối lượng là carbon, còn lại là hydrogen. Công thức đơn giản nhất của X là:',
    options: ['CH₃.', 'CH₂.', 'C₂H₅.', 'C₅H₂.'],
    answer: 2,
    explanation: '%H = 17,24%. Tỉ lệ mol C : H = (82,76/12) : (17,24/1) = 6,897 : 17,24 ≈ 1 : 2,5 = 2 : 5 ⇒ CTĐGN là C₂H₅.'
  },
  {
    id: 'hh-mcq-49',
    number: 49,
    page: 4,
    topic: 'dai-cuong-huu-co',
    question: 'Cặp chất nào sau đây là đồng phân của nhau?',
    options: [
      'CH₃COOH, HCOOCH₃.',
      'CH₃COOH, HCOOH.',
      'CH₃OH, C₂H₅OH.',
      'C₂H₅OH, CH₃OCH₂CH₃.'
    ],
    answer: 0,
    explanation: 'CH₃COOH và HCOOCH₃ cùng có CTPT C₂H₄O₂ nhưng khác công thức cấu tạo nên là đồng phân.'
  },
  {
    id: 'hh-mcq-50',
    number: 50,
    page: 4,
    topic: 'dai-cuong-huu-co',
    question: 'Cặp chất nào dưới đây là đồng đẳng của nhau?',
    options: [
      'CH₃OH và CH₃CH₂CH₂OH.',
      'CH₃CH₂OH và HOCH₂CH₂OH.',
      'CH₃CH₂CHO và CH₃COCH₂CH₃.',
      'CH₃COOH và CH₃COOCH₃.'
    ],
    answer: 0,
    explanation: 'CH₃OH và CH₃CH₂CH₂OH cùng thuộc dãy đồng đẳng alcohol no, đơn chức, mạch hở (hơn kém nhau 2 nhóm –CH₂–).'
  },
  {
    id: 'hh-mcq-51',
    number: 51,
    page: 5,
    topic: 'nitrogen-sulfur',
    image: './assets/hoahoc/fig/mcq-51-so2-flask.jpg',
    imageCaption: 'Sơ đồ thu khí SO₂ đậy bông tẩm dung dịch E (Câu 51)',
    question: 'Một bạn học sinh thu khí SO₂ vào bình tam giác và đậy miệng bình bằng bông tẩm dung dịch E để giữ không cho khí SO₂ bay ra. Dung dịch E hiệu quả nhất là:',
    options: ['Giấm ăn.', 'Muối ăn.', 'Nước vôi.', 'Nước máy.'],
    answer: 2,
    explanation: 'SO₂ là acidic oxide nên được hấp thụ hiệu quả bởi dung dịch base như nước vôi Ca(OH)₂.'
  },
  {
    id: 'hh-mcq-52',
    number: 52,
    page: 5,
    topic: 'nitrogen-sulfur',
    question: 'Một loại quặng pyrite chứa 96% FeS₂. Để sản xuất 100 tấn dung dịch H₂SO₄ 98% với hiệu suất cả quá trình 90%, khối lượng quặng pyrite cần dùng (m) là:',
    options: ['69,44.', '68,44.', '70,44.', '67,44.'],
    answer: 0,
    explanation: 'n(H₂SO₄) = (100 × 0,98) / 98 = 1 tấn-mol. Bảo toàn S: FeS₂ → 2H₂SO₄ ⇒ n(FeS₂) lí thuyết = 0,5 tấn-mol. m(quặng) = (0,5 × 120) / (0,90 × 0,96) = 60 / 0,864 ≈ 69,44 tấn.'
  }
];
