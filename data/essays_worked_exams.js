/* =========================================================
   Worked Essays (Ôn tập tự luận, Ôn tập) & Past Exam Essays
   Upgraded: bespoke approach + detailed steps + generalMethod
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
      approach: 'Theo định nghĩa Mục 2.6, một tín hiệu được phân loại bằng cách kiểm tra tích phân năng lượng $E_x = \\int_{-\\infty}^{\\infty}|x(t)|^2 dt$ và công suất trung bình $P_x = \\lim_{T\\to\\infty}\\frac{1}{T}\\int_{-T/2}^{T/2}|x(t)|^2 dt$. Nhìn nhanh cấu trúc đề bài: câu (a) và (d) tuần hoàn/biên độ không đổi trên toàn trục thời gian nên là <strong>tín hiệu công suất</strong> (chú ý tính trên 1 chu kỳ $T_0$); câu (b) bị cắt gọn trong 1 chu kỳ và câu (c) suy giảm mũ khi $t\\to+\\infty$ nên là <strong>tín hiệu năng lượng</strong> (lấy bình phương mô-đun $|x(t)|^2$ trước khi tích phân, nhất là với tín hiệu phức ở câu d!).',
      solutionHtml:
        '<ol>' +
        '<li><strong>a) $x(t) = A\\cos(2\\pi f_0 t)$:</strong><br>' +
        'Tín hiệu tuần hoàn chu kỳ $T_0 = 1/f_0$ (khác $0$), kéo dài vô hạn nên $E_x = \\int_{-\\infty}^{\\infty} A^2\\cos^2(2\\pi f_0 t)\\,dt = \\infty$. Ta tính công suất trung bình trên $1$ chu kỳ $T_0$ (dùng hạ bậc $\\cos^2 u = \\frac{1 + \\cos 2u}{2}$): ' +
        '$$P_x = \\frac{1}{T_0}\\int_{-T_0/2}^{T_0/2} A^2\\cdot\\frac{1 + \\cos(4\\pi f_0 t)}{2}\\,dt = \\frac{A^2}{2T_0}\\left[t + \\frac{\\sin(4\\pi f_0 t)}{4\\pi f_0}\\right]_{-T_0/2}^{T_0/2} = \\frac{A^2}{2}$$' +
        'Vì $0 &lt; P_x &lt; \\infty$ (với $A \\neq 0$), <strong>kết luận:</strong> tín hiệu <strong>công suất</strong> với $P_x = \\mathbf{\\frac{A^2}{2}}$.</li>' +
        '<li><strong>b) $x(t) = A\\cos(2\\pi f_0 t)$ trên $[-T_0/2, T_0/2]$ và $0$ ngoài đoạn đó:</strong><br>' +
        'Tín hiệu giới hạn thời gian trong $1$ chu kỳ $T_0$ và bị chặn, nên năng lượng hội tụ hữu hạn: ' +
        '$$E_x = \\int_{-T_0/2}^{T_0/2} A^2\\cos^2(2\\pi f_0 t)\\,dt = \\frac{A^2}{2}\\int_{-T_0/2}^{T_0/2}\\big(1 + \\cos(4\\pi f_0 t)\\big)\\,dt = \\frac{A^2 T_0}{2}$$' +
        'Vì $0 &lt; E_x &lt; \\infty \\implies P_x = \\lim_{T\\to\\infty}\\frac{E_x}{T} = 0$. <strong>Kết luận:</strong> tín hiệu <strong>năng lượng</strong> với $E_x = \\mathbf{\\frac{A^2 T_0}{2}}$.</li>' +
        '<li><strong>c) $x(t) = A e^{-at}$ với $t &gt; 0$ ($a &gt; 0$), bằng $0$ với $t \\le 0$:</strong><br>' +
        'Tín hiệu suy giảm nhanh về $0$ khi $t \\to +\\infty$. Tính tích phân năng lượng (cận từ $0$ đến $+\\infty$): ' +
        '$$E_x = \\int_0^{\\infty} \\left|Ae^{-at}\\right|^2\\,dt = A^2\\int_0^{\\infty} e^{-2at}\\,dt = A^2\\left[-\\frac{e^{-2at}}{2a}\\right]_0^{\\infty} = \\frac{A^2}{2a}$$' +
        'Vì $a &gt; 0$ nên $e^{-2at}\\to 0$ khi $t\\to\\infty$, suy ra $0 &lt; E_x &lt; \\infty$ và $P_x = 0$. <strong>Kết luận:</strong> tín hiệu <strong>năng lượng</strong> với $E_x = \\mathbf{\\frac{A^2}{2a}}$.</li>' +
        '<li><strong>d) $x(t) = A e^{i(2\\pi f_0 t + \\varphi)}$ (tín hiệu phức):</strong><br>' +
        'Bước quan trọng nhất là lấy <strong>bình phương mô-đun</strong> (không bình phương trực tiếp số phức!): $|x(t)|^2 = x(t)x^*(t) = |A|^2 \\cdot |e^{i(2\\pi f_0 t + \\varphi)}|^2 = |A|^2$ (nếu $A\\in\\mathbb{R}$ thì $A^2$). Do $|x(t)|^2$ không đổi khác $0$ trên toàn trục $\\mathbb{R}$, $E_x = \\infty$. Công suất trung bình: ' +
        '$$P_x = \\lim_{T\\to\\infty}\\frac{1}{T}\\int_{-T/2}^{T/2} |A|^2\\,dt = |A|^2 = A^2$$' +
        '<em>Lưu ý:</em> Khác với cosine thực ($A^2/2$), hàm mũ phức có biên độ tức thời luôn bằng $|A|$ nên công suất lớn gấp đôi! <strong>Kết luận:</strong> tín hiệu <strong>công suất</strong> với $P_x = \\mathbf{A^2}$.</li>' +
        '</ol>',
      generalMethod: 'Quy trình 4 bước phân loại tín hiệu năng lượng / công suất: (1) Nhận diện nhanh miền tồn tại — hữu hạn hoặc suy giảm mũ $e^{-a|t|}$ ($a&gt;0$) thử $E_x$ trước; tuần hoàn/hằng số/bán vô hạn thử $P_x$ trước; (2) Luôn lấy $|x(t)|^2 = x(t)x^*(t)$ (đặc biệt cẩn thận với tín hiệu phức $e^{j\\omega t}$!); (3) Nếu $0 &lt; E_x &lt; \\infty$ kết luận tín hiệu năng lượng ($P_x = 0$); nếu $0 &lt; P_x &lt; \\infty$ kết luận tín hiệu công suất ($E_x = \\infty$); (4) Nhớ 2 giá trị chuẩn: $\\cos(2\\pi f_0 t)$ có $P = A^2/2$, còn $Ae^{j2\\pi f_0 t}$ có $P = |A|^2$.'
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
      approach: 'Với tín hiệu định nghĩa từng nhánh (câu a), ta tách tích phân năng lượng đúng theo từng khoảng không trùng lắp; ở nhánh hàm mũ phải nhớ bình phương hệ số số mũ ($\\left(e^{-t/2}\\right)^2 = e^{-t}$). Với tín hiệu tuần hoàn chu kỳ $T=2$ (câu b), ta không tích phân trên $(-\\infty,\\infty)$ mà tính trung bình $|g(t)|^2$ trên đúng $1$ chu kỳ cơ sở $[-1, 1)$ và tận dụng tính chẵn của $t^2$.',
      solutionHtml:
        '<ol>' +
        '<li><strong>a) Hàm mũ ghép mảnh $g(t)$:</strong><br>' +
        'Vì $g(t) = 0$ khi $t &lt; -1$, hữu hạn trên $[-1, 0)$ và tắt dần mũ khi $t \\to +\\infty$, ta kiểm tra năng lượng $E_g$ bằng cách tách thành $2$ tích phân: ' +
        '$$E_g = \\int_{-\\infty}^{-1} 0\\,dt + \\int_{-1}^{0} 2^2\\,dt + \\int_{0}^{\\infty} \\left(2e^{-t/2}\\right)^2\\,dt$$' +
        'Tính từng phần:<br>' +
        '• $\\int_{-1}^{0} 4\\,dt = 4\\big[0 - (-1)\\big] = 4$.<br>' +
        '• $\\int_{0}^{\\infty} 4e^{-t}\\,dt = 4\\big[-e^{-t}\\big]_{0}^{\\infty} = 4(0 - (-1)) = 4$.<br>' +
        'Cộng lại: $E_g = 4 + 4 = \\mathbf{8} &lt; \\infty \\implies P_g = \\lim_{T\\to\\infty}\\frac{8}{T} = 0$.<br>' +
        '<strong>Kết luận:</strong> $g(t)$ là tín hiệu <strong>năng lượng</strong> ($E_g = 8$).</li>' +
        '<li><strong>b) Tín hiệu răng cưa tuần hoàn chu kỳ $T = 2$:</strong><br>' +
        'Do tuần hoàn và khác $0$ nên $E_g = \\infty$. Ta tính công suất trung bình trên đúng $1$ chu kỳ $[-1, 1)$: ' +
        '$$P_g = \\frac{1}{T}\\int_{-1}^{1} |g(t)|^2\\,dt = \\frac{1}{2}\\int_{-1}^{1} t^2\\,dt$$' +
        'Vì $t^2$ là hàm chẵn trên đoạn đối xứng $[-1, 1]$: ' +
        '$$P_g = \\frac{1}{2}\\cdot 2\\int_{0}^{1} t^2\\,dt = \\left[\\frac{t^3}{3}\\right]_0^1 = \\mathbf{\\frac{1}{3}}$$' +
        'Vì $0 &lt; P_g &lt; \\infty$, <strong>kết luận:</strong> $g(t)$ là tín hiệu <strong>công suất</strong> ($P_g = \\frac{1}{3}$).</li>' +
        '</ol>',
      generalMethod: 'Khi tính $E$ hoặc $P$ cho tín hiệu ghép mảnh / tuần hoàn: (1) Chia đúng ranh giới các khoảng định nghĩa; (2) Đặc biệt chú ý khi bình phương hàm mũ: $(A e^{-at})^2 = A^2 e^{-2at}$ (nhiều bạn quên nhân đôi số mũ $a$!); (3) Với tín hiệu tuần hoàn, chỉ lấy trung bình $\\frac{1}{T}\\int_{t_0}^{t_0+T}|g(t)|^2 dt$ trên <em>1 chu kỳ bất kỳ</em> và tận dụng tính chẵn/lẻ để tính nhanh và tránh sai dấu.'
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
      approach: 'Chòm sao có $m = 2$ xung chữ nhật băng cơ sở bất đối xứng ($-3$ và $+10$). Theo mô hình điều chế số Mục 3.6, ta lần lượt: (a) giải thích rõ biên độ và miền hỗ trợ $[0, T)$ của từng xung $P_T(t)$; (b) xác định số bit/ký hiệu $k = \\log_2 m$ và lập song ánh $e: \\mathbb{H}_k \\leftrightarrow \\mathcal{M}$; (c) ghép các xung dịch thời gian $s(t) = \\sum_n e(\\underline{u}_T[n])(t - nT)$ theo đúng chuỗi bit đầu vào.',
      solutionHtml:
        '<ol>' +
        '<li><strong>a) Mô tả các tín hiệu trong chòm sao $\\mathcal{M}$:</strong><br>' +
        'Với xung chữ nhật đơn vị $P_T(t) = \\begin{cases} 1, &amp; 0 \\le t &lt; T \\\\ 0, &amp; \\text{ngược lại} \\end{cases}$:<br>' +
        '• $s_1(t) = -3P_T(t)$: xung biên độ không đổi bằng <strong>$-3$</strong> trên $[0, T)$ và bằng $0$ ngoài đoạn đó (năng lượng $E_1 = 9T$).<br>' +
        '• $s_2(t) = +10P_T(t)$: xung biên độ không đổi bằng <strong>$+10$</strong> trên $[0, T)$ và bằng $0$ ngoài đoạn đó (năng lượng $E_2 = 100T$).<br>' +
        '<em>Nhận xét:</em> Chòm sao <strong>bất đối xứng</strong> quanh $0$ nên nếu hai bit đồng xác suất thì sẽ có thành phần một chiều DC khác $0$ ($\\mu_a = \\frac{-3+10}{2} = +3.5$).</li>' +
        '<li><strong>b) Gán nhãn nhị phân:</strong><br>' +
        'Số tín hiệu $m = |\\mathcal{M}| = 2 = 2^1 \\implies$ số bit mỗi ký hiệu $k = \\log_2 2 = 1$ và chu kỳ ký hiệu $T = T_b$.<br>' +
        'Không gian Hamming 1 chiều: $\\mathbb{H}_1 = \\{(0),\\ (1)\\}$. Chọn song ánh tự nhiên:<br>' +
        '$$e(0) = s_1(t) = -3P_T(t), \\qquad e(1) = s_2(t) = +10P_T(t)$$</li>' +
        '<li><strong>c) Mô tả và vẽ dạng sóng truyền $s(t)$ cho $\\underline{u}_T = (0110011\\dots)$:</strong><br>' +
        'Chuỗi gồm $7$ ký hiệu ($n = 0,\\dots,6$) trải trên $[0, 7T)$:<br>' +
        '• $n=0$ (bit <code>0</code>): $[0, T) \\to$ mức <strong>$-3$</strong>.<br>' +
        '• $n=1,2$ (bit <code>11</code>): $[T, 3T) \\to$ mức <strong>$+10$</strong>.<br>' +
        '• $n=3,4$ (bit <code>00</code>): $[3T, 5T) \\to$ mức <strong>$-3$</strong>.<br>' +
        '• $n=5,6$ (bit <code>11</code>): $[5T, 7T) \\to$ mức <strong>$+10$</strong>.<br>' +
        'Biểu thức tổng quát: $s(t) = -3P_T(t) + 10P_T(t-T) + 10P_T(t-2T) - 3P_T(t-3T) - 3P_T(t-4T) + 10P_T(t-5T) + 10P_T(t-6T)$.</li>' +
        '</ol>',
      generalMethod: 'Mọi bài dạng điều chế băng cơ sở 2 mức bất kỳ (đối xứng hay bất đối xứng): (1) Viết định nghĩa tường minh của xung gốc $P_T(t)$ và tính năng lượng từng tín hiệu; (2) Tính $k = \\log_2 m = 1, T = T_b$ và định nghĩa song ánh $e:\\mathbb{H}_1 \\to \\mathcal{M}$; (3) Lập bảng mốc thời gian $[nT, (n+1)T)$ tương ứng từng bit rồi vẽ bậc thang với hai trục ghi rõ biên độ âm/dương không đều tỷ lệ.'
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
      approach: 'Đây là điều chế thông dải 4-ASK (4 mức biên độ nhân cùng sóng mang cosine $f_0 T = 2$). Lưu ý các mức biên độ $+3, +1, -2, -4$ không đều nhau và dấu âm tương đương <strong>đảo pha $180^\\circ$</strong> so với $+\\cos(2\\pi f_0 t)$! Ta cần mô tả rõ biên độ + pha + số chu kỳ của từng tín hiệu, gán nhãn nhị phân $k=2$ bit (khuyến nghị Gray dọc theo biên độ giảm/tăng dần), rồi chia chuỗi bit thành từng cặp để ghép sóng.',
      solutionHtml:
        '<ol>' +
        '<li><strong>a) Mô tả 4 tín hiệu mẫu (với $f_0 T = 2$ chu kỳ/ký hiệu):</strong><br>' +
        'Mỗi tín hiệu khác $0$ trên $[0, T)$ và gồm đúng $2$ chu kỳ sóng cosine:<br>' +
        '• $s_1(t) = 3P_T(t)\\cos(2\\pi f_0 t)$: biên độ đỉnh $3$, pha $0^\\circ$ (bắt đầu tại $+3$).<br>' +
        '• $s_2(t) = 1P_T(t)\\cos(2\\pi f_0 t)$: biên độ đỉnh $1$, pha $0^\\circ$ (bắt đầu tại $+1$).<br>' +
        '• $s_3(t) = -2P_T(t)\\cos(2\\pi f_0 t) = 2P_T(t)\\cos(2\\pi f_0 t + \\pi)$: biên độ đỉnh $2$, pha $180^\\circ$ (bắt đầu tại $-2$).<br>' +
        '• $s_4(t) = -4P_T(t)\\cos(2\\pi f_0 t) = 4P_T(t)\\cos(2\\pi f_0 t + \\pi)$: biên độ đỉnh $4$, pha $180^\\circ$ (bắt đầu tại $-4$).</li>' +
        '<li><strong>b) Gán nhãn nhị phân:</strong><br>' +
        '$m = 4 = 2^2 \\implies k = 2$ bit/ký hiệu, $T = 2T_b$. Không gian Hamming $\\mathbb{H}_2 = \\{(00),(01),(10),(11)\\}$.<br>' +
        '• <em>Gán nhãn tự nhiên (theo tài liệu Ôn tập):</em> $(00)\\leftrightarrow s_1,\\ (01)\\leftrightarrow s_2,\\ (10)\\leftrightarrow s_3,\\ (11)\\leftrightarrow s_4$.<br>' +
        '• <em>(Khuyến nghị Gray tối ưu BER):</em> sắp xếp theo biên độ $+3 &gt; +1 &gt; -2 &gt; -4$ và gán $(00)\\leftrightarrow s_1,\\ (01)\\leftrightarrow s_2,\\ (11)\\leftrightarrow s_3,\\ (10)\\leftrightarrow s_4$ để mọi cặp kề nhau chỉ khác $1$ bit.</li>' +
        '<li><strong>c) Xây dựng dạng sóng $s(t)$ cho $\\underline{u}_T = (10)(01)(11)(00)$ (theo nhãn tự nhiên ở ý b):</strong><br>' +
        'Chuỗi $8$ bit chia thành $4$ ký hiệu chiếm $[0, 4T)$:<br>' +
        '• $[0, T)$ (cặp <code>10</code> $\\to s_3$): $2$ chu kỳ $-2\\cos(2\\pi f_0 t)$ (bắt đầu tại $-2$, dao động $[-2, +2]$).<br>' +
        '• $[T, 2T)$ (cặp <code>01</code> $\\to s_2$): $2$ chu kỳ $+1\\cos(2\\pi f_0 t)$ (nhảy pha lên $+1$, dao động $[-1, +1]$).<br>' +
        '• $[2T, 3T)$ (cặp <code>11</code> $\\to s_4$): $2$ chu kỳ $-4\\cos(2\\pi f_0 t)$ (nhảy xuống $-4$, dao động $[-4, +4]$).<br>' +
        '• $[3T, 4T)$ (cặp <code>00</code> $\\to s_1$): $2$ chu kỳ $+3\\cos(2\\pi f_0 t)$ (nhảy lên $+3$, dao động $[-3, +3]$).<br>' +
        '<em>Lưu ý:</em> nếu bạn chọn gán nhãn Gray thì ghi rõ bảng tương ứng và hoán đổi đúng vị trí $s_3, s_4$!</li>' +
        '</ol>',
      generalMethod: 'Quy trình vẽ sóng $m$-ASK/PAM thông dải: (1) Xác định $k = \\log_2 m$, $T = kT_b$ và số chu kỳ sóng mang $N_c = f_0 T$; (2) Chuyển biên độ âm thành đảo pha $\\pi$ để không vẽ sai chiều tại biên $t = nT$; (3) Ưu tiên gán nhãn Gray dọc theo trục biên độ thực (ghi rõ bảng ánh xạ để giám khảo chấm theo bảng bạn chọn); (4) Nhóm chuỗi bit theo cụm $k$ bit và vẽ đúng $N_c$ chu kỳ mỗi ô, chú ý độ cao đỉnh khác nhau ở từng ký hiệu.'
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
      approach: 'Trong điều chế khóa dịch tần 2-FSK, cả hai tín hiệu đều có <strong>cùng biên độ đỉnh $1$</strong> và bắt đầu ở đỉnh $+1$ (pha $0$), chỉ khác nhau ở tần số (tức số chu kỳ trong $1$ khoảng bit $T$: $f_1 T = 1$ chu kỳ vs $f_2 T = 2$ chu kỳ). Đề bài đã chọn $f_2 - f_1 = 1/T$ nên hai tín hiệu còn trực giao trên $[0, T)$!',
      solutionHtml:
        '<ol>' +
        '<li><strong>a) Mô tả các tín hiệu mẫu:</strong><br>' +
        '• $s_1(t) = P_T(t)\\cos(2\\pi f_1 t)$: biên độ $1$, tần số thấp $f_1 = 1/T$ $\\implies$ có đúng <strong>$1$ chu kỳ</strong> cosine trên $[0, T)$ (tại $t=0, T/2, T$ lần lượt nhận $+1, -1, +1$).<br>' +
        '• $s_2(t) = P_T(t)\\cos(2\\pi f_2 t)$: biên độ $1$, tần số cao $f_2 = 2/T = 2f_1$ $\\implies$ có đúng <strong>$2$ chu kỳ</strong> cosine trên $[0, T)$ (tại $t=0, T/4, T/2, 3T/4, T$ lần lượt nhận $+1, -1, +1, -1, +1$).<br>' +
        '<em>Kiểm tra trực giao:</em> $\\int_0^T \\cos(2\\pi t/T)\\cos(4\\pi t/T)\\,dt = \\frac{1}{2}\\int_0^T[\\cos(2\\pi t/T) + \\cos(6\\pi t/T)]\\,dt = 0$ $\\implies$ 2-FSK trực giao, đồng thời sóng liên tục pha tại các biên $t=nT$ (CPFSK)!</li>' +
        '<li><strong>b) Gán nhãn nhị phân:</strong><br>' +
        '$m = 2 \\implies k = 1$ bit/ký hiệu, $T = T_b$. Không gian $\\mathbb{H}_1 = \\{(0),(1)\\}$. Gán song ánh: $e(0) = s_1(t)$ (tần số thấp, $1$ chu kỳ), $e(1) = s_2(t)$ (tần số cao, $2$ chu kỳ).</li>' +
        '<li><strong>c) Dạng sóng truyền $s(t)$ cho $\\underline{u}_T = (10011100\\dots)$:</strong><br>' +
        'Trải dài trên $8$ khoảng bit $[0, 8T)$:<br>' +
        '• $[0, T)$ (<code>1</code>): $s_2$ — $2$ chu kỳ (dày).<br>' +
        '• $[T, 3T)$ (<code>00</code>): $s_1, s_1$ — mỗi khoảng $1$ chu kỳ ($2$ chu kỳ thưa liên tiếp).<br>' +
        '• $[3T, 6T)$ (<code>111</code>): $s_2, s_2, s_2$ — mỗi khoảng $2$ chu kỳ ($6$ chu kỳ dày liên tiếp).<br>' +
        '• $[6T, 8T)$ (<code>00</code>): $s_1, s_1$ — mỗi khoảng $1$ chu kỳ ($2$ chu kỳ thưa liên tiếp).<br>' +
        'Mọi điểm nối tại $t = nT$ đều liên tục tại giá trị $+1$!</li>' +
        '</ol>',
      generalMethod: 'Khi vẽ sóng $m$-FSK: (1) Tính số chu kỳ mỗi ký hiệu $N_i = f_i T$ (nếu $N_i$ nguyên thì hai đầu mỗi ô luôn bằng $+1$ nên sóng liền mạch không nhảy pha!); (2) Kiểm tra điều kiện trực giao $|f_2 - f_1| = \\frac{n}{2T}$ ($n\\in\\mathbb{Z}^+$ cho kết hợp nhất quán); (3) Giữ nguyên đường bao biên độ $\\pm A$ ở mọi ô và chỉ thay đổi mật độ sóng theo từng bit.'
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
      approach: 'Đây là mã đường truyền <strong>Unipolar RZ (đơn cực quay về 0)</strong> có độ rộng xung bằng một nửa chu kỳ ký hiệu ($T/2$, duty cycle $= 50\\%$). Sai lầm phổ biến nhất là vẽ xung kéo dài suốt $[0, T)$; cần nhấn mạnh rõ biên độ luôn quay về $0$ trên nửa sau $[nT + T/2, (n+1)T)$ bất kể bit kế tiếp là gì.',
      solutionHtml:
        '<ol>' +
        '<li><strong>a) Mô tả hai tín hiệu trong chòm sao:</strong><br>' +
        '• $s_1(t) = 2P_{T/2}(t) = \\begin{cases} 2, &amp; 0 \\le t &lt; T/2 \\\\ 0, &amp; T/2 \\le t &lt; T \\text{ và ngoài } [0, T) \\end{cases}$ (xung cao $2$, rộng $T/2$, năng lượng $E_1 = 4\\cdot(T/2) = 2T$).<br>' +
        '• $s_2(t) = 0$ trên toàn bộ $[0, T)$ (không phát xung, $E_2 = 0$).</li>' +
        '<li><strong>b) Gán nhãn nhị phân:</strong><br>' +
        '$m = 2 \\implies k = 1$, $T = T_b$. Quy ước tự nhiên của mã đơn cực: $(0) \\leftrightarrow s_2(t) = 0$ và $(1) \\leftrightarrow s_1(t) = 2P_{T/2}(t)$.</li>' +
        '<li><strong>c) Dạng sóng truyền $s(t)$ cho $\\underline{u}_T = (10011100\\dots)$:</strong><br>' +
        'Chia lưới thời gian theo bước $T/2$ trên $[0, 8T)$:<br>' +
        '• Các bit <code>1</code> tại $n = 0, 3, 4, 5$: phát xung biên độ <strong>$+2$</strong> trên các đoạn $[0,\\ 0.5T)$, $[3T,\\ 3.5T)$, $[4T,\\ 4.5T)$, $[5T,\\ 5.5T)$.<br>' +
        '• Mọi nửa khoảng sau $[nT+0.5T, (n+1)T)$ và toàn bộ các ô bit <code>0</code> ($n=1,2,6,7$): biên độ bằng <strong>$0$</strong>.<br>' +
        '<em>Đặc điểm nổi bật:</em> Ngay cả khi có chuỗi bit <code>111</code> liên tiếp ($n=3,4,5$), tín hiệu vẫn tạo ra $3$ xung rời nhau có sườn xuống về $0$ nên dễ khôi phục đồng hồ hơn NRZ (nhưng tốn băng thông gấp đôi và vẫn có thành phần DC dương!).</li>' +
        '</ol>',
      generalMethod: 'Mẹo vẽ đúng 100% mã RZ: luôn gạch mờ vạch giữa $nT + T/2$ của mỗi ô bit trên trục hoành. Bit $1$ chỉ tô đậm ở nửa trái $[nT, nT+T/2)$ và bắt buộc hạ về $0$ ở nửa phải; tuyệt đối không nối liền hai bit $1$ liên tiếp thành một xung rộng!'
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
      approach: 'Chòm sao 4-PAM đối xứng kinh điển $\\{\\pm 3, \\pm 1\\}$ xuất hiện rất thường xuyên trong cả BT Chương 3, 4, 7, 8 và đề thi GK/CK. Do $m = 4 \\implies k = 2$, cần chia chuỗi bit đầu vào thành các cặp $2$ bit không giao nhau, giải thích song ánh $\\mathbb{H}_2 \\leftrightarrow \\mathcal{M}$ (có thể ghi chú so sánh nhãn tự nhiên và nhãn Gray), rồi xác định mức biên độ trên từng chu kỳ ký hiệu $T = 2T_b$.',
      solutionHtml:
        '<ol>' +
        '<li><strong>a) Mô tả 4 tín hiệu mẫu:</strong><br>' +
        'Cả $4$ tín hiệu đều là xung chữ nhật trên $[0, T)$ với các mức biên độ cách đều $2$: $s_1(t) = +3P_T(t)$ ($E_1=9T$), $s_2(t) = +1P_T(t)$ ($E_2=T$), $s_3(t) = -1P_T(t)$ ($E_3=T$), $s_4(t) = -3P_T(t)$ ($E_4=9T$). Năng lượng trung bình $E_s = \\frac{9+1+1+9}{4}T = 5T$, năng lượng bit $E_b = 2.5T$.</li>' +
        '<li><strong>b) Gán nhãn nhị phân:</strong><br>' +
        '$m = 4 = 2^2 \\implies k = 2$ bit/ký hiệu, $T = 2T_b$. Không gian Hamming $\\mathbb{H}_2 = \\{(00),(01),(10),(11)\\}$.<br>' +
        '• <em>Theo nhãn tự nhiên (tài liệu Ôn tập):</em> $(00)\\leftrightarrow s_1(+3),\\ (01)\\leftrightarrow s_2(+1),\\ (10)\\leftrightarrow s_3(-1),\\ (11)\\leftrightarrow s_4(-3)$.<br>' +
        '• <em>(Nếu dùng nhãn Gray để tối ưu BER):</em> $(00)\\leftrightarrow s_1(+3),\\ (01)\\leftrightarrow s_2(+1),\\ (11)\\leftrightarrow s_3(-1),\\ (10)\\leftrightarrow s_4(-3)$.</li>' +
        '<li><strong>c) Dạng sóng truyền $s(t)$ cho $\\underline{u}_T = (10)(01)(11)(00)$ (theo nhãn tự nhiên ở ý b):</strong><br>' +
        '• $[0, T)$ (cặp <code>10</code> $\\to s_3$): mức <strong>$-1$</strong>.<br>' +
        '• $[T, 2T)$ (cặp <code>01</code> $\\to s_2$): mức <strong>$+1$</strong>.<br>' +
        '• $[2T, 3T)$ (cặp <code>11</code> $\\to s_4$): mức <strong>$-3$</strong>.<br>' +
        '• $[3T, 4T)$ (cặp <code>00</code> $\\to s_1$): mức <strong>$+3$</strong>.<br>' +
        'Biểu thức: $s(t) = -P_T(t) + P_T(t-T) - 3P_T(t-2T) + 3P_T(t-3T)$.</li>' +
        '</ol>',
      generalMethod: 'Khi gặp bài vẽ sóng $m$-PAM: (1) Luôn ghi rõ $k = \\log_2 m$ và $T = kT_b$ để không nhầm trục thời gian; (2) Vẽ trước 4 đường gióng ngang $\\pm 1, \\pm 3$ cho đều tỷ lệ; (3) Ghi nhãn cặp bit phía trên từng ô $[nT, (n+1)T)$ để kiểm tra lại không sót bit hay nhầm thứ tự; (4) Lưu ý trong các bài có yêu cầu tính BER ở Chương 8/11 thì bắt buộc dùng nhãn Gray.'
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
      approach: 'Đây là bài mẫu 5 ý kinh điển (a–e) của <strong>Dạng 4 — Gram–Schmidt &amp; Không gian tín hiệu</strong> (Mục 4.3). Vì $s_2(t) = -s_1(t)$ phụ thuộc tuyến tính vào $s_1(t)$, thuật toán Gram–Schmidt sẽ dừng ngay sau vector thứ nhất ($d = 1$). Chú ý đừng quên ý (d) viết định nghĩa tập hợp $S = \\mathrm{span}(\\mathcal{B})$ và ý (e) phân biệt $E_s$ với $E_b = E_s / \\log_2 m$.',
      solutionHtml:
        '<ol>' +
        '<li><strong>a) Xây dựng cơ sở trực chuẩn $\\mathcal{B}$ bằng Gram–Schmidt:</strong><br>' +
        '• <em>Xét $s_1(t) = +VP_T(t)$:</em> đặt $g_1(t) = s_1(t)$, năng lượng $E(s_1) = \\int_0^T V^2\\,dt = V^2 T$ ($V &gt; 0$). Chuẩn hóa: ' +
        '$$b_1(t) = \\frac{g_1(t)}{\\sqrt{E(s_1)}} = \\frac{VP_T(t)}{V\\sqrt{T}} = \\frac{1}{\\sqrt{T}}P_T(t)$$' +
        '• <em>Xét $s_2(t) = -VP_T(t)$:</em> tính tọa độ chiếu $s_{21} = \\langle s_2, b_1\\rangle = \\int_0^T (-V)\\frac{1}{\\sqrt{T}}\\,dt = -V\\sqrt{T}$. Phần dư: $g_2(t) = s_2(t) - s_{21}b_1(t) = -VP_T(t) - (-V\\sqrt{T})\\frac{P_T(t)}{\\sqrt{T}} \\equiv 0$.<br>' +
        'Vậy $\\mathcal{B} = \\left\\{b_1(t) = \\frac{1}{\\sqrt{T}}P_T(t)\\right\\}$ (không gian $d = 1$ chiều).</li>' +
        '<li><strong>b) Biểu diễn dạng vector tọa độ:</strong><br>' +
        '$s_{11} = \\langle s_1, b_1\\rangle = +V\\sqrt{T}$ và $s_{21} = -V\\sqrt{T}$, nên: $$\\mathbf{s}_1 = (+V\\sqrt{T}), \\qquad \\mathbf{s}_2 = (-V\\sqrt{T})$$</li>' +
        '<li><strong>c) Biểu diễn trên không gian Euclid $\\mathbb{R}^1$:</strong><br>' +
        'Vẽ trục số ngang mang nhãn $b_1(t)$ (hay $\\phi_1$), đánh dấu gốc $O(0)$ và hai điểm đối xứng: $\\mathbf{s}_2$ tại $-V\\sqrt{T}$ (bên trái $O$) và $\\mathbf{s}_1$ tại $+V\\sqrt{T}$ (bên phải $O$). Khoảng cách Euclid $d(\\mathbf{s}_1, \\mathbf{s}_2) = 2V\\sqrt{T}$.</li>' +
        '<li><strong>d) Định nghĩa không gian tín hiệu $S$:</strong><br>' +
        '$$S = \\mathrm{span}\\{b_1(t)\\} = \\{\\alpha_1 b_1(t) \\mid \\alpha_1 \\in \\mathbb{R}\\} = \\{k P_T(t) \\mid k \\in \\mathbb{R}\\}$$</li>' +
        '<li><strong>e) Năng lượng ký hiệu $E_s$ và năng lượng bit $E_b$:</strong><br>' +
        'Giả thiết hai ký hiệu đồng xác suất $p_1 = p_2 = 1/2$: ' +
        '$$E_s = \\frac{1}{2}\\left(\\|\\mathbf{s}_1\\|^2 + \\|\\mathbf{s}_2\\|^2\\right) = \\frac{1}{2}(V^2 T + V^2 T) = \\mathbf{V^2 T}$$' +
        'Vì $m = 2 \\implies k = \\log_2 2 = 1$ bit/ký hiệu nên $E_b = \\frac{E_s}{k} = \\mathbf{V^2 T}$.</li>' +
        '</ol>',
      generalMethod: 'Khung 5 bước bất biến cho mọi bài không gian tín hiệu (Mục 4.3): (1) Chạy Gram–Schmidt — gặp $g_j \\equiv 0$ thì bỏ qua không tăng chiều $d$; (2) Tính tọa độ $s_{ij} = \\langle s_i, b_j\\rangle$ và kiểm chứng $\\|\\mathbf{s}_i\\|^2 = E(s_i)$ (bảo toàn năng lượng Parseval!); (3) Vẽ trục $\\mathbb{R}^d$ ghi rõ tọa độ từng điểm; (4) Viết $S = \\mathrm{span}(\\mathcal{B})$; (5) Tính $E_s = \\sum p_i\\|\\mathbf{s}_i\\|^2$ và $E_b = E_s / \\log_2 m$.'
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
      approach: 'Tương tự Bài 6 nhưng chòm sao là NRZ đơn cực (OOK băng cơ sở): một điểm nằm tại gốc tọa độ $0$ ($E_2 = 0$), điểm còn lại tại $+V\\sqrt{T}$. Lưu ý khi tính năng lượng trung bình $E_s$ không được quên số hạng $0$ của $s_2$ khi chia cho $2$, và chính vì điều này mà ở cùng biên độ $V$, NRZ đơn cực chỉ tốn một nửa năng lượng nhưng khoảng cách $d_{\\min}$ cũng giảm còn một nửa (kém $3\\;\\mathrm{dB}$ so với lưỡng cực)!',
      solutionHtml:
        '<ol>' +
        '<li><strong>a) Cơ sở trực chuẩn $\\mathcal{B}$:</strong><br>' +
        '• $E(s_1) = \\int_0^T V^2\\,dt = V^2 T \\implies b_1(t) = \\frac{s_1(t)}{\\sqrt{E(s_1)}} = \\frac{1}{\\sqrt{T}}P_T(t)$.<br>' +
        '• Chiếu $s_2(t) \\equiv 0$: $s_{21} = \\langle 0, b_1\\rangle = 0$, phần dư $g_2(t) = 0 - 0 \\equiv 0$, không thêm hàm cơ sở mới.<br>' +
        'Vậy $\\mathcal{B} = \\left\\{b_1(t) = \\frac{1}{\\sqrt{T}}P_T(t)\\right\\}$ ($d = 1$).</li>' +
        '<li><strong>b) Biểu diễn vector:</strong> $$\\mathbf{s}_1 = (+V\\sqrt{T}), \\qquad \\mathbf{s}_2 = (0)$$</li>' +
        '<li><strong>c) Đồ thị không gian Euclid $\\mathbb{R}^1$:</strong><br>' +
        'Trục ngang $b_1(t)$ có hai điểm: $\\mathbf{s}_2$ trùng gốc $O(0)$ và $\\mathbf{s}_1$ tại $+V\\sqrt{T}$. Khoảng cách $d_{\\min} = V\\sqrt{T}$ (chỉ bằng một nửa NRZ lưỡng cực!).</li>' +
        '<li><strong>d) Không gian tín hiệu $S$:</strong> $$S = \\{\\alpha_1 b_1(t) \\mid \\alpha_1\\in\\mathbb{R}\\} = \\{k P_T(t) \\mid k\\in\\mathbb{R}\\}$$</li>' +
        '<li><strong>e) Tính $E_s$ và $E_b$:</strong><br>' +
        'Giả thiết đồng xác suất $p_1 = p_2 = 1/2$: ' +
        '$$E_s = \\frac{1}{2}\\left(\\|\\mathbf{s}_1\\|^2 + \\|\\mathbf{s}_2\\|^2\\right) = \\frac{1}{2}(V^2 T + 0) = \\mathbf{\\frac{V^2 T}{2}}$$' +
        'Vì $m = 2 \\implies k = 1$ nên $E_b = E_s = \\mathbf{\\frac{V^2 T}{2}}$.<br>' +
        '<em>So sánh hiệu năng:</em> Với cùng $E_b$, ta có $\\frac{d_{\\min}^2}{E_b} = 2$ (đơn cực) so với $\\frac{d_{\\min}^2}{E_b} = 4$ (lưỡng cực) $\\implies$ đơn cực luôn kém lưỡng cực đúng $10\\log_{10}(2) \\approx \\mathbf{3\\;\\mathrm{dB}}$!</li>' +
        '</ol>',
      generalMethod: 'Khi chòm sao có tín hiệu $s_i(t) \\equiv 0$: (1) Tuyệt đối không đặt $s_i$ làm phần tử đầu tiên của Gram–Schmidt (phép chia cho $0$ vô nghĩa!), hãy xếp nó ra sau hoặc bỏ qua vì vector tương ứng luôn là $\\mathbf{0}$; (2) Khi tính $E_s$, vẫn đếm đủ $m$ ký hiệu ở mẫu số ($E_s = \\frac{1}{m}\\sum_{i=1}^m E_i$); (3) Muốn so sánh công bằng hai chòm sao, luôn tính tỷ số không thứ nguyên $\\frac{d_{\\min}^2}{E_b}$.'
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
      approach: 'Tương tự Bài 6 nhưng chuyển từ băng cơ sở sang <strong>thông dải (sóng mang $\\cos(2\\pi f_0 t)$)</strong>. Điểm mấu chốt là điều kiện $2f_0 T \\in \\mathbb{Z}^+$ đảm bảo $\\sin(4\\pi f_0 T) = 0$, giúp $\\int_0^T \\cos^2(2\\pi f_0 t)dt = T/2$ chính xác — từ đó hệ số chuẩn hóa là $\\sqrt{\\frac{2}{T}}$ (không phải $1/\\sqrt{T}$!).',
      solutionHtml:
        '<ol>' +
        '<li><strong>a) Xây dựng cơ sở trực chuẩn $\\mathcal{B}$:</strong><br>' +
        'Tính năng lượng của $s_1(t)$: ' +
        '$$E(s_1) = \\int_0^T A^2\\cos^2(2\\pi f_0 t)\\,dt = \\frac{A^2}{2}\\int_0^T\\big(1 + \\cos(4\\pi f_0 t)\\big)\\,dt = \\frac{A^2}{2}\\left[T + \\underbrace{\\frac{\\sin(4\\pi f_0 T)}{4\\pi f_0}}_{=\\,0\\text{ vì }2f_0 T\\in\\mathbb{Z}^+}\\right] = \\frac{A^2 T}{2}$$' +
        'Chuẩn hóa (giả sử $A &gt; 0$): ' +
        '$$b_1(t) = \\frac{s_1(t)}{\\sqrt{E(s_1)}} = \\frac{AP_T(t)\\cos(2\\pi f_0 t)}{A\\sqrt{T/2}} = \\sqrt{\\frac{2}{T}}P_T(t)\\cos(2\\pi f_0 t)$$' +
        'Vì $s_2(t) = -s_1(t) = -A\\sqrt{\\frac{T}{2}}b_1(t)$ nên phần dư $g_2(t) \\equiv 0$. Vậy $\\mathcal{B} = \\{b_1(t)\\}$ ($d = 1$).</li>' +
        '<li><strong>b) Biểu diễn vector:</strong> $$\\mathbf{s}_1 = \\left(+A\\sqrt{\\frac{T}{2}}\\right), \\qquad \\mathbf{s}_2 = \\left(-A\\sqrt{\\frac{T}{2}}\\right)$$</li>' +
        '<li><strong>c) Đồ thị không gian Euclid $\\mathbb{R}^1$:</strong><br>' +
        'Trục 1 chiều $b_1(t)$ chứa hai điểm đối xứng qua gốc $O(0)$ tại $\\pm A\\sqrt{T/2}$; khoảng cách $d_{\\min} = A\\sqrt{2T}$.</li>' +
        '<li><strong>d) Không gian tín hiệu $S$:</strong> $$S = \\{\\alpha_1 b_1(t) \\mid \\alpha_1 \\in \\mathbb{R}\\} = \\{k P_T(t)\\cos(2\\pi f_0 t) \\mid k \\in \\mathbb{R}\\}$$</li>' +
        '<li><strong>e) Năng lượng $E_s$ và $E_b$:</strong><br>' +
        '$E_s = \\frac{1}{2}\\left(\\frac{A^2 T}{2} + \\frac{A^2 T}{2}\\right) = \\mathbf{\\frac{A^2 T}{2}}$. Vì $m = 2 \\implies k = 1$ nên $E_b = E_s = \\mathbf{\\frac{A^2 T}{2}}$.<br>' +
        '<em>Lưu ý:</em> Tỷ số $d_{\\min}^2 / E_b = (2A^2 T)/(A^2 T / 2) = 4$ giống hệt NRZ lưỡng cực!</li>' +
        '</ol>',
      generalMethod: 'Khi làm bài Gram–Schmidt cho tín hiệu thông dải dùng sóng mang $\\cos(2\\pi f_0 t), \\sin(2\\pi f_0 t)$: (1) Luôn viện dẫn giả thiết $2f_0 T \\in \\mathbb{Z}^+$ (hoặc $f_0 \\gg 1/T$) để triệt tiêu số hạng $\\sin(4\\pi f_0 T)$; (2) Ghi nhớ cặp hàm trực chuẩn chuẩn mực $b_1(t) = \\sqrt{2/T}P_T(t)\\cos(2\\pi f_0 t)$ và $b_2(t) = \\sqrt{2/T}P_T(t)\\sin(2\\pi f_0 t)$ (hoặc thêm dấu trừ trước $\\sin$ tùy quy ước I/Q); (3) Kiểm tra lại bằng đẳng thức Parseval: $\\|\\mathbf{s}_i\\|^2 = \\frac{A^2 T}{2}$!'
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
      approach: 'Chòm sao 4-PSK (QPSK) gồm $4$ tín hiệu nằm trên $2$ sóng mang vuông pha $\\cos$ và $\\sin$. Với $f_0 T \\in \\mathbb{Z}^+$, ta kiểm chứng tích vô hướng $\\langle \\cos, \\sin\\rangle = 0$ (trực giao!), nên không gian có $d = 2$ chiều và hai tín hiệu còn lại là đối của hai tín hiệu đầu. Đừng quên khi tính $E_b$ phải chia cho $k = \\log_2 4 = 2$!',
      solutionHtml:
        '<ol>' +
        '<li><strong>a) Xây dựng cơ sở trực chuẩn $\\mathcal{B}$:</strong><br>' +
        '• <em>Từ $s_1 = +AP_T(t)\\cos(2\\pi f_0 t)$:</em> $E(s_1) = \\frac{A^2 T}{2} \\implies b_1(t) = \\sqrt{\\frac{2}{T}}P_T(t)\\cos(2\\pi f_0 t)$.<br>' +
        '• <em>Từ $s_2 = +AP_T(t)\\sin(2\\pi f_0 t)$:</em> kiểm tra trực giao: ' +
        '$$s_{21} = \\langle s_2, b_1\\rangle = A\\sqrt{\\frac{2}{T}}\\int_0^T \\frac{\\sin(4\\pi f_0 t)}{2}\\,dt = A\\sqrt{\\frac{2}{T}}\\left[\\frac{1 - \\cos(4\\pi f_0 T)}{8\\pi f_0}\\right] = 0$$' +
        'vì $f_0 T\\in\\mathbb{Z}^+$. Do đó $g_2 = s_2$, $E(g_2) = \\frac{A^2 T}{2} \\implies b_2(t) = \\sqrt{\\frac{2}{T}}P_T(t)\\sin(2\\pi f_0 t)$.<br>' +
        '• <em>Từ $s_3 = -s_1$ và $s_4 = -s_2$:</em> hiển nhiên nằm trong $\\mathrm{span}\\{b_1, b_2\\}$, nên $g_3 \\equiv 0,\\ g_4 \\equiv 0$.<br>' +
        'Vậy $\\mathcal{B} = \\{b_1(t),\\; b_2(t)\\}$ ($d = 2$).</li>' +
        '<li><strong>b) Biểu diễn dạng vector:</strong> Đặt $R = A\\sqrt{T/2}$: ' +
        '$$\\mathbf{s}_1 = \\begin{pmatrix} R \\\\ 0 \\end{pmatrix},\\quad \\mathbf{s}_2 = \\begin{pmatrix} 0 \\\\ R \\end{pmatrix},\\quad \\mathbf{s}_3 = \\begin{pmatrix} -R \\\\ 0 \\end{pmatrix},\\quad \\mathbf{s}_4 = \\begin{pmatrix} 0 \\\\ -R \\end{pmatrix}$$</li>' +
        '<li><strong>c) Đồ thị không gian Euclid $\\mathbb{R}^2$:</strong><br>' +
        '4 điểm nằm đều trên đường tròn tâm $O$ bán kính $R = A\\sqrt{T/2}$, ngay trên hai trục tọa độ $(b_1, b_2)$ tạo thành hình vuông xoay $45^\\circ$ (góc $0^\\circ, 90^\\circ, 180^\\circ, 270^\\circ$). Khoảng cách ngắn nhất $d_{\\min} = R\\sqrt{2} = A\\sqrt{T}$.</li>' +
        '<li><strong>d) Không gian tín hiệu $S$:</strong> ' +
        '$$S = \\{\\alpha_1 b_1(t) + \\alpha_2 b_2(t) \\mid \\alpha_1, \\alpha_2 \\in \\mathbb{R}\\} = \\{k_1 P_T(t)\\cos(2\\pi f_0 t) + k_2 P_T(t)\\sin(2\\pi f_0 t) \\mid k_1, k_2 \\in \\mathbb{R}\\}$$</li>' +
        '<li><strong>e) Tính $E_s$ và $E_b$:</strong><br>' +
        'Cả $4$ điểm cách gốc một khoảng $R$ nên $E_s = R^2 = \\mathbf{\\frac{A^2 T}{2}}$. Vì $m = 4 \\implies k = \\log_2 4 = 2$ bit/ký hiệu: ' +
        '$$E_b = \\frac{E_s}{2} = \\mathbf{\\frac{A^2 T}{4}}$$' +
        '<em>Ý nghĩa vàng:</em> Với 4-PSK, $\\frac{d_{\\min}^2}{E_b} = \\frac{A^2 T}{A^2 T/4} = 4$ — <strong>đạt hiệu năng công suất y hệt BPSK nhưng tăng gấp đôi hiệu quả phổ ($2$ bps/Hz)!</strong></li>' +
        '</ol>',
      generalMethod: 'Khi gặp chòm sao sóng mang $\\cos/\\sin$ nhiều pha ($m$-PSK / $m$-QAM): (1) Khai báo ngay cặp cơ sở trực chuẩn $b_1 = \\sqrt{2/T}P_T\\cos(2\\pi f_0 t)$ và $b_2 = \\sqrt{2/T}P_T\\sin(2\\pi f_0 t)$ (hoặc $-\\sin$ nếu đề dùng biểu diễn phức $e^{j2\\pi f_0 t}$) sau khi kiểm chứng $\\langle b_1, b_2\\rangle = 0$; (2) Đặt $R = A\\sqrt{T/2}$ để vector gọn sạch; (3) Luôn chia $E_s$ cho $k = \\log_2 m$ khi tìm $E_b$!'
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
      approach: 'Đây là bài Gram–Schmidt rất hay gặp trong thi để kiểm tra sinh viên có phát hiện ra <strong>tín hiệu phụ thuộc tuyến tính</strong> hay không. Ba xung cho trước chỉ có $2$ đoạn hỗ trợ rời nhau $[0, 2]$ và $[2, 3]$ nên số chiều tối đa chỉ là $d = 2$ (không phải $3$!). Ta thực hiện tuần tự từng bước Gram–Schmidt: chuẩn hóa $x_1$, kiểm tra $x_2$ trực giao $b_1$, rồi chiếu $x_3$ lên cả hai để chứng minh phần dư $g_3 \\equiv 0$.',
      solutionHtml:
        '<ol>' +
        '<li><strong>1) Thuật toán Gram–Schmidt tìm cơ sở trực chuẩn:</strong><br>' +
        '• <em>Bước 1 ($x_1$):</em> $g_1(t) = x_1(t)$. Năng lượng: $E(x_1) = \\int_0^2 1^2\\,dt = 2$. Chuẩn hóa: ' +
        '$$b_1(t) = \\frac{x_1(t)}{\\sqrt{2}} = \\begin{cases} \\frac{1}{\\sqrt{2}}, &amp; 0 \\le t \\le 2 \\\\ 0, &amp; \\text{khác} \\end{cases}$$' +
        '• <em>Bước 2 ($x_2$):</em> Chiếu lên $b_1$: $x_{21} = \\int_{-\\infty}^{\\infty} x_2(t)b_1(t)\\,dt = 0$ (vì $[2,3]$ và $[0,2]$ không chồng lấp phần diện tích nào). Vậy $g_2(t) = x_2(t)$, $E(g_2) = \\int_2^3 1^2\\,dt = 1$, suy ra: ' +
        '$$b_2(t) = \\frac{g_2(t)}{\\sqrt{1}} = x_2(t) = \\begin{cases} 1, &amp; 2 \\le t \\le 3 \\\\ 0, &amp; \\text{khác} \\end{cases}$$' +
        '• <em>Bước 3 ($x_3$):</em> Tính $2$ tọa độ chiếu: ' +
        '$$x_{31} = \\langle x_3, b_1\\rangle = \\int_0^2 1\\cdot\\frac{1}{\\sqrt{2}}\\,dt = \\sqrt{2}, \\qquad x_{32} = \\langle x_3, b_2\\rangle = \\int_2^3 1\\cdot 1\\,dt = 1$$' +
        'Tính phần dư: $g_3(t) = x_3(t) - \\sqrt{2}\\,b_1(t) - 1\\cdot b_2(t) = x_3(t) - x_1(t) - x_2(t) \\equiv 0$ (với mọi $t$).<br>' +
        '<strong>Kết luận:</strong> Cơ sở trực chuẩn gồm đúng <strong>$d = 2$</strong> hàm: $\\mathcal{B} = \\{b_1(t),\\; b_2(t)\\}$.</li>' +
        '<li><strong>2) Biểu diễn dạng vector tọa độ (trên $\\mathcal{B}$):</strong> ' +
        '$$\\mathbf{x}_1 = \\begin{pmatrix} \\sqrt{2} \\\\ 0 \\end{pmatrix}, \\qquad \\mathbf{x}_2 = \\begin{pmatrix} 0 \\\\ 1 \\end{pmatrix}, \\qquad \\mathbf{x}_3 = \\begin{pmatrix} \\sqrt{2} \\\\ 1 \\end{pmatrix}$$' +
        '<em>Kiểm chứng Parseval:</em> $\\|\\mathbf{x}_1\\|^2 = 2 = E_1$, $\\|\\mathbf{x}_2\\|^2 = 1 = E_2$, $\\|\\mathbf{x}_3\\|^2 = 2 + 1 = 3 = E_3$ ✓!</li>' +
        '<li><strong>3) Sơ đồ chòm sao:</strong> Ba điểm tạo thành 3 đỉnh của hình chữ nhật cạnh $\\sqrt{2} \\times 1$ trong góc phần tư thứ nhất (xem hình vẽ Canvas ngay phía trên).</li>' +
        '</ol>',
      generalMethod: 'Mẹo làm siêu nhanh &amp; tránh sai bài Gram–Schmidt xung bậc thang: (1) Chia trục thời gian thành các đoạn nhỏ không giao nhau mà mọi tín hiệu đều hằng số (ở đây là $[0,2]$ và $[2,3]$) — nếu có $M$ đoạn như vậy thì số chiều không gian chắc chắn $d \\le M$; (2) Chạy Gram–Schmidt theo đúng thứ tự đề cho, luôn kiểm tra lại $g_j(t) = x_j(t) - \\sum_{i&lt;j} x_{ji}b_i(t)$ trên từng đoạn; (3) Kết thúc bằng phép kiểm tra vàng $\\|\\mathbf{x}_j\\|^2 = E(x_j)$!'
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
      approach: 'Ba tín hiệu này chính là các hàm Walsh–Hadamard tỷ lệ trên $[0, 4]$ (mỗi đoạn đơn vị rộng $1$ đều có giá trị hằng). Thay vì tích phân rườm rà, ta lập bảng giá trị của $s_1, s_2, s_3$ trên $4$ khoảng đơn vị $[0,1), [1,2), [2,3), [3,4]$ — sau đó cả năng lượng lẫn tích vô hướng đều quy về tổng 4 số cực nhanh và không bao giờ nhầm dấu!',
      solutionHtml:
        '<p><strong>Bảng giá trị trên 4 khoảng đơn vị (mỗi khoảng độ rộng $\\Delta t = 1$):</strong><br>' +
        '• $s_1$: $(+1/3,\\ +1/3,\\ +1/3,\\ +1/3)$<br>' +
        '• $s_2$: $(+1/5,\\ +1/5,\\ -1/5,\\ -1/5)$<br>' +
        '• $s_3$: $(+1/4,\\ -1/4,\\ +1/4,\\ -1/4)$</p>' +
        '<ol>' +
        '<li><strong>a) Năng lượng từng tín hiệu:</strong><br>' +
        '• $E(s_1) = \\int_0^4 \\left(\\frac{1}{3}\\right)^2 dt = 4 \\cdot \\frac{1}{9} = \\mathbf{\\frac{4}{9}}$ ($\\implies \\|s_1\\| = \\frac{2}{3}$).<br>' +
        '• $E(s_2) = \\int_0^4 \\left(\\pm\\frac{1}{5}\\right)^2 dt = 4 \\cdot \\frac{1}{25} = \\mathbf{\\frac{4}{25}}$ ($\\implies \\|s_2\\| = \\frac{2}{5}$).<br>' +
        '• $E(s_3) = \\int_0^4 \\left(\\pm\\frac{1}{4}\\right)^2 dt = 4 \\cdot \\frac{1}{16} = \\mathbf{\\frac{1}{4}}$ ($\\implies \\|s_3\\| = \\frac{1}{2}$).</li>' +
        '<li><strong>b) Chứng minh đôi một trực giao (tính đủ $\\binom{3}{2} = 3$ cặp!):</strong><br>' +
        '• $\\langle s_1, s_2\\rangle = \\frac{1}{3}\\cdot\\frac{1}{5}(1 + 1 - 1 - 1) = \\frac{1}{15}(0) = \\mathbf{0}$.<br>' +
        '• $\\langle s_1, s_3\\rangle = \\frac{1}{3}\\cdot\\frac{1}{4}(1 - 1 + 1 - 1) = \\frac{1}{12}(0) = \\mathbf{0}$.<br>' +
        '• $\\langle s_2, s_3\\rangle = \\frac{1}{5}\\cdot\\frac{1}{4}(1 - 1 - 1 + 1) = \\frac{1}{20}(0) = \\mathbf{0}$.<br>' +
        'Vậy $\\{s_1, s_2, s_3\\}$ là hệ tín hiệu <strong>đôi một trực giao</strong> trên $[0, 4]$.</li>' +
        '<li><strong>c) Cơ sở trực chuẩn $\\mathcal{B}$:</strong><br>' +
        'Vì hệ đã trực giao sẵn, ta chỉ cần chia mỗi tín hiệu cho chuẩn $\\sqrt{E(s_i)}$:<br>' +
        '• $b_1(t) = \\frac{s_1(t)}{2/3} = \\frac{3}{2}s_1(t) = \\mathbf{\\frac{1}{2}}$ trên $[0, 4]$.<br>' +
        '• $b_2(t) = \\frac{s_2(t)}{2/5} = \\frac{5}{2}s_2(t) = \\mathbf{\\pm\\frac{1}{2}}$ (dấu $+, +, -, -$ trên $4$ đoạn).<br>' +
        '• $b_3(t) = \\frac{s_3(t)}{1/2} = 2s_3(t) = \\mathbf{\\pm\\frac{1}{2}}$ (dấu $+, -, +, -$ trên $4$ đoạn).<br>' +
        '<em>Kiểm tra lại:</em> Mỗi $b_i(t)$ đều có bình phương $1/4$ trên đoạn dài $4$, nên $E(b_i) = 4\\cdot(1/4) = 1$ ✓!</li>' +
        '</ol>',
      generalMethod: 'Khi gặp bài chứng minh trực giao &amp; chuẩn hóa nhiều xung bậc thang trên cùng khoảng $[0, T]$: (1) Lập bảng dấu từng đoạn con có độ rộng bằng nhau $\\Delta t$; (2) Tích vô hướng chỉ là tổng nhân từng cột rồi nhân $\\Delta t$ — bắt buộc kiểm tra đủ $\\binom{m}{2}$ cặp!; (3) Khi đã trực giao, cơ sở trực chuẩn thu ngay bằng $b_i(t) = s_i(t)/\\sqrt{E(s_i)}$, và kiểm chứng nhanh $E(b_i) = 1$.'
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
      approach: 'Đây là bài nền tảng nhất của <strong>Dạng 5 — Bộ lọc phối hợp &amp; ISI</strong> (Mục 6.2 &amp; 9.2). Ba bước kinh điển: (a) lấy ảnh lật ngược rồi dịch phải $T$ để được lọc nhân quả $h(t) = \\rho(T-t)$; (b) tính tích chập $y(t) = \\int \\rho(\\tau)h(t-\\tau)d\\tau$ bằng cách xét vùng giao nhau $[0, T] \\cap [t-T, t]$; (c) lấy mẫu tại đúng đỉnh $t_0 = T$ và kiểm tra $y(T + nT)$ với mọi $n \\neq 0$.',
      solutionHtml:
        '<ol>' +
        '<li><strong>a) Bộ lọc phối hợp nhân quả $h(t)$:</strong><br>' +
        'Với thời điểm lấy mẫu $t_0 = T$ (bằng độ dài xung để bộ lọc nhân quả): ' +
        '$$h(t) = \\rho(T - t) = \\begin{cases} A, &amp; 0 \\le t \\le T \\\\ 0, &amp; \\text{ngược lại} \\end{cases}$$' +
        '(Vì xung chữ nhật đối xứng quanh tâm $T/2$ nên $h(t)$ trùng hệt $\\rho(t)$!)</li>' +
        '<li><strong>b) Đầu ra $y(t) = (\\rho * h)(t) = \\int_{-\\infty}^{\\infty} \\rho(\\tau)h(t-\\tau)\\,d\\tau$:</strong><br>' +
        'Điều kiện để tích $\\rho(\\tau)h(t-\\tau) = A^2 \\neq 0$ là $0 \\le \\tau \\le T$ và $t - T \\le \\tau \\le t$. Xét $3$ trường hợp:<br>' +
        '• <em>$t \\le 0$ hoặc $t \\ge 2T$:</em> hai đoạn không giao nhau $\\implies y(t) = 0$.<br>' +
        '• <em>$0 &lt; t \\le T$:</em> vùng giao là $[0, t] \\implies y(t) = \\int_0^t A^2\\,d\\tau = \\mathbf{A^2 t}$.<br>' +
        '• <em>$T \\le t &lt; 2T$:</em> vùng giao là $[t - T, T] \\implies y(t) = \\int_{t-T}^T A^2\\,d\\tau = \\mathbf{A^2(2T - t)}$.<br>' +
        'Đồ thị $y(t)$ là tam giác cân trên $[0, 2T]$ đạt đỉnh <strong>$y(T) = A^2 T = E_\\rho$</strong>.<br>' +
        '<em>(Ghi chú đính chính:</em> hình vẽ trong file PDF Ôn tập ghi nhầm nhãn đỉnh là $A$; giá trị đúng là năng lượng xung $A^2 T$!)</li>' +
        '<li><strong>c) Kiểm tra tiêu chuẩn Nyquist không ISI miền thời gian:</strong><br>' +
        'Lấy mẫu ở thời điểm tối ưu SNR $t_0 = T$ và các mốc cách đều $T$: $t_n = T + nT$ ($n\\in\\mathbb{Z}$).<br>' +
        '• Với $n = 0$: $y(T) = A^2 T \\neq 0$.<br>' +
        '• Với $n \\neq 0$: ta có $t_n = (n+1)T \\le 0$ (nếu $n \\le -1$) hoặc $t_n \\ge 2T$ (nếu $n \\ge 1$), mà $y(t) = 0$ ngoài khoảng mở $(0, 2T)$, nên $y(T + nT) = 0\\;\\forall n \\neq 0$.<br>' +
        '<strong>Kết luận:</strong> Hệ thống <strong>thỏa mãn</strong> tiêu chuẩn Nyquist không gây ISI.</li>' +
        '</ol>',
      generalMethod: 'Quy tắc vàng kiểm tra nhanh không ISI cho xung chữ nhật rộng $L$ đi qua lọc phối hợp: (1) Đầu ra luôn là tam giác cân trên $[0, 2L]$ có đỉnh bằng đúng <strong>năng lượng xung $E = A^2 L$</strong> tại $t_0 = L$; (2) Để không có ISI với chu kỳ ký hiệu $T$, phải thỏa mãn $L \\le T$ (thời điểm $t_0 \\pm T$ nằm ngoài khoảng mở $(0, 2L)$); (3) Luôn kiểm chứng $y(t_0) = E_\\rho$ để bắt lỗi hệ số hoặc đơn vị!'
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
      approach: 'Bài này đối lập trực tiếp với Bài 13.1: xung rộng $L = 2T$ lớn gấp đôi chu kỳ ký hiệu $T$. Ta tính tích chập dịch thời gian (chú ý $h(t)$ khác $0$ trên $[T, 3T]$ chứ không phải $[0, 2T]$!), xác định đỉnh $t_0 = 3T$, rồi kiểm tra giá trị tại hai điểm lấy mẫu kề nhau $t_0 - T = 2T$ và $t_0 + T = 4T$.',
      solutionHtml:
        '<ol>' +
        '<li><strong>a) Tính đầu ra $y(t) = (\\rho * h)(t)$:</strong><br>' +
        'Ta có $\\rho(\\tau) = A$ trên $[0, 2T]$ và $h(t - \\tau) = A$ khi $T \\le t - \\tau \\le 3T \\iff t - 3T \\le \\tau \\le t - T$.<br>' +
        'Hai đoạn $[0, 2T]$ và $[t-3T, t-T]$ bắt đầu gặp nhau tại $t - T = 0 \\iff t = T$, chồng khít tại $t = 3T$, và tách nhau hoàn toàn tại $t - 3T = 2T \\iff t = 5T$.<br>' +
        '• <em>$T &lt; t \\le 3T$:</em> vùng giao là $[0,\\ t-T] \\implies y(t) = A^2(t - T)$.<br>' +
        '• <em>$3T \\le t &lt; 5T$:</em> vùng giao là $[t-3T,\\ 2T] \\implies y(t) = A^2(2T - (t-3T)) = A^2(5T - t)$.<br>' +
        '• <em>Các giá trị $t$ khác:</em> $y(t) = 0$.<br>' +
        'Đồ thị là tam giác cân đáy $[T, 5T]$ (độ rộng $4T$), đỉnh tại $t_0 = 3T$ có giá trị $y(3T) = \\mathbf{2A^2 T} = E_\\rho$.</li>' +
        '<li><strong>b) Kiểm tra định lý Nyquist không ISI (với chu kỳ ký hiệu $T$):</strong><br>' +
        'Tại thời điểm lấy mẫu tối ưu $t_0 = 3T$ và các lân cận $t_0 + nT$:<br>' +
        '• $n = 0$: $y(3T) = 2A^2 T$.<br>' +
        '• $n = -1$: $y(2T) = A^2(2T - T) = \\mathbf{A^2 T \\neq 0}$!<br>' +
        '• $n = +1$: $y(4T) = A^2(5T - 4T) = \\mathbf{A^2 T \\neq 0}$!<br>' +
        '• $|n| \\ge 2$: $y(3T + nT) = 0$.<br>' +
        '<strong>Kết luận:</strong> Hệ thống <strong>KHÔNG thỏa mãn</strong> tiêu chuẩn Nyquist; mỗi ký hiệu gây nhiễu ISI bằng đúng $50\\%$ biên độ lên $2$ ký hiệu kề trước và sau nó!</li>' +
        '</ol>',
      generalMethod: 'Khi kiểm tra ISI với xung dịch thời gian $h(t) = \\rho(t - t_d)$: (1) Áp dụng tính chất dịch của tích chập: nếu $y_0(t) = \\rho(t)*\\rho(t)$ nằm trên $[0, 2L]$ thì $y(t) = y_0(t - t_d)$ nằm trên $[t_d, t_d + 2L]$ với đỉnh tại $t_0 = t_d + L$; (2) Chỉ cần kiểm tra $y(t_0 \\pm kT) = 0$ với mọi $k = 1, 2,\\dots$ — chỉ cần tìm thấy <em>1 điểm khác 0</em> là đủ kết luận có ISI!'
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
      approach: 'Xung Manchester là dạng sóng hai nửa trái dấu nên phản ánh $h(t) = s(T-t)$ sẽ <strong>đảo dấu thành $-A$ trước, $+A$ sau</strong> (nhiều bạn quên lật ngược nên sai toàn bộ dấu của $y(t)$!). Khi tính tích chập $y(t) = (s * h)(t)$, cần chia cẩn thận thành $4$ khoảng độ rộng $T/2$ trên $[0, 2T]$; riêng ý (d) tính $E_y$ có thể tận dụng tính chẵn của $y(t)$ quanh $t = T$ để giảm một nửa phép tính và kiểm tra chéo với tài liệu PDF bị in nhầm.',
      solutionHtml:
        '<ol>' +
        '<li><strong>a) Bộ lọc phối hợp $h(t) = s(T - t)$:</strong><br>' +
        'Lật trục và dịch phải $T$ (chú ý $0 \\le T-t &lt; T/2 \\iff T/2 &lt; t \\le T$): ' +
        '$$h(t) = \\begin{cases} -A, &amp; 0 \\le t &lt; T/2 \\\\ +A, &amp; T/2 \\le t \\le T \\\\ 0, &amp; \\text{ngược lại} \\end{cases}$$' +
        'Tức $h(t) = -s(t)$ (do xung Manchester phản đối xứng quanh tâm $T/2$).</li>' +
        '<li><strong>b) Tính chi tiết tích chập $y(t) = \\int_0^T s(\\tau)h(t - \\tau)\\,d\\tau$:</strong><br>' +
        'Vì $s(\\tau)$ đổi dấu tại $\\tau = T/2$ và $h(t-\\tau)$ đổi dấu tại $\\tau = t - T/2$ (biên tại $t - T$ và $t$), ta chia thành $4$ khoảng:<br>' +
        '• <em>Khoảng 1 ($0 \\le t &lt; T/2$):</em> phần dương $s$ gặp phần âm $h$ trên $[0, t]$: ' +
        '$$y(t) = \\int_0^t (+A)(-A)\\,d\\tau = \\mathbf{-A^2 t}$$ (từ $0$ xuống $-A^2 T/2$).<br>' +
        '• <em>Khoảng 2 ($T/2 \\le t &lt; T$):</em> chia tại $t - T/2$ và $T/2$: ' +
        '$$y(t) = \\int_0^{t-T/2} (+A)(+A)\\,d\\tau + \\int_{t-T/2}^{T/2} (+A)(-A)\\,d\\tau + \\int_{T/2}^{t} (-A)(-A)\\,d\\tau = A^2\\big[(t-\\tfrac{T}{2}) - (T-t) + (t-\\tfrac{T}{2})\\big] = \\mathbf{A^2(3t - 2T)}$$' +
        '(tăng tuyến tính từ $-A^2 T/2$ cắt trục $0$ tại $t = 2T/3$, lên đỉnh $+A^2 T$ tại $t = T$).<br>' +
        '• <em>Khoảng 3 ($T \\le t &lt; 3T/2$):</em> do $y(t)$ là hàm tự tương quan nên đối xứng chẵn quanh $t = T$, thay $t \\mapsto 2T - t$ vào Khoảng 2: ' +
        '$$y(t) = A^2\\big(3(2T - t) - 2T\\big) = \\mathbf{A^2(4T - 3t)}$$ (từ $+A^2 T$ xuống $-A^2 T/2$).<br>' +
        '• <em>Khoảng 4 ($3T/2 \\le t \\le 2T$):</em> đối xứng của Khoảng 1: ' +
        '$$y(t) = -A^2(2T - t) = \\mathbf{A^2(t - 2T)}$$ (từ $-A^2 T/2$ về $0$).<br>' +
        '• Ngoài $[0, 2T]$: $y(t) = 0$.</li>' +
        '<li><strong>c) Thời điểm và giá trị tương quan cực đại:</strong><br>' +
        'Đỉnh cực đại toàn cục đạt tại <strong>$t = T$</strong> với giá trị: ' +
        '$$\\max_t y(t) = y(T) = E_s = \\int_0^T A^2\\,dt = \\mathbf{A^2 T}$$' +
        '<span class="badge badge-danger">Đính chính file PDF</span> Tài liệu Ôn tập tự luận trang 23 ghi nhầm $y(T) = A^2 T / 2$ trong lời văn, mặc dù đồ thị cùng trang vẫn vẽ đúng đỉnh $TA^2$ (vì $y(T)$ phải luôn bằng đúng năng lượng xung $E_s = A^2 T$!).</li>' +
        '<li><strong>d) Tính năng lượng của $y(t)$:</strong><br>' +
        'Tận dụng tính đối xứng quanh $t = T$ (tích phân trên $[0, 2T]$ bằng $2$ lần trên $[0, T]$): ' +
        '$$E_y = 2\\int_0^T y^2(t)\\,dt = 2A^4\\left[\\int_0^{T/2} t^2\\,dt + \\int_{T/2}^T (3t - 2T)^2\\,dt\\right]$$' +
        'Tính từng phần:<br>' +
        '• $\\int_0^{T/2} t^2\\,dt = \\frac{T^3}{24}$.<br>' +
        '• Đặt $u = 3t - 2T$ ($du = 3dt$, cận từ $-T/2$ đến $+T$): $\\int_{T/2}^T (3t-2T)^2\\,dt = \\frac{1}{3}\\left[\\frac{u^3}{3}\\right]_{-T/2}^{T} = \\frac{1}{9}\\left(T^3 + \\frac{T^3}{8}\\right) = \\frac{T^3}{8}$.<br>' +
        'Cộng lại: ' +
        '$$E_y = 2A^4\\left(\\frac{T^3}{24} + \\frac{3T^3}{24}\\right) = 2A^4 \\cdot \\frac{4T^3}{24} = \\mathbf{\\frac{A^4 T^3}{3}}$$</li>' +
        '</ol>',
      generalMethod: 'Các bước chuẩn giải bài bộ lọc phối hợp cho xung ghép $2$ mức bất kỳ: (1) Vẽ cẩn thận $h(t) = s(T-t)$ (kiểm tra lại trường hợp xung lẻ như Manchester thì $h(t) = -s(t)$); (2) Tìm tất cả các mốc gãy của tích chập (gồm $0, T/2, T, 3T/2, 2T$) rồi tính trên $[0, T]$; (3) Dùng tính đối xứng chẵn quanh $t = T$ ($y(2T-t) = y(t)$) cho nửa $[T, 2T]$ — vừa nhanh gấp đôi vừa đảm bảo tính liên tục; (4) Luôn kiểm tra chéo $\\max y(t) = y(T) = E_s$!'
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
      approach: 'Bài toán nối liền toàn bộ mô hình <strong>Phát → Bộ lọc phối hợp → Lấy mẫu → Quyết định</strong> trên kênh không nhiễu. Vì bộ lọc phối hợp chuẩn hóa theo hàm cơ sở $b_1(t) = \\frac{1}{\\sqrt{T}}P_T(t)$ (tức $h(t) = \\frac{1}{\\sqrt{T}}P_T(t)$), tích chập với chuỗi xung đầu vào có thể tính siêu gọn bằng tính tuyến tính: mỗi ký hiệu đóng góp $1$ xung tam giác $g(t) = \\frac{1}{T}(P_T * P_T)(t)$ nhân biên độ $\\pm\\sqrt{T}$!',
      solutionHtml:
        '<ol>' +
        '<li><strong>a) Gán nhãn &amp; dạng sóng truyền $s(t)$:</strong><br>' +
        '$m = 2 \\implies k = 1, T = T_b$. Quy ước: $1 \\leftrightarrow s_1(t) = +P_T(t)$, $0 \\leftrightarrow s_2(t) = -P_T(t)$.<br>' +
        'Với $\\underline{u}_T = (1, 0, 1, 0, 1, 0)$ trên $[0, 6T)$: sóng phát luân phiên $+1$ trên $[0,T), [2T,3T), [4T,5T)$ và $-1$ trên $[T,2T), [3T,4T), [5T,6T)$. Viết gọn: $s(t) = \\sum_{i=0}^5 a_i P_T(t - iT)$ với $a = (+1, -1, +1, -1, +1, -1)$.</li>' +
        '<li><strong>b) Xác định bộ lọc phối hợp $h(t)$:</strong><br>' +
        'Cơ sở trực chuẩn 1D: $b_1(t) = \\frac{1}{\\sqrt{T}}P_T(t)$ ($E_{b_1} = 1$). Đáp ứng xung bộ lọc phối hợp nhân quả: ' +
        '$$h(t) = b_1(T - t) = \\frac{1}{\\sqrt{T}}P_T(t)$$</li>' +
        '<li><strong>c) Đầu ra $y(t) = (s * h)(t)$:</strong><br>' +
        'Theo tính tuyến tính của tích chập: ' +
        '$$y(t) = \\sum_{i=0}^5 a_i \\cdot \\frac{1}{\\sqrt{T}}(P_T * P_T)(t - iT) = \\sum_{i=0}^5 a_i\\sqrt{T}\\,\\Lambda\\!\\left(\\frac{t - (i+1)T}{T}\\right)$$' +
        'trong đó $\\Lambda(u) = \\max(1 - |u|, 0)$ là xung tam giác đơn vị rộng $2T$, đỉnh $1$ tại $u = 0$ (tức $t = (i+1)T$).<br>' +
        'Vì tổng các xung tuyến tính từng đoạn luôn tuyến tính từng đoạn, chỉ cần nối thẳng các giá trị tại các mốc $t = 0, T, 2T, \\dots, 7T$:<br>' +
        '$(0,\\ 0) \\to (T,\\ +\\sqrt{T}) \\to (2T,\\ -\\sqrt{T}) \\to (3T,\\ +\\sqrt{T}) \\to (4T,\\ -\\sqrt{T}) \\to (5T,\\ +\\sqrt{T}) \\to (6T,\\ -\\sqrt{T}) \\to (7T,\\ 0)$.</li>' +
        '<li><strong>d) Kiểm chứng lấy mẫu tại $t = (i+1)T$ ($i = 0, \\dots, 5$):</strong><br>' +
        'Thay $t = (i+1)T$ vào tổng trên, ta có $\\Lambda(i - k) = \\delta_{i,k}$ (triệt tiêu hoàn toàn ISI!): ' +
        '$$\\rho_1[i] = y\\big((i+1)T\\big) = a_i\\sqrt{T} = (+\\sqrt{T},\\ -\\sqrt{T},\\ +\\sqrt{T},\\ -\\sqrt{T},\\ +\\sqrt{T},\\ -\\sqrt{T})$$' +
        'So sánh với ngưỡng quyết định tối ưu $\\gamma = 0$: mẫu $&gt; 0 \\implies \\hat{u}_i = 1$; mẫu $&lt; 0 \\implies \\hat{u}_i = 0$. Thu được $\\hat{\\underline{u}} = (1, 0, 1, 0, 1, 0) \\equiv \\underline{u}_T$ (khôi phục chính xác 100%)!</li>' +
        '</ol>',
      generalMethod: 'Khi vẽ đầu ra bộ lọc phối hợp cho chuỗi $N$ xung chữ nhật liên tiếp: (1) Dùng tính tuyến tính $y(t) = \\sum_{i=0}^{N-1} a_i g(t - iT)$ thay vì tính tích phân cho cả chuỗi!; (2) Với $P_T * P_T$, $y(t)$ là đường gấp khúc nối thẳng các điểm $(0,0),\\ ((i+1)T,\\ a_i\\cdot c),\\ ((N+1)T, 0)$ (trong đó $c = \\sqrt{T}$ nếu $h = b_1(T-t)$ hoặc $c = T$ nếu $h = P_T(T-t)$); (3) Lấy mẫu tại $t = (i+1)T$ so với ngưỡng trung điểm hai mức để khôi phục chuỗi bit.'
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
      approach: 'Đây là bài kinh điển của <strong>Dạng 7 — Gán nhãn Gray &amp; BER/SER tiệm cận</strong> (Mục 8.3). Hai công thức trụ cột với AWGN chuẩn $\\mathcal{N}(0, N_0/2)$ mỗi chiều là: $\\widetilde{P}_s \\approx \\frac{1}{2}A_{\\min}\\mathrm{erfc}\\!\\left(\\frac{d_{\\min}}{2\\sqrt{N_0}}\\right)$ và $\\widetilde{P}_b \\approx \\frac{1}{2k}w_{\\min}\\mathrm{erfc}\\!\\left(\\frac{d_{\\min}}{2\\sqrt{N_0}}\\right)$. Ở câu (c), đổi nhãn không hề làm thay đổi vị trí hình học nên SER giữ nguyên, chỉ có trọng số Hamming trung bình $w_{\\min}$ tăng lên!',
      solutionHtml:
        '<ol>' +
        '<li><strong>a) Gán nhãn Gray (hai điểm kề nhau trên vòng tròn khác nhau đúng $1$ bit):</strong><br>' +
        '$s_0(45^\\circ) \\leftrightarrow$ <code>00</code>,&nbsp; $s_1(135^\\circ) \\leftrightarrow$ <code>01</code>,&nbsp; $s_2(225^\\circ) \\leftrightarrow$ <code>11</code>,&nbsp; $s_3(315^\\circ) \\leftrightarrow$ <code>10</code>.<br>' +
        'Kiểm tra đủ $4$ cạnh: $d_H(00,01)=1,\\ d_H(01,11)=1,\\ d_H(11,10)=1,\\ d_H(10,00)=1$ ✓!</li>' +
        '<li><strong>b) Tính SER và BER tiệm cận ($E_b/N_0 \\to \\infty$, nhiễu chuẩn $\\sigma^2 = N_0/2$):</strong><br>' +
        '• Bốn điểm tạo thành hình vuông nội tiếp đường tròn bán kính $R$ (tọa độ $(\\pm R/\\sqrt{2}, \\pm R/\\sqrt{2})$), nên cạnh hình vuông là: ' +
        '$$d_{\\min} = \\frac{R}{\\sqrt{2}} - \\left(-\\frac{R}{\\sqrt{2}}\\right) = R\\sqrt{2}$$' +
        '• Mỗi điểm có đúng $2$ láng giềng gần nhất cách $d_{\\min}$ (bỏ qua điểm đối diện cách $2R &gt; d_{\\min}$): $A_{\\min} = 2$.<br>' +
        '• Do gán nhãn Gray, mỗi láng giềng gần nhất chỉ khác $1$ bit: $w_{\\min} = 1 + 1 = 2$ (và $k = \\log_2 4 = 2$).<br>' +
        '• Thay vào công thức tiệm cận: ' +
        '$$P_s(e) \\approx \\frac{A_{\\min}}{2}\\mathrm{erfc}\\!\\left(\\frac{d_{\\min}}{2\\sqrt{N_0}}\\right) = \\mathrm{erfc}\\!\\left(\\frac{R\\sqrt{2}}{2\\sqrt{N_0}}\\right) = \\mathbf{\\mathrm{erfc}\\!\\left(\\frac{R}{\\sqrt{2N_0}}\\right)}$$' +
        '$$P_b(e) \\approx \\frac{w_{\\min}}{2k}\\mathrm{erfc}\\!\\left(\\frac{d_{\\min}}{2\\sqrt{N_0}}\\right) = \\frac{2}{4}\\mathrm{erfc}\\!\\left(\\frac{R}{\\sqrt{2N_0}}\\right) = \\mathbf{\\frac{1}{2}\\mathrm{erfc}\\!\\left(\\frac{R}{\\sqrt{2N_0}}\\right)}$$' +
        '<em>Kiểm chứng theo $E_b$:</em> $E_s = R^2 = 2E_b \\implies \\frac{R}{\\sqrt{2N_0}} = \\sqrt{\\frac{E_b}{N_0}} \\implies P_b \\approx \\frac{1}{2}\\mathrm{erfc}(\\sqrt{E_b/N_0})$ (khớp chính xác QPSK!).</li>' +
        '<li><strong>c) Đổi chỗ nhãn giữa $s_2$ và $s_3$ ($s_2 \\leftrightarrow 10,\\ s_3 \\leftrightarrow 11$):</strong><br>' +
        '• <strong>SER:</strong> Vị trí các điểm trên mặt phẳng không thay đổi $\\implies d_{\\min}$ và $A_{\\min}$ giữ nguyên $\\implies$ <strong>SER không đổi</strong>.<br>' +
        '• <strong>BER:</strong> Tính trọng số Hamming $w_i$ tới $2$ láng giềng gần nhất cho từng điểm:<br>' +
        '&nbsp;&nbsp;$s_0(00)$ kề $s_1(01)$ [$d_H=1$] và $s_3(11)$ [$d_H=2$] $\\implies w_0 = 3$.<br>' +
        '&nbsp;&nbsp;$s_1(01)$ kề $s_0(00)$ [$d_H=1$] và $s_2(10)$ [$d_H=2$] $\\implies w_1 = 3$.<br>' +
        '&nbsp;&nbsp;$s_2(10)$ kề $s_1(01)$ [$d_H=2$] và $s_3(11)$ [$d_H=1$] $\\implies w_2 = 3$.<br>' +
        '&nbsp;&nbsp;$s_3(11)$ kề $s_2(10)$ [$d_H=1$] và $s_0(00)$ [$d_H=2$] $\\implies w_3 = 3$.<br>' +
        'Trung bình $\\overline{w}_{\\min} = 3 \\implies P_b(e) \\approx \\frac{3}{2\\cdot 2}\\mathrm{erfc}\\!\\left(\\frac{R}{\\sqrt{2N_0}}\\right) = \\mathbf{\\frac{3}{4}\\mathrm{erfc}\\!\\left(\\frac{R}{\\sqrt{2N_0}}\\right)}$ (<strong>BER tăng $1.5$ lần</strong>, tức $+50\\%$!).</li>' +
        '</ol>',
      generalMethod: 'Khi gặp bài đổi nhãn Gray trong đề thi: (1) Khẳng định ngay <strong>SER không đổi</strong> (vì SER chỉ phụ thuộc hình học $d_{\\min}, A_{\\min}$); (2) Lập bảng liệt kê ĐỦ $m$ điểm và tính tổng $d_H$ tới các láng giềng cách $d_{\\min}$ cho <em>từng điểm một</em> (không đoán từ 1 điểm duy nhất!); (3) Lấy trung bình $\\overline{w}_{\\min} = \\frac{1}{m}\\sum_{i=0}^{m-1} w_i$ rồi thay vào $P_b \\approx \\frac{\\overline{w}_{\\min}}{2k}\\mathrm{erfc}\\!\\left(\\frac{d_{\\min}}{2\\sqrt{N_0}}\\right)$.'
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
      approach: 'Bài toán cực kỳ đắt giá vì chỉ ra một lỗi phổ biến (xuất hiện ngay trong tài liệu PDF Ôn tập!): khi đổi chỗ chỉ $2$ nhãn liền kề trên vòng tròn $8$-PSK, các điểm khác nhau trên chòm sao sẽ có <strong>số bit sai không đều</strong> ($w_i = 2$ hoặc $w_i = 3$). Do đó bắt buộc phải tính $\\overline{w}_{\\min}$ <strong>trung bình trên cả $8$ điểm</strong> thay vì lấy mỗi điểm $s_0$!',
      solutionHtml:
        '<ol>' +
        '<li><strong>a) Gán nhãn Gray 3-bit vòng tròn:</strong><br>' +
        '$s_0(0^\\circ)\\leftrightarrow$ <code>000</code>, $s_1(45^\\circ)\\leftrightarrow$ <code>001</code>, $s_2(90^\\circ)\\leftrightarrow$ <code>011</code>, $s_3(135^\\circ)\\leftrightarrow$ <code>010</code>, $s_4(180^\\circ)\\leftrightarrow$ <code>110</code>, $s_5(225^\\circ)\\leftrightarrow$ <code>111</code>, $s_6(270^\\circ)\\leftrightarrow$ <code>101</code>, $s_7(315^\\circ)\\leftrightarrow$ <code>100</code>.</li>' +
        '<li><strong>b) SER và BER tiệm cận với nhãn Gray:</strong><br>' +
        '• Khoảng cách dây cung giữa $2$ điểm kề (góc ở tâm $\\theta = 2\\pi/8 = \\pi/4$): ' +
        '$$d_{\\min} = 2R\\sin\\!\\left(\\frac{\\pi}{8}\\right) = R\\sqrt{2(1 - \\cos\\tfrac{\\pi}{4})} = R\\sqrt{2 - \\sqrt{2}}$$' +
        '• Mỗi điểm có $A_{\\min} = 2$ láng giềng kề nhau, mỗi cạnh Gray có $d_H = 1 \\implies w_{\\min} = 2$; $k = \\log_2 8 = 3$.<br>' +
        '• Thay vào công thức tiệm cận (nhiễu $\\sigma^2 = N_0/2$): ' +
        '$$P_s(e) \\approx \\frac{2}{2}\\mathrm{erfc}\\!\\left(\\frac{d_{\\min}}{2\\sqrt{N_0}}\\right) = \\mathbf{\\mathrm{erfc}\\!\\left(\\frac{R}{2}\\sqrt{\\frac{2-\\sqrt{2}}{N_0}}\\right)}$$' +
        '$$P_b(e) \\approx \\frac{w_{\\min}}{2k}\\mathrm{erfc}\\!\\left(\\frac{d_{\\min}}{2\\sqrt{N_0}}\\right) = \\mathbf{\\frac{1}{3}\\mathrm{erfc}\\!\\left(\\frac{R}{2}\\sqrt{\\frac{2-\\sqrt{2}}{N_0}}\\right)}$$</li>' +
        '<li><strong>c) Đổi chỗ nhãn $s_6$ và $s_7$ ($s_6 \\leftrightarrow 100,\\ s_7 \\leftrightarrow 101$):</strong><br>' +
        '• <strong>SER không đổi</strong> vì hình học chòm sao giữ nguyên.<br>' +
        '• Xét từng cạnh vòng tròn mới:<br>' +
        '&nbsp;&nbsp;– Cạnh $(s_5, s_6) = (111, 100)$: $d_H = \\mathbf{2}$ (hỏng!).<br>' +
        '&nbsp;&nbsp;– Cạnh $(s_6, s_7) = (100, 101)$: $d_H = 1$ (vẫn đúng!).<br>' +
        '&nbsp;&nbsp;– Cạnh $(s_7, s_0) = (101, 000)$: $d_H = \\mathbf{2}$ (hỏng!).<br>' +
        '&nbsp;&nbsp;– $5$ cạnh còn lại $(s_0,s_1), (s_1,s_2), (s_2,s_3), (s_3,s_4), (s_4,s_5)$ đều có $d_H = 1$.<br>' +
        '• Tổng trọng số từng điểm: $s_0, s_5, s_6, s_7$ mỗi điểm chạm $1$ cạnh hỏng nên $w_i = 1 + 2 = 3$; bốn điểm $s_1, s_2, s_3, s_4$ giữ nguyên $w_i = 1 + 1 = 2$.<br>' +
        '• <strong>Trung bình trên cả $8$ điểm (đồng xác suất):</strong> ' +
        '$$\\overline{w}_{\\min} = \\frac{4\\cdot 2 + 4\\cdot 3}{8} = \\frac{20}{8} = \\mathbf{2.5}$$' +
        '$$P_b(e) \\approx \\frac{\\overline{w}_{\\min}}{2k}\\mathrm{erfc}\\!\\left(\\frac{d_{\\min}}{2\\sqrt{N_0}}\\right) = \\frac{2.5}{6}\\mathrm{erfc}(\\dots) = \\mathbf{\\frac{5}{12}\\mathrm{erfc}\\!\\left(\\frac{R}{2}\\sqrt{\\frac{2-\\sqrt{2}}{N_0}}\\right)}$$' +
        '<span class="badge badge-danger">Đính chính PDF p.28</span> File PDF chỉ tính riêng $w_0 = 3$ tại $s_0$ nên kết luận nhầm $P_b \\approx \\frac{1}{2}\\mathrm{erfc}(\\dots)$. Kết quả chính xác phải là $\\frac{5}{12}\\mathrm{erfc}(\\dots)$ (tăng từ $\\frac{4}{12}$ lên $\\frac{5}{12}$, tức tăng $25\\%$!).</li>' +
        '</ol>',
      generalMethod: 'Mẹo tính siêu tốc và chính xác tuyệt đối $\\overline{w}_{\\min}$ cho chòm sao đều $m$-PSK: mỗi cạnh kề được đếm đúng $2$ lần (1 lần cho mỗi đầu mút), nên $\\overline{w}_{\\min} = \\frac{2}{m}\\sum_{\\text{mọi cạnh }e} d_H(e)$! Thử ngay ở câu (c): có $6$ cạnh $d_H=1$ và $2$ cạnh $d_H=2 \\implies \\sum d_H = 6 + 4 = 10 \\implies \\overline{w}_{\\min} = \\frac{2\\times 10}{8} = 2.5$ — chỉ 1 dòng!'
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
      approach: '<strong>Bẫy đề thi kinh điển!</strong> Ở kênh AWGN chuẩn phương sai mỗi chiều là $\\sigma^2 = N_0/2$, nhưng bài này cho thẳng $n \\sim \\mathcal{N}(0, \\mathbf{N_0})$ (tức $\\sigma^2 = N_0$, gấp đôi bình thường!). Mọi bài xác suất lỗi đều phải xuất phát từ công thức gốc theo $\\sigma$: $\\Pr(n &gt; a) = \\frac{1}{2}\\mathrm{erfc}\\!\\left(\\frac{a}{\\sqrt{2}\\,\\sigma}\\right) = Q\\!\\left(\\frac{a}{\\sigma}\\right)$ rồi mới thay $\\sigma$ cụ thể của đề vào!',
      solutionHtml:
        '<ol>' +
        '<li><strong>a) Gán nhãn &amp; dạng sóng $s(t)$:</strong><br>' +
        '$m = 2 \\implies k = 1, T = T_b$. Gán $v_1=(0) \\leftrightarrow s_1(-5P_T)$, $v_2=(1) \\leftrightarrow s_2(+5P_T)$.<br>' +
        'Với $\\underline{u}_T = (1001110010)$ trên $[0, 10T)$: sóng lần lượt nhận mức <strong>$+5, -5, -5, +5, +5, +5, -5, -5, +5, -5$</strong>.</li>' +
        '<li><strong>b) Xác suất lỗi chính xác với $n \\sim \\mathcal{N}(0, N_0)$:</strong><br>' +
        '• Cơ sở trực chuẩn $b_1(t) = \\frac{1}{\\sqrt{T}}P_T(t) \\implies$ vector $\\mathbf{s}_1 = (-5\\sqrt{T}),\\; \\mathbf{s}_2 = (+5\\sqrt{T})$.<br>' +
        '• Miền Voronoi tối ưu (giả thiết đồng xác suất $p_1 = p_2 = 1/2$): biên tại trung điểm $0$, nên $V(s_1) = (-\\infty, 0)$ và $V(s_2) = (0, +\\infty)$.<br>' +
        '• Tính lỗi khi phát $s_1$: $r = -5\\sqrt{T} + n$, giải mã nhầm khi $r &gt; 0 \\iff n &gt; 5\\sqrt{T}$. Tương tự khi phát $s_2$, nhầm khi $n &lt; -5\\sqrt{T}$. Do phân phối Gauss đối xứng: ' +
        '$$P_s(e) = P_b(e) = \\frac{1}{2}\\Pr(n &gt; 5\\sqrt{T}) + \\frac{1}{2}\\Pr(n &lt; -5\\sqrt{T}) = \\Pr(n &gt; 5\\sqrt{T})$$' +
        '• Thay $\\sigma^2 = N_0 \\implies \\sigma = \\sqrt{N_0} \\implies \\sqrt{2}\\,\\sigma = \\sqrt{2N_0}$: ' +
        '$$P_s(e) = P_b(e) = \\int_{5\\sqrt{T}}^{\\infty} \\frac{1}{\\sqrt{2\\pi N_0}}e^{-x^2/(2N_0)}\\,dx = \\mathbf{\\frac{1}{2}\\mathrm{erfc}\\!\\left(\\frac{5\\sqrt{T}}{\\sqrt{2N_0}}\\right)} = Q\\!\\left(5\\sqrt{\\frac{T}{N_0}}\\right)$$</li>' +
        '<li><strong>c) Xác suất lỗi tiệm cận $\\widetilde{P}_e$ &amp; đối chiếu:</strong><br>' +
        'Ta có $d_{\\min} = |5\\sqrt{T} - (-5\\sqrt{T})| = 10\\sqrt{T}$, $A_{\\min} = 1$, $w_{\\min} = 1$, $k = 1$. Dùng công thức tổng quát theo $\\sigma$: ' +
        '$$\\widetilde{P}_s = \\widetilde{P}_b = \\frac{A_{\\min}}{2}\\mathrm{erfc}\\!\\left(\\frac{d_{\\min}}{2\\sqrt{2}\\,\\sigma}\\right) = \\frac{1}{2}\\mathrm{erfc}\\!\\left(\\frac{10\\sqrt{T}}{2\\sqrt{2N_0}}\\right) = \\mathbf{\\frac{1}{2}\\mathrm{erfc}\\!\\left(5\\sqrt{\\frac{T}{2N_0}}\\right)}$$' +
        '<strong>Đối chiếu:</strong> Hai kết quả <strong>trùng khớp 100%</strong> vì với chòm sao chỉ có $2$ điểm, không tồn tại ký hiệu thứ 3 nên cận trên hợp (union bound) chính là xác suất chính xác!</li>' +
        '</ol>',
      generalMethod: 'Khi tính $P_e$ trong bài tập có phương sai nhiễu tùy ý $n \\sim \\mathcal{N}(0, \\sigma^2)$ (ví dụ $\\sigma^2 = N_0, 2N_0, 3N_0,\\dots$): <strong>TUYỆT ĐỐI KHÔNG</strong> học thuộc máy móc mẫu số $2\\sqrt{N_0}$! Hãy luôn dùng công thức tổng quát $\\Pr(n &gt; a) = \\frac{1}{2}\\mathrm{erfc}\\!\\left(\\frac{a}{\\sqrt{2}\\sigma}\\right)$ (với $a = d_{\\min}/2$) rồi mới thế đúng $\\sigma$ đề bài cho!'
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
      approach: 'Bài toán 4-PAM tổng hợp đủ 3 kỹ năng trọng tâm: (a) tính <strong>SER chính xác</strong> bằng cách phân biệt 2 điểm biên (sai $1$ phía) và 2 điểm giữa (sai $2$ phía) với phương sai nhiễu phi chuẩn $\\sigma^2 = 2N_0$; (b) tính <strong>$A_{\\min}, w_{\\min}$ trung bình</strong> cho mã Gray; (c) khử tham số $\\alpha$ theo $E_b$ qua quan hệ $E_s = 5\\alpha^2 = 2E_b$.',
      solutionHtml:
        '<ol>' +
        '<li><strong>a) Tính chính xác $P_s(e)$ với $n \\sim \\mathcal{N}(0, 2N_0)$:</strong><br>' +
        '• Biên Voronoi (đồng xác suất $p_i = 1/4$): nằm tại các trung điểm $-2\\alpha,\\ 0,\\ +2\\alpha$. Bốn miền quyết định là $V_1=(-\\infty, -2\\alpha),\\ V_2=(-2\\alpha, 0),\\ V_3=(0, +2\\alpha),\\ V_4=(+2\\alpha, +\\infty)$.<br>' +
        '• Xác suất lỗi điều kiện từng điểm (khoảng cách tới biên gần nhất đều bằng $\\alpha$):<br>' +
        '&nbsp;&nbsp;– Điểm biên $s_1, s_4$ (chỉ lỗi về $1$ phía): $P(e|s_1) = \\Pr(n &gt; \\alpha)$, $P(e|s_4) = \\Pr(n &lt; -\\alpha) = \\Pr(n &gt; \\alpha)$.<br>' +
        '&nbsp;&nbsp;– Điểm giữa $s_2, s_3$ (lỗi cả $2$ phía): $P(e|s_2) = P(e|s_3) = \\Pr(|n| &gt; \\alpha) = 2\\Pr(n &gt; \\alpha)$.<br>' +
        '• Lấy trung bình: ' +
        '$$P_s(e) = \\frac{1}{4}\\big[1 + 2 + 2 + 1\\big]\\Pr(n &gt; \\alpha) = \\frac{3}{2}\\Pr(n &gt; \\alpha)$$' +
        '• Với $\\sigma^2 = 2N_0 \\implies \\sigma = \\sqrt{2N_0} \\implies \\sqrt{2}\\,\\sigma = 2\\sqrt{N_0}$: ' +
        '$$P_s(e) = \\frac{3}{2}\\cdot\\frac{1}{2}\\mathrm{erfc}\\!\\left(\\frac{\\alpha}{2\\sqrt{N_0}}\\right) = \\mathbf{\\frac{3}{4}\\mathrm{erfc}\\!\\left(\\frac{\\alpha}{2\\sqrt{N_0}}\\right)}$$</li>' +
        '<li><strong>b) Gán nhãn Gray &amp; tính $\\widetilde{P}_s, \\widetilde{P}_b$ tiệm cận:</strong><br>' +
        '• Nhãn Gray dọc theo trục: $s_1(-3\\alpha)\\leftrightarrow$ <code>00</code>, $s_2(-\\alpha)\\leftrightarrow$ <code>01</code>, $s_3(+\\alpha)\\leftrightarrow$ <code>11</code>, $s_4(+3\\alpha)\\leftrightarrow$ <code>10</code>.<br>' +
        '• Thông số: $d_{\\min} = 2\\alpha$; $A_{\\min} = \\frac{1 + 2 + 2 + 1}{4} = \\frac{3}{2}$; $w_{\\min} = \\frac{1 + 2 + 2 + 1}{4} = \\frac{3}{2}$ (mỗi cạnh có $d_H = 1$); $k = \\log_2 4 = 2$.<br>' +
        '• Công thức tiệm cận (chú ý $\\frac{d_{\\min}}{2\\sqrt{2}\\,\\sigma} = \\frac{2\\alpha}{2\\cdot 2\\sqrt{N_0}} = \\frac{\\alpha}{2\\sqrt{N_0}}$): ' +
        '$$\\widetilde{P}_s = \\frac{A_{\\min}}{2}\\mathrm{erfc}\\!\\left(\\frac{\\alpha}{2\\sqrt{N_0}}\\right) = \\mathbf{\\frac{3}{4}\\mathrm{erfc}\\!\\left(\\frac{\\alpha}{2\\sqrt{N_0}}\\right)}, \\qquad \\widetilde{P}_b \\approx \\frac{w_{\\min}}{2k}\\mathrm{erfc}\\!\\left(\\frac{\\alpha}{2\\sqrt{N_0}}\\right) = \\mathbf{\\frac{3}{8}\\mathrm{erfc}\\!\\left(\\frac{\\alpha}{2\\sqrt{N_0}}\\right)}$$</li>' +
        '<li><strong>c) Biểu diễn $P_b(e)$ theo năng lượng mỗi bit $E_b$:</strong><br>' +
        '$$E_s = \\frac{(-3\\alpha)^2 + (-\\alpha)^2 + \\alpha^2 + (3\\alpha)^2}{4} = \\frac{20\\alpha^2}{4} = 5\\alpha^2$$' +
        'Vì $k = 2 \\implies E_b = \\frac{E_s}{2} = \\frac{5}{2}\\alpha^2 \\implies \\alpha = \\sqrt{\\frac{2E_b}{5}}$. Thay vào đối số: ' +
        '$$\\frac{\\alpha}{2\\sqrt{N_0}} = \\frac{1}{2\\sqrt{N_0}}\\sqrt{\\frac{2E_b}{5}} = \\sqrt{\\frac{E_b}{10N_0}}$$' +
        'Vậy: $$P_b(e) \\approx \\mathbf{\\frac{3}{8}\\mathrm{erfc}\\!\\left(\\sqrt{\\frac{E_b}{10N_0}}\\right)}$$' +
        '<em>Kiểm tra đối chiếu:</em> Với nhiễu chuẩn $N_0/2$ (nhỏ hơn $4$ lần bài này!), công thức chuẩn của 4-PAM là $\\frac{3}{8}\\mathrm{erfc}(\\sqrt{2E_b/(5N_0)})$ — chia trong căn cho $4$ ra đúng $\\sqrt{E_b/(10N_0)}$ ✓!</li>' +
        '</ol>',
      generalMethod: 'Công thức tổng quát cho $M$-PAM đối xứng $\\{\\pm\\alpha, \\pm 3\\alpha, \\dots, \\pm(M-1)\\alpha\\}$ với nhiễu bất kỳ $\\sigma^2$: (1) $E_s = \\frac{M^2 - 1}{3}\\alpha^2$ và $E_b = E_s / \\log_2 M$; (2) $A_{\\min} = \\frac{2(M-1)}{M}$, nên $P_s(e) = \\frac{M-1}{M}\\mathrm{erfc}\\!\\left(\\frac{\\alpha}{\\sqrt{2}\\,\\sigma}\\right)$ (chính xác tuyệt đối!); (3) Với mã Gray, $P_b(e) \\approx \\frac{P_s(e)}{\\log_2 M}$; (4) Luôn kiểm tra chéo với trường hợp chuẩn $\\sigma^2 = N_0/2$!'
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
      approach: 'Câu hỏi kiểm tra bản chất giải tích của bộ lọc Raised Cosine (RC, Mục 9.4): ý (a) so sánh trực tiếp giới hạn khi $\\alpha \\to 0$ vs $\\alpha \\to 1$ (đồng thời nêu rõ đánh đổi thực tế giữa băng thông và tốc độ tắt dần!); ý (b) chứng minh $\\hat{x}(nT) = \\delta[n]$ — đặc biệt lưu ý phải xử lý chặt chẽ <strong>điểm kỳ dị $0/0$ tại $2\\alpha n = \\pm 1$</strong> bằng quy tắc L\'Hôpital để không bị mất điểm!',
      solutionHtml:
        '<ol>' +
        '<li><strong>a) So sánh giới hạn $\\alpha \\to 0$ và $\\alpha \\to 1$:</strong><br>' +
        '• Khi $\\alpha \\to 0$: $\\cos(\\alpha\\pi t/T) \\to \\cos(0) = 1$ và $1 - (2\\alpha t/T)^2 \\to 1$ với mọi $t$ hữu hạn. Do đó thừa số thứ hai hội tụ đều về $1$: ' +
        '$$\\lim_{\\alpha\\to 0} \\hat{x}(t) = \\frac{\\sin(\\pi t/T)}{\\pi t/T} \\cdot 1 = x(t)$$' +
        'Trong miền tần số, băng thông $B = \\frac{1+\\alpha}{2T} \\to \\frac{1}{2T}$ (bằng đúng LPF lý tưởng!).<br>' +
        '• Khi $\\alpha \\to 1$: $\\hat{x}(t) \\to \\frac{\\sin(\\pi t/T)}{\\pi t/T}\\frac{\\cos(\\pi t/T)}{1-(2t/T)^2} \\neq x(t)$, băng thông rộng gấp đôi ($B = 1/T$), nhưng đổi lại đuôi xung tắt cực nhanh $\\propto 1/|t|^3$ (giảm nhạy cảm sai lệch đồng bộ jitter).<br>' +
        '<strong>Kết luận:</strong> <strong>$\\alpha \\to 0$</strong> tiệm cận LPF lý tưởng tốt hơn.</li>' +
        '<li><strong>b) Kiểm tra tiêu chuẩn Nyquist không ISI ($\\hat{x}(nT) = \\delta[n]$ với mọi $n\\in\\mathbb{Z}$):</strong><br>' +
        '• <em>Tại $n = 0$ ($t \\to 0$):</em> $\\lim_{t\\to 0}\\frac{\\sin(\\pi t/T)}{\\pi t/T} = 1$ và $\\lim_{t\\to 0}\\frac{\\cos(\\alpha\\pi t/T)}{1-(2\\alpha t/T)^2} = \\frac{1}{1} = 1 \\implies \\hat{x}(0) = \\mathbf{1} \\neq 0$.<br>' +
        '• <em>Tại $n \\in \\mathbb{Z}\\setminus\\{0\\}$ ($t = nT$), trường hợp 1 ($1 - (2\\alpha n)^2 \\neq 0$):</em> tử số $\\sin(\\pi n) = 0$ còn mẫu số khác $0$, nên $\\hat{x}(nT) = 0 \\cdot \\frac{\\cos(\\alpha\\pi n)}{1 - 4\\alpha^2 n^2} = \\mathbf{0}$.<br>' +
        '• <em>Tại $n \\in \\mathbb{Z}\\setminus\\{0\\}$, trường hợp kỳ dị $2\\alpha n = \\pm 1$ (ví dụ $\\alpha = 0.5, n = \\pm 1$):</em> thừa số thứ hai có dạng $0/0$. Áp dụng quy tắc L\'Hôpital (đặt $u = 2\\alpha t/T \\to \\pm 1$): ' +
        '$$\\lim_{u\\to \\pm 1}\\frac{\\cos(\\pi u/2)}{1 - u^2} = \\lim_{u\\to \\pm 1}\\frac{-\\frac{\\pi}{2}\\sin(\\pi u/2)}{-2u} = \\frac{\\pi}{4}$$' +
        'Vì giới hạn này hữu hạn, nhân với $\\frac{\\sin(\\pi n)}{\\pi n} = 0$ vẫn cho $\\hat{x}(nT) = 0 \\cdot \\frac{\\pi}{4} = \\mathbf{0}$!<br>' +
        '<strong>Kết luận:</strong> $\\hat{x}(nT) = \\delta[n]\\;\\forall n\\in\\mathbb{Z} \\implies$ Raised Cosine <strong>thỏa mãn hoàn toàn</strong> tiêu chuẩn Nyquist với mọi $\\alpha \\in [0, 1]$!</li>' +
        '</ol>',
      generalMethod: 'Khi chứng minh bất kỳ xung dạng tích $\\hat{x}(t) = \\mathrm{sinc}(t/T)\\cdot g(t)$ thỏa mãn Nyquist: (1) Kiểm tra $t \\to 0$ được $1$; (2) Với $t = nT$ ($n\\neq 0$), chỉ cần chỉ ra $g(nT)$ <em>luôn hữu hạn</em> (bắt buộc xét cả nghiệm của mẫu số của $g(t)$ bằng L\'Hôpital — đây là chỗ ăn điểm tuyệt đối khi chấm thi!); (3) Kết luận $\\hat{x}(nT) = \\delta[n]$.'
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
      approach: 'Bài toán tổng hợp kiến thức Ch.3 (vẽ sóng BPSK), Ch.4 (năng lượng và cơ sở trực chuẩn sóng mang) và Ch.7/11 (xác suất lỗi với phương sai nhiễu phi chuẩn $\\sigma^2 = 3N_0$). Chú ý $\\cos(2\\pi f_0 t - \\pi) = -\\cos(2\\pi f_0 t)$ và $f_0 = R_b = 1/T$ nghĩa là mỗi bit chứa đúng $1$ chu kỳ sóng mang.',
      solutionHtml:
        '<ol>' +
        '<li><strong>a) Năng lượng mỗi ký hiệu trên $T = 1/f_0$:</strong><br>' +
        'Vì $\\cos(2\\pi f_0 t - \\pi) = -\\cos(2\\pi f_0 t)$, cả hai tín hiệu có cùng bình phương biên độ: ' +
        '$$E(s_1) = E(s_2) = \\int_0^T 25\\cos^2(2\\pi f_0 t)\\,dt = \\frac{25}{2}\\int_0^T\\big(1 + \\cos(4\\pi f_0 t)\\big)\\,dt = \\mathbf{\\frac{25T}{2}}$$' +
        '(Do $f_0 T = 1 \\implies \\sin(4\\pi) = 0$.) Vì $k = 1$, $E_s = E_b = 12.5T$.</li>' +
        '<li><strong>b) Mô tả vẽ dạng sóng cho $\\underline{u}_T = 101010\\dots$:</strong><br>' +
        'Vì $m = 2 \\implies k = 1, T = T_b = 1/R_b = 1/f_0$, mỗi bit chiếm đúng $1$ chu kỳ sóng mang. Gán $1 \\leftrightarrow s_1 (+5\\cos)$, $0 \\leftrightarrow s_2 (-5\\cos)$:<br>' +
        '• Các ô lẻ $[0,T), [2T,3T), [4T,5T)$ (bit <code>1</code>): $1$ chu kỳ $+5\\cos(2\\pi f_0 t)$ (bắt đầu tại $+5$, xuống $-5$, về $+5$).<br>' +
        '• Các ô chẵn $[T,2T), [3T,4T), [5T,6T)$ (bit <code>0</code>): $1$ chu kỳ $-5\\cos(2\\pi f_0 t)$ (nhảy pha $180^\\circ$ xuống $-5$, lên $+5$, về $-5$).</li>' +
        '<li><strong>c) Tính $P_s(e), P_b(e)$ khi nhiễu có phương sai $\\sigma^2 = 3N_0$:</strong><br>' +
        '• Cơ sở trực chuẩn $b_1(t) = \\sqrt{\\frac{2}{T}}P_T(t)\\cos(2\\pi f_0 t) \\implies$ hai điểm tín hiệu $\\mathbf{s}_1 = \\left(+5\\sqrt{\\frac{T}{2}}\\right)$ và $\\mathbf{s}_2 = \\left(-5\\sqrt{\\frac{T}{2}}\\right)$.<br>' +
        '• Biên Voronoi tối ưu tại $0$ (đồng xác suất), khoảng cách đến biên là $a = 5\\sqrt{\\frac{T}{2}}$ (tương đương $d_{\\min} = 10\\sqrt{T/2}$).<br>' +
        '• Với $\\sigma^2 = 3N_0 \\implies \\sigma = \\sqrt{3N_0} \\implies \\sqrt{2}\\,\\sigma = \\sqrt{6N_0}$: ' +
        '$$P_s(e) = P_b(e) = \\Pr\\!\\left(n_1 &gt; 5\\sqrt{\\frac{T}{2}}\\right) = \\frac{1}{2}\\mathrm{erfc}\\!\\left(\\frac{5\\sqrt{T/2}}{\\sqrt{6N_0}}\\right) = \\mathbf{\\frac{1}{2}\\mathrm{erfc}\\!\\left(\\frac{5}{2}\\sqrt{\\frac{T}{3N_0}}\\right)} = Q\\!\\left(5\\sqrt{\\frac{T}{6N_0}}\\right)$$' +
        '<em>Kiểm tra theo $E_b$:</em> Vì $E_b = 25T/2$, ta có $\\sqrt{\\frac{E_b}{2\\sigma^2}} = \\sqrt{\\frac{25T/2}{6N_0}} = \\frac{5}{2}\\sqrt{\\frac{T}{3N_0}}$ ✓!</li>' +
        '</ol>',
      generalMethod: 'Với bài BPSK thông dải bất kỳ $s_{1,2} = \\pm A P_T(t)\\cos(2\\pi f_0 t)$ chịu nhiễu $n \\sim \\mathcal{N}(0, \\sigma^2)$: (1) Tính nhanh $E_b = E_s = A^2 T / 2$ (nhớ kiểm tra $2f_0 T \\in \\mathbb{Z}^+$); (2) Luôn dùng đẳng thức kiểm tra vàng $P_b = \\frac{1}{2}\\mathrm{erfc}\\!\\left(\\sqrt{\\frac{E_b}{2\\sigma^2}}\\right)$ — khi $\\sigma^2 = N_0/2$ quay về $\\frac{1}{2}\\mathrm{erfc}(\\sqrt{E_b/N_0})$, khi $\\sigma^2 = 3N_0$ ra $\\frac{1}{2}\\mathrm{erfc}(\\sqrt{E_b/(6N_0)})$!'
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
      approach: 'Chòm sao chữ nhật $4$ điểm là dạng tổng quát của QPSK (khi $\\alpha = \\beta$). Vì hai thành phần nhiễu $(n_{\\mathrm{Re}}, n_{\\mathrm{Im}})$ độc lập thống kê và các miền Voronoi là $4$ góc phần tư hình chữ nhật tách biến hoàn toàn, cách tính <strong>chính xác tuyệt đối</strong> không phải dùng union bound mà là lấy <strong>$P_s(e) = 1 - P_s(\\text{đúng})$</strong> với $P_s(\\text{đúng}) = P(\\text{đúng trục Re})\\cdot P(\\text{đúng trục Im})$!',
      solutionHtml:
        '<ol>' +
        '<li><strong>a) Năng lượng ký hiệu $E_s$ và năng lượng bit $E_b$:</strong><br>' +
        'Cả $4$ điểm đều có bình phương khoảng cách đến gốc là $\\|\\mathbf{s}_i\\|^2 = (\\pm\\alpha)^2 + (\\pm\\beta)^2 = \\alpha^2 + \\beta^2$, nên: ' +
        '$$E_s = \\mathbf{\\alpha^2 + \\beta^2}$$' +
        'Vì $m = 4 = 2^2 \\implies k = 2$ bit/ký hiệu: ' +
        '$$E_b = \\frac{E_s}{2} = \\mathbf{\\frac{\\alpha^2 + \\beta^2}{2}}$$</li>' +
        '<li><strong>b) Gán nhãn Gray (hai điểm kề theo cạnh ngang hoặc dọc khác đúng $1$ bit):</strong><br>' +
        '$s_1(\\alpha, \\beta) \\leftrightarrow$ <code>00</code>,&nbsp; $s_2(-\\alpha, \\beta) \\leftrightarrow$ <code>01</code>,&nbsp; $s_3(-\\alpha, -\\beta) \\leftrightarrow$ <code>11</code>,&nbsp; $s_4(\\alpha, -\\beta) \\leftrightarrow$ <code>10</code>.<br>' +
        '<em>Ý nghĩa thực tế:</em> Bit thứ nhất quyết định nửa mặt phẳng trên/dưới (trục Im), bit thứ hai quyết định nửa mặt phẳng phải/trái (trục Re) — hai bit tách độc lập!</li>' +
        '<li><strong>c) Tính chính xác xác suất lỗi ký hiệu $P_s(e)$:</strong><br>' +
        '• Miền Voronoi là $4$ góc phần tư (ví dụ $\\mathcal{V}(s_1) = \\{(x,y) : x &gt; 0,\\ y &gt; 0\\}$).<br>' +
        '• Giả sử phát $s_1 = (\\alpha, \\beta)$, thu được $\\mathbf{r} = (\\alpha + n_{\\mathrm{Re}},\\; \\beta + n_{\\mathrm{Im}})$. Ký hiệu được giải mã ĐÚNG khi cả hai tọa độ đều đúng dấu:<br>' +
        '&nbsp;&nbsp;$\\alpha + n_{\\mathrm{Re}} &gt; 0 \\iff n_{\\mathrm{Re}} &gt; -\\alpha$, có xác suất $P_{\\mathrm{Re}} = 1 - \\Pr(n_{\\mathrm{Re}} &lt; -\\alpha) = 1 - \\frac{1}{2}\\mathrm{erfc}\\!\\left(\\frac{\\alpha}{\\sqrt{N_0}}\\right)$.<br>' +
        '&nbsp;&nbsp;$\\beta + n_{\\mathrm{Im}} &gt; 0 \\iff n_{\\mathrm{Im}} &gt; -\\beta$, có xác suất $P_{\\mathrm{Im}} = 1 - \\frac{1}{2}\\mathrm{erfc}\\!\\left(\\frac{\\beta}{\\sqrt{N_0}}\\right)$.<br>' +
        '(Lưu ý $\\sigma^2 = N_0/2 \\implies \\sqrt{2}\\,\\sigma = \\sqrt{N_0}$.)<br>' +
        '• Do $n_{\\mathrm{Re}}$ và $n_{\\mathrm{Im}}$ độc lập thống kê (và do đối xứng, $P(\\text{đúng}|s_i)$ như nhau cho cả 4 điểm): ' +
        '$$P_s(\\text{đúng}) = P_{\\mathrm{Re}} \\cdot P_{\\mathrm{Im}} = \\left[1 - \\frac{1}{2}\\mathrm{erfc}\\!\\left(\\frac{\\alpha}{\\sqrt{N_0}}\\right)\\right]\\left[1 - \\frac{1}{2}\\mathrm{erfc}\\!\\left(\\frac{\\beta}{\\sqrt{N_0}}\\right)\\right]$$' +
        '• Lấy biến cố đối thu công thức <strong>chính xác tuyệt đối</strong>: ' +
        '$$P_s(e) = 1 - P_s(\\text{đúng}) = \\mathbf{1 - \\left[1 - \\frac{1}{2}\\mathrm{erfc}\\!\\left(\\frac{\\alpha}{\\sqrt{N_0}}\\right)\\right]\\left[1 - \\frac{1}{2}\\mathrm{erfc}\\!\\left(\\frac{\\beta}{\\sqrt{N_0}}\\right)\\right]}$$' +
        '<em>Kiểm tra đặc biệt:</em> Khi $\\alpha = \\beta = \\sqrt{E_b}$, trở về đúng công thức QPSK: $P_s = \\mathrm{erfc}(\\sqrt{E_b/N_0}) - \\frac{1}{4}\\mathrm{erfc}^2(\\sqrt{E_b/N_0})$ ✓!</li>' +
        '</ol>',
      generalMethod: 'Mẹo giải chính xác $P_s(e)$ cho mọi chòm sao <strong>tích Descartes</strong> (QPSK, chữ nhật 4 điểm, $M$-QAM vuông): luôn tách thành $2$ hệ $1$ chiều độc lập dọc trục I và trục Q, tính xác suất <em>giải mã đúng</em> $P_c = P_{c,I}\\cdot P_{c,Q}$, rồi mới lấy $P_s(e) = 1 - P_c$. Tránh cộng trực tiếp $P_{e,I} + P_{e,Q}$ vì sẽ đếm trùng vùng lỗi góc chéo (nhỏ hơn $\\frac{1}{4}\\mathrm{erfc}(\\alpha)\\mathrm{erfc}(\\beta)$)!'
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
      approach: 'Bài tự luận rút gọn của Đề Ôn tập (tiền đề trực tiếp cho câu CK 2024.1 bên dưới!). Hai tín hiệu đề cho có biên độ đều $A$ và nằm trên $\\sin$ và $-\\cos$. Giả thiết $2f_0 T \\in \\mathbb{Z}^+$ giúp cả hai có năng lượng $A^2 T/2$ và trực giao nhau trên $[0, T)$, nên cơ sở trực chuẩn thu ngay bằng cách chuẩn hóa từng hàm một.',
      solutionHtml:
        '<ol>' +
        '<li><strong>a) Xây dựng cơ sở trực chuẩn (giả thiết $2f_0 T \\in \\mathbb{Z}^+$ hoặc $f_0 \\gg 1/T$):</strong><br>' +
        '• <em>Từ $s_1(t) = AP_T(t)\\sin(2\\pi f_0 t)$:</em> ' +
        '$$E(s_1) = \\int_0^T A^2\\sin^2(2\\pi f_0 t)\\,dt = \\frac{A^2}{2}\\int_0^T(1 - \\cos(4\\pi f_0 t))\\,dt = \\frac{A^2 T}{2}$$' +
        'Chuẩn hóa (giả sử $A &gt; 0$): $b_1(t) = \\frac{s_1(t)}{\\sqrt{E(s_1)}} = \\mathbf{\\sqrt{\\frac{2}{T}}P_T(t)\\sin(2\\pi f_0 t)}$.<br>' +
        '• <em>Từ $s_2(t) = -AP_T(t)\\cos(2\\pi f_0 t)$:</em> kiểm tra tích vô hướng: ' +
        '$$\\langle s_2, b_1\\rangle = -A\\sqrt{\\frac{2}{T}}\\int_0^T \\frac{\\sin(4\\pi f_0 t)}{2}\\,dt = -A\\sqrt{\\frac{2}{T}}\\left[\\frac{1-\\cos(4\\pi f_0 T)}{8\\pi f_0}\\right] = 0$$' +
        'Năng lượng $E(s_2) = \\frac{A^2 T}{2} \\implies b_2(t) = \\frac{s_2(t)}{\\sqrt{E(s_2)}} = \\mathbf{-\\sqrt{\\frac{2}{T}}P_T(t)\\cos(2\\pi f_0 t)}$.<br>' +
        'Vậy $\\mathcal{B} = \\{b_1(t),\\; b_2(t)\\}$ ($d = 2$).</li>' +
        '<li><strong>b) Biểu diễn dạng vector:</strong> ' +
        '$$\\mathbf{s}_1 = \\begin{pmatrix} A\\sqrt{T/2} \\\\ 0 \\end{pmatrix}, \\qquad \\mathbf{s}_2 = \\begin{pmatrix} 0 \\\\ A\\sqrt{T/2} \\end{pmatrix}$$</li>' +
        '<li><strong>c) Đồ thị không gian Euclid $\\mathbb{R}^2$:</strong><br>' +
        'Hệ trục trực giao $(b_1, b_2)$ với gốc $O(0,0)$: $\\mathbf{s}_1$ nằm trên tia dương trục $b_1$ cách gốc $R = A\\sqrt{T/2}$; $\\mathbf{s}_2$ nằm trên tia dương trục $b_2$ cách gốc $R = A\\sqrt{T/2}$. Khoảng cách $d(\\mathbf{s}_1, \\mathbf{s}_2) = R\\sqrt{2} = A\\sqrt{T}$ (đây là chòm sao trực giao 2 chiều, khác BPSK đối cực!).</li>' +
        '<li><strong>d) Không gian tín hiệu $S$:</strong> ' +
        '$$S = \\mathrm{span}\\{b_1(t), b_2(t)\\} = \\{\\alpha_1 b_1(t) + \\alpha_2 b_2(t) \\mid \\alpha_1, \\alpha_2 \\in \\mathbb{R}\\}$$</li>' +
        '<li><strong>e) Năng lượng $E_s$ và $E_b$:</strong><br>' +
        'Hai điểm có cùng năng lượng $E_1 = E_2 = \\frac{A^2 T}{2} \\implies E_s = \\mathbf{\\frac{A^2 T}{2}}$. Vì $m = 2 \\implies k = \\log_2 2 = 1$ bit/ký hiệu nên $E_b = E_s = \\mathbf{\\frac{A^2 T}{2}}$.</li>' +
        '</ol>',
      generalMethod: 'Khi đề thi cho tín hiệu mang dấu âm như $-A\\cos(2\\pi f_0 t)$: bạn được phép chọn $b_2(t) = -\\sqrt{2/T}P_T\\cos$ (khi đó $\\mathbf{s}_2 = (0, +R)$) HOẶC chọn $b_2(t) = +\\sqrt{2/T}P_T\\cos$ (khi đó $\\mathbf{s}_2 = (0, -R)$). Cả hai cơ sở đều hợp lệ 100%, miễn là bạn <strong>vẽ hình nhất quán đúng với cơ sở bạn đã chọn</strong> và kết quả năng lượng/khoảng cách không đổi!'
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
      approach: 'Đây là bài thi giữa kì chuẩn mực của <strong>Dạng 8 — PSD &amp; Hiệu quả phổ</strong> (Mục 8.4), áp dụng trực tiếp Định lý 8.1 cho tín hiệu PAM $s(t) = \\sum_n a[n]P_T(t - nT)$: $$G(f) = \\frac{\\sigma_a^2}{T}|P_T(f)|^2 + \\frac{\\mu_a^2}{T^2}\\sum_{k=-\\infty}^{\\infty}|P_T(k/T)|^2\\delta(f - k/T)$$ Điều cần chú ý nhất là phân biệt hai hệ số: (1) hệ số biên độ gốc $a[n] \\in \\{\\pm 3, \\pm 1\\}$ (dùng với xung gốc $P_T(t)$); (2) nếu dùng vector tọa độ $s_i = a[n]\\sqrt{T}$ thì phải nhân với hàm cơ sở $b_1(t) = P_T(t)/\\sqrt{T}$ — cả hai cách đều cho cùng một $G(f)$ duy nhất!',
      solutionHtml:
        '<ol>' +
        '<li><strong>a) Không gian tín hiệu dạng vector:</strong><br>' +
        '• Cơ sở trực chuẩn 1 chiều: $b_1(t) = \\frac{1}{\\sqrt{T}}P_T(t)$ ($E(b_1) = 1$).<br>' +
        '• Các vector tọa độ: $\\mathbf{s}_1 = (+3\\sqrt{T}),\\; \\mathbf{s}_2 = (+\\sqrt{T}),\\; \\mathbf{s}_3 = (-\\sqrt{T}),\\; \\mathbf{s}_4 = (-3\\sqrt{T})$.<br>' +
        '• Không gian tín hiệu vector: $\\overline{\\mathcal{M}} = \\{(-3\\sqrt{T}),\\ (-\\sqrt{T}),\\ (+\\sqrt{T}),\\ (+3\\sqrt{T})\\} \\subset \\mathbb{R}^1$.</li>' +
        '<li><strong>b) Trung bình $\\mu_a$ và phương sai $\\sigma_a^2$ của hệ số $a[n]$:</strong><br>' +
        'Biểu diễn $s(t) = \\sum_n a[n]P_T(t - nT)$ với $a[n] \\in \\{+3, +1, -1, -3\\}$ i.i.d. đồng xác suất $p_i = \\frac{1}{4}$:<br>' +
        '$$\\mu_a = \\mathbb{E}[a[n]] = \\frac{1}{4}(3 + 1 - 1 - 3) = \\mathbf{0}$$' +
        '$$\\sigma_a^2 = \\mathrm{Var}(a[n]) = \\mathbb{E}[a^2[n]] - \\mu_a^2 = \\frac{1}{4}(3^2 + 1^2 + (-1)^2 + (-3)^2) - 0 = \\frac{20}{4} = \\mathbf{5}$$</li>' +
        '<li><strong>c) Tính mật độ phổ công suất $G(f)$ theo Định lý 8.1:</strong><br>' +
        '• Vì $\\mu_a = 0$, thành phần phổ vạch rời rạc triệt tiêu hoàn toàn (không có công suất tập trung tại $f = k/T$).<br>' +
        '• Biến đổi Fourier của xung chữ nhật $P_T(t)$ trên $[0, T)$: ' +
        '$$P_T(f) = \\int_0^T e^{-j2\\pi ft}\\,dt = T\\,\\mathrm{sinc}(fT)\\,e^{-j\\pi fT} \\implies |P_T(f)|^2 = T^2\\,\\mathrm{sinc}^2(fT)$$' +
        '(với quy ước $\\mathrm{sinc}(u) = \\frac{\\sin(\\pi u)}{\\pi u}$).<br>' +
        '• Thay $\\sigma_a^2 = 5$ vào Định lý 8.1: ' +
        '$$G(f) = \\frac{\\sigma_a^2}{T}|P_T(f)|^2 = \\frac{5}{T}\\cdot T^2\\,\\mathrm{sinc}^2(fT) = \\mathbf{5T\\,\\mathrm{sinc}^2(fT)}$$' +
        '<em>Kiểm tra Parseval (tổng công suất trung bình):</em> $\\int_{-\\infty}^{\\infty} G(f)\\,df = 5T\\cdot\\frac{1}{T} = 5 = \\mathbb{E}[a^2[n]]$ ✓!</li>' +
        '<li><strong>d) Mô tả vẽ đồ thị $G(f)$:</strong><br>' +
        '• Đồ thị đối xứng chẵn quanh $f = 0$, không âm ($G(f) \\ge 0$).<br>' +
        '• Đạt cực đại toàn cục tại $f = 0$ với giá trị <strong>$G(0) = 5T$</strong>.<br>' +
        '• Cắt trục hoành tại tất cả các điểm không $f = \\pm\\frac{1}{T},\\ \\pm\\frac{2}{T},\\ \\pm\\frac{3}{T},\\dots$<br>' +
        '• Các búp phụ tắt dần tỷ lệ với $1/f^2$ (đỉnh búp phụ thứ nhất tại $f \\approx \\pm\\frac{3}{2T}$ cao khoảng $5T\\cdot\\frac{4}{9\\pi^2} \\approx 0.225T$, chỉ bằng $4.5\\%$ đỉnh chính).</li>' +
        '</ol>',
      generalMethod: 'Khung 4 bước giải mọi bài PSD đường truyền theo Định lý 8.1: (1) Xác định biến ngẫu nhiên $a[n]$ đi kèm xung gốc $p(t)$ (tính $\\mu_a$ và $\\sigma_a^2 = \\mathbb{E}[a^2] - \\mu_a^2$); (2) Tính $|P(f)|^2$ (xung $P_T \\to T^2\\mathrm{sinc}^2(fT)$; xung $P_{T/2} \\to \\frac{T^2}{4}\\mathrm{sinc}^2(fT/2)$; Manchester $\\to T^2\\mathrm{sinc}^2(fT/2)\\sin^2(\\pi fT/2)$); (3) Thay vào công thức có đủ số hạng liên tục và rời rạc (nếu $\\mu_a \\neq 0$ phải vẽ thêm các mũi tên $\\delta$!); (4) Kiểm tra chéo bằng Parseval: $\\int_{-\\infty}^{\\infty} G(f)df = P_{\\mathrm{avg}}$!'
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
      approach: 'Bài thi GK này là phiên bản nâng cấp nhẹ của Bài 15: chòm sao <strong>bất đối xứng $+2$ và $-1$</strong>! Điều cực kỳ dễ sai ở ý (d) là vẫn quen tay đặt ngưỡng quyết định bằng $0$ — đúng ra với hai ký hiệu đồng xác suất, ngưỡng tối ưu ML phải là <strong>trung điểm</strong> $\\gamma = \\frac{s_1 + s_2}{2} = \\frac{2\\sqrt{T} + (-\\sqrt{T})}{2} = +0.5\\sqrt{T}$!',
      solutionHtml:
        '<ol>' +
        '<li><strong>a) Dạng sóng truyền cho $\\underline{u}_T = (1, 0, 1, 0, 1, 0, 0, 1)$:</strong><br>' +
        '$m = 2 \\implies k = 1, T = T_b$. Quy ước $1 \\mapsto s_1(+2P_T)$, $0 \\mapsto s_2(-P_T)$.<br>' +
        'Trên $8$ khoảng $[0, 8T)$, chuỗi hệ số biên độ $a[0..7] = (+2, -1, +2, -1, +2, -1, -1, +2)$:<br>' +
        '$[0,T): +2;\\ [T,2T): -1;\\ [2T,3T): +2;\\ [3T,4T): -1;\\ [4T,5T): +2;\\ [5T,6T): -1;\\ [6T,7T): -1;\\ [7T,8T): +2$.</li>' +
        '<li><strong>b) Bộ lọc phối hợp (MF):</strong><br>' +
        'Hàm cơ sở trực chuẩn $b_1(t) = \\frac{1}{\\sqrt{T}}P_T(t)$. Bộ lọc phối hợp nhân quả với thời điểm lấy mẫu $t_0 = T$: ' +
        '$$h(t) = b_1(T - t) = \\mathbf{\\frac{1}{\\sqrt{T}}P_T(t)}$$' +
        '(Lưu ý: nếu làm theo 2 nhánh riêng biệt thì $h_1(t) = 2P_T(t)$ và $h_2(t) = -P_T(t)$, cùng cho tỷ số SNR tương đương.)</li>' +
        '<li><strong>c) Đầu ra $y(t) = (s * h)(t)$ không nhiễu:</strong><br>' +
        'Đặt $g(t) = (P_T * h)(t) = \\frac{1}{\\sqrt{T}}(P_T * P_T)(t)$ là tam giác cân trên $[0, 2T]$ đạt đỉnh $\\sqrt{T}$ tại $t = T$. Theo tính tuyến tính: ' +
        '$$y(t) = \\sum_{n=0}^7 a[n]\\,g(t - nT)$$' +
        'Đồ thị $y(t)$ là đường gấp khúc tuyến tính trên $[0, 9T]$ nối các đỉnh $(nT,\\ y(nT))$:<br>' +
        '$(0, 0) \\to (T, +2\\sqrt{T}) \\to (2T, -\\sqrt{T}) \\to (3T, +2\\sqrt{T}) \\to (4T, -\\sqrt{T}) \\to (5T, +2\\sqrt{T}) \\to (6T, -\\sqrt{T}) \\to (7T, -\\sqrt{T}) \\to (8T, +2\\sqrt{T}) \\to (9T, 0)$.<br>' +
        '<em>Lưu ý:</em> đoạn $[6T, 7T]$ nằm ngang ở mức $-\\sqrt{T}$ do hai bit <code>00</code> liên tiếp!</li>' +
        '<li><strong>d) Kiểm chứng lấy mẫu tại $t = (n+1)T$ ($n = 0,\\dots,7$):</strong><br>' +
        'Vì $g((n-k+1)T) = \\sqrt{T}\\,\\delta_{n,k}$ nên không có ISI: ' +
        '$$y\\big((n+1)T\\big) = a[n]\\sqrt{T} = \\big(+2\\sqrt{T},\\ -\\sqrt{T},\\ +2\\sqrt{T},\\ -\\sqrt{T},\\ +2\\sqrt{T},\\ -\\sqrt{T},\\ -\\sqrt{T},\\ +2\\sqrt{T}\\big)$$' +
        'Ngưỡng quyết định tối ưu (trung điểm 2 mức tín hiệu): $\\gamma = \\frac{2\\sqrt{T} + (-\\sqrt{T})}{2} = \\mathbf{+0.5\\sqrt{T}}$.<br>' +
        'Quy tắc: $y &gt; +0.5\\sqrt{T} \\implies$ bit <code>1</code>; $y &lt; +0.5\\sqrt{T} \\implies$ bit <code>0</code>. Kết quả giải mã: <code>10101001</code> $\\equiv \\underline{u}_T$ (chính xác 100%)!</li>' +
        '</ol>',
      generalMethod: 'Khi gặp bài chuỗi thu–phát bộ lọc phối hợp bất đối xứng $(a_1, a_2)$: (1) Vẽ đường gấp khúc nối thẳng các đỉnh $(nT, y(nT))$ — chú ý khi 2 bit giống nhau liên tiếp thì đường nối đi <em>nằm ngang</em>; (2) Luôn đặt ngưỡng quyết định ML tại trung điểm $\\gamma = \\frac{a_1 + a_2}{2}\\sqrt{T}$ (chứ KHÔNG mặc định $0$!); (3) Nếu hai bit không đồng xác suất, bổ sung độ lệch ngưỡng theo quy tắc MAP.'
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
      approach: 'Đây là câu chứng minh lý thuyết rất hay ra trong đề GK2 và CK (Mục 9.3). Sợi chỉ xuyên suốt chỉ gồm $2$ bước chặt chẽ: (1) Chuyển điều kiện không ISI miền thời gian $x(nT) = \\delta[n]$ (sau khi quy gốc về đỉnh lấy mẫu) sang <strong>tiêu chuẩn Nyquist miền tần số</strong> $\\sum_k X(f - k/T) = T$ (bằng công thức tổng Poisson hoặc lấy mẫu chuỗi xung lược $\\sum_n x(nT)\\delta(t-nT)$); (2) Chứng minh phản chứng nếu $f_{\\max} &lt; \\frac{1}{2T}$ thì các bản sao phổ rời nhau để lộ "khoảng trống $0$" nên tổng không thể hằng bằng $T$.',
      solutionHtml:
        '<ol>' +
        '<li><strong>Bước 1 — Thiết lập tiêu chuẩn Nyquist miền tần số:</strong><br>' +
        'Đặt $x_0(t) = x(t + T)$ (dời gốc về đúng thời điểm lấy mẫu đỉnh $t_0 = T$). Điều kiện không có ISI là: ' +
        '$$x_0(nT) = \\delta[n] = \\begin{cases} 1, &amp; n = 0 \\\\ 0, &amp; n \\in \\mathbb{Z}\\setminus\\{0\\} \\end{cases}$$' +
        'Xét tín hiệu lấy mẫu lý tưởng: $x_s(t) = x_0(t)\\sum_{n=-\\infty}^{\\infty}\\delta(t - nT) = \\sum_{n=-\\infty}^{\\infty} x_0(nT)\\delta(t - nT) = \\delta(t)$.<br>' +
        'Biến đổi Fourier hai vế (vế trái dùng tính chất phổ của tín hiệu lấy mẫu chu kỳ $T$, vế phải $\\mathcal{F}\\{\\delta(t)\\} = 1$): ' +
        '$$\\frac{1}{T}\\sum_{k=-\\infty}^{\\infty} X_0\\!\\left(f - \\frac{k}{T}\\right) = 1 \\iff \\sum_{k=-\\infty}^{\\infty} X_0\\!\\left(f - \\frac{k}{T}\\right) = T, \\qquad \\forall f \\in \\mathbb{R}$$' +
        '<em>(Nếu giữ nguyên $X(f) = X_0(f)e^{-j2\\pi fT}$ có trễ nhân quả $T$, vế phải là $Te^{-j2\\pi fT}$ với biên độ luôn bằng $T &gt; 0$ tại mọi tần số $f$.)</em></li>' +
        '<li><strong>Bước 2 — Chứng minh phản chứng nếu $f_{\\max} &lt; \\frac{1}{2T}$:</strong><br>' +
        'Vì phổ tín hiệu bị giới hạn băng tần tại $f_{\\max}$, tức $|X_0(f)| = |X(f)| = 0$ với mọi $|f| &gt; f_{\\max}$, nên mỗi bản sao phổ $X_0(f - k/T)$ chỉ có giá trị khác $0$ trên khoảng: ' +
        '$$I_k = \\left[\\frac{k}{T} - f_{\\max},\\; \\frac{k}{T} + f_{\\max}\\right]$$' +
        'Giả sử ngược lại rằng $f_{\\max} &lt; \\frac{1}{2T}$. Khi đó: ' +
        '$$2f_{\\max} &lt; \\frac{1}{T} \\implies f_{\\max} &lt; \\frac{1}{T} - f_{\\max}$$' +
        'Nghĩa là khoảng $I_0 = [-f_{\\max},\\ f_{\\max}]$ và khoảng $I_1 = [\\frac{1}{T} - f_{\\max},\\ \\frac{1}{T} + f_{\\max}]$ (và tương tự mọi cặp $I_k, I_{k+1}$) hoàn toàn rời nhau! Tồn tại dải tần số hở không rỗng $\\Delta = \\left(f_{\\max},\\; \\frac{1}{T} - f_{\\max}\\right)$ tại đó $X_0(f - k/T) = 0$ với <em>mọi</em> $k\\in\\mathbb{Z}$.<br>' +
        'Suy ra với mọi $f \\in \\Delta$: $\\sum_{k=-\\infty}^{\\infty} X_0(f - k/T) = 0 \\neq T$ — <strong>mâu thuẫn trực tiếp</strong> với điều kiện Nyquist!</li>' +
        '<li><strong>Kết luận &amp; Hệ quả thực tế:</strong><br>' +
        'Để tồn tại khả năng triệt tiêu hoàn toàn ISI, băng thông một phía bắt buộc phải thỏa mãn <strong>$f_{\\max} \\ge \\frac{1}{2T}$</strong> (gọi là <em>băng thông Nyquist</em> $W_{\\min} = \\frac{R_s}{2}$). Dấu bằng xảy ra duy nhất ở bộ lọc thông thấp lý tưởng (xung $\\mathrm{sinc}(t/T)$); trong thực tế dùng Raised Cosine có $f_{\\max} = \\frac{1+\\alpha}{2T} \\ge \\frac{1}{2T}$.</li>' +
        '</ol>',
      generalMethod: 'Khi gặp bất kỳ câu hỏi chứng minh/giải thích nào về băng thông tối thiểu chống ISI (Nyquist): (1) Nêu phép lấy mẫu xung lược $\\sum x(nT)\\delta(t-nT) = \\delta(t)$ và biến đổi Fourier để có tổng tuần hoàn $\\sum_k X(f-k/T) = T$; (2) Vẽ phác $3$ bản sao phổ ở $k=-1, 0, +1$ minh họa khoảng trống giữa $f_{\\max}$ và $\\frac{1}{T} - f_{\\max}$; (3) Phản chứng mâu thuẫn $0 \\neq T$ rồi kết luận $f_{\\max} \\ge \\frac{1}{2T}$.'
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
      approach: 'Đây là câu tự luận tổng hợp nguyên vẹn của <strong>đề Cuối kì 2023.2</strong>, kết nối Ch.4 (Gram–Schmidt), Ch.3 (vẽ sóng) và Ch.6 (bộ lọc phối hợp + chứng minh khôi phục không ISI). Điểm ăn trọn điểm ở ý (d) là phải viết rõ chuỗi phát $r(t) = \\sum_{k=0}^\\infty c_k\\phi_1(t-kT)$, tính tường minh đáp ứng tam giác $g(t) = (\\phi_1 * h)(t)$ rồi thế $t = (n+1)T$ chứng minh mọi số hạng $k \\neq n$ đều triệt tiêu!',
      solutionHtml:
        '<ol>' +
        '<li><strong>a) Xây dựng cơ sở trực chuẩn $\\mathcal{B}$:</strong><br>' +
        '• Năng lượng $s_1(t) = AP_T(t)$ (giả sử $A &gt; 0$): $E_1 = \\int_0^T A^2\\,dt = A^2 T$.<br>' +
        '• Hàm cơ sở thứ nhất: $\\phi_1(t) = \\frac{s_1(t)}{\\sqrt{E_1}} = \\mathbf{\\frac{1}{\\sqrt{T}}P_T(t)}$.<br>' +
        '• Chiếu $s_2(t) = -AP_T(t)$ lên $\\phi_1$: $s_{21} = \\int_0^T (-A)\\frac{1}{\\sqrt{T}}\\,dt = -A\\sqrt{T}$. Phần dư $g_2(t) = s_2(t) - (-A\\sqrt{T})\\phi_1(t) \\equiv 0$.<br>' +
        'Vậy $\\mathcal{B} = \\left\\{\\phi_1(t) = \\frac{1}{\\sqrt{T}}P_T(t)\\right\\}$ ($d = 1$); biểu diễn vector $\\mathbf{s}_1 = (+A\\sqrt{T}),\\; \\mathbf{s}_2 = (-A\\sqrt{T})$.</li>' +
        '<li><strong>b) Dạng sóng truyền cho $\\mathbf{u}_T = (010101\\dots)$:</strong><br>' +
        '$m = 2 \\implies k = 1, T = T_b$. Quy ước song ánh: $(0) \\leftrightarrow s_1(+AP_T)$, $(1) \\leftrightarrow s_2(-AP_T)$.<br>' +
        'Sóng NRZ lưỡng cực trên $[0, 6T)$ luân phiên: $+A$ trên $[0,T), [2T,3T), [4T,5T)$ và $-A$ trên $[T,2T), [3T,4T), [5T,6T)$ (biên độ $\\pm A$).</li>' +
        '<li><strong>c) Xác định bộ lọc phối hợp (MF):</strong><br>' +
        '• <em>Dùng $1$ bộ lọc phối hợp theo hàm cơ sở $\\phi_1$ (chuẩn hóa, tối ưu phần cứng):</em> ' +
        '$$h(t) = \\phi_1(T - t) = \\mathbf{\\frac{1}{\\sqrt{T}}P_T(t)}$$ (do $P_T(T-t) = P_T(t)$ với mọi $t$).<br>' +
        '• <em>(Ghi chú thêm nếu viết riêng cho $2$ tín hiệu):</em> $h_1(t) = s_1(T-t) = AP_T(t)$ và $h_2(t) = s_2(T-t) = -AP_T(t)$.</li>' +
        '<li><strong>d) Chứng minh khôi phục chính xác tại $t = (n+1)T$ (kênh không nhiễu):</strong><br>' +
        'Tín hiệu phát đi viết dưới dạng chuỗi hàm cơ sở: $r(t) = s(t) = \\sum_{k=0}^{\\infty} c_k\\,\\phi_1(t - kT)$, với $c_k \\in \\{+A\\sqrt{T},\\ -A\\sqrt{T}\\}$ tương ứng bit thứ $k$ ($c_k = +A\\sqrt{T}$ nếu $u_k = 0$, $c_k = -A\\sqrt{T}$ nếu $u_k = 1$).<br>' +
        'Đưa $r(t)$ qua bộ lọc phối hợp $h(t) = \\phi_1(T-t)$, theo tính tuyến tính và bất biến thời gian: ' +
        '$$y(t) = (r * h)(t) = \\sum_{k=0}^{\\infty} c_k\\,g(t - kT), \\qquad g(t) = (\\phi_1 * h)(t) = \\frac{1}{T}(P_T * P_T)(t)$$' +
        'Tính tường minh $g(t)$: ' +
        '$$g(t) = \\begin{cases} \\frac{t}{T}, &amp; 0 &lt; t \\le T \\\\ 2 - \\frac{t}{T}, &amp; T \\le t &lt; 2T \\\\ 0, &amp; \\text{ngược lại} \\end{cases}$$' +
        'Nhận xét giá trị tại các bội nguyên $mT$ ($m\\in\\mathbb{Z}$): $g(T) = 1$, và $g(mT) = 0$ với mọi $m \\neq 1$ (vì $m \\le 0$ hoặc $m \\ge 2$ đều nằm ngoài khoảng mở $(0, 2T)$).<br>' +
        'Thay $t = (n+1)T$ ($n = 0, 1, 2, \\dots$) vào $y(t)$: ' +
        '$$y\\big((n+1)T\\big) = \\sum_{k=0}^{\\infty} c_k\\,g\\big((n - k + 1)T\\big) = c_n\\underbrace{g(T)}_{=\\,1} + \\sum_{k\\neq n} c_k\\underbrace{g\\big((n-k+1)T\\big)}_{=\\,0} = \\mathbf{c_n}$$' +
        'Do đó không hề có ISI; bộ quyết định so sánh $y((n+1)T)$ với ngưỡng $0$ (nếu $&gt; 0$ xuất bit <code>0</code>, nếu $&lt; 0$ xuất bit <code>1</code>) sẽ khôi phục <strong>chính xác 100%</strong> mọi ký hiệu và chuỗi bit $\\mathbf{u}_T$ đã truyền!</li>' +
        '</ol>',
      generalMethod: 'Khi đề cuối kì yêu cầu "chứng minh khôi phục chính xác tại $t=(n+1)T$": luôn trình bày đầy đủ 4 dòng toán học: (1) Viết $r(t) = \\sum_k c_k \\phi_1(t-kT)$; (2) Đặt $g(t) = (\\phi_1 * h)(t)$ và tính tường minh chứng tỏ $g(T) = 1$ và $g(mT) = 0\\;\\forall m\\neq 1$; (3) Thay $t=(n+1)T$ vào tổng để tách riêng số hạng $k=n$ cho $y((n+1)T) = c_n$; (4) Nêu quy tắc so ngưỡng để suy ra $\\hat{u}_n = u_n$.'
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
      approach: 'Câu tự luận <strong>đề Cuối kì mới nhất 2024.1</strong>! Bản chất vẫn là khung 5 ý (a–e) của <strong>Dạng 4 — Gram–Schmidt</strong>. Mấu chốt nằm ở tín hiệu thứ ba $s_3(t)$: dùng công thức cộng lượng giác $\\cos(\\alpha + \\beta) = \\cos\\alpha\\cos\\beta - \\sin\\alpha\\sin\\beta$ để tách thành tổ hợp tuyến tính của $\\cos(2\\pi f_0 t)$ và $\\sin(2\\pi f_0 t)$, chứng minh $g_3 \\equiv 0$ (không gian chỉ có <strong>$d = 2$ chiều</strong>!). Đặc biệt cẩn thận ở ý (e): vì $|\\mathcal{M}| = 3$ không phải lũy thừa của $2$, số bit/ký hiệu là $k = \\log_2 3 \\approx 1.585$ nên $E_b = \\frac{E_s}{\\log_2 3}$!',
      solutionHtml:
        '<p><em>(Giả thiết $A &gt; 0$ và $2f_0 T \\in \\mathbb{Z}^+$ hoặc $f_0 \\gg 1/T$ để $\\sin(2\\pi f_0 t)$ và $\\cos(2\\pi f_0 t)$ trực giao trên $[0, T]$ và có tích phân bình phương đúng bằng $T/2$.)</em></p>' +
        '<ol>' +
        '<li><strong>a) Xây dựng cơ sở trực chuẩn $\\mathcal{B}$ bằng Gram–Schmidt:</strong><br>' +
        '• <em>Xét $s_1(t) = AP_T(t)\\sin(2\\pi f_0 t)$:</em> ' +
        '$$E_1 = \\int_0^T A^2\\sin^2(2\\pi f_0 t)\\,dt = \\frac{A^2 T}{2} \\implies \\phi_1(t) = \\frac{s_1(t)}{\\sqrt{E_1}} = \\mathbf{\\sqrt{\\frac{2}{T}}P_T(t)\\sin(2\\pi f_0 t)}$$' +
        '• <em>Xét $s_2(t) = -AP_T(t)\\cos(2\\pi f_0 t)$:</em> ' +
        '$$s_{21} = \\langle s_2, \\phi_1\\rangle = -A\\sqrt{\\frac{2}{T}}\\int_0^T \\frac{\\sin(4\\pi f_0 t)}{2}\\,dt = 0$$ ' +
        'Do đó $g_2(t) = s_2(t)$, năng lượng $E_2 = \\frac{A^2 T}{2} \\implies$: ' +
        '$$\\phi_2(t) = \\frac{s_2(t)}{\\sqrt{E_2}} = \\mathbf{-\\sqrt{\\frac{2}{T}}P_T(t)\\cos(2\\pi f_0 t)}$$' +
        '• <em>Xét $s_3(t) = AP_T(t)\\cos(2\\pi f_0 t + \\frac{\\pi}{3})$:</em> khai triển lượng giác (nhớ $\\cos\\frac{\\pi}{3} = \\frac{1}{2},\\ \\sin\\frac{\\pi}{3} = \\frac{\\sqrt{3}}{2}$): ' +
        '$$s_3(t) = AP_T(t)\\left[\\frac{1}{2}\\cos(2\\pi f_0 t) - \\frac{\\sqrt{3}}{2}\\sin(2\\pi f_0 t)\\right] = -\\frac{\\sqrt{3}}{2}\\underbrace{AP_T(t)\\sin(2\\pi f_0 t)}_{s_1(t)} - \\frac{1}{2}\\underbrace{(-AP_T(t)\\cos(2\\pi f_0 t))}_{s_2(t)}$$' +
        'Tính hai tọa độ chiếu: ' +
        '$$s_{31} = \\langle s_3, \\phi_1\\rangle = -\\frac{\\sqrt{3}}{2}A\\sqrt{\\frac{T}{2}}, \\qquad s_{32} = \\langle s_3, \\phi_2\\rangle = -\\frac{1}{2}A\\sqrt{\\frac{T}{2}}$$' +
        'Phần dư: $g_3(t) = s_3(t) - s_{31}\\phi_1(t) - s_{32}\\phi_2(t) \\equiv 0$ với mọi $t$.<br>' +
        '<strong>Kết luận:</strong> Cơ sở trực chuẩn $2$ chiều là $\\mathcal{B} = \\{\\phi_1(t),\\; \\phi_2(t)\\}$ ($d = 2$).</li>' +
        '<li><strong>b) Biểu diễn dạng vector tọa độ</strong> (đặt $R = A\\sqrt{\\frac{T}{2}}$): ' +
        '$$\\mathbf{s}_1 = \\begin{pmatrix} R \\\\ 0 \\end{pmatrix}, \\qquad \\mathbf{s}_2 = \\begin{pmatrix} 0 \\\\ R \\end{pmatrix}, \\qquad \\mathbf{s}_3 = \\begin{pmatrix} -\\frac{\\sqrt{3}}{2}R \\\\ -\\frac{1}{2}R \\end{pmatrix}$$' +
        '<em>Kiểm chứng Parseval:</em> $\\|\\mathbf{s}_3\\|^2 = \\left(\\frac{3}{4} + \\frac{1}{4}\\right)R^2 = R^2 = \\frac{A^2 T}{2} = E_3$ ✓!<br>' +
        '<em>(Ghi chú cho bản ảnh chụp góc $\\pi/2$:</em> nếu đề viết $\\cos(2\\pi f_0 t + \\frac{\\pi}{2}) = -\\sin(2\\pi f_0 t)$ thì $s_3(t) = -s_1(t)$ và $\\mathbf{s}_3 = (-R, 0)^T$.)</li>' +
        '<li><strong>c) Đồ thị không gian Euclid $\\mathbb{R}^2$:</strong><br>' +
        'Cả $3$ điểm đều nằm trên đường tròn tâm $O(0, 0)$ bán kính $R = A\\sqrt{T/2}$: $\\mathbf{s}_1$ tại góc $0^\\circ$ (trục $\\phi_1$), $\\mathbf{s}_2$ tại góc $90^\\circ$ (trục $\\phi_2$), và $\\mathbf{s}_3$ tại góc $-150^\\circ$ (tức $210^\\circ$, góc phần tư thứ III — xem hình Canvas ngay phía trên).</li>' +
        '<li><strong>d) Định nghĩa không gian tín hiệu $S$:</strong> ' +
        '$$S = \\mathrm{span}\\{\\phi_1(t),\\; \\phi_2(t)\\} = \\{\\alpha_1\\phi_1(t) + \\alpha_2\\phi_2(t) \\mid \\alpha_1, \\alpha_2 \\in \\mathbb{R}\\}$$</li>' +
        '<li><strong>e) Năng lượng mỗi ký tự $E_s$ và năng lượng mỗi bit $E_b$:</strong><br>' +
        'Ba tín hiệu có cùng năng lượng $E_1 = E_2 = E_3 = R^2 = \\frac{A^2 T}{2}$ nên (với phân bố đồng xác suất $1/3$): ' +
        '$$E_s = \\frac{1}{3}(E_1 + E_2 + E_3) = \\mathbf{\\frac{A^2 T}{2}}$$' +
        'Vì bản số $|\\mathcal{M}| = 3$, số bit trung bình mỗi ký hiệu là $k = \\log_2 3 \\approx 1.585$ bit/ký hiệu, suy ra: ' +
        '$$E_b = \\frac{E_s}{\\log_2 3} = \\mathbf{\\frac{A^2 T}{2\\log_2 3}} \\approx 0.3155\\,A^2 T$$</li>' +
        '</ol>',
      generalMethod: 'Mẹo giải nhanh 100% dạng đề CK $s_i(t) = A_i P_T(t)\\cos(2\\pi f_0 t + \\theta_i)$ hoặc $\\sin(2\\pi f_0 t + \\theta_i)$: (1) Đừng tính tích phân từng cặp dài dòng! Dùng ngay công thức cộng lượng giác để viết MỌI tín hiệu về tổ hợp tuyến tính của $\\sin(2\\pi f_0 t)$ và $\\cos(2\\pi f_0 t)$; (2) Suy ra số chiều $d \\le 2$ (bằng $1$ nếu mọi pha chỉ lệch $0$ hoặc $\\pi$, bằng $2$ nếu có ít nhất $2$ hướng pha độc lập); (3) Luôn kiểm tra dấu tọa độ khi chọn hàm cơ sở có dấu trừ ($-\\cos$) và kiểm chứng $\\|\\mathbf{s}_i\\|^2 = E_i$; (4) Với $m$ không là lũy thừa của $2$ (như $m=3$), giữ nguyên $E_b = E_s / \\log_2 m$!'
    }
  ]);
})();
