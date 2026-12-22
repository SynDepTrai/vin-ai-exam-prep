window.EXAM_DATA = window.EXAM_DATA || {};

window.EXAM_DATA.CASES = [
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
