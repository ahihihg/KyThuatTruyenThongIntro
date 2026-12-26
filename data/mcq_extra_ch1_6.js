/* =========================================================
   Extra Original Challenging MCQs — Chapters 1 to 6 (30 Qs)
   3 single-choice + 2 multi-choice per chapter
   Balanced distractors, non-obvious traps, 3-part feedback
   ========================================================= */
(function () {
  window.KTTT_DATA.registerMcqs([
    // ================= CHƯƠNG 1 (5 Qs: 3 single, 2 multi) =================
    {
      id: 'mcq-exai-1-1', chapter: 1, sectionId: '1.5', sources: ['Tự luyện nâng cao (Mới)'], type: 'single',
      prompt: 'Một kênh AWGN ban đầu có băng thông $B = 10\\;\\mathrm{MHz}$, công suất tín hiệu thu $S$ và mật độ phổ nhiễu $N_0$ thỏa mãn $\\frac{S}{BN_0} = 3$. Nếu giữ nguyên $S$ và $N_0$ nhưng tăng gấp đôi băng thông lên $B\' = 20\\;\\mathrm{MHz}$, dung lượng kênh $C\'$ thay đổi như thế nào?',
      options: [
        'Tăng gấp đôi từ $20\\;\\mathrm{Mbps}$ lên $40\\;\\mathrm{Mbps}$ do băng thông tăng gấp đôi.',
        'Giữ nguyên $20\\;\\mathrm{Mbps}$ vì tỷ lệ giữa tốc độ tăng $B$ và giảm $\\mathrm{SNR}$ tự bù trừ.',
        'Tăng từ $20\\;\\mathrm{Mbps}$ lên khoảng $26.44\\;\\mathrm{Mbps}$ do $\\mathrm{SNR}$ đồng thời giảm còn một nửa.',
        'Tăng từ $20\\;\\mathrm{Mbps}$ lên khoảng $31.70\\;\\mathrm{Mbps}$ do $B$ tăng nhanh hơn $\\log_2$ giảm.'
      ],
      correct: 2,
      explanation: 'Khi $B$ tăng gấp đôi với $S, N_0$ cố định thì $\\mathrm{SNR}$ giảm từ $3$ xuống $1.5$, nên $C\' = 20\\log_2(1 + 1.5) \\approx 26.44\\;\\mathrm{Mbps}$.',
      basis: 'Theo Định lý Shannon–Hartley (Mục 1.5): $C = B\\log_2\\!\\left(1 + \\frac{S}{N_0 B}\\right)$. Khi cố định $S$ và $N_0$, băng thông $B$ xuất hiện cả bên ngoài logarit lẫn dưới mẫu số của $\\mathrm{SNR}$.',
      method: 'Tính hai giá trị riêng rẽ: (1) $C_1 = 10\\log_2(1 + 3) = 20\\;\\mathrm{Mbps}$; (2) Tính lại công suất nhiễu $N_2 = N_0 B\' = 2N_1 \\implies \\mathrm{SNR}_2 = 3/2 = 1.5 \\implies C_2 = 20\\log_2(2.5) \\approx 26.44\\;\\mathrm{Mbps}$.',
      why: '<strong>Chọn C:</strong> tính đúng $\\mathrm{SNR}$ mới bằng $1.5$ nên $C\' = 20\\log_2(2.5) \\approx 26.44\\;\\mathrm{Mbps}$ (chỉ tăng khoảng $32\\%$). Loại <strong>A</strong> vì quên rằng $N = N_0 B$ tăng theo $B$; loại <strong>B</strong> vì nhầm sự tăng tuyến tính của $B$ triệt tiêu hoàn toàn suy giảm trong logarit; loại <strong>D</strong> tương ứng với trường hợp quên chia $\\mathrm{SNR}$ cho $2$ khi tính sai $20\\log_2(3) \\approx 31.70\\;\\mathrm{Mbps}$.'
    },
    {
      id: 'mcq-exai-1-2', chapter: 1, sectionId: '1.5', sources: ['Tự luyện nâng cao (Mới)'], type: 'single',
      prompt: 'Để đạt hiệu suất phổ $R_b / B = 3\\;\\mathrm{bps/Hz}$ mà vẫn có khả năng truyền tin cậy trên kênh AWGN theo giới hạn Shannon, tỷ số $\\mathrm{SNR}$ tối thiểu (tính theo $\\mathrm{dB}$) xấp xỉ bằng bao nhiêu?',
      options: [
        '$9.03\\;\\mathrm{dB}$',
        '$8.45\\;\\mathrm{dB}$',
        '$7.78\\;\\mathrm{dB}$',
        '$4.77\\;\\mathrm{dB}$'
      ],
      correct: 1,
      explanation: 'Từ $\\log_2(1 + \\mathrm{SNR}) \\ge 3 \\implies \\mathrm{SNR} \\ge 2^3 - 1 = 7 \\approx 8.45\\;\\mathrm{dB}$.',
      basis: 'Từ điều kiện truyền tin cậy $R_b \\le C = B\\log_2(1 + \\mathrm{SNR})$ ở Mục 1.5, ta chia cả hai vế cho $B$ để rút ra ràng buộc trực tiếp giữa hiệu suất phổ $\\eta = R_b/B$ và $\\mathrm{SNR}$.',
      method: 'Biến đổi: $\\frac{R_b}{B} = 3 \\le \\log_2(1 + \\mathrm{SNR}) \\implies 1 + \\mathrm{SNR} \\ge 2^3 = 8 \\implies \\mathrm{SNR} \\ge 7$. Đổi sang dB theo công suất: $\\mathrm{SNR}_{\\mathrm{dB}} = 10\\log_{10}(7) \\approx 8.45\\;\\mathrm{dB}$.',
      why: '<strong>Chọn B ($8.45\\;\\mathrm{dB}$):</strong> đúng giá trị $10\\log_{10}(7)$. Loại <strong>A ($9.03\\;\\mathrm{dB}$)</strong> do quên trừ $1$ ($10\\log_{10}(8)$); loại <strong>C ($7.78\\;\\mathrm{dB}$)</strong> do tính nhầm $2\\times 3 = 6$ ($10\\log_{10}(6)$); loại <strong>D ($4.77\\;\\mathrm{dB}$)</strong> do chỉ lấy $10\\log_{10}(3)$ trực tiếp từ hiệu suất phổ.'
    },
    {
      id: 'mcq-exai-1-3', chapter: 1, sectionId: '1.3', sources: ['Tự luyện nâng cao (Mới)'], type: 'single',
      prompt: 'Một bộ chuyển đổi ADC lượng tử hóa đều giữ nguyên dải điện áp và tần số lấy mẫu $f_s$, nhưng nâng số bit mã hóa từ $n = 8$ bit lên $n = 10$ bit. Phát biểu nào mô tả đúng đồng thời cả bước lượng tử $\\Delta$, tỷ số $\\mathrm{SQNR}$ và tốc độ bit $R_b$?',
      options: [
        'Bước $\\Delta$ giảm $2$ lần, $\\mathrm{SQNR}$ tăng khoảng $6.02\\;\\mathrm{dB}$, $R_b$ tăng $25\\%$.',
        'Bước $\\Delta$ giảm $4$ lần, $\\mathrm{SQNR}$ tăng khoảng $6.02\\;\\mathrm{dB}$, $R_b$ tăng $20\\%$.',
        'Bước $\\Delta$ giảm $2$ lần, $\\mathrm{SQNR}$ tăng khoảng $12.04\\;\\mathrm{dB}$, $R_b$ tăng $20\\%$.',
        'Bước $\\Delta$ giảm $4$ lần, $\\mathrm{SQNR}$ tăng khoảng $12.04\\;\\mathrm{dB}$, $R_b$ tăng $25\\%$.'
      ],
      correct: 3,
      explanation: 'Tăng $2$ bit làm số mức $L=2^n$ tăng $4$ lần ($\\Delta$ giảm $4$ lần), $\\mathrm{SQNR}$ tăng $2\\times 6.02 = 12.04\\;\\mathrm{dB}$ và $R_b$ tăng từ $8f_s$ lên $10f_s$ ($+25\\%$).',
      basis: 'Theo công thức ADC lượng tử hóa đều ở Mục 1.3: $L = 2^n$, $\\Delta = \\frac{V_{\\mathrm{pp}}}{2^n}$, $\\mathrm{SQNR}_{\\mathrm{dB}} \\approx 6.02n + 1.76$, và $R_b = n f_s$.',
      method: 'So sánh tỉ số giữa $n_2 = 10$ và $n_1 = 8$: (1) $\\Delta_2 / \\Delta_1 = 2^{8-10} = 1/4$; (2) $\\Delta\\mathrm{SQNR} = 6.02(10 - 8) = 12.04\\;\\mathrm{dB}$; (3) $(R_{b2} - R_{b1})/R_{b1} = (10-8)/8 = 0.25 = 25\\%$.',
      why: '<strong>Chọn D:</strong> cả ba thông số đều chuẩn xác. Loại <strong>A</strong> và <strong>C</strong> vì nhầm tăng $2$ bit là giảm $\\Delta$ đi $2$ lần (thực ra là $2^2 = 4$ lần); loại <strong>B</strong> vì nhầm mức tăng $\\mathrm{SQNR}$ của $1$ bit ($6.02\\;\\mathrm{dB}$) và lấy nhầm mẫu số $10$ thay vì $8$ khi tính phần trăm tăng $R_b$ ($2/10 = 20\\%$).'
    },
    {
      id: 'mcq-exai-1-4', chapter: 1, sectionId: '1.4', sources: ['Tự luyện nâng cao (Mới)'], type: 'multi',
      prompt: 'Chọn tất cả các phát biểu chính xác về vai trò của các khối trong hệ thống truyền thông số (Mục 1.4):',
      options: [
        'Mã hóa nguồn loại bỏ tính dư thừa thống kê của dữ liệu để giảm tốc độ bit trung bình cần truyền.',
        'Mã hóa kênh cũng giúp giảm tốc độ bit trên kênh nhờ nén các bit kiểm tra thành dạng ngắn hơn.',
        'Điều chế ánh xạ chuỗi bit sang các dạng sóng vật lý phù hợp với băng tần và đặc tính kênh truyền.',
        'Mã hóa kênh chủ động thêm dư thừa có cấu trúc để phía thu phát hiện và/hoặc sửa lỗi bit do nhiễu.'
      ],
      correct: [0, 2, 3],
      explanation: 'Mã hóa nguồn nén bit, mã hóa kênh thêm bit dư thừa có cấu trúc để sửa lỗi (tăng tốc độ bit trên kênh), và điều chế chuyển bit sang dạng sóng vật lý.',
      basis: 'Theo sơ đồ khối hệ thống truyền thông số Mục 1.4, hai khối mã hóa nguồn và mã hóa kênh thực hiện hai nhiệm vụ đối ngược nhau về mặt dư thừa bit, trước khi khối điều chế chuyển đổi miền rời rạc sang dạng sóng liên tục.',
      method: 'Đối chiếu trực tiếp mục tiêu từng khối: Mã hóa nguồn → giảm dư thừa ($R_b$ giảm); Mã hóa kênh → thêm dư thừa có kiểm soát ($R_b$ tăng, BER giảm); Điều chế → chuyển bit thành sóng điện từ khớp với kênh vật lý.',
      why: '<strong>Chọn A, C, D:</strong> mô tả chuẩn xác cả ba khối chức năng cốt lõi. Loại <strong>B</strong> vì đó là bẫy đảo ngược vai trò: mã hóa kênh (như Hamming, LDPC, Turbo) làm <em>tăng</em> tốc độ bit truyền ($R_c = R_b / r$ với tỷ lệ mã $r &lt; 1$), không hề nén dữ liệu.'
    },
    {
      id: 'mcq-exai-1-5', chapter: 1, sectionId: '1.6', sources: ['Tự luyện nâng cao (Mới)'], type: 'multi',
      prompt: 'Trong các nhận định kỹ thuật dưới đây về công nghệ truyền thông và giới hạn dung lượng, chọn các phát biểu đúng:',
      options: [
        'Trên kênh AWGN có $S$ và $N_0$ cố định, khi tăng băng thông $B \\to \\infty$ thì dung lượng kênh $C \\to \\infty$.',
        'Trong cùng điều kiện đường truyền thẳng, vệ tinh quỹ đạo GEO có độ trễ lan truyền lớn hơn đáng kể so với LEO.',
        'Bluetooth ở băng ISM $2.4\\;\\mathrm{GHz}$ dùng kỹ thuật nhảy tần trải phổ FHSS để tránh nhiễu giao thoa với Wi-Fi.',
        'Hiệu quả năng lượng của kênh AWGN càng kém đi khi ta mở rộng băng thông $B$ ở mức công suất phát cố định.'
      ],
      correct: [1, 2],
      explanation: 'GEO (~35 786 km) có độ trễ lớn hơn nhiều so với LEO; Bluetooth dùng FHSS. Khi $B\\to\\infty$, $C$ bị chặn trên hữu hạn bởi $1.44 S/N_0$ và hiệu quả năng lượng lại tốt lên (tới ngưỡng $-1.59\\;\\mathrm{dB}$).',
      basis: 'Tổng hợp Mục 1.5 (giới hạn Shannon khi $B \\to \\infty$ và ngưỡng $E_b/N_0 \\ge \\ln 2 \\approx -1.59\\;\\mathrm{dB}$) và Mục 1.6 (quỹ đạo vệ tinh GEO/MEO/LEO và công nghệ Bluetooth FHSS).',
      method: 'Kiểm tra từng mệnh đề độc lập: (A) lấy giới hạn $\\lim_{B\\to\\infty} B\\log_2(1 + S/(BN_0)) = 1.44 S/N_0 &lt; \\infty$; (D) khi $B$ lớn, $E_b/N_0$ tối thiểu cần thiết giảm dần về $-1.59\\;\\mathrm{dB}$ (hiệu quả năng lượng <em>tốt hơn</em>, chỉ có hiệu suất phổ giảm!).',
      why: '<strong>Chọn B, C:</strong> B đúng vì độ cao quỹ đạo GEO ($35{,}786\\;\\mathrm{km}$) gấp hàng chục lần LEO ($&lt;2{,}000\\;\\mathrm{km}$); C đúng chuẩn Bluetooth FHSS ($79$ kênh $\\times 1\\;\\mathrm{MHz}$). Loại <strong>A</strong> (nhầm giới hạn $\\approx 1.44 S/N_0$ thành $\\infty$); loại <strong>D</strong> (đánh tráo hiệu suất phổ $\\eta$ giảm với hiệu quả năng lượng).'
    },

    // ================= CHƯƠNG 2 (5 Qs: 3 single, 2 multi) =================
    {
      id: 'mcq-exai-2-1', chapter: 2, sectionId: '2.5', sources: ['Tự luyện nâng cao (Mới)'], type: 'single',
      prompt: 'Tốc độ lấy mẫu tối thiểu Nyquist của tín hiệu $x(t) = 4\\cos(200\\pi t)\\sin(600\\pi t)$ là:',
      options: [
        '$800\\;\\mathrm{Hz}$',
        '$600\\;\\mathrm{Hz}$',
        '$1200\\;\\mathrm{Hz}$',
        '$400\\;\\mathrm{Hz}$'
      ],
      correct: 0,
      explanation: 'Dùng công thức tích thành tổng: $x(t) = 2[\\sin(800\\pi t) + \\sin(400\\pi t)]$, suy ra $f_{\\max} = 400\\;\\mathrm{Hz}$ và $f_N = 2f_{\\max} = 800\\;\\mathrm{Hz}$.',
      basis: 'Theo định lý lấy mẫu Nyquist–Shannon (Mục 2.5), cần đưa tín hiệu về tổng tuyến tính các hàm điều hòa thuần túy $A_k\\cos(2\\pi f_k t + \\varphi_k)$ trước khi đọc tần số cực đại $f_{\\max}$.',
      method: 'Áp dụng $\\cos\\alpha\\sin\\beta = \\frac{1}{2}[\\sin(\\alpha+\\beta) + \\sin(\\beta-\\alpha)]$: $4\\cos(200\\pi t)\\sin(600\\pi t) = 2\\sin(800\\pi t) + 2\\sin(400\\pi t)$. Tần số các thành phần là $f_1 = 200\\;\\mathrm{Hz}$ và $f_2 = 400\\;\\mathrm{Hz}$, nên $f_N = 2\\times 400 = 800\\;\\mathrm{Hz}$.',
      why: '<strong>Chọn A ($800\\;\\mathrm{Hz}$):</strong> đọc đúng $f_{\\max} = 400\\;\\mathrm{Hz}$ sau khi khai triển tích thành tổng. Loại <strong>B ($600\\;\\mathrm{Hz}$)</strong> do lấy nhầm tần số $300\\;\\mathrm{Hz}$ của thừa số $\\sin(600\\pi t)$ rồi nhân $2$; loại <strong>C ($1200\\;\\mathrm{Hz}$)</strong> do quên chia $2\\pi$ (lẫn tần số góc với Hz); loại <strong>D ($400\\;\\mathrm{Hz}$)</strong> do quên nhân $2$ khi tính $f_N = 2f_{\\max}$.'
    },
    {
      id: 'mcq-exai-2-2', chapter: 2, sectionId: '2.6', sources: ['Tự luyện nâng cao (Mới)'], type: 'single',
      prompt: 'Cho tín hiệu năng lượng $x(t)$ có năng lượng $E_x = 12$. Năng lượng của tín hiệu biến đổi $y(t) = 2x(3t - 5)$ bằng:',
      options: [
        '$8$',
        '$48$',
        '$16$',
        '$144$'
      ],
      correct: 2,
      explanation: 'Dịch thời gian không đổi năng lượng, biên độ nhân $2$ làm năng lượng nhân $4$, và nén thời gian $3$ lần làm năng lượng chia $3$: $E_y = \\frac{2^2}{3}\\times 12 = 16$.',
      basis: 'Theo quy tắc biến đổi tín hiệu (Mục 2.6 &amp; 2.8), với $y(t) = A\\,x(at + b)$ ($a \\neq 0$), năng lượng thỏa mãn $E_y = \\frac{|A|^2}{|a|}E_x$, trong khi công suất trung bình thỏa mãn $P_y = |A|^2 P_x$.',
      method: 'Thực hiện phép đổi biến $u = 3t - 5 \\implies dt = \\frac{du}{3}$ trong tích phân: $E_y = \\int_{-\\infty}^{\\infty} |2x(3t-5)|^2\\,dt = \\frac{4}{3}\\int_{-\\infty}^{\\infty}|x(u)|^2\\,du = \\frac{4}{3}\\times 12 = 16$.',
      why: '<strong>Chọn C ($16$):</strong> áp dụng đúng cả $|A|^2 = 4$ và chia cho $|a| = 3$. Loại <strong>A ($8$)</strong> do quên bình phương biên độ ($2\\cdot 12 / 3$); loại <strong>B ($48$)</strong> do quên chia cho hệ số nén thời gian $a = 3$; loại <strong>D ($144$)</strong> do nhân nhầm với $3$ thay vì chia $3$ ($4\\times 12\\times 3$).'
    },
    {
      id: 'mcq-exai-2-3', chapter: 2, sectionId: '2.5', sources: ['Tự luyện nâng cao (Mới)'], type: 'single',
      prompt: 'Tín hiệu rời rạc $x[n]$ nào dưới đây là tín hiệu <strong>tuần hoàn</strong>?',
      options: [
        '$x[n] = \\cos(2n)$',
        '$x[n] = \\cos\\!\\left(\\frac{3\\pi}{4}n\\right)$',
        '$x[n] = \\cos(\\sqrt{2}\\pi n)$',
        '$x[n] = e^{j0.5n}$'
      ],
      correct: 1,
      explanation: 'Với tín hiệu rời rạc, chỉ khi $\\frac{\\omega_0}{2\\pi}$ là số hữu tỉ thì mới tuần hoàn: $\\frac{3\\pi/4}{2\\pi} = \\frac{3}{8} \\in \\mathbb{Q}$ (chu kỳ $N = 8$).',
      basis: 'Theo Mục 2.5, khác với tín hiệu liên tục (mọi hàm $\\cos(\\omega_0 t)$ đều tuần hoàn), tín hiệu rời rạc $x[n] = e^{j\\omega_0 n}$ hay $\\cos(\\omega_0 n)$ chỉ tuần hoàn khi tồn tại số nguyên dương $N$ sao cho $\\omega_0 N = 2\\pi k \\iff \\frac{\\omega_0}{2\\pi} \\in \\mathbb{Q}$.',
      method: 'Lập tỷ số $f_0 = \\frac{\\omega_0}{2\\pi}$ cho từng phương án và kiểm tra tính hữu tỉ: (A) $\\frac{1}{\\pi}$ vô tỉ; (B) $\\frac{3}{8}$ hữu tỉ ($N=8, k=3$); (C) $\\frac{\\sqrt{2}}{2}$ vô tỉ; (D) $\\frac{1}{4\\pi}$ vô tỉ.',
      why: '<strong>Chọn B:</strong> duy nhất có $\\frac{\\omega_0}{2\\pi} = \\frac{3}{8}$ là số hữu tỉ nên lặp lại chính xác sau $N = 8$ mẫu. Loại <strong>A</strong> và <strong>D</strong> do thiếu thừa số $\\pi$ trong tần số góc $\\omega_0$ khiến tỷ số chứa $\\frac{1}{\\pi}$ vô tỉ; loại <strong>C</strong> do chứa $\\sqrt{2}$ vô tỉ.'
    },
    {
      id: 'mcq-exai-2-4', chapter: 2, sectionId: '2.6', sources: ['Tự luyện nâng cao (Mới)'], type: 'multi',
      prompt: 'Chọn tất cả các khẳng định chính xác về năng lượng và công suất của các tín hiệu sau:',
      options: [
        'Tín hiệu phức $x(t) = 2e^{j(2\\pi f_0 t + \\pi/3)}$ là tín hiệu công suất với $P_x = 4$.',
        'Tín hiệu bậc nhảy đơn vị $u(t)$ là tín hiệu công suất với $P_u = 1/2$.',
        'Tín hiệu hàm mũ hai phía $x(t) = e^{-2|t|}$ là tín hiệu năng lượng với $E_x = 1/4$.',
        'Tín hiệu $x(t) = t\\,u(t)$ không thuộc lớp tín hiệu năng lượng lẫn lớp tín hiệu công suất.'
      ],
      correct: [0, 1, 3],
      explanation: '$|2e^{j\\phi}|^2=4\\implies P=4$; $u(t)$ chỉ bằng $1$ trên nửa trục nên $P=1/2$; $t\\,u(t)$ có $E=P=\\infty$. Riêng $e^{-2|t|}$ có $E = 2\\int_0^\\infty e^{-4t}dt = 1/2$ (không phải $1/4$).',
      basis: 'Theo định nghĩa $E_x = \\int_{-\\infty}^{\\infty} |x(t)|^2 dt$ và $P_x = \\lim_{T\\to\\infty}\\frac{1}{T}\\int_{-T/2}^{T/2} |x(t)|^2 dt$ ở Mục 2.6.',
      method: 'Tính nhanh từng câu: (A) $|x(t)|^2 = 4$ hằng số $\\implies P_x = 4$; (B) $P_u = \\lim_{T\\to\\infty}\\frac{1}{T}\\int_0^{T/2} 1\\,dt = \\frac{1}{2}$; (C) $E_x = 2\\int_0^\\infty e^{-4t}\\,dt = 2\\cdot\\frac{1}{4} = \\frac{1}{2}$; (D) $\\int_0^{T/2} t^2 dt = T^3/24$ khiến cả $E$ lẫn $P$ tiến tới $\\infty$.',
      why: '<strong>Chọn A, B, D:</strong> cả ba đều đúng định nghĩa tích phân. Loại <strong>C</strong> vì mắc bẫy quên nhân đôi $2$ cho phần âm $t &lt; 0$ của hàm chẵn $e^{-2|t|}$ (giá trị đúng là $1/2$, còn $1/4$ là năng lượng của $e^{-2t}u(t)$).'
    },
    {
      id: 'mcq-exai-2-5', chapter: 2, sectionId: '2.7', sources: ['Tự luyện nâng cao (Mới)'], type: 'multi',
      prompt: 'Cho hai biến ngẫu nhiên Gauss độc lập $X \\sim \\mathcal{N}(2,\\ 9)$ và $Y \\sim \\mathcal{N}(-1,\\ 16)$. Đặt $Z = X - Y$. Chọn các kết luận đúng:',
      options: [
        'Biến ngẫu nhiên $Z$ có phân phối chuẩn $\\mathcal{N}(3,\\ 25)$.',
        'Biến ngẫu nhiên $Z$ có phân phối chuẩn $\\mathcal{N}(3,\\ 7)$.',
        'Moment bậc hai của $X$ thỏa mãn $\\mathbb{E}[X^2] = 13$.',
        'Phương sai của $2X + 1$ bằng $18$.'
      ],
      correct: [0, 2],
      explanation: 'Với $X, Y$ độc lập: $\\mu_{X-Y}=2-(-1)=3$, $\\sigma^2_{X-Y}=9+16=25$, $\\mathbb{E}[X^2]=\\sigma_X^2+\\mu_X^2=9+4=13$, còn $\\mathrm{Var}(2X+1)=4\\times 9=36$.',
      basis: 'Theo tính chất kỳ vọng và phương sai của biến ngẫu nhiên độc lập ở Mục 2.7: $\\mathrm{Var}(aX + bY + c) = a^2\\mathrm{Var}(X) + b^2\\mathrm{Var}(Y)$ và $\\mathbb{E}[X^2] = \\mathrm{Var}(X) + (\\mathbb{E}[X])^2$.',
      method: 'Chú ý quy ước $\\mathcal{N}(\\mu, \\sigma^2)$ nên $\\sigma_X^2 = 9, \\sigma_Y^2 = 16$. Khi lấy hiệu $X - Y$, hệ số $b = -1$ bình phương vẫn bằng $+1$, nên phương sai <em>cộng lại</em> thành $9 + 16 = 25$.',
      why: '<strong>Chọn A, C:</strong> A đúng cả kỳ vọng $2 - (-1) = 3$ lẫn phương sai $9 + 16 = 25$; C đúng $\\mathbb{E}[X^2] = 9 + 2^2 = 13$. Loại <strong>B</strong> vì mắc lỗi trừ phương sai ($16 - 9 = 7$); loại <strong>D</strong> vì quên bình phương hệ số $2$ trước $X$ ($2^2 \\times 9 = 36$, không phải $2\\times 9 = 18$).'
    },

    // ================= CHƯƠNG 3 (5 Qs: 3 single, 2 multi) =================
    {
      id: 'mcq-exai-3-1', chapter: 3, sectionId: '3.8', sources: ['Tự luyện nâng cao (Mới)'], type: 'single',
      prompt: 'Một bộ phát $8$-PSK truyền dữ liệu ở tốc độ bit $R_b = 6\\;\\mathrm{Mbps}$ trên sóng mang $f_0 = 10\\;\\mathrm{MHz}$. Chu kỳ ký hiệu $T$ và số chu kỳ sóng mang chứa trong một ký hiệu lần lượt là:',
      options: [
        '$T = 1.33\\;\\mu\\mathrm{s}$ và $13.3$ chu kỳ.',
        '$T = 0.167\\;\\mu\\mathrm{s}$ và $1.67$ chu kỳ.',
        '$T = 0.5\\;\\mu\\mathrm{s}$ và $3$ chu kỳ.',
        '$T = 0.5\\;\\mu\\mathrm{s}$ và $5$ chu kỳ.'
      ],
      correct: 3,
      explanation: '$m=8 \\implies k=3$ bit/ký hiệu, $R_s = R_b/k = 2\\;\\mathrm{Mbaud} \\implies T = 0.5\\;\\mu\\mathrm{s}$, số chu kỳ $= f_0 T = 10\\times 0.5 = 5$.',
      basis: 'Theo Mục 3.3 &amp; 3.8, với chòm sao $m$ tín hiệu ($m = 2^k$), tốc độ ký hiệu là $R_s = R_b / k$, chu kỳ ký hiệu là $T = k T_b = 1 / R_s$, và số chu kỳ sóng mang trên mỗi ký hiệu bằng tích $f_0 T$.',
      method: 'Tính tuần tự: (1) $k = \\log_2 8 = 3$; (2) $T_b = 1/(6\\;\\mathrm{Mbps}) = \\frac{1}{6}\\;\\mu\\mathrm{s}$; (3) $T = 3T_b = 0.5\\;\\mu\\mathrm{s}$; (4) $N_c = f_0 T = (10\\;\\mathrm{MHz})(0.5\\;\\mu\\mathrm{s}) = 5$ chu kỳ.',
      why: '<strong>Chọn D:</strong> đúng cả chu kỳ $T = 0.5\\;\\mu\\mathrm{s}$ lẫn số chu kỳ sóng mang $5$. Loại <strong>A</strong> vì nhầm $k = m = 8$; loại <strong>B</strong> vì dùng $T_b$ thay vì $T = kT_b$; loại <strong>C</strong> vì nhầm số chu kỳ bằng số bit/ký hiệu $k = 3$ thay vì tính $f_0 T$.'
    },
    {
      id: 'mcq-exai-3-2', chapter: 3, sectionId: '3.6', sources: ['Tự luyện nâng cao (Mới)'], type: 'single',
      prompt: 'Trong không gian Hamming 4 chiều $\\mathbb{H}_4 = \\{0, 1\\}^4$, có tất cả bao nhiêu cặp vector <strong>không có thứ tự</strong> cách nhau đúng khoảng cách Hamming $d_H = 1$?',
      options: [
        '$16$ cặp.',
        '$32$ cặp.',
        '$24$ cặp.',
        '$64$ cặp.'
      ],
      correct: 1,
      explanation: 'Mỗi đỉnh trong $2^4 = 16$ đỉnh có $4$ láng giềng cách $1$ bit, nên số cạnh không thứ tự là $\\frac{16 \\times 4}{2} = 32$.',
      basis: 'Không gian Hamming $\\mathbb{H}_k$ tương đương siêu lập phương $k$ chiều (Mục 3.6): gồm $2^k$ đỉnh, mỗi đỉnh có đúng $k$ láng giềng cách khoảng cách $d_H = 1$.',
      method: 'Áp dụng công thức bắt tay đồ thị: số cặp không thứ tự bằng $\\frac{1}{2}\\cdot |\\mathbb{H}_k|\\cdot k = k\\cdot 2^{k-1}$. Với $k = 4$: $4 \\times 2^3 = 32$ cặp.',
      why: '<strong>Chọn B ($32$):</strong> đếm chuẩn xác mỗi cạnh đúng $1$ lần. Loại <strong>A ($16$)</strong> vì chỉ mới đếm số đỉnh $|\\mathbb{H}_4|$; loại <strong>C ($24$)</strong> vì tính nhầm $4\\times 6$; loại <strong>D ($64$)</strong> vì quên chia $2$ nên đã đếm lặp mỗi cặp có thứ tự $(u, v)$ và $(v, u)$.'
    },
    {
      id: 'mcq-exai-3-3', chapter: 3, sectionId: '3.8', sources: ['Tự luyện nâng cao (Mới)'], type: 'single',
      prompt: 'Xét tín hiệu 2-FSK dùng hai sóng mang $s_1(t) = A P_T(t)\\cos(2\\pi f_1 t)$ và $s_2(t) = A P_T(t)\\cos(2\\pi f_2 t)$ cùng pha ban đầu ($f_1, f_2 \\gg 1/T$). Khoảng cách tần số tối thiểu $|f_2 - f_1|$ để hai tín hiệu trực giao trên $[0, T]$ khi thu kết hợp (coherent) là:',
      options: [
        '$\\frac{1}{2T}$',
        '$\\frac{1}{T}$',
        '$\\frac{3}{4T}$',
        '$\\frac{2}{T}$'
      ],
      correct: 0,
      explanation: 'Với hai sóng mang đồng pha, tích vô hướng $\\langle s_1, s_2\\rangle \\approx \\frac{A^2}{2}\\int_0^T \\cos(2\\pi\\Delta f t)\\,dt = \\frac{A^2\\sin(2\\pi\\Delta f T)}{4\\pi\\Delta f} = 0$ đạt nghiệm dương nhỏ nhất khi $2\\pi\\Delta f T = \\pi \\iff \\Delta f = \\frac{1}{2T}$.',
      basis: 'Theo điều kiện trực giao tín hiệu thông dải Mục 3.8 &amp; 4.3, ta khai triển tích $\\cos(2\\pi f_1 t)\\cos(2\\pi f_2 t) = \\frac{1}{2}[\\cos(2\\pi(f_2-f_1)t) + \\cos(2\\pi(f_2+f_1)t)]$ trên $[0, T]$.',
      method: 'Khi $f_1 + f_2 \\gg 1/T$, tích phân thành phần tần số tổng xấp xỉ $0$. Giải phương trình $\\sin(2\\pi |f_2-f_1| T) = 0$ với $|f_2 - f_1| &gt; 0$ cho $|f_2 - f_1| = \\frac{n}{2T}$ ($n = 1, 2, \\dots$). Nghiệm nhỏ nhất ứng với $n = 1$.',
      why: '<strong>Chọn A ($\\frac{1}{2T}$):</strong> là khoảng cách tối thiểu của 2-FSK trực giao kết hợp (chính là điều chế MSK). Loại <strong>B ($\\frac{1}{T}$)</strong> vì đó là điều kiện của thu <em>không kết hợp</em> (non-coherent, hay dùng trong bài tập khi $f_2 - f_1 = 1/T$); loại <strong>C ($\\frac{3}{4T}$)</strong> vì làm $\\sin(3\\pi/2) = -1 \\neq 0$; loại <strong>D ($\\frac{2}{T}$)</strong> không phải tối thiểu.'
    },
    {
      id: 'mcq-exai-3-4', chapter: 3, sectionId: '3.8', sources: ['Tự luyện nâng cao (Mới)'], type: 'multi',
      prompt: 'So sánh bốn mã đường truyền Bipolar NRZ, Unipolar NRZ, Bipolar RZ và Manchester (ở cùng tốc độ bit $R_b = 1/T_b$). Chọn các nhận định đúng:',
      options: [
        'Bipolar NRZ có khả năng tự đồng bộ đồng hồ tốt nhất khi gặp chuỗi bit <code>0000000</code> dài.',
        'Manchester triệt tiêu thành phần DC tại $f = 0$ nhờ hai nửa xung trái dấu có diện tích bằng nhau.',
        'Cả Bipolar RZ và Manchester đều yêu cầu băng thông búp chính rộng gấp đôi so với Bipolar NRZ.',
        'Unipolar NRZ phát sinh vạch phổ rời rạc DC tại $f = 0$ khi hai bit $0$ và $1$ đồng xác suất.'
      ],
      correct: [1, 2, 3],
      explanation: 'Manchester không có DC, Manchester & Bipolar RZ có độ rộng xung cơ sở $T_b/2$ (búp chính gấp đôi NRZ), và Unipolar NRZ có $\\mu_a = A/2$ tạo vạch DC. Riêng Bipolar NRZ mất đồng bộ trên chuỗi bit giống nhau dài.',
      basis: 'Tổng hợp đặc tính dạng sóng và phổ của các mã đường truyền ở Mục 3.8 &amp; 10.3: mã có biên chuyển mức trong mỗi chu kỳ bit giúp khôi phục đồng hồ; độ rộng xung giảm một nửa làm phổ mở rộng gấp đôi.',
      method: 'Kiểm tra từng tiêu chí: (1) Đồng bộ trên chuỗi <code>0000000</code> → NRZ giữ mức phẳng nên mất đồng bộ; (2) DC → xét trung bình $P(0)$ và $\\mu_a$; (3) Băng thông → nghịch đảo độ rộng xung con ($T_b$ vs $T_b/2$).',
      why: '<strong>Chọn B, C, D:</strong> B đúng vì xung Manchester có tích phân trên $[0, T_b]$ bằng $0$; C đúng vì cả Bipolar RZ lẫn Manchester đều chuyển mức ở $T_b/2$ nên búp chính đến $2/T_b$ (so với $1/T_b$ của NRZ); D đúng vì $\\mu_a = (0 + A)/2 = A/2 \\neq 0$. Loại <strong>A</strong> vì chuỗi bit <code>0</code> dài trong Bipolar NRZ tạo mức điện áp không đổi $-A$.'
    },
    {
      id: 'mcq-exai-3-5', chapter: 3, sectionId: '3.6', sources: ['Tự luyện nâng cao (Mới)'], type: 'multi',
      prompt: 'Xét việc gán nhãn nhị phân độ dài $k = 2$ hoặc $k = 3$ cho các chòm sao điều chế. Chọn các ánh xạ thỏa mãn đúng điều kiện mã <strong>Gray</strong>:',
      options: [
        '4-PSK đặt quanh vòng tròn theo thứ tự pha tăng dần: <code>00, 01, 11, 10</code>.',
        '4-PAM sắp xếp theo biên độ tăng dần: <code>00, 01, 10, 11</code>.',
        '8-PSK quanh vòng tròn theo thứ tự pha tăng dần: <code>000, 001, 010, 011, 111, 110, 101, 100</code>.',
        '4-PAM sắp xếp theo biên độ tăng dần: <code>01, 00, 10, 11</code>.'
      ],
      correct: [0, 3],
      explanation: 'Kiểm tra khoảng cách Hamming từng cặp kề nhau: <code>00,01,11,10</code> và <code>01,00,10,11</code> đều chỉ đổi $1$ bit (kể cả khép vòng); hai dãy còn lại bị lỗi $d_H = 2$ giữa các mức kề.',
      basis: 'Theo định nghĩa gán nhãn Gray (Mục 3.6 &amp; 8.3), mọi cặp ký hiệu <em>kề nhau gần nhất</em> trong không gian tín hiệu bắt buộc phải có $d_H = 1$ (đối với $m$-PSK vòng tròn, cần kiểm tra cả cặp cuối nối về cặp đầu!).',
      method: 'Tính nhanh $d_H$ giữa từng cặp liên tiếp: (A) $1,1,1$ và vòng cuối $d_H(10,00)=1$ ✓; (B) $d_H(01,10)=2$ ✗; (C) $d_H(001,010)=2$ ✗; (D) $d_H(01,00)=1,\\ d_H(00,10)=1,\\ d_H(10,11)=1$ (tương đương đảo bit 1 của Gray chuẩn!) ✓.',
      why: '<strong>Chọn A, D:</strong> nhiều bạn dễ bỏ sót D vì chỉ học thuộc duy nhất mẫu <code>00,01,11,10</code>; thực tế phép quay vòng hoặc XOR cùng một mặt nạ bit vẫn bảo toàn hoàn toàn tính chất Gray ($d_H=1$)! Loại <strong>B</strong> (mã nhị phân tự nhiên có $d_H(01,10)=2$) và <strong>C</strong> (nhảy sai ngay cặp <code>001–010</code> và <code>110–101</code>).'
    },

    // ================= CHƯƠNG 4 (5 Qs: 3 single, 2 multi) =================
    {
      id: 'mcq-exai-4-1', chapter: 4, sectionId: '4.3', sources: ['Tự luyện nâng cao (Mới)'], type: 'single',
      prompt: 'Số chiều $d$ của không gian tín hiệu $\\mathcal{S}$ sinh bởi tập $4$ xung chữ nhật $\\mathcal{M} = \\left\\{P_T(t),\\; P_T\\!\\left(t - \\frac{T}{2}\\right),\\; P_{T/2}(t),\\; P_{T/2}\\!\\left(t - \\frac{T}{2}\\right)\\right\\}$ là:',
      options: [
        '$d = 1$',
        '$d = 2$',
        '$d = 3$',
        '$d = 4$'
      ],
      correct: 2,
      explanation: 'Bốn xung là tổ hợp tuyến tính của đúng $3$ xung trực giao rời nhau trên $[0, T/2)$, $[T/2, T)$ và $[T, 3T/2)$, nên $d = 3$.',
      basis: 'Theo thuật toán Gram–Schmidt (Mục 4.3), số chiều $d$ bằng số vector độc lập tuyến tính lớn nhất trong tập $\\mathcal{M}$ (luôn thỏa mãn $d \\le |\\mathcal{M}|$).',
      method: 'Chia trục thời gian thành $3$ đoạn con rời nhau $[0, T/2), [T/2, T), [T, 3T/2)$ mà mọi xung đều hằng số. Biểu diễn ma trận tọa độ theo 3 hàm chỉ thị đó: $s_1=(1,1,0)$, $s_2=(0,1,1)$, $s_3=(1,0,0)$, $s_4=(0,1,0)$. Rõ ràng $s_1 = s_3 + s_4$ nên hạng ma trận bằng $3$.',
      why: '<strong>Chọn C ($d = 3$):</strong> phát hiện đúng phụ thuộc tuyến tính $P_T(t) = P_{T/2}(t) + P_{T/2}(t - T/2)$ trong khi $s_2$ phủ sang đoạn mới $[T, 3T/2)$ nên độc lập. Loại <strong>D ($4$)</strong> vì quên kiểm tra phụ thuộc tuyến tính; loại <strong>B ($2$)</strong> vì bỏ sót đoạn $[T, 3T/2)$ hoặc nhầm $s_2$ phụ thuộc $s_1$; loại <strong>A ($1$)</strong> vì các xung khác nhau miền hỗ trợ.'
    },
    {
      id: 'mcq-exai-4-2', chapter: 4, sectionId: '4.5', sources: ['Tự luyện nâng cao (Mới)'], type: 'single',
      prompt: 'Cho chòm sao vector 3 điểm đồng xác suất $\\overline{\\mathcal{M}} = \\{(2,\\ 0),\\; (0,\\ 2),\\; (-2,\\ -2)\\}$. Năng lượng trung bình mỗi ký hiệu $E_s$ và năng lượng trung bình mỗi bit $E_b$ lần lượt là:',
      options: [
        '$E_s = \\frac{16}{3}$ và $E_b = \\frac{16}{3\\log_2 3}$.',
        '$E_s = \\frac{16}{3}$ và $E_b = \\frac{16}{9}$.',
        '$E_s = 4$ và $E_b = \\frac{4}{\\log_2 3}$.',
        '$E_s = \\frac{16}{3}$ và $E_b = \\frac{8}{3}$.'
      ],
      correct: 0,
      explanation: 'Năng lượng 3 điểm là $4, 4, 8 \\implies E_s = \\frac{4+4+8}{3} = \\frac{16}{3}$, và với $m = 3 \\implies k = \\log_2 3 \\implies E_b = \\frac{16}{3\\log_2 3}$.',
      basis: 'Theo định lý bảo toàn năng lượng (Mục 4.5): $E_i = \\|\\mathbf{s}_i\\|^2$, $E_s = \\frac{1}{m}\\sum_{i=1}^m E_i$ (khi đồng xác suất) và $E_b = \\frac{E_s}{\\log_2 m}$.',
      method: 'Tính bình phương chuẩn từng vector: $E_1 = 2^2 + 0^2 = 4$, $E_2 = 0^2 + 2^2 = 4$, $E_3 = (-2)^2 + (-2)^2 = 8$. Trung bình $E_s = 16/3$, sau đó chia cho $k = \\log_2 3 \\approx 1.585$.',
      why: '<strong>Chọn A:</strong> tính đúng cả $E_s$ lẫn $E_b$. Loại <strong>B</strong> do chia $E_s$ cho $m = 3$ thay vì $\\log_2 3$; loại <strong>C</strong> do tưởng $E_3 = 4$ như hai điểm đầu; loại <strong>D</strong> do chia nhầm cho $2$ (số chiều không gian $d = 2$ thay vì số bit/ký hiệu $k = \\log_2 3$).'
    },
    {
      id: 'mcq-exai-4-3', chapter: 4, sectionId: '4.3', sources: ['Tự luyện nâng cao (Mới)'], type: 'single',
      prompt: 'Khi chạy thuật toán Gram–Schmidt trên cùng một chùm tín hiệu $\\mathcal{M}$, nếu ta đổi thứ tự đưa các tín hiệu vào thuật toán (chẳng hạn xét $s_2$ trước $s_1$), đại lượng nào sau đây <strong>bị thay đổi</strong>?',
      options: [
        'Số chiều $d$ của không gian tín hiệu $\\mathcal{S}$.',
        'Khoảng cách Euclid $d_E(\\mathbf{s}_i, \\mathbf{s}_j)$ giữa các cặp ký hiệu.',
        'Năng lượng trung bình mỗi ký hiệu $E_s$.',
        'Tập hàm cơ sở trực chuẩn $\\mathcal{B} = \\{b_1(t), \\dots, b_d(t)\\}$ thu được.'
      ],
      correct: 3,
      explanation: 'Đổi thứ tự đầu vào làm xoay hệ trục cơ sở trực chuẩn $\\mathcal{B}$ và đổi tọa độ cụ thể, nhưng số chiều $d$, khoảng cách Euclid và năng lượng hoàn toàn bất biến.',
      basis: 'Theo cấu trúc hình học của không gian Hilbert tín hiệu (Mục 4.3 &amp; 4.5), hai cơ sở trực chuẩn của cùng một không gian con $\\mathcal{S}$ luôn liên hệ nhau qua một ma trận trực giao (phép quay/phản xạ).',
      method: 'Dùng tính bất biến của phép quay trong $\\mathbb{R}^d$: phép trực giao giữ nguyên tích vô hướng, độ dài vector ($E_i$) và khoảng cách giữa mọi cặp điểm ($d_E$), chỉ thay đổi biểu thức các trục cơ sở $\\mathcal{B}$ và bộ số tọa độ.',
      why: '<strong>Chọn D:</strong> vì $b_1(t)$ luôn chuẩn hóa trực tiếp từ tín hiệu đưa vào đầu tiên nên đổi thứ tự tạo hệ trục mới. Loại <strong>A, B, C</strong> vì đây đều là các đại lượng bất biến nội tại của chòm sao $\\mathcal{M}$, không phụ thuộc cách chọn hệ cơ sở trực chuẩn.'
    },
    {
      id: 'mcq-exai-4-4', chapter: 4, sectionId: '4.5', sources: ['Tự luyện nâng cao (Mới)'], type: 'multi',
      prompt: 'Chọn tất cả các phát biểu đúng liên quan đến rời rạc hóa tín hiệu và thuật toán Gram–Schmidt:',
      options: [
        'Nếu $\\mathcal{M}$ có $m$ tín hiệu thì số chiều không gian tín hiệu luôn thỏa mãn $d \\le m$.',
        'Phép chiếu sang vector tọa độ bảo toàn năng lượng: $\\|\\mathbf{s}_i\\|^2 = \\int_0^T |s_i(t)|^2\\,dt$.',
        'Tích vô hướng $\\langle s_i, s_j\\rangle$ bằng đúng tích vô hướng Euclid $\\mathbf{s}_i^T \\mathbf{s}_j$ trên cơ sở trực chuẩn.',
        'Nếu tín hiệu $s_k(t) \\equiv 0$ nằm trong $\\mathcal{M}$, nó tạo ra một trục cơ sở riêng nhưng năng lượng bằng $0$.'
      ],
      correct: [0, 1, 2],
      explanation: 'A, B, C là các hệ quả trực tiếp của cơ sở trực chuẩn (Định lý Parseval). Tín hiệu không $s_k \\equiv 0$ không tạo thêm trục cơ sở mới mà được biểu diễn bởi vector gốc $\\mathbf{0}$.',
      basis: 'Theo Định lý 4.1 (bảo toàn tích vô hướng và năng lượng) và quy trình thuật toán Gram–Schmidt ở Mục 4.3–4.5.',
      method: 'Kiểm chứng từng câu: (A) mỗi tín hiệu thêm tối đa $1$ chiều; (B), (C) đúng nhờ $\\langle b_p, b_q\\rangle = \\delta_{pq}$; (D) mâu thuẫn định nghĩa hàm cơ sở vì không thể chuẩn hóa $0 / 0$ thành vector năng lượng đơn vị.',
      why: '<strong>Chọn A, B, C:</strong> đều là những tính chất nền tảng để chuyển bài toán hàm sóng sang hình học Euclid $\\mathbb{R}^d$. Loại <strong>D</strong> vì vector cơ sở bắt buộc có năng lượng đơn vị $\\|b_j\\| = 1$; tín hiệu $0$ bị bỏ qua khi sinh cơ sở (không làm tăng chiều $d$).'
    },
    {
      id: 'mcq-exai-4-5', chapter: 4, sectionId: '4.1', sources: ['Tự luyện nâng cao (Mới)'], type: 'multi',
      prompt: 'Xét quá trình ngẫu nhiên dừng theo nghĩa rộng (WSS) và quá trình Ergodic (Mục 4.1). Chọn các phát biểu đúng:',
      options: [
        'Mọi quá trình ngẫu nhiên dừng theo nghĩa rộng (WSS) đều tự động là quá trình Ergodic.',
        'Với quá trình WSS, kỳ vọng $\\mu_X(t)$ không đổi và tự tương quan $R_X(t_1, t_2)$ chỉ phụ thuộc độ trễ $\\tau = t_2 - t_1$.',
        'Trong mô hình kênh thực tế, tính dừng WSS đủ để suy ra giá trị trung bình thời gian của $1$ hiện thực luôn bằng kỳ vọng thống kê.',
        'Với quá trình Ergodic, ta có thể ước lượng các tham số thống kê (như $\\mu_X, R_X$) bằng trung bình thời gian trên $1$ hiện thực đủ dài.'
      ],
      correct: [1, 3],
      explanation: 'WSS chỉ yêu cầu bất biến thống kê bậc 1–2 theo phép dịch thời gian; tính Ergodic mạnh hơn, cho phép thay trung bình tập hợp bằng trung bình thời gian trên 1 hiện thực.',
      basis: 'Theo Mục 4.1, Ergodic $\\implies$ WSS (cho trung bình bậc tương ứng), nhưng chiều ngược lại <strong>không đúng</strong> (phản ví dụ: biến ngẫu nhiên $X(t) \\equiv A$ hằng số theo thời gian là WSS nhưng không Ergodic!).',
      method: 'Phân biệt rõ hai khái niệm: WSS so sánh <em>tại các thời điểm khác nhau</em> trên tập hợp nhiều hiện thực; Ergodic so sánh <em>trung bình thời gian của 1 hiện thực</em> với <em>trung bình tập hợp</em>.',
      why: '<strong>Chọn B, D:</strong> B nêu chuẩn xác hai điều kiện WSS; D nêu đúng ý nghĩa ứng dụng cốt lõi của quá trình Ergodic (cơ sở của mô phỏng Monte-Carlo). Loại <strong>A</strong> và <strong>C</strong> vì đều nhầm chiều suy luận WSS $\\implies$ Ergodic.'
    },

    // ================= CHƯƠNG 5 (5 Qs: 3 single, 2 multi) =================
    {
      id: 'mcq-exai-5-1', chapter: 5, sectionId: '5.8', sources: ['Tự luyện nâng cao (Mới)'], type: 'single',
      prompt: 'Xét hệ 2-PAM trên kênh AWGN chuẩn ($\\sigma^2 = N_0/2$) với hai điểm tín hiệu $\\mathbf{s}_1 = (-a)$, $\\mathbf{s}_2 = (+a)$ ($a &gt; 0$). Biết xác suất tiên nghiệm $\\Pr(\\mathbf{s}_1) = 0.25$ và $\\Pr(\\mathbf{s}_2) = 0.75$. Ngưỡng quyết định tối ưu <strong>MAP</strong> là:',
      options: [
        '$\\gamma_{\\mathrm{MAP}} = +\\frac{N_0}{4a}\\ln 3$',
        '$\\gamma_{\\mathrm{MAP}} = -\\frac{N_0}{4a}\\ln 3$',
        '$\\gamma_{\\mathrm{MAP}} = -\\frac{N_0}{2a}\\ln 3$',
        '$\\gamma_{\\mathrm{MAP}} = 0$'
      ],
      correct: 1,
      explanation: 'Giải $(r+a)^2 - N_0\\ln 0.25 = (r-a)^2 - N_0\\ln 0.75 \\iff 4ar = N_0\\ln(1/3) \\implies \\gamma = -\\frac{N_0}{4a}\\ln 3 &lt; 0$ (dịch về phía điểm ít xuất hiện hơn $-a$).',
      basis: 'Theo tiêu chuẩn MAP trong kênh AWGN (Mục 5.8), ta chọn chỉ số $i$ cực tiểu hóa $\\|\\mathbf{r} - \\mathbf{s}_i\\|^2 - N_0\\ln\\Pr(\\mathbf{s}_i)$.',
      method: 'Cân bằng hai đại lượng tại ngưỡng $r = \\gamma$: $(\\gamma+a)^2 - N_0\\ln(0.25) = (\\gamma-a)^2 - N_0\\ln(0.75) \\implies 4a\\gamma = N_0\\ln\\frac{0.25}{0.75} = -N_0\\ln 3 \\implies \\gamma = -\\frac{N_0}{4a}\\ln 3$. Kiểm tra trực giác: $s_2(+a)$ xuất hiện nhiều gấp $3$ lần $s_1(-a)$ nên miền $V(s_2)$ phải rộng hơn (ngưỡng lùi sang trái, tức $\\gamma &lt; 0$!).',
      why: '<strong>Chọn B:</strong> đúng cả dấu âm lẫn mẫu số $4a$. Loại <strong>A</strong> do dịch nhầm chiều (làm thu hẹp miền của điểm xác suất cao $+a$); loại <strong>C</strong> do thiếu hệ số $2$ khi khai triển $(r+a)^2 - (r-a)^2 = 4ar$; loại <strong>D</strong> vì đây chỉ là ngưỡng ML (bỏ qua xác suất tiên nghiệm).'
    },
    {
      id: 'mcq-exai-5-2', chapter: 5, sectionId: '5.2', sources: ['Tự luyện nâng cao (Mới)'], type: 'single',
      prompt: 'Chiếu tạp âm trắng Gauss $n(t)$ có mật độ phổ hai phía $G_n(f) = N_0/2$ lên hai hàm cơ sở trực chuẩn $b_1(t), b_2(t)$ trên $[0, T]$ (có thể chồng lấp về mặt thời gian nhưng trực giao nhau). Phát biểu nào đúng về $n_1 = \\langle n, b_1\\rangle$ và $n_2 = \\langle n, b_2\\rangle$?',
      options: [
        'Mỗi biến có phương sai $N_0$, và chúng tương quan nếu $b_1, b_2$ chồng lấp thời gian.',
        'Mỗi biến có phương sai $N_0/2$, và chúng tương quan nếu $b_1, b_2$ chồng lấp thời gian.',
        'Mỗi biến có phương sai $N_0/2$, và chúng hoàn toàn độc lập thống kê với nhau.',
        'Mỗi biến có phương sai $N_0$, và chúng hoàn toàn độc lập thống kê với nhau.'
      ],
      correct: 2,
      explanation: 'Với tạp âm trắng $R_n(\\tau) = \\frac{N_0}{2}\\delta(\\tau)$, ta có $\\mathbb{E}[n_i n_j] = \\frac{N_0}{2}\\langle b_i, b_j\\rangle = \\frac{N_0}{2}\\delta_{ij}$. Vì đồng thời là biến Gauss nên không tương quan $\\iff$ độc lập!',
      basis: 'Theo Mục 5.2 (chiếu tạp âm trắng Gauss lên cơ sở trực chuẩn): hiệp phương sai giữa hai tọa độ nhiễu bằng $\\mathrm{Cov}(n_i, n_j) = \\frac{N_0}{2}\\int_0^T b_i(t)b_j(t)\\,dt$.',
      method: 'Chứng minh nhanh: vì $b_1, b_2$ trực chuẩn nên $\\int b_1^2 = \\int b_2^2 = 1$ (cho phương sai $N_0/2$) và $\\int b_1 b_2 = 0$ (cho hiệp phương sai $0$ bất kể chúng có chồng lấp theo thời gian hay không!). Với cặp biến đồng phân phối Gauss, không tương quan suy ra độc lập.',
      why: '<strong>Chọn C:</strong> chuẩn xác cả phương sai $N_0/2$ lẫn tính độc lập thống kê (đó là lý do nhánh $\\cos$ và $\\sin$ của QPSK dù trùng nhau suốt $[0, T]$ vẫn hoàn toàn độc lập!). Loại <strong>A, D</strong> vì nhầm phương sai $N_0/2$ thành $N_0$; loại <strong>B</strong> vì nhầm chồng lấp thời gian dẫn đến tương quan.'
    },
    {
      id: 'mcq-exai-5-3', chapter: 5, sectionId: '5.6', sources: ['Tự luyện nâng cao (Mới)'], type: 'single',
      prompt: 'Vì sao trong kênh AWGN chuẩn (các thành phần nhiễu $n_1, \\dots, n_d \\stackrel{\\text{i.i.d.}}{\\sim} \\mathcal{N}(0, N_0/2)$), quy tắc quyết định <strong>ML</strong> tương đương với việc tìm điểm chòm sao có khoảng cách Euclid nhỏ nhất tới $\\mathbf{r}$?',
      options: [
        'Vì hàm mật độ điều kiện $f(\\mathbf{r}|\\mathbf{s}_i) \\propto \\exp\\!\\left(-\\frac{\\|\\mathbf{r}-\\mathbf{s}_i\\|^2}{N_0}\\right)$ là hàm giảm ngặt theo $\\|\\mathbf{r}-\\mathbf{s}_i\\|^2$.',
        'Vì mọi tín hiệu trong chòm sao điều chế $\\mathcal{M}$ bắt buộc phải có năng lượng bằng nhau.',
        'Vì xác suất tiên nghiệm $\\Pr(\\mathbf{s}_i)$ của mọi ký hiệu phát đi luôn bằng $1/m$.',
        'Vì các miền quyết định Voronoi luôn là những hình vuông/chữ nhật có diện tích bằng nhau.'
      ],
      correct: 0,
      explanation: 'ML chỉ cực đại hóa hàm hợp lý $f(\\mathbf{r}|\\mathbf{s}_i)$ nên không đòi hỏi năng lượng bằng nhau hay đồng xác suất; do $\\exp(-u/N_0)$ giảm ngặt theo $u = \\|\\mathbf{r}-\\mathbf{s}_i\\|^2$, cực đại hóa tương đương cực tiểu hóa khoảng cách.',
      basis: 'Theo chứng minh Mục 5.6, $\\ln f(\\mathbf{r}|\\mathbf{s}_i) = -\\frac{d}{2}\\ln(\\pi N_0) - \\frac{1}{N_0}\\|\\mathbf{r} - \\mathbf{s}_i\\|^2$. Hằng số đầu không phụ thuộc $i$ nên bị loại khi lấy $\\arg\\max_i$.',
      method: 'Phân biệt rạch ròi 3 điều kiện: (1) ML $\\iff$ khoảng cách Euclid min: chỉ cần AWGN đồng phương sai không trung bình; (2) ML = MAP: mới cần đồng xác suất $1/m$; (3) Bỏ số hạng $-E_i/2$ trong bộ thu tương quan: mới cần năng lượng bằng nhau.',
      why: '<strong>Chọn A:</strong> nêu đúng bản chất toán học trực tiếp. Loại <strong>B</strong> vì 4-PAM, 8-QAM không bằng năng lượng vẫn dùng khoảng cách Euclid min; loại <strong>C</strong> vì đó là điều kiện để <em>MAP trùng ML</em> chứ không phải điều kiện của bản thân ML; loại <strong>D</strong> vì miền Voronoi có thể là hình quạt, ngũ giác hoặc không bị chặn.'
    },
    {
      id: 'mcq-exai-5-4', chapter: 5, sectionId: '5.7', sources: ['Tự luyện nâng cao (Mới)'], type: 'multi',
      prompt: 'Chọn tất cả các tính chất hình học đúng của phân hoạch miền quyết định Voronoi $\\mathcal{V}(\\mathbf{s}_i)$ trong quy tắc ML trên AWGN:',
      options: [
        'Mọi miền Voronoi đều là tập lồi (giao của hữu hạn các nửa không gian đóng/mở).',
        'Mọi miền Voronoi trong chòm sao hữu hạn $m$ điểm đều bị chặn (có diện tích hữu hạn).',
        'Khi nhân phương sai nhiễu $\\sigma^2$ lên gấp đôi (nhiễu vẫn đẳng hướng), hình dạng biên Voronoi ML không thay đổi.',
        'Đường biên Voronoi giữa hai điểm kề nhau luôn là đường thẳng đi qua gốc tọa độ $O$.'
      ],
      correct: [0, 2],
      explanation: 'Miền Voronoi là giao các nửa không gian nên luôn lồi và không phụ thuộc $\\sigma^2$ trong ML; tuy nhiên các miền ngoài biên luôn không bị chặn và biên chỉ đi qua $O$ khi hai điểm có cùng năng lượng.',
      basis: 'Theo định nghĩa miền Voronoi Mục 5.7: $\\mathcal{V}(\\mathbf{s}_i) = \\bigcap_{j\\neq i} \\{\\mathbf{r} \\in \\mathbb{R}^d : 2\\langle \\mathbf{s}_j - \\mathbf{s}_i, \\mathbf{r}\\rangle &lt; \\|\\mathbf{s}_j\\|^2 - \\|\\mathbf{s}_i\\|^2\\}$.',
      method: 'Kiểm chứng ngay trên chòm sao 4-PAM $\\{-3a, -a, +a, +3a\\}$: hai miền biên $(-\\infty, -2a)$ và $(+2a, +\\infty)$ đều không bị chặn, biên tại $\\pm 2a$ không đi qua $O$ (vì $\\|3a\\|^2 \\neq \\|a\\|^2$), nhưng mọi miền đều lồi.',
      why: '<strong>Chọn A, C:</strong> A đúng do giao của các nửa không gian luôn là tập lồi; C đúng do $\\sigma^2$ bị triệt tiêu hoàn toàn khỏi bất đẳng thức so sánh khoảng cách Euclid. Loại <strong>B</strong> vì hầu hết các chòm sao hữu hạn (như QPSK, 4-PAM, 8-PSK) đều có miền Voronoi mở rộng ra $\\infty$; loại <strong>D</strong> vì biên trung trực chỉ đi qua gốc $O$ khi $\\|\\mathbf{s}_i\\|^2 = \\|\\mathbf{s}_j\\|^2$ (tức hai tín hiệu có cùng năng lượng).'
    },
    {
      id: 'mcq-exai-5-5', chapter: 5, sectionId: '5.4', sources: ['Tự luyện nâng cao (Mới)'], type: 'multi',
      prompt: 'Xét mối quan hệ giữa bộ thu <strong>MAP</strong> và bộ thu <strong>ML</strong> trong kênh AWGN khi các ký hiệu không đồng xác suất ($\\Pr(\\mathbf{s}_1) \\neq \\Pr(\\mathbf{s}_2)$):',
      options: [
        'Khi $\\mathrm{SNR} \\to \\infty$ ($N_0 \\to 0$), ngưỡng quyết định MAP tiến sát về đường trung trực của ML.',
        'Trong trường hợp xác suất tiên nghiệm lệch nhau, ML vẫn luôn đạt xác suất lỗi trung bình thấp hơn hoặc bằng MAP.',
        'Khi độ lệch xác suất cố định, kênh càng nhiễu ($N_0$ càng lớn) thì ngưỡng MAP dịch càng xa trung điểm về phía điểm ít xuất hiện.',
        'Nếu $\\Pr(\\mathbf{s}_1) &gt; \\Pr(\\mathbf{s}_2)$ thì miền quyết định MAP của $\\mathbf{s}_1$ được mở rộng hơn so với ML.'
      ],
      correct: [0, 2, 3],
      explanation: 'Công thức $\\gamma_{\\mathrm{MAP}} = \\frac{s_1+s_2}{2} + \\frac{N_0}{2(s_2-s_1)}\\ln\\frac{P(s_1)}{P(s_2)}$ cho thấy độ lệch tỷ lệ thuận $N_0$: $N_0\\to 0$ thì hội tụ về ML, $N_0$ lớn thì dịch mạnh để mở rộng miền điểm có xác suất cao hơn.',
      basis: 'Theo Mục 5.4 &amp; 5.8, tiêu chuẩn Bayes chứng minh <strong>MAP mới là bộ thu tối thiểu hóa xác suất lỗi trung bình $P_s(e)$</strong>; ML chỉ là trường hợp riêng khi $\\Pr(\\mathbf{s}_i)$ đều nhau.',
      method: 'Quan sát trực tiếp số hạng độ lệch $\\Delta\\gamma = \\frac{N_0}{2(s_2-s_1)}\\ln\\frac{P(s_1)}{P(s_2)}$: khi $N_0 \\to 0$, $\\Delta\\gamma \\to 0$; khi $N_0$ lớn (nhiễu lấn át thông tin thu), bộ thu MAP phải dựa mạnh hơn vào thông tin tiên nghiệm!',
      why: '<strong>Chọn A, C, D:</strong> phản ánh chính xác hành vi tiệm cận và ý nghĩa thống kê của độ lệch MAP. Loại <strong>B</strong> vì ngược hoàn toàn định lý Bayes: khi tiên nghiệm lệch nhau, $P_e(\\mathrm{MAP}) &lt; P_e(\\mathrm{ML})$ (ngặt!).'
    },

    // ================= CHƯƠNG 6 (5 Qs: 3 single, 2 multi) =================
    {
      id: 'mcq-exai-6-1', chapter: 6, sectionId: '6.2', sources: ['Tự luyện nâng cao (Mới)'], type: 'single',
      prompt: 'Xung tín hiệu tam giác $s(t) = A\\left(1 - \\frac{t}{T}\\right)$ trên $[0, T]$ (bằng $0$ ngoài đoạn đó) được đưa qua bộ lọc phối hợp tối ưu trong nhiễu trắng AWGN có $G_n(f) = N_0/2$. Giá trị $\\mathrm{SNR}_{\\max}$ tại đầu ra bộ lọc lúc $t = T$ bằng:',
      options: [
        '$\\frac{2A^2 T}{N_0}$',
        '$\\frac{A^2 T}{3N_0}$',
        '$\\frac{A^2 T}{2N_0}$',
        '$\\frac{2A^2 T}{3N_0}$'
      ],
      correct: 3,
      explanation: 'Năng lượng xung tam giác là $E_s = A^2\\int_0^T (1-t/T)^2\\,dt = \\frac{A^2 T}{3}$, nên $\\mathrm{SNR}_{\\max} = \\frac{2E_s}{N_0} = \\frac{2A^2 T}{3N_0}$.',
      basis: 'Theo định lý tối ưu SNR của bộ lọc phối hợp (Mục 6.2), tỷ số SNR cực đại chỉ phụ thuộc duy nhất vào năng lượng xung $E_s$ và $N_0$: $\\mathrm{SNR}_{\\max} = \\frac{2E_s}{N_0}$.',
      method: 'Tính tích phân năng lượng (đặt $u = 1 - t/T$, $dt = -T\\,du$): $E_s = A^2 T\\int_0^1 u^2\\,du = \\frac{A^2 T}{3}$. Nhân với $\\frac{2}{N_0}$ được $\\frac{2A^2 T}{3N_0}$.',
      why: '<strong>Chọn D ($\\frac{2A^2 T}{3N_0}$):</strong> đúng cả hệ số $2$ lẫn năng lượng $A^2 T/3$. Loại <strong>A</strong> (nhầm với xung chữ nhật $E_s = A^2 T$); loại <strong>B</strong> (quên hệ số $2$ khi dùng nhầm $G_n = N_0$ thay vì $N_0/2$); loại <strong>C</strong> (nhầm năng lượng tam giác bằng diện tích $A^2 T/2$ thay vì tích phân bình phương $A^2 T/3$).'
    },
    {
      id: 'mcq-exai-6-2', chapter: 6, sectionId: '6.2', sources: ['Tự luyện nâng cao (Mới)'], type: 'single',
      prompt: 'Cho tín hiệu thực $s(t) = e^{-t}$ trên $[0, T]$ và bằng $0$ ngoài đoạn đó. Đáp ứng xung <strong>nhân quả</strong> của bộ lọc phối hợp tối ưu lấy mẫu tại $t_0 = T$ là:',
      options: [
        '$h(t) = e^{t - T}$ với $0 \\le t \\le T$ ($0$ ngoài đoạn đó).',
        '$h(t) = e^{-t}$ với $0 \\le t \\le T$ ($0$ ngoài đoạn đó).',
        '$h(t) = e^{t}$ với $-T \\le t \\le 0$ ($0$ ngoài đoạn đó).',
        '$h(t) = e^{-(t + T)}$ với $0 \\le t \\le T$ ($0$ ngoài đoạn đó).'
      ],
      correct: 0,
      explanation: 'Bộ lọc phối hợp nhân quả tại $t_0 = T$ có $h(t) = s(T - t) = e^{-(T - t)} = e^{t - T}$ trên $[0, T]$ (tăng dần từ $e^{-T}$ lên $1$).',
      basis: 'Theo công thức bộ lọc phối hợp Mục 6.2: với tín hiệu thực tồn tại trên $[0, T]$, để bộ lọc vừa tối ưu SNR tại $t = T$ vừa nhân quả ($h(t) = 0$ khi $t &lt; 0$), ta đặt $h(t) = s(T - t)$.',
      method: 'Thay trực tiếp biến $t$ bằng $T - t$ vào cả công thức hàm lẫn bất đẳng thức miền xác định: $0 \\le T - t \\le T \\iff 0 \\le t \\le T$, và $e^{-(T-t)} = e^{t-T}$. Kiểm tra nhanh: $s(0)=1 \\implies h(T)=1$ (đảo đầu–cuối!).',
      why: '<strong>Chọn A:</strong> vừa nhân quả vừa lật ngược đúng chiều thời gian. Loại <strong>B</strong> (quên lật ngược nên trở thành chính $s(t)$); loại <strong>C</strong> (đúng dạng lật ngược $s(-t)$ nhưng không nhân quả vì khác $0$ khi $t &lt; 0$); loại <strong>D</strong> (thay nhầm $t+T$ thay vì $T-t$).'
    },
    {
      id: 'mcq-exai-6-3', chapter: 6, sectionId: '6.3', sources: ['Tự luyện nâng cao (Mới)'], type: 'single',
      prompt: 'Trong hệ thống truyền chuỗi ký hiệu liên tiếp dùng bộ lọc phối hợp nhân quả $h(t) = b_1(T - t)$ (mỗi ký hiệu chiếm đoạn $[nT,\\ (n+1)T)$), vì sao bộ lấy mẫu bắt buộc phải lấy mẫu tại $t = (n+1)T$ thay vì $t = nT$ hay $t = \\left(n + \\frac{1}{2}\\right)T$?',
      options: [
        'Vì tại $t = nT$ đầu ra mới bắt đầu đạt đỉnh nhưng vẫn còn trễ pha sóng mang.',
        'Vì tại $t = (n+1/2)T$ năng lượng nhiễu đạt cực tiểu nên tối ưu cho mọi xung bất đối xứng.',
        'Vì tại $t = (n+1)T$ bộ lọc mới tích lũy đủ toàn bộ năng lượng xung thứ $n$ để đạt cực đại SNR và tránh ISI.',
        'Vì tại $t = (n+1)T$ công suất nhiễu đầu ra bằng đúng $0$ theo bất đẳng thức Cauchy–Schwarz.'
      ],
      correct: 2,
      explanation: 'Tích chập $\\int_{nT}^{(n+1)T} s(\\tau)b_1(\\tau)d\\tau$ chỉ gom đủ 100% năng lượng ký hiệu thứ $n$ tại cuối khoảng $[nT,(n+1)T]$, tức $t = (n+1)T$.',
      basis: 'Theo Mục 6.3, đầu ra bộ lọc phối hợp tại thời điểm $t$ tích phân tín hiệu trong cửa sổ $[t - T,\\ t]$. Đặt $t = (n+1)T$ đưa cửa sổ trùng khít với đoạn $[nT,\\ (n+1)T]$ của ký hiệu thứ $n$.',
      method: 'Đối chiếu kết quả tích phân $y(t) = \\sum_k c_k g(t - kT)$ với $g(t) = (b_1 * h)(t)$: đỉnh $g(T) = 1$ và các điểm không $g(mT) = 0\\ (m\\neq 1)$ chỉ xuất hiện đúng khi lấy mẫu tại $t = (n+1)T$.',
      why: '<strong>Chọn C:</strong> giải thích chính xác cả ý nghĩa vật lý (gom đủ năng lượng) lẫn toán học (đỉnh tự tương quan &amp; không ISI). Loại <strong>A</strong> (tại $t=nT$ là đỉnh của ký hiệu $n-1$, chưa tích phân ký hiệu $n$); loại <strong>B</strong> (chỉ mới gom một nửa xung); loại <strong>D</strong> (nhiễu đầu ra có phương sai $N_0/2 &gt; 0$, không bao giờ bằng $0$).'
    },
    {
      id: 'mcq-exai-6-4', chapter: 6, sectionId: '6.4', sources: ['Tự luyện nâng cao (Mới)'], type: 'multi',
      prompt: 'So sánh <strong>Bộ thu Bộ lọc phối hợp</strong> (Matched Filter Receiver) và <strong>Bộ thu tương quan</strong> (Correlator Receiver) cùng thiết kế trên một cơ sở trực chuẩn $\\mathcal{B} = \\{b_1, \\dots, b_d\\}$:',
      options: [
        'Hai bộ thu cho hai dạng sóng đầu ra hoàn toàn trùng khớp nhau tại mọi thời điểm $t \\in (0, T)$.',
        'Tại thời điểm lấy mẫu $t = T$, các tọa độ thu được $(r_1, \\dots, r_d)$ của hai bộ thu hoàn toàn giống nhau.',
        'Khi dùng cơ sở trực chuẩn, số nhánh song song tối thiểu của mỗi bộ thu bằng số chiều $d$ (không nhất thiết bằng $m$).',
        'Bộ thu tương quan luôn cần ít bộ tích phân hơn bộ thu lọc phối hợp đối với chòm sao QPSK.'
      ],
      correct: [1, 2],
      explanation: 'Tại $t = T$, $y_j(T) = \\int_0^T r(\\tau)b_j(\\tau)d\\tau = r_j$ nên hai bộ thu tương đương hoàn toàn ở đầu ra lấy mẫu và đều chỉ cần $d$ nhánh (với QPSK là $d=2$ thay vì $m=4$).',
      basis: 'Theo Mục 6.4, bộ thu lọc phối hợp thực hiện phép tích chập $y_j(t) = \\int_0^t r(\\tau)b_j(T - t + \\tau)d\\tau$, còn bộ thu tương quan tính tích phân $z_j(t) = \\int_0^t r(\\tau)b_j(\\tau)d\\tau$.',
      method: 'Thay $t = T$ vào hai biểu thức: $y_j(T) = \\int_0^T r(\\tau)b_j(\\tau)d\\tau = z_j(T)$ (bằng nhau tuyệt đối!). Nhưng với $0 &lt; t &lt; T$, hàm bên trong $b_j(T - t + \\tau) \\neq b_j(\\tau)$ nên dạng sóng trung gian <em>khác nhau</em>.',
      why: '<strong>Chọn B, C:</strong> nêu chuẩn xác tính tương đương toán học tại thời điểm lấy mẫu và lợi ích tiết kiệm phần cứng khi dùng cơ sở $d$ chiều. Loại <strong>A</strong> (chỉ trùng nhau tại $t = T$, khác nhau trên $(0, T)$); loại <strong>D</strong> (cả hai đều cần đúng $d = 2$ nhánh cho QPSK).'
    },
    {
      id: 'mcq-exai-6-5', chapter: 6, sectionId: '6.2', sources: ['Tự luyện nâng cao (Mới)'], type: 'multi',
      prompt: 'Xét bộ lọc phối hợp $h(t) = s^*(T - t)$ cho xung năng lượng hữu hạn $s(t)$ trên kênh AWGN ($G_n(f) = N_0/2$). Chọn tất cả các tính chất đúng:',
      options: [
        'Tỷ số $\\mathrm{SNR}_{\\max} = \\frac{2E_s}{N_0}$ không phụ thuộc vào hình dạng xung $s(t)$ miễn là giữ nguyên năng lượng $E_s$.',
        'Đáp ứng biên độ phổ của thành phần tín hiệu đầu ra $y(t) = (s*h)(t)$ bằng $|S(\\omega)|$ (tuyến tính theo biên độ phổ vào).',
        'Thành phần tín hiệu đầu ra $y(t)$ đạt giá trị cực đại $|y(T)| = E_s$ tại thời điểm $t = T$.',
        'Đáp ứng pha của $H(\\omega)$ ngược dấu với pha của $S(\\omega)$ (kèm pha tuyến tính $e^{-j\\omega T}$) để cộng đồng pha mọi tần số.'
      ],
      correct: [0, 2, 3],
      explanation: 'MF tối ưu SNR chỉ phụ thuộc $E_s$, đạt đỉnh $y(T)=E_s$, và $H(\\omega)=S^*(\\omega)e^{-j\\omega T}$ có pha bù trừ $S(\\omega)$. Do đó $|Y(\\omega)| = |S(\\omega)|^2$ (không phải $|S(\\omega)|$).',
      basis: 'Theo chứng minh miền tần số của bộ lọc phối hợp (Mục 6.2) dùng bất đẳng thức Cauchy–Schwarz: $H(\\omega) = S^*(\\omega)e^{-j\\omega T}$.',
      method: 'Tính phổ đầu ra: $Y(\\omega) = S(\\omega)H(\\omega) = |S(\\omega)|^2 e^{-j\\omega T}$. Mọi thành phần tần số đều triệt tiêu pha riêng để cộng cùng pha tại $t = T$, tạo cực đại $y(T) = \\frac{1}{2\\pi}\\int |S(\\omega)|^2 d\\omega = E_s$.',
      why: '<strong>Chọn A, C, D:</strong> nắm trọn bản chất vật lý của lọc phối hợp ở cả miền thời gian và tần số. Loại <strong>B</strong> vì $|Y(\\omega)| = |S(\\omega)|\\cdot|H(\\omega)| = |S(\\omega)|^2$ (bình phương biên độ phổ vào, chứ không phải $|S(\\omega)|$).'
    }
  ]);
})();
