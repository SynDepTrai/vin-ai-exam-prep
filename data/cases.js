window.EXAM_DATA = window.EXAM_DATA || {};

window.EXAM_DATA.CASES = [
  {
    id: 'CASE11',
    module: 'C',
    priority: true,
    tag: 'Tủ sát đề thật · Xử lý RAG bị trễ & sai thông tin',
    title: 'Xử lý hệ thống RAG bị phản hồi chậm (6–8 giây) và hay bịa sai thông tin (Hallucination)',
    timeLimitSec: 420,
    prompt: 'Hệ thống Trợ lý Hỏi-Đáp nội bộ dùng RAG của doanh nghiệp phục vụ 5.000 nhân viên đang bị phàn nàn 2 vấn đề lớn: (1) Thời gian phản hồi quá chậm (6–8 giây mới hiện xong câu trả lời), và (2) Thỉnh thoảng bot trích nhầm văn bản đã hết hiệu lực hoặc tự bịa thêm số liệu không có trong tài liệu (Hallucination). Hãy trình bày giải pháp kỹ thuật và tư duy sản phẩm để xử lý triệt để cả 2 vấn đề này.',
    guidedHints: [
      '1. Chẩn đoán tách khâu trước khi sửa (Đo riêng độ trễ Retrieval vs Generation; dùng khung RAG Triad tách lỗi tìm nhầm đoạn Context Relevance khỏi lỗi tự bịa Faithfulness)',
      '2. Tối ưu độ trễ Latency (Bật Streaming giảm TTFT < 1s; Semantic Cache + Prompt Caching; giảm top-k sau Reranker; Model Routing dùng model nhỏ cho câu dễ)',
      '3. Chữa sai thông tin & Ảo giác (Hybrid Search BM25 + Vector để không trượt mã số/từ khóa; Cross-Encoder Reranker; lọc metadata văn bản hết hạn; temperature 0–0.2 + ép System Prompt trích nguồn & nói "không có thông tin" nếu thiếu)',
      '4. Chỉ số đo lường (TTFT < 1s, P95 Latency < 3s, Recall@k, Hallucination/Faithfulness Rate, tỷ lệ phản hồi 👍/👎 và chi phí/truy vấn)',
      '5. Kiểm chứng & Triển khai an toàn (Đo định lượng bằng bộ Golden Dataset gồm cả câu hỏi cố tình không có đáp án để test chống bịa → A/B Testing 10% nhân viên → mở rộng)'
    ],
    rubric: [
      { id: 'r1', points: 2, label: 'Biết chẩn đoán tách khâu trước khi sửa: đo riêng độ trễ Retrieval vs LLM và tách lỗi tìm sai tài liệu (Context Relevance) khỏi lỗi LLM tự bịa (Faithfulness).' },
      { id: 'r2', points: 2, label: 'Đưa ra được ít nhất 3 giải pháp giảm trễ thực chiến: bật Streaming (giảm TTFT), Semantic/Prompt Caching, rút gọn ngữ cảnh (top-k) hoặc Model Routing sang model nhỏ/nhanh.' },
      { id: 'r3', points: 2, label: 'Đưa ra được giải pháp trúng gốc để giảm sai thông tin/ảo giác: Hybrid Search (BM25 + Vector) + Reranker, lọc metadata văn bản còn hiệu lực, hạ temperature (0–0.2) và ép trích dẫn nguồn + cơ chế từ chối khi thiếu dữ liệu.' },
      { id: 'r4', points: 2, label: 'Nêu đủ hệ thống Metrics đo hiệu quả: TTFT & P95 Latency, Recall@k, Faithfulness / Hallucination Rate và mức hài lòng người dùng (👍/👎).' },
      { id: 'r5', points: 2, label: 'Có bước kiểm thử bằng bộ Golden Evaluation Dataset (có cả câu hỏi bẫy không có trong tài liệu) và chạy A/B Testing nhóm nhỏ trước khi mở toàn công ty.' }
    ],
    modelAnswer: `1. Chẩn đoán gốc rễ (Đo tách khâu trước khi tối ưu):
• Đo log thời gian theo từng bước (Embedding → Tìm kiếm Vector → Rerank → Gọi LLM) để biết chính xác khâu nào đang chiếm phần lớn trong 6–8 giây.
• Kiểm tra theo bộ ba RAG Triad: phân tách rõ lỗi do tìm sai đoạn tài liệu (Context Relevance thấp) hay tìm đúng rồi nhưng mô hình vẫn tự bịa thêm (Faithfulness/Groundedness thấp).

2. Giải pháp xử lý độ trễ (Latency từ 6–8s xuống < 2–3s):
• Bật Streaming (SSE): hiển thị chữ ngay lập tức giúp giảm TTFT (Time-To-First-Token) xuống dưới 1 giây — cải thiện mạnh cảm nhận tốc độ của người dùng.
• Caching 2 tầng: bật Semantic Cache (trả ngay kết quả cho các câu hỏi FAQ đồng nghĩa) và Prompt Caching (tái sử dụng phần System Prompt cố định).
• Rút gọn ngữ cảnh & Model Routing: chỉ đưa top 3–5 đoạn tinh lọc nhất vào LLM (thay vì nhồi 15–20 đoạn dài vừa chậm vừa gây nhiễu); câu hỏi tra cứu đơn giản đẩy sang model nhỏ/nhanh, chỉ câu phân tích phức tạp mới gọi model lớn.

3. Giải pháp xử lý sai thông tin & Ảo giác (Hallucination):
• Nâng cấp tầng tìm kiếm (Retrieval): chuyển sang Hybrid Search (kết hợp BM25 bắt chính xác từ khóa/mã văn bản + Vector Search hiểu ngữ nghĩa) rồi xếp hạng lại bằng Cross-Encoder Reranker.
• Chuẩn hóa kho dữ liệu (Chunking & Metadata): cắt đoạn hợp lý có phần gối đầu (overlap) theo từng đề mục, gắn cứng metadata ngày hiệu lực/trạng thái để bộ lọc loại bỏ hoàn toàn văn bản hết hạn trước khi đưa vào LLM.
• Siết tầng sinh câu trả lời (Generation): hạ temperature về 0–0.2; ép System Prompt CHỈ trả lời dựa trên ngữ cảnh được cấp, BẮT BUỘC đính kèm tên tài liệu/mục trích dẫn và trả lời "Tôi chưa tìm thấy thông tin trong tài liệu hiện hành" khi không đủ căn cứ.

4. Chỉ số đánh giá (Metrics):
• Tốc độ: TTFT < 1 giây, P95 tổng thời gian < 3 giây.
• Độ chính xác RAG: Context Recall@5, Faithfulness / Hallucination Rate (< 2%), tỷ lệ trích dẫn đúng văn bản còn hiệu lực.
• Sản phẩm & Chi phí: Tỷ lệ đánh giá 👍 của nhân viên, chi phí token mỗi truy vấn.

5. Kiểm chứng & Triển khai:
• Xây bộ Golden Evaluation Dataset (50–100 câu hỏi thật gồm cả các câu cố tình hỏi ngoài tài liệu để kiểm tra khả năng từ chối bịa) và chấm tự động trước khi cập nhật.
• Chạy A/B Testing bản cải tiến trên 10% nhân viên trong 1–2 tuần, xác nhận cả Latency và tỷ lệ sai đều giảm rõ rệt rồi mới mở rộng toàn bộ 5.000 người.`
  },
  {
    id: 'CASE12',
    module: 'C',
    priority: true,
    tag: 'Tủ sát đề thật · Triển khai Model (Model Deployment)',
    title: 'Triển khai mô hình AI từ phòng thí nghiệm ra thực tế (Model Deployment & Production Serving)',
    timeLimitSec: 420,
    prompt: 'Nhóm của bạn vừa huấn luyện xong một mô hình AI đạt độ chính xác 94% trên máy thử nghiệm (Jupyter Notebook) và cần triển khai (deploy) lên hệ thống thực tế phục vụ hàng nghìn người dùng đồng thời. Hãy trình bày quy trình triển khai an toàn, cách tối ưu tốc độ/chi phí khi phục vụ và cách giám sát sau khi hệ thống chạy thật.',
    guidedHints: [
      '1. Đóng gói & Chống lệch môi trường (Docker, Model Registry quản lý phiên bản, dùng chung 1 pipeline tiền xử lý/Feature Store để tránh Training–Serving Skew, bật model.eval())',
      '2. Tối ưu Serving (Nén model Quantization FP16/INT8, Dynamic Batching, KV-Cache nếu là LLM, Auto-scaling theo lưu lượng)',
      '3. Lộ trình mở lưu lượng an toàn (TUYỆT ĐỐI không thay 100% ngay: Shadow Mode chạy ngầm → Canary Release / A-B Testing 5–10% → mở dần 100%)',
      '4. Giám sát sau triển khai (Hạ tầng: P95 Latency, tỷ lệ lỗi 5xx, GPU/RAM; Chất lượng AI: Data Drift, Concept Drift, kịch bản Retraining định kỳ)',
      '5. Dự phòng & An toàn vận hành (Rollback 1 chạm về bản cũ, Timeout + Retry Exponential Backoff, Circuit Breaker / Fallback luật cứng và Kill Switch)'
    ],
    rubric: [
      { id: 'r1', points: 2, label: 'Nêu rõ đóng gói tái lập môi trường (Docker, Model Registry) và đảm bảo pipeline tiền xử lý khi chạy thật giống hệt lúc train để tránh Training–Serving Skew.' },
      { id: 'r2', points: 2, label: 'Đề xuất các kỹ thuật tối ưu suy luận thực chiến: Quantization (FP16/INT8), Dynamic Batching, KV-Cache (với LLM) hoặc Auto-scaling.' },
      { id: 'r3', points: 2, label: 'Có lộ trình phát hành an toàn theo từng bước: Shadow Mode (chạy ngầm đối chiếu) → Canary Release / A-B Testing 5–10% → mở rộng 100%.' },
      { id: 'r4', points: 2, label: 'Thiết kế giám sát đủ 2 tầng: hạ tầng (Latency, Error rate, GPU/RAM) và chất lượng mô hình (Data Drift, Concept Drift, lịch Retraining).' },
      { id: 'r5', points: 2, label: 'Có phương án dự phòng khi model lỗi/quá tải: Rollback nhanh về bản cũ, Timeout/Retry, Fallback sang luồng an toàn và Kill Switch.' }
    ],
    modelAnswer: `1. Đóng gói & Tránh lệch giữa lúc học và lúc chạy (Training–Serving Skew):
• Đóng gói mã nguồn, trọng số mô hình và đúng phiên bản thư viện trong Docker container, lưu vết phiên bản rõ ràng bằng Model Registry (kèm mã commit và bộ dữ liệu đã train).
• Đưa toàn bộ bước tiền xử lý dữ liệu (chuẩn hóa, điền thiếu, trích xuất đặc trưng) vào chung một Pipeline / Feature Store dùng cho cả Training lẫn Serving để tránh Training–Serving Skew; đảm bảo mô hình chạy ở chế độ suy luận (model.eval(), tắt tính gradient).

2. Tối ưu tốc độ & chi phí phục vụ (Model Serving):
• Nén mô hình bằng Quantization (FP16/INT8/INT4) hoặc xuất sang runtime tối ưu (ONNX Runtime / TensorRT / vLLM) để giảm VRAM và tăng tốc 2–4 lần mà gần như không rớt độ chính xác.
• Bật Dynamic Batching (gom nhiều yêu cầu sát nhau chạy song song trên GPU), bật KV-Cache (nếu là LLM), thêm Caching cho đầu vào lặp lại và cấu hình Auto-scaling tự tăng/giảm số máy chủ theo giờ cao điểm.

3. Lộ trình triển khai an toàn (Progressive Rollout):
• Giai đoạn 1 — Shadow Mode: cho mô hình mới nhận bản sao lưu lượng thật và chạy ngầm 1–2 tuần để kiểm tra độ trễ, tải máy chủ và so sánh kết quả với hệ thống cũ mà chưa ảnh hưởng người dùng.
• Giai đoạn 2 — Canary / A-B Testing: chỉ mở cho 5–10% người dùng thật, theo dõi đồng thời cả Model Metric lẫn Business Metric; đạt chuẩn ổn định mới tăng dần 25% → 50% → 100%.

4. Giám sát vận hành & Chống suy giảm mô hình (Monitoring & Drift):
• Giám sát hạ tầng: P95/P99 Latency, Throughput (RPS), tỷ lệ lỗi 4xx/5xx, mức tiêu thụ GPU/CPU/RAM.
• Giám sát chất lượng AI: phát hiện sớm Data Drift (phân phối dữ liệu đầu vào thay đổi so với lúc train) và Concept Drift (quy luật thực tế thay đổi làm độ chính xác giảm) để kích hoạt quy trình thu thập nhãn mới và Retraining định kỳ.

5. Cơ chế dự phòng & Khôi phục sự cố (Resilience):
• Luôn giữ sẵn phiên bản ổn định trước đó để Rollback trong vài phút nếu bản mới có lỗi.
• Bọc lời gọi mô hình bằng Timeout, Retry có Exponential Backoff và Circuit Breaker: khi mô hình quá tải/sập, tự động chuyển sang luồng Fallback an toàn (luật cứng hoặc bản model nhẹ hơn) và có Kill Switch tắt khẩn cấp.`
  },
  {
    id: 'CASE13',
    module: 'C',
    priority: true,
    tag: 'Tủ sát đề thật · Chiến lược Fine-tune Model',
    title: 'Chiến lược Fine-tuning mô hình AI (Khi nào Fine-tune vs RAG, LoRA/QLoRA & chống Overfitting)',
    timeLimitSec: 420,
    prompt: 'Một doanh nghiệp muốn dùng LLM để trích xuất thông tin hợp đồng ra đúng định dạng JSON cố định và viết phản hồi đúng giọng văn thương hiệu, đồng thời dữ liệu bảng giá/chính sách lại thay đổi hàng tuần. Nhóm kỹ thuật đang tranh luận có nên Fine-tune toàn bộ mô hình hay không. Hãy nêu quyết định kiến trúc của bạn và quy trình Fine-tuning chuẩn để tránh lãng phí GPU và lỗi mô hình.',
    guidedHints: [
      '1. Quyết định Fine-tune vs RAG vs Prompting (KHÔNG Fine-tune cho bảng giá đổi hàng tuần → dùng RAG/API; chỉ Fine-tune cho định dạng JSON chặt, giọng văn thương hiệu hoặc thu nhỏ model tiết kiệm chi phí sau khi thử Prompting)',
      '2. Chuẩn bị dữ liệu Fine-tuning (Chất lượng quan trọng hơn số lượng: vài trăm–vài nghìn mẫu sạch do chuyên gia duyệt, lọc trùng, che PII, tách Train/Val/Test chống Data Leakage)',
      '3. Kỹ thuật tiết kiệm VRAM (Dùng PEFT: LoRA hoặc QLoRA 4-bit thay vì Full Fine-tuning toàn bộ trọng số + Gradient Accumulation)',
      '4. Phòng tránh 2 bệnh kinh điển khi Fine-tune (Overfitting → Learning Rate nhỏ + Early Stopping theo Val Loss; Catastrophic Forgetting quên kiến thức chung → dùng LoRA + trộn 10–20% dữ liệu tổng quát)',
      '5. Đánh giá trước khi dùng thật (So sánh trực tiếp với bản gốc + Few-shot Prompting trên tập Golden Test Set về độ đúng JSON, chất lượng nội dung, độ trễ và chi phí)'
    ],
    rubric: [
      { id: 'r1', points: 2, label: 'Tách bạch đúng bài toán: dùng RAG/API cho dữ liệu bảng giá đổi hàng tuần (không dùng Fine-tune để nhớ dữ liệu động); chỉ dùng Fine-tune cho định dạng JSON/văn phong chuyên biệt hoặc tối ưu model nhỏ.' },
      { id: 'r2', points: 2, label: 'Nhấn mạnh chất lượng dữ liệu Fine-tuning (làm sạch, lọc trùng, che PII, tách Train/Validation/Test chuẩn chống rò rỉ dữ liệu).' },
      { id: 'r3', points: 2, label: 'Chọn kỹ thuật hiệu quả tham số PEFT (LoRA hoặc QLoRA 4-bit) thay vì Full Fine-tuning để tiết kiệm GPU/VRAM và giữ an toàn trọng số gốc.' },
      { id: 'r4', points: 2, label: 'Nêu rõ cách chống Overfitting (Early Stopping, LR nhỏ/Warmup) và chống Catastrophic Forgetting (trộn lại một phần dữ liệu tổng quát khi train).' },
      { id: 'r5', points: 2, label: 'Có bước đánh giá định lượng trên bộ Golden Test Set so sánh với baseline Prompting trước khi quyết định đưa bản Fine-tune lên Production.' }
    ],
    modelAnswer: `1. Quyết định kiến trúc (Không Fine-tune mù quáng):
• Phần bảng giá/chính sách thay đổi hàng tuần: TUYỆT ĐỐI KHÔNG dùng Fine-tuning để nhồi kiến thức mới vì cập nhật chậm, tốn kém và vẫn có thể bịa số → dùng RAG hoặc gọi trực tiếp API cơ sở dữ liệu.
• Phần định dạng JSON nghiêm ngặt & văn phong thương hiệu: thử Prompt Engineering (Few-shot + Structured Output) làm mốc chuẩn (baseline) trước. Chỉ tiến hành Fine-tuning khi Prompting chưa đủ ổn định, prompt quá dài gây tốn token, hoặc muốn chưng cất sang mô hình nhỏ hơn (VD 7B–8B) chạy nhanh và rẻ hơn.

2. Chuẩn bị dữ liệu Fine-tuning (Chất lượng > Số lượng):
• Nguyên tắc Garbage In, Garbage Out: ưu tiên 500–2.000 cặp (Input, Output chuẩn) thật sạch, đa dạng ca khó, được chuyên gia kiểm duyệt thay vì gom hàng chục nghìn mẫu rác.
• Lọc bỏ mẫu trùng lặp, che toàn bộ thông tin cá nhân/mật (PII) và chia tách chặt chẽ tập Train / Validation / Test (theo từng hợp đồng/khách hàng) để tránh Data Leakage.

3. Lựa chọn kỹ thuật Fine-tune tiết kiệm tài nguyên:
• Thay vì Full Fine-tuning (cập nhật toàn bộ trọng số cực tốn VRAM và tốn dung lượng lưu trữ), sử dụng PEFT — cụ thể là LoRA (đóng băng trọng số gốc, chỉ học thêm cặp ma trận hạng thấp nhỏ gọn) hoặc QLoRA (nén mô hình gốc 4-bit kết hợp LoRA).
• Nếu GPU ít VRAM, dùng thêm Gradient Accumulation để giữ hiệu quả của batch size lớn mà không bị tràn bộ nhớ (OOM).

4. Kiểm soát Overfitting & Catastrophic Forgetting:
• Chống học vẹt (Overfitting): dùng Learning Rate nhỏ kèm Warmup, giới hạn số epoch (thường 2–4 epoch) và bật Early Stopping ngay khi Validation Loss ngừng giảm hoặc tăng lại.
• Chống quên kiến thức nền (Catastrophic Forgetting): giữ trọng số gốc đóng băng nhờ LoRA và trộn thêm khoảng 10–20% dữ liệu hội thoại/hướng dẫn tổng quát vào tập train để mô hình không bị "đơ" ngoài tác vụ trích xuất.

5. Đánh giá định lượng trước khi triển khai:
• So sánh trực tiếp mô hình sau Fine-tune với mô hình gốc + Prompting trên cùng tập Golden Test Set chưa từng thấy: đo tỷ lệ xuất JSON hợp lệ 100%, F1 theo từng trường thông tin, chấm điểm giọng văn, độ trễ và chi phí trên 1.000 yêu cầu.
• Chỉ đưa bản Fine-tune lên triển khai (Canary) khi thực sự thắng rõ rệt mốc baseline về độ chính xác hoặc chi phí vận hành.`
  },
  {
    id: 'CASE01',
    module: 'C',
    tag: 'Tư duy sản phẩm AI / RAG & CSKH',
    title: 'Xây dựng Chatbot AI hỗ trợ khách hàng cho sàn thương mại điện tử',
    timeLimitSec: 420,
    prompt: 'Một sàn thương mại điện tử tiếp nhận 40.000 yêu cầu CSKH mỗi ngày (phần lớn về tra cứu vận đơn, chính sách đổi trả, khuyến mãi và khiếu nại hoàn tiền). Ban lãnh đạo muốn dùng AI để giảm 40% tải cho tổng đài viên nhưng không được làm giảm điểm hài lòng khách hàng (CSAT). Hãy trình bày hướng tiếp cận sản phẩm AI của bạn.',
    guidedHints: [
      '1. Bài toán & Có cần AI không? (Chọn phạm vi MVP nào trước, việc nào dùng luồng cứng/API, việc nào giao cho người thật?)',
      '2. Cách tiếp cận AI & Dữ liệu (Tại sao dùng RAG + Function Calling thay vì Fine-tuning? Dữ liệu lấy từ đâu?)',
      '3. Thước đo thành công (Business Metric, Model Metric và Guardrail Metric cụ thể?)',
      '4. Xử lý khi AI sai & Đạo đức (Ngưỡng tin cậy, chuyển tiếp sang nhân viên, trích dẫn nguồn, bảo vệ PII?)',
      '5. Triển khai & Kiểm chứng (Agent Assist / Shadow mode → A/B testing → vòng lặp cải thiện?)'
    ],
    rubric: [
      { id: 'r1', points: 2, label: 'Khoanh vùng MVP hợp lý (nhóm câu hỏi phổ biến) và tách rõ phần không nên giao AI tự quyết (khiếu nại lớn/nhạy cảm).' },
      { id: 'r2', points: 2, label: 'Chọn đúng kiến trúc kỹ thuật: RAG cho tài liệu chính sách (dễ cập nhật, có trích dẫn) + Tool/API cho tra cứu đơn hàng thay vì Fine-tuning.' },
      { id: 'r3', points: 2, label: 'Nêu đủ 2 tầng metric + Guardrail (VD: Deflection Rate + CSAT; Hallucination/Faithfulness; Latency & Cost/hội thoại).' },
      { id: 'r4', points: 2, label: 'Có thiết kế UX khi AI sai (fallback chuyển nhân viên kèm tóm tắt hội thoại, trích dẫn nguồn) và bảo mật dữ liệu cá nhân (PII).' },
      { id: 'r5', points: 2, label: 'Có lộ trình triển khai an toàn: Agent Assist (Human-in-the-loop) / Shadow Mode → A/B testing nhóm nhỏ → Feedback loop.' }
    ],
    modelAnswer: `1. Bài toán & Phạm vi MVP:
• Phân tích log 40.000 yêu cầu/ngày để chọn nhóm câu hỏi lặp lại cao nhất (quy tắc 80/20: tra vận đơn, phí giao hàng, chính sách đổi trả).
• Không để AI tự xử lý các ca nhạy cảm/rủi ro cao (khiếu nại lừa đảo, hoàn tiền giá trị lớn) — định tuyến thẳng tới nhân viên.

2. Giải pháp AI & Dữ liệu:
• Hỏi đáp chính sách: dùng RAG kết nối kho tài liệu nội bộ để cập nhật chính sách tức thì và trích dẫn đúng điều khoản, tránh dùng Fine-tuning cho tri thức thay đổi liên tục.
• Tra cứu đơn hàng: dùng Function Calling gọi trực tiếp API hệ thống vận đơn để đảm bảo chính xác 100%, không để LLM tự đoán.

3. Hệ thống chỉ số (Metrics):
• Business Metric: Tỷ lệ giải quyết trọn vẹn không cần gặp nhân viên (Resolution/Deflection Rate), điểm CSAT (phải giữ nguyên hoặc tăng), thời gian xử lý trung bình.
• Model Metric: Tỷ lệ trả lời trung thực không ảo giác (Faithfulness/Hallucination rate), độ chính xác nhận diện ý định và truy xuất tài liệu (Recall@k).
• Guardrail Metric: Độ trễ phản hồi (< 2–3 giây), chi phí token mỗi phiên, tỷ lệ khách bực bội gõ "gặp nhân viên".

4. Xử lý khi AI sai & Bảo mật:
• Khi không tìm thấy ngữ cảnh đủ tin cậy trong kho tài liệu, bot thừa nhận chưa đủ thông tin và chuyển ngay sang nhân viên KÈM bản tóm tắt hội thoại (khách không phải kể lại).
• Ẩn/che thông tin định danh cá nhân (PII: SĐT, địa chỉ, số tài khoản) trước khi gửi tới mô hình bên ngoài; gắn nút 👍/👎 để thu thập dữ liệu cải thiện.

5. Triển khai & Kiểm chứng:
• Giai đoạn 1 (Agent Assist): AI chỉ gợi ý câu trả lời cho tổng đài viên duyệt (Human-in-the-loop) để kiểm chứng chất lượng và thu dữ liệu hiệu chỉnh.
• Giai đoạn 2: A/B Testing mở trực tiếp cho 5–10% khách hàng ở nhóm câu hỏi đơn giản, đạt ngưỡng CSAT và Deflection rồi mới mở rộng toàn sàn.`
  },
  {
    id: 'CASE02',
    module: 'C',
    tag: 'Tư duy sản phẩm AI / Đánh đổi rủi ro',
    title: 'Hệ thống AI phát hiện giao dịch thẻ tín dụng gian lận theo thời gian thực',
    timeLimitSec: 420,
    prompt: 'Một ngân hàng số xử lý 500.000 giao dịch/ngày, trong đó khoảng 0.2% là giao dịch gian lận. Ngân hàng muốn xây dựng hệ thống AI chặn giao dịch bất thường theo thời gian thực. Hãy thiết kế cách tiếp cận sản phẩm AI của bạn (chú ý bài toán dữ liệu lệch, đánh đổi Precision/Recall và trải nghiệm khách hàng).',
    guidedHints: [
      '1. Bài toán & Kết hợp Rule + AI (Tại sao vẫn giữ các luật cứng cơ bản song song với mô hình AI?)',
      '2. Framing & Dữ liệu lệch (Bài toán phân loại mất cân bằng 0.2%, dùng đặc trưng gì theo thời gian thực, tránh Data Leakage thế nào?)',
      '3. Metrics & Đánh đổi FP/FN (Tại sao không dùng Accuracy? Chọn Recall hay Precision? Guardrail độ trễ tính bằng mili-giây?)',
      '4. UX theo phân tầng ngưỡng tin cậy (Thay vì chỉ "Chặn / Cho qua", thiết kế 3 mức hành động ra sao để không làm khách thật bực bội?)',
      '5. Triển khai & Chống Concept Drift (Kẻ gian đổi thủ đoạn liên tục thì theo dõi và cập nhật model thế nào?)'
    ],
    rubric: [
      { id: 'r1', points: 2, label: 'Đề xuất kiến trúc lai (Rule cứng chặn nhanh các mẫu rõ ràng + ML phát hiện hành vi tinh vi) và làm rõ bài toán mất cân bằng lớp 0.2%.' },
      { id: 'r2', points: 2, label: 'Nêu rõ đặc trưng hành vi/thời gian thực (tần suất giao dịch, vị trí địa lý bất thường, giá trị lệch thói quen) và lưu ý chia dữ liệu theo thời gian (time-based split).' },
      { id: 'r3', points: 2, label: 'Loại bỏ Accuracy; chọn PR-AUC / Recall tại ngưỡng FPR cho phép, gắn với Business Metric (tổng tiền tổn thất ngăn chặn được vs tỷ lệ từ chối nhầm khách thật) và Latency rất thấp (< 100–200ms).' },
      { id: 'r4', points: 2, label: 'Thiết kế trải nghiệm 3 tầng ngưỡng tin cậy: rủi ro thấp → duyệt ngay; rủi ro trung bình → yêu cầu xác thực thêm (OTP/sinh trắc học); rủi ro cực cao → tạm chặn + gọi/nhắn xác nhận nhanh.' },
      { id: 'r5', points: 2, label: 'Có Shadow Mode trước khi bật chặn thật, ghi nhận nhãn trễ (chargeback) và lịch retraining đối phó Concept Drift.' }
    ],
    modelAnswer: `1. Bài toán & Vai trò của AI:
• Mục tiêu kép: giảm tổn thất tài chính do gian lận nhưng KHÔNG làm gián đoạn trải nghiệm thanh toán của 99.8% khách hàng hợp lệ.
• Kết hợp 2 lớp: hệ thống luật cứng (chặn thẻ báo mất, giao dịch từ danh sách đen trong vài mili-giây) + mô hình AI học mẫu hành vi phức tạp (XGBoost/LightGBM trên đặc trưng thời gian thực).

2. AI Framing & Dữ liệu:
• Bài toán phân loại nhị phân cực mất cân bằng (0.2% dương tính). Input gồm đặc trưng giao dịch hiện tại + tổng hợp hành vi gần nhất (số lần quẹt trong 10 phút, khoảng cách địa lý so với lần trước, tỷ lệ giá trị so với mức chi tiêu trung bình của chính chủ thẻ).
• Bắt buộc chia tập train/test theo mốc thời gian (time-based split), không chia ngẫu nhiên để tránh rò rỉ tương lai.

3. Hệ thống chỉ số (Metrics):
• Business Metric: Tổng giá trị tiền gian lận chặn được (Fraud Loss Prevented) so với tỷ lệ giao dịch khách thật bị từ chối nhầm (False Decline Rate).
• Model Metric: TUYỆT ĐỐI không dùng Accuracy (đoán tất cả là sạch đã đạt 99.8%). Dùng PR-AUC và Recall tại mức False Positive Rate cố định (VD: Recall @ 1% FPR).
• Guardrail Metric: Độ trễ suy luận P99 < 100–150ms (không được làm treo máy quẹt thẻ), thời gian hoạt động (uptime) > 99.99%.

4. Thiết kế UX theo 3 mức tin cậy (giảm tác hại sai số):
• Rủi ro thấp: cho qua mượt mà không ma sát.
• Rủi ro trung bình: kích hoạt xác thực bổ sung (Step-up Auth: OTP / FaceID trên app) — vừa ngăn kẻ gian vừa không khóa oan khách thật.
• Rủi ro cực cao: tạm khóa giao dịch và gửi thông báo xác nhận 1 chạm trên app hoặc nhân viên rủi ro liên hệ ngay (Human-in-the-loop).

5. Triển khai & Vận hành:
• Chạy Shadow Mode 2–4 tuần để so sánh với hệ thống cũ trước khi mở luồng chặn thật theo từng phân khúc nhỏ.
• Do thủ đoạn lừa đảo thay đổi nhanh (Concept Drift) và nhãn gian lận có độ trễ (khi khách khiếu nại/chargeback), cần cơ chế theo dõi phân phối điểm rủi ro hàng ngày và cập nhật mô hình định kỳ.`
  },
  {
    id: 'CASE03',
    module: 'C',
    tag: 'Tư duy sản phẩm AI / Bảo trì dự đoán',
    title: 'Tính năng AI cảnh báo bảo trì dự đoán (Predictive Maintenance) cho đội xe điện thông minh',
    timeLimitSec: 420,
    prompt: 'Một hãng xe điện (tương tự hệ sinh thái VinFast) thu thập dữ liệu cảm biến liên tục từ pin, động cơ và hệ thống sạc của hàng chục nghìn xe đang lưu hành. Hãng muốn xây dựng tính năng AI dự báo sớm nguy cơ lỗi pin/linh kiện trước khi xe gặp sự cố giữa đường để chủ động mời khách đặt lịch xưởng dịch vụ. Hãy đề xuất thiết kế sản phẩm AI này.',
    guidedHints: [
      '1. Bài toán & Người dùng (Ai hưởng lợi: chủ xe + xưởng dịch vụ? Khác gì lịch bảo dưỡng định kỳ cố định?)',
      '2. Framing & Dữ liệu cảm biến (Bài toán dự đoán hỏng hóc trong khung T ngày tới / phát hiện bất thường; xử lý dữ liệu chuỗi thời gian & nhãn lỗi hiếm)',
      '3. Metrics (Business: giảm ca cứu hộ khẩn cấp, tỷ lệ khách đặt lịch sửa; Model: Recall cao cho lỗi an toàn, Precision đủ tốt để không báo động giả gây hoang mang; Guardrail: tải băng thông/pin xe)',
      '4. UX & An toàn (Phân mức độ cảnh báo: nhẹ → gợi ý đặt lịch trên app; nghiêm trọng → cảnh báo trực tiếp kèm đội kỹ thuật liên hệ xác minh trước — tránh gây hoảng loạn khi đang lái xe)',
      '5. Triển khai (Chạy ngầm để kỹ sư xưởng dịch vụ đối chiếu trước khi bật thông báo trực tiếp tới chủ xe)'
    ],
    rubric: [
      { id: 'r1', points: 2, label: 'Làm rõ giá trị cho cả chủ xe (an toàn, không nằm đường) lẫn doanh nghiệp (giảm chi phí bảo hành/cứu hộ, tối ưu lịch xưởng dịch vụ).' },
      { id: 'r2', points: 2, label: 'Định nghĩa rõ bài toán AI (dự đoán xác suất lỗi trong cửa sổ thời gian tới hoặc phát hiện bất thường chuỗi thời gian từ dữ liệu cảm biến nhiệt độ, điện áp, chu kỳ sạc).' },
      { id: 'r3', points: 2, label: 'Phân biệt Business Metrics (giảm số ca cứu hộ giữa đường, tỷ lệ đặt lịch bảo dưỡng) và Model Metrics (cân bằng Recall cao cho lỗi an toàn & Precision tránh báo động giả gây mất niềm tin).' },
      { id: 'r4', points: 2, label: 'Thiết kế UX an toàn và quyền riêng tư: không làm phân tâm người đang lái xe, phân cấp mức độ cảnh báo, kỹ thuật viên kiểm tra log xác minh trước khi hẹn khách (HITL).' },
      { id: 'r5', points: 2, label: 'Lộ trình triển khai: chạy thử trên đội xe nội bộ / Shadow Mode cho trung tâm giám sát kỹ thuật trước khi bật cảnh báo tự động tới người dùng cuối.' }
    ],
    modelAnswer: `1. Bài toán & Giá trị cốt lõi:
• Bảo dưỡng định kỳ cố định theo số km không phát hiện kịp các lỗi bất thường do điều kiện vận hành/sạc khác nhau.
• Mục tiêu: phát hiện sớm dấu hiệu suy giảm pin/linh kiện (trước 7–14 ngày) để chủ động đặt lịch xưởng, giảm sự cố nằm đường (an toàn & trải nghiệm chủ xe) và giảm chi phí cứu hộ/bảo hành cho hãng.

2. AI Framing & Dữ liệu:
• Framing: Kết hợp phát hiện bất thường (Anomaly Detection) và phân loại dự báo xác suất xuất hiện lỗi trong cửa sổ T ngày tới trên dữ liệu chuỗi thời gian (nhiệt độ cell pin, chênh lệch điện áp, tốc độ tụt SoH, lịch sử sạc nhanh, nhật ký mã lỗi xưởng).
• Khó khăn dữ liệu: ca hỏng thật rất hiếm và nhiễu cảm biến → dùng dữ liệu lịch sử bảo hành của xưởng làm nhãn, chia train/test theo từng xe và theo thời gian để tránh rò rỉ dữ liệu.

3. Hệ thống chỉ số (Metrics):
• Business Metric: Tỷ lệ giảm các ca cứu hộ khẩn cấp ngoài đường, tỷ lệ chủ xe chấp nhận đặt lịch bảo dưỡng sớm, mức giảm chi phí bảo hành trung bình/xe.
• Model Metric: Ưu tiên Recall cao đối với các lỗi ảnh hưởng an toàn pin; đồng thời kiểm soát chặt Precision (tỷ lệ báo động giả thấp) vì gọi khách đi xưởng oan nhiều lần sẽ làm mất niềm tin nghiêm trọng.
• Guardrail Metric: Mức tiêu thụ năng lượng/băng thông truyền dữ liệu từ xe lên cloud, thời gian tải của trung tâm dịch vụ.

4. UX an toàn & Quyền riêng tư:
• Phân cấp cảnh báo: không hiện popup gây hoảng loạn khi xe đang chạy tốc độ cao (trừ lỗi an toàn khẩn cấp theo chuẩn cứng). Với dự báo sớm, hiển thị thông báo nhẹ trên app di động kèm nút đặt lịch xưởng 1 chạm.
• Human-in-the-loop: ở giai đoạn đầu, cảnh báo AI gửi về trung tâm kỹ thuật để kỹ sư đọc log xác minh trước khi chủ động gọi chăm sóc khách hàng.
• Minh bạch chính sách thu thập dữ liệu vận hành xe và tách biệt dữ liệu định danh cá nhân chủ xe khỏi dữ liệu kỹ thuật huấn luyện.

5. Triển khai & Kiểm chứng:
• Giai đoạn 1 (Shadow Mode): chạy mô hình ngầm trên dữ liệu đội xe hiện tại, đối chiếu dự báo của AI với thực tế xe vào xưởng sửa trong 1–2 tháng.
• Giai đoạn 2: thí điểm quy trình cảnh báo có kỹ sư duyệt trên một nhóm xe dịch vụ/đội xe nội bộ trước khi mở rộng cho toàn bộ khách hàng.`
  },
  {
    id: 'CASE04',
    module: 'D',
    tag: 'Đạo đức AI / Tuyển dụng công bằng',
    title: 'Hệ thống AI chấm điểm và sàng lọc hồ sơ ứng viên tự động',
    timeLimitSec: 420,
    prompt: 'Phòng Nhân sự một tập đoàn nhận 25.000 CV mỗi tháng nên muốn triển khai hệ thống AI tự động chấm điểm từ 0–100 và loại bỏ ngay các hồ sơ dưới 60 điểm. Là thành viên xây dựng sản phẩm này, hãy phân tích rủi ro đạo đức/pháp lý và đề xuất thiết kế lại giải pháp an toàn, hiệu quả.',
    guidedHints: [
      '1. Rủi ro cốt lõi (Tại sao KHÔNG nên để AI tự động loại hồ sơ hoàn toàn? Rủi ro Bias từ dữ liệu lịch sử và proxy variables?)',
      '2. Thiết kế lại vai trò AI (Chuyển từ "AI tự loại" sang "AI tóm tắt, đối chiếu kỹ năng và xếp hạng gợi ý" — Human-in-the-loop)',
      '3. Dữ liệu, Minh bạch & Bảo mật (Ẩn thông tin nhạy cảm, yêu cầu giải thích được lý do chấm điểm, bảo vệ dữ liệu cá nhân ứng viên)',
      '4. Metrics đánh giá cả hiệu quả lẫn công bằng (Tiết kiệm thời gian HR + chất lượng ứng viên vào vòng trong + Subgroup Fairness metrics)',
      '5. Triển khai & Kiểm định định kỳ (Kiểm thử A/B so với HR, kiểm toán bias theo nhóm giới tính/độ tuổi/trường học)'
    ],
    rubric: [
      { id: 'r1', points: 2, label: 'Chỉ rõ rủi ro lớn nhất của cơ chế tự động loại dưới 60 điểm: thiên vị lịch sử (bias), bỏ sót nhân tài trái ngành/CV trình bày lạ, và rủi ro pháp lý/uy tín thương hiệu tuyển dụng.' },
      { id: 'r2', points: 2, label: 'Đề xuất đổi thiết kế sản phẩm sang Human-in-the-loop: AI hỗ trợ trích xuất kỹ năng, tóm tắt mức độ khớp JD và gợi ý thứ tự ưu tiên; nhân sự HR vẫn là người quyết định cuối cùng.' },
      { id: 'r3', points: 2, label: 'Nêu biện pháp kỹ thuật giảm bias & bảo mật: không chỉ xóa giới tính/tuổi mà phải kiểm tra proxy variables, bắt buộc có giải thích (explainability theo từng tiêu chí JD), bảo mật PII của ứng viên.' },
      { id: 'r4', points: 2, label: 'Đủ 2 nhóm thước đo: hiệu quả tuyển dụng (thời gian sàng lọc, tỷ lệ qua vòng phỏng vấn) và chỉ số công bằng (Demographic Parity / Equal Opportunity giữa các nhóm ứng viên).' },
      { id: 'r5', points: 2, label: 'Có kế hoạch kiểm chứng: chạy song song với HR (Shadow Mode), lấy mẫu ngẫu nhiên cả nhóm điểm thấp để kiểm tra tỷ lệ bỏ sót nhân tài (False Negative).' }
    ],
    modelAnswer: `1. Đánh giá rủi ro của đề xuất ban đầu:
• Tuyển dụng là lĩnh vực rủi ro cao ảnh hưởng trực tiếp cơ hội nghề nghiệp con người. Việc để AI tự loại hồ sơ dưới 60 điểm dễ tái tạo thiên vị lịch sử (giới tính, độ tuổi, tên trường) ngay cả khi xóa các cột nhạy cảm (do proxy variables).
• Mô hình dễ bị qua mặt bằng nhồi từ khóa (keyword stuffing) hoặc bỏ sót ứng viên tiềm năng có cách trình bày CV khác chuẩn.

2. Thiết kế lại giải pháp theo hướng Human-in-the-loop:
• Chuyển vai trò AI từ "người gác cổng tự loại" sang "trợ lý sàng lọc" (Copilot): AI chuẩn hóa CV, đối chiếu minh bạch từng yêu cầu bắt buộc/ưu tiên của JD, tóm tắt điểm mạnh/khoảng trống và phân nhóm ưu tiên để HR xem trước.
• Chỉ áp dụng lọc tự động bằng quy tắc cứng hoàn toàn minh bạch nếu có điều kiện pháp lý bắt buộc (VD: bằng lái, chứng chỉ hành nghề).

3. Minh bạch, Giải thích & Bảo mật dữ liệu:
• Explainability: Thay vì 1 con số hộp đen "58 điểm", hiển thị rõ khớp/thiếu tiêu chí nào so với JD để HR đối chiếu trong 15 giây.
• Bảo vệ PII: mã hóa dữ liệu hồ sơ ứng viên, không dùng API AI công cộng có chính sách giữ lại dữ liệu để huấn luyện, và thông báo minh bạch với ứng viên về việc có công cụ hỗ trợ sàng lọc.

4. Thước đo thành công & Công bằng:
• Business Metric: Thời gian trung bình HR sàng lọc 1 vị trí, tỷ lệ ứng viên do AI đề xuất vượt qua vòng phỏng vấn chuyên môn.
• Fairness & Model Metric: Kiểm tra chênh lệch tỷ lệ được chọn giữa các nhóm nhân khẩu học (Equal Opportunity / Disparate Impact), tỷ lệ bỏ sót hồ sơ tốt (False Negative).

5. Triển khai & Kiểm toán định kỳ:
• Chạy Shadow Mode so sánh xếp hạng của AI với quyết định độc lập của HR giàu kinh nghiệm.
• Định kỳ lấy mẫu ngẫu nhiên một tỷ lệ hồ sơ thuộc nhóm điểm thấp cho HR chấm mù để phát hiện sớm thiên vị hoặc lỗi bỏ sót nhân tài.`
  },
  {
    id: 'CASE05',
    module: 'C',
    tag: 'Tư duy sản phẩm AI / Hệ thống gợi ý',
    title: 'Cá nhân hóa trang chủ cho ứng dụng học tập trực tuyến mới ra mắt',
    timeLimitSec: 420,
    prompt: 'Một nền tảng học trực tuyến mới ra mắt với 1.200 khóa học và 15.000 người dùng đăng ký trong tháng đầu. Tỷ lệ người dùng mở app nhưng thoát ra trong 2 phút đầu mà không học bài nào đang là 65%. Hãy đề xuất hướng xây dựng hệ thống gợi ý khóa học bằng AI (lưu ý bài toán Cold-start).',
    guidedHints: [
      '1. Chẩn đoán bài toán & MVP (Tại sao không dựng ngay Deep Learning phức tạp khi dữ liệu tháng đầu còn rất thưa?)',
      '2. Xử lý Cold-start & Framing (Onboarding hỏi mục tiêu/trình độ + Content-based từ metadata khóa học → chuyển dần sang Hybrid/Collaborative khi đủ dữ liệu)',
      '3. Metrics (Business: tỷ lệ bắt đầu bài học đầu tiên, tỷ lệ hoàn thành khóa / Retention 7 ngày; tránh bẫy tối ưu mỗi Clickbait CTR; Guardrail: đa dạng gợi ý, độ trễ)',
      '4. UX & Vòng lặp phản hồi (Giải thích "Gợi ý vì bạn muốn học Python", nút "Không quan tâm" để thu tín hiệu phản hồi)',
      '5. Kiểm chứng (A/B test giữa trang chủ cố định theo độ phổ biến vs trang chủ cá nhân hóa)'
    ],
    rubric: [
      { id: 'r1', points: 2, label: 'Nhận diện đúng tình trạng dữ liệu thưa (Cold-start nặng ở tháng đầu) nên bắt đầu bằng giải pháp gọn nhẹ thay vì mô hình nặng.' },
      { id: 'r2', points: 2, label: 'Thiết kế luồng thu tín hiệu ban đầu (onboarding 2–3 câu hỏi mục tiêu/trình độ) kết hợp Content-based Filtering (embedding mô tả khóa học) + Popularity, sau đó nâng cấp sang Hybrid khi đủ tương tác.' },
      { id: 'r3', points: 2, label: 'Chọn Business Metric sát mục tiêu (Activation Rate: tỷ lệ hoàn thành bài học đầu tiên, Retention D7) thay vì chỉ nhìn CTR click vào rồi thoát ngay.' },
      { id: 'r4', points: 2, label: 'Thiết kế UX tăng tin cậy và thu dữ liệu (hiển thị lý do gợi ý, nút ẩn/không phù hợp, cân bằng giữa gợi ý trúng ý và khám phá mới — exploration).' },
      { id: 'r5', points: 2, label: 'Đề xuất A/B Testing so sánh với baseline trang chủ phổ biến trước khi nhân rộng.' }
    ],
    modelAnswer: `1. Chẩn đoán bài toán & Hướng tiếp cận MVP:
• Tỷ lệ thoát 65% trong 2 phút đầu cho thấy người dùng bị "ngợp lựa chọn" trước 1.200 khóa học và chưa thấy khóa phù hợp ngay.
• Vì mới hoạt động 1 tháng (15.000 user, tương tác còn rất thưa), KHÔNG nên xây ngay mô hình Collaborative Filtering/Deep Learning nặng vì sẽ dính nặng bài toán Cold-start.

2. AI Framing & Giải quyết Cold-start:
• Giai đoạn 1 (Baseline + Content-based): Thêm 2–3 câu hỏi onboarding cực nhanh khi đăng ký (Mục tiêu nghề nghiệp, trình độ hiện tại, quỹ thời gian/ngày). Biểu diễn khóa học bằng văn bản embedding (tiêu đề, đề cương, độ khó) để ghép khớp ngữ nghĩa với hồ sơ người học + nhóm khóa thịnh hành có tỷ lệ hoàn thành cao.
• Giai đoạn 2 (Hybrid): Khi tích lũy đủ dữ liệu hành vi (xem bài, hoàn thành bài tập, lưu khóa), kết hợp thêm Collaborative Filtering để học hành vi cộng đồng.

3. Hệ thống chỉ số (Metrics):
• Business Metric (North Star): Tỷ lệ người dùng bắt đầu và hoàn thành ít nhất 1 bài học trong phiên đầu (Activation Rate), tỷ lệ quay lại sau 7 ngày (D7 Retention), giảm tỷ lệ thoát trong 2 phút đầu từ 65%.
• Tránh bẫy chỉ tối ưu CTR (dễ đẩy các khóa tiêu đề giật gân nhưng nội dung kém làm học viên bỏ giữa chừng).
• Model & Guardrail Metric: NDCG@10 / Recall@10, độ đa dạng danh mục gợi ý, độ trễ tải trang chủ < 200ms.

4. UX & Vòng lặp dữ liệu (Data Flywheel):
• Hiển thị lý do gợi ý ngắn gọn ("Phù hợp mục tiêu Python cho người mới") và nút "Chưa phù hợp với tôi" để liên tục hiệu chỉnh hồ sơ.
• Chèn 10–15% nội dung khám phá (Exploration) tránh bẫy bong bóng lọc (filter bubble).

5. Kiểm chứng:
• Chạy A/B Testing 2 tuần: Nhóm A dùng trang chủ mặc định (khóa phổ biến nhất), Nhóm B dùng luồng onboarding + gợi ý Content-based, đo chênh lệch Activation Rate và D7 Retention với kiểm định ý nghĩa thống kê.`
  },
  {
    id: 'CASE06',
    module: 'D',
    tag: 'Hành vi & Sản phẩm / Bẫy chất lượng',
    title: 'Xử lý xung đột khi mô hình AI đạt điểm cao trên giấy nhưng tụt hiệu quả ngoài thực tế',
    timeLimitSec: 420,
    prompt: 'Đội ngũ của bạn vừa bàn giao một mô hình AI phân loại bình luận tiêu cực trên mạng xã hội với điểm kiểm thử offline F1 = 0.91. Tuy nhiên sau 2 tuần đưa vào vận hành, đội Vận hành phàn nàn công cụ gắn sai rất nhiều bình luận châm biếm và tiếng lóng Gen Z, khiến họ mất thêm thời gian rà lại. Bạn sẽ điều tra nguyên nhân và xử lý tình huống này với cả đội kỹ thuật lẫn đội Vận hành thế nào?',
    guidedHints: [
      '1. Thái độ & Giao tiếp với đội Vận hành (Lắng nghe, thừa nhận khoảng cách giữa offline và thực tế, không đổ lỗi hay lấy F1 = 0.91 ra cãi)',
      '2. Chẩn đoán kỹ thuật (Phân tích lỗi thực tế Error Analysis: Data Drift / thiếu mẫu tiếng lóng & châm biếm trong tập train, hay bị Data Leakage?)',
      '3. Giải pháp nhanh ngắn hạn (Giảm gánh nặng ngay cho đội Vận hành: điều chỉnh ngưỡng tin cậy, gắn nhãn "cần kiểm tra" cho ca mơ hồ thay vì khẳng định sai)',
      '4. Giải pháp dài hạn (Thiết lập quy trình Active Learning / Feedback loop: mỗi lần đội Vận hành sửa nhãn → tự động đưa vào tập tái huấn luyện định kỳ)',
      '5. Cập nhật bộ đánh giá (Xây tập kiểm thử "golden test set" cập nhật từ dữ liệu thực tế gần nhất gồm cả slice tiếng lóng/châm biếm)'
    ],
    rubric: [
      { id: 'r1', points: 2, label: 'Thể hiện ứng xử chuyên nghiệp: tiếp nhận thẳng thắn, không dùng điểm offline 0.91 để phủ nhận trải nghiệm của người dùng nội bộ.' },
      { id: 'r2', points: 2, label: 'Tiến hành Error Analysis có hệ thống trên mẫu sai thực tế để xác định gốc rễ (lệch phân phối dữ liệu train vs production, thiếu mẫu châm biếm/tiếng lóng, hoặc rò rỉ dữ liệu).' },
      { id: 'r3', points: 2, label: 'Có biện pháp giảm đau nhanh (quick win) cho đội Vận hành như phân ngưỡng độ tin cậy hoặc ưu tiên hiển thị ca rủi ro cao trước.' },
      { id: 'r4', points: 2, label: 'Xây dựng vòng lặp dữ liệu (Active Learning / nút sửa nhãn 1 chạm) để chính công việc rà soát của đội Vận hành làm giàu dữ liệu huấn luyện.' },
      { id: 'r5', points: 2, label: 'Cập nhật lại bộ test chuẩn (slice-based evaluation cho nhóm tiếng lóng/châm biếm) và chốt lịch retraining + theo dõi chỉ số thực tế.' }
    ],
    modelAnswer: `1. Tiếp nhận & Giao tiếp với đội Vận hành:
• Lắng nghe và công nhận ngay vấn đề: điểm offline F1 = 0.91 chỉ phản ánh hiệu năng trên dữ liệu quá khứ, không có giá trị nếu công cụ đang làm tăng gánh nặng cho người dùng thật.
• Ngồi trực tiếp cùng đội Vận hành lấy 100–200 mẫu bình luận bị phân loại sai tiêu biểu nhất để thống nhất định nghĩa nhãn (đặc biệt với câu châm biếm/tiếng lóng).

2. Chẩn đoán nguyên nhân gốc rễ (Error Analysis):
• Kiểm tra xem có phải Distribution Shift / Data Drift (tập train cũ chủ yếu là câu viết chuẩn, thiếu ngôn ngữ mạng/meme/châm biếm mới xuất hiện) hoặc lỗi tiền xử lý (bỏ dấu, cắt emoji làm mất sắc thái cảm xúc).
• Rà soát lại pipeline cũ xem điểm 0.91 có bị thổi phồng do trùng lặp văn bản giữa train/test (Data Leakage) hay không.

3. Giải pháp khắc phục ngắn hạn (giảm tải ngay):
• Điều chỉnh ngưỡng tin cậy: tách thành 3 nhóm (Tiêu cực chắc chắn / Tích cực chắc chắn / Mơ hồ cần duyệt) để đội Vận hành chỉ phải tập trung kiểm tra phần mơ hồ thay vì rà toàn bộ.
• Nếu đang dùng mô hình cổ điển (BoW/TF-IDF) yếu về ngữ cảnh châm biếm, cân nhắc chuyển sang mô hình ngôn ngữ hiểu ngữ cảnh tiếng Việt (như PhoBERT/XLM-R hoặc LLM nhỏ có few-shot ví dụ tiếng lóng).

4. Xây vòng lặp cải thiện bền vững (Human-in-the-loop & Active Learning):
• Thêm nút sửa nhãn 1 chạm trực tiếp trên giao diện công cụ của đội Vận hành. Các ca bị sửa sai (đặc biệt ca mô hình tự tin cao nhưng đoán sai) tự động gom về kho dữ liệu huấn luyện định kỳ.

5. Nâng cấp tiêu chuẩn kiểm thử (Evaluation):
• Bổ sung bộ "Golden Test Set" trích từ dữ liệu mạng xã hội gần nhất, tách đánh giá theo từng lát cắt (slice metric riêng cho tiếng lóng và câu châm biếm) và đặt chỉ số đo lường thực tế là "thời gian xử lý của đội Vận hành" + "tỷ lệ nhãn bị sửa lại hàng tuần".`
  },
  {
    id: 'CASE07',
    module: 'C',
    tag: 'Đề sát Vin / Camera AI an ninh đô thị (VinSOC)',
    title: 'Thiết kế hệ thống Camera AI phát hiện sự cố an ninh thời gian thực tại khu đô thị thông minh',
    timeLimitSec: 420,
    prompt: 'Một khu đô thị thông minh (tương tự hệ sinh thái Vinhomes / VinSOC) vận hành 2.000 camera an ninh và muốn tích hợp AI phát hiện sớm các tình huống bất thường (đột nhập khu vực cấm, người té ngã, khói/cháy sớm) để cảnh báo trung tâm điều hành trong dưới 3 giây. Hãy đề xuất thiết kế giải pháp sản phẩm AI, phân tích đánh đổi Edge vs Cloud, độ chính xác vs cảnh báo giả và quyền riêng tư cư dân.',
    guidedHints: [
      '1. Bài toán & Phạm vi MVP (Chọn 1–2 sự cố giá trị cao nhất trước: xâm nhập vùng cấm ban đêm, phát hiện khói/lửa — tránh làm dàn trải 20 hành vi cùng lúc)',
      '2. Kiến trúc AI & Đánh đổi Edge vs Cloud (Tại sao không truyền toàn bộ 2.000 luồng video Full-HD liên tục lên Cloud? Dùng mô hình nhẹ/quantized chạy tại Edge lọc khung hình nghi ngờ rồi mới đẩy sự kiện lên trung tâm)',
      '3. Metrics & Đánh đổi (Business: thời gian phản ứng trung bình của bảo vệ, giảm bỏ sót sự cố; Model: Recall cao cho cháy/té ngã nhưng kiểm soát chặt số báo động giả/ca trực để tránh "mỏi cảnh báo" — Alert Fatigue; Guardrail: độ trễ < 3 giây, băng thông mạng)',
      '4. Human-in-the-loop & Quyền riêng tư cư dân (Cảnh báo AI gửi clip ngắn 10 giây cho trực ban xác nhận thay vì tự động hú còi; làm mờ khuôn mặt/biển số khi lưu huấn luyện, tuân thủ chính sách lưu trữ ngắn hạn)',
      '5. Triển khai & Kiểm chứng (Thí điểm trên 20–30 camera ở 1 phân khu trước, kiểm thử đủ điều kiện ánh sáng ngày/đêm/mưa rồi mới nhân rộng 2.000 camera)'
    ],
    rubric: [
      { id: 'r1', points: 2, label: 'Khoanh vùng MVP hợp lý (ưu tiên sự cố rõ ràng, tác động an toàn lớn như xâm nhập vùng cấm/khói lửa) và hiểu bài toán vận hành của trung tâm điều hành.' },
      { id: 'r2', points: 2, label: 'Phân tích sắc nét đánh đổi Edge AI vs Cloud (băng thông/chi phí truyền 2.000 luồng video vs năng lực phần cứng tại chỗ; đề xuất kiến trúc lai: model lượng tử hóa/nhẹ tại Edge + model mạnh xác minh sự kiện tại Server).' },
      { id: 'r3', points: 2, label: 'Đặt đúng hệ chỉ số: Business (thời gian phản ứng sự cố), Model (cân bằng Recall cao cho an toàn với tỷ lệ cảnh báo giả thấp chống Alert Fatigue) và Guardrail (độ trễ < 3s, chi phí GPU/băng thông).' },
      { id: 'r4', points: 2, label: 'Thiết kế Human-in-the-loop (trực ban xác minh clip ngắn kèm hộp khung đối tượng) và bảo vệ quyền riêng tư cư dân (minh bạch thông báo, giới hạn lưu trữ, ẩn danh hóa dữ liệu huấn luyện).' },
      { id: 'r5', points: 2, label: 'Có lộ trình triển khai an toàn: thí điểm nhóm nhỏ camera đa dạng điều kiện thời tiết/ánh sáng (ngày, đêm, mưa) trước khi mở rộng toàn khu đô thị.' }
    ],
    modelAnswer: `1. Bài toán & Phạm vi MVP:
• Bài toán thật: 1 nhân viên trực ban không thể nhìn hiệu quả hàng trăm màn hình cùng lúc, dẫn đến bỏ sót sự cố hoặc phản ứng chậm.
• MVP ưu tiên 2 bài toán rõ ràng, rủi ro cao nhất trước: (a) Xâm nhập khu vực cấm ngoài giờ và (b) Phát hiện sớm khói/lửa. Không cố triển khai đồng loạt quá nhiều hành vi phức tạp ngay giai đoạn đầu.

2. Kiến trúc AI & Đánh đổi Edge vs Cloud:
• Nếu đẩy toàn bộ 2.000 luồng video liên tục lên Cloud sẽ tốn cực lớn băng thông, chi phí lưu trữ và dễ vượt độ trễ 3 giây.
• Đề xuất kiến trúc lai 2 tầng:
  - Tầng Edge (hộp AI tại phân khu): chạy mô hình phát hiện đối tượng nhẹ đã tối ưu Quantization (INT8/TensorRT) để lọc thời gian thực các khung hình nghi ngờ.
  - Tầng Server trung tâm: chỉ nhận các đoạn clip nghi ngờ để chạy mô hình chính xác hơn xác minh lại trước khi báo động (giảm 95%+ băng thông và chi phí GPU).

3. Hệ thống chỉ số (Metrics):
• Business Metric: Thời gian trung bình từ lúc xảy ra sự cố đến khi bảo vệ tiếp cận (Mean Time to Respond), tỷ lệ sự cố thực tế được phát hiện sớm.
• Model Metric: Recall rất cao đối với khói/lửa và té ngã (bỏ sót rất nguy hiểm), đồng thời khống chế chặt số cảnh báo giả mỗi ca trực (False Alarms / shift) để tránh nhân viên bị "nhờn cảnh báo" (Alert Fatigue).
• Guardrail Metric: Độ trễ từ sự kiện đến màn hình trực ban < 3 giây, chi phí hạ tầng/camera, tỷ lệ hoạt động ổn định 24/7.

4. Human-in-the-loop & Quyền riêng tư:
• AI không tự kích hoạt còi báo động toàn tòa nhà khi chưa có xác minh (tránh hoảng loạn do báo giả); giao diện trực ban bật ngay đoạn clip 10 giây khoanh vùng vị trí bất thường để nhân viên xác nhận 1 chạm.
• Bảo vệ quyền riêng tư cư dân: gắn biển thông báo khu vực có camera giám sát, mã hóa đường truyền, tự động xóa video thường theo chu kỳ quy định và che mờ khuôn mặt/biển số khi dùng dữ liệu để tái huấn luyện.

5. Triển khai & Kiểm chứng:
• Chạy thí điểm (Pilot) trên 30–50 camera đại diện đủ điều kiện khó (ban đêm thiếu sáng, mưa, ngược sáng, bóng cây rung dễ gây báo giả).
• Thu thập phản hồi "Báo đúng / Báo giả" từ chính nút bấm của trực ban để liên tục huấn luyện lại mô hình trước khi nhân rộng toàn bộ 2.000 camera.`
  },
  {
    id: 'CASE08',
    module: 'D',
    tag: 'Đề mẫu Vin / Đạo đức AI & Khắc phục Bias tín dụng',
    title: 'Xử lý hệ thống AI phê duyệt vay vốn bị thiên vị (Bias) theo khu vực địa lý',
    timeLimitSec: 420,
    prompt: 'Một ngân hàng phát hiện hệ thống AI chấm điểm và duyệt hồ sơ vay tiêu dùng đang từ chối tự động với tỷ lệ cao bất thường đối với khách hàng đến từ một số khu vực địa lý nhất định, dù lịch sử thu nhập và khả năng trả nợ của họ tương đương nhóm khác. Nguyên nhân ban đầu đến từ dữ liệu lịch sử cũ mang định kiến. Với vai trò thành viên nhóm sản phẩm AI, bạn sẽ đề xuất kế hoạch khắc phục toàn diện như thế nào?',
    guidedHints: [
      '1. Hành động khẩn cấp ngăn thiệt hại (Tạm dừng tự động từ chối ở nhóm bị ảnh hưởng, chuyển sang nhân viên thẩm định duyệt thủ công — Human-in-the-loop)',
      '2. Kiểm toán dữ liệu & Proxy Variables (Kiểm tra không chỉ cột "Địa chỉ/Mã vùng" mà cả các biến đại diện tương quan gián tiếp như chi nhánh ngân hàng, trường học, loại thiết bị)',
      '3. Cải thiện mô hình & Explainability (Tái cân bằng/thu thập lại dữ liệu đại diện, dùng kỹ thuật giải thích SHAP/LIME để mỗi quyết định từ chối đều có lý do tài chính minh bạch, hợp pháp)',
      '4. Bộ chỉ số công bằng & Kinh doanh (Theo dõi song song tỷ lệ nợ xấu thực tế NPL/ROI và các thước đo công bằng như Equal Opportunity / Disparate Impact giữa các vùng)',
      '5. Cơ chế giám sát dài hạn & Quyền khiếu nại (Thiết lập Fairness Monitoring định kỳ, quy trình cho khách hàng yêu cầu con người thẩm định lại khi bị từ chối)'
    ],
    rubric: [
      { id: 'r1', points: 2, label: 'Đề xuất biện pháp ngăn chặn tức thời: tạm tắt cơ chế tự động từ chối, chuyển ca biên sang thẩm định viên (Human-in-the-loop) và minh bạch báo cáo quản lý rủi ro.' },
      { id: 'r2', points: 2, label: 'Chỉ rõ việc xóa mỗi cột "Địa chỉ/Khu vực" là CHƯA ĐỦ vì tồn tại biến đại diện (proxy variables); cần kiểm toán dữ liệu gốc và mẫu lịch sử bị thiếu đại diện.' },
      { id: 'r3', points: 2, label: 'Đề xuất cải tiến kỹ thuật và Explainability (huấn luyện lại trên đặc trưng tài chính thuần túy đã kiểm định, áp dụng SHAP/LIME giải trình rõ lý do từ chối với khách hàng và cơ quan quản lý).' },
      { id: 'r4', points: 2, label: 'Xây dựng bộ chỉ số kép: Hiệu quả rủi ro tín dụng (tỷ lệ nợ xấu NPL, ROC-AUC/KS) đi kèm Chỉ số công bằng theo phân nhóm (Equal Opportunity / Disparate Impact).' },
      { id: 'r5', points: 2, label: 'Thiết lập quy trình giám sát công bằng định kỳ (Fairness Audit) sau triển khai và cơ chế quyền khiếu nại/thẩm định lại bởi con người cho khách hàng.' }
    ],
    modelAnswer: `1. Biện pháp xử lý khẩn cấp (ngăn tác hại lan rộng):
• Tạm dừng cơ chế AI tự động từ chối đối với các hồ sơ thuộc nhóm/khu vực bị lệch, chuyển sang quy trình chuyên viên tín dụng thẩm định trực tiếp (Human-in-the-loop).
• Báo cáo minh bạch lên Ban quản trị rủi ro và bộ phận Pháp chế kèm số liệu phân tích chênh lệch tỷ lệ duyệt giữa các khu vực có cùng mức thu nhập.

2. Kiểm toán dữ liệu & Loại bỏ thiên vị gián tiếp (Proxy Variables):
• Lưu ý quan trọng: chỉ xóa cột "Khu vực địa lý / Mã bưu điện" là CHƯA ĐỦ vì mô hình vẫn học lại thiên vị qua các biến đại diện (proxy variables) như mã chi nhánh mở thẻ, tên cơ quan, loại điện thoại hay mạng viễn thông.
• Rà soát độ lệch chọn mẫu (selection bias) trong dữ liệu lịch sử (vì trước đây ít duyệt cho khu vực đó nên thiếu dữ liệu người trả nợ tốt), bổ sung tập dữ liệu đánh giá cân bằng hơn.

3. Thiết kế lại mô hình & Khả năng giải thích (Explainability):
• Giới hạn đầu vào ở các đặc trưng phản ánh trực tiếp năng lực tài chính và lịch sử tín dụng minh bạch (tỷ lệ nợ trên thu nhập DTI, dòng tiền ổn định, lịch sử trả nợ CIC).
• Tích hợp công cụ giải thích (SHAP hoặc mô hình Scorecard minh bạch) sao cho mọi trường hợp từ chối đều trích xuất được top 3 lý do tài chính cụ thể, giải trình được với khách hàng và kiểm toán viên.

4. Thước đo công bằng & Hiệu quả kinh doanh:
• Business & Risk Metric: Tỷ lệ nợ xấu thực tế (NPL), tỷ lệ duyệt hồ sơ tốt, lợi nhuận điều chỉnh theo rủi ro.
• Fairness Metric: Đo định kỳ tỷ lệ được duyệt giữa các nhóm tương đương về thu nhập (Disparate Impact ≥ 0.8, Equal Opportunity Difference gần 0).

5. Vận hành bền vững & Quyền của khách hàng:
• Chạy Shadow Mode + kiểm định Fairness trước khi đưa mô hình mới lên production; thiết lập dashboard theo dõi thiên vị hàng tháng.
• Xây quy trình minh bạch cho phép khách hàng bị từ chối biết lý do chính và yêu cầu chuyên viên con người rà soát lại hồ sơ.`
  },
  {
    id: 'CASE09',
    module: 'C',
    tag: 'Tư duy sản phẩm AI / Nhà máy thông minh (Computer Vision)',
    title: 'Hệ thống AI thị giác máy tính kiểm tra lỗi ngoại quan linh kiện trên dây chuyền sản xuất',
    timeLimitSec: 420,
    prompt: 'Một nhà máy sản xuất linh kiện ô tô điện (tương tự nhà máy thông minh VinFast) kiểm tra 60 sản phẩm/phút trên băng chuyền, trong đó tỷ lệ sản phẩm lỗi (trầy xước, nứt vi mô, thiếu ốc) chỉ chiếm 0.5%. Hiện công nhân kiểm tra bằng mắt dễ mỏi và bỏ sót vào cuối ca đêm. Hãy đề xuất thiết kế sản phẩm AI kiểm tra lỗi ngoại quan (AOI) tự động.',
    guidedHints: [
      '1. Bài toán & Điều kiện vật lý (Nhấn mạnh chuẩn hóa ánh sáng, góc camera cố định trước khi nghĩ tới mô hình phức tạp — dữ liệu sạch quyết định 80% thành công)',
      '2. AI Framing & Xử lý dữ liệu cực hiếm 0.5% (Anomaly Detection chỉ học từ ảnh sản phẩm đạt chuẩn + Segmentation/Detection với Focal Loss, Data Augmentation cho lỗi hiếm)',
      '3. Metrics & Đánh đổi (Business: tỷ lệ sản phẩm lỗi lọt ra thị trường = Escape Rate, tốc độ dây chuyền; Model: ưu tiên Recall cực cao để không lọt lỗi an toàn, kiểm soát False Reject Rate tránh lãng phí kiểm lại; Guardrail: độ trễ suy luận < 200ms/sản phẩm tại Edge)',
      '4. UX & Human-in-the-loop (Đẩy sản phẩm nghi lỗi sang nhánh kiểm tra lại kèm bản đồ nhiệt/khung khoanh vùng lỗi cho kỹ sư QC xác nhận 1 chạm → nuôi Data Flywheel)',
      '5. Triển khai (Chạy Shadow Mode song song với công nhân QC trong 2 tuần để đo Escape Rate và độ ổn định qua cả ca ngày/đêm trước khi bật tự động phân loại)'
    ],
    rubric: [
      { id: 'r1', points: 2, label: 'Đặt đúng bài toán nhà máy: chuẩn hóa môi trường thu ảnh (ánh sáng, góc chụp cố định) và làm rõ tốc độ 60 sp/phút (≤ 1 giây/sp).' },
      { id: 'r2', points: 2, label: 'Đề xuất hướng AI xử lý lớp lỗi hiếm 0.5% hợp lý: kết hợp Anomaly Detection (học trên ảnh sản phẩm tốt) và Object Detection/Segmentation với Focal Loss + Augmentation.' },
      { id: 'r3', points: 2, label: 'Nêu đủ Business Metric (Escape Rate — tỷ lệ lỗi lọt, chi phí bảo hành), Model Metric (Recall cực cao cho lỗi an toàn vs False Reject Rate) và Guardrail (độ trễ < 200ms chạy trực tiếp tại Edge GPU/IPC trong nhà máy).' },
      { id: 'r4', points: 2, label: 'Thiết kế Human-in-the-loop thực tế: băng chuyền tách riêng sản phẩm nghi lỗi kèm ảnh khoanh vùng/heatmap để công nhân QC xác nhận nhanh, gom dữ liệu cải tiến.' },
      { id: 'r5', points: 2, label: 'Lộ trình triển khai an toàn: chạy Shadow Mode đối chiếu với QC trên 1 dây chuyền thí điểm trước khi nhân rộng, có giám sát drift khi đổi lô vật liệu hoặc đèn chiếu.' }
    ],
    modelAnswer: `1. Bài toán & Chuẩn hóa đầu vào:
• Tốc độ dây chuyền 60 sản phẩm/phút (1 sản phẩm/giây) và công nhân dễ mỏi mắt ca đêm gây bỏ sót lỗi.
• Bước quan trọng nhất trước khi chọn model: cố định buồng chiếu sáng chuẩn (chống chói, bóng đổ) và vị trí camera công nghiệp — ảnh đầu vào nhất quán giúp mô hình nhẹ vẫn đạt độ chính xác rất cao.

2. AI Framing & Dữ liệu lỗi hiếm (0.5%):
• Do ảnh lỗi rất hiếm và có thể xuất hiện dạng lỗi mới chưa từng gặp, kết hợp 2 hướng: (a) Anomaly Detection (học phân phối của hàng trăm nghìn ảnh sản phẩm ĐẠT chuẩn để phát hiện mọi bất thường lạ) và (b) Mô hình phát hiện/phân vùng lỗi chuyên biệt (dùng Focal Loss + Data Augmentation cho các lỗi đã biết như thiếu ốc, nứt).
• Tối ưu mô hình bằng Quantization (FP16/INT8 + TensorRT) triển khai ngay trên máy tính công nghiệp (Edge GPU) tại xưởng để không phụ thuộc mạng internet.

3. Hệ thống chỉ số (Metrics):
• Business Metric: Giảm tỷ lệ lỗi lọt sang công đoạn sau / khách hàng (Escape Rate), giảm thời gian kiểm tra thủ công/ca.
• Model Metric: Ưu tiên Recall rất cao (gần 99%+) đối với lỗi ảnh hưởng an toàn; đồng thời kiểm soát tỷ lệ báo lỗi nhầm (False Reject Rate / Overkill) ở mức thấp để không làm tắc bàn kiểm tra lại của QC.
• Guardrail Metric: Độ trễ suy luận + điều khiển gạt < 200ms/sản phẩm, hoạt động ổn định 24/7.

4. UX & Human-in-the-loop:
• Sản phẩm đạt độ tin cậy cao → đi thẳng. Sản phẩm nghi lỗi → gạt sang nhánh phụ, màn hình QC tự động phóng to vùng nghi ngờ kèm heatmap/bounding box để kỹ sư xác nhận "Lỗi thật / Báo nhầm" trong 2 giây.
• Chính phản hồi này tạo thành vòng lặp dữ liệu (Active Learning) cập nhật định kỳ cho mô hình.

5. Triển khai & Kiểm chứng:
• Giai đoạn 1 (Shadow Mode 2–4 tuần): chạy song song trên 1 dây chuyền thật, so sánh kết quả AI với đội QC kinh nghiệm trên cả lỗi thực tế lẫn mẫu lỗi cài sẵn (golden defect samples).
• Giám sát Data Drift liên tục (độ sáng đèn lão hóa, bụi ống kính, đổi lô sơn vật liệu) để cảnh báo hiệu chuẩn kịp thời.`
  },
  {
    id: 'CASE10',
    module: 'D',
    tag: 'Bảo mật LLM & Tối ưu chi phí / Trợ lý AI nội bộ',
    title: 'Thiết kế lớp bảo mật (chống Prompt Injection, rò rỉ PII) và kiểm soát chi phí cho Trợ lý AI doanh nghiệp',
    timeLimitSec: 420,
    prompt: 'Một tập đoàn 10.000 nhân viên chuẩn bị triển khai Trợ lý AI nội bộ (dùng RAG + AI Agent có quyền tra cứu tài liệu nội bộ, tạo ticket IT và gửi email). Hai lo ngại lớn nhất của Ban lãnh đạo trước khi mở rộng là: (1) Nguy cơ nhân viên vô tình hoặc cố ý làm lộ dữ liệu mật / tấn công Prompt Injection qua file đính kèm, và (2) Chi phí token API tăng mất kiểm soát. Hãy thiết kế kiến trúc kiểm soát an toàn và chi phí cho hệ thống này.',
    guidedHints: [
      '1. Phân quyền truy cập tài liệu RAG (Document-level RBAC / ACL: nhân viên phòng nào chỉ được Retriever truy xuất đúng tài liệu người đó có quyền xem — TUYỆT ĐỐI không index chung rồi để LLM tự lọc bằng prompt)',
      '2. Phòng thủ Direct & Indirect Prompt Injection + Bảo vệ PII (Least Privilege cho Agent tools, bắt buộc người dùng xác nhận trước khi gửi email/tạo hành động ngoại vi, lớp PII redaction nội bộ trước khi gọi API)',
      '3. Tối ưu & Kiểm soát chi phí token (Model Routing: model nhỏ cho câu hỏi thường, model lớn cho phân tích khó; Prompt Caching + Semantic Cache cho FAQ; hạn mức Token Quota theo phòng ban/người dùng)',
      '4. Giám sát, Audit Log & Kill Switch (Ghi log kiểm toán không lưu PII thô, cảnh báo chi phí bất thường, bộ Golden Security Test / Red-teaming định kỳ, công tắc tắt nóng từng tool)',
      '5. Triển khai phân tầng (Thí điểm nhóm 200 nhân viên IT/nội bộ kèm Red-teaming trước khi mở toàn tập đoàn 10.000 người)'
    ],
    rubric: [
      { id: 'r1', points: 2, label: 'Giải quyết đúng gốc rễ bảo mật RAG: áp dụng phân quyền truy cập (RBAC/ACL) ngay ở tầng tìm kiếm Vector/BM25 trước khi đưa tài liệu vào prompt LLM.' },
      { id: 'r2', points: 2, label: 'Thiết kế phòng thủ đa lớp cho Prompt Injection & PII: Least Privilege cho tool, buộc con người xác nhận (Human-in-the-loop) trước khi gửi email/ghi hệ thống, ẩn danh hóa PII trước khi ra API ngoài.' },
      { id: 'r3', points: 2, label: 'Đưa ra bộ giải pháp tối ưu chi phí thực chiến: Model Routing (nhỏ/lớn theo độ khó), Prompt Caching + Semantic Caching cho câu hỏi lặp, và Token Quota/Rate Limiting.' },
      { id: 'r4', points: 2, label: 'Nêu rõ cơ chế vận hành an toàn: Audit Log truy vết, cảnh báo ngân sách, Red-teaming kiểm thử lỗ hổng định kỳ và Kill Switch tắt nhanh công cụ khi có sự cố.' },
      { id: 'r5', points: 2, label: 'Lộ trình triển khai an toàn theo giai đoạn: thí điểm 200 nhân viên kèm đo chi phí/user và kiểm thử bảo mật trước khi mở toàn tập đoàn 10.000 người.' }
    ],
    modelAnswer: `1. Bảo mật truy xuất tài liệu RAG (Authorization-first):
• Nguyên tắc sống còn: phân quyền truy cập (RBAC/ACL theo phòng ban và cấp bậc) phải được lọc CỨNG ngay tại tầng truy vấn cơ sở dữ liệu Vector/BM25 dựa trên định danh người dùng đăng nhập — TUYỆT ĐỐI không đưa tài liệu mật vào prompt rồi dặn LLM "đừng tiết lộ".

2. Phòng thủ Prompt Injection & Bảo vệ PII:
• Tách biệt dữ liệu không tin cậy (file PDF/email nhân viên tải lên) khỏi chỉ thị hệ thống; chạy lớp Input/Output Guardrail phát hiện mẫu tấn công phổ biến.
• Nguyên tắc Đặc quyền tối thiểu (Least Privilege) & Human-in-the-loop: Agent chỉ có quyền đọc mặc định; mọi hành động có tác động ngoại vi (gửi email, mở ticket đặc quyền) BẮT BUỘC hiển thị bản nháp cho nhân viên bấm nút "Xác nhận thực hiện".
• Chạy lớp PII Redaction cục bộ (Regex + NER nội bộ) che CCCD/lương/thông tin khách hàng nhạy cảm nếu gọi qua API đám mây (hoặc dùng hợp đồng Enterprise cam kết zero-data-retention).

3. Chiến lược kiểm soát chi phí Token cho 10.000 nhân viên:
• Model Routing: dùng mô hình nhỏ, rẻ cho 75–80% câu hỏi tra cứu chính sách đơn giản; chỉ chuyển các tác vụ suy luận phức tạp lên mô hình lớn.
• Caching hai tầng: bật Prompt Caching cho System Prompt cố định và Semantic Cache cho các câu hỏi FAQ nội bộ lặp lại (chỉ áp dụng cho dữ liệu công khai toàn công ty, không cache dữ liệu phân quyền riêng).
• Hạn mức & Guardrail: đặt Token Quota theo ngày/tháng cho từng user/phòng ban, giới hạn độ dài đầu vào (context budget) và bật cảnh báo ngân sách tự động.

4. Giám sát, Kiểm thử & Ứng phó sự cố:
• Lưu Audit Log đầy đủ mọi lượt gọi tool và truy cập tài liệu để truy vết khi cần; trang bị Kill Switch cho phép tắt nóng riêng chức năng gửi email/tool mà vẫn giữ tính năng tra cứu.
• Tổ chức Red-teaming (tấn công giả lập Prompt Injection, rò rỉ dữ liệu chéo phòng ban) trước mỗi đợt nâng cấp lớn.

5. Triển khai từng bước:
• Mở thí điểm (Pilot) cho 200 nhân viên đầu tiên (nhóm IT + vài phòng ban) trong 3 tuần để đo chi phí thực tế/user/tháng, tinh chỉnh bộ lọc bảo mật và chất lượng RAG Triad rồi mới nhân rộng theo đợt lên 10.000 nhân viên.`
  }
];

// ==================== 30 CÂU TỰ LUẬN NGẮN (ĐIỀN ĐÁP ÁN KHÔNG CÓ A/B/C/D) ====================
// Bám sát 3 dạng đề tự luận ngắn thực tế của VinUni:
// 1. Output của 1 đoạn code (10 câu)
// 2. Kết quả của 1 phép tính (10 câu)
// 3. Kết quả của 1 phương trình hoặc xác suất (10 câu)
window.EXAM_DATA.SHORT_ANSWERS = [
  // ---------- NHÓM 1: OUTPUT CỦA 1 ĐOẠN CODE (10 CÂU) ----------
  {
    id: 'SA01',
    cat: 'code',
    catLabel: 'Output đoạn code',
    module: 'B',
    topic: 'Python · List & Vòng lặp',
    question: 'Đoạn code Python dưới đây in ra kết quả bao nhiêu?',
    code: `nums = [2, 5, 8, 3, 6]
res = [x // 2 for x in nums if x % 2 == 0]
print(sum(res))`,
    placeholder: 'Nhập 1 số nguyên (VD: 10)',
    answerType: 'number',
    numericValue: 8,
    accepted: ['8'],
    displayAnswer: '8',
    explanation: 'Điều kiện x % 2 == 0 lọc ra các số chẵn: [2, 8, 6]. Chia lấy phần nguyên // 2 được [1, 4, 3]. Tổng sum([1, 4, 3]) = 1 + 4 + 3 = 8.'
  },
  {
    id: 'SA02',
    cat: 'code',
    catLabel: 'Output đoạn code',
    module: 'B',
    topic: 'Python · Dictionary đếm từ',
    question: 'Đoạn code đếm tần suất từ (hay dùng trong tiền xử lý NLP) dưới đây in ra giá trị bao nhiêu?',
    code: `words = ["ai", "ml", "ai", "rag", "ml", "ai"]
cnt = {}
for w in words:
    cnt[w] = cnt.get(w, 0) + 1
print(cnt["ai"] - cnt["rag"])`,
    placeholder: 'Nhập 1 số nguyên',
    answerType: 'number',
    numericValue: 2,
    accepted: ['2'],
    displayAnswer: '2',
    explanation: 'Sau vòng lặp, cnt = {"ai": 3, "ml": 2, "rag": 1}. Vậy cnt["ai"] - cnt["rag"] = 3 - 1 = 2.'
  },
  {
    id: 'SA03',
    cat: 'code',
    catLabel: 'Output đoạn code',
    module: 'B',
    topic: 'NumPy · shape & reshape(-1)',
    question: 'Đoạn code NumPy dưới đây in ra kích thước (shape) nào?',
    code: `import numpy as np
a = np.arange(12).reshape(3, -1)
print(a.shape)`,
    placeholder: 'VD: (3, 4)',
    answerType: 'sequence',
    seqValues: [3, 4],
    accepted: ['(3, 4)', '(3,4)', '3, 4', '3x4'],
    displayAnswer: '(3, 4)',
    explanation: 'np.arange(12) tạo mảng gồm 12 phần tử (0 đến 11). reshape(3, -1) ép thành 3 hàng và tự tính số cột = 12 / 3 = 4. Kết quả in ra: (3, 4).'
  },
  {
    id: 'SA04',
    cat: 'code',
    catLabel: 'Output đoạn code',
    module: 'B',
    topic: 'NumPy · Cắt mảng 2D (Slicing)',
    question: 'Đoạn code NumPy cắt mảng 2 chiều dưới đây in ra kết quả bao nhiêu?',
    code: `import numpy as np
a = np.array([[1, 2, 3],
              [4, 5, 6],
              [7, 8, 9]])
print(a[1:, :2].sum())`,
    placeholder: 'Nhập 1 số nguyên',
    answerType: 'number',
    numericValue: 24,
    accepted: ['24'],
    displayAnswer: '24',
    explanation: 'a[1:, :2] lấy từ hàng chỉ số 1 trở đi (hàng 2 và 3) và 2 cột đầu tiên (chỉ số 0, 1) → [[4, 5], [7, 8]]. Tổng = 4 + 5 + 7 + 8 = 24.'
  },
  {
    id: 'SA05',
    cat: 'code',
    catLabel: 'Output đoạn code',
    module: 'B',
    topic: 'NumPy · Tổng theo trục axis=0',
    question: 'Đoạn code tính tổng theo trục axis=0 dưới đây in ra mảng nào?',
    code: `import numpy as np
a = np.array([[1, 3, 2],
              [4, 2, 6]])
print(a.sum(axis=0))`,
    placeholder: 'VD: [5 5 8] hoặc [5, 5, 8]',
    answerType: 'sequence',
    seqValues: [5, 5, 8],
    accepted: ['[5 5 8]', '[5, 5, 8]', '5 5 8', '5, 5, 8'],
    displayAnswer: '[5 5 8]',
    explanation: 'Mẹo nhớ: axis=0 là "gộp dọc các hàng lại" (cộng từng cột từ trên xuống dưới): cột 0 là 1+4=5, cột 1 là 3+2=5, cột 2 là 2+6=8 → [5 5 8].'
  },
  {
    id: 'SA06',
    cat: 'code',
    catLabel: 'Output đoạn code',
    module: 'B',
    topic: 'NumPy · np.argmax(axis=1)',
    question: 'Mảng probs lưu xác suất dự đoán 3 lớp cho 3 mẫu ảnh. Đoạn code lấy nhãn dự đoán in ra mảng nào?',
    code: `import numpy as np
probs = np.array([[0.2, 0.7, 0.1],
                  [0.6, 0.3, 0.1],
                  [0.1, 0.2, 0.7]])
print(np.argmax(probs, axis=1))`,
    placeholder: 'VD: [1 0 2] hoặc [1, 0, 2]',
    answerType: 'sequence',
    seqValues: [1, 0, 2],
    accepted: ['[1 0 2]', '[1, 0, 2]', '1 0 2', '1, 0, 2'],
    displayAnswer: '[1 0 2]',
    explanation: 'axis=1 tìm vị trí (index từ 0) của giá trị lớn nhất theo TỪNG HÀNG: hàng 0 lớn nhất là 0.7 (vị trí 1), hàng 1 là 0.6 (vị trí 0), hàng 2 là 0.7 (vị trí 2) → [1 0 2].'
  },
  {
    id: 'SA07',
    cat: 'code',
    catLabel: 'Output đoạn code',
    module: 'B',
    topic: 'NumPy · Bẫy View vs Copy',
    question: 'Chú ý bẫy View khi cắt mảng (slicing) trong NumPy! Đoạn code sau in ra số bao nhiêu?',
    code: `import numpy as np
a = np.array([10, 20, 30, 40])
b = a[1:3]
b[0] = 99
print(a[1] + a[2])`,
    placeholder: 'Nhập 1 số nguyên',
    answerType: 'number',
    numericValue: 129,
    accepted: ['129'],
    displayAnswer: '129',
    explanation: 'Trong NumPy, phép cắt b = a[1:3] tạo ra một VIEW dùng chung vùng nhớ với a (KHÔNG copy). Nên b[0] = 99 sửa thẳng a[1] từ 20 thành 99. Do đó a[1] + a[2] = 99 + 30 = 129.'
  },
  {
    id: 'SA08',
    cat: 'code',
    catLabel: 'Output đoạn code',
    module: 'B',
    topic: 'NumPy · Boolean Masking (Hàm ReLU)',
    question: 'Đoạn code mô phỏng hàm kích hoạt ReLU (biến mọi số âm thành 0) dưới đây in ra giá trị bao nhiêu?',
    code: `import numpy as np
x = np.array([-3, 4, -1, 5, 0])
x[x < 0] = 0
print(x.sum())`,
    placeholder: 'Nhập 1 số nguyên',
    answerType: 'number',
    numericValue: 9,
    accepted: ['9'],
    displayAnswer: '9',
    explanation: 'x[x < 0] = 0 thay -3 và -1 bằng 0, mảng trở thành [0, 4, 0, 5, 0]. Tổng các phần tử = 4 + 5 = 9.'
  },
  {
    id: 'SA09',
    cat: 'code',
    catLabel: 'Output đoạn code',
    module: 'B',
    topic: 'NumPy · Nhân ma trận X @ w + b',
    question: 'Đoạn code tính lớp tuyến tính (Linear Layer) X @ w + 1 trong mạng nơ-ron in ra mảng nào?',
    code: `import numpy as np
X = np.array([[1, 2],
              [3, 1]])
w = np.array([2, -1])
print(X @ w + 1)`,
    placeholder: 'VD: [1 6] hoặc [1, 6]',
    answerType: 'sequence',
    seqValues: [1, 6],
    accepted: ['[1 6]', '[1, 6]', '1 6', '1, 6'],
    displayAnswer: '[1 6]',
    explanation: 'Nhân từng hàng của X với w: hàng 0 là 1·2 + 2·(-1) = 0; hàng 1 là 3·2 + 1·(-1) = 5. Cộng broadcast thêm 1 vào mỗi phần tử → [0+1, 5+1] = [1 6].'
  },
  {
    id: 'SA10',
    cat: 'code',
    catLabel: 'Output đoạn code',
    module: 'B',
    topic: 'NumPy · Ngưỡng np.where & Accuracy',
    question: 'Đoạn code áp ngưỡng 0.5 và tính tỷ lệ dự đoán đúng (Accuracy) in ra số nào?',
    code: `import numpy as np
scores = np.array([0.8, 0.3, 0.6, 0.4, 0.9])
y_true = np.array([1,   0,   0,   0,   1])
y_pred = np.where(scores >= 0.5, 1, 0)
print(np.mean(y_pred == y_true))`,
    placeholder: 'VD: 0.8 hoặc 80%',
    answerType: 'number',
    numericValue: 0.8,
    accepted: ['0.8', '80%', '4/5'],
    displayAnswer: '0.8',
    explanation: 'y_pred = [1, 0, 1, 0, 1]. So sánh với y_true = [1, 0, 0, 0, 1] thấy đúng 4 trên 5 vị trí (chỉ sai ở vị trí giữa). Trung bình = 4 / 5 = 0.8.'
  },

  // ---------- NHÓM 2: KẾT QUẢ CỦA 1 PHÉP TÍNH (10 CÂU) ----------
  {
    id: 'SA11',
    cat: 'calc',
    catLabel: 'Phép tính',
    module: 'A',
    topic: 'Vector · Chuẩn L2 & Tích vô hướng',
    question: 'Cho 2 vector u = (3, -4) và v = (2, 1). Tính giá trị biểu thức: ‖u‖₂ + u · v\n(trong đó ‖u‖₂ là độ dài Euclid của u, còn u · v là tích vô hướng).',
    placeholder: 'Nhập 1 số',
    answerType: 'number',
    numericValue: 7,
    accepted: ['7'],
    displayAnswer: '7',
    explanation: 'Độ dài Euclid ‖u‖₂ = √(3² + (-4)²) = √(9 + 16) = √25 = 5. Tích vô hướng u · v = 3·2 + (-4)·1 = 6 - 4 = 2. Cộng lại: 5 + 2 = 7.'
  },
  {
    id: 'SA12',
    cat: 'calc',
    catLabel: 'Phép tính',
    module: 'A',
    topic: 'Ma trận · Định thức 2×2',
    question: 'Tính định thức det(A) của ma trận 2×2:\nA = [[5, 3],\n     [2, 4]]',
    placeholder: 'Nhập 1 số nguyên',
    answerType: 'number',
    numericValue: 14,
    accepted: ['14'],
    displayAnswer: '14',
    explanation: 'Quy tắc đường chéo cho ma trận 2×2: det(A) = a·d - b·c = 5·4 - 3·2 = 20 - 6 = 14.'
  },
  {
    id: 'SA13',
    cat: 'calc',
    catLabel: 'Phép tính',
    module: 'A',
    topic: 'Ma trận · Nhân ma trận 2×2',
    question: 'Cho A = [[2, 1], [0, 3]] và B = [[1, 4], [2, -1]].\nTính phần tử nằm ở HÀNG 1, CỘT 2 của ma trận tích C = A · B.',
    placeholder: 'Nhập 1 số nguyên',
    answerType: 'number',
    numericValue: 7,
    accepted: ['7'],
    displayAnswer: '7',
    explanation: 'Phần tử (hàng 1, cột 2) của A·B là tích vô hướng của hàng 1 của A là (2, 1) với cột 2 của B là (4, -1): 2·4 + 1·(-1) = 8 - 1 = 7.'
  },
  {
    id: 'SA14',
    cat: 'calc',
    catLabel: 'Phép tính',
    module: 'A',
    topic: 'Ma trận · Định thức 3×3 tam giác',
    question: 'Tính nhanh định thức det(A) của ma trận tam giác trên 3×3:\nA = [[2, 5, -1],\n     [0, 3,  4],\n     [0, 0, -2]]',
    placeholder: 'Nhập 1 số nguyên (chú ý dấu âm)',
    answerType: 'number',
    numericValue: -12,
    accepted: ['-12'],
    displayAnswer: '-12',
    explanation: 'Định thức của ma trận tam giác (trên hoặc dưới) luôn bằng TÍCH các phần tử trên đường chéo chính: 2 · 3 · (-2) = -12.'
  },
  {
    id: 'SA15',
    cat: 'calc',
    catLabel: 'Phép tính',
    module: 'A',
    topic: 'Đạo hàm · Quy tắc hàm hợp (Chain Rule)',
    question: 'Cho hàm số f(x) = (2x - 1)³. Tính giá trị đạo hàm f\'(1).',
    placeholder: 'Nhập 1 số nguyên',
    answerType: 'number',
    numericValue: 6,
    accepted: ['6'],
    displayAnswer: '6',
    explanation: 'Áp dụng đạo hàm hàm hợp (u³)\' = 3u² · u\': f\'(x) = 3(2x - 1)² · 2 = 6(2x - 1)². Thay x = 1 vào: f\'(1) = 6 · (2·1 - 1)² = 6 · 1 = 6.'
  },
  {
    id: 'SA16',
    cat: 'calc',
    catLabel: 'Phép tính',
    module: 'A',
    topic: 'Đạo hàm · Đạo hàm riêng (Gradient)',
    question: 'Cho hàm mất mát L(w, b) = 2w² + 3wb + b². Tính đạo hàm riêng ∂L/∂w tại điểm (w, b) = (2, -1).',
    placeholder: 'Nhập 1 số nguyên',
    answerType: 'number',
    numericValue: 5,
    accepted: ['5'],
    displayAnswer: '5',
    explanation: 'Khi lấy đạo hàm riêng theo w, coi b là hằng số: ∂L/∂w = 4w + 3b + 0. Thay w = 2, b = -1: 4(2) + 3(-1) = 8 - 3 = 5.'
  },
  {
    id: 'SA17',
    cat: 'calc',
    catLabel: 'Phép tính',
    module: 'A',
    topic: 'Tích phân · Tích phân đa thức',
    question: 'Tính giá trị tích phân xác định: I = ∫₀² (3x² + 2x) dx',
    placeholder: 'Nhập 1 số nguyên',
    answerType: 'number',
    numericValue: 12,
    accepted: ['12'],
    displayAnswer: '12',
    explanation: 'Tìm nguyên hàm: F(x) = x³ + x². Thế cận từ 0 đến 2: F(2) - F(0) = (2³ + 2²) - 0 = (8 + 4) = 12.'
  },
  {
    id: 'SA18',
    cat: 'calc',
    catLabel: 'Phép tính',
    module: 'A',
    topic: 'Tích phân · Hàm mũ e^x (tính tay)',
    question: 'Tính giá trị tích phân xác định: I = ∫₀^(ln 5) eˣ dx\n(Mẹo không cần máy tính: nhớ e^(ln a) = a và e⁰ = 1).',
    placeholder: 'Nhập 1 số nguyên',
    answerType: 'number',
    numericValue: 4,
    accepted: ['4'],
    displayAnswer: '4',
    explanation: 'Nguyên hàm của eˣ là chính eˣ. Thế cận: e^(ln 5) - e⁰ = 5 - 1 = 4.'
  },
  {
    id: 'SA19',
    cat: 'calc',
    catLabel: 'Phép tính',
    module: 'C',
    topic: 'Machine Learning · 1 bước Gradient Descent',
    question: 'Một trọng số đang có giá trị w = 4, đạo hàm hàm mất mát tại đó là ∂L/∂w = 6, tốc độ học α = 0.25.\nSau 1 bước cập nhật Gradient Descent (w_mới = w - α · ∂L/∂w), giá trị w_mới bằng bao nhiêu?',
    placeholder: 'VD: 2.5 hoặc 5/2',
    answerType: 'number',
    numericValue: 2.5,
    accepted: ['2.5', '5/2'],
    displayAnswer: '2.5',
    explanation: 'Áp dụng công thức cập nhật: w_mới = 4 - 0.25 · 6 = 4 - 1.5 = 2.5.'
  },
  {
    id: 'SA20',
    cat: 'calc',
    catLabel: 'Phép tính',
    module: 'C',
    topic: 'Deep Learning · Kích thước đầu ra Conv2D',
    question: 'Ảnh đầu vào vuông kích thước N = 10 đi qua lớp Conv2D có kernel K = 3, đệm viền padding P = 1 và bước nhảy stride S = 2.\nCạnh đầu ra bằng bao nhiêu? (Công thức: ⌊(N - K + 2P) / S⌋ + 1).',
    placeholder: 'Nhập 1 số nguyên',
    answerType: 'number',
    numericValue: 5,
    accepted: ['5'],
    displayAnswer: '5',
    explanation: 'Thay số: ⌊(10 - 3 + 2·1) / 2⌋ + 1 = ⌊9 / 2⌋ + 1 = 4 + 1 = 5.'
  },

  // ---------- NHÓM 3: PHƯƠNG TRÌNH & XÁC SUẤT (10 CÂU) ----------
  {
    id: 'SA21',
    cat: 'eq_prob',
    catLabel: 'Phương trình & Xác suất',
    module: 'A',
    topic: 'Phương trình Ma trận · det(A) = 0',
    question: 'Tìm giá trị của k để ma trận A = [[3, 6], [2, k]] KHÔNG khả nghịch (suy biến, tức det(A) = 0).',
    placeholder: 'Nhập giá trị k',
    answerType: 'number',
    numericValue: 4,
    accepted: ['4'],
    displayAnswer: '4',
    explanation: 'Ma trận 2×2 không khả nghịch khi det(A) = 0 ⇔ 3·k - 6·2 = 0 ⇔ 3k = 12 ⇔ k = 4 (lúc đó hàng 2 tỉ lệ với hàng 1).'
  },
  {
    id: 'SA22',
    cat: 'eq_prob',
    catLabel: 'Phương trình & Xác suất',
    module: 'A',
    topic: 'Phương trình Vector · Trực giao u · v = 0',
    question: 'Tìm giá trị của m để hai vector u = (2, -3, 1) và v = (m, 2, 4) vuông góc (trực giao) với nhau.',
    placeholder: 'Nhập giá trị m',
    answerType: 'number',
    numericValue: 1,
    accepted: ['1'],
    displayAnswer: '1',
    explanation: 'Hai vector vuông góc khi tích vô hướng bằng 0: u · v = 2m + (-3)·2 + 1·4 = 2m - 6 + 4 = 2m - 2 = 0 ⇔ m = 1.'
  },
  {
    id: 'SA23',
    cat: 'eq_prob',
    catLabel: 'Phương trình & Xác suất',
    module: 'A',
    topic: 'Hệ phương trình tuyến tính',
    question: 'Giải hệ phương trình:\n  x + 2y = 7\n  3x - 2y = 5\nGiá trị của x bằng bao nhiêu?',
    placeholder: 'Nhập giá trị x',
    answerType: 'number',
    numericValue: 3,
    accepted: ['3'],
    displayAnswer: '3',
    explanation: 'Cộng vế theo vế hai phương trình để khử ngay 2y: (x + 3x) + (2y - 2y) = 7 + 5 ⇔ 4x = 12 ⇔ x = 3 (và y = 2).'
  },
  {
    id: 'SA24',
    cat: 'eq_prob',
    catLabel: 'Phương trình & Xác suất',
    module: 'A',
    topic: 'Phương trình tối ưu · Cực tiểu hàm Loss',
    question: 'Tìm giá trị trọng số w làm cho hàm mất mát L(w) = 3w² - 12w + 7 đạt giá trị nhỏ nhất.',
    placeholder: 'Nhập giá trị w',
    answerType: 'number',
    numericValue: 2,
    accepted: ['2'],
    displayAnswer: '2',
    explanation: 'Hàm bậc hai hệ số a = 3 > 0 (bề lõm hướng lên) đạt cực tiểu tại điểm đạo hàm bằng 0: L\'(w) = 6w - 12 = 0 ⇔ w = 2.'
  },
  {
    id: 'SA25',
    cat: 'eq_prob',
    catLabel: 'Phương trình & Xác suất',
    module: 'A',
    topic: 'Phương trình trị riêng 2×2 (Vi-ét)',
    question: 'Cho ma trận A = [[4, 1], [2, 3]]. Tìm TRỊ RIÊNG LỚN HƠN (λ_max) của A.\n(Mẹo nhẩm: λ₁ + λ₂ = vết đường chéo trace(A) và λ₁ · λ₂ = det(A)).',
    placeholder: 'Nhập giá trị λ_max',
    answerType: 'number',
    numericValue: 5,
    accepted: ['5'],
    displayAnswer: '5',
    explanation: 'trace(A) = 4 + 3 = 7; det(A) = 4·3 - 1·2 = 10. Hai số có tổng bằng 7 và tích bằng 10 là 5 và 2. Vậy trị riêng lớn hơn là 5.'
  },
  {
    id: 'SA26',
    cat: 'eq_prob',
    catLabel: 'Phương trình & Xác suất',
    module: 'A',
    topic: 'Xác suất có điều kiện · Precision',
    question: 'Một bộ lọc thư rác kiểm tra 100 email thu được bảng kết quả: TP = 16 (bắt đúng rác), FP = 4 (bắt nhầm thư thường), FN = 4 (bỏ sót rác), TN = 76.\nTính Precision = P(Rác thật | Bị gắn nhãn rác).',
    placeholder: 'VD: 0.8 hoặc 80% hoặc 4/5',
    answerType: 'number',
    numericValue: 0.8,
    accepted: ['0.8', '80%', '4/5'],
    displayAnswer: '0.8 (hoặc 80%)',
    explanation: 'Precision = TP / (TP + FP) = 16 / (16 + 4) = 16 / 20 = 0.8 (tức 80%).'
  },
  {
    id: 'SA27',
    cat: 'eq_prob',
    catLabel: 'Phương trình & Xác suất',
    module: 'A',
    topic: 'Định lý Bayes · Mẹo 1.000 mẫu',
    question: 'Có 10% tài khoản là bot. Mô hình bắt trúng 90% bot (độ nhạy) và báo nhầm 10% tài khoản người thật.\nNếu một tài khoản bị hệ thống gắn cờ là bot, xác suất nó THỰC SỰ là bot bằng bao nhiêu?',
    placeholder: 'VD: 0.5 hoặc 50% hoặc 1/2',
    answerType: 'number',
    numericValue: 0.5,
    accepted: ['0.5', '50%', '1/2'],
    displayAnswer: '0.5 (hoặc 50%)',
    explanation: 'Mẹo quy về 1.000 tài khoản: có 100 bot → bắt trúng 90; có 900 người thật → báo nhầm 10% = 90. Tổng bị gắn cờ = 90 + 90 = 180. Xác suất là bot thật = 90 / 180 = 0.5 (50%).'
  },
  {
    id: 'SA28',
    cat: 'eq_prob',
    catLabel: 'Phương trình & Xác suất',
    module: 'A',
    topic: 'Xác suất biến cố độc lập',
    question: 'Hai cảm biến báo cháy hoạt động độc lập nhau, mỗi cảm biến có xác suất phát hiện đúng là 0.8 (bỏ sót 0.2).\nTính xác suất để ÍT NHẤT MỘT trong hai cảm biến phát hiện được cháy.',
    placeholder: 'VD: 0.96 hoặc 96%',
    answerType: 'number',
    numericValue: 0.96,
    accepted: ['0.96', '96%', '24/25'],
    displayAnswer: '0.96 (hoặc 96%)',
    explanation: 'Dùng biến cố đối (cả hai cùng bỏ sót): P(cả 2 bỏ sót) = 0.2 · 0.2 = 0.04. Vậy P(ít nhất 1 cái phát hiện) = 1 - 0.04 = 0.96 (96%).'
  },
  {
    id: 'SA29',
    cat: 'eq_prob',
    catLabel: 'Phương trình & Xác suất',
    module: 'A',
    topic: 'Phân phối Nhị thức · Độ lệch chuẩn',
    question: 'Một mô hình AI phân loại đúng từng ảnh độc lập với xác suất p = 0.9. Khi chấm ngẫu nhiên n = 100 ảnh, tính ĐỘ LỆCH CHUẨN σ = √(n·p·(1-p)) của số ảnh đoán đúng.',
    placeholder: 'Nhập 1 số nguyên',
    answerType: 'number',
    numericValue: 3,
    accepted: ['3'],
    displayAnswer: '3',
    explanation: 'Phương sai Var = n·p·(1 - p) = 100 · 0.9 · 0.1 = 9. Độ lệch chuẩn σ = √9 = 3.'
  },
  {
    id: 'SA30',
    cat: 'eq_prob',
    catLabel: 'Phương trình & Xác suất',
    module: 'A',
    topic: 'Tích phân xác suất · Hằng số PDF',
    question: 'Biến ngẫu nhiên liên tục X có hàm mật độ xác suất f(x) = c · x trên đoạn [0, 2] (và bằng 0 ngoài đoạn này).\nTìm hằng số c để tổng xác suất ∫₀² f(x) dx = 1.',
    placeholder: 'VD: 0.5 hoặc 1/2',
    answerType: 'number',
    numericValue: 0.5,
    accepted: ['0.5', '1/2', '50%'],
    displayAnswer: '0.5 (hoặc 1/2)',
    explanation: 'Ta có ∫₀² c·x dx = c · [x²/2]₀² = c · (4/2 - 0) = 2c. Để tổng xác suất bằng 1 thì 2c = 1 ⇔ c = 0.5 (hay 1/2).'
  }
];
