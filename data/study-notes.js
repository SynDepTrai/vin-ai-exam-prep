window.EXAM_DATA = window.EXAM_DATA || {};

window.EXAM_DATA.MODULES = [
  {
    id: 'A',
    code: 'Module A',
    title: 'Toán học & Tư duy Định lượng',
    shortTitle: 'Toán & Định lượng',
    examMinutes: 20,
    summary: 'Đại số tuyến tính (ma trận, định thức, hạng, trị riêng, SVD, chuẩn vector), giải tích cao cấp (đạo hàm riêng, Chain Rule, tích phân PDF, Hessian, tối ưu lồi) và xác suất thống kê.'
  },
  {
    id: 'B',
    code: 'Module B',
    title: 'Xử lý dữ liệu & Kỹ thuật hệ thống AI',
    shortTitle: 'Dữ liệu & Hệ thống AI',
    examMinutes: 20,
    summary: 'NumPy đi từng bước từ số 0 (tạo mảng → cắt lát → reshape → axis/broadcasting), Pandas, Scikit-Learn Pipeline chống Data Leakage, SMOTE, TF-IDF và kỹ thuật vận hành hệ thống AI.'
  },
  {
    id: 'C',
    code: 'Module C',
    title: 'Kiến thức AI & Tư duy sản phẩm AI',
    shortTitle: 'AI & Sản phẩm AI',
    examMinutes: 25,
    summary: 'Machine Learning cơ bản (Linear/Logistic, KNN, K-Means, Cây quyết định, Random Forest, SVM, Naive Bayes), Deep Learning, LLM/RAG và khung 5 bước tư duy sản phẩm AI.'
  },
  {
    id: 'D',
    code: 'Module D',
    title: 'Tư duy Logic, Đạo đức & Bảo mật AI',
    shortTitle: 'Logic, Đạo đức & Bảo mật',
    examMinutes: 15,
    summary: 'Tư duy phản biện dữ liệu (Nghịch lý Simpson, Tương quan vs Nhân quả, Thiên vị sống sót), Đạo đức AI (Bias, Proxy, Explainability, HITL) và Bảo mật LLM (Prompt Injection, PII, Verifier).'
  }
];

window.EXAM_DATA.SPRINT_PLAN = [
  {
    day: 'Ngày 1 (Thứ 3, 22/12)',
    focus: 'Module A — Toán & Tư duy Định lượng',
    tasks: [
      { id: 'd1-t1', text: 'Đọc bảng mẹo tính nhẩm không cần máy tính + học xong Phần 1–4 Ôn trọng tâm Module A (làm hết các câu Thử nhanh)' },
      { id: 'd1-t2', text: 'Xem các video ngắn còn hổng ở Module A (Ma trận, Định thức, Nghịch đảo, Trị riêng, Bayes)' },
      { id: 'd1-t3', text: 'Luyện bộ 86 câu Module A (30 Ma trận + 23 Xác suất + 28 Đạo hàm & Tích phân) và dùng Lab Ma trận 2×2' }
    ]
  },
  {
    day: 'Ngày 2 (Thứ 4, 23/12)',
    focus: 'Module B — NumPy từ số 0, Pandas & Tiền xử lý AI',
    tasks: [
      { id: 'd2-t1', text: 'Học lần lượt NumPy Phần 1 → 2 → 3 → 4 trong Ôn trọng tâm (và xem đúng thứ tự Video Bước 1 → 4 trước khi xem Bước 5 Bài tập)' },
      { id: 'd2-t2', text: 'Học tiếp Pandas cơ bản (Phần 5) và Scikit-Learn Pipeline chống Data Leakage (Phần 6)' },
      { id: 'd2-t3', text: 'Luyện bộ 45 câu Module B (16 câu NumPy, 24 câu Trace Code Python/Pandas/Sklearn, Data Leakage & hệ thống AI) đạt trên 85%' }
    ]
  },
  {
    day: 'Ngày 3 (Thứ 5, 24/12)',
    focus: 'Module C (Phần 1) — Thuật toán ML cơ bản & Đánh giá',
    tasks: [
      { id: 'd3-t1', text: 'Học Phần 1–3 Ôn trọng tâm Module C (Linear/Logistic, KNN, K-Means, Cây quyết định, Random Forest, SVM, Naive Bayes, Overfitting)' },
      { id: 'd3-t2', text: 'Xem các video ngắn (13–26 phút) về thuật toán bạn chưa vững rồi luyện bộ 27 câu Thuật toán ML cơ bản' },
      { id: 'd3-t3', text: 'Học tiếp Phần 4 (RAG/LLM/LoRA) và lật hết flashcard Module C' }
    ]
  },
  {
    day: 'Ngày 4 (Thứ 6, 25/12)',
    focus: 'Module C (Tư duy sản phẩm AI) + Module D (Logic, Đạo đức & Bảo mật)',
    tasks: [
      { id: 'd4-t1', text: 'Thuộc khung 5 bước Tư duy sản phẩm AI và bấm giờ 7 phút viết ít nhất 3 bài tình huống trong 10 đề Tự luận AI' },
      { id: 'd4-t2', text: 'Ôn Tư duy Logic dữ liệu AI (Nghịch lý Simpson, Nhân quả, Thiên vị sống sót), AI Ethics, Prompt Injection và luyện 30 câu Module D' },
      { id: 'd4-t3', text: 'Lọc lại toàn bộ câu từng làm sai trên web và làm lại cho sạch lỗi' }
    ]
  },
  {
    day: 'Ngày 5 (Thứ 7, 26/12) & Sáng 27/12',
    focus: 'Thi thử 90 phút & Chốt bài trước hạn 12h00',
    tasks: [
      { id: 'd5-t1', text: 'Chạy ít nhất 1 đề Thi thử 90 phút (40 câu đúng ma trận đề thật + 2 tình huống) đúng thời gian thật' },
      { id: 'd5-t2', text: 'Chỉ ôn vá đúng module có điểm thấp nhất sau bài thi thử, kiểm tra mạng/trình duyệt và ngủ sớm trước 23h' },
      { id: 'd5-t3', text: 'Sáng 27/12 (8h30–10h00): Vào thi chính thức sớm hơn hạn chót 12h00 ít nhất 2 tiếng' }
    ]
  }
];

window.EXAM_DATA.STUDY_NOTES = {
  A: [
    {
      step: 'Mẹo thi',
      title: '5 mẹo tính nhẩm nhanh KHÔNG CẦN máy tính cầm tay (Toán cấp 3 – Năm nhất)',
      intro: 'Đi thi không được dùng máy tính cầm tay nên nắm 5 mẹo rút gọn này giúp bạn làm gọn mọi câu Toán AI trong 15–30 giây.',
      points: [
        '**Mẹo Bayes 10 giây (quy về 1.000 mẫu):** Gặp đề tỷ lệ bệnh 10%, xét nghiệm đúng 90%, báo nhầm 10% → đừng nhân số thập phân `0.9 × 0.1`! Hãy giả sử có **1.000 người**: 100 người bệnh → 90 ca đúng; 900 người khỏe → 90 ca nhầm → xác suất bệnh thật = `90 / (90 + 90) = 50%`.',
        '**Mẹo Trị riêng 2×2 bằng Hệ thức Vi-ét (Toán lớp 9):** Ma trận `[[a, b], [c, d]]` có hai trị riêng `λ₁, λ₂` luôn thỏa: `λ₁ + λ₂ = a + d` (tổng đường chéo chính) và `λ₁ · λ₂ = ad - bc` (định thức). Thử nhanh 4 đáp án xem cặp nào khớp tổng và tích!',
        '**Mẹo Logarit & Mũ lớp 12:** Thuộc lòng `log₂(1) = 0`, `log₂(1/2) = -1`, `log₂(1/4) = -2`, `log₂(1/8) = -3`, `e⁰ = 1`, `e^(ln a) = a`, `ln(1) = 0`.',
        '**Mẹo Py-ta-go cho Chuẩn L2 / Khoảng cách:** Nhớ `√(3² + 4²) = 5`, `√(6² + 8²) = 10`, `√(1² + 2² + 2²) = √9 = 3`. Khi so sánh điểm nào gần hơn (KNN/K-Means), chỉ cần so sánh **bình phương khoảng cách** `dx² + dy²` — KHÔNG cần khai căn!',
        '**Mẹo Định thức 3×3:** Ma trận tam giác (mọi số dưới hoặc trên đường chéo chính bằng 0) có định thức đúng bằng tích đường chéo chính. Nếu có 2 hàng/cột tỷ lệ nhau thì `det = 0` ngay lập tức.'
      ]
    },
    {
      step: 'Phần 1',
      title: 'Phép nhân ma trận, Định thức & Nghịch đảo 2×2',
      intro: 'Trong AI, dữ liệu là một bảng số (ma trận) và mô hình là các bảng trọng số nhân với nhau. Nhân ma trận luôn theo quy tắc: lấy **Hàng** bên trái nhân từng cặp với **Cột** bên phải rồi cộng lại.',
      videoId: 'uLVYqucHrrc',
      points: [
        'Điều kiện nhân được: `(m × k)` nhân `(k × n)` ra `(m × n)` (hai số ở giữa phải bằng nhau). Không giao hoán (`AB ≠ BA`); khi chuyển vị hoặc nghịch đảo tích phải **đảo thứ tự**: `(AB)ᵀ = Bᵀ Aᵀ`, `(AB)⁻¹ = B⁻¹ A⁻¹`.',
        'Định thức cấp 2: `det([[a, b], [c, d]]) = a·d - b·c`. Ma trận có nghịch đảo khi và chỉ khi `det ≠ 0` (nếu `det = 0` gọi là suy biến, có hàng/cột lặp tỷ lệ nhau).',
        'Nghịch đảo cấp 2: đổi chỗ `a` và `d`, đổi dấu `b` và `c`, rồi chia cho `det`: `A⁻¹ = (1/det) · [[d, -b], [-c, a]]`.'
      ],
      example: {
        label: 'Ví dụ chạy tay từng bước: Nhân ma trận & tìm nghịch đảo',
        code: 'A = [[1, 2],    B = [[2, 0],\n     [3, 4]]         [1, 3]]\n→ Hàng 1 × Cột 1 = 1×2 + 2×1 = 4\n→ Hàng 1 × Cột 2 = 1×0 + 2×3 = 6\n→ Hàng 2 × Cột 1 = 3×2 + 4×1 = 10\n→ Hàng 2 × Cột 2 = 3×0 + 4×3 = 12\nKết quả A × B = [[4, 6], [10, 12]]',
        walk: 'Kiểm tra nhanh `det(A) = 1×4 - 2×3 = -2 ≠ 0` → A khả nghịch; `A⁻¹ = (1/-2) · [[4, -2], [-3, 1]] = [[-2, 1], [1.5, -0.5]]`.'
      },
      check: {
        question: 'Thử nhanh trước khi sang Phần 2: Cho ma trận `M = [[2, 3], [4, k]]`. Với giá trị `k` nào thì `det(M) = 0` (không có nghịch đảo)?',
        options: ['k = 5', 'k = 6', 'k = 8', 'k = 3'],
        answer: 1,
        feedback: 'Đúng rồi! `det(M) = 2·k - 3·4 = 2k - 12 = 0` → `k = 6` (lúc đó hàng 2 đúng gấp đôi hàng 1).'
      }
    },
    {
      step: 'Phần 2',
      title: 'Hạng ma trận, Trị riêng (Eigenvalues), Chuẩn vector & PCA/SVD',
      intro: 'Hạng (`rank`) là số hàng "thật sự mới" (không thể ghép từ các hàng khác). Trị riêng `λ` là hệ số phóng to/thu nhỏ dọc theo hướng đặc biệt `v` (`Av = λv`) — đây là gốc rễ của thuật toán giảm chiều PCA.',
      videoId: 'U5upyZVGwiM',
      points: [
        '**Tìm nhanh Trị riêng 2×2:** Dùng hệ thức Vi-ét: `λ₁ + λ₂ = trace(A)` (tổng đường chéo chính) và `λ₁ · λ₂ = det(A)`.',
        '**Chuẩn vector (Norms):** `L1 = ∑|xᵢ|` (dùng cho Lasso), `L2 = √(∑xᵢ²)` (độ dài Euclid, dùng cho Ridge), `L∞ = max|xᵢ|`. Hai vector vuông góc (trực giao) khi tích vô hướng `u · v = 0`.',
        '**PCA vs LDA vs SVD:** PCA không cần nhãn, tìm trục giữ phương sai lớn nhất (bắt buộc chuẩn hóa dữ liệu trước!). LDA có dùng nhãn để tách lớp. SVD tách được MỌI ma trận `m×n` thành `U · Σ · Vᵀ` (số giá trị dương trên `Σ` đúng bằng `rank`).'
      ],
      example: {
        label: 'Ví dụ nhẩm tay Trị riêng trong 5 giây bằng Vi-ét',
        code: 'Cho A = [[4, 1],\n         [2, 3]]\nBước 1: Tổng đường chéo chính trace(A) = 4 + 3 = 7\nBước 2: Định thức det(A) = 4×3 - 1×2 = 10\nBước 3: Tìm 2 số có Tổng = 7, Tích = 10 → λ₁ = 5, λ₂ = 2!',
        walk: 'Không cần giải phương trình rườm rà `det(A - λI) = 0`, chỉ cần nhẩm 2 số có tổng 7 và tích 10 như Toán lớp 9!'
      },
      check: {
        question: 'Thử nhanh: Vector `x = (3, -4)` có chuẩn L1 (tổng trị tuyệt đối) và chuẩn L2 (độ dài Euclid) lần lượt là:',
        options: ['L1 = -1, L2 = 5', 'L1 = 7, L2 = 5', 'L1 = 7, L2 = 25', 'L1 = 5, L2 = 7'],
        answer: 1,
        feedback: 'Chính xác! `L1 = |3| + |-4| = 7`, còn `L2 = √(3² + (-4)²) = √25 = 5` (bộ ba Py-ta-go 3-4-5).'
      }
    },
    {
      step: 'Phần 3',
      title: 'Xác suất điều kiện, Định lý Bayes, Phân phối Nhị thức & Entropy',
      intro: 'Xác suất điều kiện `P(A|B)` nghĩa là: *"Thu hẹp không gian mẫu chỉ còn những trường hợp xảy ra B, rồi đếm xem trong đó có bao nhiêu phần thỏa A"*.',
      videoId: 'BGrx2DXI3kw',
      points: [
        '**Độc lập vs Xung khắc:** Độc lập: `P(A ∩ B) = P(A)·P(B)` (cái này xảy ra không ảnh hưởng cái kia). Xung khắc: `P(A ∩ B) = 0` (không thể cùng xảy ra).',
        '**Định lý Bayes & Bẫy tỷ lệ nền:** Khi bệnh rất hiếm (VD 1% dân số), số người khỏe đông gấp 99 lần người bệnh nên dù máy báo nhầm chỉ 10%, số ca báo nhầm vẫn đông áp đảo số ca bệnh thật.',
        '**Phân phối Nhị thức `Bin(n, p)`:** Lặp `n` lần độc lập với xác suất thành công `p` → Kỳ vọng `E[X] = n·p`, Phương sai `Var(X) = n·p·(1-p)`, Độ lệch chuẩn `σ = √Var`.',
        '**Entropy (độ lẫn lộn):** `H = -∑ pᵢ log₂(pᵢ)`. Khi 2 lớp 50/50 thì `H = 1.0 bit` (lẫn lộn nhất); khi 100% một lớp thì `H = 0`.'
      ],
      example: {
        label: 'Ví dụ chạy tay Bayes không dùng máy tính',
        code: 'Tỷ lệ hàng lỗi = 10%. Máy phát hiện đúng 90% hàng lỗi, báo nhầm 10% hàng đạt.\nGiả sử có 1.000 sản phẩm:\n  • 100 chiếc lỗi  → máy bắt đúng 90% = 90 chiếc\n  • 900 chiếc đạt  → máy báo nhầm 10% = 90 chiếc\nTổng số bị máy báo lỗi = 90 + 90 = 180 chiếc.\n→ Xác suất lỗi thật khi máy báo = 90 / 180 = 50%!',
        walk: 'Quy về 1.000 mẫu biến phép chia số thập phân khó thành phép chia số nguyên `90/180 = 1/2` cực dễ!'
      },
      check: {
        question: 'Thử nhanh: Một mô hình có độ chính xác `p = 0.9` chạy trên `n = 100` mẫu độc lập. Kỳ vọng số mẫu đúng `E[X]` và độ lệch chuẩn `σ = √(n·p·(1-p))` là:',
        options: ['E = 90, σ = 9', 'E = 90, σ = 3', 'E = 90, σ = 10', 'E = 10, σ = 3'],
        answer: 1,
        feedback: 'Chuẩn! `E = 100 × 0.9 = 90`, `Var = 100 × 0.9 × 0.1 = 9` → `σ = √9 = 3`.'
      }
    },
    {
      step: 'Phần 4',
      title: 'Đạo hàm lớp 11–12 → Đạo hàm riêng, Chain Rule & Gradient Descent cho AI',
      intro: 'Huấn luyện AI thực chất là **tìm đáy cực tiểu của hàm sai số (Loss)** bằng đạo hàm Toán lớp 11–12: đạo hàm dương thì lùi lại, đạo hàm âm thì tiến lên!',
      videoId: '_asFoYTDQPs',
      points: [
        '**Bảng đạo hàm bắt buộc thuộc (tính tay không cần máy):** `(xⁿ)\' = n·xⁿ⁻¹`; `(eˣ)\' = eˣ`; `(ln x)\' = 1/x`; `(u·v)\' = u\'v + uv\'`; hàm hợp **`f(g(x))\' = f\'(g(x)) · g\'(x)`** (Chain Rule — hay quên nhân `g\'(x)` nhất!).',
        '**Đạo hàm riêng (`∂f/∂x`, `∂f/∂y`) & Gradient `∇f`:** Khi lấy đạo hàm theo `x`, cứ coi mọi biến `y` như **số cố định (hằng số)** rồi đạo hàm như lớp 11 bình thường! Gradient Descent cập nhật: `w_mới = w_cũ - η · f\'(w_cũ)`.',
        '**Đạo hàm các hàm kích hoạt AI:** Sigmoid `σ\'(z) = σ(z)(1 - σ(z))` (lớn nhất `0.25` tại `z = 0`); ReLU bằng `1` khi `z > 0`, `0` khi `z < 0`; LeakyReLU có độ dốc nhỏ `0.1` ở nhánh âm để tránh chết nơ-ron.',
        '**Xét cực trị bằng Hessian (giống xét dấu `f\'\'(x)` lớp 12):** Tại điểm dừng `∇f = 0`, mọi trị riêng Hessian dương → cực tiểu; đều âm → cực đại; **có cả dương lẫn âm → điểm yên ngựa (Saddle Point)**.'
      ],
      example: {
        label: 'Ví dụ chạy tay: Đạo hàm hàm hợp & Đạo hàm riêng',
        code: '1) f(x) = (2x - 1)³  →  f\'(x) = 3(2x - 1)² · 2 = 6(2x - 1)²\n   Tại x = 1: f\'(1) = 6 × 1² = 6\n\n2) f(x, y) = x²y + 3y² - 2x\n   • Theo x (coi y là hằng): ∂f/∂x = 2xy - 2\n   • Theo y (coi x là hằng): ∂f/∂y = x² + 6y\n   Tại (2, 1): ∇f(2, 1) = (2, 10)',
        walk: 'Chỉ cần nhớ đúng 2 việc: gặp hàm hợp luôn nhân thêm `u\'`, gặp hàm nhiều biến thì khóa các biến còn lại thành số cố định!'
      },
      check: {
        question: 'Thử nhanh trước khi sang Phần 5 (Tích phân): Cho hàm lỗi `L(w) = 3w² - 12w + 7`. Giá trị `w*` làm `L(w)` đạt nhỏ nhất là:',
        options: ['w* = 4', 'w* = 2', 'w* = -2', 'w* = 3'],
        answer: 1,
        feedback: 'Đúng rồi! `L\'(w) = 6w - 12 = 0 → w* = 2` (vì `L\'\'(w) = 6 > 0` nên chắc chắn là cực tiểu).'
      }
    },
    {
      step: 'Phần 5',
      title: 'Tích phân lớp 12 → Đổi biến, Diện tích (ROC-AUC) & Hàm mật độ xác suất (PDF)',
      intro: 'Tích phân `∫ₐᵇ f(x) dx` chính là **diện tích nằm dưới đồ thị `f(x)` từ `a` đến `b`**. Trong AI, tích phân xuất hiện ở đúng 3 chỗ: tính xác suất biến liên tục (`PDF`), tính kỳ vọng `E[X]`, và tính diện tích `ROC-AUC`!',
      videoId: 'Obtqu52y7yE',
      points: [
        '**Bảng nguyên hàm cơ bản (Toán 12):** `∫ xⁿ dx = xⁿ⁺¹/(n+1)` (`n ≠ -1`); `∫ (1/x) dx = ln|x|`; `∫ eˣ dx = eˣ`. Khi tính `∫ₐᵇ f(x) dx = F(b) - F(a)` (cận trên trừ cận dưới).',
        '**Đổi biến số & Định lý cơ bản:** Gặp `∫ g\'(x)·f(g(x)) dx` → đặt `u = g(x)`, nhớ **đổi luôn cả 2 cận** theo `u` để khỏi thay ngược lại `x`! Ngoài ra, đạo hàm của tích phân cận trên `x`: `(∫₀ˣ f(t) dt)\' = f(x)`.',
        '**Ứng dụng Xác suất liên tục (PDF):** Hàm `f(x) ≥ 0` hợp lệ khi **`∫ f(x) dx = 1`**; xác suất `P(a ≤ X ≤ b) = ∫ₐᵇ f(x) dx`; kỳ vọng **`E[X] = ∫ x·f(x) dx`**. Với đường gấp khúc ROC, tính `ROC-AUC` bằng cộng diện tích tam giác / hình thang!'
      ],
      example: {
        label: 'Ví dụ chạy tay: Tích phân đổi biến & Tìm hằng số hàm mật độ PDF',
        code: '1) Đổi biến: I = ∫₀¹ 3x²(x³ + 1) dx\n   Đặt u = x³ + 1 → du = 3x² dx; x=0 ⇒ u=1, x=1 ⇒ u=2\n   → I = ∫₁² u du = [u²/2]₁² = (4 - 1)/2 = 1.5\n\n2) PDF: f(x) = c·x² trên [0, 2] có tổng xác suất = 1\n   → ∫₀² c·x² dx = c·[x³/3]₀² = 8c/3 = 1  ⇒  c = 3/8',
        walk: 'Mọi câu tích phân thi tay đều có cận đẹp (`0`, `1`, `2`, `ln 5`, `e²`) để nhẩm gọn trong 20 giây!'
      },
      check: {
        question: 'Thử nhanh: Giá trị của tích phân `∫₀^(ln 5) eˣ dx` bằng bao nhiêu?',
        options: ['5', '4', 'ln 5', '6'],
        answer: 1,
        feedback: 'Chính xác! `[eˣ]₀^(ln 5) = e^(ln 5) - e⁰ = 5 - 1 = 4`. Giờ bạn đã sẵn sàng luyện bộ 28 câu Đạo hàm & Tích phân!'
      }
    }
  ],
  B: [
    {
      step: 'NumPy · Phần 1',
      title: 'Làm quen mảng NumPy 1D/2D, kích thước `shape` & tại sao nhanh hơn List',
      intro: 'Hãy tưởng tượng mảng NumPy 1 chiều giống **1 hàng số**, còn mảng 2 chiều giống **1 bảng Excel** có số hàng và số cột cố định. Trước khi cắt mảng hay làm bài tập, bạn chỉ cần hiểu thật chắc `shape`!',
      videoId: 'P0ope9UjdfM',
      points: [
        '**Kích thước `shape`:** Luôn đọc theo thứ tự **`(số hàng, số cột)`**. VD bảng có 2 hàng, 3 cột thì `a.shape == (2, 3)`. Mảng 1 chiều có 4 số thì `shape == (4,)`.',
        '**Phép toán theo từng ô:** Khi viết `a + 10` hay `a * 2`, NumPy tự cộng/nhân thẳng vào **mọi phần tử** mà không cần viết vòng lặp `for`.',
        '**Tại sao nhanh hơn List Python gấp trăm lần (Vectorization):** Mảng NumPy lưu các số cùng kiểu nằm liền kề nhau trong bộ nhớ C và tính song song ở mức phần cứng (BLAS/SIMD), không phải kiểm tra kiểu dữ liệu từng phần tử như List.'
      ],
      example: {
        label: 'Ví dụ chạy tay: Đọc `shape` và nhân số thường',
        code: 'import numpy as np\na = np.array([[1, 2, 3],   # Hàng 0\n              [4, 5, 6]])  # Hàng 1\nprint(a.shape)   # → (2, 3)  (2 hàng, 3 cột)\nprint(a * 10)    # → [[10, 20, 30], [40, 50, 60]]',
        walk: 'Đếm số cặp ngoặc vuông bên trong = 2 hàng; đếm số phần tử trong mỗi hàng = 3 cột → `shape = (2, 3)`.'
      },
      check: {
        question: 'Thử nhanh trước khi sang Phần 2: Mảng `m = np.array([[1, 2], [3, 4], [5, 6]])` có `m.shape` là bao nhiêu?',
        options: ['(2, 3)', '(3, 2)', '(6,)', '(3, 3)'],
        answer: 1,
        feedback: 'Đúng rồi! `m` có 3 hàng và mỗi hàng có 2 cột nên `m.shape = (3, 2)`. Giờ bạn đã sẵn sàng học cắt mảng ở Phần 2!'
      }
    },
    {
      step: 'NumPy · Phần 2',
      title: 'Lấy phần tử, Cắt mảng (`Slicing`) & Lọc điều kiện (`Boolean Mask`)',
      intro: 'Đây là phần hay nhầm nhất với người mới! Chỉ cần nhớ **2 quy tắc vàng**: (1) Python/NumPy luôn đếm chỉ số bắt đầu từ **`0`**; (2) Cắt `start:end` lấy từ `start` đến **TRƯỚC `end`** (không lấy `end`).',
      videoId: '_zJoV5NGXW4',
      points: [
        '**Cắt mảng 2 chiều `a[hàng, cột]`:** Dấu phẩy tách rõ phần **hàng** bên trái và phần **cột** bên phải. VD `a[1:, :2]` nghĩa là: *"Lấy từ hàng 1 trở đi, và lấy các cột trước cột 2 (cột 0, cột 1)"*.',
        '**Lọc theo điều kiện (Boolean Masking):** Viết `x[x < 0] = 0` nghĩa là *"Tìm mọi ô nhỏ hơn 0 trong `x` rồi gán thẳng thành 0"* — đây chính là cách viết hàm kích hoạt **ReLU** trong AI chỉ bằng 1 dòng!',
        '**Bẫy kinh điển View vs Copy:** Cắt lát `b = a[1:3]` trong NumPy **KHÔNG tạo bản sao mới** mà trỏ chung vùng nhớ với `a`. Sửa `b[0] = 99` sẽ làm thay đổi cả `a`! Muốn an toàn phải viết `b = a[1:3].copy()`.'
      ],
      example: {
        label: 'Ví dụ chạy tay từng bước: Cắt mảng `a[1:, :2]` và lọc âm',
        code: 'a = np.array([[10, 20, 30],   # hàng 0\n              [40, 50, 60],   # hàng 1\n              [70, 80, 90]])  # hàng 2\n# a[1:, :2] → giữ hàng 1, 2 và cột 0, 1:\n# → [[40, 50],\n#    [70, 80]]  có shape (2, 2)\n\nx = np.array([-2, 3, -5, 4])\nx[x < 0] = 0   # → [0, 3, 0, 4]',
        walk: 'Mẹo đọc `a[1:, :2]`: Bỏ hàng 0 (vì bắt đầu từ `1:`), bỏ cột 2 (vì dừng trước `:2`) → còn đúng góc dưới-trái `[[40, 50], [70, 80]]`!'
      },
      check: {
        question: 'Thử nhanh trước khi sang Phần 3: Cho `a = np.array([10, 20, 30, 40])`. Nếu chạy `b = a[1:3]; b[0] = 99` thì `a` trở thành:',
        options: ['[10, 20, 30, 40]', '[10, 99, 30, 40]', '[99, 20, 30, 40]', '[10, 99, 99, 40]'],
        answer: 1,
        feedback: 'Quá chuẩn! `a[1:3]` lấy chỉ số 1 và 2 (`[20, 30]`) và trỏ chung bộ nhớ với `a`, nên `b[0] = 99` sửa thẳng `a[1]` thành `99`!'
      }
    },
    {
      step: 'NumPy · Phần 3',
      title: 'Đổi dáng mảng (`reshape`), Chuyển vị (`transpose`) & Ghép mảng (`vstack/hstack`)',
      intro: 'Khi đưa ảnh hoặc bảng dữ liệu vào mô hình AI, ta liên tục phải duỗi phẳng ảnh, xoay chiều hoặc ghép hai bảng lại. Chỉ cần nhớ: **tổng số phần tử trước và sau `reshape` phải bằng nhau**!',
      videoId: 'Wydqj329OqE',
      points: [
        '**`reshape` và mẹo số `-1`:** Một mảng 6 số `(2, 3)` có thể đổi thành `(3, 2)` hay `(6,)`. Viết `-1` nghĩa là *"NumPy tự tính giùm chiều này"* — VD 16 ảnh cỡ 20×20 `(16, 20, 20)` duỗi phẳng bằng `X.reshape(16, -1)` tự ra `(16, 400)`.',
        '**Ghép mảng `vstack` vs `hstack`:** Nhớ bằng chữ cái đầu tiếng Anh: **`v` = vertical (xếp chồng dọc → tăng số hàng)**; **`h` = horizontal (ghép ngang cạnh nhau → tăng số cột)**.',
        '**`transpose` khác `reshape`:** Với ảnh `(16, 3, 32, 32)` muốn đưa 3 kênh màu ra cuối thành `(16, 32, 32, 3)`, PHẢI dùng `np.transpose(X, (0, 2, 3, 1))` (đổi trục). Dùng `reshape` sẽ làm trộn nát điểm ảnh!'
      ],
      example: {
        label: 'Ví dụ chạy tay: `reshape(-1)` và ghép `vstack / hstack`',
        code: 'a = np.ones((3, 2))   # 3 hàng, 2 cột\nb = np.zeros((3, 2))  # 3 hàng, 2 cột\nnp.vstack([a, b]).shape   # xếp chồng dọc  → (6, 2)\nnp.hstack([a, b]).shape   # ghép ngang     → (3, 4)\n\n# Duỗi 10 ảnh cỡ 8×8:\nimgs = np.zeros((10, 8, 8))\nimgs.reshape(10, -1).shape  # 8×8 = 64 → (10, 64)',
        walk: 'Xếp dọc (`vstack`) cộng dồn số hàng (`3+3=6`), giữ nguyên 2 cột. Ghép ngang (`hstack`) cộng dồn số cột (`2+2=4`), giữ nguyên 3 hàng!'
      },
      check: {
        question: 'Thử nhanh trước khi sang Phần 4: Cho `A` cỡ `(2, 4)` và `B` cỡ `(2, 4)`. Kích thước của `np.vstack([A, B])` và `np.hstack([A, B])` lần lượt là:',
        options: ['(4, 4) và (2, 8)', '(2, 8) và (4, 4)', '(4, 8) và (2, 4)', '(2, 4) và (4, 8)'],
        answer: 0,
        feedback: 'Chính xác! `vstack` chồng dọc → `2+2=4` hàng `(4, 4)`; `hstack` ghép ngang → `4+4=8` cột `(2, 8)`.'
      }
    },
    {
      step: 'NumPy · Phần 4',
      title: 'Trục `axis=0 / axis=1`, Nhân ma trận (`*` vs `@`) & Quy tắc `Broadcasting`',
      intro: 'Đây là 3 thứ **chắc chắn gặp trong đề thi AI**! Mẹo nhớ không bao giờ nhầm: `axis=0` đi **dọc xuống từng cột** (↓), `axis=1` đi **ngang qua từng hàng** (→).',
      videoId: 'Kwd7tzd7p3E',
      points: [
        '**`axis=0` vs `axis=1` & `argmax`:** Với bảng `a` cỡ `(2, 3)`: `a.sum(axis=0)` cộng dọc 3 cột → ra 3 số; `a.sum(axis=1)` cộng ngang 2 hàng → ra 2 số. `np.argmax(probs, axis=1)` tìm **vị trí cột có xác suất lớn nhất** của từng hàng (ra nhãn dự đoán của AI).',
        '**Phân biệt `*` và `@`:** `A * B` là nhân từng ô cùng vị trí (Hadamard); **`A @ B`** mới là **nhân ma trận** chuẩn Đại số tuyến tính!',
        '**Quy tắc Broadcasting (tự khớp chiều khi cộng/trừ):** Viết 2 `shape` thẳng hàng nhau từ **PHẢI sang TRÁI**. Mỗi cột hợp lệ nếu **2 số bằng nhau** HOẶC **có một số bằng 1**. Muốn trừ trung bình theo từng hàng của `X (10, 4)`, phải viết `X - X.mean(axis=1, keepdims=True)` để giữ shape `(10, 1)` (nếu thiếu `keepdims=True`, `(10,)` sẽ báo lỗi vì `4 ≠ 10`!).'
      ],
      example: {
        label: 'Ví dụ chạy tay: `axis`, `argmax` và kiểm tra Broadcasting trong 3 giây',
        code: 'a = np.array([[1, 2, 3],\n              [4, 5, 6]])\na.sum(axis=0)    # cộng dọc từng cột → [5, 7, 9]\na.sum(axis=1)    # cộng ngang từng hàng → [6, 15]\n\n# Kiểm tra Broadcasting (xếp thẳng từ PHẢI sang TRÁI):\n# (3, 4) và (   4) → 4==4 (HỢP LỆ!)\n# (3, 4) và (3, 1) → 4&1 (có số 1), 3==3 (HỢP LỆ!)\n# (3, 4) và (   3) → 4≠3 và không có số 1 → BÁO LỖI!',
        walk: 'Chỉ cần căn lề phải 2 cặp kích thước: chỗ nào khác nhau mà không có số 1 là báo lỗi ngay!'
      },
      check: {
        question: 'Thử nhanh: Cho `probs = np.array([[0.2, 0.7, 0.1], [0.8, 0.1, 0.1]])`. Lệnh `np.argmax(probs, axis=1)` trả về gì?',
        options: ['[0.7, 0.8]', '[1, 0]', '[0, 1]', '[1, 0, 0]'],
        answer: 1,
        feedback: 'Tuyệt vời! `argmax` trả về **CHỈ SỐ** (không phải giá trị): hàng 0 lớn nhất ở cột `1` (0.7), hàng 1 lớn nhất ở cột `0` (0.8) → `[1, 0]`. Bạn đã xong trọn bộ lý thuyết NumPy rồi, giờ xem Video Bước 5 Bài tập hoặc làm 16 câu NumPy sẽ thấy cực dễ!'
      }
    },
    {
      step: 'Pandas · Phần 5',
      title: 'Pandas cơ bản: Bảng `DataFrame`, `loc / iloc`, `NaN` & `groupby`',
      intro: 'Nếu NumPy là mảng chỉ chứa số thuần, thì **Pandas `DataFrame`** chính là bảng tính Excel trong Python: có tên cột, tên dòng, lọc điều kiện, ghép 2 bảng và tính thống kê theo nhóm.',
      videoId: 'ndHljCKZi-Y',
      points: [
        '**`loc` vs `iloc`:** `df.loc[1:3]` lấy theo **nhãn** và **lấy CẢ đầu lẫn cuối** (3 dòng: 1, 2, 3). `df.iloc[1:3]` lấy theo **vị trí** kiểu Python, **bỏ cuối** (2 dòng: vị trí 1, 2).',
        '**Xử lý ô trống `NaN`:** Trong máy tính `np.nan == np.nan` luôn ra `False`! Phải lọc bằng `df["age"].isna()`, điền bằng `fillna(median)` (ưu tiên trung vị khi có ngoại lai).',
        '**Ghép bảng, lọc trùng & `groupby`:** Giữ toàn bộ khách hàng kể cả người chưa mua dùng `pd.merge(khach, don, on="id", how="left")`. Giữ bản ghi mới nhất dùng `drop_duplicates(subset=["user_id"], keep="last")`. Dùng `.groupby(...).transform("mean")` để giữ nguyên số dòng gốc khi chia tỷ lệ.'
      ],
      example: {
        label: 'Ví dụ chạy tay Pandas: Lọc & tính trung bình theo nhóm',
        code: 'df = pd.DataFrame({"cls": ["A","A","B","B"], "val": [10, 20, 30, 50]})\n# Lọc dòng có val >= 20 → còn (A,20), (B,30), (B,50)\nres = df[df["val"] >= 20].groupby("cls")["val"].mean()\n# → nhóm A: 20.0, nhóm B: (30+50)/2 = 40.0',
        walk: 'Luôn đọc chuỗi lệnh Pandas từ TRÁI sang PHẢI: lọc bảng trước → gom nhóm theo cột `cls` → lấy trung bình cột `val`.'
      },
      check: {
        question: 'Thử nhanh: DataFrame `df` có 5 dòng với index `0, 1, 2, 3, 4`. Số dòng trả về của `df.loc[1:3]` và `df.iloc[1:3]` lần lượt là:',
        options: ['2 dòng và 2 dòng', '3 dòng và 2 dòng', '2 dòng và 3 dòng', '3 dòng và 3 dòng'],
        answer: 1,
        feedback: 'Chính xác! `loc` lấy cả hai đầu (`1, 2, 3` = 3 dòng); `iloc` bỏ đầu cuối (`1, 2` = 2 dòng).'
      }
    },
    {
      step: 'MLOps · Phần 6',
      title: 'Tiền xử lý ML, Chống rò rỉ dữ liệu (`Data Leakage`) & Hệ thống AI',
      intro: 'Một trong những lỗi nặng nhất làm mô hình AI "chấm điểm ảo cực cao khi thi thử nhưng ra đời thật chạy hỏng bét" là **rò rỉ tập test (`Data Leakage`)**.',
      videoId: 'tVMyB7rIP-k',
      points: [
        '**Quy tắc vàng chống Data Leakage:** Luôn chia `train_test_split` **TRƯỚC** (chuỗi thời gian dùng `TimeSeriesSplit`, dữ liệu lệch lớp dùng `StratifiedKFold`). Sau đó chỉ gọi `fit_transform(X_train)` rồi gọi **`transform(X_test)`** (TUYỆT ĐỐI không `fit` hay `fit_transform` trên `X_test` hay toàn bộ `X`!). Tốt nhất gói trong `sklearn.pipeline.Pipeline`.',
        '**Chuẩn hóa, Mã hóa & Mất cân bằng:** Dữ liệu có ngoại lai dùng `RobustScaler` (Median/IQR) thay vì `MinMaxScaler`. Cột chữ không có thứ tự (VD tên thành phố) dùng **One-Hot Encoding** cho KNN/tuyến tính. Kỹ thuật sinh mẫu **SMOTE** chỉ chạy trên tập `train` SAU khi tách `test`.',
        '**Văn bản & Hệ thống AI:** **TF-IDF** hạ điểm từ chung chung và nâng điểm từ khóa đặc trưng; LLM dùng tách mảnh từ **Subword (BPE)** tránh từ lạ. Khi vận hành hệ thống AI: **Idempotency** (chạy lại không trùng dữ liệu), **PySpark** tránh gọi `.collect()` làm tràn RAM Driver, **Exponential Backoff + Jitter** khi retry lỗi `429`, **Circuit Breaker** ngắt tạm khi API treo, **Docker** giữ đồng nhất môi trường và **Mock** cho Unit Test.'
      ],
      example: {
        label: 'So sánh code SAI (lỗi Leakage) và code ĐÚNG trong Scikit-Learn',
        code: '# SAI (rò rỉ tập test vào mean/std):\nX_s = scaler.fit_transform(X)\nX_tr, X_te = train_test_split(X_s)\n\n# ĐÚNG (học thang đo từ train, áp lên test):\nX_tr, X_te = train_test_split(X)\nX_tr_s = scaler.fit_transform(X_tr)\nX_te_s = scaler.transform(X_te)',
        walk: 'Hãy coi tập `test` như đề thi thật chưa mở phong bì — tuyệt đối không được lấy trung bình hay độ lệch chuẩn của tập `test` để chuẩn hóa!'
      },
      check: {
        question: 'Thử nhanh: Khi xử lý dữ liệu gian lận lệch lớp bằng SMOTE, thời điểm nào ĐÚNG?',
        options: ['Chạy SMOTE trên cả bảng trước khi chia train/test', 'Chỉ chạy SMOTE trên tập train SAU khi tách test', 'Chỉ chạy SMOTE trên tập test', 'Chạy SMOTE sau khi đã huấn luyện xong'],
        answer: 1,
        feedback: 'Chuẩn không cần chỉnh! Tập test luôn phải giữ nguyên tỷ lệ thật ngoài đời, chỉ sinh mẫu SMOTE trên tập train.'
      }
    }
  ],
  C: [
    {
      step: 'Phần 1',
      title: 'Hồi quy Tuyến tính (Linear) & Hồi quy Logistic (Phân loại 2 lớp)',
      intro: 'Hai thuật toán nhập môn quan trọng nhất: **Linear Regression** dự đoán một con số liên tục (giá nhà, doanh thu), còn **Logistic Regression** cho ra xác suất từ `0` đến `1` để phân loại Có/Không (Spam/Không Spam).',
      videoId: '3dC-_GAs2zI',
      points: [
        '**Linear Regression:** Đo sai số bằng `MAE = (1/n)∑|y - ŷ|` hoặc `MSE = (1/n)∑(y - ŷ)²` (MSE bình phương nên phạt điểm lệch lớn rất mạnh). Hệ số `R² = 1 - SSE/SST` càng gần `1` càng tốt.',
        '**Logistic Regression:** Đưa `z = wx + b` qua hàm Sigmoid `p = 1/(1 + e⁻ᶻ)` (khi `z = 0` thì `p = 0.5`). Dùng hàm mất mát Binary Cross-Entropy.',
        '**Đổi ngưỡng phân loại (Threshold):** Nâng ngưỡng từ `0.5` lên `0.7` (khắt khe hơn mới báo dương) → giảm báo nhầm FP (**Precision tăng**), nhưng dễ bỏ sót ca thật (**Recall giảm**). Bài toán đa lớp dùng **Softmax + Categorical Cross-Entropy**.'
      ],
      example: {
        label: 'Ví dụ chạy tay MAE / MSE và đổi ngưỡng Threshold',
        code: 'y_thật = [2, 5, 7, 10],  y_đoán = [3, 3, 7, 9]\nĐộ lệch |y - ŷ| = [1, 2, 0, 1]\n→ MAE = (1 + 2 + 0 + 1) / 4 = 1.0\n→ MSE = (1² + 2² + 0² + 1²) / 4 = 6/4 = 1.5',
        walk: 'Chỉ cần nhớ `MAE` là cộng thẳng trị tuyệt đối rồi chia đều, còn `MSE` là bình phương từng sai số trước khi chia!'
      },
      check: {
        question: 'Thử nhanh: Nếu tăng ngưỡng phân loại của Logistic Regression từ `0.5` lên `0.8`, điều gì thường xảy ra?',
        options: ['Precision tăng, Recall giảm', 'Precision giảm, Recall tăng', 'Cả hai đều tăng lên 100%', 'Cả hai không thay đổi'],
        answer: 0,
        feedback: 'Chính xác! Yêu cầu chắc chắn trên 80% mới gắn nhãn dương thì ít báo oan hơn (Precision tăng) nhưng sẽ bỏ lọt các ca 55–75% (Recall giảm).'
      }
    },
    {
      step: 'Phần 2',
      title: 'KNN, K-Means, Cây quyết định, Random Forest, SVM & Naive Bayes',
      intro: 'Mỗi thuật toán ML kinh điển có một "tính cách" riêng. Chỉ cần nắm đúng **cách nó ra quyết định** và **có cần chuẩn hóa dữ liệu hay không** là giải gọn 90% câu hỏi!',
      videoId: '6CmFsdDpwr0',
      points: [
        '**Nhóm cần chuẩn hóa (Scale) dữ liệu:** **KNN** (hỏi `K` láng giềng gần nhất — `K=1` dễ Overfit nhiễu), **K-Means** (phân cụm không nhãn, cập nhật tâm bằng trung bình tọa độ, chọn `K` trước bằng Elbow/Silhouette), và **SVM** (tìm lề rộng nhất — tăng phạt **`C` càng lớn → lề càng hẹp → dễ Overfit**).',
        '**Nhóm Cây KHÔNG cần chuẩn hóa:** **Decision Tree** chia nhánh bằng độ lẫn lộn `Gini = 1 - ∑pᵢ²` (hoặc Entropy), chống Overfit bằng cắt tỉa (`max_depth`, `min_samples_leaf`). **Random Forest (Bagging)** chạy nhiều cây song song giảm **Variance**; **XGBoost (Boosting)** chạy nối tiếp cây sau sửa lỗi cây trước giảm **Bias**.',
        '**Naive Bayes:** Giả định các đặc trưng độc lập khi biết nhãn; chạy siêu nhanh cho văn bản/Spam và dùng **Laplace Smoothing (+1)** để không bị nhân với xác suất `0`.'
      ],
      example: {
        label: 'Ví dụ chạy tay độ lẫn lộn Gini & tâm cụm K-Means',
        code: '# 1) Gini nút có 8 mẫu lớp 0 và 2 mẫu lớp 1 (tổng 10):\n# p0 = 0.8, p1 = 0.2 → Gini = 1 - (0.8² + 0.2²) = 1 - 0.68 = 0.32\n\n# 2) K-Means cập nhật tâm cụm có 3 điểm (1, 2), (3, 4), (5, 6):\n# x_tâm = (1+3+5)/3 = 3,  y_tâm = (2+4+6)/3 = 4 → Tâm mới (3, 4)',
        walk: 'Mọi phép tính ML cơ bản trong đề đều là trung bình cộng và bình phương cơ bản — không hề đáng sợ!'
      },
      check: {
        question: 'Thử nhanh: Nhóm thuật toán nào KHÔNG bị ảnh hưởng khi một cột đơn vị là triệu đồng còn cột kia là tuổi (không cần Scale)?',
        options: ['KNN và K-Means', 'SVM và Logistic Regression', 'Decision Tree, Random Forest và XGBoost', 'Mạng nơ-ron MLP và PCA'],
        answer: 2,
        feedback: 'Chuẩn luôn! Các mô hình dựa trên Cây chỉ so sánh lớn hơn/nhỏ hơn từng cột riêng lẻ nên bất biến với đơn vị đo.'
      }
    },
    {
      step: 'Phần 3',
      title: 'Overfitting, Bias–Variance, Regularization (L1/L2) & Đánh giá mô hình',
      intro: 'Hiểu nôm na như ôn thi: **Underfitting (High Bias)** là học quá sơ sài nên làm bài ở nhà lẫn đi thi đều điểm kém; **Overfitting (High Variance)** là học thuộc lòng từng chữ bài mẫu ở nhà (train 99%) nhưng vào phòng thi gặp đề lạ bị tụt điểm (test 68%).',
      videoId: 'mzBR0hbN2Uk',
      points: [
        '**Chẩn đoán & Sửa lỗi:** High Bias (train lỗi cao, val lỗi cao) → dùng mô hình mạnh hơn, thêm đặc trưng tốt, giảm phạt. High Variance (train rất tốt, val tụt mạnh) → thêm dữ liệu, giảm độ sâu cây, dùng **Cross-Validation**, **Dropout**, **Early Stopping** hoặc **Regularization**.',
        '**L1 (Lasso) vs L2 (Ridge) vs ElasticNet:** L1 phạt `∑|w|` → đẩy nhiều trọng số về **đúng 0** (chọn đặc trưng); L2 phạt `∑w²` → co nhỏ đều trọng số; ElasticNet kết hợp cả L1 + L2 cho nhóm biến tương quan mạnh.',
        '**Precision vs Recall:** Chọn **Recall** khi bỏ sót gây hậu quả nặng (ung thư, gian lận ngân hàng); chọn **Precision** khi báo oan gây hại lớn (tự động khóa tài khoản khách hàng).'
      ],
      example: {
        label: 'Ví dụ chẩn đoán nhanh từ bảng sai số',
        code: 'Sai số người giỏi (Human) = 2%\nSai số tập Train = 16%  |  Sai số tập Val = 17%\n→ Chênh Human→Train tới 14% (rất lớn), Train→Val chỉ 1%\n→ Kết luận: High Bias (Underfitting) → Cần tăng sức mạnh mô hình!',
        walk: 'Mẹo nhìn trong 3 giây: Train đã kém rồi thì là **High Bias**; Train cực tốt mà Val mới kém thì là **High Variance (Overfitting)**.'
      },
      check: {
        question: 'Thử nhanh: Mô hình có 500 biến đầu vào và bạn muốn tự động loại bỏ biến rác bằng cách ép trọng số về ĐÚNG 0. Chọn loại nào?',
        options: ['L2 Regularization (Ridge)', 'L1 Regularization (Lasso)', 'Tăng tốc độ học Learning Rate', 'Giảm số vòng lặp K-Fold'],
        answer: 1,
        feedback: 'Chính xác! Lasso (L1) tạo nghiệm thưa (nhiều trọng số = 0) giúp tự chọn đặc trưng quan trọng.'
      }
    },
    {
      step: 'Phần 4',
      title: 'Deep Learning, Transformer, RAG, LoRA/QLoRA & Phục vụ LLM',
      intro: 'Phần này thường xuất hiện ở dạng tình huống chọn kiến trúc chuẩn trong đề VinUni: khi nào dùng **Prompt**, khi nào dùng **RAG**, khi nào mới **Fine-tune (LoRA/QLoRA)**.',
      videoId: 'NQOYXmZxqvI',
      points: [
        '**CNN & PyTorch:** Kích thước ảnh sau lớp `Conv2D`: `⌊(W - K + 2P)/S⌋ + 1`. Khi đưa mô hình ra dự đoán thật BẮT BUỘC gọi `model.eval()` để tắt Dropout và cố định thống kê BatchNorm.',
        '**Prompting vs RAG vs Fine-tuning:** Thử **Prompt** trước (nhanh, rẻ). Tài liệu công ty đổi liên tục và cần trích dẫn nguồn → dùng **RAG** (kết hợp **Hybrid Search BM25 + Vector**, **Chunk Overlap** và **Reranker** để tránh lỗi *Lost in the Middle*). Dạy định dạng/văn phong đặc thù → **Fine-tuning** (**LoRA** đóng băng trọng số gốc, chỉ học 2 ma trận hạng thấp `ΔW = B·A`; **QLoRA** nén mô hình nền xuống 4-bit).',
        '**RAG Triad (3 điểm chấm RAG):** *Context Relevance* (tìm đúng tài liệu chưa), *Groundedness* (có bịa ngoài tài liệu không), *Answer Relevance* (có trả lời đúng trọng tâm không).',
        '**Tối ưu tốc độ & chi phí LLM:** Bật **Streaming** giảm thời gian chờ chữ đầu (**TTFT**), dùng **KV-Cache** tăng tốc sinh chữ, **Quantization** (INT8/INT4) giảm VRAM, và **Model Routing** (việc dễ gọi model nhỏ, việc khó gọi model lớn).'
      ],
      example: {
        label: 'Ví dụ chẩn đoán lỗi RAG trong 5 giây',
        code: 'Đo RAG Triad: Context Relevance = 0.92 (cao), Groundedness = 0.45 (thấp)\n→ Retriever đã tìm ĐÚNG tài liệu, lỗi nằm ở bước sinh chữ (LLM tự bịa)!\n→ Cách sửa: Siết prompt chỉ trả lời từ ngữ cảnh, hạ temperature ≈ 0–0.2.',
        walk: 'Chỉ cần nhớ: *Context* thấp → sửa khâu tìm kiếm (Chunking/Hybrid Search); *Groundedness* thấp → sửa khâu LLM sinh chữ!'
      },
      check: {
        question: 'Thử nhanh: Ảnh đầu vào `32×32` đi qua `Conv2D` có bộ lọc `K = 4`, `padding P = 1`, `stride S = 2`. Đầu ra cỡ bao nhiêu?',
        options: ['14 × 14', '15 × 15', '16 × 16', '32 × 32'],
        answer: 2,
        feedback: 'Đúng rồi! `(32 - 4 + 2×1) / 2 + 1 = 30/2 + 1 = 16` → `16 × 16`.'
      }
    },
    {
      step: 'Phần 5',
      title: 'Khung 5 bước Tư duy sản phẩm AI (Bí kíp ăn trọn điểm Tự luận)',
      intro: 'Hội đồng tuyển sinh VinUni rất thích ứng viên biết **giải bài toán kinh doanh thực tế** chứ không chỉ khoe thuật toán. Gặp bất kỳ đề tình huống nào, cứ viết đủ 5 gạch đầu dòng sau là ăn chắc 8–10 điểm:',
      points: [
        '**1. Có cần AI không?** Xác định rõ người dùng, nỗi đau và mục tiêu. Nếu quy tắc `if-else`/SQL giải được 100% nhanh và rẻ thì **KHÔNG dùng AI**.',
        '**2. Đóng khung bài toán & Dữ liệu:** Quy về Phân loại / Hồi quy / Gợi ý / RAG; nêu rõ nguồn dữ liệu, cách gán nhãn và cách vượt qua giai đoạn mới mở chưa có dữ liệu (**Cold-start**).',
        '**3. 2 tầng chỉ số + Rào chắn:** Tách rõ *Business Metric* (tỷ lệ giải quyết trọn vẹn + CSAT, doanh thu tổng — tránh bẫy tăng CTR cục bộ nhưng giảm GMV *Cannibalization*), *Model Metric* (Precision/Recall) và *Guardrail* (độ trễ, chi phí).',
        '**4. Trải nghiệm khi AI sai (UX & An toàn):** Đặt ngưỡng tin cậy, ca không chắc chắn chuyển người duyệt (**Human-in-the-loop**), hiển thị trích dẫn nguồn và nút góp ý tạo **Vòng lặp dữ liệu (Data Flywheel)**.',
        '**5. Triển khai từng bước an toàn:** Làm bản đơn giản trước → chạy ngầm (**Shadow Mode**) → thử nhóm nhỏ **A/B Test (5–10%)** → theo dõi lệch dữ liệu (**Data/Concept Drift**) và huấn luyện lại định kỳ.'
      ],
      check: {
        question: 'Thử nhanh: Cửa hàng 300 sản phẩm chỉ cần lọc đúng theo Giá, Màu sắc và Còn hàng. Giải pháp sản phẩm tốt nhất là:',
        options: ['Huấn luyện mạng Deep Learning đoán sở thích', 'Dùng truy vấn lọc cơ sở dữ liệu (SQL/Rule-based)', 'Gọi API LLM lớn cho mỗi lần khách lọc', 'Xây hệ thống RAG trên kho hàng'],
        answer: 1,
        feedback: 'Chuẩn tư duy sản phẩm! Quy tắc rõ ràng 100% thì dùng SQL/Rule-based nhanh, chính xác tuyệt đối và rẻ gần như 0 đồng.'
      }
    }
  ],
  D: [
    {
      step: 'Phần 1',
      title: 'Tư duy Logic & Phản biện số liệu AI (4 cái bẫy thống kê kinh điển)',
      intro: 'Module D kiểm tra khả năng nhìn xuyên qua các con số "có vẻ hợp lý nhưng sai logic" khi đánh giá sản phẩm AI.',
      points: [
        '**Nghịch lý Simpson (Simpson\'s Paradox):** Mô hình B thắng A trên TỪNG phân nhóm (Khách mới lẫn Khách cũ), nhưng gộp chung A lại thắng B chỉ vì A nhận phần lớn nhóm dễ mua hơn → A/B test bắt buộc chia nhóm cân bằng.',
        '**Tương quan ≠ Nhân quả (Biến nhiễu Confounder):** Người bật tính năng AI gia hạn cao gấp 3 lần KHÔNG chứng minh AI gây ra điều đó (có thể người vốn trung thành hay tò mò bật tính năng mới) → muốn chứng minh nhân quả phải chạy A/B test ngẫu nhiên.',
        '**Thiên vị sống sót (Survivorship Bias):** Chỉ dùng lịch sử trả nợ của người ĐÃ được duyệt vay để dạy AI chấm điểm cho TẤT CẢ người nộp đơn mới sẽ bỏ quên hoàn toàn nhóm từng bị từ chối.',
        '**Bẫy dừng sớm A/B Test (Peeking Problem):** Canh thấy ngày thứ 3 có `p = 0.04` rồi dừng sớm làm tăng vọt tỷ lệ chốt nhầm (False Positive vượt xa 5%) → phải chờ đủ cỡ mẫu tính trước.'
      ],
      check: {
        question: 'Thử nhanh: Tung bản AI mới cho 10% người dùng (A/B test), hôm sau tổng doanh thu TOÀN SÀN giảm 8%. Hành động đúng tư duy dữ liệu là:',
        options: ['Gỡ bỏ ngay vì thời điểm trùng khớp 100%', 'So sánh riêng nhóm 10% thử nghiệm vs 90% đối chứng và kiểm tra sự cố toàn cục', 'Mở rộng lên 100% để xem có giảm tiếp không', 'Chờ hết tháng rồi mới xem lại'],
        answer: 1,
        feedback: 'Chính xác! Nhóm 10% rất khó tự kéo toàn sàn giảm 8% trừ khi gây lỗi hệ thống chung hoặc có sự cố bên ngoài (cổng thanh toán, hết khuyến mãi).'
      }
    },
    {
      step: 'Phần 2',
      title: 'Đạo đức AI (Công bằng, Quyền riêng tư) & Bảo mật Chatbot LLM',
      intro: 'AI mạnh nhưng nếu không có rào chắn an toàn sẽ gây rò rỉ dữ liệu khách hàng, phân biệt đối xử hoặc bị kẻ xấu lợi dụng.',
      videoId: 'H5Lsrl0lEAY',
      points: [
        '**Công bằng & Biến đại diện (Proxy Bias):** Xóa cột "Giới tính" chưa chắc hết thiên vị vì AI có thể đoán gián tiếp qua tên trường, mã vùng. Kiểm tra bằng quy tắc **80% (`Disparate Impact ≥ 0.80`)** và **Cơ hội bình đẳng (`Equal Opportunity`)** — giữ bằng nhau tỷ lệ Recall giữa các nhóm.',
        '**Bảo mật dữ liệu cá nhân (PII) & Shadow AI:** Tuyệt đối không dán CCCD, SĐT, hợp đồng mật lên công cụ AI công cộng; phải chạy lớp che/thay thế PII cục bộ trước khi gọi API. Chống *Shadow AI* bằng vừa có quy chế vừa cấp công cụ AI nội bộ an toàn.',
        '**Phòng thủ Prompt Injection:** Không giấu mật khẩu/bí mật trong System Prompt; tách vùng dữ liệu bên ngoài (CV, PDF, email) khỏi chỉ thị hệ thống; cấp **quyền tối thiểu (Least Privilege)** cho Agent và yêu cầu người duyệt trước hành động nhạy cảm.',
        '**Trách nhiệm giải trình & Xử lý sự cố:** Giữ **Human-in-the-loop** (tránh *Automation Bias* bằng cách hiện bằng chứng gốc), trung thực báo cáo khi phát hiện lỗi (VD Data Leakage) kèm giải pháp, và luôn có **nút ngắt khẩn cấp (Kill Switch)** khi chatbot báo sai công khai.'
      ],
      check: {
        question: 'Thử nhanh: Tỷ lệ được AI duyệt của Nhóm A là 80%, Nhóm B là 60%. Tỷ số công bằng Disparate Impact (DI) bằng bao nhiêu và có đạt ngưỡng 0.80 không?',
        options: ['DI = 0.75 — Không đạt (< 0.80), cần kiểm tra', 'DI = 1.33 — Đạt chuẩn an toàn', 'DI = 0.20 — Không đạt', 'DI = 0.80 — Đạt chuẩn'],
        answer: 0,
        feedback: 'Chuẩn! `60% / 80% = 3/4 = 0.75 < 0.80`, là tín hiệu cảnh báo chênh lệch bất lợi cần kiểm tra lại dữ liệu/mô hình.'
      }
    }
  ]
};

window.EXAM_DATA.FLASHCARDS = [
  // Module A
  { id: 'fc-a1', module: 'A', front: 'Sự khác nhau giữa Độc lập (Independent) và Xung khắc (Mutually Exclusive)?', back: 'Độc lập: P(A ∩ B) = P(A)·P(B), việc A xảy ra không ảnh hưởng xác suất B. Xung khắc: P(A ∩ B) = 0, hai biến cố không thể cùng xảy ra (nên nếu cả hai có xác suất > 0 thì chúng KHÔNG độc lập).' },
  { id: 'fc-a2', module: 'A', front: 'Công thức F1-Score và khi nào dùng nó thay cho Accuracy?', back: 'F1 = 2 × (Precision × Recall) / (Precision + Recall) (trung bình điều hòa). Dùng khi dữ liệu mất cân bằng lớp và cần cân bằng cả Precision lẫn Recall, thay vì Accuracy vốn dễ gây ảo giác trên dữ liệu lệch.' },
  { id: 'fc-a3', module: 'A', front: 'PCA khác LDA ở điểm cốt lõi nào?', back: 'PCA là học không giám sát (Unsupervised), tìm các trục giữ phương sai tổng lớn nhất mà không dùng nhãn. LDA là học có giám sát (Supervised), tìm trục tối đa hóa sự phân tách giữa các lớp nhãn.' },
  { id: 'fc-a4', module: 'A', front: 'Vì sao bài toán Tối ưu lồi (Convex Optimization) lại quan trọng trong ML?', back: 'Vì mọi cực tiểu cục bộ (local minimum) của hàm lồi đều là cực tiểu toàn cục (global minimum), nên Gradient Descent không bị kẹt ở nghiệm tối ưu cục bộ kém.' },
  { id: 'fc-a5', module: 'A', front: 'p-value = 0.03 có nghĩa là xác suất giả thuyết H0 đúng là 3% — Đúng hay Sai?', back: 'SAI. p-value là xác suất thu được dữ liệu ít nhất cực đoan như quan sát được, VỚI GIẢ ĐỊNH H0 là đúng (P(Data | H0)), không phải P(H0 | Data).' },
  { id: 'fc-a6', module: 'A', front: 'Khi nào Cosine Similarity tốt hơn khoảng cách Euclid (L2)?', back: 'Khi độ dài vector không mang ý nghĩa phân loại mà hướng (tỷ lệ thành phần) mới quan trọng — điển hình là so sánh 2 văn bản dài ngắn khác nhau trong không gian TF-IDF hoặc Embedding.' },
  { id: 'fc-a7', module: 'A', front: 'Hai mẹo tính siêu nhanh kiểm tra trị riêng (Eigenvalues) của một ma trận vuông A?', back: 'Tổng các trị riêng bằng vết ma trận: ∑λᵢ = trace(A) (tổng đường chéo chính). Tích các trị riêng bằng định thức: ∏λᵢ = det(A).' },
  { id: 'fc-a8', module: 'A', front: 'Điều kiện để ma trận vuông A kích thước n×n khả nghịch (tồn tại A⁻¹)?', back: 'Các điều kiện tương đương: det(A) ≠ 0 ⇔ rank(A) = n (đầy hạng) ⇔ các cột/hàng độc lập tuyến tính ⇔ không có trị riêng nào bằng 0.' },
  { id: 'fc-a9', module: 'A', front: 'Công thức chuyển vị và nghịch đảo của tích hai ma trận AB là gì?', back: 'Phải ĐẢO NGƯỢC thứ tự: `(AB)ᵀ = Bᵀ Aᵀ` và `(AB)⁻¹ = B⁻¹ A⁻¹` (khi A, B khả nghịch).' },
  { id: 'fc-a10', module: 'A', front: 'Trong Normal Equation `w = (XᵀX)⁻¹ Xᵀ y`, vì sao thêm Ridge `+ λI` giúp ổn định số học?', back: 'Khi các cột đặc trưng bị đa cộng tuyến hoặc d > n, `XᵀX` bị suy biến (det = 0, không khả nghịch). Cộng thêm `λI` (λ > 0) đẩy mọi trị riêng lên dương hẳn, giúp `(XᵀX + λI)` luôn khả nghịch.' },
  { id: 'fc-a11', module: 'A', front: 'Đạo hàm của hàm Sigmoid `σ(z) = 1/(1 + e⁻ᶻ)` là gì và giá trị lớn nhất bằng bao nhiêu?', back: '`σ\'(z) = σ(z)(1 - σ(z))`. Đạt giá trị lớn nhất là `0.25` tại `z = 0`. Vì luôn ≤ 0.25 nên nhân nhiều tầng qua Chain Rule dễ gây tiêu biến đạo hàm (Vanishing Gradient).' },
  { id: 'fc-a12', module: 'A', front: 'Cách phân biệt cực tiểu, cực đại và điểm yên ngựa (Saddle Point) dựa vào trị riêng ma trận Hessian tại điểm dừng ∇f = 0?', back: 'Mọi trị riêng λ > 0: cực tiểu cục bộ. Mọi trị riêng λ < 0: cực đại cục bộ. Có cả trị riêng dương lẫn trị riêng âm: điểm yên ngựa (Saddle Point).' },
  { id: 'fc-a13', module: 'A', front: 'Cho hàm mật độ xác suất liên tục (PDF) `f(x)`, hai công thức tích phân bắt buộc nhớ là gì?', back: 'Tổng xác suất toàn miền: `∫ f(x) dx = 1`. Xác suất trên đoạn [a, b]: `P(a ≤ X ≤ b) = ∫ₐᵇ f(x) dx` và kỳ vọng `E[X] = ∫ x·f(x) dx`.' },
  { id: 'fc-a14', module: 'A', front: 'Vì sao dùng Log-Likelihood `∑ ln P(xᵢ|θ)` thay cho Likelihood `∏ P(xᵢ|θ)` trong tối ưu?', back: 'Hàm `ln` đồng biến nên giữ nguyên điểm tối ưu `argmax`, đồng thời biến tích nhiều xác suất nhỏ thành tổng, tránh tràn số dưới (underflow về 0) và giúp tính đạo hàm đơn giản hơn.' },
  { id: 'fc-a15', module: 'A', front: 'Focal Loss giải quyết vấn đề gì và cơ chế hoạt động ra sao?', back: 'Giải quyết dữ liệu mất cân bằng cực độ bằng cách nhân Cross-Entropy với hệ số `(1 - pₜ)^γ` (γ > 0): hạ mạnh trọng số của hàng loạt mẫu dễ phân loại (`pₜ → 1`) để mô hình tập trung vào các mẫu khó.' },
  { id: 'fc-a16', module: 'A', front: 'Vì sao PR-AUC trung thực hơn ROC-AUC khi lớp dương tính chỉ chiếm 0.1%?', back: 'ROC-AUC dùng `FPR = FP / (FP + TN)` nên khi `TN` cực lớn, số `FP` tăng mạnh vẫn bị che mờ; còn PR-AUC hoàn toàn không dùng `TN` nên phản ánh đúng chất lượng dự đoán lớp hiếm.' },
  // Module B
  { id: 'fc-b2', module: 'B', front: 'Trong NumPy, `arr.mean(axis=0)` và `arr.mean(axis=1)` trên mảng 2D (m hàng, n cột) khác nhau thế nào?', back: 'axis=0 tính trung bình theo từng CỘT (kết quả dài n). axis=1 tính trung bình theo từng HÀNG (kết quả dài m).' },
  { id: 'fc-b4', module: 'B', front: 'Data Leakage khi chuẩn hóa dữ liệu xảy ra như thế nào và cách phòng tránh?', back: 'Xảy ra khi gọi `scaler.fit(X)` trên toàn bộ tập dữ liệu trước khi chia train/test, làm thông tin mean/std của tập test rò rỉ vào quá trình huấn luyện. Cách tránh: chia train/test trước, dùng `Pipeline` để `fit_transform` trên train và chỉ `transform` trên test.' },
  { id: 'fc-b5', module: 'B', front: 'Pandas: `df.loc[0:2]` và `df.iloc[0:2]` trả về bao nhiêu dòng (khi index là 0,1,2,3)?', back: '`df.loc[0:2]` lấy theo NHÃN và bao gồm cả đầu cuối → 3 dòng (0, 1, 2). `df.iloc[0:2]` lấy theo VỊ TRÍ giống slicing Python → 2 dòng (vị trí 0 và 1).' },
  { id: 'fc-b6', module: 'B', front: 'Ưu điểm của TF-IDF so với Bag-of-Words (BoW) là gì, và hạn chế chung của cả hai?', back: 'TF-IDF giảm trọng số các từ phổ biến ít mang thông tin phân biệt (như "của", "và", "là"). Hạn chế chung: bỏ qua thứ tự từ và không nắm bắt được đồng nghĩa/ngữ cảnh.' },
  { id: 'fc-b7', module: 'B', front: 'Tính chất Idempotency trong Data Pipeline / API AI có ý nghĩa gì?', back: 'Thực thi lặp lại cùng một tác vụ nhiều lần (khi retry do lỗi mạng/crash) vẫn tạo ra đúng một kết quả/trạng thái duy nhất, không làm nhân đôi dữ liệu hay cộng dồn sai lệch.' },
  { id: 'fc-b8', module: 'B', front: 'Trong SRE cho LLM API, Exponential Backoff + Jitter và Circuit Breaker khác nhau thế nào?', back: 'Exponential Backoff + Jitter giãn tăng thời gian chờ ngẫu nhiên khi retry lỗi tạm thời (429/503) tránh Thundering Herd. Circuit Breaker ngắt tạm thời toàn bộ luồng gọi khi dịch vụ đích liên tục lỗi để chuyển sang fallback, chống sập dây chuyền.' },
  { id: 'fc-b9', module: 'B', front: 'Tại sao gọi `.collect()` trên DataFrame PySpark hàng trăm triệu dòng lại nguy hiểm?', back: 'Vì các phép lọc/biến đổi chạy phân tán trên các Worker, nhưng `.collect()` kéo TOÀN BỘ dữ liệu về RAM của một mình máy Driver, gây lỗi tràn bộ nhớ (OutOfMemoryError).' },
  // Module C
  { id: 'fc-c1', module: 'C', front: 'Khác biệt cốt lõi giữa L1 (Lasso) và L2 (Ridge) Regularization?', back: 'L1 phạt tổng |w| → có xu hướng ép nhiều hệ số về đúng 0 (tạo mô hình thưa, chọn đặc trưng). L2 phạt tổng w² → co nhỏ đều các hệ số nhưng hiếm khi bằng đúng 0.' },
  { id: 'fc-c2', module: 'C', front: 'Random Forest và XGBoost giảm thành phần lỗi nào trong Bias–Variance?', back: 'Random Forest (Bagging — nhiều cây sâu độc lập rồi lấy trung bình) chủ yếu giảm VARIANCE. XGBoost (Boosting — các cây nông nối tiếp sửa lỗi cây trước) chủ yếu giảm BIAS.' },
  { id: 'fc-c3', module: 'C', front: 'Khi nào chọn RAG, khi nào chọn Fine-tuning cho bài toán LLM?', back: 'Chọn RAG khi cần trả lời dựa trên tài liệu nội bộ thay đổi thường xuyên và cần trích dẫn nguồn giảm ảo giác. Chọn Fine-tuning khi cần dạy phong cách, định dạng đầu ra cố định hoặc tác vụ chuyên biệt mà prompt/RAG không đáp ứng ổn định.' },
  { id: 'fc-c4', module: 'C', front: 'Bài toán phát hiện gian lận ngân hàng vs Lọc email spam: bên nào ưu tiên Recall, bên nào ưu tiên Precision?', back: 'Gian lận ngân hàng (hoặc tầm soát ung thư): bỏ sót ca thật (FN) cực kỳ tốn kém → ưu tiên RECALL cao. Lọc spam (hoặc chặn khóa tài khoản tự động): chặn nhầm email/khách thật (FP) rất tai hại → ưu tiên PRECISION cao.' },
  { id: 'fc-c5', module: 'C', front: 'Shadow Mode trong triển khai sản phẩm AI là gì?', back: 'Cho mô hình AI chạy ngầm song song với hệ thống hiện tại trên traffic thật, ghi log dự đoán để đánh giá hiệu năng và độ trễ thực tế nhưng CHƯA hiển thị hay tác động trực tiếp đến người dùng.' },
  { id: 'fc-c6', module: 'C', front: 'Data Drift và Concept Drift khác nhau thế nào?', back: 'Data Drift: phân phối đầu vào P(X) thay đổi (VD: tệp khách hàng mới khác hẳn trước đây). Concept Drift: mối quan hệ giữa đầu vào và nhãn P(Y|X) thay đổi theo thời gian (VD: thủ đoạn lừa đảo mới biến đổi).' },
  { id: 'fc-c7', module: 'C', front: 'Nêu tên 3 trụ cột trong RAG Triad và cách chẩn đoán khi Context Relevance cao nhưng Groundedness thấp?', back: '3 trụ cột: Context Relevance, Groundedness (Faithfulness), Answer Relevance. Nếu Context Relevance cao nhưng Groundedness thấp → Retriever đã tìm đúng tài liệu, lỗi nằm ở bước Generator (LLM tự bịa ngoài ngữ cảnh).' },
  { id: 'fc-c8', module: 'C', front: 'QLoRA kết hợp hai kỹ thuật nào để fine-tune LLM lớn trên GPU nhỏ?', back: 'Kết hợp lượng tử hóa trọng số mô hình nền xuống 4-bit (NF4) và chỉ huấn luyện các ma trận adapter hạng thấp LoRA (`ΔW = B·A`), tiết kiệm cực lớn VRAM mà vẫn giữ sát chất lượng 16-bit.' },
  { id: 'fc-c9', module: 'C', front: 'KV-Cache và TTFT trong Model Serving LLM là gì?', back: 'KV-Cache lưu vector Key/Value của token cũ để không phải tính lại khi sinh token mới (tăng tốc độ sinh, tốn thêm VRAM). TTFT (Time To First Token) là thời gian chờ tới chữ đầu tiên — tối ưu TTFT + streaming giảm mạnh cảm giác chờ của người dùng.' },
  // Module D
  { id: 'fc-d3', module: 'D', front: 'Tại sao xóa cột "Giới tính" khỏi tập dữ liệu vẫn không đảm bảo model AI hết thiên vị giới tính?', back: 'Vì các biến đại diện (proxy variables) như ngành học, mã vùng, sở thích mua sắm hoặc khoảng trống sự nghiệp có tương quan mạnh với giới tính, khiến model vẫn tái tạo thiên vị gián tiếp.' },
  { id: 'fc-d4', module: 'D', front: 'Human-in-the-loop (HITL) là gì và bắt buộc trong nhóm sản phẩm AI nào?', back: 'Là cơ chế giữ con người trong vòng ra quyết định (duyệt, hiệu chỉnh hoặc xử lý các ca độ tin cậy thấp). Bắt buộc ở các hệ thống rủi ro cao: y tế, phê duyệt tín dụng, tuyển dụng, pháp lý và kiểm duyệt tự động.' },
  { id: 'fc-d5', module: 'D', front: 'Phân biệt Direct vs Indirect Prompt Injection và nguyên tắc phòng thủ cốt lõi?', back: 'Direct: người dùng gõ thẳng lệnh bẻ khóa vào ô chat. Indirect: lệnh độc giấu trong tài liệu/PDF/web mà RAG/Agent đọc vào. Phòng thủ: không nhét bí mật trong prompt, áp dụng Least Privilege cho tool, Guardrails và buộc con người duyệt hành động nhạy cảm.' },
  { id: 'fc-d6', module: 'D', front: 'DP-SGD (Differential Privacy) bảo vệ dữ liệu huấn luyện như thế nào?', back: 'Cắt ngưỡng độ lớn gradient từng mẫu (gradient clipping) và cộng nhiễu ngẫu nhiên có kiểm soát vào gradient tổng hợp để mô hình không thể ghi nhớ hay làm rò rỉ dữ liệu của một cá nhân cụ thể.' },
  { id: 'fc-d7', module: 'D', front: 'Lớp kiểm chứng chéo (Verifier) và quyền được biết (Right to be Informed) dùng khi nào?', back: 'Verifier tách riêng bước kiểm chứng nguồn/luật an toàn trước khi trả kết quả LLM ở lĩnh vực rủi ro cao (y tế, tài chính). Right to be Informed yêu cầu thông báo rõ cho người dùng biết họ đang tương tác với AI.' },
  { id: 'fc-d8', module: 'D', front: 'Cách quản trị rủi ro "Shadow AI" (nhân viên tự dùng AI miễn phí ngoài công ty cho tài liệu mật)?', back: 'Không chỉ cấm suông: kết hợp chính sách phân loại dữ liệu + đào tạo nhận thức bảo mật + cung cấp công cụ AI nội bộ/enterprise an toàn (không dùng dữ liệu công ty để huấn luyện lại).' }
];
