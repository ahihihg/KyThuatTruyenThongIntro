/* =========================================================
   Verified MCQs (Structured 3-part feedback):
   Quiz 2025.1 Chapters 7 - 11 (63 Qs)
   ========================================================= */
(function () {
  window.KTTT_DATA.registerMcqs([
    // ================= CHƯƠNG 7 (10 Qs) =================
    {
      id: 'mcq-q25-7-1', chapter: 7, sectionId: '7.1', sources: ['Quiz 2025.1'], type: 'single',
      prompt: 'Hệ thống 4 ký hiệu $\\mathcal{M}=\\{s_1,s_2,s_3,s_4\\}$ truyền $u_T=(00011011)$ và thu được $u_R=(01011110)$. Xác suất lỗi ký hiệu là:',
      options: ['$\\frac{3}{4}$', '$\\frac{3}{8}$', '$\\frac{1}{4}$', '$\\frac{5}{8}$'],
      correct: 0,
      explanation: '$k=2$ bit/ký hiệu $\\implies 4$ ký hiệu: $(00)\\to(01)$ sai, $(01)\\to(01)$ đúng, $(10)\\to(11)$ sai, $(11)\\to(10)$ sai. Vậy $3/4$ ký hiệu bị lỗi.',
      basis: 'Theo Mục 3.3 & 7.1, hệ $m=4$ ký hiệu truyền $k = \\log_2 4 = 2$ bit mỗi ký hiệu; xác suất/tỷ lệ lỗi ký hiệu thực nghiệm là $\\mathrm{SER} = \\frac{\\text{số ký hiệu sai}}{\\text{tổng số ký hiệu}}$ (phân biệt với $\\mathrm{BER} = \\frac{\\text{số bit sai}}{\\text{tổng số bit}}$).',
      method: 'Bước 1: Chia chuỗi $8$ bit thành từng nhóm $k = 2$ bit:<br>• $u_T$: <code>00 | 01 | 10 | 11</code><br>• $u_R$: <code>01 | 01 | 11 | 10</code><br>Bước 2: So từng cặp: cặp 1 (sai), cặp 2 (đúng), cặp 3 (sai), cặp 4 (sai) → $3$ ký hiệu sai trên $4$ ký hiệu.',
      why: '<strong>Chọn A ($3/4$):</strong> đúng tỷ lệ lỗi ký hiệu (SER). Loại <strong>B ($3/8$)</strong> vì đó chính là <strong>BER</strong> (3 bit sai trên 8 bit — bẫy hay gặp nhất!), loại <strong>C ($1/4$)</strong> (tỷ lệ ký hiệu <em>đúng</em>), và <strong>D ($5/8$)</strong> (tỷ lệ bit đúng).'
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
      explanation: 'Vì $\\mathrm{erfc}$ nghịch biến, hệ đối cực đạt cùng BER với $E_b/N_0$ bằng một nửa (tiết kiệm 3 dB), hoặc tại cùng $E_b/N_0$ cho BER thấp hơn.',
      basis: 'Theo Mục 7.3 & 8.1, hàm $\\mathrm{erfc}(x)$ là hàm <strong>đơn điệu giảm nghiêm ngặt</strong> trên $[0, \\infty)$: đối số càng lớn thì xác suất lỗi càng nhỏ.',
      method: 'Hai cách kiểm tra trực tiếp:<br>(1) Cố định $E_b/N_0$: $\\sqrt{E_b/N_0} > \\sqrt{E_b/(2N_0)} \\implies \\mathrm{BER}_{\\text{đối cực}} < \\mathrm{BER}_{\\text{trực giao}}$.<br>(2) Cố định BER: đặt hai đối số bằng nhau $\\frac{E_{b,\\text{orth}}}{2N_0} = \\frac{E_{b,\\text{anti}}}{N_0} \\implies E_{b,\\text{orth}} = 2E_{b,\\text{anti}}$.',
      why: '<strong>Chọn A, C:</strong> đúng cả hai hệ quả (lợi $3\\;\\mathrm{dB}$ của đối cực). Loại <strong>B</strong> và <strong>D</strong> vì hiểu ngược tính nghịch biến của hàm $\\mathrm{erfc}(x)$.'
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
      explanation: 'Định nghĩa chuẩn của hàm bù sai số $\\mathrm{erfc}(x) = \\frac{2}{\\sqrt{\\pi}}\\int_x^{\\infty} e^{-z^2}\\,dz$.',
      basis: 'Theo định nghĩa hàm bù sai số (Mục 7.3): $\\mathrm{erfc}(x) = 1 - \\mathrm{erf}(x) = \\frac{2}{\\sqrt{\\pi}}\\int_x^{\\infty} e^{-z^2}\\,dz$ (thỏa mãn $\\mathrm{erfc}(0) = 1$ và $\\mathrm{erfc}(-\\infty) = 2$).',
      method: 'Kiểm tra nhanh tại $x = 0$ bằng tích phân Gauss $\\int_0^\\infty e^{-z^2}\\,dz = \\frac{\\sqrt{\\pi}}{2}$: phải cho kết quả đúng bằng $1$!',
      why: '<strong>Chọn B:</strong> tại $x=0$ cho $\\frac{2}{\\sqrt{\\pi}}\\cdot\\frac{\\sqrt{\\pi}}{2} = 1$ ✓ và đúng cận $[x, \\infty)$. Loại <strong>A</strong> (đó là PDF của phân phối chuẩn), <strong>C</strong> (cận dưới $-x$ và thiếu thừa số $2$ nên tại $x=0$ ra $0.5$), và <strong>D</strong> (công thức sai).'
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
      explanation: 'Công thức xác suất toàn phần (A) rút gọn thành trung bình cộng (B) khi $P(s_T=s_i)=1/m$; C và D chỉ là xác suất có điều kiện riêng một ký hiệu.',
      basis: 'Theo công thức xác suất toàn phần Mục 7.2: $P_s(e) = \\sum_{i=1}^m P_s(e\\mid s_T=s_i)\\Pr(s_T=s_i)$. Khi đồng xác suất $\\Pr(s_T=s_i)=1/m$, đưa $1/m$ ra ngoài dấu tổng.',
      method: 'Kiểm tra xem biểu thức có còn phụ thuộc biến tự do $i$ hay không: xác suất lỗi trung bình $P_s(e)$ phải lấy tổng theo <strong>mọi $i = 1,\\dots,m$</strong>.',
      why: '<strong>Chọn A, B:</strong> A đúng tổng quát cho mọi phân bố tiên nghiệm (nên luôn đúng cả khi đồng xác suất), B đúng riêng khi đồng xác suất. Loại <strong>C, D</strong> vì cả hai chỉ tính $P_s(e \\mid s_T = s_i)$ cho một ký hiệu $s_i$ cố định (chỉ bằng $P_s(e)$ nếu chòm sao đối xứng hoàn toàn, còn tổng quát thì không!).'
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
      explanation: 'Vector $\\pm 5\\sqrt{T}$, ngưỡng $0$, phương sai $\\sigma^2=N_0 \\implies P_b=P_s=\\frac{1}{2}\\mathrm{erfc}\\!\\left(\\frac{5\\sqrt{T}}{\\sqrt{2N_0}}\\right)=\\frac{1}{2}\\mathrm{erfc}\\!\\left(\\sqrt{\\frac{25T}{2N_0}}\\right)$.',
      basis: 'Theo Mục 4.5 & 7.3 (bảng nhiễu không chuẩn!): hai tín hiệu đối cực $s_{1,2} = \\pm 5P_T(t)$ trên $[0, T]$ có năng lượng $E_s = E_b = 25T$, và nhiễu đề cho có phương sai <strong>$\\sigma^2 = N_0$</strong> (KHÔNG phải $N_0/2$ mặc định!).',
      method: 'Bước 1: Đưa về tọa độ trực chuẩn $b_1(t) = P_T(t)/\\sqrt{T} \\implies s_{1,2} = \\pm 5\\sqrt{T}$ (khoảng cách tới ngưỡng $0$ là $a = 5\\sqrt{T}$).<br>Bước 2: Thay vào công thức tổng quát $\\Pr(n > a) = \\frac{1}{2}\\mathrm{erfc}\\!\\left(\\frac{a}{\\sqrt{2}\\sigma}\\right)$ với $\\sigma = \\sqrt{N_0}$: $\\frac{5\\sqrt{T}}{\\sqrt{2N_0}} = \\sqrt{\\frac{25T}{2N_0}}$.<br>Bước 3: Hệ nhị phân ($k=1$) nên $P_b(e) = P_s(e)$.',
      why: '<strong>Chọn A, B:</strong> đúng cả hệ số $T$ (từ tích phân năng lượng xung) lẫn mẫu số $2N_0$ (từ $\\sigma^2 = N_0$). Loại <strong>C, D</strong> vì quên độ dài chu kỳ xung $T$ (nhầm $E_s = 25$ thay vì $25T$).'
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
      explanation: 'Công thức chuẩn của hàm mật độ xác suất phân phối chuẩn.',
      basis: 'Theo Mục 2.7 & 7.3, phân phối chuẩn $\\mathcal{N}(\\mu, \\sigma^2)$ có dạng hình chuông đối xứng qua tâm $x = \\mu$ và đạt cực đại tại $x = \\mu$ với đỉnh $\\frac{1}{\\sigma\\sqrt{2\\pi}}$.',
      method: 'Đối chiếu biểu thức PDF chuẩn: có thừa số chuẩn hóa $\\frac{1}{\\sigma\\sqrt{2\\pi}}$ và số mũ âm $-\\frac{(x-\\mu)^2}{2\\sigma^2}$.',
      why: '<strong>Chọn A:</strong> công thức chuẩn của PDF phân phối Gauss. Loại <strong>B</strong> (đạt cực đại tại $x=\\mu$, còn $\\mu\\pm\\sigma$ là hai điểm uốn), <strong>C</strong> (là hàm mũ chứ không phải đa thức), và <strong>D</strong> (độ rộng chuông phụ thuộc trực tiếp vào $\\sigma$).'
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
      explanation: 'Đặt biến đổi $t = \\frac{u-\\mu}{\\sigma\\sqrt{2}}$ thu được $\\Pr(X>x) = \\frac{1}{2}\\mathrm{erfc}\\!\\left(\\frac{x-\\mu}{\\sigma\\sqrt{2}}\\right)$.',
      basis: 'Theo công thức đuôi Gauss Mục 7.3: $\\Pr(X > x) = \\int_x^\\infty \\frac{1}{\\sigma\\sqrt{2\\pi}}e^{-\\frac{(u-\\mu)^2}{2\\sigma^2}}\\,du$.',
      method: 'Đổi biến $t = \\frac{u-\\mu}{\\sigma\\sqrt{2}} \\implies du = \\sigma\\sqrt{2}\\,dt$: $\\Pr(X>x) = \\frac{1}{\\sqrt{\\pi}}\\int_{\\frac{x-\\mu}{\\sigma\\sqrt{2}}}^\\infty e^{-t^2}\\,dt = \\frac{1}{2}\\mathrm{erfc}\\!\\left(\\frac{x-\\mu}{\\sigma\\sqrt{2}}\\right)$. Tự kiểm tra khi $x = \\mu$: phải bằng $1/2$!',
      why: '<strong>Chọn D:</strong> thử ngay $x=\\mu$ cho $\\frac{1}{2}\\mathrm{erfc}(0) = 1/2$ ✓, thử $x\\to+\\infty$ cho $0$ ✓. Loại <strong>A</strong> (tại $x=\\mu$ ra $1$), <strong>B</strong> (tại $x\\to+\\infty$ ra $1$ — đó là CDF $\\Pr(X\\le x)$!), và <strong>C</strong> (tại $x=\\mu$ ra $0$).'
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
      explanation: 'Với $m=4$: $P_s(e) = \\frac{2(m-1)}{m}\\cdot\\frac{1}{2}\\mathrm{erfc}\\!\\left(\\frac{\\alpha}{\\sqrt{N_0}}\\right) = \\frac{3}{4}\\mathrm{erfc}\\!\\left(\\frac{\\alpha}{\\sqrt{N_0}}\\right)$.',
      basis: 'Theo Mục 7.2 & 10.4: 4-PAM có 3 ngưỡng quyết định tại $-2\\alpha,\\ 0,\\ +2\\alpha$; mỗi điểm cách ngưỡng liền kề đúng $\\alpha$ (nửa khoảng cách $d_{\\min}/2 = 2\\alpha/2 = \\alpha$).',
      method: 'Đếm số phía có thể bị lỗi của từng điểm ($p = \\frac{1}{2}\\mathrm{erfc}(\\alpha/\\sqrt{N_0})$): $-3\\alpha$ lỗi 1 phía ($p$); $-\\alpha$ lỗi 2 phía ($2p$); $+\\alpha$ lỗi 2 phía ($2p$); $+3\\alpha$ lỗi 1 phía ($p$). Trung bình: $P_s = \\frac{p+2p+2p+p}{4} = \\frac{6}{4}p = \\frac{3}{4}\\mathrm{erfc}\\!\\left(\\frac{\\alpha}{\\sqrt{N_0}}\\right)$.',
      why: '<strong>Chọn C:</strong> đúng cả hệ số $\\frac{3}{4}$ lẫn đối số $\\frac{\\alpha}{\\sqrt{N_0}}$. Loại <strong>B</strong> (dùng nhầm khoảng cách $2\\alpha$ thay vì nửa khoảng cách $\\alpha$!), loại <strong>A, D</strong> (vừa sai hệ số vừa sai đối số; khi $\\alpha\\to 0$ còn vượt quá $1$!).'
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
      explanation: '$E_s = \\frac{16^2-1}{3}\\alpha^2 = 85\\alpha^2$, $k=4 \\implies E_b = \\frac{85}{4}\\alpha^2 \\implies \\frac{\\alpha}{\\sqrt{N_0}} = \\sqrt{\\frac{4E_b}{85N_0}}$, hệ số $\\frac{16-1}{16}=\\frac{15}{16}$.',
      basis: 'Theo công thức tổng quát $m$-PAM (Mục 10.4): $E_s = \\frac{m^2-1}{3}\\alpha^2$, $E_b = \\frac{E_s}{\\log_2 m}$, và $\\mathrm{SER}_{m\\text{-PAM}} = \\frac{m-1}{m}\\mathrm{erfc}\\!\\left(\\sqrt{\\frac{3k}{m^2-1}\\frac{E_b}{N_0}}\\right)$.',
      method: 'Thay $m = 16,\\ k = \\log_2 16 = 4$:<br>• Hệ số trước $\\mathrm{erfc}$: $\\frac{16-1}{16} = \\mathbf{\\frac{15}{16}}$ (loại ngay A, D vì $> 1$!).<br>• Hệ số trong căn: $\\frac{3\\times 4}{16^2-1} = \\frac{12}{255} = \\mathbf{\\frac{4}{85}}$ (chia tử mẫu cho $3$).',
      why: '<strong>Chọn B:</strong> khớp chính xác cả $\\frac{15}{16}$ lẫn $\\sqrt{\\frac{4E_b}{85N_0}}$. Loại <strong>A, D</strong> (hệ số $15/8 > 1$ làm $\\mathrm{SER}(0) = 15/8 > 1$ — vô lý!), loại <strong>C</strong> (quên nhân $k = 4$ khi đổi $E_s = 4E_b$).'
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
      explanation: '$E_s=\\alpha^2=2E_b$, $d_{\\min}=\\alpha\\sqrt{2}$, $A_{\\min}=2 \\implies P_s(e) \\approx 2\\cdot\\frac{1}{2}\\mathrm{erfc}\\!\\left(\\frac{\\alpha\\sqrt{2}}{2\\sqrt{N_0}}\\right)=\\mathrm{erfc}\\!\\left(\\sqrt{\\frac{E_b}{N_0}}\\right)$.',
      basis: 'Theo công thức tiệm cận láng giềng gần nhất (Mục 8.2) & QPSK (Mục 11.3): $\\mathrm{SER} \\approx A_{\\min}\\cdot\\frac{1}{2}\\mathrm{erfc}\\!\\left(\\frac{d_{\\min}}{2\\sqrt{N_0}}\\right)$.',
      method: 'Bước 1: $E_s = \\alpha^2$, $k = 2 \\implies E_b = \\alpha^2 / 2$.<br>Bước 2: Khoảng cách giữa $(\\alpha,0)$ và $(0,\\alpha)$ là $d_{\\min} = \\sqrt{\\alpha^2+\\alpha^2} = \\alpha\\sqrt{2}$, nên $\\frac{d_{\\min}}{2\\sqrt{N_0}} = \\sqrt{\\frac{\\alpha^2}{2N_0}} = \\sqrt{\\frac{E_b}{N_0}}$.<br>Bước 3: Mỗi điểm có $A_{\\min} = 2$ láng giềng gần nhất → hệ số $2 \\cdot \\frac{1}{2} = 1$.',
      why: '<strong>Chọn A ($\\mathrm{erfc}(\\sqrt{E_b/N_0})$):</strong> đúng hệ số $1$ và đối số $\\sqrt{E_b/N_0}$. Loại <strong>B, C</strong> (hệ số của 4-PAM/16-QAM), loại <strong>D</strong> (quên chia $2$ trong công thức nhầm cặp $\\frac{1}{2}\\mathrm{erfc}$).'
    },

    // ================= CHƯƠNG 8 (11 Qs) =================
    {
      id: 'mcq-q25-8-1', chapter: 8, sectionId: '8.4', sources: ['Quiz 2025.1'], type: 'single',
      prompt: 'Xét $s(t) = e^{-|t|}$. Biểu thức phổ biên độ $|S(f)|$ là:',
      options: ['$\\frac{1}{\\pi(1+4\\pi^2 f^2)}$', '$\\frac{2}{1+4\\pi^2 f^2}$', '$\\frac{1}{1+4\\pi^2 f^2}$', '$\\frac{2\\pi}{1+4\\pi^2 f^2}$'],
      correct: 1,
      explanation: '$\\mathcal{F}\\{e^{-a|t|}\\} = \\frac{2a}{a^2 + (2\\pi f)^2}$, thay $a=1$ cho $\\frac{2}{1+4\\pi^2 f^2}$.',
      basis: 'Theo biến đổi Fourier theo tần số $f$ [Hz]: $S(f) = \\int_{-\\infty}^{\\infty} e^{-|t|}e^{-j2\\pi f t}\\,dt = \\int_0^\\infty e^{-(1+j2\\pi f)t}\\,dt + \\int_0^\\infty e^{-(1-j2\\pi f)t}\\,dt$.',
      method: 'Cộng 2 phân số liên hợp: $\\frac{1}{1+j2\\pi f} + \\frac{1}{1-j2\\pi f} = \\frac{2}{1 + (2\\pi f)^2} = \\frac{2}{1 + 4\\pi^2 f^2}$.<br><strong>Mẹo kiểm tra siêu nhanh tại $f = 0$:</strong> $S(0) = \\int_{-\\infty}^\\infty e^{-|t|}\\,dt = 2\\int_0^\\infty e^{-t}\\,dt = \\mathbf{2}$!',
      why: '<strong>Chọn B:</strong> duy nhất cho giá trị $S(0) = 2$. Loại <strong>A</strong> ($1/\\pi$), <strong>C</strong> ($1$ — thiếu hệ số $2$ của tích phân hai phía!), và <strong>D</strong> ($2\\pi$).'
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
      basis: 'Theo tính chất dịch tần của biến đổi Fourier (Mục 8.5): $x(t)e^{-j2\\pi f_1 t} \\xleftrightarrow{\\mathcal{F}} X(f + f_1)$ (dấu TRỪ trên mũ biến thành dấu CỘNG trong $X(f+f_1)$!).',
      method: 'Bước 1: $\\cos(2\\pi f_0 t) = \\frac{1}{2}(e^{j2\\pi f_0 t} + e^{-j2\\pi f_0 t}) \\leftrightarrow \\frac{1}{2}[\\delta(f-f_0)+\\delta(f+f_0)]$.<br>Bước 2: Nhân $e^{-j2\\pi f_1 t}$, thay $f \\mapsto f + f_1$.<br><strong>Mẹo tự kiểm:</strong> Cho $f_1 = f_0$, ta được $A\\frac{1}{2}(1 + e^{-j4\\pi f_0 t}) \\implies$ phải có vạch DC $\\delta(f)$ và vạch $-2f_0$ ($\\delta(f+2f_0)$). Thay vào A đúng ngay!',
      why: '<strong>Chọn A:</strong> đúng cả hệ số $\\frac{A}{2}$ lẫn dấu $+f_1$. Loại <strong>C</strong> (sai dấu dịch thành $-f_1$ — khi $f_1=f_0$ không khớp vạch $-2f_0$), loại <strong>B, D</strong> (thiếu hệ số $1/2$ của công thức Euler).',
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
      explanation: 'Tính $|S(f)|^2/T$ cho hệ số $\\frac{A^2 T}{4}$, tích phân trên toàn trục tần số thu được đúng công suất $A^2/2$.',
      basis: 'Theo Mục 8.4 & 8.5, PSD của xung hữu hạn $s(t) = A\\,P_T(t)\\cos(2\\pi f_0 t)$ tính qua $G_s(f) = \\frac{|S(f)|^2}{T}$, với tích phân $\\int_{-\\infty}^\\infty \\mathrm{sinc}^2(T(f\\pm f_0))\\,df = \\frac{1}{T}$.',
      method: '<strong>Kiểm chứng bằng tích phân công suất (nhanh gấp 5 lần!):</strong> Công suất của sóng cos biên độ $A$ là $P = \\frac{A^2}{2}$. Tích phân hai hàm $\\mathrm{sinc}^2$ cho $\\frac{1}{T} + \\frac{1}{T} = \\frac{2}{T}$. Nhân với hệ số $K$ phải ra $\\frac{A^2}{2}$: $K \\cdot \\frac{2}{T} = \\frac{A^2}{2} \\implies K = \\mathbf{\\frac{A^2 T}{4}}$!',
      why: '<strong>Chọn A ($\\frac{A^2 T}{4}$):</strong> duy nhất đúng cả công suất tổng ($A^2/2$) lẫn thứ nguyên ($\\mathrm{W/Hz} = \\mathrm{V^2\\cdot s}$). Loại <strong>B</strong> (ra công suất $A^2$ — gấp đôi), loại <strong>C, D</strong> (sai cả thứ nguyên vì $T$ nằm dưới mẫu).'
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
      explanation: 'A đúng (Wiener–Khinchin), B đúng, D đúng ($P_s = \\int G_s(f)df$); C sai vì tín hiệu công suất có năng lượng vô hạn.',
      basis: 'Theo Định lý Wiener–Khinchin (Mục 8.4): với quá trình WSS, $G_s(f) = \\mathcal{F}\\{R_s(\\tau)\\}$ và $P_s = R_s(0) = \\int_{-\\infty}^{\\infty} G_s(f)\\,df$.',
      method: 'Phân biệt rạch ròi: <strong>ESD</strong> ($|S(f)|^2$, tín hiệu năng lượng) tích phân ra <em>năng lượng</em>; <strong>PSD</strong> ($G_s(f)$, tín hiệu công suất) tích phân ra <em>công suất trung bình</em>.',
      why: '<strong>Chọn A, B, D:</strong> đúng trọn vẹn các tính chất của PSD. Loại <strong>C</strong> vì tín hiệu dừng rộng (như nhiễu trắng) có năng lượng vô hạn, PSD không tính năng lượng.'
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
      explanation: 'Cả B và D đều tạo thành 16 từ mã phân biệt sao cho mọi cặp kề nhau có khoảng cách Hamming đúng bằng 1.',
      basis: 'Theo Định nghĩa 8.1 (Mục 8.3), mã Gray cho $m$-PAM không duy nhất: chỉ cần đủ $m=16$ từ mã 4-bit phân biệt và <em>mọi cặp liền kề</em> có khoảng cách Hamming $d_H = 1$ (hoán vị vị trí cột bit hoặc đảo bit trong một mã Gray vẫn tạo mã Gray mới!).',
      method: 'Kiểm tra cặp đầu tiên để loại ngay phương án sai: (A) <code>0001 → 0010</code> khác <strong>2 bit</strong> (loại!); (C) <code>0000 → 0011</code> khác <strong>2 bit</strong> (loại!). Kiểm tra B (chính là D đọc ngược thứ tự bit từ phải sang trái!) và D (Gray phản xạ chuẩn) → cả hai đều thỏa $d_H=1$ mọi cặp.',
      why: '<strong>Chọn B, D:</strong> cả hai đều là bảng Gray 4-bit hoàn chỉnh hợp lệ (16 mã phân biệt, mọi cặp liền kề $d_H=1$). Loại <strong>A, C</strong> vì vi phạm ngay ở các cặp đầu tiên.'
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
      explanation: 'Mỗi điểm có $2$ hàng xóm cách $d_{\\min}=\\alpha$ ($A_{\\min}=2$). $E_s=\\frac{4(2\\alpha^2)+4\\alpha^2}{8}=1.5\\alpha^2$, $k=3\\implies E_b=\\alpha^2/2$. Vậy $P_s(e)\\approx 2\\cdot\\frac{1}{2}\\mathrm{erfc}\\!\\left(\\frac{\\alpha}{2\\sqrt{N_0}}\\right)=\\mathrm{erfc}\\!\\left(\\sqrt{\\frac{E_b}{2N_0}}\\right)$.',
      basis: 'Theo công thức tiệm cận cặp điểm (Mục 8.2): $\\mathrm{SER} \\approx A_{\\min}\\cdot\\frac{1}{2}\\mathrm{erfc}\\!\\left(\\frac{d_{\\min}}{2\\sqrt{N_0}}\\right)$ với $E_b = E_s / \\log_2 m$.',
      method: 'Bước 1: $d_{\\min} = \\alpha$ (cạnh hình vuông đơn vị $\\alpha$).<br>Bước 2: Đếm số hàng xóm cách $\\alpha$: 4 điểm góc có 2 hàng xóm; 4 điểm giữa cạnh cũng có 2 hàng xóm → $A_{\\min} = 2$.<br>Bước 3: $E_s = \\frac{4(2\\alpha^2) + 4(\\alpha^2)}{8} = \\frac{12\\alpha^2}{8} = \\frac{3}{2}\\alpha^2$. Vì $k=\\log_2 8=3 \\implies E_b = \\frac{\\alpha^2}{2} \\implies \\alpha^2 = 2E_b$.<br>Bước 4: $P_s \\approx 2\\cdot\\frac{1}{2}\\mathrm{erfc}\\!\\left(\\frac{\\alpha}{2\\sqrt{N_0}}\\right) = \\mathrm{erfc}\\!\\left(\\sqrt{\\frac{2E_b}{4N_0}}\\right) = \\mathrm{erfc}\\!\\left(\\sqrt{\\frac{E_b}{2N_0}}\\right)$.',
      why: '<strong>Chọn C:</strong> đúng cả hệ số $1$ ($A_{\\min}/2$) lẫn đối số $\\sqrt{E_b/(2N_0)}$. Loại <strong>A, B</strong> (sai hệ số $A_{\\min}/2$), loại <strong>D</strong> (quên tính $E_b = \\alpha^2/2$ nên nhầm đối số của QPSK).'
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
      explanation: 'Cùng BER, đối cực chỉ cần một nửa $E_b/N_0$ so với trực giao ($10\\log_{10} 2 \\approx 3\\;\\mathrm{dB}$).',
      basis: 'Theo chứng minh Mục 8.1: $d_{\\text{đối cực}} = 2\\sqrt{E_b}$ so với $d_{\\text{trực giao}} = \\sqrt{2E_b}$, dẫn đến chênh lệch công suất đúng $2$ lần ($10\\log_{10} 2 \\approx 3.01\\;\\mathrm{dB}$).',
      method: 'So sánh nhanh khoảng cách bình phương: $d_{\\text{đối cực}}^2 = 4E_b$ gấp đôi $d_{\\text{trực giao}}^2 = 2E_b$ → đối cực tốt hơn $3\\;\\mathrm{dB}$.',
      why: '<strong>Chọn B:</strong> đúng cả chiều so sánh lẫn giá trị $3\\;\\mathrm{dB}$. Loại <strong>A, C, D</strong> vì đều đảo ngược hoặc đánh đồng hiệu năng hai hệ.'
    },
    {
      id: 'mcq-q25-8-8', chapter: 8, sectionId: '8.4', sources: ['Quiz 2025.1'], type: 'single',
      prompt: 'Cho $s(t)=\\sum_{n=-\\infty}^{\\infty} a[n]p(t-nT)$ với $a[n]$ i.i.d., $\\mathbb{E}[a[n]]=0$, phương sai $\\sigma_a^2$. Công thức PSD $G_s(f)$ là:',
      options: ['$\\frac{\\sigma_a^2}{T}|P(f)|^2$', '$\\sigma_a^2 T|P(f)|^2$', '$\\frac{\\sigma_a^2}{T}P(f)$', '$\\sigma_a^2 T P(f)$'],
      correct: 0,
      explanation: 'Hệ quả Định lý 8.1 khi $\\mu_a = 0$ và các ký hiệu không tương quan.',
      basis: 'Theo Định lý 8.1 (Mục 8.4): khi $a[n]$ i.i.d. và $\\mu_a = 0$, $M_a(0)=\\sigma_a^2$ và $M_a(i)=0\\ (i\\neq 0)$ nên $S_a(f)=\\sigma_a^2$ và phần phổ vạch biến mất.',
      method: 'Kiểm tra nhanh bằng xung chữ nhật $P_T(t)$ có $|P(f)|^2 = T^2\\mathrm{sinc}^2(fT)$: công suất phải bằng $\\sigma_a^2 = \\int G_s(f)\\,df$. Với $\\frac{\\sigma_a^2}{T}T^2\\mathrm{sinc}^2(fT) = \\sigma_a^2 T\\mathrm{sinc}^2(fT)$, tích phân ra đúng $\\sigma_a^2$ ✓!',
      why: '<strong>Chọn A ($\\frac{\\sigma_a^2}{T}|P(f)|^2$):</strong> đúng cả thứ nguyên lẫn kiểm tra tích phân công suất. Loại <strong>B</strong> (dư $T^2$), loại <strong>C, D</strong> (thiếu bình phương biên độ $|P(f)|^2$ nên có thể nhận giá trị phức/âm — PSD bắt buộc thực không âm!).'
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
      explanation: 'Gán nhãn Gray đảm bảo $d_H=1$ cho mọi cặp điểm cách $d_{\\min}$, tối thiểu hóa BER tiệm cận.',
      basis: 'Theo Định nghĩa 8.1 (Mục 8.3), mã Gray gán nhãn 1–1 sao cho mọi cặp điểm láng giềng gần nhất có $d_H = 1$, giúp $w_{\\min} = A_{\\min}$ và $\\mathrm{BER} \\approx \\mathrm{SER}/\\log_2 m$.',
      method: 'Nhớ nguyên tắc vàng: đổi cách gán nhãn <em>không hề</em> dịch chuyển điểm trên chòm sao → không đổi $d_E$, SER, năng lượng, PSD hay cấu trúc MF; chỉ thay đổi số bit sai (BER)!',
      why: '<strong>Chọn A:</strong> nêu đúng bản chất của mã Gray. Loại <strong>B, C, D</strong> vì các đại lượng đó hoàn toàn bất biến trước việc đổi nhãn nhị phân.'
    },
    {
      id: 'mcq-q25-8-10', chapter: 8, sectionId: '8.3', sources: ['Quiz 2025.1'], type: 'multi',
      prompt: 'Chùm 4-QAM $s_1=(A,A), s_2=(-A,A), s_3=(-A,-A), s_4=(A,-A)$ với Gray $00, 01, 11, 10$. Kết luận nào ĐÚNG khi $E_b/N_0\\to\\infty$?',
      options: ['$d_{\\min} = 2A$', '$A_{\\min} = 2$', '$w_{\\min} = 2$', '$P_b(e) \\approx \\frac{1}{2}\\mathrm{erfc}\\!\\left(\\frac{A}{\\sqrt{N_0}}\\right)$'],
      correct: [0, 1, 2, 3],
      explanation: 'Cả 4 thông số đều chính xác: $d_{\\min}=2A$, $A_{\\min}=w_{\\min}=2$, $k=2 \\implies P_b \\approx \\frac{2}{2\\cdot 2}\\mathrm{erfc}\\!\\left(\\frac{2A}{2\\sqrt{N_0}}\\right)=\\frac{1}{2}\\mathrm{erfc}\\!\\left(\\frac{A}{\\sqrt{N_0}}\\right)$.',
      basis: 'Theo công thức tiệm cận Mục 8.2–8.3: $\\mathrm{BER} \\approx \\frac{w_{\\min}}{k}\\cdot\\frac{1}{2}\\mathrm{erfc}\\!\\left(\\frac{d_{\\min}}{2\\sqrt{N_0}}\\right)$ với $k = \\log_2 4 = 2$.',
      method: 'Tính tuần tự 4 đại lượng từ hình vuông cạnh $2A$:<br>(1) $d_{\\min} = 2A$ (độ dài cạnh).<br>(2) Mỗi đỉnh nối $2$ cạnh kề $\\implies A_{\\min} = 2$.<br>(3) Mã Gray quanh vòng vuông (`00–01–11–10–00`): mọi cạnh $d_H=1 \\implies w_{\\min} = 1+1 = 2$.<br>(4) $P_b \\approx \\frac{2}{2}\\cdot\\frac{1}{2}\\mathrm{erfc}\\!\\left(\\frac{2A}{2\\sqrt{N_0}}\\right) = \\frac{1}{2}\\mathrm{erfc}\\!\\left(\\frac{A}{\\sqrt{N_0}}\\right)$.',
      why: '<strong>Chọn cả A, B, C, D:</strong> cả 4 giá trị đều ăn khớp tuyệt đối với nhau và khớp với kết quả QPSK chính xác ($E_s=2A^2 \\implies E_b=A^2$).'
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
      explanation: 'Mỗi điểm có 1 hàng xóm khác $1$ bit và 1 hàng xóm khác $2$ bit ($w_{\\min}=1+2=3$), suy ra $P_b \\approx \\frac{3}{4}\\mathrm{erfc}\\!\\left(\\frac{A}{\\sqrt{N_0}}\\right)$.',
      basis: 'Theo công thức BER tiệm cận (Mục 8.2): $P_b \\approx \\frac{w_{\\min}}{k}\\cdot\\frac{1}{2}\\mathrm{erfc}\\!\\left(\\frac{d_{\\min}}{2\\sqrt{N_0}}\\right)$, với $w_{\\min}$ là trung bình tổng khoảng cách Hamming tới các láng giềng cách $d_{\\min}$.',
      method: 'Kiểm tra khoảng cách Hamming cả 4 cạnh hình vuông sau khi hoán đổi:<br>• $s_1(00) - s_2(01)$: $d_H = 1$<br>• $s_2(01) - s_3(10)$: $d_H = \\mathbf{2}$<br>• $s_3(10) - s_4(11)$: $d_H = 1$<br>• $s_4(11) - s_1(00)$: $d_H = \\mathbf{2}$<br>Mỗi đỉnh đều có $w_i = 1 + 2 = 3 \\implies w_{\\min} = 3$. Thay vào: $P_b \\approx \\frac{3}{2}\\cdot\\frac{1}{2}\\mathrm{erfc}\\!\\left(\\frac{A}{\\sqrt{N_0}}\\right) = \\frac{3}{4}\\mathrm{erfc}\\!\\left(\\frac{A}{\\sqrt{N_0}}\\right)$.',
      why: '<strong>Chọn A ($3/4$):</strong> đúng hệ số khi $w_{\\min}=3, k=2$ (tăng $50\\%$ BER so với nhãn Gray!). Loại <strong>B ($1/2$)</strong> (giá trị cũ của mã Gray), loại <strong>C, D</strong> (tính sai $w_{\\min}$).'
    },

    // ================= CHƯƠNG 9 (14 Qs) =================
    {
      id: 'mcq-q25-9-1', chapter: 9, sectionId: '9.1', sources: ['Quiz 2025.1'], type: 'single',
      prompt: 'Khái niệm ISI là viết tắt của:',
      options: ['Inter Signaling Interference', 'Inter Symbol Interference', 'Inter Signal Interference', 'Inter System Interference'],
      correct: 1,
      explanation: 'Inter-Symbol Interference — nhiễu liên ký hiệu.',
      basis: 'Theo Chương 9 (Mục 9.1), ISI mô tả hiện tượng các <strong>ký hiệu (symbols)</strong> liền kề tràn đuôi chồng lấn lên nhau tại thời điểm lấy mẫu.',
      method: 'Dịch sát nghĩa tiếng Việt: "Nhiễu <em>liên ký hiệu</em>" = Inter-<strong>Symbol</strong> Interference.',
      why: '<strong>Chọn B:</strong> đúng cụm từ chuẩn quốc tế. Loại <strong>A, C, D</strong> vì dùng sai từ thay cho <em>Symbol</em>.'
    },
    {
      id: 'mcq-q25-9-2', chapter: 9, sectionId: '9.1', sources: ['Quiz 2025.1'], type: 'single',
      prompt: 'Nguyên nhân xảy ra hiện tượng ISI là:',
      options: ['Lọc phù hợp kênh truyền', 'Tần số quá cao', 'Tốc độ truyền dữ liệu quá nhanh (so với băng thông kênh)', 'Biên độ quá lớn'],
      correct: 2,
      explanation: 'Truyền ký hiệu quá nhanh trên kênh/bộ lọc giới hạn băng thông làm các xung giãn rộng theo thời gian và chồng lấn lên nhau.',
      basis: 'Theo nguyên lý bất định Fourier & tiêu chuẩn Nyquist (Mục 9.1 & 9.3), kênh có băng thông $B$ hữu hạn chỉ cho phép truyền tối đa tốc độ ký hiệu $R_s \\le 2B$ (băng cơ sở) mà không bị ISI.',
      method: 'Từ bất đẳng thức $R_s = 1/T > 2B$: khi tốc độ truyền ký hiệu vượt quá giới hạn băng thông kênh, chu kỳ $T$ quá hẹp trong khi xung vẫn bị giãn rộng do lọc → chồng lấn ISI chắc chắn xảy ra.',
      why: '<strong>Chọn C:</strong> nêu đúng nguyên nhân gốc rễ (truyền nhanh vượt giới hạn Nyquist của băng thông kênh). Loại <strong>A</strong> (lọc phù hợp giúp tối ưu SNR), <strong>B</strong> (tần số sóng mang cao không gây ISI), và <strong>D</strong> (biên độ lớn tăng SNR chứ không gây giãn xung).'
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
      explanation: 'A là biểu thức biến đổi tương đương của đáp ứng xung RRC (mẫu $1-(4\\alpha t/T)^2$); B là đáp ứng xung Raised Cosine (RC).',
      basis: 'Theo Mục 9.4, $H_{\\mathrm{RRC}}(f) = \\sqrt{X_{\\mathrm{RC}}(f)}$ có đơn vị căn bậc hai của $T$ nên đáp ứng xung $h_{\\mathrm{RRC}}(t)$ có thừa số <strong>$1/\\sqrt{T}$</strong> và mẫu số đặc trưng <strong>$1 - (4\\alpha t/T)^2$</strong> (gấp đôi hệ số $2$ của RC!).',
      method: 'Hai dấu hiệu nhận dạng siêu nhanh RRC so với RC:<br>• <strong>RC:</strong> mẫu $1 - (\\mathbf{2}\\alpha t/T)^2$ và có thừa số $\\mathrm{sinc}(t/T)$ thuần.<br>• <strong>RRC:</strong> mẫu $1 - (\\mathbf{4}\\alpha t/T)^2$, có hệ số $1/\\sqrt{T}$, chứa cả $(1+\\alpha)$ và $(1-\\alpha)$.',
      why: '<strong>Chọn A:</strong> duy nhất có mẫu $1 - (4\\alpha t/T)^2$, hệ số $\\frac{4\\alpha}{\\pi\\sqrt{T}}$ và điểm kỳ dị tại $t=\\pm\\frac{T}{4\\alpha}$. Loại <strong>B</strong> (đó là bộ lọc <strong>RC</strong>, không phải RRC!), loại <strong>C, D</strong> (các công thức nhiễu không khớp cả mẫu $4\\alpha$ lẫn $1/\\sqrt{T}$).'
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
      explanation: '$x(t_0 + iT) = \\delta[i]$ (bằng $1$ tại $i=0$ và $0$ tại mọi $i\\neq 0$).',
      basis: 'Theo tiêu chuẩn Nyquist miền thời gian (Mục 9.3), để triệt tiêu toàn bộ thành phần ISI trong $\\rho[n] = x[0]a[n] + \\sum_{i\\neq 0} x[i]a[n-i]$, cần $x(t_0 + iT) = \\delta[i]$.',
      method: 'Phân biệt ngay miền thời gian ($x(t_0+iT)=0,\\ i\\neq 0$) với miền tần số ($\\sum_n X(f-n/T)=T$) và định lý lấy mẫu ($f_s \\ge 2f_{\\max}$).',
      why: '<strong>Chọn B:</strong> diễn đạt chuẩn xác $x(t_0+iT)=0$ với mọi $i\\neq 0$. Loại <strong>A</strong> (không đủ để loại ISI), <strong>C</strong> (nhầm lẫn sai đơn vị giữa chu kỳ $T_s$ và tần số $f_s$), và <strong>D</strong> (không liên quan tiêu chuẩn Nyquist).'
    },
    {
      id: 'mcq-q25-9-5', chapter: 9, sectionId: '9.4', sources: ['Quiz 2025.1'], type: 'single',
      prompt: 'Đáp ứng xung của bộ lọc thông thấp lý tưởng tần số cắt $f_0$ trong miền thời gian là:',
      options: ['$e^{-j2\\pi f_0 t}$', '$\\frac{\\sin(\\pi t)}{\\pi t}$', '$h(t)=2f_0\\ (t=0);\\quad h(t)=\\frac{\\sin(2\\pi f_0 t)}{\\pi t}\\ (t\\neq 0)$', '$1\\ (t=0);\\ 0\\ (t\\neq 0)$'],
      correct: 2,
      explanation: '$\\mathcal{F}^{-1}\\{\\mathrm{rect}(f/(2f_0))\\} = 2f_0\\,\\mathrm{sinc}(2f_0 t)$.',
      basis: 'Biến đổi Fourier ngược của hàm chữ nhật lý tưởng $H(f) = 1$ trên $[-f_0, f_0]$ ($0$ ngoài) là $h(t) = \\int_{-f_0}^{f_0} e^{j2\\pi f t}\\,df$.',
      method: 'Tính trực tiếp: $h(t) = \\left[\\frac{e^{j2\\pi f t}}{j2\\pi t}\\right]_{-f_0}^{f_0} = \\frac{e^{j2\\pi f_0 t}-e^{-j2\\pi f_0 t}}{2j\\cdot\\pi t} = \\frac{\\sin(2\\pi f_0 t)}{\\pi t}$. Tại $t=0$: $h(0) = \\int_{-f_0}^{f_0} 1\\,df = 2f_0$.',
      why: '<strong>Chọn C:</strong> đúng cả nhánh $t\\neq 0$ lẫn giá trị giới hạn tại $t=0$. Loại <strong>A</strong> (hàm mũ phức, không thực), <strong>B</strong> (thiếu tần số cắt $f_0$), và <strong>D</strong> (đó là hàm rời rạc $\\delta[n]$, không phải đáp ứng xung LPF liên tục).'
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
      explanation: 'Vừa không nhân quả (tồn tại với $t<0$) vừa có bờ dốc cắt thẳng đứng không thực thi được bằng phần cứng.',
      basis: 'Theo Mục 9.4, $h(t) = 2f_0\\mathrm{sinc}(2f_0 t)$ khác $0$ với mọi $t \\in (-\\infty, +\\infty)$ (kể cả $t < 0$ → không nhân quả!) và đáp ứng tần số nhảy bậc từ $1$ về $0$ tức thời (sườn cắt thẳng đứng vô hạn).',
      method: 'Tìm 2 rào cản vật lý bất khả thi của bộ lọc lý tưởng: 1 ở miền thời gian (không nhân quả, $t<0$) và 1 ở miền tần số (sườn cắt vô hạn).',
      why: '<strong>Chọn A, D:</strong> nêu chính xác cả hai rào cản vật lý. Loại <strong>B</strong> (ngược hoàn toàn sự thật — LPF lý tưởng <em>không</em> nhân quả) và <strong>C</strong> (ta có thể đặt $f_0$ lớn tùy ý, không phải do hẹp).'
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
      explanation: '$20\\log_{10}(1/\\sqrt{2}) \\approx -3\\;\\mathrm{dB}$ (công suất giảm còn một nửa).',
      basis: 'Theo định nghĩa băng thông $3\\;\\mathrm{dB}$ (nửa công suất, Mục 10.1): công suất tỉ lệ $|H(f)|^2$, nên $|H(f_c)|^2 = \\frac{1}{2}|H_{\\max}|^2 \\iff |H(f_c)| = \\frac{1}{\\sqrt{2}}|H_{\\max}|$.',
      method: 'Kiểm tra dB: $10\\log_{10}(1/2) = 20\\log_{10}(1/\\sqrt{2}) \\approx -3.01\\;\\mathrm{dB}$.',
      why: '<strong>Chọn D:</strong> đúng chính xác mức suy giảm biên độ $1/\\sqrt{2} \\approx 0.707$. Loại <strong>A, C</strong> (tại tần số cắt vẫn còn 50% công suất chứ không bằng 0) và <strong>B</strong> (tần số cắt là thông số của bộ lọc, độc lập tín hiệu vào).'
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
      explanation: 'Cặp bộ lọc RRC phát + thu tạo đáp ứng tổng Raised Cosine triệt tiêu ISI.',
      basis: 'Theo Mục 9.4, đặt bộ lọc RRC giống nhau ở cả phía phát lẫn phía thu tạo nên đáp ứng tổng thể $X(f) = H_{\\mathrm{RRC}}(f)\\cdot H_{\\mathrm{RRC}}(f) = X_{\\mathrm{RC}}(f)$ vừa triệt tiêu ISI vừa là bộ lọc phối hợp tối ưu SNR.',
      method: 'Gắn từ khóa RRC/RC với bài toán chính của Chương 9: <strong>chống ISI</strong>.',
      why: '<strong>Chọn B:</strong> đúng mục đích ứng dụng chuẩn của RRC. Loại <strong>A, D</strong> (các phát biểu tuyệt đối sai — không giảm "tất cả" nhiễu trong dải thông) và <strong>C</strong> (bộ lọc không dùng để tăng thành phần tần số thấp).'
    },
    {
      id: 'mcq-q25-9-9', chapter: 9, sectionId: '9.3', sources: ['Quiz 2025.1'], type: 'single',
      prompt: 'Cho $x(t)=p(t)*h(t)$ với $h(t)=p(T-t)$. Giá trị tần số cực đại tối thiểu $f_{\\max}(x)$ để tránh ISI là:',
      options: ['$1/(4T)$', '$1/(3T)$', '$< 1/(2T)$', '$1/(2T)$'],
      correct: 3,
      explanation: 'Theo tiêu chuẩn Nyquist, cần $f_{\\max} \\ge \\frac{1}{2T}$ (giá trị tối thiểu là $\\frac{1}{2T}$).',
      basis: 'Theo phân tích 3 trường hợp tiêu chuẩn Nyquist (Mục 9.3): nếu $f_{\\max} < \\frac{1}{2T}$ thì các bản sao dịch $n/T$ để lại khoảng trống $=0 \\neq T$ nên chắc chắn bị ISI. Phải có $f_{\\max} \\ge \\frac{1}{2T}$.',
      method: 'Tìm cận dưới (giá trị tối thiểu) của bất đẳng thức $f_{\\max} \\ge \\frac{1}{2T}$ → đúng bằng $\\frac{1}{2T}$ (tương ứng LPF lý tưởng $\\alpha=0$).',
      why: '<strong>Chọn D ($1/(2T)$):</strong> là giới hạn băng thông băng cơ sở tối thiểu của Nyquist. Loại <strong>A, B, C</strong> vì tất cả đều nhỏ hơn $\\frac{1}{2T}$ nên chắc chắn gây ISI.'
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
      explanation: '$\\sum_{n=-\\infty}^{\\infty} X(f - n/T) = T$.',
      basis: 'Theo định lý tổng Poisson (Mục 9.3), $x(iT) = \\delta[i] \\iff \\sum_{n=-\\infty}^{\\infty} X\\!\\left(f - \\frac{n}{T}\\right) = T,\\;\\forall f\\in\\mathbb{R}$.',
      method: 'Đọc từng cụm khóa: miền <em>tần số</em> (loại D), bước dịch <em>$1/T$</em>, tổng bằng <em>hằng số $T$</em>.',
      why: '<strong>Chọn A:</strong> diễn đạt chuẩn xác điều kiện cần và đủ của Nyquist. Loại <strong>B</strong> (chỉ là một nghiệm đặc biệt $\\alpha=0$, thiếu điều kiện tổng quát), <strong>C</strong> (chỉ nói băng giới hạn, không đảm bảo không ISI — ví dụ RC $\\alpha>0$ vẫn có phổ vượt quá $1/(2T)$!), và <strong>D</strong> (không phải điều kiện tần số).'
    },
    {
      id: 'mcq-q25-9-11', chapter: 9, sectionId: '9.4', sources: ['Quiz 2025.1'], type: 'single',
      prompt: 'Bộ lọc Raised Cosine có tốc độ ký hiệu $R=1/T=2\\;\\mathrm{MHz}$, hệ số uốn $\\alpha=0.25$. Băng thông dải cơ sở tuyệt đối là:',
      options: ['$1\\;\\mathrm{MHz}$', '$1.25\\;\\mathrm{MHz}$', '$2\\;\\mathrm{MHz}$', '$2.25\\;\\mathrm{MHz}$'],
      correct: 1,
      explanation: '$B = \\frac{1+\\alpha}{2T} = \\frac{1+0.25}{2}\\times 2 = 1.25\\;\\mathrm{MHz}$.',
      basis: 'Theo Mục 9.4, băng thông một phía (băng cơ sở tuyệt đối) của bộ lọc Raised Cosine / RRC với tốc độ ký hiệu $R_s = 1/T$ và roll-off $\\alpha$ là $B = \\frac{1+\\alpha}{2T} = \\frac{R_s(1+\\alpha)}{2}$.',
      method: 'Thay trực tiếp $R_s = 2\\;\\mathrm{MHz},\\ \\alpha = 0.25$: $B = \\frac{2 \\times (1 + 0.25)}{2} = 1.25\\;\\mathrm{MHz}$.',
      why: '<strong>Chọn B ($1.25\\;\\mathrm{MHz}$):</strong> đúng công thức băng cơ sở. Loại <strong>A ($1\\;\\mathrm{MHz}$)</strong> vì quên $(1+\\alpha)$; loại <strong>C, D</strong> vì quên chia $2$ (hoặc nhầm công thức băng thông thông dải $R_s(1+\\alpha) = 2.5\\;\\mathrm{MHz}$).'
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
      explanation: '$\\sqrt{X_{\\mathrm{RC}}(f)}\\cdot\\sqrt{X_{\\mathrm{RC}}(f)} = X_{\\mathrm{RC}}(f)$ vừa triệt tiêu ISI vừa khớp Matched Filter.',
      basis: 'Theo Mục 9.4, ta cần giải đồng thời 2 phương trình: $P(f)Q(f) = X_{\\mathrm{RC}}(f)$ (không ISI) và $Q(f) = P^*(f)$ (tối ưu SNR theo Matched Filter Mục 6.2). Nghiệm duy nhất là $P(f) = Q(f) = \\sqrt{X_{\\mathrm{RC}}(f)}$.',
      method: 'Nhận diện cặp mục tiêu kép khi tách RC → RRC + RRC: <strong>(1) Zero-ISI + (2) Tối ưu SNR (Matched Filter)</strong>.',
      why: '<strong>Chọn C:</strong> nêu chính xác cả hai mục tiêu tối ưu hóa mà RRC đạt được. Loại <strong>A, B, D</strong> vì nếu dồn RC sang một đầu thì phía thu không còn là bộ lọc phối hợp với xung phát (mất tính tối ưu SNR!).'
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
      basis: 'Kết hợp 3 lý thuyết: (1) Mục 9.4: chỉ RC thỏa Nyquist, còn 1 bộ RRC đơn lẻ không thỏa; (2) Mục 9.2: tam giác tích chập $P_T * P_T$ trên $[0, 2T]$ bằng $0$ tại mọi mốc $kT\\ (k\\neq 1)$; (3) Mục 2.6: $|Ae^{j\\phi}|^2 = A^2 \\implies P=A^2,\\ E=\\infty$.',
      method: 'Kiểm tra từng mệnh đề độc lập: (B) $y(T+iT)=0\\ \\forall i\\neq 0$ ✓; (C) $\\frac{1}{T_0}\\int A^2 dt = A^2$ ✓; (D) $\\int_{-\\infty}^\\infty A^2 dt = \\infty$ (sai!); (A) vì bản gốc Quiz viết "(RRC)" nên chặt chẽ toán học là <strong>sai</strong>.',
      why: '<strong>Chọn B, C:</strong> chắc chắn đúng toán học 100%. Loại <strong>D</strong> (nhầm năng lượng với công suất) và cảnh giác <strong>A</strong> do lỗi đánh máy trộn lẫn RC/RRC trong ảnh gốc Quiz 2025.1.',
      pdfErrataNote: 'Quiz 2025.1 (Ch 9 Q13) đánh dấu chọn cả A dù trong ngoặc viết "(RRC)" — cẩn thận lỗi đánh máy này trong đề gốc!'
    },
    {
      id: 'mcq-q25-9-14', chapter: 9, sectionId: '9.4', sources: ['Quiz 2025.1'], type: 'single',
      prompt: 'Băng thông băng cơ sở của bộ lọc thông thấp lý tưởng cho tốc độ ký hiệu $1/T$ là:',
      options: ['$\\frac{1+\\alpha}{2T}$', '$\\frac{1+\\alpha}{T}$', '$\\frac{1}{T}$', '$\\frac{1}{2T}$'],
      correct: 3,
      explanation: 'Khi $\\alpha=0$ (LPF lý tưởng), $B = \\frac{1}{2T}$.',
      basis: 'Theo Mục 9.3 & 9.4, LPF lý tưởng Nyquist tương ứng trường hợp roll-off $\\alpha = 0$, đạt băng thông băng cơ sở tối thiểu $B_{\\min} = \\frac{1}{2T}$.',
      method: 'Thay $\\alpha = 0$ vào công thức $B = \\frac{1+\\alpha}{2T}$ được $\\frac{1}{2T}$.',
      why: '<strong>Chọn D ($1/(2T)$):</strong> đúng băng thông Nyquist tối thiểu. Loại <strong>A</strong> (công thức RC tổng quát còn $\\alpha$), <strong>B</strong> (băng thông thông dải RC), và <strong>C</strong> (băng thông thông dải lý tưởng hoặc búp chính NRZ).'
    },

    // ================= CHƯƠNG 10 (15 Qs) =================
    {
      id: 'mcq-q25-10-1', chapter: 10, sectionId: '10.1', sources: ['Quiz 2025.1'], type: 'single',
      prompt: 'Số chiều không gian tín hiệu của điều chế $m$-PAM là:',
      options: ['$1$', '$2$', '$3$', '$4$'],
      correct: 0,
      explanation: '$m$-PAM chỉ dùng một xung cơ sở nên $\\dim=1$.',
      basis: 'Theo Mục 10.1 & 10.4, mọi ký hiệu $m$-PAM đều có dạng $s_i(t) = a_i p(t)$, tức chỉ là bội số thực của duy nhất một hàm cơ sở $b_1(t) = p(t)/\\sqrt{E_p}$.',
      method: 'Đếm số hàm cơ sở trực chuẩn độc lập cần thiết để biểu diễn mọi $s_i(t)$ trong chùm → chỉ $1$.',
      why: '<strong>Chọn A ($1$):</strong> mọi $m$-PAM ($2, 4, 8, 16$-PAM...) đều 1 chiều. Loại <strong>B, C, D</strong> (tăng số mức $m$ chỉ thêm điểm trên trục số 1D, không tăng số chiều!).'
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
      explanation: 'Time jitter / clock jitter là sai lệch vị trí theo trục thời gian.',
      basis: 'Theo Mục 10.2 (Biểu đồ mắt), <strong>time jitter</strong> (rung pha thời gian) biểu hiện qua sự nhòe ngang tại các điểm cắt trục 0 (zero crossings), phản ánh độ dao động của đồng hồ lấy mẫu.',
      method: 'Dịch nghĩa từ khóa "Time" (thời gian) + "Jitter" (rung/dao động) → sai lệch ngẫu nhiên theo trục thời gian.',
      why: '<strong>Chọn B:</strong> đúng định nghĩa time jitter. Loại <strong>A, D</strong> (thuộc trục biên độ/công suất) và <strong>C</strong> (méo pha tuyến tính chỉ tạo độ trễ nhóm hằng số, không gây dao động ngẫu nhiên).'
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
      explanation: 'Tín hiệu điều chế tuyến tính có dạng $s(t)=\\sum a[n]p(t-nT)$ (băng cơ sở) hoặc nhân thêm sóng mang $\\cos(2\\pi f_0 t)$.',
      basis: 'Theo Mục 3.8 & 10.5, phép điều chế tuyến tính tuân theo nguyên lý xếp chồng: nếu thay chuỗi ký hiệu $a[n]$ bằng $\\alpha a_1[n] + \\beta a_2[n]$ thì dạng sóng phát biến thành $\\alpha s_1(t) + \\beta s_2(t)$ (gồm PAM, ASK, PSK, QAM).',
      method: 'Nhận diện dạng tổng tuyến tính $s(t) = \\sum_n a[n]p(t-nT)$ (phức hợp hoặc thực) để phân biệt với điều chế phi tuyến như FSK ($\\cos(2\\pi f_n t)$).',
      why: '<strong>Chọn A:</strong> mô tả đúng tính chất xếp chồng tuyến tính. Loại <strong>B</strong> (đó là FSK/FM — phi tuyến!), <strong>C</strong> (bác bỏ ngay bởi PAM/ASK/QAM có biên độ thay đổi), và <strong>D</strong> (điều chế số dùng phổ biến nhất).'
    },
    {
      id: 'mcq-q25-10-4', chapter: 10, sectionId: '10.5', sources: ['Quiz 2025.1'], type: 'multi',
      prompt: 'Phương pháp nào thuộc loại điều chế tuyến tính?',
      options: ['PAM', 'ASK', 'PSK', 'FSK'],
      correct: [0, 1, 2],
      explanation: 'PAM, ASK, PSK (và QAM) đều là điều chế tuyến tính; FSK là điều chế phi tuyến.',
      basis: 'Theo bảng phân loại Mục 3.8 & 10.5: PAM ($a[n]p(t)$), ASK ($a[n]p(t)\\cos$), PSK ($\\mathrm{Re}\\{e^{j\\phi[n]}p(t)e^{j2\\pi f_0 t}\\}$) đều biểu diễn tuyến tính qua biên độ phức ký hiệu; riêng FSK đưa dữ liệu vào tần số bên trong hàm $\\cos(2\\pi f[n] t)$ nên <strong>phi tuyến</strong>.',
      method: 'Kiểm tra phép cộng: $\\cos(2\\pi f_1 t) + \\cos(2\\pi f_2 t) \\neq \\cos(2\\pi (f_1+f_2)t)$ → loại ngay FSK!',
      why: '<strong>Chọn A, B, C (PAM, ASK, PSK):</strong> cả ba đều là điều chế tuyến tính (tương thích biểu diễn đường bao phức). Loại <strong>D (FSK)</strong> vì phi tuyến.'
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
      explanation: 'Điều chế băng cơ sở không nâng phổ lên sóng mang cao tần ($f_0=0$).',
      basis: 'Theo Mục 3.8 & 10.1, truyền thông băng tần cơ sở (NRZ, RZ, Manchester, $m$-PAM) có phổ tập trung quanh tần số $f_0 = 0\\;\\mathrm{Hz}$, không nhân sóng mang $\\cos(2\\pi f_0 t)$.',
      method: 'Đối lập Baseband ($f_0 = 0$, quanh DC) với Passband ($f_0 \\gg B$, quanh sóng mang cao tần).',
      why: '<strong>Chọn C:</strong> định nghĩa chuẩn của điều chế băng cơ sở. Loại <strong>A, B</strong> (đặc trưng của điều chế thông dải / PSK) và <strong>D</strong> (baseband dùng rất phổ biến trong truyền số có dây như Ethernet, USB).'
    },
    {
      id: 'mcq-q25-10-6', chapter: 10, sectionId: '10.2', sources: ['Quiz 2025.1'], type: 'single',
      prompt: 'Đồ thị mắt (Eye diagram) cung cấp thông tin về:',
      options: ['Phương thức / bậc điều chế', 'Sự thay đổi thời gian (jitter)', 'Tỷ số tín hiệu trên nhiễu (SNR)', 'Tất cả các đáp án đều đúng'],
      correct: 3,
      explanation: 'Cả 3 thông tin đều quan sát được trực tiếp trên biểu đồ mắt.',
      basis: 'Theo bảng đọc biểu đồ mắt Mục 10.2: số mắt dọc = $m-1$ (bậc điều chế), độ nhòe điểm cắt 0 = jitter, độ mở dọc = noise margin / SNR.',
      method: 'Kiểm tra từng mục: A (số mắt), B (độ mở ngang/điểm cắt 0), C (độ mở dọc) — cả ba đều đọc trực tiếp được!',
      why: '<strong>Chọn D (Tất cả đều đúng):</strong> biểu đồ mắt phản ánh đồng thời bậc điều chế, mức độ jitter lẫn SNR/ISI.'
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
      explanation: 'Độ mở mắt lớn đồng nghĩa biên độ dự trữ nhiễu cao và ISI thấp.',
      basis: 'Theo Mục 10.2, độ mở đứng lớn nghĩa là khoảng cách từ mức tín hiệu tới ngưỡng quyết định rộng (chống nhiễu tốt, ít ISI); độ mở ngang lớn nghĩa là chịu được sai số đồng bộ rộng.',
      method: 'Ghi nhớ trực giác: mắt <em>càng mở to và rõ</em> → chất lượng đường truyền <em>càng tốt</em>; mắt <em>khép dần</em> → sắp xảy ra lỗi bit!',
      why: '<strong>Chọn B:</strong> diễn đạt đúng ý nghĩa tốt của mắt mở rộng. Loại <strong>C, D</strong> (các hiện tượng xấu làm mắt <em>khép lại</em>) và <strong>A</strong> (mắt mở to chủ yếu do ít méo ISI/nhiễu chứ không phải biên độ vượt định mức).'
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
      explanation: '$m$-ASK chỉ truyền trên 1 chiều biên độ (dễ nhiễu và lãng phí 1 chiều Q trực giao) với băng thông gấp đôi $m$-PAM.',
      basis: 'Theo Mục 10.5, $m$-ASK chỉ dùng 1 chiều $\\cos(2\\pi f_0 t)$ nên chịu suy hao fading biên độ trực tiếp và có hiệu suất phổ $\\eta_{\\mathrm{ASK}} = \\frac{k}{1+\\alpha}$ — chỉ bằng một nửa $m$-PAM và kém xa $m$-QAM cùng công suất.',
      method: 'Loại hai phát biểu phóng đại/sai: B nói "lớn hơn <em>rất nhiều lần</em>" (thực ra chỉ gấp 2 lần PAM, và <em>bằng</em> $m$-PSK!) và C nói "không thực hiện được" (thực tế OOK vẫn dùng trong cáp quang/điều khiển RF giá rẻ!).',
      why: '<strong>Chọn A, D:</strong> nêu chính xác hai nhược điểm kỹ thuật khiến $m$-ASK nhường chỗ cho PSK/QAM. Loại <strong>B, C</strong> vì phóng đại hoặc sai thực tế.'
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
      explanation: 'Cả 4 đều là các thông số kinh điển của đồ thị mắt.',
      basis: 'Theo bảng thông số biểu đồ mắt trong giáo trình (Mục 10.2), cả 4 đại lượng (méo đỉnh, biên dự trữ nhiễu, độ nhòe zero crossings, độ mở đứng/ngang) đều là các thước đo chuẩn.',
      method: 'Đối chiếu trực tiếp từng thuật ngữ tiếng Anh/Việt trên hình vẽ biểu đồ mắt chuẩn của giáo trình IT4593.',
      why: '<strong>Chọn cả A, B, C, D:</strong> tất cả đều là đặc trưng chuẩn xác đọc trực tiếp từ biểu đồ mắt.'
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
      explanation: '4-PAM có $k=2$, băng cơ sở $B=\\frac{R_s(1+\\alpha)}{2}=\\frac{R_b(1+\\alpha)}{4} \\implies R_b=\\frac{4B}{1+\\alpha},\\ \\eta=\\frac{4}{1+\\alpha}$.',
      basis: 'Theo Mục 10.4, hiệu suất phổ của $m$-PAM (băng cơ sở) với RRC roll-off $\\alpha$ là $\\eta_{m\\text{-PAM}} = \\frac{2k}{1+\\alpha}$, trong đó $k = \\log_2 m$ và $R_b = \\eta B$.',
      method: 'Thay $m = 4 \\implies k = \\log_2 4 = 2$: $\\eta = \\frac{2\\times 2}{1+\\alpha} = \\frac{4}{1+\\alpha} \\implies R_b = \\frac{4B}{1+\\alpha}$.',
      why: '<strong>Chọn B:</strong> đúng công thức 4-PAM băng cơ sở. Loại <strong>A</strong> (công thức của 2-PAM hoặc 4-PSK thông dải!), loại <strong>C</strong> (nhầm $(1+\\alpha)$ lên tử), và <strong>D</strong> (công thức của 2-PSK/2-ASK thông dải).'
    },
    {
      id: 'mcq-q25-10-11', chapter: 10, sectionId: '10.2', sources: ['Quiz 2025.1'], type: 'single',
      prompt: 'Độ mở theo phương đứng (vertical opening) của biểu đồ mắt phản ánh trực tiếp điều gì?',
      options: ['Timing jitter', 'Tốc độ chuyển mức', 'Khả năng chống nhiễu (liên quan SNR và dự trữ nhiễu)', 'Méo tại zero crossings'],
      correct: 2,
      explanation: 'Khoảng mở dọc tại thời điểm lấy mẫu chính là noise margin (biên dự trữ nhiễu).',
      basis: 'Theo Mục 10.2, trục tung của biểu đồ mắt biểu diễn <strong>biên độ tín hiệu</strong>, nên khoảng hở theo phương đứng đo khoảng cách an toàn từ biên độ thực tới ngưỡng quyết định.',
      method: 'Gắn đúng trục tọa độ: phương <strong>đứng (biên độ)</strong> ↔ <em>chống nhiễu / SNR / noise margin</em>; phương <strong>ngang (thời gian)</strong> ↔ <em>timing jitter / đồng bộ</em>.',
      why: '<strong>Chọn C:</strong> khớp hoàn toàn với ý nghĩa vật lý của trục đứng. Loại <strong>A, D</strong> (liên quan phương ngang) và <strong>B</strong> (phản ánh qua độ dốc sườn mắt).'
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
      explanation: '$\\eta = \\frac{2\\log_2 m}{1+\\alpha}$ tăng khi $m$ tăng, nhưng khoảng cách các mức sít lại làm BER tăng.',
      basis: 'Theo quy luật đánh đổi phổ – công suất của $m$-PAM (Mục 10.4): $\\eta = \\frac{2\\log_2 m}{1+\\alpha}$ tăng theo $\\log_2 m$, còn $\\mathrm{SER} = \\frac{m-1}{m}\\mathrm{erfc}\\!\\left(\\sqrt{\\frac{3\\log_2 m}{m^2-1}\\frac{E_b}{N_0}}\\right)$ tăng mạnh vì mẫu $m^2-1$ tăng theo bình phương.',
      method: 'Kiểm tra hai đại lượng khi $m \\uparrow$: (1) $\\eta \\propto \\log_2 m \\uparrow$; (2) $\\frac{3\\log_2 m}{m^2-1} \\downarrow \\implies \\mathrm{erfc}(\\cdot) \\uparrow \\implies$ BER tăng (độ tin cậy giảm!).',
      why: '<strong>Chọn C:</strong> thể hiện đúng quy luật đánh đổi kinh điển "tăng hiệu suất phổ phải trả giá bằng độ tin cậy (hoặc SNR cao hơn)". Loại <strong>A, B, D</strong>.'
    },
    {
      id: 'mcq-q25-10-13', chapter: 10, sectionId: '10.4', sources: ['Quiz 2025.1'], type: 'single',
      prompt: 'Hệ thống $m$-PAM dùng bộ lọc cos nâng (roll-off $\\alpha$, $k=\\log_2 m$). Công thức hiệu suất sử dụng phổ $\\eta$ là:',
      options: ['$2k$', '$\\frac{k}{1+\\alpha}$', '$\\frac{2k}{1+\\alpha}$', '$\\frac{k}{2(1+\\alpha)}$'],
      correct: 2,
      explanation: '$\\eta_{m\\text{-PAM}} = \\frac{R_b}{B} = \\frac{k/T}{(1+\\alpha)/(2T)} = \\frac{2k}{1+\\alpha}$.',
      basis: 'Theo Mục 10.4: tốc độ bit $R_b = k/T$, băng thông băng cơ sở RRC/RC là $B = \\frac{1+\\alpha}{2T}$, do đó $\\eta = R_b / B$.',
      method: 'Lấy tỉ số và rút gọn $T$: $\\frac{k/T}{(1+\\alpha)/(2T)} = \\frac{2k}{1+\\alpha}$. Kiểm chứng với 2-PAM lý tưởng ($k=1, \\alpha=0$): $\\eta = 2\\;\\mathrm{bps/Hz}$ ✓!',
      why: '<strong>Chọn C ($\\frac{2k}{1+\\alpha}$):</strong> công thức chuẩn của $m$-PAM băng cơ sở. Loại <strong>A</strong> (thiếu $(1+\\alpha)$), <strong>B</strong> (đó là công thức thông dải $m$-ASK / $m$-PSK), và <strong>D</strong> (sai hệ số 4 lần).'
    },
    {
      id: 'mcq-q25-10-14', chapter: 10, sectionId: '4.3', sources: ['Quiz 2025.1'], type: 'multi',
      prompt: 'Trên $[0,4]$, cho $s_1=\\frac{1}{2}$ ($[0,2)$) và $-\\frac{1}{2}$ ($[2,4)$); $s_2=\\frac{1}{2}$ ($[0,4)$); $s_3=\\frac{1}{2}$ ($[0,1]\\cup[2,3]$) và $-\\frac{1}{2}$ ($[1,2]\\cup[3,4]$). Chọn phát biểu ĐÚNG:',
      options: ['$E_{s_1}=1$', '$s_1, s_2, s_3$ đôi một trực giao nhau', '$E_{s_3}=1$', '$E_{s_2}=1$'],
      correct: [0, 1, 2, 3],
      explanation: 'Mỗi tín hiệu có năng lượng $\\int_0^4 (\\pm 1/2)^2 dt = 1$ và tích vô hướng từng đôi đều bằng $0$.',
      basis: 'Theo định nghĩa trực chuẩn Mục 4.3: ba hàm Walsh–Hadamard trên $[0, 4]$ với biên độ $\\pm 1/2$ có bình phương luôn bằng $1/4$.',
      method: 'Biểu diễn từng hàm bằng vector dấu trên 4 đoạn đơn vị $[0,1],[1,2],[2,3],[3,4]$:<br>• $s_1 = \\frac{1}{2}(+1, +1, -1, -1) \\implies E=\\frac{4}{4}=1$.<br>• $s_2 = \\frac{1}{2}(+1, +1, +1, +1) \\implies E=1$.<br>• $s_3 = \\frac{1}{2}(+1, -1, +1, -1) \\implies E=1$.<br>Tính tích vô hướng 3 cặp: $\\langle s_1,s_2\\rangle = \\frac{1+1-1-1}{4}=0$; $\\langle s_1,s_3\\rangle = \\frac{1-1-1+1}{4}=0$; $\\langle s_2,s_3\\rangle = \\frac{1-1+1-1}{4}=0$.',
      why: '<strong>Chọn cả A, B, C, D:</strong> bộ 3 tín hiệu thực chất là một hệ trực chuẩn hoàn chỉnh (3 hàm cơ sở trực chuẩn!).'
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
      explanation: 'Cả A và D đều là chuỗi Gray 2-bit hợp lệ; $P_s=\\frac{3}{4}\\mathrm{erfc}(\\alpha/\\sqrt{N_0})$ và $P_b\\approx P_s/2$.',
      basis: 'Theo Mục 8.3 & 10.4: mọi dãy 4 nhãn 2-bit phân biệt có $d_H=1$ giữa các mức kề đều là Gray hợp lệ; với $4$-PAM ($k=2$), $P_s = \\frac{3}{4}\\mathrm{erfc}(\\alpha/\\sqrt{N_0})$ và xấp xỉ Gray $P_b \\approx P_s / k = P_s / 2$.',
      method: 'Kiểm tra khoảng cách Hamming: (A) <code>00-01-11-10</code> có $d_H = 1, 1, 1$ ✓; (D) <code>00-10-11-01</code> (đảo 2 bit của A) cũng có $d_H = 1, 1, 1$ ✓. Chia $P_s$ cho $k=2$: $\\frac{3}{4}\\div 2 = \\frac{3}{8}$ ✓.',
      why: '<strong>Chọn cả A, B, C, D:</strong> cả bốn phát biểu đều hoàn toàn chính xác toán học.'
    },

    // ================= CHƯƠNG 11 (13 Qs) =================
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
      basis: 'Theo định nghĩa hình học $m$-PSK (Mục 11.3 & 11.4): một chùm tín hiệu là $m$-PSK khi và chỉ khi tất cả $m$ điểm nằm <strong>cách đều nhau trên cùng một đường tròn</strong> tâm gốc (cùng mô-đun $|s_k| = \\text{const}$, góc pha cách đều $2\\pi/m$).',
      method: 'Kiểm tra từng chùm trong mặt phẳng phức:<br>• (A) $|s_k|=A$, bước pha $2\\pi/8 \\implies$ <strong>8-PSK</strong>.<br>• (B) $|s_k|=A$, bước pha $2\\pi/16 \\implies$ <strong>16-PSK</strong>.<br>• (C) Biên độ $A_k$ thay đổi còn pha cố định $\\pi/6 \\implies$ <strong>8-ASK</strong> (loại!).<br>• (D) Liệt kê 4 điểm: $(-1-j), (-1+j), (1-j), (1+j)$ → đều có $|s|=\\sqrt{2}$ và pha $\\pi/4, 3\\pi/4, 5\\pi/4, 7\\pi/4$ cách đều $\\pi/2 \\implies$ <strong>4-PSK (QPSK)!</strong>',
      why: '<strong>Chọn A, B, D:</strong> đặc biệt chú ý D là dạng biểu diễn tọa độ vuông của QPSK/4-PSK (chỉ $m=4$ mới vừa là 4-PSK vừa là 4-QAM!). Loại <strong>C</strong> vì thay đổi biên độ.',
      pdfErrataNote: 'Trong Quiz 2025.1 (Ch 11 Q1), sinh viên chỉ chọn A, B mà bỏ sót D (QPSK).'
    },
    {
      id: 'mcq-q25-11-2', chapter: 11, sectionId: '11.1', sources: ['Quiz 2025.1'], type: 'single',
      prompt: 'BPSK (2-PSK) điều chế bao nhiêu bit trên mỗi ký hiệu?',
      options: ['$2$', '$1$', '$8$', '$4$'],
      correct: 1,
      explanation: '$\\log_2 2 = 1\\;\\mathrm{bit/ký\\ hiệu}$.',
      basis: 'Theo Mục 3.3 & 11.1, BPSK (Binary PSK = 2-PSK) có $m = 2$ pha ($0$ và $\\pi$) nên số bit/ký hiệu $k = \\log_2 2 = 1$.',
      method: 'Áp dụng công thức $k = \\log_2 m$ với $m = 2$.',
      why: '<strong>Chọn B ($1$):</strong> chữ "B" (Binary) trong BPSK nghĩa là nhị phân (1 bit/ký hiệu). Loại <strong>A ($2$ — QPSK), C ($8$), D ($4$ — 16-PSK)</strong>.'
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
      explanation: 'Điều chế không làm giảm băng thông (D sai). Về vật lý cả A, B, C đều đúng; trong quiz C11 dùng B (còn một số đề CK dùng C "Cho phép sử dụng ăng-ten khả thi").',
      basis: 'Theo Mục 1.4, điều chế mang lại 3 lợi ích cốt lõi: (1) Ghép nhiều người dùng riêng biệt qua FDM; (2) Truyền tín hiệu đi xa trong dải tần phù hợp; (3) Giảm kích thước ăng-ten ($\\ell \\approx \\lambda/4 \\propto 1/f_c$). Ngược lại, điều chế thông dải làm <strong>tăng gấp đôi</strong> băng thông!',
      method: 'Loại ngay D (sai tuyệt đối về vật lý). Với đề gốc Quiz 2025.1 Ch 11 Q3, đáp án được chấm chuẩn là B (còn ở đề CK 2023.1–2023.2 câu tương tự chọn C).',
      why: '<strong>Chọn B:</strong> đúng vai trò của điều chế trong truyền thông khoảng cách xa (lưu ý ghi nhớ cả 3 mục đích hợp lệ A, B, C khi gặp biến thể câu hỏi ở các kỳ thi).'
    },
    {
      id: 'mcq-q25-11-4', chapter: 11, sectionId: '11.1', sources: ['Quiz 2025.1'], type: 'single',
      prompt: '$m$-PSK thuộc loại điều chế nào?',
      options: ['Điều chế thông cao', 'Điều chế thông dải', 'Điều chế thông thấp', 'Điều chế chặn dải'],
      correct: 1,
      explanation: '$m$-PSK dịch phổ lên quanh tần số sóng mang $\\pm f_0$ nên là điều chế thông dải (bandpass/passband).',
      basis: 'Theo Mục 3.8 & 11.1, tín hiệu $m$-PSK có dạng $A p(t)\\cos(2\\pi f_0 t + \\phi_i)$ với $f_0 > B_{\\mathrm{bb}}$ nên phổ tập trung quanh dải tần $\\pm f_0$ (gọi là <em>thông dải / passband</em>).',
      method: 'Nhận diện có sóng mang $\\cos(2\\pi f_0 t)$ → <strong>Thông dải</strong> (khác PAM không sóng mang → <em>thông thấp / baseband</em>).',
      why: '<strong>Chọn B (Điều chế thông dải):</strong> đúng bản chất phổ quanh $\\pm f_0$. Loại <strong>A, D</strong> (tên loại bộ lọc không phải phân loại điều chế) và <strong>C</strong> (băng cơ sở như $m$-PAM).'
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
      explanation: 'Các hàm cơ sở trực chuẩn vừa trực giao vừa sinh toàn bộ không gian qua tổ hợp tuyến tính.',
      basis: 'Theo Mục 4.3, cơ sở trực chuẩn $\\mathcal{B}$ của không gian tín hiệu $\\mathcal{S}$ gồm tập tối tiểu các hàm trực giao, chuẩn hóa đơn vị sao cho $\\mathcal{S} = \\mathrm{span}(\\mathcal{B})$.',
      method: 'Kiểm tra hai tính chất cốt lõi: (1) Đầy đủ chiều (không thể bỏ bớt — loại A); (2) Trực giao & chuẩn đơn vị (loại C).',
      why: '<strong>Chọn B:</strong> đúng định nghĩa cơ sở trực giao/trực chuẩn trong IT4593. Loại <strong>A</strong> (tập con thực sự bị thiếu chiều, không sinh nổi toàn bộ $\\mathcal{S}$) và <strong>C</strong> (bắt buộc trực giao để bảo toàn năng lượng & độc lập nhiễu).'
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
      basis: 'Theo phản ví dụ Gram–Schmidt ở Mục 4.3 và đại số tuyến tính hữu hạn chiều: Gram–Schmidt luôn chuẩn hóa vector đầu tiên $b_1 = s_1/\\|s_1\\|$ nên đổi $s_1 \\leftrightarrow s_2$ làm đổi luôn cả cơ sở trực chuẩn; mặt khác mọi cơ sở đều đổi cơ sở tuyến tính (hoặc chọn ma trận Gram $G = (P^T P)^{-1}$) để trở thành trực chuẩn.',
      method: 'Dùng phản ví dụ 2D cực ngắn để bác B: $\\mathbf{s}_1=(1,0), \\mathbf{s}_2=(1,1)$. Thứ tự $(s_1, s_2)$ cho $\\{(1,0),(0,1)\\}$; thứ tự $(s_2, s_1)$ cho $\\{\\frac{1}{\\sqrt{2}}(1,1),\\frac{1}{\\sqrt{2}}(1,-1)\\}$ — khác nhau rõ ràng!',
      why: '<strong>Chọn A, C, D:</strong> cả ba đều đúng về mặt toán học chặt chẽ. Loại <strong>B</strong> vì mâu thuẫn trực tiếp với phản ví dụ trên.',
      pdfErrataNote: 'Trong Quiz 2025.1 (Ch 11 Q6), sinh viên chọn nhầm B thay vì A.'
    },
    {
      id: 'mcq-q25-11-7', chapter: 11, sectionId: '11.4', sources: ['Quiz 2025.1'], type: 'single',
      prompt: 'Trong điều chế $m$-PSK (giữ năng lượng hữu hạn), khi $m$ tăng thì xác suất lỗi sẽ:',
      options: ['Tăng', 'Giảm', 'Không đổi', 'Không xác định'],
      correct: 0,
      explanation: 'Khoảng cách góc $2\\pi/m$ nhỏ lại $\\implies d_{\\min}$ giảm $\\implies$ xác suất lỗi tăng.',
      basis: 'Theo Mục 11.4, trên đường tròn bán kính $\\sqrt{E_s}$, khoảng cách tối thiểu $d_{\\min} = 2\\sqrt{E_s}\\sin(\\pi/m)$ giảm nghiêm ngặt khi $m$ tăng.',
      method: 'Quan sát hình học: xếp càng nhiều điểm lên cùng một vòng tròn cố định thì các điểm càng sít nhau → miền Voronoi hình quạt càng hẹp → nhiễu dễ đẩy lệch sang điểm bên cạnh hơn!',
      why: '<strong>Chọn A (Tăng):</strong> đúng cả trực giác hình học lẫn công thức $\\mathrm{SER}_{m\\text{-PSK}} \\approx \\mathrm{erfc}(\\sqrt{E_s/N_0}\\sin(\\pi/m))$. Loại <strong>B, C, D</strong>.'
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
      explanation: 'Với QPSK, $\\mathrm{BER}=\\frac{1}{2}\\mathrm{erfc}(\\sqrt{E_b/N_0})$, còn $\\mathrm{SER} \\approx 2\\,\\mathrm{BER} = \\mathrm{erfc}(\\sqrt{E_b/N_0})$.',
      basis: 'Theo Mục 11.3: $\\mathrm{SER}_{\\mathrm{QPSK}} = 1 - (1 - \\mathrm{BER})^2 = \\mathrm{erfc}(\\sqrt{E_b/N_0}) - \\frac{1}{4}\\mathrm{erfc}^2(\\sqrt{E_b/N_0})$. Khi $E_b/N_0 \\to \\infty$, số hạng bậc hai $\\mathrm{erfc}^2 \\ll \\mathrm{erfc}$ bị bỏ qua!',
      method: 'Cảnh giác chữ <strong>SER</strong> (ký hiệu) khác với <strong>BER</strong> (bit)! $\\mathrm{BER} = \\frac{1}{2}\\mathrm{erfc}(\\sqrt{E_b/N_0}) \\implies \\mathrm{SER} \\approx 2\\,\\mathrm{BER} = \\mathrm{erfc}(\\sqrt{E_b/N_0})$.',
      why: '<strong>Chọn D:</strong> đúng xấp xỉ tiệm cận của <strong>SER</strong> QPSK. Loại <strong>C</strong> (đó là <strong>BER</strong>, không phải SER!), loại <strong>A, B</strong> (sai cả hệ số lẫn đối số bên trong căn).'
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
      explanation: 'Mọi điểm trong $m$-PSK có biên độ (bán kính $\\sqrt{E_s}$) bằng nhau và pha cách đều $2\\pi/m$.',
      basis: 'Theo Mục 3.8 & 11.4, tín hiệu $m$-PSK giữ nguyên biên độ sóng mang $A$ (đường bao hằng số) và thay đổi $m$ pha cách đều $\\phi_i = \\phi_0 + 2\\pi i/m$, nên trong mặt phẳng $(I, Q)$ tạo thành đa giác đều nội tiếp đường tròn bán kính $\\sqrt{E_s}$.',
      method: 'Ghép hình học chòm sao với tên điều chế: đường thẳng 1D = PAM/ASK; hình lưới vuông = QAM; <strong>vòng tròn = PSK</strong>.',
      why: '<strong>Chọn C:</strong> mô tả chính xác hình học chòm $m$-PSK. Loại <strong>A</strong> (PAM/ASK), <strong>B</strong> (QAM), và <strong>D</strong> (cùng pha khác biên độ là ASK).'
    },
    {
      id: 'mcq-q25-11-10', chapter: 11, sectionId: '11.4', sources: ['Quiz 2025.1'], type: 'single',
      prompt: 'Tăng $m$ trong $m$-PSK mà giữ nguyên $E_b$ và tốc độ ký hiệu thì:',
      options: ['$\\eta$ giảm, lỗi giảm.', '$\\eta$ tăng, BER tăng (hiệu năng công suất kém đi).', '$\\eta$ tăng, BER giảm.', 'Không đổi.'],
      correct: 1,
      explanation: 'Hiệu suất phổ $\\eta = \\frac{\\log_2 m}{1+\\alpha}$ tăng nhưng $d_{\\min}$ giảm làm BER tăng.',
      basis: 'Theo bảng so sánh $m$-PSK Mục 11.4: $\\eta = \\frac{k}{1+\\alpha}$ tăng tuyến tính theo $k=\\log_2 m$, trong khi đại lượng trong căn $k\\sin^2(\\pi/m) \\approx \\frac{k\\pi^2}{m^2}$ giảm cực nhanh khi $m \\ge 4$ tăng.',
      method: 'Đối chiếu nhanh 4-PSK vs 8-PSK vs 16-PSK: $\\eta_{\\mathrm{id}}$ tăng $2 \\to 3 \\to 4$, nhưng $d_{\\min}$ tụt $2\\sqrt{E_b} \\to 1.326\\sqrt{E_b} \\to 0.780\\sqrt{E_b}$ → BER tăng mạnh!',
      why: '<strong>Chọn B:</strong> đúng sự đánh đổi phổ – công suất của $m$-PSK. Loại <strong>A, C, D</strong> vì trái ngược quy luật vật lý và công thức.'
    },
    {
      id: 'mcq-q25-11-11', chapter: 11, sectionId: '11.3', sources: ['Quiz 2025.1'], type: 'single',
      prompt: 'Trong điều kiện bộ lọc Nyquist lý tưởng ($\\alpha=0$), hiệu suất sử dụng phổ $\\eta$ của 4-PSK là:',
      options: ['$1\\;\\mathrm{bps/Hz}$', '$2\\;\\mathrm{bps/Hz}$', '$4\\;\\mathrm{bps/Hz}$', '$0.5\\;\\mathrm{bps/Hz}$'],
      correct: 1,
      explanation: '$\\eta_{4\\text{-PSK, id}} = \\log_2 4 = 2\\;\\mathrm{bps/Hz}$.',
      basis: 'Theo Mục 11.3 & 11.4, hiệu suất phổ thông dải của $m$-PSK là $\\eta_{m\\text{-PSK}} = \\frac{\\log_2 m}{1+\\alpha}$ [bps/Hz].',
      method: 'Thay $m = 4, \\alpha = 0$: $\\eta = \\frac{\\log_2 4}{1 + 0} = 2\\;\\mathrm{bps/Hz}$. (Chú ý: KHÔNG nhân thêm 2 vì PSK là điều chế <em>thông dải</em>!).',
      why: '<strong>Chọn B ($2\\;\\mathrm{bps/Hz}$):</strong> đúng công thức thông dải. Loại <strong>C ($4\\;\\mathrm{bps/Hz}$)</strong> vì mắc bẫy dùng nhầm công thức băng cơ sở $2k/(1+\\alpha)$ của 4-PAM; loại <strong>A</strong> (2-PSK) và <strong>D</strong>.'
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
      basis: 'Kết hợp tích phân năng lượng sóng mang (Mục 4.5) và công thức đuôi Gauss với phương sai <strong>không chuẩn $\\sigma^2 = 2N_0$</strong> (Mục 7.3): $\\Pr(n > a) = \\frac{1}{2}\\mathrm{erfc}\\!\\left(\\frac{a}{\\sqrt{2}\\sigma}\\right)$.',
      method: 'Bước 1: Tính năng lượng $E_{s_1} = E_{s_2} = \\int_0^T 10^2\\cos^2(2\\pi f_0 t)\\,dt = 100\\cdot\\frac{T}{2} = \\mathbf{50T}$.<br>Bước 2: Chuẩn hóa $b(t) = \\frac{s_1(t)}{\\sqrt{50T}} = \\frac{10}{\\sqrt{50T}}\\cos(2\\pi f_0 t) = \\sqrt{\\frac{2}{T}}\\cos(2\\pi f_0 t)$.<br>Bước 3: Tọa độ $\\pm\\sqrt{50T}$, ngưỡng $0$, $\\sigma = \\sqrt{2N_0} \\implies \\sqrt{2}\\sigma = \\sqrt{4N_0} = 2\\sqrt{N_0}$. Vậy $P_s(e) = \\frac{1}{2}\\mathrm{erfc}\\!\\left(\\sqrt{\\frac{50T}{4N_0}}\\right)$!',
      why: '<strong>Chọn A, C:</strong> đúng cả hàm cơ sở lẫn năng lượng $50T$. Loại <strong>B ($100T$)</strong> vì quên thừa số $1/2$ của tích phân $\\cos^2$; loại <strong>D</strong> vì quên nhân thêm $2$ vào phương sai $\\sigma^2 = 2N_0$ nên mẫu phải là $4N_0$ chứ không phải $2N_0$!',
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
      basis: 'Theo Định lý 4.1 & phương pháp tích phân góc phần tư 2D (Mục 7.2 & 11.3): năng lượng mỗi điểm bằng $\\alpha_1^2 + \\beta_1^2$, và vì $n_1, n_2$ độc lập nên $\\Pr(\\text{sai}) = 1 - (1-p_1)(1-p_2) = p_1 + p_2 - p_1 p_2$.',
      method: 'Đặt $p_1 = \\frac{1}{2}\\mathrm{erfc}(\\sqrt{\\alpha_1^2/N_0})$ và $p_2 = \\frac{1}{2}\\mathrm{erfc}(\\sqrt{\\beta_1^2/N_0})$. Kiểm tra từng đáp án: (A) $E_s = \\frac{4(\\alpha_1^2+\\beta_1^2)}{4} = \\alpha_1^2 + \\beta_1^2$ ✓; (C) là $p_1 + p_2 > p_1+p_2-p_1p_2$ (sai dấu bằng!); (D) là $p_1 - p_1p_2$ (thiếu hẳn $+p_2$!).',
      why: '<strong>Chọn A:</strong> là đẳng thức chính xác tuyệt đối duy nhất. Loại <strong>B</strong> (đó là $E_b$, không phải $E_s$!), loại <strong>C</strong> (thiếu phần giao $-p_1 p_2$), và loại <strong>D</strong> (thiếu số hạng lỗi trục $b_2$).',
      pdfErrataNote: 'Trong Quiz 2025.1 (Ch 11 Q13), sinh viên chọn thêm C nhưng C không phải đẳng thức chính xác.'
    }
  ]);
})();
