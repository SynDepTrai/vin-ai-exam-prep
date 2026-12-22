window.EXAM_DATA = window.EXAM_DATA || {};

window.EXAM_DATA.QUESTIONS_AB = [
  // ==================== MODULE A: 16 CÂU ====================
  {
    id: 'A01',
    module: 'A',
    topic: 'Định lý Bayes',
    difficulty: 'Trung bình',
    question: 'Một loại bệnh hiếm gặp xuất hiện ở 1% dân số (tức 10 người trong 1.000 người). Bộ xét nghiệm báo dương tính đúng 90% với người mắc bệnh và báo nhầm (dương tính giả) 10% với người khỏe mạnh. Nếu một người đi xét nghiệm nhận kết quả dương tính, xác suất người đó THỰC SỰ mắc bệnh là bao nhiêu?',
    options: [
      '1/12 (khoảng 8.3%)',
      '9/10 (90%)',
      '8/10 (80%)',
      '1/2 (50%)'
    ],
    answer: 0,
    explanation: 'Mẹo tính nhẩm không cần máy tính — giả sử có 1.000 người: 10 người bệnh → xét nghiệm đúng 90% ra 9 ca dương tính thật; 990 người khỏe → báo nhầm 10% ra 99 ca dương tính giả. Tổng ca dương tính = 9 + 99 = 108. Xác suất mắc bệnh thật = 9 / 108 = 1/12 ≈ 8.3% (vì 9 × 12 = 108).'
  },
  {
    id: 'A02',
    module: 'A',
    topic: 'Confusion Matrix',
    difficulty: 'Cơ bản',
    question: 'Một mô hình phát hiện giao dịch gian lận đánh giá trên 1.000 giao dịch cho kết quả: TP = 40, FP = 10, FN = 60, TN = 890. Giá trị Precision và Recall lần lượt là bao nhiêu?',
    options: [
      'Precision = 0.80, Recall = 0.93',
      'Precision = 0.93, Recall = 0.40',
      'Precision = 0.40, Recall = 0.80',
      'Precision = 0.80, Recall = 0.40'
    ],
    answer: 3,
    explanation: 'Precision = TP / (TP + FP) = 40 / (40 + 10) = 0.80. Recall = TP / (TP + FN) = 40 / (40 + 60) = 0.40. Chú ý: Accuracy ở đây là 93% (930/1000) nghe có vẻ rất cao nhưng mô hình bỏ sót tới 60% giao dịch gian lận!'
  },
  {
    id: 'A03',
    module: 'A',
    topic: 'F1-Score',
    difficulty: 'Cơ bản',
    question: 'Một bộ phân loại có Precision = 0.8 và Recall = 0.2. Giá trị F1-Score của bộ phân loại này bằng bao nhiêu?',
    options: [
      '0.50',
      '0.16',
      '0.40',
      '0.32'
    ],
    answer: 3,
    explanation: 'F1 = 2 × (P × R) / (P + R) = 2 × (0.8 × 0.2) / (0.8 + 0.2) = 0.32 / 1.0 = 0.32. F1 là trung bình điều hòa nên bị kéo mạnh về phía giá trị nhỏ hơn (không phải trung bình cộng 0.50).'
  },
  {
    id: 'A04',
    module: 'A',
    topic: 'Đại số tuyến tính',
    difficulty: 'Cơ bản',
    question: 'Cho hai vector u = (3, 4) và v = (6, 8). Giá trị Cosine Similarity giữa u và v bằng bao nhiêu?',
    options: [
      '1.0',
      '0.0',
      '50',
      '0.5'
    ],
    answer: 0,
    explanation: 'Vì v = 2u nên hai vector cùng hướng hoàn toàn (góc θ = 0°). Tích vô hướng u·v = 18 + 32 = 50; ||u|| = 5, ||v|| = 10 → cos(θ) = 50 / (5 × 10) = 1.0. Cosine Similarity không phụ thuộc độ lớn vector.'
  },
  {
    id: 'A05',
    module: 'A',
    topic: 'Phép nhân ma trận',
    difficulty: 'Cơ bản',
    question: 'Cho ma trận A kích thước (100 × 64) đại diện cho 100 mẫu dữ liệu với 64 đặc trưng, và ma trận trọng số W kích thước (64 × 10). Khi thực hiện phép nhân ma trận Y = A × W, kích thước của Y và số phép nhân vô hướng tối thiểu để tính MỘT phần tử của Y là:',
    options: [
      'Không nhân được vì số hàng không khớp',
      'Kích thước (100 × 10), mỗi phần tử cần 10 phép nhân',
      'Kích thước (64 × 64), mỗi phần tử cần 100 phép nhân',
      'Kích thước (100 × 10), mỗi phần tử cần 64 phép nhân'
    ],
    answer: 3,
    explanation: 'Ma trận (m × k) nhân (k × n) cho ra ma trận (m × n) = (100 × 10). Mỗi phần tử Y[i, j] là tích vô hướng của một hàng dài k = 64 của A với một cột dài k = 64 của W, cần 64 phép nhân.'
  },
  {
    id: 'A06',
    module: 'A',
    topic: 'Giải tích & Gradient',
    difficulty: 'Trung bình',
    question: 'Cho hàm mất mát f(w) = (w - 3)² + 5. Tại điểm w = 5, nếu áp dụng một bước Gradient Descent với tốc độ học η = 0.25, giá trị w mới bằng bao nhiêu?',
    options: [
      'w = 6.0',
      'w = 4.0',
      'w = 4.5',
      'w = 3.5'
    ],
    answer: 1,
    explanation: 'Đạo hàm f\'(w) = 2(w - 3). Tại w = 5: f\'(5) = 2(5 - 3) = 4. Cập nhật Gradient Descent: w_new = w - η × f\'(w) = 5 - 0.25 × 4 = 4.0 (tiến gần hơn về cực tiểu w* = 3).'
  },
  {
    id: 'A07',
    module: 'A',
    topic: 'Tối ưu lồi (Convex)',
    difficulty: 'Trung bình',
    question: 'Phát biểu nào sau đây ĐÚNG về bài toán tối ưu lồi (Convex Optimization) trong Machine Learning?',
    options: [
      'Mạng nơ-ron nhiều lớp ẩn (MLP) với hàm kích hoạt phi tuyến là bài toán tối ưu lồi.',
      'Gradient Descent luôn hội tụ sau đúng 1 bước đối với mọi hàm lồi bất kể tốc độ học.',
      'Nếu một hàm lồi có cực tiểu cục bộ, điểm đó chắc chắn cũng là cực tiểu toàn cục.',
      'Logistic Regression với hàm mất mát Cross-Entropy là bài toán không lồi.'
    ],
    answer: 2,
    explanation: 'Tính chất vàng của hàm lồi là mọi local minimum đều là global minimum. Logistic Regression (Cross-Entropy) và Linear Regression (MSE) là bài toán lồi, còn MLP nhiều lớp là không lồi. Nếu learning rate quá lớn, Gradient Descent vẫn có thể phân kỳ ngay cả trên hàm lồi.'
  },
  {
    id: 'A08',
    module: 'A',
    topic: 'Giảm chiều: PCA / SVD / LDA',
    difficulty: 'Trung bình',
    question: 'Bạn có một bảng dữ liệu gồm 2 cột: "Tuổi" (18–65) và "Thu nhập hàng năm tính bằng VNĐ" (60.000.000–2.000.000.000). Nếu chạy PCA trực tiếp mà KHÔNG chuẩn hóa dữ liệu (Standardization), điều gì sẽ xảy ra?',
    options: [
      'Thành phần chính đầu tiên (PC1) sẽ ưu tiên cột "Tuổi" vì miền giá trị nhỏ hơn nên độ biến thiên ổn định hơn.',
      'PCA tự động chuẩn hóa về phương sai đơn vị trước khi chiếu nên tỷ lệ đơn vị không ảnh hưởng.',
      'PCA không hội tụ được vì ma trận hiệp phương sai của hai cột khác đơn vị đo sẽ trở nên suy biến.',
      'Thành phần chính đầu tiên (PC1) bị chi phối gần như hoàn toàn bởi cột "Thu nhập" do phương sai lớn vượt trội.'
    ],
    answer: 3,
    explanation: 'PCA tìm hướng có phương sai (variance) lớn nhất. Vì cột Thu nhập có biên độ hàng tỷ nên phương sai lớn hơn cột Tuổi rất nhiều bậc độ lớn, làm PC1 gần như trùng trục Thu nhập. Do đó phải chuẩn hóa trước khi chạy PCA.'
  },
  {
    id: 'A09',
    module: 'A',
    topic: 'PCA vs LDA vs SVD',
    difficulty: 'Trung bình',
    question: 'Điểm khác biệt chính giữa LDA (Linear Discriminant Analysis) và PCA (Principal Component Analysis) khi giảm chiều dữ liệu là gì?',
    options: [
      'LDA là phương pháp không giám sát tối đa hóa phương sai, còn PCA dùng nhãn lớp để tách biệt nhóm.',
      'LDA chỉ chiếu dữ liệu tuyến tính cho bài toán hồi quy, còn PCA chỉ giảm chiều cho dữ liệu không gian ảnh.',
      'PCA tối đa hóa phương sai tổng thể không cần nhãn, còn LDA dùng nhãn lớp để tối đa hóa độ tách biệt lớp.',
      'PCA yêu cầu ma trận đầu vào phải vuông khả nghịch, còn LDA áp dụng được trực tiếp cho mọi ma trận chữ nhật.'
    ],
    answer: 2,
    explanation: 'PCA là Unsupervised (tối đa hóa phương sai của dữ liệu đầu vào). LDA là Supervised (tối đa hóa tỷ số khoảng cách giữa các lớp trên phương sai nội bộ từng lớp). Ma trận chữ nhật bất kỳ có thể dùng SVD để phân rã.'
  },
  {
    id: 'A10',
    module: 'A',
    topic: 'Thống kê cho ML & Ngoại lai',
    difficulty: 'Cơ bản',
    question: 'Cột đặc trưng `thu_nhap` (triệu đồng) trước khi điền giá trị thiếu (imputation) cho mô hình chấm điểm tín dụng có mẫu [12, 14, 15, 19, 140]. Nên chọn Mean hay Median để điền giá trị thiếu và vì sao?',
    options: [
      'Mean = 15 và Median = 40; phân phối này bị lệch trái.',
      'Mean = 40 và Median = 15; nên dùng Median để điền vì phân phối lệch phải mạnh do ngoại lai 140.',
      'Mean = 40 và Median = 15; nên dùng Mean vì Mean sử dụng đầy đủ mọi điểm dữ liệu.',
      'Mean và Median đều bằng 15 vì 140 tự động bị loại bỏ.'
    ],
    answer: 1,
    explanation: 'Tổng = 200 → Mean = 40; Median = 15. Khi tiền xử lý dữ liệu cho ML, điền giá trị thiếu bằng Median giúp tránh việc một vài điểm ngoại lai làm lệch phân phối đặc trưng.'
  },
  {
    id: 'A11',
    module: 'A',
    topic: 'A/B Testing mô hình AI & p-value',
    difficulty: 'Trung bình',
    question: 'Nhóm sản phẩm chạy A/B test giữa mô hình gợi ý cũ (A) và mô hình AI mới (B). Kết quả cho thấy B có tỷ lệ chuyển đổi cao hơn A với p-value = 0.02 (mức ý nghĩa α = 0.05). Kết luận nào sau đây CHÍNH XÁC về mặt thống kê?',
    options: [
      'Nếu H0 đúng, xác suất quan sát được chênh lệch lớn ít nhất như mẫu này là 2% (< 5%) nên bác bỏ H0.',
      'Chưa đủ bằng chứng bác bỏ H0 vì p-value phải lớn hơn ngưỡng α = 0.05 mới có ý nghĩa thống kê.',
      'Xác suất để giả thuyết "hai mô hình không khác nhau" (H0) là đúng bằng đúng 2%.',
      'Có đúng 98% xác suất rằng mô hình AI mới thực sự tốt hơn mô hình cũ trên toàn bộ tập người dùng.'
    ],
    answer: 0,
    explanation: 'p-value = P(quan sát dữ liệu cực đoan như vậy hoặc hơn | H0 đúng). Vì 0.02 < α = 0.05, ta bác bỏ H0. Các diễn giải "98% chắc chắn B tốt hơn" hay "2% xác suất H0 đúng" đều là hiểu nhầm kinh điển khi đánh đồng p-value với P(H0 | dữ liệu).'
  },
  {
    id: 'A17',
    module: 'A',
    topic: 'Ma trận: Phép nhân ma trận',
    difficulty: 'Cơ bản',
    question: 'Cho hai ma trận vuông A và B dưới đây. Kết quả của phép nhân ma trận A × B là:',
    code: 'A = [[1, 2],      B = [[2, 0],\n     [3, 4]]           [1, 3]]',
    options: [
      '[[4, 10], [6, 12]]',
      '[[2, 4], [10, 14]]',
      '[[4, 6], [10, 12]]',
      '[[2, 0], [3, 12]]'
    ],
    answer: 2,
    explanation: 'Nhân từng hàng của A với từng cột của B: hàng 1 = [1×2 + 2×1, 1×0 + 2×3] = [4, 6]; hàng 2 = [3×2 + 4×1, 3×0 + 4×3] = [10, 12]. Chú ý: [[2, 0], [3, 12]] là nhân từng phần tử (Hadamard), còn [[2, 4], [10, 14]] là B × A (nhân ma trận không giao hoán).'
  },
  {
    id: 'A18',
    module: 'A',
    topic: 'Ma trận: Định thức & Khả nghịch',
    difficulty: 'Cơ bản',
    question: 'Cho ma trận A = [[2, 4], [3, k]]. Với giá trị nào của k thì ma trận A KHÔNG khả nghịch (ma trận suy biến / singular)?',
    options: [
      'k = 6',
      'k = 2',
      'k = 4',
      'k = -6'
    ],
    answer: 0,
    explanation: 'Ma trận vuông không khả nghịch khi và chỉ khi det(A) = 0. Ta có det(A) = 2×k - 4×3 = 2k - 12 = 0 → k = 6. Khi k = 6, hàng 2 bằng 1.5 lần hàng 1 (phụ thuộc tuyến tính).'
  },
  {
    id: 'A19',
    module: 'A',
    topic: 'Ma trận: Hạng (Rank) & Độc lập tuyến tính',
    difficulty: 'Trung bình',
    question: 'Hạng (rank) của ma trận M kích thước 3×3 dưới đây bằng bao nhiêu?',
    code: 'M = [[1, 2, 3],\n     [2, 4, 6],\n     [1, 0, 1]]',
    options: [
      '2',
      '3',
      '1',
      '0'
    ],
    answer: 0,
    explanation: 'Hàng 2 = 2 × Hàng 1 nên phụ thuộc tuyến tính (loại được 1 hàng). Hai hàng còn lại [1, 2, 3] và [1, 0, 1] không tỷ lệ với nhau nên độc lập tuyến tính → rank(M) = 2.'
  },
  {
    id: 'A20',
    module: 'A',
    topic: 'Ma trận: Trị riêng (Eigenvalues)',
    difficulty: 'Trung bình',
    question: 'Hai trị riêng (eigenvalues) của ma trận A = [[4, 1], [2, 3]] là cặp số nào sau đây?',
    options: [
      'λ₁ = 6, λ₂ = 1',
      'λ₁ = 5, λ₂ = -2',
      'λ₁ = 4, λ₂ = 3',
      'λ₁ = 5, λ₂ = 2'
    ],
    answer: 3,
    explanation: 'Dùng mẹo nhanh: tổng trị riêng = trace(A) = 4 + 3 = 7 và tích trị riêng = det(A) = 4×3 - 1×2 = 10. Phương trình đặc trưng λ² - 7λ + 10 = 0 có nghiệm λ₁ = 5 và λ₂ = 2.'
  },
  {
    id: 'A21',
    module: 'A',
    topic: 'Ma trận: Chuyển vị & Trực giao',
    difficulty: 'Cơ bản',
    question: 'Với A, B là hai ma trận vuông khả nghịch cùng kích thước và Q là ma trận trực giao (QᵀQ = I), đẳng thức nào sau đây SAI?',
    options: [
      '(AB)ᵀ = Aᵀ Bᵀ',
      '(AB)⁻¹ = B⁻¹ A⁻¹',
      '(AB)ᵀ = Bᵀ Aᵀ',
      'Q⁻¹ = Qᵀ'
    ],
    answer: 0,
    explanation: 'Khi lấy chuyển vị hoặc nghịch đảo của một tích ma trận, BẮT BUỘC phải đảo ngược thứ tự nhân: (AB)ᵀ = Bᵀ Aᵀ và (AB)⁻¹ = B⁻¹ A⁻¹. Do đó (AB)ᵀ = Aᵀ Bᵀ là sai nói chung.'
  },
  {
    id: 'A22',
    module: 'A',
    topic: 'Ma trận: Phân rã SVD',
    difficulty: 'Trung bình',
    question: 'Cho ma trận dữ liệu A cỡ (100 × 20) có hạng rank(A) = 5. Khi tách ma trận theo phân rã giá trị kỳ dị (SVD) đầy đủ A = U · Σ · Vᵀ, kích thước của U, Σ, Vᵀ và số giá trị dương trên đường chéo Σ lần lượt là:',
    options: [
      'U(100×20), Σ(20×20), Vᵀ(100×100), có đúng 100 giá trị kỳ dị dương',
      'U(100×100), Σ(100×20), Vᵀ(20×20), có đúng 5 giá trị kỳ dị dương',
      'Không thực hiện được SVD vì A không phải ma trận vuông',
      'U(20×20), Σ(20×100), Vᵀ(100×100), có đúng 20 giá trị kỳ dị dương'
    ],
    answer: 1,
    explanation: 'SVD áp dụng được cho MỌI ma trận m×n bất kỳ (không cần vuông): U có kích thước m×m (100×100), Σ là m×n (100×20), Vᵀ là n×n (20×20). Số giá trị kỳ dị khác 0 trên đường chéo Σ luôn đúng bằng rank(A) = 5.'
  },
  {
    id: 'A23',
    module: 'A',
    topic: 'Đại số tuyến tính: Chuẩn vector (Norms)',
    difficulty: 'Cơ bản',
    question: 'Cho vector x = (3, -4, 0). Các giá trị chuẩn L1 (||x||₁), chuẩn L2 (||x||₂) và chuẩn vô cùng (||x||∞) của x lần lượt là:',
    options: [
      '-1, 5 và 3',
      '5, 7 và 3',
      '7, 25 và 4',
      '7, 5 và 4'
    ],
    answer: 3,
    explanation: 'L1: |3| + |-4| + |0| = 7. L2 (Euclid): √(3² + (-4)² + 0²) = √25 = 5. L∞ (Max norm): max(|3|, |-4|, |0|) = 4.'
  },
  {
    id: 'A24',
    module: 'A',
    topic: 'Ma trận: Normal Equation & Ridge',
    difficulty: 'Nâng cao',
    question: 'Trong hồi quy tuyến tính nghiệm đóng w = (XᵀX)⁻¹ Xᵀ y, nếu hai cột đặc trưng trong X tỷ lệ tuyến tính hoàn toàn với nhau (đa cộng tuyến) hoặc số đặc trưng lớn hơn số mẫu (d > n), điều gì xảy ra và Ridge Regression (L2) khắc phục thế nào?',
    options: [
      'XᵀX trở thành ma trận đơn vị; Ridge nhân toàn bộ XᵀX với hệ số λ để tăng tốc độ tính toán.',
      'XᵀX vẫn khả nghịch nhưng có định thức lớn; Ridge trừ bớt λI để đưa mọi trị riêng về đoạn [0, 1].',
      'XᵀX suy biến (không khả nghịch); Ridge cộng thêm λI (λ > 0) giúp mọi trị riêng dương nên khả nghịch.',
      'XᵀX mất tính đối xứng; Ridge lấy chuyển vị lần hai để khôi phục tính xác định dương của ma trận.'
    ],
    answer: 2,
    explanation: 'Khi các cột phụ thuộc tuyến tính hoặc d > n, XᵀX có ít nhất một trị riêng bằng 0 (det = 0) nên không tồn tại (XᵀX)⁻¹. Thêm λI với λ > 0 cộng thêm λ vào mọi trị riêng, biến (XᵀX + λI) thành ma trận xác định dương và luôn khả nghịch.'
  },
  {
    id: 'A25',
    module: 'A',
    topic: 'Giải tích cao cấp: Đạo hàm riêng & Gradient',
    difficulty: 'Trung bình',
    question: 'Cho hàm hai biến f(x, y) = 2x³ + 3xy² - 4y. Vector Gradient ∇f(x, y) tại điểm (x, y) = (1, 2) bằng bao nhiêu?',
    options: [
      '(18, 12)',
      '(12, 8)',
      '(6, 4)',
      '(18, 8)'
    ],
    answer: 3,
    explanation: 'Tính từng đạo hàm riêng: ∂f/∂x = 6x² + 3y² → tại (1, 2): 6(1) + 3(4) = 18. ∂f/∂y = 6xy - 4 → tại (1, 2): 6(1)(2) - 4 = 8. Vậy ∇f(1, 2) = (18, 8).'
  },
  {
    id: 'A26',
    module: 'A',
    topic: 'Giải tích cao cấp: Đạo hàm Sigmoid',
    difficulty: 'Trung bình',
    question: 'Cho hàm Sigmoid σ(z) = 1 / (1 + e⁻ᶻ) (biết tính chất đẹp: đạo hàm σ\'(z) = σ(z)·(1 - σ(z))). Giá trị đạo hàm σ\'(0) bằng bao nhiêu?',
    options: [
      '1.00',
      '0.00',
      '0.25',
      '0.50'
    ],
    answer: 2,
    explanation: 'Đạo hàm Sigmoid có công thức đẹp: σ\'(z) = σ(z)(1 - σ(z)). Tại z = 0 ta có σ(0) = 0.5 → σ\'(0) = 0.5 × 0.5 = 0.25. Đây cũng là giá trị cực đại của σ\'(z), lý giải vì sao mạng sâu dùng Sigmoid dễ bị tiêu biến đạo hàm (Vanishing Gradient).'
  },
  {
    id: 'A27',
    module: 'A',
    topic: 'Giải tích cao cấp: Chain Rule (Backprop)',
    difficulty: 'Cơ bản',
    question: 'Xét một nút tính toán với đầu vào x = 2, trọng số w = 3, biến trung gian z = w · x và đầu ra y = z². Áp dụng quy tắc dây chuyền (Chain Rule), giá trị đạo hàm ∂y/∂w bằng bao nhiêu?',
    options: [
      '36',
      '12',
      '24',
      '18'
    ],
    answer: 2,
    explanation: 'Tại x = 2, w = 3 ta có z = 6. Theo Chain Rule: ∂y/∂w = (∂y/∂z) · (∂z/∂w) = (2z) · x = (2 × 6) × 2 = 24. (Kiểm tra trực tiếp: y = (2w)² = 4w² → dy/dw = 8w = 24).'
  },
  {
    id: 'A28',
    module: 'A',
    topic: 'Giải tích cao cấp: Tích phân & Hàm mật độ (PDF)',
    difficulty: 'Trung bình',
    question: 'Biến ngẫu nhiên liên tục X có hàm mật độ xác suất f(x) = c · x trên đoạn [0, 2] và f(x) = 0 ở ngoài đoạn đó. Giá trị hằng số c và xác suất P(0 ≤ X ≤ 1) lần lượt là:',
    options: [
      'c = 0.5 và P = 0.50',
      'c = 0.5 và P = 0.25',
      'c = 0.25 và P = 0.125',
      'c = 1.0 và P = 0.50'
    ],
    answer: 1,
    explanation: 'Tổng tích phân PDF phải bằng 1: ∫₀² c·x dx = c · (2² / 2) = 2c = 1 → c = 0.5. Khi đó P(0 ≤ X ≤ 1) = ∫₀¹ 0.5x dx = 0.5 · (1² / 2) = 0.25.'
  },
  {
    id: 'A29',
    module: 'A',
    topic: 'Giải tích cao cấp: Ma trận Hessian & Điểm yên ngựa',
    difficulty: 'Nâng cao',
    question: 'Hàm hai biến f(x, y) có điểm dừng (đạo hàm bằng 0) tại điểm p. Tương tự xét dấu đạo hàm bậc hai ở Toán lớp 12, ta tính ma trận đạo hàm bậc hai Hessian H(p) và được hai trị riêng λ₁ = 4 (dương) và λ₂ = -2 (âm). Kết luận nào ĐÚNG về điểm p?',
    options: [
      'p là cực tiểu toàn cục vì định thức det(H) = λ₁·λ₂ khác 0 nên H khả nghịch.',
      'p là cực đại cục bộ vì tồn tại ít nhất một trị riêng âm trong ma trận Hessian.',
      'p là cực tiểu cục bộ vì trị riêng dương có giá trị tuyệt đối lớn hơn trị riêng âm.',
      'p là điểm yên ngựa (Saddle Point), không phải cực tiểu cũng không phải cực đại.'
    ],
    answer: 3,
    explanation: 'Tại điểm dừng ∇f = 0: nếu mọi trị riêng của Hessian đều dương → cực tiểu; đều âm → cực đại; có CẢ trị riêng dương và trị riêng âm → điểm yên ngựa (cong lên theo một hướng, cong xuống theo hướng vuông góc).'
  },
  {
    id: 'A30',
    module: 'A',
    topic: 'Giải tích & Tối ưu: Log-Likelihood',
    difficulty: 'Cơ bản',
    question: 'Khi tìm tham số tốt nhất cho mô hình xác suất, vì sao người ta lấy logarit tự nhiên ln để đổi tích nhiều xác suất nhỏ (∏ Pᵢ) thành tổng (∑ ln Pᵢ, gọi là Log-Likelihood) trước khi tìm cực đại?',
    options: [
      'Vì đạo hàm bậc nhất của tổng Log-Likelihood luôn là hằng số không phụ thuộc vào tham số θ.',
      'Vì xác suất có thể âm ở bước khởi tạo nên lấy ln(x) đảm bảo giá trị hàm mục tiêu luôn dương.',
      'Vì ln(x) đồng biến nên giữ nguyên argmax, đồng thời đổi tích xác suất nhỏ thành tổng tránh underflow.',
      'Vì ln(x) dịch chuyển điểm cực đại về gần 0 giúp bộ tối ưu Gradient Descent hội tụ nhanh hơn.'
    ],
    answer: 2,
    explanation: 'Nhân hàng nghìn xác suất nhỏ hơn 1 trên máy tính sẽ nhanh chóng bị làm tròn về 0 (underflow). Lấy log giữ nguyên điểm cực đại (do ln đồng biến nghiêm ngặt trên (0, +∞)), đổi tích thành tổng và giúp đạo hàm tách rời từng mẫu rất gọn.'
  },

  // ==================== MODULE B: XỬ LÝ DỮ LIỆU & TIỀN XỬ LÝ AI ====================
  {
    id: 'B06',
    module: 'B',
    topic: 'NumPy Axis',
    difficulty: 'Cơ bản',
    question: 'Đoạn mã NumPy sau in ra kết quả gì?',
    code: 'import numpy as np\na = np.array([[1, 2, 3],\n              [4, 5, 6]])\nprint(a.sum(axis=0))',
    options: [
      '[[5, 7, 9]]',
      '[5 7 9]',
      '21',
      '[6 15]'
    ],
    answer: 1,
    explanation: '`axis=0` cộng gộp dọc theo trục hàng (tức là tính tổng từng cột): 1+4=5, 2+5=7, 3+6=9 → mảng 1D `[5 7 9]`. Nếu dùng `axis=1` sẽ ra `[6 15]`.'
  },
  {
    id: 'B07',
    module: 'B',
    topic: 'NumPy Broadcasting',
    difficulty: 'Trung bình',
    question: 'Trong NumPy, phép cộng hai mảng khác kích thước hoạt động theo quy tắc tự kéo dãn chiều (Broadcasting: khớp từ chiều cuối lên đầu, hai chiều phải bằng nhau hoặc có một chiều bằng 1). Phép cộng `A + B` nào sau đây sẽ BÁO LỖI `ValueError`?',
    options: [
      'A.shape = (3, 4) và B.shape = (3, 1)',
      'A.shape = (3, 4) và B.shape = (3,)',
      'A.shape = (1, 4) và B.shape = (3, 1)',
      'A.shape = (3, 4) và B.shape = (4,)'
    ],
    answer: 1,
    explanation: 'Broadcasting so khớp kích thước từ PHẢI sang TRÁI: hai chiều hợp lệ nếu bằng nhau hoặc có một chiều bằng 1. Với `(3, 4)` và `(3,)`, chiều cuối cùng là `4` và `3` (khác nhau và đều khác 1) → lỗi! Muốn cộng theo hàng phải reshape B thành `(3, 1)`.'
  },
  {
    id: 'B08',
    module: 'B',
    topic: 'Pandas Indexing',
    difficulty: 'Cơ bản',
    question: 'Cho DataFrame `df` có 5 dòng với index mặc định 0, 1, 2, 3, 4. Số lượng dòng trả về của `df.loc[1:3]` và `df.iloc[1:3]` lần lượt là:',
    options: [
      '2 dòng và 3 dòng',
      '3 dòng và 3 dòng',
      '2 dòng và 2 dòng',
      '3 dòng và 2 dòng'
    ],
    answer: 3,
    explanation: '`loc` lấy theo nhãn và bao gồm cả đầu lẫn cuối (`1, 2, 3` → 3 dòng). `iloc` lấy theo vị trí số nguyên kiểu Python slicing, bỏ đầu cuối (`1, 2` → 2 dòng).'
  },
  {
    id: 'B09',
    module: 'B',
    topic: 'Pandas Missing Values',
    difficulty: 'Trung bình',
    question: 'Khi làm sạch dữ liệu bảng có cột `age` chứa một số giá trị thiếu (`NaN`), đoạn mã nào đúng để lọc ra tất cả các dòng bị thiếu `age`?',
    options: [
      'df[df["age"] == np.nan]',
      'df[df["age"].isna()]',
      'df[df["age"] != df["age"].mean()]',
      'df[df["age"] == None]'
    ],
    answer: 1,
    explanation: 'Theo chuẩn IEEE 754, `np.nan == np.nan` luôn trả về `False` nên không thể so sánh bằng `==`. Trong Pandas phải dùng `.isna()` hoặc `.isnull()`.'
  },
  {
    id: 'B12',
    module: 'B',
    topic: 'Data Leakage & Scikit-Learn',
    difficulty: 'Trung bình',
    question: 'Đoạn mã tiền xử lý Scikit-Learn sau mắc lỗi nghiêm trọng nào?',
    code: 'scaler = StandardScaler()\nX_scaled = scaler.fit_transform(X)\nX_train, X_test, y_train, y_test = train_test_split(X_scaled, y, test_size=0.2)\nmodel.fit(X_train, y_train)',
    options: [
      'Data Leakage vì đã tính mean/std trên cả tập test trước khi chia `train_test_split`.',
      'Lỗi cú pháp vì `StandardScaler` chỉ hỗ trợ hàm `fit` và `transform` tách rời nhau.',
      'Lỗi mất nhãn vì chưa áp dụng `StandardScaler` lên cả vector mục tiêu `y`.',
      'Sai thứ tự chia vì phải gọi `model.fit` trước rồi mới chuẩn hóa dữ liệu đặc trưng.'
    ],
    answer: 0,
    explanation: 'Gọi `scaler.fit_transform(X)` trước `train_test_split` làm thông tin thống kê của `X_test` rò rỉ vào quá trình chuẩn hóa tập huấn luyện. Cách đúng: tách train/test trước, rồi `scaler.fit_transform(X_train)` và chỉ `scaler.transform(X_test)` (hoặc dùng `Pipeline`).'
  },
  {
    id: 'B13',
    module: 'B',
    topic: 'Scikit-Learn Encoding',
    difficulty: 'Trung bình',
    question: 'Cột dữ liệu `thanh_pho` gồm 3 giá trị không có thứ tự: "Hà Nội", "Đà Nẵng", "TP.HCM". Nếu đưa vào mô hình Linear Regression hoặc KNN, cách mã hóa nào phù hợp nhất?',
    options: [
      'Lấy độ dài chuỗi tên thành phố thay thế.',
      'Xóa luôn cột này vì mô hình không xử lý được dữ liệu chữ.',
      'One-Hot Encoding tạo các cột nhị phân cho từng thành phố.',
      'Label Encoding gán Hà Nội = 0, Đà Nẵng = 1, TP.HCM = 2.'
    ],
    answer: 2,
    explanation: 'Nếu dùng Label Encoding (0, 1, 2), các mô hình tuyến tính/khoảng cách sẽ hiểu nhầm TP.HCM > Đà Nẵng > Hà Nội và khoảng cách giữa TP.HCM và Hà Nội gấp đôi Đà Nẵng. One-Hot Encoding tránh áp đặt thứ tự giả này.'
  },
  {
    id: 'B14',
    module: 'B',
    topic: 'Text Preprocessing: BoW & TF-IDF',
    difficulty: 'Cơ bản',
    question: 'Trong xử lý văn bản, vì sao TF-IDF thường hiệu quả hơn Bag-of-Words (CountVectorizer) thuần túy cho bài toán phân loại chủ đề tài liệu?',
    options: [
      'Vì TF-IDF học được vector ngữ nghĩa để nhận ra từ đồng nghĩa như "ô tô" và "xe hơi".',
      'Vì TF-IDF tự động nén mọi văn bản về vector dày đặc có số chiều cố định bằng 128.',
      'Vì TF-IDF hạ trọng số từ xuất hiện dày đặc ở mọi văn bản và nhấn mạnh từ đặc trưng theo tài liệu.',
      'Vì TF-IDF bảo toàn nguyên vẹn thứ tự ngữ pháp của từng từ thông qua ma trận chuyển vị.'
    ],
    answer: 2,
    explanation: 'TF (tần suất trong tài liệu) × IDF (nghịch đảo tần suất tài liệu) giúp hạ điểm các từ phổ thông ít tính phân biệt và nổi bật từ khóa đặc trưng. Tuy nhiên TF-IDF vẫn không hiểu đồng nghĩa hay thứ tự từ.'
  },
  {
    id: 'B15',
    module: 'B',
    topic: 'Trace Code Python',
    difficulty: 'Cơ bản',
    question: 'Đoạn mã Python sau in ra kết quả gì?',
    code: 'words = ["ai", "data", "ml", "ai", "rag", "data"]\nfreq = {}\nfor w in words:\n    freq[w] = freq.get(w, 0) + 1\nprint(len(freq), freq["ai"])',
    options: [
      '4 1',
      '6 2',
      'Lỗi KeyError',
      '4 2'
    ],
    answer: 3,
    explanation: 'Có 4 từ duy nhất ("ai", "data", "ml", "rag") nên `len(freq) = 4`. Từ `"ai"` xuất hiện 2 lần nên `freq["ai"] = 2`. Dùng `freq.get(w, 0)` tránh được lỗi `KeyError`.'
  },
  {
    id: 'B16',
    module: 'B',
    topic: 'Xử lý dữ liệu mất cân bằng',
    difficulty: 'Trung bình',
    question: 'Khi áp dụng kỹ thuật sinh mẫu thiểu số (SMOTE) cho bài toán phân loại mất cân bằng lớp, thời điểm nào ĐÚNG để áp dụng SMOTE?',
    options: [
      'Chỉ áp dụng trên tập kiểm tra (test) để đánh giá dễ hơn.',
      'Chỉ áp dụng trên tập huấn luyện (train fold) SAU khi đã tách tập kiểm tra (test/validation).',
      'Áp dụng sau khi đã huấn luyện xong mô hình.',
      'Áp dụng trên toàn bộ tập dữ liệu trước khi chia train/test để cả hai tập đều cân bằng.'
    ],
    answer: 1,
    explanation: 'Nếu chạy SMOTE trước khi chia train/test, các mẫu tổng hợp gần như trùng nhau sẽ rơi vào cả tập train lẫn tập test (Data Leakage nặng), khiến điểm đánh giá ảo cao bất thường. Tập test luôn phải giữ nguyên phân phối thực tế.'
  }
];
