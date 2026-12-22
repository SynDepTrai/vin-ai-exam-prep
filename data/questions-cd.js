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
    question: 'Bạn có mô hình hồi quy với 500 biến đầu vào nhưng nghi ngờ phần lớn là biến thừa/nhiễu và muốn tự động loại bỏ chúng (ép trọng số về đúng 0). Cách phạt chống học vẹt (Regularization) nào phù hợp nhất?',
    options: [
      'L1 Regularization (Lasso)',
      'Bỏ qua hoàn toàn Regularization',
      'L2 Regularization (Ridge)',
      'Tăng tốc độ học Learning Rate'
    ],
    answer: 0,
    explanation: 'L1 (Lasso) thêm hình phạt λ∑|wᵢ| tạo nghiệm thưa (sparse), đẩy nhiều trọng số về đúng 0 nên có tác dụng chọn đặc trưng (feature selection). L2 (Ridge) chỉ co nhỏ các trọng số tiến gần 0.'
  },
  {
    id: 'C03',
    module: 'C',
    topic: 'Thuật toán ML: Chuẩn hóa dữ liệu',
    difficulty: 'Trung bình',
    question: 'Nhóm thuật toán nào dưới đây KHÔNG nhạy cảm với tỷ lệ đơn vị (scaling) của các đặc trưng đầu vào?',
    options: [
      'MLP (Mạng nơ-ron) và PCA',
      'SVM với kernel RBF và Logistic Regression có L2',
      'KNN và K-Means',
      'Decision Tree, Random Forest và XGBoost'
    ],
    answer: 3,
    explanation: 'Các mô hình dựa trên cây quyết định (Decision Tree, Random Forest, XGBoost) chia nhánh theo ngưỡng thứ tự từng đặc trưng độc lập nên bất biến với phép co giãn đơn điệu. Ngược lại, KNN, K-Means, SVM, PCA, MLP dùng khoảng cách hoặc gradient nên cần chuẩn hóa.'
  },
  {
    id: 'C04',
    module: 'C',
    topic: 'Ensemble Learning',
    difficulty: 'Trung bình',
    question: 'Phát biểu nào mô tả ĐÚNG sự khác nhau giữa Random Forest (Bagging) và Gradient Boosting / XGBoost (Boosting)?',
    options: [
      'Random Forest chỉ áp dụng cho bài toán phân loại nhiều lớp; Boosting chỉ áp dụng cho bài toán hồi quy liên tục.',
      'Random Forest huấn luyện tuần tự từng cây để giảm Bias; Boosting huấn luyện song song các cây sâu để giảm Variance.',
      'XGBoost sử dụng cơ chế lấy mẫu lại dữ liệu nên không bao giờ gặp hiện tượng Overfitting dù tăng số cây rất lớn.',
      'Random Forest huấn luyện các cây song song độc lập để giảm Variance; Boosting huấn luyện tuần tự sửa sai để giảm Bias.'
    ],
    answer: 3,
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
      'ReLU + Hinge Loss',
      'Softmax + Categorical Cross-Entropy',
      'Tanh + Mean Absolute Error (MAE)'
    ],
    answer: 2,
    explanation: 'Bài toán phân loại đa lớp loại trừ lẫn nhau (multi-class) dùng Softmax ở đầu ra để chuyển logits thành phân phối xác suất có tổng bằng 1, kết hợp hàm mất mát Categorical Cross-Entropy.'
  },
  {
    id: 'C06',
    module: 'C',
    topic: 'Naive Bayes & KNN',
    difficulty: 'Trung bình',
    question: 'Chữ "Naive" (ngây thơ) trong thuật toán Naive Bayes xuất phát từ giả định nào?',
    options: [
      'Giả định mọi đặc trưng đầu vào đều tuân theo phân phối chuẩn đồng phương sai.',
      'Giả định các đặc trưng độc lập có điều kiện với nhau khi đã biết nhãn lớp.',
      'Giả định tập huấn luyện không tồn tại dữ liệu ngoại lai hay giá trị thiếu.',
      'Giả định tất cả các nhãn lớp đều có xác suất tiên nghiệm P(y) bằng nhau.'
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
      'Sparsity Trap — Dùng K-Means phân cụm toàn bộ sản phẩm rồi chọn ngẫu nhiên một sản phẩm trong mỗi cụm.',
      'Concept Drift — Huấn luyện lại ma trận lọc cộng tác theo từng giờ để cập nhật lịch sử người dùng cũ.',
      'Cold-start problem — Kết hợp gợi ý sản phẩm phổ biến, khảo sát sở thích khi đăng ký và Content-based.',
      'Overfitting — Giảm số chiều nhúng của người dùng và tăng hệ số phạt L2 trên ma trận tương tác.'
    ],
    answer: 2,
    explanation: 'Đây là bài toán khởi động lạnh (User Cold-start) kinh điển của Collaborative Filtering. Giải pháp sản phẩm thực tế là dùng mô hình lai (Hybrid): hiển thị nhóm sản phẩm thịnh hành/theo ngữ cảnh, hỏi sở thích lúc onboarding hoặc gợi ý theo nội dung.'
  },
  {
    id: 'C08',
    module: 'C',
    topic: 'Transformer & LLM',
    difficulty: 'Trung bình',
    question: 'Ưu điểm kiến trúc đột phá giúp Transformer vượt trội hơn RNN/LSTM truyền thống trong xử lý ngôn ngữ tự nhiên là gì?',
    options: [
      'Transformer giảm độ phức tạp tính toán theo độ dài chuỗi xuống O(L) nhờ bỏ tầng nhúng vị trí.',
      'Transformer giữ trạng thái ẩn kích thước cố định O(1) bất kể độ dài văn bản đầu vào tăng lên.',
      'Self-Attention cho phép xử lý song song toàn chuỗi và nắm bắt trực tiếp phụ thuộc xa giữa các từ.',
      'Transformer loại bỏ hoàn toàn hiện tượng ảo giác thông tin nhờ học đồng thời hai chiều câu.'
    ],
    answer: 2,
    explanation: 'RNN xử lý tuần tự từng từ nên khó song song hóa và dễ quên ngữ cảnh xa. Self-Attention tính tương tác trực tiếp giữa mọi cặp token trong chuỗi cùng lúc (nhược điểm là độ phức tạp tính toán bậc hai O(L²) theo độ dài chuỗi L).'
  },
  {
    id: 'C09',
    module: 'C',
    topic: 'Prompting vs RAG vs Fine-tuning',
    difficulty: 'Trung bình',
    question: 'Một doanh nghiệp muốn xây dựng trợ lý hỏi đáp cho nhân viên dựa trên 2.000 tài liệu quy định nội bộ, trong đó chính sách được cập nhật hàng tuần và yêu cầu phải trích dẫn đúng điều khoản gốc. Kiến trúc nào phù hợp nhất?',
    options: [
      'Dùng RAG: lập chỉ mục tài liệu, truy xuất đoạn liên quan đưa vào ngữ cảnh LLM kèm yêu cầu trích dẫn nguồn.',
      'Nén toàn bộ 2.000 tài liệu vào System Prompt cố định và bật Prompt Caching cho mọi lượt hỏi đáp.',
      'Fine-tuning lại mô hình nền mỗi tuần trên toàn bộ 2.000 tài liệu để nhúng quy định mới vào trọng số.',
      'Huấn luyện một mô hình ngôn ngữ nội bộ từ đầu (Pre-training) trên riêng kho văn bản quy định của công ty.'
    ],
    answer: 0,
    explanation: 'RAG là lựa chọn chuẩn xác nhất cho tri thức nội bộ biến động liên tục và cần trích dẫn nguồn để kiểm soát ảo giác. Fine-tuning tốn kém, khó cập nhật hàng tuần và không tự cung cấp trích dẫn chính xác; nhét cả 2.000 tài liệu vào prompt sẽ vượt context window, rất đắt và chậm.'
  },
  {
    id: 'C10',
    module: 'C',
    topic: 'LLM Parameters',
    difficulty: 'Cơ bản',
    question: 'Khi triển khai LLM làm tác vụ trích xuất thông tin hóa đơn sang định dạng JSON chính xác tuyệt đối, tham số `temperature` nên được thiết lập như thế nào?',
    options: [
      'Rất cao (1.2 đến 1.8) để mô hình thông minh và linh hoạt hơn.',
      'Đặt số âm để tắt cơ chế sinh văn bản.',
      'Luôn đặt bằng 1.0 vì temperature không ảnh hưởng đến độ chính xác JSON.',
      'Rất thấp (0.0 đến 0.2) để kết quả ổn định, ít ngẫu nhiên và bám sát dữ liệu gốc.'
    ],
    answer: 3,
    explanation: 'Temperature kiểm soát độ phẳng của phân phối xác suất khi chọn token tiếp theo. Temperature gần 0 ưu tiên token xác suất cao nhất (deterministic), phù hợp trích xuất dữ liệu/JSON; temperature cao tăng độ đa dạng cho viết sáng tạo.'
  },
  {
    id: 'C11',
    module: 'C',
    topic: 'Tư duy sản phẩm AI: Có cần AI không?',
    difficulty: 'Trung bình',
    question: 'Một cửa hàng nhỏ có 300 sản phẩm muốn làm tính năng cho phép khách lọc đúng sản phẩm theo "Khoảng giá", "Màu sắc" và "Còn hàng trong kho". Đề xuất sản phẩm nào sau đây hợp lý nhất?',
    options: [
      'Xây dựng cơ sở dữ liệu Vector Embedding cho toàn bộ 300 sản phẩm để tìm kiếm theo độ tương đồng.',
      'Dùng truy vấn lọc cơ sở dữ liệu (SQL/rule-based) vì quy tắc rõ ràng, chính xác 100%, nhanh và rẻ.',
      'Dùng LLM trích xuất ý định từ các nút bấm bộ lọc rồi sinh câu truy vấn động cho từng yêu cầu.',
      'Huấn luyện mô hình Deep Learning học hành vi nhấp chuột để tự dự đoán bộ lọc khách hàng mong muốn.'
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
      'Tối ưu đồng thời Accuracy tổng thể ở ngưỡng mặc định 0.5 để cân bằng tuyệt đối số ca khóa đúng và giữ lại.',
      'Ưu tiên Recall thật cao để quét sạch mọi tài khoản spam mới xuất hiện dù chấp nhận khóa nhầm một số tài khoản thật.',
      'Đặt ngưỡng xác suất thấp (0.2) nhằm chặn sớm spam từ phút đầu rồi cung cấp mẫu khiếu nại cho người bị khóa nhầm.',
      'Ưu tiên Precision rất cao cho luồng tự động khóa để tránh khóa oan người dùng thật, đẩy nhóm nghi ngờ sang người duyệt.'
    ],
    answer: 3,
    explanation: 'Khóa vĩnh viễn nhầm người dùng thật (False Positive) có chi phí trải nghiệm và uy tín rất lớn. Do đó luồng tự động hoàn toàn cần Precision cực cao, kết hợp phân tầng ngưỡng tin cậy + Human-in-the-loop để xử lý phần còn lại.'
  },
  {
    id: 'C13',
    module: 'C',
    topic: 'Tư duy sản phẩm AI: Business vs Model Metric',
    difficulty: 'Trung bình',
    question: 'Đội kỹ thuật đề xuất thay mô hình gợi ý cũ bằng mô hình Transformer nặng hơn: điểm đánh giá trên máy (offline NDCG) chỉ tăng nhẹ +1.4% (từ 0.71 lên 0.72), nhưng thời gian tải trang chậm vọt từ 0.12 giây lên 1.8 giây và tiền thuê GPU tăng gấp 8 lần. Theo tư duy sản phẩm, bạn nên quyết định thế nào?',
    options: [
      'Chạy bản nặng này cho toàn bộ người dùng nhưng tắt các khối giao diện phụ để bù lại thời gian tải 1.8 giây.',
      'Chưa triển khai bản nặng này; cần tối ưu độ trễ (caching/distillation) và A/B test chứng minh ROI online trước.',
      'Giữ nguyên bản Transformer nặng và tăng ngân sách GPU gấp 8 lần vì trải nghiệm gợi ý quan trọng hơn tốc độ.',
      'Triển khai ngay 100% vì tăng +1.4% NDCG offline sẽ tự động chuyển hóa thành mức tăng doanh thu tương ứng.'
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
      'Kiểm thử kỹ bằng backtesting trên dữ liệu lịch sử 2 năm trước rồi chuyển thẳng sang chạy tự động toàn hệ thống.',
      'Triển khai ngay cho 100% người dùng trong 48 giờ để thu đủ kích thước mẫu đánh giá thống kê nhanh nhất.',
      'Bật luân phiên mô hình mới theo từng khung giờ chẵn/lẻ trong ngày mà không cần tách nhóm người dùng đối chứng.',
      'Chạy Shadow Mode đối chiếu ngầm, rồi A/B test / Canary nhóm nhỏ (5–10%) có biên độ chặn giá trước khi mở rộng.'
    ],
    answer: 3,
    explanation: 'Shadow Mode giúp kiểm tra bug, độ trễ và phân phối dự đoán trên traffic thật mà không gây rủi ro kinh doanh; sau đó A/B test có kiểm soát (kèm guardrail chặn giá bất thường) mới chứng minh được tác động nhân quả lên doanh thu.'
  },
  {
    id: 'C15',
    module: 'C',
    topic: 'Tư duy sản phẩm AI: UX khi AI sai',
    difficulty: 'Cơ bản',
    question: 'Khi thiết kế trợ lý AI tóm tắt tài liệu pháp lý cho nhân viên công ty, yếu tố UX nào quan trọng nhất để giảm rủi ro khi AI bị ảo giác (hallucination)?',
    options: [
      'Chỉ hiển thị bản tóm tắt ngắn gọn nhất, bỏ các điều khoản ngoại lệ dài dòng để giao diện luôn tối giản.',
      'Tự động tăng temperature để mô hình viết lại câu chữ pháp lý mềm mại, tự nhiên và dứt khoát hơn.',
      'Gắn trích dẫn trực tiếp tới đoạn văn bản gốc (inline citations), nêu mức độ tin cậy và nhắc kiểm chứng.',
      'Ẩn hoàn toàn việc sử dụng AI phía sau để tránh định kiến và giúp nhân viên yên tâm áp dụng ngay kết quả.'
    ],
    answer: 2,
    explanation: 'Trích dẫn trực tiếp tới nguồn gốc giúp người dùng kiểm chứng trong vài giây, tăng độ tin cậy có kiểm soát (calibrated trust) và giảm thiểu thiệt hại khi mô hình tóm tắt sai.'
  },
  {
    id: 'C16',
    module: 'C',
    topic: 'Tư duy sản phẩm AI: Monitoring & Drift',
    difficulty: 'Trung bình',
    question: 'Một mô hình dự đoán nhu cầu hàng hóa hoạt động rất tốt suốt 6 tháng nhưng đột ngột sai số tăng vọt sau khi có đợt biến động thị trường lớn và xu hướng tiêu dùng thay đổi. Nguyên nhân chính và giải pháp bền vững là gì?',
    options: [
      'Data/Concept Drift — Cần theo dõi phân phối dữ liệu & sai số liên tục kèm quy trình huấn luyện lại với dữ liệu mới.',
      'Mô hình bị Overfitting muộn — Cần tăng thêm hệ số Regularization L2 và giữ nguyên tập dữ liệu cũ.',
      'Hiện tượng Data Leakage ngược — Cần xóa bớt các đặc trưng mùa vụ khỏi tập đầu vào hiện tại.',
      'Suy giảm độ chính xác dấu phẩy động — Cần chuyển toàn bộ trọng số mô hình từ FP16 sang FP64 trên server.'
    ],
    answer: 0,
    explanation: 'Thế giới thực luôn biến đổi làm dữ liệu đầu vào (Data Drift) hoặc quy luật hành vi (Concept Drift) lệch khỏi tập huấn luyện cũ. Sản phẩm AI phải có monitoring và chu kỳ retraining/đánh giá định kỳ.'
  },
  {
    id: 'C17',
    module: 'C',
    topic: 'Tư duy sản phẩm AI: Chọn North Star Metric',
    difficulty: 'Trung bình',
    question: 'Công ty xây Chatbot AI chăm sóc khách hàng để giảm tải cho tổng đài viên nhưng vẫn phải giữ khách hài lòng. Chỉ số mục tiêu chính (North Star Metric) nào dưới đây phản ánh đúng hiệu quả nhất?',
    options: [
      'Số lượng token trung bình mỗi câu trả lời và tốc độ phản hồi TTFT trên máy chủ LLM.',
      'Điểm BLEU và ROUGE đo độ trùng khớp câu trả lời trên bộ dữ liệu kiểm thử tĩnh ban đầu.',
      'Tổng số lượt tin nhắn khách hàng trao đổi với bot mỗi ngày để đo mức độ tương tác.',
      'Tỷ lệ phiên giải quyết trọn vẹn không cần chuyển nhân viên (Resolution Rate) đi kèm CSAT không giảm.'
    ],
    answer: 3,
    explanation: 'Nếu chỉ đếm tổng số tin nhắn, bot trả lời dở làm khách phải hỏi đi hỏi lại 10 lần lại được tính là "tốt" (metric bị bóp méo). Resolution Rate kết hợp ràng buộc CSAT mới đo đúng giá trị vừa giảm tải vừa giải quyết được việc cho khách.'
  },
  {
    id: 'C18',
    module: 'C',
    topic: 'Tư duy sản phẩm AI: Data Flywheel',
    difficulty: 'Cơ bản',
    question: 'Cơ chế "Vòng lặp tự cải thiện bằng dữ liệu" (Data Flywheel) trong sản phẩm AI nghĩa là gì?',
    options: [
      'Tự động sao lưu đồng bộ kho dữ liệu huấn luyện sang nhiều trung tâm dữ liệu để đảm bảo khả năng phục hồi.',
      'Tương tác và chỉnh sửa tự nhiên của người dùng liên tục tạo dữ liệu chất lượng cải thiện mô hình, thu hút thêm user.',
      'Huấn luyện lặp lại nhiều vòng trên cùng một tập dữ liệu cốt lõi bằng kỹ thuật tăng cường dữ liệu ngẫu nhiên.',
      'Định kỳ mua bổ sung tập dữ liệu gán nhãn từ nhà cung cấp bên thứ ba để mở rộng quy mô tập huấn luyện.'
    ],
    answer: 1,
    explanation: 'Data Flywheel là lợi thế cạnh tranh dài hạn của sản phẩm AI: sản phẩm tốt → nhiều user dùng → thu thập phản hồi/chỉnh sửa thật (implicit & explicit feedback) → model thông minh hơn → sản phẩm càng tốt hơn.'
  },

  // ==================== MODULE D: ĐẠO ĐỨC AI, BẢO MẬT & VẬN HÀNH ====================
  {
    id: 'D07',
    module: 'D',
    topic: 'Đạo đức AI: Thiên vị (Bias)',
    difficulty: 'Trung bình',
    question: 'Một doanh nghiệp huấn luyện hệ thống AI sàng lọc CV dựa trên dữ liệu nhân sự được tuyển trong 10 năm qua (trong đó 85% nhân sự kỹ thuật là nam). Đội ngũ đã xóa cột "Giới tính" khỏi tập dữ liệu huấn luyện. Nhận định nào đúng nhất?',
    options: [
      'Mô hình vẫn có thể học thiên vị qua biến đại diện (proxy); cần kiểm toán công bằng theo nhóm và giữ người duyệt.',
      'Nên giữ lại cột "Giới tính" trong tập huấn luyện vì mô hình sẽ phản ánh trung thực năng lực ứng viên lịch sử.',
      'Chỉ cần thay đổi thuật toán từ Random Forest sang Logistic Regression là loại bỏ được thiên vị lịch sử.',
      'Xóa cột "Giới tính" đã cắt đứt nguồn thiên vị trực tiếp nên mô hình đảm bảo công bằng giữa các nhóm.'
    ],
    answer: 0,
    explanation: 'Thiên vị lịch sử ẩn trong dữ liệu và các biến tương quan (proxy variables). Xóa thuộc tính nhạy cảm (fairness through unawareness) là chưa đủ; cần kiểm tra tỷ lệ chọn theo từng nhóm và kết hợp Human-in-the-loop.'
  },
  {
    id: 'D08',
    module: 'D',
    topic: 'Đạo đức AI: Bảo mật & PII',
    difficulty: 'Cơ bản',
    question: 'Trong quá trình thử nghiệm trợ lý tóm tắt hồ sơ khách hàng, một thành viên đề xuất tải trực tiếp file Excel chứa Họ tên, số CCCD, số điện thoại và lịch sử giao dịch thật của khách hàng lên một công cụ chat AI công cộng miễn phí để test cho nhanh. Bạn nên làm gì?',
    options: [
      'Yêu cầu xóa riêng cột Họ tên và Số điện thoại rồi cho phép tải phần CCCD và giao dịch lên để test.',
      'Đồng ý dùng thử trên mẫu nhỏ 50 khách hàng rồi xóa ngay lịch sử trò chuyện sau khi xong bài test.',
      'Cho phép tải lên tài khoản cá nhân có bật chế độ ẩn danh trình duyệt để không lưu thông tin lên máy chủ.',
      'Từ chối do vi phạm bảo mật PII; yêu cầu dùng dữ liệu giả/ẩn danh hóa và chỉ chạy trên hạ tầng được duyệt.'
    ],
    answer: 3,
    explanation: 'Công cụ AI công cộng miễn phí có thể lưu log hoặc dùng dữ liệu để huấn luyện lại mô hình. CCCD, SĐT, lịch sử giao dịch đều là PII nhạy cảm. Chỉ xóa tên vẫn có thể tái định danh. Phải ẩn danh hóa/dùng dữ liệu giả và tuân thủ chính sách bảo mật công ty.'
  },
  {
    id: 'D09',
    module: 'D',
    topic: 'Đạo đức AI: Giải thích được (Explainability)',
    difficulty: 'Trung bình',
    question: 'Hệ thống AI chấm điểm tín dụng của ngân hàng tự động từ chối hồ sơ vay của một khách hàng có thu nhập tốt, nhưng mô hình "hộp đen" không thể chỉ ra lý do từ chối. Rủi ro lớn nhất của hệ thống này là gì?',
    options: [
      'Thiếu khả năng giải thích (Explainability): không thể giải trình pháp lý với khách hàng và khó phát hiện thiên vị ngầm.',
      'Rủi ro lớn nhất là độ trễ dự đoán tăng cao hơn do mạng hộp đen cần nhiều vòng lặp suy luận hơn mô hình tuyến tính.',
      'Không có rủi ro đáng kể nếu mô hình đạt ROC-AUC cao hơn mô hình chấm điểm truyền thống trên tập kiểm thử.',
      'Rủi ro lớn nhất là bộ phận kinh doanh không thể điều chỉnh ngưỡng điểm tín dụng theo chính sách từng quý.'
    ],
    answer: 0,
    explanation: 'Trong các lĩnh vực rủi ro cao (tài chính/tín dụng, y tế, pháp lý), khả năng giải thích (ví dụ dùng mô hình minh bạch hoặc kỹ thuật SHAP/LIME) là yêu cầu cốt lõi về đạo đức, tuân thủ pháp lý và niềm tin khách hàng.'
  },
  {
    id: 'D10',
    module: 'D',
    topic: 'Đạo đức AI: Bản quyền & Pháp lý',
    difficulty: 'Trung bình',
    question: 'Một nhóm phát triển dự định cào (scrape) toàn bộ bài viết trả phí và sách có bản quyền từ các nhà xuất bản trên mạng để huấn luyện mô hình thương mại của công ty mà không xin phép. Quan điểm nào đúng về mặt đạo đức và pháp lý?',
    options: [
      'An toàn về pháp lý miễn là mô hình thương mại chỉ học trọng số thống kê và không lưu bản sao văn bản gốc.',
      'Hợp lệ vì nội dung có thể truy cập qua trình duyệt web đều thuộc phạm vi sử dụng hợp lý cho mục đích huấn luyện AI.',
      'Rủi ro lớn vi phạm bản quyền và điều khoản dịch vụ (ToS); cần dùng dữ liệu có giấy phép thương mại hoặc xin cấp phép.',
      'Hợp lệ nếu công ty chỉ sử dụng dữ liệu đó để fine-tune nội bộ và không công bố trọng số mô hình ra bên ngoài.'
    ],
    answer: 2,
    explanation: 'Dữ liệu sau tường phí (paywall) và nội dung có bản quyền không thể tùy tiện khai thác thương mại. Doanh nghiệp làm AI thực chiến phải quản trị nguồn gốc dữ liệu (data provenance) và giấy phép sử dụng ngay từ đầu.'
  },
  {
    id: 'D11',
    module: 'D',
    topic: 'Human-in-the-loop & Trách nhiệm',
    difficulty: 'Cơ bản',
    question: 'Khi một hệ thống AI hỗ trợ chẩn đoán hình ảnh y khoa đưa ra kết luận sai dẫn đến thiệt hại cho bệnh nhân, ai là bên chịu trách nhiệm pháp lý và đạo đức chính?',
    options: [
      'Tổ chức triển khai, đơn vị phát triển (nếu lỗi thiết kế) và quy trình/bác sĩ giám sát; AI chỉ là công cụ hỗ trợ.',
      'Bản thân hệ thống AI chịu trách nhiệm chính vì kết luận sai do thuật toán tự sinh ra ngoài dự đoán lập trình viên.',
      'Không bên nào chịu trách nhiệm pháp lý nếu hợp đồng đã nêu rõ mô hình AI hoạt động dựa trên xác suất.',
      'Chỉ riêng đội gán nhãn dữ liệu ban đầu chịu trách nhiệm vì mô hình học trực tiếp từ tập ảnh huấn luyện.'
    ],
    answer: 0,
    explanation: 'Nguyên tắc Trách nhiệm giải trình (Accountability): công cụ AI không thể tự chịu trách nhiệm pháp lý. Hệ thống y tế phải đặt AI ở vai trò hỗ trợ (copilot) dưới sự kiểm chứng và quyết định cuối cùng của chuyên gia y tế.'
  },
  {
    id: 'D12',
    module: 'D',
    topic: 'Tình huống hành vi (SJT): Deadline vs Chất lượng',
    difficulty: 'Trung bình',
    question: 'Còn 2 ngày nữa là đến buổi ra mắt tính năng Chatbot AI cho 50.000 khách hàng. Khi kiểm thử lần cuối, bạn phát hiện bot bị ảo giác thông tin sai về chính sách hoàn tiền trong khoảng 12% câu hỏi khó. Quản lý dự án đang rất áp lực cần giữ đúng lịch ra mắt. Bạn xử lý thế nào?',
    options: [
      'Vẫn cho ra mắt đúng lịch cho 100% khách hàng rồi ưu tiên sửa nóng prompt ngay trong tuần đầu vận hành.',
      'Tự ý tạm dừng phát hành và gửi thông báo hoãn ra mắt cho toàn bộ bộ phận liên quan trước khi trao đổi với quản lý.',
      'Loại các câu hỏi khó hiếm gặp ra khỏi bộ kiểm thử hiện tại để tập trung đánh giá hiệu năng trên 88% ca phổ thông.',
      'Báo cáo thẳng kèm số liệu 12% lỗi và đề xuất giải pháp giảm rủi ro (fallback nhóm câu hoàn tiền hoặc chạy thử 5%).'
    ],
    answer: 3,
    explanation: 'Ứng xử chuyên nghiệp trong dự án thực chiến: trung thực tuyệt đối với dữ liệu, KHÔNG che giấu rủi ro, đồng thời mang theo giải pháp thực tế (fallback an toàn/thu hẹp phạm vi MVP) thay vì chỉ báo tin xấu.'
  },
  {
    id: 'D13',
    module: 'D',
    topic: 'Tình huống hành vi (SJT): Giao tiếp Stakeholder',
    difficulty: 'Cơ bản',
    question: 'Giám đốc kinh doanh (không rành kỹ thuật) hỏi bạn: "Tại sao tuần này chúng ta không thể đẩy độ chính xác mô hình từ 88% lên 100% luôn?". Cách trả lời nào thể hiện tư duy làm việc chuyên nghiệp nhất?',
    options: [
      'Trình bày chi tiết định lý No Free Lunch, phương sai Bayes tối ưu và hàm mất mát Cross-Entropy để thuyết phục.',
      'Khẳng định ngắn gọn rằng không mô hình AI nào đạt 100% nên phòng kinh doanh buộc phải chấp nhận mức 88%.',
      'Giải thích dễ hiểu về sai số tự nhiên của dữ liệu, đề xuất luồng người duyệt cho 12% ca khó và nêu rõ giá trị kinh doanh ở mức 88%.',
      'Cam kết sẽ tăng độ phức tạp mô hình và bổ sung dữ liệu để kéo độ chính xác tiệm cận 100% trong tuần tới.'
    ],
    answer: 2,
    explanation: 'Kỹ sư AI thực chiến cần khả năng dịch bài toán kỹ thuật sang ngôn ngữ kinh doanh, quản lý kỳ vọng thực tế (không hứa hão 100%) và tập trung vào giải pháp tổng thể giúp tạo giá trị thật.'
  },
  {
    id: 'D15',
    module: 'D',
    topic: 'Tình huống hành vi (SJT): Phát hiện sai sót của bản thân',
    difficulty: 'Cơ bản',
    question: 'Sau khi báo cáo kết quả mô hình đạt F1 = 0.94 rất ấn tượng trong cuộc họp sáng, buổi chiều bạn kiểm tra lại code và phát hiện mình bị lỗi Data Leakage; sau khi sửa đúng, F1 thực tế chỉ còn 0.79. Bạn nên làm gì?',
    options: [
      'Tạm chưa đính chính ngay mà tăng ca tối ưu mô hình trong vài ngày tới nhằm kéo F1 thực tế tiệm cận mức 0.94.',
      'Thông báo ngay cho nhóm về lỗi Data Leakage, cập nhật trung thực F1 = 0.79 kèm nguyên nhân và kế hoạch cải thiện.',
      'Ghi chú lại trong báo cáo kỹ thuật nội bộ nhưng vẫn giữ con số 0.94 cho bản trình bày tiến độ tuần này.',
      'Báo với quản lý rằng bộ dữ liệu đầu vào bị sai định dạng nên cần lùi lịch đánh giá lại mà không nêu lỗi code.'
    ],
    answer: 1,
    explanation: 'Chính trực khoa học (scientific integrity) là yêu cầu tối thượng khi làm AI. Để một mô hình ảo điểm đi vào sản phẩm sẽ gây thiệt hại lớn về sau; nhận lỗi sớm và đưa kế hoạch sửa mới tạo dựng được uy tín kỹ thuật.'
  }
];
