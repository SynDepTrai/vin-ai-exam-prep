window.EXAM_DATA = window.EXAM_DATA || {};

// Bộ mở rộng 63 bài tập thực chiến cho Module B (+28), Module C (+20), Module D (+15)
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
      '[0.7 0.6]',
      '[1 0 0]',
      '[0 1]',
      '[1 0]'
    ],
    answer: 3,
    explanation: '`axis=1` tìm CHỈ SỐ (index) của phần tử lớn nhất theo từng HÀNG (mỗi hàng là 1 mẫu): hàng 0 lớn nhất tại cột 1 (0.7), hàng 1 lớn nhất tại cột 0 (0.6) → `[1 0]`.'
  },
  {
    id: 'BA02',
    module: 'B',
    topic: 'NumPy: Phép * (Hadamard) vs @ (Nhân ma trận)',
    difficulty: 'Cơ bản',
    question: 'Trong NumPy, cho hai mảng 2D `A` và `B` cùng kích thước (2, 2). Sự khác nhau giữa `A * B` và `A @ B` là gì?',
    options: [
      '`A * B` và `A @ B` đều nhân ma trận nhưng `A @ B` tự động chuyển vị ma trận `B` trước khi nhân.',
      '`A * B` nhân từng phần tử tương ứng (Hadamard); `A @ B` thực hiện phép nhân ma trận chuẩn.',
      '`A * B` thực hiện phép nhân ma trận chuẩn; `A @ B` tính tích vô hướng sau khi trải phẳng mảng.',
      '`A * B` chỉ áp dụng cho mảng 1 chiều; `A @ B` áp dụng cho mảng từ 2 chiều trở lên.'
    ],
    answer: 1,
    explanation: 'Đây là lỗi cực phổ biến khi code ML bằng NumPy/PyTorch: toán tử `*` luôn là nhân theo từng vị trí phần tử, còn `@` (hoặc `np.dot`/`np.matmul`) mới là nhân ma trận.'
  },
  {
    id: 'BA03',
    module: 'B',
    topic: 'NumPy: Reshape với -1 (Batching Tensor)',
    difficulty: 'Cơ bản',
    question: 'Một lô ảnh gồm 16 ảnh xám cỡ 20×20 điểm ảnh được lưu trong mảng 3 chiều `X.shape = (16, 20, 20)`. Khi cần duỗi phẳng mỗi ảnh thành 1 hàng số bằng lệnh `X.reshape(16, -1)`, kích thước mới của `X` là:',
    options: [
      '(400, 16)',
      '(16, 40)',
      'Lỗi ValueError vì không được truyền số âm -1',
      '(16, 400)'
    ],
    answer: 3,
    explanation: 'Số `-1` bảo NumPy tự tính chiều còn lại sao cho tổng số phần tử không đổi: mỗi ảnh `20 × 20 = 400` điểm ảnh → kích thước mới là `(16, 400)`.'
  },
  {
    id: 'BA04',
    module: 'B',
    topic: 'Tiền xử lý ML: MinMaxScaler vs StandardScaler',
    difficulty: 'Trung bình',
    question: 'Tập dữ liệu đầu vào có một vài điểm ngoại lai (outliers) cực lớn ở cột thu nhập. Giữa `MinMaxScaler` (ép về [0, 1]) và `StandardScaler` / `RobustScaler`, nhận xét nào đúng nhất?',
    options: [
      'StandardScaler hoàn toàn miễn nhiễm với outliers vì phép trừ trung bình triệt tiêu các giá trị cực đại.',
      'Không cần chuẩn hóa dữ liệu chứa outliers khi sử dụng các thuật toán khoảng cách như KNN hay K-Means.',
      'MinMaxScaler rất nhạy với outliers vì bị kéo dãn theo max; RobustScaler (Median & IQR) bền vững nhất.',
      'MinMaxScaler bền vững nhất vì luôn nén mọi giá trị vào đoạn cố định [0, 1] không tạo ra số lớn.'
    ],
    answer: 2,
    explanation: 'Vì MinMaxScaler chia cho `(max - min)`, chỉ cần 1 outlier gấp 100 lần cũng làm mất độ phân giải của 99.9% điểm dữ liệu còn lại. RobustScaler dùng `(x - median) / IQR` chống ngoại lai hiệu quả.'
  },
  {
    id: 'BA05',
    module: 'B',
    topic: 'Chia dữ liệu: Stratified K-Fold',
    difficulty: 'Cơ bản',
    question: 'Với bộ dữ liệu phân loại gian lận cực mất cân bằng (chỉ 1% nhãn dương), vì sao nên dùng `StratifiedKFold` thay vì `KFold` ngẫu nhiên thông thường?',
    options: [
      'Tự động loại bỏ các điểm ngoại lai ở lớp đa số giúp giảm thời gian huấn luyện qua K lượt gấp nhiều lần.',
      'Chia dữ liệu theo đúng thứ tự chỉ số gốc ban đầu mà không xáo trộn để giữ nguyên tính tuần tự.',
      'Giữ nguyên tỷ lệ lớp dương/âm (1% / 99%) đồng đều ở mọi fold, tránh fold kiểm định thiếu mẫu gian lận.',
      'Tự động sinh thêm mẫu thiểu số bằng SMOTE trong từng fold để nâng tỷ lệ gian lận lên cân bằng 50/50.'
    ],
    answer: 2,
    explanation: 'Chia phân tầng (Stratified) giúp điểm đánh giá giữa các fold ổn định và đại diện đúng phân phối lớp thực tế.'
  },
  {
    id: 'BA06',
    module: 'B',
    topic: 'Chuỗi thời gian: TimeSeriesSplit vs Random Split',
    difficulty: 'Trung bình',
    question: 'Khi xây mô hình AI dự báo nhu cầu điện tiêu thụ theo ngày trong 3 năm, vì sao KHÔNG được dùng `train_test_split(..., shuffle=True)` ngẫu nhiên?',
    options: [
      'Trộn ngẫu nhiên đưa dữ liệu tương lai vào tập train để đoán quá khứ (Temporal Leakage); phải dùng TimeSeriesSplit.',
      'Trộn ngẫu nhiên phá vỡ chỉ số ngày làm Scikit-Learn báo lỗi không khớp định dạng cột mục tiêu `y`.',
      'Trộn ngẫu nhiên làm tăng mạnh phương sai của tập kiểm tra khiến mô hình luôn rơi vào trạng thái Underfitting.',
      'Chuỗi thời gian không có tính dừng nên chỉ được phép huấn luyện trên toàn bộ dữ liệu mà không tách tập test.'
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
      'Mã hóa sin/cos giúp nén đặc trưng giờ và phút thành một chiều duy nhất nhằm giảm số tham số tầng đầu vào.',
      'Trên trục số, 23h và 0h xa nhau nhất dù thực tế sát cạnh nhau; mã hóa sin/cos bảo toàn tính liên tục vòng tròn.',
      'Biến chu kỳ có phương sai lớn nên hàm sin/cos thay thế hoàn toàn bước chuẩn hóa StandardScaler cho cả bảng.',
      'Mạng nơ-ron không xử lý được số nguyên lớn hơn 10 nên mọi biến thời gian đều bắt buộc chiếu qua hàm lượng giác.'
    ],
    answer: 1,
    explanation: 'Cyclical Encoding bảo toàn tính liên tục đầu-cuối của các đặc trưng chu kỳ như giờ trong ngày, thứ trong tuần, tháng trong năm hoặc góc phương vị.'
  },
  {
    id: 'BA08',
    module: 'B',
    topic: 'Pandas: Xử lý Outliers bằng quy tắc IQR',
    difficulty: 'Cơ bản',
    question: 'Trong thống kê (Toán lớp 10), khoảng tứ phân vị `IQR = Q3 - Q1` (hiệu giữa tứ phân vị thứ 3 và thứ 1). Một số liệu thường bị coi là giá trị bất thường (ngoại lai / outlier) khi nằm ngoài khoảng nào?',
    options: [
      '[Q1 - 1.5 × IQR,  Q3 + 1.5 × IQR]',
      '[Q1 - 0.5 × IQR,  Q3 + 0.5 × IQR]',
      '[Min,  Max]',
      '[Mean - 1 × IQR,  Mean + 1 × IQR]'
    ],
    answer: 0,
    explanation: 'Ngưỡng Tukey chuẩn: dưới `Q1 - 1.5·IQR` hoặc trên `Q3 + 1.5·IQR`. Tùy bài toán AI (VD gian lận hay cảm biến lỗi), ta cần phân tích xem outlier là lỗi nhập liệu (cần sửa/lọc) hay chính là tín hiệu quan trọng (giữ nguyên!).'
  },
  {
    id: 'BA09',
    module: 'B',
    topic: 'NLP Tokenization: Subword (BPE) vs Word-level',
    difficulty: 'Trung bình',
    question: 'Vì sao các mô hình ngôn ngữ lớn (GPT, Gemini, Llama) tách văn bản theo từng mảnh từ nhỏ (Subword Tokenization như BPE) thay vì tách theo từng từ nguyên vẹn?',
    options: [
      'Chuyển toàn bộ câu đầu vào thành đúng một token cố định giúp giảm độ dài chuỗi xuống O(1).',
      'Cho phép tách từ hoàn toàn theo ranh giới khoảng trắng để giữ nguyên nghĩa từng từ đơn độc lập.',
      'Loại bỏ nhu cầu học tầng Embedding đầu vào vì mỗi mảnh subword đã mang sẵn tọa độ ngữ nghĩa.',
      'Giải quyết từ ngoài từ điển (OOV) bằng cách ghép mảnh phổ biến, đồng thời giữ bảng từ vựng gọn nhẹ.'
    ],
    answer: 3,
    explanation: 'Word-level gặp OOV (`<UNK>`) liên tục và bộ từ vựng phình to hàng triệu từ; Character-level lại làm chuỗi quá dài. Subword (BPE/WordPiece/Unigram) cân bằng tối ưu cả hai.'
  },
  {
    id: 'BA10',
    module: 'B',
    topic: 'Deep Learning Engineering: Gradient Accumulation',
    difficulty: 'Nâng cao',
    question: 'Khi fine-tune LLM trên một GPU bị giới hạn VRAM, bạn muốn huấn luyện với batch size hiệu dụng là 32 nhưng GPU chỉ chứa nổi batch size = 4 trước khi báo lỗi Out-Of-Memory (CUDA OOM). Kỹ thuật nào giải quyết trực tiếp bài toán này?',
    options: [
      'Chuyển trọng số từ FP16 sang FP32 để tăng độ ổn định số học khi huấn luyện với batch size nhỏ bằng 4.',
      'Gradient Accumulation: chạy 8 micro-batch (4 mẫu), cộng dồn gradient rồi mới gọi `optimizer.step()` một lần.',
      'Chỉ giữ lại 1/8 dữ liệu ngẫu nhiên ở mỗi epoch để vừa dung lượng VRAM mà vẫn chạy đủ batch size 32.',
      'Giảm độ sâu mạng xuống một nửa và nhân tốc độ học learning rate lên 8 lần ở mỗi micro-batch 4 mẫu.'
    ],
    answer: 1,
    explanation: 'Gradient Accumulation giả lập chính xác toán học của batch size lớn (4 × 8 = 32) với mức tiêu thụ VRAM chỉ tương đương micro-batch = 4 (đánh đổi nhẹ về thời gian tính toán tuần tự).'
  },
  {
    id: 'BA11',
    module: 'B',
    topic: 'MLOps: Training–Serving Skew & Feature Store',
    difficulty: 'Trung bình',
    question: 'Hiện tượng "lệch cách tính dữ liệu giữa lúc huấn luyện và lúc chạy thật" (Training–Serving Skew) là gì, và kho lưu đặc trưng dùng chung (Feature Store) giúp giảm thiểu lỗi này thế nào?',
    options: [
      'Sai lệch công thức tính đặc trưng giữa lúc train offline và lúc serving online; Feature Store cung cấp nguồn đồng nhất.',
      'Sự khác biệt phiên bản thư viện Python giữa các máy chủ; Feature Store đóng gói mã nguồn tương tự Docker container.',
      'Chênh lệch tốc độ đọc dữ liệu giữa CPU và GPU lúc train; Feature Store tải trước toàn bộ bảng vào bộ nhớ VRAM.',
      'Phân phối biến mục tiêu bị lệch phải mạnh trên tập huấn luyện; Feature Store tự động áp dụng hàm Log-Transform.'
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
      'Lưu toàn bộ lịch sử hội thoại cá nhân của từng khách hàng trên trình duyệt để tái sử dụng cho khách hàng khác.',
      'Lưu chỉ mục băm nguyên văn (exact-match) của chuỗi câu hỏi vào Redis và chỉ tái sử dụng khi trùng 100% ký tự.',
      'Lưu embedding câu hỏi cũ kèm đáp án; câu hỏi chung mới có độ tương đồng rất cao sẽ trả từ cache không gọi LLM.',
      'Chưng cất toàn bộ bộ câu hỏi FAQ thành các quy tắc biểu thức chính quy (Regex) cố định thay cho lớp Embedding.'
    ],
    answer: 2,
    explanation: 'Exact-match cache bỏ sót các câu hỏi cùng ý khác cách diễn đạt. Semantic Cache dùng Embedding similarity giúp giảm 30–60% chi phí LLM cho câu hỏi FAQ (lưu ý chỉ áp dụng cho câu hỏi chung, KHÔNG cache câu hỏi mang dữ liệu cá nhân từng user!).'
  },
  {
    id: 'BA13',
    module: 'B',
    topic: 'Pandas: groupby().transform() vs groupby().agg()',
    difficulty: 'Trung bình',
    question: 'Khi tạo đặc trưng mới "tỷ lệ giá trị đơn hàng so với mức chi tiêu trung bình của chính khách hàng đó" trong Pandas, vì sao `df.groupby("user_id")["amount"].transform("mean")` tiện hơn `.agg("mean")`?',
    options: [
      'Vì `transform("mean")` tự động xóa cột trùng và chuẩn hóa thang đo cho bảng.',
      'Vì `transform("mean")` áp dụng được cho cả cột số lẫn cột chuỗi phân loại.',
      'Vì `agg("mean")` chỉ tính tổng hợp toàn bảng mà không nhóm theo `user_id`.',
      'Vì `transform("mean")` giữ nguyên chiều dài và index gốc nên chia trực tiếp không cần `merge`.'
    ],
    answer: 3,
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
      '[[40, 50, 60], [70, 80, 90]] (2, 3)',
      '[[10, 20], [40, 50]] (2, 2)',
      '[[50, 60], [80, 90]] (2, 2)',
      '[[40, 50], [70, 80]] (2, 2)'
    ],
    answer: 3,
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
      '[False True False False True]',
      'Lỗi TypeError vì không thể gán bằng mảng boolean',
      '[-2 0 0 -5 0]',
      '[0 3 0 0 4] — đây chính là hàm kích hoạt ReLU(x) = max(0, x)'
    ],
    answer: 3,
    explanation: 'Boolean indexing `x[x < 0] = 0` chọn mọi phần tử âm và gán thẳng bằng 0 (hoặc dùng `np.maximum(0, x)`), cho ra `[0 3 0 0 4]`.'
  },
  {
    id: 'NP03',
    module: 'B',
    topic: 'NumPy: keepdims=True khi chuẩn hóa theo hàng',
    difficulty: 'Trung bình',
    question: 'Cho bảng số liệu NumPy `X` có kích thước `(10, 4)` (10 mẫu là 10 hàng, 4 đặc trưng là 4 cột). Muốn lấy từng hàng trừ đi giá trị trung bình của chính hàng đó mà không bị lỗi lệch kích thước (Broadcasting), biểu thức nào ĐÚNG?',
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
      '(2, 3, 2) và (3, 2, 2)',
      '(6, 4) và (3, 2)'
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
      'NumPy lưu số thực ở độ chính xác 8-bit mặc định nên giảm băng thông bộ nhớ gấp 8 lần so với kiểu float Python.',
      'Mảng `ndarray` lưu đồng kiểu liên tiếp trong bộ nhớ và chạy mã C/BLAS kết hợp SIMD, tránh kiểm tra kiểu động.',
      'NumPy tự động lấy mẫu ngẫu nhiên 10% phần tử đại diện rồi nhân hệ số quy đổi để ước lượng nhanh tích vô hướng.',
      'NumPy mặc định đẩy toàn bộ phép toán mảng sang thực thi song song trên card đồ họa GPU thay vì chạy trên CPU.'
    ],
    answer: 1,
    explanation: 'List Python chứa con trỏ tới từng object rời rạc và phải kiểm tra kiểu động ở mỗi bước lặp; NumPy dùng vùng nhớ C liên tục + thư viện BLAS/SIMD tối ưu phần cứng (chạy trên CPU, còn muốn chạy GPU dùng PyTorch/CuPy/JAX).'
  },
  {
    id: 'BT01',
    module: 'B',
    topic: 'Trace Code NumPy: View vs Copy',
    difficulty: 'Trung bình',
    question: 'Đoạn mã NumPy sau in ra mảng `a` nào? (Cẩn thận bẫy khác biệt giữa NumPy slicing và Python list slicing!)',
    code: 'import numpy as np\na = np.array([1, 2, 3, 4])\nb = a[1:3]\nb[0] = 99\nprint(a)',
    options: [
      '[1 2 3 4]',
      '[99  2  3  4]',
      '[ 1 99  3  4]',
      '[ 1 99 99  4]'
    ],
    answer: 2,
    explanation: 'Khác với Python `list` (slicing tạo bản sao mới), cắt lát mảng NumPy (`a[1:3]`) trả về một **View** trỏ chung vùng nhớ với mảng gốc `a`. Do đó gán `b[0] = 99` sẽ sửa trực tiếp `a[1]` thành `99` → `[ 1 99  3  4]`. Muốn tách vùng nhớ phải gọi `a[1:3].copy()`.'
  },
  {
    id: 'BT02',
    module: 'B',
    topic: 'Trace Code NumPy: Forward Pass (X @ W + b)',
    difficulty: 'Cơ bản',
    question: 'Đoạn mã mô phỏng tầng tuyến tính mạng nơ-ron `Y = X @ W + b` sau in ra kết quả nào?',
    code: 'X = np.array([[1, 2], [3, 0]])\nW = np.array([[2, -1], [1, 3]])\nb = np.array([1, 2])\nprint((X @ W + b).tolist())',
    options: [
      '[[5, 7], [7, -1]]',
      '[[4, 5], [6, -3]]',
      '[[5, 7], [6, -1]]',
      '[[3, 0], [4, 2]]'
    ],
    answer: 0,
    explanation: 'Tính `X @ W`: hàng 0 = `[1×2 + 2×1, 1×(-1) + 2×3] = [4, 5]`; hàng 1 = `[3×2 + 0×1, 3×(-1) + 0×3] = [6, -3]`. Cộng broadcast `b = [1, 2]` cho từng hàng → `[[5, 7], [7, -1]]`.'
  },
  {
    id: 'BT03',
    module: 'B',
    topic: 'Trace Code NumPy: Khoảng cách KNN Vectorized',
    difficulty: 'Trung bình',
    question: 'Đoạn mã NumPy tính bình phương khoảng cách Euclid từ điểm truy vấn `q` đến 3 điểm trong `X` rồi tìm điểm gần nhất sẽ in ra kết quả nào?',
    code: 'X = np.array([[0, 0], [3, 4], [2, 1]])\nq = np.array([2, 0])\nd2 = np.sum((X - q) ** 2, axis=1)\nprint(d2.tolist(), int(np.argmin(d2)))',
    options: [
      '[4, 17, 1] 2',
      '[4, 25, 5] 0',
      '[4, 17, 1] 1',
      '[5, 17] 0'
    ],
    answer: 0,
    explanation: '`X - q = [[-2, 0], [1, 4], [0, 1]]`. Bình phương từng phần tử rồi cộng theo hàng (`axis=1`): `[(-2)²+0², 1²+4², 0²+1²] = [4, 17, 1]`. Giá trị nhỏ nhất là `1` nằm ở chỉ số `2` → `[4, 17, 1] 2`.'
  },
  {
    id: 'BT04',
    module: 'B',
    topic: 'Trace Code NumPy: Ngưỡng dự đoán & Accuracy',
    difficulty: 'Cơ bản',
    question: 'Đoạn mã NumPy chuyển xác suất đầu ra thành nhãn nhị phân tại ngưỡng `0.5` và tính độ chính xác Accuracy dưới đây in ra giá trị nào?',
    code: 'y_true = np.array([1, 0, 1, 1, 0])\nprobs  = np.array([0.8, 0.6, 0.5, 0.3, 0.2])\ny_pred = np.where(probs >= 0.5, 1, 0)\nprint((y_pred == y_true).mean())',
    options: [
      '1.0',
      '0.8',
      '0.6',
      '0.4'
    ],
    answer: 2,
    explanation: 'Với ngưỡng `>= 0.5`, `y_pred = [1, 1, 1, 0, 0]`. So sánh với `y_true = [1, 0, 1, 1, 0]` cho mảng boolean `[True, False, True, False, True]` → đúng 3/5 mẫu = `0.6`.'
  },
  {
    id: 'BT05',
    module: 'B',
    topic: 'NumPy: Chuẩn hóa Z-score theo đặc trưng (axis)',
    difficulty: 'Trung bình',
    question: 'Cho ma trận dữ liệu `X` có `X.shape = (100, 5)` (100 mẫu, 5 đặc trưng). Biểu thức NumPy nào chuẩn hóa đúng từng ĐẶC TRƯNG (cột) về trung bình 0 và độ lệch chuẩn 1?',
    options: [
      '(X - X.mean()) / X.std()',
      '(X - X.mean(axis=0)) / X.std(axis=0)',
      '(X - X.mean(axis=1)) / X.std(axis=1)',
      '(X - X.mean(axis=1, keepdims=True)) / X.std(axis=1, keepdims=True)'
    ],
    answer: 1,
    explanation: 'Mỗi cột là một đặc trưng nên phải tính mean và std dọc theo chiều hàng (`axis=0`), trả về shape `(5,)` và tự broadcast khớp với `(100, 5)`. Dùng `axis=1, keepdims=True` sẽ chuẩn hóa theo từng mẫu (hàng), còn không truyền `axis` sẽ gộp toàn ma trận.'
  },
  {
    id: 'BT06',
    module: 'B',
    topic: 'Trace Code Pandas: Điền NaN bằng Median',
    difficulty: 'Cơ bản',
    question: 'Đoạn mã Pandas sau điền giá trị thiếu bằng trung vị (median) và in ra danh sách cột `score`. Kết quả in ra là:',
    code: 'df = pd.DataFrame({"score": [10.0, 20.0, np.nan, 30.0, 100.0]})\ndf["score"] = df["score"].fillna(df["score"].median())\nprint(df["score"].tolist())',
    options: [
      '[10.0, 20.0, 25.0, 30.0, 100.0]',
      '[10.0, 20.0, 20.0, 30.0, 100.0]',
      '[10.0, 20.0, 40.0, 30.0, 100.0]',
      '[10.0, 20.0, 30.0, 30.0, 100.0]'
    ],
    answer: 0,
    explanation: 'Pandas bỏ qua `NaN` khi tính `.median()`. Bốn giá trị hợp lệ đã sắp xếp là `[10, 20, 30, 100]` (số chẵn phần tử) → trung vị = `(20 + 30) / 2 = 25.0`. (Đáp án `40.0` là bẫy giá trị trung bình Mean bị kéo lên bởi outlier `100.0`).'
  },
  {
    id: 'BT07',
    module: 'B',
    topic: 'Trace Code Pandas: Lọc & GroupBy Mean',
    difficulty: 'Cơ bản',
    question: 'Đoạn mã Pandas lọc dữ liệu và tính trung bình theo nhóm dưới đây in ra hai con số nào?',
    code: 'df = pd.DataFrame({\n    "cls": ["A", "A", "B", "B", "A"],\n    "val": [10, 20, 30, 50, 30]\n})\nres = df[df["val"] >= 20].groupby("cls")["val"].mean()\nprint(res["A"], res["B"])',
    options: [
      '25.0 30.0',
      '20.0 35.0',
      '25.0 40.0',
      '20.0 40.0'
    ],
    answer: 2,
    explanation: 'Bước lọc `val >= 20` loại dòng đầu tiên `(A, 10)`, còn lại 4 dòng: `(A, 20), (B, 30), (B, 50), (A, 30)`. Trung bình nhóm A = `(20 + 30) / 2 = 25.0`; trung bình nhóm B = `(30 + 50) / 2 = 40.0`.'
  },
  {
    id: 'BT08',
    module: 'B',
    topic: 'Trace Code Scikit-Learn: Lỗi fit_transform trên X_test',
    difficulty: 'Trung bình',
    question: 'Đoạn mã tiền xử lý Scikit-Learn dưới đây mắc lỗi tinh vi nào dù đã chia `train_test_split` trước khi chuẩn hóa?',
    code: 'scaler = StandardScaler()\nX_train_s = scaler.fit_transform(X_train)\nX_test_s  = scaler.fit_transform(X_test)\nmodel.fit(X_train_s, y_train)',
    options: [
      'Không có lỗi nào vì tính riêng mean/std cho `X_test` giúp tập test luôn có trung bình đúng bằng 0.',
      'Thiếu bước gọi `scaler.fit_transform(y_train)` khiến nhãn mục tiêu bị lệch thang đo so với đặc trưng.',
      'Lỗi cú pháp vì `StandardScaler` không cho phép gọi `fit_transform` hai lần trên cùng một đối tượng.',
      'Gọi `fit_transform` trên `X_test` tính lại mean/std mới làm lệch thang đo; phải gọi `scaler.transform(X_test)`.'
    ],
    answer: 3,
    explanation: 'Tập test và dữ liệu suy luận thực tế BẮT BUỘC phải chuẩn hóa bằng đúng mean/std đã học từ `X_train` qua `.transform(X_test)`. Nếu gọi `.fit_transform` khi dự đoán 1 mẫu đơn lẻ trên production, `std = 0` và mọi đặc trưng sẽ bị xóa về 0!'
  },
  {
    id: 'BT09',
    module: 'B',
    topic: 'Scikit-Learn: Pipeline chống Leakage trong Cross-Validation',
    difficulty: 'Trung bình',
    question: 'Khi đánh giá bằng 5-Fold Cross-Validation có kèm `StandardScaler` và `PCA`, vì sao bọc cả chuỗi trong `sklearn.pipeline.Pipeline` rồi mới đưa vào `cross_val_score` là bắt buộc?',
    options: [
      'Để tăng tốc độ tính toán gấp 5 lần nhờ chỉ chạy PCA một lần duy nhất trên toàn bộ dữ liệu trước khi chia fold.',
      'Để đảm bảo `StandardScaler` và `PCA` được `fit` lại độc lập trên 4 train fold ở mỗi lượt và chỉ `transform` trên validation fold.',
      'Để Scikit-Learn tự động chuyển đổi toàn bộ biến phân loại dạng chuỗi sang One-Hot Encoding trước khi chạy PCA.',
      'Để giữ cố định các thành phần chính của tập validation giúp điểm giữa 5 fold không bị chênh lệch.'
    ],
    answer: 1,
    explanation: 'Nếu chạy `scaler.fit_transform(X)` hoặc `pca.fit_transform(X)` bên ngoài trước khi chạy `cross_val_score`, thông tin phân phối của validation fold đã rò rỉ vào bước biến đổi. `Pipeline` đảm bảo tách biệt hoàn toàn train fold và val fold trong từng lượt.'
  },
  {
    id: 'BT10',
    module: 'B',
    topic: 'NumPy / PyTorch: transpose vs reshape cho Tensor ảnh',
    difficulty: 'Trung bình',
    question: 'Một tập 16 ảnh màu cỡ 32×32 (3 kênh màu R, G, B) đang có kích thước mảng `(16, 3, 32, 32)` theo thứ tự (số ảnh, kênh màu, cao, rộng — chuẩn NCHW). Lệnh nào đổi sang `(16, 32, 32, 3)` (đưa kênh màu ra cuối — NHWC) mà KHÔNG làm hỏng/xáo trộn ảnh?',
    options: [
      'X.reshape(16, 32, 32, 3)',
      'np.swapaxes(X, 0, 1)',
      'np.transpose(X, (0, 2, 3, 1))',
      'X.flatten().reshape(16, 32, 32, 3)'
    ],
    answer: 2,
    explanation: '`reshape` chỉ đọc tuần tự bộ nhớ gốc và chia lại khung kích thước nên sẽ trộn lẫn các kênh màu R, G, B vào sai vị trí pixel. Phải dùng `np.transpose(X, (0, 2, 3, 1))` (hoặc `tensor.permute(0, 2, 3, 1)` trong PyTorch) để hoán vị đúng trục.'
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
      '2, 3 và 2',
      '2.83, 3 và 2.24',
      '4, 3 và 3',
      '4, 9 và 5'
    ],
    answer: 2,
    explanation: 'd(P, A) = |2-0| + |3-1| = 2 + 2 = 4; d(P, B) = |2-5| + |3-3| = 3 + 0 = 3; d(P, C) = |2-1| + |3-5| = 1 + 2 = 3. (Phương án 2.83, 3 và 2.24 là bẫy khoảng cách Euclid L2).'
  },
  {
    id: 'MLA02',
    module: 'C',
    coreGroup: 'ml-basic',
    topic: 'ML cơ bản: Hệ số xác định R² (Hồi quy)',
    difficulty: 'Trung bình',
    question: 'Một mô hình hồi quy tuyến tính dự đoán trên 3 mẫu: giá trị thật y = [2, 4, 6] (trung bình ȳ = 4) và dự đoán ŷ = [3, 4, 5]. Hệ số xác định R² = 1 - (∑(y - ŷ)² / ∑(y - ȳ)²) bằng bao nhiêu?',
    options: [
      '0.75',
      '0.25',
      '1.00',
      '0.50'
    ],
    answer: 0,
    explanation: 'Tổng bình phương sai số SSE = (2-3)² + (4-4)² + (6-5)² = 1 + 0 + 1 = 2. Tổng bình phương biến thiên SST = (2-4)² + (4-4)² + (6-4)² = 4 + 0 + 4 = 8. Vậy R² = 1 - 2/8 = 0.75 (mô hình giải thích được 75% phương sai của y).'
  },
  {
    id: 'MLA03',
    module: 'C',
    coreGroup: 'ml-basic',
    topic: 'ML cơ bản: Logistic Regression & Log-Odds',
    difficulty: 'Trung bình',
    question: 'Trong hồi quy Logistic, tỷ lệ giữa khả năng xảy ra và không xảy ra gọi là tỷ số `Odds = p / (1 - p)`, còn `Log-Odds = ln(Odds)`. Tính nhẩm: nếu xác suất `p = 0.8` thì `Odds` bằng bao nhiêu, và khi `p = 0.5` thì `Log-Odds` bằng bao nhiêu?',
    options: [
      'Odds = 0.25 và Log-Odds tại p = 0.5 bằng -1',
      'Odds = 0.8 và Log-Odds tại p = 0.5 bằng 0.5',
      'Odds = 4 và Log-Odds tại p = 0.5 bằng 0',
      'Odds = 5 và Log-Odds tại p = 0.5 bằng 1'
    ],
    answer: 2,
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
      'Chuẩn hóa dữ liệu đầu vào bằng StandardScaler.',
      'Đổi từ Gini sang Entropy là chắc chắn hết Overfitting.',
      'Giảm `max_depth`, tăng `min_samples_split` và tăng `min_samples_leaf`.',
      'Tăng `max_depth` lên vô hạn và đặt `min_samples_leaf = 1`.'
    ],
    answer: 2,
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
      'Gaussian Naive Bayes: dùng xác suất hậu nghiệm để gom cụm dữ liệu không nhãn có hình dạng phi tuyến.',
      'DBSCAN (theo mật độ): tách cụm hình dạng bất kỳ, tự gắn nhãn điểm nhiễu và không cần chọn trước K.',
      'K-Means++: cải tiến bước khởi tạo tâm giúp K-Means tách chính xác cả cụm hình lưỡi liềm lồng nhau.',
      'PCA kết hợp K-Means: chiếu dữ liệu sang không gian trực giao để tự động loại bỏ toàn bộ điểm nhiễu.'
    ],
    answer: 1,
    explanation: 'K-Means giả định cụm hình cầu lồi và ép mọi điểm nhiễu vào một cụm nào đó. DBSCAN (tham số `eps` và `min_samples`) tách rất tốt cụm hình dạng phức tạp và lọc điểm nhiễu.'
  },
  {
    id: 'MLA06',
    module: 'C',
    coreGroup: 'ml-basic',
    topic: 'ML cơ bản: ElasticNet (L1 + L2)',
    difficulty: 'Cơ bản',
    question: 'Khi bài toán hồi quy có nhiều biến đầu vào tương quan rất mạnh với nhau (biến này tăng thì biến kia cũng tăng theo), vì sao thường chọn **ElasticNet** (kết hợp phạt L1 + L2) thay vì chỉ dùng Lasso (chỉ phạt L1)?',
    options: [
      'Lasso hay chọn tùy ý 1 biến trong nhóm tương quan; ElasticNet kết hợp L1+L2 vừa chọn biến vừa ổn định nhóm.',
      'Lasso không hội tụ khi có đa cộng tuyến; ElasticNet bỏ hoàn toàn chuẩn L1 và chỉ dùng bình phương L2.',
      'Lasso chỉ áp dụng được khi số đặc trưng nhỏ hơn 10; ElasticNet mở rộng được cho bảng dữ liệu nhiều cột.',
      'ElasticNet tự động chuẩn hóa mọi cột đặc trưng về trung bình 0 nên không cần dùng StandardScaler trước.'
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
      'Huấn luyện tuần tự các cây quyết định cùng loại, tăng trọng số mẫu đoán sai ở vòng trước để giảm Bias.',
      'Kết hợp nhiều họ mô hình khác loại rồi huấn luyện mô hình tầng hai (Meta-learner) học cách phối đầu ra.',
      'Lấy mẫu bootstrap có hoàn lại để huấn luyện song song nhiều cây quyết định độc lập rồi lấy trung bình.',
      'Chiếu đầu ra của một mô hình duy nhất qua PCA nhiều tầng nhằm giảm số chiều đặc trưng đầu vào.'
    ],
    answer: 1,
    explanation: 'Bagging/Boosting thường kết hợp cùng một loại weak/base learner (như cây quyết định); Stacking kết hợp mô hình đa dạng qua meta-model (phải dùng dự đoán out-of-fold để tránh leakage!).'
  },
  {
    id: 'MLA08',
    module: 'C',
    coreGroup: 'ml-basic',
    topic: 'ML cơ bản: Softmax Temperature Scaling',
    difficulty: 'Trung bình',
    question: 'Trong hàm Softmax có hệ số "nhiệt độ" `T` (công thức `Softmax(z / T)` dùng để chỉnh độ sáng tạo của LLM), điều gì xảy ra với xác suất đầu ra khi `T` tiến gần về `0⁺` (rất nhỏ) và khi `T` rất lớn (`T → +∞`)?',
    options: [
      'Thay đổi T chỉ dịch chuyển giá trị tuyệt đối của logits mà giữ nguyên tỷ lệ xác suất giữa các lớp đầu ra.',
      'Khi T > 1 tổng xác suất các lớp nhỏ hơn 1; khi 0 < T < 1 tổng xác suất các lớp vượt quá 1.',
      'T → 0⁺ làm phân phối phẳng dần về phân phối đều; T → +∞ dồn toàn bộ xác suất vào lớp có logit lớn nhất.',
      'T → 0⁺ làm phân phối nhọn dần về one-hot (chọn logit lớn nhất); T → +∞ làm phân phối phẳng về phân phối đều.'
    ],
    answer: 3,
    explanation: 'Chia cho T nhỏ phóng đại sự chênh lệch giữa các logit (tự tin cực cao/ít ngẫu nhiên); chia cho T lớn làm mờ sự chênh lệch giữa các logit (đa dạng/ngẫu nhiên cao hơn trong LLM).'
  },
  {
    id: 'AI01',
    module: 'C',
    topic: 'Deep Learning: Tính kích thước đầu ra CNN (Conv2D)',
    difficulty: 'Trung bình',
    question: 'Một ảnh đặc trưng đầu vào kích thước 32×32 đi qua tầng tích chập Conv2D có kích thước bộ lọc K = 4×4, padding P = 1 và bước trượt stride S = 2. Kích thước không gian (H × W) của đầu ra bằng bao nhiêu?',
    options: [
      '32 × 32',
      '16 × 16',
      '15 × 15',
      '14 × 14'
    ],
    answer: 1,
    explanation: 'Áp dụng công thức chuẩn CNN: Output = ⌊(W - K + 2P) / S⌋ + 1 = ⌊(32 - 4 + 2×1) / 2⌋ + 1 = 30/2 + 1 = 16 → 16 × 16.'
  },
  {
    id: 'AI02',
    module: 'C',
    topic: 'Deep Learning: Dropout & BatchNorm khi Train vs Eval',
    difficulty: 'Trung bình',
    question: 'Khi chuyển mô hình PyTorch từ huấn luyện sang suy luận dự đoán thực tế, vì sao BẮT BUỘC phải gọi `model.eval()`?',
    options: [
      'Tắt Dropout và chuyển BatchNorm sang dùng running mean/var tích lũy thay vì tính theo từng batch đầu vào.',
      'Khóa cứng trọng số tầng đầu ra trong khi vẫn giữ Dropout bật để ước lượng phương sai bất định của dự đoán.',
      'Chuyển toàn bộ trọng số mô hình từ FP32 sang INT8 nhằm tăng gấp đôi tốc độ suy luận trên thiết bị biên.',
      'Tự động tắt tính toán gradient (tương đương `torch.no_grad()`) để giải phóng bộ nhớ VRAM khi dự đoán.'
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
      'Loại bỏ các câu trùng lặp trong tài liệu gốc để giảm tổng số token đầu vào khi gửi cho mô hình LLM.',
      'Bảo toàn ngữ cảnh ở ranh giới bị cắt giữa hai đoạn liên tiếp, tránh làm đứt gãy thông tin khi truy xuất.',
      'Giúp thuật toán tìm kiếm từ khóa BM25 tự động nhận diện từ đồng nghĩa mà không cần dùng Vector Search.',
      'Tăng gấp đôi số vector trong cơ sở dữ liệu nhằm bù đắp sai số khi mô hình Embedding có số chiều nhỏ.'
    ],
    answer: 1,
    explanation: 'Chunk quá nhỏ làm mất ngữ cảnh; chunk quá lớn làm loãng vector embedding và nhiễu prompt. Chunk size vừa phải kèm overlap 10–20% (hoặc semantic/structural chunking theo đề mục) giúp Retriever tìm chính xác hơn.'
  },
  {
    id: 'AI04',
    module: 'C',
    topic: 'LLM thực chiến: Hiện tượng "Lost in the Middle"',
    difficulty: 'Nâng cao',
    question: 'Hiện tượng "Lost in the Middle" trong các mô hình LLM có cửa sổ ngữ cảnh dài (long context) mô tả vấn đề gì và ảnh hưởng thế nào tới thiết kế hệ thống RAG?',
    options: [
      'LLM chú ý tốt phần đầu/cuối nhưng dễ sót thông tin giữa ngữ cảnh dài → nên giới hạn top-k và dùng Reranker.',
      'Hiện tượng mô hình tự lặp lại câu trả lời ở giữa đoạn văn khi giá trị `temperature` được đặt quá thấp.',
      'Khi vượt quá 4.000 token, LLM tự động cắt bỏ hoàn toàn nửa giữa văn bản để giữ tốc độ suy luận ổn định.',
      'LLM luôn chú ý mạnh nhất vào đúng phần giữa tài liệu và bỏ quên System Prompt nằm ở đầu ngữ cảnh dài.'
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
      'Chat kiểm thử thủ công 10 câu hỏi điển hình với nhóm phát triển rồi đẩy thẳng lên production nếu thấy hợp lý.',
      'Triển khai thẳng bản mới cho 100% người dùng trong 1 tuần rồi đánh giá dựa trên tỷ lệ bấm nút không hài lòng.',
      'Chỉ so sánh điểm Perplexity và tốc độ sinh token trên tập dữ liệu huấn luyện gốc trước khi chuyển mô hình.',
      'Chạy đánh giá tự động trên Golden Dataset (ca điển hình + ca biên) kết hợp luật cứng và LLM-as-a-Judge đã hiệu chỉnh.'
    ],
    answer: 3,
    explanation: '"Vibe check" (test tay vài câu) rất dễ bỏ sót hồi quy chất lượng (regression). Xây dựng bộ Eval tự động trên Golden Dataset giúp so sánh định lượng mọi thay đổi prompt/RAG/model.'
  },
  {
    id: 'AI06',
    module: 'C',
    topic: 'Tư duy sản phẩm AI: Tối ưu chi phí LLM (Model Routing)',
    difficulty: 'Trung bình',
    question: 'Chi phí API LLM của sản phẩm đang tăng quá cao vì mọi yêu cầu (từ phân loại ý định đơn giản đến phân tích hợp đồng dài) đều đang gọi mô hình đầu bảng đắt nhất. Chiến lược tối ưu chi phí chuẩn sản phẩm AI là gì?',
    options: [
      'Đặt giới hạn cứng `max_tokens = 50` cho toàn bộ yêu cầu nhằm cắt giảm hóa đơn token đầu ra trên hệ thống.',
      'Chuyển toàn bộ hệ thống về mô hình nhỏ nhất dù chất lượng phân tích hợp đồng giảm mạnh để ưu tiên chi phí.',
      'Model Routing theo độ khó (mô hình nhỏ cho việc dễ, mô hình lớn cho việc khó) kết hợp Prompt Caching.',
      'Giới hạn mỗi người dùng chỉ được gửi tối đa 5 yêu cầu mỗi ngày thay vì tối ưu kiến trúc suy luận phía sau.'
    ],
    answer: 2,
    explanation: 'Model Routing + Prompt Caching + Semantic Caching là bộ 3 tối ưu chi phí AI thực chiến giúp giảm 50–80% hóa đơn token mà vẫn giữ trọn chất lượng ở các tác vụ khó.'
  },
  {
    id: 'AI07',
    module: 'C',
    topic: 'Tư duy sản phẩm AI: Bẫy chỉ số cục bộ (Cannibalization)',
    difficulty: 'Nâng cao',
    question: 'Tính năng AI mới gợi ý "Sản phẩm giá rẻ tương đương" trên trang chi tiết hàng hóa làm tăng CTR nút click gợi ý lên 35%, nhưng tổng doanh thu (GMV) và biên lợi nhuận toàn sàn lại GIẢM 6%. Nguyên nhân sản phẩm ở đây là gì?',
    options: [
      'Thành công rõ rệt về mặt trải nghiệm vì CTR tăng 35%; việc GMV giảm 6% chỉ là nhiễu ngắn hạn không đáng ngại.',
      'Lỗi Data Leakage trong khâu đánh giá offline khiến tỷ lệ CTR đo được trên giao diện bị ghi nhận gấp đôi thực tế.',
      'Hiệu ứng Cannibalization: AI kéo khách mua hàng rẻ thay cho hàng giá cao; phải đo Business Metric toàn cục.',
      'Hiệu ứng Concept Drift: mô hình gợi ý mất chính xác đột ngột sau khi người dùng nhấp chuột quá nhiều vào widget.'
    ],
    answer: 2,
    explanation: 'Tối ưu chỉ số cục bộ (như CTR của hộp gợi ý) mà bỏ qua chỉ số tổng thể (GMV, lợi nhuận, retention) là bẫy cực phổ biến của các tính năng AI trên sản phẩm thương mại.'
  },
  {
    id: 'MLT01',
    module: 'C',
    coreGroup: 'ml-basic',
    topic: 'ML cơ bản: Tính tay 1 bước Gradient Descent (Linear Regression)',
    difficulty: 'Trung bình',
    question: 'Xét mô hình hồi quy tuyến tính đơn giản `ŷ = w · x` với hàm mất mát `L(w) = ½(w·x - y)²`. Cho 1 mẫu dữ liệu `(x = 2, y = 6)`, trọng số khởi tạo `w = 1` và tốc độ học `η = 0.1`. Sau đúng 1 bước cập nhật Gradient Descent, giá trị `w` mới bằng bao nhiêu?',
    options: [
      'w = 1.8',
      'w = 0.2',
      'w = 1.4',
      'w = 2.6'
    ],
    answer: 0,
    explanation: 'Dự đoán ban đầu `ŷ = 1 × 2 = 2`. Đạo hàm theo Chain Rule: `dL/dw = (w·x - y) · x = (2 - 6) × 2 = -8`. Cập nhật `w_new = w - η · (dL/dw) = 1 - 0.1 × (-8) = 1 + 0.8 = 1.8` (tiến gần nghiệm đúng `w* = 3`).'
  },
  {
    id: 'MLT02',
    module: 'C',
    coreGroup: 'ml-basic',
    topic: 'ML cơ bản: Tính tay 1 vòng lặp K-Means đầy đủ',
    difficulty: 'Cơ bản',
    question: 'Áp dụng K-Means (K = 2) trên tập 4 điểm 1D `{1, 3, 9, 11}` với 2 tâm khởi tạo `c₁ = 2` và `c₂ = 8`. Sau bước gán cụm và cập nhật tâm đầu tiên, cặp tọa độ tâm cụm mới `(c₁, c₂)` là:',
    options: [
      '(1.5, 10)',
      '(2, 9)',
      '(3, 10)',
      '(2, 10)'
    ],
    answer: 3,
    explanation: 'Gán mỗi điểm về tâm gần nhất: `1` và `3` gần `c₁ = 2` (khoảng cách 1 vs 7 và 5) → cụm 1 = `{1, 3}`; `9` và `11` gần `c₂ = 8` (khoảng cách 1 và 3 vs 7 và 9) → cụm 2 = `{9, 11}`. Cập nhật tâm bằng trung bình mỗi cụm: `c₁ = (1+3)/2 = 2`, `c₂ = (9+11)/2 = 10`.'
  },
  {
    id: 'MLT03',
    module: 'C',
    coreGroup: 'ml-basic',
    topic: 'ML cơ bản: Tính tay Naive Bayes có Laplace Smoothing',
    difficulty: 'Trung bình',
    question: 'Trong bài toán phân loại Spam bằng Multinomial Naive Bayes với kích thước bộ từ vựng `|V| = 4`, lớp Spam có tổng cộng `6` lượt xuất hiện từ (từ `"sale"` xuất hiện `2` lần, từ `"free"` xuất hiện `0` lần). Áp dụng Laplace Smoothing (`α = 1`), hai xác suất `P("sale" | Spam)` và `P("free" | Spam)` lần lượt là:',
    options: [
      '0.20 và 0.10',
      '0.30 và 0.10',
      '0.33 và 0.00',
      '0.50 và 0.17'
    ],
    answer: 1,
    explanation: 'Công thức Laplace Smoothing: `P(w | c) = (count(w, c) + 1) / (N_c + |V|)`. Mẫu số = `6 + 4 = 10`. Do đó `P("sale" | Spam) = (2 + 1) / 10 = 0.30` và `P("free" | Spam) = (0 + 1) / 10 = 0.10` (khác 0 nên không làm triệt tiêu tích xác suất).'
  },
  {
    id: 'MLT04',
    module: 'C',
    coreGroup: 'ml-basic',
    topic: 'ML cơ bản: Chẩn đoán Bias vs Variance từ bảng sai số',
    difficulty: 'Trung bình',
    question: 'Đánh giá mô hình phân loại lỗi sản phẩm thu được bảng sai số: Sai số chuyên gia con người (Human-level) = `2%`, Sai số tập Train = `16%`, Sai số tập Validation = `17%`. Chẩn đoán và hành động ưu tiên ĐÚNG nhất là:',
    options: [
      'Data Drift nghiêm trọng — tập validation khác phân phối tập train nên cần trộn lại dữ liệu trước khi huấn luyện.',
      'High Bias (Underfitting) — cần dùng mô hình phức tạp hơn, huấn luyện lâu hơn hoặc thiết kế thêm đặc trưng tốt hơn.',
      'High Variance (Overfitting) — cần thu thập gấp đôi dữ liệu huấn luyện tương tự và tăng hệ số Regularization L2.',
      'High Variance (Overfitting) — cần bật thêm Dropout và giảm độ sâu của mô hình xuống để thu hẹp khoảng cách.'
    ],
    answer: 1,
    explanation: 'Khoảng cách `Human (2%) → Train (16%)` rất lớn (`14%`), trong khi `Train (16%) → Val (17%)` rất nhỏ (`1%`). Đây là dấu hiệu kinh điển của **High Bias (Underfitting)** — mô hình chưa đủ sức khớp ngay cả tập train. Thêm dữ liệu hay thêm Regularization không giải quyết được High Bias.'
  },
  {
    id: 'MLT05',
    module: 'C',
    coreGroup: 'ml-basic',
    topic: 'ML cơ bản: Tính Precision & Recall khi đổi ngưỡng Threshold',
    difficulty: 'Trung bình',
    question: 'Cho 6 mẫu kiểm thử có nhãn thật `y_true = [1, 1, 0, 0, 1, 1]` và xác suất dự đoán `y_prob = [0.9, 0.8, 0.6, 0.55, 0.65, 0.3]`. Khi nâng ngưỡng quyết định (threshold) từ `0.5` lên `0.7`, cặp `(Precision, Recall)` thay đổi như thế nào?',
    options: [
      'Từ (75%, 60%) thành (50%, 100%)',
      'Từ (60%, 75%) thành (100%, 75%)',
      'Từ (50%, 75%) thành (100%, 50%)',
      'Từ (60%, 75%) thành (100%, 50%)'
    ],
    answer: 3,
    explanation: 'Tính tay siêu gọn (có 4 nhãn thật bằng 1): Ở ngưỡng `0.5`, đoán nhãn 1 cho 5 mẫu đầu (`TP=3, FP=2, FN=1`) → `Precision = 3/5 = 60%`, `Recall = 3/4 = 75%`. Nâng lên `0.7`, chỉ đoán nhãn 1 cho 2 mẫu đầu (`TP=2, FP=0, FN=2`) → `Precision = 2/2 = 100%`, `Recall = 2/4 = 50%` (nâng ngưỡng làm Precision tăng, Recall giảm).'
  },

  // ==================== MODULE D: +15 BÀI TẬP TƯ DUY LOGIC, ĐẠO ĐỨC & BẢO MẬT AI ====================
  {
    id: 'DA01',
    module: 'D',
    topic: 'Bảo mật AI: Data Poisoning (Đầu độc dữ liệu)',
    difficulty: 'Trung bình',
    question: 'Tấn công "Data Poisoning" (đầu độc dữ liệu) trong hệ thống AI/RAG xảy ra như thế nào và cách phòng ngừa cốt lõi là gì?',
    options: [
      'Khai thác lỗi tràn bộ nhớ đệm của máy chủ GPU lúc huấn luyện; phòng ngừa bằng cách chạy mô hình bên trong Docker.',
      'Gửi hàng loạt câu truy vấn bất thường vào API dự đoán nhằm sao chép trọng số mô hình; phòng ngừa bằng Rate Limiting.',
      'Chèn dữ liệu gán nhãn sai/tài liệu độc vào tập train hoặc kho RAG tạo lệch/cửa hậu; phòng ngừa bằng kiểm duyệt nguồn.',
      'Chèn chỉ thị ẩn vào hộp chat của người dùng cuối lúc suy luận; phòng ngừa bằng cách giảm giá trị temperature về 0.'
    ],
    answer: 2,
    explanation: 'Với hệ thống RAG mở hoặc mô hình tự động học lại từ phản hồi người dùng (feedback loop), Data Poisoning có thể thao túng đầu ra rất tinh vi nếu thiếu khâu kiểm định dữ liệu nạp.'
  },
  {
    id: 'DA02',
    module: 'D',
    topic: 'Đạo đức AI: Automation Bias trong Human-in-the-loop',
    difficulty: 'Trung bình',
    question: 'Khi dùng AI gợi ý để con người bấm duyệt cuối (Human-in-the-loop), hiện tượng tâm lý "quá ỷ lại vào máy móc" (Automation Bias) là gì và giao diện cần thiết kế ra sao để giảm thiểu nó?',
    options: [
      'Người duyệt mất niềm tin vào tự động hóa nên bác bỏ cả gợi ý đúng; giảm thiểu bằng ẩn độ tin cậy mô hình.',
      'Sai lệch độ trễ khi người duyệt xử lý hồ sơ theo lô lớn; giảm thiểu bằng tự động phê duyệt các ca có điểm trên 0.5.',
      'Mô hình ưu tiên dữ liệu tự động thu thập hơn dữ liệu gán nhãn tay; giảm thiểu bằng tăng trọng số mẫu thủ công.',
      'Người duyệt quá ỷ lại, bấm duyệt theo AI cả khi sai; giảm thiểu bằng hiện bằng chứng gốc và mức độ bất định.'
    ],
    answer: 3,
    explanation: 'Human-in-the-loop sẽ trở thành hình thức (rubber-stamping) nếu UX không khuyến khích tư duy phản biện của người duyệt (VD: chỉ hiện 1 nút xanh "Duyệt theo AI" cực to mà ẩn bằng chứng gốc).'
  },
  {
    id: 'DA03',
    module: 'D',
    topic: 'Đạo đức AI: Thực tính Disparate Impact (Quy tắc 80%)',
    difficulty: 'Trung bình',
    question: 'Kiểm tra tính công bằng của hệ thống AI duyệt hồ sơ cho thấy: tỷ lệ được duyệt của Nhóm A là 80%, còn Nhóm B là 60%. Tỷ số công bằng giữa hai nhóm (Disparate Impact = Tỷ lệ nhóm thấp hơn / Tỷ lệ nhóm cao hơn) bằng bao nhiêu và có đạt mức an toàn phổ biến (tối thiểu 0.80 — quy tắc 4/5) không?',
    options: [
      'DI = 1.33 (≥ 0.80) — Đạt chuẩn an toàn vì tỷ lệ vượt ngưỡng tối thiểu 0.80.',
      'DI = 0.20 (< 0.80) — Không đạt vì hiệu tỷ lệ giữa hai nhóm là 20 điểm phần trăm.',
      'DI = 0.75 (< 0.80) — Không đạt, xuất hiện dấu hiệu chênh lệch bất lợi cần kiểm tra.',
      'DI = 0.80 (≥ 0.80) — Đạt chuẩn an toàn vì chênh lệch nằm đúng trên biên giới 4/5.'
    ],
    answer: 2,
    explanation: 'Tính nhẩm nhanh: `DI = 60% / 80% = 6/8 = 3/4 = 0.75 < 0.80`. Theo quy tắc 4/5 (80%), khi tỷ lệ duyệt của một nhóm dưới 80% so với nhóm kia là dấu hiệu cảnh báo thiên vị cần kiểm tra lại dữ liệu.'
  },
  {
    id: 'DA04',
    module: 'D',
    topic: 'Bảo mật LLM: Jailbreaking vs Prompt Injection',
    difficulty: 'Trung bình',
    question: 'Trong bảo mật Chatbot AI (LLM), sự khác nhau giữa "bẻ khóa vượt rào kiểm duyệt" (Jailbreaking) và "cài lệnh ẩn qua tài liệu ngoài" (Indirect Prompt Injection) là gì?',
    options: [
      'Jailbreaking vượt rào kiểm duyệt để ép sinh nội dung cấm; Indirect Injection giấu lệnh trong dữ liệu ngoài chiếm quyền Agent.',
      'Jailbreaking chỉ xảy ra trên mô hình mã nguồn mở tự vận hành; Indirect Injection chỉ ảnh hưởng tới các API đám mây.',
      'Hai khái niệm hoàn toàn đồng nghĩa, chỉ khác nhau ở việc câu lệnh tấn công được viết bằng tiếng Anh hay mã hóa Base64.',
      'Jailbreaking tấn công vào kho dữ liệu huấn luyện trước khi deploy; Indirect Injection chỉ làm lộ System Prompt qua ô chat.'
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
      'Prompt Injection — giảm thiểu bằng thêm lớp kiểm tra định dạng JSON và khóa nhiệt độ temperature về 0.',
      'Membership Inference — giảm thiểu bằng tăng kích thước batch size và thêm tầng Dropout ở bước dự đoán.',
      'Data Poisoning — giảm thiểu bằng chạy chuẩn hóa StandardScaler và kiểm duyệt lại nhãn tập huấn luyện gốc.',
      'Model Extraction — giảm thiểu bằng rate limiting, làm tròn/ẩn logits chi tiết và giám sát hành vi truy vấn.'
    ],
    answer: 3,
    explanation: 'Trả về xác suất chính xác tới 6 chữ số thập phân không cần thiết cho người dùng cuối nhưng lại là mỏ vàng cho tấn công Model Extraction và Membership Inference.'
  },
  {
    id: 'DA06',
    module: 'D',
    topic: 'Bảo mật dữ liệu: PII Redaction trước khi gọi LLM',
    difficulty: 'Cơ bản',
    question: 'Doanh nghiệp cần dùng API LLM đám mây để tóm tắt biên bản cuộc gọi CSKH có chứa họ tên, số CCCD, số thẻ ngân hàng và SĐT khách hàng. Kiến trúc bảo vệ dữ liệu chuẩn thực chiến nhất là gì?',
    options: [
      'Chạy lớp phát hiện & thay thế PII cục bộ (Regex/NER thay bằng `[PERSON_1]`, `[ID_1]`) trước khi gửi tới API LLM.',
      'Chỉ cần đổi tên tệp tin và tách nhỏ mỗi cuộc gọi thành nhiều đoạn ngắn để API không ghép nối được thông tin khách.',
      'Xóa tự động toàn bộ các chữ số khỏi văn bản (kể cả số tiền, ngày tháng và mã đơn hàng) trước khi gọi mô hình.',
      'Gửi nguyên văn bản qua kết nối mã hóa HTTPS và thêm chỉ thị yêu cầu LLM không ghi nhớ dữ liệu cá nhân sau phiên.'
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
      'Hiện tượng Concept Drift đảo ngược do thay đổi quy định kiểm tra đột ngột của khu vực.',
      'Hiện tượng Data Augmentation tự nhiên giúp mô hình cải thiện độ nhạy theo thời gian.',
      'Hiệu ứng Regularization nội sinh giúp thu hẹp phương sai dự đoán trên khu vực trọng điểm.',
      'Vòng lặp phản hồi thiên vị (Feedback Loop / Self-fulfilling Prophecy) do lệch lấy mẫu.'
    ],
    answer: 3,
    explanation: 'Mô hình AI tác động ngược lại cách dữ liệu tương lai được sinh ra. Cần chuẩn hóa theo mật độ kiểm tra (sampling rate) và duy trì một tỷ lệ lấy mẫu khám phá ngẫu nhiên (exploration) để tránh vòng lặp thiên vị.'
  },
  {
    id: 'DA08',
    module: 'D',
    topic: 'Đạo đức AI: Chống Deepfake & Nội dung tổng hợp',
    difficulty: 'Cơ bản',
    question: 'Doanh nghiệp triển khai công cụ AI tạo giọng nói và video quảng cáo người mẫu ảo. Biện pháp nào thể hiện trách nhiệm AI (Responsible AI) chuẩn mực nhất?',
    options: [
      'Được phép mô phỏng giọng nói người nổi tiếng nếu chỉnh sửa cao độ trên 20% để tránh trùng khớp sinh trắc học.',
      'Có hợp đồng đồng ý (consent/bản quyền) nếu mô phỏng người thật, gắn nhãn minh bạch/watermark và cấm giả mạo.',
      'Không cần gắn nhãn nội dung AI trong video quảng cáo miễn là thông tin giá bán sản phẩm được cung cấp chính xác.',
      'Cho phép người dùng tự do tải ảnh bất kỳ ai lên tạo video miễn là công ty có điều khoản miễn trừ trách nhiệm.'
    ],
    answer: 1,
    explanation: 'Quyền đồng ý (Consent), minh bạch nguồn gốc (Provenance/Watermarking) và kiểm soát lạm dụng là 3 trụ cột chống rủi ro pháp lý và đạo đức cho Generative Media.'
  },
  {
    id: 'DA09',
    module: 'D',
    topic: 'Vận hành AI: Xử lý sự cố AI tạo sinh sai sự thật công khai',
    difficulty: 'Cơ bản',
    question: 'Một chatbot AI bán hàng trên website công ty vô tình cam kết sai một chương trình khuyến mãi "giảm 90% toàn bộ sản phẩm" với hàng trăm khách hàng do lỗi prompt/RAG không cập nhật. Phản ứng quản trị sự cố đúng chuẩn nhất là gì?',
    options: [
      'Thông báo từ chối mọi trách nhiệm với khách hàng vì điều khoản đã ghi rõ câu trả lời do AI tự sinh ra.',
      'Bật Kill Switch chuyển sang CSKH tĩnh ngay, khoanh vùng phiên lỗi, điều tra nguyên nhân gốc và xử lý minh bạch.',
      'Xóa toàn bộ phiên chat bị lỗi khỏi cơ sở dữ liệu nhằm tránh dữ liệu sai tiếp tục lan truyền vào hệ thống báo cáo.',
      'Giữ nguyên chatbot hoạt động nhưng âm thầm sửa lại prompt để các khách hỏi sau không gặp lỗi tương tự nữa.'
    ],
    answer: 1,
    explanation: 'Mọi hệ thống AI production cần có Kill Switch / Feature Flag để tắt nóng trong vài giây khi có sự cố, lưu vết audit log đầy đủ và chịu trách nhiệm minh bạch với khách hàng.'
  },
  {
    id: 'DA10',
    module: 'D',
    topic: 'Đạo đức AI: Tối thiểu hóa dữ liệu (Data Minimization)',
    difficulty: 'Cơ bản',
    question: 'Nhóm làm tính năng AI gợi ý bài hát trên điện thoại đề xuất xin thêm quyền đọc Danh bạ, Tin nhắn SMS và Vị trí GPS 24/7 "để nhỡ sau này cần dạy AI". Theo nguyên tắc "chỉ thu thập dữ liệu tối thiểu cần thiết" (Data Minimization), quyết định nào đúng?',
    options: [
      'Đồng ý xin toàn bộ quyền trên để xây kho đặc trưng phong phú, cam kết chỉ dùng nội bộ và không bán ra ngoài.',
      'Chỉ xin quyền đọc Danh bạ và Vị trí GPS, bỏ qua SMS để cân bằng giữa độ chính xác gợi ý và quyền riêng tư.',
      'Thu thập đầy đủ cả 3 nhóm dữ liệu nhưng đặt cơ chế tự động xóa dữ liệu thô sau 12 tháng kể từ lúc trích xuất.',
      'Từ chối quyền không liên quan; chỉ thu thập dữ liệu tối thiểu phục vụ gợi ý nhạc kèm mục đích rõ và quyền opt-out.'
    ],
    answer: 3,
    explanation: 'Nguyên tắc Data Minimization & Purpose Limitation yêu cầu chỉ thu thập đúng lượng dữ liệu cần thiết cho tính năng đã công bố, tránh tích trữ dữ liệu nhạy cảm gây rủi ro rò rỉ và vi phạm pháp luật bảo vệ dữ liệu cá nhân.'
  },
  {
    id: 'DL01',
    module: 'D',
    topic: 'Tư duy Logic AI: Nghịch lý Simpson (Simpson\'s Paradox)',
    difficulty: 'Nâng cao',
    question: 'Khi so sánh hai mô hình gợi ý A và B: trên nhóm Khách mới, B chuyển đổi cao hơn A (`50%` vs `40%`); trên nhóm Khách cũ, B cũng cao hơn A (`80%` vs `70%`). Tuy nhiên khi gộp chung toàn bộ dữ liệu, tỷ lệ chuyển đổi tổng của A lại cao hơn B (`67%` vs `53%`). Nguyên nhân hợp lý nhất là gì?',
    options: [
      'Chứng tỏ mô hình A thực sự tốt hơn mô hình B khi triển khai đồng loạt cho toàn bộ người dùng.',
      'Lỗi làm tròn số học khi cộng trung bình hai tỷ lệ phần trăm có mẫu số khác nhau giữa các phân nhóm.',
      'Nghịch lý Simpson: phân bổ nhóm lệch (A nhận nhiều Khách cũ dễ mua, còn B nhận nhiều Khách mới).',
      'Hiện tượng Overfitting trên tập Khách cũ khiến kết quả tổng thể đảo chiều so với từng nhóm riêng lẻ.'
    ],
    answer: 2,
    explanation: 'Đây là **Nghịch lý Simpson (Simpson\'s Paradox)**: khi biến phân tầng (Khách cũ vs Khách mới) có tỷ lệ nền rất khác nhau và được chia lệch giữa hai mô hình, tỷ lệ gộp chung bị bóp méo hoàn toàn. Trong A/B test AI bắt buộc phân nhóm ngẫu nhiên cân bằng (stratified randomization).'
  },
  {
    id: 'DL02',
    module: 'D',
    topic: 'Tư duy Logic AI: Tương quan vs Nhân quả (Confounder)',
    difficulty: 'Trung bình',
    question: 'Phân tích dữ liệu lịch sử cho thấy nhóm người dùng có bật tính năng Trợ lý AI đạt tỷ lệ gia hạn gói trả phí cao gấp 3 lần nhóm không bật. Nhận định nào đúng tư duy phản biện dữ liệu?',
    options: [
      'Có thể khẳng định Trợ lý AI trực tiếp tạo ra mức tăng gấp 3 lần tỷ lệ gia hạn để nhân rộng ngân sách.',
      'Chưa thể kết luận nhân quả do Thiên lệch chọn mẫu (người dùng trung thành vốn dễ khám phá tính năng mới); cần A/B test ngẫu nhiên.',
      'Tương quan mạnh gấp 3 lần luôn đồng nghĩa với quan hệ nhân quả nếu kích thước mẫu lớn hơn 10.000 người dùng.',
      'Chứng tỏ chỉ cần ép bật mặc định Trợ lý AI cho toàn bộ người dùng thì tỷ lệ gia hạn toàn sàn sẽ tăng gấp 3.'
    ],
    answer: 1,
    explanation: 'Tương quan không đồng nghĩa với nhân quả (Correlation ≠ Causation). Biến nhiễu (Confounder) ở đây là mức độ gắn bó sẵn có của "power users": họ vừa hay thử tính năng AI mới, vừa vốn có xác suất gia hạn cao. Để chứng minh tác động nhân quả phải chạy thí nghiệm đối chứng ngẫu nhiên (RCT / A/B testing).'
  },
  {
    id: 'DL03',
    module: 'D',
    topic: 'Tư duy Logic AI: Thiên vị sống sót (Survivorship Bias)',
    difficulty: 'Trung bình',
    question: 'Ngân hàng huấn luyện mô hình AI chấm điểm rủi ro tín dụng chỉ trên lịch sử trả nợ của những hồ sơ ĐÃ ĐƯỢC DUYỆT VAY trong 3 năm qua, sau đó dùng mô hình này để chấm toàn bộ hồ sơ nộp mới. Rủi ro phương pháp luận cốt lõi ở đây là gì?',
    options: [
      'Hiện tượng Data Leakage vì dữ liệu trả nợ chứa thông tin từ tương lai tràn ngược về thời điểm nộp hồ sơ.',
      'Lỗi đa cộng tuyến giữa các cột thu nhập khiến ma trận hiệp phương sai của tập hồ sơ bị suy biến.',
      'Thiên vị chọn mẫu / sống sót (Reject Inference): tập huấn luyện hoàn toàn vắng bóng phân phối của nhóm hồ sơ từng bị từ chối.',
      'Không có rủi ro vì các hồ sơ đã duyệt vay cung cấp nhãn trả nợ thật chính xác nhất cho mô hình.'
    ],
    answer: 2,
    explanation: 'Các hồ sơ bị từ chối trước đây không có nhãn trả nợ, nên mô hình chỉ học trên một phần thiên lệch của tổng thể (Selection/Survivorship Bias). Khi đem chấm nhóm nộp đơn mới vốn chứa cả phân khúc từng bị từ chối, dự đoán dễ sai lệch mạnh — cần kỹ thuật Reject Inference hoặc thử nghiệm duyệt kiểm soát một phần nhỏ.'
  },
  {
    id: 'DL04',
    module: 'D',
    topic: 'Tư duy Logic AI: Bẫy dừng sớm A/B Testing (Peeking)',
    difficulty: 'Trung bình',
    question: 'Một bài A/B test mô hình AI được tính toán cần chạy đủ 14 ngày ở mức ý nghĩa `α = 0.05`. Tuy nhiên kỹ sư kiểm tra `p-value` mỗi ngày và dừng thí nghiệm sớm ngay ngày thứ 3 khi thấy `p = 0.04` để chốt thắng lợi. Sai lầm thống kê nào đã xảy ra?',
    options: [
      'Không sai vì hễ `p < 0.05` tại bất kỳ thời điểm nào đều chứng minh kết quả đã đạt ý nghĩa thống kê.',
      'Làm thay đổi ngẫu nhiên tỷ lệ phân chia lưu lượng giữa nhóm Control và nhóm Treatment.',
      'Làm giảm mạnh xác suất phát hiện ra mô hình mới tốt hơn (tăng sai lầm loại II — False Negative).',
      'Làm tăng vọt tỷ lệ dương tính giả (False Positive Rate vượt xa 5%) do vấn đề kiểm tra lặp lại nhiều lần (Peeking Problem).'
    ],
    answer: 3,
    explanation: 'Kiểm định liên tục và chỉ dừng khi thấy `p < 0.05` (Peeking / Optional Stopping) làm sai lầm loại I (chốt nhầm mô hình không hề tốt hơn) phình to lên 20–30% thay vì 5%. Phải chờ đủ kích thước mẫu tính trước hoặc dùng phương pháp Kiểm định tuần tự (Sequential Testing / Always-valid p-values).'
  },
  {
    id: 'DL05',
    module: 'D',
    topic: 'Đạo đức AI: Demographic Parity vs Equal Opportunity',
    difficulty: 'Nâng cao',
    question: 'Trong hệ thống AI lọc hồ sơ học bổng có hai nhóm ứng viên với tỷ lệ thực sự đạt chuẩn khác nhau. Để đảm bảo tiêu chí công bằng **Cơ hội bình đẳng (Equal Opportunity)**, mô hình cần giữ bằng nhau chỉ số nào giữa hai nhóm?',
    options: [
      'Cân bằng độ chính xác tổng thể (Accuracy) trên cả những ứng viên đạt chuẩn lẫn không đạt chuẩn.',
      'Cân bằng tỷ lệ dương tính thật (True Positive Rate / Recall) cho các ứng viên thực sự đủ chuẩn.',
      'Cân bằng tổng số lượng hồ sơ nộp vào của hai nhóm ngay từ khâu tiếp nhận đầu vào của hệ thống.',
      'Cân bằng tổng tỷ lệ được duyệt (Positive Prediction Rate) bất kể năng lực thực tế của từng nhóm.'
    ],
    answer: 1,
    explanation: '**Equal Opportunity** yêu cầu `P(ŷ = 1 | y = 1, A = 0) = P(ŷ = 1 | y = 1, A = 1)` (cân bằng Recall/TPR cho những người thực sự đủ tiêu chuẩn). Ngược lại, **Demographic Parity** cân bằng tỷ lệ duyệt tổng `P(ŷ = 1 | A = 0) = P(ŷ = 1 | A = 1)`.'
  }
];
