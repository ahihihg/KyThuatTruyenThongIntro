/* =========================================================
   Verified MCQs: Quiz 2025.1 Ch 7-11 + Ôn tập (3p)
   ========================================================= */
(function () {
  window.KTTT_DATA.registerMcqs([
    // ================= QUIZ 2025.1 — CHƯƠNG 7 =================
    {
      id: 'mcq-q25-7-1', chapter: 7, sectionId: '7.1', sources: ['Quiz 2025.1'], type: 'single',
      prompt: 'Hệ thống 4 ký hiệu $\\mathcal{M}=\\{s_1,s_2,s_3,s_4\\}$ truyền $u_T=(00011011)$ và thu được $u_R=(01011110)$. Xác suất lỗi ký hiệu là:',
      options: ['$\\frac{3}{4}$', '$\\frac{3}{8}$', '$\\frac{1}{4}$', '$\\frac{5}{8}$'],
      correct: 0,
      explanation: '$k=2$ bit/ký hiệu $\\implies 4$ ký hiệu: $(00)\\to(01)$ sai, $(01)\\to(01)$ đúng, $(10)\\to(11)$ sai, $(11)\\to(10)$ sai. Vậy $3/4$ ký hiệu bị lỗi.'
    },
    {
      id: 'mcq-q25-7-2', chapter: 7, sectionId: '7.4', sources: ['Quiz 2025.1'], type: 'multi',
      prompt: 'Cho $P_b(e)|_{\\text{trực\\ giao}} = \\frac{1}{2}\\mathrm{erfc}\\!\\left(\\sqrt{\\frac{E_b}{2N_0}}\\right)$ và $P_b(e)|_{\\text{đối\\ cực}} = \\frac{1}{2}\\mathrm{erfc}\\!\\left(\\sqrt{\\frac{E_b}{N_0}}\\right)$. Phát biểu nào ĐÚNG?',
      options: [
        'Cố định BER, hệ trực giao yêu cầu $E_b/N_0$ gấp 2 lần hệ đối cực.',
        'Cố định $E_b/N_0$, hệ đối cực có BER lớn hơn hệ trực giao.',
        'Cố định $E_b/N_0$, hệ đối cực có BER thấp hơn hệ trực giao.',
        'Cố định BER, hệ trực giao yêu cầu $E_b/N_0$ bằng một nửa hệ đối cực.'
      ],
      correct: [0, 2],
      explanation: 'Vì $\\mathrm{erfc}$ nghịch biến, hệ đối cực đạt cùng BER với $E_b/N_0$ bằng một nửa (tiết kiệm 3 dB), hoặc tại cùng $E_b/N_0$ cho BER thấp hơn.'
    },
    {
      id: 'mcq-q25-7-3', chapter: 7, sectionId: '7.3', sources: ['Quiz 2025.1'], type: 'single',
      prompt: 'Công thức định nghĩa hàm $\\mathrm{erfc}(x)$ là:',
      options: [
        '$\\frac{1}{\\sqrt{2\\pi\\sigma^2}}e^{-\\frac{(x-\\mu)^2}{2\\sigma^2}}$',
        '$\\frac{2}{\\sqrt{\\pi}}\\int_x^{\\infty} e^{-z^2}\\,dz$',
        '$\\frac{1}{\\sqrt{\\pi}}\\int_{-x}^{\\infty} e^{-z^2}\\,dz$',
        '$\\frac{1}{\\sqrt{\\pi\\sigma^2}}e^{-\\frac{(x-\\mu)^2}{2\\sigma^2}}$'
      ],
      correct: 1,
      explanation: 'Định nghĩa chuẩn của hàm bù sai số $\\mathrm{erfc}(x) = \\frac{2}{\\sqrt{\\pi}}\\int_x^{\\infty} e^{-z^2}\\,dz$.'
    },
    {
      id: 'mcq-q25-7-4', chapter: 7, sectionId: '7.2', sources: ['Quiz 2025.1'], type: 'multi',
      prompt: 'Công thức tính xác suất lỗi ký hiệu $P_s(e)$ khi các ký hiệu $s_i$ đồng xác suất là:',
      options: [
        '$P_s(e) = \\sum_{i=1}^m P_s(e\\mid s_T=s_i)P(s_T=s_i)$',
        '$P_s(e) = \\frac{1}{m}\\sum_{i=1}^m P_s(e\\mid s_T=s_i)$',
        '$P_s(e) = P(s_R\\neq s_T\\mid s_T=s_i)$',
        '$P_s(e) = \\sum_{j\\neq i} P(\\boldsymbol{\\rho}\\in V(s_j)\\mid s_T=s_i)$'
      ],
      correct: [0, 1],
      explanation: 'Công thức xác suất toàn phần (A) rút gọn thành trung bình cộng (B) khi $P(s_T=s_i)=1/m$; C và D chỉ là xác suất có điều kiện riêng một ký hiệu.'
    },
    {
      id: 'mcq-q25-7-5', chapter: 7, sectionId: '7.3', sources: ['Quiz 2025.1'], type: 'multi',
      prompt: 'Hệ thống có chòm sao $\\mathcal{M}=\\{5P_T(t),\\ -5P_T(t)\\}$ và nhiễu Gauss $n\\sim\\mathcal{N}(0, N_0)$. Phát biểu nào ĐÚNG?',
      options: [
        '$P_b(e) = \\frac{1}{2}\\mathrm{erfc}\\!\\left(\\sqrt{\\frac{25T}{2N_0}}\\right)$',
        '$P_s(e) = \\frac{1}{2}\\mathrm{erfc}\\!\\left(\\sqrt{\\frac{25T}{2N_0}}\\right)$',
        '$P_b(e) = \\frac{1}{2}\\mathrm{erfc}\\!\\left(\\sqrt{\\frac{25}{2N_0}}\\right)$',
        '$P_s(e) = \\frac{1}{2}\\mathrm{erfc}\\!\\left(\\sqrt{\\frac{25}{2N_0}}\\right)$'
      ],
      correct: [0, 1],
      explanation: 'Vector $\\pm 5\\sqrt{T}$, ngưỡng $0$, phương sai $\\sigma^2=N_0 \\implies P_b=P_s=\\frac{1}{2}\\mathrm{erfc}\\!\\left(\\frac{5\\sqrt{T}}{\\sqrt{2N_0}}\\right)=\\frac{1}{2}\\mathrm{erfc}\\!\\left(\\sqrt{\\frac{25T}{2N_0}}\\right)$.'
    },
    {
      id: 'mcq-q25-7-6', chapter: 7, sectionId: '7.3', sources: ['Quiz 2025.1'], type: 'single',
      prompt: 'Cho biến ngẫu nhiên $X\\sim\\mathcal{N}(\\mu, \\sigma^2)$. Phát biểu nào đúng về hàm mật độ xác suất (PDF) của $X$?',
      options: [
        '$f_X(x)=\\frac{1}{\\sigma\\sqrt{2\\pi}}\\exp\\!\\left(-\\frac{(x-\\mu)^2}{2\\sigma^2}\\right)$',
        'Đạt cực đại tại $x=\\mu+\\sigma$',
        'Là đa thức bậc hai',
        'Không phụ thuộc $\\sigma$'
      ],
      correct: 0,
      explanation: 'Công thức chuẩn của hàm mật độ xác suất phân phối chuẩn.'
    },
    {
      id: 'mcq-q25-7-7', chapter: 7, sectionId: '7.3', sources: ['Quiz 2025.1'], type: 'single',
      prompt: 'Với $X\\sim\\mathcal{N}(\\mu, \\sigma^2)$, xác suất $\\Pr(X > x)$ biểu diễn theo $\\mathrm{erfc}(\\cdot)$ là:',
      options: [
        '$\\mathrm{erfc}\\!\\left(\\frac{x-\\mu}{\\sigma\\sqrt{2}}\\right)$',
        '$1 - \\frac{1}{2}\\mathrm{erfc}\\!\\left(\\frac{x-\\mu}{\\sigma\\sqrt{2}}\\right)$',
        '$1 - \\mathrm{erfc}\\!\\left(\\frac{x-\\mu}{\\sigma\\sqrt{2}}\\right)$',
        '$\\frac{1}{2}\\mathrm{erfc}\\!\\left(\\frac{x-\\mu}{\\sigma\\sqrt{2}}\\right)$'
      ],
      correct: 3,
      explanation: 'Đặt biến đổi $t = \\frac{u-\\mu}{\\sigma\\sqrt{2}}$ thu được $\\Pr(X>x) = \\frac{1}{2}\\mathrm{erfc}\\!\\left(\\frac{x-\\mu}{\\sigma\\sqrt{2}}\\right)$.'
    },
    {
      id: 'mcq-q25-7-8', chapter: 7, sectionId: '7.2', sources: ['Quiz 2025.1'], type: 'single',
      prompt: 'Chùm 4-PAM $\\overline{\\mathcal{M}}=\\{-3\\alpha, -\\alpha, +\\alpha, +3\\alpha\\}$ ($\\alpha>0$) trên kênh AWGN ($\\sigma^2=N_0/2$). Theo ML, $P_s(e)$ theo $\\alpha, N_0$ là:',
      options: [
        '$2\\mathrm{erfc}\\!\\left(\\frac{2\\alpha}{\\sqrt{N_0}}\\right)$',
        '$\\frac{3}{4}\\mathrm{erfc}\\!\\left(\\frac{2\\alpha}{\\sqrt{N_0}}\\right)$',
        '$\\frac{3}{4}\\mathrm{erfc}\\!\\left(\\frac{\\alpha}{\\sqrt{N_0}}\\right)$',
        '$3\\mathrm{erfc}\\!\\left(\\frac{2\\alpha}{\\sqrt{N_0}}\\right)$'
      ],
      correct: 2,
      explanation: 'Với $m=4$: $P_s(e) = \\frac{2(m-1)}{m}\\cdot\\frac{1}{2}\\mathrm{erfc}\\!\\left(\\frac{\\alpha}{\\sqrt{N_0}}\\right) = \\frac{3}{4}\\mathrm{erfc}\\!\\left(\\frac{\\alpha}{\\sqrt{N_0}}\\right)$.'
    },
    {
      id: 'mcq-q25-7-9', chapter: 7, sectionId: '7.2', sources: ['Quiz 2025.1'], type: 'single',
      prompt: 'Chùm 16-PAM $\\overline{\\mathcal{M}}=\\{(2k-1-16)\\alpha,\\; k=1\\dots 16\\}$ trên AWGN ($\\sigma^2=N_0/2$). Theo ML, $P_s(e)$ theo $E_b/N_0$ là:',
      options: [
        '$\\frac{15}{8}\\mathrm{erfc}\\!\\left(\\sqrt{\\frac{2E_b}{5N_0}}\\right)$',
        '$\\frac{15}{16}\\mathrm{erfc}\\!\\left(\\sqrt{\\frac{4E_b}{85N_0}}\\right)$',
        '$\\frac{15}{16}\\mathrm{erfc}\\!\\left(\\sqrt{\\frac{E_b}{85N_0}}\\right)$',
        '$\\frac{15}{8}\\mathrm{erfc}\\!\\left(\\sqrt{\\frac{4E_b}{5N_0}}\\right)$'
      ],
      correct: 1,
      explanation: '$E_s = \\frac{16^2-1}{3}\\alpha^2 = 85\\alpha^2$, $k=4 \\implies E_b = \\frac{85}{4}\\alpha^2 \\implies \\frac{\\alpha}{\\sqrt{N_0}} = \\sqrt{\\frac{4E_b}{85N_0}}$, hệ số $\\frac{16-1}{16}=\\frac{15}{16}$.'
    },
    {
      id: 'mcq-q25-7-10', chapter: 7, sectionId: '7.2', sources: ['Quiz 2025.1'], type: 'single',
      prompt: 'Chùm 4-PSK $\\overline{\\mathcal{M}}=\\{(\\alpha,0),(0,\\alpha),(-\\alpha,0),(0,-\\alpha)\\}$ trên AWGN ($\\sigma^2=N_0/2$). Khi $E_b/N_0\\to\\infty$, $P_s(e)$ xấp xỉ:',
      options: [
        '$\\mathrm{erfc}\\!\\left(\\sqrt{\\frac{E_b}{N_0}}\\right)$',
        '$\\frac{3}{4}\\mathrm{erfc}\\!\\left(\\sqrt{\\frac{E_b}{N_0}}\\right)$',
        '$\\frac{3}{2}\\mathrm{erfc}\\!\\left(\\sqrt{\\frac{E_b}{N_0}}\\right)$',
        '$2\\mathrm{erfc}\\!\\left(\\sqrt{\\frac{E_b}{N_0}}\\right)$'
      ],
      correct: 0,
      explanation: '$E_s=\\alpha^2=2E_b$, $d_{\\min}=\\alpha\\sqrt{2}$, $A_{\\min}=2 \\implies P_s(e) \\approx 2\\cdot\\frac{1}{2}\\mathrm{erfc}\\!\\left(\\frac{\\alpha\\sqrt{2}}{2\\sqrt{N_0}}\\right)=\\mathrm{erfc}\\!\\left(\\sqrt{\\frac{E_b}{N_0}}\\right)$.'
    },

    // ================= QUIZ 2025.1 — CHƯƠNG 8 =================
    {
      id: 'mcq-q25-8-1', chapter: 8, sectionId: '8.4', sources: ['Quiz 2025.1'], type: 'single',
      prompt: 'Xét $s(t) = e^{-|t|}$. Biểu thức phổ biên độ $|S(f)|$ là:',
      options: ['$\\frac{1}{\\pi(1+4\\pi^2 f^2)}$', '$\\frac{2}{1+4\\pi^2 f^2}$', '$\\frac{1}{1+4\\pi^2 f^2}$', '$\\frac{2\\pi}{1+4\\pi^2 f^2}$'],
      correct: 1,
      explanation: '$\\mathcal{F}\\{e^{-a|t|}\\} = \\frac{2a}{a^2 + (2\\pi f)^2}$, thay $a=1$ cho $\\frac{2}{1+4\\pi^2 f^2}$.'
    },
    {
      id: 'mcq-q25-8-2', chapter: 8, sectionId: '8.5', sources: ['Quiz 2025.1'], type: 'single',
      prompt: 'Xét $s(t) = A\\cos(2\\pi f_0 t)e^{-j2\\pi f_1 t}$. Biến đổi Fourier $S(f)$ là:',
      options: [
        '$\\frac{A}{2}[\\delta(f+f_1-f_0)+\\delta(f+f_1+f_0)]$',
        '$A[\\delta(f-f_1-f_0)+\\delta(f-f_1+f_0)]$',
        '$\\frac{A}{2}[\\delta(f-f_1-f_0)+\\delta(f-f_1+f_0)]$',
        '$A[\\delta(f+f_1-f_0)+\\delta(f+f_1+f_0)]$'
      ],
      correct: 0,
      explanation: 'Nhân với $e^{-j2\\pi f_1 t}$ dịch phổ sang trái $f_1$, tức thay $f \\mapsto f+f_1$ trong $\\frac{A}{2}[\\delta(f-f_0)+\\delta(f+f_0)]$.',
      pdfErrataNote: 'Trong ảnh chụp Quiz 2025.1 (Ch 8 Q2), sinh viên chọn nhầm C (sai dấu dịch tần); đáp án đúng là A.'
    },
    {
      id: 'mcq-q25-8-3', chapter: 8, sectionId: '8.5', sources: ['Quiz 2025.1'], type: 'single',
      prompt: 'Xét $s(t) = A\\cos(2\\pi f_0 t)$ trên $0\\le t\\le T$. Mật độ phổ công suất $S_s(f)$ (xấp xỉ $f_0\\gg 1/T$) là:',
      options: [
        '$\\frac{A^2 T}{4}[\\mathrm{sinc}^2(T(f-f_0))+\\mathrm{sinc}^2(T(f+f_0))]$',
        '$\\frac{A^2 T}{2}[\\mathrm{sinc}^2(T(f-f_0))+\\mathrm{sinc}^2(T(f+f_0))]$',
        '$\\frac{A^2}{4T}[\\mathrm{sinc}^2(T(f-f_0))+\\mathrm{sinc}^2(T(f+f_0))]$',
        '$\\frac{A^2}{2T}[\\mathrm{sinc}^2(T(f-f_0))+\\mathrm{sinc}^2(T(f+f_0))]$'
      ],
      correct: 0,
      explanation: 'Tính $|S(f)|^2/T$ cho hệ số $\\frac{A^2 T}{4}$, tích phân trên toàn trục tần số thu được đúng công suất $A^2/2$.'
    },
    {
      id: 'mcq-q25-8-4', chapter: 8, sectionId: '8.4', sources: ['Quiz 2025.1'], type: 'multi',
      prompt: 'Phát biểu nào ĐÚNG về mật độ phổ công suất (PSD) của tín hiệu ngẫu nhiên dừng rộng?',
      options: [
        'Xác định bằng biến đổi Fourier của hàm tự tương quan.',
        'PSD của nhiễu trắng có giá trị như nhau ở mọi tần số.',
        'Dùng để tính tổng năng lượng hữu hạn của tín hiệu.',
        'Dùng để tính công suất trung bình bằng tích phân trên $( -\\infty, +\\infty )$.'
      ],
      correct: [0, 1, 3],
      explanation: 'A đúng (Wiener–Khinchin), B đúng, D đúng ($P_s = \\int G_s(f)df$); C sai vì tín hiệu công suất có năng lượng vô hạn.'
    },
    {
      id: 'mcq-q25-8-5', chapter: 8, sectionId: '8.3', sources: ['Quiz 2025.1'], type: 'multi',
      prompt: 'Cho 16-PAM $s_k = (2k-17)\\alpha$ ($k=1\\dots 16$). Những cách gán nhãn Gray nào hợp lệ (hai ký hiệu kề chỉ khác 1 bit)?',
      options: [
        'Thứ tự nhị phân tự nhiên: $0000, 0001, 0010, \\dots, 1111$',
        'Gray đảo bit: $0000, 1000, 1100, 0100, 0110, 1110, 1010, 0010, 0011, 1011, 1111, 0111, 0101, 1101, 1001, 0001$',
        '$0000, 0011, 0110, \\dots$',
        'Gray phản xạ chuẩn: $0000, 0001, 0011, 0010, 0110, 0111, 0101, 0100, 1100, 1101, 1111, 1110, 1010, 1011, 1001, 1000$'
      ],
      correct: [1, 3],
      explanation: 'Cả B và D đều tạo thành 16 từ mã phân biệt sao cho mọi cặp kề nhau có khoảng cách Hamming đúng bằng 1.'
    },
    {
      id: 'mcq-q25-8-6', chapter: 8, sectionId: '8.2', sources: ['Quiz 2025.1'], type: 'single',
      prompt: 'Chùm 8 điểm vuông $\\{(\\pm\\alpha,\\pm\\alpha), (\\pm\\alpha,0), (0,\\pm\\alpha)\\}$ trên AWGN ($\\sigma^2=N_0/2$). Khi $E_b/N_0\\to\\infty$, $P_s(e)$ xấp xỉ:',
      options: [
        '$\\frac{1}{2}\\mathrm{erfc}\\!\\left(\\sqrt{\\frac{E_b}{2N_0}}\\right)$',
        '$2\\mathrm{erfc}\\!\\left(\\sqrt{\\frac{E_b}{2N_0}}\\right)$',
        '$\\mathrm{erfc}\\!\\left(\\sqrt{\\frac{E_b}{2N_0}}\\right)$',
        '$\\mathrm{erfc}\\!\\left(\\sqrt{\\frac{E_b}{N_0}}\\right)$'
      ],
      correct: 2,
      explanation: 'Mỗi điểm có $2$ hàng xóm cách $d_{\\min}=\\alpha$ ($A_{\\min}=2$). $E_s=\\frac{4(2\\alpha^2)+4\\alpha^2}{8}=1.5\\alpha^2$, $k=3\\implies E_b=\\alpha^2/2$. Vậy $P_s(e)\\approx 2\\cdot\\frac{1}{2}\\mathrm{erfc}\\!\\left(\\frac{\\alpha}{2\\sqrt{N_0}}\\right)=\\mathrm{erfc}\\!\\left(\\sqrt{\\frac{E_b}{2N_0}}\\right)$.'
    },
    {
      id: 'mcq-q25-8-7', chapter: 8, sectionId: '8.1', sources: ['Quiz 2025.1'], type: 'single',
      prompt: 'So sánh BER trong AWGN giữa hệ nhị phân đối cực và nhị phân trực giao:',
      options: [
        'Trực giao tốt hơn ở mọi $E_b/N_0$.',
        'Đối cực tốt hơn, đạt độ lợi khoảng $3\\;\\mathrm{dB}$ về $E_b/N_0$.',
        'Hai hệ có hiệu năng BER như nhau.',
        'Trực giao cần công suất thu bằng một nửa đối cực.'
      ],
      correct: 1,
      explanation: 'Cùng BER, đối cực chỉ cần một nửa $E_b/N_0$ so với trực giao ($10\\log_{10} 2 \\approx 3\\;\\mathrm{dB}$).'
    },
    {
      id: 'mcq-q25-8-8', chapter: 8, sectionId: '8.4', sources: ['Quiz 2025.1'], type: 'single',
      prompt: 'Cho $s(t)=\\sum_{n=-\\infty}^{\\infty} a[n]p(t-nT)$ với $a[n]$ i.i.d., $\\mathbb{E}[a[n]]=0$, phương sai $\\sigma_a^2$. Công thức PSD $G_s(f)$ là:',
      options: ['$\\frac{\\sigma_a^2}{T}|P(f)|^2$', '$\\sigma_a^2 T|P(f)|^2$', '$\\frac{\\sigma_a^2}{T}P(f)$', '$\\sigma_a^2 T P(f)$'],
      correct: 0,
      explanation: 'Hệ quả Định lý 8.1 khi $\\mu_a = 0$ và các ký hiệu không tương quan.'
    },
    {
      id: 'mcq-q25-8-9', chapter: 8, sectionId: '8.3', sources: ['Quiz 2025.1'], type: 'single',
      prompt: 'Mục đích chính của gán nhãn Gray là gì?',
      options: [
        'Các ký hiệu lân cận chỉ khác nhau 1 bit, giảm tối đa BER khi giải mã nhầm sang hàng xóm gần nhất.',
        'Tăng khoảng cách Euclid $d_E$ giữa các điểm.',
        'Làm phẳng mật độ phổ công suất.',
        'Đơn giản hóa bộ lọc phối hợp.'
      ],
      correct: 0,
      explanation: 'Gán nhãn Gray đảm bảo $d_H=1$ cho mọi cặp điểm cách $d_{\\min}$, tối thiểu hóa BER tiệm cận.'
    },
    {
      id: 'mcq-q25-8-10', chapter: 8, sectionId: '8.3', sources: ['Quiz 2025.1'], type: 'multi',
      prompt: 'Chùm 4-QAM $s_1=(A,A), s_2=(-A,A), s_3=(-A,-A), s_4=(A,-A)$ với Gray $00, 01, 11, 10$. Kết luận nào ĐÚNG khi $E_b/N_0\\to\\infty$?',
      options: ['$d_{\\min} = 2A$', '$A_{\\min} = 2$', '$w_{\\min} = 2$', '$P_b(e) \\approx \\frac{1}{2}\\mathrm{erfc}\\!\\left(\\frac{A}{\\sqrt{N_0}}\\right)$'],
      correct: [0, 1, 2, 3],
      explanation: 'Cả 4 thông số đều chính xác: $d_{\\min}=2A$, $A_{\\min}=w_{\\min}=2$, $k=2 \\implies P_b \\approx \\frac{2}{2\\cdot 2}\\mathrm{erfc}\\!\\left(\\frac{2A}{2\\sqrt{N_0}}\\right)=\\frac{1}{2}\\mathrm{erfc}\\!\\left(\\frac{A}{\\sqrt{N_0}}\\right)$.'
    },
    {
      id: 'mcq-q25-8-11', chapter: 8, sectionId: '8.3', sources: ['Quiz 2025.1'], type: 'single',
      prompt: 'Từ chùm 4-QAM câu trên, nếu hoán đổi nhãn giữa $s_3$ và $s_4$ ($s_3\\leftrightarrow 10,\\ s_4\\leftrightarrow 11$) thì BER tiệm cận là:',
      options: [
        '$\\frac{3}{4}\\mathrm{erfc}\\!\\left(\\frac{A}{\\sqrt{N_0}}\\right)$',
        '$\\frac{1}{2}\\mathrm{erfc}\\!\\left(\\frac{A}{\\sqrt{N_0}}\\right)$',
        '$\\frac{5}{8}\\mathrm{erfc}\\!\\left(\\frac{A}{\\sqrt{N_0}}\\right)$',
        '$\\frac{7}{8}\\mathrm{erfc}\\!\\left(\\frac{A}{\\sqrt{N_0}}\\right)$'
      ],
      correct: 0,
      explanation: 'Mỗi điểm có 1 hàng xóm khác $1$ bit và 1 hàng xóm khác $2$ bit ($w_{\\min}=1+2=3$), suy ra $P_b \\approx \\frac{3}{4}\\mathrm{erfc}\\!\\left(\\frac{A}{\\sqrt{N_0}}\\right)$.'
    },

    // ================= QUIZ 2025.1 — CHƯƠNG 9 =================
    {
      id: 'mcq-q25-9-1', chapter: 9, sectionId: '9.1', sources: ['Quiz 2025.1'], type: 'single',
      prompt: 'Khái niệm ISI là viết tắt của:',
      options: ['Inter Signaling Interference', 'Inter Symbol Interference', 'Inter Signal Interference', 'Inter System Interference'],
      correct: 1,
      explanation: 'Inter-Symbol Interference — nhiễu liên ký hiệu.'
    },
    {
      id: 'mcq-q25-9-2', chapter: 9, sectionId: '9.1', sources: ['Quiz 2025.1'], type: 'single',
      prompt: 'Nguyên nhân xảy ra hiện tượng ISI là:',
      options: ['Lọc phù hợp kênh truyền', 'Tần số quá cao', 'Tốc độ truyền dữ liệu quá nhanh (so với băng thông kênh)', 'Biên độ quá lớn'],
      correct: 2,
      explanation: 'Truyền ký hiệu quá nhanh trên kênh/bộ lọc giới hạn băng thông làm các xung giãn rộng theo thời gian và chồng lấn lên nhau.'
    },
    {
      id: 'mcq-q25-9-3', chapter: 9, sectionId: '9.4', sources: ['Quiz 2025.1'], type: 'single',
      prompt: 'Đâu là hàm đáp ứng xung của bộ lọc Root Raised Cosine (RRC) với hệ số roll-off $\\alpha$?',
      options: [
        '$h(t)=\\frac{4\\alpha}{\\pi\\sqrt{T}}\\frac{\\cos((1+\\alpha)\\pi t/T) + \\frac{T}{4\\alpha t}\\sin((1-\\alpha)\\pi t/T)}{1 - (4\\alpha t/T)^2}$',
        '$h(t)=\\frac{\\sin(\\pi t/T)}{\\pi t/T}\\frac{\\cos(\\alpha\\pi t/T)}{1 - (2\\alpha t/T)^2}$',
        '$h(t)=\\frac{\\sin((1-\\alpha)\\pi t/T) + 2\\alpha (t/T)\\cos((1+\\alpha)\\pi t/T)}{\\pi (t/T)[1-(2\\alpha t/T)^2]}$',
        '$h(t)=\\frac{\\sin((1+\\alpha)\\pi t/T)}{\\pi t/T}$'
      ],
      correct: 0,
      explanation: 'A là biểu thức biến đổi tương đương của đáp ứng xung RRC (mẫu $1-(4\\alpha t/T)^2$); B là đáp ứng xung Raised Cosine (RC).'
    },
    {
      id: 'mcq-q25-9-4', chapter: 9, sectionId: '9.3', sources: ['Quiz 2025.1'], type: 'single',
      prompt: 'Tiêu chuẩn Nyquist trong miền thời gian là gì?',
      options: [
        'Phổ giới hạn băng tần hữu hạn.',
        'Đáp ứng xung bằng $0$ tại các thời điểm lấy mẫu của mọi ký hiệu khác ngoại trừ ký hiệu mong muốn.',
        '$T_s > 2f_{\\max}$.',
        'Biên độ đáp ứng xung luôn bằng phẳng.'
      ],
      correct: 1,
      explanation: '$x(t_0 + iT) = \\delta[i]$ (bằng $1$ tại $i=0$ và $0$ tại mọi $i\\neq 0$).'
    },
    {
      id: 'mcq-q25-9-5', chapter: 9, sectionId: '9.4', sources: ['Quiz 2025.1'], type: 'single',
      prompt: 'Đáp ứng xung của bộ lọc thông thấp lý tưởng tần số cắt $f_0$ trong miền thời gian là:',
      options: ['$e^{-j2\\pi f_0 t}$', '$\\frac{\\sin(\\pi t)}{\\pi t}$', '$h(t)=2f_0\\ (t=0);\\quad h(t)=\\frac{\\sin(2\\pi f_0 t)}{\\pi t}\\ (t\\neq 0)$', '$1\\ (t=0);\\ 0\\ (t\\neq 0)$'],
      correct: 2,
      explanation: '$\\mathcal{F}^{-1}\\{\\mathrm{rect}(f/(2f_0))\\} = 2f_0\\,\\mathrm{sinc}(2f_0 t)$.'
    },
    {
      id: 'mcq-q25-9-6', chapter: 9, sectionId: '9.4', sources: ['Quiz 2025.1'], type: 'multi',
      prompt: 'Tại sao bộ lọc thông thấp lý tưởng không thể thực hiện được trên thực tế?',
      options: [
        'Đáp ứng xung kéo dài vô hạn hai phía theo thời gian (không nhân quả).',
        'Là hệ thống nhân quả.',
        'Băng thông quá hẹp.',
        'Yêu cầu cắt tần số tuyệt đối với độ dốc vô hạn.'
      ],
      correct: [0, 3],
      explanation: 'Vừa không nhân quả (tồn tại với $t<0$) vừa có bờ dốc cắt thẳng đứng không thực thi được bằng phần cứng.'
    },
    {
      id: 'mcq-q25-9-7', chapter: 9, sectionId: '10.1', sources: ['Quiz 2025.1'], type: 'single',
      prompt: 'Tần số cắt ($-3\\;\\mathrm{dB}$) của bộ lọc thông thấp được định nghĩa là:',
      options: [
        'Tần số mà đáp ứng tần số bằng $0$.',
        'Tần số cao nhất đầu vào.',
        'Công suất đầu ra bằng $0$.',
        'Tần số mà biên độ đáp ứng tần số giảm còn $\\frac{1}{\\sqrt{2}}$ so với cực đại dải thông.'
      ],
      correct: 3,
      explanation: '$20\\log_{10}(1/\\sqrt{2}) \\approx -3\\;\\mathrm{dB}$ (công suất giảm còn một nửa).'
    },
    {
      id: 'mcq-q25-9-8', chapter: 9, sectionId: '9.4', sources: ['Quiz 2025.1'], type: 'single',
      prompt: 'Ứng dụng của bộ lọc Root Raised Cosine (RRC) là:',
      options: [
        'Loại bỏ hoàn toàn tần số cao.',
        'Giảm/triệt tiêu nhiễu liên ký tự (ISI) trong tín hiệu nhận được (khi dùng cặp RRC phát–thu).',
        'Tăng thành phần tần số thấp.',
        'Giảm tất cả nhiễu tần số.'
      ],
      correct: 1,
      explanation: 'Cặp bộ lọc RRC phát + thu tạo đáp ứng tổng Raised Cosine triệt tiêu ISI.'
    },
    {
      id: 'mcq-q25-9-9', chapter: 9, sectionId: '9.3', sources: ['Quiz 2025.1'], type: 'single',
      prompt: 'Cho $x(t)=p(t)*h(t)$ với $h(t)=p(T-t)$. Giá trị tần số cực đại tối thiểu $f_{\\max}(x)$ để tránh ISI là:',
      options: ['$1/(4T)$', '$1/(3T)$', '$< 1/(2T)$', '$1/(2T)$'],
      correct: 3,
      explanation: 'Theo tiêu chuẩn Nyquist, cần $f_{\\max} \\ge \\frac{1}{2T}$ (giá trị tối thiểu là $\\frac{1}{2T}$).'
    },
    {
      id: 'mcq-q25-9-10', chapter: 9, sectionId: '9.3', sources: ['Quiz 2025.1'], type: 'single',
      prompt: 'Điều kiện Zero-ISI theo tiêu chuẩn Nyquist trong miền tần số cho $X(f)$ là:',
      options: [
        'Tổng các phiên bản dịch chuyển của $X(f)$ theo các khoảng $\\frac{1}{T}$ bằng hằng số $T$.',
        'Hình chữ nhật rộng $\\frac{1}{T}$.',
        'Bằng $0$ với mọi $f>\\frac{1}{2T}$.',
        'Tổng các mẫu thời gian bằng $1$.'
      ],
      correct: 0,
      explanation: '$\\sum_{n=-\\infty}^{\\infty} X(f - n/T) = T$.'
    },
    {
      id: 'mcq-q25-9-11', chapter: 9, sectionId: '9.4', sources: ['Quiz 2025.1'], type: 'single',
      prompt: 'Bộ lọc Raised Cosine có tốc độ ký hiệu $R=1/T=2\\;\\mathrm{MHz}$, hệ số uốn $\\alpha=0.25$. Băng thông dải cơ sở tuyệt đối là:',
      options: ['$1\\;\\mathrm{MHz}$', '$1.25\\;\\mathrm{MHz}$', '$2\\;\\mathrm{MHz}$', '$2.25\\;\\mathrm{MHz}$'],
      correct: 1,
      explanation: '$B = \\frac{1+\\alpha}{2T} = \\frac{1+0.25}{2}\\times 2 = 1.25\\;\\mathrm{MHz}$.'
    },
    {
      id: 'mcq-q25-9-12', chapter: 9, sectionId: '9.4', sources: ['Quiz 2025.1'], type: 'single',
      prompt: 'Tại sao chia đều RRC cho cả phát và thu thay vì đặt toàn bộ RC ở phát hoặc thu?',
      options: [
        'Giảm tính toán ở bộ thu.',
        'Dễ khôi phục sóng mang.',
        'Vừa đảm bảo tổng thể thỏa mãn Nyquist (zero ISI), vừa thực hiện bộ lọc phối hợp tối ưu SNR tại bộ thu.',
        'Loại bỏ hoàn toàn nhiễu màu.'
      ],
      correct: 2,
      explanation: '$\\sqrt{X_{\\mathrm{RC}}(f)}\\cdot\\sqrt{X_{\\mathrm{RC}}(f)} = X_{\\mathrm{RC}}(f)$ vừa triệt tiêu ISI vừa khớp Matched Filter.'
    },
    {
      id: 'mcq-q25-9-13', chapter: 9, sectionId: '9.4', sources: ['Quiz 2025.1'], type: 'multi',
      prompt: 'Kết luận nào sau đây là ĐÚNG?',
      options: [
        'Bộ lọc cos nâng (Raised Cosine — lưu ý đề quiz ghi nhầm "(RRC)" sau chữ cos nâng) thỏa mãn tiêu chuẩn Nyquist với mọi $\\alpha\\in[0,1]$.',
        '$y(t)=s(t)*h(t)$ ($s(t)=P_T(t)$, $h$ là MF) thỏa mãn định lý Nyquist trong miền thời gian.',
        '$x(t)=Ae^{j(2\\pi f_0 t+\\theta)}$ có công suất bằng $A^2$.',
        '$x(t)=Ae^{j(2\\pi f_0 t+\\theta)}$ có năng lượng bằng $A^2$.'
      ],
      correct: [1, 2],
      explanation: 'B đúng (tam giác đỉnh tại $T$, bằng 0 tại $kT\\ (k\\neq 1)$) và C đúng ($P=A^2, E=\\infty$). Về A: chỉ Raised Cosine (RC) mới tự thỏa mãn Nyquist, còn 1 bộ RRC đơn lẻ thì KHÔNG!',
      pdfErrataNote: 'Quiz 2025.1 (Ch 9 Q13) đánh dấu chọn cả A dù trong ngoặc viết "(RRC)" — cẩn thận lỗi đánh máy này trong đề gốc!'
    },
    {
      id: 'mcq-q25-9-14', chapter: 9, sectionId: '9.4', sources: ['Quiz 2025.1'], type: 'single',
      prompt: 'Băng thông băng cơ sở của bộ lọc thông thấp lý tưởng cho tốc độ ký hiệu $1/T$ là:',
      options: ['$\\frac{1+\\alpha}{2T}$', '$\\frac{1+\\alpha}{T}$', '$\\frac{1}{T}$', '$\\frac{1}{2T}$'],
      correct: 3,
      explanation: 'Khi $\\alpha=0$ (LPF lý tưởng), $B = \\frac{1}{2T}$.'
    },

    // ================= QUIZ 2025.1 — CHƯƠNG 10 =================
    {
      id: 'mcq-q25-10-1', chapter: 10, sectionId: '10.1', sources: ['Quiz 2025.1'], type: 'single',
      prompt: 'Số chiều không gian tín hiệu của điều chế $m$-PAM là:',
      options: ['$1$', '$2$', '$3$', '$4$'],
      correct: 0,
      explanation: '$m$-PAM chỉ dùng một xung cơ sở nên $\\dim=1$.'
    },
    {
      id: 'mcq-q25-10-2', chapter: 10, sectionId: '10.2', sources: ['Quiz 2025.1'], type: 'single',
      prompt: 'Hiện tượng Time jitter là gì?',
      options: [
        'Thay đổi biên độ xung.',
        'Dao động ngẫu nhiên của thời điểm lấy mẫu hoặc vị trí chuyển mức xung so với lý tưởng.',
        'Méo pha tuyến tính.',
        'Suy giảm công suất tín hiệu.'
      ],
      correct: 1,
      explanation: 'Time jitter / clock jitter là sai lệch vị trí theo trục thời gian.'
    },
    {
      id: 'mcq-q25-10-3', chapter: 10, sectionId: '10.5', sources: ['Quiz 2025.1'], type: 'single',
      prompt: 'Điều chế tuyến tính (Linear modulation) là gì?',
      options: [
        'Tín hiệu phát là tổ hợp tuyến tính các xung dịch thời gian có biên độ/pha tỉ lệ tuyến tính với chuỗi ký hiệu.',
        'Tần số thay đổi theo bản tin.',
        'Biên độ luôn không đổi.',
        'Chỉ áp dụng cho tín hiệu tương tự.'
      ],
      correct: 0,
      explanation: 'Tín hiệu điều chế tuyến tính có dạng $s(t)=\\sum a[n]p(t-nT)$ (băng cơ sở) hoặc nhân thêm sóng mang $\\cos(2\\pi f_0 t)$.'
    },
    {
      id: 'mcq-q25-10-4', chapter: 10, sectionId: '10.5', sources: ['Quiz 2025.1'], type: 'multi',
      prompt: 'Phương pháp nào thuộc loại điều chế tuyến tính?',
      options: ['PAM', 'ASK', 'PSK', 'FSK'],
      correct: [0, 1, 2],
      explanation: 'PAM, ASK, PSK (và QAM) đều là điều chế tuyến tính; FSK là điều chế phi tuyến.'
    },
    {
      id: 'mcq-q25-10-5', chapter: 10, sectionId: '10.1', sources: ['Quiz 2025.1'], type: 'single',
      prompt: 'Điều chế băng tần cơ sở (Baseband modulation) là gì?',
      options: [
        'Dịch phổ lên dải tần cao.',
        'Chỉ thay đổi pha sóng mang.',
        'Truyền trực tiếp ở dải tần thấp quanh $0\\;\\mathrm{Hz}$, không dịch lên sóng mang cao tần ($f_0=0$).',
        'Chỉ dùng cho tín hiệu tương tự.'
      ],
      correct: 2,
      explanation: 'Điều chế băng cơ sở không nâng phổ lên sóng mang cao tần ($f_0=0$).'
    },
    {
      id: 'mcq-q25-10-6', chapter: 10, sectionId: '10.2', sources: ['Quiz 2025.1'], type: 'single',
      prompt: 'Đồ thị mắt (Eye diagram) cung cấp thông tin về:',
      options: ['Phương thức / bậc điều chế', 'Sự thay đổi thời gian (jitter)', 'Tỷ số tín hiệu trên nhiễu (SNR)', 'Tất cả các đáp án đều đúng'],
      correct: 3,
      explanation: 'Cả 3 thông tin đều quan sát được trực tiếp trên biểu đồ mắt.'
    },
    {
      id: 'mcq-q25-10-7', chapter: 10, sectionId: '10.2', sources: ['Quiz 2025.1'], type: 'single',
      prompt: 'Trong đồ thị mắt, mắt mở càng to có ý nghĩa gì?',
      options: [
        'Biên độ lớn hơn danh định.',
        'ISI nhỏ, vùng lấy mẫu rộng, khả năng chống nhiễu tốt.',
        'Lệch đồng bộ lấy mẫu lớn.',
        'Nhiễu pha chiếm ưu thế.'
      ],
      correct: 1,
      explanation: 'Độ mở mắt lớn đồng nghĩa biên độ dự trữ nhiễu cao và ISI thấp.'
    },
    {
      id: 'mcq-q25-10-8', chapter: 10, sectionId: '10.5', sources: ['Quiz 2025.1'], type: 'multi',
      prompt: 'Lý do $m$-ASK ít được sử dụng trong thực tế truyền tốc độ cao là:',
      options: [
        'Kém chống nhiễu biên độ và suy hao fading.',
        'Băng thông lớn hơn rất nhiều lần.',
        'Không thực hiện được trong truyền thông số.',
        'Hiệu quả sử dụng phổ thấp hơn $m$-PAM (băng cơ sở) và $m$-QAM (2D).'
      ],
      correct: [0, 3],
      explanation: '$m$-ASK chỉ truyền trên 1 chiều biên độ (dễ nhiễu và lãng phí 1 chiều Q trực giao) với băng thông gấp đôi $m$-PAM.'
    },
    {
      id: 'mcq-q25-10-9', chapter: 10, sectionId: '10.2', sources: ['Quiz 2025.1'], type: 'multi',
      prompt: 'Các đặc trưng cơ bản đọc được trên đồ thị mắt gồm:',
      options: [
        'Peak distortion (méo đỉnh biên độ lớn nhất).',
        'Noise margin (biên dự trữ nhiễu tại thời điểm lấy mẫu).',
        'Distortion of zero crossings (độ nhòe điểm cắt 0 / jitter).',
        'Độ mở mắt theo phương đứng và phương ngang.'
      ],
      correct: [0, 1, 2, 3],
      explanation: 'Cả 4 đều là các thông số kinh điển của đồ thị mắt.'
    },
    {
      id: 'mcq-q25-10-10', chapter: 10, sectionId: '10.4', sources: ['Quiz 2025.1'], type: 'single',
      prompt: 'Kênh băng cơ sở băng thông $B$, điều chế 4-PAM, RRC roll-off $\\alpha$. Tốc độ bit tối đa $R_b$ và hiệu suất phổ $\\eta$ là:',
      options: [
        '$R_b=\\frac{2B}{1+\\alpha},\\; \\eta=\\frac{2}{1+\\alpha}$',
        '$R_b=\\frac{4B}{1+\\alpha},\\; \\eta=\\frac{4}{1+\\alpha}$',
        '$R_b=2B(1+\\alpha),\\; \\eta=2(1+\\alpha)$',
        '$R_b=\\frac{B}{1+\\alpha},\\; \\eta=\\frac{1}{1+\\alpha}$'
      ],
      correct: 1,
      explanation: '4-PAM có $k=2$, băng cơ sở $B=\\frac{R_s(1+\\alpha)}{2}=\\frac{R_b(1+\\alpha)}{4} \\implies R_b=\\frac{4B}{1+\\alpha},\\ \\eta=\\frac{4}{1+\\alpha}$.'
    },
    {
      id: 'mcq-q25-10-11', chapter: 10, sectionId: '10.2', sources: ['Quiz 2025.1'], type: 'single',
      prompt: 'Độ mở theo phương đứng (vertical opening) của biểu đồ mắt phản ánh trực tiếp điều gì?',
      options: ['Timing jitter', 'Tốc độ chuyển mức', 'Khả năng chống nhiễu (liên quan SNR và dự trữ nhiễu)', 'Méo tại zero crossings'],
      correct: 2,
      explanation: 'Khoảng mở dọc tại thời điểm lấy mẫu chính là noise margin (biên dự trữ nhiễu).'
    },
    {
      id: 'mcq-q25-10-12', chapter: 10, sectionId: '10.4', sources: ['Quiz 2025.1'], type: 'single',
      prompt: 'Khi tăng số mức $m$ trong $m$-PAM trên cùng kênh băng cơ sở (giữ $E_b/N_0$ không đổi) thì:',
      options: [
        '$\\eta$ tăng, độ tin cậy tăng.',
        '$\\eta$ giảm, độ tin cậy tăng.',
        '$\\eta$ tăng, nhưng độ tin cậy giảm (BER tăng).',
        '$\\eta$ giảm, độ tin cậy không đổi.'
      ],
      correct: 2,
      explanation: '$\\eta = \\frac{2\\log_2 m}{1+\\alpha}$ tăng khi $m$ tăng, nhưng khoảng cách các mức sít lại làm BER tăng.'
    },
    {
      id: 'mcq-q25-10-13', chapter: 10, sectionId: '10.4', sources: ['Quiz 2025.1'], type: 'single',
      prompt: 'Hệ thống $m$-PAM dùng bộ lọc cos nâng (roll-off $\\alpha$, $k=\\log_2 m$). Công thức hiệu suất sử dụng phổ $\\eta$ là:',
      options: ['$2k$', '$\\frac{k}{1+\\alpha}$', '$\\frac{2k}{1+\\alpha}$', '$\\frac{k}{2(1+\\alpha)}$'],
      correct: 2,
      explanation: '$\\eta_{m\\text{-PAM}} = \\frac{R_b}{B} = \\frac{k/T}{(1+\\alpha)/(2T)} = \\frac{2k}{1+\\alpha}$.'
    },
    {
      id: 'mcq-q25-10-14', chapter: 10, sectionId: '4.3', sources: ['Quiz 2025.1'], type: 'multi',
      prompt: 'Trên $[0,4]$, cho $s_1=\\frac{1}{2}$ ($[0,2)$) và $-\\frac{1}{2}$ ($[2,4)$); $s_2=\\frac{1}{2}$ ($[0,4)$); $s_3=\\frac{1}{2}$ ($[0,1]\\cup[2,3]$) và $-\\frac{1}{2}$ ($[1,2]\\cup[3,4]$). Chọn phát biểu ĐÚNG:',
      options: ['$E_{s_1}=1$', '$s_1, s_2, s_3$ đôi một trực giao nhau', '$E_{s_3}=1$', '$E_{s_2}=1$'],
      correct: [0, 1, 2, 3],
      explanation: 'Mỗi tín hiệu có năng lượng $\\int_0^4 (\\pm 1/2)^2 dt = 1$ và tích vô hướng từng đôi đều bằng $0$.'
    },
    {
      id: 'mcq-q25-10-15', chapter: 10, sectionId: '10.4', sources: ['Quiz 2025.1'], type: 'multi',
      prompt: 'Cho 4-PAM $\\overline{\\mathcal{M}}=\\{-3\\alpha, -\\alpha, +\\alpha, +3\\alpha\\}$ trên AWGN ($N_0/2$). Những kết luận nào ĐÚNG?',
      options: [
        'Gán nhãn Gray hợp lệ: $00\\leftrightarrow -3\\alpha,\\ 01\\leftrightarrow -\\alpha,\\ 11\\leftrightarrow +\\alpha,\\ 10\\leftrightarrow +3\\alpha$.',
        '$P_s(e) = \\frac{3}{4}\\mathrm{erfc}\\!\\left(\\frac{\\alpha}{\\sqrt{N_0}}\\right)$.',
        '$P_b(e)$ với nhãn Gray $\\approx \\frac{3}{8}\\mathrm{erfc}\\!\\left(\\frac{\\alpha}{\\sqrt{N_0}}\\right)$.',
        'Gán nhãn Gray hợp lệ: $00\\leftrightarrow -3\\alpha,\\ 10\\leftrightarrow -\\alpha,\\ 11\\leftrightarrow +\\alpha,\\ 01\\leftrightarrow +3\\alpha$.'
      ],
      correct: [0, 1, 2, 3],
      explanation: 'Cả A và D đều là chuỗi Gray 2-bit hợp lệ; $P_s=\\frac{3}{4}\\mathrm{erfc}(\\alpha/\\sqrt{N_0})$ và $P_b\\approx P_s/2$.'
    },

    // ================= QUIZ 2025.1 — CHƯƠNG 11 =================
    {
      id: 'mcq-q25-11-1', chapter: 11, sectionId: '11.4', sources: ['Quiz 2025.1'], type: 'multi',
      prompt: 'Chùm tín hiệu nào sau đây có thể được tạo ra từ điều chế $m$-PSK?',
      options: [
        '$\\{s_k = A e^{j(\\pi/7 + 2\\pi k/8)},\\; k=0\\dots 7\\}$',
        '$\\{s_k = A e^{j(\\pi/5 + 2\\pi k/16)},\\; k=0\\dots 15\\}$',
        '$\\{s_k = A_k e^{j(\\pi/6)},\\; k=0\\dots 7\\}$',
        '$\\{s_{k_1,k_2} = (2k_1-1) + j(2k_2-1),\\; k_1,k_2\\in\\{0,1\\}\\}$'
      ],
      correct: [0, 1, 3],
      explanation: 'A là 8-PSK, B là 16-PSK, và D tạo ra $4$ điểm $\\pm 1 \\pm j = \\sqrt{2}e^{j(\\pi/4 + k\\pi/2)}$ chính là 4-PSK (QPSK)! C đổi biên độ cùng pha nên là ASK/PAM.',
      pdfErrataNote: 'Trong Quiz 2025.1 (Ch 11 Q1), sinh viên chỉ chọn A, B mà bỏ sót D (QPSK).'
    },
    {
      id: 'mcq-q25-11-2', chapter: 11, sectionId: '11.1', sources: ['Quiz 2025.1'], type: 'single',
      prompt: 'BPSK (2-PSK) điều chế bao nhiêu bit trên mỗi ký hiệu?',
      options: ['$2$', '$1$', '$8$', '$4$'],
      correct: 1,
      explanation: '$\\log_2 2 = 1\\;\\mathrm{bit/ký\\ hiệu}$.'
    },
    {
      id: 'mcq-q25-11-3', chapter: 11, sectionId: '1.4', sources: ['Quiz 2025.1'], type: 'single',
      prompt: 'Các phương pháp điều chế dùng để làm gì (lựa chọn tiêu chuẩn trong đề quiz)?',
      options: [
        'Truyền tải các tín hiệu khác nhau một cách riêng biệt',
        'Đảm bảo rằng thông tin có thể được truyền đi trên một khoảng cách dài',
        'Cho phép sử dụng ăng-ten khả thi',
        'Giảm băng thông'
      ],
      correct: 1,
      explanation: 'Điều chế không làm giảm băng thông (D sai). Về vật lý cả A, B, C đều đúng; trong quiz C11 dùng B (còn một số đề CK dùng C "Cho phép sử dụng ăng-ten khả thi").'
    },
    {
      id: 'mcq-q25-11-4', chapter: 11, sectionId: '11.1', sources: ['Quiz 2025.1'], type: 'single',
      prompt: '$m$-PSK thuộc loại điều chế nào?',
      options: ['Điều chế thông cao', 'Điều chế thông dải', 'Điều chế thông thấp', 'Điều chế chặn dải'],
      correct: 1,
      explanation: '$m$-PSK dịch phổ lên quanh tần số sóng mang $\\pm f_0$ nên là điều chế thông dải (bandpass/passband).'
    },
    {
      id: 'mcq-q25-11-5', chapter: 11, sectionId: '4.3', sources: ['Quiz 2025.1'], type: 'single',
      prompt: 'Phát biểu chính xác về cơ sở của không gian tín hiệu trong Kỹ thuật truyền thông:',
      options: [
        'Có thể xác định bởi một tập con thực sự của các tín hiệu cơ sở.',
        'Có tính chất trực giao và không gian tín hiệu là tập tổ hợp tuyến tính của tất cả các tín hiệu cơ sở.',
        'Có thể không trực giao nhưng bắt buộc có năng lượng đơn vị.',
        'Không có đáp án chính xác.'
      ],
      correct: 1,
      explanation: 'Các hàm cơ sở trực chuẩn vừa trực giao vừa sinh toàn bộ không gian qua tổ hợp tuyến tính.'
    },
    {
      id: 'mcq-q25-11-6', chapter: 11, sectionId: '4.3', sources: ['Quiz 2025.1'], type: 'multi',
      prompt: 'Phát biểu nào chính xác về cơ sở trực chuẩn của không gian vector hữu hạn chiều?',
      options: [
        'Cùng một tập độc lập tuyến tính, nếu viết theo thứ tự khác thì có thể tạo ra cơ sở trực chuẩn khác.',
        'Cùng một tập độc lập tuyến tính, viết theo thứ tự khác vẫn luôn tạo ra đúng một cơ sở trực chuẩn.',
        'Với bất kỳ cơ sở nào, tồn tại tích vô hướng làm cơ sở đó trở thành trực chuẩn.',
        'Với bất kỳ cơ sở nào, tồn tại phép biến đổi tuyến tính biến nó thành cơ sở trực chuẩn.'
      ],
      correct: [0, 2, 3],
      explanation: 'Thuật toán Gram–Schmidt phụ thuộc vào thứ tự chọn vector đầu vào nên A đúng, B sai. C và D đều đúng theo đại số tuyến tính.',
      pdfErrataNote: 'Trong Quiz 2025.1 (Ch 11 Q6), sinh viên chọn nhầm B thay vì A.'
    },
    {
      id: 'mcq-q25-11-7', chapter: 11, sectionId: '11.4', sources: ['Quiz 2025.1'], type: 'single',
      prompt: 'Trong điều chế $m$-PSK (giữ năng lượng hữu hạn), khi $m$ tăng thì xác suất lỗi sẽ:',
      options: ['Tăng', 'Giảm', 'Không đổi', 'Không xác định'],
      correct: 0,
      explanation: 'Khoảng cách góc $2\\pi/m$ nhỏ lại $\\implies d_{\\min}$ giảm $\\implies$ xác suất lỗi tăng.'
    },
    {
      id: 'mcq-q25-11-8', chapter: 11, sectionId: '11.3', sources: ['Quiz 2025.1'], type: 'single',
      prompt: 'Với 4-PSK, biểu thức tiệm cận của xác suất lỗi ký hiệu (SER) khi $E_b/N_0\\to\\infty$ là:',
      options: [
        '$\\frac{1}{4}\\mathrm{erfc}\\!\\left(\\sqrt{\\frac{E_b}{2N_0}}\\right)$',
        '$\\frac{1}{4}\\mathrm{erfc}\\!\\left(\\sqrt{\\frac{2E_b}{N_0}}\\right)$',
        '$\\frac{1}{2}\\mathrm{erfc}\\!\\left(\\sqrt{\\frac{E_b}{N_0}}\\right)$',
        '$\\mathrm{erfc}\\!\\left(\\sqrt{\\frac{E_b}{N_0}}\\right)$'
      ],
      correct: 3,
      explanation: 'Với QPSK, $\\mathrm{BER}=\\frac{1}{2}\\mathrm{erfc}(\\sqrt{E_b/N_0})$, còn $\\mathrm{SER} \\approx 2\\,\\mathrm{BER} = \\mathrm{erfc}(\\sqrt{E_b/N_0})$.'
    },
    {
      id: 'mcq-q25-11-9', chapter: 11, sectionId: '11.4', sources: ['Quiz 2025.1'], type: 'single',
      prompt: 'Đặc điểm hình học của chòm sao $m$-PSK trong không gian 2D là:',
      options: [
        'Các điểm nằm trên một đường thẳng đối xứng.',
        'Các hình vuông đồng tâm.',
        'Các điểm nằm cách đều nhau trên một vòng tròn (cùng biên độ, khác pha).',
        'Cùng pha, khác biên độ.'
      ],
      correct: 2,
      explanation: 'Mọi điểm trong $m$-PSK có biên độ (bán kính $\\sqrt{E_s}$) bằng nhau và pha cách đều $2\\pi/m$.'
    },
    {
      id: 'mcq-q25-11-10', chapter: 11, sectionId: '11.4', sources: ['Quiz 2025.1'], type: 'single',
      prompt: 'Tăng $m$ trong $m$-PSK mà giữ nguyên $E_b$ và tốc độ ký hiệu thì:',
      options: ['$\\eta$ giảm, lỗi giảm.', '$\\eta$ tăng, BER tăng (hiệu năng công suất kém đi).', '$\\eta$ tăng, BER giảm.', 'Không đổi.'],
      correct: 1,
      explanation: 'Hiệu suất phổ $\\eta = \\frac{\\log_2 m}{1+\\alpha}$ tăng nhưng $d_{\\min}$ giảm làm BER tăng.'
    },
    {
      id: 'mcq-q25-11-11', chapter: 11, sectionId: '11.3', sources: ['Quiz 2025.1'], type: 'single',
      prompt: 'Trong điều kiện bộ lọc Nyquist lý tưởng ($\\alpha=0$), hiệu suất sử dụng phổ $\\eta$ của 4-PSK là:',
      options: ['$1\\;\\mathrm{bps/Hz}$', '$2\\;\\mathrm{bps/Hz}$', '$4\\;\\mathrm{bps/Hz}$', '$0.5\\;\\mathrm{bps/Hz}$'],
      correct: 1,
      explanation: '$\\eta_{4\\text{-PSK, id}} = \\log_2 4 = 2\\;\\mathrm{bps/Hz}$.'
    },
    {
      id: 'mcq-q25-11-12', chapter: 11, sectionId: '11.1', sources: ['Quiz 2025.1'], type: 'multi',
      prompt: 'Cho $\\mathcal{M}=\\{s_1=10\\cos(2\\pi f_0 t),\\ s_2=10\\cos(2\\pi f_0 t - \\pi)\\}$ trên $[0,T]$, nhiễu $n\\sim\\mathcal{N}(0, 2N_0)$. Phát biểu nào ĐÚNG?',
      options: [
        'Cơ sở trực chuẩn $b(t)=\\frac{10}{\\sqrt{50T}}\\cos(2\\pi f_0 t)$ (tức $\\sqrt{2/T}\\cos(2\\pi f_0 t)$).',
        '$E_{s_1} = 100T$.',
        '$E_{s_2} = 50T$.',
        '$P_s(e) = \\frac{1}{2}\\mathrm{erfc}\\!\\left(\\sqrt{\\frac{50T}{2N_0}}\\right)$.'
      ],
      correct: [0, 2],
      explanation: '$E_{s_1}=E_{s_2}=100\\cdot\\frac{T}{2}=50T$ (A, C đúng). Vì phương sai nhiễu là $\\sigma^2=2N_0$, công thức đúng phải là $P_s(e)=\\frac{1}{2}\\mathrm{erfc}\\!\\left(\\sqrt{\\frac{50T}{4N_0}}\\right)$ nên D sai!',
      pdfErrataNote: 'Trong Quiz 2025.1 (Ch 11 Q12), sinh viên chọn nhầm thêm D (quên nhân 2 với phương sai $2N_0$).'
    },
    {
      id: 'mcq-q25-11-13', chapter: 11, sectionId: '11.3', sources: ['Quiz 2025.1'], type: 'single',
      prompt: 'Cho 4 điểm $\\pm\\alpha_1 b_1 \\pm \\beta_1 b_2$ trên AWGN ($N_0/2$). Kết luận nào ĐÚNG tuyệt đối?',
      options: [
        '$E_s = \\alpha_1^2 + \\beta_1^2$',
        '$E_s = \\frac{\\alpha_1^2 + \\beta_1^2}{2}$',
        '$P_s(e) = \\frac{1}{2}\\mathrm{erfc}\\!\\left(\\sqrt{\\frac{\\alpha_1^2}{N_0}}\\right) + \\frac{1}{2}\\mathrm{erfc}\\!\\left(\\sqrt{\\frac{\\beta_1^2}{N_0}}\\right)$',
        '$P_s(e) = \\frac{1}{2}\\mathrm{erfc}\\!\\left(\\sqrt{\\frac{\\alpha_1^2}{N_0}}\\right) - \\frac{1}{4}\\mathrm{erfc}\\!\\left(\\sqrt{\\frac{\\alpha_1^2}{N_0}}\\right)\\mathrm{erfc}\\!\\left(\\sqrt{\\frac{\\beta_1^2}{N_0}}\\right)$'
      ],
      correct: 0,
      explanation: 'A chính xác. Công thức đúng là $P_s = p_1 + p_2 - p_1 p_2$: C chỉ là cận trên Union Bound ($\\ge$, thiếu $-p_1 p_2$), còn D thiếu hẳn $+p_2$.',
      pdfErrataNote: 'Trong Quiz 2025.1 (Ch 11 Q13), sinh viên chọn thêm C nhưng C không phải đẳng thức chính xác.'
    },

    // ================= ĐỀ ÔN TẬP (3 trang) =================
    {
      id: 'mcq-ontap-1', chapter: 6, sectionId: '6.2', sources: ['Ôn tập'], type: 'single',
      prompt: 'Đầu vào và đầu ra của bộ lọc tuyến tính liên hệ với nhau bằng:',
      options: ['Phép nghịch đảo', 'Thông dải', 'Phép chập', 'Biến đổi Fourier'],
      correct: 2,
      explanation: '$y(t) = (x * h)(t)$ — phép tích chập.'
    },
    {
      id: 'mcq-ontap-2', chapter: 4, sectionId: '4.1', sources: ['Ôn tập'], type: 'single',
      prompt: 'Phát biểu đúng về mật độ phổ (spectral density) của nhiễu trắng:',
      options: [
        'Mật độ phổ của nhiễu trắng thay đổi theo tần số.',
        'Mật độ phổ của nhiễu trắng là một hằng số.',
        'Mật độ phổ của nhiễu trắng thay đổi theo biên độ nhiễu.',
        'Mật độ phổ của nhiễu trắng thay đổi theo băng thông.'
      ],
      correct: 1,
      explanation: 'Nhiễu trắng có PSD hằng số $N_0/2$ trên toàn dải tần.'
    },
    {
      id: 'mcq-ontap-3', chapter: 2, sectionId: '2.6', sources: ['Ôn tập'], type: 'single',
      prompt: 'Tín hiệu $x(t) = A\\exp(j(2\\pi f_0 t + \\Theta))$ là:',
      options: [
        'Tín hiệu năng lượng với năng lượng $A^2$',
        'Tín hiệu công suất với công suất $A^2$',
        'Tín hiệu năng lượng với năng lượng $0.5 A^2$',
        'Không phải tín hiệu công suất do không tuần hoàn'
      ],
      correct: 1,
      explanation: '$|x(t)|^2 = A^2 \\implies E = \\infty$ và $P = A^2 < \\infty$.'
    },
    {
      id: 'mcq-ontap-4', chapter: 2, sectionId: '2.7', sources: ['Ôn tập'], type: 'single',
      prompt: 'Cho hai mẫu rời rạc độc lập $X_1 \\sim \\mathcal{N}(0, \\sigma_1^2)$ và $X_2 \\sim \\mathcal{N}(0, \\sigma_2^2)$. Đặt $X = X_1 X_2$ thì phân phối của $X$ là:',
      options: [
        'Phân phối Gauss với phương sai $\\sigma^2 = \\sigma_1^2 + \\sigma_2^2$',
        'Không phải phân phối Gauss với phương sai $\\sigma^2 = \\sigma_1^2 + \\sigma_2^2$',
        'Không phải phân phối Gauss với phương sai $\\sigma^2 = \\sigma_1^2 \\sigma_2^2$',
        'Phân phối Gauss với phương sai $\\sigma^2 = \\sigma_1^2 \\sigma_2^2$'
      ],
      correct: 2,
      explanation: 'Tích của hai biến Gauss độc lập KHÔNG phải phân phối Gauss (thực chất theo phân phối tích chuẩn / hàm Bessel $K_0$). Với kỳ vọng $0$ độc lập: $\\mathrm{Var}(X_1 X_2) = \\mathbb{E}[X_1^2]\\mathbb{E}[X_2^2] - 0 = \\sigma_1^2 \\sigma_2^2$. (Lưu ý: Câu 22 trong file Ôn tập lặp lại câu này nhưng không có đáp án $\\sigma_1^2\\sigma_2^2$ trong cả 4 phương án bị lỗi in ấn).'
    },
    {
      id: 'mcq-ontap-5', chapter: 10, sectionId: '10.4', sources: ['Ôn tập'], type: 'single',
      prompt: 'Hệ thống truyền thông số tốc độ bit $M\\;\\mathrm{kbps}$, điều chế 8-PAM (bộ lọc lý tưởng $\\alpha=0$). Băng thông hệ thống là:',
      options: ['$M\\;\\mathrm{kHz}$', '$M/2\\;\\mathrm{kHz}$', '$2M\\;\\mathrm{kHz}$', '$M/3\\;\\mathrm{kHz}$'],
      correct: 3,
      explanation: 'Với 8-PAM ($k=3$): $R_s = M/3\\;\\mathrm{kbaud}$. Chặt chẽ cho băng cơ sở lý tưởng ($\\alpha=0$): $B_{\\mathrm{id}} = R_s/2 = M/6\\;\\mathrm{kHz}$ (nếu dùng xung vuông/băng thông null-to-null $1/T$ hoặc dùng $M$-ASK thì là $M/3\\;\\mathrm{kHz}$ — trong 4 lựa chọn đề Ôn tập cho sẵn chỉ có D: $M/3\\;\\mathrm{kHz}$ là sát tỷ lệ $k=3$).'
    },
    {
      id: 'mcq-ontap-6', chapter: 11, sectionId: '11.1', sources: ['Ôn tập'], type: 'single',
      prompt: 'Phát biểu nào sau đây về BPSK là đúng?',
      options: [
        'Nó có thể bao gồm cả điều chế khóa dịch pha và điều chế biên độ xung.',
        'Nó là một điều chế biên độ xung điển hình.',
        'Nó là một điều chế khóa dịch pha điển hình.',
        'Không có đáp án đúng.'
      ],
      correct: 2,
      explanation: 'BPSK (Binary Phase Shift Keying) là điều chế khóa dịch pha nhị phân điển hình.'
    },
    {
      id: 'mcq-ontap-7', chapter: 10, sectionId: '10.1', sources: ['Ôn tập'], type: 'single',
      prompt: '$m$-PAM là:',
      options: ['Điều chế cấm dải', 'Điều chế thông dải', 'Điều chế thông thấp (băng cơ sở)', 'Điều chế thông cao'],
      correct: 2,
      explanation: '$m$-PAM truyền trực tiếp ở dải tần thấp quanh $0\\;\\mathrm{Hz}$ (điều chế thông thấp / baseband).'
    },
    {
      id: 'mcq-ontap-8', chapter: 10, sectionId: '10.4', sources: ['Ôn tập'], type: 'single',
      prompt: 'Một hệ quả khi tăng chỉ số điều chế $m$ trong $m$-PAM (ở cùng $E_b$ hoặc $S$) là:',
      options: [
        'Tăng hiệu quả sử dụng phổ và giảm tỷ số tín hiệu trên nhiễu (tăng xác suất lỗi / giảm độ tin cậy).',
        'Giảm hiệu quả sử dụng phổ và giảm SNR.',
        'Tăng hiệu quả sử dụng phổ và tăng SNR.',
        'Giảm hiệu quả sử dụng phổ và tăng SNR.'
      ],
      correct: 0,
      explanation: 'Tăng $m$ làm $\\eta=2\\log_2 m$ tăng, nhưng khoảng cách mức giảm hoặc với cùng $R_b$ và công suất tín hiệu không đổi, băng thông giảm làm tỷ số lỗi/độ nhạy nhiễu xấu đi (cần tăng $E_b/N_0$ mới giữ được BER).'
    },
    {
      id: 'mcq-ontap-10', chapter: 11, sectionId: '11.4', sources: ['Ôn tập'], type: 'single',
      prompt: '$m$-PSK là:',
      options: ['Điều chế thông cao', 'Điều chế thông dải', 'Điều chế chặn dải', 'Điều chế thông thấp'],
      correct: 1,
      explanation: '$m$-PSK là điều chế thông dải quanh tần số sóng mang.'
    },
    {
      id: 'mcq-ontap-13', chapter: 11, sectionId: '11.4', sources: ['Ôn tập'], type: 'single',
      prompt: 'Trong $m$-PSK, xác suất lỗi tăng lên khi $m$ tăng vì:',
      options: [
        'Với năng lượng hữu hạn, các vùng Voronoi thu hẹp (giảm $d_{\\min}$).',
        'Nhiễu nhiệt tăng.',
        'Bộ phát hiện ML không hoạt động tốt.',
        'Không có đáp án đúng.'
      ],
      correct: 0,
      explanation: 'Trên cùng đường tròn năng lượng, tăng $m$ chia nhỏ góc pha làm vùng Voronoi hẹp lại.'
    },
    {
      id: 'mcq-ontap-14', chapter: 11, sectionId: '11.4', sources: ['Ôn tập'], type: 'single',
      prompt: 'Hệ thống tốc độ bit $M\\;\\mathrm{kbps}$, điều chế 16-PSK, bộ lọc RRC roll-off $\\alpha$. Băng thông hệ thống đúng phải là:',
      options: ['$M(1+\\alpha)\\;\\mathrm{kHz}$', '$2M(1+\\alpha)/3\\;\\mathrm{kHz}$', '$2M(1+\\alpha)\\;\\mathrm{kHz}$', '$M(1+\\alpha)/2\\;\\mathrm{kHz}$ (lỗi in đề Ôn tập, đúng phải là $M(1+\\alpha)/4$)'],
      correct: 3,
      explanation: 'Công thức chuẩn của 16-PSK ($k=4$): $B = \\frac{M(1+\\alpha)}{4}\\;\\mathrm{kHz}$ (như đề CK 2023.1 `#45c9d2`). Trong file Ôn tập.pdf câu 14 in nhầm mẫu số `2` thành $M(1+\\alpha)/2$ (thực ra là của 4-PSK).'
    },
    {
      id: 'mcq-ontap-16', chapter: 5, sectionId: '5.2', sources: ['Ôn tập'], type: 'single',
      prompt: 'Nếu tín hiệu nhận được liên tục tuân theo phân phối chuẩn, thì phiên bản rời rạc thu được bằng phép chiếu lên một vector cơ sở sẽ tuân theo:',
      options: ['Phân phối đều', 'Phân phối mũ', 'Phân phối chuẩn', 'Không có đáp án đúng'],
      correct: 2,
      explanation: 'Biến đổi tuyến tính (phép chiếu tích phân) của quá trình Gauss vẫn là biến ngẫu nhiên phân phối chuẩn.'
    },
    {
      id: 'mcq-ontap-17', chapter: 2, sectionId: '2.1', sources: ['Ôn tập'], type: 'single',
      prompt: 'Tần số Nyquist còn được gọi là:',
      options: ['Tần số góc', 'Tần số lấy mẫu (tối thiểu / tới hạn)'],
      correct: 1,
      explanation: '$f_N = 2f_{\\max}$ là tần số lấy mẫu tới hạn Nyquist.'
    },
    {
      id: 'mcq-ontap-18', chapter: 9, sectionId: '9.4', sources: ['Ôn tập'], type: 'single',
      prompt: 'So với hệ thống dùng bộ lọc thông thấp lý tưởng, bộ lọc Root Raised Cosine (roll-off $\\alpha$):',
      options: [
        'Tăng băng thông hệ thống với hệ số $1+\\alpha$.',
        'Giảm băng thông hệ thống với hệ số $1+\\alpha$.',
        'Giữ nguyên băng thông hệ thống.',
        'Giảm băng thông với hệ số $\\alpha$.'
      ],
      correct: 0,
      explanation: '$B_{\\mathrm{RRC}} = (1+\\alpha)B_{\\mathrm{LPF\\ id}}$.'
    },
    {
      id: 'mcq-ontap-19', chapter: 8, sectionId: '8.1', sources: ['Ôn tập'], type: 'single',
      prompt: 'Đối với một xác suất lỗi nhất định, hiệu suất năng lượng của 2-FSK kém hơn (nhỏ hơn) 2-PSK:',
      options: ['1 lần', '0 lần', '2 lần', '3 lần'],
      correct: 2,
      explanation: '2-FSK trực giao cần $E_b/N_0$ gấp $2$ lần (tức kém $3\\;\\mathrm{dB}$) so với 2-PSK đối cực.'
    },
    {
      id: 'mcq-ontap-20', chapter: 9, sectionId: '9.3', sources: ['Ôn tập'], type: 'single',
      prompt: 'Biểu thức nào sau đây là tiêu chuẩn Nyquist không có ISI trong miền tần số?',
      options: [
        '$\\sum_n X(f - \\frac{n}{T}) = T$',
        '$\\sum_n X(f - \\frac{2n}{T}) = T$',
        '$\\sum_n X(f - \\frac{n}{T}) = 0.5T$',
        '$\\sum_n X(f - \\frac{n}{2T}) = T$'
      ],
      correct: 0,
      explanation: 'Công thức chuẩn (9.21): $\\sum_n X(f - n/T) = T$.'
    },
    {
      id: 'mcq-ontap-21', chapter: 2, sectionId: '2.1', sources: ['Ôn tập'], type: 'single',
      prompt: 'Hiện tượng aliasing còn gọi là gì?',
      options: ['Chồng đỉnh', 'Chồng biên độ', 'Chồng phổ', 'Chồng pha'],
      correct: 2,
      explanation: 'Aliasing là hiện tượng chồng phổ khi lấy mẫu dưới tần số Nyquist ($f_s < 2f_{\\max}$).'
    },
    // 8 câu hỏi ôn nhanh Phần II của Ôn tập.pdf
    {
      id: 'mcq-ontap-sa-1', chapter: 10, sectionId: '10.1', sources: ['Ôn tập'], type: 'short',
      prompt: '[Ôn tập Phần II] Tóm tắt các câu hỏi lý thuyết nhanh: (1) Tính băng thông, (2) Lợi ích PAM, (3) Bộ lọc phối hợp là gì, (4) M-PAM là điều chế gì, (5) ISI xảy ra ở miền nào, (6) Chu kỳ lấy mẫu Nyquist, (7) Vì sao 4-PAM lỗi cao hơn 2-PAM, (8) 2-PAM dùng bộ lọc gì?',
      answer: 'Xem đáp án chuẩn chi tiết cho 8 ý bên dưới.',
      explanation:
        '1) Băng thông: $B_{\\mathrm{PAM}}=\\frac{R_b(1+\\alpha)}{2k}$, $B_{\\mathrm{PSK/ASK}}=\\frac{R_b(1+\\alpha)}{k}$.<br>' +
        '2) Lợi ích PAM: dùng 1 chiều băng cơ sở nên hiệu suất phổ gấp đôi ASK/PSK cùng $m$ ($\\eta=\\frac{2k}{1+\\alpha}$).<br>' +
        '3) MF: bộ lọc LTI nhân quả $h(t)=s^*(T-t)$ tối ưu SNR ($2E_s/N_0$) và tính phép chiếu trực chuẩn tại $t=T$.<br>' +
        '4) M-PAM: điều chế biên độ xung băng cơ sở 1 chiều.<br>' +
        '5) ISI: xảy ra trong <strong>miền thời gian</strong> (hệ quả của việc giới hạn phổ ở miền tần số).<br>' +
        '6) Chu kỳ lấy mẫu Nyquist: $T_N = \\frac{1}{2f_{\\max}}$.<br>' +
        '7) Vì sao 4-PAM BER cao hơn 2-PAM: với cùng $E_b$, khoảng cách tối thiểu $d_{\\min}$ giữa các mức 4-PAM nhỏ hơn nhiều ($E_b = 2.5a^2$ so với $a^2$ nên biên độ $a$ giảm, dễ vượt biên Voronoi).<br>' +
        '8) 2-PAM dùng LPF lý tưởng hoặc cặp lọc Root Raised Cosine (RRC) ở phát và thu để triệt tiêu ISI và tối ưu SNR.'
    }
  ]);
})();
