window.EXAM_DATA = window.EXAM_DATA || {};

// Bộ mở rộng 26 bài tập thực tính Module A:
// 12 Ma trận (MA01-MA12) + 10 Xác suất cho AI (PA01-PA10) + 4 Giải tích/Tối ưu AI (CA01-CA04)
window.EXAM_DATA.QUESTIONS_DRILL_A = [
  // ==================== 12 BÀI TẬP MA TRẬN ====================
  {
    id: 'MA01',
    module: 'A',
    coreGroup: 'matrix',
    topic: 'Tính toán ma trận: Nhân (2×3) × (3×2)',
    difficulty: 'Cơ bản',
    question: 'Tính tích hai ma trận A (2×3) và B (3×2) dưới đây. Kết quả A × B bằng ma trận nào?',
    code: 'A = [[1,  2, 0],      B = [[2,  1],\n     [3, -1, 2]]           [0,  3],\n                           [1, -1]]',
    options: [
      '[[2, 7], [4, -2]]',
      '[[2, 7], [8, -2]]',
      '[[7, 2], [-2, 8]]',
      '[[2, 6], [8, 2]]'
    ],
    answer: 1,
    explanation: 'Hàng 1×Cột 1 = 1·2+2·0+0·1 = 2; Hàng 1×Cột 2 = 1·1+2·3+0·(-1) = 7; Hàng 2×Cột 1 = 3·2+(-1)·0+2·1 = 8; Hàng 2×Cột 2 = 3·1+(-1)·3+2·(-1) = -2 → [[2, 7], [8, -2]].'
  },
  {
    id: 'MA02',
    module: 'A',
    coreGroup: 'matrix',
    topic: 'Tính toán ma trận: Nghịch đảo 2×2 (det ≠ 1)',
    difficulty: 'Trung bình',
    question: 'Cho ma trận A = [[4, 2], [1, 3]]. Ma trận nghịch đảo A⁻¹ của A là:',
    options: [
      '[[3, -2], [-1, 4]]',
      '[[0.3, -0.2], [-0.1, 0.4]]',
      '[[0.3, 0.2], [0.1, 0.4]]',
      '[[0.4, -0.2], [-0.1, 0.3]]'
    ],
    answer: 1,
    explanation: 'det(A) = 4×3 - 2×1 = 10. Công thức A⁻¹ = (1/det) × [[d, -b], [-c, a]] = (1/10) × [[3, -2], [-1, 4]] = [[0.3, -0.2], [-0.1, 0.4]].'
  },
  {
    id: 'MA03',
    module: 'A',
    coreGroup: 'matrix',
    topic: 'Tính toán ma trận: Khai triển định thức 3×3',
    difficulty: 'Trung bình',
    question: 'Tính định thức det(A) của ma trận 3×3 dưới đây (mẹo: khai triển theo hàng 1 hoặc cột 1 có số 0):',
    code: 'A = [[1, 2, 0],\n     [3, 1, 2],\n     [0, 4, 1]]',
    options: [
      '-13',
      '5',
      '13',
      '-1'
    ],
    answer: 0,
    explanation: 'Khai triển theo hàng 1: det(A) = 1·det([[1,2],[4,1]]) - 2·det([[3,2],[0,1]]) + 0 = 1·(1 - 8) - 2·(3 - 0) = -7 - 6 = -13.'
  },
  {
    id: 'MA04',
    module: 'A',
    coreGroup: 'matrix',
    topic: 'Tính chất định thức: det(kA)',
    difficulty: 'Trung bình',
    question: 'Cho A là ma trận vuông kích thước 3×3 có det(A) = 5. Giá trị của det(2A) bằng bao nhiêu?',
    options: [
      '20',
      '10',
      '125',
      '40'
    ],
    answer: 3,
    explanation: 'Với ma trận vuông cấp n×n: det(kA) = kⁿ · det(A) vì nhân hệ số k vào tất cả n hàng. Do n = 3 nên det(2A) = 2³ × 5 = 8 × 5 = 40 (rất hay bẫy chọn 2 × 5 = 10).'
  },
  {
    id: 'MA05',
    module: 'A',
    coreGroup: 'matrix',
    topic: 'Tính chất định thức: det(Aᵀ B⁻¹)',
    difficulty: 'Trung bình',
    question: 'Cho A và B là hai ma trận vuông khả nghịch cùng kích thước thỏa mãn det(A) = 3 và det(B) = -2. Giá trị của det(Aᵀ · B⁻¹) bằng bao nhiêu?',
    options: [
      '1.5',
      '6',
      '-6',
      '-1.5'
    ],
    answer: 3,
    explanation: 'Áp dụng 3 tính chất: det(XY) = det(X)·det(Y), det(Aᵀ) = det(A) và det(B⁻¹) = 1/det(B). Vậy det(Aᵀ B⁻¹) = 3 × (1 / -2) = -1.5.'
  },
  {
    id: 'MA06',
    module: 'A',
    coreGroup: 'matrix',
    topic: 'Hệ phương trình tuyến tính Ax = b',
    difficulty: 'Cơ bản',
    question: 'Giải hệ phương trình ma trận Ax = b dưới đây. Nghiệm x = [x₁, x₂]ᵀ là:',
    code: '[[2, 1],   [x₁]   [ 5]\n [1, 3]] × [x₂] = [10]',
    options: [
      '[1, 3]ᵀ',
      '[2, 3]ᵀ',
      '[2, 1]ᵀ',
      '[3, 1]ᵀ'
    ],
    answer: 0,
    explanation: 'Hệ tương đương 2x₁ + x₂ = 5 và x₁ + 3x₂ = 10. Nhân pt(1) với 3 rồi trừ pt(2): 5x₁ = 5 → x₁ = 1 → x₂ = 3. Thử lại: 2(1)+3=5 và 1+3(3)=10.'
  },
  {
    id: 'MA07',
    module: 'A',
    coreGroup: 'matrix',
    topic: 'Chuẩn ma trận: Frobenius Norm',
    difficulty: 'Cơ bản',
    question: 'Chuẩn Frobenius của ma trận W được tính đơn giản bằng căn bậc hai tổng bình phương tất cả các phần tử: `||W||_F = √(∑ Wᵢⱼ²)`. Với `W = [[1, -2], [2, 0]]`, giá trị `||W||_F` bằng bao nhiêu?',
    options: [
      '9',
      '√5',
      '3',
      '5'
    ],
    answer: 2,
    explanation: '||W||_F = √(1² + (-2)² + 2² + 0²) = √(1 + 4 + 4 + 0) = √9 = 3. Chuẩn Frobenius chính là chuẩn L2 khi trải phẳng ma trận thành một vector.'
  },
  {
    id: 'MA08',
    module: 'A',
    coreGroup: 'matrix',
    topic: 'Phép chiếu vector (Vector Projection)',
    difficulty: 'Trung bình',
    question: 'Trong mặt phẳng tọa độ Oxy (Toán lớp 10), hình chiếu vuông góc của vector `u = (4, 2)` lên phương của vector `v = (1, 1)` (công thức `[(u·v) / (v·v)] × v`) là vector nào?',
    options: [
      '(6, 6)',
      '(3, 3)',
      '(4, 4)',
      '(2, 2)'
    ],
    answer: 1,
    explanation: 'Công thức hình chiếu: proj_v(u) = [(u · v) / (v · v)] × v. Ta có u·v = 4·1 + 2·1 = 6; v·v = 1² + 1² = 2 → hệ số = 6/2 = 3 → proj_v(u) = 3 × (1, 1) = (3, 3). Đây chính là phép chiếu dữ liệu lên trục thành phần chính trong PCA.'
  },
  {
    id: 'MA09',
    module: 'A',
    coreGroup: 'matrix',
    topic: 'PCA: Tỷ lệ phương sai giữ lại',
    difficulty: 'Cơ bản',
    question: 'Khi chạy PCA trên tập dữ liệu 3 chiều, ma trận hiệp phương sai có 3 trị riêng sắp xếp giảm dần là λ₁ = 6, λ₂ = 3, λ₃ = 1. Nếu giảm chiều từ 3D xuống 2D (chỉ giữ lại 2 thành phần chính đầu tiên), tỷ lệ tổng phương sai dữ liệu được giữ lại là bao nhiêu?',
    options: [
      '60%',
      '90%',
      '30%',
      '75%'
    ],
    answer: 1,
    explanation: 'Tổng phương sai = ∑λᵢ = 6 + 3 + 1 = 10. Giữ lại PC1 và PC2 bảo toàn (6 + 3) / 10 = 9/10 = 90% thông tin phương sai của dữ liệu gốc.'
  },
  {
    id: 'MA10',
    module: 'A',
    coreGroup: 'matrix',
    topic: 'Trị riêng ma trận đối xứng (Hiệp phương sai)',
    difficulty: 'Trung bình',
    question: 'Cho ma trận đối xứng `S = [[2, 2], [2, 5]]`. Nhẩm hai trị riêng của S (nhớ mẹo Vi-ét: tổng bằng đường chéo chính, tích bằng định thức) và cho biết S có xác định dương (cả hai trị riêng đều dương) không?',
    options: [
      'λ₁ = 6, λ₂ = 0 — Nửa xác định dương vì định thức ma trận bằng 0.',
      'λ₁ = 7, λ₂ = -1 — Không xác định vì hai trị riêng trái dấu nhau.',
      'λ₁ = 6, λ₂ = 1 — Có, xác định dương vì cả hai trị riêng dương.',
      'λ₁ = 5, λ₂ = 2 — Có, xác định dương vì trace và det đều dương.'
    ],
    answer: 2,
    explanation: 'trace(S) = 2 + 5 = 7 và det(S) = 2×5 - 2×2 = 6. Phương trình λ² - 7λ + 6 = 0 cho λ₁ = 6, λ₂ = 1. Cả hai đều dương nên S đối xứng xác định dương (PD).'
  },
  {
    id: 'MA11',
    module: 'A',
    coreGroup: 'matrix',
    topic: 'Tính chất vết ma trận (Trace)',
    difficulty: 'Trung bình',
    question: 'Với A, B là hai ma trận sao cho cả AB và BA đều là ma trận vuông xác định, phát biểu nào sau đây SAI về vết ma trận (Trace)?',
    options: [
      'trace(AB) = trace(A) · trace(B)',
      'trace(A + B) = trace(A) + trace(B) (khi cùng kích thước)',
      'trace(AB) = trace(BA) (tính bất biến vòng tròn)',
      'trace(Aᵀ) = trace(A)'
    ],
    answer: 0,
    explanation: 'Trace có tính tuyến tính và tính hoán vị vòng tròn trace(AB) = trace(BA), nhưng KHÔNG có tính nhân tách rời: nói chung trace(AB) ≠ trace(A)·trace(B) (ví dụ A = B = I₂: trace(I₂) = 2 nhưng trace(I₂·I₂) = 2 ≠ 4).'
  },
  {
    id: 'MA12',
    module: 'A',
    coreGroup: 'matrix',
    topic: 'Ma trận hiệp phương sai (Covariance Matrix)',
    difficulty: 'Nâng cao',
    question: 'Cho 3 mẫu dữ liệu 2 đặc trưng: X = [1, 2, 3] và Y = [2, 4, 6] (trung bình X̄ = 2, Ȳ = 4). Ma trận hiệp phương sai mẫu (chia n - 1 = 2) của cặp (X, Y) là:',
    options: [
      '[[1, 0], [0, 4]]',
      '[[1, 2], [2, 4]]',
      '[[2, 1], [1, 4]]',
      '[[4, 2], [2, 1]]'
    ],
    answer: 1,
    explanation: 'Độ lệch: dx = [-1, 0, 1], dy = [-2, 0, 2]. Var(X) = (1+0+1)/2 = 1; Var(Y) = (4+0+4)/2 = 4; Cov(X,Y) = ((-1)(-2)+0+1·2)/2 = 2 → Σ = [[1, 2], [2, 4]]. Chú ý det(Σ) = 0 vì Y = 2X phụ thuộc tuyến tính hoàn toàn!'
  },

  // ==================== 10 BÀI TẬP XÁC SUẤT CHO AI ====================
  {
    id: 'PA01',
    module: 'A',
    coreGroup: 'prob',
    topic: 'Xác suất: Ensemble 3 mô hình biểu quyết đa số',
    difficulty: 'Trung bình',
    question: 'Một hệ thống gộp 3 mô hình AI chạy độc lập (Ensemble), mỗi mô hình có xác suất đoán đúng là p = 0.8 (80%). Hệ thống lấy kết quả theo số đông (chỉ cần ít nhất 2 trong 3 mô hình đoán đúng). Xác suất cả hệ thống đoán đúng là bao nhiêu?',
    options: [
      '80.0%',
      '89.6%',
      '92.0%',
      '76.8%'
    ],
    answer: 1,
    explanation: 'Tính tay nhanh: P(đúng đúng 2) = 3 × (0.8)² × 0.2 = 3 × 0.64 × 0.2 = 0.384. P(đúng cả 3) = (0.8)³ = 0.64 × 0.8 = 0.512. Cộng lại: 0.384 + 0.512 = 0.896 (89.6%), cao hơn hẳn 80% của từng mô hình lẻ!'
  },
  {
    id: 'PA02',
    module: 'A',
    coreGroup: 'prob',
    topic: 'Xác suất: Biến đổi tuyến tính Kỳ vọng & Phương sai',
    difficulty: 'Cơ bản',
    question: 'Biến ngẫu nhiên X có kỳ vọng E[X] = 4 và phương sai Var(X) = 5. Khi chuẩn hóa/biến đổi tuyến tính Y = 3X + 2, giá trị E[Y] và Var(Y) lần lượt bằng bao nhiêu?',
    options: [
      'E[Y] = 14 và Var(Y) = 17',
      'E[Y] = 12 và Var(Y) = 15',
      'E[Y] = 14 và Var(Y) = 45',
      'E[Y] = 14 và Var(Y) = 15'
    ],
    answer: 2,
    explanation: 'E[aX + b] = a·E[X] + b = 3(4) + 2 = 14. Phương sai KHÔNG bị ảnh hưởng bởi phép cộng hằng số b nhưng nhân với BÌNH PHƯƠNG hệ số a: Var(aX + b) = a²·Var(X) = 3² × 5 = 45.'
  },
  {
    id: 'PA03',
    module: 'A',
    coreGroup: 'prob',
    topic: 'Xác suất & ML: Tính tay Binary Cross-Entropy',
    difficulty: 'Trung bình',
    question: 'Với một mẫu có nhãn thật y = 1, mô hình dự đoán xác suất p̂ = 0.25. Sử dụng log cơ số 2, giá trị hàm mất mát Cross-Entropy L = -[y·log₂(p̂) + (1 - y)·log₂(1 - p̂)] bằng bao nhiêu?',
    options: [
      '0.25',
      '4.00',
      '0.75',
      '2.00'
    ],
    answer: 3,
    explanation: 'Vì y = 1 nên L = -log₂(0.25) = -log₂(2⁻²) = 2.00. Khi p̂ tiến về 1 (đoán đúng tự tin) thì L → 0; khi p̂ → 0 (đoán sai mà lại cực tự tin) thì L → +∞.'
  },
  {
    id: 'PA04',
    module: 'A',
    coreGroup: 'prob',
    topic: 'Xác suất: Định lý Bayes nhiều nhánh (3 mô hình)',
    difficulty: 'Nâng cao',
    question: 'Hệ thống AI chia câu hỏi cho 3 mô hình: Mô hình A nhận 50% (tỷ lệ lỗi 2%), Mô hình B nhận 30% (tỷ lệ lỗi 10%), Mô hình C nhận 20% (tỷ lệ lỗi 5%). Khi gặp một câu trả lời bị lỗi, xác suất lỗi đó do Mô hình B gây ra bằng bao nhiêu?',
    options: [
      '30%',
      '40%',
      '60%',
      '20%'
    ],
    answer: 2,
    explanation: 'Mẹo nhẩm nhanh trên 100 câu hỏi: A nhận 50 câu → 1 câu lỗi (2% của 50); B nhận 30 câu → 3 câu lỗi (10% của 30); C nhận 20 câu → 1 câu lỗi (5% của 20). Tổng số lỗi = 1 + 3 + 1 = 5 câu → xác suất lỗi thuộc B là 3/5 = 60%!'
  },
  {
    id: 'PA05',
    module: 'A',
    coreGroup: 'prob',
    topic: 'Lý thuyết thông tin: Information Gain',
    difficulty: 'Trung bình',
    question: 'Một nút cha trong Decision Tree có 4 mẫu Dương và 4 mẫu Âm (Entropy = 1.0 bit). Nếu một điều kiện chia tách nút cha thành 2 nút con hoàn toàn thuần khiết: Nút trái (4 Dương, 0 Âm) và Nút phải (0 Dương, 4 Âm), thì Information Gain của phép chia này bằng bao nhiêu?',
    options: [
      '1.0 bit',
      '0.5 bit',
      '0.0 bit',
      '2.0 bit'
    ],
    answer: 0,
    explanation: 'Entropy của cả 2 nút con thuần khiết đều bằng 0. Information Gain = H(cha) - [0.5·H(trái) + 0.5·H(phải)] = 1.0 - 0 = 1.0 bit (mức tối đa có thể đạt được cho bài toán nhị phân).'
  },
  {
    id: 'PA06',
    module: 'A',
    coreGroup: 'prob',
    topic: 'Đánh giá y tế/AI: Sensitivity & Specificity',
    difficulty: 'Cơ bản',
    question: 'Mô hình AI chẩn đoán X-quang cho kết quả trên 300 bệnh nhân: TP = 80, FN = 20, TN = 180, FP = 20. Độ nhạy (Sensitivity / Recall) và Độ đặc hiệu (Specificity) lần lượt là:',
    options: [
      'Sensitivity = 86.7%, Specificity = 90%',
      'Sensitivity = 80%, Specificity = 80%',
      'Sensitivity = 90%, Specificity = 80%',
      'Sensitivity = 80%, Specificity = 90%'
    ],
    answer: 3,
    explanation: 'Sensitivity (TPR) = TP / (TP + FN) = 80 / 100 = 80%. Specificity (TNR) = TN / (TN + FP) = 180 / 200 = 90%.'
  },
  {
    id: 'PA07',
    module: 'A',
    coreGroup: 'prob',
    topic: 'Xác suất đầu ra: Tính tay hàm Softmax',
    difficulty: 'Trung bình',
    question: 'Tầng đầu ra của mạng phân loại 2 lớp cho 2 điểm số (logits) `z = [0, ln(3)]`. Khi đưa qua hàm Softmax `pᵢ = e^(zᵢ) / (e^(z₁) + e^(z₂))` (nhớ kiến thức lớp 12: `e⁰ = 1` và `e^(ln 3) = 3`), cặp xác suất đầu ra là:',
    options: [
      '[0.25, 0.75]',
      '[0.10, 0.90]',
      '[0.50, 0.50]',
      '[0.33, 0.67]'
    ],
    answer: 0,
    explanation: 'Ta có e⁰ = 1 và e^(ln 3) = 3. Tổng mẫu số = 1 + 3 = 4 → Softmax([0, ln 3]) = [1/4, 3/4] = [0.25, 0.75].'
  },
  {
    id: 'PA08',
    module: 'A',
    coreGroup: 'prob',
    topic: 'Phân phối Nhị thức: Kỳ vọng & Độ lệch chuẩn',
    difficulty: 'Cơ bản',
    question: 'Một bộ phân loại có độ chính xác thật p = 0.9 được kiểm thử trên n = 100 mẫu độc lập. Gọi X là số mẫu đoán đúng. Kỳ vọng E[X] và độ lệch chuẩn σ(X) lần lượt bằng bao nhiêu?',
    options: [
      'E[X] = 10 và σ(X) = 3',
      'E[X] = 90 và σ(X) = 9',
      'E[X] = 90 và σ(X) = 3',
      'E[X] = 90 và σ(X) = 10'
    ],
    answer: 2,
    explanation: 'Với X ~ Bin(n, p): E[X] = n·p = 100×0.9 = 90; Var(X) = n·p·(1 - p) = 100×0.9×0.1 = 9 → Độ lệch chuẩn σ = √9 = 3.'
  },
  {
    id: 'PA09',
    module: 'A',
    coreGroup: 'prob',
    topic: 'Chuẩn hóa Z-Score (StandardScaler)',
    difficulty: 'Cơ bản',
    question: 'Một đặc trưng đầu vào trên tập huấn luyện có trung bình μ = 70 và độ lệch chuẩn σ = 10. Sau khi chuẩn hóa bằng StandardScaler (Z-score), giá trị x = 85 sẽ chuyển thành bao nhiêu?',
    options: [
      '0.15',
      '1.50',
      '0.85',
      '15.0'
    ],
    answer: 1,
    explanation: 'Công thức Z-score: z = (x - μ) / σ = (85 - 70) / 10 = 1.50 (nằm cao hơn giá trị trung bình 1.5 độ lệch chuẩn).'
  },
  {
    id: 'PA10',
    module: 'A',
    coreGroup: 'prob',
    topic: 'Xác suất hợp biến cố & KL Divergence',
    difficulty: 'Trung bình',
    question: 'Trong học máy, độ đo KL Divergence `D_KL(P || Q)` dùng để đo mức độ khác nhau giữa phân phối xác suất thật `P` và phân phối dự đoán `Q`. Tính chất nào sau đây ĐÚNG về `D_KL(P || Q)`?',
    options: [
      'D_KL(P || Q) ≥ 0, luôn đối xứng (D_KL(P || Q) = D_KL(Q || P)) giống khoảng cách Euclid.',
      'D_KL(P || Q) ≥ 0, bằng 0 khi P = Q, và không đối xứng (D_KL(P || Q) ≠ D_KL(Q || P)).',
      'D_KL(P || Q) chỉ định nghĩa được cho phân phối rời rạc đều có cùng kỳ vọng.',
      'D_KL(P || Q) nhận giá trị trong [-1, 1] và đạt cực đại bằng 1 khi P trùng Q.'
    ],
    answer: 1,
    explanation: 'KL Divergence không phải là metric khoảng cách thực thụ vì không đối xứng (Forward KL vs Reverse KL cho hành vi khớp phân phối khác nhau), nhưng luôn không âm (bất đẳng thức Gibbs) và bằng 0 khi hai phân phối trùng nhau.'
  },

  // ==================== 4 BÀI TẬP GIẢI TÍCH & TỐI ƯU CHO AI ====================
  {
    id: 'CA01',
    module: 'A',
    coreGroup: 'calculus',
    topic: 'Hàm kích hoạt: ReLU & Dying ReLU',
    difficulty: 'Cơ bản',
    question: 'Hàm kích hoạt ReLU(z) = max(0, z) có đạo hàm bằng bao nhiêu với z > 0 và z < 0? Hiện tượng "Dying ReLU" là gì?',
    options: [
      'Đạo hàm là 1 (z > 0), -1 (z < 0); Dying ReLU là khi trọng số dao động liên tục quanh điểm 0.',
      'Đạo hàm là 0.25 (z > 0), 0 (z < 0); Dying ReLU là khi gradient bùng nổ vô hạn ở miền dương.',
      'Đạo hàm là z (z > 0), 0 (z < 0); Dying ReLU là khi đầu ra nơ-ron bão hòa ở giá trị 1.',
      'Đạo hàm là 1 (z > 0), 0 (z < 0); Dying ReLU là khi nơ-ron kẹt ở miền z < 0 làm gradient bằng 0 mãi.'
    ],
    answer: 3,
    explanation: 'Vì ReLU\'(z) = 1 khi z > 0 nên nó giảm mạnh Vanishing Gradient so với Sigmoid/Tanh. Tuy nhiên vùng z < 0 có đạo hàm đúng bằng 0 nên dễ làm "chết" nơ-ron nếu learning rate quá lớn → Leaky ReLU/GELU/SiLU khắc phục bằng độ dốc nhỏ ở miền âm.'
  },
  {
    id: 'CA02',
    module: 'A',
    coreGroup: 'calculus',
    topic: 'Tối ưu hóa: SGD vs Momentum vs Adam',
    difficulty: 'Trung bình',
    question: 'Ưu điểm chính giúp bộ tối ưu Adam (Adaptive Moment Estimation) được dùng mặc định rộng rãi khi huấn luyện Deep Learning/LLM là gì?',
    options: [
      'Tiêu tốn bộ nhớ VRAM ít hơn SGD thuần vì không cần lưu biến trạng thái giữa các bước.',
      'Đảm bảo hội tụ về cực tiểu toàn cục cho mọi mạng nơ-ron phi tuyến dù không lồi.',
      'Kết hợp Momentum (bậc 1 của gradient) và tốc độ học thích ứng từng tham số (bậc 2 kiểu RMSProp).',
      'Loại bỏ hoàn toàn bước tính gradient nhờ tìm kiếm ngẫu nhiên trên không gian trọng số.'
    ],
    answer: 2,
    explanation: 'Adam duy trì 2 trạng thái (m_t và v_t) cho mỗi tham số nên hội tụ rất nhanh và ổn định trên nhiều kiến trúc, nhưng đánh đổi là tốn thêm bộ nhớ VRAM (gấp ~2–3 lần trọng số so với SGD thuần).'
  },
  {
    id: 'CA03',
    module: 'A',
    coreGroup: 'calculus',
    topic: 'Tối ưu hóa: Learning Rate Warmup & Cosine Decay',
    difficulty: 'Trung bình',
    question: 'Khi huấn luyện Transformer/LLM, vì sao người ta thường áp dụng lịch trình tốc độ học "Warmup" (tăng nhẹ learning rate từ 0 lên mức đỉnh ở vài trăm bước đầu) rồi giảm dần (Cosine Decay)?',
    options: [
      'Tránh gradient nhiễu lớn ở bước đầu phá hỏng trạng thái optimizer, rồi giảm dần để hội tụ tinh.',
      'Giảm dung lượng VRAM của trọng số xuống một nửa trong giai đoạn khởi động mô hình.',
      'Ép learning rate tăng lên vô hạn ở giữa quá trình huấn luyện nhằm thoát khỏi cực tiểu toàn cục.',
      'Giúp mô hình bỏ qua hoàn toàn việc tính đạo hàm ở những batch đầu khi trọng số còn ngẫu nhiên.'
    ],
    answer: 0,
    explanation: 'Warmup ổn định các ước lượng phương sai ban đầu trong AdamW và LayerNorm của Transformer; Cosine Decay giúp bước nhảy nhỏ dần khi tiến gần vùng tối ưu.'
  },
  {
    id: 'CA04',
    module: 'A',
    coreGroup: 'calculus',
    topic: 'Đạo hàm hàm mất mát: MSE vs Cross-Entropy',
    difficulty: 'Trung bình',
    question: 'Với bài toán phân loại 2 lớp dùng hàm đầu ra Sigmoid `p̂ = σ(z)` (trả về xác suất từ 0 đến 1), vì sao dùng hàm mất mát Binary Cross-Entropy (BCE) lại hiệu quả hơn hẳn sai số bình phương trung bình (MSE)?',
    options: [
      'BCE + Sigmoid là hàm lồi và đạo hàm ∂L/∂z = p̂ - y không bị nhân thừa số σ\'(z) gây bão hòa chậm học.',
      'MSE tạo hàm mất mát lồi nhưng không phân biệt được chiều sai số giữa lớp dương và lớp âm.',
      'MSE không thể tính toán trên xác suất nằm trong đoạn [0, 1] do gặp lỗi chia cho 0 khi đạo hàm.',
      'BCE luôn cho giá trị mất mát nhỏ hơn MSE nên tự động giảm gấp đôi số bước huấn luyện cần thiết.'
    ],
    answer: 0,
    explanation: 'Nếu dùng MSE kết hợp Sigmoid, đạo hàm bị nhân thêm σ\'(z) = p̂(1-p̂) rất nhỏ khi p̂ gần 0 hoặc 1 (kể cả khi đoán hoàn toàn sai!), khiến mô hình học cực chậm. BCE triệt tiêu đúng thừa số σ\'(z) cho ra gradient sạch p̂ - y.'
  },
  // ==================== +16 BÀI TẬP THỰC TÍNH ĐẠO HÀM & TÍCH PHÂN (KHÔNG CẦN MÁY TÍNH) ====================
  {
    id: 'CALC01',
    module: 'A',
    coreGroup: 'calculus',
    topic: 'Đạo hàm: Hàm hợp đa thức (Toán 11–12)',
    difficulty: 'Cơ bản',
    question: 'Cho hàm số `f(x) = (2x - 1)³`. Áp dụng quy tắc đạo hàm hàm hợp `(uⁿ)\' = n·uⁿ⁻¹·u\'`, giá trị đạo hàm `f\'(1)` bằng bao nhiêu?',
    options: [
      '6',
      '3',
      '12',
      '2'
    ],
    answer: 0,
    explanation: 'Tính tay: `f\'(x) = 3(2x - 1)² · (2x - 1)\' = 3(2x - 1)² · 2 = 6(2x - 1)²`. Thay `x = 1`: `f\'(1) = 6 · (2×1 - 1)² = 6 · 1² = 6`. (Rất hay quên nhân thêm hệ số `u\' = 2` ra đáp án nhiễu 3!).'
  },
  {
    id: 'CALC02',
    module: 'A',
    coreGroup: 'calculus',
    topic: 'Đạo hàm: Hàm Logarit tự nhiên ln(u)',
    difficulty: 'Cơ bản',
    question: 'Cho hàm số `f(x) = ln(x² + 1)` (dùng công thức lớp 12: `(ln u)\' = u\' / u`). Giá trị đạo hàm `f\'(1)` bằng bao nhiêu?',
    options: [
      '0.5',
      '1',
      '2',
      '0'
    ],
    answer: 1,
    explanation: 'Tính tay: `f\'(x) = (x² + 1)\' / (x² + 1) = 2x / (x² + 1)`. Thay `x = 1`: `f\'(1) = (2 × 1) / (1² + 1) = 2 / 2 = 1`.'
  },
  {
    id: 'CALC03',
    module: 'A',
    coreGroup: 'calculus',
    topic: 'Đạo hàm: Quy tắc tích & Hàm mũ e^x',
    difficulty: 'Trung bình',
    question: 'Cho hàm số `f(x) = x · e^(x - 1)`. Áp dụng quy tắc đạo hàm của tích `(u·v)\' = u\'v + uv\'` (nhớ `e⁰ = 1`), giá trị `f\'(1)` bằng bao nhiêu?',
    options: [
      '1',
      'e',
      '2',
      '0'
    ],
    answer: 2,
    explanation: 'Tính tay: `f\'(x) = 1 · e^(x - 1) + x · e^(x - 1) = (1 + x) · e^(x - 1)`. Thay `x = 1`: `f\'(1) = (1 + 1) · e⁰ = 2 × 1 = 2`.'
  },
  {
    id: 'CALC04',
    module: 'A',
    coreGroup: 'calculus',
    topic: 'Đạo hàm: Tìm điểm cực tiểu hàm lỗi L(w)',
    difficulty: 'Cơ bản',
    question: 'Hàm mất mát (Loss) một biến có dạng `L(w) = 3w² - 12w + 7`. Trọng số `w*` làm `L(w)` đạt giá trị nhỏ nhất và giá trị nhỏ nhất `L(w*)` lần lượt là:',
    options: [
      'w* = 4 và L(w*) = 7',
      'w* = -2 và L(w*) = 43',
      'w* = 2 và L(w*) = 5',
      'w* = 2 và L(w*) = -5'
    ],
    answer: 3,
    explanation: 'Giải phương trình đạo hàm bằng 0: `L\'(w) = 6w - 12 = 0 → w* = 2`. Vì `L\'\'(w) = 6 > 0` nên `w* = 2` chắc chắn là cực tiểu toàn cục. Thay vào: `L(2) = 3(4) - 12(2) + 7 = 12 - 24 + 7 = -5`.'
  },
  {
    id: 'CALC05',
    module: 'A',
    coreGroup: 'calculus',
    topic: 'Đạo hàm riêng & Vector Gradient ∇f',
    difficulty: 'Cơ bản',
    question: 'Cho hàm hai biến `f(x, y) = x²y + 3y² - 2x`. Tính đạo hàm riêng theo `x` (coi `y` là hằng số) và theo `y` (coi `x` là hằng số) để tìm vector Gradient `∇f(2, 1)`:',
    options: [
      '(2, 10)',
      '(4, 10)',
      '(2, 6)',
      '(6, 8)'
    ],
    answer: 0,
    explanation: '`∂f/∂x = 2xy - 2` → tại `(2, 1)` bằng `2(2)(1) - 2 = 2`. `∂f/∂y = x² + 6y` → tại `(2, 1)` bằng `2² + 6(1) = 4 + 6 = 10`. Vậy `∇f(2, 1) = (2, 10)`.'
  },
  {
    id: 'CALC06',
    module: 'A',
    coreGroup: 'calculus',
    topic: 'Đạo hàm: Chain Rule (Lan truyền ngược 2 tầng)',
    difficulty: 'Trung bình',
    question: 'Xét chuỗi tính toán 2 bước giống mạng nơ-ron: `u = 2x + 1` và `y = u³`. Áp dụng quy tắc dây chuyền `dy/dx = (dy/du) · (du/dx)`, giá trị `dy/dx` tại `x = 1` bằng bao nhiêu?',
    options: [
      '27',
      '54',
      '18',
      '12'
    ],
    answer: 1,
    explanation: 'Tại `x = 1` ta có `u = 2(1) + 1 = 3`. Tính từng mắt xích: `dy/du = 3u² = 3 × 3² = 27` và `du/dx = 2`. Nhân lại: `dy/dx = 27 × 2 = 54`.'
  },
  {
    id: 'CALC07',
    module: 'A',
    coreGroup: 'calculus',
    topic: 'Đạo hàm hàm kích hoạt Leaky ReLU',
    difficulty: 'Cơ bản',
    question: 'Hàm kích hoạt `LeakyReLU(z)` được định nghĩa bằng `z` nếu `z ≥ 0` và bằng `0.1z` nếu `z < 0`. Giá trị đạo hàm tại `z = -5` và `z = 3` lần lượt là:',
    options: [
      '0 và 1',
      '-0.5 và 3',
      '0.1 và 1',
      '-0.1 và 1'
    ],
    answer: 2,
    explanation: 'Ở nhánh âm `z < 0`: `(0.1z)\' = 0.1` (khác 0, giúp khắc phục lỗi "chết nơ-ron" Dying ReLU). Ở nhánh dương `z > 0`: `(z)\' = 1`. Vậy đạo hàm tại `-5` và `3` là `0.1` và `1`.'
  },
  {
    id: 'CALC08',
    module: 'A',
    coreGroup: 'calculus',
    topic: 'Đạo hàm riêng của hàm mất mát Hồi quy (w, b)',
    difficulty: 'Trung bình',
    question: 'Với 1 mẫu dữ liệu `(x = 3, y = 10)` và hàm sai số bình phương `L(w, b) = (w·x + b - y)²`. Tại điểm `w = 2, b = 1`, cặp đạo hàm riêng `(∂L/∂w, ∂L/∂b)` bằng bao nhiêu?',
    options: [
      '(-9, -3)',
      '(18, 6)',
      '(-6, -18)',
      '(-18, -6)'
    ],
    answer: 3,
    explanation: 'Tính dự đoán `ŷ = 2×3 + 1 = 7` → sai số `e = ŷ - y = 7 - 10 = -3`. Theo Chain Rule: `∂L/∂b = 2·e = 2(-3) = -6`; `∂L/∂w = 2·e·x = 2(-3)(3) = -18`. Vậy `(∂L/∂w, ∂L/∂b) = (-18, -6)`.'
  },
  {
    id: 'CALC09',
    module: 'A',
    coreGroup: 'calculus',
    topic: 'Tích phân xác định đa thức (Toán 12)',
    difficulty: 'Cơ bản',
    question: 'Tính tay giá trị tích phân xác định `I = ∫₀² (3x² + 2x) dx`:',
    options: [
      '12',
      '10',
      '16',
      '8'
    ],
    answer: 0,
    explanation: 'Tìm nguyên hàm: `∫(3x² + 2x) dx = x³ + x²`. Thế cận từ `0` đến `2`: `(2³ + 2²) - (0³ + 0²) = (8 + 4) - 0 = 12`.'
  },
  {
    id: 'CALC10',
    module: 'A',
    coreGroup: 'calculus',
    topic: 'Tích phân hàm phân thức 1/x (Toán 12)',
    difficulty: 'Cơ bản',
    question: 'Biết nguyên hàm của `1/x` là `ln|x|` (với `x > 0`), giá trị tích phân `I = ∫₁^(e²) (1/x) dx` bằng bao nhiêu?',
    options: [
      'e² - 1',
      '2',
      '1',
      '2e'
    ],
    answer: 1,
    explanation: 'Thế cận: `I = [ln(x)]₁^(e²) = ln(e²) - ln(1) = 2 - 0 = 2` (nhớ kiến thức lớp 12: `ln(eᵏ) = k` và `ln(1) = 0`).'
  },
  {
    id: 'CALC11',
    module: 'A',
    coreGroup: 'calculus',
    topic: 'Tích phân phương pháp đổi biến số (Toán 12)',
    difficulty: 'Trung bình',
    question: 'Tính giá trị tích phân `I = ∫₀¹ 3x² · (x³ + 1) dx` bằng cách đặt ẩn phụ `u = x³ + 1`:',
    options: [
      '1.0',
      '2.0',
      '1.5',
      '3.0'
    ],
    answer: 2,
    explanation: 'Đặt `u = x³ + 1` → `du = 3x² dx`. Đổi cận: `x = 0 → u = 1`; `x = 1 → u = 2`. Tích phân thành `∫₁² u du = [u² / 2]₁² = (2² - 1²) / 2 = 3 / 2 = 1.5`.'
  },
  {
    id: 'CALC12',
    module: 'A',
    coreGroup: 'calculus',
    topic: 'Tích phân hàm mũ e^x (Toán 12)',
    difficulty: 'Cơ bản',
    question: 'Tính nhẩm giá trị tích phân `I = ∫₀^(ln 5) eˣ dx` (nhớ `e^(ln a) = a` và `e⁰ = 1`):',
    options: [
      '5',
      'ln 5',
      '6',
      '4'
    ],
    answer: 3,
    explanation: 'Nguyên hàm của `eˣ` là chính `eˣ`. Thế cận: `[eˣ]₀^(ln 5) = e^(ln 5) - e⁰ = 5 - 1 = 4`.'
  },
  {
    id: 'CALC13',
    module: 'A',
    coreGroup: 'calculus',
    topic: 'Tích phân diện tích dưới đường cong (Tính tay ROC-AUC)',
    difficulty: 'Trung bình',
    question: 'Chỉ số ROC-AUC trong đánh giá mô hình AI chính là tích phân (diện tích) nằm dưới đường cong ROC trên đoạn `x ∈ [0, 1]`. Giả sử đường ROC là đường gấp khúc nối 3 điểm `(0, 0) → (0.5, 1) → (1, 1)`. Giá trị ROC-AUC bằng bao nhiêu?',
    options: [
      '0.75',
      '0.50',
      '0.85',
      '1.00'
    ],
    answer: 0,
    explanation: 'Chia vùng dưới đường gấp khúc thành 2 hình phẳng cơ bản: đoạn `[0, 0.5]` là tam giác vuông có diện tích `½ × 0.5 × 1 = 0.25`; đoạn `[0.5, 1]` là hình chữ nhật có diện tích `0.5 × 1 = 0.50`. Cộng lại: `ROC-AUC = 0.25 + 0.50 = 0.75`.'
  },
  {
    id: 'CALC14',
    module: 'A',
    coreGroup: 'calculus',
    topic: 'Tích phân xác suất: Tìm hằng số hàm mật độ (PDF)',
    difficulty: 'Trung bình',
    question: 'Biến ngẫu nhiên liên tục `X` có hàm mật độ xác suất `f(x) = c · x²` trên đoạn `[0, 2]` (và `f(x) = 0` ngoài đoạn đó). Để `f(x)` là hàm mật độ hợp lệ (`∫ f(x) dx = 1`), hằng số `c` phải bằng bao nhiêu?',
    options: [
      '1/8',
      '3/8',
      '3/4',
      '1/4'
    ],
    answer: 1,
    explanation: 'Tính tích phân toàn phần: `∫₀² c·x² dx = c · [x³/3]₀² = c · (8/3) = 1`. Suy ra `c = 3/8`.'
  },
  {
    id: 'CALC15',
    module: 'A',
    coreGroup: 'calculus',
    topic: 'Tích phân xác suất: Kỳ vọng E[X] của phân phối đều',
    difficulty: 'Cơ bản',
    question: 'Biến ngẫu nhiên `X` có hàm mật độ đều `f(x) = 1/4` trên đoạn `[0, 4]` (bằng `0` ngoài đoạn đó). Dùng tích phân `E[X] = ∫₀⁴ x·f(x) dx` và `P(1 ≤ X ≤ 3) = ∫₁³ f(x) dx`, cặp giá trị `(E[X], P(1 ≤ X ≤ 3))` là:',
    options: [
      '(4, 0.5)',
      '(2, 0.25)',
      '(2, 0.5)',
      '(1, 0.75)'
    ],
    answer: 2,
    explanation: 'Kỳ vọng `E[X] = ∫₀⁴ (x / 4) dx = [x² / 8]₀⁴ = 16 / 8 = 2` (đúng là trung điểm đoạn `[0, 4]`). Xác suất `P(1 ≤ X ≤ 3) = ∫₁³ (1/4) dx = (3 - 1) / 4 = 2/4 = 0.5`.'
  },
  {
    id: 'CALC16',
    module: 'A',
    coreGroup: 'calculus',
    topic: 'Định lý cơ bản Giải tích: Đạo hàm của Tích phân',
    difficulty: 'Trung bình',
    question: 'Cho hàm tích phân `F(x) = ∫₀ˣ (4t + 1) dt`. Giá trị đạo hàm `F\'(2)` và giá trị hàm `F(2)` lần lượt bằng bao nhiêu?',
    options: [
      'F\'(2) = 10 và F(2) = 9',
      'F\'(2) = 8 và F(2) = 10',
      'F\'(2) = 9 và F(2) = 8',
      'F\'(2) = 9 và F(2) = 10'
    ],
    answer: 3,
    explanation: 'Theo Định lý cơ bản của Giải tích, đạo hàm của tích phân cận trên `x` trả lại đúng hàm dưới dấu tích phân: `F\'(x) = 4x + 1 → F\'(2) = 4(2) + 1 = 9`. Tính trực tiếp: `F(2) = [2t² + t]₀² = 2(4) + 2 = 10`.'
  }
];
