window.EXAM_DATA = window.EXAM_DATA || {};

window.EXAM_DATA.QUESTIONS_AB = [
  // ==================== MODULE A: 16 CÂU ====================
  {
    id: 'A01',
    module: 'A',
    topic: 'Định lý Bayes',
    difficulty: 'Trung bình',
    question: 'Một loại bệnh hiếm gặp xuất hiện ở 1% dân số. Một bộ xét nghiệm cho kết quả dương tính đúng 90% với người mắc bệnh (Sensitivity) và dương tính giả 10% với người khỏe mạnh. Nếu một người ngẫu nhiên xét nghiệm cho kết quả dương tính, xác suất người đó thực sự mắc bệnh gần nhất với giá trị nào?',
    options: [
      'Khoảng 8.3%',
      'Khoảng 45.0%',
      'Khoảng 81.0%',
      'Khoảng 90.0%'
    ],
    answer: 0,
    explanation: 'Áp dụng định lý Bayes: P(Bệnh | +) = (0.90 × 0.01) / (0.90 × 0.01 + 0.10 × 0.99) = 0.009 / (0.009 + 0.099) = 0.009 / 0.108 ≈ 8.33%. Đây là ví dụ kinh điển của Base Rate Fallacy (bẫy tỷ lệ nền thấp).'
  },
  {
    id: 'A02',
    module: 'A',
    topic: 'Confusion Matrix',
    difficulty: 'Cơ bản',
    question: 'Một mô hình phát hiện giao dịch gian lận đánh giá trên 1.000 giao dịch cho kết quả: TP = 40, FP = 10, FN = 60, TN = 890. Giá trị Precision và Recall lần lượt là bao nhiêu?',
    options: [
      'Precision = 0.40, Recall = 0.80',
      'Precision = 0.80, Recall = 0.40',
      'Precision = 0.93, Recall = 0.40',
      'Precision = 0.80, Recall = 0.93'
    ],
    answer: 1,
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
      '0.40',
      '0.32',
      '0.16'
    ],
    answer: 2,
    explanation: 'F1 = 2 × (P × R) / (P + R) = 2 × (0.8 × 0.2) / (0.8 + 0.2) = 0.32 / 1.0 = 0.32. F1 là trung bình điều hòa nên bị kéo mạnh về phía giá trị nhỏ hơn (không phải trung bình cộng 0.50).'
  },
  {
    id: 'A04',
    module: 'A',
    topic: 'Đại số tuyến tính',
    difficulty: 'Cơ bản',
    question: 'Cho hai vector u = (3, 4) và v = (6, 8). Giá trị Cosine Similarity giữa u và v bằng bao nhiêu?',
    options: [
      '0.5',
      '1.0',
      '50',
      '0.0'
    ],
    answer: 1,
    explanation: 'Vì v = 2u nên hai vector cùng hướng hoàn toàn (góc θ = 0°). Tích vô hướng u·v = 18 + 32 = 50; ||u|| = 5, ||v|| = 10 → cos(θ) = 50 / (5 × 10) = 1.0. Cosine Similarity không phụ thuộc độ lớn vector.'
  },
  {
    id: 'A05',
    module: 'A',
    topic: 'Phép nhân ma trận',
    difficulty: 'Cơ bản',
    question: 'Cho ma trận A kích thước (100 × 64) đại diện cho 100 mẫu dữ liệu với 64 đặc trưng, và ma trận trọng số W kích thước (64 × 10). Khi thực hiện phép nhân ma trận Y = A × W, kích thước của Y và số phép nhân vô hướng tối thiểu để tính MỘT phần tử của Y là:',
    options: [
      'Kích thước (100 × 10), mỗi phần tử cần 64 phép nhân',
      'Kích thước (64 × 64), mỗi phần tử cần 100 phép nhân',
      'Kích thước (100 × 10), mỗi phần tử cần 10 phép nhân',
      'Không nhân được vì số hàng không khớp'
    ],
    answer: 0,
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
      'w = 3.5',
      'w = 4.5'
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
      'Nếu một hàm lồi có cực tiểu cục bộ, điểm đó chắc chắn cũng là cực tiểu toàn cục.',
      'Gradient Descent luôn hội tụ sau đúng 1 bước đối với mọi hàm lồi bất kể tốc độ học.',
      'Logistic Regression với hàm mất mát Cross-Entropy là bài toán không lồi.'
    ],
    answer: 1,
    explanation: 'Tính chất vàng của hàm lồi là mọi local minimum đều là global minimum. Logistic Regression (Cross-Entropy) và Linear Regression (MSE) là bài toán lồi, còn MLP nhiều lớp là không lồi. Nếu learning rate quá lớn, Gradient Descent vẫn có thể phân kỳ ngay cả trên hàm lồi.'
  },
  {
    id: 'A08',
    module: 'A',
    topic: 'Giảm chiều: PCA / SVD / LDA',
    difficulty: 'Trung bình',
    question: 'Bạn có một bảng dữ liệu gồm 2 cột: "Tuổi" (18–65) và "Thu nhập hàng năm tính bằng VNĐ" (60.000.000–2.000.000.000). Nếu chạy PCA trực tiếp mà KHÔNG chuẩn hóa dữ liệu (Standardization), điều gì sẽ xảy ra?',
    options: [
      'PCA tự động chuẩn hóa nên kết quả không thay đổi.',
      'Thành phần chính đầu tiên (PC1) sẽ bị chi phối gần như hoàn toàn bởi cột "Thu nhập" do có phương sai lớn hơn rất nhiều.',
      'PCA sẽ báo lỗi vì đơn vị đo khác nhau.',
      'Thành phần chính đầu tiên sẽ ưu tiên cột "Tuổi" vì khoảng giá trị nhỏ hơn.'
    ],
    answer: 1,
    explanation: 'PCA tìm hướng có phương sai (variance) lớn nhất. Vì cột Thu nhập có biên độ hàng tỷ nên phương sai lớn hơn cột Tuổi rất nhiều bậc độ lớn, làm PC1 gần như trùng trục Thu nhập. Do đó phải chuẩn hóa trước khi chạy PCA.'
  },
  {
    id: 'A09',
    module: 'A',
    topic: 'PCA vs LDA vs SVD',
    difficulty: 'Trung bình',
    question: 'Điểm khác biệt chính giữa LDA (Linear Discriminant Analysis) và PCA (Principal Component Analysis) khi giảm chiều dữ liệu là gì?',
    options: [
      'LDA là phương pháp không giám sát, còn PCA là phương pháp có giám sát.',
      'PCA bảo toàn phương sai tổng thể không cần nhãn, còn LDA sử dụng nhãn lớp để tối đa hóa sự phân tách giữa các lớp.',
      'LDA chỉ áp dụng được cho dữ liệu văn bản, còn PCA chỉ áp dụng cho dữ liệu ảnh.',
      'PCA luôn yêu cầu ma trận vuông, còn LDA áp dụng cho mọi ma trận chữ nhật.'
    ],
    answer: 1,
    explanation: 'PCA là Unsupervised (tối đa hóa phương sai của dữ liệu đầu vào). LDA là Supervised (tối đa hóa tỷ số khoảng cách giữa các lớp trên phương sai nội bộ từng lớp). Ma trận chữ nhật bất kỳ có thể dùng SVD để phân rã.'
  },
  {
    id: 'A10',
    module: 'A',
    topic: 'Thống kê & Ngoại lai',
    difficulty: 'Cơ bản',
    question: 'Thu nhập tháng (triệu đồng) của 5 nhân viên trong một nhóm lần lượt là: [12, 14, 15, 19, 140]. Nhận xét nào chính xác nhất về độ đo xu hướng trung tâm của tập dữ liệu này?',
    options: [
      'Mean = 40 và Median = 15; nên dùng Median để phản ánh thu nhập điển hình vì có ngoại lai 140.',
      'Mean = 40 và Median = 15; nên dùng Mean vì Mean sử dụng đầy đủ mọi điểm dữ liệu.',
      'Mean = 15 và Median = 40; phân phối này bị lệch trái.',
      'Mean và Median đều bằng 15 vì 140 tự động bị loại bỏ.'
    ],
    answer: 0,
    explanation: 'Tổng = 200 → Mean = 200/5 = 40. Khi sắp xếp tăng dần, giá trị ở giữa là Median = 15. Ngoại lai 140 kéo Mean lên rất cao (lệch phải), nên Median phản ánh trung thực thu nhập phổ biến hơn.'
  },
  {
    id: 'A11',
    module: 'A',
    topic: 'A/B Testing & p-value',
    difficulty: 'Trung bình',
    question: 'Nhóm sản phẩm chạy A/B test giữa nút "Mua ngay" màu xanh (A) và màu cam (B). Kết quả cho thấy B có tỷ lệ chuyển đổi cao hơn A với p-value = 0.02 (mức ý nghĩa α = 0.05). Kết luận nào sau đây CHÍNH XÁC về mặt thống kê?',
    options: [
      'Chắc chắn 98% rằng nút màu cam tốt hơn nút màu xanh.',
      'Xác suất giả thuyết "hai nút không khác nhau" là đúng bằng 2%.',
      'Nếu thực tế hai nút không khác nhau, xác suất quan sát được chênh lệch ít nhất lớn như hiện tại chỉ là 2%, nên đủ bằng chứng bác bỏ giả thuyết không khác biệt ở mức α = 0.05.',
      'Không thể kết luận gì vì p-value phải lớn hơn 0.05 mới có ý nghĩa thống kê.'
    ],
    answer: 2,
    explanation: 'p-value = P(quan sát dữ liệu cực đoan như vậy hoặc hơn | H0 đúng). Vì 0.02 < α = 0.05, ta bác bỏ H0. Hai phương án đầu là hiểu nhầm kinh điển khi đánh đồng p-value với P(H0 | dữ liệu).'
  },
  {
    id: 'A12',
    module: 'A',
    topic: 'Xác suất độc lập',
    difficulty: 'Cơ bản',
    question: 'Một hệ thống có 2 máy chủ độc lập chạy dự phòng song song. Xác suất mỗi máy chủ gặp sự cố trong một ngày là 0.1. Hệ thống chỉ ngừng hoạt động khi CẢ HAI máy chủ cùng gặp sự cố. Xác suất hệ thống hoạt động bình thường trong một ngày là bao nhiêu?',
    options: [
      '0.80',
      '0.81',
      '0.99',
      '0.90'
    ],
    answer: 2,
    explanation: 'Xác suất cả hai máy cùng hỏng (độc lập) = 0.1 × 0.1 = 0.01. Do đó xác suất hệ thống vẫn hoạt động bình thường (ít nhất 1 máy chạy) = 1 - 0.01 = 0.99.'
  },
  {
    id: 'A13',
    module: 'A',
    topic: 'Tư duy định lượng',
    difficulty: 'Trung bình',
    question: 'Doanh thu một ứng dụng tăng 25% trong Quý 1, sau đó giảm 20% trong Quý 2. So với thời điểm ban đầu trước Quý 1, doanh thu cuối Quý 2 thay đổi thế nào?',
    options: [
      'Tăng 5%',
      'Giữ nguyên không đổi (0%)',
      'Giảm 5%',
      'Tăng 2.5%'
    ],
    answer: 1,
    explanation: 'Giả sử ban đầu là 100. Sau khi tăng 25%: 100 × 1.25 = 125. Sau khi giảm 20% trên nền 125: 125 × 0.80 = 100. Kết quả giữ nguyên 0% (bẫy cộng trừ phần trăm cơ học: +25% - 20% ≠ +5%).'
  },
  {
    id: 'A14',
    module: 'A',
    topic: 'Tương quan & Nhân quả',
    difficulty: 'Cơ bản',
    question: 'Dữ liệu thành phố cho thấy hệ số tương quan Pearson giữa "lượng kem bán ra" và "số vụ đuối nước" là r = +0.85. Nhận định nào sau đây hợp lý nhất?',
    options: [
      'Ăn kem làm tăng nguy cơ đuối nước nên cần hạn chế bán kem gần hồ bơi.',
      'Có tương quan dương mạnh, nhưng nhiều khả năng tồn tại biến nhiễu chung (ví dụ: nhiệt độ mùa hè) tác động lên cả hai.',
      'Hệ số r = +0.85 chứng tỏ 85% nguyên nhân đuối nước là do ăn kem.',
      'Dữ liệu chắc chắn bị lỗi vì hai hiện tượng này phải có r = 0.'
    ],
    answer: 1,
    explanation: 'Correlation ≠ Causation. Mùa hè nóng (confounding variable) khiến cả nhu cầu ăn kem lẫn tần suất đi bơi (kéo theo số vụ đuối nước) cùng tăng.'
  },
  {
    id: 'A15',
    module: 'A',
    topic: 'Phân phối chuẩn',
    difficulty: 'Cơ bản',
    question: 'Thời gian phản hồi của một API tuân theo phân phối chuẩn với trung bình μ = 200ms và độ lệch chuẩn σ = 20ms. Theo quy tắc 68–95–99.7, khoảng bao nhiêu phần trăm yêu cầu có thời gian phản hồi vượt quá 240ms?',
    options: [
      'Khoảng 2.5%',
      'Khoảng 5%',
      'Khoảng 16%',
      'Khoảng 0.15%'
    ],
    answer: 0,
    explanation: '240ms = μ + 2σ. Khoảng [μ - 2σ, μ + 2σ] chiếm 95% dữ liệu, nên 2 đuôi ngoài chiếm 5%. Do phân phối chuẩn đối xứng, riêng phần đuôi trên (> 240ms) chiếm 5% / 2 = 2.5%.'
  },
  {
    id: 'A16',
    module: 'A',
    topic: 'Tư duy định lượng & Simpson’s Paradox',
    difficulty: 'Nâng cao',
    question: 'Ở phòng khám A và B: với nhóm bệnh nhẹ, phác đồ X có tỷ lệ khỏi cao hơn Y; với nhóm bệnh nặng, phác đồ X cũng có tỷ lệ khỏi cao hơn Y. Tuy nhiên khi gộp chung dữ liệu toàn viện, tỷ lệ khỏi tổng của Y lại cao hơn X. Hiện tượng này có thể xảy ra không và vì sao?',
    options: [
      'Không thể xảy ra, chắc chắn tính sai số học.',
      'Có thể xảy ra (Nghịch lý Simpson) nếu phác đồ X chủ yếu được chỉ định cho các ca bệnh nặng còn Y chủ yếu dùng cho ca bệnh nhẹ.',
      'Chỉ xảy ra khi tổng số bệnh nhân nhỏ hơn 30.',
      'Chỉ xảy ra khi có sai số đo lường ngẫu nhiên.'
    ],
    answer: 1,
    explanation: 'Đây là Nghịch lý Simpson: nếu X nhận tỷ trọng lớn các ca bệnh nặng (vốn khó khỏi hơn), tỷ lệ trung bình cộng có trọng số của X sẽ bị kéo xuống thấp hơn Y dù X thắng Y ở từng phân nhóm.'
  },
  {
    id: 'A17',
    module: 'A',
    topic: 'Ma trận: Phép nhân ma trận',
    difficulty: 'Cơ bản',
    question: 'Cho hai ma trận vuông A và B dưới đây. Kết quả của phép nhân ma trận A × B là:',
    code: 'A = [[1, 2],      B = [[2, 0],\n     [3, 4]]           [1, 3]]',
    options: [
      '[[2, 0], [3, 12]]',
      '[[4, 6], [10, 12]]',
      '[[2, 4], [10, 14]]',
      '[[4, 10], [6, 12]]'
    ],
    answer: 1,
    explanation: 'Nhân từng hàng của A với từng cột của B: hàng 1 = [1×2 + 2×1, 1×0 + 2×3] = [4, 6]; hàng 2 = [3×2 + 4×1, 3×0 + 4×3] = [10, 12]. Chú ý: [[2, 0], [3, 12]] là nhân từng phần tử (Hadamard), còn [[2, 4], [10, 14]] là B × A (nhân ma trận không giao hoán).'
  },
  {
    id: 'A18',
    module: 'A',
    topic: 'Ma trận: Định thức & Khả nghịch',
    difficulty: 'Cơ bản',
    question: 'Cho ma trận A = [[2, 4], [3, k]]. Với giá trị nào của k thì ma trận A KHÔNG khả nghịch (ma trận suy biến / singular)?',
    options: [
      'k = 2',
      'k = 4',
      'k = 6',
      'k = -6'
    ],
    answer: 2,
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
      '1',
      '2',
      '3',
      '0'
    ],
    answer: 1,
    explanation: 'Hàng 2 = 2 × Hàng 1 nên phụ thuộc tuyến tính (loại được 1 hàng). Hai hàng còn lại [1, 2, 3] và [1, 0, 1] không tỷ lệ với nhau nên độc lập tuyến tính → rank(M) = 2.'
  },
  {
    id: 'A20',
    module: 'A',
    topic: 'Ma trận: Trị riêng (Eigenvalues)',
    difficulty: 'Trung bình',
    question: 'Hai trị riêng (eigenvalues) của ma trận A = [[4, 1], [2, 3]] là cặp số nào sau đây?',
    options: [
      'λ₁ = 4, λ₂ = 3',
      'λ₁ = 5, λ₂ = 2',
      'λ₁ = 6, λ₂ = 1',
      'λ₁ = 5, λ₂ = -2'
    ],
    answer: 1,
    explanation: 'Dùng mẹo nhanh: tổng trị riêng = trace(A) = 4 + 3 = 7 và tích trị riêng = det(A) = 4×3 - 1×2 = 10. Phương trình đặc trưng λ² - 7λ + 10 = 0 có nghiệm λ₁ = 5 và λ₂ = 2.'
  },
  {
    id: 'A21',
    module: 'A',
    topic: 'Ma trận: Chuyển vị & Trực giao',
    difficulty: 'Cơ bản',
    question: 'Với A, B là hai ma trận vuông khả nghịch cùng kích thước và Q là ma trận trực giao (QᵀQ = I), đẳng thức nào sau đây SAI?',
    options: [
      '(AB)ᵀ = Bᵀ Aᵀ',
      '(AB)⁻¹ = B⁻¹ A⁻¹',
      'Q⁻¹ = Qᵀ',
      '(AB)ᵀ = Aᵀ Bᵀ'
    ],
    answer: 3,
    explanation: 'Khi lấy chuyển vị hoặc nghịch đảo của một tích ma trận, BẮT BUỘC phải đảo ngược thứ tự nhân: (AB)ᵀ = Bᵀ Aᵀ và (AB)⁻¹ = B⁻¹ A⁻¹. Do đó (AB)ᵀ = Aᵀ Bᵀ là sai nói chung.'
  },
  {
    id: 'A22',
    module: 'A',
    topic: 'Ma trận: Phân rã SVD',
    difficulty: 'Trung bình',
    question: 'Cho ma trận dữ liệu A kích thước (100 × 20) có hạng rank(A) = 5. Khi thực hiện phân rã SVD đầy đủ A = U Σ Vᵀ, kích thước của U, Σ, Vᵀ và số lượng giá trị kỳ dị khác 0 trong Σ lần lượt là:',
    options: [
      'U(100×100), Σ(100×20), Vᵀ(20×20), có đúng 5 giá trị kỳ dị dương',
      'U(20×20), Σ(20×100), Vᵀ(100×100), có đúng 20 giá trị kỳ dị dương',
      'U(100×20), Σ(20×20), Vᵀ(100×100), có đúng 100 giá trị kỳ dị dương',
      'Không thực hiện được SVD vì A không phải ma trận vuông'
    ],
    answer: 0,
    explanation: 'SVD áp dụng được cho MỌI ma trận m×n bất kỳ (không cần vuông): U có kích thước m×m (100×100), Σ là m×n (100×20), Vᵀ là n×n (20×20). Số giá trị kỳ dị khác 0 trên đường chéo Σ luôn đúng bằng rank(A) = 5.'
  },
  {
    id: 'A23',
    module: 'A',
    topic: 'Đại số tuyến tính: Chuẩn vector (Norms)',
    difficulty: 'Cơ bản',
    question: 'Cho vector x = (3, -4, 0). Các giá trị chuẩn L1 (||x||₁), chuẩn L2 (||x||₂) và chuẩn vô cùng (||x||∞) của x lần lượt là:',
    options: [
      '7, 5 và 4',
      '-1, 5 và 3',
      '7, 25 và 4',
      '5, 7 và 3'
    ],
    answer: 0,
    explanation: 'L1: |3| + |-4| + |0| = 7. L2 (Euclid): √(3² + (-4)² + 0²) = √25 = 5. L∞ (Max norm): max(|3|, |-4|, |0|) = 4.'
  },
  {
    id: 'A24',
    module: 'A',
    topic: 'Ma trận: Normal Equation & Ridge',
    difficulty: 'Nâng cao',
    question: 'Trong hồi quy tuyến tính nghiệm đóng w = (XᵀX)⁻¹ Xᵀ y, nếu hai cột đặc trưng trong X tỷ lệ tuyến tính hoàn toàn với nhau (đa cộng tuyến) hoặc số đặc trưng lớn hơn số mẫu (d > n), điều gì xảy ra và Ridge Regression (L2) khắc phục thế nào?',
    options: [
      'Ma trận XᵀX bị suy biến (det = 0, không khả nghịch); Ridge cộng thêm λI (λ > 0) giúp mọi trị riêng đều dương nên (XᵀX + λI) luôn khả nghịch.',
      'Ma trận XᵀX trở thành ma trận đơn vị; Ridge nhân thêm λ để tăng tốc độ hội tụ.',
      'Không có vấn đề gì vì mọi ma trận XᵀX đều luôn khả nghịch.',
      'Phải đổi sang hàm Sigmoid mới nhân được ma trận.'
    ],
    answer: 0,
    explanation: 'Khi các cột phụ thuộc tuyến tính hoặc d > n, XᵀX có ít nhất một trị riêng bằng 0 (det = 0) nên không tồn tại (XᵀX)⁻¹. Thêm λI với λ > 0 cộng thêm λ vào mọi trị riêng, biến (XᵀX + λI) thành ma trận xác định dương và luôn khả nghịch.'
  },
  {
    id: 'A25',
    module: 'A',
    topic: 'Giải tích cao cấp: Đạo hàm riêng & Gradient',
    difficulty: 'Trung bình',
    question: 'Cho hàm hai biến f(x, y) = 2x³ + 3xy² - 4y. Vector Gradient ∇f(x, y) tại điểm (x, y) = (1, 2) bằng bao nhiêu?',
    options: [
      '(12, 8)',
      '(18, 8)',
      '(18, 12)',
      '(6, 4)'
    ],
    answer: 1,
    explanation: 'Tính từng đạo hàm riêng: ∂f/∂x = 6x² + 3y² → tại (1, 2): 6(1) + 3(4) = 18. ∂f/∂y = 6xy - 4 → tại (1, 2): 6(1)(2) - 4 = 8. Vậy ∇f(1, 2) = (18, 8).'
  },
  {
    id: 'A26',
    module: 'A',
    topic: 'Giải tích cao cấp: Đạo hàm Sigmoid',
    difficulty: 'Trung bình',
    question: 'Cho hàm kích hoạt Sigmoid σ(z) = 1 / (1 + e⁻ᶻ). Giá trị đạo hàm σ\'(z) tại điểm z = 0 bằng bao nhiêu?',
    options: [
      '0.50',
      '0.25',
      '1.00',
      '0.00'
    ],
    answer: 1,
    explanation: 'Đạo hàm Sigmoid có công thức đẹp: σ\'(z) = σ(z)(1 - σ(z)). Tại z = 0 ta có σ(0) = 0.5 → σ\'(0) = 0.5 × 0.5 = 0.25. Đây cũng là giá trị cực đại của σ\'(z), lý giải vì sao mạng sâu dùng Sigmoid dễ bị tiêu biến đạo hàm (Vanishing Gradient).'
  },
  {
    id: 'A27',
    module: 'A',
    topic: 'Giải tích cao cấp: Chain Rule (Backprop)',
    difficulty: 'Cơ bản',
    question: 'Xét một nút tính toán với đầu vào x = 2, trọng số w = 3, biến trung gian z = w · x và đầu ra y = z². Áp dụng quy tắc dây chuyền (Chain Rule), giá trị đạo hàm ∂y/∂w bằng bao nhiêu?',
    options: [
      '12',
      '24',
      '18',
      '36'
    ],
    answer: 1,
    explanation: 'Tại x = 2, w = 3 ta có z = 6. Theo Chain Rule: ∂y/∂w = (∂y/∂z) · (∂z/∂w) = (2z) · x = (2 × 6) × 2 = 24. (Kiểm tra trực tiếp: y = (2w)² = 4w² → dy/dw = 8w = 24).'
  },
  {
    id: 'A28',
    module: 'A',
    topic: 'Giải tích cao cấp: Tích phân & Hàm mật độ (PDF)',
    difficulty: 'Trung bình',
    question: 'Biến ngẫu nhiên liên tục X có hàm mật độ xác suất f(x) = c · x trên đoạn [0, 2] và f(x) = 0 ở ngoài đoạn đó. Giá trị hằng số c và xác suất P(0 ≤ X ≤ 1) lần lượt là:',
    options: [
      'c = 0.5 và P = 0.25',
      'c = 0.5 và P = 0.50',
      'c = 1.0 và P = 0.50',
      'c = 0.25 và P = 0.125'
    ],
    answer: 0,
    explanation: 'Tổng tích phân PDF phải bằng 1: ∫₀² c·x dx = c · (2² / 2) = 2c = 1 → c = 0.5. Khi đó P(0 ≤ X ≤ 1) = ∫₀¹ 0.5x dx = 0.5 · (1² / 2) = 0.25.'
  },
  {
    id: 'A29',
    module: 'A',
    topic: 'Giải tích cao cấp: Ma trận Hessian & Điểm yên ngựa',
    difficulty: 'Nâng cao',
    question: 'Hàm khả vi bậc hai f(x, y) có điểm dừng (∇f = 0) tại điểm p. Biết rằng ma trận Hessian H(p) tại điểm đó có hai trị riêng là λ₁ = 4 và λ₂ = -2. Kết luận nào sau đây CHÍNH XÁC về điểm p?',
    options: [
      'p là điểm cực tiểu cục bộ vì trị riêng lớn nhất dương.',
      'p là điểm cực đại cục bộ vì có trị riêng âm.',
      'p là điểm yên ngựa (Saddle Point) — không phải cực tiểu cũng không phải cực đại.',
      'f(x, y) chắc chắn là hàm lồi toàn cục.'
    ],
    answer: 2,
    explanation: 'Tại điểm dừng ∇f = 0: nếu mọi trị riêng của Hessian đều dương → cực tiểu; đều âm → cực đại; có CẢ trị riêng dương và trị riêng âm → điểm yên ngựa (cong lên theo một hướng, cong xuống theo hướng vuông góc).'
  },
  {
    id: 'A30',
    module: 'A',
    topic: 'Giải tích & Tối ưu: Log-Likelihood',
    difficulty: 'Cơ bản',
    question: 'Trong ước lượng hợp lý cực đại (Maximum Likelihood Estimation), vì sao người ta tối đa hóa tổng Log-Likelihood ∑ ln P(xᵢ | θ) thay vì trực tiếp tối đa hóa tích Likelihood ∏ P(xᵢ | θ)?',
    options: [
      'Vì hàm ln(x) làm thay đổi vị trí tham số θ tối ưu sang giá trị lớn hơn.',
      'Vì ln(x) là hàm đồng biến (giữ nguyên điểm argmax), chuyển phép nhân nhiều xác suất rất nhỏ thành phép cộng giúp tránh tràn số dưới (numerical underflow) và tính đạo hàm dễ hơn.',
      'Vì xác suất luôn có thể mang giá trị âm nên cần lấy log để khử dấu.',
      'Vì đạo hàm của ln(x) luôn bằng hằng số 1.'
    ],
    answer: 1,
    explanation: 'Nhân hàng nghìn xác suất nhỏ hơn 1 trên máy tính sẽ nhanh chóng bị làm tròn về 0 (underflow). Lấy log giữ nguyên điểm cực đại (do ln đồng biến nghiêm ngặt trên (0, +∞)), đổi tích thành tổng và giúp đạo hàm tách rời từng mẫu rất gọn.'
  },

  // ==================== MODULE B: 16 CÂU ====================
  {
    id: 'B01',
    module: 'B',
    topic: 'Python Mutable Trap',
    difficulty: 'Cơ bản',
    question: 'Đoạn mã Python sau in ra kết quả gì?',
    code: 'a = [1, 2, 3]\nb = a\nb.append(4)\nprint(len(a), a is b)',
    options: [
      '3 False',
      '4 True',
      '4 False',
      '3 True'
    ],
    answer: 1,
    explanation: 'Phép gán `b = a` không tạo bản sao mới mà chỉ trỏ `b` vào cùng đối tượng list trong bộ nhớ với `a`. Do đó `b.append(4)` làm thay đổi cả `a`, `len(a)` thành 4 và `a is b` là `True`. Muốn sao chép nông phải dùng `a.copy()` hoặc `a[:]`.'
  },
  {
    id: 'B02',
    module: 'B',
    topic: 'Python Default Argument',
    difficulty: 'Trung bình',
    question: 'Đoạn mã Python sau in ra kết quả nào?',
    code: 'def add_item(x, bucket=[]):\n    bucket.append(x)\n    return bucket\n\nprint(add_item(1))\nprint(add_item(2))',
    options: [
      '[1] rồi [2]',
      '[1] rồi [1, 2]',
      'Lỗi TypeError vì bucket là list',
      '[1, 2] rồi [1, 2]'
    ],
    answer: 1,
    explanation: 'Giá trị mặc định `bucket=[]` chỉ được khởi tạo MỘT lần duy nhất khi định nghĩa hàm, không tạo lại mỗi lần gọi. Vì list có thể thay đổi (mutable), lần gọi thứ hai vẫn dùng lại list `[1]` và nối thêm `2` thành `[1, 2]`. Cách chuẩn là đặt `bucket=None`.'
  },
  {
    id: 'B03',
    module: 'B',
    topic: 'Độ phức tạp Big-O',
    difficulty: 'Cơ bản',
    question: 'Cho một danh sách `nums` gồm n = 100.000 số nguyên và cần kiểm tra xem có tồn tại 2 số nào có tổng bằng `target` không. Cách tiếp cận dùng HashSet (`set`) duyệt một vòng lặp có độ phức tạp thời gian trung bình là:',
    options: [
      'O(n²)',
      'O(n log n)',
      'O(n)',
      'O(1)'
    ],
    answer: 2,
    explanation: 'Duyệt qua n phần tử, ở mỗi bước kiểm tra `(target - x) in seen` và thêm `x` vào `seen` (kiểu `set`) mất trung bình O(1) → tổng thời gian là O(n), nhanh hơn nhiều so với 2 vòng lặp lồng nhau O(n²).'
  },
  {
    id: 'B04',
    module: 'B',
    topic: 'Độ phức tạp Big-O',
    difficulty: 'Trung bình',
    question: 'Đoạn mã Python sau có độ phức tạp thời gian theo n là bao nhiêu?',
    code: 'i = 1\nwhile i < n:\n    for j in range(n):\n        pass\n    i *= 2',
    options: [
      'O(n)',
      'O(n log n)',
      'O(n²)',
      'O(log n)'
    ],
    answer: 1,
    explanation: 'Vòng `while` nhân đôi `i` mỗi bước nên chạy khoảng log₂(n) lần. Mỗi lần vòng `while` thực thi, vòng `for` bên trong chạy n bước → tổng độ phức tạp là O(n log n).'
  },
  {
    id: 'B05',
    module: 'B',
    topic: 'Cấu trúc dữ liệu',
    difficulty: 'Cơ bản',
    question: 'Khi cần xử lý hàng đợi tác vụ theo nguyên tắc FIFO (vào trước ra trước) với hàng triệu thao tác thêm vào cuối và lấy ra từ đầu, cấu trúc nào trong Python cho hiệu năng tối ưu nhất?',
    options: [
      'Dùng list với `append()` và `pop(0)`',
      'Dùng `collections.deque` với `append()` và `popleft()`',
      'Dùng `set` với `add()` và `pop()`',
      'Dùng `tuple` và nối mảng mới mỗi lần thêm'
    ],
    answer: 1,
    explanation: '`list.pop(0)` tốn O(n) vì phải dịch chuyển toàn bộ phần tử còn lại sang trái. `collections.deque` được cài đặt bằng danh sách liên kết hai chiều theo khối nên cả `append()` và `popleft()` đều là O(1).'
  },
  {
    id: 'B06',
    module: 'B',
    topic: 'NumPy Axis',
    difficulty: 'Cơ bản',
    question: 'Đoạn mã NumPy sau in ra kết quả gì?',
    code: 'import numpy as np\na = np.array([[1, 2, 3],\n              [4, 5, 6]])\nprint(a.sum(axis=0))',
    options: [
      '[6 15]',
      '[5 7 9]',
      '21',
      '[[5, 7, 9]]'
    ],
    answer: 1,
    explanation: '`axis=0` cộng gộp dọc theo trục hàng (tức là tính tổng từng cột): 1+4=5, 2+5=7, 3+6=9 → mảng 1D `[5 7 9]`. Nếu dùng `axis=1` sẽ ra `[6 15]`.'
  },
  {
    id: 'B07',
    module: 'B',
    topic: 'NumPy Broadcasting',
    difficulty: 'Trung bình',
    question: 'Trong NumPy, phép cộng `A + B` nào sau đây sẽ BÁO LỖI `ValueError` vì không tương thích quy tắc Broadcasting?',
    options: [
      'A.shape = (3, 4) và B.shape = (4,)',
      'A.shape = (3, 4) và B.shape = (3, 1)',
      'A.shape = (3, 4) và B.shape = (3,)',
      'A.shape = (1, 4) và B.shape = (3, 1)'
    ],
    answer: 2,
    explanation: 'Broadcasting so khớp kích thước từ PHẢI sang TRÁI: hai chiều hợp lệ nếu bằng nhau hoặc có một chiều bằng 1. Với `(3, 4)` và `(3,)`, chiều cuối cùng là `4` và `3` (khác nhau và đều khác 1) → lỗi! Muốn cộng theo hàng phải reshape B thành `(3, 1)`.'
  },
  {
    id: 'B08',
    module: 'B',
    topic: 'Pandas Indexing',
    difficulty: 'Cơ bản',
    question: 'Cho DataFrame `df` có 5 dòng với index mặc định 0, 1, 2, 3, 4. Số lượng dòng trả về của `df.loc[1:3]` và `df.iloc[1:3]` lần lượt là:',
    options: [
      '2 dòng và 2 dòng',
      '3 dòng và 2 dòng',
      '2 dòng và 3 dòng',
      '3 dòng và 3 dòng'
    ],
    answer: 1,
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
      'df[df["age"] == None]',
      'df[df["age"].isna()]',
      'df[df["age"] != df["age"].mean()]'
    ],
    answer: 2,
    explanation: 'Theo chuẩn IEEE 754, `np.nan == np.nan` luôn trả về `False` nên không thể so sánh bằng `==`. Trong Pandas phải dùng `.isna()` hoặc `.isnull()`.'
  },
  {
    id: 'B10',
    module: 'B',
    topic: 'SQL HAVING vs WHERE',
    difficulty: 'Cơ bản',
    question: 'Muốn lấy danh sách các `user_id` có tổng số đơn hàng thành công (`status = \'paid\'`) lớn hơn 5 từ bảng `orders`, câu truy vấn SQL nào viết ĐÚNG?',
    code: '-- Bảng orders(order_id, user_id, status, amount)',
    options: [
      'SELECT user_id FROM orders WHERE status = \'paid\' AND COUNT(*) > 5 GROUP BY user_id;',
      'SELECT user_id FROM orders WHERE status = \'paid\' GROUP BY user_id HAVING COUNT(*) > 5;',
      'SELECT user_id FROM orders GROUP BY user_id HAVING status = \'paid\' AND COUNT(*) > 5;',
      'SELECT user_id FROM orders HAVING COUNT(*) > 5 WHERE status = \'paid\' GROUP BY user_id;'
    ],
    answer: 1,
    explanation: '`WHERE` lọc dòng theo `status = \'paid\'` trước khi gom nhóm; sau `GROUP BY user_id` mới dùng `HAVING COUNT(*) > 5` để lọc điều kiện trên hàm tổng hợp.'
  },
  {
    id: 'B11',
    module: 'B',
    topic: 'SQL LEFT JOIN & NULL',
    difficulty: 'Trung bình',
    question: 'Bảng `users` có 100 người dùng, bảng `orders` lưu các đơn hàng (chỉ 60 người từng mua hàng). Để tìm danh sách 40 người CHƯA từng đặt đơn nào, câu truy vấn nào chính xác?',
    options: [
      'SELECT u.id FROM users u INNER JOIN orders o ON u.id = o.user_id WHERE o.order_id IS NULL;',
      'SELECT u.id FROM users u LEFT JOIN orders o ON u.id = o.user_id WHERE o.order_id IS NULL;',
      'SELECT u.id FROM users u LEFT JOIN orders o ON u.id = o.user_id WHERE o.order_id = NULL;',
      'SELECT u.id FROM users u RIGHT JOIN orders o ON u.id = o.user_id WHERE o.order_id IS NULL;'
    ],
    answer: 1,
    explanation: '`LEFT JOIN` giữ lại toàn bộ 100 người dùng ở bảng `users`; những người chưa có đơn sẽ có `o.order_id` mang giá trị `NULL`. Kiểm tra giá trị rỗng trong SQL bắt buộc dùng `IS NULL`, không dùng `= NULL`.'
  },
  {
    id: 'B12',
    module: 'B',
    topic: 'Data Leakage & Scikit-Learn',
    difficulty: 'Trung bình',
    question: 'Đoạn mã tiền xử lý Scikit-Learn sau mắc lỗi nghiêm trọng nào?',
    code: 'scaler = StandardScaler()\nX_scaled = scaler.fit_transform(X)\nX_train, X_test, y_train, y_test = train_test_split(X_scaled, y, test_size=0.2)\nmodel.fit(X_train, y_train)',
    options: [
      'Lỗi cú pháp vì StandardScaler không có hàm fit_transform.',
      'Data Leakage: đã tính mean/std trên cả tập test trước khi chia train/test.',
      'Không có lỗi nào, đây là quy trình chuẩn nhất.',
      'Lỗi vì cần chuẩn hóa cả biến mục tiêu y trước khi chia.'
    ],
    answer: 1,
    explanation: 'Gọi `scaler.fit_transform(X)` trước `train_test_split` làm thông tin thống kê của `X_test` rò rỉ vào quá trình chuẩn hóa tập huấn luyện. Cách đúng: tách train/test trước, rồi `scaler.fit_transform(X_train)` và chỉ `scaler.transform(X_test)` (hoặc dùng `Pipeline`).'
  },
  {
    id: 'B13',
    module: 'B',
    topic: 'Scikit-Learn Encoding',
    difficulty: 'Trung bình',
    question: 'Cột dữ liệu `thanh_pho` gồm 3 giá trị không có thứ tự: "Hà Nội", "Đà Nẵng", "TP.HCM". Nếu đưa vào mô hình Linear Regression hoặc KNN, cách mã hóa nào phù hợp nhất?',
    options: [
      'Label Encoding gán Hà Nội = 0, Đà Nẵng = 1, TP.HCM = 2.',
      'One-Hot Encoding tạo các cột nhị phân cho từng thành phố.',
      'Xóa luôn cột này vì mô hình không xử lý được dữ liệu chữ.',
      'Lấy độ dài chuỗi tên thành phố thay thế.'
    ],
    answer: 1,
    explanation: 'Nếu dùng Label Encoding (0, 1, 2), các mô hình tuyến tính/khoảng cách sẽ hiểu nhầm TP.HCM > Đà Nẵng > Hà Nội và khoảng cách giữa TP.HCM và Hà Nội gấp đôi Đà Nẵng. One-Hot Encoding tránh áp đặt thứ tự giả này.'
  },
  {
    id: 'B14',
    module: 'B',
    topic: 'Text Preprocessing: BoW & TF-IDF',
    difficulty: 'Cơ bản',
    question: 'Trong xử lý văn bản, vì sao TF-IDF thường hiệu quả hơn Bag-of-Words (CountVectorizer) thuần túy cho bài toán phân loại chủ đề tài liệu?',
    options: [
      'Vì TF-IDF hiểu được ngữ nghĩa đồng nghĩa giữa "ô tô" và "xe hơi".',
      'Vì TF-IDF giảm trọng số các từ xuất hiện tràn lan ở hầu hết văn bản và nhấn mạnh từ xuất hiện nhiều trong một tài liệu cụ thể nhưng hiếm ở tập tài liệu chung.',
      'Vì TF-IDF giữ nguyên thứ tự ngữ pháp của từng từ trong câu.',
      'Vì TF-IDF tạo ra vector chiều nhỏ cố định bằng 128.'
    ],
    answer: 1,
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
      '6 2',
      '4 2',
      '4 1',
      'Lỗi KeyError'
    ],
    answer: 1,
    explanation: 'Có 4 từ duy nhất ("ai", "data", "ml", "rag") nên `len(freq) = 4`. Từ `"ai"` xuất hiện 2 lần nên `freq["ai"] = 2`. Dùng `freq.get(w, 0)` tránh được lỗi `KeyError`.'
  },
  {
    id: 'B16',
    module: 'B',
    topic: 'Xử lý dữ liệu mất cân bằng',
    difficulty: 'Trung bình',
    question: 'Khi áp dụng kỹ thuật sinh mẫu thiểu số (SMOTE) cho bài toán phân loại mất cân bằng lớp, thời điểm nào ĐÚNG để áp dụng SMOTE?',
    options: [
      'Áp dụng trên toàn bộ tập dữ liệu trước khi chia train/test để cả hai tập đều cân bằng.',
      'Chỉ áp dụng trên tập huấn luyện (train fold) SAU khi đã tách tập kiểm tra (test/validation).',
      'Chỉ áp dụng trên tập kiểm tra (test) để đánh giá dễ hơn.',
      'Áp dụng sau khi đã huấn luyện xong mô hình.'
    ],
    answer: 1,
    explanation: 'Nếu chạy SMOTE trước khi chia train/test, các mẫu tổng hợp gần như trùng nhau sẽ rơi vào cả tập train lẫn tập test (Data Leakage nặng), khiến điểm đánh giá ảo cao bất thường. Tập test luôn phải giữ nguyên phân phối thực tế.'
  }
];
