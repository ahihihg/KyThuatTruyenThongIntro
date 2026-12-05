/* =========================================================
   Verified Exam MCQs & Short Answers (All 9 Past Exam PDFs)
   Deduplicated canonically with full exam source tags & errata
   ========================================================= */
(function () {
  window.KTTT_DATA.registerMcqs([
    // --- CHƯƠNG 1 ---
    {
      id: 'mcq-ex-001', chapter: 1, sectionId: '1.4', sources: ['GK 2022.1', 'Chữa đề các kì', 'CK 2021.1'], type: 'single',
      prompt: 'Một hệ thống truyền thông hoàn chỉnh bao gồm?',
      options: [
        'Nguồn tin, Kênh truyền, Bộ thu, Bộ chuyển đổi đầu ra',
        'Bản tin, Bộ phát, Kênh truyền, Bộ thu',
        'Bộ chuyển đổi đầu vào, Bộ phát, Kênh truyền, Bộ thu, Bộ chuyển đổi đầu ra',
        'Bộ phát, Kênh truyền, Bộ thu'
      ],
      correct: 2,
      explanation: 'Sơ đồ khối đầy đủ của một hệ thống truyền thông gồm 5 khối cơ bản: Bộ chuyển đổi đầu vào $\\to$ Bộ phát $\\to$ Kênh truyền $\\to$ Bộ thu $\\to$ Bộ chuyển đổi đầu ra.'
    },
    {
      id: 'mcq-ex-002', chapter: 1, sectionId: '1.4', sources: ['GK 2023.1 (GK1-Đề 2)'], type: 'single',
      prompt: 'Trong hệ thống truyền thông số, vai trò của bộ chuyển đổi đầu vào (Input Transducer) là để làm gì?',
      options: [
        'Chuyển đổi tín hiệu từ dạng tương tự sang dạng số',
        'Để lọc nhiễu',
        'Chuyển đổi dữ liệu vật lý/tương tự sang tín hiệu điện',
        'Không có đáp án đúng'
      ],
      correct: 2,
      explanation: 'Bộ chuyển đổi đầu vào (như micro, cảm biến) đổi tín hiệu vật lý sang tín hiệu điện trước khi đưa vào bộ phát (chuyển tương tự sang số là nhiệm vụ của ADC/mã hóa nguồn).'
    },
    {
      id: 'mcq-ex-003', chapter: 1, sectionId: '1.1', sources: ['Chữa đề các kì', 'CK 2021.1'], type: 'single',
      prompt: 'Kỹ thuật truyền thông nằm chủ yếu ở tầng nào trong mô hình TCP/IP?',
      options: ['Tầng Vật lý', 'Tầng Liên kết dữ liệu', 'Không có đáp án đúng', 'Tất cả các tầng, trừ tầng ứng dụng'],
      correct: 0,
      explanation: 'Điều chế, truyền xung, giải điều chế và xử lý nhiễu kênh truyền thuộc Tầng Vật lý (Physical Layer).'
    },
    {
      id: 'mcq-ex-004', chapter: 1, sectionId: '1.3', sources: ['Chữa đề các kì', 'CK 2021.1', 'GK 2024.2'], type: 'single',
      prompt: 'Đâu là ưu điểm của truyền thông kỹ thuật số so với truyền thông tương tự (chọn đáp án đúng nhất)?',
      options: [
        'Kháng tạp âm và tạo thuận lợi cho việc ứng dụng các kỹ thuật tiên tiến trong xử lý tín hiệu',
        'Chi phí và độ phức tạp thấp hơn',
        'Kháng tạp âm và nâng cao độ trung thực của bản tin nhận được so với bản tin gốc',
        'Kháng tạp âm và tăng an toàn, bảo mật thông tin'
      ],
      correct: 0,
      explanation: 'Truyền thông số vượt trội nhờ khả năng tái sinh tín hiệu chống tạp âm và dễ dàng áp dụng các kỹ thuật DSP hiện đại (nén, sửa lỗi, mật mã, đa truy nhập).'
    },
    {
      id: 'mcq-ex-005', chapter: 1, sectionId: '1.3', sources: ['Chữa đề các kì', 'CK 2021.1', 'GK 2024.2'], type: 'single',
      prompt: 'Nhược điểm của truyền thông kỹ thuật số là:',
      options: ['Chi phí thấp hơn', 'Phức tạp hơn', 'Cần nhiều băng thông và phức tạp hơn', 'Cần nhiều băng thông'],
      correct: 2,
      explanation: 'Truyền thông số đòi hỏi băng thông rộng hơn và mạch đồng bộ/xử lý phức tạp hơn truyền thông tương tự.'
    },
    {
      id: 'mcq-ex-006', chapter: 1, sectionId: '1.3', sources: ['Chữa đề các kì', 'CK 2021.1', 'GK 2024.2'], type: 'single',
      prompt: 'Truyền thông số thì ............ với thay đổi của môi trường.',
      options: ['không phụ thuộc', 'ít mẫn cảm', 'không có đáp án đúng', 'mẫn cảm'],
      correct: 1,
      explanation: 'Nhờ sử dụng tập mức rời rạc và khả năng tái tạo xung, truyền thông số ít nhạy cảm với thăng giáng môi trường hơn truyền thông tương tự.'
    },
    {
      id: 'mcq-ex-007', chapter: 1, sectionId: '1.3', sources: ['GK 2023.1 (GK1-Đề 1)'], type: 'single',
      prompt: 'Khả năng kháng tạp âm của truyền thông số so với truyền thông tương tự như thế nào?',
      options: ['Truyền thông số tốt hơn', 'Truyền thông tương tự tốt hơn', 'Không kết luận được'],
      correct: 0,
      explanation: 'Truyền thông số tái tạo tín hiệu tại các bộ lặp nên không tích lũy tạp âm và hỗ trợ mã sửa lỗi.'
    },
    {
      id: 'mcq-ex-008', chapter: 1, sectionId: '1.3', sources: ['GK 2024.2', 'Chữa đề các kì', 'CK 2021.1'], type: 'single',
      prompt: 'Quy trình chuyển tín hiệu (hoặc các mẫu) tương tự sang dạng số được gọi là?',
      options: ['Rời rạc hóa', 'Lượng tử hóa', 'Số hóa', 'Điều chế'],
      correct: 2,
      explanation: 'Theo ngân hàng đề IT4593 (kèm slide minh họa ở Chữa đề tr.8), toàn bộ quy trình chuyển thông tin tương tự sang chuỗi số được gọi là Số hóa (Digitization). (Lưu ý: nếu xét riêng bước ép biên độ liên tục về hữu hạn mức thì là Lượng tử hóa).'
    },
    {
      id: 'mcq-ex-009', chapter: 1, sectionId: '1.4', sources: ['CK 2023.1', 'CK 2023.2', 'GK 2024.2'], type: 'single',
      prompt: 'Điều chế dùng để:',
      options: [
        'Truyền tải các tín hiệu khác nhau riêng biệt',
        'Đảm bảo rằng thông tin có thể được truyền đi trên một khoảng cách dài',
        'Cho phép sử dụng ăng-ten khả thi',
        'Giảm băng thông'
      ],
      correct: 2,
      explanation: 'D sai (điều chế không giảm băng thông). Về vật lý cả 3 ý đầu đều đúng (ghép kênh, truyền xa, giảm kích thước ăng-ten $\\lambda/4\\propto 1/f_c$); đáp án chuẩn từ bộ câu hỏi gốc thường chọn "Cho phép sử dụng ăng-ten khả thi" (hoặc truyền xa ở GK 2024.2).'
    },
    {
      id: 'mcq-ex-010', chapter: 1, sectionId: '1.5', sources: ['Chữa đề các kì', 'CK 2021.1'], type: 'single',
      prompt: 'Nhiệt độ hoạt động của bộ thu phải:',
      options: ['Không ảnh hưởng đến khả năng thu nhận', 'Thấp', 'Cao', 'Không có đáp án đúng'],
      correct: 1,
      explanation: 'Công suất nhiễu nhiệt tỉ lệ thuận với nhiệt độ tuyệt đối $T$: $N = kTB$ ($N_0 = kT$). Để giảm nhiễu nhiệt và tăng SNR, nhiệt độ hoạt động bộ thu phải THẤP.',
      pdfErrataNote: 'CẢNH BÁO LỖI PDF: Cả Chữa đề tr.9 và sinh viên CK 2021.1 Q7 đều khoanh nhầm "Không ảnh hưởng"; đáp án vật lý đúng bắt buộc phải là Thấp!'
    },
    {
      id: 'mcq-ex-011', chapter: 1, sectionId: '1.4', sources: ['Chữa đề các kì', 'CK 2021.1'], type: 'single',
      prompt: 'Điều gì làm tín hiệu nhận được khác với tín hiệu đã truyền đi (chọn đáp án đúng nhất)?',
      options: [
        'Do xuất hiện của các hiện tượng gây nhiễu nhân tạo',
        'Do xuất hiện của các hiện tượng gây nhiễu tự nhiên',
        'Do xuất hiện của tạp âm',
        'Do xuất hiện của tạp âm và các nguồn nhiễu'
      ],
      correct: 3,
      explanation: 'Tín hiệu thu bị sai lệch bởi cả tạp âm (noise nội bộ/nhiệt) lẫn các nguồn nhiễu (interference nhân tạo và tự nhiên).',
      pdfErrataNote: 'Trong Chữa đề tr.8 bị cắt mất 2 phương án cuối; bản đầy đủ ở CK 2021.1 Q15 có đáp án đúng nhất là D.'
    },

    // --- CHƯƠNG 2 ---
    {
      id: 'mcq-ex-012', chapter: 2, sectionId: '2.1', sources: ['CK 2021.1'], type: 'single',
      prompt: 'Chọn biểu diễn của tín hiệu số trong 4 đồ thị dưới đây:',
      diagram: { type: 'digital_4panels' },
      options: ['(2) và (3)', '(2) và (4)', '(2)', '(4)'],
      correct: 3,
      explanation: 'Tín hiệu số (digital signal) phải rời rạc ĐỒNG THỜI cả theo trục thời gian (đã lấy mẫu) và theo biên độ (đã lượng tử hóa về các mức lưới rời rạc) — tương ứng duy nhất hình (4). Hình (2) chỉ lượng tử hóa biên độ, thời gian vẫn liên tục.',
      pdfErrataNote: 'Trong CK 2021.1 Q1, sinh viên chọn nhầm C ((2)); đáp án đúng là D ((4)).'
    },
    {
      id: 'mcq-ex-013', chapter: 2, sectionId: '2.1', sources: ['GK 2023.1 (GK1-Đề 1)'], type: 'single',
      prompt: 'Trong các lựa chọn sau, lựa chọn nào KHÔNG phải là bản tin số?',
      options: [
        'Mã Morse',
        'Biểu đồ thống kê nồng độ bụi mịn tại một điểm có vượt ngưỡng nguy hiểm hay không',
        'Biểu đồ giá của các mã chứng khoán theo ngày',
        'Dữ liệu nhiệt độ từ vi điều khiển gửi ra LED 7 thanh'
      ],
      correct: 2,
      explanation: 'Bản tin số cấu tạo từ tập hữu hạn các ký hiệu định trước; giá chứng khoán biến thiên liên tục không bị giới hạn trong tập ký hiệu rời rạc cố định.'
    },
    {
      id: 'mcq-ex-014', chapter: 2, sectionId: '2.1', sources: ['Chữa đề các kì', 'CK 2021.1'], type: 'single',
      prompt: 'Bản tin nào sau đây là bản tin số (digital)?',
      options: ['File nhạc', 'Bản ghi hình (băng đĩa tương tự)', 'Độ đo của nhiệt kế phòng làm việc', 'Bản ghi âm thanh'],
      correct: 0,
      explanation: 'File nhạc lưu trữ dữ liệu nhị phân rời rạc; các đại lượng còn lại ở dạng tương tự liên tục.'
    },
    {
      id: 'mcq-ex-015', chapter: 2, sectionId: '2.5', sources: ['GK 2023.1 (GK1-Đề 1)'], type: 'single',
      prompt: 'Phát biểu: "Tín hiệu tương tự là tín hiệu không lặp lại theo chu kỳ" là đúng hay sai?',
      options: ['Đúng', 'Sai'],
      correct: 1,
      explanation: 'Sai — Tín hiệu tương tự hoàn toàn có thể tuần hoàn (VD: $\\sin(2\\pi ft)$).'
    },
    {
      id: 'mcq-ex-016', chapter: 2, sectionId: '2.5', sources: ['GK 2023.1 (GK1-Đề 2)'], type: 'single',
      prompt: 'Phát biểu: "Tín hiệu số là tín hiệu luôn lặp lại theo chu kỳ" là đúng hay sai?',
      options: ['Đúng', 'Sai'],
      correct: 1,
      explanation: 'Sai — Chuỗi bit dữ liệu ngẫu nhiên không tuần hoàn.'
    },
    {
      id: 'mcq-ex-017', chapter: 2, sectionId: '2.1', sources: ['GK 2022.1', 'Chữa đề các kì', 'CK 2021.1'], type: 'single',
      prompt: 'Phát biểu nào sau đây đúng nhất về biểu diễn tín hiệu trong miền thời gian và miền tần số?',
      options: [
        'Cho thông tin về thông lượng của kênh truyền.',
        'Cho chúng ta hiểu biết đầy đủ về tính chất của tín hiệu.',
        'Cho thông tin về tính chất của nguồn tin và kênh truyền.',
        'Cho thông tin về phổ của tín hiệu, phục vụ thiết kế bộ thu.'
      ],
      correct: 1,
      explanation: 'Biến đổi Fourier thiết lập quan hệ 1–1 giữa miền thời gian và tần số, kết hợp cả hai cho cái nhìn đầy đủ về tính chất tín hiệu. (Ghi chú: trong file Chữa đề tr.1 & CK 2021.1, người học chọn đáp án D vì nhấn mạnh phổ phục vụ thiết kế bộ lọc thu).'
    },
    {
      id: 'mcq-ex-018', chapter: 2, sectionId: '2.1', sources: ['GK 2022.1', 'GK 2024.2', 'Chữa đề các kì', 'CK 2022.1'], type: 'single',
      prompt: 'Theo định lý lấy mẫu Nyquist–Shannon, hiện tượng aliasing (chồng phổ) xuất hiện nếu:',
      options: [
        'Tốc độ lấy mẫu nhỏ hơn hai lần băng thông hệ thống ($f_s < 2B$).',
        'Hiệu ứng aliasing được hỗ trợ bởi một định lý khác.',
        'Tốc độ lấy mẫu ít nhất gấp đôi băng thông hệ thống ($f_s \\ge 2B$).',
        'Tín hiệu được lấy mẫu thưa.'
      ],
      correct: 0,
      explanation: 'Aliasing xuất hiện khi vi phạm điều kiện Nyquist: $f_s < 2B$.',
      pdfErrataNote: 'Ảnh trang 42 của CK 2022.1 khoanh nhầm C ($f_s \\ge 2B$ là điều kiện TRÁNH aliasing, không phải điều kiện xuất hiện aliasing!).'
    },
    {
      id: 'mcq-ex-019', chapter: 2, sectionId: '2.1', sources: ['CK 2023.1'], type: 'single',
      prompt: 'Với $f_s$ là tần số lấy mẫu và $f_m$ là tần số lớn nhất của tín hiệu. Phổ tín hiệu lấy mẫu không bị chồng chéo khi và chỉ khi:',
      options: ['$f_s > f_m$', '$f_s > 0.5 f_m$', '$f_s \\le f_m$', '$f_s \\ge 2f_m$'],
      correct: 3,
      explanation: 'Điều kiện định lý lấy mẫu Nyquist–Shannon: $f_s \\ge 2f_m$.'
    },
    {
      id: 'mcq-ex-020', chapter: 2, sectionId: '2.1', sources: ['CK 2023.1', 'CK 2023.2'], type: 'single',
      prompt: 'Cho tín hiệu $s(t) = 1 + \\sin(3000\\pi t) + \\cos(5000\\pi t)$. Chu kỳ lấy mẫu Nyquist $T_N$ và tốc độ lấy mẫu Nyquist $f_N$ là:',
      options: ['$T_N = 0.2\\;\\mathrm{ms}\\ (f_N = 5000\\;\\mathrm{Hz})$', '$T_N = 0.4\\;\\mathrm{ms}\\ (f_N = 2500\\;\\mathrm{Hz})$', '$T_N = 0.3\\;\\mathrm{ms}$', '$T_N = 0.1\\;\\mathrm{ms}$'],
      correct: 0,
      explanation: 'Các tần số thành phần: $0$, $1500\\;\\mathrm{Hz}$ và $2500\\;\\mathrm{Hz} \\implies f_{\\max}=2500\\;\\mathrm{Hz} \\implies f_N = 5000\\;\\mathrm{Hz}$ và $T_N = 1/5000 = 0.2\\;\\mathrm{ms}$.'
    },
    {
      id: 'mcq-ex-021', chapter: 2, sectionId: '2.6', sources: ['CK 2024.1'], type: 'single',
      prompt: 'Câu nào sau đây ĐÚNG về tín hiệu công suất và tín hiệu năng lượng?',
      options: [
        'Một tín hiệu chỉ có thể là tín hiệu công suất hoặc tín hiệu năng lượng.',
        'Một tín hiệu năng lượng có thể có năng lượng bằng $0$.',
        'Một tín hiệu năng lượng có thể là một tín hiệu công suất.',
        'Một tín hiệu có thể không là tín hiệu công suất và không là tín hiệu năng lượng.'
      ],
      correct: 3,
      explanation: 'Ví dụ $x(t)=t$ hay $x(t)=e^t u(t)$ có cả $E=\\infty$ và $P=\\infty$ (và $x(t)\\equiv 0$ có $E=P=0$), nên tồn tại tín hiệu không thuộc cả hai loại.',
      pdfErrataNote: 'Trong ảnh chụp CK 2024.1 (#1ae01b), sinh viên chọn nhầm A; đáp án đúng là D.'
    },
    {
      id: 'mcq-ex-022', chapter: 2, sectionId: '2.6', sources: ['GK 2022.1', 'CK 2022.1', 'Chữa đề các kì', 'CK 2021.1'], type: 'single',
      prompt: 'Phát biểu nào sau đây đúng với tín hiệu công suất $g(t)$?',
      options: [
        'Tín hiệu công suất hội tụ đến một giá trị dương khi $t\\to\\infty$.',
        'Tín hiệu công suất có thể là hàm tuần hoàn (có năng lượng không hữu hạn).',
        'Tín hiệu có thể vừa là tín hiệu năng lượng vừa là tín hiệu công suất.',
        'Tín hiệu công suất phân kỳ khi $t\\to\\infty$.'
      ],
      correct: 1,
      explanation: 'Tín hiệu tuần hoàn hữu hạn khác $0$ luôn có $0 < P < \\infty$ và $E = \\infty$ nên là tín hiệu công suất.'
    },
    {
      id: 'mcq-ex-023', chapter: 2, sectionId: '2.6', sources: ['CK 2023.1'], type: 'single',
      prompt: 'Phát biểu nào đúng với tín hiệu năng lượng $g(t)$ (tín hiệu vật lý thông thường)?',
      options: [
        'Tín hiệu năng lượng là một hàm không liên tục.',
        'Tín hiệu năng lượng có biên độ tiệm cận $0$ khi $|t|\\to\\infty$.',
        'Tín hiệu năng lượng có biên độ không giới hạn khi $t\\to\\infty$.',
        'Không có đáp án đúng.'
      ],
      correct: 1,
      explanation: 'Để $\\int_{-\\infty}^{\\infty} |g(t)|^2 dt < \\infty$, biên độ các tín hiệu vật lý suy giảm về $0$ khi $|t|\\to\\infty$.'
    },
    {
      id: 'mcq-ex-024', chapter: 2, sectionId: '2.6', sources: ['CK 2023.1', 'CK 2023.2'], type: 'single',
      prompt: 'Biểu thức liên hệ giữa tín hiệu $x(t)$ và phổ $X(f)$ của nó (Định lý Parseval) là:',
      options: [
        'Không có mối quan hệ giữa $x(t)$ và $X(f)$',
        '$|x(t)|^2 = |X(f)|^2,\\;\\forall t, f$',
        '$\\int_{-\\infty}^{\\infty} |x(t)|^2\\,dt = \\int_{-\\infty}^{\\infty} |X(f)|^2\\,df$',
        '$|x(t)|^2 \\le |X(f)|^2,\\;\\forall t, f$'
      ],
      correct: 2,
      explanation: 'Định lý Parseval bảo toàn tổng năng lượng giữa miền thời gian và miền tần số.'
    },
    {
      id: 'mcq-ex-025', chapter: 2, sectionId: '2.6', sources: ['GK 2023.1 (GK1-Đề 1)'], type: 'short',
      prompt: 'Xác định năng lượng của tín hiệu $g(t) = 5\\sin(2\\pi f t + \\pi/2)$.',
      answer: '$E = \\infty$',
      explanation: 'Với mọi $f\\in\\mathbb{R}$, $g(t)$ là tín hiệu tuần hoàn/hằng khác $0$ ($P = 12.5$ nếu $f\\neq 0$, $P=25$ nếu $f=0$) nên năng lượng $E = \\infty$.'
    },
    {
      id: 'mcq-ex-026', chapter: 2, sectionId: '2.6', sources: ['GK 2023.1 (GK1-Đề 2)'], type: 'short',
      prompt: 'Xác định công suất trung bình của tín hiệu $g(t) = 3\\sin(2\\pi f t + \\pi/4)$.',
      answer: '$P = 4.5$ (tức $9/2$)',
      explanation: 'Với $f\\neq 0$: $P = \\frac{A^2}{2} = \\frac{3^2}{2} = 4.5$. (Kể cả khi $f=0$ thì $g(t) = \\frac{3\\sqrt{2}}{2} \\implies P = 4.5$).'
    },
    {
      id: 'mcq-ex-027', chapter: 2, sectionId: '2.6', sources: ['GK 2023.1 (GK1-Đề 1)'], type: 'single',
      prompt: 'Tín hiệu $x(t) = -\\frac{1}{3}t + 1$ với $0\\le t\\le 3$ ($0$ ngoài) có phải là tín hiệu năng lượng không?',
      options: ['Có', 'Không'],
      correct: 0,
      explanation: '$E = \\int_0^3 (-t/3 + 1)^2 dt = 1 \\in (0, \\infty)$ và $P=0$, nên là tín hiệu năng lượng.'
    },
    {
      id: 'mcq-ex-028', chapter: 2, sectionId: '2.6', sources: ['GK 2023.1 (GK1-Đề 2)'], type: 'single',
      prompt: 'Tín hiệu $x(t) = \\frac{1}{3}t + 1$ với $0\\le t\\le 3$ ($0$ ngoài) có phải là tín hiệu công suất không?',
      options: ['Có', 'Không'],
      correct: 1,
      explanation: 'Tín hiệu chỉ khác $0$ trên $[0,3]$ nên $E = 7 < \\infty \\implies P = 0$, không phải tín hiệu công suất.'
    },
    {
      id: 'mcq-ex-029', chapter: 2, sectionId: '2.8', sources: ['GK 2023.1 (GK1-Đề 1)'], type: 'short',
      prompt: 'Tín hiệu $x(t)$ là tam giác vuông trên $[0,3]$ ($x(0)=1, x(3)=0$). Xác định hàm $y(t)$ (tam giác vuông trên $[-2/3, 1/3]$ với $y(-2/3)=0, y(1/3)=1$) theo $x(t)$:',
      diagram: { type: 'time_tri_de1' },
      answer: '$y(t) = x(1 - 3t)$',
      explanation: 'Thay 2 điểm mút: $t=1/3 \\implies 1-3(1/3)=0 \\implies y(1/3)=x(0)=1$; $t=-2/3 \\implies 1-3(-2/3)=3 \\implies y(-2/3)=x(3)=0$.'
    },
    {
      id: 'mcq-ex-030', chapter: 2, sectionId: '2.8', sources: ['GK 2023.1 (GK1-Đề 2)'], type: 'short',
      prompt: 'Tín hiệu $x(t)$ là tam giác vuông trên $[0,3]$ ($x(0)=1, x(3)=0$). Xác định hàm $y(t)$ (tam giác giảm từ $(-1,1)$ về $(1/2,0)$) theo $x(t)$:',
      diagram: { type: 'time_tri_de2' },
      answer: '$y(t) = x(2t + 2)$',
      explanation: 'Thay 2 điểm mút: $t=-1 \\implies 2(-1)+2=0 \\implies y(-1)=x(0)=1$; $t=1/2 \\implies 2(1/2)+2=3 \\implies y(1/2)=x(3)=0$.'
    },
    {
      id: 'mcq-ex-031', chapter: 2, sectionId: '2.8', sources: ['GK 2023.1 (GK1-Đề 1)'], type: 'short',
      prompt: 'Cho $x(t)=2$ trên $[1/2, 3]$ ($0$ khác). Giá trị lớn nhất của tích chập $y(t) = x(t)*x(t)$ là bao nhiêu?',
      answer: '$10$',
      explanation: 'Độ rộng xung chữ nhật $W = 3 - 0.5 = 2.5$, biên độ $A=2 \\implies \\max(x*x) = A^2 W = 4\\times 2.5 = 10$ (đạt tại $t=3.5$).'
    },
    {
      id: 'mcq-ex-032', chapter: 2, sectionId: '2.8', sources: ['GK 2023.1 (GK1-Đề 2)'], type: 'short',
      prompt: 'Cho $x(t)=3$ trên $[1, 5]$ ($0$ khác). Giá trị lớn nhất của tích chập $y(t) = x(t)*x(t)$ là bao nhiêu?',
      answer: '$36$',
      explanation: 'Độ rộng $W = 5 - 1 = 4$, biên độ $A=3 \\implies \\max(x*x) = A^2 W = 9\\times 4 = 36$.'
    },
    {
      id: 'mcq-ex-033', chapter: 2, sectionId: '2.7', sources: ['CK 2024.1'], type: 'single',
      prompt: 'Cho biến ngẫu nhiên $X\\sim\\mathcal{N}(\\mu,\\sigma^2)$. Đặt $Z = 3X$. Kỳ vọng và phương sai của $Z$ là:',
      options: ['$3\\mu$ và $9\\sigma^2$', '$3\\mu$ và $3\\sigma^2$', '$\\mu$ và $3\\sigma^2$', '$\\mu$ và $9\\sigma^2$'],
      correct: 0,
      explanation: '$\\mathbb{E}[3X]=3\\mu$ và $\\mathrm{Var}(3X)=3^2\\mathrm{Var}(X)=9\\sigma^2$.'
    },
    {
      id: 'mcq-ex-034', chapter: 2, sectionId: '2.7', sources: ['CK 2024.1'], type: 'single',
      prompt: 'Cho hai biến ngẫu nhiên độc lập $X, Y \\sim \\mathcal{N}(\\mu, 1)$. Đặt $Z = 0.5(X + iY)$ với $i^2=-1$. Phương sai của $Z$ là:',
      options: ['$0.25$', '$0.5$', '$1$', '$2$'],
      correct: 1,
      explanation: '$\\mathrm{Var}(Z) = \\mathrm{Var}(0.5X) + \\mathrm{Var}(0.5Y) = 0.25(1) + 0.25(1) = 0.5$.'
    },

    // --- CHƯƠNG 3 & 4 ---
    {
      id: 'mcq-ex-035', chapter: 3, sectionId: '3.1', sources: ['GK 2022.1', 'CK 2022.1', 'Chữa đề các kì', 'CK 2021.1'], type: 'single',
      prompt: 'Điều kiện nào cần thỏa mãn để có một hệ thống truyền thông kỹ thuật số tốt?',
      options: ['Tất cả các phương án đều đúng', 'Độ tin cậy cao', 'Công suất truyền thấp', 'Tốc độ truyền cao'],
      correct: 0,
      explanation: 'Hệ thống truyền thông số tốt cân bằng đồng thời: tốc độ cao, độ tin cậy cao (BER thấp) và công suất phát thấp.'
    },
    {
      id: 'mcq-ex-036', chapter: 3, sectionId: '3.3', sources: ['CK 2023.1', 'GK 2024.2'], type: 'single',
      prompt: 'Số bit dữ liệu được truyền trong một giây được gọi là:',
      options: ['Tốc độ báo hiệu dữ liệu (Data signaling rate / Tốc độ truyền dữ liệu)', 'Tốc độ điều chế', 'Mã hóa', 'Không có đáp án đúng'],
      correct: 0,
      explanation: 'Data rate / Data signaling rate ($R_b$, đơn vị bps) đo số bit dữ liệu truyền mỗi giây.'
    },
    {
      id: 'mcq-ex-037', chapter: 3, sectionId: '3.3', sources: ['GK 2024.2', 'CK 2023.1'], type: 'single',
      prompt: 'Tốc độ dữ liệu được định nghĩa là:',
      options: ['Số bit thông tin trung bình mỗi giây', 'Thông tin trên một đơn vị thời gian', 'Tỷ lệ thông tin', 'Tất cả đáp án trên'],
      correct: 3,
      explanation: 'Cả 3 cách diễn đạt (average info bits/s, info per unit time, info rate) đều định nghĩa tốc độ dữ liệu.',
      pdfErrataNote: 'Trong GK 2024.2 (#b8a95f), sinh viên chọn nhầm B và được chấm sửa lại thành D (Tất cả đáp án trên).'
    },
    {
      id: 'mcq-ex-038', chapter: 3, sectionId: '3.3', sources: ['CK 2022.1', 'GK 2022.1', 'Chữa đề các kì'], type: 'single',
      prompt: 'Tỷ lệ kí hiệu (symbol rate) cho biết:',
      options: ['Tỷ lệ nhận ký tự tối đa', 'Tốc độ truyền ký tự tối đa', 'Băng thông tối đa phân bổ', 'Giá trị ISI tối đa'],
      correct: 1,
      explanation: 'Symbol rate ($R_s = 1/T_s$, đơn vị baud) là tốc độ truyền ký hiệu.'
    },
    {
      id: 'mcq-ex-039', chapter: 3, sectionId: '3.3', sources: ['Chữa đề các kì', 'CK 2021.1'], type: 'single',
      prompt: 'Nếu tần số tín hiệu bằng $m$ lần tốc độ dòng bit $R$ thì trong một chu kỳ tín hiệu sẽ truyền được:',
      options: ['$(1/m)R$ bit', '$1/(mR)$ bit', '$mR$ bit', '$(1/m)$ bit'],
      correct: 3,
      explanation: 'Chu kỳ $T = \\frac{1}{mR}$, nên số bit truyền trong 1 chu kỳ là $R\\cdot T = \\frac{1}{m}$ bit.'
    },
    {
      id: 'mcq-ex-040', chapter: 3, sectionId: '3.6', sources: ['GK 2024.2'], type: 'single',
      prompt: 'Bản số (cardinality) của một chòm sao tín hiệu cho biết:',
      options: [
        'Số bit trên mỗi ký hiệu trong ánh xạ 1–1 sử dụng không gian Hamming ($k=\\log_2 |\\mathcal{M}|$)',
        'Độ dài của chuỗi bit và không gian Hamming',
        'Phương thức điều chế',
        'Tất cả đáp án đều đúng'
      ],
      correct: 0,
      explanation: 'Bản số $|\\mathcal{M}| = 2^k$ quyết định số bit $k = \\log_2 |\\mathcal{M}|$ trên mỗi ký hiệu.'
    },
    {
      id: 'mcq-ex-041', chapter: 3, sectionId: '3.6', sources: ['CK 2024.1'], type: 'single',
      prompt: 'Quá trình gán nhãn nhị phân (binary labelling) là quá trình:',
      options: [
        'Không xảy ra lỗi (error-free)',
        'Xảy ra lỗi nhỏ hơn phương pháp ML',
        'Xảy ra lỗi lớn hơn phương pháp ML',
        'Xảy ra lỗi tương đương phương pháp ML'
      ],
      correct: 0,
      explanation: 'Gán nhãn nhị phân là song ánh tất định 1–1 giữa từ mã bit và ký hiệu chòm sao nên hoàn toàn không gây lỗi.'
    },
    {
      id: 'mcq-ex-042', chapter: 3, sectionId: '3.6', sources: ['CK 2024.1'], type: 'single',
      prompt: 'Mã Gray được sử dụng ở đâu trong hệ thống truyền thông số?',
      options: ['Gán nhãn nhị phân (binary labelling)', 'Ánh xạ ký hiệu trong giải mã', 'Ánh xạ lên chòm sao', 'Xác định khoảng cách Hamming'],
      correct: 0,
      explanation: 'Mã Gray được dùng ở khâu gán nhãn nhị phân để hai điểm kề nhau chỉ khác nhau 1 bit.'
    },
    {
      id: 'mcq-ex-043', chapter: 3, sectionId: '3.6', sources: ['GK 2023.1 (GK1-Đề 1)'], type: 'short',
      prompt: 'Khoảng cách Hamming giữa $A=110101$ và $B=110101$ là bao nhiêu? (Và trong Đề 2: giữa $110101$ và $111011$?)',
      answer: '$0$ (Đề 1) và $3$ (Đề 2)',
      explanation: 'Đề 1 hai chuỗi giống hệt nhau nên $d_H=0$; Đề 2 khác ở vị trí 3, 4, 5 nên $d_H=3$.'
    },
    {
      id: 'mcq-ex-044', chapter: 3, sectionId: '3.8', sources: ['Chữa đề các kì', 'CK 2021.1'], type: 'single',
      prompt: '4-ASK là phương pháp điều chế mà:',
      options: [
        'Dữ liệu nhị phân được biểu diễn theo 4 mức biên độ tín hiệu',
        'Dữ liệu nhị phân được biểu diễn theo 4 mức biên độ tín hiệu cosine',
        'Dữ liệu nhị phân được biểu diễn theo 4 mức tần số',
        'Dữ liệu nhị phân được biểu diễn theo 4 mức giá trị'
      ],
      correct: 1,
      explanation: '4-ASK là điều chế thông dải trên sóng mang cosine theo 4 mức biên độ.'
    },
    {
      id: 'mcq-ex-045', chapter: 4, sectionId: '4.1', sources: ['GK 2022.1', 'CK 2022.1', 'CK 2023.1', 'CK 2023.2', 'Chữa đề các kì', 'CK 2021.1'], type: 'single',
      prompt: 'Tạp âm trong chương trình học (kênh AWGN) có tính chất gì?',
      options: ['Trắng, cộng, gaussian và ergodic', 'Trắng, cộng, gaussian', 'Trắng, cộng, gaussian và nhân tạo', 'Trắng, cộng'],
      correct: 0,
      explanation: 'Giáo trình xét mô hình tạp âm trắng, cộng, phân phối Gauss và ergodic (nếu đề không có chữ ergodic thì chọn Trắng, cộng, Gaussian).'
    },
    {
      id: 'mcq-ex-046', chapter: 4, sectionId: '4.1', sources: ['CK 2024.1', 'GK 2024.2'], type: 'single',
      prompt: 'Kênh nhiễu trắng có mật độ phổ công suất $N_0 = 2.5\\times 10^{-3}\\;\\mathrm{W/Hz}$ và băng thông $B = 4\\;\\mathrm{kHz}$. Công suất của nhiễu là:',
      options: ['$10\\;\\mathrm{W}$', '$5\\;\\mathrm{W}$', '$10\\;\\mathrm{mW}$', '$5\\;\\mathrm{mW}$'],
      correct: 0,
      explanation: '$N = N_0 B = (2.5\\times 10^{-3})\\times(4\\times 10^3) = 10\\;\\mathrm{W}$.'
    },
    {
      id: 'mcq-ex-047', chapter: 4, sectionId: '4.1', sources: ['CK 2024.1'], type: 'single',
      prompt: 'Cho mật độ phổ công suất nhiễu Gauss $N_0$ trong dải tần $f_1$ đến $f_2$ ($f_2\\ge f_1$). Công suất nhiễu $N$ là:',
      options: ['$N = 2(f_2-f_1)N_0$', '$N = (f_2-f_1)N_0/2$', '$N = (f_2-f_1)/N_0$', '$N = (f_2-f_1)N_0$'],
      correct: 3,
      explanation: 'Tích phân PSD hai phía $N_0/2$ trên $[-f_2,-f_1]\\cup[f_1,f_2]$ cho $N = (f_2-f_1)N_0$.'
    },
    {
      id: 'mcq-ex-048', chapter: 4, sectionId: '4.1', sources: ['CK 2024.1'], type: 'single',
      prompt: 'Nhiễu trắng được phân loại là:',
      options: [
        'Tín hiệu năng lượng với năng lượng bằng nhau ở mọi tần số',
        'Tín hiệu công suất với công suất tính bằng $N = N_0 B$',
        'Tín hiệu năng lượng phụ thuộc tần số',
        'Tín hiệu công suất phụ thuộc vị trí khoảng băng tần'
      ],
      correct: 1,
      explanation: 'Nhiễu trắng tồn tại vô hạn nên là tín hiệu công suất, công suất trong băng $B$ là $N = N_0 B$.'
    },
    {
      id: 'mcq-ex-049', chapter: 4, sectionId: '4.3', sources: ['CK 2023.1', 'CK 2023.2'], type: 'single',
      prompt: 'Phát biểu nào sau đây ĐÚNG với cơ sở trực chuẩn?',
      options: [
        'A: Cùng tập ĐLTT, viết theo thứ tự khác tạo ra cơ sở trực chuẩn khác',
        'B: Cùng tập ĐLTT, viết theo thứ tự khác tạo ra cùng một cơ sở trực chuẩn',
        'C: Mọi cơ sở hữu hạn chiều đều xác định được tích vô hướng để trở thành trực chuẩn',
        'Cả A và C đều đúng'
      ],
      correct: 3,
      explanation: 'Gram–Schmidt phụ thuộc thứ tự vector đầu vào (A đúng, B sai) và mọi cơ sở hữu hạn chiều đều chọn được tích vô hướng chuẩn hóa nó (C đúng).',
      pdfErrataNote: 'Trong CK 2023.2 (#3e7f3d), sinh viên chọn nhầm B; đáp án đúng là Cả A và C đều đúng.'
    },

    // --- CHƯƠNG 5 & 6 ---
    {
      id: 'mcq-ex-050', chapter: 5, sectionId: '5.1', sources: ['CK 2024.1'], type: 'single',
      prompt: 'Cho một bộ thu lý tưởng về phần cứng. Quá trình khôi phục dữ liệu tại bộ thu xảy ra lỗi ở đâu?',
      options: [
        'Quá trình xảy ra lỗi khi khôi phục lại tín hiệu điều chế đã gửi đi',
        'Quá trình xảy ra lỗi khi dùng ánh xạ ngược không gian Hamming',
        'Xảy ra lỗi ở cả hai khâu trên',
        'Bộ thu lý tưởng nên hệ thống không có lỗi'
      ],
      correct: 0,
      explanation: 'Nhiễu kênh gây lỗi khi quyết định khôi phục ký hiệu; ánh xạ ngược Hamming hoàn toàn không lỗi (error-free).',
      pdfErrataNote: 'Trong ảnh chụp CK 2024.1 (#4f), sinh viên chọn nhầm C; đáp án đúng là A.'
    },
    {
      id: 'mcq-ex-051', chapter: 5, sectionId: '5.5', sources: ['CK 2024.1'], type: 'single',
      prompt: 'Câu nào ĐÚNG về phương pháp cực đại hóa tương đồng (ML criterion) với giả thiết nguồn bit đồng xác suất chuẩn môn học?',
      options: [
        'ML có thể cho nghiệm tối ưu cục bộ nếu hệ thống quá phức tạp',
        'ML chỉ áp dụng cho kênh AWGN',
        'ML xác định xác suất lỗi nhỏ nhất mà hệ thống đạt được (khi đồng xác suất)',
        'Tùy điều kiện kênh truyền có thể có phương pháp tốt hơn ML'
      ],
      correct: 2,
      explanation: 'ML áp dụng cho mọi mô hình kênh biết $p(r|s)$ và tìm cực đại toàn cục trên tập ký hiệu hữu hạn; với nguồn đồng xác suất ML trùng MAP nên đạt lỗi nhỏ nhất. (Nếu xác suất tiên nghiệm không đều thì MAP tốt hơn ML).'
    },
    {
      id: 'mcq-ex-052', chapter: 6, sectionId: '6.2', sources: ['GK 2022.1', 'CK 2022.1', 'Chữa đề các kì'], type: 'single',
      prompt: 'Cho xung $s(t)=t/T$ trên $[0,T]$ ($0$ khác). Đáp ứng xung của bộ lọc phối hợp $h(t)$ là:',
      diagram: { type: 'mf_triangle' },
      options: [
        'Tam giác cân đối xứng trên $[0, 2T]$',
        'Tam giác vuông tăng từ $(0,0)$ đến $(T,1)$',
        'Tam giác vuông giảm tuyến tính từ $(0,1)$ về $(T,0)$ ($h(t)=1-t/T$ trên $[0,T]$)',
        'Tam giác vuông tăng trên $[-T, 0]$'
      ],
      correct: 2,
      explanation: '$h(t) = s(T-t) = 1 - \\frac{t}{T}$ trên $[0,T]$. (Hình tam giác cân ở A là đầu ra $s*h$, không phải $h(t)$).'
    },
    {
      id: 'mcq-ex-053', chapter: 6, sectionId: '6.2', sources: ['GK 2022.1', 'CK 2022.1', 'CK 2023.1', 'Chữa đề các kì'], type: 'single',
      prompt: 'Tín hiệu $s(t)=A$ khi $0\\le t\\le 1$ và $2\\le t\\le 4$ ($0$ khác) qua AWGN có PSD hai phía $N_0/2$. SNR tối đa đầu ra bộ lọc phối hợp là:',
      options: ['$6A^2/N_0$', '$2A^2/N_0$', '$4A^2/N_0$', '$A^2/N_0$'],
      correct: 0,
      explanation: 'Năng lượng $E_s = \\int_0^1 A^2 dt + \\int_2^4 A^2 dt = A^2 + 2A^2 = 3A^2 \\implies \\mathrm{SNR}_{\\max} = \\frac{2E_s}{N_0} = \\frac{6A^2}{N_0}$.'
    },
    {
      id: 'mcq-ex-054', chapter: 6, sectionId: '6.2', sources: ['GK 2022.1', 'CK 2022.1', 'Chữa đề các kì'], type: 'single',
      prompt: 'Nếu tín hiệu đầu vào $s(t) = e^{-|t|}$ được đưa qua bộ lọc thích nghi (matched filter), tín hiệu đầu ra có phổ biên độ là:',
      options: ['$\\frac{2}{1+\\omega^2}$', '$\\frac{2}{(1+\\omega^2)^2}$', '$\\frac{4}{(1+\\omega^2)^2}$', '$\\frac{1}{1+\\omega^2}$'],
      correct: 2,
      explanation: 'Phổ vào $S(\\omega)=\\frac{2}{1+\\omega^2}$; qua matched filter $H(\\omega)=S^*(\\omega)e^{-j\\omega t_0}$ cho $|Y(\\omega)| = |S(\\omega)|^2 = \\frac{4}{(1+\\omega^2)^2}$.',
      pdfErrataNote: 'CẢNH BÁO SAI NGHIÊM TRỌNG TRONG PDF: Cả Chữa đề tr.6 và CK 2022.1 tr.19 đều khoanh nhầm A ($S(\\omega)$ đầu vào) mà quên nhân với bộ lọc phối hợp $H(\\omega)$!'
    },
    {
      id: 'mcq-ex-055', chapter: 6, sectionId: '6.4', sources: ['CK 2023.1', 'CK 2023.2'], type: 'single',
      prompt: 'Hệ thống dùng chùm 512 tín hiệu xây dựng từ cơ sở trực chuẩn 2 chiều. Phát biểu nào ĐÚNG?',
      options: [
        'Không tồn tại trong thực tế vì 2 vector chỉ tạo được 2 tín hiệu',
        'Bộ thu MF cần 512 bộ lọc thông thấp',
        'Bộ thu tương quan phức tạp hơn bộ thu sử dụng bộ lọc phối hợp (vì phải dùng 512 nhánh thay vì 2 nhánh)',
        'Bộ thu MF cần 514 bộ lọc'
      ],
      correct: 2,
      explanation: 'Chòm sao 2D ($512$-QAM) chỉ cần $d=2$ bộ lọc phối hợp; bộ thu tương quan cần $m=512$ nhánh nên phức tạp hơn rất nhiều.'
    },

    // --- CHƯƠNG 7 & 8 & 9 ---
    {
      id: 'mcq-ex-056', chapter: 7, sectionId: '7.4', sources: ['CK 2024.1'], type: 'single',
      prompt: 'Cho hệ $r = hs + n$ với $n\\sim\\mathcal{N}(0, N_0/2)$, năng lượng mỗi bit $E_b$, độ suy giảm $|h|^2$. Xác suất lỗi ML của BPSK là:',
      options: [
        '$\\frac{1}{2}\\mathrm{erfc}\\!\\left(\\sqrt{\\frac{E_b}{N_0 |h|^2}}\\right)$',
        '$\\frac{1}{2}\\mathrm{erfc}\\!\\left(\\sqrt{\\frac{E_b |h|^2}{N_0}}\\right)$',
        '$\\frac{|h|^2}{2}\\mathrm{erfc}\\!\\left(\\sqrt{\\frac{E_b}{N_0}}\\right)$',
        '$\\frac{1}{2}\\mathrm{erfc}\\!\\left(|h|^2\\sqrt{\\frac{E_b}{N_0}}\\right)$'
      ],
      correct: 1,
      explanation: 'Năng lượng mỗi bit tại đầu thu giảm thành $|h|^2 E_b$, suy ra $P_e = \\frac{1}{2}\\mathrm{erfc}\\!\\left(\\sqrt{\\frac{E_b |h|^2}{N_0}}\\right)$.'
    },
    {
      id: 'mcq-ex-057', chapter: 7, sectionId: '7.4', sources: ['CK 2024.1'], type: 'single',
      prompt: 'Cho hệ nhị phân đối cực $r=s+n$. Khi $E_b \\to 0$, xác suất lỗi của hệ thống tiến tới:',
      options: ['$1$', '$1/2$', '$1/4$', '$1/8$'],
      correct: 1,
      explanation: '$\\lim_{E_b\\to 0}\\frac{1}{2}\\mathrm{erfc}(\\sqrt{E_b/N_0}) = \\frac{1}{2}\\mathrm{erfc}(0) = 1/2$.'
    },
    {
      id: 'mcq-ex-058', chapter: 7, sectionId: '7.1', sources: ['CK 2024.1'], type: 'single',
      prompt: 'Nhận định nào ĐÚNG về hiệu suất sử dụng phổ (spectral efficiency)?',
      options: [
        'Không thứ nguyên',
        'Đơn vị bps/Hz (số bit truyền trong 1 giây trên 1 đơn vị băng thông)',
        'Đơn vị bps/symbol',
        'Đơn vị bps/W'
      ],
      correct: 1,
      explanation: 'Hiệu suất sử dụng phổ $\\eta = R_b / B$ có đơn vị $\\mathrm{bps/Hz}$.'
    },
    {
      id: 'mcq-ex-059', chapter: 7, sectionId: '7.1', sources: ['CK 2023.2'], type: 'single',
      prompt: 'Hệ thống 2-PAM lý tưởng có $E_b=10^{-5}\\;\\mathrm{W\\cdot s}$ và $N_0=10^{-6}\\;\\mathrm{W/Hz}$. Tỷ số SNR của hệ thống là:',
      options: ['$26\\;\\mathrm{dB}$', '$10\\;\\mathrm{dB}$', '$14\\;\\mathrm{dB}$', '$13\\;\\mathrm{dB}$'],
      correct: 3,
      explanation: 'Với 2-PAM lý tưởng $\\eta=2 \\implies \\mathrm{SNR} = \\frac{E_b}{N_0}\\eta = 10\\times 2 = 20 \\implies 10\\log_{10}(20) \\approx 13.01\\;\\mathrm{dB}$.'
    },
    {
      id: 'mcq-ex-060', chapter: 8, sectionId: '8.1', sources: ['GK 2024.2'], type: 'single',
      prompt: 'Với cùng xác suất lỗi bit, 2-FSK trực giao kém hơn 2-PSK bao nhiêu dB?',
      options: ['$0\\;\\mathrm{dB}$', '$3\\;\\mathrm{dB}$', '$2\\;\\mathrm{dB}$', '$1\\;\\mathrm{dB}$'],
      correct: 1,
      explanation: 'Cần gấp đôi công suất: $10\\log_{10}(2) \\approx 3\\;\\mathrm{dB}$.'
    },
    {
      id: 'mcq-ex-061', chapter: 9, sectionId: '9.4', sources: ['GK 2022.1', 'CK 2022.1', 'Chữa đề các kì'], type: 'single',
      prompt: 'Ví dụ về bộ lọc thỏa mãn tiêu chí Nyquist không có ISI (lưu ý thuật ngữ chặt chẽ):',
      options: [
        'Cả bộ lọc Raised Cosine và Root Raised Cosine',
        'Bộ lọc Raised Cosine (RC)',
        'Chỉ bộ lọc Root Raised Cosine đơn lẻ',
        'Bộ lọc Cosine'
      ],
      correct: 1,
      explanation: 'Về mặt toán học chặt chẽ: CHỈ bộ lọc Raised Cosine (RC) tự thỏa mãn tiêu chuẩn Nyquist ($x(kT)=\\delta[k]$); một bộ lọc RRC đứng riêng lẻ KHÔNG thỏa Nyquist (chỉ cặp RRC phát + thu tạo thành RC mới không ISI).',
      pdfErrataNote: 'CẢNH BÁO: Trong ngân hàng đề trắc nghiệm cũ (CK 2022.1 #aa54ce & Chữa đề tr.4) đánh dấu A ("cả RC và RRC"), nhưng bản chất toán học chỉ có Raised Cosine tự thỏa Nyquist!'
    },
    {
      id: 'mcq-ex-062', chapter: 9, sectionId: '9.4', sources: ['CK 2024.1'], type: 'single',
      prompt: 'Bộ lọc phối hợp bị trễ $t_0$ và hệ thống là không nhân quả. Phát biểu nào ĐÚNG?',
      options: [
        'Tiêu chuẩn Nyquist miền tần số luôn thỏa mãn',
        'Tiêu chuẩn Nyquist miền thời gian luôn thỏa mãn',
        'Hệ thống bị ảnh hưởng bởi ISI',
        'Hệ thống không bị ảnh hưởng bởi ISI vì thời gian lấy mẫu có thể được chọn ($t_k = t_0 + kT$)'
      ],
      correct: 3,
      explanation: 'Độ trễ không nhân quả chỉ dịch nguyên vẹn đáp ứng xung đi $t_0$, nên chỉ cần dịch thời điểm lấy mẫu tương ứng sẽ không sinh ISI.'
    },
    {
      id: 'mcq-ex-063', chapter: 9, sectionId: '9.4', sources: ['CK 2024.1'], type: 'single',
      prompt: 'Nhận xét nào đúng về bộ lọc Cos nâng (Raised Cosine)?',
      options: [
        'Có hiệu suất phổ luôn tốt hơn LPF lý tưởng',
        'Có hiệu suất phổ tương đương LPF lý tưởng khi $\\alpha = 0$',
        'Tương đương LPF lý tưởng khi $\\alpha = 1$',
        'Tương đương LPF lý tưởng khi $\\alpha = 1/2$'
      ],
      correct: 1,
      explanation: 'Khi $\\alpha = 0$, Raised Cosine trở thành LPF lý tưởng.'
    },
    {
      id: 'mcq-ex-064', chapter: 9, sectionId: '9.3', sources: ['GK 2023.1 (GK2-Đề 01)', 'Chữa đề (GK2-Đề 02)'], type: 'single',
      prompt: 'Xét $x(t)=p(t)*q(t)$ ($q(t)=p(T-t)$). Nếu $X(f)$ có tần số cực đại $f_{\\max} > \\frac{1}{2T}$ thì phát biểu nào đúng?',
      options: [
        'Hệ thống chắc chắn bị ISI với mọi $x(t)$',
        'Luôn lựa chọn được hàm $x(t)$ để loại bỏ ISI (VD: Raised Cosine với $\\alpha>0$)',
        'Cả A và B đều không đúng',
        'Cả A và B đều đúng'
      ],
      correct: 1,
      explanation: 'Vì $f_{\\max} > \\frac{1}{2T}$ thỏa điều kiện cần $\\sum X(f-n/T)=T$, luôn thiết kế được bộ lọc (như RC) không ISI.'
    },
    {
      id: 'mcq-ex-065', chapter: 9, sectionId: '9.4', sources: ['GK 2023.1 (GK2-Đề 01)', 'Chữa đề (GK2-Đề 02)'], type: 'single',
      prompt: 'Bộ lọc cos nâng (Raised Cosine) với $\\alpha=0.99$ hoặc $\\alpha=0.01$ có thỏa mãn tiêu chuẩn Nyquist miền thời gian không?',
      options: ['Có', 'Không', 'Không kết luận được'],
      correct: 0,
      explanation: 'Mọi bộ lọc Raised Cosine với $0 \\le \\alpha \\le 1$ đều thỏa mãn tiêu chuẩn Nyquist không ISI.'
    },
    {
      id: 'mcq-ex-066', chapter: 9, sectionId: '9.4', sources: ['GK 2024.2', 'GK 2023.1 (GK2-Đề 01)'], type: 'single',
      prompt: 'Nếu hiệu suất phổ của hệ thống dùng LPF lý tưởng là $\\eta_{\\mathrm{id}}$ và dùng Raised Cosine/RRC hệ số $\\alpha$ là $\\eta$, tỉ số $\\frac{\\eta_{\\mathrm{id}}}{\\eta}$ bằng:',
      options: ['$\\frac{2}{1+\\alpha}$', '$2+\\alpha$', '$1+\\alpha$', '$\\frac{1}{1+\\alpha}$'],
      correct: 2,
      explanation: '$B_{\\mathrm{RC}} = (1+\\alpha)B_{\\mathrm{id}} \\implies \\frac{\\eta_{\\mathrm{id}}}{\\eta} = 1 + \\alpha$.'
    },

    // --- CHƯƠNG 10 & 11 (BÀI TẬP TÍNH TOÁN & LÝ THUYẾT ĐỀ THI) ---
    {
      id: 'mcq-ex-067', chapter: 10, sectionId: '10.1', sources: ['CK 2024.1', 'GK 2024.2'], type: 'single',
      prompt: 'Điều chế PAM và truyền dẫn băng tần cơ sở có tần số sóng mang $f_0$ bằng:',
      options: ['$f_0 = 0\\;\\mathrm{Hz}$', '$f_0 \\neq 0\\;\\mathrm{Hz}$', '$f_0 = 10\\;\\mathrm{Hz}$', '$f_0 = 50\\;\\mathrm{Hz}$'],
      correct: 0,
      explanation: 'Truyền dẫn băng tần cơ sở không dịch phổ lên sóng mang nên $f_0 = 0\\;\\mathrm{Hz}$.'
    },
    {
      id: 'mcq-ex-068', chapter: 10, sectionId: '10.5', sources: ['CK 2024.1', 'GK 2023.1 (GK2-Đề 01)'], type: 'single',
      prompt: 'Mối quan hệ băng thông giữa điều chế $m$-PAM (băng cơ sở) và $m$-PSK / $m$-ASK (thông dải) ở cùng tốc độ ký hiệu là:',
      options: [
        'Băng thông PAM bằng $1/3$ PSK',
        'Băng thông PAM gấp đôi PSK',
        'Băng thông PAM bằng một nửa PSK ($B_{\\mathrm{PAM}} = \\frac{1}{2}B_{\\mathrm{PSK}}$)',
        'Băng thông PAM gấp ba PSK'
      ],
      correct: 2,
      explanation: 'Do điều chế thông dải mang phổ đối xứng hai biên quanh $\\pm f_0$, băng thông thông dải gấp đôi băng cơ sở ở cùng tốc độ ký hiệu.'
    },
    {
      id: 'mcq-ex-069', chapter: 10, sectionId: '10.5', sources: ['CK 2023.1', 'CK 2023.2'], type: 'single',
      prompt: 'Tín hiệu điều chế ASK có băng thông so với tín hiệu băng tần cơ sở tương ứng:',
      options: ['Một nửa băng tần cơ sở', 'Bằng băng tần cơ sở', 'Gấp đôi băng tần cơ sở', 'Không có đáp án đúng'],
      correct: 2,
      explanation: 'ASK nhân sóng mang $\\cos(2\\pi f_0 t)$ tạo phổ $[f_0-W, f_0+W]$ có bề rộng $2W$.',
      pdfErrataNote: 'Trong CK 2023.2 (#42e9ea), sinh viên chọn nhầm A ("Bằng băng tần cơ sở"); đáp án đúng phải là Gấp đôi băng tần cơ sở!'
    },
    {
      id: 'mcq-ex-070', chapter: 10, sectionId: '10.4', sources: ['GK 2024.2'], type: 'single',
      prompt: 'Hệ thống tốc độ bit $M\\;\\mathrm{kbps}$, điều chế 16-PAM, bộ lọc RRC roll-off $\\alpha$. Băng thông hệ thống là:',
      options: ['$M(1+\\alpha)/8\\;\\mathrm{kHz}$', '$M(1+\\alpha)/2\\;\\mathrm{kHz}$', '$M(1+\\alpha)\\;\\mathrm{kHz}$', '$2M(1+\\alpha)/3\\;\\mathrm{kHz}$'],
      correct: 0,
      explanation: '16-PAM ($k=4$): $R_s = M/4\\;\\mathrm{kbaud} \\implies B = \\frac{R_s(1+\\alpha)}{2} = \\frac{M(1+\\alpha)}{8}\\;\\mathrm{kHz}$.'
    },
    {
      id: 'mcq-ex-071', chapter: 10, sectionId: '10.1', sources: ['GK 2023.1 (GK2-Đề 01)'], type: 'short',
      prompt: '2-PAM có $R_b = 10\\;\\mathrm{kbps}$, dùng LPF lý tưởng $\\alpha=0$. Băng thông tổng là bao nhiêu? (Nếu kênh $B=2\\;\\mathrm{kHz}$, 2-PAM, RRC $\\alpha=0.35$ thì $R_{b,\\max}$ bằng bao nhiêu?)',
      answer: '$B = 5\\;\\mathrm{kHz}$; $R_{b,\\max} \\approx 2.963\\;\\mathrm{kbps}$',
      explanation: '1) $B = R_b/2 = 5\\;\\mathrm{kHz}$. 2) $R_b = \\frac{2B}{1+\\alpha} = \\frac{4000}{1.35} \\approx 2962.96\\;\\mathrm{bps}$.'
    },
    {
      id: 'mcq-ex-072', chapter: 10, sectionId: '10.4', sources: ['GK 2023.1 (GK2-Đề 01)', 'Chữa đề (GK2-Đề 02)'], type: 'short',
      prompt: 'Trong 16-PAM chuẩn ($a[n]\\in\\{\\pm a, \\pm 3a,\\dots,\\pm 15a\\}$): (1) Khoảng cách giữa 2 mức có mã Gray `1100` và `1010`? (2) Giữa `0010` và `1010`? (3) Giữa `1100` và `1011`?',
      answer: '(1) $8a$; (2) $18a$; (3) $10a$',
      explanation: 'Đổi Gray phản xạ chuẩn sang chỉ số mức ($i=0\\dots 15$ ứng với $-15a, -13a,\\dots,+15a$): `0010` $\\to i=3$ ($-9a$); `1100` $\\to i=8$ ($+a$); `1010` $\\to i=12$ ($+9a$); `1011` $\\to i=13$ ($+11a$). Suy ra: $|9a-a|=8a$; $|9a-(-9a)|=18a$; $|11a-a|=10a$.'
    },
    {
      id: 'mcq-ex-073', chapter: 10, sectionId: '10.4', sources: ['GK 2023.1 (GK2-Đề 01)'], type: 'short',
      prompt: '8-PAM có $R_b = 16\\;\\mathrm{kbps}$ dùng LPF lý tưởng: băng thông tổng là bao nhiêu? (Và hiệu suất phổ so với RRC $\\alpha=0.5$?)',
      answer: '$B = 8/3\\;\\mathrm{kHz} \\approx 2.67\\;\\mathrm{kHz}$; $\\eta_{\\mathrm{id}}$ gấp $1.5$ lần $\\eta_{\\mathrm{RRC}}$',
      explanation: '$R_s = 16/3\\;\\mathrm{kbaud} \\implies B = R_s/2 = 8/3\\;\\mathrm{kHz}$. Tỷ số $\\eta_{\\mathrm{id}}/\\eta_{\\mathrm{RRC}} = 1+\\alpha = 1.5$.'
    },
    {
      id: 'mcq-ex-074', chapter: 10, sectionId: '10.4', sources: ['Chữa đề (GK2-Đề 02)'], type: 'short',
      prompt: '256-PAM với $E_b = 5\\cdot 10^{-5}\\;\\mathrm{W\\cdot s}$ và $N_0 = 10^{-5}\\;\\mathrm{W/Hz}$ ($E_b/N_0 = 5$). Tính xấp xỉ BER:',
      answer: '$\\mathrm{BER} \\approx 0.1185$',
      explanation: 'Thay $m=256, k=8, E_b/N_0=5$: $\\mathrm{BER} \\approx \\frac{255}{256\\times 8}\\mathrm{erfc}\\!\\left(\\sqrt{\\frac{3\\times 8}{256^2-1}\\cdot 5}\\right) = \\frac{255}{2048}\\mathrm{erfc}(0.04279) \\approx 0.1185$.'
    },
    {
      id: 'mcq-ex-075', chapter: 11, sectionId: '11.4', sources: ['CK 2023.1'], type: 'single',
      prompt: 'Hệ thống tốc độ bit $M\\;\\mathrm{kbps}$, điều chế 16-PSK, RRC roll-off $\\alpha$. Băng thông hệ thống là:',
      options: ['$2M(1+\\alpha)\\;\\mathrm{kHz}$', '$M(1+\\alpha)\\;\\mathrm{kHz}$', '$2M(1+\\alpha)/2\\;\\mathrm{kHz}$', '$M(1+\\alpha)/4\\;\\mathrm{kHz}$'],
      correct: 3,
      explanation: '16-PSK ($k=4$) là điều chế thông dải nên $B = R_s(1+\\alpha) = \\frac{M(1+\\alpha)}{4}\\;\\mathrm{kHz}$.'
    },
    {
      id: 'mcq-ex-076', chapter: 11, sectionId: '11.4', sources: ['GK 2024.2'], type: 'single',
      prompt: 'Cơ sở trực chuẩn của điều chế 8-PSK có bao nhiêu vector cơ sở?',
      options: ['$4$', '$3$', '$2$', '$1$'],
      correct: 2,
      explanation: 'Mọi $m$-PSK với $m\\ge 4$ đều nằm trong không gian tín hiệu 2D ($\\cos$ và $\\sin$).'
    },
    {
      id: 'mcq-ex-077', chapter: 11, sectionId: '11.4', sources: ['CK 2023.1'], type: 'single',
      prompt: 'Trong $m$-PSK (với năng lượng cố định), khi $m \\to \\infty$, xác suất lỗi sẽ tiến tới:',
      options: ['$1$', 'Giới hạn khác $0$ và $1$', '$0$', 'Không có đáp án đúng'],
      correct: 0,
      explanation: 'Khi $m\\to\\infty$, khoảng cách giữa các pha $2\\pi/m \\to 0$ làm xác suất nhận đúng tiến tới $0$, tức $P_e \\to 1$.'
    },
    {
      id: 'mcq-ex-078', chapter: 11, sectionId: '11.3', sources: ['Chữa đề (GK2-Đề 02)', 'GK 2023.1 (GK2-Đề 01)'], type: 'single',
      prompt: 'So sánh xác suất lỗi bit (BER) của điều chế 2-PSK và 4-PSK tại cùng $E_b/N_0$:',
      options: ['Nhỏ hơn', 'Bằng nhau', 'Lớn hơn', 'Chưa kết luận được'],
      correct: 1,
      explanation: '4-PSK (QPSK mã Gray) là tích Đề-các của hai kênh 2-PSK độc lập nên có cùng $\\mathrm{BER} = \\frac{1}{2}\\mathrm{erfc}(\\sqrt{E_b/N_0})$.'
    },
    {
      id: 'mcq-ex-079', chapter: 11, sectionId: '11.3', sources: ['GK 2023.1 (GK2-Đề 01)', 'Chữa đề (GK2-Đề 02)'], type: 'short',
      prompt: 'Trong 4-PSK: (1) Nếu pha ban đầu $s_1$ là $\\pi/5$ thì pha 3 điểm còn lại? (2) Nếu pha $s_0$ là $\\pi/6$ thì pha 3 điểm còn lại?',
      answer: '(1) $7\\pi/10,\\ 6\\pi/5,\\ 17\\pi/10$; (2) $2\\pi/3,\\ 7\\pi/6,\\ 5\\pi/3$',
      explanation: 'Cộng liên tiếp $\\frac{2\\pi}{4} = \\frac{\\pi}{2}$ vào góc pha ban đầu.'
    },
    {
      id: 'mcq-ex-080', chapter: 11, sectionId: '11.1', sources: ['Chữa đề (GK2-Đề 02)'], type: 'single',
      prompt: 'Đầu ra của bộ lọc thông thấp trong sơ đồ bộ giải điều chế 2-PSK phải được lấy mẫu vào thời điểm nào?',
      options: ['Đầu mỗi chu kỳ $T$', 'Chính giữa mỗi chu kỳ $T$', 'Cuối mỗi chu kỳ $T$', 'Thời điểm bất kỳ trong $T$'],
      correct: 2,
      explanation: 'Trên chu kỳ $[nT, (n+1)T]$, đầu ra bộ lọc phối hợp đạt cực đại tại cuối chu kỳ $t = (n+1)T$.'
    },
    {
      id: 'mcq-ex-081', chapter: 11, sectionId: '11.3', sources: ['CK 2023.2'], type: 'single',
      prompt: 'Với mức điều chế 4-PSK, phát biểu ĐÚNG về xác suất lỗi là gì? (Lưu ý lỗi in $\\mathrm{erfc}^2$ trong đề thi CK 2023.2)',
      options: [
        '$P_b = \\frac{1}{2}\\mathrm{erfc}\\!\\left(\\sqrt{\\frac{E_b}{N_0}}\\right)$ và $P_s \\approx \\mathrm{erfc}\\!\\left(\\sqrt{\\frac{E_b}{N_0}}\\right)$ (Đề in nhầm bình phương $\\mathrm{erfc}^2$)',
        '$\\frac{1}{4}\\mathrm{erfc}^2\\!\\left(\\sqrt{\\frac{2E_b}{N_0}}\\right)$',
        '$\\frac{1}{4}\\mathrm{erfc}^2\\!\\left(\\sqrt{\\frac{E_b}{2N_0}}\\right)$',
        '$\\frac{1}{4}\\mathrm{erfc}^2\\!\\left(\\sqrt{\\frac{E_b}{N_0}}\\right)$'
      ],
      correct: 0,
      explanation: 'Công thức chuẩn 4-PSK (QPSK Gray): $\\mathrm{BER}=\\frac{1}{2}\\mathrm{erfc}(\\sqrt{E_b/N_0})$ và $\\mathrm{SER}=\\mathrm{erfc}(\\sqrt{E_b/N_0}) - \\frac{1}{4}\\mathrm{erfc}^2(\\sqrt{E_b/N_0})$.',
      pdfErrataNote: 'CẢNH BÁO ĐỀ THI CK 2023.2 (#8d6652): Cả 4 phương án trên màn hình thi đều bị gõ thừa dấu bình phương `erfc²(...)` ở hàm `erfc` đầu tiên.'
    },
    {
      id: 'mcq-ex-082', chapter: 1, sectionId: '1.4', sources: ['GK 2023.1 (GK1-Đề 1)', 'GK 2023.1 (GK1-Đề 2)'], type: 'single',
      prompt: 'Lựa chọn nào sau đây KHÔNG phải là một kênh truyền trong truyền thông số?',
      options: ['Cáp đồng trục', 'Cáp quang', 'Môi trường chân không', 'Đường dẫn nhiệt'],
      correct: 3,
      explanation: 'Cáp đồng trục, cáp quang và không gian tự do/chân không đều truyền sóng điện từ/quang; đường dẫn nhiệt không phải kênh truyền thông.'
    },
    {
      id: 'mcq-ex-083', chapter: 3, sectionId: '3.3', sources: ['GK 2023.1 (GK1-Đề 1)', 'GK 2023.1 (GK1-Đề 2)'], type: 'short',
      prompt: 'Chùm tín hiệu gồm $8$ ký hiệu (Đề 1) hoặc $2$ ký hiệu (Đề 2) với phép gán nhãn 1–1 vào không gian Hamming thì mỗi dạng sóng truyền tương ứng bao nhiêu bit?',
      answer: '$3\\;\\mathrm{bit}$ (với $m=8$) và $1\\;\\mathrm{bit}$ (với $m=2$)',
      explanation: 'Số bit trên mỗi ký hiệu $k = \\log_2 m$: $\\log_2 8 = 3$, $\\log_2 2 = 1$.'
    },
    {
      id: 'mcq-ex-084', chapter: 5, sectionId: '5.1', sources: ['GK 2024.2'], type: 'single',
      prompt: 'Trong mô hình $\\underline{u}_T \\to s(t) \\to r(t)=s(t)+n(t)$, phát biểu nào sau đây ĐÚNG?',
      options: [
        'Khôi phục $s(t)$ từ $r(t)$ là quá trình không mất mát (không có lỗi).',
        'Khôi phục $\\underline{u}_T$ từ $s(t)$ là quá trình mất mát.',
        'Khôi phục $s(t)$ từ $r(t)$ là quá trình mất mát (có xác suất lỗi).',
        'Không có đáp án đúng.'
      ],
      correct: 2,
      explanation: 'Ánh xạ $\\underline{u}_T \\leftrightarrow s(t)$ là song ánh không lỗi; còn việc khôi phục $s(t)$ từ $r(t)$ chứa tạp âm ngẫu nhiên $n(t)$ luôn có xác suất sai sót.'
    },
    {
      id: 'mcq-ex-085', chapter: 3, sectionId: '3.8', sources: ['GK 2024.2'], type: 'single',
      prompt: 'ASK là kết quả của sự kết hợp giữa dịch khóa và:',
      options: ['Điều chế tương tự', 'Điều chế biên độ', 'Điều chế số', 'Không có đáp án đúng'],
      correct: 1,
      explanation: 'ASK = Amplitude Shift Keying (khóa dịch biên độ).'
    },
    {
      id: 'mcq-ex-086', chapter: 10, sectionId: '10.4', sources: ['GK 2023.1 (GK2-Đề 01)'], type: 'short',
      prompt: 'Không gian tín hiệu 256-PAM có hiệu suất công suất so với 128-PAM như thế nào (theo đơn vị dB)?',
      answer: 'Kém hơn khoảng $5.44\\;\\mathrm{dB}$ ($\\approx -5.44\\;\\mathrm{dB}$)',
      explanation: 'Vì $E_b \\propto \\frac{m^2-1}{\\log_2 m}$, tỉ số hiệu suất công suất là $10\\log_{10}\\!\\left(\\frac{(128^2-1)/7}{(256^2-1)/8}\\right) \\approx -5.44\\;\\mathrm{dB}$. (Về hiệu suất phổ thì 256-PAM lớn hơn $\\frac{8}{7}$ lần $\\approx +0.58\\;\\mathrm{dB}$).'
    },
    {
      id: 'mcq-ex-087', chapter: 11, sectionId: '11.1', sources: ['GK 2023.1 (GK2-Đề 01)'], type: 'short',
      prompt: 'Đầu ra của bộ lọc thông thấp (LPF) trong sơ đồ bộ giải điều chế 2-PSK dùng để làm gì?',
      answer: 'Loại bỏ thành phần tần số cao quanh $2f_0$ sinh ra khi nhân tín hiệu thu với sóng mang cục bộ $\\cos(2\\pi f_0 t)$, giữ lại thành phần băng cơ sở để đưa tới bộ lọc phối hợp/lấy mẫu.',
      explanation: 'Nhân $\\cos(2\\pi f_0 t)\\cdot\\cos(2\\pi f_0 t) = \\frac{1}{2}[1 + \\cos(4\\pi f_0 t)]$ tạo thành phần gấp đôi tần số $2f_0$ cần lọc bỏ.'
    },
    {
      id: 'mcq-ex-088', chapter: 10, sectionId: '10.1', sources: ['Chữa đề (GK2-Đề 02)'], type: 'short',
      prompt: '2-PAM dùng LPF lý tưởng có $R_b = 5\\;\\mathrm{kbps}$ thì hiệu suất phổ $\\eta$ là bao nhiêu? Và trên kênh $B=1\\;\\mathrm{kHz}$ thì $R_{b,\\max}$ bằng bao nhiêu?',
      answer: '$\\eta = 2\\;\\mathrm{bps/Hz}$; $R_{b,\\max} = 2000\\;\\mathrm{bps} = 2\\;\\mathrm{kbps}$',
      explanation: '$\\eta_{2\\text{-PAM, id}} = 2\\log_2 2 = 2\\;\\mathrm{bps/Hz}$ (không phụ thuộc $R_b$), suy ra $R_{b,\\max} = \\eta B = 2\\;\\mathrm{kbps}$.'
    },
    {
      id: 'mcq-ex-089', chapter: 10, sectionId: '10.4', sources: ['Chữa đề (GK2-Đề 02)', 'GK 2023.1 (GK2-Đề 01)'], type: 'short',
      prompt: '(1) 8-PAM tốc độ $R_b=8\\;\\mathrm{kbps}$ có chu kỳ ký hiệu $T$ bằng bao nhiêu? (2) 4-PAM tốc độ $R_b=8\\;\\mathrm{kbps}$: so sánh băng thông LPF lý tưởng vs RRC ($\\alpha=0.25$)?',
      answer: '(1) $T = 0.375\\;\\mathrm{ms} = 375\\;\\mu\\mathrm{s}$; (2) $B_{\\mathrm{LPF}}=2\\;\\mathrm{kHz}$, $B_{\\mathrm{RRC}}=2.5\\;\\mathrm{kHz}$ (nhỏ hơn $0.5\\;\\mathrm{kHz}$ hay bằng $80\\%$)',
      explanation: '(1) $T = \\frac{3}{8000}\\;\\mathrm{s} = 0.375\\;\\mathrm{ms}$. (2) $R_s = 8/2 = 4\\;\\mathrm{kbaud} \\implies B_{\\mathrm{LPF}}=2\\;\\mathrm{kHz},\\ B_{\\mathrm{RRC}}=2\\times 1.25 = 2.5\\;\\mathrm{kHz}$.'
    },
    {
      id: 'mcq-ex-090', chapter: 11, sectionId: '11.1', sources: ['Chữa đề (GK2-Đề 02)', 'GK 2023.1 (GK2-Đề 01)'], type: 'short',
      prompt: 'Kênh thông dải băng thông $B$ quanh $1\\;\\mathrm{GHz}$ dùng 2-PSK: (1) Với LPF lý tưởng thì $R_{b,\\max}$ bằng bao nhiêu? (2) Với RRC $\\alpha=0.5$ thì $R_{b,\\max}$ bằng bao nhiêu?',
      answer: '(1) $R_{b,\\max} = B\\;[\\mathrm{bps}]$; (2) $R_{b,\\max} = \\frac{2}{3}B\\;[\\mathrm{bps}]$',
      explanation: '2-PSK là thông dải nên $B = R_b(1+\\alpha) \\implies R_{b,\\max} = \\frac{B}{1+\\alpha}$.'
    },
    {
      id: 'mcq-ex-091', chapter: 10, sectionId: '10.2', sources: ['GK 2023.1 (GK2-Đề 01)'], type: 'short',
      prompt: 'Hệ thống 2-PAM có $E_b = 5\\cdot 10^{-6}\\;\\mathrm{W\\cdot s}$ và $N_0 = 10^{-6}\\;\\mathrm{W/Hz}$ (hoặc Đề 02: $E_b=10^{-5},\\ N_0=10^{-5}$). Tính xác suất lỗi bit $P_b$:',
      answer: '$P_b = \\frac{1}{2}\\mathrm{erfc}(\\sqrt{5}) \\approx 7.83\\times 10^{-4}$ (Đề 01); $P_b = \\frac{1}{2}\\mathrm{erfc}(1) \\approx 0.07865$ (Đề 02)',
      explanation: 'Thay trực tiếp vào $P_b = \\frac{1}{2}\\mathrm{erfc}\\!\\left(\\sqrt{\\frac{E_b}{N_0}}\\right)$.'
    },
    {
      id: 'mcq-ex-092', chapter: 10, sectionId: '10.4', sources: ['Chữa đề (GK2-Đề 02)'], type: 'single',
      prompt: 'Trong điều chế PAM, nếu giữ nguyên mức $m$ và chỉ tăng "số lượng sóng mang" (hoặc đổi tần số sóng mang đối với hệ cơ sở), tốc độ truyền bit sẽ thế nào?',
      options: ['Tăng', 'Giảm', 'Không đổi', 'Chưa kết luận được'],
      correct: 2,
      explanation: 'PAM là điều chế băng cơ sở không dùng sóng mang; tốc độ bit chỉ phụ thuộc số mức $m$ và tốc độ ký hiệu $R_s$.'
    }
  ]);
})();
