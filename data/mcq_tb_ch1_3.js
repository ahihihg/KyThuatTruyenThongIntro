/* =========================================================
   Verified MCQs (Structured 3-part feedback):
   Textbook Ch 1-3 + Quiz 2025.1 Ch 1-3 (56 Qs)
   ========================================================= */
(function () {
  window.KTTT_DATA.registerMcqs([
    // ================= CHƯƠNG 1 (19 Qs) =================
    {
      id: 'mcq-tb-1-1', chapter: 1, sectionId: '1.3', sources: ['Giáo trình IT4593', 'Quiz 2025.1'], type: 'single',
      prompt: 'Tín hiệu rời rạc là tín hiệu có:',
      options: [
        'Thời gian liên tục, biên độ rời rạc.',
        'Thời gian rời rạc, biên độ liên tục.',
        'Thời gian liên tục, biên độ liên tục.',
        'Thời gian rời rạc, biên độ rời rạc.'
      ],
      correct: 1,
      explanation: 'Tín hiệu rời rạc (discrete-time signal) xác định tại các thời điểm rời rạc nhưng biên độ vẫn liên tục. Rời rạc cả hai mới là tín hiệu số.',
      basis: 'Theo bảng phân loại 2×2 ở Mục 1.3 & 2.1, hai trục thời gian (liên tục/rời rạc) và biên độ (tương tự/lượng tử hóa) hoàn toàn độc lập: <em>tín hiệu rời rạc</em> (discrete-time) là tín hiệu ngay sau bước <strong>Lấy mẫu</strong> (trước khi lượng tử hóa).',
      method: 'Kiểm tra tuần tự từng bước số hóa: (1) Lấy mẫu rời rạc hóa <strong>thời gian</strong> (giữ nguyên biên độ liên tục) → thu được <em>tín hiệu rời rạc</em>; (2) Lượng tử hóa rời rạc hóa tiếp <strong>biên độ</strong> → thu được <em>tín hiệu số</em>.',
      why: '<strong>Chọn B:</strong> đúng định nghĩa tín hiệu rời rạc (thời gian rời rạc, biên độ liên tục). Loại <strong>A</strong> (mô tả tín hiệu lượng tử hóa liên tục thời gian), <strong>C</strong> (tín hiệu tương tự / analog), và <strong>D</strong> (đây mới là tín hiệu số / digital).',
      pdfErrataNote: 'Trong ảnh chụp Quiz 2025.1 (Ch 1 Q11), sinh viên chọn nhầm D; đáp án đúng là B.'
    },
    {
      id: 'mcq-tb-1-2', chapter: 1, sectionId: '1.3', sources: ['Giáo trình IT4593', 'Quiz 2025.1'], type: 'multi',
      prompt: 'Chọn những lý do trong truyền thông hiện đại, hầu hết các hệ thống đều ưu tiên sử dụng tín hiệu số thay vì tín hiệu tương tự:',
      options: [
        'Tín hiệu số có thể dễ dàng xử lý trên máy tính.',
        'Tín hiệu số có khả năng chống nhiễu cao.',
        'Tín hiệu số có khả năng chống nhiễu hoàn toàn.',
        'Tín hiệu số có thể được truyền đi nhanh hơn tín hiệu tương tự.'
      ],
      correct: [0, 1],
      explanation: 'Tín hiệu số dễ xử lý trên máy tính/DSP và có khả năng chống nhiễu, tái sinh tốt; tuy nhiên không thể chống nhiễu hoàn toàn (100%) hay tự động truyền nhanh hơn.',
      basis: 'Theo Mục 1.3 (ưu & nhược điểm của truyền thông số), tín hiệu số dùng tập mức hữu hạn nên bộ lặp có thể tái sinh xung sạch (không tích lũy nhiễu) và tương thích hoàn toàn với vi xử lý/DSP để nén, mã hóa kênh, mật mã hóa.',
      method: 'Với câu chọn nhiều đáp án lý thuyết, hãy cảnh giác các từ khẳng định tuyệt đối như <em>"hoàn toàn"</em>, <em>"luôn luôn"</em>, <em>"không bao giờ"</em> vì thực tế vật lý luôn có xác suất lỗi $\\mathrm{BER} > 0$.',
      why: '<strong>Chọn A, B:</strong> phản ánh đúng hai ưu điểm cốt lõi (xử lý máy tính/DSP và kháng nhiễu cao). Loại <strong>C</strong> vì kênh AWGN vẫn có xác suất đẩy mẫu vượt ngưỡng quyết định nên không thể chống nhiễu 100%; loại <strong>D</strong> vì tốc độ lan truyền sóng điện từ đều xấp xỉ $c$ như nhau, không phụ thuộc dạng số hay tương tự.'
    },
    {
      id: 'mcq-tb-1-3', chapter: 1, sectionId: '1.6', sources: ['Giáo trình IT4593', 'Quiz 2025.1'], type: 'single',
      prompt: 'Trong các loại vệ tinh sau, vệ tinh nào có độ trễ cao nhất?',
      options: ['GEO (Geostationary Earth Orbit).', 'MEO (Medium Earth Orbit).', 'LEO (Low Earth Orbit).', 'Cả ba loại vệ tinh có độ trễ ngang nhau.'],
      correct: 0,
      explanation: 'Vệ tinh địa tĩnh GEO ở độ cao khoảng $35.786\\;\\mathrm{km}$ nên thời gian truyền lan hai chiều lớn nhất (~250 ms).',
      basis: 'Theo Mục 1.6, độ trễ truyền sóng $\\tau = d/c$ tỷ lệ thuận với quãng đường từ mặt đất lên quỹ đạo vệ tinh: LEO ($200\\text{–}2{,}000\\;\\mathrm{km}$), MEO ($2{,}000\\text{–}35{,}786\\;\\mathrm{km}$), GEO ($\\approx 35{,}786\\;\\mathrm{km}$).',
      method: 'So sánh trực tiếp độ cao quỹ đạo: bay càng xa mặt đất thì thời gian truyền tín hiệu khứ hồi $\\tau = 2h/c$ càng lớn. Nhẩm nhanh GEO: $2\\times 35{,}786 / (3\\times 10^5) \\approx 239\\;\\mathrm{ms} \\approx 250\\;\\mathrm{ms}$.',
      why: '<strong>Chọn A (GEO):</strong> có quỹ đạo cao nhất nên độ trễ lớn nhất (~250 ms). Loại <strong>B (MEO)</strong> độ trễ trung bình (~70–130 ms), <strong>C (LEO)</strong> độ trễ thấp nhất (&lt; 50 ms), và <strong>D</strong> vì ba quỹ đạo chênh lệch độ cao hàng chục lần.'
    },
    {
      id: 'mcq-tb-1-4', chapter: 1, sectionId: '1.6', sources: ['Giáo trình IT4593', 'Quiz 2025.1'], type: 'single',
      prompt: 'Kỹ thuật trải phổ nào được sử dụng trong công nghệ truyền thông Bluetooth?',
      options: ['DSSS (Direct Sequence Spread Spectrum).', 'FHSS (Frequency Hopping Spread Spectrum).', 'OFDM (Orthogonal Frequency Division Multiplexing).', 'CDMA (Code Division Multiple Access).'],
      correct: 1,
      explanation: 'Bluetooth sử dụng kỹ thuật nhảy tần trải phổ FHSS trên 79 kênh × 1 MHz ở băng ISM 2.4 GHz.',
      basis: 'Theo bảng công nghệ thực tế Mục 1.6, chuẩn Bluetooth hoạt động ở băng tần ISM $2.4\\;\\mathrm{GHz}$ dùng kỹ thuật trải phổ nhảy tần <strong>FHSS</strong> (chia thành $79$ kênh $\\times 1\\;\\mathrm{MHz}$, đổi tần số $1600$ lần/giây) để né nhiễu giao thoa từ WiFi.',
      method: 'Gắn từ khóa công nghệ với kỹ thuật vật lý đặc trưng: Bluetooth ↔ <strong>FHSS</strong> (nhảy tần); WiFi 802.11b ↔ DSSS; WiFi 802.11a/g/n/ac/ax &amp; 4G/5G ↔ OFDM/OFDMA; 3G ↔ WCDMA.',
      why: '<strong>Chọn B (FHSS):</strong> là kỹ thuật chuẩn của Bluetooth. Loại <strong>A (DSSS)</strong> dùng ở 802.11b/GPS, <strong>C (OFDM)</strong> là ghép kênh trực giao dùng ở WiFi a/g/n/ac/LTE chứ không phải kỹ thuật Bluetooth truyền thống, và <strong>D (CDMA)</strong> là đa truy nhập theo mã (3G).'
    },
    {
      id: 'mcq-tb-1-5', chapter: 1, sectionId: '1.3', sources: ['Giáo trình IT4593', 'Quiz 2025.1'], type: 'single',
      prompt: 'Trong các phát biểu sau đây về quá trình lượng tử hóa (quantization), phát biểu nào là KHÔNG chính xác?',
      options: [
        'Lượng tử hóa biến tín hiệu có biên độ liên tục thành tín hiệu có biên độ rời rạc với số mức hữu hạn.',
        'Giảm kích thước bước lượng tử sẽ làm giảm sai số lượng tử trung bình.',
        'Khi số bit lượng tử hóa tăng, tỉ số tín hiệu trên nhiễu lượng tử (SQNR) cũng tăng.',
        'Khi số mức lượng tử giảm, độ chính xác biểu diễn tăng do nhiễu lượng tử giảm.'
      ],
      correct: 3,
      explanation: 'Số mức lượng tử giảm làm bước lượng tử $\\Delta$ tăng, khiến sai số lượng tử tăng và độ chính xác giảm.',
      basis: 'Theo Mục 1.3, với $L=2^n$ mức trên khoảng động $B$: bước lượng tử $\\Delta = B/L$, công suất nhiễu $\\sigma_q^2 = \\Delta^2/12$ và $\\mathrm{SQNR}_{\\mathrm{dB}} \\approx 6.02n + 1.76$.',
      method: 'Truy vết chuỗi nhân quả: $L \\downarrow \\implies \\Delta = B/L \\uparrow \\implies \\sigma_q^2 = \\Delta^2/12 \\uparrow \\implies$ độ chính xác $\\downarrow$ (SQNR $\\downarrow$). Đọc kỹ yêu cầu đề tìm câu <strong>KHÔNG chính xác</strong>.',
      why: '<strong>Chọn D:</strong> phát biểu ngược hoàn toàn bản chất toán học (giảm $L$ làm $\\Delta$ phình to nên nhiễu tăng, độ chính xác giảm mạnh). Các câu <strong>A, B, C</strong> đều đúng theo công thức bước lượng tử và SQNR.'
    },
    {
      id: 'mcq-tb-1-6', chapter: 1, sectionId: '1.3', sources: ['Giáo trình IT4593', 'Quiz 2025.1'], type: 'multi',
      prompt: 'Trước khi truyền tín hiệu, người ta thường dùng bộ lọc thông thấp (LPF) để loại bỏ thành phần tần số cao. Những phát biểu nào sau đây KHÔNG chính xác?',
      options: [
        'Khi tín hiệu lấy mẫu thỏa mãn định lý Shannon–Nyquist, LPF có thể tái tạo lại tín hiệu ban đầu.',
        'LPF giúp loại bỏ các thành phần tần số ngoài dải quan tâm, tránh lãng phí băng thông.',
        'LPF có thể loại bỏ hoàn toàn mọi thành phần nhiễu trong tín hiệu.',
        'LPF luôn đảm bảo tín hiệu sau lọc không bị méo dạng.'
      ],
      correct: [2, 3],
      explanation: 'LPF không thể loại bỏ phần nhiễu nằm bên trong dải thông, và bộ lọc thực tế vẫn gây méo biên độ hoặc méo pha.',
      basis: 'Theo Mục 1.3 & 2.1, LPF chỉ chắn các tần số $|f| > f_c$ (ngoài dải thông). Mọi nhiễu có phổ nằm trong $[-f_c, f_c]$ đều đi qua LPF nguyên vẹn; đồng thời bộ lọc nhân quả thực tế luôn có dải chuyển tiếp và đáp ứng pha phi tuyến gây méo dạng.',
      method: 'Kiểm tra từng mệnh đề dưới hai góc độ: (1) Nhiễu <em>trong dải</em> (in-band noise) có bị LPF chặn không? → Không! (2) Bộ lọc <em>thực tế</em> có lý tưởng phẳng tuyệt đối không? → Không!',
      why: '<strong>Chọn C, D (hai phát biểu KHÔNG chính xác):</strong> C sai vì nhiễu trắng phủ cả dải thông nên LPF chỉ cắt nhiễu ngoài dải; D sai vì bộ lọc thực tế gây méo biên độ/pha (và cắt mất thành phần tần số cao của tín hiệu gốc nếu có). <strong>A, B</strong> là hai chức năng đúng của LPF chống aliasing/tái tạo.'
    },
    {
      id: 'mcq-tb-1-7', chapter: 1, sectionId: '1.4', sources: ['Giáo trình IT4593', 'Quiz 2025.1'], type: 'single',
      prompt: 'Mã Hamming $(7, 4)$ thêm 3 bit kiểm tra chẵn lẻ vào 4 bit thông tin gốc để phát hiện và sửa lỗi 1 bit. Khối này thuộc về:',
      options: ['Mã hóa nguồn.', 'Mã hóa kênh.', 'Giải mã nguồn.', 'Giải mã kênh.'],
      correct: 1,
      explanation: 'Việc thêm các bit dư thừa có cấu trúc ở phía phát để chống lỗi đường truyền là chức năng của khối Mã hóa kênh.',
      basis: 'Theo bảng chức năng sơ đồ khối Mục 1.4: <strong>Mã hóa nguồn</strong> = giảm bit dư thừa (nén); <strong>Mã hóa kênh</strong> = thêm bit dư thừa có cấu trúc ở phía phát để phát hiện/sửa lỗi; <strong>Giải mã kênh</strong> = dùng bit dư ở phía thu để sửa lỗi.',
      method: 'Đọc 2 động từ chìa khóa trong đề: <em>"thêm bit kiểm tra chẵn lẻ"</em> (ở máy phát) → chắc chắn là khâu <strong>Mã hóa kênh</strong>.',
      why: '<strong>Chọn B:</strong> đúng vai trò thêm bit dư thừa chống lỗi của mã hóa kênh (Hamming $(7,4)$ là ví dụ kinh điển). Loại <strong>A</strong> (mã hóa nguồn làm giảm bit), <strong>C</strong> (giải nén ở máy thu), và <strong>D</strong> (giải mã kênh thực hiện ở máy thu, không phải thêm bit kiểm tra).'
    },
    {
      id: 'mcq-tb-1-8', chapter: 1, sectionId: '1.6', sources: ['Giáo trình IT4593'], type: 'multi',
      prompt: 'Dựa vào tính chất sóng dài ($\\ge 1000\\;\\mathrm{m}$, hấp thụ đất mạnh), sóng trung ($100\\text{–}1000\\;\\mathrm{m}$, phản xạ tầng điện li ban đêm), sóng ngắn ($10\\text{–}100\\;\\mathrm{m}$, phản xạ nhiều lần giữa tầng điện li và mặt đất), sóng cực ngắn ($1\\text{–}10\\;\\mathrm{m}$, xuyên qua tầng điện li), loại nào phù hợp liên lạc mặt đất?',
      options: ['Sóng dài.', 'Sóng trung.', 'Sóng ngắn.', 'Sóng cực ngắn.'],
      correct: [1, 2],
      explanation: 'Sóng trung và đặc biệt sóng ngắn phản xạ giữa tầng điện li và mặt đất nên liên lạc xa trên mặt đất rất hiệu quả.',
      basis: 'Đề bài cung cấp sẵn cơ chế truyền sóng điện từ theo bước sóng: muốn phủ xa trên mặt đất vòng theo độ cong Trái Đất, sóng cần được tầng điện li phản xạ trở lại mặt đất thay vì bị đất hấp thụ hoặc xuyên thẳng ra vũ trụ.',
      method: 'Đối chiếu từng dải sóng với điều kiện <em>"phản xạ trở lại mặt đất"</em>: sóng dài (hấp thụ mạnh → kém), sóng trung (phản xạ tầng điện li → được), sóng ngắn (phản xạ nhiều lần giữa tầng điện li và mặt đất → rất tốt), sóng cực ngắn (xuyên qua tầng điện li → dùng cho vệ tinh/truyền thẳng LOS).',
      why: '<strong>Chọn B, C:</strong> sóng trung và sóng ngắn đều phản xạ tầng điện li nên liên lạc mặt đất xa tốt. Loại <strong>A</strong> (suy hao hấp thụ đất mạnh, đòi hỏi ăng-ten khổng lồ) và <strong>D</strong> (xuyên thẳng tầng điện li nên chủ yếu dùng cho vệ tinh hoặc tầm nhìn thẳng ngắn).'
    },
    {
      id: 'mcq-tb-1-9', chapter: 1, sectionId: '1.3', sources: ['Giáo trình IT4593', 'Quiz 2025.1'], type: 'single',
      prompt: 'Giả sử lượng tử hóa đều sử dụng $n$ bit trên khoảng $[x_{\\min}, x_{\\max}]$ với $B = x_{\\max} - x_{\\min}$. Sai số lượng tử tối đa là:',
      options: ['$\\frac{B}{2^n}$', '$\\frac{B}{2n}$', '$\\frac{B}{n^2}$', '$\\frac{B}{2^{n+1}}$'],
      correct: 3,
      explanation: 'Bước lượng tử $\\Delta = B/2^n$, nên sai số làm tròn cực đại bằng $\\Delta/2 = \\frac{B}{2^{n+1}}$.',
      basis: 'Theo Mục 1.3, bộ lượng tử đều $n$ bit tạo $L = 2^n$ mức cách đều nhau một bước $\\Delta = B / 2^n$. Khi làm tròn mỗi mẫu về tâm khoảng gần nhất, sai số $e = x - Q(x)$ luôn nằm trong $[-\\Delta/2,\\, +\\Delta/2]$.',
      method: 'Bước 1: Tính số mức $L = 2^n$. Bước 2: Tính bước lượng tử $\\Delta = B / 2^n$. Bước 3: Lấy một nửa bước lượng tử vì làm tròn về mức gần nhất: $|e|_{\\max} = \\Delta / 2 = \\frac{B}{2 \\cdot 2^n} = \\frac{B}{2^{n+1}}$.',
      why: '<strong>Chọn D ($\\frac{B}{2^{n+1}}$):</strong> đúng sai số làm tròn cực đại. Loại <strong>A ($\\frac{B}{2^n}$)</strong> vì đó là độ rộng cả bước $\\Delta$ (sai số tối đa nếu làm tròn về tâm chỉ bằng nửa bước), loại <strong>B</strong> và <strong>C</strong> vì số mức tăng theo hàm mũ $2^n$ chứ không phải $2n$ hay $n^2$.'
    },
    {
      id: 'mcq-tb-1-10', chapter: 1, sectionId: '1.1', sources: ['Giáo trình IT4593', 'Quiz 2025.1'], type: 'single',
      prompt: 'Khái niệm viễn thông (telecommunication) được hiểu là gì?',
      options: [
        'Quá trình truyền đạt và chia sẻ thông tin giữa các cá nhân nhằm đạt được sự thấu hiểu lẫn nhau.',
        'Quá trình chuyển dữ liệu thành trải nghiệm liền mạch trong mọi kịch bản số.',
        'Quá trình truyền tải và trao đổi thông tin giữa hai hay nhiều điểm cách xa nhau thông qua phương tiện kỹ thuật như sóng vô tuyến, cáp quang, Internet.',
        'Quá trình mã hóa và giải mã dữ liệu để tăng cường bảo mật lớp vật lý.'
      ],
      correct: 2,
      explanation: 'Định nghĩa chuẩn của viễn thông là trao đổi thông tin ở khoảng cách xa qua phương tiện kỹ thuật.',
      basis: 'Theo Mục 1.1–1.2, tiền tố <em>tele-</em> mang nghĩa "ở xa": Viễn thông là tập con của truyền thông, bắt buộc hội tụ 2 yếu tố: <strong>khoảng cách xa</strong> và <strong>phương tiện kỹ thuật</strong> (điện, quang, vô tuyến).',
      method: 'Dò 2 từ khóa bắt buộc trong định nghĩa viễn thông: <em>"cách xa nhau"</em> và <em>"phương tiện kỹ thuật"</em>.',
      why: '<strong>Chọn C:</strong> chứa đầy đủ cả hai yếu tố cốt lõi (khoảng cách xa + phương tiện kỹ thuật). Loại <strong>A</strong> (đây là định nghĩa chung của giao tiếp/truyền thông con người), <strong>B</strong> (khẩu hiệu tiếp thị mơ hồ), và <strong>D</strong> (chỉ là một kỹ thuật bảo mật, không phải viễn thông).'
    },
    {
      id: 'mcq-tb-1-11', chapter: 1, sectionId: '1.3', sources: ['Giáo trình IT4593', 'Quiz 2025.1'], type: 'single',
      prompt: 'Quá trình số hóa (digitization) để chuyển tín hiệu tương tự sang tín hiệu số bao gồm mấy bước chính?',
      options: ['Hai bước: Lấy mẫu và Mã hóa.', 'Ba bước: Lấy mẫu, Lượng tử hóa và Mã hóa.', 'Bốn bước: Thu thập, Tổ chức, Tóm tắt và Phân tích.', 'Một bước: Lượng tử hóa.'],
      correct: 1,
      explanation: 'Số hóa gồm đúng 3 bước tuần tự: Lấy mẫu $\\to$ Lượng tử hóa $\\to$ Mã hóa.',
      basis: 'Theo Mục 1.3, chuyển từ tín hiệu analog (liên tục thời gian &amp; biên độ) sang chuỗi bit số đòi hỏi đủ 3 phép biến đổi: rời rạc hóa thời gian (Lấy mẫu) → rời rạc hóa biên độ (Lượng tử hóa) → biểu diễn nhị phân (Mã hóa).',
      method: 'Nhớ đúng thứ tự <strong>S → Q → E</strong> (Sampling → Quantization → Encoding): thiếu bước lấy mẫu thì thời gian vẫn liên tục, thiếu lượng tử hóa thì biên độ vẫn vô hạn mức, thiếu mã hóa thì chưa ra chuỗi bit 0/1.',
      why: '<strong>Chọn B:</strong> nêu đủ 3 bước chuẩn theo đúng thứ tự. Loại <strong>A</strong> (thiếu bước Lượng tử hóa biên độ), <strong>C</strong> (quy trình thống kê dữ liệu, không phải xử lý tín hiệu), và <strong>D</strong> (thiếu Lấy mẫu và Mã hóa).'
    },
    {
      id: 'mcq-tb-1-12', chapter: 1, sectionId: '1.4', sources: ['Giáo trình IT4593', 'Quiz 2025.1'], type: 'single',
      prompt: 'Mục đích chính của khối "Mã hóa nguồn" (Source Coding) là gì?',
      options: [
        'Thêm các bit dư thừa để phát hiện và sửa lỗi trên kênh.',
        'Loại bỏ phần dư thừa (redundancy) để giảm thiểu số bit cần thiết biểu diễn tín hiệu đã số hóa.',
        'Chuyển đổi tín hiệu tương tự sang tín hiệu số.',
        'Phân tách tín hiệu thành các thành phần đồng pha và vuông pha.'
      ],
      correct: 1,
      explanation: 'Mã hóa nguồn thực hiện nén dữ liệu bằng cách loại bỏ thông tin dư thừa.',
      basis: 'Theo sơ đồ khối Mục 1.4, mã hóa nguồn (Source Coding, VD: Huffman, MP3, JPEG) chịu trách nhiệm nén dữ liệu, giảm tốc độ bit cần truyền xuống sát entropy của nguồn.',
      method: 'Ghi nhớ cặp đối lập kinh điển: <strong>Nguồn = BỚT bit dư (nén)</strong>; <strong>Kênh = THÊM bit dư (chống lỗi)</strong>.',
      why: '<strong>Chọn B:</strong> mô tả đúng chức năng loại bỏ dư thừa/nén của mã hóa nguồn. Loại <strong>A</strong> (đó là Mã hóa kênh), <strong>C</strong> (đó là Số hóa/ADC), và <strong>D</strong> (đó là tách cầu phương I/Q ở bộ điều chế/giải điều chế).'
    },
    {
      id: 'mcq-tb-1-13', chapter: 1, sectionId: '1.4', sources: ['Giáo trình IT4593', 'Quiz 2025.1'], type: 'single',
      prompt: 'Khối "Giải mã kênh" (Channel Decoding) ở phía thu có vai trò gì?',
      options: [
        'Khôi phục dữ liệu gốc từ dạng nén về dạng ban đầu.',
        'Phát hiện và sửa lỗi trong tín hiệu thu được bằng cách sử dụng các bit dư thừa.',
        'Tối đa hóa tỉ số tín hiệu trên nhiễu tại thời điểm lấy mẫu.',
        'Chuyển đổi giá trị biên độ liên tục thành giá trị rời rạc.'
      ],
      correct: 1,
      explanation: 'Giải mã kênh dùng các bit dư thừa từ khối mã hóa kênh để phát hiện và sửa lỗi.',
      basis: 'Theo sơ đồ khối Mục 1.4, mỗi khối ở máy phát có một khối nghịch đảo tương ứng ở máy thu: Mã hóa kênh ↔ Giải mã kênh (dùng các bit kiểm tra để phát hiện/sửa lỗi bit sau giải điều chế).',
      method: 'Ghép cặp đối xứng phát–thu: Điều chế ↔ Giải điều chế (tối đa SNR); Mã hóa kênh ↔ Giải mã kênh (phát hiện/sửa lỗi); Mã hóa nguồn ↔ Giải mã nguồn (giải nén).',
      why: '<strong>Chọn B:</strong> đúng vai trò của giải mã kênh. Loại <strong>A</strong> (chức năng của Giải mã nguồn), <strong>C</strong> (chức năng của Bộ lọc phối hợp Matched Filter ở khối giải điều chế), và <strong>D</strong> (chức năng của bộ Lượng tử hóa).'
    },
    {
      id: 'mcq-tb-1-14', chapter: 1, sectionId: '1.6', sources: ['Giáo trình IT4593', 'Quiz 2025.1'], type: 'single',
      prompt: 'Thế hệ mạng di động nào là thế hệ đầu tiên chuyển từ tín hiệu tương tự sang tín hiệu kỹ thuật số?',
      options: ['1G.', '2G.', '3G.', '4G.'],
      correct: 1,
      explanation: '1G dùng công nghệ tương tự; 2G (chuẩn GSM) là thế hệ đầu tiên truyền thoại và dữ liệu bằng kỹ thuật số.',
      basis: 'Theo bảng tiến hóa mạng di động Mục 1.6: 1G hoàn toàn analog; <strong>2G (GSM)</strong> đánh dấu bước ngoặt chuyển sang truyền thông số (mở đường cho SMS và mã hóa bảo mật thoại).',
      method: 'Nhớ nhanh mốc 1G–5G: 1G (thoại analog) → <strong>2G (thoại số + SMS)</strong> → 3G (data di động) → 4G (toàn IP/OFDMA) → 5G (10 Gbps, 1 ms).',
      why: '<strong>Chọn B (2G):</strong> là thế hệ di động số đầu tiên. Loại <strong>A (1G)</strong> vẫn dùng tín hiệu tương tự FDMA; loại <strong>C (3G)</strong> và <strong>D (4G)</strong> là các thế hệ số đến sau.'
    },
    {
      id: 'mcq-tb-1-15', chapter: 1, sectionId: '1.6', sources: ['Giáo trình IT4593', 'Quiz 2025.1'], type: 'single',
      prompt: 'Một trong những đặc trưng nổi bật của mạng 5G là gì?',
      options: [
        'Tốc độ tối đa 2.4 kbps, chỉ hỗ trợ gọi thoại tương tự.',
        'Dựa trên hệ thống toàn cầu cho thông tin di động (GSM).',
        'Tốc độ truyền dữ liệu lên tới 10 Gbps và độ trễ (latency) là 1 ms.',
        'Cung cấp tốc độ 100 Mbps – 1 Gbps, mở ra kỷ nguyên video HD.'
      ],
      correct: 2,
      explanation: 'Mạng 5G hỗ trợ tốc độ đỉnh tới $10\\;\\mathrm{Gbps}$ và độ trễ thấp $1\\;\\mathrm{ms}$ (URLLC).',
      basis: 'Theo Mục 1.6, mạng 5G NR được chuẩn hóa xoay quanh 3 trụ cột eMBB ($10\\;\\mathrm{Gbps}$), URLLC (độ trễ $1\\;\\mathrm{ms}$) và mMTC (kết nối IoT mật độ cực lớn).',
      method: 'Ánh xạ từng phương án về đúng thế hệ mạng tương ứng để không bị nhiễu: 2.4 kbps analog = 1G; GSM = 2G; 100 Mbps–1 Gbps = 4G; 10 Gbps / 1 ms = 5G.',
      why: '<strong>Chọn C:</strong> nêu chính xác bộ thông số tiêu biểu của 5G. Loại <strong>A</strong> (1G), <strong>B</strong> (2G GSM), và <strong>D</strong> (4G LTE).'
    },
    {
      id: 'mcq-tb-1-16', chapter: 1, sectionId: '1.6', sources: ['Giáo trình IT4593', 'Quiz 2025.1'], type: 'single',
      prompt: 'Trong truyền thông vệ tinh, loại vệ tinh nào hoạt động ở độ cao 200–2.000 km và có độ trễ dưới 50 ms?',
      options: ['GEO (Geostationary Earth Orbit).', 'MEO (Medium Earth Orbit).', 'LEO (Low Earth Orbit).', 'GPS (Global Positioning System).'],
      correct: 2,
      explanation: 'Vệ tinh quỹ đạo thấp LEO bay ở độ cao 200–2.000 km nên có độ trễ thấp nhất (< 50 ms).',
      basis: 'Theo bảng so sánh vệ tinh Mục 1.6: <strong>LEO</strong> (Low Earth Orbit) có độ cao thấp nhất ($200\\text{–}2{,}000\\;\\mathrm{km}$), chu kỳ quay nhanh và độ trễ truyền dẫn nhỏ nhất ($&lt;50\\;\\mathrm{ms}$).',
      method: 'Dựa ngay vào tên tiếng Anh viết tắt: Low (thấp) = LEO, Medium (trung bình) = MEO, Geostationary (địa tĩnh ~35,786 km) = GEO.',
      why: '<strong>Chọn C (LEO):</strong> khớp hoàn toàn dải độ cao $200\\text{–}2{,}000\\;\\mathrm{km}$ và trễ $&lt;50\\;\\mathrm{ms}$. Loại <strong>A (GEO)</strong> cao ~35,786 km, <strong>B (MEO)</strong> 2,000–35,786 km, và <strong>D (GPS)</strong> là tên hệ thống định vị chạy trên quỹ đạo MEO (~20,200 km).'
    },
    {
      id: 'mcq-tb-1-17', chapter: 1, sectionId: '1.5', sources: ['Giáo trình IT4593', 'Quiz 2025.1'], type: 'single',
      prompt: 'Cho hệ thống có băng thông $B = 20\\;[\\mathrm{MHz}]$, $\\mathrm{SNR}=30\\;[\\mathrm{dB}]$. Dung lượng kênh là:',
      options: ['$199.345\\;[\\mathrm{Mbps}]$', '$99.084\\;[\\mathrm{Mbps}]$', '$99.084\\;[\\mathrm{bps}]$', '$199.345\\;[\\mathrm{bps}]$'],
      correct: 0,
      explanation: '$\\mathrm{SNR}=10^{30/10}=1000 \\implies C = 20\\times 10^6 \\log_2(1001) \\approx 199.345\\;\\mathrm{Mbps}$.',
      basis: 'Định lý dung lượng kênh Shannon–Hartley (Mục 1.5): $C = B\\log_2(1 + \\mathrm{SNR})$ [bps], trong đó $\\mathrm{SNR}$ bắt buộc ở thang <strong>tuyến tính</strong> ($\\mathrm{SNR} = 10^{\\mathrm{SNR}_{\\mathrm{dB}}/10}$).',
      method: 'Bước 1: Đổi $\\mathrm{SNR}_{\\mathrm{dB}} = 30\\;\\mathrm{dB} \\implies \\mathrm{SNR} = 10^{30/10} = 1000$. Bước 2: Nhẩm $\\log_2(1001) \\approx \\log_2(1024) = 10$ (chính xác $9.9672$). Bước 3: $C = 20\\;\\mathrm{MHz} \\times 9.9672 \\approx 199.345\\;\\mathrm{Mbps}$ (giữ đúng tiền tố Mega!).',
      why: '<strong>Chọn A ($199.345\\;\\mathrm{Mbps}$):</strong> đúng cả giá trị lẫn đơn vị Mbps. Loại <strong>B</strong> (bẫy quên đổi dB sang tuyến tính đúng cách hoặc nhầm $\\log_2(31) \\approx 4.954$!), loại <strong>C, D</strong> vì sai đơn vị $10^6$ lần (bps thay vì Mbps).'
    },
    {
      id: 'mcq-tb-1-18', chapter: 1, sectionId: '1.5', sources: ['Giáo trình IT4593', 'Quiz 2025.1'], type: 'single',
      prompt: 'Kênh truyền băng thông $B=10\\;[\\mathrm{MHz}]$, công suất tín hiệu $P=100\\;[\\mathrm{mW}]$, $N_0=10^{-9}\\;[\\mathrm{W/Hz}]$. Dung lượng kênh Shannon là:',
      options: ['$132.88\\;[\\mathrm{Mbps}]$', '$34.59\\;[\\mathrm{Mbps}]$', '$132.88\\;[\\mathrm{bps}]$', '$34.59\\;[\\mathrm{bps}]$'],
      correct: 1,
      explanation: '$N = N_0 B = 10^{-2}\\;\\mathrm{W}=10\\;\\mathrm{mW} \\implies \\mathrm{SNR}=10 \\implies C = 10\\log_2(11) \\approx 34.59\\;\\mathrm{Mbps}$.',
      basis: 'Định lý Shannon–Hartley (Mục 1.5): $C = B\\log_2\\!\\left(1 + \\frac{P}{N_0 B}\\right)$ [bps], với công suất nhiễu trong băng thông $B$ là $N = N_0 B$ [W].',
      method: 'Bước 1: Đổi đồng nhất về đơn vị chuẩn W và Hz: $B = 10^7\\;\\mathrm{Hz}$, $P = 0.1\\;\\mathrm{W}$. Bước 2: $N = N_0 B = 10^{-9}\\times 10^7 = 10^{-2}\\;\\mathrm{W}$. Bước 3: $\\mathrm{SNR} = 0.1 / 0.01 = 10$. Bước 4: $C = 10\\;\\mathrm{MHz} \\times \\log_2(11) = 10 \\times 3.4594 \\approx 34.59\\;\\mathrm{Mbps}$.',
      why: '<strong>Chọn B ($34.59\\;\\mathrm{Mbps}$):</strong> đúng hoàn toàn cả bước tính $N$ lẫn đơn vị. Loại <strong>A ($132.88\\;\\mathrm{Mbps}$)</strong> vì đây là kết quả sai khi nhầm $P = 100\\;\\mathrm{W}$ (quên chữ mW → $\\mathrm{SNR}=10^4$, $\\log_2(10001) \\approx 13.288$!); loại <strong>C, D</strong> vì sai đơn vị bps.'
    },
    {
      id: 'mcq-tb-1-19', chapter: 1, sectionId: '1.5', sources: ['Giáo trình IT4593', 'Quiz 2025.1'], type: 'single',
      prompt: 'Mạng 5G kỳ vọng tốc độ $1.5\\;[\\mathrm{Gbps}]$, $\\mathrm{SNR}=35\\;[\\mathrm{dB}]$. Băng thông tối thiểu cần thiết là:',
      options: ['$130\\;[\\mathrm{Hz}]$', '$291\\;[\\mathrm{MHz}]$', '$130\\;[\\mathrm{MHz}]$', '$291\\;[\\mathrm{Hz}]$'],
      correct: 2,
      explanation: '$\\mathrm{SNR}=10^{3.5}\\approx 3162.28 \\implies B_{\\min}=\\frac{1.5\\times 10^9}{\\log_2(3163.28)}\\approx 129.01\\;\\mathrm{MHz}\\approx 130\\;\\mathrm{MHz}$.',
      basis: 'Từ bất đẳng thức Shannon $R_b \\le C = B\\log_2(1 + \\mathrm{SNR})$ (Mục 1.5), suy ra băng thông tối thiểu $B_{\\min} = \\frac{R_b}{\\log_2(1 + \\mathrm{SNR})}$.',
      method: 'Bước 1: Đổi $\\mathrm{SNR} = 10^{35/10} = 10^{3.5} \\approx 3162.28$ (nhẩm: $10^3 \\times \\sqrt{10} \\approx 3162$). Bước 2: $\\log_2(3163.28) \\approx 11.627$ (nằm giữa $2^{11}=2048$ và $2^{12}=4096$). Bước 3: $B_{\\min} = \\frac{1500\\;\\mathrm{MHz}}{11.627} \\approx 129.0\\;\\mathrm{MHz}$ (làm tròn lên $130\\;\\mathrm{MHz}$).',
      why: '<strong>Chọn C ($130\\;\\mathrm{MHz}$):</strong> đúng cả số và bậc độ lớn MHz. Loại <strong>B ($291\\;\\mathrm{MHz}$)</strong> là lỗi quên đổi dB sang tuyến tính ($\\frac{1500}{\\log_2(36)} \\approx 290.1\\;\\mathrm{MHz}$!), loại <strong>A, D</strong> vì nhầm đơn vị Hz thay vì MHz.'
    },

    // ================= CHƯƠNG 2 (20 Qs) =================
    {
      id: 'mcq-tb-2-1', chapter: 2, sectionId: '2.1', sources: ['Giáo trình IT4593', 'Quiz 2025.1'], type: 'single',
      prompt: 'Đặc điểm nào sau đây mô tả chính xác một tín hiệu liên tục theo thời gian (continuous-time signal)?',
      options: [
        'Tín hiệu chỉ được xác định tại những thời điểm rời rạc.',
        'Tín hiệu chỉ được mô tả bằng chuỗi bit nhị phân.',
        'Tín hiệu có giá trị xác định tại mọi thời điểm trong một khoảng thời gian liên tục.',
        'Biên độ tín hiệu chỉ nhận một tập hữu hạn giá trị.'
      ],
      correct: 2,
      explanation: 'Tín hiệu liên tục theo thời gian được xác định tại mọi thời điểm trên một khoảng thời gian liên tục.',
      basis: 'Theo bảng phân loại tín hiệu Mục 2.1, cụm từ <em>"liên tục theo thời gian"</em> chỉ đề cập tới <strong>miền xác định (trục hoành $t$)</strong> là một khoảng liên tục thuộc $\\mathbb{R}$, không ràng buộc gì tới tập giá trị biên độ.',
      method: 'Tách rõ hai câu hỏi: (1) Trục $t$ là khoảng liên tục hay tập điểm rời rạc? (2) Trục biên độ $x$ là khoảng liên tục hay hữu hạn mức? Câu hỏi này chỉ hỏi trục $t$.',
      why: '<strong>Chọn C:</strong> định nghĩa chuẩn của tín hiệu liên tục theo thời gian. Loại <strong>A</strong> (tín hiệu thời gian rời rạc), <strong>B</strong> (chuỗi bit số), và <strong>D</strong> (đây là đặc trưng của biên độ rời rạc/lượng tử hóa).'
    },
    {
      id: 'mcq-tb-2-2', chapter: 2, sectionId: '2.1', sources: ['Giáo trình IT4593', 'Quiz 2025.1'], type: 'single',
      prompt: 'Khác biệt chính giữa tín hiệu tương tự (analog) và tín hiệu số (digital) nằm ở yếu tố nào?',
      options: [
        'Tín hiệu tương tự có miền thời gian liên tục; tín hiệu số có miền thời gian rời rạc.',
        'Tín hiệu tương tự có biên độ liên tục; tín hiệu số có biên độ chỉ nhận một tập hợp hữu hạn các giá trị.',
        'Tín hiệu tương tự dễ xử lý bằng máy tính hơn.',
        'Tín hiệu số không bị ảnh hưởng bởi nhiễu.'
      ],
      correct: 1,
      explanation: 'Analog và Digital phân biệt trực tiếp qua tập giá trị biên độ (liên tục vs hữu hạn mức rời rạc).',
      basis: 'Theo Mục 2.1, trong kỹ thuật tín hiệu chuẩn, cặp <em>continuous-time / discrete-time</em> nói về trục thời gian, còn cặp <em>analog / digital</em> phân biệt trực tiếp qua trục <strong>biên độ</strong> (vô hạn giá trị liên tục vs tập hữu hạn mức rời rạc).',
      method: 'So sánh đối chiếu 2 cặp khái niệm chuẩn: nếu đề hỏi "analog vs digital" thì tìm phương án nhấn mạnh <strong>biên độ liên tục vs hữu hạn mức</strong>.',
      why: '<strong>Chọn B:</strong> chỉ đúng khác biệt bản chất về biên độ giữa analog và digital. Loại <strong>A</strong> (đó là khác biệt giữa liên tục và rời rạc theo thời gian), <strong>C</strong> (ngược lại — tín hiệu số dễ xử lý trên máy tính hơn), và <strong>D</strong> (tín hiệu số vẫn chịu nhiễu AWGN gây lỗi bit).'
    },
    {
      id: 'mcq-tb-2-3', chapter: 2, sectionId: '2.1', sources: ['Giáo trình IT4593', 'Quiz 2025.1'], type: 'single',
      prompt: 'Quá trình chuyển đổi tín hiệu tương tự liên tục thành tín hiệu số (digital) gồm những bước nào?',
      options: ['Đồng bộ pha, Lọc thông thấp và Mã hóa.', 'Lấy mẫu, Lượng tử hóa và Mã hóa.', 'Chuẩn hóa, Biến đổi Fourier và Lấy mẫu.', 'Biến đổi Fourier và Lọc phối hợp.'],
      correct: 1,
      explanation: '3 bước chuẩn: Lấy mẫu $\\to$ Lượng tử hóa $\\to$ Mã hóa.',
      basis: 'Theo quy trình số hóa Mục 1.3 & 2.1, tín hiệu đi qua 3 khối nối tiếp: Lấy mẫu (Sampling) → Lượng tử hóa (Quantization) → Mã hóa (Encoding).',
      method: 'Kiểm tra phương án nào đủ cả 3 khâu tác động lên thời gian (lấy mẫu), biên độ (lượng tử hóa) và biểu diễn bit (mã hóa).',
      why: '<strong>Chọn B:</strong> đúng bộ 3 bước chuẩn của quá trình số hóa. Loại <strong>A, C, D</strong> vì chứa các khối của máy thu/phân tích phổ (đồng bộ pha, lọc phối hợp, biến đổi Fourier) và thiếu bước Lượng tử hóa.'
    },
    {
      id: 'mcq-tb-2-4', chapter: 2, sectionId: '3.1', sources: ['Giáo trình IT4593', 'Quiz 2025.1'], type: 'single',
      prompt: 'Ưu điểm nổi bật của kênh có dây (wired channel) so với kênh không dây là:',
      options: [
        'Linh hoạt, dễ triển khai, phạm vi rộng.',
        'Độ tin cậy cao và khả năng truyền tải dữ liệu với băng thông rất lớn (ví dụ: cáp quang).',
        'Dễ bị nhiễu từ các nguồn sóng khác và yếu tố môi trường.',
        'Dễ bị nghe trộm hoặc đánh cắp dữ liệu.'
      ],
      correct: 1,
      explanation: 'Kênh có dây được che chắn/dẫn sóng tốt nên ít nhiễu ngoài, độ tin cậy và băng thông rất cao.',
      basis: 'Theo Mục 1.4 & 3.1, kênh hữu tuyến (cáp đồng trục, cáp quang) dẫn tín hiệu trong môi trường kín được che chắn nên hầu như không chịu nhiễu đa đường, fading hay giao thoa vô tuyến từ bên ngoài.',
      method: 'Đọc từ khóa <em>"Ưu điểm"</em> để loại ngay các ý nhược điểm (C, D), rồi chọn ý đúng đặc trưng của kênh hữu tuyến thay vì vô tuyến.',
      why: '<strong>Chọn B:</strong> đúng ưu điểm vượt trội của kênh có dây (băng thông cực lớn như cáp quang, ổn định và tin cậy cao). Loại <strong>A</strong> (ưu điểm của kênh không dây), <strong>C</strong> và <strong>D</strong> (đều là nhược điểm của kênh không dây).'
    },
    {
      id: 'mcq-tb-2-5', chapter: 2, sectionId: '2.5', sources: ['Giáo trình IT4593', 'Quiz 2025.1'], type: 'single',
      prompt: 'Một tín hiệu $x(t) = \\cos(8\\pi t) + \\cos(14\\pi t) + \\cos^2(8\\pi t)$. Tần số lấy mẫu tối thiểu theo định lý Nyquist là:',
      options: ['$8\\;\\mathrm{Hz}$', '$7\\;\\mathrm{Hz}$', '$14\\;\\mathrm{Hz}$', '$16\\;\\mathrm{Hz}$'],
      correct: 3,
      explanation: 'Hạ bậc $\\cos^2(8\\pi t)=\\frac{1+\\cos(16\\pi t)}{2}$ có tần số $8\\;\\mathrm{Hz}$ (lớn hơn $4\\;\\mathrm{Hz}$ và $7\\;\\mathrm{Hz}$). Do đó $f_{\\max}=8\\;\\mathrm{Hz} \\implies f_{s,\\min} = 2f_{\\max} = 16\\;\\mathrm{Hz}$.',
      basis: 'Theo Định lý lấy mẫu Nyquist–Shannon (Mục 2.1) và mẹo hạ bậc lượng giác (Mục 2.5): muốn tìm $f_{\\max}$ bắt buộc phải tách tín hiệu thành <strong>tổng các hàm sin/cos bậc 1</strong> (hoặc nhân đôi băng thông khi bình phương).',
      method: 'Bước 1: Đọc tần số góc $\\Omega = 2\\pi f \\implies f = \\Omega / (2\\pi)$.<br>Bước 2: $\\cos(8\\pi t) \\to 4\\;\\mathrm{Hz}$; $\\cos(14\\pi t) \\to 7\\;\\mathrm{Hz}$; hạ bậc $\\cos^2(8\\pi t) = \\frac{1+\\cos(16\\pi t)}{2} \\to 0$ và $8\\;\\mathrm{Hz}$.<br>Bước 3: $f_{\\max} = \\max\\{0, 4, 7, 8\\} = 8\\;\\mathrm{Hz} \\implies f_{s,\\min} = 2f_{\\max} = 16\\;\\mathrm{Hz}$.',
      why: '<strong>Chọn D ($16\\;\\mathrm{Hz}$):</strong> đúng tần số Nyquist sau khi hạ bậc $\\cos^2$. Loại <strong>C ($14\\;\\mathrm{Hz}$)</strong> vì bỏ quên việc hạ bậc $\\cos^2(8\\pi t)$ nên tưởng nhầm $f_{\\max}=7\\;\\mathrm{Hz}$; loại <strong>A ($8\\;\\mathrm{Hz}$)</strong> vì quên nhân đôi $2f_{\\max}$; loại <strong>B ($7\\;\\mathrm{Hz}$)</strong> vì vừa quên hạ bậc vừa quên nhân 2.'
    },
    {
      id: 'mcq-tb-2-6', chapter: 2, sectionId: '2.6', sources: ['Giáo trình IT4593', 'Quiz 2025.1'], type: 'multi',
      prompt: 'Phát biểu nào sau đây là đúng về tín hiệu công suất?',
      options: [
        'Tín hiệu công suất là tín hiệu tuần hoàn.',
        'Công suất của tín hiệu công suất được tính bằng $P_T = \\lim_{T\\to\\infty}\\frac{1}{T}\\int_{-T/2}^{T/2}|g(t)|^2 dt$.',
        'Tín hiệu tuần hoàn (khác 0, hữu hạn trên chu kỳ) là tín hiệu công suất.',
        'Một tín hiệu vừa có thể là tín hiệu năng lượng vừa có thể là tín hiệu công suất.'
      ],
      correct: [1, 2],
      explanation: 'B đúng định nghĩa công suất trung bình; C đúng với tín hiệu tuần hoàn hữu hạn khác 0. Tín hiệu công suất không nhất thiết tuần hoàn (nhiễu trắng) và không thể đồng thời là tín hiệu năng lượng.',
      basis: 'Theo Mục 2.6: tín hiệu công suất thỏa $0 < P_g < \\infty$ (và $E_g = \\infty$). Mọi tín hiệu năng lượng ($E_g<\\infty$) đều bắt buộc có $P_g = 0$ nên hai tập này hoàn toàn rời nhau.',
      method: 'Kiểm tra chiều suy luận logic: "Tuần hoàn (khác 0, hữu hạn trên chu kỳ) ⇒ Công suất" là <strong>ĐÚNG</strong>, nhưng chiều ngược lại "Công suất ⇒ Tuần hoàn" là <strong>SAI</strong> (phản ví dụ: nhiễu trắng, hàm bước nhảy $u(t)$).',
      why: '<strong>Chọn B, C:</strong> B đúng nguyên văn công thức định nghĩa $P_g$; C đúng chiều suy luận hợp lệ. Loại <strong>A</strong> vì sai chiều ngược lại (nhiễu ngẫu nhiên dừng cũng là tín hiệu công suất nhưng không tuần hoàn) và <strong>D</strong> vì $0 &lt; E_g &lt; \\infty \\implies P_g=0$ (không giao nhau).'
    },
    {
      id: 'mcq-tb-2-7', chapter: 2, sectionId: '2.6', sources: ['Giáo trình IT4593', 'Quiz 2025.1'], type: 'multi',
      prompt: 'Tín hiệu nào dưới đây là tín hiệu công suất?',
      options: ['$s(t) = 2\\cos^2(2\\pi f_0 t)$', '$s(t) = \\text{const}$ (hằng số khác $0$)', '$s(t) = e^{j2\\pi f_0 t}$', '$s(t) = P_T(t)$'],
      correct: [0, 1, 2],
      explanation: 'A ($P=3/2$), B ($P=c^2>0$), C ($|s(t)|^2=1 \\Rightarrow P=1$) đều có công suất hữu hạn dương; $P_T(t)$ chỉ tồn tại trên $[0,T]$ nên là tín hiệu năng lượng.',
      basis: 'Theo Mục 2.6, tín hiệu công suất cần $0 < P = \\lim_{T\\to\\infty}\\frac{1}{T}\\int_{-T/2}^{T/2}|s(t)|^2\\,dt < \\infty$.',
      method: 'Tính nhanh $|s(t)|^2$ và lấy trung bình trên toàn trục: (A) $2\\cos^2\\theta = 1+\\cos 2\\theta \\implies P = 1^2 + 1^2/2 = 3/2$; (B) $|c|^2 = c^2 > 0$; (C) $|e^{j\\phi}|^2 = 1 \\implies P = 1$; (D) xung chữ nhật hữu hạn $[0, T] \\implies E = T < \\infty, P = 0$.',
      why: '<strong>Chọn A, B, C:</strong> cả ba đều kéo dài vô hạn với công suất trung bình dương hữu hạn ($3/2$, $c^2$, $1$). Loại <strong>D ($P_T(t)$)</strong> vì chỉ tồn tại trong thời gian hữu hạn $T$ nên là tín hiệu năng lượng ($P=0$).'
    },
    {
      id: 'mcq-tb-2-8', chapter: 2, sectionId: '3.3', sources: ['Giáo trình IT4593', 'Quiz 2025.1'], type: 'multi',
      prompt: 'Một hệ thống truyền thông số truyền chuỗi nhị phân với tốc độ bit $R_b = 8\\;\\mathrm{Mbps}$. Khoảng thời gian tồn tại $T_b$ của mỗi bit là:',
      options: ['$0.125\\;\\mu\\mathrm{s}$', '$0.125\\;\\mathrm{s}$', '$125\\;\\mathrm{ns}$', '$125\\;\\mathrm{ps}$'],
      correct: [0, 2],
      explanation: '$T_b = \\frac{1}{8\\times 10^6}\\;\\mathrm{s} = 0.125\\;\\mu\\mathrm{s} = 125\\;\\mathrm{ns}$.',
      basis: 'Theo Mục 3.3, thời gian một bit là nghịch đảo của tốc độ bit: $T_b = \\frac{1}{R_b}$ [giây], với $1\\;\\mu\\mathrm{s} = 10^{-6}\\;\\mathrm{s} = 10^3\\;\\mathrm{ns} = 10^6\\;\\mathrm{ps}$.',
      method: 'Tính $T_b = \\frac{1}{8\\times 10^6} = 0.125 \\times 10^{-6}\\;\\mathrm{s}$, sau đó quy đổi sang mọi tiền tố có trong các phương án: $0.125\\;\\mu\\mathrm{s} = 125\\;\\mathrm{ns}$.',
      why: '<strong>Chọn A, C:</strong> hai giá trị này bằng nhau hoàn toàn ($0.125\\;\\mu\\mathrm{s} = 125\\;\\mathrm{ns}$). Loại <strong>B</strong> (lớn gấp $10^6$ lần) và <strong>D</strong> (nhỏ gấp $10^3$ lần).'
    },
    {
      id: 'mcq-tb-2-9', chapter: 2, sectionId: '2.1', sources: ['Giáo trình IT4593', 'Quiz 2025.1'], type: 'multi',
      prompt: 'Một tín hiệu tương tự có tần số cao nhất $f_{\\max} = 16\\;\\mathrm{kHz}$. Nếu lấy mẫu với $f_s = 16\\;\\mathrm{kHz}$ thì điều gì xảy ra?',
      options: ['Tín hiệu đầu ra khôi phục được hoàn toàn.', 'Đầu ra không thu được gì cả.', 'Không thể khôi phục được tín hiệu gốc.', 'Xảy ra hiện tượng chồng phổ (aliasing).'],
      correct: [2, 3],
      explanation: 'Vì $f_s = 16\\;\\mathrm{kHz} < 2f_{\\max} = 32\\;\\mathrm{kHz}$, các bản sao phổ bị chồng lấn gây aliasing nên không thể khôi phục tín hiệu gốc.',
      basis: 'Theo Định lý lấy mẫu Nyquist–Shannon (Mục 2.1), phổ lấy mẫu lặp lại theo chu kỳ $f_s$; điều kiện không chồng phổ là $f_s \\ge 2f_{\\max}$.',
      method: 'Tính ngưỡng tới hạn $f_N = 2 f_{\\max} = 2 \\times 16 = 32\\;\\mathrm{kHz}$ rồi so sánh với $f_s = 16\\;\\mathrm{kHz} < 32\\;\\mathrm{kHz}$ → lấy mẫu dưới chuẩn (undersampling).',
      why: '<strong>Chọn C, D:</strong> các bản sao phổ dịch $\\pm 16\\;\\mathrm{kHz}$ tràn vào chồng lên phổ gốc $[-16, 16]\\;\\mathrm{kHz}$ gây aliasing và méo không thể khôi phục. Loại <strong>A</strong> (chỉ đúng khi $f_s \\ge 32\\;\\mathrm{kHz}$) và <strong>B</strong> (đầu ra vẫn có tín hiệu nhưng bị méo/gập tần số, không phải bằng 0).'
    },
    {
      id: 'mcq-tb-2-10', chapter: 2, sectionId: '2.6', sources: ['Giáo trình IT4593', 'Quiz 2025.1'], type: 'multi',
      prompt: 'Xác định loại tín hiệu và giá trị độ đo của $x(t) = A e^{-at}$ ($A>0, a>0, t>0$; $0$ khi $t\\le 0$):',
      options: ['$\\frac{A^2}{a}$', '$\\frac{A^2}{2a}$', 'Là tín hiệu năng lượng.', 'Là tín hiệu công suất.'],
      correct: [1, 2],
      explanation: '$E = \\int_0^{\\infty} A^2 e^{-2at}\\,dt = \\frac{A^2}{2a} < \\infty \\implies$ tín hiệu năng lượng.',
      basis: 'Theo định nghĩa năng lượng Mục 2.6: $E_x = \\int_{-\\infty}^{\\infty} |x(t)|^2\\,dt$. Nếu $0 < E_x < \\infty$ thì là tín hiệu năng lượng (và $P_x = 0$).',
      method: 'Nhớ bình phương cả hàm mũ: $(A e^{-at})^2 = A^2 e^{-2at}$ (chú ý số $2$ trên mũ!). Lấy tích phân: $E = A^2 \\left[\\frac{e^{-2at}}{-2a}\\right]_0^\\infty = \\frac{A^2}{2a}$.',
      why: '<strong>Chọn B, C:</strong> tích phân hữu hạn dương $E = \\frac{A^2}{2a}$ nên là tín hiệu năng lượng. Loại <strong>A ($\\frac{A^2}{a}$)</strong> vì quên bình phương $e^{-at} \\to e^{-2at}$, và loại <strong>D</strong> vì công suất trung bình bằng $0$.'
    },
    {
      id: 'mcq-tb-2-11', chapter: 2, sectionId: '2.8', sources: ['Giáo trình IT4593', 'Quiz 2025.1'], type: 'single',
      prompt: 'Cho $x(t) = \\mathrm{rect}(t) = 1$ khi $-\\frac{1}{2}\\le t \\le \\frac{1}{2}$ ($0$ khác). Phổ biên độ $|X(f)|$ là:',
      options: [
        '$|X(f)| = \\frac{\\sin(\\pi f)}{\\pi f}$',
        '$|X(f)| = \\frac{\\sin(\\pi f)}{\\pi f}$ ($f\\neq 0$), $1$ ($f=0$)',
        '$|X(f)| = \\left|\\frac{\\sin(\\pi f)}{\\pi f}\\right|$ ($f\\neq 0$), $1$ ($f=0$)',
        '$|X(f)| = 1$'
      ],
      correct: 2,
      explanation: 'Biến đổi Fourier là $X(f)=\\mathrm{sinc}(f)$, nên phổ biên độ $|X(f)|\\ge 0$ phải có dấu trị tuyệt đối.',
      basis: 'Theo biến đổi Fourier chuẩn Mục 2.8 & 8.5: $X(f) = \\int_{-1/2}^{1/2} e^{-j2\\pi f t}\\,dt = \\frac{\\sin(\\pi f)}{\\pi f} = \\mathrm{sinc}(f)$ (với giới hạn tại $f=0$ bằng $1$).',
      method: 'Chú ý hai yêu cầu cùng lúc của <strong>phổ biên độ $|X(f)|$</strong>: (1) Phải luôn không âm $|X(f)| \\ge 0$ (cần dấu giá trị tuyệt đối vì $\\mathrm{sinc}(f)$ đổi dấu âm ở $1 < |f| < 2$); (2) Xác định rõ giá trị tại $f = 0$ bằng $1$ để tránh chia $0/0$.',
      why: '<strong>Chọn C:</strong> duy nhất có đủ cả dấu trị tuyệt đối lẫn nhánh $f=0$. Loại <strong>A, B</strong> vì thiếu dấu $|\\cdot|$ (để phổ biên độ nhận giá trị âm là sai!), loại <strong>D</strong> (đó là phổ của xung Dirac $\\delta(t)$, không phải $\\mathrm{rect}(t)$).'
    },
    {
      id: 'mcq-tb-2-12', chapter: 2, sectionId: '2.6', sources: ['Giáo trình IT4593', 'Quiz 2025.1'], type: 'multi',
      prompt: 'Trong các tín hiệu sau đây, những tín hiệu nào là tín hiệu năng lượng?',
      options: ['$x_1(t) = \\sin(2\\pi t)$', '$x_2(t) = \\sin(2\\pi t)e^{-|t|}$', '$x_3(t) = e^{-t^2}$', '$x_4(t) = t e^{-|t|}$'],
      correct: [1, 2, 3],
      explanation: 'Các hàm suy giảm mũ $e^{-|t|}$ hoặc $e^{-t^2}$ đều khả tích bình phương trên $\\mathbb{R}$; còn $\\sin(2\\pi t)$ tuần hoàn nên có năng lượng vô hạn.',
      basis: 'Theo Mục 2.6, tín hiệu năng lượng phải thỏa $0 < \\int_{-\\infty}^{\\infty} |x(t)|^2\\,dt < \\infty$; quy tắc nhanh là hàm suy giảm theo mũ $e^{-a|t|}$ hay Gauss $e^{-t^2}$ lấn át mọi đa thức $t^k$ và hàm sin bị chặn.',
      method: 'So sánh tốc độ tắt dần khi $|t|\\to\\infty$: (A) dao động mãi không tắt → $E=\\infty$; (B) $|\\sin| e^{-|t|} \\le e^{-|t|} \\implies$ hội tụ; (C) $e^{-2t^2}$ (tích phân Gauss $=\\sqrt{\\pi/2}$) → hội tụ; (D) $t^2 e^{-2|t|}$ (tích phân Gamma $=1/2$) → hội tụ.',
      why: '<strong>Chọn B, C, D:</strong> cả ba đều có tích phân năng lượng hữu hạn dương. Loại <strong>A ($\\sin(2\\pi t)$)</strong> vì tuần hoàn vô hạn nên là tín hiệu công suất ($P = 1/2, E = \\infty$).'
    },
    {
      id: 'mcq-tb-2-13', chapter: 2, sectionId: '2.7', sources: ['Giáo trình IT4593'], type: 'single',
      prompt: 'Cho tín hiệu rời rạc ngẫu nhiên $x[n] = x[n-1]+1$ ($n\\ge 1$), $0$ ($n<0$), với $x[0]\\sim\\mathcal{N}(0,1)$. Kỳ vọng $\\mathbb{E}\\{x[n]\\}$ là:',
      options: ['$\\mathbb{E}\\{x[n]\\} = n,\\;\\forall n\\ge 1$', '$\\mathbb{E}\\{x[n]\\} = 0$', '$\\mathbb{E}\\{x[n]\\} = n-1$', '$\\mathbb{E}\\{x[n]\\} = 1$'],
      correct: 0,
      explanation: 'Quy nạp $x[n]=x[0]+n \\implies \\mathbb{E}\\{x[n]\\} = \\mathbb{E}\\{x[0]\\}+n = n$.',
      basis: 'Theo tính tuyến tính của toán tử kỳ vọng (Mục 2.7): $\\mathbb{E}[X + c] = \\mathbb{E}[X] + c$, và do $x[0]\\sim\\mathcal{N}(0,1)$ nên $\\mathbb{E}[x[0]] = 0$.',
      method: 'Lấy kỳ vọng hai vế hệ thức truy hồi: $\\mathbb{E}[x[n]] = \\mathbb{E}[x[n-1]] + 1$ với giá trị đầu $\\mathbb{E}[x[0]] = 0$. Thử vài bước: $n=1\\to 1$, $n=2\\to 2$, tổng quát $\\mathbb{E}[x[n]] = n$.',
      why: '<strong>Chọn A ($n$):</strong> khớp chính xác với nghiệm truy hồi cộng $1$ bắt đầu từ $0$. Loại <strong>B</strong> (bỏ sót số $+1$), <strong>C</strong> (lệch chỉ số $1$ bước), và <strong>D</strong> (không cộng dồn qua các bước $n$).'
    },
    {
      id: 'mcq-tb-2-14', chapter: 2, sectionId: '2.8', sources: ['Giáo trình IT4593', 'Quiz 2025.1'], type: 'single',
      prompt: 'Cho tín hiệu năng lượng $x(t)$ có năng lượng $E$. Năng lượng của tín hiệu $y(t) = x(2t - 3)$ là:',
      options: ['$E$', '$\\frac{E}{2}$', '$\\frac{E}{4}$', '$2E$'],
      correct: 1,
      explanation: 'Đổi biến $u=2t-3$: $E_y = \\int |x(2t-3)|^2 dt = \\frac{1}{2}\\int |x(u)|^2 du = \\frac{E}{2}$.',
      basis: 'Theo tính chất năng lượng dưới phép biến đổi trục thời gian (Mục 2.8): $E_{x(at+b)} = \\frac{1}{|a|}E_x$ (dịch $b$ không làm đổi năng lượng; co nén thời gian $|a|>1$ làm giảm năng lượng đi $|a|$ lần).',
      method: 'Xác định ngay hệ số $a$ đứng trước $t$ trong $x(2t-3)$: $a = 2, b = -3$. Thay vào công thức: $E_y = \\frac{E}{|2|} = \\frac{E}{2}$.',
      why: '<strong>Chọn B ($E/2$):</strong> vì xung bị nén bề rộng đi một nửa theo thời gian nên diện tích dưới $|y(t)|^2$ giảm đi 2 lần. Loại <strong>A</strong> (quên hệ số nén $a=2$), <strong>C</strong> (nhầm sang $1/a^2$), và <strong>D</strong> (làm ngược giữa nén và giãn).'
    },
    {
      id: 'mcq-tb-2-15', chapter: 2, sectionId: '2.6', sources: ['Giáo trình IT4593', 'Quiz 2025.1'], type: 'multi',
      prompt: 'Cho hai tín hiệu năng lượng $x(t), y(t) > 0$. Những tín hiệu nào sau đây là tín hiệu năng lượng?',
      options: ['$x(t) + y(t)$', '$2x(t) + 3y(t)e^{-2|t|}$', '$x(t)\\sin(2\\pi t)$', '$3x(t) + 1$'],
      correct: [0, 1, 2],
      explanation: 'A, B, C đều có tích phân bình phương hữu hạn; D cộng thêm hằng số $1$ nên $E=\\infty$.',
      basis: 'Theo bất đẳng thức $(u+v)^2 \\le 2(u^2+v^2)$ và Mục 2.6: tổ hợp tuyến tính hoặc nhân tín hiệu năng lượng với hàm bị chặn ($|g(t)|\\le 1$) vẫn bảo toàn tính hữu hạn của năng lượng.',
      method: 'Kiểm tra từng biểu thức: (A) $\\int(x+y)^2 \\le 2(E_x+E_y) < \\infty$; (B) $e^{-2|t|}\\le 1$ nên bị chặn bởi $2x+3y$; (C) $|\\sin|\\le 1 \\implies \\int x^2\\sin^2 \\le E_x < \\infty$; (D) khi $|t|\\to\\infty$, $3x(t)+1 \\to 1 \\neq 0$ nên $P=1, E=\\infty$.',
      why: '<strong>Chọn A, B, C:</strong> đều có $0 < E < \\infty$ (chú ý do $x, y > 0$ nên $x+y$ không thể triệt tiêu về $0$). Loại <strong>D ($3x(t)+1$)</strong> vì hằng số DC $1$ kéo dài vô hạn làm tổng năng lượng phân kỳ tới $\\infty$.'
    },
    {
      id: 'mcq-tb-2-16', chapter: 2, sectionId: '2.6', sources: ['Giáo trình IT4593', 'Quiz 2025.1'], type: 'single',
      prompt: 'Trong các phát biểu sau đây về tính chất tín hiệu, phát biểu nào luôn chính xác?',
      options: [
        'Mọi tín hiệu tuần hoàn đều là tín hiệu công suất.',
        'Tín hiệu tuần hoàn là tín hiệu năng lượng.',
        'Nếu $x(t)$ là một tín hiệu công suất thì $x(2t)$ cũng là tín hiệu công suất.',
        'Tồn tại tín hiệu năng lượng $x(t)$ thỏa mãn $\\lim_{t\\to+\\infty} x(t) = L > 0$.'
      ],
      correct: 2,
      explanation: 'Phép co giãn $x(2t)$ giữ nguyên công suất trung bình $P_{x(2t)}=P_x\\in(0,\\infty)$. Câu A loại trừ tín hiệu $0$ hoặc $\\tan t$ không khả tích bình phương trên chu kỳ.',
      basis: 'Theo Mục 2.8, phép biến đổi thời gian $y(t)=x(at+b)$ ($a\\neq 0$) <strong>bảo toàn hoàn toàn công suất trung bình</strong>: $P_{x(at+b)} = P_x$.',
      method: 'Tìm phản ví dụ loại các câu sai tuyệt đối: (A) $x(t) = \\tan(t)$ hoặc $x(t) \\equiv 0$ đều tuần hoàn nhưng không có $0 &lt; P &lt; \\infty$; (B) $\\cos(t)$ có $E=\\infty$; (D) nếu $\\lim_{t\\to+\\infty} x(t)=L>0$ thì đuôi tích phân $\\int_M^\\infty L^2/4\\,dt = \\infty$ (vô lý).',
      why: '<strong>Chọn C:</strong> luôn đúng tuyệt đối vì $P_{x(2t)} = P_x \\in (0,\\infty)$ (chứng minh bằng đổi biến $u=2t$ ở Mục 2.8). Loại <strong>A</strong> (bị phản ví dụ $\\tan t$ và $0$), <strong>B</strong> (tuần hoàn khác 0 có $E=\\infty$), và <strong>D</strong> (mâu thuẫn hội tụ tích phân).'
    },
    {
      id: 'mcq-tb-2-17', chapter: 2, sectionId: '2.5', sources: ['Giáo trình IT4593', 'Quiz 2025.1'], type: 'single',
      prompt: 'Cho $x(t) = 3\\cos(2\\pi t) + 4\\sin(3\\pi t) - \\cos(4\\pi t + \\frac{\\pi}{7})$. Tần số lấy mẫu tối thiểu Nyquist là:',
      options: ['$1$', '$1.5$', '$4$', '$2$'],
      correct: 2,
      explanation: 'Các tần số thành phần là $1\\;\\mathrm{Hz},\\ 1.5\\;\\mathrm{Hz},\\ 2\\;\\mathrm{Hz} \\implies f_{\\max}=2\\;\\mathrm{Hz} \\implies f_{s,\\min} = 2f_{\\max} = 4\\;\\mathrm{Hz}$.',
      basis: 'Định lý lấy mẫu Nyquist–Shannon (Mục 2.1 & 2.5): với tổng hữu hạn các hàm điều hòa dạng $A_i\\cos(2\\pi f_i t + \\phi_i)$, tần số cực đại $f_{\\max} = \\max_i f_i$ (biên độ và pha đầu không ảnh hưởng tới phổ tần).',
      method: 'Chia hệ số trước $t$ cho $2\\pi$: $2\\pi/(2\\pi)=1\\;\\mathrm{Hz}$; $3\\pi/(2\\pi)=1.5\\;\\mathrm{Hz}$; $4\\pi/(2\\pi)=2\\;\\mathrm{Hz}$. Lấy $\\max = 2\\;\\mathrm{Hz}$ rồi nhân $2$ được $f_{s,\\min} = 4\\;\\mathrm{Hz}$.',
      why: '<strong>Chọn C ($4$):</strong> đúng bằng $2f_{\\max} = 2\\times 2$. Loại <strong>D ($2$)</strong> vì quên nhân 2 (nhầm $f_{\\max}$ với $f_{s,\\min}$), loại <strong>A, B</strong> vì lấy nhầm tần số của thành phần nhỏ hơn.'
    },
    {
      id: 'mcq-tb-2-18', chapter: 2, sectionId: '2.5', sources: ['Giáo trình IT4593', 'Quiz 2025.1'], type: 'multi',
      prompt: 'Trong các tín hiệu sau đây, những tín hiệu nào là tín hiệu tuần hoàn?',
      options: [
        '$x(t) = 2\\cos(2t) + 3\\sin(2t),\\;\\forall t\\in\\mathbb{R}$',
        '$x[n] = 2\\cos(2n) - \\sin(2n),\\;\\forall n\\in\\mathbb{Z}$',
        '$x(t) = \\cos^2(2\\pi t),\\;\\forall t\\in\\mathbb{R}$',
        '$x[n] = \\cos^3\\!\\left(\\frac{n\\pi}{2}+\\frac{\\pi}{3}\\right),\\;\\forall n\\in\\mathbb{Z}$'
      ],
      correct: [0, 2, 3],
      explanation: 'A tuần hoàn $T_0=\\pi$, C tuần hoàn $T_0=1/2$, D tuần hoàn $N=4$. Riêng B không tuần hoàn vì $\\frac{2}{2\\pi}=\\frac{1}{\\pi}\\notin\\mathbb{Q}$.',
      basis: 'Theo Mục 2.5: trong miền <em>liên tục</em>, tổng sin/cos cùng $\\Omega$ luôn tuần hoàn ($T_0 = 2\\pi/\\Omega$); trong miền <em>rời rạc</em>, $\\cos(\\omega_0 n)$ chỉ tuần hoàn khi và chỉ khi <strong>$\\frac{\\omega_0}{2\\pi} \\in \\mathbb{Q}$</strong>.',
      method: 'Kiểm tra từng biểu thức: (A) liên tục, cùng $\\Omega=2 \\implies T_0=\\pi$; (B) rời rạc, $\\omega_0=2 \\implies \\frac{2}{2\\pi}=\\frac{1}{\\pi}\\notin\\mathbb{Q}$ (KHÔNG tuần hoàn!); (C) liên tục, $\\cos^2(2\\pi t)=\\frac{1+\\cos(4\\pi t)}{2} \\implies T_0=1/2$; (D) rời rạc, $\\omega_0=\\pi/2 \\implies \\frac{\\pi/2}{2\\pi}=\\frac{1}{4}\\in\\mathbb{Q} \\implies N=4$ (lũy thừa 3 vẫn giữ chu kỳ $N=4$).',
      why: '<strong>Chọn A, C, D:</strong> cả ba đều thỏa điều kiện tuần hoàn trong miền tương ứng. Loại <strong>B</strong> vì mắc đúng bẫy kinh điển thiếu $\\pi$ trong tần số góc rời rạc $\\cos(2n)$.'
    },
    {
      id: 'mcq-tb-2-19', chapter: 2, sectionId: '2.1', sources: ['Giáo trình IT4593', 'Quiz 2025.1'], type: 'single',
      prompt: 'Lấy mẫu tín hiệu liên tục $x(t)$ với chu kỳ $T_s > 0$ thu được dãy $x[n]=x(nT_s)$. Phát biểu nào chính xác?',
      options: [
        'Nếu $x(t)$ tuần hoàn thì $x[n]$ luôn tuần hoàn.',
        'Nếu tần số lớn nhất trong phổ $x(t)$ là $f_{\\max}$ thì tần số lấy mẫu tối thiểu tránh aliasing là $2f_{\\max}$.',
        'Nếu $x(t)$ là tín hiệu năng lượng thì $x[n]$ luôn là tín hiệu năng lượng.',
        'Nếu $x[n]$ tuần hoàn thì $x(t)$ cũng tuần hoàn.'
      ],
      correct: 1,
      explanation: 'B đúng theo định lý Nyquist–Shannon. A sai khi $T_0/T_s\\notin\\mathbb{Q}$; C sai với xung hẹp tại $nT_s$; D sai do aliasing.',
      basis: 'Định lý lấy mẫu Nyquist–Shannon (Mục 2.1) & điều kiện tuần hoàn rời rạc (Mục 2.5): $x[n] = \\cos(2\\pi f_0 T_s n)$ chỉ tuần hoàn khi $f_0 T_s \\in \\mathbb{Q}$.',
      method: 'Tìm phản ví dụ cho các câu sai tuyệt đối: (A) $x(t)=\\cos(2t)$ ($T_0=\\pi$) lấy mẫu $T_s=1$ cho $\\cos(2n)$ không tuần hoàn; (C) xung tam giác cực hẹp lặp tại $t=n$ nhưng biên độ giảm (hoặc xung chỉ tồn tại giữa các mẫu → $x[n]\\equiv 0$ có $E=0$); (D) $x(t) = \\cos(2\\pi t) + \\text{xung lệch tại } t\\notin\\mathbb{Z}$ vẫn cho $x[n]=1$ tuần hoàn!',
      why: '<strong>Chọn B:</strong> đúng định lý Nyquist–Shannon chuẩn xác. Loại <strong>A, C, D</strong> vì đều có phản ví dụ rõ ràng khi lấy mẫu làm mất thông tin giữa các mốc $nT_s$ hoặc tạo tỷ số chu kỳ vô tỉ.'
    },
    {
      id: 'mcq-tb-2-20', chapter: 2, sectionId: '2.7', sources: ['Giáo trình IT4593'], type: 'single',
      prompt: 'Cho $x[n]=\\frac{x[n-1]+x[n-2]}{2}$ ($n\\ge 2$) với $x[0],x[1]\\stackrel{\\text{i.i.d.}}{\\sim}\\mathcal{N}(0,1)$. Phát biểu nào đúng?',
      options: [
        'Với mọi $n\\ge 0$, $\\mathbb{E}\\{x[n]\\} = 0$.',
        'Với mọi $n\\ge 0$, $x[n] \\sim \\mathcal{N}(0, 1)$.',
        'Với mọi $n\\ge 0$, $V\\{x[n]\\} = 1$.',
        'Với mọi $n\\ge 2$, $x[n]$ độc lập với $x[n-1]$.'
      ],
      correct: 0,
      explanation: 'Kỳ vọng bảo toàn bằng $0$, nhưng $V(x[2]) = (1+1)/4 = 1/2 \\neq 1$ và $x[2]$ phụ thuộc $x[1]$.',
      basis: 'Theo tính chất kỳ vọng & phương sai của tổ hợp tuyến tính các biến ngẫu nhiên độc lập (Mục 2.7): $\\mathbb{E}[\\frac{X+Y}{2}] = \\frac{\\mathbb{E}[X]+\\mathbb{E}[Y]}{2}$, nhưng $\\mathrm{Var}(\\frac{X+Y}{2}) = \\frac{\\mathrm{Var}(X)+\\mathrm{Var}(Y)}{4}$.',
      method: 'Thử trực tiếp tại $n = 2$: $\\mathbb{E}[x[2]] = (0+0)/2 = 0$; $\\mathrm{Var}(x[2]) = (1+1)/4 = 0.5 \\neq 1$; $\\mathrm{Cov}(x[2], x[1]) = 0.5 \\neq 0$ (không độc lập!).',
      why: '<strong>Chọn A:</strong> bằng quy nạp mạnh, mọi $x[n]$ đều có kỳ vọng bằng $0$. Loại <strong>B</strong> và <strong>C</strong> vì phương sai ngay tại $n=2$ đã tụt xuống $1/2 \\neq 1$; loại <strong>D</strong> vì $x[2]$ chứa trực tiếp $x[1]/2$ nên phụ thuộc tuyến tính.'
    },

    // ================= CHƯƠNG 3 (17 Qs) =================
    {
      id: 'mcq-tb-3-1', chapter: 3, sectionId: '3.3', sources: ['Giáo trình IT4593', 'Quiz 2025.1'], type: 'single',
      prompt: 'Thời gian tồn tại mỗi bit $T_b$ liên hệ với tốc độ bit $R_b$ như thế nào?',
      options: ['$T_b = R_b$', '$T_b = \\frac{1}{R_b}$', '$T_b = \\frac{R_b}{2}$', '$T_b = \\frac{2}{R_b}$'],
      correct: 1,
      explanation: '$T_b = 1/R_b$.',
      basis: 'Theo Mục 3.1 & 3.3, $R_b$ [bit/s] là số bit truyền trong 1 giây, nên thời gian tồn tại 1 bit là $T_b = 1/R_b$ [s].',
      method: 'Kiểm tra thứ nguyên (đơn vị): $[T_b] = \\mathrm{s}$, $[1/R_b] = 1/(\\mathrm{bit/s}) = \\mathrm{s/bit}$.',
      why: '<strong>Chọn B ($T_b = 1/R_b$):</strong> duy nhất đúng cả ý nghĩa lẫn thứ nguyên. Loại <strong>A, C, D</strong> vì tỷ lệ thuận với $R_b$ (tốc độ càng nhanh thì mỗi bit phải càng ngắn chứ không thể dài ra).'
    },
    {
      id: 'mcq-tb-3-2', chapter: 3, sectionId: '3.3', sources: ['Giáo trình IT4593', 'Quiz 2025.1'], type: 'single',
      prompt: 'Chùm tín hiệu $\\mathcal{M}$ gồm $m$ tín hiệu dùng để truyền đồng thời $k$ bit. Quan hệ đúng giữa $m, k$ và chu kỳ ký hiệu $T$ là:',
      options: ['$m = k^2,\\; T = k$', '$m = 2^k,\\; T = T_b/k$', '$m = 2^k,\\; T = k T_b$', '$m = k T_b,\\; T = 2^k$'],
      correct: 2,
      explanation: 'Cần $m=2^k$ ký hiệu phân biệt và mỗi ký hiệu mang $k$ bit nên $T = kT_b$.',
      basis: 'Theo Mục 3.3: có $2^k$ chuỗi nhị phân khác nhau dài $k$ bit nên chùm tín hiệu cần đúng $m = 2^k$ dạng sóng; để giữ nguyên tốc độ bit $R_b = 1/T_b$, thời gian mỗi ký hiệu phải dài gấp $k$ lần thời gian 1 bit: $T = k T_b$.',
      method: 'Thử nhanh với QPSK ($k = 2$): có $m = 2^2 = 4$ pha, mỗi pha gom $2$ bit nên $T = 2T_b$ (chứ không phải $T_b/2$!).',
      why: '<strong>Chọn C ($m=2^k,\\ T=kT_b$):</strong> đúng cả số ký hiệu lẫn thời gian ký hiệu. Loại <strong>A</strong> ($k^2 \\neq 2^k$ khi $k=3$), <strong>B</strong> (đảo ngược $T$ thành $T_b/k$), và <strong>D</strong> (sai hoàn toàn thứ nguyên).'
    },
    {
      id: 'mcq-tb-3-3', chapter: 3, sectionId: '3.6', sources: ['Giáo trình IT4593', 'Quiz 2025.1'], type: 'single',
      prompt: 'Khoảng cách Hamming $d_H(\\mathbf{u},\\mathbf{v})$ giữa hai vector nhị phân cùng độ dài được định nghĩa là:',
      options: ['Tổng bình phương các phần tử khác nhau.', 'Số vị trí có cùng giá trị.', 'Số vị trí mà tại đó hai chuỗi khác nhau.', 'Khoảng cách Euclid giữa hai vector.'],
      correct: 2,
      explanation: 'Khoảng cách Hamming là số vị trí bit khác nhau giữa $\\mathbf{u}$ và $\\mathbf{v}$.',
      basis: 'Theo Mục 3.6, trong không gian Hamming $\\mathbb{H}_k = \\{0,1\\}^k$, $d_H(\\mathbf{u}, \\mathbf{v}) = \\sum_{i=1}^k (u_i \\oplus v_i)$ đếm số tọa độ bit khác nhau.',
      method: 'Kiểm tra tính chất $d_H(\\mathbf{u}, \\mathbf{u}) = 0$: hai chuỗi giống hệt nhau phải có khoảng cách bằng $0$ (chứ không phải $k$).',
      why: '<strong>Chọn C:</strong> đúng định nghĩa chuẩn. Loại <strong>B</strong> (nếu đếm vị trí giống nhau thì $d_H(\\mathbf{u},\\mathbf{u}) = k \\neq 0$, sai tiên đề mê-tric), loại <strong>A</strong> và <strong>D</strong> (liên quan khoảng cách Euclid bình phương/căn bậc hai trên $\\mathbb{R}^d$, dù trên bit 0/1 $d_H = d_E^2$ chứ không phải $d_E$).'
    },
    {
      id: 'mcq-tb-3-4', chapter: 3, sectionId: '3.1', sources: ['Giáo trình IT4593', 'Quiz 2025.1'], type: 'single',
      prompt: 'Đại lượng nào đo lường tỷ lệ bit bị sai trên tổng số bit truyền qua kênh?',
      options: ['Tốc độ dòng bit $R_b$', 'Băng thông kênh $B$', 'Độ phức tạp', 'Tỷ lệ lỗi bit (BER)'],
      correct: 3,
      explanation: 'BER (Bit Error Rate) đo tỷ lệ bit lỗi.',
      basis: 'Theo 6 đại lượng đặc trưng của hệ thống số (Mục 3.1), <strong>BER (Bit Error Rate)</strong> là thước đo độ tin cậy biểu diễn xác suất/tỷ lệ bit bị lỗi.',
      method: 'Dịch nghĩa trực tiếp cụm từ khóa "tỷ lệ bit bị sai" → Bit Error Rate (BER).',
      why: '<strong>Chọn D (BER):</strong> đúng định nghĩa. Loại <strong>A ($R_b$)</strong> đo tốc độ truyền bit, <strong>B ($B$)</strong> đo độ rộng phổ tần, và <strong>C</strong> đo chi phí tính toán/phần cứng.'
    },
    {
      id: 'mcq-tb-3-5', chapter: 3, sectionId: '3.8', sources: ['Giáo trình IT4593', 'Quiz 2025.1'], type: 'single',
      prompt: 'Điều chế biên độ xung $m$-PAM có đặc điểm cơ bản nào?',
      options: ['Điều chế thông dải 2 chiều.', 'Điều chế thông dải 1 chiều.', 'Điều chế băng tần cơ sở (baseband) 1 chiều.', 'Điều chế băng tần cơ sở 2 chiều.'],
      correct: 2,
      explanation: '$m$-PAM là điều chế băng tần cơ sở ($f_0=0$) trong không gian tín hiệu 1 chiều.',
      basis: 'Theo Mục 3.8 & 10.1, $m$-PAM có dạng $s_i(t) = a_i p(t)$: không nhân sóng mang cao tần ($f_0 = 0$) và chỉ dùng duy nhất $1$ hàm cơ sở $b_1(t) = p(t)/\\sqrt{E_p}$.',
      method: 'Phân tách 2 thuộc tính: (1) Có sóng mang $\\cos(2\\pi f_0 t)$ không? Không → <em>băng tần cơ sở</em>. (2) Có mấy hàm cơ sở độc lập? $1$ → <em>1 chiều</em>.',
      why: '<strong>Chọn C:</strong> băng tần cơ sở 1 chiều. Loại <strong>A, B</strong> (thông dải dành cho ASK/PSK/QAM có $f_0\\neq 0$), loại <strong>D</strong> (2 chiều dành cho điều chế cầu phương I/Q như QPSK, QAM).'
    },
    {
      id: 'mcq-tb-3-6', chapter: 3, sectionId: '3.3', sources: ['Giáo trình IT4593', 'Quiz 2025.1'], type: 'multi',
      prompt: 'Điều kiện nào mô tả đúng chuỗi dữ liệu nhị phân ngẫu nhiên lý tưởng?',
      options: [
        'Các bit độc lập thống kê với nhau.',
        '$\\Pr(u[i]=0) = \\Pr(u[i]=1) = 0.5$.',
        '$\\Pr(u[i]=1)=1,\\; \\Pr(u[i]=0)=0$.',
        'Chuỗi bit phải có chu kỳ xác định.'
      ],
      correct: [0, 1],
      explanation: 'Chuỗi nhị phân ngẫu nhiên lý tưởng gồm các bit i.i.d. với xác suất 0 và 1 bằng 0.5.',
      basis: 'Theo Mục 3.3, nguồn nhị phân ngẫu nhiên lý tưởng là dãy các biến Bernoulli <strong>i.i.d.</strong> (độc lập và đồng phân bố) với $\\Pr(0)=\\Pr(1)=1/2$ (nguồn có entropy cực đại $1\\;\\mathrm{bit/ký\\ hiệu}$).',
      method: 'Đối chiếu 2 chữ viết tắt trong i.i.d.: <em>independent</em> (độc lập thống kê → A) và <em>identically distributed, uniform</em> (phân bố đều 50/50 → B).',
      why: '<strong>Chọn A, B:</strong> ghép đủ hai điều kiện định nghĩa nguồn nhị phân lý tưởng. Loại <strong>C</strong> (chuỗi toàn bit 1 không mang thông tin, entropy = 0) và <strong>D</strong> (chuỗi tuần hoàn là tất định, không phải ngẫu nhiên).'
    },
    {
      id: 'mcq-tb-3-7', chapter: 3, sectionId: '3.6', sources: ['Giáo trình IT4593', 'Quiz 2025.1'], type: 'multi',
      prompt: 'Vai trò của "Gán nhãn nhị phân" ($e:\\mathbb{H}_k\\leftrightarrow\\mathcal{M}$) và "Bộ tạo xung" là:',
      options: [
        'Gán nhãn Gray giảm số bit sai khi nhầm lẫn giữa các ký hiệu lân cận.',
        'Gán nhãn nhị phân là ánh xạ 1–1 giữa vector $k$-bit trong $\\mathbb{H}_k$ và $m$ tín hiệu trong $\\mathcal{M}$.',
        'Bộ tạo dạng xung sinh ra dạng sóng truyền có băng thông phù hợp.',
        'Bộ tạo dạng xung mã hóa trực tiếp dữ liệu nhị phân (không qua ánh xạ) thành tương tự.'
      ],
      correct: [0, 1, 2],
      explanation: 'Gán nhãn ánh xạ 1–1 (thường dùng Gray), sau đó bộ tạo xung tạo dạng sóng vật lý phù hợp băng thông kênh.',
      basis: 'Theo Mục 3.6 & 8.3, bộ phát gồm 2 công đoạn tách biệt: (1) Ánh xạ 1–1 $e:\\mathbb{H}_k \\leftrightarrow \\mathcal{M}$ (ưu tiên mã Gray giảm BER); (2) Bộ tạo dạng xung $p(t)$ biến chuỗi ký hiệu rời rạc thành dạng sóng liên tục giới hạn phổ.',
      method: 'Đọc kỹ câu D để phát hiện từ phủ định sai: <em>"(không qua ánh xạ)"</em> → mâu thuẫn trực tiếp với câu B và mô hình bộ phát!',
      why: '<strong>Chọn A, B, C:</strong> mô tả chính xác cả hai khối. Loại <strong>D</strong> vì luôn phải qua bước ánh xạ bit sang ký hiệu $a[n]$ trước khi lọc tạo dạng xung $p(t)$.'
    },
    {
      id: 'mcq-tb-3-8', chapter: 3, sectionId: '3.6', sources: ['Giáo trình IT4593', 'Quiz 2025.1'], type: 'multi',
      prompt: 'Cho $\\mathbf{u}=(10110)$ và $\\mathbf{v}=(11011)$. Phát biểu nào đúng về khoảng cách Hamming $d_H(\\mathbf{u},\\mathbf{v})$?',
      options: [
        'Là số vị trí hai chuỗi giống nhau.',
        'Là số vị trí hai chuỗi khác nhau.',
        '$d_H(\\mathbf{u},\\mathbf{v}) = 3$.',
        'Được dùng trong lý thuyết mã hóa để xác định khả năng phát hiện và sửa lỗi.'
      ],
      correct: [1, 2, 3],
      explanation: 'Hai chuỗi khác nhau tại các vị trí bit thứ 2, 3 và 5 nên $d_H = 3$.',
      basis: 'Theo định nghĩa khoảng cách Hamming Mục 3.6: $d_H(\\mathbf{u},\\mathbf{v})$ là trọng số Hamming của phép XOR $\\mathbf{u} \\oplus \\mathbf{v}$; mã kênh có khoảng cách tối thiểu $d_{\\min}$ phát hiện được $d_{\\min}-1$ lỗi và sửa được $\\lfloor (d_{\\min}-1)/2\\rfloor$ lỗi.',
      method: 'Thực hiện XOR từng cột:<br><code>u = 1 0 1 1 0</code><br><code>v = 1 1 0 1 1</code><br><code>⊕ = 0 1 1 0 1</code> → đếm đúng <strong>3 số 1</strong>!',
      why: '<strong>Chọn B, C, D:</strong> B đúng định nghĩa, C đúng kết quả tính ($3$), D đúng ứng dụng lý thuyết mã hóa kênh. Loại <strong>A</strong> vì đó là ngược lại của khoảng cách Hamming.'
    },
    {
      id: 'mcq-tb-3-9', chapter: 3, sectionId: '3.6', sources: ['Giáo trình IT4593', 'Quiz 2025.1'], type: 'multi',
      prompt: 'Cho 4 tín hiệu trong $\\mathcal{M}$. Những cách gán nhãn nhị phân $e:\\mathbb{H}_2\\leftrightarrow\\mathcal{M}$ nào hợp lệ?',
      options: [
        '$s_1\\leftrightarrow 1,\\ s_2\\leftrightarrow 0,\\ s_3\\leftrightarrow 10,\\ s_4\\leftrightarrow 01$',
        '$s_1\\leftrightarrow 10,\\ s_2\\leftrightarrow 11,\\ s_3\\leftrightarrow 01,\\ s_4\\leftrightarrow 00$',
        '$s_1\\leftrightarrow 00,\\ s_2\\leftrightarrow 01,\\ s_3\\leftrightarrow 10,\\ s_4\\leftrightarrow 11$',
        '$s_1\\leftrightarrow 10,\\ s_2\\leftrightarrow 01,\\ s_3\\leftrightarrow 10,\\ s_4\\leftrightarrow 11$'
      ],
      correct: [1, 2],
      explanation: 'Gán nhãn nhị phân phải là song ánh 1–1 từ $\\mathbb{H}_2$ ($4$ vector 2-bit phân biệt) sang $\\mathcal{M}$. A sai độ dài bit, D trùng nhãn 10.',
      basis: 'Theo Mục 3.6, phép gán nhãn $e : \\mathbb{H}_k \\leftrightarrow \\mathcal{M}$ ($k=\\log_2 4=2$) bắt buộc là một <strong>song ánh</strong>: mỗi nhãn thuộc đúng $\\mathbb{H}_2 = \\{00, 01, 10, 11\\}$ và không hai tín hiệu nào dùng chung một nhãn.',
      method: 'Kiểm tra 2 điều kiện cho từng phương án: (1) Đủ độ dài $2$ bit? (2) Tất cả $4$ nhãn có đôi một phân biệt (không trùng)?',
      why: '<strong>Chọn B, C:</strong> cả hai đều chứa đủ 4 vector 2-bit phân biệt (B là mã Gray, C là mã nhị phân tự nhiên — cả hai đều <em>hợp lệ</em> về song ánh!). Loại <strong>A</strong> vì chứa nhãn 1-bit (`1`, `0`) không thuộc $\\mathbb{H}_2$; loại <strong>D</strong> vì lặp nhãn `10` cho cả $s_1$ lẫn $s_3$ (không giải mã ngược duy nhất được).'
    },
    {
      id: 'mcq-tb-3-10', chapter: 3, sectionId: '3.6', sources: ['Giáo trình IT4593', 'Quiz 2025.1'], type: 'multi',
      prompt: 'Phát biểu nào đúng về Gán nhãn nhị phân và Gán nhãn Gray?',
      options: [
        'Gán nhãn nhị phân chuyển thẳng chuỗi bit thành tín hiệu tương tự.',
        'Gán nhãn Gray đảm bảo tất cả ký hiệu có cùng năng lượng.',
        'Gán nhãn nhị phân là phép ánh xạ 1–1 giữa $\\mathbb{H}_k$ và $\\mathcal{M}$.',
        'Gán nhãn Gray giúp giảm số bit sai khi nhầm sang ký hiệu lân cận.'
      ],
      correct: [2, 3],
      explanation: 'C đúng định nghĩa ánh xạ 1–1; D đúng mục đích của mã Gray.',
      basis: 'Theo Mục 3.6 & 8.3: gán nhãn nhị phân là song ánh 1–1 giữa từ mã $\\mathbb{H}_k$ và ký hiệu $\\mathcal{M}$; gán nhãn Gray là trường hợp tối ưu đảm bảo $d_H = 1$ cho các cặp láng giềng cách $d_{\\min}$.',
      method: 'Loại nhanh các câu gán nhầm chức năng của khối khác (như bộ tạo xung/DAC ở A, hoặc tính chất hình học của PSK ở B).',
      why: '<strong>Chọn C, D:</strong> đúng hoàn toàn bản chất gán nhãn nhị phân và Gray. Loại <strong>A</strong> (chuyển sang dạng sóng là nhiệm vụ của bộ điều chế/tạo xung) và <strong>B</strong> (mã Gray dùng cho cả 4-PAM, 16-QAM vốn có các mức năng lượng khác nhau!).'
    },
    {
      id: 'mcq-tb-3-11', chapter: 3, sectionId: '3.3', sources: ['Giáo trình IT4593', 'Quiz 2025.1'], type: 'multi',
      prompt: 'Xét chuỗi bit ngẫu nhiên lý tưởng $u_T[i]\\in\\{0,1\\}$. Phát biểu nào chính xác?',
      options: [
        '$\\mathbb{E}[u_T[i]] = \\frac{1}{2},\\;\\forall i$',
        '$\\mathbb{E}[u_T[i]^2] = \\frac{1}{4},\\;\\forall i$',
        'Trong miền tần số, phổ năng lượng chuỗi phân bố đều.',
        'Giá trị bit tại vị trí $i$ độc lập với mọi bit ở vị trí $j\\neq i$.'
      ],
      correct: [0, 2, 3],
      explanation: 'Vì $u_T[i]\\in\\{0,1\\}$, ta có $u_T[i]^2 = u_T[i] \\implies \\mathbb{E}[u_T[i]^2] = 1/2 \\neq 1/4$.',
      basis: 'Theo thống kê nguồn bit i.i.d. Mục 3.3: $\\mathbb{E}[u] = 0(0.5)+1(0.5)=1/2$, $\\mathbb{E}[u^2] = 0^2(0.5)+1^2(0.5)=1/2$, còn $\\mathrm{Var}(u) = 1/2 - (1/2)^2 = 1/4$.',
      method: 'Chú ý phân biệt rạch ròi giữa <strong>mô-men bậc 2 $\\mathbb{E}[u^2] = 1/2$</strong> và <strong>phương sai $\\mathrm{Var}(u) = 1/4$</strong>!',
      why: '<strong>Chọn A, C, D:</strong> kỳ vọng bằng $1/2$ (A), các bit i.i.d. không tương quan nên phổ phân bố đều (C — nguồn trắng rời rạc) và độc lập nhau (D). Loại <strong>B</strong> vì mắc bẫy nhầm phương sai ($1/4$) thành $\\mathbb{E}[u^2]$ ($1/2$).'
    },
    {
      id: 'mcq-tb-3-12', chapter: 3, sectionId: '3.6', sources: ['Giáo trình IT4593', 'Quiz 2025.1'], type: 'multi',
      prompt: 'Xét không gian Hamming $\\mathbb{H}_k$. Những tính chất nào đúng với khoảng cách Hamming $d_H$?',
      options: [
        '$d_H(u,v) = d_H(v,u)$',
        '$d_H(u,v) = 0 \\iff u = v$',
        '$d_H(u, u) = 0$ (lưu ý: sách viết $d_H(u,0)=0$ là sai)',
        '$d_H(u,v) \\le d_H(u,w) + d_H(w,v)$'
      ],
      correct: [0, 1, 2, 3],
      explanation: 'Khoảng cách Hamming thỏa mãn đầy đủ 3 tiên đề mê-tric: đối xứng, xác định dương ($d_H(u,u)=0$) và bất đẳng thức tam giác. (Chú ý: bản in Giáo trình câu 3.12 viết $d_H(u,0)=0$ thì câu C đó sai).',
      basis: 'Theo Mục 3.6, khoảng cách Hamming $d_H$ là một mê-tric chuẩn trên $\\mathbb{H}_k$, thỏa mãn 3 tiên đề: xác định dương ($d_H(u,v)\\ge 0$ và $=0 \\iff u=v$), đối xứng ($d_H(u,v)=d_H(v,u)$) và bất đẳng thức tam giác.',
      method: 'Đối chiếu trực tiếp từng dòng với 3 tiên đề mê-tric. Lưu ý đọc kỹ chữ thứ hai trong $d_H(u, \\text{?})$ nếu gặp lại bản in cũ.',
      why: '<strong>Chọn cả A, B, C, D:</strong> với cách viết chuẩn $d_H(u, u)=0$ thì cả 4 mệnh đề đều là tính chất đúng của mê-tric Hamming (riêng nếu đề thi in nhầm $d_H(u,0)=0$ thì phải loại C vì phản ví dụ $u=(1,1) \\implies d_H(u,0)=2\\neq 0$).'
    },
    {
      id: 'mcq-tb-3-13', chapter: 3, sectionId: '3.6', sources: ['Giáo trình IT4593', 'Quiz 2025.1'], type: 'single',
      prompt: 'Trong không gian Hamming $\\mathbb{H}_k$, có bao nhiêu cặp không thứ tự $\\{\\mathbf{u},\\mathbf{v}\\}$ thỏa $d_H(\\mathbf{u},\\mathbf{v}) = 1$?',
      options: ['$2^k$', '$k 2^{k-1}$', '$2^{k-1}$', '$k$'],
      correct: 1,
      explanation: 'Mỗi trong $2^k$ đỉnh của siêu lập phương $k$-chiều nối với $k$ đỉnh kề nên số cạnh là $\\frac{k\\cdot 2^k}{2} = k 2^{k-1}$.',
      basis: 'Theo chứng minh siêu lập phương ở Mục 3.6: $\\mathbb{H}_k$ có $2^k$ đỉnh, mỗi đỉnh có đúng $k$ đỉnh láng giềng khác đúng 1 bit.',
      method: 'Áp dụng bổ đề bắt tay (mỗi cặp không thứ tự bị đếm 2 lần): $\\frac{2^k \\cdot k}{2} = k 2^{k-1}$. Tự kiểm chứng với $k = 2$ (hình vuông có 4 cạnh): $2\\cdot 2^1 = 4$ ✓; $k=3$ (lập phương có 12 cạnh): $3\\cdot 2^2 = 12$ ✓.',
      why: '<strong>Chọn B ($k 2^{k-1}$):</strong> duy nhất khớp cả chứng minh lẫn phép thử $k=2, 3$. Loại <strong>A ($2^k$)</strong> (số đỉnh, sai ngay ở $k=3$ vì $8\\neq 12$), <strong>C ($2^{k-1}$)</strong> và <strong>D ($k$)</strong> (quá nhỏ).'
    },
    {
      id: 'mcq-tb-3-14', chapter: 3, sectionId: '1.4', sources: ['Giáo trình IT4593'], type: 'single',
      prompt: 'Mã Hamming $(7,4)$: $\\mathbf{c}=(m_0,m_1,m_2,m_3,p_1,p_2,p_3)$ với $p_1=m_1\\oplus m_2\\oplus m_3,\\; p_2=m_0\\oplus m_2\\oplus m_3,\\; p_3=m_0\\oplus m_1\\oplus m_2$. Khoảng cách Hamming giữa từ mã của $\\mathbf{m}_1=(1,0,1,0)$ và $\\mathbf{m}_2=(0,1,0,1)$ là:',
      options: ['$3$', '$1$', '$2$', '$7$'],
      correct: 3,
      explanation: '$\\mathbf{c}_1=(1,0,1,0,1,0,0)$ và $\\mathbf{c}_2=(0,1,0,1,0,1,1)$ khác nhau tại cả $7$ bit $\\implies d_H = 7$.',
      basis: 'Áp dụng định nghĩa phép cộng modulo 2 (XOR) ở Mục 1.4 & khoảng cách Hamming ở Mục 3.6. Mẹo tuyến tính: do mã Hamming tuyến tính, $d_H(\\mathbf{c}_1, \\mathbf{c}_2) = w_H(\\mathbf{c}(\\mathbf{m}_1 \\oplus \\mathbf{m}_2))$.',
      method: '<strong>Cách nhanh nhất (tính tuyến tính!):</strong> Tính $\\Delta\\mathbf{m} = \\mathbf{m}_1 \\oplus \\mathbf{m}_2 = (1,1,1,1)$. Tính 3 bit kiểm tra của $(1,1,1,1)$: $p_1 = 1\\oplus 1\\oplus 1 = 1$, $p_2 = 1$, $p_3 = 1$. Vậy $\\Delta\\mathbf{c} = (1,1,1,1,1,1,1)$ có trọng số đúng <strong>7</strong>!',
      why: '<strong>Chọn D ($7$):</strong> đúng khoảng cách Hamming giữa hai từ mã đối nghịch toàn phần của mã Hamming $(7,4)$. Loại <strong>A ($3$)</strong> (nhầm khoảng cách tối thiểu $d_{\\min}=3$ của toàn mã với khoảng cách giữa 2 từ mã cụ thể này!), loại <strong>B, C</strong>.'
    },
    {
      id: 'mcq-tb-3-15', chapter: 3, sectionId: '3.8', sources: ['Giáo trình IT4593', 'Quiz 2025.1'], type: 'single',
      prompt: 'Chùm $\\mathcal{M}=\\{\\pm 3VP_T(t)\\cos(2\\pi f_0 t),\\; \\pm VP_T(t)\\cos(2\\pi f_0 t)\\}$ sử dụng phương pháp điều chế nào?',
      options: ['PAM', 'PSK', 'ASK (cụ thể 4-ASK)', 'FSK'],
      correct: 2,
      explanation: 'Biến thiên 4 mức biên độ của sóng mang $\\cos(2\\pi f_0 t)$ là điều chế khóa dịch biên độ 4-ASK.',
      basis: 'Theo bảng phân loại dạng sóng điều chế Mục 3.8: tín hiệu có sóng mang cố định $\\cos(2\\pi f_0 t)$ và hệ số biên độ thay đổi theo $m$ mức ($\\pm V, \\pm 3V$) là <strong>$m$-ASK</strong>.',
      method: 'Dò 3 dấu hiệu: (1) Có sóng mang $\\cos(2\\pi f_0 t)$? Có → loại PAM (băng cơ sở). (2) Tần số $f_0$ có đổi không? Không → loại FSK. (3) Biên độ có hằng số không? Không ($V$ và $3V$ khác nhau!) → loại PSK → chọn ASK.',
      why: '<strong>Chọn C (ASK — 4-ASK):</strong> khớp hoàn toàn cả 3 dấu hiệu. Loại <strong>A (PAM)</strong> vì có sóng mang cao tần; loại <strong>B (PSK)</strong> vì các điểm không cùng biên độ; loại <strong>D (FSK)</strong> vì chỉ có 1 tần số $f_0$.'
    },
    {
      id: 'mcq-tb-3-16', chapter: 3, sectionId: '3.8', sources: ['Giáo trình IT4593', 'Quiz 2025.1'], type: 'multi',
      prompt: 'Phát biểu nào chính xác về điều chế 4-ASK?',
      options: [
        'Mỗi ký hiệu biểu diễn hai bit nhị phân.',
        'Dữ liệu được biểu diễn theo 4 mức biên độ sóng mang.',
        'Dữ liệu được biểu diễn theo 4 mức tần số sóng mang.',
        'Tốc độ ký hiệu của 4-ASK gấp đôi tốc độ bit.'
      ],
      correct: [0, 1],
      explanation: '4-ASK có $k=\\log_2 4 = 2$ bit/ký hiệu và dùng 4 biên độ; tốc độ ký hiệu $R_s = R_b/2$.',
      basis: 'Theo Mục 3.3 & 3.8: 4-ASK là điều chế khóa dịch biên độ $m=4$ mức, số bit/ký hiệu $k = \\log_2 4 = 2$, suy ra tốc độ ký hiệu $R_s = R_b / 2$.',
      method: 'Kiểm tra từng thuộc tính của 4-ASK: số mức $m=4$, số bit/ký hiệu $k=2$, đại lượng điều chế = biên độ, $R_s = R_b/k = R_b/2$.',
      why: '<strong>Chọn A, B:</strong> A đúng số bit/ký hiệu ($2$), B đúng đại lượng biến thiên (4 mức biên độ). Loại <strong>C</strong> (nhầm sang 4-FSK) và <strong>D</strong> (đảo ngược quan hệ — $R_s$ bằng <em>một nửa</em> $R_b$, không phải gấp đôi!).'
    },
    {
      id: 'mcq-tb-3-17', chapter: 3, sectionId: '3.8', sources: ['Giáo trình IT4593', 'Quiz 2025.1'], type: 'single',
      prompt: 'Hai giá trị nhị phân được biểu diễn bằng hai tần số khác nhau trong phương pháp điều chế nào?',
      options: ['2-PSK', '2-ASK', '2-FSK', 'PAM'],
      correct: 2,
      explanation: 'FSK (Frequency Shift Keying) thay đổi tần số sóng mang.',
      basis: 'Theo Mục 3.8, <strong>FSK (Frequency Shift Keying)</strong> gán mỗi ký hiệu với một tần số sóng mang riêng biệt $f_i$.',
      method: 'Dịch chữ cái đầu tên viết tắt: <strong>A</strong>SK = Amplitude (biên độ), <strong>P</strong>SK = Phase (pha), <strong>F</strong>SK = Frequency (tần số).',
      why: '<strong>Chọn C (2-FSK):</strong> khóa dịch 2 tần số tương ứng 2 giá trị nhị phân. Loại <strong>A (2-PSK)</strong> đổi pha, <strong>B (2-ASK)</strong> đổi biên độ sóng mang, và <strong>D (PAM)</strong> đổi biên độ xung băng cơ sở.'
    }
  ]);
})();
