window.EXAM_DATA = window.EXAM_DATA || {};

// Bộ 19 câu thực tính trọng tâm: Tính toán Ma trận (6), Xác suất (6), Thuật toán ML cơ bản (7)
window.EXAM_DATA.QUESTIONS_CORE = [
  // ==================== TÍNH TOÁN MA TRẬN (6 CÂU — MODULE A) ====================
  {
    id: 'M01',
    module: 'A',
    coreGroup: 'matrix',
    topic: 'Tính toán ma trận: Tầng Linear (Wx + b)',
    difficulty: 'Cơ bản',
    question: 'Trong một tầng tuyến tính của mạng nơ-ron `y = Wx + b`, cho ma trận trọng số W, vector đầu vào x và bias b như sau. Vector đầu ra y bằng bao nhiêu?',
    code: 'W = [[1, -1, 2],      x = [2, 1, 3]ᵀ\n     [0,  3, 1]]      b = [1, -2]ᵀ',
    options: [
      '[8, 8]ᵀ',
      '[7, 6]ᵀ',
      '[6, 8]ᵀ',
      '[8, 4]ᵀ'
    ],
    answer: 3,
    explanation: 'Tính Wx: hàng 1 = 1×2 + (-1)×1 + 2×3 = 7; hàng 2 = 0×2 + 3×1 + 1×3 = 6. Cộng thêm bias b = [1, -2]ᵀ → y = [7 + 1, 6 - 2]ᵀ = [8, 4]ᵀ.'
  },
  {
    id: 'M02',
    module: 'A',
    coreGroup: 'matrix',
    topic: 'Tính toán ma trận: Ma trận nghịch đảo 2×2',
    difficulty: 'Cơ bản',
    question: 'Cho ma trận A = [[3, 1], [5, 2]]. Ma trận nghịch đảo A⁻¹ của A là:',
    options: [
      '[[2, -1], [-5, 3]]',
      '[[2, 1], [5, 3]]',
      'Không tồn tại ma trận nghịch đảo',
      '[[3, -1], [-5, 2]]'
    ],
    answer: 0,
    explanation: 'Định thức det(A) = 3×2 - 1×5 = 1 ≠ 0. Công thức nghịch đảo 2×2: A⁻¹ = (1/det) × [[d, -b], [-c, a]] = [[2, -1], [-5, 3]]. Kiểm tra nhanh: A × A⁻¹ = [[6-5, -3+3], [10-10, -5+6]] = I₂.'
  },
  {
    id: 'M03',
    module: 'A',
    coreGroup: 'matrix',
    topic: 'Tính toán ma trận: Ma trận Gram (AᵀA)',
    difficulty: 'Trung bình',
    question: 'Cho ma trận đặc trưng A kích thước 3×2 như dưới đây. Kết quả của tích ma trận Aᵀ × A (thường dùng trong PCA và Normal Equation) là:',
    code: 'A = [[1, 0],\n     [1, 1],\n     [0, 1]]',
    options: [
      '[[2, 0], [0, 2]]',
      '[[2, 1], [1, 2]]',
      '[[1, 1, 0], [1, 2, 1], [0, 1, 1]]',
      '[[1, 1], [1, 1]]'
    ],
    answer: 1,
    explanation: 'Aᵀ có kích thước (2×3) = [[1, 1, 0], [0, 1, 1]]. Nhân Aᵀ(2×3) × A(3×2) ra ma trận đối xứng (2×2): phần tử (0,0) = 1²+1²+0² = 2; (0,1) = 1×0+1×1+0×1 = 1; (1,0) = 1; (1,1) = 0²+1²+1² = 2 → [[2, 1], [1, 2]].'
  },
  {
    id: 'M04',
    module: 'A',
    coreGroup: 'matrix',
    topic: 'Tính toán ma trận: Định thức 3×3',
    difficulty: 'Cơ bản',
    question: 'Giá trị định thức det(A) của ma trận 3×3 dưới đây bằng bao nhiêu?',
    code: 'A = [[2,  1,  3],\n     [0,  4, -1],\n     [0,  0,  5]]',
    options: [
      '-40',
      '40',
      '11',
      '0'
    ],
    answer: 1,
    explanation: 'A là ma trận tam giác trên (toàn bộ phần tử dưới đường chéo chính bằng 0). Định thức của ma trận tam giác luôn bằng tích các phần tử trên đường chéo chính: det(A) = 2 × 4 × 5 = 40.'
  },
  {
    id: 'M05',
    module: 'A',
    coreGroup: 'matrix',
    topic: 'Tính toán ma trận: Vector riêng & Trị riêng',
    difficulty: 'Trung bình',
    question: 'Cho ma trận A = [[3, 1], [0, 2]] và vector v = [1, -1]ᵀ. Phát biểu nào ĐÚNG sau khi tính tích A × v?',
    options: [
      'v là vector riêng của A ứng với trị riêng λ = 3.',
      'v là vector riêng của A ứng với trị riêng λ = 2.',
      'v không phải là vector riêng của A.',
      'v là vector riêng của A ứng với trị riêng λ = -1.'
    ],
    answer: 1,
    explanation: 'Tính trực tiếp Av = [3×1 + 1×(-1), 0×1 + 2×(-1)]ᵀ = [2, -2]ᵀ = 2 × [1, -1]ᵀ = 2v. Thỏa mãn định nghĩa Av = λv với λ = 2.'
  },
  {
    id: 'M06',
    module: 'A',
    coreGroup: 'matrix',
    topic: 'Tính toán ma trận: Tích vô hướng & Trực giao',
    difficulty: 'Cơ bản',
    question: 'Cho hai vector đặc trưng u = (2, -3, k) và v = (4, 2, -1). Giá trị của k để u và v trực giao (vuông góc) với nhau là:',
    options: [
      'k = 14',
      'k = -2',
      'k = 0',
      'k = 2'
    ],
    answer: 3,
    explanation: 'Hai vector trực giao khi và chỉ khi tích vô hướng u · v = 0. Ta có: 2×4 + (-3)×2 + k×(-1) = 8 - 6 - k = 2 - k = 0 → k = 2.'
  },

  // ==================== XÁC SUẤT CHO AI (6 CÂU — MODULE A) ====================
  {
    id: 'P01',
    module: 'A',
    coreGroup: 'prob',
    topic: 'Xác suất: Xác suất có điều kiện (Spam)',
    difficulty: 'Cơ bản',
    question: 'Trong bộ dữ liệu 200 email huấn luyện: có 50 email Spam (trong đó 40 email chứa từ "miễn phí") và 150 email Thường (trong đó 10 email chứa từ "miễn phí"). Biết một email chứa từ "miễn phí", xác suất thực nghiệm P(Spam | "miễn phí") bằng bao nhiêu?',
    options: [
      '20%',
      '80%',
      '25%',
      '90%'
    ],
    answer: 1,
    explanation: 'Tổng số email chứa từ "miễn phí" = 40 + 10 = 50 email. Trong 50 email đó có 40 email là Spam → P(Spam | "miễn phí") = 40 / 50 = 0.80 (80%).'
  },
  {
    id: 'P02',
    module: 'A',
    coreGroup: 'prob',
    topic: 'Xác suất: Công thức xác suất toàn phần',
    difficulty: 'Cơ bản',
    question: 'Một bộ định tuyến AI (LLM Router) chuyển 60% câu hỏi sang mô hình nhẹ (tỷ lệ trả lời đúng 80%) và 40% câu hỏi sang mô hình lớn (tỷ lệ trả lời đúng 95%). Tỷ lệ trả lời đúng tổng thể của toàn hệ thống là bao nhiêu?',
    options: [
      '87.5%',
      '86.0%',
      '90.0%',
      '84.0%'
    ],
    answer: 1,
    explanation: 'Áp dụng công thức xác suất toàn phần: P(Đúng) = P(Nhẹ)·P(Đúng|Nhẹ) + P(Lớn)·P(Đúng|Lớn) = 0.60 × 0.80 + 0.40 × 0.95 = 0.48 + 0.38 = 0.86 (86%).'
  },
  {
    id: 'P03',
    module: 'A',
    coreGroup: 'prob',
    topic: 'Xác suất: Phân phối Nhị thức (Binomial)',
    difficulty: 'Trung bình',
    question: 'Một mô hình phân loại ảnh có xác suất nhận diện đúng mỗi ảnh độc lập là p = 0.8. Khi chạy thử trên 3 ảnh độc lập, xác suất mô hình nhận diện đúng ĐÚNG 2 ảnh là bao nhiêu?',
    options: [
      '0.384',
      '0.512',
      '0.128',
      '0.640'
    ],
    answer: 0,
    explanation: 'Phân phối nhị thức Bin(n=3, p=0.8): P(X = 2) = C(3, 2) × (0.8)² × (1 - 0.8)¹ = 3 × 0.64 × 0.2 = 0.384 (38.4%).'
  },
  {
    id: 'P04',
    module: 'A',
    coreGroup: 'prob',
    topic: 'Xác suất: Kỳ vọng & Phương sai rời rạc',
    difficulty: 'Trung bình',
    question: 'Biến ngẫu nhiên rời rạc X biểu thị số lỗi trong một phiên suy luận, nhận các giá trị {0, 1, 2} với xác suất lần lượt là {0.2, 0.5, 0.3}. Kỳ vọng E[X] và phương sai Var(X) bằng bao nhiêu?',
    options: [
      'E[X] = 1.1, Var(X) = 0.49',
      'E[X] = 1.1, Var(X) = 1.70',
      'E[X] = 1.2, Var(X) = 0.44',
      'E[X] = 1.0, Var(X) = 0.50'
    ],
    answer: 0,
    explanation: 'E[X] = 0(0.2) + 1(0.5) + 2(0.3) = 1.1. E[X²] = 0²(0.2) + 1²(0.5) + 2²(0.3) = 1.7. Var(X) = E[X²] - (E[X])² = 1.7 - 1.1² = 1.7 - 1.21 = 0.49.'
  },
  {
    id: 'P05',
    module: 'A',
    coreGroup: 'prob',
    topic: 'Xác suất: Naive Bayes & Laplace Smoothing',
    difficulty: 'Trung bình',
    question: 'Khi phân loại văn bản bằng Naive Bayes, nếu câu cần dự đoán chứa một từ chưa từng xuất hiện trong lớp Spam ở tập huấn luyện (xác suất ước lượng bằng 0), điều gì xảy ra và kỹ thuật Laplace Smoothing (+1) giải quyết thế nào?',
    options: [
      'Từ lạ tự động bị bỏ qua khỏi phép nhân; Laplace Smoothing chỉ dùng để giảm kích thước từ điển.',
      'Tích xác suất của lớp Spam rơi về 0; Laplace Smoothing cộng hằng số α vào tử và α·|V| vào mẫu.',
      'Tích xác suất của lớp Spam tăng vọt lên 1; Laplace Smoothing trừ hằng số α để chuẩn hóa lại.',
      'Mô hình gán mặc định nhãn Spam; Laplace Smoothing thay thế từ lạ bằng từ xuất hiện nhiều nhất.'
    ],
    answer: 1,
    explanation: 'Trong Naive Bayes, P(Spam | x) ∝ P(Spam) · ∏ P(wᵢ | Spam). Chỉ cần một từ có P(wᵢ | Spam) = 0 sẽ kéo cả tích về 0 (Zero-Frequency Problem). Laplace Smoothing tránh triệt để lỗi này.'
  },
  {
    id: 'P06',
    module: 'A',
    coreGroup: 'prob',
    topic: 'Xác suất & Lý thuyết thông tin: Entropy',
    difficulty: 'Cơ bản',
    question: 'Trong thuật toán Cây quyết định (Decision Tree), một nút chứa đúng 5 mẫu lớp Dương và 5 mẫu lớp Âm (tỷ lệ 50% – 50%). Giá trị Entropy H = -∑ pᵢ log₂(pᵢ) của nút này bằng bao nhiêu?',
    options: [
      '0.0 bit',
      '2.0 bit',
      '0.5 bit',
      '1.0 bit'
    ],
    answer: 3,
    explanation: 'H = -(0.5 · log₂(0.5) + 0.5 · log₂(0.5)) = -(0.5 × (-1) + 0.5 × (-1)) = 1.0 bit. Đây là độ hỗn loạn lớn nhất có thể với bài toán 2 lớp; nút thuần khiết 100% một lớp có Entropy = 0.'
  },

  // ==================== THUẬT TOÁN MACHINE LEARNING CƠ BẢN (7 CÂU — MODULE C) ====================
  {
    id: 'ML01',
    module: 'C',
    coreGroup: 'ml-basic',
    topic: 'ML cơ bản: Linear Regression (MSE & MAE)',
    difficulty: 'Cơ bản',
    question: 'Một mô hình hồi quy tuyến tính dự đoán trên 4 mẫu có giá trị thật `y = [2, 5, 7, 10]` và giá trị dự đoán `ŷ = [3, 3, 7, 9]`. Giá trị sai số tuyệt đối trung bình (MAE) và sai số bình phương trung bình (MSE) lần lượt là:',
    options: [
      'MAE = 4.0 và MSE = 6.0',
      'MAE = 1.0 và MSE = 1.5',
      'MAE = 1.5 và MSE = 1.0',
      'MAE = 1.0 và MSE = 1.0'
    ],
    answer: 1,
    explanation: 'Tính tay siêu gọn trên 4 mẫu: Độ lệch `|y - ŷ| = [1, 2, 0, 1]` → `MAE = (1 + 2 + 0 + 1) / 4 = 4/4 = 1.0`. Bình phương độ lệch `(y - ŷ)² = [1, 4, 0, 1]` → `MSE = (1 + 4 + 0 + 1) / 4 = 6/4 = 1.5`. MSE phạt lỗi lớn mạnh hơn MAE vì có bình phương.'
  },
  {
    id: 'ML02',
    module: 'C',
    coreGroup: 'ml-basic',
    topic: 'ML cơ bản: Logistic Regression & Ngưỡng',
    difficulty: 'Cơ bản',
    question: 'Mô hình Logistic Regression có tổ hợp tuyến tính z = 2x₁ - x₂ - 1 và xác suất đầu ra P(y=1|x) = σ(z). Tại điểm (x₁, x₂) = (1, 1), xác suất dự đoán bằng bao nhiêu; và nếu nâng ngưỡng phân loại từ 0.5 lên 0.8 thì Precision và Recall thay đổi ra sao?',
    options: [
      'σ(z) = 0.5; nâng ngưỡng lên 0.8 thường làm Precision tăng và Recall giảm.',
      'σ(z) = 1.0; nâng ngưỡng không ảnh hưởng đến Precision và Recall.',
      'σ(z) = 0.0; cả Precision và Recall đều luôn tăng lên 1.0.',
      'σ(z) = 0.5; nâng ngưỡng lên 0.8 thường làm Precision giảm và Recall tăng.'
    ],
    answer: 0,
    explanation: 'Tại (1, 1): z = 2(1) - 1 - 1 = 0 → σ(0) = 1/(1 + e⁰) = 0.5. Nâng ngưỡng lên 0.8 khiến mô hình chỉ gán nhãn dương khi rất chắc chắn → giảm FP (Precision tăng) nhưng dễ bỏ sót thêm ca dương (Recall giảm).'
  },
  {
    id: 'ML03',
    module: 'C',
    coreGroup: 'ml-basic',
    topic: 'ML cơ bản: KNN thực tính & chọn K',
    difficulty: 'Cơ bản',
    question: 'Trong mặt phẳng 2D có 4 điểm huấn luyện: (0, 0) [Lớp A], (1, 0) [Lớp A], (4, 0) [Lớp B], (4, 1) [Lớp B]. Dùng thuật toán KNN với K = 3 (khoảng cách Euclid), điểm mới P = (2, 0) thuộc lớp nào; và chọn K = 1 thường dễ gặp vấn đề gì?',
    options: [
      'Lớp B; chọn K = 1 giúp mô hình miễn nhiễm với ngoại lai.',
      'Lớp A; chọn K = 1 luôn cho độ chính xác test cao nhất.',
      'Lớp B; chọn K = 1 dễ bị Underfitting.',
      'Lớp A; chọn K = 1 dễ bị Overfitting (nhạy với điểm nhiễu).'
    ],
    answer: 3,
    explanation: 'Khoảng cách từ P(2, 0) tới (1,0)[A] là 1; tới (0,0)[A] là 2; tới (4,0)[B] là 2; tới (4,1)[B] là √5 ≈ 2.24. 3 láng giềng gần nhất gồm 2 điểm Lớp A và 1 điểm Lớp B → dự đoán Lớp A. K quá nhỏ (K=1) tạo biên quyết định gấp khúc, dễ overfit nhiễu.'
  },
  {
    id: 'ML04',
    module: 'C',
    coreGroup: 'ml-basic',
    topic: 'ML cơ bản: K-Means Clustering',
    difficulty: 'Cơ bản',
    question: 'Trong một vòng lặp thuật toán K-Means, cụm C₁ hiện gồm 3 điểm có tọa độ (1, 2), (3, 4) và (5, 6). Tọa độ tâm cụm (centroid) mới của C₁ là bao nhiêu và hạn chế chính của K-Means là gì?',
    options: [
      '(3, 4); chỉ hoạt động cho bài toán có nhãn và không cần scale dữ liệu.',
      '(9, 12); tự động xác định số cụm K tối ưu mà không cần khởi tạo.',
      '(3, 4); cần chọn trước số cụm K, nhạy với khởi tạo và ngoại lai.',
      '(4.5, 6); luôn hội tụ về đúng cực tiểu toàn cục với mọi điểm khởi tạo.'
    ],
    answer: 2,
    explanation: 'Tâm cụm mới là trung bình cộng tọa độ từng chiều: x = (1+3+5)/3 = 3, y = (2+4+6)/3 = 4 → (3, 4). K-Means cần chọn K trước (dùng Elbow/Silhouette), dùng K-Means++ để ổn định khởi tạo và phải scale đặc trưng.'
  },
  {
    id: 'ML05',
    module: 'C',
    coreGroup: 'ml-basic',
    topic: 'ML cơ bản: Decision Tree (Gini Impurity)',
    difficulty: 'Trung bình',
    question: 'Một nút trong cây quyết định (Decision Tree) chứa 8 mẫu lớp 0 và 2 mẫu lớp 1 (tổng 10 mẫu). Độ lẫn lộn Gini (công thức `Gini = 1 - ∑ pᵢ²`) của nút này bằng bao nhiêu?',
    options: [
      '0.68',
      '0.32',
      '0.50',
      '0.20'
    ],
    answer: 1,
    explanation: 'Tính nhẩm nhanh trên 10 mẫu: tỷ lệ hai lớp là `p₀ = 8/10 = 0.8` và `p₁ = 2/10 = 0.2`. Suy ra `Gini = 1 - (0.8² + 0.2²) = 1 - (0.64 + 0.04) = 1 - 0.68 = 0.32`. Nút càng lẫn lộn (50/50) thì Gini càng lớn (tối đa 0.5); nút chỉ có 1 lớp thì Gini = 0.'
  },
  {
    id: 'ML06',
    module: 'C',
    coreGroup: 'ml-basic',
    topic: 'ML cơ bản: SVM (Margin, C & Kernel)',
    difficulty: 'Trung bình',
    question: 'Trong thuật toán Support Vector Machine (SVM) với Soft Margin, khi tăng tham số phạt C lên rất lớn, điều gì xảy ra với độ rộng lề (Margin) và hành vi mô hình?',
    options: [
      'Lề (Margin) giữ nguyên độ rộng nhưng tốc độ hội tụ chậm hơn do tăng số vector hỗ trợ.',
      'Lề (Margin) hẹp lại vì phạt rất nặng điểm sai trên train, dễ gây Overfitting.',
      'Lề (Margin) rộng ra tối đa vì chấp nhận nhiều điểm vi phạm, dễ gây Underfitting.',
      'Lề (Margin) biến mất và mô hình chuyển thành hồi quy tuyến tính không có ràng buộc.'
    ],
    answer: 1,
    explanation: 'Trong SVM, C kiểm soát đánh đổi giữa độ rộng lề và lỗi huấn luyện: C lớn (ít regularization) ép phân loại đúng sát cả điểm nhiễu làm lề hẹp và dễ overfit; C nhỏ cho phép một số điểm vi phạm lề để giữ lề rộng, khái quát hóa tốt hơn.'
  },
  {
    id: 'ML07',
    module: 'C',
    coreGroup: 'ml-basic',
    topic: 'ML cơ bản: K-Fold Cross-Validation',
    difficulty: 'Cơ bản',
    question: 'Bạn có 1.000 mẫu dữ liệu và dùng kỹ thuật 5-Fold Cross-Validation để chọn siêu tham số cho mô hình ML. Ở mỗi vòng lặp (fold), số mẫu dùng để huấn luyện, số mẫu dùng để kiểm định (validation) và tổng số lần huấn luyện mô hình lần lượt là:',
    options: [
      '200 mẫu train, 800 mẫu validation, huấn luyện 5 lần.',
      '500 mẫu train, 500 mẫu validation, huấn luyện 5 lần.',
      '800 mẫu train, 200 mẫu validation, huấn luyện 1 lần duy nhất.',
      '800 mẫu train, 200 mẫu validation, huấn luyện 5 lần.'
    ],
    answer: 3,
    explanation: '5-Fold CV chia đều 1.000 mẫu thành 5 phần (200 mẫu/phần). Lần lượt lấy 4 phần (800 mẫu) để train và 1 phần (200 mẫu) để validate qua đủ 5 lượt, sau đó lấy trung bình 5 điểm đánh giá để ước lượng hiệu năng ổn định hơn.'
  }
];
