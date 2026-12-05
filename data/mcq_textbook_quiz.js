/* =========================================================
   Verified MCQs: Textbook Ch 1-6 + Quiz 2025.1 Ch 1-6 (Deduplicated)
   ========================================================= */
(function () {
  window.KTTT_DATA.registerMcqs([
    // ================= CHƯƠNG 1 =================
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
      explanation: 'Theo định nghĩa Chương 2, tín hiệu rời rạc (discrete-time signal) xác định tại các thời điểm rời rạc nhưng biên độ vẫn liên tục. Rời rạc cả hai mới là tín hiệu số.',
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
      explanation: 'Tín hiệu số dễ xử lý trên máy tính/DSP và có khả năng chống nhiễu, tái sinh tốt; tuy nhiên không thể chống nhiễu hoàn toàn (100%) hay tự động truyền nhanh hơn.'
    },
    {
      id: 'mcq-tb-1-3', chapter: 1, sectionId: '1.6', sources: ['Giáo trình IT4593', 'Quiz 2025.1'], type: 'single',
      prompt: 'Trong các loại vệ tinh sau, vệ tinh nào có độ trễ cao nhất?',
      options: ['GEO (Geostationary Earth Orbit).', 'MEO (Medium Earth Orbit).', 'LEO (Low Earth Orbit).', 'Cả ba loại vệ tinh có độ trễ ngang nhau.'],
      correct: 0,
      explanation: 'Vệ tinh địa tĩnh GEO ở độ cao khoảng $35.786\\;\\mathrm{km}$ nên thời gian truyền lan hai chiều lớn nhất (~250 ms).'
    },
    {
      id: 'mcq-tb-1-4', chapter: 1, sectionId: '1.6', sources: ['Giáo trình IT4593', 'Quiz 2025.1'], type: 'single',
      prompt: 'Kỹ thuật trải phổ nào được sử dụng trong công nghệ truyền thông Bluetooth?',
      options: ['DSSS (Direct Sequence Spread Spectrum).', 'FHSS (Frequency Hopping Spread Spectrum).', 'OFDM (Orthogonal Frequency Division Multiplexing).', 'CDMA (Code Division Multiple Access).'],
      correct: 1,
      explanation: 'Bluetooth sử dụng kỹ thuật nhảy tần trải phổ FHSS trên 79 kênh × 1 MHz ở băng ISM 2.4 GHz.'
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
      explanation: 'Số mức lượng tử giảm làm bước lượng tử $\\Delta$ tăng, khiến sai số lượng tử tăng và độ chính xác giảm.'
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
      explanation: 'LPF không thể loại bỏ phần nhiễu nằm bên trong dải thông, và bộ lọc thực tế vẫn gây méo biên độ hoặc méo pha.'
    },
    {
      id: 'mcq-tb-1-7', chapter: 1, sectionId: '1.4', sources: ['Giáo trình IT4593', 'Quiz 2025.1'], type: 'single',
      prompt: 'Mã Hamming $(7, 4)$ thêm 3 bit kiểm tra chẵn lẻ vào 4 bit thông tin gốc để phát hiện và sửa lỗi 1 bit. Khối này thuộc về:',
      options: ['Mã hóa nguồn.', 'Mã hóa kênh.', 'Giải mã nguồn.', 'Giải mã kênh.'],
      correct: 1,
      explanation: 'Việc thêm các bit dư thừa có cấu trúc ở phía phát để chống lỗi đường truyền là chức năng của khối Mã hóa kênh.'
    },
    {
      id: 'mcq-tb-1-8', chapter: 1, sectionId: '1.6', sources: ['Giáo trình IT4593'], type: 'multi',
      prompt: 'Dựa vào tính chất sóng dài ($\\ge 1000\\;\\mathrm{m}$, hấp thụ đất mạnh), sóng trung ($100\\text{–}1000\\;\\mathrm{m}$, phản xạ tầng điện li ban đêm), sóng ngắn ($10\\text{–}100\\;\\mathrm{m}$, phản xạ nhiều lần giữa tầng điện li và mặt đất), sóng cực ngắn ($1\\text{–}10\\;\\mathrm{m}$, xuyên qua tầng điện li), loại nào phù hợp liên lạc mặt đất?',
      options: ['Sóng dài.', 'Sóng trung.', 'Sóng ngắn.', 'Sóng cực ngắn.'],
      correct: [1, 2],
      explanation: 'Sóng trung và đặc biệt sóng ngắn phản xạ giữa tầng điện li và mặt đất nên liên lạc xa trên mặt đất rất hiệu quả.'
    },
    {
      id: 'mcq-tb-1-9', chapter: 1, sectionId: '1.3', sources: ['Giáo trình IT4593', 'Quiz 2025.1'], type: 'single',
      prompt: 'Giả sử lượng tử hóa đều sử dụng $n$ bit trên khoảng $[x_{\\min}, x_{\\max}]$ với $B = x_{\\max} - x_{\\min}$. Sai số lượng tử tối đa là:',
      options: ['$\\frac{B}{2^n}$', '$\\frac{B}{2n}$', '$\\frac{B}{n^2}$', '$\\frac{B}{2^{n+1}}$'],
      correct: 3,
      explanation: 'Bước lượng tử $\\Delta = B/2^n$, nên sai số làm tròn cực đại bằng $\\Delta/2 = \\frac{B}{2^{n+1}}$.'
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
      explanation: 'Định nghĩa chuẩn của viễn thông là trao đổi thông tin ở khoảng cách xa qua phương tiện kỹ thuật.'
    },
    {
      id: 'mcq-tb-1-11', chapter: 1, sectionId: '1.3', sources: ['Giáo trình IT4593', 'Quiz 2025.1'], type: 'single',
      prompt: 'Quá trình số hóa (digitization) để chuyển tín hiệu tương tự sang tín hiệu số bao gồm mấy bước chính?',
      options: ['Hai bước: Lấy mẫu và Mã hóa.', 'Ba bước: Lấy mẫu, Lượng tử hóa và Mã hóa.', 'Bốn bước: Thu thập, Tổ chức, Tóm tắt và Phân tích.', 'Một bước: Lượng tử hóa.'],
      correct: 1,
      explanation: 'Số hóa gồm đúng 3 bước tuần tự: Lấy mẫu $\\to$ Lượng tử hóa $\\to$ Mã hóa.'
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
      explanation: 'Mã hóa nguồn thực hiện nén dữ liệu bằng cách loại bỏ thông tin dư thừa.'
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
      explanation: 'Giải mã kênh dùng các bit dư thừa từ khối mã hóa kênh để phát hiện và sửa lỗi.'
    },
    {
      id: 'mcq-tb-1-14', chapter: 1, sectionId: '1.6', sources: ['Giáo trình IT4593', 'Quiz 2025.1'], type: 'single',
      prompt: 'Thế hệ mạng di động nào là thế hệ đầu tiên chuyển từ tín hiệu tương tự sang tín hiệu kỹ thuật số?',
      options: ['1G.', '2G.', '3G.', '4G.'],
      correct: 1,
      explanation: '1G dùng công nghệ tương tự; 2G (chuẩn GSM) là thế hệ đầu tiên truyền thoại và dữ liệu bằng kỹ thuật số.'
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
      explanation: 'Mạng 5G hỗ trợ tốc độ đỉnh tới $10\\;\\mathrm{Gbps}$ và độ trễ thấp $1\\;\\mathrm{ms}$ (URLLC).'
    },
    {
      id: 'mcq-tb-1-16', chapter: 1, sectionId: '1.6', sources: ['Giáo trình IT4593', 'Quiz 2025.1'], type: 'single',
      prompt: 'Trong truyền thông vệ tinh, loại vệ tinh nào hoạt động ở độ cao 200–2.000 km và có độ trễ dưới 50 ms?',
      options: ['GEO (Geostationary Earth Orbit).', 'MEO (Medium Earth Orbit).', 'LEO (Low Earth Orbit).', 'GPS (Global Positioning System).'],
      correct: 2,
      explanation: 'Vệ tinh quỹ đạo thấp LEO bay ở độ cao 200–2.000 km nên có độ trễ thấp nhất (< 50 ms).'
    },
    {
      id: 'mcq-tb-1-17', chapter: 1, sectionId: '1.5', sources: ['Giáo trình IT4593', 'Quiz 2025.1'], type: 'single',
      prompt: 'Cho hệ thống có băng thông $B = 20\\;[\\mathrm{MHz}]$, $\\mathrm{SNR}=30\\;[\\mathrm{dB}]$. Dung lượng kênh là:',
      options: ['$199.345\\;[\\mathrm{Mbps}]$', '$99.084\\;[\\mathrm{Mbps}]$', '$99.084\\;[\\mathrm{bps}]$', '$199.345\\;[\\mathrm{bps}]$'],
      correct: 0,
      explanation: '$\\mathrm{SNR}=10^{30/10}=1000 \\implies C = 20\\times 10^6 \\log_2(1001) \\approx 199.345\\;\\mathrm{Mbps}$.'
    },
    {
      id: 'mcq-tb-1-18', chapter: 1, sectionId: '1.5', sources: ['Giáo trình IT4593', 'Quiz 2025.1'], type: 'single',
      prompt: 'Kênh truyền băng thông $B=10\\;[\\mathrm{MHz}]$, công suất tín hiệu $P=100\\;[\\mathrm{mW}]$, $N_0=10^{-9}\\;[\\mathrm{W/Hz}]$. Dung lượng kênh Shannon là:',
      options: ['$132.88\\;[\\mathrm{Mbps}]$', '$34.59\\;[\\mathrm{Mbps}]$', '$132.88\\;[\\mathrm{bps}]$', '$34.59\\;[\\mathrm{bps}]$'],
      correct: 1,
      explanation: '$N = N_0 B = 10^{-2}\\;\\mathrm{W}=10\\;\\mathrm{mW} \\implies \\mathrm{SNR}=10 \\implies C = 10\\log_2(11) \\approx 34.59\\;\\mathrm{Mbps}$.'
    },
    {
      id: 'mcq-tb-1-19', chapter: 1, sectionId: '1.5', sources: ['Giáo trình IT4593', 'Quiz 2025.1'], type: 'single',
      prompt: 'Mạng 5G kỳ vọng tốc độ $1.5\\;[\\mathrm{Gbps}]$, $\\mathrm{SNR}=35\\;[\\mathrm{dB}]$. Băng thông tối thiểu cần thiết là:',
      options: ['$130\\;[\\mathrm{Hz}]$', '$291\\;[\\mathrm{MHz}]$', '$130\\;[\\mathrm{MHz}]$', '$291\\;[\\mathrm{Hz}]$'],
      correct: 2,
      explanation: '$\\mathrm{SNR}=10^{3.5}\\approx 3162.28 \\implies B_{\\min}=\\frac{1.5\\times 10^9}{\\log_2(3163.28)}\\approx 129.01\\;\\mathrm{MHz}\\approx 130\\;\\mathrm{MHz}$.'
    },

    // ================= CHƯƠNG 2 =================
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
      explanation: 'Tín hiệu liên tục theo thời gian được xác định tại mọi thời điểm trên một khoảng thời gian liên tục.'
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
      explanation: 'Analog và Digital phân biệt trực tiếp qua tập giá trị biên độ (liên tục vs hữu hạn mức rời rạc).'
    },
    {
      id: 'mcq-tb-2-3', chapter: 2, sectionId: '2.1', sources: ['Giáo trình IT4593', 'Quiz 2025.1'], type: 'single',
      prompt: 'Quá trình chuyển đổi tín hiệu tương tự liên tục thành tín hiệu số (digital) gồm những bước nào?',
      options: ['Đồng bộ pha, Lọc thông thấp và Mã hóa.', 'Lấy mẫu, Lượng tử hóa và Mã hóa.', 'Chuẩn hóa, Biến đổi Fourier và Lấy mẫu.', 'Biến đổi Fourier và Lọc phối hợp.'],
      correct: 1,
      explanation: '3 bước chuẩn: Lấy mẫu $\\to$ Lượng tử hóa $\\to$ Mã hóa.'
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
      explanation: 'Kênh có dây được che chắn/dẫn sóng tốt nên ít nhiễu ngoài, độ tin cậy và băng thông rất cao.'
    },
    {
      id: 'mcq-tb-2-5', chapter: 2, sectionId: '2.5', sources: ['Giáo trình IT4593', 'Quiz 2025.1'], type: 'single',
      prompt: 'Một tín hiệu $x(t) = \\cos(8\\pi t) + \\cos(14\\pi t) + \\cos^2(8\\pi t)$. Tần số lấy mẫu tối thiểu theo định lý Nyquist là:',
      options: ['$8\\;\\mathrm{Hz}$', '$7\\;\\mathrm{Hz}$', '$14\\;\\mathrm{Hz}$', '$16\\;\\mathrm{Hz}$'],
      correct: 3,
      explanation: 'Hạ bậc $\\cos^2(8\\pi t)=\\frac{1+\\cos(16\\pi t)}{2}$ có tần số $8\\;\\mathrm{Hz}$ (lớn hơn $4\\;\\mathrm{Hz}$ và $7\\;\\mathrm{Hz}$). Do đó $f_{\\max}=8\\;\\mathrm{Hz} \\implies f_{s,\\min} = 2f_{\\max} = 16\\;\\mathrm{Hz}$.'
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
      explanation: 'B đúng định nghĩa công suất trung bình; C đúng với tín hiệu tuần hoàn hữu hạn khác 0. Tín hiệu công suất không nhất thiết tuần hoàn (nhiễu trắng) và không thể đồng thời là tín hiệu năng lượng.'
    },
    {
      id: 'mcq-tb-2-7', chapter: 2, sectionId: '2.6', sources: ['Giáo trình IT4593', 'Quiz 2025.1'], type: 'multi',
      prompt: 'Tín hiệu nào dưới đây là tín hiệu công suất?',
      options: ['$s(t) = 2\\cos^2(2\\pi f_0 t)$', '$s(t) = \\text{const}$ (hằng số khác $0$)', '$s(t) = e^{j2\\pi f_0 t}$', '$s(t) = P_T(t)$'],
      correct: [0, 1, 2],
      explanation: 'A ($P=3/2$), B ($P=c^2>0$), C ($|s(t)|^2=1 \\Rightarrow P=1$) đều có công suất hữu hạn dương; $P_T(t)$ chỉ tồn tại trên $[0,T]$ nên là tín hiệu năng lượng.'
    },
    {
      id: 'mcq-tb-2-8', chapter: 2, sectionId: '3.3', sources: ['Giáo trình IT4593', 'Quiz 2025.1'], type: 'multi',
      prompt: 'Một hệ thống truyền thông số truyền chuỗi nhị phân với tốc độ bit $R_b = 8\\;\\mathrm{Mbps}$. Khoảng thời gian tồn tại $T_b$ của mỗi bit là:',
      options: ['$0.125\\;\\mu\\mathrm{s}$', '$0.125\\;\\mathrm{s}$', '$125\\;\\mathrm{ns}$', '$125\\;\\mathrm{ps}$'],
      correct: [0, 2],
      explanation: '$T_b = \\frac{1}{8\\times 10^6}\\;\\mathrm{s} = 0.125\\;\\mu\\mathrm{s} = 125\\;\\mathrm{ns}$.'
    },
    {
      id: 'mcq-tb-2-9', chapter: 2, sectionId: '2.1', sources: ['Giáo trình IT4593', 'Quiz 2025.1'], type: 'multi',
      prompt: 'Một tín hiệu tương tự có tần số cao nhất $f_{\\max} = 16\\;\\mathrm{kHz}$. Nếu lấy mẫu với $f_s = 16\\;\\mathrm{kHz}$ thì điều gì xảy ra?',
      options: ['Tín hiệu đầu ra khôi phục được hoàn toàn.', 'Đầu ra không thu được gì cả.', 'Không thể khôi phục được tín hiệu gốc.', 'Xảy ra hiện tượng chồng phổ (aliasing).'],
      correct: [2, 3],
      explanation: 'Vì $f_s = 16\\;\\mathrm{kHz} < 2f_{\\max} = 32\\;\\mathrm{kHz}$, các bản sao phổ bị chồng lấn gây aliasing nên không thể khôi phục tín hiệu gốc.'
    },
    {
      id: 'mcq-tb-2-10', chapter: 2, sectionId: '2.6', sources: ['Giáo trình IT4593', 'Quiz 2025.1'], type: 'multi',
      prompt: 'Xác định loại tín hiệu và giá trị độ đo của $x(t) = A e^{-at}$ ($A>0, a>0, t>0$; $0$ khi $t\\le 0$):',
      options: ['$\\frac{A^2}{a}$', '$\\frac{A^2}{2a}$', 'Là tín hiệu năng lượng.', 'Là tín hiệu công suất.'],
      correct: [1, 2],
      explanation: '$E = \\int_0^{\\infty} A^2 e^{-2at}\\,dt = \\frac{A^2}{2a} < \\infty \\implies$ tín hiệu năng lượng.'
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
      explanation: 'Biến đổi Fourier là $X(f)=\\mathrm{sinc}(f)$, nên phổ biên độ $|X(f)|\\ge 0$ phải có dấu trị tuyệt đối.'
    },
    {
      id: 'mcq-tb-2-12', chapter: 2, sectionId: '2.6', sources: ['Giáo trình IT4593', 'Quiz 2025.1'], type: 'multi',
      prompt: 'Trong các tín hiệu sau đây, những tín hiệu nào là tín hiệu năng lượng?',
      options: ['$x_1(t) = \\sin(2\\pi t)$', '$x_2(t) = \\sin(2\\pi t)e^{-|t|}$', '$x_3(t) = e^{-t^2}$', '$x_4(t) = t e^{-|t|}$'],
      correct: [1, 2, 3],
      explanation: 'Các hàm suy giảm mũ $e^{-|t|}$ hoặc $e^{-t^2}$ đều khả tích bình phương trên $\\mathbb{R}$; còn $\\sin(2\\pi t)$ tuần hoàn nên có năng lượng vô hạn.'
    },
    {
      id: 'mcq-tb-2-13', chapter: 2, sectionId: '2.7', sources: ['Giáo trình IT4593'], type: 'single',
      prompt: 'Cho tín hiệu rời rạc ngẫu nhiên $x[n] = x[n-1]+1$ ($n\\ge 1$), $0$ ($n<0$), với $x[0]\\sim\\mathcal{N}(0,1)$. Kỳ vọng $\\mathbb{E}\\{x[n]\\}$ là:',
      options: ['$\\mathbb{E}\\{x[n]\\} = n,\\;\\forall n\\ge 1$', '$\\mathbb{E}\\{x[n]\\} = 0$', '$\\mathbb{E}\\{x[n]\\} = n-1$', '$\\mathbb{E}\\{x[n]\\} = 1$'],
      correct: 0,
      explanation: 'Quy nạp $x[n]=x[0]+n \\implies \\mathbb{E}\\{x[n]\\} = \\mathbb{E}\\{x[0]\\}+n = n$.'
    },
    {
      id: 'mcq-tb-2-14', chapter: 2, sectionId: '2.8', sources: ['Giáo trình IT4593', 'Quiz 2025.1'], type: 'single',
      prompt: 'Cho tín hiệu năng lượng $x(t)$ có năng lượng $E$. Năng lượng của tín hiệu $y(t) = x(2t - 3)$ là:',
      options: ['$E$', '$\\frac{E}{2}$', '$\\frac{E}{4}$', '$2E$'],
      correct: 1,
      explanation: 'Đổi biến $u=2t-3$: $E_y = \\int |x(2t-3)|^2 dt = \\frac{1}{2}\\int |x(u)|^2 du = \\frac{E}{2}$.'
    },
    {
      id: 'mcq-tb-2-15', chapter: 2, sectionId: '2.6', sources: ['Giáo trình IT4593', 'Quiz 2025.1'], type: 'multi',
      prompt: 'Cho hai tín hiệu năng lượng $x(t), y(t) > 0$. Những tín hiệu nào sau đây là tín hiệu năng lượng?',
      options: ['$x(t) + y(t)$', '$2x(t) + 3y(t)e^{-2|t|}$', '$x(t)\\sin(2\\pi t)$', '$3x(t) + 1$'],
      correct: [0, 1, 2],
      explanation: 'A, B, C đều có tích phân bình phương hữu hạn; D cộng thêm hằng số $1$ nên $E=\\infty$.'
    },
    {
      id: 'mcq-tb-2-16', chapter: 2, sectionId: '2.6', sources: ['Giáo trình IT4593', 'Quiz 2025.1'], type: 'single',
      prompt: 'Trong các phát biểu sau đây về tính chất tín hiệu, phát biểu nào luôn chính xác?',
      options: [
        'Mọi tín hiệu tuần hoàn đều là tín hiệu công suất.',
        'Tín hiệu tuần hoàn là tín hiệu năng lượng.',
        'Nếu $x(t)$ là một tín hiệu công suất thì $x(2t)$ cũng là một tín hiệu công suất.',
        'Tồn tại tín hiệu năng lượng $x(t)$ thỏa mãn $\\lim_{t\\to+\\infty} x(t) = L > 0$.'
      ],
      correct: 2,
      explanation: 'Phép co giãn $x(2t)$ giữ nguyên công suất trung bình $P_{x(2t)}=P_x\\in(0,\\infty)$. Câu A loại trừ tín hiệu $0$ hoặc $\\tan t$ không khả tích bình phương trên chu kỳ.'
    },
    {
      id: 'mcq-tb-2-17', chapter: 2, sectionId: '2.5', sources: ['Giáo trình IT4593', 'Quiz 2025.1'], type: 'single',
      prompt: 'Cho $x(t) = 3\\cos(2\\pi t) + 4\\sin(3\\pi t) - \\cos(4\\pi t + \\frac{\\pi}{7})$. Tần số lấy mẫu tối thiểu Nyquist là:',
      options: ['$1$', '$1.5$', '$4$', '$2$'],
      correct: 2,
      explanation: 'Các tần số thành phần là $1\\;\\mathrm{Hz},\\ 1.5\\;\\mathrm{Hz},\\ 2\\;\\mathrm{Hz} \\implies f_{\\max}=2\\;\\mathrm{Hz} \\implies f_{s,\\min} = 2f_{\\max} = 4\\;\\mathrm{Hz}$.'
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
      explanation: 'A tuần hoàn $T_0=\\pi$, C tuần hoàn $T_0=1/2$, D tuần hoàn $N=4$. Riêng B không tuần hoàn vì $\\frac{2}{2\\pi}=\\frac{1}{\\pi}\\notin\\mathbb{Q}$.'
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
      explanation: 'B đúng theo định lý Nyquist–Shannon. A sai khi $T_0/T_s\\notin\\mathbb{Q}$; C sai với xung hẹp tại $nT_s$; D sai do aliasing.'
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
      explanation: 'Kỳ vọng bảo toàn bằng $0$, nhưng $V(x[2]) = (1+1)/4 = 1/2 \\neq 1$ và $x[2]$ phụ thuộc $x[1]$.'
    },

    // ================= CHƯƠNG 3 =================
    {
      id: 'mcq-tb-3-1', chapter: 3, sectionId: '3.3', sources: ['Giáo trình IT4593', 'Quiz 2025.1'], type: 'single',
      prompt: 'Thời gian tồn tại mỗi bit $T_b$ liên hệ với tốc độ bit $R_b$ như thế nào?',
      options: ['$T_b = R_b$', '$T_b = \\frac{1}{R_b}$', '$T_b = \\frac{R_b}{2}$', '$T_b = \\frac{2}{R_b}$'],
      correct: 1,
      explanation: '$T_b = 1/R_b$.'
    },
    {
      id: 'mcq-tb-3-2', chapter: 3, sectionId: '3.3', sources: ['Giáo trình IT4593', 'Quiz 2025.1'], type: 'single',
      prompt: 'Chùm tín hiệu $\\mathcal{M}$ gồm $m$ tín hiệu dùng để truyền đồng thời $k$ bit. Quan hệ đúng giữa $m, k$ và chu kỳ ký hiệu $T$ là:',
      options: ['$m = k^2,\\; T = k$', '$m = 2^k,\\; T = T_b/k$', '$m = 2^k,\\; T = k T_b$', '$m = k T_b,\\; T = 2^k$'],
      correct: 2,
      explanation: 'Cần $m=2^k$ ký hiệu phân biệt và mỗi ký hiệu mang $k$ bit nên $T = kT_b$.'
    },
    {
      id: 'mcq-tb-3-3', chapter: 3, sectionId: '3.6', sources: ['Giáo trình IT4593', 'Quiz 2025.1'], type: 'single',
      prompt: 'Khoảng cách Hamming $d_H(\\mathbf{u},\\mathbf{v})$ giữa hai vector nhị phân cùng độ dài được định nghĩa là:',
      options: ['Tổng bình phương các phần tử khác nhau.', 'Số vị trí có cùng giá trị.', 'Số vị trí mà tại đó hai chuỗi khác nhau.', 'Khoảng cách Euclid giữa hai vector.'],
      correct: 2,
      explanation: 'Khoảng cách Hamming là số vị trí bit khác nhau giữa $\\mathbf{u}$ và $\\mathbf{v}$.'
    },
    {
      id: 'mcq-tb-3-4', chapter: 3, sectionId: '3.1', sources: ['Giáo trình IT4593', 'Quiz 2025.1'], type: 'single',
      prompt: 'Đại lượng nào đo lường tỷ lệ bit bị sai trên tổng số bit truyền qua kênh?',
      options: ['Tốc độ dòng bit $R_b$', 'Băng thông kênh $B$', 'Độ phức tạp', 'Tỷ lệ lỗi bit (BER)'],
      correct: 3,
      explanation: 'BER (Bit Error Rate) đo tỷ lệ bit lỗi.'
    },
    {
      id: 'mcq-tb-3-5', chapter: 3, sectionId: '3.8', sources: ['Giáo trình IT4593', 'Quiz 2025.1'], type: 'single',
      prompt: 'Điều chế biên độ xung $m$-PAM có đặc điểm cơ bản nào?',
      options: ['Điều chế thông dải 2 chiều.', 'Điều chế thông dải 1 chiều.', 'Điều chế băng tần cơ sở (baseband) 1 chiều.', 'Điều chế băng tần cơ sở 2 chiều.'],
      correct: 2,
      explanation: '$m$-PAM là điều chế băng tần cơ sở ($f_0=0$) trong không gian tín hiệu 1 chiều.'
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
      explanation: 'Chuỗi nhị phân ngẫu nhiên lý tưởng gồm các bit i.i.d. với xác suất 0 và 1 bằng 0.5.'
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
      explanation: 'Gán nhãn ánh xạ 1–1 (thường dùng Gray), sau đó bộ tạo xung tạo dạng sóng vật lý phù hợp băng thông kênh.'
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
      explanation: 'Hai chuỗi khác nhau tại các vị trí bit thứ 2, 3 và 5 nên $d_H = 3$.'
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
      explanation: 'Gán nhãn nhị phân phải là song ánh 1–1 từ $\\mathbb{H}_2$ ($4$ vector 2-bit phân biệt) sang $\\mathcal{M}$. A sai độ dài bit, D trùng nhãn 10.'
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
      explanation: 'C đúng định nghĩa ánh xạ 1–1; D đúng mục đích của mã Gray.'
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
      explanation: 'Vì $u_T[i]\\in\\{0,1\\}$, ta có $u_T[i]^2 = u_T[i] \\implies \\mathbb{E}[u_T[i]^2] = 1/2 \\neq 1/4$.'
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
      explanation: 'Khoảng cách Hamming thỏa mãn đầy đủ 3 tiên đề mê-tric: đối xứng, xác định dương ($d_H(u,u)=0$) và bất đẳng thức tam giác. (Chú ý: bản in Giáo trình câu 3.12 viết $d_H(u,0)=0$ thì câu C đó sai).'
    },
    {
      id: 'mcq-tb-3-13', chapter: 3, sectionId: '3.6', sources: ['Giáo trình IT4593', 'Quiz 2025.1'], type: 'single',
      prompt: 'Trong không gian Hamming $\\mathbb{H}_k$, có bao nhiêu cặp không thứ tự $\\{\\mathbf{u},\\mathbf{v}\\}$ thỏa $d_H(\\mathbf{u},\\mathbf{v}) = 1$?',
      options: ['$2^k$', '$k 2^{k-1}$', '$2^{k-1}$', '$k$'],
      correct: 1,
      explanation: 'Mỗi trong $2^k$ đỉnh của siêu lập phương $k$-chiều nối với $k$ đỉnh kề nên số cạnh là $\\frac{k\\cdot 2^k}{2} = k 2^{k-1}$.'
    },
    {
      id: 'mcq-tb-3-14', chapter: 3, sectionId: '1.4', sources: ['Giáo trình IT4593'], type: 'single',
      prompt: 'Mã Hamming $(7,4)$: $\\mathbf{c}=(m_0,m_1,m_2,m_3,p_1,p_2,p_3)$ với $p_1=m_1\\oplus m_2\\oplus m_3,\\; p_2=m_0\\oplus m_2\\oplus m_3,\\; p_3=m_0\\oplus m_1\\oplus m_2$. Khoảng cách Hamming giữa từ mã của $\\mathbf{m}_1=(1,0,1,0)$ và $\\mathbf{m}_2=(0,1,0,1)$ là:',
      options: ['$3$', '$1$', '$2$', '$7$'],
      correct: 3,
      explanation: '$\\mathbf{c}_1=(1,0,1,0,1,0,0)$ và $\\mathbf{c}_2=(0,1,0,1,0,1,1)$ khác nhau tại cả $7$ bit $\\implies d_H = 7$.'
    },
    {
      id: 'mcq-tb-3-15', chapter: 3, sectionId: '3.8', sources: ['Giáo trình IT4593', 'Quiz 2025.1'], type: 'single',
      prompt: 'Chùm $\\mathcal{M}=\\{\\pm 3VP_T(t)\\cos(2\\pi f_0 t),\\; \\pm VP_T(t)\\cos(2\\pi f_0 t)\\}$ sử dụng phương pháp điều chế nào?',
      options: ['PAM', 'PSK', 'ASK (cụ thể 4-ASK)', 'FSK'],
      correct: 2,
      explanation: 'Biến thiên 4 mức biên độ của sóng mang $\\cos(2\\pi f_0 t)$ là điều chế khóa dịch biên độ 4-ASK.'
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
      explanation: '4-ASK có $k=\\log_2 4 = 2$ bit/ký hiệu và dùng 4 biên độ; tốc độ ký hiệu $R_s = R_b/2$.'
    },
    {
      id: 'mcq-tb-3-17', chapter: 3, sectionId: '3.8', sources: ['Giáo trình IT4593', 'Quiz 2025.1'], type: 'single',
      prompt: 'Hai giá trị nhị phân được biểu diễn bằng hai tần số khác nhau trong phương pháp điều chế nào?',
      options: ['2-PSK', '2-ASK', '2-FSK', 'PAM'],
      correct: 2,
      explanation: 'FSK (Frequency Shift Keying) thay đổi tần số sóng mang.'
    },

    // ================= CHƯƠNG 4 =================
    {
      id: 'mcq-tb-4-1', chapter: 4, sectionId: '4.3', sources: ['Giáo trình IT4593', 'Quiz 2025.1'], type: 'single',
      prompt: 'Không gian tín hiệu $S$ sinh bởi $\\{\\pm 3VP_T(t)\\cos(2\\pi f_0 t),\\; \\pm VP_T(t)\\cos(2\\pi f_0 t)\\}$ có số chiều là:',
      options: ['$4$', '$2$', '$1$', '$3$'],
      correct: 2,
      explanation: 'Cả 4 tín hiệu đều là bội thực của cùng 1 hàm $P_T(t)\\cos(2\\pi f_0 t)$ nên $\\dim(S)=1$.'
    },
    {
      id: 'mcq-tb-4-2', chapter: 4, sectionId: '4.5', sources: ['Giáo trình IT4593', 'Quiz 2025.1'], type: 'single',
      prompt: 'Với cơ sở trực chuẩn $\\mathcal{B}=\\{b_1(t),b_2(t)\\}$, năng lượng của tín hiệu $s(t)=b_1(t)+2b_2(t)$ bằng:',
      options: ['$5$', '$\\sqrt{5}$', '$3$', '$\\sqrt{3}$'],
      correct: 0,
      explanation: 'Theo Định lý 4.1 bảo toàn năng lượng: $E_s = 1^2 + 2^2 = 5$.'
    },
    {
      id: 'mcq-tb-4-3', chapter: 4, sectionId: '4.5', sources: ['Giáo trình IT4593', 'Quiz 2025.1'], type: 'single',
      prompt: 'Với cơ sở trực chuẩn $\\mathcal{B}=\\{b_1(t),b_2(t)\\}$, biểu diễn vector của $s(t)=3b_1(t)-4b_2(t)$ là:',
      options: ['$(4,3)$', '$(-3,4)$', '$(3,-4)$', '$(-4,-3)$'],
      correct: 2,
      explanation: 'Tọa độ là cặp hệ số $(3, -4)$.'
    },
    {
      id: 'mcq-tb-4-4', chapter: 4, sectionId: '4.3', sources: ['Giáo trình IT4593', 'Quiz 2025.1'], type: 'single',
      prompt: 'Cho $\\mathcal{M}=\\{VP_T\\cos(2\\pi f_0 t),\\; VP_T\\sin(2\\pi f_0 t),\\; -VP_T\\cos(2\\pi f_0 t),\\; -3VP_T\\sin(2\\pi f_0 t)\\}$ với $f_0=1/T$. Cơ sở trực chuẩn của $S$ là:',
      options: [
        '$\\left\\{\\sqrt{\\frac{2}{T}}P_T(t)\\cos(2\\pi f_0 t),\\; \\sqrt{\\frac{2}{T}}P_T(t)\\sin(2\\pi f_0 t)\\right\\}$',
        '$\\{VP_T(t)\\cos(2\\pi f_0 t),\\; VP_T(t)\\sin(2\\pi f_0 t)\\}$',
        '$\\{P_T(t)\\cos(2\\pi f_0 t),\\; 2P_T(t)\\sin(2\\pi f_0 t)\\}$',
        '$\\{VP_T(t)\\cos(2\\pi f_0 t),\\; -VP_T(t)\\cos(2\\pi f_0 t)\\}$'
      ],
      correct: 0,
      explanation: 'Vì $\\int_0^T \\cos^2(2\\pi t/T)dt = \\int_0^T \\sin^2(2\\pi t/T)dt = T/2$, hệ số chuẩn hóa đơn vị là $\\sqrt{2/T}$.'
    },
    {
      id: 'mcq-tb-4-5', chapter: 4, sectionId: '4.3', sources: ['Giáo trình IT4593', 'Quiz 2025.1'], type: 'multi',
      prompt: 'Thuật toán Gram–Schmidt có thể được sử dụng để làm gì?',
      options: [
        'Xác định số chiều của không gian tín hiệu.',
        'Tìm một cơ sở trực chuẩn của không gian tín hiệu.',
        'Tìm hình chiếu của tín hiệu lên các vector trong cơ sở trực chuẩn.',
        'Xây dựng hệ tín hiệu trực chuẩn từ một hệ tín hiệu bất kỳ.'
      ],
      correct: [0, 1, 3],
      explanation: 'Gram–Schmidt xây dựng cơ sở trực chuẩn từ tập sinh bất kỳ (qua đó xác định luôn số chiều $d$).'
    },
    {
      id: 'mcq-tb-4-6', chapter: 4, sectionId: '4.5', sources: ['Giáo trình IT4593', 'Quiz 2025.1'], type: 'multi',
      prompt: 'Không gian $S$ sinh bởi $\{s_1, s_2, s_3, s_4\}$ có cơ sở trực chuẩn $\{\\phi_1(t),\\phi_2(t)\}$. Biểu thức nào mô tả đúng $S$?',
      options: [
        '$S = \\{\\alpha_1\\phi_1(t) + \\alpha_2\\phi_2(t) \\mid \\alpha_i\\in\\mathbb{R}\\}$',
        '$S = \\{\\alpha_1^2\\phi_1(t) + \\alpha_2^2\\phi_2(t) \\mid \\alpha_i\\in\\mathbb{R}\\}$',
        '$S = \\{\\alpha_1 s_1(t) + \\alpha_2 s_2(t) \\mid \\alpha_i\\in\\mathbb{R}\\}$',
        '$S = \\{\\alpha_1 s_1 + \\alpha_2 s_2 + \\alpha_3 s_3 + \\alpha_4 s_4 \\mid \\alpha_i\\in\\mathbb{R}\\}$'
      ],
      correct: [0, 3],
      explanation: 'Bao tuyến tính của cơ sở trực chuẩn $\\{\\phi_1,\\phi_2\\}$ trùng với bao tuyến tính của hệ sinh ban đầu $\\{s_1,\\dots,s_4\\}$.'
    },
    {
      id: 'mcq-tb-4-7', chapter: 4, sectionId: '4.5', sources: ['Giáo trình IT4593', 'Quiz 2025.1'], type: 'multi',
      prompt: 'Những phát biểu nào sau đây về không gian tín hiệu là chính xác?',
      options: [
        'Mọi tín hiệu trong không gian tín hiệu đều là tổ hợp tuyến tính của các tín hiệu cơ sở.',
        'Mọi hệ tín hiệu trực chuẩn đều có thể làm cơ sở của một không gian tín hiệu cho trước.',
        'Để tìm biểu diễn vector, ta chiếu tín hiệu lên các hàm trong cơ sở trực chuẩn.',
        'Mọi hệ tín hiệu trực chuẩn đều độc lập tuyến tính.'
      ],
      correct: [0, 2, 3],
      explanation: 'B sai vì hệ trực chuẩn có thể thiếu chiều hoặc không nằm trong không gian $S$ đang xét.'
    },
    {
      id: 'mcq-tb-4-8', chapter: 4, sectionId: '4.3', sources: ['Giáo trình IT4593', 'Quiz 2025.1'], type: 'multi',
      prompt: 'Cho cơ sở trực chuẩn $\\{\\phi_1(t),\\phi_2(t)\\}$ của không gian $S$. Hệ nào sau đây CŨNG là cơ sở trực chuẩn của $S$?',
      options: [
        '$\\{\\phi_1-\\phi_2,\\; \\phi_1+\\phi_2\\}$',
        '$\\{\\phi_1-\\phi_2,\\; \\phi_1+2\\phi_2\\}$',
        '$\\left\\{\\frac{1}{\\sqrt{5}}(\\phi_1+2\\phi_2),\\; \\frac{1}{\\sqrt{5}}(2\\phi_1-\\phi_2)\\right\\}$',
        '$\\{\\phi_2(t),\\; \\phi_1(t)\\}$'
      ],
      correct: [2, 3],
      explanation: 'C có hai vector trực giao ($2-2=0$) và chuẩn đơn vị; D là hoán vị cơ sở trực chuẩn. A có chuẩn $\\sqrt{2}\\neq 1$; B không trực giao.'
    },
    {
      id: 'mcq-tb-4-9', chapter: 4, sectionId: '4.1', sources: ['Giáo trình IT4593', 'Quiz 2025.1'], type: 'multi',
      prompt: 'Tiến trình ngẫu nhiên $\\{X(t)\\}$ là tiến trình ergodic khi nào?',
      options: [
        'Mọi mẫu đều độc lập với nhau.',
        'Các đặc trưng thống kê có thể suy ra từ một hiện thực đủ dài theo thời gian.',
        'Mọi mẫu có cùng phân phối xác suất.',
        'Với mọi mẫu $x_n(t)$, ta có $\\overline{X}_n = \\overline{X}$.'
      ],
      correct: [1, 3],
      explanation: 'Ergodic nghĩa là trung bình theo thời gian của một hiện thực bằng trung bình tập hợp thống kê ($\\overline{X}_n=\\overline{X}$).'
    },
    {
      id: 'mcq-tb-4-10', chapter: 4, sectionId: '4.3', sources: ['Giáo trình IT4593', 'Quiz 2025.1'], type: 'single',
      prompt: 'Cơ sở trực chuẩn $\\mathcal{B}=\\{b_1(t),\\dots,b_d(t)\\}$ có đặc điểm gì về năng lượng?',
      options: [
        'Năng lượng bằng $0$.',
        'Tích vô hướng hai hàm khác nhau bằng $1$.',
        'Mỗi hàm cơ sở có năng lượng đơn vị: $\\int_0^T b_j^2(t)dt = 1$.',
        'Tổng năng lượng bằng $m$.'
      ],
      correct: 2,
      explanation: 'Tính chuẩn hóa đòi hỏi từng hàm cơ sở có năng lượng bằng $1$.'
    },
    {
      id: 'mcq-tb-4-11', chapter: 4, sectionId: '4.3', sources: ['Giáo trình IT4593', 'Quiz 2025.1'], type: 'single',
      prompt: 'Thuật toán nào được dùng để xây dựng cơ sở trực chuẩn tổng quát từ chùm tín hiệu $\\mathcal{M}$?',
      options: ['Nyquist–Shannon', 'Viterbi', 'Gram–Schmidt', 'Lượng tử hóa'],
      correct: 2,
      explanation: 'Thuật toán Gram–Schmidt.'
    },
    {
      id: 'mcq-tb-4-12', chapter: 4, sectionId: '4.5', sources: ['Giáo trình IT4593', 'Quiz 2025.1'], type: 'single',
      prompt: 'Quá trình rời rạc hóa tín hiệu liên tục $a(t)$ sang vector $\\mathbf{a}$ thực hiện bằng cách nào?',
      options: [
        'Tính biến đổi Fourier.',
        'Nhân với chuỗi Dirac.',
        'Tính tự tương quan $R_s(\\tau)$.',
        'Chiếu $a(t)$ lên các hàm cơ sở $b_j(t)$: $a_j = \\int_0^T a(t)b_j(t)\\,dt$.'
      ],
      correct: 3,
      explanation: 'Mỗi tọa độ là tích vô hướng của $a(t)$ với $b_j(t)$.'
    },
    {
      id: 'mcq-tb-4-13', chapter: 4, sectionId: '4.5', sources: ['Giáo trình IT4593', 'Quiz 2025.1'], type: 'single',
      prompt: 'Mối quan hệ giữa năng lượng tín hiệu liên tục $E_{a(t)}$ và năng lượng vector $\\mathbf{a}$ là:',
      options: ['$E_{a(t)} = \\sqrt{E_{\\mathbf{a}}}$', '$E_{a(t)} = E_{\\mathbf{a}}$', '$E_{a(t)} = 2E_{\\mathbf{a}}$', '$E_{a(t)} = d E_{\\mathbf{a}}$'],
      correct: 1,
      explanation: 'Định lý 4.1 bảo toàn năng lượng qua phép chiếu lên cơ sở trực chuẩn.'
    },
    {
      id: 'mcq-tb-4-14', chapter: 4, sectionId: '4.5', sources: ['Giáo trình IT4593', 'Quiz 2025.1'], type: 'single',
      prompt: 'Chùm $\\mathcal{M}$ có $m=16$ tín hiệu (nguồn bit đều). Năng lượng trên mỗi bit $E_b$ bằng:',
      options: ['$E_b = E_s / 4$', '$E_b = E_s$', '$E_b = E_s / 16$', '$E_b = k E_s$'],
      correct: 0,
      explanation: '$m=16=2^4 \\implies k=4 \\implies E_b = E_s/4$.'
    },
    {
      id: 'mcq-tb-4-15', chapter: 4, sectionId: '4.1', sources: ['Giáo trình IT4593', 'Quiz 2025.1'], type: 'multi',
      prompt: 'Mô hình kênh nhiễu trắng cộng Gaussian (AWGN) có những đặc tính nào?',
      options: [
        'Tuyến tính và bất biến theo thời gian.',
        'Đáp ứng tần số lý tưởng $H(f)=1$.',
        'Nhiễu cộng $r(t) = s(t) + n(t)$.',
        'Mật độ phổ công suất $G_n(f)$ không đều theo tần số.'
      ],
      correct: [0, 1, 2],
      explanation: 'Nhiễu trắng có PSD phẳng $G_n(f) = N_0/2$ đều trên mọi tần số nên D sai.'
    },
    {
      id: 'mcq-tb-4-16', chapter: 4, sectionId: '4.3', sources: ['Giáo trình IT4593', 'Quiz 2025.1'], type: 'multi',
      prompt: 'Yêu cầu đối với cơ sở trực chuẩn $\\mathcal{B} = \\{b_1(t),\\dots,b_d(t)\\}$ là:',
      options: [
        'Đôi một trực giao $\\int_0^T b_j(t)b_i(t)\\,dt = 0\\ (j\\neq i)$.',
        'Mỗi hàm có năng lượng đơn vị $\\int_0^T b_j^2(t)\\,dt = 1$.',
        'Số phần tử $d$ luôn phải bằng số tín hiệu $m$ trong chùm $\\mathcal{M}$.',
        'Cơ sở không nhất thiết duy nhất khi dùng Gram–Schmidt.'
      ],
      correct: [0, 1, 3],
      explanation: 'C sai vì $d \\le m$ (nếu các tín hiệu phụ thuộc tuyến tính thì $d < m$).'
    },

    // ================= CHƯƠNG 5 =================
    {
      id: 'mcq-tb-5-1', chapter: 5, sectionId: '5.3', sources: ['Giáo trình IT4593', 'Quiz 2025.1'], type: 'multi',
      prompt: 'Khi phân tích tín hiệu thu $r(t) = s(t) + n(t)$ trong không gian $\\mathcal{S}$ sinh bởi cơ sở trực chuẩn $\\mathcal{B}$, điều nào ĐÚNG?',
      options: [
        'Tín hiệu thu $r(t)$ thường không nằm hoàn toàn trong $\\mathcal{S}$.',
        'Thành phần nhiễu chiếu $n_{\\mathcal{S}}(t)$ độc lập thống kê với phần dư $e(t)\\perp\\mathcal{S}$.',
        'Vector thu $\\mathbf{r}$ chứa thống kê đầy đủ để khôi phục $\\mathbf{s}_T$.',
        'Các thành phần nhiễu rời rạc $n_j$ độc lập nhau và có phương sai $N_0/2$.'
      ],
      correct: [0, 1, 2, 3],
      explanation: 'Cả 4 phát biểu là nội dung định lý chiếu nhiễu và thống kê đầy đủ của Chương 5.'
    },
    {
      id: 'mcq-tb-5-2', chapter: 5, sectionId: '5.5', sources: ['Giáo trình IT4593', 'Quiz 2025.1'], type: 'multi',
      prompt: 'Chọn các phát biểu ĐÚNG về hai tiêu chuẩn MAP và ML:',
      options: [
        'Tiêu chuẩn MAP tối thiểu hóa xác suất lỗi ký hiệu $\\Pr(s_R\\neq s_T)$.',
        'Tiêu chuẩn ML chỉ dùng khi biết chính xác xác suất tiên nghiệm $\\Pr(s_T=s_i)$.',
        'MAP và ML tương đương khi các tín hiệu phát đồng xác suất.',
        'ML cực đại hóa hàm hợp lý $p(\\mathbf{r}\\mid s_T = s_i)$.'
      ],
      correct: [0, 2, 3],
      explanation: 'B sai vì MAP mới cần biết phân bố tiên nghiệm, còn ML không sử dụng tiên nghiệm.'
    },
    {
      id: 'mcq-tb-5-3', chapter: 5, sectionId: '5.6', sources: ['Giáo trình IT4593', 'Quiz 2025.1'], type: 'multi',
      prompt: 'Về tiêu chuẩn ML trên kênh AWGN, điều nào ĐÚNG?',
      options: [
        'Tương đương chọn $s_R$ có khoảng cách Euclid ngắn nhất đến $\\boldsymbol{\\rho}$.',
        '$d_E^2(\\boldsymbol{\\rho}-\\mathbf{s}_i) = \\sum_{j=1}^d (\\rho_j - s_{ij})^2$.',
        '$\\hat{\\mathbf{s}}_{\\mathrm{ML}} = \\arg\\min_{\\mathbf{s}_i} d_E^2(\\boldsymbol{\\rho}-\\mathbf{s}_i)$.',
        'Các thành phần nhiễu $n_j \\sim \\mathcal{N}(0, N_0/2)$.'
      ],
      correct: [0, 1, 2, 3],
      explanation: 'Cả 4 phát biểu đều chính xác cho kênh AWGN.'
    },
    {
      id: 'mcq-tb-5-4', chapter: 5, sectionId: '5.6', sources: ['Giáo trình IT4593', 'Quiz 2025.1'], type: 'multi',
      prompt: 'Với $\\mathbf{r} = \\mathbf{s}_i + \\mathbf{n}$ trên AWGN ($n_j\\sim\\mathcal{N}(0,N_0/2)$), đặc điểm của vector $\\mathbf{r}$ là:',
      options: [
        '$r_j \\sim \\mathcal{N}(s_{ij}, N_0/2)$.',
        'Các thành phần $r_i, r_j$ ($i\\neq j$) độc lập thống kê có điều kiện theo $\\mathbf{s}_i$.',
        'Mật độ đồng thời $p(\\boldsymbol{\\rho}\\mid\\mathbf{s}_i)$ là tích $d$ mật độ Gauss 1D.',
        '$p(\\boldsymbol{\\rho}\\mid\\mathbf{s}_i)$ tỉ lệ thuận với $d_E^2(\\boldsymbol{\\rho}-\\mathbf{s}_i)$.'
      ],
      correct: [0, 1, 2],
      explanation: 'D sai vì mật độ tỉ lệ với $\\exp(-d_E^2/N_0)$ — nghịch biến theo khoảng cách.'
    },
    {
      id: 'mcq-tb-5-5', chapter: 5, sectionId: '5.7', sources: ['Giáo trình IT4593', 'Quiz 2025.1'], type: 'multi',
      prompt: 'Phát biểu nào ĐÚNG về miền Voronoi $\\mathcal{V}(\\mathbf{s}_i)$?',
      options: [
        'Là tập hợp các điểm $\\boldsymbol{\\rho}\\in\\mathbb{R}^d$ mà tại đó bộ thu chọn $\\mathbf{s}_R=\\mathbf{s}_i$.',
        'Là tập điểm có khoảng cách đến $\\mathbf{s}_i$ lớn hơn hoặc bằng đến mọi $\\mathbf{s}_j$ khác.',
        'Ranh giới Voronoi là các điểm cách đều hai hoặc nhiều điểm tín hiệu mẫu.',
        'Nếu $\\boldsymbol{\\rho}\\in\\mathcal{V}(\\mathbf{s}_i)$ thì bộ thu quyết định $\\mathbf{s}_i$.'
      ],
      correct: [0, 2, 3],
      explanation: 'B sai vì khoảng cách tới $\\mathbf{s}_i$ phải NHỎ hơn hoặc bằng tới mọi $\\mathbf{s}_j$ khác.'
    },
    {
      id: 'mcq-tb-5-6', chapter: 5, sectionId: '5.6', sources: ['Giáo trình IT4593', 'Quiz 2025.1'], type: 'single',
      prompt: 'Cho $\\overline{\\mathcal{M}}=\\{(-1,0),(1,0),(0,1),(0,-1)\\}$ và điểm thu $\\mathbf{r}=(0.5, 0.4)$. Quyết định ML là:',
      options: ['$(-1, 0)$', '$(1, 0)$', '$(0, 1)$', '$(0, -1)$'],
      correct: 1,
      explanation: '$d^2(\\mathbf{r}, (1,0)) = 0.5^2 + 0.4^2 = 0.41$ nhỏ nhất (so với $0.61$ tới $(0,1)$).'
    },
    {
      id: 'mcq-tb-5-7', chapter: 5, sectionId: '5.7', sources: ['Giáo trình IT4593', 'Quiz 2025.1'], type: 'single',
      prompt: 'Mô tả ĐÚNG nhất về đường biên Voronoi và ảnh hưởng của nhiễu Gauss:',
      options: [
        'Đường biên dịch chuyển theo độ lớn của nhiễu.',
        'Đường biên cố định theo hình học các điểm mẫu; khi nhiễu tăng, xác suất tín hiệu thu vượt qua đường biên tăng.',
        'Vùng Voronoi mở rộng khi nhiễu tăng.',
        'Đường biên luôn bằng 0 khi AWGN tăng.'
      ],
      correct: 1,
      explanation: 'Phân hoạch Voronoi ML cố định theo chùm điểm mẫu; nhiễu lớn làm phân tán điểm thu dễ văng qua ranh giới hơn.'
    },
    {
      id: 'mcq-tb-5-8', chapter: 5, sectionId: '5.3', sources: ['Giáo trình IT4593', 'Quiz 2025.1'], type: 'single',
      prompt: 'Trong kênh AWGN, đại lượng nào là thống kê đầy đủ để khôi phục tín hiệu $s(t)$ từ $r(t)$?',
      options: ['Bản thân $r(t)$', 'Hình chiếu trực giao của $r(t)$ lên không gian tín hiệu $\\mathcal{S}$', 'Cả hai đáp án trên', 'Không có đáp án đúng'],
      correct: 1,
      explanation: 'Vector tọa độ chiếu của $r(t)$ lên cơ sở của $\\mathcal{S}$ là thống kê đầy đủ tối tiểu.'
    },
    {
      id: 'mcq-tb-5-9', chapter: 5, sectionId: '5.7', sources: ['Giáo trình IT4593', 'Quiz 2025.1'], type: 'multi',
      prompt: 'Cho tập 8 điểm $\\{(1,0),(1,1),(0,1),(-1,1),(-1,0),(-1,-1),(0,-1),(1,-1)\\}$. Phát biểu nào chính xác?',
      options: [
        '$V(s_4) \\subseteq \\{(x,y): x \\le -1/2,\\; y \\ge 1/2\\}$',
        '$V(s_2) \\subseteq \\{(x,y): x \\ge 0,\\; y \\ge 0\\}$',
        '$V(s_4) \\subseteq \\{(x,y): -1 \\le x \\le 0,\\; 0 \\le y \\le 1\\}$',
        '$V(s_4) \\subseteq \\{(x,y): (x+1)^2+(y-1)^2 \\le 1\\}$'
      ],
      correct: [0, 1],
      explanation: 'Miền Voronoi của $s_4=(-1,1)$ là góc không bị chặn $\\{x\\le -1/2, y\\ge 1/2\\}$ nên C, D sai; $V(s_2)=\\{x\\ge 1/2, y\\ge 1/2\\}\\subseteq\\{x\\ge 0, y\\ge 0\\}$.'
    },
    {
      id: 'mcq-tb-5-10', chapter: 5, sectionId: '5.6', sources: ['Giáo trình IT4593', 'Quiz 2025.1'], type: 'single',
      prompt: 'Cho chùm 8-PSK bán kính $1$ gồm $s_1=(1,0), s_2=(\\frac{\\sqrt{2}}{2},\\frac{\\sqrt{2}}{2}), s_3=(0,1), \\dots$ và $\\mathbf{r}=(0.2, 0.7)$. Quyết định ML là:',
      options: ['$s_3=(0,1)$', '$s_2=(\\frac{\\sqrt{2}}{2},\\frac{\\sqrt{2}}{2})$', '$s_4=(-\\frac{\\sqrt{2}}{2},\\frac{\\sqrt{2}}{2})$', '$s_1=(1,0)$'],
      correct: 0,
      explanation: '$d^2(\\mathbf{r}, s_3)=0.04+0.09=0.13$ nhỏ hơn $d^2(\\mathbf{r}, s_2)\\approx 0.257$.'
    },
    {
      id: 'mcq-tb-5-11', chapter: 5, sectionId: '5.7', sources: ['Giáo trình IT4593', 'Quiz 2025.1'], type: 'single',
      prompt: 'Cho $\\mathcal{M}=\\{s_1=+\\alpha,\\ s_2=-\\alpha\\}$ ($\\alpha>0$). Phát biểu nào đúng?',
      options: ['$V(s_2)\\subseteq\\{x\\ge 0\\}$', '$V(s_2)\\subseteq\\{x\\le 0\\}$', '$V(s_2)\\subseteq\\{x\\ge \\alpha\\}$', '$V(s_2)\\subseteq\\{x\\le -\\alpha\\}$'],
      correct: 1,
      explanation: 'Biên Voronoi giữa $-\\alpha$ và $+\\alpha$ là gốc $x=0$, nên $V(-\\alpha) = \\{x \\le 0\\}$.'
    },
    {
      id: 'mcq-tb-5-12', chapter: 5, sectionId: '5.6', sources: ['Giáo trình IT4593', 'Quiz 2025.1'], type: 'multi',
      prompt: 'Xét kênh Rayleigh fading $r(t)=h\\cdot s(t)+n(t)$ với $h\\in(0,1)$. Phát biểu nào đúng?',
      options: [
        'Nếu không nhiễu, biên độ $|r(t)|$ nhỏ hơn $|s(t)|$ (khi $s(t)\\neq 0$).',
        'Nếu không nhiễu và $s(t)$ là tín hiệu năng lượng thì $r(t)$ cũng là tín hiệu năng lượng với $E_r < E_s$.',
        'Tiêu chuẩn ML trong nhiễu Gauss vẫn tương đương tìm $d_E(r, s)$ nhỏ nhất.',
        'SNR kênh Rayleigh fading luôn lớn hơn AWGN cùng mức nhiễu.'
      ],
      correct: [0, 1],
      explanation: 'Với $h\\in(0,1)$, năng lượng thu giảm thành $h^2 E_s < E_s$; ML phải cực tiểu hóa $d_E(r, hs)$ chứ không phải $d_E(r, s)$.'
    },

    // ================= CHƯƠNG 6 =================
    {
      id: 'mcq-tb-6-1', chapter: 6, sectionId: '6.2', sources: ['Giáo trình IT4593', 'Quiz 2025.1'], type: 'single',
      prompt: 'Để tối đa hóa SNR tại thời điểm lấy mẫu $T$ trong kênh AWGN, bộ lọc phối hợp cho tín hiệu $s(t)$ có đáp ứng xung là:',
      options: ['$h(t) = s^*(T - t)$', '$h(t) = s(t)$', '$h(t) = \\delta(t)$', '$h(t) = \\text{const}$'],
      correct: 0,
      explanation: 'Bất đẳng thức Cauchy–Schwarz cho thấy $h(t) = c\\,s^*(T-t)$ đạt $\\mathrm{SNR}_{\\max}=2E_s/N_0$.'
    },
    {
      id: 'mcq-tb-6-2', chapter: 6, sectionId: '6.2', sources: ['Giáo trình IT4593', 'Quiz 2025.1'], type: 'multi',
      prompt: 'Những phát biểu nào chính xác về bộ lọc phối hợp (Matched Filter)?',
      options: [
        'Là một hệ tuyến tính.',
        'Có thể dùng để xác định hình chiếu trực giao lên cơ sở trực chuẩn.',
        'Dùng để loại bỏ hoàn toàn nhiễu khỏi tín hiệu thu.',
        'Tối đa hóa SNR tại thời điểm lấy mẫu trong kênh AWGN.'
      ],
      correct: [0, 1, 3],
      explanation: 'MF là bộ lọc LTI cực đại hóa SNR tại $t=T$ chứ không triệt tiêu hoàn toàn nhiễu.'
    },
    {
      id: 'mcq-tb-6-3', chapter: 6, sectionId: '6.2', sources: ['Giáo trình IT4593', 'Quiz 2025.1'], type: 'multi',
      prompt: 'Hệ LTI đáp ứng xung $h(t)$ và đầu vào $x(t)$ cho đầu ra $y(t)$ bằng:',
      options: [
        '$\\int_{-\\infty}^{+\\infty} x(t)h(T-t)\\,dt$',
        '$\\int_{-\\infty}^{+\\infty} x(\\tau)h(t-\\tau)\\,d\\tau$',
        '$\\int_{-\\infty}^{+\\infty} x(t-\\tau)h(\\tau)\\,d\\tau$',
        '$\\int_{-\\infty}^{+\\infty} x(t-\\tau)h(t+\\tau)\\,d\\tau$'
      ],
      correct: [1, 2],
      explanation: 'Hai biểu thức B và C là phép tích chập giao hoán $(x*h)(t)$.'
    },
    {
      id: 'mcq-tb-6-4', chapter: 6, sectionId: '6.2', sources: ['Giáo trình IT4593', 'Quiz 2025.1'], type: 'multi',
      prompt: 'Tính chất nào sau đây đúng với phép toán tích chập?',
      options: [
        'Giao hoán: $x*y = y*x$',
        'Kết hợp: $x*(y*z) = (x*y)*z$',
        'Phân phối: $x*(y+z) = x*y + x*z$',
        'Đồng nhất với xung Dirac: $x*\\delta = x$'
      ],
      correct: [0, 1, 2, 3],
      explanation: 'Cả 4 là tính chất đại số chuẩn của tích chập.'
    },
    {
      id: 'mcq-tb-6-5', chapter: 6, sectionId: '6.2', sources: ['Giáo trình IT4593', 'Quiz 2025.1'], type: 'multi',
      prompt: 'Nhược điểm của bộ lọc phối hợp trong kiến trúc bộ thu là:',
      options: [
        'Yêu cầu biết trước dạng sóng của tín hiệu phát.',
        'Có thể kém hiệu quả trong môi trường nhiều loại nhiễu khác nhau (không phải AWGN).',
        'Không thể tối ưu hóa SNR trong kênh AWGN.',
        'Có thể phức tạp về mặt tính toán / phần cứng khi số dạng sóng lớn.'
      ],
      correct: [0, 1, 3],
      explanation: 'C sai vì MF chính là bộ lọc tối ưu SNR trong AWGN.'
    },
    {
      id: 'mcq-tb-6-6', chapter: 6, sectionId: '6.2', sources: ['Giáo trình IT4593', 'Quiz 2025.1'], type: 'single',
      prompt: 'Cho $s(t) = t$ khi $0 \\le t < 1$ ($0$ khác). Đáp ứng xung bộ lọc phối hợp tương ứng là:',
      options: [
        '$h(t)=t$ ($0\\le t<1$)',
        '$h(t)=1-t$ ($0\\le t<1$)',
        '$h(t)=-t$ ($0\\le t<1$)',
        '$h(t)=t-1$ ($0\\le t<1$)'
      ],
      correct: 1,
      explanation: 'Với $T=1$, $h(t) = s(1-t) = 1 - t$ trên $[0, 1)$.'
    },
    {
      id: 'mcq-tb-6-7', chapter: 6, sectionId: '6.2', sources: ['Giáo trình IT4593', 'Quiz 2025.1'], type: 'single',
      prompt: 'Tín hiệu phát $s(t)=A$ trên $[0,T)$ qua kênh AWGN ($N_0/2$). SNR tối đa tại đầu ra bộ lọc phối hợp tại $t=T$ là:',
      options: ['$\\frac{2A^2 T}{N_0}$', '$\\frac{A^2 T}{N_0}$', '$\\frac{A^2}{N_0 T}$', '$\\frac{A^2 T^2}{N_0}$'],
      correct: 0,
      explanation: '$E_s = A^2 T \\implies \\mathrm{SNR}_{\\max} = \\frac{2E_s}{N_0} = \\frac{2A^2 T}{N_0}$.'
    },
    {
      id: 'mcq-tb-6-8', chapter: 6, sectionId: '6.1', sources: ['Giáo trình IT4593', 'Quiz 2025.1'], type: 'multi',
      prompt: 'Điều nào ĐÚNG về bộ thu theo không gian tín hiệu dựa trên cơ sở trực chuẩn $\\mathcal{B}=\\{b_j(t)\\}_{j=1}^d$?',
      options: [
        'Thực hiện $d$ phép chiếu $r(t)$ lên $b_j(t)$ để thu vector $\\mathbf{r}=(r_1,\\dots,r_d)$.',
        'Phép chiếu có thể thực hiện bằng bộ nhân và bộ tích phân trên $[0,T]$.',
        'Vector $\\mathbf{r}$ đưa vào khối quyết định khoảng cách Euclid tối thiểu (ML).',
        'Là cấu trúc tối ưu trong môi trường AWGN.'
      ],
      correct: [0, 1, 2, 3],
      explanation: 'Mô tả chính xác toàn bộ cấu trúc bộ thu không gian tín hiệu.'
    },
    {
      id: 'mcq-tb-6-9', chapter: 6, sectionId: '6.1', sources: ['Giáo trình IT4593', 'Quiz 2025.1'], type: 'single',
      prompt: 'Trong bộ thu không gian tín hiệu trên kênh AWGN, tiêu chuẩn quyết định tối ưu là:',
      options: [
        'Chọn tín hiệu có năng lượng lớn nhất.',
        'Chọn tín hiệu tương quan nhỏ nhất với nhiễu.',
        'Chọn tín hiệu có khoảng cách Euclid nhỏ nhất tới vector thu $\\mathbf{r}$.',
        'Chọn tín hiệu có biên độ đỉnh lớn nhất.'
      ],
      correct: 2,
      explanation: 'Với các ký hiệu đồng xác suất trên AWGN, tiêu chuẩn ML quy về khoảng cách Euclid nhỏ nhất.'
    },
    {
      id: 'mcq-tb-6-10', chapter: 6, sectionId: '6.4', sources: ['Giáo trình IT4593', 'Quiz 2025.1'], type: 'single',
      prompt: 'Chọn phát biểu ĐÚNG về Bộ thu tương quan (Correlator Receiver):',
      options: [
        'Bộ thu tương quan tính $\\int_0^T r(t)s_i(t)\\,dt$ để đo độ tương đồng giữa tín hiệu thu và từng tín hiệu mẫu.',
        'Công thức ML là $\\arg\\max_i (\\int_0^T r(t)s_i(t)\\,dt + E_{s_i})$.',
        'Bộ thu tương quan dùng $d$ bộ tương quan ứng với $m$ tín hiệu trong chùm.',
        'Bộ thu tương quan luôn cần ít tài nguyên tính toán hơn Bộ lọc phối hợp.'
      ],
      correct: 0,
      explanation: 'A đúng. B sai dấu & hệ số (đúng là $-\\frac{1}{2}E_{s_i}$); C sai vì dùng $m$ bộ tương quan (tương ứng $m$ tín hiệu mẫu); D sai vì khi $m>d$ nó phức tạp hơn.',
      pdfErrataNote: 'Trong Quiz 2025.1 (Ch 6 Q10), sinh viên chọn cả C; thực tế bộ thu tương quan dùng $m$ bộ tương quan (không phải $d$).'
    },
    {
      id: 'mcq-tb-6-11', chapter: 6, sectionId: '6.3', sources: ['Giáo trình IT4593', 'Quiz 2025.1'], type: 'multi',
      prompt: 'Khi mở rộng bộ thu để xử lý chuỗi ký hiệu theo từng chu kỳ $T$, những phát biểu nào ĐÚNG?',
      options: [
        'Tại chu kỳ thứ $n$ ($[nT,(n+1)T]$), bộ thu dùng cơ sở dịch đi $nT$.',
        'Để lấy tọa độ $\\rho_j[n]$ từ bộ lọc phối hợp, cần lấy mẫu đầu ra tại thời điểm $t = nT$.',
        'Đồng bộ ký hiệu yêu cầu khôi phục chính xác tốc độ $R=1/T$ và pha lấy mẫu.',
        'Lấy mẫu sai thời điểm làm lệch $\\rho_j[n]$, gây lỗi khôi phục tín hiệu.'
      ],
      correct: [0, 2, 3],
      explanation: 'B sai vì với chu kỳ $[nT, (n+1)T]$, thời điểm lấy mẫu đỉnh là cuối chu kỳ $t = (n+1)T$.'
    },
    {
      id: 'mcq-tb-6-12', chapter: 6, sectionId: '6.4', sources: ['Giáo trình IT4593', 'Quiz 2025.1'], type: 'multi',
      prompt: 'Chọn phát biểu ĐÚNG khi so sánh các kiến trúc bộ thu:',
      options: [
        'Bộ lọc phối hợp tối ưu trong AWGN; trong fading hoặc nhiễu màu hiệu suất giảm.',
        'Bộ thu tương quan cần ít nhánh xử lý hơn bộ thu cơ sở trực chuẩn khi $m$ lớn.',
        'Bộ lọc phối hợp yêu cầu biết dạng xung, pha và thời điểm truyền.',
        'Về mặt toán học, bộ lọc phối hợp và bộ thu tương quan tương đương nhau.'
      ],
      correct: [0, 2, 3],
      explanation: 'B sai vì bộ thu tương quan dùng $m \\ge d$ nhánh.'
    },
    {
      id: 'mcq-tb-6-13', chapter: 6, sectionId: '6.2', sources: ['Giáo trình IT4593', 'Quiz 2025.1'], type: 'single',
      prompt: 'Với cơ sở trực chuẩn $b(t)=\\frac{1}{\\sqrt{T}}P_T(t)$ và tín hiệu phát không nhiễu $s_1(t)=5P_T(t)$, đầu ra bộ lọc phối hợp tại $t=T$ là:',
      options: ['$\\frac{1}{\\sqrt{5}}$', '$\\frac{5}{\\sqrt{10}}$', '$5\\sqrt{T}$', '$5$'],
      correct: 2,
      explanation: '$r_1 = \\int_0^T 5\\cdot\\frac{1}{\\sqrt{T}}dt = 5\\sqrt{T}$.'
    },
    {
      id: 'mcq-tb-6-14', chapter: 6, sectionId: '6.2', sources: ['Giáo trình IT4593', 'Quiz 2025.1'], type: 'single',
      prompt: 'Cho xung $\\rho(t) = A$ trên $[0, T]$ ($0$ khác). Đáp ứng xung bộ lọc phối hợp với $A=1$ là:',
      options: ['$h(t) = \\rho(T - t)$', '$h(t) = \\frac{\\rho(T-t)}{\\sqrt{T}}$', '$h(t) = \\frac{\\rho(t)}{\\sqrt{T}}$', '$h(t) = 0$'],
      correct: 0,
      explanation: 'Theo định nghĩa chuẩn $h(t) = \\rho(T-t)$ (với $\\rho(t)=P_T(t)$ thì $P_T(T-t)=P_T(t)$).'
    },
    {
      id: 'mcq-tb-6-15', chapter: 6, sectionId: '6.2', sources: ['Giáo trình IT4593', 'Quiz 2025.1'], type: 'single',
      prompt: 'Cho $\\rho(t) = A$ trên $[0, T]$ ($0$ khác). Đầu ra bộ lọc phối hợp $y(t) = \\rho(t) * \\rho(T-t)$ là:',
      options: [
        '$A^2 t$ trên $[0,T]$; $A^2 T$ trên $(T,2T]$',
        '$A^2 t$ trên $[0,T]$; $A^2(T-t)$ trên $(T,2T]$',
        '$A^2 t$ trên $[0,T]$; $A^2(2T-t)$ trên $(T,2T]$',
        '$A^2 t$ trên $[0,T]$; $A^2(t-T)$ trên $(T,2T]$'
      ],
      correct: 2,
      explanation: 'Tích chập hai xung chữ nhật biên độ $A$ trên $[0,T]$ cho xung tam giác cân đỉnh $A^2 T$ tại $t=T$, giảm tuyến tính về $0$ tại $t=2T$: $A^2(2T-t)$.'
    }
  ]);
})();
