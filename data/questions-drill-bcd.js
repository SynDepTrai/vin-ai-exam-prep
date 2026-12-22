window.EXAM_DATA = window.EXAM_DATA || {};

// Bộ mở rộng 38 bài tập mới cho Module B (+13), Module C (+15: 8 ML cơ bản + 7 DL/LLM/Product), Module D (+10)
window.EXAM_DATA.QUESTIONS_DRILL_BCD = [
  // ==================== MODULE B: +13 BÀI TẬP DỮ LIỆU & HỆ THỐNG AI ====================
  {
    id: 'BA01',
    module: 'B',
    topic: 'NumPy: np.argmax cho đầu ra Softmax',
    difficulty: 'Cơ bản',
    question: 'Mảng xác suất đầu ra `probs` từ mô hình phân loại 3 lớp cho 2 mẫu dữ liệu như bên dưới. Đoạn mã `np.argmax(probs, axis=1)` trả về kết quả nào?',
    code: 'probs = np.array([[0.1, 0.7, 0.2],\n                  [0.6, 0.3, 0.1]])\nprint(np.argmax(probs, axis=1))',
    options: [
      '[1 0]',
      '[0 1]',
      '[0.7 0.6]',
      '[1 0 0]'
    ],
    answer: 0,
    explanation: '`axis=1` tìm CHỈ SỐ (index) của phần tử lớn nhất theo từng HÀNG (mỗi hàng là 1 mẫu): hàng 0 lớn nhất tại cột 1 (0.7), hàng 1 lớn nhất tại cột 0 (0.6) → `[1 0]`.'
  },
  {
    id: 'BA02',
    module: 'B',
    topic: 'NumPy: Phép * (Hadamard) vs @ (Nhân ma trận)',
    difficulty: 'Cơ bản',
    question: 'Trong NumPy, cho hai mảng 2D `A` và `B` cùng kích thước (2, 2). Sự khác nhau giữa `A * B` và `A @ B` là gì?',
    options: [
      '`A * B` nhân từng phần tử tương ứng (element-wise / Hadamard); `A @ B` (hoặc `np.matmul`) thực hiện phép nhân ma trận chuẩn đại số tuyến tính.',
      'Cả hai đều thực hiện phép nhân ma trận giống hệt nhau.',
      '`A * B` là nhân ma trận, còn `A @ B` là cộng hai ma trận.',
      '`A @ B` chỉ dùng cho ma trận 1 chiều.'
    ],
    answer: 0,
    explanation: 'Đây là lỗi cực phổ biến khi code ML bằng NumPy/PyTorch: toán tử `*` luôn là nhân theo từng vị trí phần tử, còn `@` (hoặc `np.dot`/`np.matmul`) mới là nhân ma trận.'
  },
  {
    id: 'BA03',
    module: 'B',
    topic: 'NumPy: Reshape với -1 (Batching Tensor)',
    difficulty: 'Cơ bản',
    question: 'Một batch ảnh có kích thước tensor `X.shape = (32, 28, 28)` (32 ảnh xám 28×28). Khi cần trải phẳng mỗi ảnh thành vector để đưa vào tầng MLP bằng lệnh `X.reshape(32, -1)`, kích thước mới của `X` là:',
    options: [
      '(32, 784)',
      '(32, 56)',
      '(784, 32)',
      'Lỗi ValueError vì không được truyền số âm -1'
    ],
    answer: 0,
    explanation: 'Tham số `-1` yêu cầu NumPy/PyTorch tự suy ra chiều còn lại sao cho tổng số phần tử không đổi: 28 × 28 = 784 → shape mới là `(32, 784)`.'
  },
  {
    id: 'BA04',
    module: 'B',
    topic: 'Tiền xử lý ML: MinMaxScaler vs StandardScaler',
    difficulty: 'Trung bình',
    question: 'Tập dữ liệu đầu vào có một vài điểm ngoại lai (outliers) cực lớn ở cột thu nhập. Giữa `MinMaxScaler` (ép về [0, 1]) và `StandardScaler` / `RobustScaler`, nhận xét nào đúng nhất?',
    options: [
      'MinMaxScaler rất nhạy với outliers vì một giá trị cực lớn sẽ ép toàn bộ dữ liệu bình thường còn lại dồn sát vào một khoảng siêu hẹp gần 0; RobustScaler (dùng Median & IQR) bền vững nhất với outliers.',
      'MinMaxScaler hoàn toàn miễn nhiễm với outliers.',
      'StandardScaler tự động xóa hết mọi dòng chứa outliers.',
      'Không cần chuẩn hóa khi dùng KNN hoặc K-Means.'
    ],
    answer: 0,
    explanation: 'Vì MinMaxScaler chia cho `(max - min)`, chỉ cần 1 outlier gấp 100 lần cũng làm mất độ phân giải của 99.9% điểm dữ liệu còn lại. RobustScaler dùng `(x - median) / IQR` chống ngoại lai hiệu quả.'
  },
  {
    id: 'BA05',
    module: 'B',
    topic: 'Chia dữ liệu: Stratified K-Fold',
    difficulty: 'Cơ bản',
    question: 'Với bộ dữ liệu phân loại gian lận cực mất cân bằng (chỉ 1% nhãn dương), vì sao nên dùng `StratifiedKFold` thay vì `KFold` ngẫu nhiên thông thường?',
    options: [
      'StratifiedKFold đảm bảo tỷ lệ lớp dương/âm (1% / 99%) được giữ nguyên đồng đều trong MỌI fold, tránh trường hợp một fold kiểm định vô tình không có (hoặc có quá ít) mẫu gian lận.',
      'StratifiedKFold tự động nhân bản số mẫu gian lận lên 50%.',
      'StratifiedKFold chạy nhanh hơn KFold 10 lần.',
      'KFold thông thường không chạy được trên dữ liệu nhị phân.'
    ],
    answer: 0,
    explanation: 'Chia phân tầng (Stratified) giúp điểm đánh giá giữa các fold ổn định và đại diện đúng phân phối lớp thực tế.'
  },
  {
    id: 'BA06',
    module: 'B',
    topic: 'Chuỗi thời gian: TimeSeriesSplit vs Random Split',
    difficulty: 'Trung bình',
    question: 'Khi xây mô hình AI dự báo nhu cầu điện tiêu thụ theo ngày trong 3 năm, vì sao KHÔNG được dùng `train_test_split(..., shuffle=True)` ngẫu nhiên?',
    options: [
      'Vì trộn ngẫu nhiên sẽ đưa dữ liệu của tương lai (VD ngày 20/10) vào tập train để dự đoán quá khứ (ngày 19/10) gây rò rỉ tương lai (Temporal Data Leakage); phải chia theo trình tự thời gian (TimeSeriesSplit).',
      'Vì dữ liệu chuỗi thời gian không có nhãn y.',
      'Vì Scikit-Learn cấm dùng shuffle trên cột số thực.',
      'Vì trộn ngẫu nhiên làm tăng thời gian huấn luyện.'
    ],
    answer: 0,
    explanation: 'Dự báo tương lai chỉ được phép dùng thông tin quá khứ. Dùng dữ liệu tương lai để train tạo điểm offline ảo cực cao nhưng thất bại hoàn toàn ngoài thực tế.'
  },
  {
    id: 'BA07',
    module: 'B',
    topic: 'Feature Engineering: Biến chu kỳ & Log-Transform',
    difficulty: 'Trung bình',
    question: 'Khi đưa đặc trưng "Giờ trong ngày" (0 đến 23) vào mô hình mạng nơ-ron dự đoán lưu lượng giao thông, vì sao mã hóa chu kỳ bằng cặp `(sin(2π·h/24), cos(2π·h/24))` tốt hơn giữ nguyên số nguyên 0..23?',
    options: [
      'Vì trên trục số nguyên, 23h và 0h cách xa nhau nhất (23 đơn vị) dù thực tế chúng sát cạnh nhau (chỉ cách 1 giờ); mã hóa sin/cos đặt chúng kế bên nhau trên đường tròn đơn vị.',
      'Vì mạng nơ-ron không nhận được số lớn hơn 10.',
      'Vì mã hóa sin/cos làm giảm số chiều đặc trưng từ 1 xuống 0.',
      'Để biến bài toán hồi quy thành bài toán phân cụm.'
    ],
    answer: 0,
    explanation: 'Cyclical Encoding bảo toàn tính liên tục đầu-cuối của các đặc trưng chu kỳ như giờ trong ngày, thứ trong tuần, tháng trong năm hoặc góc phương vị.'
  },
  {
    id: 'BA08',
    module: 'B',
    topic: 'Pandas: Xử lý Outliers bằng quy tắc IQR',
    difficulty: 'Cơ bản',
    question: 'Theo quy tắc thống kê IQR (Interquartile Range = Q3 - Q1), một giá trị thường bị gắn cờ là ngoại lai (outlier) khi nằm ngoài khoảng nào?',
    options: [
      '[Q1 - 1.5 × IQR,  Q3 + 1.5 × IQR]',
      '[Q1 - 0.5 × IQR,  Q3 + 0.5 × IQR]',
      '[Mean - 1 × IQR,  Mean + 1 × IQR]',
      '[Min,  Max]'
    ],
    answer: 0,
    explanation: 'Ngưỡng Tukey chuẩn: dưới `Q1 - 1.5·IQR` hoặc trên `Q3 + 1.5·IQR`. Tùy bài toán AI (VD gian lận hay cảm biến lỗi), ta cần phân tích xem outlier là lỗi nhập liệu (cần sửa/lọc) hay chính là tín hiệu quan trọng (giữ nguyên!).'
  },
  {
    id: 'BA09',
    module: 'B',
    topic: 'NLP Tokenization: Subword (BPE) vs Word-level',
    difficulty: 'Trung bình',
    question: 'Vì sao các mô hình LLM hiện đại (GPT, Gemini, Llama) dùng bộ tách từ cấp đơn vị con (Subword Tokenization như BPE / SentencePiece) thay vì tách theo từng từ hoàn chỉnh (Word-level)?',
    options: [
      'Giải quyết triệt để vấn đề từ ngoài từ điển (Out-of-Vocabulary / OOV) bằng cách ghép các mảnh phổ biến cho từ mới/từ hiếm/mã sản phẩm, đồng thời giữ kích thước bảng từ vựng gọn nhẹ.',
      'Vì Subword biến toàn bộ văn bản thành 1 token duy nhất.',
      'Vì Word-level không thể đọc được tiếng Anh.',
      'Vì Subword loại bỏ nhu cầu dùng Embedding.'
    ],
    answer: 0,
    explanation: 'Word-level gặp OOV (`<UNK>`) liên tục và bộ từ vựng phình to hàng triệu từ; Character-level lại làm chuỗi quá dài. Subword (BPE/WordPiece/Unigram) cân bằng tối ưu cả hai.'
  },
  {
    id: 'BA10',
    module: 'B',
    topic: 'Deep Learning Engineering: Gradient Accumulation',
    difficulty: 'Nâng cao',
    question: 'Khi fine-tune LLM trên một GPU bị giới hạn VRAM, bạn muốn huấn luyện với batch size hiệu dụng là 32 nhưng GPU chỉ chứa nổi batch size = 4 trước khi báo lỗi Out-Of-Memory (CUDA OOM). Kỹ thuật nào giải quyết trực tiếp bài toán này?',
    options: [
      'Gradient Accumulation: chạy 8 micro-batch liên tiếp (mỗi lần 4 mẫu), cộng dồn gradient lại rồi mới gọi `optimizer.step()` và `zero_grad()` một lần.',
      'Xóa bớt 7/8 dữ liệu huấn luyện.',
      'Tăng learning rate lên gấp 8 lần mà không cộng gradient.',
      'Chuyển trọng số từ FP16 lên FP64.'
    ],
    answer: 0,
    explanation: 'Gradient Accumulation giả lập chính xác toán học của batch size lớn (4 × 8 = 32) với mức tiêu thụ VRAM chỉ tương đương micro-batch = 4 (đánh đổi nhẹ về thời gian tính toán tuần tự).'
  },
  {
    id: 'BA11',
    module: 'B',
    topic: 'MLOps: Training–Serving Skew & Feature Store',
    difficulty: 'Trung bình',
    question: 'Hiện tượng "Training–Serving Skew" trong hệ thống ML production là gì và Feature Store giúp giảm thiểu nó như thế nào?',
    options: [
      'Là sự sai lệch công thức tính đặc trưng giữa lúc huấn luyện offline (Pandas/SQL) và lúc dự đoán online thời gian thực (Java/Go/API) làm mô hình tụt chất lượng. Feature Store định nghĩa và cung cấp chung một nguồn đặc trưng nhất quán cho cả train và serving.',
      'Là hiện tượng dữ liệu đầu vào bị lệch phải.',
      'Là lỗi mất điện giữa chừng khi huấn luyện mô hình.',
      'Là sự chênh lệch giữa số lượng CPU và GPU.'
    ],
    answer: 0,
    explanation: 'Rất nhiều mô hình AI ngoài thực tế hỏng không phải do thuật toán mà do code tính feature lúc serving (VD cách xử lý NULL, múi giờ, cửa sổ 7 ngày) hơi khác với code lúc huấn luyện.'
  },
  {
    id: 'BA12',
    module: 'B',
    topic: 'Tối ưu hệ thống LLM: Semantic Caching',
    difficulty: 'Trung bình',
    question: 'Hệ thống Chatbot CSKH nhận hàng chục nghìn câu hỏi lặp ý nghĩa (VD: "đổi trả hàng thế nào?" và "chính sách hoàn trả sản phẩm ra sao?"). Kỹ thuật "Semantic Caching" hoạt động như thế nào để giảm mạnh chi phí API LLM và độ trễ?',
    options: [
      'Lưu vector embedding của các câu hỏi trước kèm câu trả lời chuẩn; khi có câu hỏi mới có Cosine Similarity vượt ngưỡng rất cao (VD > 0.95) và không chứa thông tin cá nhân hóa, trả ngay kết quả từ cache mà không cần gọi lại LLM.',
      'Trả về cùng một câu trả lời giống hệt nhau cho mọi khách hàng bất kể họ hỏi gì.',
      'Nén toàn bộ lịch sử trò chuyện vào cookie trình duyệt.',
      'Chỉ cache các câu hỏi trùng khớp từng ký tự một.'
    ],
    answer: 0,
    explanation: 'Exact-match cache bỏ sót các câu hỏi cùng ý khác cách diễn đạt. Semantic Cache dùng Embedding similarity giúp giảm 30–60% chi phí LLM cho câu hỏi FAQ (lưu ý chỉ áp dụng cho câu hỏi chung, KHÔNG cache câu hỏi mang dữ liệu cá nhân từng user!).'
  },
  {
    id: 'BA13',
    module: 'B',
    topic: 'Pandas: groupby().transform() vs groupby().agg()',
    difficulty: 'Trung bình',
    question: 'Khi tạo đặc trưng mới "tỷ lệ giá trị đơn hàng so với mức chi tiêu trung bình của chính khách hàng đó" trong Pandas, vì sao `df.groupby("user_id")["amount"].transform("mean")` tiện hơn `.agg("mean")`?',
    options: [
      'Vì `transform("mean")` trả về Series có ĐÚNG chiều dài và index ban đầu của `df`, cho phép chia trực tiếp `df["amount"] / ...` mà không cần bước `merge` lại.',
      'Vì `agg("mean")` không tính được giá trị trung bình.',
      'Vì `transform` tự động xóa toàn bộ cột khác khỏi DataFrame.',
      'Vì `transform` chỉ dùng được cho cột kiểu chuỗi.'
    ],
    answer: 0,
    explanation: '`agg` nén mỗi nhóm xuống 1 dòng (làm giảm số dòng bảng); `transform` phát lại (broadcast) giá trị tổng hợp của nhóm ra đúng mọi dòng gốc của nhóm đó — cực tiện cho Feature Engineering.'
  },
  {
    id: 'NP01',
    module: 'B',
    topic: 'NumPy: Cắt mảng 2D (Slicing)',
    difficulty: 'Cơ bản',
    question: 'Đoạn mã NumPy sau in ra kết quả và kích thước (shape) nào?',
    code: 'a = np.array([[10, 20, 30],\n              [40, 50, 60],\n              [70, 80, 90]])\nsub = a[1:, :2]\nprint(sub.tolist(), sub.shape)',
    options: [
      '[[40, 50], [70, 80]] (2, 2)',
      '[[10, 20], [40, 50]] (2, 2)',
      '[[40, 50, 60], [70, 80, 90]] (2, 3)',
      '[[50, 60], [80, 90]] (2, 2)'
    ],
    answer: 0,
    explanation: '`1:` lấy từ hàng chỉ số 1 đến hết (hàng 1 và 2). `:2` lấy từ cột 0 đến trước cột 2 (cột 0 và 1) → `[[40, 50], [70, 80]]`, shape `(2, 2)`.'
  },
  {
    id: 'NP02',
    module: 'B',
    topic: 'NumPy: Boolean Masking (Cài đặt ReLU)',
    difficulty: 'Cơ bản',
    question: 'Đoạn mã NumPy sau thực hiện thao tác nào và in ra mảng kết quả gì?',
    code: 'x = np.array([-2, 3, 0, -5, 4])\nx[x < 0] = 0\nprint(x)',
    options: [
      '[0 3 0 0 4] — đây chính là hàm kích hoạt ReLU(x) = max(0, x)',
      '[-2 0 0 -5 0]',
      '[False True False False True]',
      'Lỗi TypeError vì không thể gán bằng mảng boolean'
    ],
    answer: 0,
    explanation: 'Boolean indexing `x[x < 0] = 0` chọn mọi phần tử âm và gán thẳng bằng 0 (hoặc dùng `np.maximum(0, x)`), cho ra `[0 3 0 0 4]`.'
  },
  {
    id: 'NP03',
    module: 'B',
    topic: 'NumPy: keepdims=True khi chuẩn hóa theo hàng',
    difficulty: 'Trung bình',
    question: 'Cho ma trận đặc trưng `X` có `X.shape = (10, 4)` (10 mẫu, 4 đặc trưng). Muốn trừ mỗi hàng cho giá trị trung bình của chính hàng đó (dùng trong LayerNorm / Softmax ổn định số học), biểu thức nào ĐÚNG theo quy tắc Broadcasting?',
    options: [
      'X - X.mean(axis=1, keepdims=True)',
      'X - X.mean(axis=1)',
      'X - X.mean(axis=0, keepdims=True)',
      'X - X.mean()'
    ],
    answer: 0,
    explanation: '`X.mean(axis=1)` trả về shape `(10,)`, không cộng/trừ được với `(10, 4)` vì chiều cuối `10 ≠ 4` (ValueError). Thêm `keepdims=True` giữ shape `(10, 1)` nên broadcast hoàn hảo với `(10, 4)`!'
  },
  {
    id: 'NP04',
    module: 'B',
    topic: 'NumPy: Ghép mảng vstack vs hstack',
    difficulty: 'Cơ bản',
    question: 'Cho hai mảng 2D `a` và `b` đều có `shape = (3, 2)`. Kích thước của `np.vstack([a, b])` và `np.hstack([a, b])` lần lượt là:',
    options: [
      '(6, 2) và (3, 4)',
      '(3, 4) và (6, 2)',
      '(6, 4) và (3, 2)',
      '(2, 3, 2) và (3, 2, 2)'
    ],
    answer: 0,
    explanation: '`vstack` (vertical stack = `concatenate(..., axis=0)`) xếp chồng theo chiều dọc (tăng số hàng → `(6, 2)`). `hstack` (horizontal stack = `axis=1`) ghép ngang (tăng số cột → `(3, 4)`).'
  },
  {
    id: 'NP05',
    module: 'B',
    topic: 'NumPy: Vectorization vs vòng lặp Python',
    difficulty: 'Cơ bản',
    question: 'Tại sao tính tích vô hướng hai vector 10 triệu phần tử bằng NumPy (`np.dot(a, b)`) lại nhanh hơn hàng chục đến hàng trăm lần so với vòng lặp `for` thuần trong Python?',
    options: [
      'Vì mảng `ndarray` lưu dữ liệu cùng kiểu liên tiếp trong bộ nhớ và thực thi phép toán bằng mã C/BLAS kết hợp tập lệnh song song SIMD, tránh chi phí kiểm tra kiểu động từng phần tử của Python.',
      'Vì NumPy tự động bỏ qua 90% phần tử ở giữa để tính gần đúng.',
      'Vì NumPy luôn chạy trên card đồ họa GPU thay vì CPU.',
      'Vì Python không hỗ trợ phép nhân số thực trong vòng lặp `for`.'
    ],
    answer: 0,
    explanation: 'List Python chứa con trỏ tới từng object rời rạc và phải kiểm tra kiểu động ở mỗi bước lặp; NumPy dùng vùng nhớ C liên tục + thư viện BLAS/SIMD tối ưu phần cứng (chạy trên CPU, còn muốn chạy GPU dùng PyTorch/CuPy/JAX).'
  },

  // ==================== MODULE C: +8 ML CƠ BẢN + 7 DL/LLM/PRODUCT ====================
  {
    id: 'MLA01',
    module: 'C',
    coreGroup: 'ml-basic',
    topic: 'ML cơ bản: KNN với khoảng cách Manhattan (L1)',
    difficulty: 'Cơ bản',
    question: 'Cho điểm cần dự đoán P = (2, 3) và 3 điểm huấn luyện: A = (0, 1), B = (5, 3), C = (1, 5). Khoảng cách Manhattan (L1: |x₁-x₂| + |y₁-y₂|) từ P lần lượt đến A, B, C là:',
    options: [
      '4, 3 và 3',
      '2.83, 3 và 2.24',
      '2, 3 và 2',
      '4, 9 và 5'
    ],
    answer: 0,
    explanation: 'd(P, A) = |2-0| + |3-1| = 2 + 2 = 4; d(P, B) = |2-5| + |3-3| = 3 + 0 = 3; d(P, C) = |2-1| + |3-5| = 1 + 2 = 3. (Đáp án B là khoảng cách Euclid L2).'
  },
  {
    id: 'MLA02',
    module: 'C',
    coreGroup: 'ml-basic',
    topic: 'ML cơ bản: Hệ số xác định R² (Hồi quy)',
    difficulty: 'Trung bình',
    question: 'Một mô hình hồi quy tuyến tính dự đoán trên 3 mẫu: giá trị thật y = [2, 4, 6] (trung bình ȳ = 4) và dự đoán ŷ = [3, 4, 5]. Hệ số xác định R² = 1 - (∑(y - ŷ)² / ∑(y - ȳ)²) bằng bao nhiêu?',
    options: [
      '0.50',
      '0.75',
      '0.25',
      '1.00'
    ],
    answer: 1,
    explanation: 'Tổng bình phương sai số SSE = (2-3)² + (4-4)² + (6-5)² = 1 + 0 + 1 = 2. Tổng bình phương biến thiên SST = (2-4)² + (4-4)² + (6-4)² = 4 + 0 + 4 = 8. Vậy R² = 1 - 2/8 = 0.75 (mô hình giải thích được 75% phương sai của y).'
  },
  {
    id: 'MLA03',
    module: 'C',
    coreGroup: 'ml-basic',
    topic: 'ML cơ bản: Logistic Regression & Log-Odds',
    difficulty: 'Trung bình',
    question: 'Trong Logistic Regression, tổ hợp tuyến tính z = wᵀx + b có ý nghĩa thống kê là Log-Odds `ln(p / (1 - p))`. Nếu xác suất sự kiện p = 0.8 thì tỷ số Odds `p / (1 - p)` bằng bao nhiêu, và khi p = 0.5 thì Log-Odds bằng bao nhiêu?',
    options: [
      'Odds = 4 và Log-Odds tại p = 0.5 bằng 0',
      'Odds = 0.8 và Log-Odds tại p = 0.5 bằng 0.5',
      'Odds = 5 và Log-Odds tại p = 0.5 bằng 1',
      'Odds = 0.25 và Log-Odds tại p = 0.5 bằng -1'
    ],
    answer: 0,
    explanation: 'Tại p = 0.8: Odds = 0.8 / (1 - 0.8) = 0.8 / 0.2 = 4 (tức khả năng xảy ra gấp 4 lần không xảy ra). Tại p = 0.5: Odds = 1 → ln(1) = 0.'
  },
  {
    id: 'MLA04',
    module: 'C',
    coreGroup: 'ml-basic',
    topic: 'ML cơ bản: Cắt tỉa Cây quyết định (Pruning)',
    difficulty: 'Cơ bản',
    question: 'Một cây quyết định (Decision Tree) không giới hạn độ sâu đạt 100% Accuracy trên tập train nhưng chỉ 65% trên tập test. Bộ tham số nào trong Scikit-Learn giúp kiểm soát trực tiếp tình trạng Overfitting này (Pre-pruning)?',
    options: [
      'Giảm `max_depth`, tăng `min_samples_split` và tăng `min_samples_leaf`.',
      'Tăng `max_depth` lên vô hạn và đặt `min_samples_leaf = 1`.',
      'Đổi từ Gini sang Entropy là chắc chắn hết Overfitting.',
      'Chuẩn hóa dữ liệu đầu vào bằng StandardScaler.'
    ],
    answer: 0,
    explanation: 'Cây quá sâu sẽ tạo ra các lá chỉ chứa 1 mẫu (học thuộc lòng nhiễu). Giới hạn độ sâu (`max_depth`) và yêu cầu số mẫu tối thiểu ở mỗi lá (`min_samples_leaf`) là cách chống overfit chuẩn cho Decision Tree.'
  },
  {
    id: 'MLA05',
    module: 'C',
    coreGroup: 'ml-basic',
    topic: 'ML cơ bản: DBSCAN vs K-Means',
    difficulty: 'Trung bình',
    question: 'Dữ liệu không gian 2D tạo thành hai cụm hình lưỡi liềm lồng nhau (non-spherical) và chứa khá nhiều điểm nhiễu rời rạc. Thuật toán phân cụm nào phù hợp hơn hẳn K-Means?',
    options: [
      'DBSCAN (phân cụm dựa trên mật độ): phát hiện được cụm có hình dạng bất kỳ, tự động gán nhãn điểm nhiễu (noise/outliers) và không cần biết trước số cụm K.',
      'K-Means luôn tốt hơn vì luôn tạo ra cụm hình tròn.',
      'Linear Regression vì đây là bài toán không giám sát.',
      'Naive Bayes vì có tính độc lập điều kiện.'
    ],
    answer: 0,
    explanation: 'K-Means giả định cụm hình cầu lồi và ép mọi điểm nhiễu vào một cụm nào đó. DBSCAN (tham số `eps` và `min_samples`) tách rất tốt cụm hình dạng phức tạp và lọc điểm nhiễu.'
  },
  {
    id: 'MLA06',
    module: 'C',
    coreGroup: 'ml-basic',
    topic: 'ML cơ bản: ElasticNet (L1 + L2)',
    difficulty: 'Cơ bản',
    question: 'Vì sao trong hồi quy có nhiều đặc trưng tương quan mạnh với nhau (correlated features), người ta thường ưu tiên **ElasticNet** thay vì chỉ dùng Lasso (L1)?',
    options: [
      'Lasso (L1) có xu hướng chọn tùy ý 1 đặc trưng trong nhóm tương quan và đẩy các đặc trưng còn lại về 0 (thiếu ổn định); ElasticNet kết hợp cả L1 và L2 giúp vừa chọn đặc trưng vừa chia sẻ trọng số ổn định cho nhóm tương quan.',
      'ElasticNet bỏ qua hoàn toàn cả L1 và L2.',
      'ElasticNet chỉ dùng cho mạng nơ-ron sâu.',
      'Lasso không thể chạy khi có hơn 10 đặc trưng.'
    ],
    answer: 0,
    explanation: 'ElasticNet thêm hình phạt λ₁∑|w| + λ₂∑w², kết hợp tính thưa của Lasso và tính ổn định nhóm của Ridge.'
  },
  {
    id: 'MLA07',
    module: 'C',
    coreGroup: 'ml-basic',
    topic: 'ML cơ bản: Bagging vs Boosting vs Stacking',
    difficulty: 'Trung bình',
    question: 'Sự khác biệt cốt lõi của kỹ thuật Ensemble **Stacking** so với **Bagging** và **Boosting** là gì?',
    options: [
      'Stacking kết hợp nhiều họ mô hình KHÁC LOẠI (VD: Logistic Regression + Random Forest + XGBoost) rồi huấn luyện thêm một mô hình tầng hai (Meta-learner) học cách phối trọng số dự đoán của các mô hình tầng một.',
      'Stacking chỉ lặp lại cùng một mô hình Decision Tree duy nhất.',
      'Stacking không dùng Cross-Validation nên không bao giờ bị Overfitting.',
      'Stacking chỉ dùng để giảm chiều dữ liệu giống PCA.'
    ],
    answer: 0,
    explanation: 'Bagging/Boosting thường kết hợp cùng một loại weak/base learner (như cây quyết định); Stacking kết hợp mô hình đa dạng qua meta-model (phải dùng dự đoán out-of-fold để tránh leakage!).'
  },
  {
    id: 'MLA08',
    module: 'C',
    coreGroup: 'ml-basic',
    topic: 'ML cơ bản: Softmax Temperature Scaling',
    difficulty: 'Trung bình',
    question: 'Trong phân phối Softmax có nhiệt độ `Softmax(z / T)`, điều gì xảy ra với phân phối xác suất khi T → 0⁺ và khi T → +∞?',
    options: [
      'Khi T → 0⁺ phân phối nhọn dần thành one-hot (dồn hết xác suất vào lớp logit lớn nhất); khi T → +∞ phân phối phẳng dần thành phân phối đều (các lớp ngang nhau).',
      'Khi T → 0⁺ phân phối trở thành phân phối đều; khi T → +∞ dồn hết vào 1 lớp.',
      'Nhiệt độ T không làm thay đổi hình dạng phân phối xác suất.',
      'Khi T > 1 tổng xác suất các lớp sẽ lớn hơn 1.'
    ],
    answer: 0,
    explanation: 'Chia cho T nhỏ phóng đại sự chênh lệch giữa các logit (tự tin cực cao/ít ngẫu nhiên); chia cho T lớn làm mờ sự chênh lệch giữa các logit (đa dạng/ngẫu nhiên cao hơn trong LLM).'
  },
  {
    id: 'AI01',
    module: 'C',
    topic: 'Deep Learning: Tính kích thước đầu ra CNN (Conv2D)',
    difficulty: 'Trung bình',
    question: 'Một ảnh đặc trưng đầu vào kích thước 32×32 đi qua tầng tích chập Conv2D có kích thước bộ lọc K = 4×4, padding P = 1 và bước trượt stride S = 2. Kích thước không gian (H × W) của đầu ra bằng bao nhiêu?',
    options: [
      '16 × 16',
      '15 × 15',
      '32 × 32',
      '14 × 14'
    ],
    answer: 0,
    explanation: 'Áp dụng công thức chuẩn CNN: Output = ⌊(W - K + 2P) / S⌋ + 1 = ⌊(32 - 4 + 2×1) / 2⌋ + 1 = 30/2 + 1 = 16 → 16 × 16.'
  },
  {
    id: 'AI02',
    module: 'C',
    topic: 'Deep Learning: Dropout & BatchNorm khi Train vs Eval',
    difficulty: 'Trung bình',
    question: 'Khi chuyển mô hình PyTorch từ huấn luyện sang suy luận dự đoán thực tế, vì sao BẮT BUỘC phải gọi `model.eval()`?',
    options: [
      'Để tắt Dropout (dùng toàn bộ nơ-ron cho kết quả ổn định) và chuyển BatchNorm sang dùng thống kê tích lũy (running mean/var) thay vì tính theo từng batch đầu vào (đặc biệt khi dự đoán 1 mẫu duy nhất).',
      'Để xóa hết trọng số mô hình nhằm tiết kiệm RAM.',
      'Để tự động tăng tốc độ học learning rate.',
      'Không cần thiết vì kết quả train và eval luôn giống nhau 100%.'
    ],
    answer: 0,
    explanation: 'Quên gọi `model.eval()` là lỗi production kinh điển khiến cùng một đầu vào mỗi lần dự đoán ra một kết quả khác nhau (do Dropout vẫn tắt ngẫu nhiên) và sai lệch thống kê BatchNorm.'
  },
  {
    id: 'AI03',
    module: 'C',
    topic: 'RAG thực chiến: Chunk Size & Chunk Overlap',
    difficulty: 'Trung bình',
    question: 'Khi thiết kế bước chia nhỏ tài liệu (Chunking) cho hệ thống RAG, tác dụng của việc đặt một đoạn gối đầu (`chunk_overlap`, VD 10–15%) giữa hai đoạn liên tiếp là gì?',
    options: [
      'Giữ nguyên ngữ cảnh bị cắt ngang ở ranh giới giữa hai đoạn (VD một câu hoặc một điều khoản nằm vắt qua điểm cắt), tránh mất thông tin khi truy xuất.',
      'Nhân đôi dung lượng lưu trữ mà không mang lại lợi ích gì.',
      'Tự động dịch tài liệu sang nhiều ngôn ngữ.',
      'Loại bỏ hoàn toàn nhu cầu dùng Embedding.'
    ],
    answer: 0,
    explanation: 'Chunk quá nhỏ làm mất ngữ cảnh; chunk quá lớn làm loãng vector embedding và nhiễu prompt. Chunk size vừa phải kèm overlap 10–20% (hoặc semantic/structural chunking theo đề mục) giúp Retriever tìm chính xác hơn.'
  },
  {
    id: 'AI04',
    module: 'C',
    topic: 'LLM thực chiến: Hiện tượng "Lost in the Middle"',
    difficulty: 'Nâng cao',
    question: 'Hiện tượng "Lost in the Middle" trong các mô hình LLM có cửa sổ ngữ cảnh dài (long context) mô tả vấn đề gì và ảnh hưởng thế nào tới thiết kế hệ thống RAG?',
    options: [
      'LLM có xu hướng chú ý tốt nhất tới thông tin nằm ở phần ĐẦU và phần CUỐI của prompt, nhưng dễ bỏ sót thông tin quan trọng nằm lọt thỏm ở GIỮA ngữ cảnh dài → trong RAG cần giới hạn top-k chất lượng cao và dùng Reranker đặt đoạn liên quan nhất lên đầu.',
      'LLM luôn quên câu hỏi đầu tiên của người dùng.',
      'LLM chỉ đọc được đúng 500 từ ở chính giữa tài liệu.',
      'Cửa sổ ngữ cảnh càng dài thì độ chính xác và độ trễ luôn càng tốt.'
    ],
    answer: 0,
    explanation: 'Nhồi 50 đoạn tài liệu vào prompt dù vừa context window vẫn làm tăng mạnh chi phí, tăng TTFT và tụt độ chính xác do Lost in the Middle. Rerank chọn top 3–5 đoạn sắc nét nhất thường tốt hơn hẳn.'
  },
  {
    id: 'AI05',
    module: 'C',
    topic: 'Đánh giá GenAI: Golden Dataset & LLM-as-a-Judge',
    difficulty: 'Trung bình',
    question: 'Khi nâng cấp prompt hoặc đổi mô hình cho ứng dụng GenAI trong doanh nghiệp, quy trình đánh giá chuyên nghiệp nhất trước khi phát hành là gì?',
    options: [
      'Tự chat thử 3–4 câu thấy "có vẻ hay" rồi đẩy thẳng lên production.',
      'Chạy đánh giá tự động trên một bộ kiểm thử chuẩn gồm hàng trăm ca điển hình + ca biên (Golden Dataset), kết hợp chấm bằng quy tắc cứng (JSON hợp lệ, trích dẫn) và LLM-as-a-Judge đã được hiệu chỉnh đối chiếu với chuyên gia con người.',
      'Chỉ đo tốc độ gõ chữ của mô hình.',
      'Phát hành ngay rồi xem phản hồi trên mạng xã hội.'
    ],
    answer: 1,
    explanation: '"Vibe check" (test tay vài câu) rất dễ bỏ sót hồi quy chất lượng (regression). Xây dựng bộ Eval tự động trên Golden Dataset giúp so sánh định lượng mọi thay đổi prompt/RAG/model.'
  },
  {
    id: 'AI06',
    module: 'C',
    topic: 'Tư duy sản phẩm AI: Tối ưu chi phí LLM (Model Routing)',
    difficulty: 'Trung bình',
    question: 'Chi phí API LLM của sản phẩm đang tăng quá cao vì mọi yêu cầu (từ phân loại ý định đơn giản đến phân tích hợp đồng dài) đều đang gọi mô hình đầu bảng đắt nhất. Chiến lược tối ưu chi phí chuẩn sản phẩm AI là gì?',
    options: [
      'Model Routing (định tuyến theo độ khó): dùng bộ phân loại/mô hình nhỏ rẻ cho 70–80% tác vụ đơn giản, chỉ chuyển các ca phức tạp lên mô hình lớn; kết hợp Prompt Caching cho phần hướng dẫn hệ thống cố định.',
      'Cắt giảm giới hạn câu trả lời xuống tối đa 10 từ cho mọi câu hỏi.',
      'Chuyển toàn bộ hệ thống về mô hình nhỏ nhất dù chất lượng phân tích hợp đồng sụt giảm nghiêm trọng.',
      'Khóa bớt tài khoản người dùng tích cực.'
    ],
    answer: 0,
    explanation: 'Model Routing + Prompt Caching + Semantic Caching là bộ 3 tối ưu chi phí AI thực chiến giúp giảm 50–80% hóa đơn token mà vẫn giữ trọn chất lượng ở các tác vụ khó.'
  },
  {
    id: 'AI07',
    module: 'C',
    topic: 'Tư duy sản phẩm AI: Bẫy chỉ số cục bộ (Cannibalization)',
    difficulty: 'Nâng cao',
    question: 'Tính năng AI mới gợi ý "Sản phẩm giá rẻ tương đương" trên trang chi tiết hàng hóa làm tăng CTR nút click gợi ý lên 35%, nhưng tổng doanh thu (GMV) và biên lợi nhuận toàn sàn lại GIẢM 6%. Nguyên nhân sản phẩm ở đây là gì?',
    options: [
      'Hiệu ứng ăn thịt lẫn nhau (Cannibalization): AI đẩy khách vốn định mua sản phẩm giá cao chuyển sang mua sản phẩm giá rẻ hơn; chứng minh luôn phải đo North Star/Business Metric toàn cục thay vì chỉ nhìn CTR cục bộ của widget AI.',
      'Mô hình AI chạy quá nhanh.',
      'CTR tăng 35% nên chắc chắn tính năng này thành công lớn, không cần quan tâm GMV.',
      'Do lỗi hiển thị màu sắc nút bấm.'
    ],
    answer: 0,
    explanation: 'Tối ưu chỉ số cục bộ (như CTR của hộp gợi ý) mà bỏ qua chỉ số tổng thể (GMV, lợi nhuận, retention) là bẫy cực phổ biến của các tính năng AI trên sản phẩm thương mại.'
  },

  // ==================== MODULE D: +10 BÀI TẬP ĐẠO ĐỨC, BẢO MẬT & VẬN HÀNH AI ====================
  {
    id: 'DA01',
    module: 'D',
    topic: 'Bảo mật AI: Data Poisoning (Đầu độc dữ liệu)',
    difficulty: 'Trung bình',
    question: 'Tấn công "Data Poisoning" (đầu độc dữ liệu) trong hệ thống AI/RAG xảy ra như thế nào và cách phòng ngừa cốt lõi là gì?',
    options: [
      'Kẻ tấn công cố tình chèn dữ liệu gán nhãn sai hoặc tài liệu giả mạo vào tập huấn luyện / kho tri thức RAG nhằm tạo cửa hậu (backdoor) hoặc làm lệch quyết định mô hình → phòng thủ bằng kiểm soát nguồn dữ liệu (provenance), kiểm duyệt trước khi nạp và theo dõi bất thường phân phối.',
      'Kẻ tấn công làm hỏng quạt tản nhiệt của GPU.',
      'Là lỗi mất kết nối internet khi tải tập dữ liệu.',
      'Chỉ xảy ra với thuật toán K-Means.'
    ],
    answer: 0,
    explanation: 'Với hệ thống RAG mở hoặc mô hình tự động học lại từ phản hồi người dùng (feedback loop), Data Poisoning có thể thao túng đầu ra rất tinh vi nếu thiếu khâu kiểm định dữ liệu nạp.'
  },
  {
    id: 'DA02',
    module: 'D',
    topic: 'Đạo đức AI: Automation Bias trong Human-in-the-loop',
    difficulty: 'Trung bình',
    question: 'Khi triển khai hệ thống AI gợi ý chẩn đoán/duyệt hồ sơ theo mô hình Human-in-the-loop, hiện tượng tâm lý "Automation Bias" là gì và thiết kế UX nào giúp giảm thiểu nó?',
    options: [
      'Con người trở nên quá ỷ lại, bấm "Đồng ý" theo thói quen mà không kiểm tra kỹ ngay cả khi AI gợi ý sai → giảm thiểu bằng cách hiển thị bằng chứng/trích dẫn đi kèm, hiển thị mức độ không chắc chắn, đôi khi yêu cầu chuyên gia đánh giá độc lập trước khi mở gợi ý AI.',
      'Con người ghét AI nên luôn bác bỏ mọi gợi ý của AI.',
      'Mô hình AI tự động chạy chậm lại vào cuối tuần.',
      'Hiện tượng mô hình bị mất cân bằng lớp.'
    ],
    answer: 0,
    explanation: 'Human-in-the-loop sẽ trở thành hình thức (rubber-stamping) nếu UX không khuyến khích tư duy phản biện của người duyệt (VD: chỉ hiện 1 nút xanh "Duyệt theo AI" cực to mà ẩn bằng chứng gốc).'
  },
  {
    id: 'DA03',
    module: 'D',
    topic: 'Đạo đức AI: Thực tính Disparate Impact (Quy tắc 80%)',
    difficulty: 'Trung bình',
    question: 'Kiểm toán công bằng một hệ thống AI duyệt hồ sơ cho thấy: tỷ lệ được duyệt của Nhóm A là 60%, còn Nhóm B là 40%. Tỷ số Disparate Impact (DI = Tỷ lệ nhóm yếu thế / Tỷ lệ nhóm tham chiếu) bằng bao nhiêu và có vượt ngưỡng an toàn phổ biến (≥ 0.80 — quy tắc 4/5) không?',
    options: [
      'DI ≈ 0.667 (< 0.80) — Không đạt, xuất hiện dấu hiệu chênh lệch bất lợi cần điều tra ngay.',
      'DI = 1.50 (≥ 0.80) — Hoàn toàn công bằng.',
      'DI = 0.20 — Đạt chuẩn an toàn.',
      'Không cần kiểm tra vì cả hai nhóm đều có người được duyệt.'
    ],
    answer: 0,
    explanation: 'DI = 0.40 / 0.60 = 2/3 ≈ 0.667 < 0.80. Theo quy tắc 4/5 (80% rule) trong kiểm toán công bằng AI, DI < 0.80 là cờ đỏ cho thấy có khả năng xảy ra tác động phân biệt đối xử.'
  },
  {
    id: 'DA04',
    module: 'D',
    topic: 'Bảo mật LLM: Jailbreaking vs Prompt Injection',
    difficulty: 'Trung bình',
    question: 'Sự khác biệt phổ biến giữa "Jailbreaking" và "Indirect Prompt Injection" trong bảo mật LLM là gì?',
    options: [
      'Jailbreaking là người dùng trực tiếp dùng kịch bản đóng vai/mã hóa nhằm vượt rào kiểm duyệt an toàn để ép AI sinh nội dung cấm; Indirect Prompt Injection là lệnh ẩn cài trong dữ liệu bên ngoài (web/PDF/email) nhằm chiếm quyền điều khiển Agent/RAG của nạn nhân.',
      'Hai khái niệm là một và đều chỉ tấn công vào phần cứng GPU.',
      'Jailbreaking chỉ dùng để mở khóa điện thoại, không liên quan đến LLM.',
      'Indirect Prompt Injection chỉ xảy ra khi tắt kết nối mạng.'
    ],
    answer: 0,
    explanation: 'Hiểu đúng từng bề mặt tấn công giúp bố trí đúng lớp phòng thủ: safety alignment + output moderation cho Jailbreaking; data/instruction isolation + Least Privilege cho Indirect Prompt Injection.'
  },
  {
    id: 'DA05',
    module: 'D',
    topic: 'Bảo mật AI: Membership Inference & Model Extraction',
    difficulty: 'Nâng cao',
    question: 'Kẻ tấn công liên tục gửi hàng trăm nghìn truy vấn vào API dự đoán của công ty bạn kèm quan sát điểm xác suất (confidence score) trả về để huấn luyện một mô hình bản sao giống hệt mô hình độc quyền của bạn. Đây là dạng tấn công gì và cách giảm rủi ro là gì?',
    options: [
      'Model Extraction (trích xuất/đánh cắp mô hình) — giảm thiểu bằng giới hạn tốc độ gọi API (rate limiting), chỉ trả về nhãn/xác suất làm tròn thay vì vector logits chi tiết, và giám sát hành vi truy vấn bất thường.',
      'Data Leakage — chỉ cần dùng StandardScaler.',
      'Overfitting — cần giảm số epoch huấn luyện.',
      'Hallucination — cần giảm temperature.'
    ],
    answer: 0,
    explanation: 'Trả về xác suất chính xác tới 6 chữ số thập phân không cần thiết cho người dùng cuối nhưng lại là mỏ vàng cho tấn công Model Extraction và Membership Inference.'
  },
  {
    id: 'DA06',
    module: 'D',
    topic: 'Bảo mật dữ liệu: PII Redaction trước khi gọi LLM',
    difficulty: 'Cơ bản',
    question: 'Doanh nghiệp cần dùng API LLM đám mây để tóm tắt biên bản cuộc gọi CSKH có chứa họ tên, số CCCD, số thẻ ngân hàng và SĐT khách hàng. Kiến trúc bảo vệ dữ liệu chuẩn thực chiến nhất là gì?',
    options: [
      'Chạy lớp phát hiện & thay thế PII cục bộ (Regex + mô hình NER nội bộ thay số CCCD/SĐT/Tên bằng token giả `[PERSON_1]`, `[ID_1]`) TRƯỚC khi gửi ra API LLM, sau đó ánh xạ ngược lại ở hệ thống nội bộ nếu cần.',
      'Gửi thẳng toàn bộ văn bản gốc rồi dặn trong prompt "hãy quên số CCCD sau khi tóm tắt".',
      'Xóa toàn bộ con số trong văn bản (kể cả giá tiền và mã lỗi sản phẩm).',
      'Không cần làm gì nếu dùng kết nối HTTPS.'
    ],
    answer: 0,
    explanation: 'HTTPS chỉ mã hóa đường truyền chứ nhà cung cấp API vẫn thấy nguyên văn dữ liệu. PII Redaction / Pseudonymization ở lớp trung gian nội bộ ngăn dữ liệu định danh cá nhân rời khỏi hạ tầng công ty.'
  },
  {
    id: 'DA07',
    module: 'D',
    topic: 'Đạo đức AI: Vòng lặp tự củng cố thiên vị',
    difficulty: 'Trung bình',
    question: 'Một hệ thống AI dự báo khu vực hay xảy ra vi phạm để điều động thêm nhân viên kiểm tra; vì kiểm tra dày hơn nên lại phát hiện thêm nhiều biên bản ở đúng khu vực đó, rồi dữ liệu mới lại củng cố cho AI đánh giá khu vực đó càng rủi ro hơn. Hiện tượng này gọi là gì?',
    options: [
      'Vòng lặp phản hồi thiên vị (Runaway Feedback Loop / Self-fulfilling Prophecy) do thiên lệch thu thập dữ liệu.',
      'Data Augmentation hiệu quả.',
      'Regularization L2.',
      'Early Stopping.'
    ],
    answer: 0,
    explanation: 'Mô hình AI tác động ngược lại cách dữ liệu tương lai được sinh ra. Cần chuẩn hóa theo mật độ kiểm tra (sampling rate) và duy trì một tỷ lệ lấy mẫu khám phá ngẫu nhiên (exploration) để tránh vòng lặp thiên vị.'
  },
  {
    id: 'DA08',
    module: 'D',
    topic: 'Đạo đức AI: Chống Deepfake & Nội dung tổng hợp',
    difficulty: 'Cơ bản',
    question: 'Doanh nghiệp triển khai công cụ AI tạo giọng nói và video quảng cáo người mẫu ảo. Biện pháp nào thể hiện trách nhiệm AI (Responsible AI) chuẩn mực nhất?',
    options: [
      'Có hợp đồng đồng ý rõ ràng (consent & bản quyền hình ảnh/giọng nói) nếu dựa trên người thật, gắn nhãn minh bạch/watermark nội dung do AI tạo (như chuẩn C2PA) và cấm tạo nội dung giả mạo cá nhân không được phép.',
      'Dùng giọng nói người nổi tiếng mà không xin phép miễn là có sửa cao độ nhẹ.',
      'Cố tình ẩn mọi dấu hiệu AI để khách hàng tưởng người thật giới thiệu.',
      'Cho phép bất kỳ ai tải ảnh người lạ lên để tạo video phát ngôn tùy ý.'
    ],
    answer: 0,
    explanation: 'Quyền đồng ý (Consent), minh bạch nguồn gốc (Provenance/Watermarking) và kiểm soát lạm dụng là 3 trụ cột chống rủi ro pháp lý và đạo đức cho Generative Media.'
  },
  {
    id: 'DA09',
    module: 'D',
    topic: 'Vận hành AI: Xử lý sự cố AI tạo sinh sai sự thật công khai',
    difficulty: 'Cơ bản',
    question: 'Một chatbot AI bán hàng trên website công ty vô tình cam kết sai một chương trình khuyến mãi "giảm 90% toàn bộ sản phẩm" với hàng trăm khách hàng do lỗi prompt/RAG không cập nhật. Phản ứng quản trị sự cố đúng chuẩn nhất là gì?',
    options: [
      'Kích hoạt nút ngắt khẩn cấp (Kill Switch / Fallback sang luồng CSKH tĩnh) ngay lập tức để ngăn lan rộng, khoanh vùng các phiên bị ảnh hưởng, điều tra nguyên nhân gốc (lỗi tài liệu RAG/prompt/injection), minh bạch truyền thông hướng xử lý thỏa đáng với khách và bổ sung bài test hồi quy trước khi bật lại.',
      'Đổ lỗi hoàn toàn do "AI tự nghĩ ra nên công ty không liên quan".',
      'Xóa toàn bộ log lịch sử chat để không ai kiểm tra lại được.',
      'Để nguyên chatbot chạy tiếp trong lúc từ từ điều tra cả tuần.'
    ],
    answer: 0,
    explanation: 'Mọi hệ thống AI production cần có Kill Switch / Feature Flag để tắt nóng trong vài giây khi có sự cố, lưu vết audit log đầy đủ và chịu trách nhiệm minh bạch với khách hàng.'
  },
  {
    id: 'DA10',
    module: 'D',
    topic: 'Đạo đức AI: Tối thiểu hóa dữ liệu (Data Minimization)',
    difficulty: 'Cơ bản',
    question: 'Nhóm làm tính năng AI gợi ý bài hát trên ứng dụng di động đề xuất xin thêm quyền truy cập Danh bạ, Tin nhắn SMS và Vị trí GPS chính xác 24/7 "để nhỡ sau này cần train model". Theo nguyên tắc Đạo đức & Bảo mật dữ liệu (Data Minimization), quyết định nào đúng?',
    options: [
      'Từ chối thu thập các quyền không liên quan trực tiếp đến mục đích gợi ý nhạc; chỉ thu thập dữ liệu tối thiểu cần thiết (lịch sử nghe, lượt thích, bỏ qua) kèm mục đích rõ ràng và quyền từ chối (opt-out) của người dùng.',
      'Đồng ý vì làm AI thì thu thập càng nhiều dữ liệu riêng tư càng tốt.',
      'Thu thập ngầm không cần hiện thông báo xin quyền.',
      'Chỉ cần lưu dữ liệu SMS trong 1 năm rồi xóa là được.'
    ],
    answer: 0,
    explanation: 'Nguyên tắc Data Minimization & Purpose Limitation yêu cầu chỉ thu thập đúng lượng dữ liệu cần thiết cho tính năng đã công bố, tránh tích trữ dữ liệu nhạy cảm gây rủi ro rò rỉ và vi phạm pháp luật bảo vệ dữ liệu cá nhân.'
  }
];
