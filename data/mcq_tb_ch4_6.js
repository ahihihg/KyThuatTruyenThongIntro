/* =========================================================
   Verified MCQs (Structured 3-part feedback):
   Textbook Ch 4-6 + Quiz 2025.1 Ch 4-6 (43 Qs)
   ========================================================= */
(function () {
  window.KTTT_DATA.registerMcqs([
    // ================= CHƯƠNG 4 (16 Qs) =================
    {
      id: 'mcq-tb-4-1', chapter: 4, sectionId: '4.3', sources: ['Giáo trình IT4593', 'Quiz 2025.1'], type: 'single',
      prompt: 'Không gian tín hiệu $S$ sinh bởi $\\{\\pm 3VP_T(t)\\cos(2\\pi f_0 t),\\; \\pm VP_T(t)\\cos(2\\pi f_0 t)\\}$ có số chiều là:',
      options: ['$4$', '$2$', '$1$', '$3$'],
      correct: 2,
      explanation: 'Cả 4 tín hiệu đều là bội thực của cùng 1 hàm $P_T(t)\\cos(2\\pi f_0 t)$ nên $\\dim(S)=1$.',
      basis: 'Theo Mục 4.3, số chiều $d = \\dim(S)$ là số lượng tối đa các hàm <strong>độc lập tuyến tính</strong> trong chùm $\\mathcal{M}$, luôn thỏa $d \\le m$ (không nhất thiết bằng số ký hiệu $m$!).',
      method: 'Rút nhân tử chung của cả 4 dạng sóng: tất cả đều viết được dưới dạng $a_i \\cdot \\big[P_T(t)\\cos(2\\pi f_0 t)\\big]$ với $a_i \\in \\{-3V, -V, +V, +3V\\}$. Chỉ có đúng $1$ hàm sinh độc lập.',
      why: '<strong>Chọn C ($1$):</strong> không gian 1 chiều (điều chế 4-ASK). Loại <strong>A ($4$)</strong> vì nhầm số ký hiệu $m=4$ với số chiều $d$; loại <strong>B ($2$)</strong> (đó là 4-PSK/QPSK có cả $\\cos$ và $\\sin$) và <strong>D ($3$)</strong>.'
    },
    {
      id: 'mcq-tb-4-2', chapter: 4, sectionId: '4.5', sources: ['Giáo trình IT4593', 'Quiz 2025.1'], type: 'single',
      prompt: 'Với cơ sở trực chuẩn $\\mathcal{B}=\\{b_1(t),b_2(t)\\}$, năng lượng của tín hiệu $s(t)=b_1(t)+2b_2(t)$ bằng:',
      options: ['$5$', '$\\sqrt{5}$', '$3$', '$\\sqrt{3}$'],
      correct: 0,
      explanation: 'Theo Định lý 4.1 bảo toàn năng lượng: $E_s = 1^2 + 2^2 = 5$.',
      basis: 'Theo Định lý 4.1 (Bảo toàn năng lượng, Mục 4.5), khi $s(t) = \\sum_j s_j b_j(t)$ trên cơ sở trực chuẩn $\\mathcal{B}$, năng lượng tín hiệu bằng <strong>bình phương chuẩn Euclid</strong>: $E_s = \\|\\mathbf{s}\\|^2 = \\sum_j s_j^2$.',
      method: 'Đọc vector tọa độ $\\mathbf{s} = (1,\\, 2)^T$, sau đó bình phương và cộng các tọa độ: $E_s = 1^2 + 2^2 = 1 + 4 = 5$ (không lấy căn bậc hai!).',
      why: '<strong>Chọn A ($5$):</strong> đúng bằng $\\|\\mathbf{s}\\|^2$. Loại <strong>B ($\\sqrt{5}$)</strong> vì đó là chuẩn/độ dài vector $\\|\\mathbf{s}\\|$ chứ không phải năng lượng; loại <strong>C ($3$)</strong> vì cộng nhầm hệ số không bình phương ($1+2=3$); loại <strong>D</strong>.'
    },
    {
      id: 'mcq-tb-4-3', chapter: 4, sectionId: '4.5', sources: ['Giáo trình IT4593', 'Quiz 2025.1'], type: 'single',
      prompt: 'Với cơ sở trực chuẩn $\\mathcal{B}=\\{b_1(t),b_2(t)\\}$, biểu diễn vector của $s(t)=3b_1(t)-4b_2(t)$ là:',
      options: ['$(4,3)$', '$(-3,4)$', '$(3,-4)$', '$(-4,-3)$'],
      correct: 2,
      explanation: 'Tọa độ là cặp hệ số $(3, -4)$.',
      basis: 'Theo Mục 4.5, tọa độ thứ $j$ của $s(t)$ trên cơ sở trực chuẩn $\\{b_1, b_2\\}$ là $s_j = \\langle s, b_j \\rangle$: $s(t) = s_1 b_1(t) + s_2 b_2(t) \\leftrightarrow (s_1, s_2)$.',
      method: 'Giữ nguyên <strong>đúng thứ tự</strong> $(b_1, b_2)$ và <strong>đúng dấu</strong> của từng hệ số: trước $b_1$ là $+3$, trước $b_2$ là $-4 \\implies (3, -4)$.',
      why: '<strong>Chọn C ($(3,-4)$):</strong> khớp cả thứ tự lẫn dấu. Loại <strong>A</strong> (đảo thứ tự và sai dấu), <strong>B</strong> (đổi ngược dấu cả hai tọa độ), và <strong>D</strong> (đảo thứ tự và sai dấu $b_1$).'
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
      explanation: 'Vì $\\int_0^T \\cos^2(2\\pi t/T)dt = \\int_0^T \\sin^2(2\\pi t/T)dt = T/2$, hệ số chuẩn hóa đơn vị là $\\sqrt{2/T}$.',
      basis: 'Theo Mục 4.3 & 4.5, cơ sở trực chuẩn phải thỏa $\\int_0^T b_j^2(t)\\,dt = 1$ (năng lượng đơn vị) và $\\int_0^T b_1(t)b_2(t)\\,dt = 0$ (trực giao). Với $f_0 T = 1 \\in \\mathbb{Z}^+$, $\\cos$ và $\\sin$ trực giao trên $[0, T]$ và mỗi hàm có năng lượng $T/2$.',
      method: 'Bước 1: Kiểm tra trực giao $\\int_0^T \\cos(2\\pi t/T)\\sin(2\\pi t/T)\\,dt = 0$. Bước 2: Chuẩn hóa bằng cách chia cho $\\sqrt{\\text{năng lượng}} = \\sqrt{T/2}$, tức nhân thêm $\\sqrt{2/T}$.',
      why: '<strong>Chọn A:</strong> thỏa cả trực giao lẫn năng lượng đơn vị $\\frac{2}{T}\\cdot\\frac{T}{2} = 1$. Loại <strong>B</strong> (năng lượng $= V^2 T/2 \\neq 1$), <strong>C</strong> (năng lượng $= T/2$ và $2T \\neq 1$), và <strong>D</strong> (hai hàm đối nhau nên phụ thuộc tuyến tính, không trực giao).'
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
      explanation: 'Gram–Schmidt xây dựng cơ sở trực chuẩn từ tập sinh bất kỳ (qua đó xác định luôn số chiều $d$).',
      basis: 'Theo quy trình Gram–Schmidt Mục 4.3, thuật toán nhận đầu vào là một tập tín hiệu $\\mathcal{M} = \\{s_1,\\dots,s_m\\}$ bất kỳ và xuất ra hệ hàm trực chuẩn $\\mathcal{B} = \\{b_1,\\dots,b_d\\}$ sinh đúng cùng không gian $\\mathrm{span}(\\mathcal{M})$.',
      method: 'Phân biệt mục đích của thuật toán Gram–Schmidt (tạo cơ sở $\\mathcal{B}$ và biết số chiều $d$) với phép tính tích vô hướng rời rạc hóa ($s_{ij} = \\langle s_i, b_j\\rangle$, chỉ là bước phụ khi đã có cơ sở).',
      why: '<strong>Chọn A, B, D:</strong> phản ánh đúng đầu ra và công dụng trực tiếp của Gram–Schmidt (cơ sở trực chuẩn và số chiều $d$). Trong bộ đáp án gốc Quiz/Giáo trình, <strong>C</strong> không được tính là mục đích chính (vì việc chiếu tín hiệu lên cơ sở trực chuẩn đã biết là phép tính tích vô hướng / bộ lọc phối hợp).'
    },
    {
      id: 'mcq-tb-4-6', chapter: 4, sectionId: '4.5', sources: ['Giáo trình IT4593', 'Quiz 2025.1'], type: 'multi',
      prompt: 'Không gian $S$ sinh bởi $\\{s_1, s_2, s_3, s_4\\}$ có cơ sở trực chuẩn $\\{\\phi_1(t),\\phi_2(t)\\}$. Biểu thức nào mô tả đúng $S$?',
      options: [
        '$S = \\{\\alpha_1\\phi_1(t) + \\alpha_2\\phi_2(t) \\mid \\alpha_i\\in\\mathbb{R}\\}$',
        '$S = \\{\\alpha_1^2\\phi_1(t) + \\alpha_2^2\\phi_2(t) \\mid \\alpha_i\\in\\mathbb{R}\\}$',
        '$S = \\{\\alpha_1 s_1(t) + \\alpha_2 s_2(t) \\mid \\alpha_i\\in\\mathbb{R}\\}$',
        '$S = \\{\\alpha_1 s_1 + \\alpha_2 s_2 + \\alpha_3 s_3 + \\alpha_4 s_4 \\mid \\alpha_i\\in\\mathbb{R}\\}$'
      ],
      correct: [0, 3],
      explanation: 'Bao tuyến tính của cơ sở trực chuẩn $\\{\\phi_1,\\phi_2\\}$ trùng với bao tuyến tính của hệ sinh ban đầu $\\{s_1,\\dots,s_4\\}$.',
      basis: 'Theo Mục 4.3, $S = \\mathrm{span}(\\mathcal{M}) = \\mathrm{span}(\\mathcal{B})$ là tập mọi <strong>tổ hợp tuyến tính với hệ số thực bất kỳ</strong> ($\\alpha_i \\in \\mathbb{R}$) của tập sinh hoặc cơ sở.',
      method: 'Kiểm tra hai lỗi phổ biến: (1) Dùng hệ số không âm $\\alpha_i^2 \\ge 0$ sẽ mất toàn bộ nửa không gian âm (không còn là không gian vector!); (2) Cắt bớt tập sinh $\\{s_1, s_2\\}$ không đảm bảo độc lập tuyến tính (có thể $s_2$ tỉ lệ với $s_1$!).',
      why: '<strong>Chọn A, D:</strong> A là $\\mathrm{span}(\\mathcal{B})$ và D là $\\mathrm{span}(\\mathcal{M})$ — bằng nhau hoàn toàn. Loại <strong>B</strong> (bình phương $\\alpha_i^2 \\ge 0$ không tạo ra không gian vector vì thiếu vector đối) và <strong>C</strong> (chưa biết $s_1, s_2$ có độc lập tuyến tính hay không).'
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
      explanation: 'B sai vì hệ trực chuẩn có thể thiếu chiều hoặc không nằm trong không gian $S$ đang xét.',
      basis: 'Theo đại số tuyến tính & Mục 4.3–4.5: một cơ sở của không gian $S$ cần đủ 3 điều kiện: (1) nằm trong $S$, (2) độc lập tuyến tính (hệ trực chuẩn tự động thỏa!), (3) sinh toàn bộ $S$ (đủ số chiều $d$).',
      method: 'Kiểm tra phản ví dụ cho câu B: xét không gian $S = \\mathbb{R}^2$ nhưng chỉ đưa 1 vector đơn vị $\\{(1,0)\\}$ — trực chuẩn nhưng thiếu 1 chiều nên <em>không thể</em> làm cơ sở của $\\mathbb{R}^2$!',
      why: '<strong>Chọn A, C, D:</strong> cả ba đều đúng định nghĩa cơ sở trực chuẩn và rời rạc hóa. Loại <strong>B</strong> vì một hệ trực chuẩn tùy ý có thể không thuộc $S$ hoặc không đủ số chiều $d = \\dim(S)$.'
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
      explanation: 'C có hai vector trực giao ($2-2=0$) và chuẩn đơn vị; D là hoán vị cơ sở trực chuẩn. A có chuẩn $\\sqrt{2}\\neq 1$; B không trực giao.',
      basis: 'Theo Mục 4.3, hệ 2 hàm $\\{u_1, u_2\\} \\subset S$ là cơ sở trực chuẩn của không gian 2D $S$ khi và chỉ khi: $\\|u_1\\|^2 = 1$, $\\|u_2\\|^2 = 1$, và $\\langle u_1, u_2 \\rangle = 0$ (dùng tọa độ trên $\\{\\phi_1, \\phi_2\\}$ để tính siêu nhanh!).',
      method: 'Chuyển sang cặp tọa độ trong $\\mathbb{R}^2$ rồi kiểm tra cả 3 phương trình:<br>• (A) $(1,-1), (1,1)$: tích vô hướng $=0$, nhưng $\\|u_1\\|^2 = 2 \\neq 1$ (SAI chuẩn!).<br>• (B) $(1,-1), (1,2)$: tích vô hướng $=1-2=-1\\neq 0$ (SAI trực giao!).<br>• (C) $\\frac{1}{\\sqrt{5}}(1,2), \\frac{1}{\\sqrt{5}}(2,-1)$: $\\|u_1\\|^2=\\|u_2\\|^2=\\frac{1+4}{5}=1$, tích $=\\frac{2-2}{5}=0$ ✓!<br>• (D) $(0,1), (1,0)$: chuẩn $=1$, tích $=0$ ✓!',
      why: '<strong>Chọn C, D:</strong> cả hai thỏa trọn vẹn điều kiện trực giao và chuẩn đơn vị (C là phép quay/phản xạ trực giao, D là hoán vị trục). Loại <strong>A</strong> (thiếu hệ số $1/\\sqrt{2}$) và <strong>B</strong> (không trực giao lẫn không đơn vị).'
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
      explanation: 'Ergodic nghĩa là trung bình theo thời gian của một hiện thực bằng trung bình tập hợp thống kê ($\\overline{X}_n=\\overline{X}$).',
      basis: 'Theo Mục 4.1, tiến trình dừng gọi là <strong>ergodic</strong> nếu trung bình theo thời gian của một hiện thực đủ dài bất kỳ bằng đúng trung bình thống kê tập hợp ($\\overline{X}_n = \\overline{X}$), cho phép ước lượng thống kê từ dữ liệu đo thực tế.',
      method: 'Loại hai điều kiện của dãy i.i.d. (độc lập nhau ở A và cùng phân phối ở C — quá trình ergodic <em>không</em> bắt buộc các mẫu ở các thời điểm gần nhau phải độc lập thống kê!).',
      why: '<strong>Chọn B, D:</strong> nêu chính xác ý nghĩa vật lý (B) và công thức toán học (D) của tính ergodic. Loại <strong>A, C</strong> vì đó là mô tả biến i.i.d.; nhiễu màu đã qua lọc vẫn ergodic dù các mẫu liền kề có tương quan.'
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
      explanation: 'Tính chuẩn hóa đòi hỏi từng hàm cơ sở có năng lượng bằng $1$.',
      basis: 'Theo định nghĩa cơ sở trực chuẩn Mục 4.3: $\\langle b_j, b_i\\rangle = \\delta_{ji}$ (bằng $1$ khi $j=i$, bằng $0$ khi $j\\neq i$).',
      method: 'Tách nghĩa hai từ: "trực" (trực giao $\\langle b_j, b_i\\rangle=0$ khi $j\\neq i$) + "chuẩn" (chuẩn đơn vị $E_{b_j}=\\int_0^T b_j^2(t)dt=1$).',
      why: '<strong>Chọn C:</strong> phát biểu đúng tính chuẩn hóa năng lượng đơn vị. Loại <strong>A</strong> (chỉ hàm không mới có năng lượng $0$), <strong>B</strong> (đảo ngược điều kiện trực giao — phải bằng $0$), và <strong>D</strong> (tổng năng lượng bằng $d$, không phải $m$).'
    },
    {
      id: 'mcq-tb-4-11', chapter: 4, sectionId: '4.3', sources: ['Giáo trình IT4593', 'Quiz 2025.1'], type: 'single',
      prompt: 'Thuật toán nào được dùng để xây dựng cơ sở trực chuẩn tổng quát từ chùm tín hiệu $\\mathcal{M}$?',
      options: ['Nyquist–Shannon', 'Viterbi', 'Gram–Schmidt', 'Lượng tử hóa'],
      correct: 2,
      explanation: 'Thuật toán Gram–Schmidt.',
      basis: 'Theo Mục 4.3, <strong>Gram–Schmidt</strong> là thuật toán đại số tuyến tính chuẩn để trực giao hóa và chuẩn hóa bất kỳ tập tín hiệu năng lượng hữu hạn $\\mathcal{M}$ thành cơ sở trực chuẩn $\\mathcal{B}$.',
      method: 'Ghép tên thuật toán với bài toán: Nyquist–Shannon (lấy mẫu/ISI), Viterbi (giải mã kênh/ML chuỗi), <strong>Gram–Schmidt (cơ sở trực chuẩn)</strong>, Lượng tử hóa (rời rạc biên độ).',
      why: '<strong>Chọn C (Gram–Schmidt):</strong> đúng thuật toán xây dựng cơ sở trực chuẩn. Loại <strong>A, B, D</strong> vì thuộc các bài toán hoàn toàn khác.'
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
      explanation: 'Mỗi tọa độ là tích vô hướng của $a(t)$ với $b_j(t)$.',
      basis: 'Theo Mục 4.5, phép rời rạc hóa trong không gian tín hiệu là phép <strong>chiếu trực giao</strong> tín hiệu liên tục lên cơ sở trực chuẩn $\\mathcal{B}$ để thu bộ tọa độ hữu hạn $d$ chiều $\\mathbf{a} = (a_1,\\dots,a_d)^T$.',
      method: 'Phân biệt lấy mẫu theo thời gian (nhân chuỗi Dirac → dãy vô hạn mẫu) với rời rạc hóa không gian tín hiệu (chiếu $a_j = \\langle a, b_j\\rangle$ → vector $d$ chiều!).',
      why: '<strong>Chọn D:</strong> đúng công thức chiếu tìm tọa độ trong không gian tín hiệu. Loại <strong>A</strong> (chuyển sang miền tần số), <strong>B</strong> (lấy mẫu theo thời gian Nyquist), và <strong>C</strong> (hàm tự tương quan dùng tìm PSD).'
    },
    {
      id: 'mcq-tb-4-13', chapter: 4, sectionId: '4.5', sources: ['Giáo trình IT4593', 'Quiz 2025.1'], type: 'single',
      prompt: 'Mối quan hệ giữa năng lượng tín hiệu liên tục $E_{a(t)}$ và năng lượng vector $\\mathbf{a}$ là:',
      options: ['$E_{a(t)} = \\sqrt{E_{\\mathbf{a}}}$', '$E_{a(t)} = E_{\\mathbf{a}}$', '$E_{a(t)} = 2E_{\\mathbf{a}}$', '$E_{a(t)} = d E_{\\mathbf{a}}$'],
      correct: 1,
      explanation: 'Định lý 4.1 bảo toàn năng lượng qua phép chiếu lên cơ sở trực chuẩn.',
      basis: 'Theo Định lý 4.1 (Bảo toàn năng lượng, Mục 4.5), nhờ tính trực chuẩn $\\langle b_j, b_k\\rangle = \\delta_{jk}$ nên $\\int_0^T a^2(t)\\,dt = \\sum_{j=1}^d a_j^2 = \\|\\mathbf{a}\\|^2 = E_{\\mathbf{a}}$.',
      method: 'Kiểm tra trên trường hợp đơn giản $a(t) = b_1(t) \\leftrightarrow \\mathbf{a}=(1,0,\\dots,0)$: $E_{a(t)}=1$ và $E_{\\mathbf{a}}=1^2=1$ → loại ngay $2E$ và $dE$!',
      why: '<strong>Chọn B ($E_{a(t)} = E_{\\mathbf{a}}$):</strong> năng lượng được bảo toàn tuyệt đối. Loại <strong>A, C, D</strong> vì đều làm sai lệch giá trị năng lượng (đặc biệt khi $d>1$ hoặc $E_{\\mathbf{a}}\\neq 1$).'
    },
    {
      id: 'mcq-tb-4-14', chapter: 4, sectionId: '4.5', sources: ['Giáo trình IT4593', 'Quiz 2025.1'], type: 'single',
      prompt: 'Chùm $\\mathcal{M}$ có $m=16$ tín hiệu (nguồn bit đều). Năng lượng trên mỗi bit $E_b$ bằng:',
      options: ['$E_b = E_s / 4$', '$E_b = E_s$', '$E_b = E_s / 16$', '$E_b = k E_s$'],
      correct: 0,
      explanation: '$m=16=2^4 \\implies k=4 \\implies E_b = E_s/4$.',
      basis: 'Theo Mục 4.5, mỗi ký hiệu mang $k = \\log_2 m$ bit, do đó năng lượng trung bình mỗi bit bằng năng lượng ký hiệu chia cho số bit: $E_b = \\frac{E_s}{k} = \\frac{E_s}{\\log_2 m}$.',
      method: 'Bước 1: Tính $k = \\log_2 16 = 4$ bit/ký hiệu. Bước 2: Chia $E_s$ cho $k$: $E_b = E_s / 4$.',
      why: '<strong>Chọn A ($E_s/4$):</strong> đúng công thức $E_s/\\log_2 m$. Loại <strong>C ($E_s/16$)</strong> vì mắc bẫy chia nhầm cho $m=16$ thay vì $\\log_2 m = 4$; loại <strong>B</strong> (chỉ đúng khi $m=2$); loại <strong>D</strong> (đúng phải là $E_s = k E_b$).'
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
      explanation: 'Nhiễu trắng có PSD phẳng $G_n(f) = N_0/2$ đều trên mọi tần số nên D sai.',
      basis: 'Theo mô hình kênh AWGN ở Mục 4.1: kênh lý tưởng có $H(f)=1$ (tuyến tính, LTI không méo), cộng trực tiếp tạp âm $n(t)$ có PSD phẳng $G_n(f) = N_0/2$ (chữ "White" nghĩa là trải đều mọi tần số!).',
      method: 'Phân giải chữ cái <strong>W</strong> trong AWGN = White (trắng, giống ánh sáng trắng gồm đều mọi bước sóng) → PSD phải <strong>phẳng đều</strong> theo $f$.',
      why: '<strong>Chọn A, B, C:</strong> mô tả chính xác kênh AWGN. Loại <strong>D</strong> vì nói PSD không đều (đó là đặc trưng của <em>nhiễu màu / colored noise</em>, trái ngược hoàn toàn với nhiễu trắng).'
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
      explanation: 'C sai vì $d \\le m$ (nếu các tín hiệu phụ thuộc tuyến tính thì $d < m$).',
      basis: 'Theo Mục 4.3, cơ sở trực chuẩn $\\mathcal{B}$ thỏa điều kiện trực giao (A), chuẩn hóa (B), có số chiều $d \\le m$ và <strong>không duy nhất</strong> (đảo thứ tự đầu vào Gram–Schmidt cho cơ sở khác).',
      method: 'Dùng phản ví dụ 16-QAM ($m=16$ nhưng $d=2$) hoặc 4-PAM ($m=4$ nhưng $d=1$) để bác bỏ ngay câu C có từ tuyệt đối <em>"luôn phải bằng"</em>.',
      why: '<strong>Chọn A, B, D:</strong> đúng cả ba tính chất nền tảng của cơ sở trực chuẩn. Loại <strong>C</strong> vì thực tế hầu hết các điều chế thông dụng (PAM, PSK, QAM) đều có $d \\ll m$.'
    },

    // ================= CHƯƠNG 5 (12 Qs) =================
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
      explanation: 'Cả 4 phát biểu là nội dung định lý chiếu nhiễu và thống kê đầy đủ của Chương 5.',
      basis: 'Theo Mục 5.2 & 5.3: trên kênh AWGN, $r(t) = r_{\\mathcal{S}}(t) + e(t)$ với $n_j \\stackrel{\\text{i.i.d.}}{\\sim} \\mathcal{N}(0, N_0/2)$, phần dư $e(t)$ có $\\mathbb{E}[e(t)n_j]=0$ nên độc lập với $\\mathbf{n}$, do đó $\\mathbf{r}$ là thống kê đầy đủ.',
      method: 'Đối chiếu từng phát biểu với chuỗi chứng minh Chương 5: vì $n(t)$ trải vô hạn chiều nên $r(t) \\notin \\mathcal{S}$ (A đúng) → chiếu lấy $n_j$ (D đúng) → chứng minh $e \\perp n_{\\mathcal{S}}$ và độc lập (B đúng) → kết luận bỏ $e(t)$ giữ $\\mathbf{r}$ (C đúng).',
      why: '<strong>Chọn cả A, B, C, D:</strong> đây là 4 kết quả trụ cột nối tiếp nhau của định lý thống kê đầy đủ trên kênh AWGN.'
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
      explanation: 'B sai vì MAP mới cần biết phân bố tiên nghiệm, còn ML không sử dụng tiên nghiệm.',
      basis: 'Theo Mục 5.4 & 5.5: MAP chọn $\\arg\\max_i \\Pr(s_i)p(\\mathbf{r}|s_i)$ (cần tiên nghiệm, luôn tối ưu SER); ML chọn $\\arg\\max_i p(\\mathbf{r}|s_i)$ (không cần tiên nghiệm). Hai tiêu chuẩn trùng nhau khi $\\Pr(s_i)=1/m$.',
      method: 'Dựa vào tên tiếng Anh để không bao giờ đảo lộn: <strong>M</strong>aximum <strong>A</strong> <strong>P</strong>osteriori (hậu nghiệm Bayes → cần tiên nghiệm $\\Pr(s_i)$); <strong>M</strong>aximum <strong>L</strong>ikelihood (hợp lý → chỉ cần $p(\\mathbf{r}|s_i)$).',
      why: '<strong>Chọn A, C, D:</strong> cả ba phát biểu đều chính xác. Loại <strong>B</strong> vì đã đánh tráo khái niệm MAP sang ML.'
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
      explanation: 'Cả 4 phát biểu đều chính xác cho kênh AWGN.',
      basis: 'Theo Mục 5.6, trên kênh AWGN ($n_j \\stackrel{\\text{i.i.d.}}{\\sim} \\mathcal{N}(0, N_0/2)$), hàm hợp lý là $p(\\boldsymbol{\\rho}|\\mathbf{s}_i) = (\\pi N_0)^{-d/2}\\exp(-\\|\\boldsymbol{\\rho}-\\mathbf{s}_i\\|^2/N_0)$.',
      method: 'Lấy logarit hai vế: cực đại hóa $-\\|\\boldsymbol{\\rho}-\\mathbf{s}_i\\|^2/N_0$ tương đương cực tiểu hóa bình phương khoảng cách Euclid $\\sum_{j=1}^d (\\rho_j - s_{ij})^2$ (và khoảng cách Euclid do $x\\mapsto x^2$ đồng biến với $x\\ge 0$).',
      why: '<strong>Chọn cả A, B, C, D:</strong> toàn bộ đều là mắt xích chuẩn xác khi suy diễn ML cho kênh AWGN.'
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
      explanation: 'D sai vì mật độ tỉ lệ với $\\exp(-d_E^2/N_0)$ — nghịch biến theo khoảng cách.',
      basis: 'Theo Mục 5.2 & 5.6, cho trước $\\mathbf{s}_i$ cố định, dịch hằng số $s_{ij}$ chỉ dời kỳ vọng của $n_j$ từ $0$ sang $s_{ij}$ và giữ nguyên tính độc lập thống kê giữa các tọa độ.',
      method: 'Kiểm tra dấu của số mũ trong PDF Gauss: $p(\\boldsymbol{\\rho}|\\mathbf{s}_i) \\propto e^{-d_E^2/N_0}$. Càng xa điểm $\\mathbf{s}_i$ ($d_E$ lớn), mật độ xác suất càng <strong>nhỏ dần</strong> về $0$!',
      why: '<strong>Chọn A, B, C:</strong> đúng hoàn toàn tính chất phân phối chuẩn nhiều chiều có điều kiện. Loại <strong>D</strong> vì nói "tỉ lệ thuận với $d_E^2$" — sai ngược hoàn toàn bản chất (điểm càng xa càng ít khả năng!).'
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
      explanation: 'B sai vì khoảng cách tới $\\mathbf{s}_i$ phải NHỎ hơn hoặc bằng tới mọi $\\mathbf{s}_j$ khác.',
      basis: 'Theo định nghĩa miền Voronoi Mục 5.7: $\\mathcal{V}(\\mathbf{s}_i) = \\{\\boldsymbol{\\rho} \\in \\mathbb{R}^d : \\|\\boldsymbol{\\rho}-\\mathbf{s}_i\\| < \\|\\boldsymbol{\\rho}-\\mathbf{s}_j\\|,\\ \\forall j\\neq i\\}$.',
      method: 'Đọc kỹ từ so sánh trong câu B: <em>"lớn hơn hoặc bằng"</em> vs <em>"nhỏ hơn"</em> — quy tắc ML luôn chọn điểm <strong>gần nhất</strong>!',
      why: '<strong>Chọn A, C, D:</strong> mô tả chính xác ý nghĩa miền quyết định và siêu phẳng trung trực biên. Loại <strong>B</strong> vì đảo ngược dấu bất đẳng thức (gần nhất chứ không phải xa nhất).'
    },
    {
      id: 'mcq-tb-5-6', chapter: 5, sectionId: '5.6', sources: ['Giáo trình IT4593', 'Quiz 2025.1'], type: 'single',
      prompt: 'Cho $\\overline{\\mathcal{M}}=\\{(-1,0),(1,0),(0,1),(0,-1)\\}$ và điểm thu $\\mathbf{r}=(0.5, 0.4)$. Quyết định ML là:',
      options: ['$(-1, 0)$', '$(1, 0)$', '$(0, 1)$', '$(0, -1)$'],
      correct: 1,
      explanation: '$d^2(\\mathbf{r}, (1,0)) = 0.5^2 + 0.4^2 = 0.41$ nhỏ nhất (so với $0.61$ tới $(0,1)$).',
      basis: 'Theo Mục 5.6, quyết định ML trên AWGN chọn điểm $\\mathbf{s}_i$ tối thiểu hóa bình phương khoảng cách Euclid $d^2 = (r_1 - s_{i1})^2 + (r_2 - s_{i2})^2$.',
      method: 'So sánh trực tiếp 2 ứng viên gần nhất ở góc phần tư I ($x=0.5 > y=0.4$ nên gần trục hoành dương hơn!):<br>• Tới $(1, 0)$: $(0.5-1)^2 + 0.4^2 = 0.25 + 0.16 = \\mathbf{0.41}$.<br>• Tới $(0, 1)$: $0.5^2 + (0.4-1)^2 = 0.25 + 0.36 = 0.61$.',
      why: '<strong>Chọn B ($(1, 0)$):</strong> có $d^2 = 0.41$ nhỏ nhất (mẹo hình học: biên giữa $(1,0)$ và $(0,1)$ là đường $y=x$, mà $0.4 < 0.5$ nên nằm dưới đường phân giác!). Loại <strong>A, C, D</strong> vì đều xa hơn.'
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
      explanation: 'Phân hoạch Voronoi ML cố định theo chùm điểm mẫu; nhiễu lớn làm phân tán điểm thu dễ văng qua ranh giới hơn.',
      basis: 'Theo Mục 5.7, biên Voronoi ML xác định thuần túy bởi các siêu phẳng trung trực giữa các điểm mẫu $\\mathbf{s}_i, \\mathbf{s}_j$ — <strong>hoàn toàn không phụ thuộc $N_0$</strong> (khác với biên MAP khi nguồn không đều ở Mục 5.8!).',
      method: 'Phân biệt hai thành phần: (1) Vùng Voronoi ML là "sân chơi cố định" chỉ phụ thuộc chòm sao; (2) Nhiễu $\\sigma = \\sqrt{N_0/2}$ quyết định độ loang của đám mây điểm thu $\\mathbf{r}$ quanh $\\mathbf{s}_i$.',
      why: '<strong>Chọn B:</strong> tách bạch chính xác tính cố định của biên Voronoi ML và hiệu ứng tăng lỗi khi nhiễu lớn. Loại <strong>A, D</strong> (chỉ MAP không đều mới có biên phụ thuộc $N_0$, và không bao giờ "bằng 0"), loại <strong>C</strong> (tổng không gian cố định nên các vùng không thể đồng thời mở rộng).'
    },
    {
      id: 'mcq-tb-5-8', chapter: 5, sectionId: '5.3', sources: ['Giáo trình IT4593', 'Quiz 2025.1'], type: 'single',
      prompt: 'Trong kênh AWGN, đại lượng nào là thống kê đầy đủ để khôi phục tín hiệu $s(t)$ từ $r(t)$?',
      options: ['Bản thân $r(t)$', 'Hình chiếu trực giao của $r(t)$ lên không gian tín hiệu $\\mathcal{S}$', 'Cả hai đáp án trên', 'Không có đáp án đúng'],
      correct: 1,
      explanation: 'Vector tọa độ chiếu của $r(t)$ lên cơ sở của $\\mathcal{S}$ là thống kê đầy đủ tối tiểu.',
      basis: 'Theo Định lý thống kê đầy đủ (Mục 5.3), trong phân tách $r(t) = r_{\\mathcal{S}}(t) + e(t)$, phần dư $e(t) \\perp \\mathcal{S}$ độc lập thống kê với cả $\\mathbf{n}$ lẫn $\\mathbf{s}_T$, nên vector chiếu $\\mathbf{r}$ (tức hình chiếu trực giao của $r(t)$ lên $\\mathcal{S}$) là thống kê đầy đủ.',
      method: 'Nhận diện đúng trọng tâm định lý Irrelevance ở Chương 5: lý do ta có thể chuyển từ dạng sóng liên tục sang vector $\\mathbb{R}^d$ chính là nhờ <strong>hình chiếu trực giao lên $\\mathcal{S}$</strong>.',
      why: '<strong>Chọn B:</strong> là thống kê đầy đủ tối tiểu mà Chương 5 hướng tới để thiết kế bộ thu hữu hạn chiều. (Dù về lý thuyết $r(t)$ cũng chứa $\\mathbf{r}$, câu hỏi trắc nghiệm chuẩn IT4593 luôn chọn B để nhấn mạnh loại bỏ phần dư $e(t)$).'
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
      explanation: 'Miền Voronoi của $s_4=(-1,1)$ là góc không bị chặn $\\{x\\le -1/2, y\\ge 1/2\\}$ nên C, D sai; $V(s_2)=\\{x\\ge 1/2, y\\ge 1/2\\}\\subseteq\\{x\\ge 0, y\\ge 0\\}$.',
      basis: 'Theo Mục 5.7, với 8 điểm nằm trên biên hình vuông lưới $1\\times 1$ (không có điểm $(0,0)$), mỗi điểm góc có đúng 2 láng giềng kề cạnh tạo nên 2 đường trung trực vuông góc nhau và 1 láng giềng hướng chéo bị chặn xa hơn (để ý kiểm tra cả tâm $(0,0)$!).',
      method: 'Xác định trực tiếp $V(s_4)$ với $s_4 = (-1, 1)$:<br>• Láng giềng phải $s_3=(0,1) \\implies$ trung trực $x = -1/2 \\implies x \\le -1/2$.<br>• Láng giềng dưới $s_5=(-1,0) \\implies$ trung trực $y = +1/2 \\implies y \\ge 1/2$.<br>Vậy $V(s_4) = \\{(x,y): x\\le -1/2,\\ y\\ge 1/2\\}$ (miền <strong>không bị chặn</strong> ở góc trên trái!). Tương tự $V(s_2) = \\{x\\ge 1/2,\\ y\\ge 1/2\\} \\subseteq \\{x\\ge 0,\\ y\\ge 0\\}$.',
      why: '<strong>Chọn A, B:</strong> A bằng đúng $V(s_4)$ và B chứa trọn $V(s_2)$. Loại <strong>C</strong> và <strong>D</strong> vì cả hai đều là tập bị chặn (hình vuông / hình tròn), không thể chứa nổi góc vô hạn $\\{x\\le -1/2,\\ y\\ge 1/2\\}$ (VD: điểm $(-10, 10) \\in V(s_4)$ nhưng không thuộc C, D).'
    },
    {
      id: 'mcq-tb-5-10', chapter: 5, sectionId: '5.6', sources: ['Giáo trình IT4593', 'Quiz 2025.1'], type: 'single',
      prompt: 'Cho chùm 8-PSK bán kính $1$ gồm $s_1=(1,0), s_2=(\\frac{\\sqrt{2}}{2},\\frac{\\sqrt{2}}{2}), s_3=(0,1), \\dots$ và $\\mathbf{r}=(0.2, 0.7)$. Quyết định ML là:',
      options: ['$s_3=(0,1)$', '$s_2=(\\frac{\\sqrt{2}}{2},\\frac{\\sqrt{2}}{2})$', '$s_4=(-\\frac{\\sqrt{2}}{2},\\frac{\\sqrt{2}}{2})$', '$s_1=(1,0)$'],
      correct: 0,
      explanation: '$d^2(\\mathbf{r}, s_3)=0.04+0.09=0.13$ nhỏ hơn $d^2(\\mathbf{r}, s_2)\\approx 0.257$.',
      basis: 'Theo Mục 5.6, vì mọi điểm 8-PSK nằm trên cùng đường tròn bán kính $1$ (cùng năng lượng!), quy tắc ML $\\arg\\min_i \\|\\mathbf{r}-\\mathbf{s}_i\\|^2$ tương đương <strong>tìm điểm có góc pha gần $\\angle\\mathbf{r}$ nhất</strong> (hoặc tích vô hướng $\\langle\\mathbf{r},\\mathbf{s}_i\\rangle$ lớn nhất!).',
      method: '<strong>Cách siêu nhanh bằng tích vô hướng:</strong><br>• $\\langle\\mathbf{r}, s_3\\rangle = 0.2(0) + 0.7(1) = \\mathbf{0.700}$.<br>• $\\langle\\mathbf{r}, s_2\\rangle = (0.2+0.7)\\cdot 0.7071 = 0.9 \\times 0.7071 \\approx 0.636$.<br>• (Hoặc kiểm tra góc: $\\tan\\theta = 0.7/0.2 = 3.5 \\implies \\theta \\approx 74^\\circ$, gần $90^\\circ$ của $s_3$ hơn hẳn $45^\\circ$ của $s_2$!)',
      why: '<strong>Chọn A ($s_3=(0,1)$):</strong> có tích vô hướng lớn nhất ($0.700$) và khoảng cách nhỏ nhất ($d^2=0.13$). Loại <strong>B ($s_2$)</strong> vì xa hơn ($d^2\\approx 0.257$); loại <strong>C, D</strong> vì nằm cách xa góc $74^\\circ$ hơn nhiều.'
    },
    {
      id: 'mcq-tb-5-11', chapter: 5, sectionId: '5.7', sources: ['Giáo trình IT4593', 'Quiz 2025.1'], type: 'single',
      prompt: 'Cho $\\mathcal{M}=\\{s_1=+\\alpha,\\ s_2=-\\alpha\\}$ ($\\alpha>0$). Phát biểu nào đúng?',
      options: ['$V(s_2)\\subseteq\\{x\\ge 0\\}$', '$V(s_2)\\subseteq\\{x\\le 0\\}$', '$V(s_2)\\subseteq\\{x\\ge \\alpha\\}$', '$V(s_2)\\subseteq\\{x\\le -\\alpha\\}$'],
      correct: 1,
      explanation: 'Biên Voronoi giữa $-\\alpha$ và $+\\alpha$ là gốc $x=0$, nên $V(-\\alpha) = \\{x \\le 0\\}$.',
      basis: 'Theo Mục 5.7, với chòm 1D hai điểm đối xứng $\\{+\\alpha, -\\alpha\\}$, điểm giữa là $x = 0$: mọi $x < 0$ gần $-\\alpha$ hơn, mọi $x > 0$ gần $+\\alpha$ hơn.',
      method: 'Giải bất đẳng thức $|x - (-\\alpha)| \\le |x - \\alpha| \\iff (x+\\alpha)^2 \\le (x-\\alpha)^2 \\iff 4\\alpha x \\le 0 \\iff x \\le 0$ (vì $\\alpha > 0$).',
      why: '<strong>Chọn B ($V(s_2)\\subseteq\\{x\\le 0\\}$):</strong> thực tế $V(s_2) = \\{x \\le 0\\}$. Loại <strong>A, C</strong> (thuộc phía dương của $s_1=+\\alpha$) và <strong>D</strong> (bỏ sót cả đoạn $(-\\alpha, 0)$ vẫn nằm gần $-\\alpha$ hơn $+\\alpha$!).'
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
      explanation: 'Với $h\\in(0,1)$, năng lượng thu giảm thành $h^2 E_s < E_s$; ML phải cực tiểu hóa $d_E(r, hs)$ chứ không phải $d_E(r, s)$.',
      basis: 'Theo mở rộng kênh fading ở Mục 5.6: khi $r(t) = h\\,s(t) + n(t)$ với $h \\in (0, 1)$ đã biết, biên độ bị suy giảm $|hs| < |s|$, năng lượng giảm còn $E_r = h^2 E_s < E_s$, và quy tắc ML là $\\arg\\min_i \\|\\mathbf{r} - h\\mathbf{s}_i\\|^2$.',
      method: 'Kiểm tra trực tiếp hệ số $h \\in (0, 1)$ (suy hao!): $h^2 < 1 \\implies$ công suất/năng lượng thu và SNR đều <strong>giảm</strong>; đồng thời chòm sao bị co lại thành $h\\mathbf{s}_i$.',
      why: '<strong>Chọn A, B:</strong> đúng hệ quả của việc nhân hệ số suy giảm $0 < h < 1$. Loại <strong>C</strong> vì ML phải so khoảng cách tới $h\\mathbf{s}_i$ (có nhân $h$!), không phải $\\mathbf{s}_i$; loại <strong>D</strong> vì fading làm <em>giảm</em> SNR chứ không tăng.'
    },

    // ================= CHƯƠNG 6 (15 Qs) =================
    {
      id: 'mcq-tb-6-1', chapter: 6, sectionId: '6.2', sources: ['Giáo trình IT4593', 'Quiz 2025.1'], type: 'single',
      prompt: 'Để tối đa hóa SNR tại thời điểm lấy mẫu $T$ trong kênh AWGN, bộ lọc phối hợp cho tín hiệu $s(t)$ có đáp ứng xung là:',
      options: ['$h(t) = s^*(T - t)$', '$h(t) = s(t)$', '$h(t) = \\delta(t)$', '$h(t) = \\text{const}$'],
      correct: 0,
      explanation: 'Bất đẳng thức Cauchy–Schwarz cho thấy $h(t) = c\\,s^*(T-t)$ đạt $\\mathrm{SNR}_{\\max}=2E_s/N_0$.',
      basis: 'Theo chứng minh Cauchy–Schwarz ở Mục 6.2, $\\mathrm{SNR}(T) \\le 2E_s/N_0$ đạt dấu bằng khi và chỉ khi $H(f) = k\\,S^*(f)e^{-j2\\pi f T}$, tương ứng miền thời gian $h(t) = k\\,s^*(T - t)$.',
      method: 'Nhớ 3 thao tác tạo đáp ứng xung MF từ $s(t)$: (1) Lấy liên hợp phức $s^*$; (2) Đảo ngược thời gian $t \\to -t$; (3) Dịch phải $T$ giây để nhân quả $\\to s^*(T-t)$.',
      why: '<strong>Chọn A ($s^*(T-t)$):</strong> công thức tổng quát đúng cho cả tín hiệu thực lẫn phức. Loại <strong>B</strong> (không đảo thời gian nên không khớp pha tại $t=T$), <strong>C</strong> (bộ lọc toàn thông không cắt nhiễu), và <strong>D</strong> (không phối hợp với hình dáng xung).'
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
      explanation: 'MF là bộ lọc LTI cực đại hóa SNR tại $t=T$ chứ không triệt tiêu hoàn toàn nhiễu.',
      basis: 'Theo Mục 6.2, MF là một bộ lọc LTI (tuyến tính bất biến theo thời gian) có đáp ứng $h_j(t)=b_j(T-t)$: tại $t=T$ cho đúng tích vô hướng $\\langle r, b_j\\rangle$ và đạt $\\mathrm{SNR}_{\\max}=2E_s/N_0$.',
      method: 'Cảnh giác từ tuyệt đối <em>"loại bỏ hoàn toàn"</em> ở câu C — mọi bộ lọc tuyến tính đều chỉ cực đại hóa tỷ số tín hiệu/nhiễu chứ không thể đưa nhiễu về 0 tuyệt đối!',
      why: '<strong>Chọn A, B, D:</strong> nêu chính xác 3 đặc tính vàng của MF. Loại <strong>C</strong> vì thành phần nhiễu $n_j \\sim \\mathcal{N}(0, N_0/2)$ luôn tồn tại ở đầu ra bộ lọc.'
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
      explanation: 'Hai biểu thức B và C là phép tích chập giao hoán $(x*h)(t)$.',
      basis: 'Theo định nghĩa phép tích chập (Mục 2.8 & 6.2), đầu ra hệ LTI là $y(t) = (x*h)(t) = (h*x)(t)$ với tính chất giao hoán.',
      method: 'Kiểm tra hai dấu hiệu đúng: (1) Biến lấy tích phân phải là biến giả $\\tau$ (khác với biến tự do $t$); (2) Tổng đối số bên trong $x(\\cdot)$ và $h(\\cdot)$ phải luôn bằng $t$: $\\tau + (t-\\tau) = t$.',
      why: '<strong>Chọn B, C:</strong> cả hai đều thỏa tổng đối số bằng $t$ với biến tích phân $\\tau$. Loại <strong>A</strong> (tích phân chỉ cho ra 1 hằng số tại $T$, không phải hàm $y(t)$) và <strong>D</strong> (tổng đối số $(t-\\tau)+(t+\\tau)=2t \\neq t$).'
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
      explanation: 'Cả 4 là tính chất đại số chuẩn của tích chập.',
      basis: 'Nhờ biến đổi Fourier chuyển tích chập thành phép nhân đại số thường $\\mathcal{F}\\{x*y\\} = X(f)Y(f)$ (và $\\mathcal{F}\\{\\delta\\}=1$), tích chập kế thừa trọn vẹn mọi tính chất giao hoán, kết hợp, phân phối và phần tử đơn vị $\\delta$.',
      method: 'Ánh xạ nhanh sang miền tần số: $XY=YX$ (A), $X(YZ)=(XY)Z$ (B), $X(Y+Z)=XY+XZ$ (C), $X\\cdot 1 = X$ (D).',
      why: '<strong>Chọn cả A, B, C, D:</strong> cả 4 đẳng thức đều đúng tuyệt đối với mọi tín hiệu khả tích (và hàm suy rộng $\\delta$).'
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
      explanation: 'C sai vì MF chính là bộ lọc tối ưu SNR trong AWGN.',
      basis: 'Theo Mục 6.2 & 6.4, MF được dẫn xuất dựa trên giả thiết <em>biết chính xác $s(t)$</em> và <em>nhiễu là AWGN</em>; khi có nhiễu màu/fading/đường truyền thay đổi hoặc số hàm cơ sở lớn thì hiệu quả giảm hoặc cần bộ tiền làm trắng (whitening filter).',
      method: 'Tìm câu phủ định trực tiếp định lý cốt lõi của MF (tối ưu SNR trên AWGN) → loại ngay C.',
      why: '<strong>Chọn A, B, D:</strong> đều là hạn chế thực tế đúng của Matched Filter. Loại <strong>C</strong> vì nó mâu thuẫn hoàn toàn với định lý tối ưu $\\mathrm{SNR}_{\\max} = 2E_s/N_0$ của MF trên kênh AWGN.'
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
      explanation: 'Với $T=1$, $h(t) = s(1-t) = 1 - t$ trên $[0, 1)$.',
      basis: 'Theo Mục 6.2, với tín hiệu thực tồn tại trên $[0, T]$, đáp ứng xung bộ lọc phối hợp (lấy mẫu tại $T$) là $h(t) = s(T - t)$.',
      method: 'Thay trực tiếp $T = 1$ và $t \\mapsto (1-t)$ vào biểu thức $s(t)$: $h(t) = 1 - t$ khi $0 < 1-t \\le 1 \\iff 0 \\le t < 1$. Tự kiểm tra đầu mút: $h(0) = s(1^-) = 1$ và $h(1^-) = s(0) = 0$.',
      why: '<strong>Chọn B ($1-t$ trên $[0,1)$):</strong> đúng cả công thức lẫn khoảng xác định. Loại <strong>A</strong> (chưa lật ngược), <strong>C</strong> (nhầm $-t$ thay vì $1-t$, bị âm), và <strong>D</strong> (âm trên $[0,1)$).'
    },
    {
      id: 'mcq-tb-6-7', chapter: 6, sectionId: '6.2', sources: ['Giáo trình IT4593', 'Quiz 2025.1'], type: 'single',
      prompt: 'Tín hiệu phát $s(t)=A$ trên $[0,T)$ qua kênh AWGN ($N_0/2$). SNR tối đa tại đầu ra bộ lọc phối hợp tại $t=T$ là:',
      options: ['$\\frac{2A^2 T}{N_0}$', '$\\frac{A^2 T}{N_0}$', '$\\frac{A^2}{N_0 T}$', '$\\frac{A^2 T^2}{N_0}$'],
      correct: 0,
      explanation: '$E_s = A^2 T \\implies \\mathrm{SNR}_{\\max} = \\frac{2E_s}{N_0} = \\frac{2A^2 T}{N_0}$.',
      basis: 'Theo định lý tối ưu của bộ lọc phối hợp (Mục 6.2), SNR cực đại tại thời điểm lấy mẫu $t = T$ trên kênh AWGN có PSD hai phía $N_0/2$ luôn bằng $\\mathrm{SNR}_{\\max} = \\frac{2E_s}{N_0}$.',
      method: 'Bước 1: Tính năng lượng xung chữ nhật $E_s = \\int_0^T A^2\\,dt = A^2 T$. Bước 2: Thay vào $\\frac{2E_s}{N_0} = \\frac{2A^2 T}{N_0}$ (nhớ thừa số <strong>2</strong> do PSD hai phía là $N_0/2$!).',
      why: '<strong>Chọn A ($\\frac{2A^2 T}{N_0}$):</strong> đúng cả hệ số $2$ lẫn lũy thừa $T$. Loại <strong>B</strong> (quên chia $N_0/2$ nên mất số $2$), loại <strong>C, D</strong> (sai thứ nguyên vật lý — SNR phải không thứ nguyên mà $[A^2 T / N_0] = \\mathrm{J}/(\\mathrm{W/Hz}) = 1$).'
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
      explanation: 'Mô tả chính xác toàn bộ cấu trúc bộ thu không gian tín hiệu.',
      basis: 'Theo Mục 6.1, bộ thu không gian tín hiệu gồm 3 tầng: $d$ nhánh chiếu (nhân + tích phân hoặc MF) → khối quyết định ML khoảng cách Euclid → giải gán nhãn ngược.',
      method: 'Rà từng mắt xích từ đầu vào $r(t)$ đến đầu ra: tạo vector $d$ chiều (A) bằng tích phân (B) → quyết định Euclid (C) → đạt tối ưu AWGN nhờ định lý thống kê đầy đủ & MAP/ML (D).',
      why: '<strong>Chọn cả A, B, C, D:</strong> toàn bộ 4 câu mô tả đầy đủ và chính xác kiến trúc bộ thu không gian tín hiệu.'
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
      explanation: 'Với các ký hiệu đồng xác suất trên AWGN, tiêu chuẩn ML quy về khoảng cách Euclid nhỏ nhất.',
      basis: 'Theo Mục 5.6 & 6.1, trên kênh AWGN với nguồn nhị phân lý tưởng (ký hiệu đồng xác suất), tiêu chuẩn MAP $\\equiv$ ML quy về $\\arg\\min_i \\|\\mathbf{r} - \\mathbf{s}_i\\|$.',
      method: 'Nhớ chuỗi tương đương chuẩn: AWGN + đồng xác suất → MAP = ML → <strong>Khoảng cách Euclid ngắn nhất</strong>.',
      why: '<strong>Chọn C:</strong> đúng tiêu chuẩn tối ưu của tầng quyết định. Loại <strong>A, D</strong> (dẫn tới luôn chọn tín hiệu biên ngoài bất kể thu được gì!), loại <strong>B</strong> (máy thu không hề biết dạng sóng tức thời của nhiễu $n(t)$).'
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
      basis: 'Theo Mục 6.4, bộ thu tương quan khai triển trực tiếp $\\|\\mathbf{r}-\\mathbf{s}_i\\|^2$ thành $\\hat{s}_{\\mathrm{ML}} = \\arg\\max_{i=1,\\dots,m}\\left(\\int_0^T r(t)s_i(t)\\,dt - \\frac{1}{2}E_{s_i}\\right)$.',
      method: 'Kiểm tra kỹ 3 bẫy trong phương án nhiễu: (1) Dấu và hệ số bù năng lượng phải là <strong>$-\\frac{1}{2}E_{s_i}$</strong>; (2) Số nhánh của Correlator là <strong>$m$</strong> (bằng số ký hiệu), KHÔNG phải $d$; (3) Khi $m \\gg d$ (VD 512-QAM), Correlator đắt hơn MF rất nhiều!',
      why: '<strong>Chọn A:</strong> diễn đạt đúng ý nghĩa vật lý của phép nhân tích phân $\\int_0^T r(t)s_i(t)\\,dt$. Loại <strong>B</strong> (sai dấu $+$ và thiếu $1/2$), <strong>C</strong> (bẫy $d$ thay vì $m$), và <strong>D</strong> (ngược thực tế khi $m > d$).',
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
      explanation: 'B sai vì với chu kỳ $[nT, (n+1)T]$, thời điểm lấy mẫu đỉnh là cuối chu kỳ $t = (n+1)T$.',
      basis: 'Theo Mục 6.3, ký hiệu thứ $n$ trải trên $[nT, (n+1)T]$ nên bộ lọc phối hợp nhân quả $h_j(t)=b_j(T-t)$ chỉ tích lũy đủ năng lượng tại <strong>cuối chu kỳ $t = (n+1)T$</strong>.',
      method: 'Thử ngay với ký hiệu đầu tiên $n = 0$ (phát trên $[0, T]$): bộ lọc không thể biết tín hiệu tại $t = 0$ (chưa phát xong!), phải chờ đến $t = (0+1)T = T$ mới lấy mẫu!',
      why: '<strong>Chọn A, C, D:</strong> đúng hoàn toàn cơ chế đồng bộ và xử lý chuỗi ký hiệu. Loại <strong>B</strong> vì mắc bẫy lệch 1 chu kỳ ($nT$ thay vì $(n+1)T$).'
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
      explanation: 'B sai vì bộ thu tương quan dùng $m \\ge d$ nhánh.',
      basis: 'Theo bảng so sánh Mục 6.4: tại đúng thời điểm lấy mẫu $t=T$, bộ lọc phối hợp và bộ thu tương quan cho cùng đầu ra ML (tương đương toán học!), nhưng MF dùng $d$ nhánh còn Correlator dùng $m \\ge d$ nhánh.',
      method: 'Dùng bất đẳng thức $d \\le m$ để bác bỏ ngay câu B (ví dụ 64-QAM: $d=2 \\ll m=64$).',
      why: '<strong>Chọn A, C, D:</strong> đúng toàn bộ đặc trưng kỹ thuật và tương đương toán học. Loại <strong>B</strong> vì ngược hẳn thực tế (khi $m$ lớn, Correlator tốn gấp $m/d$ lần số nhánh so với MF).'
    },
    {
      id: 'mcq-tb-6-13', chapter: 6, sectionId: '6.2', sources: ['Giáo trình IT4593', 'Quiz 2025.1'], type: 'single',
      prompt: 'Với cơ sở trực chuẩn $b(t)=\\frac{1}{\\sqrt{T}}P_T(t)$ và tín hiệu phát không nhiễu $s_1(t)=5P_T(t)$, đầu ra bộ lọc phối hợp tại $t=T$ là:',
      options: ['$\\frac{1}{\\sqrt{5}}$', '$\\frac{5}{\\sqrt{10}}$', '$5\\sqrt{T}$', '$5$'],
      correct: 2,
      explanation: '$r_1 = \\int_0^T 5\\cdot\\frac{1}{\\sqrt{T}}dt = 5\\sqrt{T}$.',
      basis: 'Theo Mục 6.2, đầu ra bộ lọc phối hợp $h(t)=b(T-t)$ tại $t=T$ đúng bằng phép chiếu $r_1 = \\int_0^T s_1(t)b(t)\\,dt$.',
      method: 'Tính tích phân: $r_1 = \\int_0^T 5 \\cdot \\frac{1}{\\sqrt{T}}\\,dt = \\frac{5}{\\sqrt{T}} \\cdot T = 5\\sqrt{T}$. Kiểm tra bằng bảo toàn năng lượng: $r_1^2 = 25T = \\int_0^T 5^2\\,dt = E_{s_1}$ ✓!',
      why: '<strong>Chọn C ($5\\sqrt{T}$):</strong> thỏa chính xác cả tích phân lẫn bảo toàn năng lượng. Loại <strong>D ($5$)</strong> vì quên độ dài xung $T$ (chỉ đúng khi $T=1$); loại <strong>A, B</strong>.'
    },
    {
      id: 'mcq-tb-6-14', chapter: 6, sectionId: '6.2', sources: ['Giáo trình IT4593', 'Quiz 2025.1'], type: 'single',
      prompt: 'Cho xung $\\rho(t) = A$ trên $[0, T]$ ($0$ khác). Đáp ứng xung bộ lọc phối hợp với $A=1$ là:',
      options: ['$h(t) = \\rho(T - t)$', '$h(t) = \\frac{\\rho(T-t)}{\\sqrt{T}}$', '$h(t) = \\frac{\\rho(t)}{\\sqrt{T}}$', '$h(t) = 0$'],
      correct: 0,
      explanation: 'Theo định nghĩa chuẩn $h(t) = \\rho(T-t)$ (với $\\rho(t)=P_T(t)$ thì $P_T(T-t)=P_T(t)$).',
      basis: 'Theo Mục 6.2, bộ lọc phối hợp với tín hiệu thực $\\rho(t)$ trên $[0, T]$ có đáp ứng xung $h(t) = k\\,\\rho(T-t)$ (chọn chuẩn $k=1$ được $h(t) = \\rho(T-t)$).',
      method: 'Chú ý đề nói bộ lọc phối hợp với <em>chính xung $\\rho(t)$</em> (không phải hàm cơ sở trực chuẩn $b(t) = \\rho(t)/\\sqrt{T}$!), do đó giữ nguyên $h(t)=\\rho(T-t)$.',
      why: '<strong>Chọn A ($\\rho(T-t)$):</strong> khớp trực tiếp định nghĩa chuẩn của bộ lọc phối hợp (nếu dùng $b$ trực chuẩn thì B mới là MF với $b(t)$, còn ở đây là với $\\rho(t)$ nên chọn A).'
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
      explanation: 'Tích chập hai xung chữ nhật biên độ $A$ trên $[0,T]$ cho xung tam giác cân đỉnh $A^2 T$ tại $t=T$, giảm tuyến tính về $0$ tại $t=2T$: $A^2(2T-t)$.',
      basis: 'Theo Mục 2.8 & 6.2, tích chập hai xung chữ nhật cùng độ rộng $T$ và biên độ $A$ trên $[0, T]$ luôn là một <strong>tam giác cân trên $[0, 2T]$</strong> đạt đỉnh $A^2 T$ tại $t = T$.',
      method: 'Kiểm tra nhanh 2 giá trị mút ở nhánh $(T, 2T]$: (1) Tại $t = T$ phải bằng đỉnh $A^2 T$; (2) Tại $t = 2T$ phải bằng $0$!',
      why: '<strong>Chọn C:</strong> kiểm tra ngay nhánh $A^2(2T-t)$: tại $t=T$ cho $A^2 T$ ✓, tại $t=2T$ cho $0$ ✓. Loại <strong>A</strong> (không về 0 tại $2T$), <strong>B</strong> (tại $t=T$ đã về $0$ và âm trên $(T,2T]$), và <strong>D</strong> (tăng tiếp lên $A^2 T$ tại $2T$).'
    }
  ]);
})();
