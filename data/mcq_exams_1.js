/* =========================================================
   Verified Exam MCQs (Structured 3-part feedback):
   Part 1: mcq-ex-001 .. mcq-ex-049 (Ch 1-4, 49 Qs)
   ========================================================= */
(function () {
  window.KTTT_DATA.registerMcqs([
    // --- CHƯƠNG 1 (11 Qs) ---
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
      explanation: 'Sơ đồ khối đầy đủ của một hệ thống truyền thông gồm 5 khối cơ bản: Bộ chuyển đổi đầu vào $\\to$ Bộ phát $\\to$ Kênh truyền $\\to$ Bộ thu $\\to$ Bộ chuyển đổi đầu ra.',
      basis: 'Theo sơ đồ khối tổng quát Mục 1.4, một hệ thống truyền thông hoàn chỉnh luôn đối xứng hai đầu gồm 5 khối: Input Transducer → Transmitter → Channel → Receiver → Output Transducer.',
      method: 'Kiểm tra tính <strong>đối xứng đầu–cuối</strong>: phải có đủ cặp chuyển đổi (đầu vào &amp; đầu ra), cặp xử lý truyền tin (bộ phát &amp; bộ thu) và môi trường ở giữa (kênh truyền).',
      why: '<strong>Chọn C:</strong> là phương án duy nhất liệt kê đầy đủ cả 5 khối đối xứng. Loại <strong>A</strong> (thiếu Bộ phát), <strong>B</strong> (thiếu hai Bộ chuyển đổi), và <strong>D</strong> (mô hình lõi rút gọn, thiếu cả hai Bộ chuyển đổi nên chưa "hoàn chỉnh").'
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
      explanation: 'Bộ chuyển đổi đầu vào (như micro, cảm biến) đổi tín hiệu vật lý sang tín hiệu điện trước khi đưa vào bộ phát (chuyển tương tự sang số là nhiệm vụ của ADC/mã hóa nguồn).',
      basis: 'Theo Mục 1.4, từ <em>transducer</em> chỉ thiết bị biến đổi năng lượng vật lý này sang dạng khác — ở đầu vào truyền thông là đổi đại lượng vật lý (âm thanh, ánh sáng, nhiệt độ) thành <strong>tín hiệu điện</strong> (VD: micro, camera).',
      method: 'Phân biệt rạch ròi 3 khối đầu chuỗi: Input Transducer (vật lý → điện) → Digitizer/ADC (tương tự → số) → LPF (lọc nhiễu ngoài dải).',
      why: '<strong>Chọn C:</strong> đúng chức năng vật lý của bộ chuyển đổi đầu vào. Loại <strong>A</strong> (nhiệm vụ của ADC/số hóa), <strong>B</strong> (nhiệm vụ của bộ lọc), và <strong>D</strong>.'
    },
    {
      id: 'mcq-ex-003', chapter: 1, sectionId: '1.1', sources: ['Chữa đề các kì', 'CK 2021.1'], type: 'single',
      prompt: 'Kỹ thuật truyền thông nằm chủ yếu ở tầng nào trong mô hình TCP/IP?',
      options: ['Tầng Vật lý', 'Tầng Liên kết dữ liệu', 'Không có đáp án đúng', 'Tất cả các tầng, trừ tầng ứng dụng'],
      correct: 0,
      explanation: 'Điều chế, truyền xung, giải điều chế và xử lý nhiễu kênh truyền thuộc Tầng Vật lý (Physical Layer).',
      basis: 'Theo Mục 1.1–1.2, toàn bộ các kỹ thuật biểu diễn bit thành dạng sóng điện/quang/vô tuyến, chống ISI, điều chế và lọc nhiễu AWGN hoạt động ở tầng thấp nhất — <strong>Tầng Vật lý (Physical Layer / Layer 1)</strong>.',
      method: 'Ánh xạ nội dung môn học (xung, sóng mang, dB, BER, bộ lọc phối hợp) vào đúng tầng phụ trách truyền bit thô trên đường truyền vật lý.',
      why: '<strong>Chọn A (Tầng Vật lý):</strong> đúng vị trí trong chồng giao thức TCP/IP. Loại <strong>B</strong> (tầng Liên kết dữ liệu phụ trách đóng khung frame, địa chỉ MAC, ARQ), loại <strong>C, D</strong>.'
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
      explanation: 'Truyền thông số vượt trội nhờ khả năng tái sinh tín hiệu chống tạp âm và dễ dàng áp dụng các kỹ thuật DSP hiện đại (nén, sửa lỗi, mật mã, đa truy nhập).',
      basis: 'Theo giáo trình IT4593 (Mục 1.3), hai ưu điểm tổng quát lớn nhất của truyền thông số là: (1) Kháng tạp âm (tái sinh xung ở bộ lặp); (2) Tạo thuận lợi áp dụng các kỹ thuật xử lý tín hiệu số hiện đại (nén, mã sửa lỗi, <em>và cả bảo mật</em>!).',
      method: 'So sánh mức độ bao quát giữa A và D: "ứng dụng các kỹ thuật tiên tiến trong xử lý tín hiệu" bao hàm cả nén, sửa lỗi lẫn mật mã nên <strong>A tổng quát và đầy đủ nhất</strong>.',
      why: '<strong>Chọn A:</strong> diễn đạt chuẩn xác và đầy đủ nhất theo đúng giáo trình IT4593. Loại <strong>B</strong> (ngược sự thật — hệ số phức tạp hơn!), <strong>C</strong> (nhầm: bản tin nhận không thể trung thực hơn bản tin gốc vì số hóa gây sai số lượng tử!), và <strong>D</strong> (hẹp hơn A vì bảo mật chỉ là 1 nhánh của DSP).'
    },
    {
      id: 'mcq-ex-005', chapter: 1, sectionId: '1.3', sources: ['Chữa đề các kì', 'CK 2021.1', 'GK 2024.2'], type: 'single',
      prompt: 'Nhược điểm của truyền thông kỹ thuật số là:',
      options: ['Chi phí thấp hơn', 'Phức tạp hơn', 'Cần nhiều băng thông và phức tạp hơn', 'Cần nhiều băng thông'],
      correct: 2,
      explanation: 'Truyền thông số đòi hỏi băng thông rộng hơn và mạch đồng bộ/xử lý phức tạp hơn truyền thông tương tự.',
      basis: 'Theo Mục 1.3, truyền thông số phải trả giá bằng 2 nhược điểm song hành: (1) <strong>Tốn băng thông hơn</strong> (VD: thoại $4\\;\\mathrm{kHz}$ số hóa thành $64\\;\\mathrm{kbps}$ cần ít nhất $32\\;\\mathrm{kHz}$); (2) <strong>Hệ thống và đồng bộ phức tạp hơn</strong>.',
      method: 'Khi có đáp án gộp đủ cả hai nhược điểm chính (C) so với các đáp án chỉ nêu 1 vế (B, D), luôn chọn phương án đầy đủ nhất!',
      why: '<strong>Chọn C:</strong> nêu đủ cả hai nhược điểm cốt lõi. Loại <strong>A</strong> (đó không phải nhược điểm), loại <strong>B, D</strong> (thiếu một nửa ý).'
    },
    {
      id: 'mcq-ex-006', chapter: 1, sectionId: '1.3', sources: ['Chữa đề các kì', 'CK 2021.1', 'GK 2024.2'], type: 'single',
      prompt: 'Truyền thông số thì ............ với thay đổi của môi trường.',
      options: ['không phụ thuộc', 'ít mẫn cảm', 'không có đáp án đúng', 'mẫn cảm'],
      correct: 1,
      explanation: 'Nhờ sử dụng tập mức rời rạc và khả năng tái tạo xung, truyền thông số ít nhạy cảm với thăng giáng môi trường hơn truyền thông tương tự.',
      basis: 'Theo Mục 1.3, vì máy thu số chỉ cần phân biệt tín hiệu nằm ở vùng quyết định nào trong tập hữu hạn mức (chứ không đo giá trị biên độ chính xác từng microvolt như analog), nó <strong>ít mẫn cảm</strong> hơn với biến động nhiệt độ, lão hóa linh kiện hay suy hao nhỏ.',
      method: 'Cảnh giác từ tuyệt đối <em>"không phụ thuộc"</em> (A): mưa lớn/nhiễu nặng vẫn làm tăng BER nên không thể nói hoàn toàn không phụ thuộc!',
      why: '<strong>Chọn B (ít mẫn cảm):</strong> diễn đạt chuẩn xác mức độ bền vững của truyền thông số. Loại <strong>A</strong> (quá tuyệt đối), <strong>D</strong> (đó là đặc điểm của truyền thông tương tự).'
    },
    {
      id: 'mcq-ex-007', chapter: 1, sectionId: '1.3', sources: ['GK 2023.1 (GK1-Đề 1)'], type: 'single',
      prompt: 'Khả năng kháng tạp âm của truyền thông số so với truyền thông tương tự như thế nào?',
      options: ['Truyền thông số tốt hơn', 'Truyền thông tương tự tốt hơn', 'Không kết luận được'],
      correct: 0,
      explanation: 'Truyền thông số tái tạo tín hiệu tại các bộ lặp nên không tích lũy tạp âm và hỗ trợ mã sửa lỗi.',
      basis: 'Theo Mục 1.3, hệ số dùng bộ lặp tái sinh (regenerative repeater) xóa sạch nhiễu sau từng chặng và dùng mã sửa lỗi kênh (ECC), trong khi hệ tương tự khuếch đại cả nhiễu qua từng chặng.',
      method: 'Nhớ đặc điểm ưu việt số 1 của truyền thông số là khả năng kháng tạp âm vượt trội.',
      why: '<strong>Chọn A:</strong> đúng ưu điểm kinh điển của truyền thông số. Loại <strong>B, C</strong>.'
    },
    {
      id: 'mcq-ex-008', chapter: 1, sectionId: '1.3', sources: ['GK 2024.2', 'Chữa đề các kì', 'CK 2021.1'], type: 'single',
      prompt: 'Quy trình chuyển tín hiệu (hoặc các mẫu) tương tự sang dạng số được gọi là?',
      options: ['Rời rạc hóa', 'Lượng tử hóa', 'Số hóa', 'Điều chế'],
      correct: 2,
      explanation: 'Theo ngân hàng đề IT4593 (kèm slide minh họa ở Chữa đề tr.8), toàn bộ quy trình chuyển thông tin tương tự sang chuỗi số được gọi là Số hóa (Digitization). (Lưu ý: nếu xét riêng bước ép biên độ liên tục về hữu hạn mức thì là Lượng tử hóa).',
      basis: 'Theo Mục 1.3, <strong>Số hóa (Digitization)</strong> là tên gọi của <em>cả quy trình</em> biến đổi tín hiệu tương tự thành tín hiệu số (gồm Lấy mẫu → Lượng tử hóa → Mã hóa).',
      method: 'Đọc kỹ câu hỏi: đề hỏi <em>"quy trình chuyển tín hiệu tương tự sang dạng số"</em> (toàn bộ quá trình → Số hóa), phân biệt với riêng bước làm tròn biên độ (Lượng tử hóa) hay riêng bước rời rạc thời gian (Lấy mẫu / Rời rạc hóa).',
      why: '<strong>Chọn C (Số hóa):</strong> khớp hoàn toàn cả thuật ngữ lẫn slide gốc trong Chữa đề tr.8. Loại <strong>A, B</strong> (chỉ là một công đoạn con) và <strong>D</strong> (điều chế là ánh xạ chuỗi bit sang sóng vật lý mang tin).'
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
      explanation: 'D sai (điều chế không giảm băng thông). Về vật lý cả 3 ý đầu đều đúng (ghép kênh, truyền xa, giảm kích thước ăng-ten $\\lambda/4\\propto 1/f_c$); đáp án chuẩn từ bộ câu hỏi gốc thường chọn "Cho phép sử dụng ăng-ten khả thi" (hoặc truyền xa ở GK 2024.2).',
      basis: 'Theo chứng minh kích thước ăng-ten $\\ell \\approx \\lambda/4 = c/(4f_c)$ ở Mục 1.4: truyền thẳng tiếng nói $3\\;\\mathrm{kHz}$ cần ăng-ten dài $25\\;\\mathrm{km}$; điều chế lên $1\\;\\mathrm{GHz}$ rút ngắn ăng-ten xuống còn $7.5\\;\\mathrm{cm}$!',
      method: 'Loại ngay D (điều chế thông dải làm băng thông tăng gấp đôi, không giảm!). Trong 3 lợi ích còn lại, đề thi CK 2023.1 & 2023.2 chọn điểm cốt lõi nhất về mặt bức xạ sóng vô tuyến là kích thước ăng-ten khả thi (C).',
      why: '<strong>Chọn C:</strong> nêu đúng lý do vật lý nổi bật nhất của điều chế vô tuyến (theo đáp án ngân hàng CK 2023.1–2023.2). Ghi chú: A (ghép kênh FDM) và B (truyền xa) cũng là tác dụng phụ đúng của điều chế; riêng <strong>D hoàn toàn sai</strong>.'
    },
    {
      id: 'mcq-ex-010', chapter: 1, sectionId: '1.5', sources: ['Chữa đề các kì', 'CK 2021.1'], type: 'single',
      prompt: 'Nhiệt độ hoạt động của bộ thu phải:',
      options: ['Không ảnh hưởng đến khả năng thu nhận', 'Thấp', 'Cao', 'Không có đáp án đúng'],
      correct: 1,
      explanation: 'Công suất nhiễu nhiệt tỉ lệ thuận với nhiệt độ tuyệt đối $T$: $N = kTB$ ($N_0 = kT$). Để giảm nhiễu nhiệt và tăng SNR, nhiệt độ hoạt động bộ thu phải THẤP.',
      basis: 'Theo công thức nhiễu nhiệt Johnson–Nyquist (Mục 1.5): $N_0 = kT$ [W/Hz] và $N = kTB$ [W] ($k = 1.38\\times 10^{-23}\\;\\mathrm{J/K}$, $T$ là nhiệt độ tuyệt đối [K]).',
      method: 'Truy vết tỷ lệ: $T \\downarrow \\implies N_0 \\downarrow \\implies N \\downarrow \\implies \\mathrm{SNR} = S/N \\uparrow \\implies$ chất lượng thu và dung lượng Shannon $C$ tăng!',
      why: '<strong>Chọn B (Thấp):</strong> bộ thu càng mát thì tạp âm nhiệt càng nhỏ (đó là lý do trạm vệ tinh/thiên văn vô tuyến làm lạnh bộ khuếch đại LNA!). Loại <strong>A</strong> (sai hoàn toàn công thức $N=kTB$), <strong>C</strong> (nhiệt độ cao làm nhiễu tăng vọt), và <strong>D</strong>.',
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
      basis: 'Theo Mục 1.4, trên kênh truyền thực tế tín hiệu thu $r(t)$ chịu tác động đồng thời của: <strong>tạp âm</strong> (noise ngẫu nhiên, VD nhiệt AWGN) và <strong>nhiễu</strong> (interference từ người dùng khác, thiết bị điện, sấm sét/tự nhiên).',
      method: 'Chọn phương án bao quát đủ cả hai nguồn gây suy giảm chất lượng: <em>tạp âm</em> + <em>các nguồn nhiễu</em>.',
      why: '<strong>Chọn D:</strong> đầy đủ nhất, bao hàm trọn vẹn cả A, B lẫn C. Loại <strong>A, B, C</strong> vì mỗi phương án chỉ nêu một phần nguyên nhân.',
      pdfErrataNote: 'Trong Chữa đề tr.8 bị cắt mất 2 phương án cuối; bản đầy đủ ở CK 2021.1 Q15 có đáp án đúng nhất là D.'
    },

    // --- CHƯƠNG 2 (23 Qs) ---
    {
      id: 'mcq-ex-012', chapter: 2, sectionId: '2.1', sources: ['CK 2021.1'], type: 'single',
      prompt: 'Chọn biểu diễn của tín hiệu số trong 4 đồ thị dưới đây:',
      diagram: { type: 'digital_4panels' },
      options: ['(2) và (3)', '(2) và (4)', '(2)', '(4)'],
      correct: 3,
      explanation: 'Tín hiệu số (digital signal) phải rời rạc ĐỒNG THỜI cả theo trục thời gian (đã lấy mẫu) và theo biên độ (đã lượng tử hóa về các mức lưới rời rạc) — tương ứng duy nhất hình (4). Hình (2) chỉ lượng tử hóa biên độ, thời gian vẫn liên tục.',
      basis: 'Theo ma trận phân loại 2×2 ở Mục 2.1, một tín hiệu chỉ được gọi là <strong>tín hiệu số (digital)</strong> khi rời rạc cả <strong>2 trục</strong>: thời gian (chỉ có các chấm/cột rời rạc tại $nT_s$) VÀ biên độ (chỉ nhận các mức lưới hữu hạn).',
      method: 'Kiểm tra từng hình trên cả 2 trục (Hoành = thời gian, Tung = biên độ):<br>• (1) Liên tục $t$, liên tục biên độ → Analog.<br>• (2) Liên tục $t$ (nét liền bậc thang), rời rạc biên độ → Lượng tử hóa liên tục thời gian.<br>• (3) Rời rạc $t$ (các vạch), liên tục biên độ → Rời rạc thời gian (Discrete-time).<br>• (4) Rời rạc $t$ (các vạch), rời rạc biên độ (khớp lưới) → <strong>Tín hiệu số (Digital)!</strong>',
      why: '<strong>Chọn D ((4)):</strong> duy nhất thỏa cả hai điều kiện rời rạc. Loại <strong>A, B, C</strong> vì nhầm hình (2) hoặc (3) (mới chỉ rời rạc 1 trong 2 trục) là tín hiệu số.',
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
      explanation: 'Bản tin số cấu tạo từ tập hữu hạn các ký hiệu định trước; giá chứng khoán biến thiên liên tục không bị giới hạn trong tập ký hiệu rời rạc cố định.',
      basis: 'Theo Mục 2.1, bản tin số (digital message) có giá trị nằm trong một <strong>tập ký hiệu hữu hạn</strong> (VD: chấm/gạch/trống của mã Morse; Có/Không vượt ngưỡng; các số hiển thị LED 7 thanh).',
      method: 'Đọc câu hỏi tìm phương án <strong>KHÔNG</strong> phải bản tin số — xét xem tập giá trị có hữu hạn ký hiệu rời rạc hay không.',
      why: '<strong>Chọn C:</strong> biểu đồ giá cổ phiếu về bản chất là đại lượng tương tự (liên tục theo giá trị/số thực, chỉ lấy mẫu theo ngày). Loại <strong>A</strong> (tập {chấm, gạch, nghỉ}), <strong>B</strong> (nhị phân {vượt, không vượt}), và <strong>D</strong> (đã qua ADC/hiển thị hữu hạn chữ số LED).'
    },
    {
      id: 'mcq-ex-014', chapter: 2, sectionId: '2.1', sources: ['Chữa đề các kì', 'CK 2021.1'], type: 'single',
      prompt: 'Bản tin nào sau đây là bản tin số (digital)?',
      options: ['File nhạc', 'Bản ghi hình (băng đĩa tương tự)', 'Độ đo của nhiệt kế phòng làm việc', 'Bản ghi âm thanh'],
      correct: 0,
      explanation: 'File nhạc lưu trữ dữ liệu nhị phân rời rạc; các đại lượng còn lại ở dạng tương tự liên tục.',
      basis: 'Theo Mục 2.1, tệp tin máy tính (file MP3/WAV/FLAC) được biểu diễn hoàn toàn bằng chuỗi bit nhị phân hữu hạn 0/1 nên là bản tin số điển hình.',
      method: 'Phân biệt dữ liệu lưu trên máy tính (tệp/file số hóa) với đại lượng vật lý hoặc bản ghi analog truyền thống.',
      why: '<strong>Chọn A (File nhạc):</strong> chắc chắn là bản tin số. Loại <strong>B, D</strong> (băng ghi hình/ghi âm tương tự liên tục) và <strong>C</strong> (nhiệt độ vật lý trên nhiệt kế thủy ngân thay đổi liên tục).'
    },
    {
      id: 'mcq-ex-015', chapter: 2, sectionId: '2.5', sources: ['GK 2023.1 (GK1-Đề 1)'], type: 'single',
      prompt: 'Phát biểu: "Tín hiệu tương tự là tín hiệu không lặp lại theo chu kỳ" là đúng hay sai?',
      options: ['Đúng', 'Sai'],
      correct: 1,
      explanation: 'Sai — Tín hiệu tương tự hoàn toàn có thể tuần hoàn (VD: $\\sin(2\\pi ft)$).',
      basis: 'Theo Mục 2.1 & 2.5, hai tiêu chí <em>tương tự/số</em> và <em>tuần hoàn/không tuần hoàn</em> hoàn toàn độc lập nhau.',
      method: 'Tìm ngay 1 phản ví dụ đơn giản: sóng điện lưới $220\\sqrt{2}\\sin(100\\pi t)$ vừa <strong>tương tự</strong> vừa <strong>tuần hoàn</strong> chu kỳ $20\\;\\mathrm{ms}$!',
      why: '<strong>Chọn B (Sai):</strong> vì phản ví dụ sóng sin/cos tương tự bác bỏ trực tiếp mệnh đề trên.'
    },
    {
      id: 'mcq-ex-016', chapter: 2, sectionId: '2.5', sources: ['GK 2023.1 (GK1-Đề 2)'], type: 'single',
      prompt: 'Phát biểu: "Tín hiệu số là tín hiệu luôn lặp lại theo chu kỳ" là đúng hay sai?',
      options: ['Đúng', 'Sai'],
      correct: 1,
      explanation: 'Sai — Chuỗi bit dữ liệu ngẫu nhiên không tuần hoàn.',
      basis: 'Theo Mục 2.5 & 3.3, nguồn bit dữ liệu truyền thông là chuỗi ngẫu nhiên i.i.d. (nếu lặp lại tuần hoàn thì nó hoàn toàn đoán trước được và không mang thông tin mới!).',
      method: 'Dùng phản ví dụ 1 chuỗi bit ngẫu nhiên bất kỳ (như nội dung một bức ảnh hay văn bản) → không lặp lại theo chu kỳ.',
      why: '<strong>Chọn B (Sai):</strong> vì tín hiệu số có thể tuần hoàn (như xung clock) hoặc không tuần hoàn (như dữ liệu người dùng).'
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
      explanation: 'Biến đổi Fourier thiết lập quan hệ 1–1 giữa miền thời gian và tần số, kết hợp cả hai cho cái nhìn đầy đủ về tính chất tín hiệu. (Ghi chú: trong file Chữa đề tr.1 & CK 2021.1, người học chọn đáp án D vì nhấn mạnh phổ phục vụ thiết kế bộ lọc thu).',
      basis: 'Theo Mục 2.1 & biến đổi Fourier: miền thời gian cho thấy diễn biến biên độ/năng lượng theo $t$, còn miền tần số bộc lộ băng thông/hài/thành phần phổ — hai cách biểu diễn tương đương 1–1 bổ trợ trọn vẹn cho nhau.',
      method: 'Tìm phương án bao quát <em>cả hai</em> miền thời gian lẫn tần số thay vì chỉ nói riêng miền tần số (D).',
      why: '<strong>Chọn B:</strong> đúng nhất về bản chất toán học của việc biểu diễn song hành hai miền. Loại <strong>A, C</strong> (biểu diễn tín hiệu không trực tiếp cho thông lượng hay toàn bộ đặc tính kênh), còn <strong>D</strong> chỉ nói riêng về công dụng của miền tần số.'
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
      basis: 'Theo chứng minh lược Dirac (Mục 2.1), bản sao phổ gốc $[-B, B]$ và bản sao kề $[f_s - B, f_s + B]$ bị chồng lên nhau khi và chỉ khi $f_s - B < B \\iff f_s < 2B$.',
      method: '<strong>Đọc cực kỹ câu chữ!</strong> Đề hỏi điều kiện <em>xuất hiện aliasing</em> (vi phạm Nyquist: $f_s < 2B$), KHÔNG phải điều kiện <em>tránh aliasing</em> ($f_s \\ge 2B$).',
      why: '<strong>Chọn A ($f_s < 2B$):</strong> đúng bất đẳng thức gây chồng phổ. Loại <strong>C</strong> (đây là điều kiện TRÁNH aliasing!), <strong>B</strong> (phát biểu vô nghĩa), và <strong>D</strong> (quá mơ hồ, "thưa" thế nào so với $B$ mới quyết định).',
      pdfErrataNote: 'Ảnh trang 42 của CK 2022.1 khoanh nhầm C ($f_s \\ge 2B$ là điều kiện TRÁNH aliasing, không phải điều kiện xuất hiện aliasing!).'
    },
    {
      id: 'mcq-ex-019', chapter: 2, sectionId: '2.1', sources: ['CK 2023.1'], type: 'single',
      prompt: 'Với $f_s$ là tần số lấy mẫu và $f_m$ là tần số lớn nhất của tín hiệu. Phổ tín hiệu lấy mẫu không bị chồng chéo khi và chỉ khi:',
      options: ['$f_s > f_m$', '$f_s > 0.5 f_m$', '$f_s \\le f_m$', '$f_s \\ge 2f_m$'],
      correct: 3,
      explanation: 'Điều kiện định lý lấy mẫu Nyquist–Shannon: $f_s \\ge 2f_m$.',
      basis: 'Định lý lấy mẫu Nyquist–Shannon (Mục 2.1): điều kiện không chồng phổ là $f_s \\ge 2f_m$ (với $f_m = f_{\\max}$).',
      method: 'Đối chiếu câu hỏi <em>"KHÔNG bị chồng chéo"</em> với bất đẳng thức chuẩn $f_s \\ge 2f_m$.',
      why: '<strong>Chọn D ($f_s \\ge 2f_m$):</strong> đúng điều kiện cần và đủ của định lý Nyquist–Shannon. Loại <strong>A, B, C</strong> vì đều nhỏ hơn $2f_m$ nên đều dẫn tới chồng phổ aliasing.'
    },
    {
      id: 'mcq-ex-020', chapter: 2, sectionId: '2.1', sources: ['CK 2023.1', 'CK 2023.2'], type: 'single',
      prompt: 'Cho tín hiệu $s(t) = 1 + \\sin(3000\\pi t) + \\cos(5000\\pi t)$. Chu kỳ lấy mẫu Nyquist $T_N$ và tốc độ lấy mẫu Nyquist $f_N$ là:',
      options: ['$T_N = 0.2\\;\\mathrm{ms}\\ (f_N = 5000\\;\\mathrm{Hz})$', '$T_N = 0.4\\;\\mathrm{ms}\\ (f_N = 2500\\;\\mathrm{Hz})$', '$T_N = 0.3\\;\\mathrm{ms}$', '$T_N = 0.1\\;\\mathrm{ms}$'],
      correct: 0,
      explanation: 'Các tần số thành phần: $0$, $1500\\;\\mathrm{Hz}$ và $2500\\;\\mathrm{Hz} \\implies f_{\\max}=2500\\;\\mathrm{Hz} \\implies f_N = 5000\\;\\mathrm{Hz}$ và $T_N = 1/5000 = 0.2\\;\\mathrm{ms}$.',
      basis: 'Theo Mục 2.1 & 2.5: tần số góc $\\Omega = 2\\pi f \\implies f = \\Omega / (2\\pi)$; tốc độ Nyquist $f_N = 2f_{\\max}$ và chu kỳ Nyquist $T_N = 1/f_N$.',
      method: 'Bước 1: Đọc tần số: hằng số $1 \\to 0\\;\\mathrm{Hz}$; $3000\\pi/(2\\pi) = 1500\\;\\mathrm{Hz}$; $5000\\pi/(2\\pi) = 2500\\;\\mathrm{Hz}$.<br>Bước 2: $f_{\\max} = 2500\\;\\mathrm{Hz} \\implies f_N = 2\\times 2500 = 5000\\;\\mathrm{Hz}$.<br>Bước 3: $T_N = \\frac{1}{5000}\\;\\mathrm{s} = 0.2\\times 10^{-3}\\;\\mathrm{s} = 0.2\\;\\mathrm{ms}$.',
      why: '<strong>Chọn A:</strong> đúng cả $T_N = 0.2\\;\\mathrm{ms}$ lẫn $f_N = 5000\\;\\mathrm{Hz}$. Loại <strong>B</strong> (quên nhân 2 vào $f_{\\max}$), loại <strong>C, D</strong> (sai tính toán hoặc chia thừa 2 lần nữa).'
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
      basis: 'Theo chứng minh Mục 2.6: hai lớp tín hiệu năng lượng ($0 < E < \\infty$) và tín hiệu công suất ($0 < P < \\infty$) rời nhau nhưng <strong>KHÔNG phủ kín toàn bộ không gian tín hiệu</strong>.',
      method: 'Nhớ 2 phản ví dụ kinh điển: (1) $x(t) = t$ hay $e^t u(t)$ có $E = P = \\infty$; (2) $x(t) \\equiv 0$ có $E = P = 0$. Cả hai không thuộc lớp nào!',
      why: '<strong>Chọn D:</strong> đúng hoàn toàn bản chất toán học. Loại <strong>A</strong> (bị bác bỏ bởi $x(t)=t$), <strong>B</strong> (năng lượng phải dương $0 &lt; E &lt; \\infty$), và <strong>C</strong> (hai tập rời nhau tuyệt đối vì $E &lt; \\infty \\implies P=0$).',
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
      explanation: 'Tín hiệu tuần hoàn hữu hạn khác $0$ luôn có $0 < P < \\infty$ và $E = \\infty$ nên là tín hiệu công suất.',
      basis: 'Theo bảng phân loại Mục 2.6, mọi tín hiệu tuần hoàn khác $0$ và khả tích bình phương trên một chu kỳ (VD: $A\\cos(2\\pi f_0 t)$) đều có $E=\\infty$ và $0 &lt; P &lt; \\infty$.',
      method: 'Dùng sóng $\\sin(2\\pi f_0 t)$ để bác bỏ nhanh: không hội tụ (loại A), không phân kỳ tới $\\infty$ (loại D), và không thể đồng thời là năng lượng (loại C).',
      why: '<strong>Chọn B:</strong> đúng định nghĩa và ví dụ chuẩn của tín hiệu công suất. Loại <strong>A, C, D</strong>.'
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
      explanation: 'Để $\\int_{-\\infty}^{\\infty} |g(t)|^2 dt < \\infty$, biên độ các tín hiệu vật lý suy giảm về $0$ khi $|t|\\to\\infty$.',
      basis: 'Theo điều kiện hội tụ của tích phân suy rộng $\\int_{-\\infty}^{\\infty} |g(t)|^2\\,dt < \\infty$ (Mục 2.6), các tín hiệu vật lý thông thường liên tục đều phải có $\\lim_{|t|\\to\\infty} g(t) = 0$.',
      method: 'Đối chiếu các xung năng lượng chuẩn: $P_T(t)$, $e^{-a|t|}$, $e^{-t^2}$, $\\mathrm{sinc}(t/T)$ — tất cả đều tiệm cận về $0$ khi $|t|\\to\\infty$!',
      why: '<strong>Chọn B:</strong> đúng tính chất của tín hiệu năng lượng vật lý. Loại <strong>A</strong> ($e^{-t^2}$ liên tục khắp $\\mathbb{R}$!) và <strong>C</strong> (nếu biên độ không giới hạn thì tích phân phân kỳ).'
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
      explanation: 'Định lý Parseval bảo toàn tổng năng lượng giữa miền thời gian và miền tần số.',
      basis: 'Theo Định lý Parseval (Mục 2.6), biến đổi Fourier theo tần số $f$ [Hz] là phép biến đổi unita bảo toàn năng lượng: $\\int_{-\\infty}^{\\infty} |x(t)|^2\\,dt = \\int_{-\\infty}^{\\infty} |X(f)|^2\\,df$.',
      method: 'Chú ý bảo toàn là đẳng thức của <strong>tổng tích phân</strong> toàn miền, chứ không phải so sánh từng điểm $(t, f)$ riêng lẻ!',
      why: '<strong>Chọn C:</strong> đúng phát biểu chuẩn của định lý Parseval. Loại <strong>A</strong> (sai cơ bản), <strong>B, D</strong> (so sánh từng điểm vô nghĩa — ví dụ $\\delta(t)$ hoặc $\\mathrm{rect}(t)$ dễ bác bỏ).'
    },
    {
      id: 'mcq-ex-025', chapter: 2, sectionId: '2.6', sources: ['GK 2023.1 (GK1-Đề 1)'], type: 'short',
      prompt: 'Xác định năng lượng của tín hiệu $g(t) = 5\\sin(2\\pi f t + \\pi/2)$.',
      answer: '$E = \\infty$',
      explanation: 'Với mọi $f\\in\\mathbb{R}$, $g(t)$ là tín hiệu tuần hoàn/hằng khác $0$ ($P = 12.5$ nếu $f\\neq 0$, $P=25$ nếu $f=0$) nên năng lượng $E = \\infty$.',
      basis: 'Theo Mục 2.6, mọi tín hiệu tuần hoàn (hoặc hằng số) khác $0$ đều kéo dài vô hạn trên $(-\\infty, +\\infty)$ với công suất dương hữu hạn nên năng lượng toàn phần luôn phân kỳ.',
      method: 'Xét đủ 2 trường hợp của tham số $f$: (1) Nếu $f \\neq 0$: $P = A^2/2 = 25/2 = 12.5 > 0 \\implies E = \\infty$; (2) Nếu $f = 0$: $g(t) = 5\\sin(\\pi/2) = 5$ (hằng số) $\\implies P = 25 > 0 \\implies E = \\infty$.',
      why: '<strong>Kết luận $E = \\infty$:</strong> dù $f = 0$ hay $f \\neq 0$, công suất trung bình luôn dương hữu hạn ($12.5$ hoặc $25$) nên tích phân năng lượng trên $(-\\infty, +\\infty)$ đều bằng $+\\infty$.'
    },
    {
      id: 'mcq-ex-026', chapter: 2, sectionId: '2.6', sources: ['GK 2023.1 (GK1-Đề 2)'], type: 'short',
      prompt: 'Xác định công suất trung bình của tín hiệu $g(t) = 3\\sin(2\\pi f t + \\pi/4)$.',
      answer: '$P = 4.5$ (tức $9/2$)',
      explanation: 'Với $f\\neq 0$: $P = \\frac{A^2}{2} = \\frac{3^2}{2} = 4.5$. (Kể cả khi $f=0$ thì $g(t) = \\frac{3\\sqrt{2}}{2} \\implies P = 4.5$).',
      basis: 'Theo bảng công suất chuẩn Mục 2.6, công suất trung bình của sóng sin/cos biên độ $A$ không phụ thuộc vào pha đầu $\\theta$ hay tần số $f\\neq 0$: $P = A^2/2$.',
      method: 'Thay $A = 3$: $P = \\frac{3^2}{2} = \\frac{9}{2} = 4.5$. Kiểm chứng thêm trường hợp đặc biệt $f = 0$: $g(t) = 3\\sin(\\pi/4) = \\frac{3}{\\sqrt{2}} \\implies P = \\left(\\frac{3}{\\sqrt{2}}\\right)^2 = 4.5$ (trùng khớp thật đẹp!).',
      why: '<strong>Kết luận $P = 4.5$ ($9/2$):</strong> đúng cho <em>mọi</em> $f \\in \\mathbb{R}$, nhờ pha đầu $\\pi/4$ nên kể cả ở $f=0$ vẫn đúng $4.5$!'
    },
    {
      id: 'mcq-ex-027', chapter: 2, sectionId: '2.6', sources: ['GK 2023.1 (GK1-Đề 1)'], type: 'single',
      prompt: 'Tín hiệu $x(t) = -\\frac{1}{3}t + 1$ với $0\\le t\\le 3$ ($0$ ngoài) có phải là tín hiệu năng lượng không?',
      options: ['Có', 'Không'],
      correct: 0,
      explanation: '$E = \\int_0^3 (-t/3 + 1)^2 dt = 1 \\in (0, \\infty)$ và $P=0$, nên là tín hiệu năng lượng.',
      basis: 'Theo Mục 2.6, một tín hiệu bị chặn khác $0$ và chỉ tồn tại trên khoảng hữu hạn $[0, 3]$ luôn có $0 < E < \\infty$ (tín hiệu năng lượng) và $P = 0$.',
      method: 'Tính tích phân kiểm chứng: đặt $u = 1 - t/3$ ($du = -dt/3$): $E = \\int_0^3 (1-t/3)^2\\,dt = 3\\int_0^1 u^2\\,du = 3\\cdot\\frac{1}{3} = 1 \\in (0, \\infty)$.',
      why: '<strong>Chọn A (Có):</strong> vì $E = 1$ dương hữu hạn. Loại <strong>B</strong>.'
    },
    {
      id: 'mcq-ex-028', chapter: 2, sectionId: '2.6', sources: ['GK 2023.1 (GK1-Đề 2)'], type: 'single',
      prompt: 'Tín hiệu $x(t) = \\frac{1}{3}t + 1$ với $0\\le t\\le 3$ ($0$ ngoài) có phải là tín hiệu công suất không?',
      options: ['Có', 'Không'],
      correct: 1,
      explanation: 'Tín hiệu chỉ khác $0$ trên $[0,3]$ nên $E = 7 < \\infty \\implies P = 0$, không phải tín hiệu công suất.',
      basis: 'Theo chứng minh tính rời nhau Mục 2.6: mọi tín hiệu năng lượng ($0 < E < \\infty$) đều có công suất trung bình $P = \\lim_{T\\to\\infty} E/T = 0$, nên <em>không thể</em> là tín hiệu công suất.',
      method: 'Tính nhanh năng lượng trên $[0, 3]$: $E = \\int_0^3 (t/3 + 1)^2\\,dt = 3\\int_1^2 u^2\\,du = [u^3]_1^2 = 8 - 1 = 7 < \\infty \\implies P = 0$.',
      why: '<strong>Chọn B (Không):</strong> vì $E = 7$ hữu hạn nên $P = 0 \\notin (0, \\infty)$. Loại <strong>A</strong>.'
    },
    {
      id: 'mcq-ex-029', chapter: 2, sectionId: '2.8', sources: ['GK 2023.1 (GK1-Đề 1)'], type: 'short',
      prompt: 'Tín hiệu $x(t)$ là tam giác vuông trên $[0,3]$ ($x(0)=1, x(3)=0$). Xác định hàm $y(t)$ (tam giác vuông trên $[-2/3, 1/3]$ với $y(-2/3)=0, y(1/3)=1$) theo $x(t)$:',
      diagram: { type: 'time_tri_de1' },
      answer: '$y(t) = x(1 - 3t)$',
      explanation: 'Thay 2 điểm mút: $t=1/3 \\implies 1-3(1/3)=0 \\implies y(1/3)=x(0)=1$; $t=-2/3 \\implies 1-3(-2/3)=3 \\implies y(-2/3)=x(3)=0$.',
      basis: 'Theo quy tắc 2 điểm mút (Mục 2.8), phép biến đổi tuyến tính $y(t) = x(at + b)$ ánh xạ hai mút tương ứng cùng tung độ bằng hệ phương trình bậc nhất 2 ẩn $(a, b)$.',
      method: 'Lập hệ phương trình từ 2 cặp điểm cùng tung độ:<br>• Tung độ $1$: $a\\cdot\\frac{1}{3} + b = 0$<br>• Tung độ $0$: $a\\cdot\\left(-\\frac{2}{3}\\right) + b = 3$<br>Trừ vế theo vế: $a\\cdot(1) = -3 \\implies \\mathbf{a = -3}$. Thay lại: $-1 + b = 0 \\implies \\mathbf{b = 1}$. Vậy $y(t) = x(-3t + 1) = x(1 - 3t)$.',
      why: '<strong>Kết luận $y(t) = x(1 - 3t)$:</strong> kiểm tra lại độ rộng $\\frac{3}{|a|} = \\frac{3}{3} = 1 = \\frac{1}{3} - (-\\frac{2}{3})$ ✓ và hình bị lật ngược ($a=-3<0$) đúng hoàn toàn với đồ thị!'
    },
    {
      id: 'mcq-ex-030', chapter: 2, sectionId: '2.8', sources: ['GK 2023.1 (GK1-Đề 2)'], type: 'short',
      prompt: 'Tín hiệu $x(t)$ là tam giác vuông trên $[0,3]$ ($x(0)=1, x(3)=0$). Xác định hàm $y(t)$ (tam giác giảm từ $(-1,1)$ về $(1/2,0)$) theo $x(t)$:',
      diagram: { type: 'time_tri_de2' },
      answer: '$y(t) = x(2t + 2)$',
      explanation: 'Thay 2 điểm mút: $t=-1 \\implies 2(-1)+2=0 \\implies y(-1)=x(0)=1$; $t=1/2 \\implies 2(1/2)+2=3 \\implies y(1/2)=x(3)=0$.',
      basis: 'Áp dụng quy tắc 2 điểm mút cho phép biến đổi trục thời gian $y(t) = x(at + b)$ (Mục 2.8).',
      method: 'Lập hệ phương trình cho 2 đỉnh tương ứng:<br>• Tung độ $1$: $a(-1) + b = 0$<br>• Tung độ $0$: $a\\left(\\frac{1}{2}\\right) + b = 3$<br>Trừ vế dưới cho vế trên: $\\frac{3}{2}a = 3 \\implies \\mathbf{a = 2}$. Suy ra $\\mathbf{b = 2}$. Vậy $y(t) = x(2t + 2)$.',
      why: '<strong>Kết luận $y(t) = x(2t + 2)$:</strong> kiểm tra độ rộng mới $\\frac{3}{2} = \\frac{1}{2} - (-1)$ ✓ và chiều dốc giữ nguyên ($a=2>0$) đúng với đồ thị!'
    },
    {
      id: 'mcq-ex-031', chapter: 2, sectionId: '2.8', sources: ['GK 2023.1 (GK1-Đề 1)'], type: 'short',
      prompt: 'Cho $x(t)=2$ trên $[1/2, 3]$ ($0$ khác). Giá trị lớn nhất của tích chập $y(t) = x(t)*x(t)$ là bao nhiêu?',
      answer: '$10$',
      explanation: 'Độ rộng xung chữ nhật $W = 3 - 0.5 = 2.5$, biên độ $A=2 \\implies \\max(x*x) = A^2 W = 4\\times 2.5 = 10$ (đạt tại $t=3.5$).',
      basis: 'Theo Mục 2.8, tích chập $y(t) = \\int x(\\tau)x(t-\\tau)\\,d\\tau$ đạt cực đại khi $x(\\tau)$ và $x(t-\\tau)$ chồng khít hoàn toàn lên nhau — với xung chữ nhật rộng $W$, biên độ $A$, giá trị cực đại là $A^2 W$.',
      method: 'Bước 1: Độ rộng xung $W = 3 - 0.5 = 2.5$.<br>Bước 2: Đỉnh tích chập $= A^2 W = 2^2 \\times 2.5 = 4 \\times 2.5 = 10$. (Vị trí đạt đỉnh: $t = 2\\times t_{\\text{tâm}} = 2\\times 1.75 = 3.5$).',
      why: '<strong>Kết luận $10$:</strong> chính bằng diện tích của hàm $x^2(\\tau)$ (cũng đúng bằng năng lượng $E_x$ của xung $x$!).'
    },
    {
      id: 'mcq-ex-032', chapter: 2, sectionId: '2.8', sources: ['GK 2023.1 (GK1-Đề 2)'], type: 'short',
      prompt: 'Cho $x(t)=3$ trên $[1, 5]$ ($0$ khác). Giá trị lớn nhất của tích chập $y(t) = x(t)*x(t)$ là bao nhiêu?',
      answer: '$36$',
      explanation: 'Độ rộng $W = 5 - 1 = 4$, biên độ $A=3 \\implies \\max(x*x) = A^2 W = 9\\times 4 = 36$.',
      basis: 'Theo Mục 2.8, với xung chữ nhật thực $x(t)$ biên độ $A$, độ rộng $W$, giá trị cực đại của $x*x$ bằng năng lượng $E_x = A^2 W$ (tại $t = t_{\\text{đầu}} + t_{\\text{cuối}} = 6$).',
      method: 'Tính $W = 5 - 1 = 4$, rồi tính $A^2 W = 3^2 \\times 4 = 9 \\times 4 = 36$.',
      why: '<strong>Kết luận $36$:</strong> đúng giá trị chồng lấn cực đại của hai xung chữ nhật cao $3$ rộng $4$.'
    },
    {
      id: 'mcq-ex-033', chapter: 2, sectionId: '2.7', sources: ['CK 2024.1'], type: 'single',
      prompt: 'Cho biến ngẫu nhiên $X\\sim\\mathcal{N}(\\mu,\\sigma^2)$. Đặt $Z = 3X$. Kỳ vọng và phương sai của $Z$ là:',
      options: ['$3\\mu$ và $9\\sigma^2$', '$3\\mu$ và $3\\sigma^2$', '$\\mu$ và $3\\sigma^2$', '$\\mu$ và $9\\sigma^2$'],
      correct: 0,
      explanation: '$\\mathbb{E}[3X]=3\\mu$ và $\\mathrm{Var}(3X)=3^2\\mathrm{Var}(X)=9\\sigma^2$.',
      basis: 'Theo tính chất phép biến đổi affine $Z = aX + c$ ở Mục 2.7: $\\mathbb{E}[aX+c] = a\\mathbb{E}[X]+c$ và $\\mathrm{Var}(aX+c) = a^2\\mathrm{Var}(X)$.',
      method: 'Thay $a = 3, c = 0$: $\\mathbb{E}[3X] = 3\\mu$, $\\mathrm{Var}(3X) = 3^2\\sigma^2 = 9\\sigma^2$. (Độ lệch chuẩn nhân $3$ nên <em>phương sai</em> nhân $3^2=9$!).',
      why: '<strong>Chọn A ($3\\mu$ và $9\\sigma^2$):</strong> đúng cả kỳ vọng lẫn phương sai. Loại <strong>B</strong> (quên bình phương hệ số $3$), loại <strong>C, D</strong> (quên nhân $3$ vào kỳ vọng).'
    },
    {
      id: 'mcq-ex-034', chapter: 2, sectionId: '2.7', sources: ['CK 2024.1'], type: 'single',
      prompt: 'Cho hai biến ngẫu nhiên độc lập $X, Y \\sim \\mathcal{N}(\\mu, 1)$. Đặt $Z = 0.5(X + iY)$ với $i^2=-1$. Phương sai của $Z$ là:',
      options: ['$0.25$', '$0.5$', '$1$', '$2$'],
      correct: 1,
      explanation: '$\\mathrm{Var}(Z) = \\mathrm{Var}(0.5X) + \\mathrm{Var}(0.5Y) = 0.25(1) + 0.25(1) = 0.5$.',
      basis: 'Theo định nghĩa phương sai biến ngẫu nhiên phức (Mục 2.7): $\\mathrm{Var}(Z) = \\mathbb{E}[|Z - \\mathbb{E}[Z]|^2] = \\mathrm{Var}(\\mathrm{Re}(Z)) + \\mathrm{Var}(\\mathrm{Im}(Z))$ (đơn vị ảo $i$ khi lấy mô-đun bình phương cho $|i|^2 = +1$, KHÔNG phải $-1$!).',
      method: 'Tách phần thực và ảo: $\\mathrm{Re}(Z) = 0.5X \\implies \\mathrm{Var}=0.5^2(1)=0.25$; $\\mathrm{Im}(Z) = 0.5Y \\implies \\mathrm{Var}=0.5^2(1)=0.25$. Cộng lại: $0.25 + 0.25 = 0.5$.',
      why: '<strong>Chọn B ($0.5$):</strong> đúng tổng phương sai phần thực và phần ảo (chú ý $\\mu$ không ảnh hưởng phương sai). Loại <strong>A ($0.25$)</strong> (quên cộng phần ảo), loại <strong>C ($1$)</strong> (quên bình phương $0.5$), và <strong>D ($2$)</strong>.'
    },

    // --- CHƯƠNG 3 (10 Qs) ---
    {
      id: 'mcq-ex-035', chapter: 3, sectionId: '3.1', sources: ['GK 2022.1', 'CK 2022.1', 'Chữa đề các kì', 'CK 2021.1'], type: 'single',
      prompt: 'Điều kiện nào cần thỏa mãn để có một hệ thống truyền thông kỹ thuật số tốt?',
      options: ['Tất cả các phương án đều đúng', 'Độ tin cậy cao', 'Công suất truyền thấp', 'Tốc độ truyền cao'],
      correct: 0,
      explanation: 'Hệ thống truyền thông số tốt cân bằng đồng thời: tốc độ cao, độ tin cậy cao (BER thấp) và công suất phát thấp.',
      basis: 'Theo 6 đại lượng đặc trưng Mục 3.1, một hệ thống truyền thông số lý tưởng hướng tới tốc độ truyền $R_b$ cao, độ tin cậy cao (BER thấp) và tiêu thụ công suất phát thấp (cũng như băng thông hẹp, chi phí/trễ thấp).',
      method: 'Kiểm tra từng mục B, C, D — cả ba đều là mục tiêu mong muốn đồng thời.',
      why: '<strong>Chọn A (Tất cả đều đúng):</strong> hội tụ đầy đủ cả 3 tiêu chí vàng của hệ thống truyền thông số.'
    },
    {
      id: 'mcq-ex-036', chapter: 3, sectionId: '3.3', sources: ['CK 2023.1', 'GK 2024.2'], type: 'single',
      prompt: 'Số bit dữ liệu được truyền trong một giây được gọi là:',
      options: ['Tốc độ báo hiệu dữ liệu (Data signaling rate / Tốc độ truyền dữ liệu)', 'Tốc độ điều chế', 'Mã hóa', 'Không có đáp án đúng'],
      correct: 0,
      explanation: 'Data rate / Data signaling rate ($R_b$, đơn vị bps) đo số bit dữ liệu truyền mỗi giây.',
      basis: 'Theo Mục 3.1 & 3.3, số bit dữ liệu truyền đi trong $1$ giây là <strong>tốc độ bit / tốc độ báo hiệu dữ liệu</strong> ($R_b$, đơn vị bps), phân biệt với tốc độ ký hiệu/điều chế ($R_s$, đơn vị baud).',
      method: 'Nhận diện đơn vị "bit/giây" → Data signaling rate (khác "ký hiệu/giây" = modulation rate / symbol rate).',
      why: '<strong>Chọn A:</strong> đúng thuật ngữ chuẩn quốc tế (Data signaling rate). Loại <strong>B</strong> (tốc độ điều chế là symbol rate, tính theo baud) và <strong>C</strong> (tên khối xử lý).'
    },
    {
      id: 'mcq-ex-037', chapter: 3, sectionId: '3.3', sources: ['GK 2024.2', 'CK 2023.1'], type: 'single',
      prompt: 'Tốc độ dữ liệu được định nghĩa là:',
      options: ['Số bit thông tin trung bình mỗi giây', 'Thông tin trên một đơn vị thời gian', 'Tỷ lệ thông tin', 'Tất cả đáp án trên'],
      correct: 3,
      explanation: 'Cả 3 cách diễn đạt (average info bits/s, info per unit time, info rate) đều định nghĩa tốc độ dữ liệu.',
      basis: 'Theo ngân hàng câu hỏi tiếng Anh gốc của IT4593 (Mục 3.3), <em>Data rate</em> tương đương cả 3 cách diễn đạt: average information bits per second, information per unit time và information rate.',
      method: 'Thấy cả A, B, C đều diễn đạt cùng một ý "lượng thông tin / đơn vị thời gian" → chọn "Tất cả đáp án trên".',
      why: '<strong>Chọn D (Tất cả đáp án trên):</strong> theo đúng đáp án chấm chính thức của đề GK 2024.2 & CK 2023.1 (cả 3 cụm từ đều đồng nghĩa mô tả $R_b$).',
      pdfErrataNote: 'Trong GK 2024.2 (#b8a95f), sinh viên chọn nhầm B và được chấm sửa lại thành D (Tất cả đáp án trên).'
    },
    {
      id: 'mcq-ex-038', chapter: 3, sectionId: '3.3', sources: ['CK 2022.1', 'GK 2022.1', 'Chữa đề các kì'], type: 'single',
      prompt: 'Tỷ lệ kí hiệu (symbol rate) cho biết:',
      options: ['Tỷ lệ nhận ký tự tối đa', 'Tốc độ truyền ký tự tối đa', 'Băng thông tối đa phân bổ', 'Giá trị ISI tối đa'],
      correct: 1,
      explanation: 'Symbol rate ($R_s = 1/T_s$, đơn vị baud) là tốc độ truyền ký hiệu.',
      basis: 'Theo Mục 3.3, symbol rate $R_s = 1/T = R_b / k$ [baud hoặc sym/s] biểu thị số ký hiệu truyền đi trong 1 giây.',
      method: 'Dịch nghĩa trực tiếp cụm "symbol rate" → tốc độ truyền ký hiệu (ký tự).',
      why: '<strong>Chọn B:</strong> đúng định nghĩa symbol rate. Loại <strong>A</strong> (tốc độ nhận tối đa phụ thuộc bộ thu/kênh), <strong>C</strong> (băng thông đo bằng Hz), và <strong>D</strong> (ISI).'
    },
    {
      id: 'mcq-ex-039', chapter: 3, sectionId: '3.3', sources: ['Chữa đề các kì', 'CK 2021.1'], type: 'single',
      prompt: 'Nếu tần số tín hiệu bằng $m$ lần tốc độ dòng bit $R$ thì trong một chu kỳ tín hiệu sẽ truyền được:',
      options: ['$(1/m)R$ bit', '$1/(mR)$ bit', '$mR$ bit', '$(1/m)$ bit'],
      correct: 3,
      explanation: 'Chu kỳ $T = \\frac{1}{mR}$, nên số bit truyền trong 1 chu kỳ là $R\\cdot T = \\frac{1}{m}$ bit.',
      basis: 'Theo liên hệ cơ bản giữa tốc độ $R$ [bit/s], tần số $f = mR$ [chu kỳ/s] và chu kỳ $T = 1/f$ [s/chu kỳ] (Mục 3.3).',
      method: 'Kiểm tra thứ nguyên: $\\text{số bit / chu kỳ} = R\\;[\\mathrm{bit/s}] \\times T\\;[\\mathrm{s/chu\\ kỳ}] = R \\cdot \\frac{1}{mR} = \\frac{1}{m}\\;[\\mathrm{bit/chu\\ kỳ}]$.',
      why: '<strong>Chọn D ($1/m$ bit):</strong> duy nhất đúng cả công thức lẫn thứ nguyên (không phụ thuộc $R$!). Loại <strong>A, B, C</strong> vì còn thừa biến $R$ nên sai đơn vị.'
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
      explanation: 'Bản số $|\\mathcal{M}| = 2^k$ quyết định số bit $k = \\log_2 |\\mathcal{M}|$ trên mỗi ký hiệu.',
      basis: 'Theo Mục 3.3 & 3.6, bản số (số lượng phần tử) $m = |\\mathcal{M}|$ của chùm tín hiệu quyết định trực tiếp kích thước không gian Hamming cần ánh xạ 1–1: $k = \\log_2 m$ bit/ký hiệu.',
      method: 'Kiểm tra các ý nhiễu: biết $|\\mathcal{M}| = 4$ <em>không</em> thể biết là 4-PAM, 4-ASK hay 4-PSK (loại C!), và không biết tổng độ dài chuỗi bit dữ liệu (loại B!).',
      why: '<strong>Chọn A:</strong> đúng duy nhất ý nghĩa thông tin của bản số $|\\mathcal{M}|$. Loại <strong>B, C, D</strong>.'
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
      explanation: 'Gán nhãn nhị phân là song ánh tất định 1–1 giữa từ mã bit và ký hiệu chòm sao nên hoàn toàn không gây lỗi.',
      basis: 'Theo Mục 3.6 & 5.1, ánh xạ $e : \\mathbb{H}_k \\leftrightarrow \\mathcal{M}$ và nghịch đảo $e^{-1}$ đều là hàm song ánh tất định thực hiện trong logic số nên <strong>hoàn toàn không lỗi (error-free)</strong>.',
      method: 'Phân tách khâu chịu nhiễu kênh (giải điều chế/quyết định ML từ $r(t)=s(t)+n(t)$ → CÓ lỗi) với khâu tra bảng bit (gán nhãn/giải gán nhãn → 0 lỗi).',
      why: '<strong>Chọn A (error-free):</strong> đúng bản chất song ánh tất định. Loại <strong>B, C, D</strong> vì đều sai khi cho rằng gán nhãn nhị phân tự sinh lỗi.'
    },
    {
      id: 'mcq-ex-042', chapter: 3, sectionId: '3.6', sources: ['CK 2024.1'], type: 'single',
      prompt: 'Mã Gray được sử dụng ở đâu trong hệ thống truyền thông số?',
      options: ['Gán nhãn nhị phân (binary labelling)', 'Ánh xạ ký hiệu trong giải mã', 'Ánh xạ lên chòm sao', 'Xác định khoảng cách Hamming'],
      correct: 0,
      explanation: 'Mã Gray được dùng ở khâu gán nhãn nhị phân để hai điểm kề nhau chỉ khác nhau 1 bit.',
      basis: 'Theo Định nghĩa 8.1 (Mục 3.6 & 8.3), mã Gray là một cách chọn phép <strong>gán nhãn nhị phân (binary labelling)</strong> $e : \\mathbb{H}_k \\leftrightarrow \\mathcal{M}$ sao cho các cặp láng giềng gần nhất có $d_H = 1$.',
      method: 'Gắn đúng thuật ngữ tiếng Anh chính thức trong giáo trình IT4593: Gray code ↔ <em>Binary labelling</em>.',
      why: '<strong>Chọn A:</strong> đúng vị trí chuẩn xác của mã Gray trong sơ đồ truyền thông. Loại <strong>B, C, D</strong> vì mô tả sai hoặc không đúng khâu sử dụng.'
    },
    {
      id: 'mcq-ex-043', chapter: 3, sectionId: '3.6', sources: ['GK 2023.1 (GK1-Đề 1)'], type: 'short',
      prompt: 'Khoảng cách Hamming giữa $A=110101$ và $B=110101$ là bao nhiêu? (Và trong Đề 2: giữa $110101$ và $111011$?)',
      answer: '$0$ (Đề 1) và $3$ (Đề 2)',
      explanation: 'Đề 1 hai chuỗi giống hệt nhau nên $d_H=0$; Đề 2 khác ở vị trí 3, 4, 5 nên $d_H=3$.',
      basis: 'Theo Mục 3.6, $d_H(A, B)$ là số vị trí bit khác nhau (trọng số của $A \\oplus B$).',
      method: 'Thực hiện XOR từng vị trí bit:<br>• Đề 1: <code>110101 ⊕ 110101 = 000000</code> → $d_H = 0$.<br>• Đề 2: <code>110101 ⊕ 111011 = 001110</code> → đếm đúng <strong>3 số 1</strong> → $d_H = 3$.',
      why: '<strong>Kết luận: $0$ (Đề 1) và $3$ (Đề 2):</strong> khớp chính xác từng vị trí bit sai khác.'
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
      explanation: '4-ASK là điều chế thông dải trên sóng mang cosine theo 4 mức biên độ.',
      basis: 'Theo Mục 3.8 & 10.5, $m$-ASK có biểu thức $s_i(t) = A_i P_T(t)\\cos(2\\pi f_0 t)$ — điều chế biên độ trên <strong>sóng mang cosine</strong> (khác $m$-PAM không có sóng mang!).',
      method: 'So sánh câu A và B: câu A mô tả chung chung (có thể là 4-PAM!), còn câu B nêu chính xác sóng mang <em>cosine</em> của 4-ASK.',
      why: '<strong>Chọn B:</strong> chính xác và phân biệt rõ 4-ASK (thông dải, sóng mang cosine) với 4-PAM (băng cơ sở). Loại <strong>A</strong> (thiếu sóng mang cosine), <strong>C</strong> (4-FSK), và <strong>D</strong> (quá mơ hồ).'
    },

    // --- CHƯƠNG 4 (5 Qs) ---
    {
      id: 'mcq-ex-045', chapter: 4, sectionId: '4.1', sources: ['GK 2022.1', 'CK 2022.1', 'CK 2023.1', 'CK 2023.2', 'Chữa đề các kì', 'CK 2021.1'], type: 'single',
      prompt: 'Tạp âm trong chương trình học (kênh AWGN) có tính chất gì?',
      options: ['Trắng, cộng, gaussian và ergodic', 'Trắng, cộng, gaussian', 'Trắng, cộng, gaussian và nhân tạo', 'Trắng, cộng'],
      correct: 0,
      explanation: 'Giáo trình xét mô hình tạp âm trắng, cộng, phân phối Gauss và ergodic (nếu đề không có chữ ergodic thì chọn Trắng, cộng, Gaussian).',
      basis: 'Theo Mục 4.1, giáo trình IT4593 giả thiết tạp âm nhiệt trong kênh AWGN thỏa đầy đủ 4 tính chất: (1) Trắng ($G_n(f)=N_0/2$); (2) Cộng ($r=s+n$); (3) Gaussian (theo CLT); (4) Dừng và <strong>ergodic</strong>.',
      method: 'Trong các câu hỏi đề thi gốc IT4593 có xuất hiện đáp án kèm chữ <em>"ergodic"</em>, luôn chọn phương án đầy đủ cả 4 tính chất (A).',
      why: '<strong>Chọn A:</strong> nêu đầy đủ nhất 4 tính chất giả thiết của tạp âm trong giáo trình. Loại <strong>B, D</strong> (thiếu tính ergodic), và <strong>C</strong> (nhiễu nhiệt là tự nhiên, không phải nhân tạo).'
    },
    {
      id: 'mcq-ex-046', chapter: 4, sectionId: '4.1', sources: ['CK 2024.1', 'GK 2024.2'], type: 'single',
      prompt: 'Kênh nhiễu trắng có mật độ phổ công suất $N_0 = 2.5\\times 10^{-3}\\;\\mathrm{W/Hz}$ và băng thông $B = 4\\;\\mathrm{kHz}$. Công suất của nhiễu là:',
      options: ['$10\\;\\mathrm{W}$', '$5\\;\\mathrm{W}$', '$10\\;\\mathrm{mW}$', '$5\\;\\mathrm{mW}$'],
      correct: 0,
      explanation: '$N = N_0 B = (2.5\\times 10^{-3})\\times(4\\times 10^3) = 10\\;\\mathrm{W}$.',
      basis: 'Theo Mục 4.1, công suất nhiễu trắng trong băng thông dương $B$ [Hz] (ứng với PSD một phía $N_0$ hoặc tích phân PSD hai phía $N_0/2$ trên độ rộng $2B$) là $N = N_0 B$ [W].',
      method: 'Chú ý triệt tiêu mũ $10^{-3}\\times 10^3 = 1$: $N = (2.5 \\times 10^{-3}) \\times (4 \\times 10^3) = 2.5 \\times 4 = 10\\;\\mathrm{W}$.',
      why: '<strong>Chọn A ($10\\;\\mathrm{W}$):</strong> đúng cả trị số lẫn đơn vị W. Loại <strong>B ($5\\;\\mathrm{W}$)</strong> (bẫy chia nhầm 2 lần nữa: lấy $N_0/2 \\times B$ mà quên trục âm!), loại <strong>C, D</strong> (sai đơn vị mW).'
    },
    {
      id: 'mcq-ex-047', chapter: 4, sectionId: '4.1', sources: ['CK 2024.1'], type: 'single',
      prompt: 'Cho mật độ phổ công suất nhiễu Gauss $N_0$ trong dải tần $f_1$ đến $f_2$ ($f_2\\ge f_1$). Công suất nhiễu $N$ là:',
      options: ['$N = 2(f_2-f_1)N_0$', '$N = (f_2-f_1)N_0/2$', '$N = (f_2-f_1)/N_0$', '$N = (f_2-f_1)N_0$'],
      correct: 3,
      explanation: 'Tích phân PSD hai phía $N_0/2$ trên $[-f_2,-f_1]\\cup[f_1,f_2]$ cho $N = (f_2-f_1)N_0$.',
      basis: 'Theo Mục 4.1, băng thông dương của dải tần là $B = f_2 - f_1$; tích phân mật độ phổ hai phía $G_n(f)=N_0/2$ trên cả nhánh dương $[f_1, f_2]$ lẫn nhánh âm $[-f_2, -f_1]$ cho $N = 2\\cdot\\frac{N_0}{2}(f_2-f_1) = N_0(f_2-f_1)$.',
      method: 'Tính nhanh: $N = N_0 B$ với $B = f_2 - f_1 \\implies N = (f_2-f_1)N_0$.',
      why: '<strong>Chọn D:</strong> đúng công thức chuẩn và đúng thứ nguyên $[\\mathrm{Hz}\\cdot\\mathrm{W/Hz} = \\mathrm{W}]$. Loại <strong>A</strong> (nhân dư 2), <strong>B</strong> (bỏ sót nhánh tần số âm), và <strong>C</strong> (sai thứ nguyên).'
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
      explanation: 'Nhiễu trắng tồn tại vô hạn nên là tín hiệu công suất, công suất trong băng $B$ là $N = N_0 B$.',
      basis: 'Theo Mục 2.6 & 4.1, nhiễu nhiệt tồn tại liên tục suốt thời gian hoạt động nên năng lượng vô hạn (là <strong>tín hiệu công suất</strong>), và do PSD phẳng $N_0/2$ nên công suất trong mọi băng thông độ rộng $B$ đều bằng $N = N_0 B$ (không phụ thuộc vị trí $f_1, f_2$!).',
      method: 'Loại ngay A, C (không phải tín hiệu năng lượng); so sánh B vs D dựa vào tính <em>phẳng</em> của phổ nhiễu trắng.',
      why: '<strong>Chọn B:</strong> đúng cả phân loại lẫn công thức $N=N_0 B$. Loại <strong>A, C</strong> (sai loại tín hiệu) và <strong>D</strong> (vì PSD phẳng nên công suất chỉ phụ thuộc <em>bề rộng</em> $B = f_2-f_1$, không phụ thuộc vị trí dải tần!).'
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
      basis: 'Theo phản ví dụ Gram–Schmidt ở Mục 4.3: thứ tự đầu vào làm đổi hàm cơ sở đầu tiên $b_1 = s_1/\\|s_1\\|$ nên đổi cả hệ trực chuẩn (A đúng, B sai). Đồng thời trong đại số tuyến tính, cho bất kỳ cơ sở $P$ nào của không gian $V$, đặt tích vô hướng $\\langle x, y\\rangle_G = x^T (P^{-1})^T P^{-1} y$ sẽ biến cơ sở đó thành trực chuẩn (C đúng).',
      method: 'Thử phản ví dụ 2D $\\mathbf{s}_1=(1,0),\\ \\mathbf{s}_2=(1,1)$ để bác bỏ B và xác nhận A; xác nhận C là định lý tồn tại của tích vô hướng trên không gian hữu hạn chiều.',
      why: '<strong>Chọn D (Cả A và C đều đúng):</strong> đúng cả hai mệnh đề toán học. Loại <strong>B</strong> (sai trực tiếp với phản ví dụ thứ tự Gram–Schmidt), loại <strong>A, C</strong> đơn lẻ vì bỏ sót vế đúng còn lại.',
      pdfErrataNote: 'Trong CK 2023.2 (#3e7f3d), sinh viên chọn nhầm B; đáp án đúng là Cả A và C đều đúng.'
    }
  ]);
})();
