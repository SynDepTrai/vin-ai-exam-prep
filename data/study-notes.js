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
    summary: 'NumPy, Pandas, Scikit-Learn API, phòng tránh Data Leakage, xử lý mất cân bằng (SMOTE), TF-IDF/NLP, PySpark, Idempotency, Docker và SRE cho hệ thống AI/LLM.'
  },
  {
    id: 'C',
    code: 'Module C',
    title: 'Kiến thức AI & Tư duy sản phẩm AI',
    shortTitle: 'AI & Sản phẩm AI',
    examMinutes: 25,
    summary: 'Machine Learning kinh điển, Recommender Systems, Deep Learning, LLM/RAG, PEFT/QLoRA, Model Serving và khung 5 bước thiết kế sản phẩm AI thực chiến.'
  },
  {
    id: 'D',
    code: 'Module D',
    title: 'Đạo đức AI, Bảo mật LLM & Vận hành',
    shortTitle: 'Đạo đức & Bảo mật AI',
    examMinutes: 15,
    summary: 'AI Ethics (Bias, Proxy, Explainability, Bản quyền, Human-in-the-loop), Bảo mật LLM (Direct/Indirect Prompt Injection, DP-SGD, Verifier) và xử lý sự cố mô hình AI thực tế.'
  }
];

window.EXAM_DATA.SPRINT_PLAN = [
  {
    day: 'Ngày 1 (Thứ 3, 22/12)',
    focus: 'Module A — Toán & Tư duy Định lượng',
    tasks: [
      { id: 'd1-t1', text: 'Ôn Xác suất Bayes, Confusion Matrix (Precision/Recall/F1/PR-AUC), Focal Loss và A/B testing mô hình AI' },
      { id: 'd1-t2', text: 'Ôn Toán cao cấp & Ma trận cho AI: nhân ma trận, định thức, hạng, trị riêng, SVD, chuẩn L1/L2, đạo hàm riêng, Chain Rule, PDF và Hessian' },
      { id: 'd1-t3', text: 'Luyện bộ 70 câu Module A (trọng tâm 30 câu Tính toán Ma trận + 23 câu Xác suất) và dùng Lab Ma trận 2×2 + Confusion Matrix' }
    ]
  },
  {
    day: 'Ngày 2 (Thứ 4, 23/12)',
    focus: 'Module B — Xử lý dữ liệu & Kỹ thuật hệ thống AI',
    tasks: [
      { id: 'd2-t1', text: 'Ôn NumPy (axis, broadcasting), Pandas (loc/iloc, merge, NaN, trùng lặp) và xử lý văn bản NLP (BoW, TF-IDF)' },
      { id: 'd2-t2', text: 'Ôn Scikit-Learn Pipeline chống Data Leakage, One-Hot Encoding, SMOTE, PySpark, Idempotency, Docker và SRE cho LLM API' },
      { id: 'd2-t3', text: 'Luyện bộ 45 câu Module B (16 câu NumPy, 24 câu Trace Code Python/Pandas/Sklearn, Data Leakage & hệ thống AI) đạt trên 85%' }
    ]
  },
  {
    day: 'Ngày 3 (Thứ 5, 24/12)',
    focus: 'Module C (Phần 1) — Machine Learning, Deep Learning & LLM',
    tasks: [
      { id: 'd3-t1', text: 'Nắm bảng so sánh các thuật toán ML (Linear/Logistic/Softmax, KNN, Naive Bayes, SVM, RF/XGBoost, K-Means, MLP) và Regularization L1/L2' },
      { id: 'd3-t2', text: 'Ôn Recommender Systems, Transformer, Prompting vs RAG vs Fine-tuning, PEFT/QLoRA, RAG Triad và Model Serving (KV-Cache/TTFT)' },
      { id: 'd3-t3', text: 'Luyện bộ 55 câu Module C (trọng tâm 27 câu Thuật toán ML cơ bản thực tính + DL/CNN/LLM/RAG/Product) và lật hết flashcard nhóm C' }
    ]
  },
  {
    day: 'Ngày 4 (Thứ 6, 25/12)',
    focus: 'Module C (Tư duy sản phẩm AI) + Module D (Đạo đức & Bảo mật AI)',
    tasks: [
      { id: 'd4-t1', text: 'Thuộc khung 5 bước Tư duy sản phẩm AI và bấm giờ 7 phút viết ít nhất 3 bài tình huống trong 10 đề Tự luận AI' },
      { id: 'd4-t2', text: 'Ôn Tư duy Logic dữ liệu AI (Simpson\'s Paradox, Causation, Survivorship, Peeking), AI Ethics, Prompt Injection và luyện 30 câu Module D' },
      { id: 'd4-t3', text: 'Lọc lại toàn bộ câu từng làm sai trên web và làm lại cho sạch lỗi' }
    ]
  },
  {
    day: 'Ngày 5 (Thứ 7, 26/12) & Sáng 27/12',
    focus: 'Thi thử 90 phút & Chốt bài trước hạn 12h00',
    tasks: [
      { id: 'd5-t1', text: 'Chạy ít nhất 1 đề Thi thử 90 phút (40 câu random + 2 tình huống) đúng thời gian thật' },
      { id: 'd5-t2', text: 'Chỉ ôn vá đúng module có điểm thấp nhất sau bài thi thử, kiểm tra mạng/trình duyệt và ngủ sớm trước 23h' },
      { id: 'd5-t3', text: 'Sáng 27/12 (8h30–10h00): Vào thi chính thức sớm hơn hạn chót 12h00 ít nhất 2 tiếng' }
    ]
  }
];

window.EXAM_DATA.STUDY_NOTES = {
  A: [
    {
      title: 'Mẹo tính nhẩm nhanh KHÔNG CẦN máy tính cầm tay (Toán cấp 3 – Năm nhất)',
      points: [
        '**Mẹo Bayes 10 giây (quy về 1.000 mẫu):** Gặp bài toán % như tỷ lệ bệnh 10%, xét nghiệm đúng 90%, báo nhầm 10% → đừng nhân số thập phân `0.9 × 0.1`! Hãy giả sử có **1.000 người**: 100 người bệnh → 90 ca đúng; 900 người khỏe → 90 ca báo nhầm → xác suất bệnh thật = `90 / (90 + 90) = 50%`.',
        '**Mẹo Trị riêng 2×2 bằng Hệ thức Vi-ét (Toán lớp 9):** Ma trận `[[a, b], [c, d]]` có hai trị riêng `λ₁, λ₂` luôn thỏa: `λ₁ + λ₂ = a + d` (tổng đường chéo chính) và `λ₁ · λ₂ = ad - bc` (định thức). Thử nhanh 4 đáp án xem cặp nào khớp tổng và tích là ra trong 5 giây!',
        '**Mẹo Logarit & Mũ lớp 12 cho AI:** Thuộc lòng `log₂(1) = 0`, `log₂(1/2) = -1`, `log₂(1/4) = -2`, `log₂(1/8) = -3`, `e⁰ = 1`, `e^(ln a) = a`, `ln(1) = 0`. Dùng trực tiếp cho Entropy, Cross-Entropy và Softmax.',
        '**Mẹo Căn bậc hai (Bộ ba Py-ta-go) cho Chuẩn L2 / Khoảng cách:** Nhớ ngay `√(3² + 4²) = 5`, `√(6² + 8²) = 10`, `√(1² + 2² + 2²) = √9 = 3`. Khi so sánh khoảng cách KNN / K-Means, chỉ cần so sánh **bình phương khoảng cách** `dx² + dy²` — KHÔNG cần khai căn!',
        '**Mẹo Định thức 3×3 & Ma trận tam giác:** Nếu toàn bộ số dưới (hoặc trên) đường chéo chính bằng 0, định thức bằng đúng tích đường chéo chính (`a₁₁ · a₂₂ · a₃₃`). Nếu có 2 hàng/cột tỷ lệ nhau thì `det = 0` ngay lập tức.'
      ]
    },
    {
      title: 'Xác suất điều kiện, Định lý Bayes, Phân phối & Entropy',
      points: [
        'Công thức Bayes: `P(A|B) = [P(B|A) × P(A)] / P(B)`, với xác suất toàn phần `P(B) = P(B|A)P(A) + P(B|¬A)P(¬A)`.',
        'Bẫy tỷ lệ nền (Base Rate Fallacy): Khi bệnh hiếm (VD: 1% dân số mắc) và xét nghiệm chính xác 95%, xác suất thực sự mắc bệnh khi ra dương tính thường thấp hơn rất nhiều so với 95%.',
        'Độc lập thống kê: A và B độc lập khi `P(A ∩ B) = P(A) × P(B)`, khác xung khắc (`P(A ∩ B) = 0`). Phân phối Nhị thức `Bin(n, p)`: `P(X = k) = C(n, k) · p^k · (1 - p)^(n - k)`.',
        'Kỳ vọng & Phương sai rời rạc: `E[X] = ∑ x · P(x)` và `Var(X) = E[X²] - (E[X])²`. Trong Naive Bayes, dùng **Laplace Smoothing (+1)** để tránh một từ chưa từng gặp làm tích xác suất về đúng 0.',
        'Entropy (Lý thuyết thông tin / Decision Tree): `H = -∑ pᵢ log₂(pᵢ)` đạt cực đại `1.0 bit` khi 2 lớp cân bằng 50/50 và bằng `0` khi nút thuần khiết 100%.'
      ]
    },
    {
      title: 'Thống kê cho dữ liệu AI & A/B Testing mô hình',
      points: [
        'Mean (trung bình) nhạy với ngoại lai (outliers); Median (trung vị) bền vững hơn — rất quan trọng khi chọn phương pháp điền giá trị thiếu (imputation) cho đặc trưng lệch phân phối trước khi đưa vào mô hình ML.',
        'p-value trong A/B testing mô hình AI là xác suất quan sát được chênh lệch lớn ít nhất như thực tế nếu hai mô hình thực chất như nhau (H0 đúng) — KHÔNG phải xác suất H0 đúng.',
        'PR-AUC vs ROC-AUC: trên dữ liệu mất cân bằng cực độ (gian lận, lỗi hiếm), PR-AUC phản ánh trung thực hơn vì không bị làm mờ bởi số lượng TN khổng lồ.'
      ]
    },
    {
      title: 'Ma trận, Định thức, Hạng & Trị riêng (Đại số tuyến tính)',
      points: [
        'Nhân ma trận: `(m × k) × (k × n) = (m × n)`. Không có tính giao hoán (`AB ≠ BA`). Quy tắc đảo thứ tự cực hay bẫy: `(AB)ᵀ = Bᵀ Aᵀ` và `(AB)⁻¹ = B⁻¹ A⁻¹`.',
        'Định thức 2×2: `det([[a, b], [c, d]]) = ad - bc`. Ma trận vuông khả nghịch (invertible) khi và chỉ khi `det(A) ≠ 0` (tương đương hạng đầy đủ `rank(A) = n`, các cột độc lập tuyến tính). Nếu `det(A) = 0` gọi là ma trận suy biến (singular).',
        'Hạng ma trận (`rank`): số hàng (hoặc cột) độc lập tuyến tính tối đa. Trong hồi quy tuyến tính `w = (XᵀX)⁻¹ Xᵀ y`, nếu các đặc trưng bị đa cộng tuyến thì `XᵀX` suy biến — thêm Ridge `+ λI` giúp `(XᵀX + λI)` luôn khả nghịch.',
        'Trị riêng & Vector riêng: `Av = λv` (`v ≠ 0`), tìm bằng `det(A - λI) = 0`. Hai mẹo tính siêu nhanh: tổng các trị riêng bằng vết (`∑λᵢ = trace(A)`) và tích các trị riêng bằng định thức (`∏λᵢ = det(A)`).',
        'Chuẩn vector (Norms): `||x||₁ = ∑|xᵢ|` (L1 — Lasso), `||x||₂ = √(∑xᵢ²)` (L2 — Euclid/Ridge), `||x||∞ = max|xᵢ|`. Ma trận trực giao `Q` thỏa `QᵀQ = I` (`Q⁻¹ = Qᵀ`), giữ nguyên độ dài và góc vector.',
        'Phân rã SVD: Mọi ma trận `A (m×n)` hạng `r` đều phân rã được thành `U (m×m) · Σ (m×n) · Vᵀ (n×n)`, trong đó `Σ` có đúng `r` giá trị kỳ dị dương `σ₁ ≥ ... ≥ σᵣ > 0` (bằng căn bậc hai các trị riêng khác 0 của `AᵀA`).'
      ]
    },
    {
      title: 'Giải tích cao cấp: Đạo hàm riêng, Chain Rule, Tích phân & Hessian',
      points: [
        'Đạo hàm riêng & Gradient: `∇f(x, y) = (∂f/∂x, ∂f/∂y)` là vector chỉ hướng hàm tăng nhanh nhất. Gradient Descent đi ngược hướng: `w_new = w - η · ∇f(w)`.',
        'Quy tắc dây chuyền (Chain Rule): `∂y/∂w = (∂y/∂z) · (∂z/∂w)` — nền tảng của lan truyền ngược (Backpropagation). Nhớ công thức đạo hàm Sigmoid: `σ\'(z) = σ(z)(1 - σ(z))`, đạt cực đại `0.25` tại `z = 0`.',
        'Tích phân & Hàm mật độ xác suất (PDF): Hàm `f(x) ≥ 0` là PDF hợp lệ khi `∫ f(x) dx = 1`. Xác suất `P(a ≤ X ≤ b) = ∫ₐᵇ f(x) dx`, kỳ vọng `E[X] = ∫ x·f(x) dx`.',
        'Đạo hàm bậc hai, Hessian & Tính lồi: Hàm 1 biến lồi khi `f\'\'(x) ≥ 0`. Hàm nhiều biến lồi khi ma trận Hessian `H` nửa xác định dương (mọi trị riêng `λᵢ ≥ 0`). Tại điểm dừng `∇f = 0`: mọi `λ > 0` → cực tiểu cục bộ; mọi `λ < 0` → cực đại cục bộ; có cả `λ > 0` và `λ < 0` → điểm yên ngựa (Saddle Point).',
        'Log-Likelihood: `ln(a·b) = ln(a) + ln(b)` giữ nguyên điểm cực đại `argmax`, biến tích nhiều xác suất nhỏ thành tổng để tránh tràn số dưới (underflow) và dễ lấy đạo hàm.'
      ]
    },
    {
      title: 'Đại số tuyến tính & Giảm chiều (PCA, SVD, LDA)',
      points: [
        'Tích vô hướng (Dot product): u · v = ||u|| ||v|| cos(θ). Nếu u · v = 0 thì hai vector trực giao (vuông góc).',
        'Cosine Similarity chỉ đo góc (hướng) giữa 2 vector, không phụ thuộc độ dài — rất hay dùng cho văn bản (TF-IDF, embeddings).',
        'PCA (Unsupervised): tìm các trục trực giao giữ lại phương sai (variance) lớn nhất. Bắt buộc chuẩn hóa dữ liệu (StandardScaler) trước khi chạy PCA.',
        'SVD phân rã mọi ma trận m×n thành U Σ Vᵀ (dùng trong PCA và Recommender Systems). LDA (Supervised) giảm chiều sao cho tách biệt các nhãn lớp tốt nhất.'
      ]
    },
    {
      title: 'Giải tích, Gradient & Tối ưu lồi (Convex Optimization)',
      points: [
        'Gradient ∇f(x) chỉ hướng hàm tăng nhanh nhất; Gradient Descent đi ngược hướng (-∇f(x)) với bước học learning rate η.',
        'Learning rate quá lớn → dao động hoặc phân kỳ (loss tăng vọt); quá nhỏ → hội tụ rất chậm.',
        'Hàm lồi (Convex): mọi cực tiểu cục bộ (local minimum) đều là cực tiểu toàn cục (global minimum). Linear Regression (MSE) và Logistic Regression (Cross-Entropy) là bài toán lồi; Mạng nơ-ron sâu (MLP/CNN/Transformer) là bài toán KHÔNG lồi.',
        'Focal Loss (`-α(1 - pₜ)^γ log(pₜ)`): rất hay gặp trong đề Vin — tự động giảm trọng số các mẫu dễ phân loại để ép mô hình tập trung vào mẫu khó khi dữ liệu mất cân bằng cực độ. Matrix Factorization (`R ≈ P·Qᵀ`) giảm chiều ma trận tương tác trong hệ thống gợi ý.'
      ]
    }
  ],
  B: [
    {
      title: 'NumPy & Pandas tiền xử lý dữ liệu cho AI',
      points: [
        'NumPy `axis=0` tính dọc theo từng cột (nén hàng); `axis=1` tính ngang theo từng hàng (nén cột). Dùng `np.argmax(probs, axis=1)` để lấy nhãn dự đoán từ đầu ra Softmax.',
        'Broadcasting & `keepdims=True`: Hai chiều tương thích nếu bằng nhau hoặc một trong hai bằng 1 (so khớp từ chiều cuối lên đầu). VD: chuẩn hóa từng hàng ma trận `(10, 4)` phải viết `X - X.mean(axis=1, keepdims=True)` để giữ shape `(10, 1)`.',
        'Phép toán & biến đổi mảng ML: `A * B` là nhân từng phần tử (Hadamard), còn `A @ B` / `np.matmul` là nhân ma trận chuẩn; `X.reshape(batch, -1)` tự suy ra chiều trải phẳng; `a[1:, :2]` cắt mảng 2D; Boolean masking `x[x < 0] = 0` (chính là ReLU); `vstack` ghép dọc (`axis=0`) và `hstack` ghép ngang (`axis=1`).',
        'Vectorization: `ndarray` lưu liên tiếp cùng kiểu dữ liệu trong bộ nhớ C và thực thi bằng BLAS/SIMD nên nhanh hơn vòng lặp `for` thuần của Python hàng chục đến hàng trăm lần.',
        'Pandas `loc` truy cập theo nhãn (inclusive cả 2 đầu), còn `iloc` truy cập theo vị trí nguyên (exclusive đầu cuối). Ghép bảng đặc trưng dùng `pd.merge(..., how="left")`, tạo feature theo nhóm bằng `groupby(...).transform("mean")`, lọc trùng bản ghi mới nhất bằng `drop_duplicates(subset=[...], keep="last")`.',
        'Xử lý `NaN`: `dropna()` xóa dòng/cột thiếu, `fillna()` điền giá trị (mean/median/mode). Lưu ý: `np.nan == np.nan` trả về `False`, phải kiểm tra bằng `isna()`.'
      ]
    },
    {
      title: 'Scikit-Learn, Data Leakage, Mất cân bằng & NLP cơ bản',
      points: [
        'Data Leakage: Tuyệt đối KHÔNG gọi `fit()` (của Scaler, Imputer, Vectorizer, PCA) trên toàn bộ tập dữ liệu trước khi chia `train_test_split`. Quy tắc vàng: `fit_transform(X_train)` rồi chỉ `transform(X_test)` (gói trong `sklearn.pipeline.Pipeline`).',
        'Mã hóa & Mất cân bằng: Biến phân loại không có thứ tự dùng **One-Hot Encoding** cho mô hình tuyến tính/KNN (tránh áp đặt thứ tự giả của Label Encoding). Kỹ thuật sinh mẫu **SMOTE** chỉ được áp dụng trên tập `train` SAU khi tách `test`.',
        'Bag-of-Words (BoW / `CountVectorizer`) chỉ đếm tần suất từ; **TF-IDF** giảm trọng số các từ phổ biến ở hầu hết tài liệu và tăng trọng số từ đặc trưng.',
        'Cả BoW và TF-IDF đều bỏ qua thứ tự từ và ngữ nghĩa sâu — muốn hiểu ngữ cảnh cần Embedding / Transformer.'
      ]
    },
    {
      title: 'Kỹ thuật hệ thống AI: Idempotency, PySpark, Docker & SRE cho LLM',
      points: [
        'Idempotency (Tính bất biến/độc đẳng): Chạy lại pipeline ETL nạp dữ liệu huấn luyện hoặc retry API nhiều lần vẫn cho đúng 1 trạng thái dữ liệu, không tạo bản ghi trùng (dùng `UPSERT/MERGE`, overwrite partition hoặc `idempotency_key`).',
        'PySpark cho Big Data AI: Các phép biến đổi (`filter`, `groupBy`, `join`) là Lazy Evaluation; TUYỆT ĐỐI tránh gọi `.collect()` trên bảng hàng chục triệu dòng vì sẽ kéo hết về RAM Driver gây OutOfMemoryError.',
        'SRE cho LLM API: Khi gặp `429 Rate Limit` / `503`, dùng Retry theo **Exponential Backoff + Jitter** (tránh hiệu ứng bầy đàn Thundering Herd); dùng **Circuit Breaker** để ngắt tạm thời và chuyển sang fallback khi dịch vụ AI đích bị treo.',
        'MLOps & Testing: Đóng gói **Docker** + khóa phiên bản CUDA/thư viện để tái lập môi trường huấn luyện/serving; dùng **Mock** giả lập phản hồi LLM API trong Unit Test CI/CD và tách riêng bộ LLM Eval.'
      ]
    }
  ],
  C: [
    {
      title: 'Bản đồ nhanh & Công thức các thuật toán Machine Learning cơ bản',
      points: [
        '**Linear Regression** (Hồi quy liên tục): `MAE = (1/n)∑|y - ŷ|`, `MSE = (1/n)∑(y - ŷ)²` (phạt ngoại lai mạnh hơn MAE). **Logistic Regression**: `P(y=1|x) = σ(wx + b)` — nâng ngưỡng phân loại từ `0.5` lên `0.8` thường làm **Precision tăng, Recall giảm**. **Softmax Regression** cho phân loại đa lớp.',
        '**KNN:** Học lười (lazy learning), phân loại theo đa số `K` láng giềng gần nhất (Euclid/Manhattan), BẮT BUỘC chuẩn hóa đặc trưng. `K = 1` quá nhỏ → dễ Overfitting (nhạy nhiễu); `K` quá lớn → Underfitting.',
        '**Naive Bayes:** Giả định đặc trưng độc lập có điều kiện theo nhãn; chạy rất nhanh, kết hợp **Laplace Smoothing (+1)** tránh lỗi xác suất 0, làm baseline mạnh cho văn bản/spam.',
        '**Decision Tree, Random Forest & XGBoost:** Không cần scale dữ liệu. Cây CART chia nhánh theo độ vẩn đục **Gini = 1 - ∑ pᵢ²** (hoặc Entropy). Random Forest (Bagging) giảm Variance; XGBoost/LightGBM (Boosting) giảm Bias, rất mạnh cho dữ liệu bảng.',
        '**SVM & K-Means & Cross-Validation:** SVM tối đa hóa lề (margin), tham số phạt **`C` càng lớn → lề càng hẹp → dễ Overfitting**; Kernel RBF xử lý phi tuyến; cần scale dữ liệu. K-Means (Unsupervised) cập nhật tâm cụm bằng trung bình cộng tọa độ từng chiều, phải chọn trước `K`, nhạy với ngoại lai & khởi tạo. **K-Fold CV** (VD 5-Fold trên 1.000 mẫu): mỗi lượt train 800, val 200, chạy 5 lần lấy trung bình.'
      ]
    },
    {
      title: 'Overfitting, Bias–Variance & Regularization',
      points: [
        'Underfitting (High Bias): Lỗi cao trên cả tập train và tập test → cần tăng độ phức tạp mô hình, thêm đặc trưng có ích, giảm regularization.',
        'Overfitting (High Variance): Lỗi rất thấp trên train nhưng cao trên test → thêm dữ liệu, giảm độ phức tạp, dùng Cross-Validation, Early Stopping, Dropout (Deep Learning) hoặc Regularization.',
        'L1 Regularization (Lasso): phạt tổng |w| → đẩy nhiều trọng số về đúng 0 (giúp chọn đặc trưng / sparsity). L2 Regularization (Ridge): phạt tổng w² → co nhỏ đều các trọng số, hiếm khi về đúng 0.'
      ]
    },
    {
      title: 'Recommender Systems, Transformer & LLM (Prompt vs RAG vs Fine-tune)',
      points: [
        'Recommender Systems: Content-based (gợi ý dựa trên đặc điểm sản phẩm user thích, giảm cold-start cho item mới) vs Collaborative Filtering (dựa trên hành vi cộng đồng/Matrix Factorization, gặp vấn đề Cold-start cho user/item mới).',
        'Transformer dùng cơ chế Self-Attention xử lý song song toàn bộ chuỗi thay vì tuần tự như RNN, giúp nắm bắt phụ thuộc xa rất tốt.',
        'Temperature trong LLM: càng thấp (gần 0) câu trả lời càng ổn định, ít ngẫu nhiên; càng cao càng sáng tạo nhưng dễ lạc đề/ảo giác.',
        'Chọn kỹ thuật LLM: Prompting (thử nhanh, rẻ nhất) → RAG (cần tri thức nội bộ cập nhật liên tục, cần trích dẫn nguồn để giảm hallucination) → Fine-tuning (dạy định dạng đầu ra, văn phong hoặc tác vụ chuyên biệt ổn định; KHÔNG dùng làm kho dữ liệu đổi hàng ngày).'
      ]
    },
    {
      title: 'LLM Thực chiến (Chuẩn đề Vin): PEFT/QLoRA, RAG Triad & Model Serving',
      points: [
        'RAG Triad (3 chỉ số chấm RAG): **Context Relevance** (tìm đúng tài liệu chưa — đo Retriever), **Groundedness/Faithfulness** (trả lời có bám tài liệu, không bịa không — đo Generator), và **Answer Relevance** (trả lời có giải quyết đúng câu hỏi không). Kết hợp **Hybrid Search** (BM25 từ khóa + Vector) + Reranker cho mã lỗi/tên riêng.',
        'PEFT / LoRA & QLoRA: LoRA đóng băng trọng số gốc `W` và chỉ học ma trận adapter hạng thấp `ΔW = B·A`. **QLoRA** lượng tử hóa mô hình nền xuống 4-bit (NF4) kết hợp LoRA giúp fine-tune LLM hàng chục tỷ tham số trên 1 GPU VRAM giới hạn.',
        'Model Serving & Tối ưu độ trễ: **KV-Cache** lưu vector Key/Value token cũ giúp sinh chữ nhanh hơn (đổi VRAM lấy tốc độ); **Quantization** (FP16 → INT8/INT4) giảm VRAM & chi phí serving; bật **Streaming** và tối ưu **TTFT (Time To First Token)** giúp người dùng cảm nhận chatbot phản hồi tức thì.',
        'Multi-Agent vs Workflow: Nếu quy trình có các bước cố định rõ ràng, ưu tiên Workflow xác định + Tool thay vì Multi-Agent tự do để giảm chi phí token, độ trễ và dễ debug.'
      ]
    },
    {
      title: 'Khung 5 bước Tư duy sản phẩm AI & 5 cái bẫy',
      points: [
        'Bước 1 (Bài toán & Có cần AI không?): Làm rõ người dùng, nỗi đau và mục tiêu kinh doanh. Kiểm tra xem rule-based (`if-else`/SQL) có giải được 80% không trước khi dùng AI.',
        'Bước 2 (AI Framing & Dữ liệu): Biến bài toán kinh doanh thành Phân loại/Hồi quy/Xếp hạng/RAG; chỉ rõ nguồn dữ liệu, cách gán nhãn và phương án xử lý Cold-start.',
        'Bước 3 (2 tầng Metrics + Guardrail): Tách rõ Business Metric (Conversion, Retention, Deflection, CSAT, ROI), Model Metric (Precision vs Recall tùy chi phí FP/FN) và Guardrail Metric (Latency, Cost/query, tỷ lệ khiếu nại).',
        'Bước 4 (UX khi AI sai & An toàn): Thiết kế Human-in-the-loop cho ca rủi ro cao, ngưỡng tin cậy + fallback an toàn, trích dẫn nguồn và nút feedback để tạo vòng lặp cải thiện dữ liệu.',
        'Bước 5 (Triển khai MVP & Kiểm chứng): Làm baseline trước, chạy Shadow Mode rồi A/B Testing (5–10% traffic), theo dõi Data Drift sau khi launch.'
      ]
    }
  ],
  D: [
    {
      title: 'Đạo đức AI (AI Ethics), Bảo mật LLM & Pháp lý',
      points: [
        'Thiên vị thuật toán (Bias & Fairness): Ngay cả khi xóa cột "giới tính/độ tuổi", model vẫn có thể học gián tiếp qua biến đại diện (proxy variables như mã vùng, tên trường). Phải kiểm tra công bằng theo từng nhóm con (subgroup metrics).',
        'Quyền riêng tư (Privacy, PII & DP-SGD): Không gửi PII thẳng qua API công cộng. Khi huấn luyện trên dữ liệu nhạy cảm, **Differential Privacy (DP-SGD)** cắt ngưỡng gradient + cộng nhiễu có kiểm soát để ngăn suy ngược thông tin cá nhân.',
        'An toàn LLM (LLM Security): Chống **Direct & Indirect Prompt Injection** bằng kiến trúc nhiều lớp — không nhét bí mật vào System Prompt, tách vùng dữ liệu không tin cậy, áp dụng nguyên tắc **Đặc quyền tối thiểu (Least Privilege)** cho Tool/Agent và lớp kiểm chứng chéo (**Verifier**) ở lĩnh vực y tế/tài chính.',
        'Minh bạch, Bản quyền & Trách nhiệm giải trình: Tuân thủ **Right to be Informed** (báo rõ cho người dùng khi đang chat với AI); dùng **Explainability (SHAP/LIME)** ở lĩnh vực rủi ro cao; giải quyết **Shadow AI** bằng chính sách + cung cấp công cụ AI doanh nghiệp an toàn.'
      ]
    },
    {
      title: 'Xử lý sự cố & Quản trị mô hình AI thực chiến',
      points: [
        'Khi mô hình AI chưa đạt ngưỡng an toàn sát ngày ra mắt (VD: chatbot ảo giác 12%): Minh bạch báo cáo rủi ro kèm số liệu định lượng, đề xuất phương án giảm rủi ro (fallback luồng nhạy cảm sang nhân viên / shadow mode / human review) thay vì đẩy ẩu lên production.',
        'Khi phát hiện lỗi Data Leakage hoặc rò rỉ dữ liệu sau khi báo cáo: Chủ động đính chính con số trung thực ngay lập tức kèm nguyên nhân gốc và kế hoạch khắc phục.',
        'Giao tiếp với Stakeholder không rành kỹ thuật: Dịch chỉ số kỹ thuật (F1, Recall, Latency) sang tác động kinh doanh và thiết kế quy trình xử lý phần sai số thay vì hứa hẹn AI đạt 100%.'
      ]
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
