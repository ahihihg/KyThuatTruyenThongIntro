/* =========================================================
   Master Formula Sheet, Comparison Tables & Errata Guide
   ========================================================= */
(function () {
  window.KTTT_DATA.formulas = {
    groups: [
      {
        id: 'fg-1',
        chapter: 1,
        title: 'Chương 1–2: Dung lượng kênh, Số hóa & Phân loại tín hiệu',
        items: [
          {
            name: 'Định lý Shannon–Hartley (Dung lượng kênh AWGN)',
            latex: '$$C = B\\log_2(1 + \\mathrm{SNR}) = B\\log_2\\!\\left(1 + \\frac{S}{N}\\right)\\;\\mathrm{[bps]}$$',
            note: 'Với $\\mathrm{SNR}$ là tỉ số tuyến tính ($\\mathrm{SNR}_{\\mathrm{dB}} = 10\\log_{10}(\\mathrm{SNR})$); công suất nhiễu trắng $N = N_0 B$; $N_0 = kT$ ($k = 1.38\\times 10^{-23}\\,\\mathrm{J/K}$). Giới hạn Shannon khi $B\\to\\infty$: $E_b/N_0 \\ge \\ln 2 \\approx -1.59\\,\\mathrm{dB}$.'
          },
          {
            name: 'Định lý lấy mẫu Nyquist–Shannon & Lượng tử hóa',
            latex: '$$f_s \\ge f_N = 2f_{\\max}, \\qquad T_s \\le \\frac{1}{2f_{\\max}}$$',
            note: 'Nếu $f_s < 2f_{\\max}$ xảy ra hiện tượng chồng phổ (aliasing). Với lượng tử hóa đều $L = 2^n$ mức: $R_b = n f_s$, bậc lượng tử $\\Delta = \\frac{x_{\\max}-x_{\\min}}{L}$, công suất nhiễu lượng tử $\\sigma_q^2 = \\frac{\\Delta^2}{12}$.'
          },
          {
            name: 'Năng lượng và Công suất trung bình của tín hiệu',
            latex: '$$E_g = \\int_{-\\infty}^{\\infty} |g(t)|^2\\,dt, \\qquad P_g = \\lim_{T\\to\\infty}\\frac{1}{T}\\int_{-T/2}^{T/2} |g(t)|^2\\,dt$$',
            note: 'Tín hiệu năng lượng: $0 < E_g < \\infty,\\ P_g = 0$. Tín hiệu công suất: $0 < P_g < \\infty,\\ E_g = \\infty$ (VD: tín hiệu tuần hoàn $A\\cos(\\omega_0 t + \\theta)$ có $P = A^2/2$). Có tín hiệu không thuộc cả hai loại (VD: $g(t)=t$).'
          },
          {
            name: 'Định lý Parseval (bảo toàn năng lượng thời gian – tần số)',
            latex: '$$E_g = \\int_{-\\infty}^{\\infty}|g(t)|^2\\,dt = \\int_{-\\infty}^{\\infty}|G(f)|^2\\,df$$',
            note: 'Tích chập miền thời gian là phép nhân miền tần số: $x(t)*h(t) \\leftrightarrow X(f)H(f)$.'
          }
        ]
      },
      {
        id: 'fg-2',
        chapter: 3,
        title: 'Chương 3–4: Chùm tín hiệu, Gram–Schmidt & Không gian tín hiệu',
        items: [
          {
            name: 'Liên hệ tốc độ bit, tốc độ ký hiệu và không gian Hamming',
            latex: '$$m = |\\mathcal{M}| = 2^k \\iff k = \\log_2 m\\;\\mathrm{[bit/symbol]}, \\qquad T = kT_b, \\qquad R_b = k R_s = \\frac{k}{T}$$',
            note: 'Khi $m=2$ ($k=1$): $R_s = R_b$ và $\\mathrm{SER} = \\mathrm{BER}$. Khoảng cách Hamming $d_H(\\mathbf{u},\\mathbf{v})$ là số vị trí bit khác nhau.'
          },
          {
            name: 'Thuật toán trực chuẩn hóa Gram–Schmidt',
            latex: '$$\\phi_1(t)=\\frac{s_1(t)}{\\|s_1\\|}, \\qquad g_i(t)=s_i(t)-\\sum_{j=1}^{i-1}\\langle s_i,\\phi_j\\rangle\\phi_j(t), \\qquad \\phi_i(t)=\\frac{g_i(t)}{\\|g_i\\|}\\;(g_i\\neq 0)$$',
            note: 'Tích vô hướng $\\langle u,v\\rangle = \\int_0^T u(t)v^*(t)\\,dt$. Số chiều không gian tín hiệu $d \\le m$ (bằng $m$ khi và chỉ khi tập $\{s_i\}$ độc lập tuyến tính). Thay đổi thứ tự $\{s_i\}$ có thể tạo ra cơ sở trực chuẩn khác!'
          },
          {
            name: 'Biểu diễn vector, bảo toàn năng lượng & $E_s, E_b$',
            latex: '$$s_i(t) = \\sum_{j=1}^d s_{ij}\\phi_j(t), \\quad E_{s_i} = \\|\\mathbf{s}_i\\|^2, \\quad E_s = \\frac{1}{m}\\sum_{i=1}^m E_{s_i}, \\quad E_b = \\frac{E_s}{\\log_2 m}$$',
            note: 'Khoảng cách Euclid giữa 2 tín hiệu bằng khoảng cách giữa 2 vector: $\\|s_i(t)-s_k(t)\\|^2 = \\|\\mathbf{s}_i - \\mathbf{s}_k\\|^2$.'
          }
        ]
      },
      {
        id: 'fg-3',
        chapter: 5,
        title: 'Chương 5–6: Lý thuyết ra quyết định & Kiến trúc bộ thu',
        items: [
          {
            name: 'Kênh AWGN rời rạc & Tiêu chuẩn MAP / ML',
            latex: '$$\\mathbf{r} = \\mathbf{s}_i + \\mathbf{n}, \\quad n_j \\stackrel{\\text{i.i.d.}}{\\sim} \\mathcal{N}\\!\\left(0, \\frac{N_0}{2}\\right), \\qquad \\hat{\\mathbf{s}}_{\\text{MAP}} = \\arg\\max_{\\mathbf{s}_i}\\Pr(\\mathbf{s}_i)\\,p(\\mathbf{r}|\\mathbf{s}_i)$$',
            note: 'Khi các ký hiệu đồng xác suất ($\\Pr(\\mathbf{s}_i) = 1/m$), MAP trùng với ML: $\\hat{\\mathbf{s}}_{\\text{ML}} = \\arg\\min_{\\mathbf{s}_i} \\|\\mathbf{r}-\\mathbf{s}_i\\|^2$ (tìm điểm gần nhất — phân hoạch Voronoi).'
          },
          {
            name: 'Bộ lọc phối hợp (Matched Filter) & SNR cực đại',
            latex: '$$h_j(t) = \\phi_j(T-t), \\qquad y_j(T) = (r*h_j)(T) = \\langle r, \\phi_j\\rangle, \\qquad \\mathrm{SNR}_{\\max} = \\frac{2E_s}{N_0}$$',
            note: 'Bộ thu không gian tín hiệu (dùng $d$ bộ tích phân hoặc $d$ bộ lọc phối hợp) đơn giản hơn bộ thu tương quan ($m$ nhánh, tính $\\int r(t)s_i(t)\\,dt - \\frac{1}{2}E_{s_i}$) khi $d < m$.'
          }
        ]
      },
      {
        id: 'fg-4',
        chapter: 7,
        title: 'Chương 7–8: Hiệu năng SER/BER, Hàm erfc & Mật độ phổ công suất',
        items: [
          {
            name: 'Hàm bù sai số erfc(x) và xác suất đuôi Gauss',
            latex: '$$\\mathrm{erfc}(x) = \\frac{2}{\\sqrt{\\pi}}\\int_x^{\\infty} e^{-t^2}\\,dt = 2Q(\\sqrt{2}x), \\qquad \\Pr(X > a) = \\frac{1}{2}\\mathrm{erfc}\\!\\left(\\frac{a-\\mu}{\\sqrt{2}\\sigma}\\right)$$',
            note: 'Với $n_j \\sim \\mathcal{N}(0, N_0/2)$ (tức $\\sigma = \\sqrt{N_0/2}$): $\\Pr(n_j > a) = \\frac{1}{2}\\mathrm{erfc}\\!\\left(\\frac{a}{\\sqrt{N_0}}\\right)$.'
          },
          {
            name: 'Xác suất lỗi tiệm cận (Union Bound & Nearest-Neighbor)',
            latex: '$$\\mathrm{SER} \\approx A_{\\min}\\cdot\\frac{1}{2}\\mathrm{erfc}\\!\\left(\\frac{d_{\\min}}{2\\sqrt{N_0}}\\right), \\qquad \\mathrm{BER} \\approx \\frac{w_{\\min}}{k}\\cdot\\frac{1}{2}\\mathrm{erfc}\\!\\left(\\frac{d_{\\min}}{2\\sqrt{N_0}}\\right)$$',
            note: '$A_{\\min}$: số láng giềng gần nhất trung bình tại khoảng cách $d_{\\min}$; $w_{\\min}$: tổng trọng số sai bit trung bình tới các láng giềng gần nhất. Khi gán nhãn Gray hoàn hảo ($d_H=1$), $w_{\\min} = A_{\\min}$ và $\\mathrm{BER} \\approx \\frac{\\mathrm{SER}}{k}$.'
          },
          {
            name: 'Định lý 8.1: Mật độ phổ công suất của chuỗi xung $s(t)=\\sum_n a[n]p(t-nT)$',
            latex: '$$G_s(f) = \\frac{\\sigma_a^2}{T}|P(f)|^2 + \\frac{\\mu_a^2}{T^2}\\sum_{k=-\\infty}^{\\infty}\\left|P\\!\\left(\\frac{k}{T}\\right)\\right|^2\\delta\\!\\left(f-\\frac{k}{T}\\right)$$',
            note: 'Khi các biên độ $a[n]$ độc lập, có trung bình $\\mu_a = 0$ và phương sai $\\sigma_a^2 = E[a^2[n]]$: vạch phổ rời rạc biến mất, còn lại $G_s(f) = \\frac{\\sigma_a^2}{T}|P(f)|^2$. Qua hệ LTI $H(f)$: $G_r(f) = |H(f)|^2 G_s(f)$.'
          }
        ]
      },
      {
        id: 'fg-5',
        chapter: 9,
        title: 'Chương 9: Nhiễu liên ký hiệu (ISI) & Tiêu chuẩn Nyquist',
        items: [
          {
            name: 'Tiêu chuẩn Nyquist triệt tiêu ISI ($x(t)=p(t)*q(t)$)',
            latex: '$$x(t_0 + iT) = \\begin{cases} 1, & i=0 \\\\ 0, & i\\neq 0 \\end{cases} \\quad\\Longleftrightarrow\\quad \\sum_{n=-\\infty}^{\\infty} X\\!\\left(f - \\frac{n}{T}\\right) = T\\,e^{-j2\\pi f t_0}$$',
            note: 'Điều kiện cần: $f_{\\max} \\ge \\frac{1}{2T}$ (tại $f_{\\max}=\\frac{1}{2T}$ cho bộ lọc thông thấp lý tưởng $\\mathrm{sinc}(t/T)$).'
          },
          {
            name: 'Bộ lọc Cos nâng (Raised Cosine — RC) & Root Raised Cosine (RRC)',
            latex: '$$X_{\\mathrm{RC}}(f) = \\begin{cases} T, & |f|\\le \\frac{1-\\alpha}{2T} \\\\ \\frac{T}{2}\\left[1+\\cos\\!\\left(\\frac{\\pi T}{\\alpha}\\left(|f|-\\frac{1-\\alpha}{2T}\\right)\\right)\\right], & \\frac{1-\\alpha}{2T}<|f|\\le\\frac{1+\\alpha}{2T} \\\\ 0, & |f|>\\frac{1+\\alpha}{2T} \\end{cases}$$',
            note: 'Hệ số uốn (roll-off) $0 \\le \\alpha \\le 1$. Băng thông băng cơ sở: $B = \\frac{1+\\alpha}{2T}$. Bộ lọc RRC có $P(f)=Q(f)=\\sqrt{X_{\\mathrm{RC}}(f)}$ để tối ưu SNR (Matched Filter) vừa đảm bảo $P(f)Q(f)=X_{\\mathrm{RC}}(f)$ không ISI.'
          }
        ]
      },
      {
        id: 'fg-6',
        chapter: 10,
        title: 'Chương 10–11: Điều chế PAM, ASK, PSK & Hiệu suất phổ',
        items: [
          {
            name: 'Tốc độ, Băng thông & Hiệu suất phổ ($\\eta = R_b/B$, $\\mathrm{SNR} = \\frac{E_b}{N_0}\\eta$)',
            latex: '$$B_{\\mathrm{PAM}} = \\frac{R_b(1+\\alpha)}{2\\log_2 m},\\quad \\eta_{\\mathrm{PAM}} = \\frac{2\\log_2 m}{1+\\alpha}; \\qquad B_{\\mathrm{ASK/PSK}} = \\frac{R_b(1+\\alpha)}{\\log_2 m},\\quad \\eta_{\\mathrm{ASK/PSK}} = \\frac{\\log_2 m}{1+\\alpha}$$',
            note: 'PAM là điều chế băng tần cơ sở ($f_0=0$); ASK và PSK là điều chế thông dải ($f_0 \\neq 0$) nên băng thông gấp đôi PAM ở cùng $m$ và $R_b$.'
          },
          {
            name: 'Xác suất lỗi $m$-PAM, $m$-ASK đối cực & $m$-PSK (gán nhãn Gray)',
            latex: '$$\\mathrm{BER}_{m\\text{-PAM}} \\approx \\frac{m-1}{m\\log_2 m}\\mathrm{erfc}\\!\\left(\\sqrt{\\frac{3\\log_2 m}{m^2-1}\\frac{E_b}{N_0}}\\right), \\qquad \\mathrm{BER}_{m\\text{-PSK}} \\approx \\frac{1}{\\log_2 m}\\mathrm{erfc}\\!\\left(\\sqrt{(\\log_2 m)\\frac{E_b}{N_0}\\sin^2\\!\\left(\\frac{\\pi}{m}\\right)}\\right)$$',
            note: 'Đặc biệt: 2-PAM, 2-ASK đối cực, 2-PSK (BPSK) và 4-PSK (QPSK) đều có cùng $\\mathrm{BER} = \\frac{1}{2}\\mathrm{erfc}\\!\\left(\\sqrt{\\frac{E_b}{N_0}}\\right)$! Với 4-PSK: $\\mathrm{SER} = 1 - (1-\\mathrm{BER})^2$.'
          }
        ]
      }
    ],

    modulationTable: [
      { name: '2-PAM (Băng cơ sở)', dim: '1', k: '1', bIdeal: '$R_b / 2$', bRrc: '$\\frac{R_b}{2}(1+\\alpha)$', etaIdeal: '$2$', ser: '$\\frac{1}{2}\\mathrm{erfc}\\!\\left(\\sqrt{\\frac{E_b}{N_0}}\\right)$', ber: '$\\frac{1}{2}\\mathrm{erfc}\\!\\left(\\sqrt{\\frac{E_b}{N_0}}\\right)$' },
      { name: '$m$-PAM (Băng cơ sở)', dim: '1', k: '$\\log_2 m$', bIdeal: '$\\frac{R_b}{2\\log_2 m}$', bRrc: '$\\frac{R_b(1+\\alpha)}{2\\log_2 m}$', etaIdeal: '$2\\log_2 m$', ser: '$\\frac{m-1}{m}\\mathrm{erfc}\\!\\left(\\sqrt{\\frac{3\\log_2 m}{m^2-1}\\frac{E_b}{N_0}}\\right)$', ber: '$\\approx \\frac{\\mathrm{SER}}{\\log_2 m}$ (Gray)' },
      { name: '2-ASK đối cực (Thông dải)', dim: '1', k: '1', bIdeal: '$R_b$', bRrc: '$R_b(1+\\alpha)$', etaIdeal: '$1$', ser: '$\\frac{1}{2}\\mathrm{erfc}\\!\\left(\\sqrt{\\frac{E_b}{N_0}}\\right)$', ber: '$\\frac{1}{2}\\mathrm{erfc}\\!\\left(\\sqrt{\\frac{E_b}{N_0}}\\right)$' },
      { name: '$m$-ASK đối cực (Thông dải)', dim: '1', k: '$\\log_2 m$', bIdeal: '$\\frac{R_b}{\\log_2 m}$', bRrc: '$\\frac{R_b(1+\\alpha)}{\\log_2 m}$', etaIdeal: '$\\log_2 m$', ser: 'Giống $m$-PAM', ber: 'Giống $m$-PAM' },
      { name: '2-PSK / BPSK (Thông dải)', dim: '1', k: '1', bIdeal: '$R_b$', bRrc: '$R_b(1+\\alpha)$', etaIdeal: '$1$', ser: '$\\frac{1}{2}\\mathrm{erfc}\\!\\left(\\sqrt{\\frac{E_b}{N_0}}\\right)$', ber: '$\\frac{1}{2}\\mathrm{erfc}\\!\\left(\\sqrt{\\frac{E_b}{N_0}}\\right)$' },
      { name: '4-PSK / QPSK (Thông dải)', dim: '2', k: '2', bIdeal: '$R_b / 2$', bRrc: '$\\frac{R_b}{2}(1+\\alpha)$', etaIdeal: '$2$', ser: '$1 - (1-\\mathrm{BER})^2$', ber: '$\\frac{1}{2}\\mathrm{erfc}\\!\\left(\\sqrt{\\frac{E_b}{N_0}}\\right)$' },
      { name: '$m$-PSK ($m\\ge 8$, Thông dải)', dim: '2', k: '$\\log_2 m$', bIdeal: '$\\frac{R_b}{\\log_2 m}$', bRrc: '$\\frac{R_b(1+\\alpha)}{\\log_2 m}$', etaIdeal: '$\\log_2 m$', ser: '$\\approx \\mathrm{erfc}\\!\\left(\\sqrt{k\\frac{E_b}{N_0}\\sin^2\\frac{\\pi}{m}}\\right)$', ber: '$\\approx \\frac{\\mathrm{SER}}{\\log_2 m}$ (Gray)' },
      { name: '2-FSK trực giao (Thông dải)', dim: '2', k: '1', bIdeal: '$\\ge R_b + \\Delta f$', bRrc: 'Tùy $\\Delta f$', etaIdeal: '$< 1$', ser: '$\\frac{1}{2}\\mathrm{erfc}\\!\\left(\\sqrt{\\frac{E_b}{2N_0}}\\right)$', ber: '$\\frac{1}{2}\\mathrm{erfc}\\!\\left(\\sqrt{\\frac{E_b}{2N_0}}\\right)$ (kém 3 dB)' }
    ],

    lineCodesTable: [
      { name: 'Bipolar NRZ', aStats: '$a[n]\\in\\{\\pm A\\}$, $\\mu_a=0,\\ \\sigma_a^2=A^2$', pulse: '$P_T(t)$ trên $[0,T]$', psd: '$G_s(f) = A^2 T\\,\\mathrm{sinc}^2(fT)$', dc: 'Không có thành phần DC rời rạc ($G_s(0)=A^2T$ liên tục)' },
      { name: 'Bipolar RZ', aStats: '$a[n]\\in\\{\\pm A\\}$, $\\mu_a=0,\\ \\sigma_a^2=A^2$', pulse: '$P_{T/2}(t)$ trên $[0,T/2]$', psd: '$G_s(f) = \\frac{A^2 T}{4}\\mathrm{sinc}^2\\!\\left(\\frac{fT}{2}\\right)$', dc: 'Băng thông thùy chính $2/T$ (gấp đôi NRZ), không vạch phổ' },
      { name: 'Bipolar Triangular', aStats: '$a[n]\\in\\{\\pm A\\}$, $\\mu_a=0,\\ \\sigma_a^2=A^2$', pulse: 'Tam giác cân trên $[0,T]$, đỉnh $A$', psd: '$G_s(f) = \\frac{A^2 T}{4}\\mathrm{sinc}^4\\!\\left(\\frac{fT}{2}\\right)$', dc: 'Đuôi phổ suy giảm nhanh theo $f^{-4}$, búp phụ rất nhỏ' },
      { name: 'Manchester (Split-phase)', aStats: '$a[n]\\in\\{\\pm A\\}$, $\\mu_a=0,\\ \\sigma_a^2=A^2$', pulse: '$P_{T/2}(t)-P_{T/2}(t-T/2)$', psd: '$G_s(f) = A^2 T\\,\\mathrm{sinc}^2\\!\\left(\\frac{fT}{2}\\right)\\sin^2\\!\\left(\\frac{\\pi f T}{2}\\right)$', dc: '$G_s(0) = 0$ (triệt tiêu hoàn toàn DC), dễ đồng bộ xung nhịp' },
      { name: 'Unipolar NRZ', aStats: '$a[n]\\in\\{0, A\\}$, $\\mu_a=\\frac{A}{2},\\ \\sigma_a^2=\\frac{A^2}{4}$', pulse: '$P_T(t)$ trên $[0,T]$', psd: '$G_s(f) = \\frac{A^2 T}{4}\\mathrm{sinc}^2(fT) + \\frac{A^2}{4}\\delta(f)$', dc: 'Có vạch phổ DC mạnh tại $f=0$ ($\\frac{A^2}{4}\\delta(f)$)' },
      { name: 'Unipolar RZ', aStats: '$a[n]\\in\\{0, A\\}$, $\\mu_a=\\frac{A}{2},\\ \\sigma_a^2=\\frac{A^2}{4}$', pulse: '$P_{T/2}(t)$ trên $[0,T/2]$', psd: '$G_s(f) = \\frac{A^2 T}{16}\\mathrm{sinc}^2\\!\\left(\\frac{fT}{2}\\right) + \\frac{A^2}{16}\\sum_k \\mathrm{sinc}^2\\!\\left(\\frac{k}{2}\\right)\\delta\\!\\left(f-\\frac{k}{T}\\right)$', dc: 'Có vạch phổ tại $f=0$ và các hài lẻ $k/T$ (dùng khôi phục đồng hồ)' }
    ],

    erfcTable: [
      { x: 0.0, erfc: 1.0, qAtSqrt2x: 0.5 },
      { x: 0.5, erfc: 0.4795, qAtSqrt2x: 0.23975 },
      { x: 1.0, erfc: 0.1573, qAtSqrt2x: 0.07865 },
      { x: 1.4142, erfc: 0.0455, qAtSqrt2x: 0.02275 },
      { x: 1.5, erfc: 0.03389, qAtSqrt2x: 0.01695 },
      { x: 2.0, erfc: 0.004678, qAtSqrt2x: 0.002339 },
      { x: 2.2361, erfc: 0.001565, qAtSqrt2x: 0.0007827 },
      { x: 2.5, erfc: 0.000407, qAtSqrt2x: 0.0002035 },
      { x: 3.0, erfc: 0.00002209, qAtSqrt2x: 0.00001105 }
    ],

    errata: [
      { source: 'Quiz 2025.1 (Ch 1 Q11)', wrong: 'Chọn D (rời rạc cả thời gian và biên độ)', right: 'Đáp án đúng: B — Theo Chương 2 giáo trình, "tín hiệu rời rạc" (discrete-time) rời rạc theo thời gian nhưng vẫn liên tục về biên độ; rời rạc cả hai mới là "tín hiệu số".' },
      { source: 'CK 2021.1 (Q1)', wrong: 'Sinh viên chọn hình (2) (đồ thị bậc thang)', right: 'Đáp án đúng: hình (4) — Hình (2) chỉ lượng tử hóa biên độ (thời gian chuyển mức vẫn liên tục); hình (4) mới rời rạc cả thời gian lẫn biên độ (tín hiệu số).' },
      { source: 'Chữa đề p.6 & CK 2022.1 (#a48bea)', wrong: 'Khoanh $\\frac{2}{1+\\omega^2}$ cho đầu ra bộ lọc phối hợp của $s(t)=e^{-|t|}$', right: 'Đáp án đúng: $\\frac{4}{(1+\\omega^2)^2}$ — Vì phổ vào là $S(\\omega)=\\frac{2}{1+\\omega^2}$, qua bộ lọc phối hợp $H(\\omega)=S^*(\\omega)e^{-j\\omega t_0}$ cho $|Y(\\omega)|=|S(\\omega)|^2=\\frac{4}{(1+\\omega^2)^2}$.' },
      { source: 'Chữa đề p.9 & CK 2021.1 (Q7)', wrong: 'Chọn "Nhiệt độ hoạt động của bộ thu không ảnh hưởng"', right: 'Đáp án đúng: Nhiệt độ phải Thấp — Nhiễu nhiệt có $N_0 = kT$ và $N = kTB$, nhiệt độ càng thấp nhiễu nhiệt càng nhỏ.' },
      { source: 'CK 2022.1 (#aa54ce) & Chữa đề p.4', wrong: 'Ghi chú "RRC thỏa tiêu chuẩn Nyquist không ISI"', right: 'Lưu ý toán học: Chỉ Raised Cosine (RC) tự nó thỏa tiêu chuẩn Nyquist. Một bộ lọc RRC đơn lẻ ($\\alpha>0$) KHÔNG thỏa Nyquist; phải ghép 2 bộ RRC (phát + thu) mới tạo thành RC không ISI.' },
      { source: 'Quiz 2025.1 (Ch 6 Q10)', wrong: 'Chọn bộ thu tương quan dùng $d$ bộ tương quan', right: 'Đáp án đúng: dùng $m$ bộ tương quan (tương ứng $m$ tín hiệu trong chùm $\\mathcal{M}$); bộ thu không gian tín hiệu mới dùng $d$ nhánh cơ sở.' },
      { source: 'Quiz 2025.1 (Ch 8 Q2)', wrong: 'Khoanh sai dấu dịch tần của $A\\cos(2\\pi f_0 t)e^{-j2\\pi f_1 t}$', right: 'Đáp án đúng: $\\frac{A}{2}[\\delta(f+f_1-f_0)+\\delta(f+f_1+f_0)]$ (nhân $e^{-j2\\pi f_1 t}$ dịch phổ sang trái $f_1$, tức thay $f$ bằng $f+f_1$).' },
      { source: 'Quiz 2025.1 (Ch 11 Q6), CK 2023.1, CK 2023.2', wrong: 'Chọn thứ tự Gram–Schmidt không đổi cơ sở', right: 'Đáp án đúng: Cả A và C đều đúng — Đổi thứ tự tập độc lập tuyến tính nói chung cho cơ sở trực chuẩn KHÁC (xoay hệ trục trong cùng không gian).' },
      { source: 'CK 2023.2 (#42e9ea)', wrong: 'Chọn băng thông ASK bằng băng tần cơ sở', right: 'Đáp án đúng: Gấp đôi băng tần cơ sở ($B_{\\mathrm{ASK}} = 2B_{\\mathrm{baseband}}$ vì là điều chế thông dải DSB).' },
      { source: 'CK 2023.2 (#8d6652)', wrong: '4 phương án trong đề bị gõ nhầm $\\mathrm{erfc}^2(\\dots)$', right: 'Công thức đúng cho 4-PSK: $\\mathrm{BER}=\\frac{1}{2}\\mathrm{erfc}\\!\\left(\\sqrt{\\frac{E_b}{N_0}}\\right)$ và $\\mathrm{SER}=1-(1-\\mathrm{BER})^2 = \\mathrm{erfc}\\!\\left(\\sqrt{\\frac{E_b}{N_0}}\\right) - \\frac{1}{4}\\mathrm{erfc}^2\\!\\left(\\sqrt{\\frac{E_b}{N_0}}\\right)$.' },
      { source: 'CK 2024.1 (#1ae01b & #4f)', wrong: 'Chọn tín hiệu luôn là năng lượng hoặc công suất; chọn lỗi xảy ra ở cả ánh xạ ngược Hamming', right: 'Đáp án đúng: Có tín hiệu không thuộc cả hai loại (VD $x(t)=t$); và ánh xạ ngược Hamming hoàn toàn không lỗi (error-free), lỗi chỉ xảy ra khi khôi phục ký hiệu từ $r(t)$.' },
      { source: 'Giáo trình IT4593 (Ch 1 BT 1.8 & Hình 10.30) & Ôn tập tự luận Q14c', wrong: 'BT 1.8 ghi "$x$ đủ lớn"; Hình 10.30 ghi Gray 00, 01, 10, 11; Q14c ghi $A^2T/2$', right: 'Sửa chuẩn: Khai triển $\\log_2(1+x)\\approx x\\log_2 e$ dùng khi $x$ ĐỦ NHỎ; mã Gray 4-PAM chuẩn là 00, 01, 11, 10 (khoảng cách Hamming giữa các cặp kề đều bằng 1); Q14c đỉnh tam giác $E_p=A^2T$ (như đồ thị vẽ đúng).' }
    ]
  };
})();
