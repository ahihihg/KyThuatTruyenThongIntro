/* =========================================================
   Worked Essays (Ôn tập tự luận, Ôn tập) & Past Exam Essays
   ========================================================= */
(function () {
  window.KTTT_DATA.registerEssays([
    // --- ÔN TẬP TỰ LUẬN (23 bài) ---
    {
      id: 'es-ot-u1',
      chapter: 2,
      sectionId: '2.6',
      typeId: 2,
      source: 'Ôn tập tự luận',
      title: 'Bài mở đầu 1: Xác định tín hiệu năng lượng hay công suất (4 tín hiệu)',
      prompt: 'Xác định độ đo phù hợp (năng lượng hay công suất) và tính giá trị tương ứng cho các tín hiệu sau:<br>' +
        'a) $x(t) = A\\cos(2\\pi f_0 t)$<br>' +
        'b) $x(t) = \\begin{cases} A\\cos(2\\pi f_0 t), & -T_0/2 \\le t \\le T_0/2 \\\\ 0, & \\text{ngược lại} \\end{cases}$ (với $T_0 = 1/f_0$)<br>' +
        'c) $x(t) = \\begin{cases} A e^{-at}, & t > 0,\\; a > 0 \\\\ 0, & \\text{ngược lại} \\end{cases}$<br>' +
        'd) $x(t) = A e^{i(2\\pi f_0 t + \\varphi)}$',
      hint: 'Tín hiệu tuần hoàn khác $0$ là tín hiệu công suất ($E=\\infty$); tín hiệu giới hạn thời gian hoặc suy giảm mũ về $0$ là tín hiệu năng lượng ($P=0$).',
      solutionHtml:
        '<p><strong>a)</strong> Tín hiệu tuần hoàn với chu kỳ $T_0 = 1/f_0 \\implies E = \\infty$. Công suất trung bình: $$P = \\frac{1}{T_0}\\int_{-T_0/2}^{T_0/2} A^2\\cos^2(2\\pi f_0 t)\\,dt = \\frac{A^2}{2} < \\infty$$ <strong>Kết luận:</strong> Tín hiệu <strong>công suất</strong> ($P = A^2/2$).</p>' +
        '<p><strong>b)</strong> Tín hiệu chỉ tồn tại trên đoạn hữu hạn $[-T_0/2, T_0/2]$: $$E = \\int_{-T_0/2}^{T_0/2} A^2\\cos^2(2\\pi f_0 t)\\,dt = \\frac{A^2 T_0}{2} < \\infty, \\qquad P = 0$$ <strong>Kết luận:</strong> Tín hiệu <strong>năng lượng</strong> ($E = A^2 T_0 / 2$).</p>' +
        '<p><strong>c)</strong> Tích phân năng lượng hội tụ với $a>0$: $$E = \\int_0^{\\infty} A^2 e^{-2at}\\,dt = \\frac{A^2}{2a} < \\infty, \\qquad P = 0$$ <strong>Kết luận:</strong> Tín hiệu <strong>năng lượng</strong> ($E = A^2/(2a)$).</p>' +
        '<p><strong>d)</strong> Ta có $|x(t)| = |A e^{i(2\\pi f_0 t + \\varphi)}| = A$ với mọi $t$, nên $E = \\infty$ và công suất trung bình: $$P = \\frac{1}{T_0}\\int_{-T_0/2}^{T_0/2} A^2\\,dt = A^2 < \\infty$$ <strong>Kết luận:</strong> Tín hiệu <strong>công suất</strong> ($P = A^2$).</p>'
    },
    {
      id: 'es-ot-u2',
      chapter: 2,
      sectionId: '2.6',
      typeId: 2,
      source: 'Ôn tập tự luận',
      title: 'Bài mở đầu 2: Năng lượng/Công suất từ tín hiệu hàm mũ ghép và răng cưa tuần hoàn',
      prompt: 'Xác định độ đo phù hợp cho 2 tín hiệu:<br>' +
        'a) $g(t) = \\begin{cases} 0, & t < -1 \\\\ 2, & -1 \\le t < 0 \\\\ 2e^{-t/2}, & t \\ge 0 \\end{cases}$<br>' +
        'b) Tín hiệu răng cưa tuần hoàn chu kỳ $T = 2$: trên $[-1, 1)$, $g(t) = t$.',
      hint: 'Tính tích phân $\\int |g(t)|^2 dt$ cho câu a và $\\frac{1}{T}\\int_{-1}^1 t^2 dt$ cho câu b.',
      solutionHtml:
        '<p><strong>a)</strong> Tính năng lượng: $$E = \\int_{-1}^0 2^2\\,dt + \\int_0^{\\infty} 4e^{-t}\\,dt = 4 + 4 = 8 < \\infty \\implies P = 0$$ <strong>Kết luận:</strong> Tín hiệu <strong>năng lượng</strong> ($E = 8$).</p>' +
        '<p><strong>b)</strong> Tín hiệu tuần hoàn chu kỳ $T = 2 \\implies E = \\infty$. Công suất trung bình: $$P = \\frac{1}{2}\\int_{-1}^1 t^2\\,dt = \\int_0^1 t^2\\,dt = \\frac{1}{3} < \\infty$$ <strong>Kết luận:</strong> Tín hiệu <strong>công suất</strong> ($P = 1/3$).</p>'
    },
    {
      id: 'es-ot-1',
      chapter: 3,
      sectionId: '3.6',
      typeId: 3,
      source: 'Ôn tập tự luận',
      title: 'Bài 1 (Ôn tập): Chòm sao 2 mức bất đối xứng & Dạng sóng truyền',
      prompt: 'Cho chuỗi dữ liệu đầu vào $\\underline{u}_T = (0110011\\dots)$ và chòm sao $\\mathcal{M} = \\{s_1(t) = -3P_T(t),\\; s_2(t) = 10P_T(t)\\}$.<br>a) Mô tả các tín hiệu trên chòm sao.<br>b) Thực hiện gán nhãn nhị phân.<br>c) Mô tả dạng sóng truyền đi $s(t)$.',
      hint: '$m=2 \\implies k = \\log_2 2 = 1$ bit/ký hiệu, $T = T_b$.',
      solutionHtml:
        '<p><strong>a)</strong> $s_1(t) = -3$ trên $[0, T]$ và $s_2(t) = 10$ trên $[0, T]$ (bằng $0$ ngoài đoạn đó).</p>' +
        '<p><strong>b)</strong> Vì $m = 2 = 2^1 \\implies k = 1$ bit/ký hiệu, $T = T_b$. Không gian Hamming $\\mathbb{H}_1 = \\{(0), (1)\\}$. Chọn ánh xạ 1–1: $(0) \\leftrightarrow s_1(t),\\; (1) \\leftrightarrow s_2(t)$.</p>' +
        '<p><strong>c)</strong> Với $\\underline{u}_T = 0110011$: dạng sóng $s(t)$ lần lượt nhận mức biên độ $-3$ trên $[0,T)$, $+10$ trên $[T,3T)$, $-3$ trên $[3T,5T)$, $+10$ trên $[5T,7T)$.</p>'
    },
    {
      id: 'es-ot-2',
      chapter: 3,
      sectionId: '3.8',
      typeId: 3,
      source: 'Ôn tập tự luận',
      title: 'Bài 2 (Ôn tập): Gán nhãn & Vẽ sóng 4-ASK',
      prompt: 'Cho $\\underline{u}_T = (10011100\\dots)$ và $\\mathcal{M} = \\{s_1(t)=3P_T(t)\\cos(2\\pi f_0 t),\\; s_2(t)=P_T(t)\\cos(2\\pi f_0 t),\\; s_3(t)=-2P_T(t)\\cos(2\\pi f_0 t),\\; s_4(t)=-4P_T(t)\\cos(2\\pi f_0 t)\\}$ ($f_0 T = 2$).<br>a) Mô tả 4 tín hiệu mẫu. b) Gán nhãn nhị phân. c) Xây dựng dạng sóng $s(t)$.',
      hint: '$m=4 \\implies k=2$ bit/ký hiệu, $T = 2T_b$. Nhóm chuỗi bit thành từng cặp 2 bit: $10, 01, 11, 00$.',
      solutionHtml:
        '<p><strong>a)</strong> Mỗi tín hiệu gồm $2$ chu kỳ sóng cosine trên $[0,T]$ với biên độ đỉnh tương ứng $+3, +1, -2, -4$.</p>' +
        '<p><strong>b)</strong> $m=4 \\implies k=2,\\ T=2T_b$. Không gian Hamming $\\mathbb{H}_2 = \\{00, 01, 10, 11\\}$. Gán nhãn $(00)\\leftrightarrow s_1,\\; (01)\\leftrightarrow s_2,\\; (10)\\leftrightarrow s_3,\\; (11)\\leftrightarrow s_4$.</p>' +
        '<p><strong>c)</strong> Chia $\\underline{u}_T = (10)(01)(11)(00)$: trên $[0,T]$ phát $s_3(t)$, $[T,2T]$ phát $s_2(t)$, $[2T,3T]$ phát $s_4(t)$, $[3T,4T]$ phát $s_1(t)$.</p>'
    },
    {
      id: 'es-ot-3',
      chapter: 3,
      sectionId: '3.8',
      typeId: 3,
      source: 'Ôn tập tự luận',
      title: 'Bài 3 (Ôn tập): Gán nhãn & Dạng sóng 2-FSK',
      prompt: 'Cho $\\underline{u}_T = (10011100\\dots)$ và $\\mathcal{M} = \\{s_1(t)=P_T(t)\\cos(2\\pi f_1 t),\\; s_2(t)=P_T(t)\\cos(2\\pi f_2 t)\\}$ với $f_2 = 2f_1$ ($f_1 T=1,\\ f_2 T=2$).<br>a) Mô tả tín hiệu. b) Gán nhãn nhị phân. c) Dạng sóng $s(t)$.',
      hint: '$m=2 \\implies k=1$, mỗi bit 1 ký hiệu có 1 chu kỳ (bit 0) hoặc 2 chu kỳ (bit 1).',
      solutionHtml:
        '<p><strong>a)</strong> $s_1(t)$ có 1 chu kỳ cosine trên $[0,T]$, $s_2(t)$ có 2 chu kỳ cosine trên $[0,T]$.</p>' +
        '<p><strong>b)</strong> $m=2\\implies k=1, T=T_b$. Gán $(0)\\leftrightarrow s_1(t),\\; (1)\\leftrightarrow s_2(t)$.</p>' +
        '<p><strong>c)</strong> Với $10011100$, trong 8 khoảng $T$ liên tiếp phát dãy ký hiệu $s_2, s_1, s_1, s_2, s_2, s_2, s_1, s_1$.</p>'
    },
    {
      id: 'es-ot-4',
      chapter: 3,
      sectionId: '3.8',
      typeId: 3,
      source: 'Ôn tập tự luận',
      title: 'Bài 4 (Ôn tập): Dạng sóng Unipolar RZ ($2P_{T/2}(t)$ và $0$)',
      prompt: 'Cho $\\underline{u}_T = (10011100\\dots)$ và $\\mathcal{M} = \\{s_1(t)=2P_{T/2}(t),\\; s_2(t)=0\\}$.<br>a) Mô tả tín hiệu. b) Gán nhãn nhị phân. c) Dạng sóng truyền $s(t)$.',
      hint: '$P_{T/2}(t)=1$ chỉ trên nửa đầu chu kỳ $[0, T/2)$.',
      solutionHtml:
        '<p><strong>a)</strong> $s_1(t)=2$ trên $[0,T/2)$ và $0$ trên $[T/2, T)$; $s_2(t)=0$ trên toàn chu kỳ $[0,T)$.</p>' +
        '<p><strong>b)</strong> $m=2\\implies k=1, T=T_b$. Gán $(0)\\leftrightarrow s_2(t),\\; (1)\\leftrightarrow s_1(t)$.</p>' +
        '<p><strong>c)</strong> Với $10011100$, các bit $1$ ở vị trí $n=0,3,4,5$ tạo xung cao $2$ trong nửa đầu $[nT, nT+T/2)$ và bằng $0$ ở mọi nơi còn lại.</p>'
    },
    {
      id: 'es-ot-5',
      chapter: 3,
      sectionId: '3.8',
      typeId: 3,
      source: 'Ôn tập tự luận',
      title: 'Bài 5 (Ôn tập): Chòm sao 4-PAM ($\\pm 3, \\pm 1$)',
      prompt: 'Cho $\\underline{u}_T = (10011100\\dots)$ và $\\mathcal{M} = \\{s_1(t)=3P_T(t),\\; s_2(t)=P_T(t),\\; s_3(t)=-P_T(t),\\; s_4(t)=-3P_T(t)\\}$.<br>a) Mô tả tín hiệu. b) Gán nhãn nhị phân. c) Dạng sóng truyền $s(t)$.',
      hint: 'Mỗi cặp 2 bit ứng với 1 mức biên độ trên $[nT, (n+1)T)$.',
      solutionHtml:
        '<p><strong>a)</strong> 4 xung chữ nhật trên $[0,T]$ với biên độ $+3, +1, -1, -3$.</p>' +
        '<p><strong>b)</strong> $m=4\\implies k=2, T=2T_b$. Chọn $(00)\\leftrightarrow s_1,\\; (01)\\leftrightarrow s_2,\\; (10)\\leftrightarrow s_3,\\; (11)\\leftrightarrow s_4$.</p>' +
        '<p><strong>c)</strong> Chia chuỗi $(10)(01)(11)(00)$ cho các mức lần lượt: $-1$ trên $[0,T)$, $+1$ trên $[T,2T)$, $-3$ trên $[2T,3T)$, $+3$ trên $[3T,4T)$.</p>'
    },
    {
      id: 'es-ot-6',
      chapter: 4,
      sectionId: '4.3',
      typeId: 4,
      source: 'Ôn tập tự luận',
      title: 'Bài 6 (Ôn tập): Không gian tín hiệu NRZ lưỡng cực ($\\pm V P_T(t)$)',
      prompt: 'Cho chòm sao NRZ lưỡng cực $\\mathcal{M} = \\{s_1(t) = +VP_T(t),\\; s_2(t) = -VP_T(t)\\}$.<br>a) Xây dựng cơ sở trực chuẩn. b) Biểu diễn dạng vector. c) Vẽ trên không gian Euclid. d) Định nghĩa không gian tín hiệu $S$. e) Tính $E_s$ và $E_b$.',
      hint: 'Không gian 1 chiều sinh bởi $b_1(t)=\\frac{1}{\\sqrt{T}}P_T(t)$.',
      solutionHtml:
        '<p><strong>a)</strong> $E(s_1)=V^2 T \\implies b_1(t) = \\frac{s_1(t)}{V\\sqrt{T}} = \\frac{P_T(t)}{\\sqrt{T}}$. Chiếu $s_2$ lên $b_1$: $s_{21}=-V\\sqrt{T} \\implies g_2(t)=0$. Vậy $\\mathcal{B} = \\left\\{\\frac{P_T(t)}{\\sqrt{T}}\\right\\}$.</p>' +
        '<p><strong>b)</strong> Vector: $\\mathbf{s}_1 = (+V\\sqrt{T}),\\; \\mathbf{s}_2 = (-V\\sqrt{T})$.</p>' +
        '<p><strong>c)</strong> Trục 1D có hai điểm đối xứng qua gốc $O$ tại $\\pm V\\sqrt{T}$.</p>' +
        '<p><strong>d)</strong> $S = \\{a(t) = k P_T(t) \\mid k\\in\\mathbb{R}\\}$.</p>' +
        '<p><strong>e)</strong> $E_s = \\frac{1}{2}(V^2 T + V^2 T) = V^2 T$; $k=1 \\implies E_b = E_s = V^2 T$.</p>'
    },
    {
      id: 'es-ot-7',
      chapter: 4,
      sectionId: '4.3',
      typeId: 4,
      source: 'Ôn tập tự luận',
      title: 'Bài 7 (Ôn tập): Không gian tín hiệu NRZ đơn cực ($+V P_T(t), 0$)',
      prompt: 'Cho chòm sao NRZ đơn cực $\\mathcal{M} = \\{s_1(t) = +VP_T(t),\\; s_2(t) = 0\\}$. Thực hiện 5 ý a–e tương tự Bài 6.',
      hint: '$s_2(t)=0$ có năng lượng $0$, nên không sinh thêm chiều mới.',
      solutionHtml:
        '<p><strong>a)</strong> $\\mathcal{B} = \\left\\{b_1(t) = \\frac{P_T(t)}{\\sqrt{T}}\\right\\}$.</p>' +
        '<p><strong>b)</strong> Vector: $\\mathbf{s}_1 = (V\\sqrt{T}),\\; \\mathbf{s}_2 = (0)$.</p>' +
        '<p><strong>c)</strong> Trục 1D có hai điểm tại $0$ và $V\\sqrt{T}$.</p>' +
        '<p><strong>d)</strong> $S = \\{a(t) = k P_T(t) \\mid k\\in\\mathbb{R}\\}$.</p>' +
        '<p><strong>e)</strong> $E_s = \\frac{1}{2}(V^2 T + 0) = \\frac{1}{2}V^2 T$; $k=1 \\implies E_b = \\frac{1}{2}V^2 T$.</p>'
    },
    {
      id: 'es-ot-8',
      chapter: 4,
      sectionId: '4.3',
      typeId: 4,
      source: 'Ôn tập tự luận',
      title: 'Bài 8 (Ôn tập): Không gian tín hiệu 2-PSK ($\\pm A P_T(t)\\cos(2\\pi f_0 t)$)',
      prompt: 'Cho chòm sao 2-PSK $\\mathcal{M} = \\{s_1(t)=+AP_T(t)\\cos(2\\pi f_0 t),\\; s_2(t)=-AP_T(t)\\cos(2\\pi f_0 t)\\}$ ($2f_0 T\\in\\mathbb{Z}^+$). Thực hiện 5 ý a–e.',
      hint: '$\\int_0^T \\cos^2(2\\pi f_0 t)dt = T/2$.',
      solutionHtml:
        '<p><strong>a)</strong> $E_{s_1} = \\int_0^T A^2\\cos^2(2\\pi f_0 t)\\,dt = \\frac{A^2 T}{2} \\implies b_1(t) = \\sqrt{\\frac{2}{T}}P_T(t)\\cos(2\\pi f_0 t)$. $s_2 = -s_1 \\implies g_2=0$.</p>' +
        '<p><strong>b)</strong> $\\mathbf{s}_1 = (+A\\sqrt{T/2}),\\; \\mathbf{s}_2 = (-A\\sqrt{T/2})$.</p>' +
        '<p><strong>c)</strong> Hai điểm trên trục 1D đối xứng tại $\\pm A\\sqrt{T/2}$.</p>' +
        '<p><strong>d)</strong> $S = \\{a(t) = k P_T(t)\\cos(2\\pi f_0 t) \\mid k\\in\\mathbb{R}\\}$.</p>' +
        '<p><strong>e)</strong> $E_s = E_b = \\frac{1}{2}A^2 T$.</p>'
    },
    {
      id: 'es-ot-9',
      chapter: 4,
      sectionId: '4.5',
      typeId: 4,
      source: 'Ôn tập tự luận',
      title: 'Bài 9 (Ôn tập): Không gian tín hiệu 4-PSK (2D)',
      prompt: 'Cho chòm sao 4-PSK $\\mathcal{M} = \\{+AP_T\\cos(2\\pi f_0 t),\\; +AP_T\\sin(2\\pi f_0 t),\\; -AP_T\\cos(2\\pi f_0 t),\\; -AP_T\\sin(2\\pi f_0 t)\\}$ ($f_0 T\\in\\mathbb{Z}^+$). Thực hiện 5 ý a–e.',
      hint: '$\\cos(2\\pi f_0 t)$ và $\\sin(2\\pi f_0 t)$ trực giao trên $[0, T]$, mỗi ký hiệu mang $k=2$ bit.',
      solutionHtml:
        '<p><strong>a)</strong> $\\mathcal{B} = \\left\\{b_1(t)=\\sqrt{\\frac{2}{T}}P_T(t)\\cos(2\\pi f_0 t),\\; b_2(t)=\\sqrt{\\frac{2}{T}}P_T(t)\\sin(2\\pi f_0 t)\\right\\}$.</p>' +
        '<p><strong>b)</strong> Đặt $R=A\\sqrt{T/2}$: $\\mathbf{s}_1=(R,0),\\; \\mathbf{s}_2=(0,R),\\; \\mathbf{s}_3=(-R,0),\\; \\mathbf{s}_4=(0,-R)$.</p>' +
        '<p><strong>c)</strong> 4 điểm nằm trên 2 trục tọa độ của mặt phẳng $\\mathbb{R}^2$.</p>' +
        '<p><strong>d)</strong> $S = \\{k_1 P_T(t)\\cos(2\\pi f_0 t) + k_2 P_T(t)\\sin(2\\pi f_0 t) \\mid k_1,k_2\\in\\mathbb{R}\\}$.</p>' +
        '<p><strong>e)</strong> $E_s = R^2 = \\frac{1}{2}A^2 T$; vì $m=4\\implies k=2$ nên $E_b = \\frac{E_s}{2} = \\frac{1}{4}A^2 T$.</p>'
    },
    {
      id: 'es-ot-10a',
      chapter: 4,
      sectionId: '4.3',
      typeId: 4,
      source: 'Ôn tập tự luận',
      title: 'Bài 10a (Ôn tập): Gram–Schmidt cho 3 xung chữ nhật $x_1[0,2], x_2[2,3], x_3[0,3]$',
      prompt: 'Cho 3 tín hiệu: $x_1(t)=1$ trên $[0,2]$; $x_2(t)=1$ trên $[2,3]$; $x_3(t)=1$ trên $[0,3]$ ($0$ ở ngoài).<br>1) Dùng Gram–Schmidt tìm cơ sở trực chuẩn.<br>2) Biểu diễn $x_1, x_2, x_3$ dạng vector.<br>3) Vẽ sơ đồ chòm sao.',
      hint: 'Để ý $x_3(t) = x_1(t) + x_2(t)$ (phụ thuộc tuyến tính!).',
      diagram: { type: 'constellation', points: [{ x: 1.414, y: 0, lbl: 'x1(√2,0)' }, { x: 0, y: 1, lbl: 'x2(0,1)' }, { x: 1.414, y: 1, lbl: 'x3(√2,1)' }] },
      solutionHtml:
        '<p><strong>1)</strong> $E(x_1)=2 \\implies b_1(t)=\\frac{x_1(t)}{\\sqrt{2}}$. Vì $\\langle x_2, b_1\\rangle=0$ nên $b_2(t)=\\frac{x_2(t)}{\\sqrt{1}}=x_2(t)$. Với $x_3$: $x_{31}=\\sqrt{2},\\ x_{32}=1 \\implies g_3(t)=x_3-x_1-x_2=0$. Vậy $\\mathcal{B}=\\{b_1(t), b_2(t)\\}$ ($d=2$).</p>' +
        '<p><strong>2)</strong> $\\mathbf{x}_1=(\\sqrt{2}, 0),\\; \\mathbf{x}_2=(0, 1),\\; \\mathbf{x}_3=(\\sqrt{2}, 1)$.</p>'
    },
    {
      id: 'es-ot-10b',
      chapter: 4,
      sectionId: '4.3',
      typeId: 4,
      source: 'Ôn tập tự luận',
      title: 'Bài 10b (Ôn tập): Chứng minh trực giao & Chuẩn hóa 3 xung bậc thang trên $[0,4]$',
      prompt: 'Trên $[0,4]$: $s_1(t)=\\frac{1}{3}$; $s_2(t)=\\frac{1}{5}$ trên $[0,2)$ và $-\\frac{1}{5}$ trên $[2,4]$; $s_3(t)=\\frac{1}{4}$ trên $[0,1)\\cup[2,3)$ và $-\\frac{1}{4}$ trên $[1,2)\\cup[3,4]$.<br>a) Tính năng lượng mỗi tín hiệu. b) Chứng minh đôi một trực giao. c) Tìm cơ sở trực chuẩn.',
      hint: 'Lấy tích phân từng đoạn rộng $1$ trên $[0,4]$.',
      solutionHtml:
        '<p><strong>a)</strong> $E(s_1) = 4\\cdot \\frac{1}{9} = \\frac{4}{9}$; $E(s_2) = 4\\cdot \\frac{1}{25} = \\frac{4}{25}$; $E(s_3) = 4\\cdot \\frac{1}{16} = \\frac{1}{4}$.</p>' +
        '<p><strong>b)</strong> $\\langle s_1, s_2\\rangle = \\frac{2}{15}-\\frac{2}{15}=0$; $\\langle s_1, s_3\\rangle = \\frac{1}{12}(1-1+1-1)=0$; $\\langle s_2, s_3\\rangle = \\frac{1}{20}(1-1-1+1)=0 \\implies$ đôi một trực giao.</p>' +
        '<p><strong>c)</strong> $b_1(t)=\\frac{3}{2}s_1(t),\\; b_2(t)=\\frac{5}{2}s_2(t),\\; b_3(t)=2s_3(t)$.</p>'
    },
    {
      id: 'es-ot-13-1',
      chapter: 6,
      sectionId: '6.2',
      typeId: 5,
      source: 'Ôn tập tự luận',
      title: 'Bài 13.1 (Ôn tập): Bộ lọc phối hợp & Nyquist cho xung chữ nhật rộng $T$',
      prompt: 'Cho $\\rho(t) = A$ trên $[0,T]$ và $0$ ngoài đoạn đó.<br>a) Xác định bộ lọc phối hợp $h(t)$.<br>b) Tính đầu ra $y(t) = \\rho(t)*h(t)$.<br>c) Kiểm tra tiêu chuẩn Nyquist không ISI miền thời gian.',
      hint: 'Tích chập 2 xung chữ nhật $[0,T]$ cho tam giác cân trên $[0,2T]$ đỉnh $A^2 T$ tại $t=T$.',
      solutionHtml:
        '<p><strong>a)</strong> $h(t) = \\rho(T-t) = A$ trên $[0,T]$ (bằng $0$ khác).</p>' +
        '<p><strong>b)</strong> $y(t) = \\begin{cases} A^2 t, & 0<t\\le T \\\\ A^2(2T-t), & T\\le t<2T \\\\ 0, & \\text{khác} \\end{cases}$. Đỉnh đạt $y(T)=A^2 T$ (lưu ý ảnh vẽ trong file PDF ghi nhầm nhãn đỉnh là $A$).</p>' +
        '<p><strong>c)</strong> Lấy mẫu tại $t_0 = T$: $y(T) = A^2 T \\neq 0$ và $y(T + nT) = 0\\;\\forall n\\neq 0 \\implies$ <strong>thỏa mãn</strong> tiêu chuẩn Nyquist không ISI.</p>'
    },
    {
      id: 'es-ot-13-2',
      chapter: 9,
      sectionId: '9.2',
      typeId: 5,
      source: 'Ôn tập tự luận',
      title: 'Bài 13.2 (Ôn tập): Kiểm tra ISI cho xung chữ nhật rộng $2T$',
      prompt: 'Cho $\\rho(t) = A$ trên $[0,2T]$ và $0$ khác; bộ lọc $h(t) = \\rho(t-T)$ ($=A$ trên $[T, 3T]$).<br>a) Tính $y(t) = \\rho(t)*h(t)$.<br>b) Kết luận hệ thống có thỏa mãn định lý Nyquist không?',
      hint: 'Tính độ rộng tam giác đầu ra và kiểm tra tại $t_0 \\pm T$.',
      solutionHtml:
        '<p><strong>a)</strong> $y(t) = \\begin{cases} A^2(t-T), & T<t\\le 3T \\\\ A^2(5T-t), & 3T\\le t<5T \\\\ 0, & \\text{khác} \\end{cases}$, đỉnh $y(3T) = 2A^2 T$.</p>' +
        '<p><strong>b)</strong> Tại $t_0 = 3T$: $y(3T\\pm T) = A^2 T \\neq 0 \\implies$ <strong>KHÔNG thỏa mãn</strong> tiêu chuẩn Nyquist (xảy ra ISI với các ký hiệu kề nhau).</p>'
    },
    {
      id: 'es-ot-14',
      chapter: 6,
      sectionId: '6.2',
      typeId: 5,
      source: 'Ôn tập tự luận',
      title: 'Bài 14 (Ôn tập): Bộ lọc phối hợp cho xung Manchester (Sửa lỗi PDF $A^2T/2$)',
      prompt: 'Cho xung $s(t) = \\begin{cases} +A, & 0 \\le t < T/2 \\\\ -A, & T/2 \\le t \\le T \\\\ 0, & \\text{khác} \\end{cases}$.<br>a) Tìm đáp ứng xung bộ lọc phối hợp $h(t)$. b) Tìm $y(t)=s(t)*h(t)$. c) Tìm thời điểm và giá trị tương quan cực đại. d) Tính năng lượng của $y(t)$.',
      hint: 'Xung Manchester có 2 nửa trái dấu nên $h(t)=s(T-t)$ cũng đổi dấu; tích chập có 4 đoạn tuyến tính trên $[0, 2T]$.',
      solutionHtml:
        '<p><strong>a)</strong> $h(t) = s(T-t) = \\begin{cases} -A, & 0 \\le t < T/2 \\\\ +A, & T/2 \\le t \\le T \\\\ 0, & \\text{khác} \\end{cases}$.</p>' +
        '<p><strong>b)</strong> $y(t) = \\begin{cases} -A^2 t, & 0<t<T/2 \\\\ A^2(3t-2T), & T/2\\le t<T \\\\ A^2(4T-3t), & T\\le t<3T/2 \\\\ A^2(t-2T), & 3T/2\\le t<2T \\\\ 0, & \\text{khác} \\end{cases}$.</p>' +
        '<p><strong>c)</strong> Cực đại tại $t=T$ với $\\max y(t) = y(T) = A^2 T$. <br><span class="badge badge-danger">Đính chính file PDF</span> Tài liệu Ôn tập tự luận trang 23 ghi nhầm $y(T)=A^2T/2$ trong chữ viết (mặc dù đồ thị cùng trang vẫn vẽ đỉnh đúng là $TA^2$).</p>' +
        '<p><strong>d)</strong> Năng lượng của $y(t)$: $$E_y = A^4\\left[\\int_0^{T/2}t^2 dt + \\int_{T/2}^T(3t-2T)^2 dt + \\int_T^{3T/2}(4T-3t)^2 dt + \\int_{3T/2}^{2T}(t-2T)^2 dt\\right] = \\frac{A^4 T^3}{3}$$</p>'
    },
    {
      id: 'es-ot-15',
      chapter: 6,
      sectionId: '6.3',
      typeId: 5,
      source: 'Ôn tập tự luận',
      title: 'Bài 15 (Ôn tập): Toàn bộ chuỗi thu – phát 2-PAM với Bộ lọc phối hợp',
      prompt: 'Cho $\\mathcal{M}=\\{s_1(t)=P_T(t),\\; s_2(t)=-P_T(t)\\}$.<br>a) Vẽ sóng truyền cho $\\underline{u}_T=101010\\dots$. b) Xác định bộ lọc phối hợp $h(t)$. c) Tìm đầu ra $y(t)=s(t)*h(t)$. d) Kiểm chứng giá trị lấy mẫu tại $t=(i+1)T$.',
      hint: 'Mỗi ký hiệu góp một xung tam giác đỉnh $\\pm\\sqrt{T}$ rộng $2T$, chồng tuyến tính lên nhau.',
      solutionHtml:
        '<p><strong>a)</strong> $m=2\\implies k=1$. Gán $1\\leftrightarrow +P_T(t),\\ 0\\leftrightarrow -P_T(t)$: sóng phát luân phiên $+1, -1, +1, -1, +1, -1$ trên $[0,6T]$.</p>' +
        '<p><strong>b)</strong> $b_1(t)=\\frac{P_T(t)}{\\sqrt{T}}$, $h(t)=b_1(T-t)=\\frac{P_T(t)}{\\sqrt{T}}$.</p>' +
        '<p><strong>c)</strong> $y(t)$ là đường gấp khúc tuyến tính trên $[0,7T]$ đi qua các đỉnh $(0,0), (T,+\\sqrt{T}), (2T,-\\sqrt{T}), (3T,+\\sqrt{T}), (4T,-\\sqrt{T}), (5T,+\\sqrt{T}), (6T,-\\sqrt{T}), (7T,0)$.</p>' +
        '<p><strong>d)</strong> Lấy mẫu tại $t=(i+1)T$ thu được $\\rho_1[0..5]=(+\\sqrt{T}, -\\sqrt{T}, +\\sqrt{T}, -\\sqrt{T}, +\\sqrt{T}, -\\sqrt{T}) \\implies \\hat{\\underline{u}}=(1,0,1,0,1,0) \\equiv \\underline{u}_T$.</p>'
    },
    {
      id: 'es-ot-16',
      chapter: 8,
      sectionId: '8.3',
      typeId: 7,
      source: 'Ôn tập tự luận',
      title: 'Bài 16 (Ôn tập): Gán nhãn Gray & SER/BER tiệm cận của QPSK ($45^\\circ,135^\\circ,225^\\circ,315^\\circ$)',
      prompt: 'Cho QPSK trên đường tròn bán kính $R$: $s_0, s_1, s_2, s_3$ tại góc $45^\\circ, 135^\\circ, 225^\\circ, 315^\\circ$.<br>a) Thực hiện gán nhãn Gray.<br>b) Tính SER, BER tiệm cận khi $E_b/N_0\\to\\infty$.<br>c) Nếu đổi nhãn giữa $s_2$ và $s_3$ thì SER và BER thay đổi thế nào?',
      hint: '$d_{\\min} = R\\sqrt{2}$, $A_{\\min} = 2$. Khi đổi chỗ $s_2$ và $s_3$, hai điểm kề nhau sẽ có $d_H=2$.',
      diagram: { type: 'constellation', points: [{ x: 0.707, y: 0.707, lbl: 's0(00)' }, { x: -0.707, y: 0.707, lbl: 's1(01)' }, { x: -0.707, y: -0.707, lbl: 's2(11)' }, { x: 0.707, y: -0.707, lbl: 's3(10)' }] },
      solutionHtml:
        '<p><strong>a)</strong> Gán nhãn Gray: $s_0\\leftrightarrow 00,\\; s_1\\leftrightarrow 01,\\; s_2\\leftrightarrow 11,\\; s_3\\leftrightarrow 10$.</p>' +
        '<p><strong>b)</strong> $d_{\\min} = R\\sqrt{2}$, $A_{\\min} = 2$, $w_{\\min} = 1+1 = 2$, $k=2$: $$P_s(e) \\approx \\frac{1}{2}A_{\\min}\\mathrm{erfc}\\!\\left(\\frac{d_{\\min}}{2\\sqrt{N_0}}\\right) = \\mathrm{erfc}\\!\\left(\\frac{R}{\\sqrt{2N_0}}\\right), \\qquad P_b(e) \\approx \\frac{1}{2}\\mathrm{erfc}\\!\\left(\\frac{R}{\\sqrt{2N_0}}\\right)$$</p>' +
        '<p><strong>c)</strong> Đổi nhãn $s_2 \\leftrightarrow 10,\\ s_3 \\leftrightarrow 11$: vị trí hình học không đổi nên <strong>SER không đổi</strong>; nhưng mỗi điểm có 1 hàng xóm $d_H=1$ và 1 hàng xóm $d_H=2 \\implies w_{\\min}=3 \\implies P_b(e) \\approx \\frac{3}{4}\\mathrm{erfc}\\!\\left(\\frac{R}{\\sqrt{2N_0}}\\right)$ (<strong>BER tăng 1.5 lần</strong>).</p>'
    },
    {
      id: 'es-ot-17',
      chapter: 8,
      sectionId: '8.3',
      typeId: 7,
      source: 'Ôn tập tự luận',
      title: 'Bài 17 (Ôn tập): 8-PSK Gray & Đính chính lỗi $w_{\\min}$ khi đổi 2 nhãn',
      prompt: 'Cho 8-PSK trên đường tròn bán kính $R$: $s_0,\\dots,s_7$ tại $0^\\circ, 45^\\circ, \\dots, 315^\\circ$.<br>a) Gán nhãn Gray. b) Tính SER, BER tiệm cận. c) Đổi chỗ nhãn $s_6$ và $s_7$ thì SER, BER đổi ra sao?',
      hint: '$d_{\\min} = 2R\\sin(\\pi/8) = R\\sqrt{2-\\sqrt{2}}$, $A_{\\min}=2$. Tính trung bình trọng số $w_{\\min}$ trên cả 8 điểm!',
      solutionHtml:
        '<p><strong>a)</strong> $s_0\\leftrightarrow 000,\\ s_1\\leftrightarrow 001,\\ s_2\\leftrightarrow 011,\\ s_3\\leftrightarrow 010,\\ s_4\\leftrightarrow 110,\\ s_5\\leftrightarrow 111,\\ s_6\\leftrightarrow 101,\\ s_7\\leftrightarrow 100$.</p>' +
        '<p><strong>b)</strong> $d_{\\min} = R\\sqrt{2-\\sqrt{2}},\\ A_{\\min}=w_{\\min}=2,\\ k=3$: $$P_s(e)\\approx \\mathrm{erfc}\\!\\left(\\frac{R}{2}\\sqrt{\\frac{2-\\sqrt{2}}{N_0}}\\right), \\qquad P_b(e)\\approx \\frac{1}{3}\\mathrm{erfc}\\!\\left(\\frac{R}{2}\\sqrt{\\frac{2-\\sqrt{2}}{N_0}}\\right)$$</p>' +
        '<p><strong>c)</strong> Đổi chỗ $s_6 \\leftrightarrow 100,\\ s_7 \\leftrightarrow 101$: <strong>SER không đổi</strong>; các cặp kề bị phá hỏng gồm $(s_0,s_7)$ và $(s_5,s_6)$ đều có $d_H=2$, các cặp kề còn lại vẫn có $d_H=1$.<br><span class="badge badge-danger">Đính chính PDF p.28</span> File PDF chỉ tính $w_0=3$ tại $s_0$ nên ra $\\frac{1}{2}\\mathrm{erfc}(\\dots)$. Đúng ra trung bình trên cả 8 điểm là $\\overline{w}_{\\min} = \\frac{4\\cdot 2 + 4\\cdot 3}{8} = 2.5 \\implies P_b(e) \\approx \\frac{2.5}{2\\cdot 3}\\mathrm{erfc}(\\dots) = \\frac{5}{12}\\mathrm{erfc}\\!\\left(\\frac{R}{2}\\sqrt{\\frac{2-\\sqrt{2}}{N_0}}\\right)$ (BER tăng từ $1/3$ lên $5/12$).</p>'
    },
    {
      id: 'es-ot-18',
      chapter: 7,
      sectionId: '7.3',
      typeId: 6,
      source: 'Ôn tập tự luận',
      title: 'Bài 18 (Ôn tập): Xác suất lỗi chính xác vs tiệm cận của 2-PAM ($n\\sim\\mathcal{N}(0,N_0)$)',
      prompt: 'Cho $\\underline{u}_T=(1001110010)$ và $\\mathcal{M}=\\{s_1(t)=-5P_T(t),\\; s_2(t)=5P_T(t)\\}$.<br>a) Gán nhãn & vẽ sóng.<br>b) Tính $P_e$ chính xác với $r=s+n,\\; n\\sim\\mathcal{N}(0, N_0)$.<br>c) Tính $\\widetilde{P_e}$ tiệm cận và đối chiếu với câu b.',
      hint: 'Chú ý phương sai nhiễu đề bài cho là $\\sigma^2 = N_0$ (không phải $N_0/2$)!',
      solutionHtml:
        '<p><strong>a)</strong> $v_1=(0)\\leftrightarrow s_1,\\ v_2=(1)\\leftrightarrow s_2$. Sóng phát các mức $+5,-5,-5,+5,+5,+5,-5,-5,+5,-5$.</p>' +
        '<p><strong>b)</strong> Vector: $s_1=(-5\\sqrt{T}),\\ s_2=(+5\\sqrt{T})$. Miền Voronoi: $V(s_1)=\\{t<0\\},\\ V(s_2)=\\{t>0\\}$. Với $\\sigma^2 = N_0 \\implies \\sqrt{2}\\sigma = \\sqrt{2N_0}$: $$P_s(e)=P_b(e)=\\Pr(n_1 > 5\\sqrt{T}) = \\frac{1}{2}\\mathrm{erfc}\\!\\left(\\frac{5\\sqrt{T}}{\\sqrt{2N_0}}\\right)$$</p>' +
        '<p><strong>c)</strong> Công thức tiệm cận với $\\sigma^2=N_0$: $d_{\\min}=10\\sqrt{T},\\ A_{\\min}=w_{\\min}=1 \\implies \\widetilde{P_s}=\\widetilde{P_b}=\\frac{1}{2}\\mathrm{erfc}\\!\\left(\\frac{d_{\\min}}{2\\sqrt{2}\\sigma}\\right)=\\frac{1}{2}\\mathrm{erfc}\\!\\left(5\\sqrt{\\frac{T}{2N_0}}\\right)$, trùng khớp hoàn toàn với kết quả chính xác.</p>'
    },
    {
      id: 'es-ot-19',
      chapter: 7,
      sectionId: '7.2',
      typeId: 6,
      source: 'Ôn tập tự luận',
      title: 'Bài 19 (Ôn tập): SER chính xác & BER tiệm cận của 4-PAM ($n\\sim\\mathcal{N}(0,2N_0)$)',
      prompt: 'Cho 4-PAM $\\overline{\\mathcal{M}}=\\{\\mathbf{s}_1=(-3\\alpha),\\; \\mathbf{s}_2=(-\\alpha),\\; \\mathbf{s}_3=(+\\alpha),\\; \\mathbf{s}_4=(+3\\alpha)\\}$.<br>a) Tính $P_s(e)$ với $r=s+n,\\; n\\sim\\mathcal{N}(0, 2N_0)$.<br>b) Gán nhãn Gray và tính $P_s(e), P_b(e)$ tiệm cận.<br>c) Biểu diễn $P_b(e)$ theo $E_b$.',
      hint: 'Hai điểm ngoài biên chỉ sai về 1 phía; hai điểm giữa sai cả 2 phía. Chú ý $\\sigma^2 = 2N_0 \\implies \\sqrt{2}\\sigma = 2\\sqrt{N_0}$.',
      solutionHtml:
        '<p><strong>a)</strong> Biên Voronoi: $-2\\alpha, 0, +2\\alpha$. Với $\\sigma^2=2N_0$, $\\Pr(n > \\alpha)=\\frac{1}{2}\\mathrm{erfc}\\!\\left(\\frac{\\alpha}{2\\sqrt{N_0}}\\right)$: $$P_s(e) = \\frac{1}{4}\\big[\\Pr(n>\\alpha) + 2\\Pr(n>\\alpha) + 2\\Pr(n>\\alpha) + \\Pr(n>\\alpha)\\big] = \\frac{3}{4}\\mathrm{erfc}\\!\\left(\\frac{\\alpha}{2\\sqrt{N_0}}\\right)$$</p>' +
        '<p><strong>b)</strong> Gray: $00, 01, 11, 10$. $d_{\\min}=2\\alpha$, $A_{\\min}=w_{\\min}=\\frac{1+2+2+1}{4}=\\frac{3}{2}$, $k=2$: $$\\widetilde{P_s}=\\frac{3}{4}\\mathrm{erfc}\\!\\left(\\frac{\\alpha}{2\\sqrt{N_0}}\\right), \\qquad \\widetilde{P_b}\\approx \\frac{3}{8}\\mathrm{erfc}\\!\\left(\\frac{\\alpha}{2\\sqrt{N_0}}\\right)$$</p>' +
        '<p><strong>c)</strong> $E_s=\\frac{9\\alpha^2+\\alpha^2+\\alpha^2+9\\alpha^2}{4}=5\\alpha^2 \\implies E_b=\\frac{5}{2}\\alpha^2 \\implies \\alpha = \\sqrt{\\frac{2E_b}{5}} \\implies P_b(e)\\approx \\frac{3}{8}\\mathrm{erfc}\\!\\left(\\sqrt{\\frac{E_b}{10N_0}}\\right)$.</p>'
    },
    {
      id: 'es-ot-20',
      chapter: 9,
      sectionId: '9.4',
      typeId: 5,
      source: 'Ôn tập tự luận',
      title: 'Bài 20 (Ôn tập): Phân tích hệ số roll-off $\\alpha$ và tiêu chuẩn Nyquist bộ lọc Raised Cosine',
      prompt: 'So sánh LPF lý tưởng $x(t)=\\frac{\\sin(\\pi t/T)}{\\pi t/T}$ và Raised Cosine $\\hat{x}(t)=\\frac{\\sin(\\pi t/T)}{\\pi t/T}\\frac{\\cos(\\alpha\\pi t/T)}{1-(2\\alpha t/T)^2}$.<br>a) $\\alpha\\to 0$ hay $\\alpha\\to 1$ tiệm cận LPF lý tưởng tốt hơn?<br>b) Kiểm tra điều kiện Nyquist không ISI cho $\\hat{x}(t)$.',
      hint: 'Tính $\\hat{x}(0)$ và $\\hat{x}(nT)$ ($n\\neq 0$).',
      solutionHtml:
        '<p><strong>a)</strong> Khi $\\alpha \\to 0$, $\\hat{x}(t) \\to \\frac{\\sin(\\pi t/T)}{\\pi t/T} \\cdot 1 = x(t)$ trên toàn bộ trục thời gian $\\implies \\alpha\\to 0$ tốt hơn về băng thông.</p>' +
        '<p><strong>b)</strong> Tại $t\\to 0$: $\\hat{x}(0)=1\\cdot 1 = 1$. Tại $t=nT$ ($n\\in\\mathbb{Z}\\setminus\\{0\\}$): $\\frac{\\sin(\\pi n)}{\\pi n}=0$ trong khi thừa số thứ hai luôn hữu hạn (kể cả tại $2\\alpha n = \\pm 1$ thì giới hạn bằng $\\pi/4$). Vậy $\\hat{x}(nT)=\\delta[n] \\implies$ thỏa mãn tiêu chuẩn Nyquist.</p>'
    },
    {
      id: 'es-ot-21',
      chapter: 11,
      sectionId: '11.1',
      typeId: 6,
      source: 'Ôn tập tự luận',
      title: 'Bài 21 (Ôn tập): Hiệu năng 2-PSK với $n\\sim\\mathcal{N}(0, 3N_0)$',
      prompt: 'Cho 2-PSK $\\mathcal{M}=\\{s_1(t)=5P_T(t)\\cos(2\\pi f_0 t),\\; s_2(t)=5P_T(t)\\cos(2\\pi f_0 t - \\pi)\\}$.<br>a) Tính năng lượng mỗi ký hiệu trong $T=1/f_0$.<br>b) Vẽ sóng cho $u_T=101010\\dots$ với $f_0=R_b$.<br>c) Tính $P_s(e), P_b(e)$ khi $n\\sim\\mathcal{N}(0, 3N_0)$.',
      hint: 'Với $\\sigma^2 = 3N_0$, ta có $\\sqrt{2}\\sigma = \\sqrt{6N_0}$.',
      solutionHtml:
        '<p><strong>a)</strong> $E(s_1) = E(s_2) = \\int_0^T 25\\cos^2(2\\pi f_0 t)\\,dt = \\frac{25T}{2}$.</p>' +
        '<p><strong>b)</strong> $k=1, T=T_b=1/f_0$. Gán $1\\leftrightarrow s_1, 0\\leftrightarrow s_2$: mỗi bit là 1 chu kỳ sóng $+5\\cos$ hoặc $-5\\cos$.</p>' +
        '<p><strong>c)</strong> Cơ sở $b_1(t)=\\sqrt{\\frac{2}{T}}P_T(t)\\cos(2\\pi f_0 t)$, vector $s_{1,2} = \\pm 5\\sqrt{\\frac{T}{2}}$. Với $\\sigma^2=3N_0$: $$P_s(e)=P_b(e)=\\Pr\\!\\left(n_1 > 5\\sqrt{\\frac{T}{2}}\\right) = \\frac{1}{2}\\mathrm{erfc}\\!\\left(\\frac{5\\sqrt{T/2}}{\\sqrt{6N_0}}\\right) = \\frac{1}{2}\\mathrm{erfc}\\!\\left(\\frac{5}{2}\\sqrt{\\frac{T}{3N_0}}\\right)$$</p>'
    },
    {
      id: 'es-ot-22',
      chapter: 11,
      sectionId: '11.3',
      typeId: 6,
      source: 'Ôn tập tự luận',
      title: 'Bài 22 (Ôn tập): Tính chính xác $E_s, E_b$, Gray và $P_s(e)$ của chòm sao chữ nhật $(\\pm\\alpha, \\pm\\beta)$',
      prompt: 'Cho $\\overline{\\mathcal{M}} = \\{s_1=(\\alpha,\\beta),\\; s_2=(-\\alpha,\\beta),\\; s_3=(-\\alpha,-\\beta),\\; s_4=(\\alpha,-\\beta)\\} \\subseteq \\mathbb{R}^2$.<br>a) Tính $E_s, E_b$. b) Gán nhãn Gray. c) Tính chính xác $P_s(e)$ biết $n_{\\mathrm{Re}}, n_{\\mathrm{Im}} \\stackrel{\\text{i.i.d.}}{\\sim} \\mathcal{N}(0, N_0/2)$.',
      hint: 'Hai trục độc lập thống kê: $P(\\text{đúng}) = P(n_{\\mathrm{Re}} > -\\alpha)\\cdot P(n_{\\mathrm{Im}} > -\\beta)$.',
      solutionHtml:
        '<p><strong>a)</strong> Cả 4 điểm có năng lượng $\\alpha^2+\\beta^2 \\implies E_s = \\alpha^2+\\beta^2$; $k=2\\implies E_b = \\frac{\\alpha^2+\\beta^2}{2}$.</p>' +
        '<p><strong>b)</strong> Gray: $s_1\\leftrightarrow 00,\\; s_2\\leftrightarrow 01,\\; s_3\\leftrightarrow 11,\\; s_4\\leftrightarrow 10$.</p>' +
        '<p><strong>c)</strong> Miền Voronoi là 4 góc phần tư. Xác suất giải mã đúng đồng thời cả 2 trục là $\\left[1 - \\frac{1}{2}\\mathrm{erfc}\\!\\left(\\frac{\\alpha}{\\sqrt{N_0}}\\right)\\right]\\left[1 - \\frac{1}{2}\\mathrm{erfc}\\!\\left(\\frac{\\beta}{\\sqrt{N_0}}\\right)\\right]$. Do đó: $$P_s(e) = 1 - \\left[1 - \\frac{1}{2}\\mathrm{erfc}\\!\\left(\\frac{\\alpha}{\\sqrt{N_0}}\\right)\\right]\\left[1 - \\frac{1}{2}\\mathrm{erfc}\\!\\left(\\frac{\\beta}{\\sqrt{N_0}}\\right)\\right]$$</p>'
    },

    // --- ĐỀ ÔN TẬP (3p) ---
    {
      id: 'es-ontap-1',
      chapter: 4,
      sectionId: '4.3',
      typeId: 4,
      source: 'Ôn tập',
      title: 'Tự luận Đề Ôn tập: Chòm sao 2 chiều trực giao sin / cos',
      prompt: 'Cho chòm sao điều chế $\\mathcal{M} = \\{s_1(t) = A P_T(t)\\sin(2\\pi f_0 t),\\; s_2(t) = -A P_T(t)\\cos(2\\pi f_0 t)\\}$.<br>a) Xây dựng cơ sở trực chuẩn cho $\\mathcal{M}$. b) Biểu diễn dạng vector. c) Vẽ trên không gian Euclid. d) Định nghĩa không gian tín hiệu $S$. e) Tính $E_s$ và $E_b$.',
      hint: '$s_1$ và $s_2$ trực giao nhau ($2f_0 T\\in\\mathbb{Z}^+$), nên chỉ cần chuẩn hóa từng tín hiệu.',
      solutionHtml:
        '<p><strong>a)</strong> $b_1(t) = \\sqrt{\\frac{2}{T}}P_T(t)\\sin(2\\pi f_0 t)$, $b_2(t) = -\\sqrt{\\frac{2}{T}}P_T(t)\\cos(2\\pi f_0 t)$.</p>' +
        '<p><strong>b)</strong> $\\mathbf{s}_1 = (A\\sqrt{T/2},\\ 0),\\; \\mathbf{s}_2 = (0,\\ A\\sqrt{T/2})$.</p>' +
        '<p><strong>c)</strong> Hai điểm nằm trên hai trục dương $\\phi_1$ và $\\phi_2$ cách gốc $A\\sqrt{T/2}$.</p>' +
        '<p><strong>d)</strong> $S = \\{\\alpha_1 b_1(t) + \\alpha_2 b_2(t) \\mid \\alpha_1, \\alpha_2 \\in \\mathbb{R}\\}$.</p>' +
        '<p><strong>e)</strong> $E_s = \\frac{A^2 T}{2}$; $m=2\\implies k=1 \\implies E_b = \\frac{A^2 T}{2}$.</p>'
    },

    // --- ĐỀ THI CÁC KÌ (GIỮA KÌ + CUỐI KÌ) ---
    {
      id: 'es-ex-gk231-d1',
      chapter: 8,
      sectionId: '8.4',
      typeId: 8,
      source: 'GK 2023.1 (GK1-Đề 1)',
      title: 'Đề GK1 2023.1 (Đề 1): Vector không gian tín hiệu & PSD của 4-PAM',
      prompt: 'Cho chùm tín hiệu $\\mathcal{M} = \\{s_1(t) = +3P_T(t),\\; s_2(t) = +P_T(t),\\; s_3(t) = -P_T(t),\\; s_4(t) = -3P_T(t)\\}$.<br>a) Xác định dạng không gian tín hiệu dưới dạng vector.<br>b) Tính trung bình và phương sai của các hệ số $a[n]$ của các tín hiệu truyền.<br>c) Tính mật độ phổ công suất $G(f)$ của không gian tín hiệu.<br>d) Vẽ mật độ phổ công suất $G(f)$.',
      hint: 'Dùng Định lý 8.1 với $a[n]\\in\\{\\pm 3, \\pm 1\\}$ đồng xác suất $\\frac{1}{4}$ và $P_T(f)=T\\,\\mathrm{sinc}(fT)e^{-j\\pi f T}$.',
      solutionHtml:
        '<p><strong>a)</strong> Cơ sở trực chuẩn 1 chiều $b_1(t) = \\frac{1}{\\sqrt{T}}P_T(t)$. Các vector: $\\mathbf{s}_1=+3\\sqrt{T},\\ \\mathbf{s}_2=+\\sqrt{T},\\ \\mathbf{s}_3=-\\sqrt{T},\\ \\mathbf{s}_4=-3\\sqrt{T}$.</p>' +
        '<p><strong>b)</strong> Với $a[n] \\in \\{+3,+1,-1,-3\\}$ đồng xác suất $1/4$ và độc lập: $$\\mu_a = \\mathbb{E}[a[n]] = \\frac{3+1-1-3}{4} = 0, \\qquad \\sigma_a^2 = \\mathbb{E}[a^2[n]] = \\frac{9+1+1+9}{4} = 5$$</p>' +
        '<p><strong>c)</strong> Vì $\\mu_a = 0$ nên không có vạch phổ rời rạc. Với $|P_T(f)|^2 = T^2\\,\\mathrm{sinc}^2(fT)$: $$G(f) = \\frac{\\sigma_a^2}{T}|P_T(f)|^2 = 5T\\,\\mathrm{sinc}^2(fT)$$</p>' +
        '<p><strong>d)</strong> Đồ thị $G(f)$ đối xứng chẵn quanh $f=0$, đạt cực đại $5T$ tại $f=0$, cắt trục hoành tại các điểm $f = \\pm \\frac{k}{T}\\ (k=1,2,\\dots)$ với các búp phụ tắt dần nhanh.</p>'
    },
    {
      id: 'es-ex-gk231-d2',
      chapter: 6,
      sectionId: '6.3',
      typeId: 5,
      source: 'GK 2023.1 (GK1-Đề 2)',
      title: 'Đề GK1 2023.1 (Đề 2): Bộ lọc phối hợp cho chòm sao bất đối xứng ($+2P_T, -P_T$)',
      prompt: 'Cho chùm tín hiệu $\\mathcal{M} = \\{s_1(t) = +2P_T(t),\\; s_2(t) = -P_T(t)\\}$.<br>a) Vẽ dạng sóng truyền cho chuỗi $\\underline{u}_T = 10101001\\dots$<br>b) Xác định bộ lọc phối hợp (MF).<br>c) Xác định và vẽ đầu ra của bộ lọc phối hợp (trong trường hợp không tạp âm).<br>d) Kiểm chứng giá trị mẫu đầu ra của bộ lọc phối hợp (tại $t = (n+1)T$) với các ký tự đã truyền.',
      hint: 'Mức $a[n]\\in\\{+2, -1\\}$, ngưỡng quyết định tối ưu ở trung điểm $\\frac{2+(-1)}{2}\\sqrt{T} = 0.5\\sqrt{T}$.',
      solutionHtml:
        '<p><strong>a)</strong> Quy ước $1\\mapsto +2P_T(t),\\ 0\\mapsto -P_T(t)$: trên 8 chu kỳ $[0,8T]$ sóng nhận lần lượt các mức $+2, -1, +2, -1, +2, -1, -1, +2$.</p>' +
        '<p><strong>b)</strong> Cơ sở trực chuẩn $b_1(t)=\\frac{1}{\\sqrt{T}}P_T(t) \\implies$ bộ lọc phối hợp $h(t) = b_1(T-t) = \\frac{1}{\\sqrt{T}}P_T(t)$.</p>' +
        '<p><strong>c)</strong> Đầu ra $y(t) = \\sum_{n=0}^7 a[n]g(t-nT)$ với $g(t) = \\frac{1}{T}(P_T*P_T)(t)$ (xung tam giác cao $1$ tại $t=T$). Đồ thị $y(t)$ là đường gấp khúc tuyến tính nối các đỉnh tại $t=0,T,\\dots,9T$ có giá trị: $0,\\ +2\\sqrt{T},\\ -\\sqrt{T},\\ +2\\sqrt{T},\\ -\\sqrt{T},\\ +2\\sqrt{T},\\ -\\sqrt{T},\\ -\\sqrt{T},\\ +2\\sqrt{T},\\ 0$.</p>' +
        '<p><strong>d)</strong> Tại $t=(n+1)T$: $y((n+1)T) = a[n]\\sqrt{T} \\in \\{+2\\sqrt{T}, -\\sqrt{T}\\}$ (không ISI). So với ngưỡng trung điểm $\\gamma = \\frac{+2\\sqrt{T}-\\sqrt{T}}{2} = \\frac{\\sqrt{T}}{2}$: vượt $\\gamma$ khôi phục bit $1$, nhỏ hơn $\\gamma$ khôi phục bit $0 \\implies 10101001$.</p>'
    },
    {
      id: 'es-ex-gk231-gk2',
      chapter: 9,
      sectionId: '9.3',
      typeId: 5,
      source: 'GK 2023.1 (GK2-Đề 01)',
      title: 'Đề GK2 2023.1 (Đề 01 & Đề 02): Chứng minh điều kiện $f_{\\max} \\ge \\frac{1}{2T}$ tránh ISI',
      prompt: 'Giải thích tại sao thành phần tần số lớn nhất $f_{\\max}$ của phổ tín hiệu $X(f)$ cần phải tối thiểu bằng $1/(2T)$ để có thể loại bỏ hiện tượng nhiễu ISI.<br><em>Chú thích:</em> $X(f)$ là biến đổi Fourier của $x(t) = p(t)*q(t)$, với $p(t)$ là vector trực chuẩn trong miền thời gian $[0, T]$ và $q(t)=p(T-t)$ là đáp ứng xung của bộ lọc phối hợp.',
      hint: 'Dùng điều kiện Nyquist miền tần số $\\sum_{k=-\\infty}^\\infty X(f-k/T) = T$ và chứng minh phản chứng khi $f_{\\max} < \\frac{1}{2T}$.',
      solutionHtml:
        '<p><strong>Bước 1 (Tiêu chuẩn Nyquist):</strong> Để không có ISI tại thời điểm lấy mẫu $kT$ (sau khi dịch gốc về đỉnh lấy mẫu), cần $x(kT) = \\delta[k]$ ($1$ tại $k=0$, $0$ tại $k\\neq 0$). Biến đổi Fourier bằng công thức tổng Poisson cho điều kiện tương đương trong miền tần số: $$\\sum_{k=-\\infty}^{\\infty} X\\!\\left(f - \\frac{k}{T}\\right) = T, \\qquad \\forall f \\in \\mathbb{R}$$ (nếu giữ nguyên trễ nhân quả $t_0=T$ thì vế phải là $Te^{-j2\\pi f T}$, biên độ luôn bằng $T\\neq 0$).</p>' +
        '<p><strong>Bước 2 (Phản chứng nếu $f_{\\max} < \\frac{1}{2T}$):</strong> Vì $X(f) = 0$ với mọi $|f| > f_{\\max}$, mỗi bản sao $X(f - k/T)$ chỉ khác $0$ trên khoảng $[\\frac{k}{T}-f_{\\max},\\ \\frac{k}{T}+f_{\\max}]$. Khi $f_{\\max} < \\frac{1}{2T}$, ta có $f_{\\max} < \\frac{1}{T} - f_{\\max}$, nên giữa bản sao $k=0$ và $k=1$ tồn tại khoảng trống tần số $(f_{\\max},\\ \\frac{1}{T}-f_{\\max})$ tại đó mọi số hạng trong tổng đều bằng $0$. Suy ra $\\sum_k X(f-k/T) = 0 \\neq T$ — mâu thuẫn!</p>' +
        '<p><strong>Kết luận:</strong> Bắt buộc phải có $f_{\\max} \\ge \\frac{1}{2T}$ mới có thể triệt tiêu ISI.</p>'
    },
    {
      id: 'es-ex-ck232',
      chapter: 6,
      sectionId: '6.3',
      typeId: 5,
      source: 'CK 2023.2',
      title: 'Đề CK 2023.2 (#a165e3): 2-PAM, Bộ lọc phối hợp & Chứng minh khôi phục không lỗi',
      prompt: 'Xem xét chòm sao điều chế $\\mathcal{M} = \\{s_1(t) = A P_T(t),\\; s_2(t) = -A P_T(t)\\}$.<br>a) Xây dựng cơ sở trực chuẩn cho chòm sao điều chế $\\mathcal{M}$.<br>b) Vẽ dạng sóng truyền đi cho tín hiệu đầu vào $\\mathbf{u}_T = (010101\\dots)$.<br>c) Xác định bộ lọc phối hợp (matched filter) cho các tín hiệu trong chòm sao điều chế $\\mathcal{M}$.<br>d) Chứng minh rằng tại các thời điểm lấy mẫu $t = (n+1)T$, hệ thống có thể khôi phục chính xác tín hiệu đã truyền đi.',
      hint: 'Tương tự Bài 6 & Bài 15: $g(t) = (b_1 * h)(t)$ là tam giác cân trên $[0,2T]$ đạt đỉnh $1$ tại $t=T$ và bằng $0$ tại mọi $mT\\ (m\\neq 1)$.',
      solutionHtml:
        '<p><strong>a) Cơ sở trực chuẩn:</strong> $E_1 = A^2 T \\implies \\phi_1(t) = \\frac{s_1(t)}{A\\sqrt{T}} = \\frac{1}{\\sqrt{T}}P_T(t)$. Chiếu $s_2$: $s_{21}=-A\\sqrt{T}\\implies g_2(t)=0$. Vậy $\\mathcal{B} = \\left\\{\\frac{1}{\\sqrt{T}}P_T(t)\\right\\}$, biểu diễn vector $\\mathbf{s}_1=(+A\\sqrt{T}),\\; \\mathbf{s}_2=(-A\\sqrt{T})$.</p>' +
        '<p><strong>b) Dạng sóng truyền:</strong> Gán $0\\mapsto s_1(+A),\\ 1\\mapsto s_2(-A)$: sóng vuông NRZ lưỡng cực luân phiên $+A, -A, +A, -A, +A, -A$ trên các khoảng $[0,T), [T,2T),\\dots$</p>' +
        '<p><strong>c) Bộ lọc phối hợp:</strong> Dùng 1 bộ lọc cho hàm cơ sở: $h(t) = \\phi_1(T-t) = \\frac{1}{\\sqrt{T}}P_T(t)$ (vì $P_T$ đối xứng trên $[0,T]$); hoặc viết riêng cho 2 tín hiệu $h_1(t)=AP_T(t),\\ h_2(t)=-AP_T(t)$.</p>' +
        '<p><strong>d) Chứng minh khôi phục tại $t=(n+1)T$:</strong> Trong kênh không nhiễu $r(t)=\\sum_{k=0}^\\infty c_k\\phi_1(t-kT)$ ($c_k\\in\\{\\pm A\\sqrt{T}\\}$). Đầu ra $y(t)=(r*h)(t)=\\sum_{k=0}^\\infty c_k g(t-kT)$, với $g(t)=\\frac{1}{T}(P_T*P_T)(t)$ là tam giác trên $[0,2T]$ ($g(T)=1$ và $g(mT)=0$ với mọi $m\\in\\mathbb{Z}\\setminus\\{1\\}$). Thay $t=(n+1)T$: $$y\\big((n+1)T\\big) = \\sum_{k=0}^\\infty c_k\\,g\\big((n-k+1)T\\big) = c_n \\in \\{+A\\sqrt{T}, -A\\sqrt{T}\\}$$ Không có ISI; so sánh với ngưỡng $0$ khôi phục chính xác 100% ký hiệu và chuỗi bit $\\mathbf{u}_T$.</p>'
    },
    {
      id: 'es-ex-ck241',
      chapter: 4,
      sectionId: '4.3',
      typeId: 4,
      source: 'CK 2024.1',
      title: 'Đề CK 2024.1 (#6c3235): Gram–Schmidt chòm sao 3 điểm $\\sin / \\cos / \\cos(2\\pi f_0 t + \\pi/3)$',
      prompt: 'Cho chòm sao điều chế $\\mathcal{M} = \\left\\{ s_1(t) = A P_T(t)\\sin(2\\pi f_0 t),\\; s_2(t) = -A P_T(t)\\cos(2\\pi f_0 t),\\; s_3(t) = A P_T(t)\\cos\\!\\left(2\\pi f_0 t + \\frac{\\pi}{3}\\right) \\right\\}$.<br>a) Xây dựng cơ sở trực chuẩn cho chòm sao điều chế $\\mathcal{M}$.<br>b) Biểu diễn chòm sao điều chế dưới dạng vector.<br>c) Vẽ chòm sao điều chế dạng vector lên không gian Euclid.<br>d) Định nghĩa không gian tín hiệu $S$.<br>e) Tính năng lượng của mỗi ký tự $E_s$ và năng lượng của mỗi bit $E_b$.',
      hint: 'Khai triển $\\cos(2\\pi f_0 t + \\pi/3) = \\frac{1}{2}\\cos(2\\pi f_0 t) - \\frac{\\sqrt{3}}{2}\\sin(2\\pi f_0 t)$ để thấy $s_3$ là tổ hợp tuyến tính của $s_1$ và $s_2$! (Chú ý: nếu đề ảnh chụp góc là $\\pi/2$ thì $s_3 = -s_1$).',
      diagram: { type: 'constellation', points: [{ x: 1.3, y: 0, lbl: 's1(R,0)' }, { x: 0, y: 1.3, lbl: 's2(0,R)' }, { x: -1.126, y: -0.65, lbl: 's3(-√3R/2, -R/2)' }] },
      solutionHtml:
        '<p><em>(Giả thiết $2f_0 T \\in \\mathbb{Z}^+$ hoặc $f_0 \\gg 1/T$ để $\\sin$ và $\\cos$ trực giao trên $[0,T]$.)</em></p>' +
        '<p><strong>a) Gram–Schmidt:</strong><br>' +
        '1. $E_1 = \\int_0^T A^2\\sin^2(2\\pi f_0 t)\\,dt = \\frac{A^2 T}{2} \\implies \\phi_1(t) = \\sqrt{\\frac{2}{T}}P_T(t)\\sin(2\\pi f_0 t)$.<br>' +
        '2. $\\langle s_2, \\phi_1\\rangle = 0$ và $E_2 = \\frac{A^2 T}{2} \\implies \\phi_2(t) = -\\sqrt{\\frac{2}{T}}P_T(t)\\cos(2\\pi f_0 t)$.<br>' +
        '3. Vì $s_3(t) = A P_T(t)\\left[\\frac{1}{2}\\cos(2\\pi f_0 t) - \\frac{\\sqrt{3}}{2}\\sin(2\\pi f_0 t)\\right] = -\\frac{\\sqrt{3}}{2}s_1(t) - \\frac{1}{2}s_2(t)$, nên phần dư $g_3(t) \\equiv 0$.<br>' +
        'Vậy cơ sở trực chuẩn 2 chiều là $\\mathcal{B} = \\{\\phi_1(t),\\; \\phi_2(t)\\}$.</p>' +
        '<p><strong>b) Biểu diễn vector</strong> (đặt $R = A\\sqrt{T/2}$): $$\\mathbf{s}_1 = \\begin{pmatrix} R \\\\ 0 \\end{pmatrix}, \\qquad \\mathbf{s}_2 = \\begin{pmatrix} 0 \\\\ R \\end{pmatrix}, \\qquad \\mathbf{s}_3 = \\begin{pmatrix} -\\frac{\\sqrt{3}}{2}R \\\\ -\\frac{1}{2}R \\end{pmatrix}$$ <em>(Bổ sung nếu ảnh góc pha là $\\pi/2$: $s_3(t) = -s_1(t) \\implies \\mathbf{s}_3 = (-R, 0)^T$.)</em></p>' +
        '<p><strong>c) Đồ thị không gian Euclid $\\mathbb{R}^2$:</strong> Ba điểm đều nằm trên đường tròn tâm $O$ bán kính $R=A\\sqrt{T/2}$: $\\mathbf{s}_1$ tại góc $0^\\circ$, $\\mathbf{s}_2$ tại $90^\\circ$, $\\mathbf{s}_3$ tại $-150^\\circ$ ($210^\\circ$).</p>' +
        '<p><strong>d) Không gian tín hiệu $S$:</strong> $$S = \\mathrm{span}\\{\\phi_1(t),\\phi_2(t)\\} = \\{\\alpha_1\\phi_1(t) + \\alpha_2\\phi_2(t) \\mid \\alpha_1,\\alpha_2 \\in \\mathbb{R}\\}$$</p>' +
        '<p><strong>e) Năng lượng:</strong> Cả 3 điểm có cùng năng lượng $E_1=E_2=E_3 = R^2 = \\frac{A^2 T}{2} \\implies E_s = \\frac{A^2 T}{2}$. Vì $|\\mathcal{M}| = 3$, số bit trung bình mỗi ký hiệu là $k = \\log_2 3$, suy ra: $$E_b = \\frac{E_s}{\\log_2 3} = \\frac{A^2 T}{2\\log_2 3}$$</p>'
    }
  ]);
})();
