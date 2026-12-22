window.EXAM_DATA = window.EXAM_DATA || {};

window.EXAM_DATA.QUESTIONS_CD = [
  // ==================== MODULE C: 18 CÂU (ML + LLM + AI PRODUCT) ====================
  {
    id: 'C01',
    module: 'C',
    topic: 'Overfitting & Bias-Variance',
    difficulty: 'Cơ bản',
    question: 'Một mô hình phân loại đạt Accuracy 99.2% trên tập huấn luyện (train) nhưng chỉ đạt 68.5% trên tập kiểm định (validation). Hiện tượng này là gì và hành động nào KHÔNG giúp khắc phục?',
    options: [
      'Overfitting (High Variance) — Tăng thêm nhiều lớp ẩn / tăng độ sâu cây quyết định.',
      'Overfitting (High Variance) — Thêm dữ liệu huấn luyện hoặc tăng cường Regularization.',
      'Underfitting (High Bias) — Giảm số lượng đặc trưng đầu vào.',
      'Overfitting (High Variance) — Dùng Dropout hoặc Early Stopping.'
    ],
    answer: 0,
    explanation: 'Train rất cao (99.2%) nhưng validation thấp (68.5%) là dấu hiệu điển hình của Overfitting. Việc tăng thêm độ phức tạp (thêm lớp ẩn / tăng độ sâu cây) sẽ làm Overfitting NẶNG HƠN chứ không khắc phục được.'
  },
  {
    id: 'C02',
    module: 'C',
    topic: 'Regularization (L1 vs L2)',
    difficulty: 'Trung bình',
    question: 'Bạn có một mô hình hồi quy với 500 đặc trưng nhưng nghi ngờ phần lớn là nhiễu và muốn tự động loại bỏ các đặc trưng không quan trọng (đưa trọng số về đúng 0). Loại Regularization nào phù hợp nhất?',
    options: [
      'L2 Regularization (Ridge)',
      'L1 Regularization (Lasso)',
      'Tăng tốc độ học Learning Rate',
      'Bỏ qua hoàn toàn Regularization'
    ],
    answer: 1,
    explanation: 'L1 (Lasso) thêm hình phạt λ∑|wᵢ| tạo nghiệm thưa (sparse), đẩy nhiều trọng số về đúng 0 nên có tác dụng chọn đặc trưng (feature selection). L2 (Ridge) chỉ co nhỏ các trọng số tiến gần 0.'
  },
  {
    id: 'C03',
    module: 'C',
    topic: 'Thuật toán ML: Chuẩn hóa dữ liệu',
    difficulty: 'Trung bình',
    question: 'Nhóm thuật toán nào dưới đây KHÔNG nhạy cảm với tỷ lệ đơn vị (scaling) của các đặc trưng đầu vào?',
    options: [
      'KNN và K-Means',
      'SVM với kernel RBF và Logistic Regression có L2',
      'Decision Tree, Random Forest và XGBoost',
      'MLP (Mạng nơ-ron) và PCA'
    ],
    answer: 2,
    explanation: 'Các mô hình dựa trên cây quyết định (Decision Tree, Random Forest, XGBoost) chia nhánh theo ngưỡng thứ tự từng đặc trưng độc lập nên bất biến với phép co giãn đơn điệu. Ngược lại, KNN, K-Means, SVM, PCA, MLP dùng khoảng cách hoặc gradient nên cần chuẩn hóa.'
  },
  {
    id: 'C04',
    module: 'C',
    topic: 'Ensemble Learning',
    difficulty: 'Trung bình',
    question: 'Phát biểu nào mô tả ĐÚNG sự khác nhau giữa Random Forest (Bagging) và Gradient Boosting / XGBoost (Boosting)?',
    options: [
      'Random Forest huấn luyện các cây song song độc lập để giảm Variance; Boosting huấn luyện tuần tự, cây sau sửa sai cho cây trước để giảm Bias.',
      'Random Forest huấn luyện tuần tự từng cây; Boosting huấn luyện song song độc lập.',
      'Cả hai đều chỉ giải được bài toán không giám sát.',
      'XGBoost không bao giờ bị Overfitting dù tăng số lượng cây lên rất lớn.'
    ],
    answer: 0,
    explanation: 'Bagging (Random Forest) dùng nhiều cây sâu độc lập trên các mẫu bootstrap rồi lấy trung bình → giảm Variance. Boosting (XGBoost/LightGBM) ghép tuần tự các cây nông học phần dư (residual) → giảm Bias mạnh, nhưng nếu quá nhiều cây không có regularization vẫn có thể overfit.'
  },
  {
    id: 'C05',
    module: 'C',
    topic: 'Softmax vs Logistic vs SVM',
    difficulty: 'Cơ bản',
    question: 'Để phân loại một bức ảnh xe cộ vào đúng 1 trong 5 loại loại trừ lẫn nhau (Ô tô, Xe máy, Xe buýt, Xe tải, Xe đạp), hàm kích hoạt tầng đầu ra và hàm mất mát chuẩn của mạng nơ-ron là:',
    options: [
      'Linear + Mean Squared Error (MSE)',
      'Softmax + Categorical Cross-Entropy',
      'ReLU + Hinge Loss',
      'Tanh + Mean Absolute Error (MAE)'
    ],
    answer: 1,
    explanation: 'Bài toán phân loại đa lớp loại trừ lẫn nhau (multi-class) dùng Softmax ở đầu ra để chuyển logits thành phân phối xác suất có tổng bằng 1, kết hợp hàm mất mát Categorical Cross-Entropy.'
  },
  {
    id: 'C06',
    module: 'C',
    topic: 'Naive Bayes & KNN',
    difficulty: 'Trung bình',
    question: 'Chữ "Naive" (ngây thơ) trong thuật toán Naive Bayes xuất phát từ giả định nào?',
    options: [
      'Giả định tất cả các nhãn lớp có xác suất xuất hiện bằng nhau.',
      'Giả định các đặc trưng đầu vào độc lập có điều kiện với nhau khi đã biết nhãn lớp.',
      'Giả định dữ liệu luôn tuân theo phân phối đều.',
      'Giả định không có dữ liệu nhiễu trong tập huấn luyện.'
    ],
    answer: 1,
    explanation: 'Naive Bayes giả định P(x₁, x₂, ..., xₙ | y) = ∏ P(xᵢ | y) — tức các đặc trưng độc lập có điều kiện khi biết lớp y. Dù thực tế hiếm khi đúng tuyệt đối, giả định này giúp tính toán cực nhanh và hiệu quả cao trên dữ liệu văn bản.'
  },
  {
    id: 'C07',
    module: 'C',
    topic: 'Recommender Systems',
    difficulty: 'Trung bình',
    question: 'Một sàn thương mại điện tử mới ra mắt dùng thuật toán Collaborative Filtering (lọc cộng tác) gặp khó khăn khi đề xuất sản phẩm cho người dùng vừa đăng ký tài khoản chưa có lịch sử click/mua hàng. Vấn đề này gọi là gì và cách khắc phục thực tế nhất là gì?',
    options: [
      'Overfitting — Tăng số chiều nhúng của người dùng.',
      'Cold-start problem — Kết hợp gợi ý theo độ phổ biến (popular items), khảo sát nhanh sở thích khi đăng ký và dùng thêm Content-based filtering.',
      'Data Drift — Chờ đủ 1 năm rồi mới mở tính năng gợi ý.',
      'Vanishing Gradient — Đổi sang dùng K-Means.'
    ],
    answer: 1,
    explanation: 'Đây là bài toán khởi động lạnh (User Cold-start) kinh điển của Collaborative Filtering. Giải pháp sản phẩm thực tế là dùng mô hình lai (Hybrid): hiển thị nhóm sản phẩm thịnh hành/theo ngữ cảnh, hỏi sở thích lúc onboarding hoặc gợi ý theo nội dung.'
  },
  {
    id: 'C08',
    module: 'C',
    topic: 'Transformer & LLM',
    difficulty: 'Trung bình',
    question: 'Ưu điểm kiến trúc đột phá giúp Transformer vượt trội hơn RNN/LSTM truyền thống trong xử lý ngôn ngữ tự nhiên là gì?',
    options: [
      'Transformer không cần dữ liệu huấn luyện có văn bản.',
      'Cơ chế Self-Attention cho phép xử lý song song toàn bộ chuỗi token và nắm bắt trực tiếp mối quan hệ phụ thuộc xa giữa các từ.',
      'Transformer luôn tiêu tốn bộ nhớ O(1) bất kể độ dài văn bản.',
      'Transformer không bao giờ sinh ra thông tin sai lệch (hallucination).'
    ],
    answer: 1,
    explanation: 'RNN xử lý tuần tự từng từ nên khó song song hóa và dễ quên ngữ cảnh xa. Self-Attention tính tương tác trực tiếp giữa mọi cặp token trong chuỗi cùng lúc (nhược điểm là độ phức tạp tính toán bậc hai O(L²) theo độ dài chuỗi L).'
  },
  {
    id: 'C09',
    module: 'C',
    topic: 'Prompting vs RAG vs Fine-tuning',
    difficulty: 'Trung bình',
    question: 'Một doanh nghiệp muốn xây dựng trợ lý hỏi đáp cho nhân viên dựa trên 2.000 tài liệu quy định nội bộ, trong đó chính sách được cập nhật hàng tuần và yêu cầu phải trích dẫn đúng điều khoản gốc. Kiến trúc nào phù hợp nhất?',
    options: [
      'Fine-tuning lại toàn bộ LLM mỗi tuần khi có chính sách mới.',
      'Dùng RAG (Retrieval-Augmented Generation): lập chỉ mục tài liệu vào cơ sở dữ liệu tìm kiếm/vector, truy xuất đoạn liên quan rồi đưa vào ngữ cảnh LLM kèm yêu cầu trích dẫn nguồn.',
      'Dán toàn bộ 2.000 tài liệu vào System Prompt ở mỗi câu hỏi.',
      'Huấn luyện một mô hình LLM mới từ con số 0 (Pre-training).'
    ],
    answer: 1,
    explanation: 'RAG là lựa chọn chuẩn xác nhất cho tri thức nội bộ biến động liên tục và cần trích dẫn nguồn để kiểm soát ảo giác. Fine-tuning tốn kém, khó cập nhật hàng tuần và không tự cung cấp trích dẫn chính xác; nhét cả 2.000 tài liệu vào prompt sẽ vượt context window, rất đắt và chậm.'
  },
  {
    id: 'C10',
    module: 'C',
    topic: 'LLM Parameters',
    difficulty: 'Cơ bản',
    question: 'Khi triển khai LLM làm tác vụ trích xuất thông tin hóa đơn sang định dạng JSON chính xác tuyệt đối, tham số `temperature` nên được thiết lập như thế nào?',
    options: [
      'Rất thấp (0.0 đến 0.2) để kết quả ổn định, ít ngẫu nhiên và bám sát dữ liệu gốc.',
      'Rất cao (1.2 đến 1.8) để mô hình thông minh và linh hoạt hơn.',
      'Luôn đặt bằng 1.0 vì temperature không ảnh hưởng đến độ chính xác JSON.',
      'Đặt số âm để tắt cơ chế sinh văn bản.'
    ],
    answer: 0,
    explanation: 'Temperature kiểm soát độ phẳng của phân phối xác suất khi chọn token tiếp theo. Temperature gần 0 ưu tiên token xác suất cao nhất (deterministic), phù hợp trích xuất dữ liệu/JSON; temperature cao tăng độ đa dạng cho viết sáng tạo.'
  },
  {
    id: 'C11',
    module: 'C',
    topic: 'Tư duy sản phẩm AI: Có cần AI không?',
    difficulty: 'Trung bình',
    question: 'Một cửa hàng nhỏ có 300 sản phẩm muốn làm tính năng cho phép khách lọc đúng sản phẩm theo "Khoảng giá", "Màu sắc" và "Còn hàng trong kho". Đề xuất sản phẩm nào sau đây hợp lý nhất?',
    options: [
      'Huấn luyện mô hình Deep Learning dự đoán sản phẩm khách muốn.',
      'Dùng truy vấn lọc cơ sở dữ liệu (SQL/rule-based filter) đơn giản vì quy tắc rõ ràng, chính xác 100%, độ trễ thấp và chi phí gần như bằng 0.',
      'Gọi API LLM lớn cho mỗi lần khách bấm nút lọc.',
      'Xây hệ thống RAG trên bảng tồn kho.'
    ],
    answer: 1,
    explanation: 'Nguyên tắc số 1 của Tư duy sản phẩm AI: KHÔNG dùng AI khi rule-based / truy vấn chuẩn giải quyết được chính xác 100%, nhanh và rẻ hơn. Nhét AI vào bài toán lọc cứng chỉ làm tăng độ trễ, chi phí và rủi ro sai sót.'
  },
  {
    id: 'C12',
    module: 'C',
    topic: 'Tư duy sản phẩm AI: Đánh đổi Precision / Recall',
    difficulty: 'Trung bình',
    question: 'Một ứng dụng mạng xã hội xây hệ thống AI tự động KHÓA VĨNH VIỄN tài khoản nghi ngờ spam mà không qua người duyệt. Nếu buộc phải ưu tiên giữa Precision và Recall cho ngưỡng tự động khóa này, quyết định nào đúng tư duy sản phẩm?',
    options: [
      'Ưu tiên Recall thật cao dù khóa nhầm nhiều người dùng thật.',
      'Ưu tiên Precision cực cao cho luồng tự động khóa (tránh khóa nhầm người dùng thật gây phẫn nộ), còn các ca độ tin cậy trung bình đẩy sang hàng đợi nhân viên duyệt.',
      'Chỉ tối ưu Accuracy tổng thể.',
      'Đặt ngưỡng xác suất thật thấp (0.1) để không bỏ sót spam nào.'
    ],
    answer: 1,
    explanation: 'Khóa vĩnh viễn nhầm người dùng thật (False Positive) có chi phí trải nghiệm và uy tín rất lớn. Do đó luồng tự động hoàn toàn cần Precision cực cao, kết hợp phân tầng ngưỡng tin cậy + Human-in-the-loop để xử lý phần còn lại.'
  },
  {
    id: 'C13',
    module: 'C',
    topic: 'Tư duy sản phẩm AI: Business vs Model Metric',
    difficulty: 'Trung bình',
    question: 'Đội kỹ thuật đề xuất thay thế mô hình gợi ý hiện tại bằng mô hình Transformer nặng hơn: điểm offline NDCG tăng nhẹ từ 0.71 lên 0.72 (+1.4%), nhưng thời gian phản hồi trang tăng từ 120ms lên 1.800ms và chi phí GPU tăng gấp 8 lần. Theo tư duy sản phẩm, bạn nên quyết định thế nào?',
    options: [
      'Triển khai ngay 100% vì điểm offline cao hơn là mô hình tốt hơn.',
      'Không triển khai ngay bản nặng này; độ trễ 1.8 giây sẽ làm sụt giảm chuyển đổi và chi phí tăng gấp 8 khó tạo ROI dương. Cần tối ưu độ trễ (caching/distillation) và A/B test đo online metric trước.',
      'Tắt toàn bộ tính năng gợi ý để tiết kiệm chi phí.',
      'Bỏ qua độ trễ vì người dùng không quan tâm tốc độ tải trang.'
    ],
    answer: 1,
    explanation: 'Bẫy "mù metric kinh doanh & guardrail": cải thiện offline nhỏ không bù đắp được việc phá vỡ Guardrail Metrics (độ trễ > 1.8s làm tăng tỷ lệ thoát trang và chi phí hạ tầng tăng 8x). Phải đánh giá tổng hòa Business Metric, Latency và Cost.'
  },
  {
    id: 'C14',
    module: 'C',
    topic: 'Tư duy sản phẩm AI: Triển khai an toàn',
    difficulty: 'Cơ bản',
    question: 'Trước khi cho mô hình AI định giá động (Dynamic Pricing) mới hoàn toàn tự động tác động đến khách hàng thật, chiến lược triển khai an toàn nhất theo trình tự là:',
    options: [
      'Bật ngay cho 100% khách hàng để gom dữ liệu nhanh nhất.',
      'Chạy Shadow Mode để đối chiếu kết quả ngầm → A/B Testing / Canary Release trên nhóm nhỏ (5–10%) kèm giới hạn biên độ giá → Mở rộng dần nếu đạt KPI.',
      'Chỉ cần test trên tập dữ liệu lịch sử 2 năm trước là đủ an toàn.',
      'Bật ngẫu nhiên không cần nhóm đối chứng.'
    ],
    answer: 1,
    explanation: 'Shadow Mode giúp kiểm tra bug, độ trễ và phân phối dự đoán trên traffic thật mà không gây rủi ro kinh doanh; sau đó A/B test có kiểm soát (kèm guardrail chặn giá bất thường) mới chứng minh được tác động nhân quả lên doanh thu.'
  },
  {
    id: 'C15',
    module: 'C',
    topic: 'Tư duy sản phẩm AI: UX khi AI sai',
    difficulty: 'Cơ bản',
    question: 'Khi thiết kế trợ lý AI tóm tắt tài liệu pháp lý cho nhân viên công ty, yếu tố UX nào quan trọng nhất để giảm rủi ro khi AI bị ảo giác (hallucination)?',
    options: [
      'Ẩn hoàn toàn việc dùng AI để người dùng tin tưởng tuyệt đối.',
      'Hiển thị trích dẫn trực tiếp tới đúng đoạn văn bản gốc (inline citations), nêu rõ mức độ chắc chắn và nhắc người dùng kiểm chứng trước khi quyết định.',
      'Viết câu trả lời thật dài và tự tin để tạo cảm giác chuyên nghiệp.',
      'Không cho phép người dùng phản hồi lỗi vì làm rối giao diện.'
    ],
    answer: 1,
    explanation: 'Trích dẫn trực tiếp tới nguồn gốc giúp người dùng kiểm chứng trong vài giây, tăng độ tin cậy có kiểm soát (calibrated trust) và giảm thiểu thiệt hại khi mô hình tóm tắt sai.'
  },
  {
    id: 'C16',
    module: 'C',
    topic: 'Tư duy sản phẩm AI: Monitoring & Drift',
    difficulty: 'Trung bình',
    question: 'Một mô hình dự đoán nhu cầu hàng hóa hoạt động rất tốt suốt 6 tháng nhưng đột ngột sai số tăng vọt sau khi có đợt biến động thị trường lớn và xu hướng tiêu dùng thay đổi. Nguyên nhân chính và giải pháp bền vững là gì?',
    options: [
      'Mã nguồn bị cũ — Chỉ cần nâng cấp phiên bản Python.',
      'Data Drift / Concept Drift — Cần thiết lập hệ thống theo dõi phân phối dữ liệu & sai số liên tục, thiết lập cảnh báo và quy trình huấn luyện lại (retraining pipeline) với dữ liệu mới.',
      'Mô hình bị thiếu RAM — Tăng gấp đôi dung lượng ổ cứng.',
      'Lỗi hiển thị giao diện — Đổi màu biểu đồ.'
    ],
    answer: 1,
    explanation: 'Thế giới thực luôn biến đổi làm dữ liệu đầu vào (Data Drift) hoặc quy luật hành vi (Concept Drift) lệch khỏi tập huấn luyện cũ. Sản phẩm AI phải có monitoring và chu kỳ retraining/đánh giá định kỳ.'
  },
  {
    id: 'C17',
    module: 'C',
    topic: 'Tư duy sản phẩm AI: Chọn North Star Metric',
    difficulty: 'Trung bình',
    question: 'Công ty xây Chatbot AI hỗ trợ CSKH để giảm tải tổng đài viên nhưng vẫn giữ trải nghiệm khách tốt. Chỉ số nào dưới đây thích hợp nhất làm North Star / Business Metric chính?',
    options: [
      'Tổng số tin nhắn khách hàng gửi cho bot mỗi ngày (càng nhiều càng tốt).',
      'Tỷ lệ phiên hỗ trợ được giải quyết trọn vẹn không cần chuyển nhân viên (Resolution/Deflection Rate) đi kèm chỉ số hài lòng khách hàng (CSAT) không giảm.',
      'Số lượng token mà LLM sinh ra trung bình mỗi câu trả lời.',
      'Điểm BLEU của câu trả lời trên tập kiểm thử tĩnh.'
    ],
    answer: 1,
    explanation: 'Nếu chỉ đếm tổng số tin nhắn, bot trả lời dở làm khách phải hỏi đi hỏi lại 10 lần lại được tính là "tốt" (metric bị bóp méo). Resolution Rate kết hợp ràng buộc CSAT mới đo đúng giá trị vừa giảm tải vừa giải quyết được việc cho khách.'
  },
  {
    id: 'C18',
    module: 'C',
    topic: 'Tư duy sản phẩm AI: Data Flywheel',
    difficulty: 'Cơ bản',
    question: 'Cơ chế "Vòng lặp dữ liệu" (Data Flywheel) trong sản phẩm AI nghĩa là gì?',
    options: [
      'Mua thêm nhiều dữ liệu từ bên thứ ba mỗi quý.',
      'Thiết kế tương tác sản phẩm sao cho hành vi tự nhiên và phản hồi chỉnh sửa của người dùng liên tục tạo ra dữ liệu gán nhãn chất lượng cao giúp cải thiện mô hình, từ đó thu hút thêm người dùng.',
      'Sao lưu cơ sở dữ liệu tự động hàng đêm sang nhiều vùng khác nhau.',
      'Huấn luyện lại cùng một tập dữ liệu cũ nhiều lần để giảm loss.'
    ],
    answer: 1,
    explanation: 'Data Flywheel là lợi thế cạnh tranh dài hạn của sản phẩm AI: sản phẩm tốt → nhiều user dùng → thu thập phản hồi/chỉnh sửa thật (implicit & explicit feedback) → model thông minh hơn → sản phẩm càng tốt hơn.'
  },

  // ==================== MODULE D: 15 CÂU (LOGIC + ĐẠO ĐỨC + HÀNH VI) ====================
  {
    id: 'D01',
    module: 'D',
    topic: 'Logic mệnh đề (Phản đảo)',
    difficulty: 'Cơ bản',
    question: 'Biết rằng phát biểu "Nếu một ứng viên vượt qua vòng đánh giá kỹ thuật thì ứng viên đó sẽ nhận được email mời phỏng vấn" là ĐÚNG. Kết luận nào sau đây CHẮC CHẮN ĐÚNG?',
    options: [
      'Nếu ứng viên nhận được email mời phỏng vấn thì ứng viên đó đã vượt qua vòng kỹ thuật.',
      'Nếu ứng viên KHÔNG vượt qua vòng kỹ thuật thì ứng viên đó không nhận được email mời phỏng vấn.',
      'Nếu ứng viên KHÔNG nhận được email mời phỏng vấn thì ứng viên đó đã KHÔNG vượt qua vòng kỹ thuật.',
      'Mọi ứng viên tham gia thi đều nhận được email mời phỏng vấn.'
    ],
    answer: 2,
    explanation: 'Từ P → Q đúng, mệnh đề duy nhất chắc chắn suy ra là phản đảo ¬Q → ¬P ("Không nhận email → không qua vòng kỹ thuật"). Hai đáp án đầu là mệnh đề đảo (Q → P) và nghịch (¬P → ¬Q), đều không chắc đúng.'
  },
  {
    id: 'D02',
    module: 'D',
    topic: 'Điều kiện cần và đủ',
    difficulty: 'Trung bình',
    question: 'Quy định của dự án ghi: "Một tính năng AI chỉ được đưa lên môi trường thật khi đã vượt qua bài kiểm tra bảo mật." Phát biểu nào tương đương về mặt logic?',
    options: [
      'Nếu tính năng đã vượt qua bài kiểm tra bảo mật thì nó chắc chắn được đưa lên môi trường thật.',
      'Nếu tính năng đã được đưa lên môi trường thật thì chắc chắn nó đã vượt qua bài kiểm tra bảo mật.',
      'Vượt qua bài kiểm tra bảo mật là điều kiện ĐỦ để đưa lên môi trường thật.',
      'Đưa lên môi trường thật là điều kiện CẦN để kiểm tra bảo mật.'
    ],
    answer: 1,
    explanation: '"A chỉ xảy ra khi B" có nghĩa là A → B (B là điều kiện CẦN của A). Do đó nếu tính năng đã lên môi trường thật (A đúng) thì chắc chắn nó đã qua kiểm tra bảo mật (B đúng). Ngược lại, qua kiểm tra bảo mật chưa chắc đã được lên ngay vì còn cần các tiêu chí khác.'
  },
  {
    id: 'D03',
    module: 'D',
    topic: 'Phủ định lượng từ',
    difficulty: 'Cơ bản',
    question: 'Phủ định logic chính xác của câu "Tất cả các mô hình AI trong công ty đều đã được kiểm thử thiên vị" là:',
    options: [
      'Không có mô hình AI nào trong công ty được kiểm thử thiên vị.',
      'Có ít nhất một mô hình AI trong công ty chưa được kiểm thử thiên vị.',
      'Phần lớn các mô hình AI trong công ty chưa được kiểm thử thiên vị.',
      'Chỉ có đúng một mô hình AI chưa được kiểm thử thiên vị.'
    ],
    answer: 1,
    explanation: 'Phủ định của "Mọi x đều có P(x)" là "Tồn tại ít nhất một x không có P(x)". Rất nhiều người bị bẫy chọn "Không có mô hình nào".'
  },
  {
    id: 'D04',
    module: 'D',
    topic: 'Suy luận tập hợp (Tam đoạn luận)',
    difficulty: 'Trung bình',
    question: 'Giả sử cả hai tiền đề sau đều ĐÚNG:\n(1) Mọi kỹ sư nhóm Hạ tầng AI đều biết lập trình Python.\n(2) Một số người biết lập trình Python là thành viên câu lạc bộ Cờ vua.\nKết luận nào CHẮC CHẮN ĐÚNG?',
    options: [
      'Một số kỹ sư nhóm Hạ tầng AI là thành viên câu lạc bộ Cờ vua.',
      'Mọi thành viên câu lạc bộ Cờ vua đều là kỹ sư Hạ tầng AI.',
      'Một người không biết lập trình Python chắc chắn không thuộc nhóm Hạ tầng AI.',
      'Không có kỹ sư Hạ tầng AI nào chơi cờ vua.'
    ],
    answer: 2,
    explanation: 'Từ (1): Hạ tầng AI ⊂ Biết Python → người không biết Python chắc chắn không thuộc nhóm Hạ tầng AI. Tập "Hạ tầng AI" và tập "CLB Cờ vua" cùng giao với "Biết Python" nhưng chưa chắc giao nhau.'
  },
  {
    id: 'D05',
    module: 'D',
    topic: 'Quy luật dãy số',
    difficulty: 'Cơ bản',
    question: 'Tìm số tiếp theo hợp lý nhất trong dãy số sau: 2, 6, 12, 20, 30, 42, ?',
    options: [
      '52',
      '54',
      '56',
      '60'
    ],
    answer: 2,
    explanation: 'Hiệu giữa các số liên tiếp là 4, 6, 8, 10, 12 → hiệu tiếp theo là 14 → 42 + 14 = 56. (Hoặc theo công thức tổng quát: n(n+1): 1×2, 2×3, 3×4, 4×5, 5×6, 6×7, 7×8 = 56).'
  },
  {
    id: 'D06',
    module: 'D',
    topic: 'Suy luận sắp xếp',
    difficulty: 'Trung bình',
    question: 'Năm thành viên An, Bình, Chi, Dũng, Em nộp bài theo thứ tự từng người một:\n• An nộp trước Bình nhưng sau Chi.\n• Dũng nộp ngay sau Bình.\n• Em không nộp đầu tiên và không nộp cuối cùng.\nAi chắc chắn là người nộp bài ĐẦU TIÊN?',
    options: [
      'An',
      'Chi',
      'Bình',
      'Không đủ dữ kiện xác định'
    ],
    answer: 1,
    explanation: 'Ta có thứ tự tương đối: Chi → An → Bình → Dũng (4 người). Vì Em không thể đứng đầu tiên (và không đứng cuối), nên đứng trước An chỉ có thể là Chi ở vị trí số 1. Vậy Chi chắc chắn nộp đầu tiên.'
  },
  {
    id: 'D07',
    module: 'D',
    topic: 'Đạo đức AI: Thiên vị (Bias)',
    difficulty: 'Trung bình',
    question: 'Một doanh nghiệp huấn luyện hệ thống AI sàng lọc CV dựa trên dữ liệu nhân sự được tuyển trong 10 năm qua (trong đó 85% nhân sự kỹ thuật là nam). Đội ngũ đã xóa cột "Giới tính" khỏi tập dữ liệu huấn luyện. Nhận định nào đúng nhất?',
    options: [
      'Xóa cột "Giới tính" đảm bảo mô hình hoàn toàn công bằng 100%.',
      'Mô hình vẫn có nguy cơ cao học thiên vị gián tiếp thông qua các biến đại diện (proxy variables) như tên câu lạc bộ, trường học hoặc cách diễn đạt; cần kiểm tra công bằng theo nhóm (fairness audit) và giữ con người duyệt cuối.',
      'Nên giữ nguyên cột Giới tính để tăng Accuracy trên dữ liệu lịch sử.',
      'Thiên vị chỉ xảy ra nếu lập trình viên cố tình viết lệnh phân biệt.'
    ],
    answer: 1,
    explanation: 'Thiên vị lịch sử ẩn trong dữ liệu và các biến tương quan (proxy variables). Xóa thuộc tính nhạy cảm (fairness through unawareness) là chưa đủ; cần kiểm tra tỷ lệ chọn theo từng nhóm và kết hợp Human-in-the-loop.'
  },
  {
    id: 'D08',
    module: 'D',
    topic: 'Đạo đức AI: Bảo mật & PII',
    difficulty: 'Cơ bản',
    question: 'Trong quá trình thử nghiệm trợ lý tóm tắt hồ sơ khách hàng, một thành viên đề xuất tải trực tiếp file Excel chứa Họ tên, số CCCD, số điện thoại và lịch sử giao dịch thật của khách hàng lên một công cụ chat AI công cộng miễn phí để test cho nhanh. Bạn nên làm gì?',
    options: [
      'Đồng ý vì chỉ dùng để thử nghiệm nội bộ rồi xóa cuộc trò chuyện.',
      'Từ chối ngay: đây là vi phạm nghiêm trọng bảo mật dữ liệu cá nhân (PII); yêu cầu sử dụng dữ liệu giả lập (synthetic) hoặc đã ẩn danh hóa hoàn toàn, và chỉ gọi qua hạ tầng/API được doanh nghiệp phê duyệt bảo mật.',
      'Chỉ cần xóa cột Họ tên là đủ an toàn để tải lên công cụ công cộng.',
      'Tải lên bình thường miễn là không chia sẻ link cho người ngoài.'
    ],
    answer: 1,
    explanation: 'Công cụ AI công cộng miễn phí có thể lưu log hoặc dùng dữ liệu để huấn luyện lại mô hình. CCCD, SĐT, lịch sử giao dịch đều là PII nhạy cảm. Chỉ xóa tên vẫn có thể tái định danh. Phải ẩn danh hóa/dùng dữ liệu giả và tuân thủ chính sách bảo mật công ty.'
  },
  {
    id: 'D09',
    module: 'D',
    topic: 'Đạo đức AI: Giải thích được (Explainability)',
    difficulty: 'Trung bình',
    question: 'Hệ thống AI chấm điểm tín dụng của ngân hàng tự động từ chối hồ sơ vay của một khách hàng có thu nhập tốt, nhưng mô hình "hộp đen" không thể chỉ ra lý do từ chối. Rủi ro lớn nhất của hệ thống này là gì?',
    options: [
      'Không có rủi ro vì miễn là mô hình có ROC-AUC cao.',
      'Thiếu khả năng giải thích (Explainability) và minh bạch: không thể giải trình với khách hàng/cơ quan quản lý, khó phát hiện sai sót hoặc thiên vị ngầm trong quyết định ảnh hưởng trực tiếp quyền lợi con người.',
      'Làm giảm tốc độ internet của ngân hàng.',
      'Chỉ gây khó khăn cho bộ phận marketing.'
    ],
    answer: 1,
    explanation: 'Trong các lĩnh vực rủi ro cao (tài chính/tín dụng, y tế, pháp lý), khả năng giải thích (ví dụ dùng mô hình minh bạch hoặc kỹ thuật SHAP/LIME) là yêu cầu cốt lõi về đạo đức, tuân thủ pháp lý và niềm tin khách hàng.'
  },
  {
    id: 'D10',
    module: 'D',
    topic: 'Đạo đức AI: Bản quyền & Pháp lý',
    difficulty: 'Trung bình',
    question: 'Một nhóm phát triển dự định cào (scrape) toàn bộ bài viết trả phí và sách có bản quyền từ các nhà xuất bản trên mạng để huấn luyện mô hình thương mại của công ty mà không xin phép. Quan điểm nào đúng về mặt đạo đức và pháp lý?',
    options: [
      'Hợp pháp hoàn toàn vì dữ liệu đã đăng lên internet thì ai cũng được dùng cho AI.',
      'Tiềm ẩn rủi ro lớn về vi phạm bản quyền, điều khoản dịch vụ (ToS) và kiện tụng pháp lý; cần sử dụng bộ dữ liệu có giấy phép thương mại rõ ràng hoặc đàm phán cấp phép chính thức.',
      'Chỉ cần đổi tên mô hình thì sẽ không bị phát hiện.',
      'Nếu mô hình không sao chép nguyên văn 100% thì không bao giờ vi phạm bản quyền.'
    ],
    answer: 1,
    explanation: 'Dữ liệu sau tường phí (paywall) và nội dung có bản quyền không thể tùy tiện khai thác thương mại. Doanh nghiệp làm AI thực chiến phải quản trị nguồn gốc dữ liệu (data provenance) và giấy phép sử dụng ngay từ đầu.'
  },
  {
    id: 'D11',
    module: 'D',
    topic: 'Human-in-the-loop & Trách nhiệm',
    difficulty: 'Cơ bản',
    question: 'Khi một hệ thống AI hỗ trợ chẩn đoán hình ảnh y khoa đưa ra kết luận sai dẫn đến thiệt hại cho bệnh nhân, ai là bên chịu trách nhiệm pháp lý và đạo đức chính?',
    options: [
      'Bản thân mô hình AI chịu trách nhiệm vì nó tự đưa ra dự đoán.',
      'Tổ chức triển khai, đơn vị phát triển (nếu có lỗi quy trình/thiết kế) và bác sĩ/quy trình giám sát lâm sàng — vì AI là công cụ hỗ trợ, không có tư cách pháp nhân; do đó bắt buộc thiết kế cơ chế Human-in-the-loop.',
      'Không ai chịu trách nhiệm vì AI luôn mang tính xác suất.',
      'Chỉ người nhập dữ liệu ban đầu chịu trách nhiệm.'
    ],
    answer: 1,
    explanation: 'Nguyên tắc Trách nhiệm giải trình (Accountability): công cụ AI không thể tự chịu trách nhiệm pháp lý. Hệ thống y tế phải đặt AI ở vai trò hỗ trợ (copilot) dưới sự kiểm chứng và quyết định cuối cùng của chuyên gia y tế.'
  },
  {
    id: 'D12',
    module: 'D',
    topic: 'Tình huống hành vi (SJT): Deadline vs Chất lượng',
    difficulty: 'Trung bình',
    question: 'Còn 2 ngày nữa là đến buổi ra mắt tính năng Chatbot AI cho 50.000 khách hàng. Khi kiểm thử lần cuối, bạn phát hiện bot bị ảo giác thông tin sai về chính sách hoàn tiền trong khoảng 12% câu hỏi khó. Quản lý dự án đang rất áp lực cần giữ đúng lịch ra mắt. Bạn xử lý thế nào?',
    options: [
      'Im lặng cho ra mắt đúng hạn rồi âm thầm sửa sau khi khách hàng khiếu nại.',
      'Báo cáo thẳng thắn ngay lập tức kèm số liệu test cụ thể và rủi ro uy tín, đồng thời chủ động đề xuất phương án giải pháp (VD: chuyển cứng nhóm câu hỏi hoàn tiền sang nhân viên/link chính sách chuẩn, hoặc chạy thử nhóm nhỏ 5% trước khi mở rộng).',
      'Tự ý hủy kế hoạch ra mắt và gửi email thông báo toàn công ty mà không trao đổi với quản lý.',
      'Xóa bớt các câu hỏi khó khỏi bộ test để báo cáo tỷ lệ đúng 99%.'
    ],
    answer: 1,
    explanation: 'Ứng xử chuyên nghiệp trong dự án thực chiến: trung thực tuyệt đối với dữ liệu, KHÔNG che giấu rủi ro, đồng thời mang theo giải pháp thực tế (fallback an toàn/thu hẹp phạm vi MVP) thay vì chỉ báo tin xấu.'
  },
  {
    id: 'D13',
    module: 'D',
    topic: 'Tình huống hành vi (SJT): Giao tiếp Stakeholder',
    difficulty: 'Cơ bản',
    question: 'Giám đốc kinh doanh (không rành kỹ thuật) hỏi bạn: "Tại sao tuần này chúng ta không thể đẩy độ chính xác mô hình từ 88% lên 100% luôn?". Cách trả lời nào thể hiện tư duy làm việc chuyên nghiệp nhất?',
    options: [
      'Giải thích sâu về đạo hàm bậc hai, định lý No Free Lunch và hàm mất mát Cross-Entropy.',
      'Trả lời ngắn gọn "Làm AI không bao giờ đạt 100% được đâu anh/chị".',
      'Giải thích bằng ngôn ngữ dễ hiểu rằng AI luôn có một tỷ lệ sai số tự nhiên do dữ liệu thực tế biến động; thay vì cố đuổi 100% rất tốn kém, đề xuất cách thiết kế quy trình xử lý 12% ca chưa chắc chắn (chuyển nhân viên duyệt) và chứng minh hiệu quả kinh doanh đạt được ngay ở mức 88%.',
      'Hứa sẽ cố gắng đạt 100% trong tuần sau để sếp vui lòng.'
    ],
    answer: 2,
    explanation: 'Kỹ sư AI thực chiến cần khả năng dịch bài toán kỹ thuật sang ngôn ngữ kinh doanh, quản lý kỳ vọng thực tế (không hứa hão 100%) và tập trung vào giải pháp tổng thể giúp tạo giá trị thật.'
  },
  {
    id: 'D14',
    module: 'D',
    topic: 'Tình huống hành vi (SJT): Làm việc nhóm',
    difficulty: 'Cơ bản',
    question: 'Trong tuần làm dự án thực chiến 12 tuần, một thành viên cùng nhóm bị chậm tiến độ phần làm sạch dữ liệu 2 ngày khiến phần huấn luyện mô hình của bạn bị tắc. Bạn nên xử lý thế nào?',
    options: [
      'Đợi đến buổi báo cáo cuối tuần với mentor mới phản ánh để tách bạch trách nhiệm cá nhân.',
      'Chủ động trao đổi riêng sớm với bạn đó để hiểu xem đang vướng kỹ thuật hay quá tải, cùng chia nhỏ đầu việc (hoặc thống nhất tạm dùng tập mẫu nhỏ để bạn dựng pipeline song song) và cập nhật tiến độ minh bạch cho trưởng nhóm/mentor nếu ảnh hưởng mốc giao hàng.',
      'Tự làm lại toàn bộ phần của bạn đó mà không báo trước rồi ghi đè code của bạn ấy.',
      'Ngừng làm việc hoàn toàn và nghỉ ngơi cho đến khi nhận được dữ liệu sạch.'
    ],
    answer: 1,
    explanation: 'Trong môi trường thực chiến cường độ cao, cần tinh thần sở hữu kết quả chung (ownership): tháo gỡ nút thắt sớm bằng cách làm việc song song (mock/sample data), hỗ trợ đồng đội và báo cáo minh bạch sớm thay vì đổ lỗi vào phút chót.'
  },
  {
    id: 'D15',
    module: 'D',
    topic: 'Tình huống hành vi (SJT): Phát hiện sai sót của bản thân',
    difficulty: 'Cơ bản',
    question: 'Sau khi báo cáo kết quả mô hình đạt F1 = 0.94 rất ấn tượng trong cuộc họp sáng, buổi chiều bạn kiểm tra lại code và phát hiện mình bị lỗi Data Leakage; sau khi sửa đúng, F1 thực tế chỉ còn 0.79. Bạn nên làm gì?',
    options: [
      'Giữ kín vì chưa ai phát hiện ra, âm thầm tối ưu mô hình từ giờ đến tuần sau hy vọng kéo lại lên 0.94.',
      'Chủ động thông báo ngay cho trưởng nhóm/các bên liên quan về lỗi Data Leakage, cập nhật con số trung thực 0.79, giải thích nguyên nhân và trình bày kế hoạch cụ thể để cải thiện mô hình một cách đúng đắn.',
      'Đổ lỗi cho bộ phận dữ liệu đã cung cấp bảng không rõ ràng.',
      'Bỏ qua không sửa lỗi vì mô hình đang cho điểm cao.'
    ],
    answer: 1,
    explanation: 'Chính trực khoa học (scientific integrity) là yêu cầu tối thượng khi làm AI. Để một mô hình ảo điểm đi vào sản phẩm sẽ gây thiệt hại lớn về sau; nhận lỗi sớm và đưa kế hoạch sửa mới tạo dựng được uy tín kỹ thuật.'
  }
];
