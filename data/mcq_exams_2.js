/* =========================================================
   Verified Exam MCQs (Structured 3-part feedback):
   Part 2: mcq-ex-050 .. mcq-ex-092 (Ch 5-11, 43 Qs)
   ========================================================= */
(function () {
  window.KTTT_DATA.registerMcqs([
    // --- CHƯƠNG 5 & 6 (6 Qs) ---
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
      basis: 'Theo mô hình toán học bộ thu Mục 5.1: $r(t) = s_T(t) + n(t) \\xrightarrow{\\text{ML/MAP}} \\hat{s}(t) \\xrightarrow{e^{-1}} \\hat{\\mathbf{u}}$. Phép ánh xạ ngược $e^{-1} : \\mathcal{M} \\leftrightarrow \\mathbb{H}_k$ là song ánh tất định (<em>error-free</em>).',
      method: 'Tự hỏi: "Tạp âm kênh $n(t)$ nằm ở đâu trong chuỗi xử lý?" → Chỉ nằm trước khâu quyết định khôi phục $\\hat{s}(t)$ từ $r(t)$, nên <strong>chỉ khâu đó có thể sinh lỗi!</strong>',
      why: '<strong>Chọn A:</strong> chỉ đúng duy nhất khâu phát sinh lỗi. Loại <strong>B, C</strong> (ánh xạ ngược Hamming không bao giờ tự sinh lỗi!), và <strong>D</strong> (kể cả phần cứng lý tưởng thì nhiễu nhiệt AWGN từ kênh vẫn gây xác suất lỗi $\\mathrm{SER} > 0$).',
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
      explanation: 'ML áp dụng cho mọi mô hình kênh biết $p(r|s)$ và tìm cực đại toàn cục trên tập ký hiệu hữu hạn; với nguồn đồng xác suất ML trùng MAP nên đạt lỗi nhỏ nhất. (Nếu xác suất tiên nghiệm không đều thì MAP tốt hơn ML).',
      basis: 'Theo Mục 5.4 & 5.5: MAP luôn là bộ thu tối ưu tuyệt đối (SER nhỏ nhất trên mọi kênh biết $p(\\mathbf{r}|\\mathbf{s}_i)$). Dưới giả thiết nguồn nhị phân lý tưởng đồng xác suất $\\Pr(\\mathbf{s}_i)=1/m$ của IT4593, <strong>ML trùng hoàn toàn với MAP</strong>!',
      method: 'Kiểm tra từng phương án dưới giả thiết chuẩn của môn: (A) tập $\\mathcal{M}$ hữu hạn $m$ điểm nên so sánh tất cả cho cực đại <em>toàn cục</em>; (B) ML dùng cho mọi kênh (cả fading, nhiễu màu...); (C) đúng nhờ ML $\\equiv$ MAP.',
      why: '<strong>Chọn C:</strong> khẳng định chính xác tính tối ưu của ML khi nguồn đồng xác suất (chú ý nếu không đồng xác suất thì MAP tốt hơn ML). Loại <strong>A, B</strong> (sai lý thuyết) và <strong>D</strong> (trong điều kiện chuẩn đồng xác suất không bộ thu nào qua mặt được MAP/ML).'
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
      explanation: '$h(t) = s(T-t) = 1 - \\frac{t}{T}$ trên $[0,T]$. (Hình tam giác cân ở A là đầu ra $s*h$, không phải $h(t)$).',
      basis: 'Theo Mục 6.2, đáp ứng xung bộ lọc phối hợp nhân quả (lấy mẫu tại $t = T$) là $h(t) = s(T - t)$ — phép <strong>lật ngược</strong> xung $s(t)$ quanh trục tung rồi <strong>dịch phải</strong> $T$ giây.',
      method: 'Thử 2 đầu mút trên $[0, T]$: tại $t=0 \\implies h(0)=s(T)=1$; tại $t=T \\implies h(T)=s(0)=0$. Nối thẳng từ $(0,1)$ xuống $(T,0)$: $h(t) = 1 - t/T$.',
      why: '<strong>Chọn C:</strong> đúng cả công thức lẫn khoảng nhân quả $[0, T]$. Loại <strong>A</strong> (đó là dạng đầu ra tích chập $y=s*h$, không phải đáp ứng xung $h(t)$!), <strong>B</strong> (chưa lật ngược), và <strong>D</strong> (không nhân quả, chưa dịch phải $T$).',
    },
    {
      id: 'mcq-ex-053', chapter: 6, sectionId: '6.2', sources: ['GK 2022.1', 'CK 2022.1', 'CK 2023.1', 'Chữa đề các kì'], type: 'single',
      prompt: 'Tín hiệu $s(t)=A$ khi $0\\le t\\le 1$ và $2\\le t\\le 4$ ($0$ khác) qua AWGN có PSD hai phía $N_0/2$. SNR tối đa đầu ra bộ lọc phối hợp là:',
      options: ['$6A^2/N_0$', '$2A^2/N_0$', '$4A^2/N_0$', '$A^2/N_0$'],
      correct: 0,
      explanation: 'Năng lượng $E_s = \\int_0^1 A^2 dt + \\int_2^4 A^2 dt = A^2 + 2A^2 = 3A^2 \\implies \\mathrm{SNR}_{\\max} = \\frac{2E_s}{N_0} = \\frac{6A^2}{N_0}$.',
      basis: 'Theo định lý tối ưu SNR của bộ lọc phối hợp (Mục 6.2): $\\mathrm{SNR}_{\\max} = \\frac{2E_s}{N_0}$ (với PSD hai phía $N_0/2$).',
      method: 'Bước 1: Cộng tổng độ rộng các đoạn tín hiệu khác $0$: $(1-0) + (4-2) = 1 + 2 = 3$ (bỏ khoảng nghỉ $(1,2)$!).<br>Bước 2: Năng lượng $E_s = 3 \\times A^2 = 3A^2$.<br>Bước 3: Thay vào $\\mathrm{SNR}_{\\max} = \\frac{2(3A^2)}{N_0} = \\frac{6A^2}{N_0}$.',
      why: '<strong>Chọn A ($6A^2/N_0$):</strong> đúng cả tổng năng lượng $3A^2$ lẫn hệ số $2$. Loại <strong>B ($2A^2/N_0$)</strong> (chỉ tính đoạn $[0,1]$), <strong>C ($4A^2/N_0$)</strong> (chỉ tính đoạn $[2,4]$), và <strong>D</strong> (sai cả năng lượng lẫn hệ số).'
    },
    {
      id: 'mcq-ex-054', chapter: 6, sectionId: '6.2', sources: ['GK 2022.1', 'CK 2022.1', 'Chữa đề các kì'], type: 'single',
      prompt: 'Nếu tín hiệu đầu vào $s(t) = e^{-|t|}$ được đưa qua bộ lọc thích nghi (matched filter), tín hiệu đầu ra có phổ biên độ là:',
      options: ['$\\frac{2}{1+\\omega^2}$', '$\\frac{2}{(1+\\omega^2)^2}$', '$\\frac{4}{(1+\\omega^2)^2}$', '$\\frac{1}{1+\\omega^2}$'],
      correct: 2,
      explanation: 'Phổ vào $S(\\omega)=\\frac{2}{1+\\omega^2}$; qua matched filter $H(\\omega)=S^*(\\omega)e^{-j\\omega t_0}$ cho $|Y(\\omega)| = |S(\\omega)|^2 = \\frac{4}{(1+\\omega^2)^2}$.',
      basis: 'Theo chứng minh Mục 6.2, bộ lọc phối hợp có đáp ứng tần số $H(\\omega) = S^*(\\omega)e^{-j\\omega t_0}$, do đó phổ đầu ra $Y(\\omega) = S(\\omega)H(\\omega) = |S(\\omega)|^2 e^{-j\\omega t_0}$ và phổ biên độ <strong>$|Y(\\omega)| = |S(\\omega)|^2$</strong>!',
      method: 'Bước 1: Tính biến đổi Fourier của tín hiệu vào theo $\\omega$: $S(\\omega) = \\int_{-\\infty}^{\\infty} e^{-|t|}e^{-j\\omega t}\\,dt = \\frac{2}{1+\\omega^2}$.<br>Bước 2: Bình phương biên độ: $|Y(\\omega)| = |S(\\omega)|^2 = \\left(\\frac{2}{1+\\omega^2}\\right)^2 = \\frac{4}{(1+\\omega^2)^2}$.<br><strong>Mẹo kiểm tại $\\omega=0$:</strong> $S(0)=2 \\implies |Y(0)| = 2^2 = 4$!',
      why: '<strong>Chọn C ($\\frac{4}{(1+\\omega^2)^2}$):</strong> đúng cả tử số $4=2^2$ lẫn mẫu số $(1+\\omega^2)^2$. Loại <strong>A</strong> (đây mới là phổ <em>đầu vào</em> $S(\\omega)$, chưa qua lọc phối hợp!), <strong>B</strong> (quên bình phương tử số $2$), và <strong>D</strong> (sai cả tử lẫn mẫu).',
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
      explanation: 'Chòm sao 2D ($512$-QAM) chỉ cần $d=2$ bộ lọc phối hợp; bộ thu tương quan cần $m=512$ nhánh nên phức tạp hơn rất nhiều.',
      basis: 'Theo bảng so sánh số nhánh Mục 6.4: bộ thu không gian tín hiệu (Matched Filter) dùng đúng <strong>$d$ nhánh</strong> (số chiều cơ sở), còn bộ thu tương quan (Correlator) dùng đúng <strong>$m$ nhánh</strong> (số tín hiệu chòm sao).',
      method: 'Thay số trực tiếp $d = 2,\\ m = 512$: MF cần $2$ bộ lọc phối hợp (tương ứng $b_1, b_2$); Correlator cần $512$ nhánh tương quan (tương ứng $s_1,\\dots,s_{512}$) — đắt hơn $256$ lần!',
      why: '<strong>Chọn C:</strong> nêu chính xác ưu thế phần cứng áp đảo của MF so với Correlator. Loại <strong>A</strong> (2 chiều tạo vô hạn tổ hợp tuyến tính, thực tế dùng 512-QAM/1024-QAM!), <strong>B, D</strong> (bộ thu MF chỉ cần $2$ bộ lọc phối hợp, không phải $512$ hay $514$).',
    },

    // --- CHƯƠNG 7, 8, 9 (11 Qs) ---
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
      explanation: 'Năng lượng mỗi bit tại đầu thu giảm thành $|h|^2 E_b$, suy ra $P_e = \\frac{1}{2}\\mathrm{erfc}\\!\\left(\\sqrt{\\frac{E_b |h|^2}{N_0}}\\right)$.',
      basis: 'Theo Mục 5.6 & 7.4: qua kênh có hệ số $h$ đã biết, hai điểm chòm sao thu được là $\\pm h\\sqrt{E_b}$, nên khoảng cách tới ngưỡng $0$ là $|h|\\sqrt{E_b}$ và năng lượng bit hiệu dụng tại máy thu là $E_{b,\\text{rx}} = |h|^2 E_b$.',
      method: 'Thay $E_b \\mapsto |h|^2 E_b$ vào công thức BPSK chuẩn $\\frac{1}{2}\\mathrm{erfc}\\!\\left(\\sqrt{\\frac{E_b}{N_0}}\\right)$.<br><strong>Kiểm tra giới hạn vật lý:</strong> Khi kênh mất hoàn toàn ($|h| \\to 0$), lỗi phải tiến về $1/2$!',
      why: '<strong>Chọn B:</strong> đúng cả toán học lẫn giới hạn $|h|\\to 0 \\implies P_e = \\frac{1}{2}\\mathrm{erfc}(0) = 1/2$! Loại <strong>A</strong> (khi $|h|\\to 0$ lỗi lại về $0$ — vô lý!), <strong>C</strong> (khi $|h|\\to 0$ lỗi về $0$), và <strong>D</strong> (bị bình phương thừa $|h|^4$ bên trong căn).'
    },
    {
      id: 'mcq-ex-057', chapter: 7, sectionId: '7.4', sources: ['CK 2024.1'], type: 'single',
      prompt: 'Cho hệ nhị phân đối cực $r=s+n$. Khi $E_b \\to 0$, xác suất lỗi của hệ thống tiến tới:',
      options: ['$1$', '$1/2$', '$1/4$', '$1/8$'],
      correct: 1,
      explanation: '$\\lim_{E_b\\to 0}\\frac{1}{2}\\mathrm{erfc}(\\sqrt{E_b/N_0}) = \\frac{1}{2}\\mathrm{erfc}(0) = 1/2$.',
      basis: 'Theo Mục 7.3 & 7.4: $\\mathrm{BER} = \\frac{1}{2}\\mathrm{erfc}\\!\\left(\\sqrt{E_b/N_0}\\right)$ và $\\mathrm{erfc}(0) = 1$.',
      method: 'Thay trực tiếp $E_b = 0$: $\\frac{1}{2}\\mathrm{erfc}(0) = \\frac{1}{2}(1) = \\frac{1}{2}$. (Trực giác: khi không phát năng lượng gì, máy thu chỉ còn biết đoán mò 0 hoặc 1 nên đúng 50% và sai 50%!).',
      why: '<strong>Chọn B ($1/2$):</strong> khớp cả giới hạn giải tích lẫn trực giác đoán mò nhị phân. Loại <strong>A ($1$)</strong> (nếu sai 100% thì chỉ cần đảo bit sẽ đúng 100%!), loại <strong>C, D</strong>.'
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
      explanation: 'Hiệu suất sử dụng phổ $\\eta = R_b / B$ có đơn vị $\\mathrm{bps/Hz}$.',
      basis: 'Theo Mục 7.1, hiệu suất sử dụng phổ định nghĩa là $\\eta = \\frac{R_b}{B}$ — đo tốc độ truyền bit trên mỗi $1\\;\\mathrm{Hz}$ băng thông.',
      method: 'Chia trực tiếp đơn vị tử cho đơn vị mẫu: $\\frac{\\mathrm{bps}}{\\mathrm{Hz}} = \\mathrm{bps/Hz}$ (hoặc $\\mathrm{bit/(s\\cdot Hz)}$).',
      why: '<strong>Chọn B (bps/Hz):</strong> đơn vị chuẩn quốc tế của hiệu suất sử dụng phổ. Loại <strong>A</strong> (chỉ không thứ nguyên nếu triệt tiêu $s\\cdot\\mathrm{Hz}$ thành bit mà bỏ mất ý nghĩa kỹ thuật — chuẩn môn học luôn ghi <strong>bps/Hz</strong>!), loại <strong>C, D</strong>.'
    },
    {
      id: 'mcq-ex-059', chapter: 7, sectionId: '7.1', sources: ['CK 2023.2'], type: 'single',
      prompt: 'Hệ thống 2-PAM lý tưởng có $E_b=10^{-5}\\;\\mathrm{W\\cdot s}$ và $N_0=10^{-6}\\;\\mathrm{W/Hz}$. Tỷ số SNR của hệ thống là:',
      options: ['$26\\;\\mathrm{dB}$', '$10\\;\\mathrm{dB}$', '$14\\;\\mathrm{dB}$', '$13\\;\\mathrm{dB}$'],
      correct: 3,
      explanation: 'Với 2-PAM lý tưởng $\\eta=2 \\implies \\mathrm{SNR} = \\frac{E_b}{N_0}\\eta = 10\\times 2 = 20 \\implies 10\\log_{10}(20) \\approx 13.01\\;\\mathrm{dB}$.',
      basis: 'Theo hệ thức vàng Mục 7.1 & hiệu suất phổ 2-PAM lý tưởng Mục 10.1: $\\mathrm{SNR} = \\frac{E_b}{N_0}\\cdot\\eta$ và $\\eta_{2\\text{-PAM, id}} = 2\\;\\mathrm{bps/Hz}$ ($\\alpha=0$).',
      method: 'Bước 1: $\\frac{E_b}{N_0} = \\frac{10^{-5}}{10^{-6}} = 10$ ($= 10\\;\\mathrm{dB}$).<br>Bước 2: Nhân thêm $\\eta = 2$ ($= +3.01\\;\\mathrm{dB}$): $\\mathrm{SNR} = 10 \\times 2 = 20$.<br>Bước 3: Đổi sang dB: $10\\log_{10}(20) = 10 + 3.01 \\approx \\mathbf{13\\;\\mathrm{dB}}$!',
      why: '<strong>Chọn D ($13\\;\\mathrm{dB}$):</strong> đúng cả $\\eta=2$ lẫn quy đổi dB. Loại <strong>B ($10\\;\\mathrm{dB}$)</strong> (bẫy quên nhân $\\eta=2$, nhầm SNR bằng $E_b/N_0$!), loại <strong>A ($26\\;\\mathrm{dB}$)</strong> (bẫy dùng nhầm hệ số $20\\log_{10}(20)$!), và <strong>C ($14\\;\\mathrm{dB}$)</strong>.'
    },
    {
      id: 'mcq-ex-060', chapter: 8, sectionId: '8.1', sources: ['GK 2024.2'], type: 'single',
      prompt: 'Với cùng xác suất lỗi bit, 2-FSK trực giao kém hơn 2-PSK bao nhiêu dB?',
      options: ['$0\\;\\mathrm{dB}$', '$3\\;\\mathrm{dB}$', '$2\\;\\mathrm{dB}$', '$1\\;\\mathrm{dB}$'],
      correct: 1,
      explanation: 'Cần gấp đôi công suất: $10\\log_{10}(2) \\approx 3\\;\\mathrm{dB}$.',
      basis: 'Theo chứng minh Mục 8.1: ở cùng BER, $E_{b,2\\text{-FSK}} = 2\\,E_{b,2\\text{-PSK}}$.',
      method: 'Đổi tỷ số công suất $2$ sang decibel: $10\\log_{10}(2) \\approx 3.01\\;\\mathrm{dB} \\approx 3\\;\\mathrm{dB}$.',
      why: '<strong>Chọn B ($3\\;\\mathrm{dB}$):</strong> đúng chênh lệch công suất theo đơn vị dB. Loại <strong>C ($2\\;\\mathrm{dB}$)</strong> vì đây là bẫy nhầm con số "$2$ lần" sang "$2\\;\\mathrm{dB}$"!'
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
      basis: 'Theo kiểm chứng Mục 9.4: tại $f = 1/(2T)$, $X_{\\mathrm{RC}}(1/(2T)) = T/2$ nên tổng 2 bản sao $= T$ (thỏa Nyquist!). Ngược lại, $H_{\\mathrm{RRC}}(1/(2T)) = \\sqrt{T/2}$ nên tổng 2 bản sao $= \\sqrt{2T} \\neq T$ (KHÔNG thỏa Nyquist đơn lẻ!).',
      method: 'Phân biệt rạch ròi: <strong>1 bộ RC</strong> → thỏa Nyquist (zero ISI). <strong>1 bộ RRC đơn lẻ</strong> → KHÔNG thỏa Nyquist. <strong>Cặp 2 bộ RRC (phát + thu)</strong> → tích thành RC → thỏa Nyquist!',
      why: '<strong>Chọn B (Bộ lọc Raised Cosine — RC):</strong> duy nhất chính xác chặt chẽ về mặt toán học. Loại <strong>A, C</strong> (vì RRC đứng riêng lẻ không thỏa tiêu chuẩn Nyquist), và <strong>D</strong> (không phải tên bộ lọc Nyquist chuẩn).',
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
      explanation: 'Độ trễ không nhân quả chỉ dịch nguyên vẹn đáp ứng xung đi $t_0$, nên chỉ cần dịch thời điểm lấy mẫu tương ứng sẽ không sinh ISI.',
      basis: 'Theo tiêu chuẩn Nyquist tổng quát có độ trễ $t_0$ (Mục 9.3): $x(t_0 + iT) = \\delta[i] \\iff \\sum_n X(f-n/T) = T e^{-j2\\pi f t_0}$.',
      method: 'Hiểu bản chất vật lý: dịch toàn bộ trục thời gian đi hằng số $t_0$ không làm biến dạng xung, chỉ đổi mốc đồng bộ lấy mẫu từ $kT$ sang $t_0 + kT$.',
      why: '<strong>Chọn D:</strong> nêu chính xác lý do vật lý (chỉ cần chỉnh lại pha lấy mẫu $t_k = t_0 + kT$). Loại <strong>A, B</strong> (quá tuyệt đối — vẫn cần dạng xung gốc thỏa Nyquist) và <strong>C</strong> (độ trễ hằng không tự sinh ISI).'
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
      explanation: 'Khi $\\alpha = 0$, Raised Cosine trở thành LPF lý tưởng.',
      basis: 'Theo Mục 9.4: băng thông RC là $B = \\frac{1+\\alpha}{2T}$ và hiệu suất phổ $\\eta_{\\mathrm{RC}} = \\frac{\\eta_{\\mathrm{id}}}{1+\\alpha}$ với $\\alpha \\in [0, 1]$.',
      method: 'Giải $\\frac{1}{1+\\alpha} = 1 \\iff \\alpha = 0$ (khi $\\alpha = 0$, dải chuyển tiếp biến mất và $X_{\\mathrm{RC}}(f)$ thu về $T\\,\\mathrm{rect}(fT)$).',
      why: '<strong>Chọn B ($\\alpha = 0$):</strong> đúng giá trị đặc biệt suy biến về LPF lý tưởng. Loại <strong>A</strong> ($1+\\alpha \\ge 1$ nên không bao giờ tốt hơn LPF lý tưởng!), loại <strong>C</strong> ($\\alpha=1$ tốn gấp đôi băng thông), và <strong>D</strong>.'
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
      explanation: 'Vì $f_{\\max} > \\frac{1}{2T}$ thỏa điều kiện cần $\\sum X(f-n/T)=T$, luôn thiết kế được bộ lọc (như RC) không ISI.',
      basis: 'Theo bảng phân tích 3 trường hợp tiêu chuẩn Nyquist (Mục 9.3): khi $f_{\\max} > \\frac{1}{2T}$, các bản sao $X(f-n/T)$ chồng lấn ở dải chuyển tiếp nên tồn tại <strong>vô số nghiệm</strong> (VD: Raised Cosine với $\\alpha = 2Tf_{\\max} - 1 > 0$) cho tổng bằng đúng hằng số $T$.',
      method: 'Nhớ 3 mốc $f_{\\max}$ so với $\\frac{1}{2T}$: nhỏ hơn → vô nghiệm (chắc chắn ISI); bằng → 1 nghiệm duy nhất (sinc); lớn hơn → <strong>vô số nghiệm không ISI!</strong>',
      why: '<strong>Chọn B:</strong> đúng kết luận trường hợp thứ 3 của tiêu chuẩn Nyquist. Loại <strong>A</strong> (chỉ đúng khi $f_{\\max} < 1/(2T)$), <strong>C, D</strong>.'
    },
    {
      id: 'mcq-ex-065', chapter: 9, sectionId: '9.4', sources: ['GK 2023.1 (GK2-Đề 01)', 'Chữa đề (GK2-Đề 02)'], type: 'single',
      prompt: 'Bộ lọc cos nâng (Raised Cosine) với $\\alpha=0.99$ hoặc $\\alpha=0.01$ có thỏa mãn tiêu chuẩn Nyquist miền thời gian không?',
      options: ['Có', 'Không', 'Không kết luận được'],
      correct: 0,
      explanation: 'Mọi bộ lọc Raised Cosine với $0 \\le \\alpha \\le 1$ đều thỏa mãn tiêu chuẩn Nyquist không ISI.',
      basis: 'Theo công thức đáp ứng xung RC (Mục 9.4): $x_{\\mathrm{RC}}(t) = \\mathrm{sinc}(t/T)\\cdot\\frac{\\cos(\\alpha\\pi t/T)}{1-(2\\alpha t/T)^2}$ luôn giữ thừa số $\\mathrm{sinc}(t/T)$ bằng $0$ tại mọi $t = kT$ ($k \\neq 0$) với <em>mọi</em> $\\alpha \\in [0, 1]$!',
      method: 'Kiểm tra hai giá trị $\\alpha = 0.01$ và $\\alpha = 0.99$: cả hai đều nằm trong đoạn chuẩn $[0, 1]$ nên đều đảm bảo zero-ISI!',
      why: '<strong>Chọn A (Có):</strong> thay đổi $\\alpha \\in [0, 1]$ chỉ làm đổi tốc độ tắt đuôi và băng thông, hoàn toàn không phá vỡ các điểm cắt trục 0 tại $t = kT$.'
    },
    {
      id: 'mcq-ex-066', chapter: 9, sectionId: '9.4', sources: ['GK 2024.2', 'GK 2023.1 (GK2-Đề 01)'], type: 'single',
      prompt: 'Nếu hiệu suất phổ của hệ thống dùng LPF lý tưởng là $\\eta_{\\mathrm{id}}$ và dùng Raised Cosine/RRC hệ số $\\alpha$ là $\\eta$, tỉ số $\\frac{\\eta_{\\mathrm{id}}}{\\eta}$ bằng:',
      options: ['$\\frac{2}{1+\\alpha}$', '$2+\\alpha$', '$1+\\alpha$', '$\\frac{1}{1+\\alpha}$'],
      correct: 2,
      explanation: '$B_{\\mathrm{RC}} = (1+\\alpha)B_{\\mathrm{id}} \\implies \\frac{\\eta_{\\mathrm{id}}}{\\eta} = 1 + \\alpha$.',
      basis: 'Theo định nghĩa hiệu suất phổ $\\eta = R_b / B$ (Mục 7.1) và quan hệ băng thông RC/RRC $B = (1+\\alpha)B_{\\mathrm{id}}$ (Mục 9.4).',
      method: 'Cùng tốc độ bit $R_b$, lập tỉ số: $\\frac{\\eta_{\\mathrm{id}}}{\\eta} = \\frac{R_b / B_{\\mathrm{id}}}{R_b / B} = \\frac{B}{B_{\\mathrm{id}}} = 1 + \\alpha$.',
      why: '<strong>Chọn C ($1+\\alpha$):</strong> đúng tỉ số nghịch với băng thông (vì $\\eta_{\\mathrm{id}} \\ge \\eta$ nên tỉ số phải $\\ge 1$!). Loại <strong>D</strong> (đây là tỉ số nghịch đảo $\\eta/\\eta_{\\mathrm{id}}$!), loại <strong>A, B</strong>.'
    },

    // --- CHƯƠNG 10 & 11 (26 Qs) ---
    {
      id: 'mcq-ex-067', chapter: 10, sectionId: '10.1', sources: ['CK 2024.1', 'GK 2024.2'], type: 'single',
      prompt: 'Điều chế PAM và truyền dẫn băng tần cơ sở có tần số sóng mang $f_0$ bằng:',
      options: ['$f_0 = 0\\;\\mathrm{Hz}$', '$f_0 \\neq 0\\;\\mathrm{Hz}$', '$f_0 = 10\\;\\mathrm{Hz}$', '$f_0 = 50\\;\\mathrm{Hz}$'],
      correct: 0,
      explanation: 'Truyền dẫn băng tần cơ sở không dịch phổ lên sóng mang nên $f_0 = 0\\;\\mathrm{Hz}$.',
      basis: 'Theo Mục 3.8 & 10.1, điều chế băng tần cơ sở (baseband) giữ nguyên phổ quanh tần số $0\\;\\mathrm{Hz}$ (tức coi như sóng mang có tần số $f_0 = 0\\;\\mathrm{Hz}$).',
      method: 'Đối lập baseband ($f_0 = 0$) với passband ($f_0 \\neq 0$).',
      why: '<strong>Chọn A ($f_0 = 0\\;\\mathrm{Hz}$):</strong> đúng đặc trưng cốt lõi của PAM. Loại <strong>B, C, D</strong> (đều là thông dải).'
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
      explanation: 'Do điều chế thông dải mang phổ đối xứng hai biên quanh $\\pm f_0$, băng thông thông dải gấp đôi băng cơ sở ở cùng tốc độ ký hiệu.',
      basis: 'Theo Mục 8.5, 10.5 & 11.4, cùng tốc độ ký hiệu $R_s$ và roll-off $\\alpha$: $B_{\\mathrm{PAM}} = \\frac{R_s(1+\\alpha)}{2}$, còn $B_{\\mathrm{ASK}} = B_{\\mathrm{PSK}} = R_s(1+\\alpha)$.',
      method: 'Chú ý thứ tự câu hỏi: đề hỏi "<strong>PAM so với PSK/ASK</strong>" (lấy $B_{\\mathrm{PAM}} / B_{\\mathrm{PSK}} = \\frac{1}{2}$), tránh đọc ngược thành 2 lần!',
      why: '<strong>Chọn C ($B_{\\mathrm{PAM}} = \\frac{1}{2}B_{\\mathrm{PSK}}$):</strong> đúng cả công thức lẫn chiều so sánh. Loại <strong>B</strong> (đảo ngược chiều), loại <strong>A, D</strong>.'
    },
    {
      id: 'mcq-ex-069', chapter: 10, sectionId: '10.5', sources: ['CK 2023.1', 'CK 2023.2'], type: 'single',
      prompt: 'Tín hiệu điều chế ASK có băng thông so với tín hiệu băng tần cơ sở tương ứng:',
      options: ['Một nửa băng tần cơ sở', 'Bằng băng tần cơ sở', 'Gấp đôi băng tần cơ sở', 'Không có đáp án đúng'],
      correct: 2,
      explanation: 'ASK nhân sóng mang $\\cos(2\\pi f_0 t)$ tạo phổ $[f_0-W, f_0+W]$ có bề rộng $2W$.',
      basis: 'Theo Mục 8.5 & 10.5, nhân tín hiệu băng cơ sở $s_{\\mathrm{bb}}(t)$ (bề rộng dương $[0, W]$) với sóng mang $\\cos(2\\pi f_0 t)$ dịch phổ thành $\\frac{1}{4}[G(f-f_0)+G(f+f_0)]$, chiếm toàn bộ dải dương $[f_0-W,\\, f_0+W]$ rộng <strong>$2W$</strong>.',
      method: 'Tính hiệu hai biên dải dương: $(f_0 + W) - (f_0 - W) = 2W$ (gấp đôi $W$ của băng cơ sở!).',
      why: '<strong>Chọn C (Gấp đôi băng tần cơ sở):</strong> đúng hệ quả dịch phổ của phép nhân cosine. Loại <strong>A</strong> (đảo ngược thành PAM so với ASK) và <strong>B</strong> (quên dải biên dưới LSB quanh $f_0$!).',
      pdfErrataNote: 'Trong CK 2023.2 (#42e9ea), sinh viên chọn nhầm A ("Bằng băng tần cơ sở"); đáp án đúng phải là Gấp đôi băng tần cơ sở!'
    },
    {
      id: 'mcq-ex-070', chapter: 10, sectionId: '10.4', sources: ['GK 2024.2'], type: 'single',
      prompt: 'Hệ thống tốc độ bit $M\\;\\mathrm{kbps}$, điều chế 16-PAM, bộ lọc RRC roll-off $\\alpha$. Băng thông hệ thống là:',
      options: ['$M(1+\\alpha)/8\\;\\mathrm{kHz}$', '$M(1+\\alpha)/2\\;\\mathrm{kHz}$', '$M(1+\\alpha)\\;\\mathrm{kHz}$', '$2M(1+\\alpha)/3\\;\\mathrm{kHz}$'],
      correct: 0,
      explanation: '16-PAM ($k=4$): $R_s = M/4\\;\\mathrm{kbaud} \\implies B = \\frac{R_s(1+\\alpha)}{2} = \\frac{M(1+\\alpha)}{8}\\;\\mathrm{kHz}$.',
      basis: 'Theo công thức băng thông $m$-PAM (Mục 10.4): $B_{m\\text{-PAM}} = \\frac{R_b(1+\\alpha)}{2\\log_2 m}$.',
      method: 'Thay $R_b = M\\;\\mathrm{kbps}$, $m = 16 \\implies k = \\log_2 16 = 4$: mẫu số là $2 \\times 4 = 8$, được $B = \\frac{M(1+\\alpha)}{8}\\;\\mathrm{kHz}$.',
      why: '<strong>Chọn A ($M(1+\\alpha)/8$):</strong> đúng công thức băng cơ sở 16-PAM. Loại <strong>B</strong> (công thức của 2-PAM hoặc 4-PSK), <strong>C</strong> (2-PSK/2-ASK), và <strong>D</strong>.'
    },
    {
      id: 'mcq-ex-071', chapter: 10, sectionId: '10.1', sources: ['GK 2023.1 (GK2-Đề 01)'], type: 'short',
      prompt: '2-PAM có $R_b = 10\\;\\mathrm{kbps}$, dùng LPF lý tưởng $\\alpha=0$. Băng thông tổng là bao nhiêu? (Nếu kênh $B=2\\;\\mathrm{kHz}$, 2-PAM, RRC $\\alpha=0.35$ thì $R_{b,\\max}$ bằng bao nhiêu?)',
      answer: '$B = 5\\;\\mathrm{kHz}$; $R_{b,\\max} \\approx 2.963\\;\\mathrm{kbps}$',
      explanation: '1) $B = R_b/2 = 5\\;\\mathrm{kHz}$. 2) $R_b = \\frac{2B}{1+\\alpha} = \\frac{4000}{1.35} \\approx 2962.96\\;\\mathrm{bps}$.',
      basis: 'Theo Mục 10.1, với 2-PAM băng cơ sở ($k=1$): $B = \\frac{R_b(1+\\alpha)}{2} \\iff R_b = \\frac{2B}{1+\\alpha}$.',
      method: 'Ý (1): $R_b=10\\;\\mathrm{kbps}, \\alpha=0 \\implies B = \\frac{10}{2} = 5\\;\\mathrm{kHz}$.<br>Ý (2): $B=2\\;\\mathrm{kHz}, \\alpha=0.35 \\implies R_{b,\\max} = \\frac{2\\times 2000}{1.35} = \\frac{4000}{1.35} \\approx 2962.96\\;\\mathrm{bps}$.',
      why: '<strong>Kết luận: $B = 5\\;\\mathrm{kHz}$ và $R_{b,\\max} \\approx 2.963\\;\\mathrm{kbps}$:</strong> áp dụng trực tiếp hai chiều của công thức băng thông 2-PAM.'
    },
    {
      id: 'mcq-ex-072', chapter: 10, sectionId: '10.4', sources: ['GK 2023.1 (GK2-Đề 01)', 'Chữa đề (GK2-Đề 02)'], type: 'short',
      prompt: 'Trong 16-PAM chuẩn ($a[n]\\in\\{\\pm a, \\pm 3a,\\dots,\\pm 15a\\}$): (1) Khoảng cách giữa 2 mức có mã Gray `1100` và `1010`? (2) Giữa `0010` và `1010`? (3) Giữa `1100` và `1011`?',
      answer: '(1) $8a$; (2) $18a$; (3) $10a$',
      explanation: 'Đổi Gray phản xạ chuẩn sang chỉ số mức ($i=0\\dots 15$ ứng với $-15a, -13a,\\dots,+15a$): `0010` $\\to i=3$ ($-9a$); `1100` $\\to i=8$ ($+a$); `1010` $\\to i=12$ ($+9a$); `1011` $\\to i=13$ ($+11a$). Suy ra: $|9a-a|=8a$; $|9a-(-9a)|=18a$; $|11a-a|=10a$.',
      basis: 'Theo quy tắc giải mã Gray phản xạ (Mục 8.3 & 10.4): nếu bit Gray là $(g_3 g_2 g_1 g_0)$, chuyển sang chỉ số nhị phân tự nhiên $(b_3 b_2 b_1 b_0)$ bằng <strong>tích lũy XOR từ trái sang phải</strong>: $b_3=g_3,\\ b_2=b_3\\oplus g_2,\\ b_1=b_2\\oplus g_1,\\ b_0=b_1\\oplus g_0$. Mức biên độ là $a_i = (2i - 15)a$.',
      method: 'Giải mã từng từ mã (siêu nhanh, khỏi cần nhớ bảng 16 dòng!):<br>• <code>0010</code> $\\to$ nhị phân <code>0011</code> ($i=3$) $\\to -9a$.<br>• <code>1100</code> $\\to$ nhị phân <code>1000</code> ($i=8$) $\\to +a$.<br>• <code>1010</code> $\\to$ nhị phân <code>1100</code> ($i=12$) $\\to +9a$.<br>• <code>1011</code> $\\to$ nhị phân <code>1101</code> ($i=13$) $\\to +11a$.<br>Khoảng cách $= 2a\\cdot |i_1 - i_2|$: (1) $2a|12-8|=8a$; (2) $2a|12-3|=18a$; (3) $2a|13-8|=10a$.',
      why: '<strong>Kết luận: (1) $8a$; (2) $18a$; (3) $10a$:</strong> dùng thuật toán XOR tích lũy chính xác 100% và nhanh hơn rất nhiều so với liệt kê thủ công.'
    },
    {
      id: 'mcq-ex-073', chapter: 10, sectionId: '10.4', sources: ['GK 2023.1 (GK2-Đề 01)'], type: 'short',
      prompt: '8-PAM có $R_b = 16\\;\\mathrm{kbps}$ dùng LPF lý tưởng: băng thông tổng là bao nhiêu? (Và hiệu suất phổ so với RRC $\\alpha=0.5$?)',
      answer: '$B = 8/3\\;\\mathrm{kHz} \\approx 2.67\\;\\mathrm{kHz}$; $\\eta_{\\mathrm{id}}$ gấp $1.5$ lần $\\eta_{\\mathrm{RRC}}$',
      explanation: '$R_s = 16/3\\;\\mathrm{kbaud} \\implies B = R_s/2 = 8/3\\;\\mathrm{kHz}$. Tỷ số $\\eta_{\\mathrm{id}}/\\eta_{\\mathrm{RRC}} = 1+\\alpha = 1.5$.',
      basis: 'Theo Mục 10.4: 8-PAM có $k = \\log_2 8 = 3$, $B = \\frac{R_b(1+\\alpha)}{2k}$ và $\\frac{\\eta_{\\mathrm{id}}}{\\eta_{\\mathrm{RRC}}} = 1+\\alpha$.',
      method: 'Ý (1): $R_s = 16/3\\;\\mathrm{kbaud} \\implies B_{\\mathrm{id}} = R_s/2 = 8/3 \\approx 2.67\\;\\mathrm{kHz}$.<br>Ý (2): $\\eta_{\\mathrm{id}} / \\eta_{\\mathrm{RRC}} = 1 + 0.5 = 1.5$ lần.',
      why: '<strong>Kết luận: $8/3\\;\\mathrm{kHz}$ và $1.5$ lần:</strong> khớp cả công thức băng cơ sở 8-PAM lẫn tỉ số mở rộng băng thông của RRC.'
    },
    {
      id: 'mcq-ex-074', chapter: 10, sectionId: '10.4', sources: ['Chữa đề (GK2-Đề 02)'], type: 'short',
      prompt: '256-PAM với $E_b = 5\\cdot 10^{-5}\\;\\mathrm{W\\cdot s}$ và $N_0 = 10^{-5}\\;\\mathrm{W/Hz}$ ($E_b/N_0 = 5$). Tính xấp xỉ BER:',
      answer: '$\\mathrm{BER} \\approx 0.1185$',
      explanation: 'Thay $m=256, k=8, E_b/N_0=5$: $\\mathrm{BER} \\approx \\frac{255}{256\\times 8}\\mathrm{erfc}\\!\\left(\\sqrt{\\frac{3\\times 8}{256^2-1}\\cdot 5}\\right) = \\frac{255}{2048}\\mathrm{erfc}(0.04279) \\approx 0.1185$.',
      basis: 'Theo công thức BER xấp xỉ Gray của $m$-PAM (Mục 10.4): $\\mathrm{BER} \\approx \\frac{m-1}{m\\log_2 m}\\mathrm{erfc}\\!\\left(\\sqrt{\\frac{3\\log_2 m}{m^2-1}\\frac{E_b}{N_0}}\\right)$.',
      method: 'Bước 1: $k = \\log_2 256 = 8$, $E_b/N_0 = 5$.<br>Bước 2: Hệ số trước $\\mathrm{erfc}$: $\\frac{255}{256\\times 8} = \\frac{255}{2048} \\approx 0.12451$.<br>Bước 3: Đối số trong căn: $\\sqrt{\\frac{24\\times 5}{65535}} = \\sqrt{\\frac{120}{65535}} \\approx 0.04279$.<br>Bước 4: Dùng $\\mathrm{erfc}(x) \\approx 1 - \\frac{2}{\\sqrt{\\pi}}x \\approx 1 - 1.1284(0.04279) \\approx 0.9517 \\implies \\mathrm{BER} \\approx 0.12451 \\times 0.9517 \\approx 0.1185$.',
      why: '<strong>Kết luận $\\mathrm{BER} \\approx 0.1185$:</strong> ở $E_b/N_0 = 5$ ($\\approx 7\\;\\mathrm{dB}$), 256-PAM quá dày đặc nên gần như không thể giải mã đúng (~12% bit sai!).'
    },
    {
      id: 'mcq-ex-075', chapter: 11, sectionId: '11.4', sources: ['CK 2023.1'], type: 'single',
      prompt: 'Hệ thống tốc độ bit $M\\;\\mathrm{kbps}$, điều chế 16-PSK, RRC roll-off $\\alpha$. Băng thông hệ thống là:',
      options: ['$2M(1+\\alpha)\\;\\mathrm{kHz}$', '$M(1+\\alpha)\\;\\mathrm{kHz}$', '$2M(1+\\alpha)/2\\;\\mathrm{kHz}$', '$M(1+\\alpha)/4\\;\\mathrm{kHz}$'],
      correct: 3,
      explanation: '16-PSK ($k=4$) là điều chế thông dải nên $B = R_s(1+\\alpha) = \\frac{M(1+\\alpha)}{4}\\;\\mathrm{kHz}$.',
      basis: 'Theo Mục 11.4, băng thông thông dải của $m$-PSK là $B = R_s(1+\\alpha) = \\frac{R_b(1+\\alpha)}{\\log_2 m}$.',
      method: 'Thay $R_b = M\\;\\mathrm{kbps}$ và $k = \\log_2 16 = 4$: $B = \\frac{M(1+\\alpha)}{4}\\;\\mathrm{kHz}$. (So sánh: gấp đôi $16$-PAM là $M(1+\\alpha)/8$!).',
      why: '<strong>Chọn D ($M(1+\\alpha)/4\\;\\mathrm{kHz}$):</strong> đúng công thức thông dải 16-PSK. Loại <strong>A, B, C</strong> vì không chia cho $k=4$.'
    },
    {
      id: 'mcq-ex-076', chapter: 11, sectionId: '11.4', sources: ['GK 2024.2'], type: 'single',
      prompt: 'Cơ sở trực chuẩn của điều chế 8-PSK có bao nhiêu vector cơ sở?',
      options: ['$4$', '$3$', '$2$', '$1$'],
      correct: 2,
      explanation: 'Mọi $m$-PSK với $m\\ge 4$ đều nằm trong không gian tín hiệu 2D ($\\cos$ và $\\sin$).',
      basis: 'Theo Mục 11.2 & 11.4, $\\cos(2\\pi f_0 t + \\phi_i) = \\cos\\phi_i\\cos(2\\pi f_0 t) - \\sin\\phi_i\\sin(2\\pi f_0 t)$ là tổ hợp tuyến tính của đúng <strong>2 hàm trực chuẩn</strong> $\\sqrt{2/T}\\cos(2\\pi f_0 t)$ và $\\sqrt{2/T}\\sin(2\\pi f_0 t)$.',
      method: 'Nhớ quy tắc số chiều $m$-PSK: $m=2 \\implies d=1$; mọi $m \\ge 4$ (4-PSK, 8-PSK, 16-PSK, 64-PSK...) đều có <strong>$d = 2$</strong>!',
      why: '<strong>Chọn C ($2$):</strong> đúng số chiều không gian tín hiệu 8-PSK. Loại <strong>B ($3$)</strong> (bẫy nhầm số bit $k = \\log_2 8 = 3$ thành số chiều $d$!), loại <strong>A, D</strong>.'
    },
    {
      id: 'mcq-ex-077', chapter: 11, sectionId: '11.4', sources: ['CK 2023.1'], type: 'single',
      prompt: 'Trong $m$-PSK (với năng lượng cố định), khi $m \\to \\infty$, xác suất lỗi sẽ tiến tới:',
      options: ['$1$', 'Giới hạn khác $0$ và $1$', '$0$', 'Không có đáp án đúng'],
      correct: 0,
      explanation: 'Khi $m\\to\\infty$, khoảng cách giữa các pha $2\\pi/m \\to 0$ làm xác suất nhận đúng tiến tới $0$, tức $P_e \\to 1$.',
      basis: 'Theo Mục 11.4, với năng lượng $E_s$ cố định và phương sai nhiễu $N_0/2 > 0$, mỗi miền Voronoi là một hình quạt góc $\\frac{2\\pi}{m} \\to 0$ khi $m \\to \\infty$.',
      method: 'Tính giới hạn xác suất giải mã <strong>ĐÚNG</strong>: tích phân mật độ Gauss hữu hạn trên hình quạt có góc $\\frac{2\\pi}{m} \\to 0$ chắc chắn tiến về $0$. Suy ra $P_e = 1 - P_{\\text{đúng}} \\to 1$.',
      why: '<strong>Chọn A ($1$):</strong> đúng giới hạn giải tích và trực giác (càng nhồi vô hạn điểm vào cùng vòng tròn hữu hạn thì xác suất rơi trúng đúng ô càng tiến về $0$). Loại <strong>B, C, D</strong>.'
    },
    {
      id: 'mcq-ex-078', chapter: 11, sectionId: '11.3', sources: ['Chữa đề (GK2-Đề 02)', 'GK 2023.1 (GK2-Đề 01)'], type: 'single',
      prompt: 'So sánh xác suất lỗi bit (BER) của điều chế 2-PSK và 4-PSK tại cùng $E_b/N_0$:',
      options: ['Nhỏ hơn', 'Bằng nhau', 'Lớn hơn', 'Chưa kết luận được'],
      correct: 1,
      explanation: '4-PSK (QPSK mã Gray) là tích Đề-các của hai kênh 2-PSK độc lập nên có cùng $\\mathrm{BER} = \\frac{1}{2}\\mathrm{erfc}(\\sqrt{E_b/N_0})$.',
      basis: 'Theo chứng minh tích Đề-các ở Mục 11.3, hai nhánh trực giao I và Q của QPSK hoàn toàn độc lập thống kê, mỗi nhánh là một hệ 2-PSK mang năng lượng bit $E_b = E_s/2$.',
      method: 'So sánh hai công thức: $\\mathrm{BER}_{2\\text{-PSK}} = \\frac{1}{2}\\mathrm{erfc}(\\sqrt{E_b/N_0})$ và $\\mathrm{BER}_{4\\text{-PSK}} = \\frac{1}{2}\\mathrm{erfc}(\\sqrt{E_b/N_0})$ → giống hệt nhau! (Chỉ có SER là khác nhau: $\\mathrm{SER}_{4\\text{-PSK}} \\approx 2\\,\\mathrm{SER}_{2\\text{-PSK}}$).',
      why: '<strong>Chọn B (Bằng nhau):</strong> là "phép màu" nổi tiếng nhất của QPSK — <strong>gấp đôi hiệu suất phổ</strong> so với BPSK mà <strong>không hề tốn thêm công suất SNR</strong> cho cùng BER!'
    },
    {
      id: 'mcq-ex-079', chapter: 11, sectionId: '11.3', sources: ['GK 2023.1 (GK2-Đề 01)', 'Chữa đề (GK2-Đề 02)'], type: 'short',
      prompt: 'Trong 4-PSK: (1) Nếu pha ban đầu $s_1$ là $\\pi/5$ thì pha 3 điểm còn lại? (2) Nếu pha $s_0$ là $\\pi/6$ thì pha 3 điểm còn lại?',
      answer: '(1) $7\\pi/10,\\ 6\\pi/5,\\ 17\\pi/10$; (2) $2\\pi/3,\\ 7\\pi/6,\\ 5\\pi/3$',
      explanation: 'Cộng liên tiếp $\\frac{2\\pi}{4} = \\frac{\\pi}{2}$ vào góc pha ban đầu.',
      basis: 'Theo định nghĩa chòm $m$-PSK (Mục 11.3 & 11.4), các pha cách đều nhau một bước $\\Delta\\phi = \\frac{2\\pi}{m}$. Với $m = 4$, $\\Delta\\phi = \\frac{\\pi}{2}$.',
      method: 'Quy đồng mẫu số trước khi cộng liên tiếp $\\pi/2$:<br>• (1) $\\frac{\\pi}{5} = \\frac{2\\pi}{10}$, cộng bước $\\frac{5\\pi}{10}$: $\\frac{7\\pi}{10},\\ \\frac{12\\pi}{10}=\\frac{6\\pi}{5},\\ \\frac{17\\pi}{10}$.<br>• (2) $\\frac{\\pi}{6}$, cộng bước $\\frac{3\\pi}{6}$: $\\frac{4\\pi}{6}=\\frac{2\\pi}{3},\\ \\frac{7\\pi}{6},\\ \\frac{10\\pi}{6}=\\frac{5\\pi}{3}$.',
      why: '<strong>Kết luận chính xác:</strong> (1) $7\\pi/10,\\ 6\\pi/5,\\ 17\\pi/10$ và (2) $2\\pi/3,\\ 7\\pi/6,\\ 5\\pi/3$ (mọi pha đều nằm trong $[0, 2\\pi)$).'
    },
    {
      id: 'mcq-ex-080', chapter: 11, sectionId: '11.1', sources: ['Chữa đề (GK2-Đề 02)'], type: 'single',
      prompt: 'Đầu ra của bộ lọc thông thấp trong sơ đồ bộ giải điều chế 2-PSK phải được lấy mẫu vào thời điểm nào?',
      options: ['Đầu mỗi chu kỳ $T$', 'Chính giữa mỗi chu kỳ $T$', 'Cuối mỗi chu kỳ $T$', 'Thời điểm bất kỳ trong $T$'],
      correct: 2,
      explanation: 'Trên chu kỳ $[nT, (n+1)T]$, đầu ra bộ lọc phối hợp đạt cực đại tại cuối chu kỳ $t = (n+1)T$.',
      basis: 'Theo Mục 6.3 & 11.1, sau khi lọc bỏ thành phần $2f_0$, tín hiệu đi qua bộ lọc phối hợp (tích lũy năng lượng trên suốt $[nT, (n+1)T]$) và chỉ đạt đỉnh $\\mathrm{SNR}_{\\max}$ tại <strong>cuối mỗi chu kỳ $t = (n+1)T$</strong>.',
      method: 'Nhớ quy tắc đồng bộ ký hiệu của bộ lọc phối hợp nhân quả: luôn lấy mẫu ở <strong>cuối chu kỳ $T$</strong> ($T, 2T, 3T,\\dots$).',
      why: '<strong>Chọn C (Cuối mỗi chu kỳ $T$):</strong> đúng thời điểm đạt đỉnh SNR cực đại. Loại <strong>A</strong> (chưa tích lũy đủ năng lượng), <strong>B</strong> (giữa chu kỳ chỉ đạt một nửa với xung vuông), và <strong>D</strong>.'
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
      basis: 'Theo Mục 11.3, với 4-PSK mã Gray: $\\mathrm{BER} = \\frac{1}{2}\\mathrm{erfc}(\\sqrt{E_b/N_0})$ và $\\mathrm{SER} = 1 - (1 - \\mathrm{BER})^2 = \\mathrm{erfc}(\\sqrt{E_b/N_0}) - \\frac{1}{4}\\mathrm{erfc}^2(\\sqrt{E_b/N_0})$.',
      method: 'Kiểm tra giới hạn $E_b \\to 0$ ($\\mathrm{erfc}(0)=1$): $\\mathrm{BER}(0)$ phải bằng $1/2$ và $\\mathrm{SER}(0)$ phải bằng $1 - (1/2)^2 = 3/4$! Các đáp án có $\\frac{1}{4}\\mathrm{erfc}^2(0) = 1/4$ đều sai hoàn toàn!',
      why: '<strong>Chọn A:</strong> là công thức đúng chuẩn xác sau khi sửa lỗi gõ máy trong đề CK 2023.2. Loại <strong>B, C, D</strong> vì tại $E_b=0$ đều cho giá trị $1/4$ vô lý (đây chính là số hạng giao $-\\frac{1}{4}\\mathrm{erfc}^2$ bị tách lỗi khỏi công thức SER!).',
      pdfErrataNote: 'CẢNH BÁO ĐỀ THI CK 2023.2 (#8d6652): Cả 4 phương án trên màn hình thi đều bị gõ thừa dấu bình phương `erfc²(...)` ở hàm `erfc` đầu tiên.'
    },
    {
      id: 'mcq-ex-082', chapter: 1, sectionId: '1.4', sources: ['GK 2023.1 (GK1-Đề 1)', 'GK 2023.1 (GK1-Đề 2)'], type: 'single',
      prompt: 'Lựa chọn nào sau đây KHÔNG phải là một kênh truyền trong truyền thông số?',
      options: ['Cáp đồng trục', 'Cáp quang', 'Môi trường chân không', 'Đường dẫn nhiệt'],
      correct: 3,
      explanation: 'Cáp đồng trục, cáp quang và không gian tự do/chân không đều truyền sóng điện từ/quang; đường dẫn nhiệt không phải kênh truyền thông.',
      basis: 'Theo Mục 1.4, kênh truyền thông vật lý dùng để dẫn sóng điện từ, ánh sáng hoặc âm thanh (cáp đồng trục, cáp xoắn đôi, cáp quang, không khí, chân không/vệ tinh).',
      method: 'Đọc từ khóa <em>"KHÔNG phải"</em> rồi kiểm tra từng phương án có dẫn được sóng EM/quang tốc độ cao hay không.',
      why: '<strong>Chọn D (Đường dẫn nhiệt):</strong> không phải kênh truyền thông tín hiệu. Loại <strong>A, B, C</strong> vì cả ba đều là các kênh truyền thông kinh điển (cáp đồng trục cho TV/DOCSIS, cáp quang cho Internet backbone, chân không cho vệ tinh/vũ trụ).'
    },
    {
      id: 'mcq-ex-083', chapter: 3, sectionId: '3.3', sources: ['GK 2023.1 (GK1-Đề 1)', 'GK 2023.1 (GK1-Đề 2)'], type: 'short',
      prompt: 'Chùm tín hiệu gồm $8$ ký hiệu (Đề 1) hoặc $2$ ký hiệu (Đề 2) với phép gán nhãn 1–1 vào không gian Hamming thì mỗi dạng sóng truyền tương ứng bao nhiêu bit?',
      answer: '$3\\;\\mathrm{bit}$ (với $m=8$) và $1\\;\\mathrm{bit}$ (với $m=2$)',
      explanation: 'Số bit trên mỗi ký hiệu $k = \\log_2 m$: $\\log_2 8 = 3$, $\\log_2 2 = 1$.',
      basis: 'Theo Mục 3.3 & 3.6, song ánh $e : \\mathbb{H}_k \\leftrightarrow \\mathcal{M}$ yêu cầu $|\\mathbb{H}_k| = 2^k = |\\mathcal{M}| = m \\iff k = \\log_2 m$.',
      method: 'Tính logarit cơ số 2: với $m=8=2^3 \\implies k=3$; với $m=2=2^1 \\implies k=1$.',
      why: '<strong>Kết luận: $3\\;\\mathrm{bit}$ (Đề 1) và $1\\;\\mathrm{bit}$ (Đề 2):</strong> khớp đúng định nghĩa bản số không gian Hamming $\\mathbb{H}_k$.'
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
      explanation: 'Ánh xạ $\\underline{u}_T \\leftrightarrow s(t)$ là song ánh không lỗi; còn việc khôi phục $s(t)$ từ $r(t)$ chứa tạp âm ngẫu nhiên $n(t)$ luôn có xác suất sai sót.',
      basis: 'Theo Mục 5.1, biến đổi $\\underline{u}_T \\leftrightarrow s(t)$ là song ánh tất định (không mất mát); riêng phép suy luận $\\hat{s}(t)$ từ tín hiệu nhiễm nhiễu $r(t) = s(t) + n(t)$ luôn có xác suất lỗi dương do nhiễu ngẫu nhiên.',
      method: 'Kiểm tra vị trí của nhiễu $n(t)$: nằm giữa $s(t)$ và $r(t)$ nên khâu $r(t) \\to s(t)$ là khâu <strong>mất mát (có lỗi)</strong>!',
      why: '<strong>Chọn C:</strong> phát biểu đúng duy nhất. Loại <strong>A</strong> (phủ nhận tác động của nhiễu $n(t)$) và <strong>B</strong> (đánh tráo sang ánh xạ song ánh không lỗi).'
    },
    {
      id: 'mcq-ex-085', chapter: 3, sectionId: '3.8', sources: ['GK 2024.2'], type: 'single',
      prompt: 'ASK là kết quả của sự kết hợp giữa dịch khóa và:',
      options: ['Điều chế tương tự', 'Điều chế biên độ', 'Điều chế số', 'Không có đáp án đúng'],
      correct: 1,
      explanation: 'ASK = Amplitude Shift Keying (khóa dịch biên độ).',
      basis: 'Theo Mục 3.8 & 10.5, <strong>ASK (Amplitude Shift Keying)</strong> là phiên bản số hóa của điều chế biên độ (AM) — dịch chuyển biên độ sóng mang giữa $m$ mức rời rạc.',
      method: 'Dịch chữ cái đầu: <strong>A</strong> = Amplitude = <strong>Biên độ</strong>.',
      why: '<strong>Chọn B (Điều chế biên độ):</strong> đúng bản chất vật lý và tên gọi của ASK. Loại <strong>A, C, D</strong>.'
    },
    {
      id: 'mcq-ex-086', chapter: 10, sectionId: '10.4', sources: ['GK 2023.1 (GK2-Đề 01)'], type: 'short',
      prompt: 'Không gian tín hiệu 256-PAM có hiệu suất công suất so với 128-PAM như thế nào (theo đơn vị dB)?',
      answer: 'Kém hơn khoảng $5.44\\;\\mathrm{dB}$ ($\\approx -5.44\\;\\mathrm{dB}$)',
      explanation: 'Vì $E_b \\propto \\frac{m^2-1}{\\log_2 m}$, tỉ số hiệu suất công suất là $10\\log_{10}\\!\\left(\\frac{(128^2-1)/7}{(256^2-1)/8}\\right) \\approx -5.44\\;\\mathrm{dB}$. (Về hiệu suất phổ thì 256-PAM lớn hơn $\\frac{8}{7}$ lần $\\approx +0.58\\;\\mathrm{dB}$).',
      basis: 'Theo ví dụ đánh đổi công suất Mục 10.4: để giữ cùng một mức BER tiệm cận, hai hệ $m$-PAM phải có cùng đối số $\\sqrt{\\frac{3k}{m^2-1}\\frac{E_b}{N_0}}$, tức $E_b \\propto \\frac{m^2-1}{k}$.',
      method: 'Bước 1: $m_1 = 256\\ (k_1=8) \\implies \\frac{65535}{8} = 8191.875$.<br>Bước 2: $m_2 = 128\\ (k_2=7) \\implies \\frac{16383}{7} = 2340.429$.<br>Bước 3: Tỉ số công suất cần thiết: $\\frac{8191.875}{2340.429} \\approx 3.500 \\implies 10\\log_{10}(3.500) \\approx +5.44\\;\\mathrm{dB}$ (tức hiệu suất công suất của 256-PAM <strong>kém hơn $-5.44\\;\\mathrm{dB}$</strong>!).',
      why: '<strong>Kết luận: kém hơn $5.44\\;\\mathrm{dB}$ ($-5.44\\;\\mathrm{dB}$):</strong> kiểm tra nhanh bằng quy tắc xấp xỉ $m$ lớn: nhân đôi $m$ tốn thêm gần $6\\;\\mathrm{dB}$, giảm nhẹ nhờ $8/7$ còn $6.02 - 0.58 = \\mathbf{5.44\\;\\mathrm{dB}}$!'
    },
    {
      id: 'mcq-ex-087', chapter: 11, sectionId: '11.1', sources: ['GK 2023.1 (GK2-Đề 01)'], type: 'short',
      prompt: 'Đầu ra của bộ lọc thông thấp (LPF) trong sơ đồ bộ giải điều chế 2-PSK dùng để làm gì?',
      answer: 'Loại bỏ thành phần tần số cao quanh $2f_0$ sinh ra khi nhân tín hiệu thu với sóng mang cục bộ $\\cos(2\\pi f_0 t)$, giữ lại thành phần băng cơ sở để đưa tới bộ lọc phối hợp/lấy mẫu.',
      explanation: 'Nhân $\\cos(2\\pi f_0 t)\\cdot\\cos(2\\pi f_0 t) = \\frac{1}{2}[1 + \\cos(4\\pi f_0 t)]$ tạo thành phần gấp đôi tần số $2f_0$ cần lọc bỏ.',
      basis: 'Theo chứng minh lượng giác sơ đồ giải điều chế đồng bộ 2-PSK ở Mục 11.1: công thức hạ bậc tích $\\cos(2\\pi f_0 t)\\cdot\\cos(2\\pi f_0 t) = \\frac{1}{2} + \\frac{1}{2}\\cos(4\\pi f_0 t)$.',
      method: 'Khai triển tín hiệu sau bộ trộn: $a[n]p(t)\\cos^2(2\\pi f_0 t) = \\frac{1}{2}a[n]p(t) + \\frac{1}{2}a[n]p(t)\\cos(4\\pi f_0 t)$. Vai trò của LPF là cắt bỏ số hạng thứ hai nằm quanh tần số $2f_0$.',
      why: '<strong>Kết luận:</strong> giữ lại thành phần băng cơ sở $\\frac{1}{2}a[n]p(t)$ và loại bỏ hoàn toàn hài tần số cao $2f_0$ trước khi đưa qua bộ lọc phối hợp RRC và lấy mẫu quyết định.'
    },
    {
      id: 'mcq-ex-088', chapter: 10, sectionId: '10.1', sources: ['Chữa đề (GK2-Đề 02)'], type: 'short',
      prompt: '2-PAM dùng LPF lý tưởng có $R_b = 5\\;\\mathrm{kbps}$ thì hiệu suất phổ $\\eta$ là bao nhiêu? Và trên kênh $B=1\\;\\mathrm{kHz}$ thì $R_{b,\\max}$ bằng bao nhiêu?',
      answer: '$\\eta = 2\\;\\mathrm{bps/Hz}$; $R_{b,\\max} = 2000\\;\\mathrm{bps} = 2\\;\\mathrm{kbps}$',
      explanation: '$\\eta_{2\\text{-PAM, id}} = 2\\log_2 2 = 2\\;\\mathrm{bps/Hz}$ (không phụ thuộc $R_b$), suy ra $R_{b,\\max} = \\eta B = 2\\;\\mathrm{kbps}$.',
      basis: 'Theo Mục 10.1: với 2-PAM lý tưởng ($k=1, \\alpha=0$), $\\eta = \\frac{2k}{1+\\alpha} = 2\\;\\mathrm{bps/Hz}$ — hằng số độc lập tốc độ bit $R_b$!',
      method: 'Ý (1): Đọc ngay $\\eta = 2\\;\\mathrm{bps/Hz}$.<br>Ý (2): $R_{b,\\max} = \\eta\\cdot B = 2\\;\\mathrm{bps/Hz} \\times 1000\\;\\mathrm{Hz} = 2000\\;\\mathrm{bps} = 2\\;\\mathrm{kbps}$.',
      why: '<strong>Kết luận: $\\eta = 2\\;\\mathrm{bps/Hz}$ và $R_{b,\\max} = 2\\;\\mathrm{kbps}$:</strong> không bị đánh lừa bởi con số $R_b = 5\\;\\mathrm{kbps}$ ở vế đầu (vì $\\eta$ không đổi theo $R_b$).'
    },
    {
      id: 'mcq-ex-089', chapter: 10, sectionId: '10.4', sources: ['Chữa đề (GK2-Đề 02)', 'GK 2023.1 (GK2-Đề 01)'], type: 'short',
      prompt: '(1) 8-PAM tốc độ $R_b=8\\;\\mathrm{kbps}$ có chu kỳ ký hiệu $T$ bằng bao nhiêu? (2) 4-PAM tốc độ $R_b=8\\;\\mathrm{kbps}$: so sánh băng thông LPF lý tưởng vs RRC ($\\alpha=0.25$)?',
      answer: '(1) $T = 0.375\\;\\mathrm{ms} = 375\\;\\mu\\mathrm{s}$; (2) $B_{\\mathrm{LPF}}=2\\;\\mathrm{kHz}$, $B_{\\mathrm{RRC}}=2.5\\;\\mathrm{kHz}$ (nhỏ hơn $0.5\\;\\mathrm{kHz}$ hay bằng $80\\%$)',
      explanation: '(1) $T = \\frac{3}{8000}\\;\\mathrm{s} = 0.375\\;\\mathrm{ms}$. (2) $R_s = 8/2 = 4\\;\\mathrm{kbaud} \\implies B_{\\mathrm{LPF}}=2\\;\\mathrm{kHz},\\ B_{\\mathrm{RRC}}=2\\times 1.25 = 2.5\\;\\mathrm{kHz}$.',
      basis: 'Theo Mục 3.3 & 10.4: $T = k T_b = \\frac{\\log_2 m}{R_b}$ và $B_{m\\text{-PAM}} = \\frac{R_b(1+\\alpha)}{2k}$.',
      method: '• (1) 8-PAM ($k=3$): $T = \\frac{3}{8000} = 0.000375\\;\\mathrm{s} = 375\\;\\mu\\mathrm{s}$.<br>• (2) 4-PAM ($k=2$): $B_{\\mathrm{LPF}} = \\frac{8}{2\\times 2} = 2\\;\\mathrm{kHz}$; $B_{\\mathrm{RRC}} = 2\\times(1+0.25) = 2.5\\;\\mathrm{kHz}$. Tỉ số: $2/2.5 = 80\\%$.',
      why: '<strong>Kết luận chính xác:</strong> (1) $375\\;\\mu\\mathrm{s}$; (2) $B_{\\mathrm{LPF}} = 2\\;\\mathrm{kHz}$ nhỏ hơn $B_{\\mathrm{RRC}} = 2.5\\;\\mathrm{kHz}$ đúng $0.5\\;\\mathrm{kHz}$ ($20\\%$ so với RRC).'
    },
    {
      id: 'mcq-ex-090', chapter: 11, sectionId: '11.1', sources: ['Chữa đề (GK2-Đề 02)', 'GK 2023.1 (GK2-Đề 01)'], type: 'short',
      prompt: 'Kênh thông dải băng thông $B$ quanh $1\\;\\mathrm{GHz}$ dùng 2-PSK: (1) Với LPF lý tưởng thì $R_{b,\\max}$ bằng bao nhiêu? (2) Với RRC $\\alpha=0.5$ thì $R_{b,\\max}$ bằng bao nhiêu?',
      answer: '(1) $R_{b,\\max} = B\\;[\\mathrm{bps}]$; (2) $R_{b,\\max} = \\frac{2}{3}B\\;[\\mathrm{bps}]$',
      explanation: '2-PSK là thông dải nên $B = R_b(1+\\alpha) \\implies R_{b,\\max} = \\frac{B}{1+\\alpha}$.',
      basis: 'Theo Mục 11.1: 2-PSK (BPSK) là điều chế thông dải $k=1$ nên $B = R_b(1+\\alpha)$, không phụ thuộc tần số sóng mang trung tâm $f_0 = 1\\;\\mathrm{GHz}$!',
      method: 'Giải $R_{b,\\max} = \\frac{B}{1+\\alpha}$:<br>• (1) $\\alpha = 0 \\implies R_{b,\\max} = B\\;[\\mathrm{bps}]$.<br>• (2) $\\alpha = 0.5 \\implies R_{b,\\max} = \\frac{B}{1.5} = \\frac{2}{3}B\\;[\\mathrm{bps}]$.',
      why: '<strong>Kết luận: $B$ và $\\frac{2}{3}B$:</strong> con số $1\\;\\mathrm{GHz}$ chỉ khẳng định $f_0 \\gg B$ (thông dải chuẩn) và không đi vào công thức tốc độ bit!'
    },
    {
      id: 'mcq-ex-091', chapter: 10, sectionId: '10.2', sources: ['GK 2023.1 (GK2-Đề 01)'], type: 'short',
      prompt: 'Hệ thống 2-PAM có $E_b = 5\\cdot 10^{-6}\\;\\mathrm{W\\cdot s}$ và $N_0 = 10^{-6}\\;\\mathrm{W/Hz}$ (hoặc Đề 02: $E_b=10^{-5},\\ N_0=10^{-5}$). Tính xác suất lỗi bit $P_b$:',
      answer: '$P_b = \\frac{1}{2}\\mathrm{erfc}(\\sqrt{5}) \\approx 7.83\\times 10^{-4}$ (Đề 01); $P_b = \\frac{1}{2}\\mathrm{erfc}(1) \\approx 0.07865$ (Đề 02)',
      explanation: 'Thay trực tiếp vào $P_b = \\frac{1}{2}\\mathrm{erfc}\\!\\left(\\sqrt{\\frac{E_b}{N_0}}\\right)$.',
      basis: 'Theo Mục 7.4 & 10.2: 2-PAM không ISI trên AWGN đạt giới hạn đối cực $P_b = \\frac{1}{2}\\mathrm{erfc}\\!\\left(\\sqrt{E_b/N_0}\\right)$.',
      method: '• Đề 01: $\\frac{E_b}{N_0} = \\frac{5\\cdot 10^{-6}}{10^{-6}} = 5 \\implies P_b = \\frac{1}{2}\\mathrm{erfc}(\\sqrt{5}) \\approx \\frac{1}{2}(0.001565) \\approx 7.83\\times 10^{-4}$.<br>• Đề 02: $\\frac{E_b}{N_0} = \\frac{10^{-5}}{10^{-5}} = 1 \\implies P_b = \\frac{1}{2}\\mathrm{erfc}(1) \\approx \\frac{1}{2}(0.1573) \\approx 0.07865$.',
      why: '<strong>Kết luận chính xác:</strong> $7.83\\times 10^{-4}$ (Đề 01) và $0.07865$ (Đề 02) — tăng $E_b/N_0$ từ $0\\;\\mathrm{dB}$ lên $7\\;\\mathrm{dB}$ kéo BER giảm $100$ lần!'
    },
    {
      id: 'mcq-ex-092', chapter: 10, sectionId: '10.4', sources: ['Chữa đề (GK2-Đề 02)'], type: 'single',
      prompt: 'Trong điều chế PAM, nếu giữ nguyên mức $m$ và chỉ tăng "số lượng sóng mang" (hoặc đổi tần số sóng mang đối với hệ cơ sở), tốc độ truyền bit sẽ thế nào?',
      options: ['Tăng', 'Giảm', 'Không đổi', 'Chưa kết luận được'],
      correct: 2,
      explanation: 'PAM là điều chế băng cơ sở không dùng sóng mang; tốc độ bit chỉ phụ thuộc số mức $m$ và tốc độ ký hiệu $R_s$.',
      basis: 'Theo Mục 3.3 & 10.1–10.4, tốc độ bit của $m$-PAM là $R_b = R_s \\log_2 m$ (và băng tần cơ sở $f_0 = 0$ không hề dùng sóng mang!).',
      method: 'Kiểm tra các biến có mặt trong $R_b = R_s \\log_2 m$: không hề chứa $f_0$ hay "số lượng sóng mang"!',
      why: '<strong>Chọn C (Không đổi):</strong> với hệ $m$-PAM đơn thuần khi giữ nguyên $m$ và $R_s$, đổi tần số sóng mang không ảnh hưởng tới tốc độ truyền bit (trừ khi ghép đa sóng mang độc lập như OFDM — bài toán khác hẳn).'
    }
  ]);
})();
