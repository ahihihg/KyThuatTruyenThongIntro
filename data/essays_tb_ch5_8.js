/* =========================================================
   Upgraded Textbook Essays (Chapters 5 - 8, 30 essays)
   Each essay includes: approach, detailed step-by-step solutionHtml, generalMethod
   ========================================================= */
(function () {
  window.KTTT_DATA.registerEssays([
    // --- CHƯƠNG 5 (9 essays) ---
    {
      id: 'es-tb-5-1', chapter: 5, sectionId: '5.5', typeId: 6, source: 'Giáo trình IT4593',
      title: 'BT 5.1: So sánh và điều kiện tương đương giữa MAP và ML',
      prompt: 'Trình bày sự khác nhau và mối liên hệ giữa tiêu chuẩn MAP và ML. Khi nào chúng cho kết quả giống nhau?',
      hint: 'MAP nhân thêm xác suất tiên nghiệm $\\Pr(s_T=s_i)$.',
      approach: 'Câu hỏi lý thuyết trọng tâm của Chương 5 (Mục 5.4 &amp; 5.5). Hướng trả lời đạt điểm tuyệt đối là xuất phát từ định lý Bayes nối liền xác suất hậu nghiệm $\\Pr(s_i\\mid\\mathbf{r})$ với hàm hợp lý $p(\\mathbf{r}\\mid s_i)$, so sánh cả mục tiêu, dữ liệu đầu vào lẫn độ tối ưu, rồi chứng minh điều kiện tương đương $\\Pr(s_i) = 1/m$.',
      solutionHtml:
        '<ol>' +
        '<li><strong>Tiêu chuẩn MAP (Maximum A Posteriori):</strong> Cực đại hóa xác suất hậu nghiệm theo công thức Bayes: $$\\hat{s}_{\\mathrm{MAP}} = \\arg\\max_{s_i \\in \\mathcal{M}} \\Pr(s_i \\mid \\mathbf{r}) = \\arg\\max_{s_i \\in \\mathcal{M}} \\frac{p(\\mathbf{r}\\mid s_i)\\Pr(s_i)}{p(\\mathbf{r})} = \\arg\\max_{s_i \\in \\mathcal{M}} \\Pr(s_i)\\,p(\\mathbf{r}\\mid s_i)$$ <em>Đặc điểm:</em> Bắt buộc biết xác suất tiên nghiệm $\\Pr(s_i)$; luôn <strong>tối thiểu hóa xác suất lỗi ký hiệu trung bình SER</strong>.</li>' +
        '<li><strong>Tiêu chuẩn ML (Maximum Likelihood):</strong> Cực đại hóa thuần túy hàm hợp lý: $$\\hat{s}_{\\mathrm{ML}} = \\arg\\max_{s_i \\in \\mathcal{M}} p(\\mathbf{r}\\mid s_i)$$ <em>Đặc điểm:</em> Không sử dụng $\\Pr(s_i)$ nên đơn giản và dùng được khi máy thu không biết thống kê nguồn.</li>' +
        '<li><strong>Điều kiện tương đương:</strong> Khi nguồn tin lý tưởng phát các ký hiệu <strong>đồng xác suất</strong> $\\Pr(s_i) = \\frac{1}{m}\\;\\forall i$, hằng số dương $\\frac{1}{m}$ không làm đổi vị trí cực đại $\\arg\\max_i$, nên: $$\\arg\\max_i \\frac{1}{m}\\,p(\\mathbf{r}\\mid s_i) = \\arg\\max_i p(\\mathbf{r}\\mid s_i) \\implies \\mathbf{\\hat{s}_{\\mathrm{MAP}} \\equiv \\hat{s}_{\\mathrm{ML}}}$$ Khi các ký hiệu <em>không đồng xác suất</em>, MAP luôn cho xác suất lỗi nhỏ hơn hoặc bằng ML ($\\mathrm{SER}_{\\mathrm{MAP}} \\le \\mathrm{SER}_{\\mathrm{ML}}$).</li>' +
        '</ol>',
      generalMethod: 'Khi so sánh hai tiêu chuẩn quyết định trong tự luận: luôn viết (1) Biểu thức $\\arg\\max$ của từng tiêu chuẩn; (2) Thành phần giống/khác (trọng số tiên nghiệm $\\Pr(s_i)$); (3) Tính tối ưu SER; (4) Điều kiện để hai tiêu chuẩn trùng nhau ($\\Pr(s_i) = 1/m$) và hệ quả khi điều kiện bị vi phạm.'
    },
    {
      id: 'es-tb-5-2', chapter: 5, sectionId: '5.6', typeId: 6, source: 'Giáo trình IT4593',
      title: 'BT 5.2: Chứng minh ML trong AWGN $\\iff$ Khoảng cách Euclid ngắn nhất',
      prompt: 'Chứng minh với nhiễu Gaussian $\\mathbf{n}\\sim\\mathcal{N}(\\mathbf{0}, \\frac{N_0}{2}\\mathbf{I}_d)$, tiêu chuẩn ML tương đương tối thiểu hóa khoảng cách Euclid.',
      hint: 'Lấy logarit tự nhiên hàm mật độ nhiều chiều.',
      approach: 'Trong kênh AWGN, tín hiệu thu rời rạc là $\\mathbf{r} = \\mathbf{s}_i + \\mathbf{n}$ với $d$ thành phần nhiễu độc lập $\\mathcal{N}(0, N_0/2)$ (Mục 5.2 &amp; 5.6). Ta viết PDF có điều kiện dưới dạng tích $d$ hàm Gauss 1D, lấy $\\ln$ (hàm đồng biến) rồi loại bỏ mọi hằng số không phụ thuộc chỉ số $i$.',
      solutionHtml:
        '<ol>' +
        '<li><strong>Bước 1 — Hàm mật độ có điều kiện:</strong> Cho trước $\\mathbf{s}_i$, ta có $r_j \\sim \\mathcal{N}(s_{ij}, N_0/2)$ độc lập nhau ($j=1,\\dots,d$). Do đó: $$p(\\mathbf{r}\\mid\\mathbf{s}_i) = \\prod_{j=1}^d \\frac{1}{\\sqrt{2\\pi(N_0/2)}}\\exp\\!\\left(-\\frac{(r_j - s_{ij})^2}{2(N_0/2)}\\right) = \\frac{1}{(\\pi N_0)^{d/2}}\\exp\\!\\left(-\\frac{\\|\\mathbf{r} - \\mathbf{s}_i\\|^2}{N_0}\\right)$$</li>' +
        '<li><strong>Bước 2 — Lấy logarit tự nhiên (vì $\\ln$ đồng biến nghiêm ngặt trên $(0, \\infty)$):</strong> $$\\hat{\\mathbf{s}}_{\\mathrm{ML}} = \\arg\\max_{\\mathbf{s}_i} \\ln p(\\mathbf{r}\\mid\\mathbf{s}_i) = \\arg\\max_{\\mathbf{s}_i} \\left[-\\frac{d}{2}\\ln(\\pi N_0) - \\frac{\\|\\mathbf{r} - \\mathbf{s}_i\\|^2}{N_0}\\right]$$</li>' +
        '<li><strong>Bước 3 — Rút gọn dấu âm và hằng số dương:</strong> Hằng số $-\\frac{d}{2}\\ln(\\pi N_0)$ không phụ thuộc $i$ và $N_0 &gt; 0$, nên cực đại hóa $-\\|\\mathbf{r}-\\mathbf{s}_i\\|^2$ tương đương cực tiểu hóa $\\|\\mathbf{r}-\\mathbf{s}_i\\|^2$. Vì $\\|\\mathbf{r}-\\mathbf{s}_i\\| \\ge 0$ và hàm $u \\mapsto \\sqrt{u}$ đồng biến: $$\\hat{\\mathbf{s}}_{\\mathrm{ML}} = \\arg\\min_{\\mathbf{s}_i \\in \\overline{\\mathcal{M}}} \\|\\mathbf{r} - \\mathbf{s}_i\\|^2 = \\mathbf{\\arg\\min_{\\mathbf{s}_i \\in \\overline{\\mathcal{M}}} \\|\\mathbf{r} - \\mathbf{s}_i\\|}$$</li>' +
        '</ol>',
      generalMethod: 'Mọi bài biến đổi quy tắc ML/MAP trên kênh Gauss đều đi đúng 3 bước: (1) Viết $p(\\mathbf{r}\\mid\\mathbf{s}_i)$ dạng $\\exp(-\\text{tổng bình phương})$; (2) Lấy $\\ln(\\cdot)$ để hạ số mũ xuống; (3) Gạch bỏ hằng số không chứa chỉ số $i$ và đổi dấu $\\max(-A) \\equiv \\min(A)$.'
    },
    {
      id: 'es-tb-5-3', chapter: 5, sectionId: '5.2', typeId: 6, source: 'Giáo trình IT4593',
      title: 'BT 5.3: Kỳ vọng, moment bậc hai và phương sai tổng 2 biến Gauss độc lập',
      prompt: 'Cho $X_1\\sim\\mathcal{N}(0,9)$ và $X_2\\sim\\mathcal{N}(4,81)$ độc lập, $X=X_1+X_2$. Tính: a) $\\mathbb{E}\\{X\\}$; b) $\\mathbb{E}\\{X^2\\}$; c) $\\sigma_X^2$.',
      hint: 'Với biến độc lập, phương sai của tổng bằng tổng các phương sai.',
      approach: 'Bài toán kiểm tra quy tắc biến đổi kỳ vọng và phương sai của tổng hai biến ngẫu nhiên độc lập (Mục 2.7 &amp; 5.2). Chú ý thứ tự tính tối ưu nhất là tính kỳ vọng (a) và phương sai (c) <em>trước</em>, rồi mới suy ngược lại mô-men bậc 2 $\\mathbb{E}\\{X^2\\}$ (b) từ công thức $\\sigma_X^2 = \\mathbb{E}\\{X^2\\} - (\\mathbb{E}\\{X\\})^2$.',
      solutionHtml:
        '<ol>' +
        '<li><strong>Đọc tham số (lưu ý ký hiệu $\\mathcal{N}(\\mu, \\sigma^2)$):</strong> $\\mu_1 = 0,\\ \\sigma_1^2 = 9$ và $\\mu_2 = 4,\\ \\sigma_2^2 = 81$. (Vì $X_1, X_2$ độc lập và Gauss nên $X = X_1 + X_2 \\sim \\mathcal{N}(4,\\, 90)$).</li>' +
        '<li><strong>a) Kỳ vọng (tính tuyến tính):</strong> $$\\mathbb{E}\\{X\\} = \\mathbb{E}\\{X_1\\} + \\mathbb{E}\\{X_2\\} = 0 + 4 = \\mathbf{4}$$</li>' +
        '<li><strong>c) Phương sai (nhờ độc lập nên $\\mathrm{Cov}(X_1, X_2) = 0$):</strong> $$\\sigma_X^2 = \\sigma_1^2 + \\sigma_2^2 = 9 + 81 = \\mathbf{90}$$</li>' +
        '<li><strong>b) Mô-men bậc hai:</strong> Từ $\\sigma_X^2 = \\mathbb{E}\\{X^2\\} - (\\mathbb{E}\\{X\\})^2$: $$\\mathbb{E}\\{X^2\\} = \\sigma_X^2 + (\\mathbb{E}\\{X\\})^2 = 90 + 4^2 = 90 + 16 = \\mathbf{106}$$ (Kiểm tra cách 2: $\\mathbb{E}\\{(X_1+X_2)^2\\} = \\mathbb{E}\\{X_1^2\\} + 2\\mathbb{E}\\{X_1\\}\\mathbb{E}\\{X_2\\} + \\mathbb{E}\\{X_2^2\\} = 9 + 0 + (81+16) = 106$ ✓).</li>' +
        '</ol>',
      generalMethod: 'Khi đề cho $X = aX_1 + bX_2$ ($X_1, X_2$ độc lập): (1) $\\mu_X = a\\mu_1 + b\\mu_2$; (2) $\\sigma_X^2 = a^2\\sigma_1^2 + b^2\\sigma_2^2$ (kể cả khi $b &lt; 0$ vẫn cộng!); (3) $\\mathbb{E}\\{X^2\\} = \\sigma_X^2 + \\mu_X^2$. Lưu ý luôn xác nhận rõ đề ghi phương sai $\\sigma^2$ hay độ lệch chuẩn $\\sigma$!'
    },
    {
      id: 'es-tb-5-4', chapter: 5, sectionId: '5.2', typeId: 6, source: 'Giáo trình IT4593',
      title: 'BT 5.4: Tính moment bậc 4 của phân phối chuẩn tắc $\\mathcal{N}(0,1)$',
      prompt: 'Cho $X\\sim\\mathcal{N}(0,1)$, tính $\\mathbb{E}\\{X^4\\}$.',
      hint: 'Tích phân từng phần $\\int_{-\\infty}^{\\infty} x^3 \\cdot x e^{-x^2/2} dx$.',
      approach: 'Đây là công thức mô-men Gauss bậc cao hay dùng khi chứng minh tích 2 biến Gauss không còn là Gauss (hệ số kurtosis $\\kappa = \\mathbb{E}[X^4]/\\sigma^4 = 3$, Mục 2.7). Ta dùng <strong>tích phân từng phần</strong> tách $x^4 = x^3 \\cdot x$ để hạ bậc tích phân từ bậc 4 xuống bậc 2 đã biết ($\\mathbb{E}[X^2]=1$).',
      solutionHtml:
        '<ol>' +
        '<li><strong>Bước 1 — Thiết lập tích phân kỳ vọng:</strong> $$\\mathbb{E}\\{X^4\\} = \\frac{1}{\\sqrt{2\\pi}}\\int_{-\\infty}^{\\infty} x^4 e^{-x^2/2}\\,dx$$</li>' +
        '<li><strong>Bước 2 — Tích phân từng phần:</strong> Đặt $u = x^3 \\implies du = 3x^2\\,dx$ và $dv = x e^{-x^2/2}\\,dx \\implies v = -e^{-x^2/2}$: $$\\mathbb{E}\\{X^4\\} = \\frac{1}{\\sqrt{2\\pi}}\\left(\\underbrace{\\left[-x^3 e^{-x^2/2}\\right]_{-\\infty}^{\\infty}}_{=\\,0} + 3\\int_{-\\infty}^{\\infty} x^2 e^{-x^2/2}\\,dx\\right)$$ (Vì hàm mũ $e^{-x^2/2}$ tắt nhanh hơn mọi lũy thừa $x^3$ khi $|x|\\to\\infty$ nên số hạng biên bằng $0$!).</li>' +
        '<li><strong>Bước 3 — Nhận diện mô-men bậc 2:</strong> $$\\mathbb{E}\\{X^4\\} = 3\\cdot \\underbrace{\\frac{1}{\\sqrt{2\\pi}}\\int_{-\\infty}^{\\infty} x^2 e^{-x^2/2}\\,dx}_{\\mathbb{E}\\{X^2\\}\\;=\\;\\mathrm{Var}(X)\\;=\\;1} = \\mathbf{3}$$</li>' +
        '</ol>',
      generalMethod: 'Công thức tổng quát (Định lý Isserlis/Gauss) cho mọi $X \\sim \\mathcal{N}(0, \\sigma^2)$: mọi mô-men bậc lẻ đều bằng $0$ (do hàm lẻ), còn mô-men bậc chẵn thỏa truy hồi $\\mathbb{E}[X^{2k}] = (2k-1)\\sigma^2\\mathbb{E}[X^{2k-2}] = (2k-1)!!\\,\\sigma^{2k}$ (VD: $k=1 \\to \\sigma^2$; $k=2 \\to 3\\sigma^4$; $k=3 \\to 15\\sigma^6$).'
    },
    {
      id: 'es-tb-5-5', chapter: 5, sectionId: '5.6', typeId: 6, source: 'Giáo trình IT4593',
      title: 'BT 5.5: Quyết định ML cho $\\mathbf{r}=(0.2, 0.7)$',
      prompt: 'Cho $\\overline{\\mathcal{M}}=\\{(-1,0),(1,0),(0,1),(0,-1)\\}$ và $\\mathbf{r}=(0.2, 0.7)$. Tìm điểm quyết định ML.',
      hint: 'So sánh bình phương khoảng cách Euclid từ $\\mathbf{r}$ tới 4 điểm.',
      approach: 'Trên kênh AWGN với ký hiệu đồng xác suất, quy tắc quyết định ML là chọn điểm chòm sao có bình phương khoảng cách Euclid $d^2(\\mathbf{r}, \\mathbf{s}_i)$ nhỏ nhất (Mục 5.6). Vì cả 4 điểm nằm trên cùng đường tròn bán kính $1$, ta cũng có thể kiểm tra chéo bằng tích vô hướng $\\langle\\mathbf{r}, \\mathbf{s}_i\\rangle$ lớn nhất!',
      solutionHtml:
        '<ol>' +
        '<li><strong>Bước 1 — Tính bình phương khoảng cách Euclid từ $\\mathbf{r} = (0.2,\\ 0.7)$ tới cả 4 điểm:</strong><br>' +
        '• $d^2(\\mathbf{r}, (-1,0)) = (0.2+1)^2 + (0.7-0)^2 = 1.44 + 0.49 = 1.93$.<br>' +
        '• $d^2(\\mathbf{r}, (1,0)) = (0.2-1)^2 + (0.7-0)^2 = 0.64 + 0.49 = 1.13$.<br>' +
        '• $d^2(\\mathbf{r}, (0,1)) = (0.2-0)^2 + (0.7-1)^2 = 0.04 + 0.09 = \\mathbf{0.13}$ (NHỎ NHẤT!).<br>' +
        '• $d^2(\\mathbf{r}, (0,-1)) = (0.2-0)^2 + (0.7+1)^2 = 0.04 + 2.89 = 2.93$.</li>' +
        '<li><strong>Bước 2 — Kiểm tra chéo bằng hình học Voronoi (đường $y = \\pm x$):</strong> Ta có $y = 0.7 &gt; |x| = 0.2$, nên $\\mathbf{r}$ nằm gọn bên trong miền góc phần tư trên của $(0, 1)$.</li>' +
        '<li><strong>Kết luận:</strong> Bộ thu ML quyết định chọn ký hiệu <strong>$\\hat{\\mathbf{s}}_{\\mathrm{ML}} = (0,\\ 1)$</strong>.</li>' +
        '</ol>',
      generalMethod: 'Khi tìm quyết định ML cho 1 điểm thu $\\mathbf{r}$: tính <em>bình phương</em> khoảng cách $d^2$ (khỏi mất công khai căn). Riêng khi tất cả điểm mẫu có cùng năng lượng $\\|\\mathbf{s}_i\\| = R$, cách nhanh nhất là chọn điểm cực đại hóa tích vô hướng $\\langle\\mathbf{r}, \\mathbf{s}_i\\rangle$ (ở đây max $= 0.7$ tại $(0,1)$!).'
    },
    {
      id: 'es-tb-5-6', chapter: 5, sectionId: '5.7', typeId: 6, source: 'Giáo trình IT4593',
      title: 'BT 5.6: Vẽ vùng Voronoi cho QPSK $\\{(\\pm 1, \\pm 1)\\}$',
      prompt: 'Vẽ vùng Voronoi trong $\\mathbb{R}^2$ cho $\\overline{\\mathcal{M}}=\\{(-1,-1),(-1,1),(1,-1),(1,1)\\}$.',
      hint: 'Đường trung trực giữa các cặp kề là trục tung $x=0$ và trục hoành $y=0$.',
      approach: 'Áp dụng quy trình 4 bước dựng phân hoạch Voronoi ở Mục 5.7: vẽ 4 đỉnh của hình vuông cạnh $2$, tìm phương trình đường trung trực cho từng cặp điểm kề nhau theo chiều ngang và chiều dọc, rồi kết luận 4 miền lồi không giao nhau.',
      solutionHtml:
        '<ol>' +
        '<li><strong>Bước 1 — Tìm phương trình các đường biên trung trực:</strong><br>' +
        '• Cặp ngang $(1,1)$ và $(-1,1)$: $(x-1)^2+(y-1)^2 = (x+1)^2+(y-1)^2 \\iff \\mathbf{x = 0}$ (trục tung).<br>' +
        '• Cặp dọc $(1,1)$ và $(1,-1)$: $(x-1)^2+(y-1)^2 = (x-1)^2+(y+1)^2 \\iff \\mathbf{y = 0}$ (trục hoành).<br>' +
        '• Hai cặp còn lại tương tự cũng cho $x=0$ và $y=0$.</li>' +
        '<li><strong>Bước 2 — Viết biểu thức chính xác 4 miền Voronoi (chính là 4 góc phần tư):</strong><br>' +
        '• $\\mathcal{V}(1, 1) = \\{(x, y)\\in\\mathbb{R}^2 : x &gt; 0,\\; y &gt; 0\\}$ (góc phần tư I).<br>' +
        '• $\\mathcal{V}(-1, 1) = \\{(x, y)\\in\\mathbb{R}^2 : x &lt; 0,\\; y &gt; 0\\}$ (góc phần tư II).<br>' +
        '• $\\mathcal{V}(-1, -1) = \\{(x, y)\\in\\mathbb{R}^2 : x &lt; 0,\\; y &lt; 0\\}$ (góc phần tư III).<br>' +
        '• $\\mathcal{V}(1, -1) = \\{(x, y)\\in\\mathbb{R}^2 : x &gt; 0,\\; y &lt; 0\\}$ (góc phần tư IV).</li>' +
        '<li><strong>Bước 3 — Quy ước trên biên:</strong> Các điểm nằm đúng trên trục $x=0$ hoặc $y=0$ cách đều 2 (hoặc 4 tại gốc $O$) điểm mẫu nên có thể gán ngẫu nhiên cho 1 trong các miền giáp ranh (xác suất rơi đúng trên biên bằng $0$).</li>' +
        '</ol>',
      generalMethod: 'Mỗi bài dựng miền Voronoi trên $\\mathbb{R}^2$: (1) Viết phương trình trung trực $2(\\mathbf{s}_j - \\mathbf{s}_i)\\cdot\\mathbf{r} = \\|\\mathbf{s}_j\\|^2 - \\|\\mathbf{s}_i\\|^2$ cho các cặp láng giềng; (2) Ghi hệ bất đẳng thức tuyến tính cho từng miền $\\mathcal{V}(\\mathbf{s}_i)$; (3) Kiểm tra mọi miền đều lồi và phủ kín toàn bộ $\\mathbb{R}^2$.'
    },
    {
      id: 'es-tb-5-7', chapter: 5, sectionId: '5.6', typeId: 8, source: 'Giáo trình IT4593',
      title: 'BT 5.7: Mô phỏng ML cho BPSK trên kênh AWGN',
      prompt: 'Mô tả thuật toán MATLAB/Python mô phỏng quyết định ML cho BPSK và so sánh đường cong BER với lý thuyết.',
      hint: 'Sinh bit $\\to$ ánh xạ $\\pm 1$ $\\to$ cộng nhiễu $\\sigma = \\sqrt{N_0/2}$ $\\to$ so ngưỡng $0$.',
      approach: 'Bài toán kiểm chứng lý thuyết ML/BER bằng mô phỏng Monte-Carlo (liên hệ Mục 7.4 &amp; 12.3). Mấu chốt kỹ thuật dễ sai nhất là <strong>quy đổi đúng độ lệch chuẩn nhiễu $\\sigma$ từ $E_b/N_0$ theo dB</strong> khi biên độ ký hiệu là $\\pm 1$ (tức $E_b = 1$).',
      solutionHtml:
        '<ol>' +
        '<li><strong>Bước 1 — Thiết lập tham số &amp; quy đổi nhiễu:</strong> Chuẩn hóa năng lượng bit $E_b = 1$ (ký hiệu $s \\in \\{-1, +1\\}$). Với mỗi giá trị $(E_b/N_0)_{\\mathrm{dB}}$ trong dải $0:1:10\\;\\mathrm{dB}$:<br>' +
        '• Đổi tuyến tính: $\\gamma = 10^{(E_b/N_0)_{\\mathrm{dB}}/10}$.<br>' +
        '• Do $E_b = 1 \\implies N_0 = 1/\\gamma \\implies$ phương sai nhiễu $\\sigma^2 = N_0/2 = \\frac{1}{2\\gamma} \\implies \\sigma = \\sqrt{\\frac{1}{2\\gamma}}$.</li>' +
        '<li><strong>Bước 2 — Thuật toán mô phỏng Monte-Carlo ($N = 10^6$ bit):</strong><br>' +
        '<pre class="code-block">N = 1e6; EbN0_dB = 0:1:10; EbN0 = 10.^(EbN0_dB/10);\n' +
        'bits = rand(1, N) &gt; 0.5;          % 1. Sinh N bit ngẫu nhiên 0/1\n' +
        's = 2*bits - 1;                   % 2. Ánh xạ BPSK: 0-&gt;-1, 1-&gt;+1 (Eb = 1)\n' +
        'BER_sim = zeros(size(EbN0));\n' +
        'for k = 1:length(EbN0)\n' +
        '  sigma = sqrt(1 / (2*EbN0(k)));  % 3. Độ lệch chuẩn nhiễu AWGN\n' +
        '  r = s + sigma * randn(1, N);    % 4. Truyền qua kênh AWGN\n' +
        '  b_hat = (r &gt; 0);                % 5. Quyết định ML (ngưỡng 0)\n' +
        '  BER_sim(k) = mean(b_hat ~= bits); % 6. Đếm tỷ lệ bit sai\n' +
        'end\n' +
        'BER_th = 0.5 * erfc(sqrt(EbN0));  % 7. Lý thuyết chuẩn\n' +
        'semilogy(EbN0_dB, BER_th, "LineWidth", 2); hold on;\n' +
        'semilogy(EbN0_dB, BER_sim, "o"); grid on;</pre></li>' +
        '<li><strong>Bước 3 — Kiểm chứng:</strong> Đường chấm tròn mô phỏng phải nằm chồng khít lên đường lý thuyết $\\frac{1}{2}\\mathrm{erfc}(\\sqrt{E_b/N_0})$ trên thang logarit `semilogy` (muốn điểm $10\\;\\mathrm{dB}$ có $\\mathrm{BER}\\approx 3.9\\times 10^{-6}$ mượt, cần $N \\ge 10^7$ bit).</li>' +
        '</ol>',
      generalMethod: 'Khung 7 bước chuẩn để mô phỏng BER của MỌI điều chế trên AWGN: (1) Sinh bit; (2) Ánh xạ sang chòm sao và tính chính xác $E_b = E_s/k$; (3) Tính $\\sigma = \\sqrt{\\frac{E_b}{2\\gamma}}$; (4) Cộng nhiễu thực/phức $\\sigma\\cdot\\text{randn}$; (5) Ra quyết định ML (so ngưỡng hoặc tìm khoảng cách Euclid ngắn nhất); (6) Tính `mean(b_hat ~= bits)`; (7) Vẽ `semilogy` so với công thức lý thuyết.'
    },
    {
      id: 'es-tb-5-8', chapter: 5, sectionId: '5.7', typeId: 6, source: 'Giáo trình IT4593',
      title: 'BT 5.8: Ảnh hưởng của nhiễu tới hình dạng vùng Voronoi',
      prompt: 'Giải thích ý nghĩa đường biên Voronoi. Khi công suất nhiễu tăng thì hình dạng vùng Voronoi có thay đổi không?',
      hint: 'Phân biệt quy tắc phân hoạch không gian (tất định theo chòm sao) và xác suất điểm thu vượt biên.',
      approach: 'Câu hỏi kiểm tra sự phân biệt tinh tế giữa <strong>biên Voronoi ML</strong> (khi nguồn đồng xác suất, Mục 5.7) và <strong>biên MAP</strong> (khi nguồn không đều, Mục 5.8). Cần nêu rõ cả hai trường hợp để câu trả lời chính xác tuyệt đối không thể bị bắt lỗi.',
      solutionHtml:
        '<ol>' +
        '<li><strong>Ý nghĩa đường biên Voronoi:</strong> Là tập hợp các điểm $\\mathbf{r}\\in\\mathbb{R}^d$ cách đều hai (hoặc nhiều) điểm tín hiệu mẫu gần nhất: $\\|\\mathbf{r}-\\mathbf{s}_i\\| = \\|\\mathbf{r}-\\mathbf{s}_j\\|$. Đường biên đóng vai trò "ranh giới phân xử" chia toàn bộ không gian quan sát thành các vùng quyết định lồi không chồng lấn.</li>' +
        '<li><strong>Khi công suất nhiễu $N_0$ tăng, vùng Voronoi ML có đổi không?</strong><br>' +
        '<strong>KHÔNG đổi!</strong> Bởi vì phương trình đường trung trực $2\\langle\\mathbf{s}_j-\\mathbf{s}_i,\\mathbf{r}\\rangle = \\|\\mathbf{s}_j\\|^2-\\|\\mathbf{s}_i\\|^2$ chỉ phụ thuộc tọa độ các điểm mẫu $\\overline{\\mathcal{M}}$, hoàn toàn không chứa $N_0$.<br>' +
        '<em>Điều thay đổi thực sự:</em> Đám mây phân bố của vector thu $\\mathbf{r} = \\mathbf{s}_i + \\mathbf{n}$ bị loang rộng ra (phương sai $\\sigma^2 = N_0/2$ tăng), khiến xác suất điểm thu văng qua đường biên cố định sang vùng láng giềng tăng lên $\\implies$ SER/BER tăng!</li>' +
        '<li><strong>Lưu ý mở rộng (nếu là bộ thu MAP nguồn không đều):</strong> Lúc đó ranh giới quyết định có thêm số hạng hiệu chỉnh $\\frac{N_0}{2d}\\ln(P_1/P_2)$ (Mục 5.8) nên <em>có</em> dịch chuyển theo $N_0$ (nhiễu càng lớn, biên càng lùi mạnh về phía điểm ít xuất hiện hơn!).</li>' +
        '</ol>',
      generalMethod: 'Khi gặp câu hỏi định tính "nhiễu tăng thì biên Voronoi đổi không?": luôn tách bạch rõ 2 trường hợp — (1) <strong>ML (hoặc MAP đồng xác suất): biên CỐ ĐỊNH</strong>, chỉ xác suất vượt biên tăng; (2) <strong>MAP không đồng xác suất: biên CÓ dịch chuyển theo $N_0$</strong>.'
    },
    {
      id: 'es-tb-5-9', chapter: 5, sectionId: '5.6', typeId: 6, source: 'Giáo trình IT4593',
      title: 'BT 5.9: Tiêu chuẩn ML trên kênh Rayleigh fading $r = hs + n$',
      prompt: 'Với kênh Rayleigh fading $r = hs + n$, tiêu chuẩn ML có còn là $d_E(r, s)$ nhỏ nhất không? Đề xuất điều chỉnh.',
      hint: 'Phân bố có điều kiện là $\\mathcal{N}(hs_i, N_0/2)$.',
      approach: 'Trong kênh fading phẳng biết trước hệ số kênh $h$ (coherent detection, Mục 5.6), tín hiệu mẫu đến máy thu không còn là $s_i$ nữa mà đã bị nhân biên độ/xoay pha thành $h\\,s_i$. Ta lặp lại phép dẫn xuất ML từ hàm mật độ có điều kiện mới $p(r\\mid s_i, h)$.',
      solutionHtml:
        '<ol>' +
        '<li><strong>Kết luận:</strong> Tiêu chuẩn ML <strong>KHÔNG còn là tối thiểu hóa $d_E(r, s_i)$ gốc</strong> (nếu giữ nguyên khoảng cách tới $s_i$ mà không bù $h$, bộ thu sẽ sai lệch nghiêm trọng khi $|h|$ nhỏ hoặc pha $\\angle h$ bị xoay!).</li>' +
        '<li><strong>Suy diễn quy tắc ML đúng (giả sử máy thu biết $h$ — CSI hoàn hảo):</strong><br>' +
        'Cho trước $s_i$ và $h$, do $n\\sim\\mathcal{N}(0, N_0/2)$ (hay $\\mathcal{CN}(0, N_0)$ nếu phức), ta có $r \\mid (s_i, h) \\sim \\mathcal{N}(h\\,s_i,\\, \\sigma^2)$. Lấy logarit hàm mật độ: $$\\hat{s}_{\\mathrm{ML}} = \\arg\\max_{s_i} \\exp\\!\\left(-\\frac{\\|r - h s_i\\|^2}{N_0}\\right) = \\mathbf{\\arg\\min_{s_i \\in \\mathcal{M}} \\|r - h\\,s_i\\|^2}$$</li>' +
        '<li><strong>Hai cách thực thi tương đương khi $h \\neq 0$:</strong><br>' +
        '• <em>Cách 1 (Co-phasing / nhân chòm sao với $h$):</em> Giữ nguyên $r$, so khoảng cách trực tiếp tới chòm sao đã co giãn/xoay $h\\mathbf{s}_i$.<br>' +
        '• <em>Cách 2 (Cân bằng kênh Zero-Forcing):</em> Chia $\\tilde{r} = r/h = s_i + n/h$ rồi so với $s_i$ (chú ý nếu $h$ phức/nhiều ký hiệu, cách 2 làm khuếch đại nhiễu khi $|h|$ nhỏ, nhưng trong bài toán 1 sóng mang đơn thì tương đương về ML vì $|h|^2$ giống nhau cho mọi $s_i$!).</li>' +
        '</ol>',
      generalMethod: 'Khi chuyển từ kênh AWGN sang kênh có hệ số suy hao/khuếch đại đã biết $r = h s + n$: chỉ cần thay mọi $s_i \\mapsto h s_i$ trong hàm hợp lý ML, miền Voronoi và công thức năng lượng ($E_{b,\\text{rx}} = |h|^2 E_b$); sau đó kiểm tra lại nếu $h$ là biến ngẫu nhiên thì hiệu năng trung bình phải lấy kỳ vọng theo phân bố của $|h|^2$.'
    },

    // --- CHƯƠNG 6 (8 essays) ---
    {
      id: 'es-tb-6-1', chapter: 6, sectionId: '6.2', typeId: 5, source: 'Giáo trình IT4593',
      title: 'BT 6.1: Đáp ứng xung và đầu ra Bộ lọc phối hợp của $P_T(t)$',
      prompt: 'Cho $s(t)=1$ trên $[0,T]$ ($0$ khác). a) Định nghĩa và vẽ $h(t)$ của MF; b) Tìm và vẽ đầu ra $y(t)=s(t)*h(t)$.',
      hint: '$h(t)=s(T-t)$, tích chập 2 xung chữ nhật là tam giác cân.',
      approach: 'Xung chữ nhật $P_T(t)$ đối xứng qua tâm $T/2$ nên phép lật ngược và dịch phải $s(T-t)$ giữ nguyên chính nó. Ta tính tích chập $y(t) = \\int s(\\tau)h(t-\\tau)\\,d\\tau$ bằng cách chia các miền chồng lấn theo $t$ (Mục 2.8 &amp; 6.2).',
      solutionHtml:
        '<ol>' +
        '<li><strong>a) Đáp ứng xung bộ lọc phối hợp:</strong> $$h(t) = s(T - t) = P_T(T - t) = \\begin{cases} 1, & 0 \\le t \\le T \\\\ 0, & \\text{khác} \\end{cases}$$ (Đồ thị là hình chữ nhật cao $1$ trên đoạn $[0, T]$, trùng với $s(t)$ do tính đối xứng).</li>' +
        '<li><strong>b) Tính đầu ra tích chập $y(t) = \\int_{-\\infty}^{\\infty} s(\\tau)h(t-\\tau)\\,d\\tau$:</strong><br>' +
        'Hai hàm chỉ đồng thời bằng $1$ khi $0 \\le \\tau \\le T$ và $t - T \\le \\tau \\le t$. Chia 4 khoảng:<br>' +
        '• $t &lt; 0$ hoặc $t &gt; 2T$: không giao nhau $\\implies y(t) = 0$.<br>' +
        '• $0 \\le t \\le T$: giao trên $[0, t] \\implies y(t) = \\int_0^t 1\\,d\\tau = \\mathbf{t}$.<br>' +
        '• $T &lt; t \\le 2T$: giao trên $[t-T, T] \\implies y(t) = \\int_{t-T}^T 1\\,d\\tau = \\mathbf{2T - t}$.</li>' +
        '<li><strong>Mô tả đồ thị &amp; điểm lấy mẫu:</strong> $y(t)$ là hình <strong>tam giác cân trên $[0, 2T]$</strong>, tăng tuyến tính từ $(0,0)$ lên đỉnh cực đại $(T, T)$ (đúng bằng năng lượng $E_s = T$!), rồi giảm tuyến tính về $(2T, 0)$.</li>' +
        '</ol>',
      generalMethod: 'Khi tính tích chập hai xung hữu hạn trên $[0, T]$: luôn viết bất đẳng thức giao $0 \\le \\tau \\le T$ và $t-T \\le \\tau \\le t$, rồi kiểm chứng tính liên tục tại mọi điểm gãy ($t=0, T, 2T$) và kiểm tra đỉnh tại $t=T$ phải đúng bằng năng lượng $\\int_0^T s^2(t)\\,dt$!'
    },
    {
      id: 'es-tb-6-2', chapter: 6, sectionId: '6.3', typeId: 5, source: 'Giáo trình IT4593',
      title: 'BT 6.2: Chuỗi thu–phát $\\pm P_T(t)$ qua Bộ lọc phối hợp ($u_T=101010\\dots$)',
      prompt: 'Cho $\\mathcal{M}=\\{\\pm P_T(t)\\}$ và $u_T=101010\\dots$ Thực hiện 4 ý (a–d) tương tự Bài 15 Ôn tập tự luận.',
      hint: 'Xem chi tiết lời giải tại Bài 15 (Ôn tập tự luận).',
      approach: 'Đây là dạng bài tự luận cực hay thi (tương tự đề CK 2023.2 và Bài 15 Ôn tập tự luận). Vì bộ lọc phối hợp là hệ LTI, ta chỉ cần tìm đáp ứng <em>một ký hiệu đơn</em> $g(t) = (b_1 * h)(t)$ rồi áp dụng nguyên lý xếp chồng tuyến tính cho toàn bộ chuỗi bit dịch thời gian $nT$.',
      solutionHtml:
        '<ol>' +
        '<li><strong>a) Gán nhãn &amp; sóng phát:</strong> $m=2 \\implies k=1, T=T_b$. Quy ước $1 \\leftrightarrow +P_T(t)$, $0 \\leftrightarrow -P_T(t)$. Với chuỗi 6 bit đầu <code>101010</code>, $s(t) = \\sum_{n=0}^5 a[n]P_T(t-nT)$ luân phiên mức $+1, -1, +1, -1, +1, -1$ trên $[0, 6T)$.</li>' +
        '<li><strong>b) Cơ sở trực chuẩn &amp; Bộ lọc phối hợp:</strong> $E_{s_1} = T \\implies b_1(t) = \\frac{1}{\\sqrt{T}}P_T(t)$. Bộ lọc phối hợp: $$h(t) = b_1(T-t) = \\frac{1}{\\sqrt{T}}P_T(t)$$</li>' +
        '<li><strong>c) Đầu ra liên tục $y(t) = (s * h)(t)$:</strong> Đáp ứng với 1 xung $P_T(t)$ là tam giác $g_0(t) = \\frac{1}{\\sqrt{T}}(P_T*P_T)(t)$ trên $[0, 2T]$ đạt đỉnh $+\\sqrt{T}$ tại $t=T$ và bằng $0$ tại $0, 2T$. Cộng chồng $y(t) = \\sum_{n=0}^5 a[n]g_0(t-nT)$ tạo <strong>đường gấp khúc tuyến tính</strong> nối các mốc $(0,0), (T,+\\sqrt{T}), (2T,-\\sqrt{T}), (3T,+\\sqrt{T}), (4T,-\\sqrt{T}), (5T,+\\sqrt{T}), (6T,-\\sqrt{T}), (7T,0)$.</li>' +
        '<li><strong>d) Lấy mẫu tại $t = (n+1)T$ &amp; khôi phục:</strong> Vì $g_0((n-k+1)T) = \\sqrt{T}\\,\\delta[n-k]$, ta được $y((n+1)T) = a[n]\\sqrt{T}$ (không hề có ISI!). So với ngưỡng $0$ thu lại chính xác chuỗi bit <code>101010...</code></li>' +
        '</ol>',
      generalMethod: 'Khi vẽ đầu ra MF cho chuỗi xung chữ nhật $P_T(t)$: vì các tam giác rộng $2T$ nối tiếp nhau từng bước $T$, $y(t)$ luôn là <strong>đường gấp khúc nối thẳng các điểm $(kT,\\, a[k-1]\\sqrt{T})$</strong> (với $a[-1]=0$ và $a[N]=0$ ở hai đầu mút) — vẽ xong trong 15 giây không bao giờ sai!'
    },
    {
      id: 'es-tb-6-3', chapter: 6, sectionId: '6.1', typeId: 5, source: 'Giáo trình IT4593',
      title: 'BT 6.3: Bộ thu cho $\\pm A\\cos(2\\pi f_c t)$ trên AWGN',
      prompt: 'Cho $\\mathcal{M}=\\{\\pm A\\cos(2\\pi f_c t)\\}$ ($0\\le t&lt;T$). a) Xây dựng $\\mathcal{B}$; b) Tính tọa độ chiếu $\\rho_1$ khi phát $s_1$ cộng AWGN; c) Quy tắc ML.',
      hint: '$\\rho_1 = s_{11} + n_1$ với $n_1 \\sim \\mathcal{N}(0, N_0/2)$.',
      approach: 'Bài toán kết nối liền mạch Chương 4 (cơ sở trực chuẩn 1D của BPSK) → Chương 5 (chiếu nhiễu AWGN &amp; quyết định ML) → Chương 6 (cấu trúc bộ thu tương quan/tích phân). Lưu ý giả thiết $2f_c T \\in \\mathbb{Z}^+$ (hoặc $f_c \\gg 1/T$) để tích phân $\\cos^2$ trên $[0, T]$ bằng $T/2$.',
      solutionHtml:
        '<ol>' +
        '<li><strong>a) Cơ sở trực chuẩn $\\mathcal{B}$:</strong> $E_{s_1} = \\int_0^T A^2\\cos^2(2\\pi f_c t)\\,dt = \\frac{A^2 T}{2}$. Vì $s_2 = -s_1$ nên không gian 1 chiều: $$\\mathcal{B} = \\left\\{b_1(t) = \\sqrt{\\frac{2}{T}}P_T(t)\\cos(2\\pi f_c t)\\right\\}, \\qquad \\mathbf{s}_1 = \\left(+A\\sqrt{\\frac{T}{2}}\\right),\\quad \\mathbf{s}_2 = \\left(-A\\sqrt{\\frac{T}{2}}\\right)$$</li>' +
        '<li><strong>b) Tọa độ chiếu $\\rho_1$ khi phát $s_1(t)$ cộng AWGN ($r(t) = s_1(t) + n(t)$):</strong> $$\\rho_1 = \\int_0^T r(t)b_1(t)\\,dt = \\int_0^T s_1(t)b_1(t)\\,dt + \\int_0^T n(t)b_1(t)\\,dt = \\mathbf{A\\sqrt{\\frac{T}{2}} + n_1}$$ trong đó $n_1 \\sim \\mathcal{N}\\!\\left(0,\\, \\frac{N_0}{2}\\right)$, nên $\\rho_1 \\sim \\mathcal{N}\\!\\left(+A\\sqrt{\\frac{T}{2}},\\, \\frac{N_0}{2}\\right)$.</li>' +
        '<li><strong>c) Quy tắc quyết định ML (nguồn đồng xác suất):</strong> So sánh khoảng cách $|\\rho_1 - A\\sqrt{T/2}|$ với $|\\rho_1 + A\\sqrt{T/2}|$, đường biên trung trực tại gốc $0$: $$\\text{Nếu } \\rho_1 &gt; 0 \\implies \\text{chọn } s_1; \\qquad \\text{Nếu } \\rho_1 &lt; 0 \\implies \\text{chọn } s_2$$ (và BER đạt $\\frac{1}{2}\\mathrm{erfc}\\!\\left(\\sqrt{\\frac{A^2 T}{2N_0}}\\right) = \\frac{1}{2}\\mathrm{erfc}\\!\\left(\\sqrt{\\frac{E_b}{N_0}}\\right)$).</li>' +
        '</ol>',
      generalMethod: 'Với bài thiết kế bộ thu không gian tín hiệu 1D cho sóng mang: (1) Chuẩn hóa $b_1(t)$ chia $\\sqrt{E_1}$; (2) Viết nhánh tích phân $\\int_0^T r(t)b_1(t)\\,dt$ (hoặc MF $h(t)=b_1(T-t)$ lấy mẫu tại $T$); (3) Nêu rõ phân bố nhiễu chiếu $n_1\\sim\\mathcal{N}(0,N_0/2)$; (4) Đặt ngưỡng quyết định ML tại trung điểm $(s_{11}+s_{21})/2$.'
    },
    {
      id: 'es-tb-6-4', chapter: 6, sectionId: '6.2', typeId: 5, source: 'Giáo trình IT4593',
      title: 'BT 6.4: Sơ đồ bộ thu Bộ lọc phối hợp cho QPSK ($m=4, k=2$)',
      prompt: 'Viết biểu thức 4 tín hiệu QPSK và xây dựng sơ đồ bộ thu dùng bộ lọc phối hợp.',
      hint: 'QPSK có $d=2$ nên chỉ cần đúng 2 bộ lọc phối hợp $h_1(t)=b_1(T-t)$ và $h_2(t)=b_2(T-t)$.',
      approach: 'Chòm sao QPSK có $m = 4$ ký hiệu nhưng nằm trọn trong không gian <strong>$d = 2$ chiều</strong> (Mục 6.2 &amp; 11.3). Vì vậy bộ thu tối ưu dùng bộ lọc phối hợp chỉ cần <strong>$2$ nhánh song song</strong> (thay vì $4$ nhánh của Correlator), sau đó ra quyết định độc lập theo dấu trên từng trục $r_1, r_2$.',
      solutionHtml:
        '<ol>' +
        '<li><strong>Bước 1 — Biểu thức 4 tín hiệu QPSK trên $[0, T]$</strong> (đặt $E_s = 2E_b$, $f_c T \\in \\mathbb{Z}^+$): $$s_i(t) = \\sqrt{\\frac{2E_s}{T}}P_T(t)\\cos\\!\\left(2\\pi f_c t + (2i-1)\\frac{\\pi}{4}\\right), \\qquad i = 1, 2, 3, 4$$ Khai triển lượng giác theo 2 hàm cơ sở trực chuẩn $b_1(t) = \\sqrt{\\frac{2}{T}}P_T(t)\\cos(2\\pi f_c t)$ và $b_2(t) = -\\sqrt{\\frac{2}{T}}P_T(t)\\sin(2\\pi f_c t)$, ta được 4 tọa độ $\\mathbf{s}_i = (\\pm\\sqrt{E_b},\\; \\pm\\sqrt{E_b})^T$ (gán Gray: $(+,+)\\leftrightarrow 00$, $(-,+)\\leftrightarrow 01$, $(-,-)\\leftrightarrow 11$, $(+,-)\\leftrightarrow 10$).</li>' +
        '<li><strong>Bước 2 — Thiết kế sơ đồ bộ thu 2 nhánh Matched Filter:</strong><br>' +
        '• <em>Nhánh I:</em> Đưa $r(t)$ qua bộ lọc phối hợp $h_1(t) = b_1(T - t)$, lấy mẫu tại $t = (n+1)T$ thu $r_1 = \\pm\\sqrt{E_b} + n_1$.<br>' +
        '• <em>Nhánh Q:</em> Đưa $r(t)$ qua bộ lọc phối hợp $h_2(t) = b_2(T - t)$, lấy mẫu tại $t = (n+1)T$ thu $r_2 = \\pm\\sqrt{E_b} + n_2$ (với $n_1, n_2 \\stackrel{\\text{i.i.d.}}{\\sim}\\mathcal{N}(0, N_0/2)$).</li>' +
        '<li><strong>Bước 3 — Khối quyết định ML &amp; giải gán nhãn ngược:</strong> Nhờ 4 miền Voronoi là 4 góc phần tư, quyết định khoảng cách Euclid thu gọn thành 2 bộ so ngưỡng $0$ độc lập: dấu của $r_1$ khôi phục bit thứ 1 (bảng trên: $r_1&gt;0\\to b_1=0$? Tùy nhãn chọn, VD $(+,+)\\to 11, (-,+)\\to 01, (-,-)\\to 00, (+,-)\\to 10$ cho $r_1&gt;0\\to b_1=1$ và $r_2&gt;0\\to b_2=1$), ghép song song–nối tiếp ra luồng bit gốc.</li>' +
        '</ol>',
      generalMethod: 'Thiết kế bộ thu Matched Filter cho mọi điều chế $m$-PSK/$m$-QAM ($m\\ge 4$): luôn chỉ dựng <strong>$d = 2$ nhánh lọc phối hợp</strong> ứng với $b_1(T-t)$ (đồng pha I) và $b_2(T-t)$ (vuông pha Q), lấy mẫu đồng bộ tại $t=(n+1)T$ thu $(r_1, r_2)$, rồi đưa vào khối so vùng Voronoi (QPSK/QAM vuông tách được thành 2 bộ so ngưỡng độc lập!).'
    },
    {
      id: 'es-tb-6-5', chapter: 6, sectionId: '6.3', typeId: 5, source: 'Giáo trình IT4593',
      title: 'BT 6.5: Tần suất lấy mẫu đầu ra MF & Đồng bộ ký hiệu ($R_b=1\\;\\mathrm{Mbps}, k=3$)',
      prompt: 'Cho $R_b = 1\\;\\mathrm{Mbps}$, $k=3\\;\\mathrm{bit/ký\\ hiệu}$. a) Tính $R_s, T$; b) Tần suất lấy mẫu đầu ra MF; c) Vai trò đồng bộ ký hiệu.',
      hint: '$R_s = R_b / k$, mỗi ký hiệu chỉ lấy 1 mẫu tại $t=(n+1)T$.',
      approach: 'Liên kết quan hệ bit–ký hiệu (Mục 3.3) với nguyên lý lấy mẫu tại $t=(n+1)T$ của bộ lọc phối hợp (Mục 6.3). Điểm cốt lõi cần nhấn mạnh là bộ lấy mẫu sau MF chạy ở <strong>tốc độ ký hiệu $R_s$</strong> (chứ không phải tốc độ bit $R_b$!).',
      solutionHtml:
        '<ol>' +
        '<li><strong>a) Tốc độ ký hiệu $R_s$ và chu kỳ ký hiệu $T$:</strong> $$R_s = \\frac{R_b}{k} = \\frac{10^6}{3} \\approx \\mathbf{333.33\\;[\\mathrm{kbaud}]} \\qquad \\implies \\qquad T = \\frac{1}{R_s} = \\frac{k}{R_b} = \\mathbf{3\\;[\\mu\\mathrm{s}]}$$</li>' +
        '<li><strong>b) Tần suất lấy mẫu ở đầu ra bộ lọc phối hợp:</strong> Mỗi chu kỳ ký hiệu $T = 3\\;\\mu\\mathrm{s}$, bộ lọc phối hợp chỉ được lấy mẫu <strong>đúng $1$ lần</strong> tại thời điểm đạt đỉnh $t = (n+1)T$ (tức $3, 6, 9, \\dots\\;\\mu\\mathrm{s}$). Do đó tần suất lấy mẫu đúng bằng: $$f_{\\text{mẫu, sau MF}} = R_s = \\frac{1}{T} \\approx \\mathbf{333.33\\;[\\mathrm{kHz}]}$$</li>' +
        '<li><strong>c) Vai trò của đồng bộ ký hiệu (Symbol Synchronization):</strong> Nếu đồng hồ lấy mẫu lệch pha $\\Delta t \\neq 0$ (lấy tại $(n+1)T + \\Delta t$): (1) Biên độ tín hiệu hữu ích tụt xuống khỏi đỉnh cực đại (giảm $\\mathrm{SNR}$); (2) Năng lượng của ký hiệu kế cận chưa về $0$ nên tràn vào gây <strong>ISI</strong>; (3) Nếu sai tần số $R_s$, độ lệch tích lũy dần làm trượt hẳn sang ký hiệu khác (mất khung dữ liệu).</li>' +
        '</ol>',
      generalMethod: 'Cần phân biệt rõ 2 tốc độ lấy mẫu ở máy thu số: (1) Lấy mẫu đầu vào ADC/DSP (phải thỏa Nyquist $f_s \\ge 2f_{\\max}$ để biểu diễn dạng sóng); (2) <strong>Lấy mẫu đầu ra Matched Filter</strong> (chỉ lấy đúng $1$ mẫu/ký hiệu, tần số $= R_s = R_b / k$ tại các mốc $t=(n+1)T$).'
    },
    {
      id: 'es-tb-6-6', chapter: 6, sectionId: '6.4', typeId: 6, source: 'Giáo trình IT4593',
      title: 'BT 6.6: Quyết định ML trên Bộ thu tương quan có năng lượng không bằng nhau',
      prompt: 'Một bộ thu tương quan $m=3$ tín hiệu có $E_{s_1}=1, E_{s_2}=2, E_{s_3}=1.5$. Giá trị tương quan đo được là $0.9, 1.5, 1.0$. Chọn tín hiệu nào?',
      hint: 'Dùng đại lượng ML cho bộ thu tương quan: $\\Lambda_i = R_{\\rho, s_i} - \\frac{1}{2}E_{s_i}$.',
      approach: 'Đây là bẫy kinh điển của bộ thu tương quan (Mục 6.4): vì $3$ tín hiệu có <strong>năng lượng khác nhau</strong>, ta <em>không được</em> chọn tín hiệu có giá trị tương quan lớn nhất một cách mù quáng mà bắt buộc phải trừ đi số hạng bù năng lượng <strong>$-\\frac{1}{2}E_{s_i}$</strong>!',
      solutionHtml:
        '<ol>' +
        '<li><strong>Bước 1 — Nhắc lại công thức quyết định ML cho Correlator:</strong> Từ $\\|\\boldsymbol{\\rho}-\\mathbf{s}_i\\|^2 = \\|\\boldsymbol{\\rho}\\|^2 - 2\\langle\\boldsymbol{\\rho}, \\mathbf{s}_i\\rangle + E_{s_i}$: $$\\hat{s}_{\\mathrm{ML}} = \\arg\\max_{i=1,2,3} \\Lambda_i, \\qquad \\Lambda_i = \\int_0^T r(t)s_i(t)\\,dt - \\frac{1}{2}E_{s_i}$$</li>' +
        '<li><strong>Bước 2 — Tính chỉ số $\\Lambda_i$ cho từng nhánh:</strong><br>' +
        '• Nhánh $1$: $\\Lambda_1 = 0.9 - \\frac{1}{2}(1) = 0.9 - 0.5 = \\mathbf{0.40}$.<br>' +
        '• Nhánh $2$: $\\Lambda_2 = 1.5 - \\frac{1}{2}(2) = 1.5 - 1.0 = \\mathbf{0.50}$ (LỚN NHẤT!).<br>' +
        '• Nhánh $3$: $\\Lambda_3 = 1.0 - \\frac{1}{2}(1.5) = 1.0 - 0.75 = \\mathbf{0.25}$.</li>' +
        '<li><strong>Kết luận:</strong> Vì $\\Lambda_2 = 0.50$ lớn nhất, bộ thu chọn <strong>$s_2$</strong>. (Thử tưởng tượng nếu $R_1 = 0.9, R_2 = 1.3$ thì dù $R_2 &gt; R_1$, ta vẫn phải chọn $s_1$ vì $\\Lambda_1=0.40 &gt; \\Lambda_2=0.30$!).</li>' +
        '</ol>',
      generalMethod: 'Với mọi bài quyết định ML bằng bộ thu tương quan: luôn kiểm tra ngay các $E_{s_i}$ có bằng nhau không. Nếu khác nhau, lập bảng 3 cột $(R_i,\\ \\frac{1}{2}E_{s_i},\\ \\Lambda_i = R_i - \\frac{1}{2}E_{s_i})$ rồi chọn dòng có $\\Lambda_i$ lớn nhất.'
    },
    {
      id: 'es-tb-6-7', chapter: 6, sectionId: '6.2', typeId: 5, source: 'Giáo trình IT4593',
      title: 'BT 6.7: SNR đầu ra bộ lọc phối hợp cho $s(t)=\\sqrt{\\frac{2E_b}{T}}\\cos(2\\pi f_c t)$',
      prompt: 'Cho $s(t)=\\sqrt{\\frac{2E_b}{T}}\\cos(2\\pi f_c t)$ trên $[0, T]$, nhiễu $N_0/2$. a) Thiết kế MF; b) Tính SNR đầu ra; c) So với tích phân thường.',
      hint: '$E_s = E_b \\implies \\mathrm{SNR}_{\\max} = \\frac{2E_b}{N_0}$.',
      approach: 'Tính năng lượng của tín hiệu BPSK đã chuẩn hóa theo $E_b$, áp dụng trực tiếp công thức đáp ứng xung MF và $\\mathrm{SNR}_{\\max}$ (Mục 6.2), sau đó phân tích bản chất vì sao mạch tích phân không nhân sóng mang (tích phân thường) thua kém MF trên xung dao động.',
      solutionHtml:
        '<ol>' +
        '<li><strong>a) Thiết kế đáp ứng xung MF:</strong> Với tín hiệu thực tồn tại trên $[0, T]$, lấy $k=1$: $$h(t) = s(T - t) = \\sqrt{\\frac{2E_b}{T}}P_T(t)\\cos\\!\\big(2\\pi f_c(T - t)\\big)$$ (Nếu $f_c T \\in \\mathbb{Z}^+$ thì $\\cos(2\\pi f_c(T-t)) = \\cos(2\\pi f_c t)$).</li>' +
        '<li><strong>b) Tính năng lượng &amp; SNR tối đa tại $t = T$:</strong><br>' +
        'Năng lượng: $E_s = \\int_0^T \\frac{2E_b}{T}\\cos^2(2\\pi f_c t)\\,dt = \\frac{2E_b}{T}\\cdot\\frac{T}{2} = E_b$ (giả thiết $2f_c T\\in\\mathbb{Z}^+$).<br>' +
        'Thay vào công thức cực đại của MF trên AWGN ($G_n(f)=N_0/2$): $$\\mathrm{SNR}_{\\max} = \\frac{2E_s}{N_0} = \\mathbf{\\frac{2E_b}{N_0}}$$</li>' +
        '<li><strong>c) So sánh với bộ tích phân thường ($h_{\\text{thường}}(t) = P_T(t)$):</strong> Bộ tích phân thường chỉ cộng dồn không nhân trọng số với dạng sóng; với $s(t)=\\sqrt{\\frac{2E_b}{T}}\\cos(2\\pi f_c t)$ có trung bình gần $0$ trên $[0, T]$ (nếu $f_c T \\in \\mathbb{Z}^+$ thì $\\int_0^T s(t)\\,dt = 0$!), đầu ra tín hiệu gần như <strong>triệt tiêu về $0$ ($\\mathrm{SNR}\\approx 0$)!</strong> Ngay cả với xung tam giác hay RC, tích phân thường vẫn cho SNR thấp hơn MF (chỉ riêng xung chữ nhật phẳng không đổi dấu mới ngang bằng MF).</li>' +
        '</ol>',
      generalMethod: 'Khi thiết kế MF và đánh giá SNR cho bất kỳ xung $s(t)$ nào: (1) Viết $h(t)=s^*(T-t)$; (2) Tính chính xác $E_s = \\int_0^T |s(t)|^2\\,dt$; (3) Kết luận $\\mathrm{SNR}_{\\max} = 2E_s/N_0$ (chú ý bất biến với hình dáng xung — chỉ phụ thuộc năng lượng $E_s$!).'
    },
    {
      id: 'es-tb-6-8', chapter: 6, sectionId: '6.2', typeId: 5, source: 'Giáo trình IT4593',
      title: 'BT 6.8: Chứng minh tính tối ưu SNR của Bộ lọc phối hợp $h(t)=s(T-t)$',
      prompt: 'Chứng minh với kênh $r(t)=s(t)+n(t)$, lựa chọn $h(t)=s(T-t)$ làm $\\mathrm{SNR}(T)$ đạt cực đại.',
      hint: 'Dùng bất đẳng thức Cauchy–Schwarz trong miền tần số.',
      approach: 'Đây là chứng minh kinh điển thường gặp trong câu hỏi tự luận lý thuyết Chương 6 (Mục 6.2). Ta làm việc trong miền tần số để biến tích chập tín hiệu thành tích $S(f)H(f)$ và công suất nhiễu trắng ra khỏi bộ lọc thành tích phân $\\frac{N_0}{2}\\int |H(f)|^2 df$, rồi áp dụng <strong>bất đẳng thức Cauchy–Schwarz</strong> và xét dấu bằng.',
      solutionHtml:
        '<ol>' +
        '<li><strong>Bước 1 — Tín hiệu và công suất tín hiệu tại $t = T$:</strong> Qua bộ lọc LTI bất kỳ $H(f)$, phổ tín hiệu đầu ra là $Y_s(f) = S(f)H(f)$. Biến đổi Fourier ngược tại $t = T$: $$y_s(T) = \\int_{-\\infty}^{\\infty} S(f)H(f)e^{j2\\pi f T}\\,df \\implies |y_s(T)|^2 = \\left|\\int_{-\\infty}^{\\infty} S(f)H(f)e^{j2\\pi f T}\\,df\\right|^2$$</li>' +
        '<li><strong>Bước 2 — Công suất nhiễu trung bình ở đầu ra:</strong> Do $G_n(f) = N_0/2$, PSD nhiễu ra là $G_{\\tilde{n}}(f) = \\frac{N_0}{2}|H(f)|^2$, suy ra: $$\\sigma_{\\tilde{n}}^2 = \\int_{-\\infty}^{\\infty} \\frac{N_0}{2}|H(f)|^2\\,df$$</li>' +
        '<li><strong>Bước 3 — Áp dụng bất đẳng thức Cauchy–Schwarz:</strong> Đặt $A(f) = S(f)e^{j2\\pi f T}$ và $B(f) = H(f)$, ta có $\\left|\\int A(f)B(f)\\,df\\right|^2 \\le \\left(\\int |A(f)|^2 df\\right)\\left(\\int |B(f)|^2 df\\right)$: $$\\mathrm{SNR}(T) = \\frac{|y_s(T)|^2}{\\sigma_{\\tilde{n}}^2} \\le \\frac{\\left(\\int_{-\\infty}^{\\infty} |S(f)|^2\\,df\\right)\\left(\\int_{-\\infty}^{\\infty} |H(f)|^2\\,df\\right)}{\\frac{N_0}{2}\\int_{-\\infty}^{\\infty} |H(f)|^2\\,df} = \\frac{2}{N_0}\\int_{-\\infty}^{\\infty} |S(f)|^2\\,df = \\mathbf{\\frac{2E_s}{N_0}}$$ (bước cuối dùng Định lý Parseval $\\int |S(f)|^2 df = E_s$).</li>' +
        '<li><strong>Bước 4 — Điều kiện xảy ra dấu bằng (tối ưu):</strong> Dấu "$=$" đạt khi và chỉ khi $B(f) = c\\,A^*(f)$ ($c\\neq 0$ tùy ý): $$H(f) = c\\,S^*(f)e^{-j2\\pi f T} \\xleftrightarrow{\\mathcal{F}^{-1}} h(t) = c\\,s^*(T - t)$$ Chọn $c = 1$ và với tín hiệu thực $s(t)$, ta thu được <strong>$h(t) = s(T - t)$</strong>.</li>' +
        '</ol>',
      generalMethod: 'Khi chứng minh bất đẳng thức cực trị cho SNR đầu ra bộ lọc tuyến tính: chuyển toàn bộ sang miền tần số $\\to$ viết tỷ số $|\\int SHe^{j2\\pi fT}df|^2 / (\\frac{N_0}{2}\\int |H|^2 df)$ $\\to$ áp dụng Cauchy–Schwarz $\\to$ rút gọn $\\int |H|^2 df$ $\\to$ kết luận điều kiện dấu bằng $H(f)=cS^*(f)e^{-j2\\pi fT}$.'
    },

    // --- CHƯƠNG 7 (7 essays) ---
    {
      id: 'es-tb-7-1', chapter: 7, sectionId: '7.3', typeId: 6, source: 'Giáo trình IT4593',
      title: 'BT 7.1: Vì sao chỉ xét $\\mathrm{erfc}(x)$ trên $x\\ge 0$ trong tính xác suất lỗi?',
      prompt: 'Tại sao khi tính xác suất lỗi trong kênh AWGN ta không quan tâm giá trị $\\mathrm{erfc}(x)$ với $x &lt; 0$?',
      hint: 'Liên hệ dấu của $x$ với khoảng cách từ điểm phát tới biên Voronoi và xác suất lỗi tối đa $1/2$.',
      approach: 'Phân tích cả về mặt <strong>hình học miền quyết định Voronoi</strong> lẫn <strong>tính chất hàm $\\mathrm{erfc}(x)$</strong> (Mục 7.2 &amp; 7.3): kiểm tra dấu của đối số $x = \\frac{a}{\\sqrt{2}\\sigma}$ và nêu công thức đối xứng $\\mathrm{erfc}(-x) = 2 - \\mathrm{erfc}(x)$ phòng trường hợp đặc biệt cần dùng.',
      solutionHtml:
        '<ol>' +
        '<li><strong>Lý do hình học (Voronoi ML):</strong> Mỗi điểm tín hiệu $\\mathbf{s}_i$ luôn nằm hoàn toàn bên trong miền Voronoi $\\mathcal{V}(\\mathbf{s}_i)$ của chính nó, nên khoảng cách vuông góc $a = d_E(\\mathbf{s}_i, \\partial\\mathcal{V})$ từ điểm phát tới mọi ranh giới quyết định luôn <strong>không âm ($a \\ge 0$)</strong>. Do $\\sigma &gt; 0$, đối số của hàm $\\mathrm{erfc}$ là $x = \\frac{a}{\\sqrt{2}\\sigma} \\ge 0$.</li>' +
        '<li><strong>Lý do xác suất &amp; hiệu năng:</strong> Giá trị $\\frac{1}{2}\\mathrm{erfc}(x)$ chạy từ $0.5$ (tại $x=0$, tức $E_b=0$ — đoán mò!) giảm về $0$ (khi $x\\to+\\infty$). Nếu $x &lt; 0$, ta có $\\frac{1}{2}\\mathrm{erfc}(x) &gt; 0.5$ (xác suất sai cao hơn đoán mò, chỉ xảy ra nếu đặt <em>sai</em> ngưỡng vượt qua cả điểm phát!).</li>' +
        '<li><strong>Trường hợp cần tính gián tiếp (tính đối xứng):</strong> Nếu bài toán xác suất chung (như MAP ngưỡng lệch mạnh) xuất hiện $x &lt; 0$, chỉ cần dùng đồng nhất thức <strong>$\\mathrm{erfc}(-|x|) = 2 - \\mathrm{erfc}(|x|)$</strong> nên bảng tra vẫn chỉ cần liệt kê $x \\ge 0$!</li>' +
        '</ol>',
      generalMethod: 'Mọi câu hỏi về miền giá trị hàm $\\mathrm{erfc}(x)$ trong AWGN: luôn liên hệ (1) Đối số $x = a/(\\sqrt{2}\\sigma) \\ge 0$ vì $a$ là khoảng cách tới biên Voronoi; (2) $\\mathrm{erfc}(0)=1 \\implies P_e(0)=0.5$; (3) Tính chất đối xứng $\\mathrm{erfc}(-x) = 2 - \\mathrm{erfc}(x)$.'
    },
    {
      id: 'es-tb-7-2', chapter: 7, sectionId: '7.2', typeId: 6, source: 'Giáo trình IT4593',
      title: 'BT 7.2: Định nghĩa vùng Voronoi và công thức SER cho 4-PAM ($\\pm A, \\pm 3A$)',
      prompt: 'Cho $\\overline{\\mathcal{M}}=\\{-3A, -A, +A, +3A\\}$ trên AWGN $n\\sim\\mathcal{N}(0, N_0/2)$. Định nghĩa các vùng Voronoi và xây dựng công thức SER.',
      hint: 'Biên tại $-2A, 0, +2A$; tính tổng xác suất rơi ra ngoài từng vùng rồi chia $4$.',
      approach: 'Đây là mẫu bài kinh điển tính SER <strong>chính xác</strong> cho $m$-PAM trên trục 1D (Mục 7.2 &amp; 10.4). Mấu chốt là phân biệt số phía gây lỗi của <strong>2 điểm biên ngoài</strong> (chỉ sai về 1 phía!) với <strong>2 điểm nằm giữa</strong> (sai về cả 2 phía!).',
      solutionHtml:
        '<ol>' +
        '<li><strong>Bước 1 — Dựng 4 miền Voronoi trên trục số thực</strong> (các trung điểm giữa các cặp kề là $-2A,\\ 0,\\ +2A$):<br>' +
        '• $\\mathcal{V}(-3A) = (-\\infty,\\ -2A)$; &nbsp; $\\mathcal{V}(-A) = (-2A,\\ 0)$; &nbsp; $\\mathcal{V}(+A) = (0,\\ +2A)$; &nbsp; $\\mathcal{V}(+3A) = (+2A,\\ +\\infty)$.</li>' +
        '<li><strong>Bước 2 — Tính xác suất lỗi có điều kiện cho từng ký hiệu</strong> (với $n\\sim\\mathcal{N}(0, N_0/2) \\implies \\Pr(n&gt;A) = \\Pr(n&lt;-A) = \\frac{1}{2}\\mathrm{erfc}\\!\\left(\\frac{A}{\\sqrt{N_0}}\\right)$):<br>' +
        '• $s_1 = -3A$: sai khi $r &gt; -2A \\iff n &gt; +A \\implies P_e(s_1) = \\frac{1}{2}\\mathrm{erfc}\\!\\left(\\frac{A}{\\sqrt{N_0}}\\right)$.<br>' +
        '• $s_2 = -A$: sai khi $r &lt; -2A$ hoặc $r &gt; 0 \\iff |n| &gt; A \\implies P_e(s_2) = 2\\cdot\\frac{1}{2}\\mathrm{erfc}\\!\\left(\\frac{A}{\\sqrt{N_0}}\\right) = \\mathrm{erfc}\\!\\left(\\frac{A}{\\sqrt{N_0}}\\right)$.<br>' +
        '• $s_3 = +A$: tương tự $s_2$, $P_e(s_3) = \\mathrm{erfc}\\!\\left(\\frac{A}{\\sqrt{N_0}}\\right)$.<br>' +
        '• $s_4 = +3A$: tương tự $s_1$, $P_e(s_4) = \\frac{1}{2}\\mathrm{erfc}\\!\\left(\\frac{A}{\\sqrt{N_0}}\\right)$.</li>' +
        '<li><strong>Bước 3 — Trung bình toàn bộ 4 ký hiệu đồng xác suất ($1/4$):</strong> $$\\mathrm{SER} = \\frac{1}{4}\\left(\\frac{1}{2} + 1 + 1 + \\frac{1}{2}\\right)\\mathrm{erfc}\\!\\left(\\frac{A}{\\sqrt{N_0}}\\right) = \\mathbf{\\frac{3}{4}\\mathrm{erfc}\\!\\left(\\frac{A}{\\sqrt{N_0}}\\right)}$$</li>' +
        '</ol>',
      generalMethod: 'Công thức tổng quát SER chính xác cho mọi $m$-PAM $\\{\\pm A, \\pm 3A,\\dots,\\pm(m-1)A\\}$ trên nhiễu $\\sigma^2$: có $2$ điểm biên ($1$ phía) và $m-2$ điểm giữa ($2$ phía), nên tổng trọng số phía lỗi là $2\\cdot 1 + (m-2)\\cdot 2 = 2(m-1)$. Trung bình: $\\mathrm{SER} = \\frac{m-1}{m}\\mathrm{erfc}\\!\\left(\\frac{A}{\\sqrt{2}\\sigma}\\right)$ (kiểm tra $m=4,\\ \\sigma=\\sqrt{N_0/2}$ cho đúng $\\frac{3}{4}\\mathrm{erfc}(A/\\sqrt{N_0})$ ✓).'
    },
    {
      id: 'es-tb-7-3', chapter: 7, sectionId: '7.2', typeId: 6, source: 'Giáo trình IT4593',
      title: 'BT 7.3: Tín hiệu trực giao FSK — Cơ sở, vector và Xác suất lỗi',
      prompt: 'Cho $\\mathcal{M}=\\{s_1=\\sqrt{\\frac{2E_b}{T}}\\cos(2\\pi f_0 t),\\ s_2=\\sqrt{\\frac{2E_b}{T}}\\cos(2\\pi f_1 t)\\}$ với $|f_1-f_0|=\\frac{1}{T}$. 1) Tính năng lượng; 2) Tìm $\\mathcal{B}$ và $\\mathcal{S}$; 3) Rời rạc hóa; 4) Tính xác suất lỗi trong $n\\sim\\mathcal{N}(0,N_0/2)$.',
      hint: 'Hai tín hiệu trực giao tạo chòm sao 2D tại $(\\sqrt{E_b}, 0)$ và $(0, \\sqrt{E_b})$ với $d_{\\min}=\\sqrt{2E_b}$.',
      approach: 'Bài toán tổng hợp trọn vẹn từ Chương 4 đến Chương 7 cho <strong>2-FSK trực giao</strong>. Điểm mấu chốt ở ý (4) là khi chiếu lên 2 trục độc lập, biên quyết định là đường chéo $r_1 = r_2$, dẫn đến biến ngẫu nhiên hiệu $n_2 - n_1$ có phương sai <strong>gấp đôi</strong> ($N_0/2 + N_0/2 = N_0$)!',
      solutionHtml:
        '<ol>' +
        '<li><strong>1) Năng lượng từng tín hiệu</strong> (giả thiết $2f_0 T, 2f_1 T \\in \\mathbb{Z}^+$): $$E_{s_1} = \\int_0^T \\frac{2E_b}{T}\\cos^2(2\\pi f_0 t)\\,dt = E_b, \\qquad E_{s_2} = \\int_0^T \\frac{2E_b}{T}\\cos^2(2\\pi f_1 t)\\,dt = E_b$$</li>' +
        '<li><strong>2) Trực giao, cơ sở $\\mathcal{B}$ &amp; không gian $\\mathcal{S}$:</strong> Do $|f_1 - f_0| = 1/T$, $\\int_0^T \\cos(2\\pi f_0 t)\\cos(2\\pi f_1 t)\\,dt = \\frac{1}{2}\\int_0^T [\\cos(2\\pi(f_1-f_0)t) + \\cos(2\\pi(f_1+f_0)t)]\\,dt = 0$. Vậy hai tín hiệu trực giao, cơ sở 2D là: $$b_1(t)=\\sqrt{\\frac{2}{T}}P_T(t)\\cos(2\\pi f_0 t), \\qquad b_2(t)=\\sqrt{\\frac{2}{T}}P_T(t)\\cos(2\\pi f_1 t)$$ và $\\mathcal{S} = \\{\\alpha_1 b_1(t) + \\alpha_2 b_2(t) \\mid \\alpha_1, \\alpha_2\\in\\mathbb{R}\\}$.</li>' +
        '<li><strong>3) Rời rạc hóa:</strong> $\\mathbf{s}_1 = (\\sqrt{E_b},\\ 0)^T$ và $\\mathbf{s}_2 = (0,\\ \\sqrt{E_b})^T$ (khoảng cách $d = \\sqrt{E_b + E_b} = \\sqrt{2E_b}$).</li>' +
        '<li><strong>4) Xác suất lỗi trên AWGN ($n_1, n_2 \\stackrel{\\text{i.i.d.}}{\\sim}\\mathcal{N}(0, N_0/2)$):</strong><br>' +
        'Biên Voronoi là đường trung trực $r_1 = r_2$. Khi phát $\\mathbf{s}_1$, lỗi xảy ra khi $r_2 &gt; r_1 \\iff n_2 &gt; \\sqrt{E_b} + n_1 \\iff (n_2 - n_1) &gt; \\sqrt{E_b}$.<br>' +
        'Đặt $Z = n_2 - n_1$: vì độc lập nên $Z \\sim \\mathcal{N}(0,\\ N_0/2 + N_0/2) = \\mathcal{N}(0,\\ N_0)$ ($\\sigma_Z = \\sqrt{N_0}$!). Áp dụng công thức đuôi Gauss: $$P_b(e) = P_s(e) = \\Pr(Z &gt; \\sqrt{E_b}) = \\frac{1}{2}\\mathrm{erfc}\\!\\left(\\frac{\\sqrt{E_b}}{\\sqrt{2}\\sigma_Z}\\right) = \\mathbf{\\frac{1}{2}\\mathrm{erfc}\\!\\left(\\sqrt{\\frac{E_b}{2N_0}}\\right)}$$</li>' +
        '</ol>',
      generalMethod: 'Khi tính xác suất lỗi giữa hai điểm bất kỳ trong $\\mathbb{R}^2$ có biên là đường thẳng nghiêng: thay vì tích phân kép 2D phức tạp, chỉ cần chuyển bất đẳng thức $r_2 &gt; r_1$ thành $Z = (n_2 - n_1) &gt; a$ (hoặc chiếu lên vector đơn vị pháp tuyến $\\mathbf{u}$), tính $\\sigma_Z^2$, rồi áp dụng công thức 1D $\\frac{1}{2}\\mathrm{erfc}(a/(\\sqrt{2}\\sigma_Z))$!'
    },
    {
      id: 'es-tb-7-4', chapter: 7, sectionId: '7.3', typeId: 6, source: 'Giáo trình IT4593',
      title: 'BT 7.4: Chứng minh $\\Pr(n &gt; x)$ qua $\\mathrm{erfc}$ cho $n\\sim\\mathcal{N}(0, \\sigma^2)$',
      prompt: 'Chứng minh với $n\\sim\\mathcal{N}(0,\\sigma^2)$, xác suất $\\Pr(n&gt;x) = \\frac{1}{2}\\mathrm{erfc}\\left(\\frac{x}{\\sqrt{2}\\sigma}\\right)$ và giải thích ý nghĩa vật lý.',
      hint: 'Đặt biến đổi $t = \\frac{u}{\\sqrt{2}\\sigma}$ trong tích phân hàm mật độ Gauss.',
      approach: 'Xuất phát từ tích phân xác suất của PDF phân phối chuẩn $\\mathcal{N}(0, \\sigma^2)$, ta dùng phép đổi biến tuyến tính đưa số mũ $-u^2/(2\\sigma^2)$ về dạng chuẩn $-t^2$ của hàm bù sai số $\\mathrm{erfc}(z) = \\frac{2}{\\sqrt{\\pi}}\\int_z^{\\infty} e^{-t^2}\\,dt$ (Mục 7.3).',
      solutionHtml:
        '<ol>' +
        '<li><strong>Bước 1 — Viết tích phân xác suất từ PDF chuẩn:</strong> $$\\Pr(n &gt; x) = \\int_x^{\\infty} f_n(u)\\,du = \\int_x^{\\infty} \\frac{1}{\\sqrt{2\\pi}\\,\\sigma}\\exp\\!\\left(-\\frac{u^2}{2\\sigma^2}\\right)du$$</li>' +
        '<li><strong>Bước 2 — Đổi biến số:</strong> Đặt $t = \\frac{u}{\\sqrt{2}\\sigma} \\implies u = \\sqrt{2}\\sigma\\,t \\implies du = \\sqrt{2}\\sigma\\,dt$.<br>Đổi cận: khi $u = x \\to t = \\frac{x}{\\sqrt{2}\\sigma}$; khi $u \\to +\\infty \\to t \\to +\\infty$.</li>' +
        '<li><strong>Bước 3 — Rút gọn về định nghĩa $\\mathrm{erfc}$:</strong> $$\\Pr(n &gt; x) = \\frac{\\sqrt{2}\\sigma}{\\sqrt{2\\pi}\\,\\sigma}\\int_{\\frac{x}{\\sqrt{2}\\sigma}}^{\\infty} e^{-t^2}\\,dt = \\frac{1}{2}\\underbrace{\\left(\\frac{2}{\\sqrt{\\pi}}\\int_{\\frac{x}{\\sqrt{2}\\sigma}}^{\\infty} e^{-t^2}\\,dt\\right)}_{\\mathrm{erfc}\\left(\\frac{x}{\\sqrt{2}\\sigma}\\right)} = \\mathbf{\\frac{1}{2}\\mathrm{erfc}\\!\\left(\\frac{x}{\\sqrt{2}\\sigma}\\right)}$$</li>' +
        '<li><strong>Ý nghĩa vật lý:</strong> $x$ đóng vai trò biên độ dự trữ an toàn (nửa khoảng cách $d/2$ từ điểm phát tới biên Voronoi); khi nhiễu tức thời $n &gt; x$, vector thu vượt biên quyết định gây lỗi ký hiệu/bit.</li>' +
        '</ol>',
      generalMethod: 'Mỗi khi gặp biến ngẫu nhiên Gauss có kỳ vọng $\\mu$ và phương sai $\\sigma^2$ khác chuẩn ($\\sigma^2 \\neq N_0/2$): cứ đặt $t = \\frac{u - \\mu}{\\sqrt{2}\\sigma}$ sẽ luôn thu ngay công thức vạn năng $\\Pr(X &gt; x) = \\frac{1}{2}\\mathrm{erfc}\\!\\left(\\frac{x-\\mu}{\\sqrt{2}\\sigma}\\right)$ — tuyệt đối không học vẹt mỗi mẫu $\\sqrt{N_0}$!'
    },
    {
      id: 'es-tb-7-5', chapter: 7, sectionId: '7.4', typeId: 6, source: 'Giáo trình IT4593',
      title: 'BT 7.5: Tìm $E_b/N_0$ [dB] cần thiết để BPSK đạt $\\mathrm{BER}=10^{-5}$ vs $10^{-3}$',
      prompt: 'Cho $\\mathrm{BER}=\\frac{1}{2}\\mathrm{erfc}(\\sqrt{E_b/N_0})$. Tính $E_b/N_0$ (dB) để đạt $\\mathrm{BER}=10^{-5}$ và so sánh với $\\mathrm{BER}=10^{-3}$.',
      hint: 'Tra ngược $\\mathrm{erfc}(u) = 2\\cdot 10^{-5} \\implies u \\approx 3.016$; $\\mathrm{erfc}(u)=2\\cdot 10^{-3} \\implies u\\approx 2.185$.',
      approach: 'Bài toán ngược tìm $E_b/N_0$ yêu cầu từ mục tiêu chất lượng BER (Mục 7.4). Quy trình gồm 3 bước: nhân đôi BER để lấy giá trị $\\mathrm{erfc}(u)$, tra ngược $u = \\mathrm{erfc}^{-1}(2\\cdot\\mathrm{BER})$, bình phương $u^2 = E_b/N_0$ rồi lấy $10\\log_{10}$.',
      solutionHtml:
        '<ol>' +
        '<li><strong>Trường hợp 1 — Mục tiêu $\\mathrm{BER} = 10^{-5}$:</strong><br>' +
        '$\\frac{1}{2}\\mathrm{erfc}(u) = 10^{-5} \\implies \\mathrm{erfc}(u) = 2\\times 10^{-5}$.<br>' +
        'Tra bảng / hàm `erfcinv`: $u = \\sqrt{E_b/N_0} \\approx 3.0157$.<br>' +
        'Bình phương: $E_b/N_0 = u^2 \\approx 9.0947 \\implies 10\\log_{10}(9.0947) \\approx \\mathbf{9.59\\;[\\mathrm{dB}]}$.</li>' +
        '<li><strong>Trường hợp 2 — Mục tiêu $\\mathrm{BER} = 10^{-3}$:</strong><br>' +
        '$\\mathrm{erfc}(u) = 2\\times 10^{-3} \\implies u = \\sqrt{E_b/N_0} \\approx 2.1851$.<br>' +
        'Bình phương: $E_b/N_0 = u^2 \\approx 4.7748 \\implies 10\\log_{10}(4.7748) \\approx \\mathbf{6.79\\;[\\mathrm{dB}]}$.</li>' +
        '<li><strong>So sánh &amp; nhận xét:</strong> $\\Delta(E_b/N_0)_{\\mathrm{dB}} = 9.59 - 6.79 = \\mathbf{2.80\\;\\mathrm{dB}}$ (chưa tới gấp đôi công suất phát!) nhưng đã kéo xác suất lỗi bit giảm tới <strong>$100$ lần</strong>! Đó là đặc trưng dạng "thác nước" (waterfall) dốc đứng của đường cong BER.</li>' +
        '</ol>',
      generalMethod: 'Ba mốc vàng cần nhớ của BPSK/QPSK khi đi thi không có máy tính tra `erfcinv`: $\\mathrm{BER}=10^{-3} \\leftrightarrow 6.8\\;\\mathrm{dB}$; $\\mathrm{BER}=10^{-4} \\leftrightarrow 8.4\\;\\mathrm{dB}$; $\\mathrm{BER}=10^{-5} \\leftrightarrow 9.6\\;\\mathrm{dB}$; $\\mathrm{BER}=10^{-6} \\leftrightarrow 10.5\\;\\mathrm{dB}$.'
    },
    {
      id: 'es-tb-7-6', chapter: 7, sectionId: '7.4', typeId: 8, source: 'Giáo trình IT4593',
      title: 'BT 7.6: Đường cong BER lý thuyết vs Monte-Carlo của BPSK ($0\\dots 12\\;\\mathrm{dB}$)',
      prompt: 'Mô tả cách vẽ đường cong BER lý thuyết và mô phỏng Monte-Carlo cho BPSK với $E_b/N_0 \\in [0, 12]\\;\\mathrm{dB}$ trên thang logarit.',
      hint: 'Dùng `semilogy` trong MATLAB và cần đủ lớn số bit (tối thiểu $10^6$ bit ở $10\\;\\mathrm{dB}$) để đếm lỗi mượt.',
      approach: 'Trong dải $E_b/N_0 \\in [0, 12]\\;\\mathrm{dB}$, BER của BPSK biến thiên hơn $7$ bậc độ lớn (từ $7.9\\times 10^{-2}$ xuống tận $\\approx 9\\times 10^{-9}$!). Vì vậy ta cần nêu rõ 2 kỹ thuật mô phỏng cốt lõi: vẽ trục tung logarit bằng `semilogy` và <strong>dừng mô phỏng khi đếm đủ số lỗi thống kê</strong> (thay vì cố định ít bit).',
      solutionHtml:
        '<ol>' +
        '<li><strong>Bước 1 — Vì sao dùng `semilogy`:</strong> Nếu vẽ tuyến tính `plot`, toàn bộ vùng $E_b/N_0 &gt; 4\\;\\mathrm{dB}$ sẽ dẹt sát trục hoành không phân biệt được $10^{-3}$ với $10^{-8}$. Dùng `semilogy` chuyển trục tung sang $\\log_{10}(\\mathrm{BER})$ giúp quan sát rõ từng bậc lỗi và độ dốc đường cong.</li>' +
        '<li><strong>Bước 2 — Chọn số bit mô phỏng hợp lý theo quy tắc $100/\\mathrm{BER}$:</strong> Để sai số ước lượng Monte-Carlo đủ nhỏ (~10%), tại mỗi điểm SNR cần quan sát ít nhất $100$ lỗi bit:<br>' +
        '• Tại $0\\;\\mathrm{dB}$ ($\\mathrm{BER}\\approx 0.08$): chỉ cần $\\sim 2{,}000$ bit.<br>' +
        '• Tại $9.6\\;\\mathrm{dB}$ ($\\mathrm{BER}\\approx 10^{-5}$): cần ít nhất $10^7$ bit.<br>' +
        '• Tại $12\\;\\mathrm{dB}$ ($\\mathrm{BER}\\approx 9\\times 10^{-9}$): cần tới $\\sim 10^{10}$ bit (thực tế thường lặp từng block `while numErr &lt; 100` thay vì 1 vector khổng lồ tốn RAM!).</li>' +
        '<li><strong>Bước 3 — Đối chiếu đồ thị:</strong> Tính `BER_th = 0.5*erfc(sqrt(10.^(EbN0_dB/10)))`, vẽ nét liền lý thuyết chồng lên ký hiệu rời rạc `o` của mô phỏng, bật `grid on` và ghi rõ nhãn trục `$E_b/N_0$ (dB)` / `BER`.</li>' +
        '</ol>',
      generalMethod: 'Khi thiết kế bài mô phỏng BER dải SNR rộng: (1) Quét `EbN0_dB` bước $0.5\\text{–}1\\;\\mathrm{dB}$; (2) Dùng vòng lặp `while err &lt; 100 &amp;&amp; totalBits &lt; maxBits` để vừa chính xác ở SNR cao vừa tiết kiệm thời gian ở SNR thấp; (3) Luôn vẽ bằng `semilogy`.'
    },
    {
      id: 'es-tb-7-7', chapter: 7, sectionId: '7.2', typeId: 6, source: 'Giáo trình IT4593',
      title: 'BT 7.7: 4-PAM ($\\pm A, \\pm 3A$) — Tính $d_{\\min}$, SER và BER Gray theo $E_b/N_0$',
      prompt: 'Với 4-PAM $\\{\\pm A, \\pm 3A\\}$ trên kênh AWGN: 1) Tìm $d_{\\min}$; 2) Viết công thức SER theo $E_b/N_0$; 3) Tính BER xấp xỉ khi dùng mã Gray.',
      hint: '$E_s = 5A^2, k=2 \\implies E_b = 2.5A^2 \\implies A = \\sqrt{0.4 E_b}$.',
      approach: 'Bài toán chuẩn hóa xác suất lỗi của 4-PAM từ tham số biên độ $A$ (đã làm ở BT 7.2) sang tỷ số năng lượng chuẩn hóa $E_b/N_0$ (Mục 10.4), giúp so sánh công bằng 4-PAM với 2-PAM/BPSK/QPSK trên cùng một đồ thị.',
      solutionHtml:
        '<ol>' +
        '<li><strong>1) Khoảng cách Euclid tối thiểu:</strong> Các mức cách đều $2A$: $$d_{\\min} = A - (-A) = 3A - A = \\mathbf{2A}$$</li>' +
        '<li><strong>2) Quy đổi $A \\to E_b$ &amp; viết SER theo $E_b/N_0$:</strong><br>' +
        'Năng lượng trung bình mỗi ký hiệu: $E_s = \\frac{(-3A)^2 + (-A)^2 + A^2 + (3A)^2}{4} = \\frac{20A^2}{4} = 5A^2$.<br>' +
        'Vì $m=4 \\implies k=2$ bit/ký hiệu: $E_b = \\frac{E_s}{2} = \\frac{5}{2}A^2 \\implies A^2 = \\frac{2}{5}E_b \\implies \\frac{A}{\\sqrt{N_0}} = \\sqrt{\\frac{2E_b}{5N_0}}$.<br>' +
        'Thay vào công thức $\\mathrm{SER} = \\frac{3}{4}\\mathrm{erfc}\\!\\left(\\frac{A}{\\sqrt{N_0}}\\right)$: $$\\mathrm{SER}_{4\\text{-PAM}} = \\mathbf{\\frac{3}{4}\\mathrm{erfc}\\!\\left(\\sqrt{\\frac{2E_b}{5N_0}}\\right)}$$</li>' +
        '<li><strong>3) BER xấp xỉ với gán nhãn Gray (`00, 01, 11, 10`):</strong> Mọi cặp láng giềng chỉ khác đúng $1$ bit nên khi SNR cao: $$\\mathrm{BER}_{4\\text{-PAM}} \\approx \\frac{\\mathrm{SER}_{4\\text{-PAM}}}{k} = \\frac{\\mathrm{SER}_{4\\text{-PAM}}}{2} = \\mathbf{\\frac{3}{8}\\mathrm{erfc}\\!\\left(\\sqrt{\\frac{2E_b}{5N_0}}\\right)}$$</li>' +
        '</ol>',
      generalMethod: 'Quy trình chuyển đổi $\\mathrm{SER}(A, N_0) \\to \\mathrm{SER}(E_b/N_0)$ cho MỌI điều chế: (1) Tính $E_s = \\frac{1}{m}\\sum\\|\\mathbf{s}_i\\|^2$ theo $A^2$; (2) Chia $E_b = E_s / \\log_2 m$ rồi giải $A^2$ theo $E_b$; (3) Thế vào hàm $\\mathrm{erfc}$; (4) Nếu gán nhãn Gray và hỏi BER tiệm cận thì chia thêm cho $k = \\log_2 m$.'
    },

    // --- CHƯƠNG 8 (6 essays) ---
    {
      id: 'es-tb-8-1', chapter: 8, sectionId: '8.2', typeId: 7, source: 'Giáo trình IT4593',
      title: 'BT 8.1: Chứng minh công thức xác suất nhầm cặp $\\frac{1}{2}\\mathrm{erfc}\\!\\left(\\sqrt{\\frac{d}{4N_0}}\\right)$',
      prompt: 'Chứng minh với hai điểm $\\mathbf{s}_i, \\mathbf{s}_j$ có khoảng cách bình phương $d = \\|\\mathbf{s}_j - \\mathbf{s}_i\\|^2$ trong AWGN ($N_0/2$), xác suất nhầm cặp là $\\frac{1}{2}\\mathrm{erfc}\\left(\\sqrt{\\frac{d}{4N_0}}\\right)$.',
      hint: 'Chiếu vector thu $\\mathbf{r}$ lên trục nối từ $\\mathbf{s}_i$ sang $\\mathbf{s}_j$; nhiễu chiếu vẫn là $\\mathcal{N}(0, N_0/2)$.',
      approach: 'Lưu ý đề ký hiệu $d = \\|\\mathbf{s}_j - \\mathbf{s}_i\\|^2$ là <strong>bình phương khoảng cách</strong> (khác với $d_{\\min}$ không bình phương ở một số mục!). Mẹo chứng minh tổng quát trong $\\mathbb{R}^d$ là chiếu lên vector đơn vị $\\mathbf{u}$ dọc theo đoạn nối $\\mathbf{s}_i \\to \\mathbf{s}_j$ để đưa bài toán nhiều chiều về đúng bài toán 1D!',
      solutionHtml:
        '<ol>' +
        '<li><strong>Bước 1 — Điều kiện xảy ra nhầm cặp $\\mathbf{s}_i \\to \\mathbf{s}_j$:</strong> Khi phát $\\mathbf{s}_i$, vector thu $\\mathbf{r} = \\mathbf{s}_i + \\mathbf{n}$ bị quyết định nhầm sang $\\mathbf{s}_j$ khi và chỉ khi: $$\\|\\mathbf{r} - \\mathbf{s}_j\\|^2 &lt; \\|\\mathbf{r} - \\mathbf{s}_i\\|^2 \\iff \\|\\mathbf{n} - (\\mathbf{s}_j - \\mathbf{s}_i)\\|^2 &lt; \\|\\mathbf{n}\\|^2$$ Khai triển bình phương và rút gọn $\\|\\mathbf{n}\\|^2$: $$\\langle\\mathbf{n},\\ \\mathbf{s}_j - \\mathbf{s}_i\\rangle &gt; \\frac{1}{2}\\|\\mathbf{s}_j - \\mathbf{s}_i\\|^2 = \\frac{d}{2}$$</li>' +
        '<li><strong>Bước 2 — Chuẩn hóa bằng vector đơn vị $\\mathbf{u} = \\frac{\\mathbf{s}_j - \\mathbf{s}_i}{\\sqrt{d}}$ ($\\|\\mathbf{u}\\|=1$):</strong> $$n_u \\triangleq \\langle\\mathbf{n},\\ \\mathbf{u}\\rangle &gt; \\frac{\\sqrt{d}}{2}$$</li>' +
        '<li><strong>Bước 3 — Phân bố của nhiễu chiếu $n_u$:</strong> Vì $\\mathbf{n} \\sim \\mathcal{N}(\\mathbf{0}, \\frac{N_0}{2}\\mathbf{I}_d)$: $\\mathbb{E}[n_u]=0$ và $\\mathrm{Var}(n_u) = \\mathbf{u}^T\\left(\\frac{N_0}{2}\\mathbf{I}_d\\right)\\mathbf{u} = \\frac{N_0}{2}\\|\\mathbf{u}\\|^2 = \\frac{N_0}{2}$.</li>' +
        '<li><strong>Bước 4 — Tính xác suất đuôi Gauss:</strong> $$\\Pr(\\mathbf{s}_i \\to \\mathbf{s}_j) = \\Pr\\!\\left(n_u &gt; \\frac{\\sqrt{d}}{2}\\right) = \\frac{1}{2}\\mathrm{erfc}\\!\\left(\\frac{\\sqrt{d}/2}{\\sqrt{N_0}}\\right) = \\mathbf{\\frac{1}{2}\\mathrm{erfc}\\!\\left(\\sqrt{\\frac{d}{4N_0}}\\right)}$$</li>' +
        '</ol>',
      generalMethod: 'Khi viết công thức xác suất nhầm cặp, luôn kiểm tra đề ký hiệu khoảng cách là $d_E = \\|\\mathbf{s}_j-\\mathbf{s}_i\\|$ hay bình phương $d = \\|\\mathbf{s}_j-\\mathbf{s}_i\\|^2$: $\\Pr = \\frac{1}{2}\\mathrm{erfc}\\!\\left(\\frac{d_E}{2\\sqrt{N_0}}\\right) = \\frac{1}{2}\\mathrm{erfc}\\!\\left(\\sqrt{\\frac{d}{4N_0}}\\right)$.'
    },
    {
      id: 'es-tb-8-2', chapter: 8, sectionId: '8.3', typeId: 7, source: 'Giáo trình IT4593',
      title: 'BT 8.2: 4-PSK Gray ở $E_b/N_0=12\\;\\mathrm{dB}$ — Tìm $d_{\\min}, A_{\\min}, w_{\\min}$, SER & BER',
      prompt: 'Xét 4-PSK năng lượng bit $E_b$ dùng gán nhãn Gray trên AWGN. 1) Tìm $d_{\\min}, A_{\\min}, w_{\\min}$; 2) Tính xấp xỉ SER, BER tại $E_b/N_0 = 12\\;\\mathrm{dB}$.',
      hint: '$E_s=2E_b \\implies d_{\\min}=\\sqrt{2E_s}=2\\sqrt{E_b}$, $A_{\\min}=w_{\\min}=2$, $12\\;\\mathrm{dB} \\approx 15.849$.',
      approach: 'Vận dụng trọn bộ công thức xấp xỉ tiệm cận láng giềng gần nhất ở Mục 8.2 &amp; 8.3 cho chòm sao vuông 4-PSK (QPSK). Bước đổi $12\\;\\mathrm{dB}$ sang tuyến tính là khâu dễ tính sai nhất, nên ta ghi rõ cả bước căn bậc hai và đối chiếu với giá trị bảng $\\mathrm{erfc}$.',
      solutionHtml:
        '<ol>' +
        '<li><strong>1) Xác định 3 tham số hình học – gán nhãn:</strong><br>' +
        '• Vì $m=4 \\implies k=2 \\implies E_s = 2E_b$. Các điểm nằm trên đường tròn bán kính $\\sqrt{E_s} = \\sqrt{2E_b}$, tạo hình vuông có cạnh: $$d_{\\min} = 2\\sqrt{E_s}\\sin\\!\\left(\\frac{\\pi}{4}\\right) = \\sqrt{2E_s} = \\mathbf{2\\sqrt{E_b}}$$' +
        '• Mỗi điểm có đúng $2$ láng giềng cách $d_{\\min}$ $\\implies \\mathbf{A_{\\min} = 2}$.<br>' +
        '• Với gán nhãn Gray (`00, 01, 11, 10`), mọi cặp kề đều có $d_H = 1 \\implies \\mathbf{w_{\\min} = A_{\\min} = 2}$.</li>' +
        '<li><strong>2) Tính xấp xỉ SER và BER tại $E_b/N_0 = 12\\;\\mathrm{dB}$:</strong><br>' +
        '• Đổi dB: $\\frac{E_b}{N_0} = 10^{12/10} = 10^{1.2} \\approx 15.8489 \\implies \\frac{d_{\\min}}{2\\sqrt{N_0}} = \\sqrt{\\frac{E_b}{N_0}} \\approx 3.9811$.<br>' +
        '• Áp dụng công thức tiệm cận: $$\\mathrm{SER} \\approx A_{\\min}\\cdot\\frac{1}{2}\\mathrm{erfc}(3.9811) = \\mathrm{erfc}(3.9811) \\approx \\mathbf{1.80\\times 10^{-8}}$$ $$\\mathrm{BER} \\approx \\frac{w_{\\min}}{k}\\cdot\\frac{1}{2}\\mathrm{erfc}(3.9811) = \\frac{1}{2}\\mathrm{erfc}(3.9811) \\approx \\mathbf{9.01\\times 10^{-9}}$$' +
        '<em>(Kiểm tra: ở $12\\;\\mathrm{dB}$, $\\mathrm{erfc}^2/4 \\sim 8\\times 10^{-17}$ nhỏ không đáng kể so với $1.8\\times 10^{-8}$ nên xấp xỉ chính xác tới 8 chữ số!)</em></li>' +
        '</ol>',
      generalMethod: 'Khi tính SER/BER tiệm cận của bất kỳ chòm sao nào ở một mức dB cho trước: (1) Tìm bộ $(d_{\\min}, A_{\\min}, w_{\\min}, k)$; (2) Viết biểu thức theo $E_b/N_0$; (3) Đổi dB sang tuyến tính bằng $10^{\\mathrm{dB}/10}$; (4) Tính $\\mathrm{erfc}(x)$ (mẹo nhẩm nhanh khi $x \\ge 3$: $\\mathrm{erfc}(x) \\approx \\frac{e^{-x^2}}{x\\sqrt{\\pi}}$!).'
    },
    {
      id: 'es-tb-8-3', chapter: 8, sectionId: '8.4', typeId: 8, source: 'Giáo trình IT4593',
      title: 'BT 8.3: Tính phương sai $\\sigma_a^2$ và PSD của tín hiệu đối cực $\\{\\pm A P_T(t)\\}$',
      prompt: 'Tín hiệu đối cực $\\{\\pm AP_T(t)\\}$ dùng sóng $p(t)=\\frac{1}{\\sqrt{T}}P_T(t)$. 1) Tính $\\sigma_a^2$ khi $\\mu_a=0$; 2) Xác định và vẽ $G_s(f)$.',
      hint: 'Nếu $s(t)=\\sum a[n]p(t-nT)=\\sum (\\pm A\\sqrt{T})p(t-nT)$ thì $\\sigma_a^2 = A^2 T$; $|P(f)|^2 = T\\,\\mathrm{sinc}^2(fT)$.',
      approach: 'Chú ý cách viết của đề bài dùng hàm xung <strong>đã chuẩn hóa năng lượng đơn vị</strong> $p(t) = \\frac{1}{\\sqrt{T}}P_T(t)$! Do đó hệ số biên độ $a[n]$ phải là $\\pm A\\sqrt{T}$ (chứ không phải $\\pm A$!) để tích $a[n]p(t) = \\pm A P_T(t)$. Sau đó áp dụng Định lý 8.1 (Mục 8.4) và kiểm chứng lại bằng tích phân công suất.',
      solutionHtml:
        '<ol>' +
        '<li><strong>1) Xác định chuỗi ký hiệu $a[n]$ và tính $\\mu_a, \\sigma_a^2$:</strong><br>' +
        'Viết lại $s_i(t) = \\pm A P_T(t) = (\\pm A\\sqrt{T})\\cdot\\frac{1}{\\sqrt{T}}P_T(t) = a[n]\\,p(t)$, suy ra $a[n] \\in \\{-A\\sqrt{T},\\ +A\\sqrt{T}\\}$ đồng xác suất $1/2$:<br>' +
        '$$\\mu_a = \\mathbb{E}[a[n]] = \\frac{1}{2}(-A\\sqrt{T}) + \\frac{1}{2}(+A\\sqrt{T}) = 0$$ $$\\sigma_a^2 = \\mathbb{E}[a^2[n]] - \\mu_a^2 = \\frac{1}{2}(A^2 T) + \\frac{1}{2}(A^2 T) = \\mathbf{A^2 T}$$</li>' +
        '<li><strong>2) Biến đổi Fourier của xung $p(t)$ &amp; áp dụng Định lý 8.1:</strong><br>' +
        '$P(f) = \\frac{1}{\\sqrt{T}}\\int_0^T e^{-j2\\pi f t}\\,dt = \\sqrt{T}\\,\\mathrm{sinc}(fT)e^{-j\\pi f T} \\implies |P(f)|^2 = T\\,\\mathrm{sinc}^2(fT)$.<br>' +
        'Vì $a[n]$ i.i.d. và $\\mu_a = 0$, không có vạch phổ Dirac: $$G_s(f) = \\frac{\\sigma_a^2}{T}|P(f)|^2 = \\frac{A^2 T}{T}\\cdot T\\,\\mathrm{sinc}^2(fT) = \\mathbf{A^2 T\\,\\mathrm{sinc}^2(fT)}$$</li>' +
        '<li><strong>Mô tả đồ thị &amp; kiểm chứng công suất:</strong> Đồ thị $G_s(f)$ chẵn, không âm, đạt đỉnh cực đại $G_s(0) = A^2 T$ tại $f=0$, cắt trục hoành tại $f = \\pm k/T$ ($k=1,2,\\dots$), búp chính rộng $2/T$ ($[-1/T, 1/T]$), đuôi suy giảm theo $1/f^2$. Kiểm chứng: $\\int_{-\\infty}^\\infty A^2 T\\mathrm{sinc}^2(fT)\\,df = A^2$ ✓ (đúng công suất sóng vuông $\\pm A$!).</li>' +
        '</ol>',
      generalMethod: 'Khi áp dụng Định lý 8.1 cho chuỗi $s(t) = \\sum a[n]p(t-nT)$: luôn tự kiểm tra đáp số cuối cùng bằng cách tính tích phân công suất $\\int_{-\\infty}^{\\infty} G_s(f)\\,df$ (phải đúng bằng công suất trung bình theo thời gian của dạng sóng!) — nếu lệch thừa/thiếu thừa số $T$, phép kiểm chứng này phát hiện ngay lập tức!'
    },
    {
      id: 'es-tb-8-4', chapter: 8, sectionId: '8.5', typeId: 8, source: 'Giáo trình IT4593',
      title: 'BT 8.4: Phổ và PSD của tín hiệu điều chế thông dải $p(t)=\\sqrt{\\frac{2}{T}}P_T(t)\\cos(2\\pi f_0 t)$',
      prompt: 'Với xung $p(t)=\\sqrt{\\frac{2}{T}}P_T(t)\\cos(2\\pi f_0 t)$: 1) Tìm $|P(f)|^2$; 2) Viết $G_s(f)$ và nêu búp chính, búp phụ, độ rộng băng tần.',
      hint: 'Dịch phổ của $P_T(f)$ lên $\\pm f_0$.',
      approach: 'Đây là dạng xung trực chuẩn của 2-PSK/2-ASK thông dải (Mục 8.5 &amp; 10.5). Ta tính biến đổi Fourier bằng quy tắc dịch tần của $\\cos(2\\pi f_0 t)$, bình phương biên độ (giả thiết $f_0 \\gg 1/T$ để bỏ qua số hạng giao thoa giữa hai nhánh $\\pm f_0$), rồi thay vào Định lý 8.1.',
      solutionHtml:
        '<ol>' +
        '<li><strong>1) Tìm phổ $P(f)$ và $|P(f)|^2$:</strong><br>' +
        'Xung cơ sở $P_T(t)$ có phổ $P_T(f) = T\\,\\mathrm{sinc}(fT)e^{-j\\pi f T}$. Nhân với $\\sqrt{\\frac{2}{T}}\\cos(2\\pi f_0 t) = \\frac{1}{\\sqrt{2T}}(e^{j2\\pi f_0 t} + e^{-j2\\pi f_0 t})$: $$P(f) = \\sqrt{\\frac{T}{2}}\\Big[\\mathrm{sinc}\\big((f-f_0)T\\big)e^{-j\\pi(f-f_0)T} + \\mathrm{sinc}\\big((f+f_0)T\\big)e^{-j\\pi(f+f_0)T}\\Big]$$ Khi $f_0 \\gg 1/T$, hai búp phổ quanh $+f_0$ và $-f_0$ hầu như tách rời nhau (bỏ tích chéo): $$|P(f)|^2 \\approx \\mathbf{\\frac{T}{2}\\Big[\\mathrm{sinc}^2\\big((f-f_0)T\\big) + \\mathrm{sinc}^2\\big((f+f_0)T\\big)\\Big]}$$</li>' +
        '<li><strong>2) PSD $G_s(f)$ &amp; nhận xét phổ</strong> (với $a[n]$ i.i.d., $\\mu_a=0$, phương sai $\\sigma_a^2$): $$G_s(f) = \\frac{\\sigma_a^2}{T}|P(f)|^2 = \\mathbf{\\frac{\\sigma_a^2}{2}\\Big[\\mathrm{sinc}^2\\big((f-f_0)T\\big) + \\mathrm{sinc}^2\\big((f+f_0)T\\big)\\Big]}$$<br>' +
        '• <em>Búp chính:</em> Tập trung quanh $\\pm f_0$, phần tần số dương nằm trên $[f_0 - \\frac{1}{T},\\ f_0 + \\frac{1}{T}]$.<br>' +
        '• <em>Các điểm không (null):</em> Tại $f = \\pm f_0 \\pm \\frac{k}{T}$ ($k = 1, 2, \\dots$).<br>' +
        '• <em>Độ rộng băng thông búp chính (null-to-null):</em> $B_{\\mathrm{pb}} = (f_0 + 1/T) - (f_0 - 1/T) = \\mathbf{\\frac{2}{T}}$ (gấp đôi $1/T$ của băng cơ sở!).<br>' +
        '• <em>Kiểm tra công suất:</em> $\\int_{-\\infty}^{\\infty} G_s(f)\\,df = \\frac{\\sigma_a^2}{2}\\left(\\frac{1}{T} + \\frac{1}{T}\\right) = \\frac{\\sigma_a^2}{T}$ ✓ (vì $p(t)$ năng lượng $=1$ nên $E_s=\\sigma_a^2 \\implies P_s = \\sigma_a^2/T$!).</li>' +
        '</ol>',
      generalMethod: 'Quy tắc dịch phổ nhanh từ băng cơ sở sang thông dải ($p_{\\mathrm{pb}} = \\sqrt{2}p_{\\mathrm{bb}}\\cos(2\\pi f_0 t)$): giữ nguyên năng lượng xung ($\\int p_{\\mathrm{pb}}^2 = \\int p_{\\mathrm{bb}}^2$), lấy $\\frac{1}{2}[G_{\\mathrm{bb}}(f-f_0) + G_{\\mathrm{bb}}(f+f_0)]$, và nhân đôi băng thông dương ($B_{\\mathrm{pb}} = 2B_{\\mathrm{bb}}$).'
    },
    {
      id: 'es-tb-8-5', chapter: 8, sectionId: '8.3', typeId: 7, source: 'Giáo trình IT4593',
      title: 'BT 8.5: 8-PSK tiệm cận với $E_b/N_0 = 15\\;\\mathrm{dB}$',
      prompt: 'Với 8-PSK trên kênh AWGN: 1) Viết biểu thức SER tiệm cận; 2) Tính SER và BER khi $E_b/N_0 = 15\\;\\mathrm{dB}$ (gán nhãn Gray).',
      hint: '$k=3, \\sin^2(\\pi/8) = \\frac{2-\\sqrt{2}}{4} \\approx 0.14645$, $15\\;\\mathrm{dB} = 10^{1.5} \\approx 31.623$.',
      approach: 'Vận dụng công thức tổng quát của $m$-PSK ($m \\ge 4$) ở Mục 11.4 (và xấp xỉ láng giềng gần nhất Mục 8.2): mỗi điểm 8-PSK có $A_{\\min} = 2$ láng giềng trên đường tròn bán kính $\\sqrt{3E_b}$, khoảng cách dây cung $d_{\\min} = 2\\sqrt{3E_b}\\sin(\\pi/8)$.',
      solutionHtml:
        '<ol>' +
        '<li><strong>1) Thiết lập biểu thức SER tiệm cận của 8-PSK ($m=8, k=3, A_{\\min}=2$):</strong><br>' +
        '$d_{\\min} = 2\\sqrt{E_s}\\sin(\\pi/8) = 2\\sqrt{3E_b}\\sin(\\pi/8) \\implies \\frac{d_{\\min}}{2\\sqrt{N_0}} = \\sqrt{3\\frac{E_b}{N_0}\\sin^2\\!\\left(\\frac{\\pi}{8}\\right)}$.<br>' +
        'Do đó: $$\\mathrm{SER}_{8\\text{-PSK}} \\approx 2\\cdot\\frac{1}{2}\\mathrm{erfc}\\!\\left(\\sqrt{3\\frac{E_b}{N_0}\\sin^2\\!\\left(\\frac{\\pi}{8}\\right)}\\right) = \\mathbf{\\mathrm{erfc}\\!\\left(\\sqrt{3\\frac{E_b}{N_0}\\sin^2\\!\\left(\\frac{\\pi}{8}\\right)}\\right)}$$</li>' +
        '<li><strong>2) Tính giá trị số tại $E_b/N_0 = 15\\;\\mathrm{dB}$:</strong><br>' +
        '• Đổi dB: $\\frac{E_b}{N_0} = 10^{1.5} \\approx 31.6228$.<br>' +
        '• Giá trị lượng giác: $\\sin^2(\\pi/8) = \\frac{1 - \\cos(\\pi/4)}{2} = \\frac{2 - \\sqrt{2}}{4} \\approx 0.14645$.<br>' +
        '• Đối số căn: $u = \\sqrt{3 \\times 31.6228 \\times 0.14645} = \\sqrt{13.893} \\approx 3.7273$.<br>' +
        '• Tính lỗi: $$\\mathrm{SER} \\approx \\mathrm{erfc}(3.7273) \\approx \\mathbf{1.36\\times 10^{-7}}, \\qquad \\mathrm{BER}_{\\text{Gray}} \\approx \\frac{\\mathrm{SER}}{3} \\approx \\mathbf{4.53\\times 10^{-8}}$$</li>' +
        '</ol>',
      generalMethod: 'Mọi bài $m$-PSK ($m \\ge 4$) gán nhãn Gray: nhớ công thức gốc $\\mathrm{SER}\\approx\\mathrm{erfc}(\\sqrt{k\\gamma\\sin^2(\\pi/m)})$, $\\mathrm{BER}\\approx \\mathrm{SER}/k$ (với $\\gamma = 10^{\\mathrm{dB}/10}$). Với $m=8$, dùng công thức hạ bậc $\\sin^2(\\pi/8) = (2-\\sqrt{2})/4 \\approx 0.14645$.'
    },
    {
      id: 'es-tb-8-6', chapter: 8, sectionId: '8.5', typeId: 8, source: 'Giáo trình IT4593',
      title: 'BT 8.6: Biến đổi Fourier và PSD của tín hiệu $p(t)=\\mathrm{sinc}(t/T)$',
      prompt: 'Cho $p(t)=\\frac{\\sin(\\pi t/T)}{\\pi t/T}$. 1) Tìm $P(f)$ dạng $\\mathrm{rect}$; 2) Tìm $G_s(f)$ khi $A=1, T=1\\;\\mathrm{s}$ ($a[n]\\in\\{\\pm A\\}$).',
      hint: 'Đối ngẫu Fourier: $\\mathrm{sinc}(t/T) \\leftrightarrow T\\,\\mathrm{rect}(fT)$.',
      approach: 'Xung $\\mathrm{sinc}(t/T)$ là trường hợp lý tưởng băng hẹp nhất của Nyquist ($\\alpha=0$, Mục 8.5 &amp; 9.4). Ta dùng tính đối ngẫu của biến đổi Fourier để suy ngay ra hàm $\\mathrm{rect}$, rồi áp dụng Định lý 8.1 cho chuỗi đối cực $a[n]\\in\\{\\pm A\\}$ không DC.',
      solutionHtml:
        '<ol>' +
        '<li><strong>1) Biến đổi Fourier $P(f)$ của $p(t) = \\mathrm{sinc}(t/T)$:</strong><br>' +
        'Từ cặp chuẩn $\\mathrm{rect}(t/T) \\xleftrightarrow{\\mathcal{F}} T\\,\\mathrm{sinc}(fT)$ và tính chất đối ngẫu Fourier ($g(t)\\leftrightarrow G(f) \\implies G(t)\\leftrightarrow g(-f)$): $$P(f) = T\\,\\mathrm{rect}(fT) = \\begin{cases} T, & |f| \\le \\frac{1}{2T} \\\\ 0, & |f| &gt; \\frac{1}{2T} \\end{cases}$$</li>' +
        '<li><strong>2) Tính PSD $G_s(f)$ khi $a[n] \\in \\{\\pm 1\\}$ đồng xác suất ($A=1$) và $T = 1\\;\\mathrm{s}$:</strong><br>' +
        '• Thống kê ký hiệu: $\\mu_a = 0$, $\\sigma_a^2 = A^2 = 1$.<br>' +
        '• Thay vào Định lý 8.1: $$G_s(f) = \\frac{\\sigma_a^2}{T}|P(f)|^2 = \\frac{1}{1}\\big(1\\cdot\\mathrm{rect}(f)\\big)^2 = \\mathbf{\\mathrm{rect}(f)} = \\begin{cases} 1, & |f| \\le 0.5\\;\\mathrm{Hz} \\\\ 0, & |f| &gt; 0.5\\;\\mathrm{Hz} \\end{cases}$$' +
        '<em>Kiểm tra công suất:</em> $\\int_{-0.5}^{0.5} 1\\,df = 1 = \\sigma_a^2/T$ ✓ (băng thông băng cơ sở đạt tối thiểu Nyquist $B_{\\min} = \\frac{1}{2T} = 0.5\\;\\mathrm{Hz}$!).</li>' +
        '</ol>',
      generalMethod: 'Cặp công thức đối ngẫu cần thuộc nằm lòng: $\\mathrm{rect}(t/W) \\leftrightarrow W\\,\\mathrm{sinc}(fW)$ và $\\mathrm{sinc}(t/T) \\leftrightarrow T\\,\\mathrm{rect}(fT)$. Lưu ý khi bình phương hàm $\\mathrm{rect}$ thì $\\mathrm{rect}^2(u) = \\mathrm{rect}(u)$ (chỉ bình phương biên độ $T \\to T^2$!).'
    }
  ]);
})();
