/* =========================================================
   Extra Original Challenging MCQs — Chapters 7 to 12 (30 Qs)
   3 single-choice + 2 multi-choice per chapter
   Balanced distractors, non-obvious traps, 3-part feedback
   ========================================================= */
(function () {
  window.KTTT_DATA.registerMcqs([
    // ================= CHƯƠNG 7 (5 Qs: 3 single, 2 multi) =================
    {
      id: 'mcq-exai-7-1', chapter: 7, sectionId: '7.3', sources: ['Tự luyện nâng cao (Mới)'], type: 'single',
      prompt: 'Xét hệ thống BPSK có năng lượng bit $E_b$ nhưng nhiễu sau giải điều chế có phương sai phi chuẩn $n \\sim \\mathcal{N}(0,\\ 2N_0)$. Biểu thức xác suất lỗi bit $P_b(e)$ viết đúng theo hàm $\\mathrm{erfc}$ và hàm $Q$ là:',
      options: [
        '$P_b(e) = \\frac{1}{2}\\mathrm{erfc}\\!\\left(\\sqrt{\\frac{E_b}{2N_0}}\\right) = Q\\!\\left(\\sqrt{\\frac{E_b}{N_0}}\\right)$',
        '$P_b(e) = \\frac{1}{2}\\mathrm{erfc}\\!\\left(\\sqrt{\\frac{E_b}{4N_0}}\\right) = Q\\!\\left(\\sqrt{\\frac{2E_b}{N_0}}\\right)$',
        '$P_b(e) = \\frac{1}{2}\\mathrm{erfc}\\!\\left(\\sqrt{\\frac{E_b}{4N_0}}\\right) = Q\\!\\left(\\sqrt{\\frac{E_b}{2N_0}}\\right)$',
        '$P_b(e) = \\mathrm{erfc}\\!\\left(\\sqrt{\\frac{E_b}{4N_0}}\\right) = 2Q\\!\\left(\\sqrt{\\frac{E_b}{2N_0}}\\right)$'
      ],
      correct: 2,
      explanation: 'Với $a = \\sqrt{E_b}$ và $\\sigma = \\sqrt{2N_0}$, ta có $P_b = Q(a/\\sigma) = Q(\\sqrt{E_b/(2N_0)}) = \\frac{1}{2}\\mathrm{erfc}(\\sqrt{E_b/(4N_0)})$.',
      basis: 'Theo Mục 7.3, công thức tổng quát theo độ lệch chuẩn $\\sigma$ là $\\Pr(n &gt; a) = Q\\!\\left(\\frac{a}{\\sigma}\\right) = \\frac{1}{2}\\mathrm{erfc}\\!\\left(\\frac{a}{\\sqrt{2}\\,\\sigma}\\right)$.',
      method: 'Hai bước an toàn tuyệt đối: (1) Thay $a = \\sqrt{E_b}$ và $\\sigma = \\sqrt{2N_0}$ vào hàm $Q$: $Q\\!\\left(\\sqrt{\\frac{E_b}{2N_0}}\\right)$; (2) Đổi sang $\\mathrm{erfc}$ bằng $Q(v) = \\frac{1}{2}\\mathrm{erfc}(v/\\sqrt{2})$, chia trong căn cho $2$ được $\\frac{1}{2}\\mathrm{erfc}\\!\\left(\\sqrt{\\frac{E_b}{4N_0}}\\right)$.',
      why: '<strong>Chọn C:</strong> chuẩn xác cả mẫu số lẫn hệ số trước hàm. Loại <strong>A</strong> (quên rằng $\\sigma^2 = 2N_0$ gấp $4$ lần chuẩn $N_0/2$, chỉ mới chia $2$); loại <strong>B</strong> (đổi sai chiều $\\mathrm{erfc} \\to Q$ khi nhân thêm $2$ quá tay); loại <strong>D</strong> (quên hệ số $\\frac{1}{2}$ trước $\\mathrm{erfc}$ — đó là xác suất $2$ phía $\\Pr(|n| &gt; a)$).'
    },
    {
      id: 'mcq-exai-7-2', chapter: 7, sectionId: '7.1', sources: ['Tự luyện nâng cao (Mới)'], type: 'single',
      prompt: 'Đối với một hệ thống điều chế $16$-mức ($m = 16,\\ k = 4$ bit/ký hiệu) với phép gán nhãn nhị phân bất kỳ, bất đẳng thức tổng quát nào sau đây <strong>luôn đúng</strong> giữa $\\mathrm{BER}$ và $\\mathrm{SER}$?',
      options: [
        '$\\frac{1}{4}\\mathrm{SER} \\le \\mathrm{BER} \\le \\mathrm{SER}$',
        '$\\frac{1}{16}\\mathrm{SER} \\le \\mathrm{BER} \\le \\mathrm{SER}$',
        '$\\frac{1}{4}\\mathrm{SER} \\le \\mathrm{BER} \\le 4\\,\\mathrm{SER}$',
        '$\\mathrm{BER} = \\frac{1}{4}\\mathrm{SER}$ trong mọi mức SNR.'
      ],
      correct: 0,
      explanation: 'Khi một ký hiệu $4$ bit bị giải mã sai, số bit sai nằm trong $[1,\\ 4]$, nên tỷ lệ bit sai trên $4$ bit nằm trong $[1/4,\\ 1]$ nhân với $\\mathrm{SER}$.',
      basis: 'Theo Mục 7.1, với mỗi ký hiệu mang $k = \\log_2 m$ bit, nếu xảy ra lỗi ký hiệu thì số bit sai $d_H$ luôn thỏa mãn $1 \\le d_H \\le k$, do đó $\\frac{1}{k}\\mathrm{SER} \\le \\mathrm{BER} \\le \\mathrm{SER}$.',
      method: 'Thay $k = \\log_2 16 = 4$ trực tiếp vào hai biên: biên dưới xảy ra khi mọi lỗi ký hiệu chỉ sai đúng $1$ bit ($\\frac{1}{4}\\mathrm{SER}$); biên trên xảy ra khi mọi lỗi ký hiệu sai sạch cả $4$ bit ($\\frac{4}{4}\\mathrm{SER} = \\mathrm{SER}$).',
      why: '<strong>Chọn A:</strong> đúng hai biên chặt với $k = 4$. Loại <strong>B</strong> vì chia nhầm cho $m = 16$ thay vì $k = 4$; loại <strong>C</strong> vì BER là xác suất bit sai trung bình nên không thể vượt quá xác suất ký hiệu sai $\\mathrm{SER}$; loại <strong>D</strong> vì đẳng thức $\\mathrm{SER}/4$ chỉ là xấp xỉ khi SNR cao và dùng mã Gray.'
    },
    {
      id: 'mcq-exai-7-3', chapter: 7, sectionId: '7.2', sources: ['Tự luyện nâng cao (Mới)'], type: 'single',
      prompt: 'Chòm sao $8$-PAM đối xứng $\\overline{\\mathcal{M}} = \\{\\pm a, \\pm 3a, \\pm 5a, \\pm 7a\\}$ (đồng xác suất) truyền qua kênh AWGN chuẩn ($\\sigma^2 = N_0/2$). Công thức xác suất lỗi ký hiệu <strong>chính xác</strong> $P_s(e)$ là:',
      options: [
        '$P_s(e) = \\frac{3}{4}\\mathrm{erfc}\\!\\left(\\frac{a}{\\sqrt{N_0}}\\right)$',
        '$P_s(e) = \\frac{7}{16}\\mathrm{erfc}\\!\\left(\\frac{a}{\\sqrt{N_0}}\\right)$',
        '$P_s(e) = \\frac{15}{16}\\mathrm{erfc}\\!\\left(\\frac{a}{\\sqrt{N_0}}\\right)$',
        '$P_s(e) = \\frac{7}{8}\\mathrm{erfc}\\!\\left(\\frac{a}{\\sqrt{N_0}}\\right)$'
      ],
      correct: 3,
      explanation: '6 điểm trong sai về 2 phía, 2 điểm biên sai về 1 phía $\\implies A_{\\min} = \\frac{6\\cdot 2 + 2\\cdot 1}{8} = \\frac{14}{8} = \\frac{7}{4} \\implies P_s = \\frac{A_{\\min}}{2}\\mathrm{erfc}(a/\\sqrt{N_0}) = \\frac{7}{8}\\mathrm{erfc}(a/\\sqrt{N_0})$.',
      basis: 'Theo công thức tổng quát $M$-PAM trên AWGN chuẩn (Mục 7.2 &amp; 10.4): $P_s(e) = \\frac{M - 1}{M}\\mathrm{erfc}\\!\\left(\\frac{a}{\\sqrt{N_0}}\\right)$, chính xác tuyệt đối ở mọi mức SNR.',
      method: 'Đếm số biên Voronoi: có $2$ điểm biên ($\\pm 7a$) mỗi điểm lỗi $1$ phía, và $M-2 = 6$ điểm trong mỗi điểm lỗi $2$ phía. Trung bình: $\\frac{1}{8}[2\\cdot 1 + 6\\cdot 2]\\cdot \\frac{1}{2}\\mathrm{erfc}\\!\\left(\\frac{a}{\\sqrt{N_0}}\\right) = \\frac{14}{16}\\mathrm{erfc}\\!\\left(\\frac{a}{\\sqrt{N_0}}\\right) = \\frac{7}{8}\\mathrm{erfc}\\!\\left(\\frac{a}{\\sqrt{N_0}}\\right)$.',
      why: '<strong>Chọn D ($\\frac{7}{8}$):</strong> áp dụng chính xác hệ số $\\frac{M-1}{M} = \\frac{7}{8}$. Loại <strong>A ($\\frac{3}{4}$)</strong> là hệ số của 4-PAM; loại <strong>B ($\\frac{7}{16}$)</strong> do chia thêm $2$ một lần nữa sau khi đã tính $A_{\\min} = \\frac{7}{4}$ (nhầm giữa SER $\\frac{7}{8}$ và chia đôi của $\\frac{1}{2}\\mathrm{erfc}$); loại <strong>C ($\\frac{15}{16}$)</strong> là hệ số của 16-PAM.'
    },
    {
      id: 'mcq-exai-7-4', chapter: 7, sectionId: '7.4', sources: ['Tự luyện nâng cao (Mới)'], type: 'multi',
      prompt: 'So sánh ba sơ đồ điều chế nhị phân đồng xác suất ở cùng năng lượng bit trung bình $E_b$ và cùng kênh AWGN chuẩn ($N_0/2$): <strong>2-PAM đối cực (BPSK)</strong>, <strong>2-FSK trực giao</strong> và <strong>NRZ đơn cực (OOK)</strong>. Chọn các khẳng định đúng:',
      options: [
        'BPSK lợi khoảng $3\\;\\mathrm{dB}$ so với cả 2-FSK trực giao lẫn OOK để đạt cùng giá trị BER.',
        '2-FSK trực giao đạt BER thấp hơn OOK $3\\;\\mathrm{dB}$ do dùng hai tần số mang trực giao nhau.',
        '2-FSK trực giao và OOK có công thức BER giống hệt nhau: $\\frac{1}{2}\\mathrm{erfc}\\!\\left(\\sqrt{\\frac{E_b}{2N_0}}\\right)$.',
        'Khi so sánh theo cùng <em>biên độ đỉnh</em> $V$ (thay vì cùng $E_b$), BPSK và OOK có khoảng cách $d_{\\min}$ khác nhau gấp đôi.'
      ],
      correct: [0, 2, 3],
      explanation: 'Với cùng $E_b$: BPSK có $d_{\\min}^2 = 4E_b$, còn cả 2-FSK lẫn OOK đều có $d_{\\min}^2 = 2E_b$ (cùng kém BPSK $3\\;\\mathrm{dB}$). Với cùng biên độ đỉnh $V$: BPSK có $d_{\\min} = 2V\\sqrt{T}$, OOK có $V\\sqrt{T}$ (gấp đôi!).',
      basis: 'Theo Mục 7.4 &amp; 8.1, hiệu năng BER nhị phân chỉ phụ thuộc vào tỷ số $d_{\\min}^2 / (4N_0)$: tính lần lượt $d_{\\min}^2/E_b$ cho BPSK ($4$), 2-FSK ($2$), OOK ($2$).',
      method: 'Chứng minh nhanh cho OOK $\\{0,\\ +V\\sqrt{T}\\}$: $E_b = \\frac{1}{2}(0 + V^2 T) = \\frac{V^2 T}{2} \\implies d_{\\min}^2 = V^2 T = 2E_b$ — trùng khít với 2-FSK trực giao ($\\sqrt{E_b}^2 + \\sqrt{E_b}^2 = 2E_b$)!',
      why: '<strong>Chọn A, C, D:</strong> nắm chắc cả hai góc nhìn (cùng năng lượng trung bình $E_b$ và cùng biên độ đỉnh $V$). Loại <strong>B</strong> vì nhiều bạn nhầm OOK kém hơn 2-FSK, thực ra khi chuẩn hóa theo <em>cùng năng lượng trung bình $E_b$</em> thì OOK và 2-FSK có BER bằng hệt nhau!'
    },
    {
      id: 'mcq-exai-7-5', chapter: 7, sectionId: '7.3', sources: ['Tự luyện nâng cao (Mới)'], type: 'multi',
      prompt: 'Chọn các tính chất toán học <strong>đúng</strong> của hàm lỗi bổ sung $\\mathrm{erfc}(x)$ và hàm $Q(x)$:',
      options: [
        'Hàm $\\mathrm{erfc}(x)$ thỏa mãn $\\mathrm{erfc}(0) = 0.5$ và $\\mathrm{erfc}(-x) = 1 - \\mathrm{erfc}(x)$.',
        'Liên hệ chính xác giữa hai hàm là $Q(x) = \\frac{1}{2}\\mathrm{erfc}\\!\\left(\\frac{x}{\\sqrt{2}}\\right)$ với mọi $x \\in \\mathbb{R}$.',
        'Hàm $Q(x)$ có thể nhận giá trị lớn hơn $1$ khi $x &lt; 0$ và tiến về $2$ khi $x \\to -\\infty$.',
        'Mối quan hệ ngược lại là $\\mathrm{erfc}(u) = 2Q(\\sqrt{2}\\,u)$ với mọi $u \\in \\mathbb{R}$.'
      ],
      correct: [1, 3],
      explanation: '$\\mathrm{erfc}(0)=1$, $\\mathrm{erfc}(-x)=2-\\mathrm{erfc}(x)$ (tiến về $2$ khi $x\\to-\\infty$), còn $Q(x)\\in(0,1)$ với mọi $x$; hai hàm liên hệ chặt qua $Q(x)=\\frac{1}{2}\\mathrm{erfc}(x/\\sqrt{2}) \\iff \\mathrm{erfc}(u)=2Q(\\sqrt{2}u)$.',
      basis: 'Theo định nghĩa tích phân ở Mục 7.3: $\\mathrm{erfc}(x) = \\frac{2}{\\sqrt{\\pi}}\\int_x^{\\infty} e^{-t^2}\\,dt$ và $Q(x) = \\frac{1}{\\sqrt{2\\pi}}\\int_x^{\\infty} e^{-u^2/2}\\,du$.',
      method: 'Kiểm tra tại $x = 0$ và $x \\to -\\infty$: $\\mathrm{erfc}(0) = 1$, $Q(0) = 0.5$, $\\mathrm{erfc}(-\\infty) = 2$, $Q(-\\infty) = 1$. Dùng phép đổi biến $t = u/\\sqrt{2}$ cho ra cặp đẳng thức $Q(x) = \\frac{1}{2}\\mathrm{erfc}(x/\\sqrt{2})$ và $\\mathrm{erfc}(u) = 2Q(\\sqrt{2}u)$.',
      why: '<strong>Chọn B, D:</strong> là cặp đẳng thức chuyển đổi tương đương hai chiều chính xác nhất giữa $\\mathrm{erfc}$ và $Q$. Loại <strong>A</strong> (đó là công thức của hàm $Q$: $Q(0)=0.5$ và $Q(-x)=1-Q(x)$, chứ $\\mathrm{erfc}(0)=1$ và $\\mathrm{erfc}(-x)=2-\\mathrm{erfc}(x)$!); loại <strong>C</strong> (đánh tráo giới hạn $\\to 2$ của $\\mathrm{erfc}$ sang $Q$, trong khi $Q$ là xác suất nên luôn nằm trong $(0, 1)$).'
    },

    // ================= CHƯƠNG 8 (5 Qs: 3 single, 2 multi) =================
    {
      id: 'mcq-exai-8-1', chapter: 8, sectionId: '8.3', sources: ['Tự luyện nâng cao (Mới)'], type: 'single',
      prompt: 'Một hệ thống $4$-PAM trên kênh AWGN chuyển từ gán nhãn <strong>Gray</strong> (<code>00, 01, 11, 10</code>) sang gán nhãn <strong>nhị phân tự nhiên</strong> (<code>00, 01, 10, 11</code>) ở cùng $E_b/N_0$ cao. Nhận định nào đúng về $\\mathrm{SER}$ và $\\mathrm{BER}$ tiệm cận?',
      options: [
        'SER tăng $1.33$ lần và BER tăng $1.33$ lần.',
        'SER không đổi, nhưng BER tăng đúng $4/3 \\approx 1.33$ lần.',
        'SER không đổi, nhưng BER tăng đúng $1.5$ lần.',
        'SER không đổi, nhưng BER tăng đúng $2$ lần.'
      ],
      correct: 1,
      explanation: 'Nhãn tự nhiên có $d_H$ giữa 3 cặp kề là $(1, 2, 1)$ nên $w_{\\min} = \\frac{1+3+3+1}{4} = 2$, so với Gray $w_{\\min} = 1.5 \\implies$ BER tăng tỷ lệ $\\frac{2}{1.5} = \\frac{4}{3} \\approx 1.33$ lần; SER giữ nguyên.',
      basis: 'Theo công thức tiệm cận Mục 8.2 &amp; 8.3: $\\mathrm{SER}$ chỉ phụ thuộc hình học ($d_{\\min}, A_{\\min}$), còn $\\mathrm{BER} \\approx \\frac{\\overline{w}_{\\min}}{2k}\\mathrm{erfc}\\!\\left(\\frac{d_{\\min}}{2\\sqrt{N_0}}\\right)$.',
      method: 'Tính tổng $d_H$ tới các láng giềng cách $d_{\\min}$ cho cả $4$ điểm của nhãn tự nhiên: <code>00</code>→$1$, <code>01</code>→$1+2=3$, <code>10</code>→$2+1=3$, <code>11</code>→$1 \\implies \\overline{w}_{\\min} = \\frac{8}{4} = 2$. So với Gray ($\\overline{w}_{\\min} = \\frac{6}{4} = 1.5$), tỷ số là $2/1.5 = 4/3$.',
      why: '<strong>Chọn B:</strong> đúng cả việc SER bất biến lẫn hệ số $4/3$. Loại <strong>A</strong> (đổi nhãn không làm đổi SER); loại <strong>C ($1.5$ lần)</strong> là hệ số khi đổi nhãn ở <em>QPSK</em> (từ $2$ lên $3$); loại <strong>D ($2$ lần)</strong> vì chỉ nhìn riêng cặp giữa <code>01–10</code> mà quên trung bình hóa cùng hai cặp biên vẫn có $d_H = 1$.'
    },
    {
      id: 'mcq-exai-8-2', chapter: 8, sectionId: '8.4', sources: ['Tự luyện nâng cao (Mới)'], type: 'single',
      prompt: 'Xét hai mã đường truyền đơn cực đồng xác suất $\\{0,\\ A\\}$: <strong>Unipolar NRZ</strong> (xung $P_T(t)$) và <strong>Unipolar RZ</strong> (xung $P_{T/2}(t)$). Vị trí các vạch phổ rời rạc Dirac $\\delta(f - k/T)$ trong mật độ phổ công suất $G_s(f)$ khác nhau như thế nào?',
      options: [
        'Cả hai đều có vạch DC tại $f = 0$ và các vạch hài tại mọi bội nguyên $k/T$ ($k \\in \\mathbb{Z}$).',
        'Unipolar NRZ có các vạch tại $k/T$ lẻ; Unipolar RZ chỉ có duy nhất một vạch DC tại $f = 0$.',
        'Unipolar NRZ chỉ có duy nhất vạch DC tại $f = 0$; Unipolar RZ có vạch DC và các vạch hài tại $f = \\pm 1/T, \\pm 3/T, \\dots$',
        'Cả hai đều không có vạch phổ rời rạc do dữ liệu đầu vào $0/1$ ngẫu nhiên độc lập.'
      ],
      correct: 2,
      explanation: 'Với Unipolar NRZ, $P(k/T) = T\\,\\mathrm{sinc}(k) = 0$ với mọi $k \\neq 0$ nên chỉ còn vạch $k=0$. Với Unipolar RZ, $P(k/T) = \\frac{T}{2}\\mathrm{sinc}(k/2) \\neq 0$ khi $k$ lẻ, nên có thêm vạch đồng hồ tại $\\pm 1/T, \\pm 3/T, \\dots$',
      basis: 'Theo Định lý 8.1 (Mục 8.4), thành phần phổ vạch là $\\frac{\\mu_a^2}{T^2}\\sum_{k=-\\infty}^{\\infty} |P(k/T)|^2\\delta(f - k/T)$.',
      method: 'Tính $\\mu_a = A/2 \\neq 0$ (cả hai đều có phổ vạch!). Sau đó kiểm tra $P(k/T)$: NRZ $\\propto \\mathrm{sinc}(k)$ triệt tiêu với mọi $k\\neq 0$; RZ $\\propto \\mathrm{sinc}(k/2)$ triệt tiêu khi $k$ chẵn khác $0$ nhưng <em>khác 0</em> khi $k = \\pm 1, \\pm 3, \\dots$',
      why: '<strong>Chọn C:</strong> giải thích hoàn hảo lý do Unipolar RZ trích xuất được tín hiệu đồng hồ $f = 1/T$ trực tiếp từ phổ vạch! Loại <strong>A</strong> (quên điểm không $\\mathrm{sinc}(k)=0$); loại <strong>B</strong> (đảo ngược NRZ và RZ); loại <strong>D</strong> (ngẫu nhiên i.i.d. vẫn có vạch phổ khi $\\mu_a \\neq 0$).'
    },
    {
      id: 'mcq-exai-8-3', chapter: 8, sectionId: '8.5', sources: ['Tự luyện nâng cao (Mới)'], type: 'single',
      prompt: 'Nhiễu trắng có mật độ phổ hai phía $G_n(f) = N_0/2$ đi qua một bộ lọc thông dải (BPF) lý tưởng có hệ số khuếch đại $1$ và băng thông thông dải $B$ đặt quanh tần số trung tâm $f_0$ ($f_0 &gt; B/2$). Tổng công suất nhiễu $P_n$ ở đầu ra bộ lọc là:',
      options: [
        '$P_n = N_0 B$',
        '$P_n = \\frac{N_0 B}{2}$',
        '$P_n = 2N_0 B$',
        '$P_n = N_0 f_0$'
      ],
      correct: 0,
      explanation: 'Bộ lọc thông dải cho qua cả dải dương $[f_0 - B/2, f_0 + B/2]$ lẫn dải âm $[-f_0 - B/2, -f_0 + B/2]$, tổng bề rộng $2B$, nên $P_n = 2B\\cdot\\frac{N_0}{2} = N_0 B$.',
      basis: 'Theo Mục 8.5, khi nhiễu đi qua hệ thống LTI có hàm truyền $H(f)$, PSD đầu ra là $G_{\\mathrm{out}}(f) = |H(f)|^2 G_n(f)$ và công suất tổng là tích phân trên <em>toàn trục tần số âm và dương</em>.',
      method: 'Tính tích phân: $P_n = \\int_{-f_0-B/2}^{-f_0+B/2} \\frac{N_0}{2}\\,df + \\int_{f_0-B/2}^{f_0+B/2} \\frac{N_0}{2}\\,df = B\\frac{N_0}{2} + B\\frac{N_0}{2} = N_0 B$.',
      why: '<strong>Chọn A ($N_0 B$):</strong> khớp công thức nhiễu nhiệt nổi tiếng $N = kTB = N_0 B$. Loại <strong>B ($N_0 B/2$)</strong> do chỉ lấy tích phân nửa tần số dương; loại <strong>C ($2N_0 B$)</strong> do nhân thêm $2$ một lần nữa sau khi đã lấy $N_0$; loại <strong>D ($N_0 f_0$)</strong> vì nhầm băng thông với tần số sóng mang.'
    },
    {
      id: 'mcq-exai-8-4', chapter: 8, sectionId: '8.2', sources: ['Tự luyện nâng cao (Mới)'], type: 'multi',
      prompt: 'Chọn các nhận định chính xác về công thức xấp xỉ $\\mathrm{SER}$ và $\\mathrm{BER}$ tiệm cận ở $\\mathrm{SNR}$ cao ($E_b/N_0 \\to \\infty$):',
      options: [
        'Các cặp tín hiệu cách nhau đúng $d_{\\min}$ chi phối xác suất lỗi vì $\\mathrm{erfc}(\\cdot)$ tắt rất nhanh theo hàm mũ.',
        'Đổi chỗ nhãn nhị phân giữa hai điểm tín hiệu bất kỳ giữ nguyên $\\mathrm{SER}$ nhưng có thể làm thay đổi $\\mathrm{BER}$.',
        'Khi chòm sao hoặc phép gán nhãn bất đối xứng, $A_{\\min}$ và $w_{\\min}$ phải tính trung bình trên tất cả $m$ ký hiệu.',
        'Công thức tiệm cận $\\frac{A_{\\min}}{2}\\mathrm{erfc}\\!\\left(\\frac{d_{\\min}}{2\\sqrt{N_0}}\\right)$ luôn là cận dưới của $\\mathrm{SER}$ chính xác.'
      ],
      correct: [0, 1, 2],
      explanation: 'Các cặp $d_{\\min}$ chi phối hoàn toàn ở SNR cao, hoán vị nhãn không đổi hình học nên SER giữ nguyên, và phải lấy trung bình trên toàn bộ $m$ điểm. Union bound là cận <em>trên</em> (chứ không phải cận dưới) khi đếm đủ mọi cặp!',
      basis: 'Theo lý thuyết cận hợp (Union Bound) và xấp xỉ tiệm cận SNR cao ở Mục 8.2–8.3: $\\mathrm{SER} \\le \\frac{1}{m}\\sum_{i}\\sum_{j\\neq i}\\frac{1}{2}\\mathrm{erfc}\\!\\left(\\frac{d_{ij}}{2\\sqrt{N_0}}\\right)$.',
      method: 'Kiểm chứng từng câu: (A) đúng nhờ $\\mathrm{erfc}(x) \\approx \\frac{e^{-x^2}}{x\\sqrt{\\pi}}$; (B) đúng vì Voronoi không phụ thuộc nhãn bit; (C) đúng (nhớ bài 8-PSK đổi $s_6, s_7$: $\\overline{w}_{\\min} = 2.5$!); (D) sai vì cận trên chỉ trở thành xấp xỉ khi bỏ các cặp $d &gt; d_{\\min}$.',
      why: '<strong>Chọn A, B, C:</strong> mô tả đúng đầy đủ điều kiện và quy tắc dùng xấp xỉ tiệm cận. Loại <strong>D</strong> vì cận trên hợp (union bound) không bao giờ được gọi là cận dưới (dù cắt bớt số hạng $d &gt; d_{\\min}$, giá trị xấp xỉ vẫn có thể lớn hơn hoặc nhỏ hơn SER thật — ví dụ QPSK dùng $A_{\\min}=2$ cho $\\mathrm{erfc}$, lớn hơn SER thật $\\mathrm{erfc} - \\frac{1}{4}\\mathrm{erfc}^2$!).'
    },
    {
      id: 'mcq-exai-8-5', chapter: 8, sectionId: '8.4', sources: ['Tự luyện nâng cao (Mới)'], type: 'multi',
      prompt: 'Xét mật độ phổ công suất $G_s(f)$ của tín hiệu $s(t) = \\sum_n a[n]p(t - nT)$ ($a[n]$ i.i.d.) theo Định lý 8.1. Chọn các kết luận đúng:',
      options: [
        'Điều kiện đủ để phổ hoàn toàn liên tục (không có bất kỳ vạch phổ Dirac nào) là kỳ vọng $\\mu_a = \\mathbb{E}[a[n]] = 0$.',
        'Chỉ cần $\\mu_a = 0$ thì giá trị mật độ phổ liên tục tại $f = 0$ bắt buộc phải bằng $G_s(0) = 0$.',
        'Chỉ cần $\\int_{-\\infty}^{\\infty} p(t)\\,dt = 0$ là tự động triệt tiêu mọi vạch phổ hài tại $f = \\pm k/T$ ($k \\neq 0$) ngay cả khi $\\mu_a \\neq 0$.',
        'Điều kiện $\\mu_a = 0$ kết hợp $\\int_{-\\infty}^{\\infty} p(t)\\,dt = 0$ đảm bảo cả không có vạch phổ lẫn $G_s(0) = 0$.'
      ],
      correct: [0, 3],
      explanation: '$\\mu_a = 0$ triệt tiêu toàn bộ phổ vạch; $P(0) = \\int p(t)\\,dt = 0$ chỉ triệt tiêu riêng thành phần tại $f = 0$ chứ không xóa các vạch hài tại $k/T$ ($k \\neq 0$).',
      basis: 'Theo Định lý 8.1 (Mục 8.4): $G_s(f) = \\frac{\\sigma_a^2}{T}|P(f)|^2 + \\frac{\\mu_a^2}{T^2}\\sum_k |P(k/T)|^2\\delta(f - k/T)$, trong đó $P(0) = \\int_{-\\infty}^{\\infty} p(t)\\,dt$.',
      method: 'Thay $f = 0$ vào cả hai số hạng: số hạng liên tục tỷ lệ $|P(0)|^2$, vạch DC tỷ lệ $\\mu_a^2 |P(0)|^2$. Vì thế $P(0) = 0$ chỉ đảm bảo tại $f = 0$, còn $\\mu_a = 0$ mới triệt tiêu toàn bộ các vạch tại $k/T$.',
      why: '<strong>Chọn A, D:</strong> phân biệt rạch ròi vai trò của $\\mu_a$ (diệt phổ vạch) và $P(0)$ (diệt DC). Loại <strong>B</strong> (phản ví dụ: Bipolar NRZ có $\\mu_a = 0$ nhưng $G_s(0) = A^2 T &gt; 0$!); loại <strong>C</strong> (phản ví dụ: Unipolar Manchester có $\\mu_a = A/2$ và $P(0) = 0$ nhưng vẫn có vạch hài tại các tần số $k/T$ lẻ!).'
    },

    // ================= CHƯƠNG 9 (5 Qs: 3 single, 2 multi) =================
    {
      id: 'mcq-exai-9-1', chapter: 9, sectionId: '9.4', sources: ['Tự luyện nâng cao (Mới)'], type: 'single',
      prompt: 'Một hệ thống truyền dẫn <strong>băng cơ sở</strong> $16$-PAM có tốc độ bit $R_b = 16\\;\\mathrm{Mbps}$, sử dụng cặp bộ lọc phát–thu RRC với hệ số roll-off $\\alpha = 0.25$. Băng thông tuyệt đối tối thiểu cần thiết của kênh băng cơ sở là:',
      options: [
        '$5.0\\;\\mathrm{MHz}$',
        '$2.0\\;\\mathrm{MHz}$',
        '$10.0\\;\\mathrm{MHz}$',
        '$2.5\\;\\mathrm{MHz}$'
      ],
      correct: 3,
      explanation: '$k = \\log_2 16 = 4 \\implies R_s = 16/4 = 4\\;\\mathrm{Mbaud}$. Kênh băng cơ sở RC/RRC có $B = \\frac{R_s(1+\\alpha)}{2} = \\frac{4\\times 1.25}{2} = 2.5\\;\\mathrm{MHz}$.',
      basis: 'Theo Mục 9.4 &amp; 10.4, cặp lọc RRC phát + thu hợp thành đáp ứng Raised Cosine nên băng thông một phía băng cơ sở bằng $B_{\\mathrm{bb}} = \\frac{1 + \\alpha}{2T} = \\frac{R_b(1 + \\alpha)}{2\\log_2 m}$.',
      method: 'Tính tuần tự: (1) $k = \\log_2 16 = 4$; (2) $R_s = 16/4 = 4\\;\\mathrm{Mbaud}$; (3) $B = \\frac{4 \\times (1 + 0.25)}{2} = 2.5\\;\\mathrm{MHz}$.',
      why: '<strong>Chọn D ($2.5\\;\\mathrm{MHz}$):</strong> đúng công thức băng cơ sở. Loại <strong>A ($5.0\\;\\mathrm{MHz}$)</strong> do quên chia $2$ (đây là băng thông của kênh <em>thông dải</em> 16-ASK/16-PSK!); loại <strong>B ($2.0\\;\\mathrm{MHz}$)</strong> do quên hệ số $(1 + \\alpha) = 1.25$; loại <strong>C ($10.0\\;\\mathrm{MHz}$)</strong> do dùng nhầm $R_b$ thay vì $R_s = R_b/4$.'
    },
    {
      id: 'mcq-exai-9-2', chapter: 9, sectionId: '9.3', sources: ['Tự luyện nâng cao (Mới)'], type: 'single',
      prompt: 'Xét $4$ phổ tín hiệu chẵn thực $X(f)$ (mỗi phổ đều có $X(0) = T$ và $X(f) \\ge 0$). Phổ nào dưới đây <strong>thỏa mãn</strong> tiêu chuẩn Nyquist không ISI $\\sum_{k=-\\infty}^{\\infty} X\\!\\left(f - \\frac{k}{T}\\right) = T$?',
      options: [
        'Phổ chữ nhật cắt đứng tại $f_{\\max} = \\frac{0.4}{T}$ (bằng $T$ với $|f| \\le \\frac{0.4}{T}$ và $0$ ngoài đoạn đó).',
        'Phổ hình thang bằng $T$ trên $|f| \\le \\frac{0.3}{T}$, giảm tuyến tính về $0$ trên $\\left[\\frac{0.3}{T},\\ \\frac{0.7}{T}\\right]$.',
        'Phổ chữ nhật cắt đứng tại $f_{\\max} = \\frac{0.6}{T}$ (bằng $T$ với $|f| \\le \\frac{0.6}{T}$ và $0$ ngoài đoạn đó).',
        'Phổ tam giác đạt đỉnh $T$ tại $f = 0$ và giảm tuyến tính về $0$ tại $|f| = \\frac{0.8}{T}$.'
      ],
      correct: 1,
      explanation: 'Hình thang có tâm dốc tại $\\frac{0.3+0.7}{2T} = \\frac{1}{2T}$ nên đối xứng lẻ quanh $\\left(\\frac{1}{2T},\\ \\frac{T}{2}\\right)$ và cộng với bản sao dịch $1/T$ thành hằng số $T$!',
      basis: 'Theo tiêu chuẩn Nyquist miền tần số (Mục 9.3), tổng các bản sao dịch $k/T$ phải phẳng đúng bằng $T$ trên mọi $f$. Với phổ chẵn đối xứng dốc quanh $\\frac{1}{2T}$, hai dốc cộng lại luôn triệt tiêu thành $T$.',
      method: 'Kiểm tra tại $f = \\frac{1}{2T}$ và $f = \\frac{0.45}{T}$: (A) hở khe trống bằng $0$ tại $0.5/T$; (B) $X(0.3/T)+X(0.7/T)=T$, $X(0.5/T)+X(0.5/T)=T/2+T/2=T$ và tuyến tính ở giữa; (C) bị chồng lấp thành $2T$ trên $[0.4/T, 0.6/T]$; (D) tại $0.5/T$ cho $2 \\times \\frac{0.3}{0.8}T = 0.75T \\neq T$.',
      why: '<strong>Chọn B:</strong> đây là bộ lọc Nyquist hình thang kinh điển (giống Raised Cosine nhưng dùng sườn thẳng thay vì cosine!). Loại <strong>A</strong> ($f_{\\max} &lt; 1/(2T)$), <strong>C</strong> (tổng lên tới $2T$ ở dải chồng), và <strong>D</strong> (đỉnh tam giác phải kết thúc tại $1/T$ mới đạt tổng $T$, không phải $0.8/T$).'
    },
    {
      id: 'mcq-exai-9-3', chapter: 9, sectionId: '9.4', sources: ['Tự luyện nâng cao (Mới)'], type: 'single',
      prompt: 'Xung Raised Cosine $\\hat{x}(t) = \\frac{\\sin(\\pi t/T)}{\\pi t/T}\\cdot\\frac{\\cos(\\alpha\\pi t/T)}{1 - (2\\alpha t/T)^2}$ với hệ số roll-off $\\alpha = 1$ có điểm kỳ dị dạng $0/0$ tại $t = \\frac{T}{2}$. Giới hạn giá trị thực $\\hat{x}\\!\\left(\\frac{T}{2}\\right)$ bằng:',
      options: [
        '$0$',
        '$\\frac{\\pi}{4}$',
        '$\\frac{1}{2}$',
        '$\\frac{2}{\\pi}$'
      ],
      correct: 2,
      explanation: 'Tại $t = T/2$ ($\\alpha = 1$): thừa số $\\mathrm{sinc}(0.5) = \\frac{2}{\\pi}$ và thừa số thứ hai theo L\'Hôpital bằng $\\frac{\\pi}{4}$, nhân lại ra $\\frac{2}{\\pi}\\cdot\\frac{\\pi}{4} = \\frac{1}{2}$.',
      basis: 'Theo phân tích điểm kỳ dị của hàm Raised Cosine (Mục 9.4 &amp; Lab 12.4), tại $2\\alpha t/T = \\pm 1$, giới hạn của $\\frac{\\cos(\\alpha\\pi t/T)}{1 - (2\\alpha t/T)^2}$ bằng $\\frac{\\pi}{4}$ (dùng L\'Hôpital).',
      method: 'Tách tích hai giới hạn: (1) $\\frac{\\sin(\\pi/2)}{\\pi/2} = \\frac{2}{\\pi}$; (2) Đặt $u = 2t/T \\to 1$, $\\lim_{u\\to 1}\\frac{\\cos(\\pi u/2)}{1-u^2} = \\lim_{u\\to 1}\\frac{-(\\pi/2)\\sin(\\pi u/2)}{-2u} = \\frac{\\pi}{4}$. Nhân hai thừa số: $\\frac{2}{\\pi}\\times\\frac{\\pi}{4} = \\frac{1}{2}$.',
      why: '<strong>Chọn C ($\\frac{1}{2}$):</strong> là giá trị cực kỳ chính xác giúp xung $\\alpha = 1$ cắt đúng nửa biên độ tại giữa hai ký hiệu ($t = T/2$)! Loại <strong>A ($0$)</strong> (đó là giá trị tại $t = nT$ nguyên khác $0$); loại <strong>B ($\\frac{\\pi}{4}$)</strong> vì quên nhân thêm $\\mathrm{sinc}(0.5) = \\frac{2}{\\pi}$; loại <strong>D ($\\frac{2}{\\pi}$)</strong> vì chỉ tính riêng thừa số sinc.'
    },
    {
      id: 'mcq-exai-9-4', chapter: 9, sectionId: '9.4', sources: ['Tự luyện nâng cao (Mới)'], type: 'multi',
      prompt: 'So sánh bốn bộ lọc: <strong>LPF lý tưởng</strong> ($\\alpha=0$), <strong>RC</strong> ($\\alpha=0.5$), <strong>RC</strong> ($\\alpha=1$), và <strong>một bộ lọc RRC đơn lẻ</strong> ($\\alpha=0.5$). Chọn các phát biểu đúng:',
      options: [
        'Một bộ lọc RRC đơn lẻ đã tự thỏa mãn tiêu chuẩn Nyquist không ISI mà không cần bộ lọc tương ứng phía thu.',
        'Xung RC với $\\alpha = 1$ có đuôi suy giảm nhanh nhất ($\\propto 1/|t|^3$) nên chống sai lệch đồng bộ jitter tốt nhất.',
        'Ghép nối tiếp một bộ RRC phía phát và một bộ RRC phía thu tạo ra đáp ứng tổng thể RC, vừa triệt tiêu ISI vừa tối ưu SNR.',
        'Khi tăng $\\alpha$ từ $0$ lên $1$, giá trị băng thông tối thiểu cần thiết tăng gấp đôi từ $1/(2T)$ lên $1/T$.'
      ],
      correct: [1, 2, 3],
      explanation: 'Một bộ RRC đơn lẻ KHÔNG thỏa Nyquist (đáp ứng xung nó không cắt $0$ tại $nT$); chỉ khi ghép cặp RRC phát + RRC thu mới thành RC không ISI.',
      basis: 'Theo Mục 9.4 (bộ lọc Raised Cosine &amp; Root-Raised Cosine): $X_{\\mathrm{RC}}(f) = P_{\\mathrm{RRC}}(f)\\cdot Q_{\\mathrm{RRC}}(f)$ với $Q_{\\mathrm{RRC}}(f) = P_{\\mathrm{RRC}}^*(f) = \\sqrt{X_{\\mathrm{RC}}(f)}$.',
      method: 'Kiểm tra từng câu: (A) sai vì $|P_{\\mathrm{RRC}}(f)|^2 = X_{\\mathrm{RC}}(f)$ chứ bản thân $P_{\\mathrm{RRC}}(f)$ không đối xứng lẻ quanh $(1/(2T), T/2)$; (B), (C), (D) đều khớp lý thuyết và biểu đồ mắt.',
      why: '<strong>Chọn B, C, D:</strong> phản ánh trọn vẹn lý do thực tế luôn dùng cặp RRC. Loại <strong>A</strong> vì đó là bẫy kinh điển nhất Chương 9 (RRC đơn lẻ tự nó <em>có gây ISI</em>!).'
    },
    {
      id: 'mcq-exai-9-5', chapter: 9, sectionId: '9.1', sources: ['Tự luyện nâng cao (Mới)'], type: 'multi',
      prompt: 'Chọn tất cả các phát biểu đúng về giới hạn thời gian–tần số và điều kiện tránh ISI (Mục 9.1–9.3):',
      options: [
        'Không tồn tại tín hiệu khác $0$ nào đồng thời hữu hạn chặt trên miền thời gian và hữu hạn chặt trên miền tần số.',
        'Nếu $f_{\\max} &lt; \\frac{1}{2T}$, chắc chắn tồn tại một dạng xung đặc biệt vẫn triệt tiêu được hoàn toàn ISI.',
        'Khi $f_{\\max} = \\frac{1}{2T}$, nghiệm xung không ISI duy nhất (chuẩn hóa) là xung $\\mathrm{sinc}(t/T)$.',
        'Khi $f_{\\max} &gt; \\frac{1}{2T}$, có vô số dạng phổ $X(f)$ khác nhau thỏa mãn tiêu chuẩn Nyquist không ISI.'
      ],
      correct: [0, 2, 3],
      explanation: 'A đúng định lý bất định thời gian–tần số; C đúng tại ngưỡng Nyquist $1/(2T)$; D đúng (VD: họ Raised Cosine với $\\alpha \\in (0, 1]$ và họ hình thang). Riêng B sai vì $f_{\\max} &lt; 1/(2T)$ luôn để lộ khoảng trống phổ $= 0 \\neq T$.',
      basis: 'Theo Mục 9.1 (nguyên lý bất định Fourier) và phân loại 3 trường hợp $f_{\\max} \\lesseqgtr \\frac{1}{2T}$ ở Mục 9.3.',
      method: 'Chứng minh phản chứng ở $f_{\\max} &lt; 1/(2T)$: hai bản sao $X(f)$ và $X(f - 1/T)$ tách rời tạo dải tần $(f_{\\max}, 1/T - f_{\\max})$ tại đó mọi số hạng trong tổng đều bằng $0$.',
      why: '<strong>Chọn A, C, D:</strong> nắm chắc toàn bộ 3 trường hợp băng thông Nyquist. Loại <strong>B</strong> vì trái trực tiếp với chứng minh phản chứng (đây là câu tự luận đề GK2 2023.1!).'
    },

    // ================= CHƯƠNG 10 (5 Qs: 3 single, 2 multi) =================
    {
      id: 'mcq-exai-10-1', chapter: 10, sectionId: '10.4', sources: ['Tự luyện nâng cao (Mới)'], type: 'single',
      prompt: 'Khi nâng cấp từ <strong>2-PAM</strong> lên <strong>4-PAM</strong> (gán nhãn Gray) ở cùng tốc độ bit và muốn giữ nguyên xấp xỉ $\\mathrm{BER}$ ở $\\mathrm{SNR}$ cao, hệ thống phải tăng thêm bao nhiêu $\\mathrm{dB}$ năng lượng mỗi bit $E_b/N_0$?',
      options: [
        'Khoảng $3.98\\;\\mathrm{dB}$',
        'Khoảng $3.01\\;\\mathrm{dB}$',
        'Khoảng $6.02\\;\\mathrm{dB}$',
        'Khoảng $6.99\\;\\mathrm{dB}$'
      ],
      correct: 0,
      explanation: 'Tỷ số $d_{\\min}^2 / E_b$: 2-PAM là $4$, 4-PAM là $8/5 = 1.6$. Tỷ số công suất cần bù là $4 / 1.6 = 2.5 \\implies 10\\log_{10}(2.5) \\approx 3.98\\;\\mathrm{dB}$.',
      basis: 'Theo Mục 10.4, ở SNR cao vị trí đường cong BER được chi phối chủ yếu bởi đối số trong hàm $\\mathrm{erfc}$: $2$-PAM là $\\sqrt{E_b/N_0}$, $4$-PAM là $\\sqrt{2E_b/(5N_0)}$.',
      method: 'Cân bằng đối số hai hàm $\\mathrm{erfc}$: $\\frac{2}{5}\\left(\\frac{E_b}{N_0}\\right)_{4\\text{-PAM}} = \\left(\\frac{E_b}{N_0}\\right)_{2\\text{-PAM}} \\implies$ tỷ số $= \\frac{5}{2} = 2.5$. Đổi sang dB: $10\\log_{10}(2.5) \\approx 3.98\\;\\mathrm{dB}$.',
      why: '<strong>Chọn A ($3.98\\;\\mathrm{dB}$):</strong> con số chính xác kinh điển của cặp 2-PAM vs 4-PAM! Loại <strong>B ($3.01\\;\\mathrm{dB}$)</strong> (là độ lợi BPSK vs 2-FSK); loại <strong>C ($6.02\\;\\mathrm{dB}$)</strong> (là mức chênh gần đúng khi tăng gấp đôi $m$ với $m$ lớn theo $E_s$, không phải $E_b$ của 2→4); loại <strong>D ($6.99\\;\\mathrm{dB}$)</strong> (là mức chênh tính theo <em>$E_s$</em>: $5\\times E_b / E_b = 5$, tức $10\\log_{10}(5) \\approx 6.99\\;\\mathrm{dB}$!).'
    },
    {
      id: 'mcq-exai-10-2', chapter: 10, sectionId: '10.5', sources: ['Tự luyện nâng cao (Mới)'], type: 'single',
      prompt: 'Cả hai hệ thống <strong>8-PAM băng cơ sở</strong> và <strong>8-ASK thông dải</strong> đều dùng bộ lọc Raised Cosine với hệ số $\\alpha = 0.5$. Hiệu suất phổ $\\eta = R_b / B$ của chúng lần lượt là:',
      options: [
        '$2\\;\\mathrm{bps/Hz}$ và $4\\;\\mathrm{bps/Hz}$',
        '$3\\;\\mathrm{bps/Hz}$ và $1.5\\;\\mathrm{bps/Hz}$',
        '$10.67\\;\\mathrm{bps/Hz}$ và $5.33\\;\\mathrm{bps/Hz}$',
        '$4\\;\\mathrm{bps/Hz}$ và $2\\;\\mathrm{bps/Hz}$'
      ],
      correct: 3,
      explanation: 'Với $k = \\log_2 8 = 3$ và $\\alpha = 0.5$: băng cơ sở $\\eta_{\\mathrm{bb}} = \\frac{2k}{1+\\alpha} = \\frac{6}{1.5} = 4\\;\\mathrm{bps/Hz}$; thông dải $\\eta_{\\mathrm{pb}} = \\frac{k}{1+\\alpha} = \\frac{3}{1.5} = 2\\;\\mathrm{bps/Hz}$.',
      basis: 'Theo Mục 10.4 &amp; 10.5, điều chế lên sóng mang thực $m$-ASK làm phổ trải ra cả hai biên tần trên/dương quanh $f_0$, khiến băng thông tăng gấp đôi và hiệu suất phổ giảm một nửa so với $m$-PAM băng cơ sở.',
      method: 'Tính $k = \\log_2 8 = 3$, thay vào $\\eta_{\\mathrm{PAM}} = \\frac{2k}{1+\\alpha} = 4$ và chia $2$ thu được $\\eta_{\\mathrm{ASK}} = 2$.',
      why: '<strong>Chọn D:</strong> đúng cả hai giá trị $4$ và $2\\;\\mathrm{bps/Hz}$. Loại <strong>A</strong> (đảo ngược băng cơ sở và thông dải); loại <strong>B</strong> (dùng nhầm $\\alpha = 1$ thay vì $\\alpha = 0.5$); loại <strong>C</strong> (nhầm $k = m = 8$ thay vì $k = \\log_2 8 = 3$).'
    },
    {
      id: 'mcq-exai-10-3', chapter: 10, sectionId: '10.2', sources: ['Tự luyện nâng cao (Mới)'], type: 'single',
      prompt: 'Khi quan sát <strong>biểu đồ mắt (Eye Diagram)</strong> của một hệ thống truyền thông số băng cơ sở, đại lượng nào phản ánh trực tiếp nhất khả năng chống <strong>sai lệch thời điểm lấy mẫu (timing jitter)</strong>?',
      options: [
        'Độ mở theo chiều dọc của mắt tại thời điểm lấy mẫu tối ưu.',
        'Độ mở theo chiều ngang của mắt giữa các điểm cắt trục không liên tiếp.',
        'Chiều cao cực đại của các đường bao phía trên biên độ danh định.',
        'Tổng số đường vết tín hiệu chồng lên nhau trong một cửa sổ $2T$.'
      ],
      correct: 1,
      explanation: 'Độ mở ngang càng rộng thì đồng hồ lấy mẫu có thể lệch trái/phải nhiều hơn mà mắt vẫn mở; độ mở dọc mới phản ánh biên dự phòng nhiễu/ISI.',
      basis: 'Theo phân tích biểu đồ mắt ở Mục 10.2 &amp; Lab 12.4: ba chỉ số cốt lõi là (1) độ mở dọc (chịu nhiễu), (2) độ mở ngang (chịu jitter), và (3) độ dốc quanh điểm cắt $0$ (độ nhạy sai pha đồng hồ).',
      method: 'Gắn từng trục với loại sai số tương ứng: trục tung = biên độ $\\to$ chống nhiễu cộng &amp; ISI; trục hoành = thời gian $\\to$ chống trượt/rung pha lấy mẫu (jitter).',
      why: '<strong>Chọn B:</strong> đúng vai trò của độ mở ngang. Loại <strong>A</strong> (độ mở dọc đo khả năng kháng nhiễu biên độ / mức độ ISI tại đúng $t_0$); loại <strong>C</strong> (đỉnh vượt biên phản ánh méo đỉnh/PAPR chứ không đo dung sai jitter); loại <strong>D</strong> (số vết chỉ phụ thuộc số mẫu chuỗi bit vẽ chồng lên nhau).'
    },
    {
      id: 'mcq-exai-10-4', chapter: 10, sectionId: '10.5', sources: ['Tự luyện nâng cao (Mới)'], type: 'multi',
      prompt: 'Khi chuyển từ điều chế tuyến tính băng cơ sở <strong>$m$-PAM</strong> sang điều chế tuyến tính thông dải <strong>$m$-ASK</strong> (cùng $m$, cùng dạng xung RRC $\\alpha$, cùng $E_b/N_0$), chọn các kết luận đúng:',
      options: [
        'Xác suất lỗi bit $\\mathrm{BER}$ của $m$-ASK bằng hệt $\\mathrm{BER}$ của $m$-PAM trong kênh AWGN.',
        'Xác suất lỗi bit $\\mathrm{BER}$ của $m$-ASK kém hơn $3\\;\\mathrm{dB}$ do chia đôi công suất sang hai băng biên.',
        'Băng thông truyền dẫn yêu cầu của $m$-ASK rộng gấp đôi so với $m$-PAM.',
        'Hiệu suất phổ $\\eta = R_b/B$ của $m$-ASK chỉ bằng một nửa so với $m$-PAM.'
      ],
      correct: [0, 2, 3],
      explanation: 'Với hàm cơ sở sóng mang chuẩn hóa $\\sqrt{2/T}p(t)\\cos(2\\pi f_0 t)$, chòm sao vector 1D và SNR không đổi nên BER giữ nguyên; chỉ có phổ dịch lên $\\pm f_0$ làm băng thông gấp đôi và $\\eta$ giảm một nửa.',
      basis: 'Theo Mục 10.5 (điều chế tuyến tính thông dải $m$-ASK và tính bất biến BER qua phép dịch tần sóng mang trực chuẩn).',
      method: 'Kiểm chứng trên không gian tín hiệu: $b_1(t) = \\sqrt{2/T}p(t)\\cos(2\\pi f_0 t)$ vẫn là hàm cơ sở năng lượng đơn vị, nên vector $\\mathbf{s}_i$ và khoảng cách $d_{\\min}$ không đổi so với băng cơ sở $\\implies$ BER bất biến!',
      why: '<strong>Chọn A, C, D:</strong> bộ ba tính chất quan trọng nhất phân biệt băng cơ sở và thông dải thực (1 chiều). Loại <strong>B</strong> vì mắc bẫy nhầm phổ hai phía $\\pm f_0$ làm giảm SNR thực tế — thực chất thu kết hợp gom lại cả hai dải biên nên SNR không hề mất $3\\;\\mathrm{dB}$.'
    },
    {
      id: 'mcq-exai-10-5', chapter: 10, sectionId: '10.3', sources: ['Tự luyện nâng cao (Mới)'], type: 'multi',
      prompt: 'So sánh dạng mật độ phổ công suất $G_s(f)$ của ba mã đường truyền lưỡng cực đồng xác suất ($\\mu_a = 0$): <strong>Bipolar NRZ</strong>, <strong>Manchester</strong> và <strong>Xung tam giác (Triangular)</strong>. Chọn các khẳng định đúng:',
      options: [
        'Bipolar NRZ có tốc độ tắt đuôi phổ nhanh nhất (tỷ lệ $1/f^4$).',
        'Xung tam giác có tốc độ tắt đuôi phổ nhanh nhất (tỷ lệ $1/f^4$) nhờ hàm $\\mathrm{sinc}^4(fT/2)$.',
        'Manchester có $G_s(0) = 0$ và điểm không dương đầu tiên nằm tại $f = 2/T$.',
        'Bipolar NRZ có $G_s(0) = 0$ do hai mức $+A$ và $-A$ triệt tiêu lẫn nhau.'
      ],
      correct: [1, 2],
      explanation: 'Xung tam giác liên tục nên phổ tắt $1/f^4$ ($\\mathrm{sinc}^4$); Manchester có $G_s(f) \\propto \\mathrm{sinc}^2(fT/2)\\sin^2(\\pi fT/2)$ nên $G_s(0)=0$ và null kế tiếp tại $2/T$. Riêng Bipolar NRZ có $G_s(0) = A^2 T &gt; 0$ và tắt $1/f^2$.',
      basis: 'Theo bảng 6 mã đường truyền ở Mục 10.3: độ trơn của xung quyết định tốc độ suy giảm đuôi phổ; trung bình xung quyết định $G_s(0)$.',
      method: 'Kiểm tra từng biểu thức: (1) NRZ: $A^2 T\\mathrm{sinc}^2(fT) \\sim 1/f^2$, tại $0$ bằng $A^2 T$; (2) Tam giác: tích chập 2 xung chữ nhật $\\implies \\mathrm{sinc}^4(fT/2) \\sim 1/f^4$; (3) Manchester: $\\sin^2(\\pi fT/2) = 0$ tại $f = 0, 2/T, 4/T,\\dots$',
      why: '<strong>Chọn B, C:</strong> chuẩn xác cả tốc độ suy giảm lẫn vị trí điểm không. Loại <strong>A</strong> (NRZ có bước nhảy gián đoạn nên chỉ tắt $1/f^2$); loại <strong>D</strong> (nhầm $\\mu_a = 0$ với $G_s(0) = 0$ — $\\mu_a=0$ chỉ xóa vạch rời rạc, không xóa giá trị liên tục tại $f=0$!).'
    },

    // ================= CHƯƠNG 11 (5 Qs: 3 single, 2 multi) =================
    {
      id: 'mcq-exai-11-1', chapter: 11, sectionId: '11.3', sources: ['Tự luyện nâng cao (Mới)'], type: 'single',
      prompt: 'So sánh <strong>QPSK (4-PSK, Gray)</strong> và <strong>BPSK (2-PSK)</strong> ở cùng tốc độ bit $R_b$ và cùng tỷ số $E_b/N_0$ trên kênh AWGN. Phát biểu nào dưới đây là <strong>đúng</strong>?',
      options: [
        'QPSK có BER kém hơn BPSK $3\\;\\mathrm{dB}$, băng thông giảm một nửa.',
        'QPSK và BPSK có cùng SER xấp xỉ, nhưng QPSK có BER thấp hơn một nửa.',
        'QPSK và BPSK có cùng BER, nhưng QPSK có SER lớn hơn gần gấp đôi và băng thông giảm một nửa.',
        'QPSK có BER bằng một nửa BPSK vì mỗi ký hiệu mang gấp đôi số bit.'
      ],
      correct: 2,
      explanation: 'QPSK là hai kênh BPSK trực giao độc lập nên BER giống hệt BPSK ($\\frac{1}{2}\\mathrm{erfc}(\\sqrt{E_b/N_0})$), SER $\\approx 2P_b - P_b^2 \\approx 2P_b$, và băng thông thông dải giảm $2$ lần.',
      basis: 'Theo Mục 11.3, QPSK tách thành hai luồng I/Q hoàn toàn độc lập mang $E_b$ riêng trên hai trục $\\cos$ và $-\\sin$ trực giao.',
      method: 'Đối chiếu trực tiếp công thức: $P_{b,\\text{QPSK}} = P_{b,\\text{BPSK}} = \\frac{1}{2}\\mathrm{erfc}(\\sqrt{E_b/N_0})$, $P_{s,\\text{QPSK}} = 1 - (1 - P_b)^2 \\approx 2P_b$, và $B_{\\text{QPSK}} = R_b(1+\\alpha)/2 = B_{\\text{BPSK}}/2$.',
      why: '<strong>Chọn C:</strong> tóm tắt trọn vẹn ưu thế của QPSK (tăng gấp đôi hiệu suất phổ mà KHÔNG tốn thêm bất kỳ dB công suất nào!). Loại <strong>A</strong> (nhầm do thấy $E_s = 2E_b$ tưởng phải chia đôi SNR mỗi chiều, thực ra tốc độ ký hiệu cũng chậm đi $2$ lần); loại <strong>B</strong> và <strong>D</strong> vì đảo ngược mối quan hệ $\\mathrm{SER} \\approx 2\\,\\mathrm{BER}$.'
    },
    {
      id: 'mcq-exai-11-2', chapter: 11, sectionId: '11.4', sources: ['Tự luyện nâng cao (Mới)'], type: 'single',
      prompt: 'Ở mức $\\mathrm{SNR}$ cao trên kênh AWGN, để <strong>8-PSK (Gray)</strong> đạt cùng tỷ lệ lỗi bit tiệm cận như <strong>QPSK (Gray)</strong> (xét theo độ lợi đối số hàm $\\mathrm{erfc}$), cần tăng thêm $E_b/N_0$ xấp xỉ bao nhiêu $\\mathrm{dB}$?',
      options: [
        'Khoảng $3.57\\;\\mathrm{dB}$',
        'Khoảng $3.01\\;\\mathrm{dB}$',
        'Khoảng $4.77\\;\\mathrm{dB}$',
        'Khoảng $6.02\\;\\mathrm{dB}$'
      ],
      correct: 0,
      explanation: 'Đối số $\\mathrm{erfc}$: QPSK là $\\sqrt{E_b/N_0}$, 8-PSK là $\\sqrt{3\\sin^2(\\pi/8)\\,E_b/N_0} \\approx \\sqrt{0.4393\\,E_b/N_0}$. Tỷ số $= 1/0.4393 \\approx 2.276 \\implies 10\\log_{10}(2.276) \\approx 3.57\\;\\mathrm{dB}$.',
      basis: 'Theo công thức BER tiệm cận $m$-PSK (Mục 11.4): $\\mathrm{BER} \\approx \\frac{1}{k}\\mathrm{erfc}\\!\\left(\\sqrt{k\\frac{E_b}{N_0}\\sin^2\\!\\left(\\frac{\\pi}{m}\\right)}\\right)$.',
      method: 'Cân bằng hai đối số: $3\\sin^2(\\pi/8)\\,\\gamma_8 = 2\\sin^2(\\pi/4)\\,\\gamma_4 = 1\\cdot\\gamma_4$. Tính $\\sin^2(22.5^\\circ) = \\frac{2-\\sqrt{2}}{4} \\approx 0.14645 \\implies 3\\times 0.14645 = 0.43934 \\implies 10\\log_{10}(1/0.43934) \\approx 3.57\\;\\mathrm{dB}$.',
      why: '<strong>Chọn A ($3.57\\;\\mathrm{dB}$):</strong> con số chuẩn xác giữa QPSK và 8-PSK. Loại <strong>B ($3.01\\;\\mathrm{dB}$)</strong> (BPSK vs 2-FSK); loại <strong>C ($4.77\\;\\mathrm{dB}$)</strong> (chênh lệch tính theo $E_s = 3E_b$ so với $1E_b$); loại <strong>D ($6.02\\;\\mathrm{dB}$)</strong> (là mức chênh khi gấp đôi $m$ với $m$ lớn như 8-PSK → 16-PSK hoặc 16-PSK → 32-PSK).'
    },
    {
      id: 'mcq-exai-11-3', chapter: 11, sectionId: '11.2', sources: ['Tự luyện nâng cao (Mới)'], type: 'single',
      prompt: 'Ưu điểm vật lý nổi bật của họ điều chế <strong>$m$-PSK</strong> so với <strong>$m$-QAM</strong> hoặc <strong>$m$-ASK</strong> ở bộ khuếch đại công suất cao (HPA) phía phát (như trong thông tin vệ tinh) là gì?',
      options: [
        'Hiệu quả năng lượng ở bậc lớn ($m \\ge 16$) vượt trội hơn hẳn so với $m$-QAM.',
        'Đường bao biên độ tín hiệu không đổi giúp dùng được bộ khuếch đại phi tuyến bão hòa mà ít gây méo biên độ.',
        'Số chiều không gian tín hiệu tăng theo $m$ nên dễ triệt tiêu nhiễu xuyên ký tự ISI hơn.',
        'Không yêu cầu đồng bộ pha sóng mang tại phía thu ngay cả khi dùng bộ thu kết hợp.'
      ],
      correct: 1,
      explanation: 'Mọi điểm của $m$-PSK đều nằm trên cùng đường tròn bán kính $\\sqrt{E_s}$ (constant envelope), tránh méo phi tuyến AM–AM ở bộ khuếch đại Class-C/bão hòa.',
      basis: 'Theo biểu diễn thông dải cầu phương (Mục 11.2 &amp; 11.4): $s_i(t) = A P_T(t)\\cos(2\\pi f_0 t + \\theta_i)$ có biên độ đỉnh $A$ hoàn toàn không phụ thuộc chỉ số ký hiệu $i$.',
      method: 'Đối chiếu tính chất hình học: trên mặt phẳng I/Q, $m$-PSK nằm trên 1 đường tròn duy nhất (PAPR của xung lý tưởng thấp nhất), còn $m$-QAM/ASK có nhiều mức biên độ nên dễ bị xén đỉnh trong vùng bão hòa HPA.',
      why: '<strong>Chọn B:</strong> đúng ưu điểm phần cứng RF quan trọng nhất của PSK. Loại <strong>A</strong> (với $m \\ge 16$, QAM <em>tiết kiệm năng lượng hơn</em> PSK rất nhiều!); loại <strong>C</strong> ($m$-PSK luôn chỉ có $2$ chiều với $m \\ge 4$); loại <strong>D</strong> (PSK kết hợp vẫn bắt buộc phải đồng bộ pha sóng mang).'
    },
    {
      id: 'mcq-exai-11-4', chapter: 11, sectionId: '11.3', sources: ['Tự luyện nâng cao (Mới)'], type: 'multi',
      prompt: 'Chọn tất cả các phát biểu chính xác về chòm sao <strong>QPSK (4-PSK)</strong> trên kênh AWGN chuẩn:',
      options: [
        'Có thể xem QPSK là tích Đề-các của hai hệ BPSK độc lập chạy trên hai hàm cơ sở trực giao $\\cos$ và $-\\sin$.',
        'Xác suất lỗi ký hiệu chính xác của QPSK là $P_s(e) = 2P_b - P_b^2$, với $P_b = \\frac{1}{2}\\mathrm{erfc}\\!\\left(\\sqrt{\\frac{E_b}{N_0}}\\right)$.',
        'Xoay toàn bộ 4 điểm chòm sao QPSK đi $45^\\circ$ không làm đổi SER/BER nhưng đổi biên Voronoi từ $x=0, y=0$ sang $y=\\pm x$.',
        'Hai thành phần nhiễu $n_I, n_Q$ sau giải điều chế không độc lập vì cùng dùng chung tần số sóng mang $f_0$.'
      ],
      correct: [0, 1, 2],
      explanation: 'A, B, C đều đúng bản chất toán học của QPSK. Riêng D sai vì $\\cos(2\\pi f_0 t)$ và $-\\sin(2\\pi f_0 t)$ trực giao trên $[0, T]$ nên $n_I, n_Q$ độc lập thống kê hoàn toàn.',
      basis: 'Theo Mục 11.3 (QPSK như tích Đề-các hai trục trực giao độc lập) và Mục 5.2 (chiếu nhiễu trắng lên cơ sở trực chuẩn).',
      method: 'Kiểm tra công thức (B): $P_s(\\text{đúng}) = (1 - P_b)(1 - P_b) = 1 - 2P_b + P_b^2 \\implies P_s(e) = 1 - P_s(\\text{đúng}) = 2P_b - P_b^2$. Kiểm tra (C): quay chòm sao là phép trực giao bảo toàn khoảng cách.',
      why: '<strong>Chọn A, B, C:</strong> đầy đủ các tính chất trọng tâm của QPSK hay ra thi. Loại <strong>D</strong> vì nhầm "cùng tần số" với "tương quan" (vuông pha $90^\\circ$ giúp chúng trực giao hoàn toàn!).'
    },
    {
      id: 'mcq-exai-11-5', chapter: 11, sectionId: '11.4', sources: ['Tự luyện nâng cao (Mới)'], type: 'multi',
      prompt: 'Xét họ điều chế $m$-PSK ($m = 4, 8, 16, \\dots$) truyền trên cùng một kênh thông dải băng thông $B$ cố định (cùng hệ số $\\alpha$). Chọn các nhận định đúng:',
      options: [
        'Tốc độ bit tối đa $R_{b,\\max}$ tăng tỷ lệ thuận với $k = \\log_2 m$ (tức 16-PSK truyền nhanh gấp đôi QPSK).',
        'Khi $m$ lớn ($m \\ge 8$), mỗi lần nhân đôi số pha $m$ làm $d_{\\min}$ giảm gần gấp đôi và tốn thêm xấp xỉ $6\\;\\mathrm{dB}$ năng lượng mỗi bit $E_b$.',
        'Ở cùng $m = 16$ ($k = 4$), chòm sao 16-PSK có hiệu quả công suất tốt hơn 16-QAM vì mọi điểm cách đều gốc tọa độ.',
        'Khi tăng $m$ trên kênh $B$ cố định, tốc độ ký hiệu tối đa $R_{s,\\max} = \\frac{B}{1+\\alpha}$ không thay đổi.'
      ],
      correct: [0, 3],
      explanation: 'A và D đúng vì $R_{s,\\max}$ chỉ phụ thuộc $B, \\alpha$ còn $R_{b,\\max} = k R_{s,\\max}$. B bị nêu sai số liệu vì với $E_b$ cố định, 8→16-PSK tốn khoảng $4.7\\;\\mathrm{dB}$ (không phải $6\\;\\mathrm{dB}$ — $6\\;\\mathrm{dB}$ là theo $E_s$!), còn C sai vì 16-QAM lợi hơn 16-PSK gần $4\\;\\mathrm{dB}$!',
      basis: 'Theo Mục 11.4, $R_{b,\\max} = \\frac{B\\log_2 m}{1 + \\alpha}$ và $d_{\\min} = 2\\sqrt{E_b\\log_2 m}\\sin\\!\\left(\\frac{\\pi}{m}\\right)$.',
      method: 'Kiểm chứng tỷ số $E_b$ giữa 8-PSK và 16-PSK: $\\frac{3\\sin^2(\\pi/8)}{4\\sin^2(\\pi/16)} \\approx \\frac{3\\times 0.1464}{4\\times 0.0381} \\approx 2.88 \\implies 10\\log_{10}(2.88) \\approx 4.6\\;\\mathrm{dB}$ (còn tỷ số theo $E_s$ mới là $\\frac{\\sin^2(\\pi/8)}{\\sin^2(\\pi/16)} \\approx 3.85 \\approx 5.85\\;\\mathrm{dB} \\approx 6\\;\\mathrm{dB}$).',
      why: '<strong>Chọn A, D:</strong> chuẩn xác về băng thông và tốc độ ký hiệu/bit. Loại <strong>B</strong> vì đánh tráo giữa $E_b$ ($\\approx 4.6\\;\\mathrm{dB}$) và $E_s$ ($\\approx 5.9\\;\\mathrm{dB}$); loại <strong>C</strong> vì nhầm đường tròn đều là tối ưu — thực tế dồn 16 điểm lên 1 vòng tròn làm $d_{\\min}$ rất chật so với lưới 16-QAM 2D!'
    },

    // ================= CHƯƠNG 12 (5 Qs: 3 single, 2 multi) =================
    {
      id: 'mcq-exai-12-1', chapter: 12, sectionId: '12.1', sources: ['Tự luyện nâng cao (Mới)'], type: 'single',
      prompt: 'Trong Lab 12.1 (MATLAB), khi kiểm chứng phân phối chuẩn bằng histogram <code>[f, x] = hist(X, 100);</code>, vì sao ta phải vẽ <code>bar(x, f / trapz(x, f))</code> thay vì <code>bar(x, f / length(X))</code> khi chồng lên đường PDF lý thuyết?',
      options: [
        'Vì <code>length(X)</code> chỉ dùng cho số phức, còn hàm <code>trapz</code> hỗ trợ cả dữ liệu thực.',
        'Vì <code>f / length(X)</code> làm mất dấu âm của các mẫu Gaussian ở nửa trái trục hoành.',
        'Vì <code>hist</code> luôn trả về tần suất đã chuẩn hóa sẵn theo đơn vị dB nên cần lấy tích phân.',
        'Vì <code>f / length(X)</code> cho tổng xác suất rời rạc bằng $1$ (lệch độ rộng cột $\\Delta x$), còn chia <code>trapz(x, f)</code> mới chuẩn hóa <em>diện tích</em> bằng $1$.'
      ],
      correct: 3,
      explanation: 'PDF phải thỏa mãn $\\int f_X(x)\\,dx = 1$, nên cần chia cho diện tích dưới histogram <code>trapz(x, f)</code> (gần bằng $L\\cdot\\Delta x$) chứ không chỉ chia cho số mẫu $L$.',
      basis: 'Theo Mục 12.1, hàm mật độ xác suất (PDF) có đơn vị là $\\text{1/đơn vị }x$ và thỏa mãn $\\int_{-\\infty}^{\\infty} g(x)\\,dx = 1$.',
      method: 'Kiểm tra bằng thứ nguyên/đơn vị: tổng $\\sum f_i = L$, nên $f_i / L \\approx g(x_i)\\cdot \\Delta x$ (PMF bị lệch đi thừa số độ rộng cột $\\Delta x$). Khi chia cho <code>trapz(x, f)</code> $\\approx L\\cdot\\Delta x$, giá trị xấp xỉ đúng $g(x_i)$.',
      why: '<strong>Chọn D:</strong> giải thích chính xác bản chất toán học của việc chuẩn hóa histogram sang PDF. Loại <strong>A, B, C</strong> vì đều mô tả sai chức năng của các hàm MATLAB cơ bản <code>length</code>, <code>hist</code> và <code>trapz</code>.'
    },
    {
      id: 'mcq-exai-12-2', chapter: 12, sectionId: '12.2', sources: ['Tự luyện nâng cao (Mới)'], type: 'single',
      prompt: 'Trong Lab 12.2 mô phỏng bộ thu tương quan dạng sóng liên tục với bước lưới thời gian $\\Delta t$ (tính tọa độ thu bằng <code>y = trapz(t0, r .* c)</code>, với $c(t)$ đã chuẩn hóa năng lượng đơn vị). Để phương sai nhiễu sau tích phân đúng bằng $N_0/2$, độ lệch chuẩn <code>sigma</code> nhân với <code>randn(size(t0))</code> phải đặt là:',
      options: [
        '<code>sigma = sqrt(N0 / 2)</code>',
        '<code>sigma = sqrt(N0 * dt / 2)</code>',
        '<code>sigma = sqrt(N0 / (2 * dt))</code>',
        '<code>sigma = sqrt(N0 / dt)</code>'
      ],
      correct: 2,
      explanation: 'Phương sai sau tổng $\\sum w_i c_i \\Delta t$ bằng $\\sigma^2 (\\Delta t)^2 \\sum c_i^2 \\approx \\sigma^2 \\Delta t \\cdot E_c$. Để bằng $N_0/2$ (với $E_c=1$) thì $\\sigma^2 = \\frac{N_0}{2\\Delta t}$.',
      basis: 'Theo Mục 12.2, khi rời rạc hóa tích phân tương quan liên tục với bước $\\Delta t$, mật độ phổ nhiễu trắng $\\frac{N_0}{2}$ tương ứng phương sai mỗi mẫu rời rạc là $\\frac{N_0}{2}\\cdot f_s = \\frac{N_0}{2\\Delta t}$.',
      method: 'Chứng minh nhanh: $n_1 \\approx \\Delta t \\sum_k w_k c_k$ với $w_k \\stackrel{\\text{i.i.d.}}{\\sim} \\mathcal{N}(0, \\sigma^2)$. Do đó $\\mathrm{Var}(n_1) \\approx \\sigma^2 (\\Delta t)^2 \\sum_k c_k^2 = \\sigma^2 \\Delta t \\underbrace{(\\Delta t \\sum_k c_k^2)}_{\\approx\\,1} = \\sigma^2 \\Delta t$. Cân bằng với $N_0/2$ cho $\\sigma = \\sqrt{\\frac{N_0}{2\\Delta t}}$.',
      why: '<strong>Chọn C:</strong> bảo toàn chính xác $\\mathrm{Var}(n_1) = N_0/2$ bất kể chọn bước $\\Delta t$ mịn đến đâu. Loại <strong>A</strong> (chỉ đúng khi làm việc ở mô hình vector rời rạc không qua tích phân <code>trapz</code>); loại <strong>B</strong> (nhân nhầm $\\Delta t$ lên tử khiến $\\Delta t$ càng nhỏ nhiễu càng mất hết!); loại <strong>D</strong> (quên thừa số $2$ ở mẫu số, làm phương sai nhiễu gấp đôi).'
    },
    {
      id: 'mcq-exai-12-3', chapter: 12, sectionId: '12.3', sources: ['Tự luyện nâng cao (Mới)'], type: 'single',
      prompt: 'Khi mô phỏng đường cong BER của <strong>QPSK</strong> theo trục hoành $E_b/N_0\\;[\\mathrm{dB}]$ trong Lab 12.3, một sinh viên quên chia năng lượng ký hiệu $E_s$ cho $k = 2$ mà lại viết nhầm <code>N0 = Es / EbN0(k)</code> thay vì <code>N0 = (Es/2) / EbN0(k)</code>. Đường cong BER mô phỏng sẽ bị lệch như thế nào so với đường lý thuyết?',
      options: [
        'Bị dịch sang phải đúng $3\\;\\mathrm{dB}$ (BER thực tế tệ hơn đường lý thuyết).',
        'Bị dịch sang trái đúng $3\\;\\mathrm{dB}$ (BER thực tế tốt hơn đường lý thuyết).',
        'Trùng khít đường lý thuyết vì tỷ số SNR không phụ thuộc cách đặt $E_s$.',
        'Bị dịch sang phải đúng $6\\;\\mathrm{dB}$ do QPSK có $m = 4$ pha.'
      ],
      correct: 0,
      explanation: 'Vì $E_s = 2E_b$, đặt <code>N0 = Es / EbN0_target</code> làm $N_0$ lớn gấp $2$ lần đúng, khiến $E_b/N_0$ thực tế nhỏ hơn mục tiêu $3\\;\\mathrm{dB}$ $\\implies$ BER cao hơn $\\implies$ đường cong bị đẩy sang phải $3\\;\\mathrm{dB}$.',
      basis: 'Theo Mục 12.3, mọi hệ $m$-PSK/$m$-QAM có $E_b = E_s / \\log_2 m$ nên cần tính $N_0 = \\frac{E_b}{(E_b/N_0)_{\\mathrm{linear}}}$.',
      method: 'Thay số cụ thể: giả sử mục tiêu là $E_b/N_0 = 6\\;\\mathrm{dB}$ ($\\approx 4$) và $E_s = 2$ ($E_b = 1$). Giá trị đúng là $N_0 = 1/4 = 0.25$. Sinh viên tính nhầm $N_0 = 2/4 = 0.5$ (nhiễu gấp đôi!), nên hệ thống thực tế chỉ chạy ở $E_b/N_0 = 1/0.5 = 2 = 3\\;\\mathrm{dB}$ — cần vẽ ở cột $6\\;\\mathrm{dB}$ giá trị BER của mốc $3\\;\\mathrm{dB}$ (dịch sang phải $3\\;\\mathrm{dB}$!).',
      why: '<strong>Chọn A:</strong> đúng cả chiều dịch (phải) lẫn độ lệch ($3\\;\\mathrm{dB}$). Loại <strong>B</strong> vì nhầm hướng dịch trái/phải; loại <strong>C</strong> vì nhiễu đã bị bơm gấp đôi; loại <strong>D</strong> vì nhầm $k = \\log_2 4 = 2$ thành $m = 4$ ($10\\log_{10}(4) \\approx 6\\;\\mathrm{dB}$).'
    },
    {
      id: 'mcq-exai-12-4', chapter: 12, sectionId: '12.4', sources: ['Tự luyện nâng cao (Mới)'], type: 'multi',
      prompt: 'Khi lập trình MATLAB vẽ <strong>Biểu đồ mắt QPSK</strong> dùng bộ lọc tạo xung Raised Cosine (Lab 12.4), chọn tất cả các thao tác <strong>đúng và cần thiết</strong>:',
      options: [
        'Khử các điểm kỳ dị <code>0/0</code> trực tiếp bằng <code>abs(t) &lt; 1e-10 → 1</code> và <code>abs(1 - (2*alpha*t).^2) &lt; 1e-10 → 0</code>.',
        'Chèn <code>fs - 1</code> số $0$ giữa hai ký hiệu liên tiếp (upsampling) trước khi cho qua <code>conv(amU, gt, "same")</code>.',
        'Thay giá trị kỳ dị của thừa số cosine tại <code>1 - (2*alpha*t).^2 = 0</code> bằng <code>pi / 4</code> (theo quy tắc L\'Hôpital).',
        'Cắt bỏ phần quá độ hoặc dùng tùy chọn <code>"same"</code> trước khi <code>reshape</code> theo bội nguyên của cửa sổ <code>2 * fs</code>.'
      ],
      correct: [1, 2, 3],
      explanation: 'Các bước upsampling <code>fs-1</code> số 0, thay điểm kỳ dị thứ hai bằng <code>pi/4</code> (chứ không phải <code>0</code>!), và xử lý quá độ trước <code>reshape</code> là 3 kỹ thuật bắt buộc của Lab 12.4.',
      basis: 'Theo Mục 12.4 (mã MATLAB vẽ biểu đồ mắt QPSK với xung Raised Cosine $\\alpha = 0.5$ và $\\alpha = 1$).',
      method: 'Kiểm tra từng dòng code MATLAB: tại $2\\alpha t = \\pm 1$, gán nhầm <code>0</code> thay vì <code>pi/4</code> sẽ tạo hố nhọn sai lệch trên xung RC (và gây <code>NaN</code> nếu chia rồi mới gán không cẩn thận); chèn <code>fs - 1</code> số 0 tạo tốc độ lấy mẫu <code>fs</code> mẫu/$T$.',
      why: '<strong>Chọn B, C, D:</strong> khớp đúng từng bước thuật toán và tránh mọi lỗi <code>NaN</code> / lệch pha khi xếp chồng mắt. Loại <strong>A</strong> vì gán sai giới hạn tại $2\\alpha |t| = 1$ thành <code>0</code> (đúng phải là <code>pi/4</code>).'
    },
    {
      id: 'mcq-exai-12-5', chapter: 12, sectionId: '12.1', sources: ['Tự luyện nâng cao (Mới)'], type: 'multi',
      prompt: 'Chọn tất cả các phát biểu đúng khi ước lượng <strong>hàm tự tương quan</strong> và <strong>PSD của nhiễu trắng Gauss</strong> $X \\sim \\mathcal{N}(0, \\sigma^2)$ bằng MATLAB (Lab 12.1):',
      options: [
        'Hàm <code>Rxx = (1/L) * conv(flipud(X), X)</code> cho đỉnh nhọn tại độ trễ $0$ có giá trị xấp xỉ $\\sigma^2$.',
        'Lấy bình phương <code>|fft(X)|.^2</code> trên một hiện thực duy nhất mà không chuẩn hóa theo <code>Nfft</code> vẫn cho PSD phẳng đúng bằng $\\sigma^2$.',
        'Nhân <code>(1/sqrt(Nfft))</code> trước <code>fft</code> rồi lấy trung bình <code>mean(Z .* conj(Z), 1)</code> trên $M$ hiện thực giúp bảo toàn công suất và làm mượt ước lượng PSD.',
        'Dùng <code>fftshift</code> chỉ có tác dụng đổi đơn vị từ Hz sang rad/s khi vẽ trục tần số.'
      ],
      correct: [0, 2],
      explanation: 'Tự tương quan tính gọn bằng <code>conv(flipud(X), X)/L</code> có đỉnh $\\sigma^2$ tại lag 0; chuẩn hóa <code>1/sqrt(Nfft)</code> bảo toàn Parseval rời rạc và lấy trung bình $M$ hiện thực làm giảm phương sai periodogram.',
      basis: 'Theo Định lý Wiener–Khinchin và thuật toán ước lượng periodogram trung bình Bartlett trong Lab 12.1 (Mục 12.1).',
      method: 'Đối chiếu tính chất DFT: Parseval rời rạc cho $\\sum |X[n]|^2 = \\frac{1}{N}\\sum |\\mathrm{FFT}(X)|^2$, nên phải nhân $1/\\sqrt{N}$ trước <code>fft</code> (hoặc chia $N$ sau bình phương) mới ra đúng mức $\\sigma^2$; <code>fftshift</code> chỉ dời phổ từ $[0, f_s)$ sang $[-f_s/2, f_s/2)$.',
      why: '<strong>Chọn A, C:</strong> nêu chuẩn xác công thức và ý nghĩa thống kê. Loại <strong>B</strong> (thiếu chia <code>Nfft</code> khiến giá trị PSD bị phóng đại lên <code>Nfft</code> lần, và 1 hiện thực duy nhất có phương sai rất lớn — hình răng cưa!); loại <strong>D</strong> (sai chức năng của <code>fftshift</code>).'
    }
  ]);
})();
