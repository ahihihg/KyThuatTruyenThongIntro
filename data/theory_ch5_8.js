/* =========================================================
   Detailed Lecture Theory: Chapters 5 - 8 (IT4593)
   Textbook-grade derivations, worked examples & exam recipes
   ========================================================= */
(function () {
  window.KTTT_DATA.registerChapters([
    {
      id: 5,
      title: 'Chương 5. Lý thuyết ra quyết định',
      description: 'Mô hình hóa bộ thu trong không gian tín hiệu, chứng minh thống kê đầy đủ trên kênh AWGN, tiêu chuẩn MAP & ML tối ưu, khoảng cách Euclid ngắn nhất, Rayleigh fading, phân hoạch Voronoi và quyết định MAP khi xác suất tiên nghiệm không đều.',
      subsections: [
        {
          id: '5.1',
          title: '5.1 Nhiệm vụ và mô hình toán học của bộ thu',
          summary: 'Sơ đồ khôi phục $\\underline{u}_T$ từ $r(t)=s_T(t)+n(t)$, chứng minh bài toán tối thiểu hóa lỗi bit quy về khôi phục ký hiệu $s_T(t)$ và bẫy CK 2024.1 #4f.',
          contentHtml:
            '<p>Nhìn từ đầu phát đến đầu thu, chuỗi dữ liệu truyền thông đi qua 3 tầng ánh xạ liên tiếp:</p>' +
            '<p><code>Chuỗi bit u[n] ∈ H_k  —(e: song ánh, không lỗi)→  s_T(t) ∈ M  —(+ n(t) AWGN)→  r(t)  —(g: ra quyết định)→  ŝ(t)  —(e⁻¹: song ánh, không lỗi)→  û[n] ∈ H_k</code></p>' +
            '<p>Vì hàm gán nhãn $e : \\mathbb{H}_k \\leftrightarrow \\mathcal{M}$ và hàm giải gán nhãn ngược $e^{-1} : \\mathcal{M} \\leftrightarrow \\mathbb{H}_k$ đều là <strong>song ánh tất định (deterministic bijection)</strong>, chúng hoàn toàn <em>không sinh thêm lỗi</em>. Do đó, mọi sai sót trong toàn bộ hệ thống lý tưởng đều bắt nguồn duy nhất từ bước <strong>ước lượng ký hiệu $\\hat{s} = g(r(t))$</strong> khi phải chống chọi với nhiễu cộng $n(t)$.</p>' +
            '<div class="callout warning"><span class="callout-title">Bẫy đề thi kinh điển (CK 2024.1 #4f)</span>' +
            'Nếu đề hỏi "Lỗi truyền dẫn có thể phát sinh ở khâu nào?" (ngay cả khi phần cứng hoàn toàn lý tưởng):<br>' +
            '• <strong>Khâu ánh xạ $e(\\cdot)$ và ánh xạ ngược $e^{-1}(\\cdot)$ về không gian Hamming:</strong> <em>Error-free</em> (KHÔNG bao giờ gây lỗi!).<br>' +
            '• <strong>Khâu giải điều chế / quyết định ký hiệu từ $r(t) = s_T(t) + n(t)$:</strong> <strong>CÓ lỗi</strong> do tạp âm AWGN đẩy vector thu vượt qua ranh giới vùng quyết định!</div>' +
            '<div class="method-box"><div class="box-title">🧭 Tư duy bài toán thiết kế bộ thu tối ưu</div>' +
            'Thay vì làm việc trên không gian hàm vô hạn chiều $\\mathcal{L}^2$ rất khó xử lý, Chương 5 giải quyết bài toán qua đúng 3 bước: (1) <strong>Chiếu</strong> $r(t)$ và $n(t)$ lên cơ sở trực chuẩn $\\mathcal{B}$ để đưa về $\\mathbb{R}^d$; (2) Chứng minh phần dư trực giao $e(t)$ vô hại (<strong>thống kê đầy đủ</strong>); (3) Áp dụng <strong>quy tắc MAP/ML</strong> trên $\\mathbb{R}^d$ để tối thiểu hóa xác suất lỗi.</div>'
        },
        {
          id: '5.2',
          title: '5.2 Chiếu tạp âm trắng Gauss lên cơ sở trực chuẩn',
          summary: 'Chứng minh đầy đủ $\\mathbb{E}[n_j]=0$, $\\mathbb{E}[n_j n_k] = \\frac{N_0}{2}\\delta_{jk}$ và kết luận $n_1,\\dots,n_d \\stackrel{\\text{i.i.d.}}{\\sim} \\mathcal{N}(0, N_0/2)$.',
          contentHtml:
            '<p>Để chuyển nhiễu trắng liên tục $n(t)$ vào cùng không gian Euclid $d$ chiều $\\mathbb{R}^d$ với các tín hiệu chòm sao, ta chiếu $n(t)$ lên từng hàm cơ sở trực chuẩn $b_j(t) \\in \\mathcal{B}$ ($j = 1,\\dots,d$):</p>' +
            '<p>$$n_j = \\langle n, b_j \\rangle = \\int_{-\\infty}^{\\infty} n(t)b_j(t)\\,dt$$</p>' +
            '<div class="derivation-box"><div class="box-title">📐 Chứng minh $n_1,\\dots,n_d$ là các biến ngẫu nhiên Gauss độc lập $\\mathcal{N}(0, N_0/2)$</div>' +
            '<ol>' +
            '<li><strong>Tính Gaussian:</strong> $n_j$ là tích phân (giới hạn của tổng tuyến tính) của quá trình Gauss $n(t)$ với hàm tất định $b_j(t)$. Tổ hợp tuyến tính của các biến Gauss vẫn là <strong>biến Gauss đồng thời (jointly Gaussian)</strong>!</li>' +
            '<li><strong>Kỳ vọng bằng 0:</strong> Đổi chỗ toán tử kỳ vọng và tích phân (do $\\mathbb{E}[n(t)] = 0$): $$\\mathbb{E}[n_j] = \\int_{-\\infty}^{\\infty} \\mathbb{E}[n(t)]\\,b_j(t)\\,dt = 0$$</li>' +
            '<li><strong>Hiệp phương sai &amp; phương sai:</strong> Sử dụng tính chất nhiễu trắng $\\mathbb{E}[n(t)n(\\tau)] = R_n(t-\\tau) = \\frac{N_0}{2}\\delta(t-\\tau)$ và tính lọc của xung Dirac: $$\\begin{aligned} \\mathbb{E}[n_j n_k] &= \\int_{-\\infty}^{\\infty}\\int_{-\\infty}^{\\infty} \\mathbb{E}[n(t)n(\\tau)]\\,b_j(t)b_k(\\tau)\\,dt\\,d\\tau \\\\ &= \\frac{N_0}{2}\\int_{-\\infty}^{\\infty} b_j(t)\\left(\\int_{-\\infty}^{\\infty} \\delta(t-\\tau)b_k(\\tau)\\,d\\tau\\right)dt \\\\ &= \\frac{N_0}{2}\\int_{-\\infty}^{\\infty} b_j(t)b_k(t)\\,dt = \\frac{N_0}{2}\\delta_{jk} = \\begin{cases} \\frac{N_0}{2}, & j = k \\\\ 0, & j \\neq k \\end{cases} \\end{aligned}$$</li>' +
            '<li><strong>Từ không tương quan suy ra độc lập:</strong> Với biến ngẫu nhiên thường, $\\mathrm{Cov}=0$ chưa chắc độc lập; nhưng riêng với các biến <strong>đồng thời Gaussian (jointly Gaussian)</strong>, không tương quan <strong>tương đương hoàn toàn với độc lập thống kê!</strong></li>' +
            '</ol></div>' +
            '<div class="callout formula"><span class="callout-title">Kết quả nền tảng cho toàn bộ Chương 5–11</span>' +
            'Các tọa độ nhiễu $n_1, n_2, \\dots, n_d$ độc lập thống kê, đồng phân phối $\\mathcal{N}\\!\\left(0,\\, \\frac{N_0}{2}\\right)$. Mật độ xác suất đồng thời của vector nhiễu $\\mathbf{n} = (n_1,\\dots,n_d)^T$ có tính <strong>đối xứng cầu (đẳng hướng theo mọi hướng trong $\\mathbb{R}^d$)</strong>: $$p_{\\mathbf{n}}(\\mathbf{n}) = \\prod_{j=1}^d \\frac{1}{\\sqrt{\\pi N_0}}e^{-n_j^2/N_0} = \\frac{1}{(\\pi N_0)^{d/2}}\\exp\\!\\left(-\\frac{\\|\\mathbf{n}\\|^2}{N_0}\\right)$$</div>'
        },
        {
          id: '5.3',
          title: '5.3 Phân tách tín hiệu thu và Thống kê đầy đủ',
          summary: 'Tách trực giao $r(t)=r_{\\mathcal{S}}(t)+e(t)$, chứng minh phần dư $e(t)$ độc lập với $s_T$ và $\\mathbf{r}$ là thống kê đầy đủ (Sufficient Statistic).',
          contentHtml:
            '<p>Từ $r(t) = s_T(t) + n(t)$, ta phân tách tín hiệu thu thành hai thành phần nằm ở hai không gian con vuông góc nhau: $r_{\\mathcal{S}}(t) \\in \\mathcal{S}$ và phần dư $e(t) \\in \\mathcal{S}^\\perp$:</p>' +
            '<p>$$r(t) = \\underbrace{\\sum_{j=1}^d (s_{Tj} + n_j)b_j(t)}_{r_{\\mathcal{S}}(t)\\;\\in\\;\\mathcal{S}} + \\underbrace{\\left(n(t) - \\sum_{j=1}^d n_j b_j(t)\\right)}_{e(t)\\;\\perp\\;\\mathcal{S}}$$</p>' +
            '<p>Tại sao $s_T(t)$ không còn xuất hiện trong $e(t)$? Vì mọi dạng sóng $s_i(t) \\in \\mathcal{M}$ đều nằm trọn trong $\\mathcal{S} = \\mathrm{span}(\\mathcal{B})$ nên hình chiếu của $s_T(t)$ lên $\\mathcal{S}^\\perp$ bằng $0$ tuyệt đối! Do đó thành phần chiếu thu được là $\\mathbf{r} = (r_1,\\dots,r_d)^T$ với:</p>' +
            '<p>$$r_j = \\langle r, b_j \\rangle = s_{Tj} + n_j \\iff \\mathbf{r} = \\mathbf{s}_T + \\mathbf{n}$$</p>' +
            '<div class="derivation-box"><div class="box-title">📐 Chứng minh $e(t)$ độc lập thống kê với $\\mathbf{n}$ (và với $\\mathbf{r}$ cho trước $\\mathbf{s}_T$)</div>' +
            '<p>Ta tính hiệp phương sai giữa $e(t)$ (tại thời điểm $t$ bất kỳ) và tọa độ nhiễu $n_j$:</p>' +
            '<p>$$\\begin{aligned} \\mathbb{E}[e(t)\\,n_j] &= \\mathbb{E}[n(t)n_j] - \\sum_{k=1}^d b_k(t)\\underbrace{\\mathbb{E}[n_k n_j]}_{\\frac{N_0}{2}\\delta_{kj}} \\\\ &= \\int_{-\\infty}^{\\infty} \\underbrace{\\mathbb{E}[n(t)n(\\tau)]}_{\\frac{N_0}{2}\\delta(t-\\tau)} b_j(\\tau)\\,d\\tau - \\frac{N_0}{2}b_j(t) = \\frac{N_0}{2}b_j(t) - \\frac{N_0}{2}b_j(t) = \\mathbf{0} \\end{aligned}$$</p>' +
            '<p>Vì cả $e(t)$ lẫn $n_j$ đều đồng thời Gaussian nên $\\mathbb{E}[e(t)n_j]=0 \\implies$ <strong>$e(t)$ độc lập thống kê với $\\mathbf{n}$</strong>! Do đó, $p(e, \\mathbf{r} \\mid \\mathbf{s}_i) = p(e)\\,p(\\mathbf{r} \\mid \\mathbf{s}_i)$, tức <strong>phần dư $e(t)$ hoàn toàn không mang bất kỳ thông tin gì về $\\mathbf{s}_T$ lẫn $\\mathbf{r}$</strong>. Áp dụng định lý Bayes: $\\Pr(\\mathbf{s}_i \\mid r(t)) = \\Pr(\\mathbf{s}_i \\mid \\mathbf{r})$.</p></div>' +
            '<div class="callout theorem"><span class="callout-title">Định lý Thống kê đầy đủ (Theorem of Irrelevance)</span>Trên kênh AWGN, ta có thể <strong>vứt bỏ hoàn toàn phần dư $e(t)$</strong> mà không làm mất đi dù chỉ $0.0001\\%$ thông tin! Bộ thu chỉ cần quan sát vector hữu hạn chiều $\\mathbf{r} = (r_1,\\dots,r_d)^T \\in \\mathbb{R}^d$ vẫn đạt hiệu năng tối ưu tuyệt đối.</div>'
        },
        {
          id: '5.4',
          title: '5.4 Tiêu chuẩn MAP (Maximum A Posteriori)',
          summary: 'Công thức Bayes $\\Pr(\\mathbf{s}_i\\mid\\mathbf{r}) \\propto \\Pr(\\mathbf{s}_i)p(\\mathbf{r}\\mid\\mathbf{s}_i)$, chứng minh tính tối ưu xác suất lỗi tối thiểu và trực giác trọng số tiên nghiệm.',
          contentHtml:
            '<p>Quy tắc <strong>MAP (cực đại hóa xác suất hậu nghiệm)</strong> trả lời câu hỏi trực giác nhất: <em>"Sau khi đã quan sát thấy vector $\\mathbf{r}$, ký hiệu $\\mathbf{s}_i$ nào có xác suất thực sự đã được phát ra là cao nhất?"</em></p>' +
            '<div class="callout formula"><span class="callout-title">Quy tắc quyết định MAP</span>$$\\hat{\\mathbf{s}}_{\\mathrm{MAP}}(\\mathbf{r}) = \\arg\\max_{\\mathbf{s}_i \\in \\overline{\\mathcal{M}}} \\Pr(\\mathbf{s}_i \\mid \\mathbf{r}) = \\arg\\max_{\\mathbf{s}_i \\in \\overline{\\mathcal{M}}} \\frac{p(\\mathbf{r} \\mid \\mathbf{s}_i)\\Pr(\\mathbf{s}_i)}{p(\\mathbf{r})} = \\arg\\max_{\\mathbf{s}_i \\in \\overline{\\mathcal{M}}} \\Pr(\\mathbf{s}_i)\\,p(\\mathbf{r} \\mid \\mathbf{s}_i)$$</div>' +
            '<p>(Có thể bỏ mẫu số $p(\\mathbf{r}) > 0$ vì nó giống hệt nhau cho mọi ứng viên $\\mathbf{s}_i$.)</p>' +
            '<div class="derivation-box"><div class="box-title">📐 Chứng minh MAP là bộ thu TỐI ƯU TUYỆT ĐỐI (tối thiểu hóa SER)</div>' +
            '<p>Gọi $\\hat{\\mathbf{s}}(\\mathbf{r})$ là bất kỳ quy tắc quyết định nào. Tối thiểu hóa xác suất lỗi $\\Pr(\\text{error}) = 1 - \\Pr(\\text{correct})$ tương đương tối đa hóa xác suất đúng trung bình:</p>' +
            '<p>$$\\Pr(\\text{correct}) = \\int_{\\mathbb{R}^d} \\Pr(\\text{correct} \\mid \\mathbf{r})\\,p(\\mathbf{r})\\,d\\mathbf{r} = \\int_{\\mathbb{R}^d} \\Pr\\!\\big(\\mathbf{s}_T = \\hat{\\mathbf{s}}(\\mathbf{r}) \\mid \\mathbf{r}\\big)\\,p(\\mathbf{r})\\,d\\mathbf{r}$$</p>' +
            '<p>Vì hàm mật độ $p(\\mathbf{r}) \\ge 0$ tại mọi $\\mathbf{r} \\in \\mathbb{R}^d$, tích phân trên đạt giá trị cực đại khi và chỉ khi <strong>biểu thức dưới dấu tích phân đạt cực đại tại từng điểm $\\mathbf{r}$</strong> — tức chọn $\\hat{\\mathbf{s}}(\\mathbf{r}) = \\arg\\max_i \\Pr(\\mathbf{s}_i \\mid \\mathbf{r})$. Do đó <strong>không một bộ thu nào khác có thể đạt SER thấp hơn bộ thu MAP!</strong></p></div>'
        },
        {
          id: '5.5',
          title: '5.5 Tiêu chuẩn ML (Maximum Likelihood) & Liên hệ với MAP',
          summary: 'So sánh ML vs MAP, điều kiện trùng khớp $\\Pr(\\mathbf{s}_i)=1/m$ và trực giác khi dữ liệu nguồn mất cân bằng.',
          contentHtml:
            '<p><strong>Tiêu chuẩn ML (cực đại hóa hàm hợp lý / độ tương đồng)</strong> chỉ xét xem tín hiệu thu $\\mathbf{r}$ "khớp" nhất với mô hình kênh của ký hiệu nào mà <em>bỏ qua</em> xác suất xuất hiện tiên nghiệm $\\Pr(\\mathbf{s}_i)$:</p>' +
            '<p>$$\\hat{\\mathbf{s}}_{\\mathrm{ML}}(\\mathbf{r}) = \\arg\\max_{\\mathbf{s}_i \\in \\overline{\\mathcal{M}}} p(\\mathbf{r} \\mid \\mathbf{s}_i)$$</p>' +
            '<div class="table-wrap"><table class="data-table"><thead><tr><th>Trường hợp xác suất nguồn</th><th>Quan hệ giữa ML và MAP</th><th>Bộ thu nào tối ưu (SER nhỏ nhất)?</th></tr></thead><tbody>' +
            '<tr><td><strong>Đồng xác suất</strong>: $\\Pr(\\mathbf{s}_i) = \\frac{1}{m}\\;\\forall i$ (nguồn lý tưởng)</td><td><strong>Trùng nhau hoàn toàn!</strong> ($\\Pr(\\mathbf{s}_i)$ là hằng số)</td><td>Cả ML và MAP đều tối ưu như nhau.</td></tr>' +
            '<tr><td><strong>Không đồng xác suất</strong> (VD: $\\Pr(0)=0.8, \\Pr(1)=0.2$)</td><td><strong>Khác nhau!</strong> MAP ưu tiên điểm phổ biến hơn</td><td><strong>MAP luôn tốt hơn</strong> (SER$_{\\mathrm{MAP}} \\le$ SER$_{\\mathrm{ML}}$).</td></tr>' +
            '</tbody></table></div>' +
            '<p><em>Khi nào vẫn dùng ML dù không biết $\\Pr(\\mathbf{s}_i)$?</em> Trong thực tế nếu máy thu hoàn toàn không biết thống kê nguồn (hoặc sau khi nén/ngẫu nhiên hóa scrambler), ML là lựa chọn tự nhiên và đơn giản nhất.</p>' +
            '<div class="method-box"><div class="box-title">🧭 Mẹo phân biệt nhanh câu hỏi trắc nghiệm MAP vs ML</div>' +
            '<ul>' +
            '<li>Đề nhắc tới <em>"tối thiểu hóa xác suất lỗi trung bình"</em> hoặc <em>"sử dụng xác suất tiên nghiệm $\\Pr(\\mathbf{s}_i)$"</em> → chọn <strong>MAP</strong>.</li>' +
            '<li>Đề nhắc tới <em>"chỉ dựa vào hàm hợp lý $p(\\mathbf{r}\\mid\\mathbf{s}_i)$"</em> hoặc <em>"không biết phân bố tiên nghiệm"</em> → chọn <strong>ML</strong>.</li>' +
            '<li>Khi các ký hiệu đồng xác suất ($\\Pr(\\mathbf{s}_i) = 1/m$, tức nguồn nhị phân lý tưởng) → <strong>MAP $\\equiv$ ML</strong>!</li>' +
            '</ul></div>'
        },
        {
          id: '5.6',
          title: '5.6 ML cho kênh AWGN & Khoảng cách Euclid ngắn nhất',
          summary: 'Chứng minh quy tắc khoảng cách Euclid $\\arg\\min_i \\|\\mathbf{r}-\\mathbf{s}_i\\|$ trên AWGN và mở rộng cho kênh Rayleigh fading (chỉ cần biết khi thi lý thuyết/trắc nghiệm).',
          contentHtml:
            '<p>Vì $\\mathbf{r} = \\mathbf{s}_i + \\mathbf{n}$ với $\\mathbf{n} \\sim \\mathcal{N}(\\mathbf{0}, \\frac{N_0}{2}\\mathbf{I}_d)$, cho trước $\\mathbf{s}_i$ thì $\\mathbf{r}$ có phân phối Gauss dịch tâm về $\\mathbf{s}_i$:</p>' +
            '<p>$$p(\\mathbf{r} \\mid \\mathbf{s}_i) = \\frac{1}{(\\pi N_0)^{d/2}} \\exp\\!\\left(-\\frac{\\|\\mathbf{r} - \\mathbf{s}_i\\|^2}{N_0}\\right)$$</p>' +
            '<div class="derivation-box"><div class="box-title">📐 Rút gọn log-likelihood về khoảng cách Euclid ngắn nhất</div>' +
            '<p>Vì hàm $\\ln(\\cdot)$ đồng biến nghiêm ngặt trên $(0, \\infty)$, tối đa hóa $p(\\mathbf{r} \\mid \\mathbf{s}_i)$ hoàn toàn tương đương với tối đa hóa $\\ln p(\\mathbf{r} \\mid \\mathbf{s}_i)$:</p>' +
            '<p>$$\\ln p(\\mathbf{r} \\mid \\mathbf{s}_i) = \\underbrace{-\\frac{d}{2}\\ln(\\pi N_0)}_{\\text{không đổi theo }i} - \\frac{\\|\\mathbf{r} - \\mathbf{s}_i\\|^2}{N_0} \\implies \\hat{\\mathbf{s}}_{\\mathrm{ML}} = \\arg\\min_{\\mathbf{s}_i \\in \\overline{\\mathcal{M}}} \\|\\mathbf{r} - \\mathbf{s}_i\\|^2 = \\arg\\min_{\\mathbf{s}_i \\in \\overline{\\mathcal{M}}} \\|\\mathbf{r} - \\mathbf{s}_i\\|$$</p>' +
            '<p><em>(Ngoài ra, ta có thể khai triển bình phương để thu được dạng tương quan: $\\arg\\max_i \\left(\\langle\\mathbf{r},\\mathbf{s}_i\\rangle - \\frac{1}{2}\\|\\mathbf{s}_i\\|^2\\right)$ — nền tảng của bộ thu tương quan Chương 6.4!)</em></p></div>' +
            '<div class="callout"><span class="callout-title">Mở rộng kênh Fading phẳng biết trước hệ số kênh $h$ (Coherent Rayleigh Fading)</span>' +
            'Nếu tín hiệu thu có dạng $\\mathbf{r} = h\\,\\mathbf{s}_i + \\mathbf{n}$ (với bộ thu ước lượng chính xác $h$), thì khoảng cách tối ưu trở thành <strong>khoảng cách Euclid có trọng số</strong>: $$\\hat{\\mathbf{s}}_{\\mathrm{ML}} = \\arg\\min_{\\mathbf{s}_i \\in \\overline{\\mathcal{M}}} \\|\\mathbf{r} - h\\,\\mathbf{s}_i\\|^2$$ (khi $h$ thay đổi theo thời gian, ta cần bộ ước lượng kênh/cân bằng để bù cả suy giảm biên độ $|h|$ lẫn độ xoay pha $\\angle h$!).</div>'
        },
        {
          id: '5.7',
          title: '5.7 Miền quyết định & Phân hoạch Voronoi',
          summary: 'Định nghĩa toán học và hình học của miền Voronoi $\\mathcal{V}(\\mathbf{s}_i)$, quy tắc dựng ranh giới trung trực từng bước và minh họa tương tác.',
          visualizerId: 'signalspace',
          contentHtml:
            '<p>Quy tắc khoảng cách Euclid ngắn nhất chia toàn bộ không gian $\\mathbb{R}^d$ thành $m$ miền lồi không giao nhau (gọi là <strong>phân hoạch Voronoi</strong>), mỗi miền tương ứng với một điểm chòm sao:</p>' +
            '<p>$$\\mathcal{V}(\\mathbf{s}_i) = \\left\\{ \\mathbf{r} \\in \\mathbb{R}^d \\;:\\; \\|\\mathbf{r} - \\mathbf{s}_i\\| < \\|\\mathbf{r} - \\mathbf{s}_j\\|,\\; \\forall j \\neq i \\right\\}$$</p>' +
            '<div class="method-box"><div class="box-title">🧭 Quy trình 4 bước vẽ chính xác miền Voronoi khi làm bài Tự luận</div>' +
            '<ol>' +
            '<li>Biểu diễn chính xác tọa độ tất cả các điểm $\\mathbf{s}_1, \\dots, \\mathbf{s}_m$ lên hệ trục $(b_1, b_2)$ (hoặc trục số $1$ chiều).</li>' +
            '<li>Với từng cặp điểm <strong>láng giềng gần nhau</strong> $(\\mathbf{s}_i, \\mathbf{s}_j)$, viết phương trình <strong>đường trung trực</strong>: $\\|\\mathbf{r}-\\mathbf{s}_i\\|^2 = \\|\\mathbf{r}-\\mathbf{s}_j\\|^2 \\iff 2\\langle \\mathbf{s}_j - \\mathbf{s}_i, \\mathbf{r}\\rangle = \\|\\mathbf{s}_j\\|^2 - \\|\\mathbf{s}_i\\|^2$.</li>' +
            '<li>Kiểm tra hình học: mọi miền Voronoi $\\mathcal{V}(\\mathbf{s}_i)$ đều là <strong>giao của các nửa không gian mở</strong>, do đó <strong>luôn là tập lồi (convex set)</strong>! Các tia biên chỉ dừng lại khi cắt đường trung trực của điểm láng giềng thứ ba.</li>' +
            '<li>Ghi rõ tên miền $\\mathcal{V}_i$ và quy ước trên biên: nếu $\\mathbf{r}$ rơi đúng trên ranh giới chung, có thể chọn ngẫu nhiên một trong các ký hiệu giáp ranh (với nhiễu liên tục Gauss, xác suất rơi đúng lên siêu phẳng biên bằng $0$).</li>' +
            '</ol></div>' +
            '<p><em>(Hãy chuyển đổi các chòm sao BPSK, QPSK, 8-PSK, 4-PAM, 2-FSK và đề CK 2024.1 ở công cụ tương tác bên dưới để quan sát trực tiếp hình dạng miền Voronoi!)</em></p>'
        },
        {
          id: '5.8',
          title: '5.8 Quyết định MAP trong kênh AWGN với xác suất tiên nghiệm bất kỳ',
          summary: 'Chứng minh công thức ngưỡng dịch chuyển MAP $d_{ij}^* = \\frac{d}{2} + \\frac{N_0}{2d}\\ln\\frac{P_1}{P_2}$, ví dụ tính số và nhận xét khi SNR → ∞.',
          contentHtml:
            '<p>Khi các ký hiệu <strong>không đồng xác suất</strong>, ta giữ lại số hạng $\\ln \\Pr(\\mathbf{s}_i)$ khi lấy logarit quy tắc MAP:</p>' +
            '<div class="callout formula"><span class="callout-title">Quy tắc quyết định MAP tổng quát trên AWGN</span>$$\\hat{\\mathbf{s}}_{\\mathrm{MAP}} = \\arg\\min_{\\mathbf{s}_i \\in \\overline{\\mathcal{M}}} \\left( \\|\\mathbf{r} - \\mathbf{s}_i\\|^2 - N_0 \\ln \\Pr(\\mathbf{s}_i) \\right)$$</div>' +
            '<div class="derivation-box"><div class="box-title">📐 Chứng minh độ dịch chuyển ngưỡng quyết định cho 2 điểm bất kỳ trên trục 1D</div>' +
            '<p>Xét 2 ký hiệu $s_1 = +a$ (xác suất $P_1$) và $s_2 = -a$ (xác suất $P_2 = 1-P_1$), khoảng cách $d = 2a$. Ranh giới tối ưu $\\tau$ thỏa hai hàm quyết định bằng nhau:</p>' +
            '<p>$$(\\tau - a)^2 - N_0\\ln P_1 = (\\tau + a)^2 - N_0\\ln P_2 \\iff -4a\\tau = N_0\\ln\\!\\left(\\frac{P_1}{P_2}\\right) \\implies \\tau^* = -\\frac{N_0}{2d}\\ln\\!\\left(\\frac{P_1}{P_2}\\right) = \\frac{N_0}{4a}\\ln\\!\\left(\\frac{P_2}{P_1}\\right)$$</p>' +
            '<p><em>Kiểm tra trực giác:</em> Nếu $P_1 > P_2$ ($s_1=+a$ hay xuất hiện hơn), thì $\\ln(P_1/P_2) > 0 \\implies \\tau^* < 0$: ngưỡng bị <strong>đẩy lùi sang phía âm ($s_2$)</strong> để nới rộng vùng quyết định cho $s_1$! Ngược lại khi SNR rất lớn ($N_0 \\to 0$), số hạng dịch chuyển tiến về $0$ nên ngưỡng MAP tiệm cận về ngưỡng giữa $0$ của ML.</p></div>' +
            '<div class="worked-example"><div class="box-title">💡 Ví dụ mẫu: Tính ngưỡng MAP tối ưu cho BPSK không đều</div>' +
            '<p>Cho $s_1 = +2,\\ s_2 = -2$ ($a=2$), $\\Pr(s_1) = 0.75,\\ \\Pr(s_2) = 0.25$, kênh AWGN có $N_0 = 2$ (tức $\\sigma^2 = N_0/2 = 1$).</p>' +
            '<p>Áp dụng công thức trên: $\\tau^* = \\frac{N_0}{4a}\\ln\\!\\left(\\frac{0.25}{0.75}\\right) = \\frac{2}{8}\\ln\\!\\left(\\frac{1}{3}\\right) = -0.25\\ln 3 \\approx \\mathbf{-0.2747}$.<br>Vậy ta quyết định chọn $s_1$ nếu $r > -0.2747$, ngược lại chọn $s_2$!</p></div>'
        }
      ]
    },
    {
      id: 6,
      title: 'Chương 6. Kiến trúc bộ thu',
      description: 'Bộ thu không gian tín hiệu $d$ nhánh tích phân, bộ lọc phối hợp Matched Filter (chứng minh tối ưu SNR bằng Cauchy–Schwarz & phổ đầu ra), đồng bộ ký hiệu tại $t=(n+1)T$ và bộ thu tương quan $m$ nhánh.',
      subsections: [
        {
          id: '6.1',
          title: '6.1 Bộ thu không gian tín hiệu (Bộ tích phân $d$ nhánh)',
          summary: 'Cấu trúc 3 tầng của bộ thu không gian tín hiệu dùng $d$ mạch tích phân–xóa (integrate-and-dump), ưu điểm và nhược điểm thực tế.',
          contentHtml:
            '<p>Nhằm tính trực tiếp vector thống kê đầy đủ $\\mathbf{r} = (r_1,\\dots,r_d)^T$ từ tín hiệu tương tự $r(t)$ trên chu kỳ $[0, T]$, bộ thu không gian tín hiệu gồm <strong>3 tầng</strong>:</p>' +
            '<ol>' +
            '<li><strong>Tầng 1 — Tiền xử lý chiếu vector ($d$ nhánh song song):</strong> Nhánh thứ $j$ ($j = 1,\\dots,d$) nhân $r(t)$ với bản sao hàm cơ sở $b_j(t)$ được sinh cục bộ, rồi đi qua mạch <strong>tích phân–xóa (integrate-and-dump)</strong>: $r_j = \\int_0^T r(t)b_j(t)\\,dt$. Sau mỗi $T$ giây, bộ tích phân phải được <em>xả về 0 (reset)</em> để sẵn sàng cho ký hiệu tiếp theo.</li>' +
            '<li><strong>Tầng 2 — Bộ quyết định ML (tính khoảng cách):</strong> So sánh khoảng cách Euclid $\\|\\mathbf{r} - \\mathbf{s}_i\\|$ tới toàn bộ $m$ điểm trong chòm sao để chọn $\\hat{\\mathbf{s}}$ gần nhất.</li>' +
            '<li><strong>Tầng 3 — Giải gán nhãn nhị phân:</strong> Ánh xạ ngược $e^{-1}(\\hat{\\mathbf{s}})$ thành $k = \\log_2 m$ bit đầu ra.</li>' +
            '</ol>' +
            '<div class="callout"><span class="callout-title">Ưu điểm &amp; Hạn chế của mạch tích phân–xóa</span>' +
            'Số nhánh chỉ phụ thuộc số chiều $d$ (rất nhỏ!). Tuy nhiên trong thực tế, việc phải tạo chính xác hàm cơ sở $b_j(t)$ nội bộ, nhân chính xác, và xả tụ đúng khoảnh khắc $t = nT$ khó hơn và kém linh hoạt hơn so với dùng <strong>bộ lọc LTI phối hợp (Matched Filter)</strong> ở Mục 6.2.</div>' +
            '<div class="worked-example"><div class="box-title">💡 Ví dụ nhanh: Tính đầu ra bộ tích phân 1 nhánh không nhiễu</div>' +
            '<p>Cho cơ sở trực chuẩn $b_1(t) = \\frac{1}{\\sqrt{T}}P_T(t)$ và tín hiệu thu không nhiễu $r(t) = 5P_T(t)$ trên $[0, T]$. Đầu ra bộ tích phân tại $t = T$ là: $$r_1 = \\int_0^T 5P_T(t)\\cdot\\frac{1}{\\sqrt{T}}P_T(t)\\,dt = \\frac{5}{\\sqrt{T}}\\cdot T = \\mathbf{5\\sqrt{T}}$$ Kiểm tra bảo toàn năng lượng: $r_1^2 = 25T = \\int_0^T 5^2\\,dt = E_r$ ✓!</p></div>'
        },
        {
          id: '6.2',
          title: '6.2 Bộ lọc phối hợp (Matched Filter — MF)',
          summary: 'Suy ra $h_j(t)=b_j(T-t)$, chứng minh tối ưu $\\mathrm{SNR}_{\\max}=2E_s/N_0$ bằng Cauchy–Schwarz và công thức phổ đầu ra $|Y(\\omega)|=|S(\\omega)|^2$.',
          contentHtml:
            '<p>Thay vì dùng mạch nhân + tích phân–xóa, ta thiết kế một bộ lọc <strong>LTI nhân quả</strong> có đáp ứng xung là phiên bản đảo ngược thời gian và dịch phải $T$ của hàm cơ sở $b_j(t)$:</p>' +
            '<p>$$h_j(t) = b_j(T - t) \\implies y_j(t) = (r * h_j)(t) = \\int_{-\\infty}^{\\infty} r(\\tau)b_j(T - t + \\tau)\\,d\\tau$$</p>' +
            '<p>Khi lấy mẫu đầu ra đúng tại thời điểm $t = T$, phép tích chập <strong>tự động biến thành phép tích vô hướng</strong> (vì $b_j(\\tau)$ chỉ khác $0$ trên $[0, T]$):</p>' +
            '<p>$$y_j(T) = \\int_0^T r(\\tau)b_j(\\tau)\\,d\\tau = \\langle r, b_j \\rangle = r_j$$</p>' +
            '<div class="derivation-box"><div class="box-title">📐 Chứng minh tính TỐI ƯU SNR của Bộ lọc phối hợp (Bất đẳng thức Cauchy–Schwarz)</div>' +
            '<p>Đưa tín hiệu năng lượng $s(t)$ ($E_s = \\int |s(t)|^2 dt$) cộng nhiễu trắng $n(t)$ ($G_n(f) = N_0/2$) qua bộ lọc LTI bất kỳ $H(f)$ và lấy mẫu tại $t = T$:</p>' +
            '<ol>' +
            '<li><strong>Công suất tín hiệu tức thời tại $t = T$:</strong> $|y_s(T)|^2 = \\left|\\int_{-\\infty}^{\\infty} S(f)H(f)e^{j2\\pi f T}\\,df\\right|^2$.</li>' +
            '<li><strong>Công suất nhiễu trung bình ở đầu ra:</strong> $\\sigma_n^2 = \\int_{-\\infty}^{\\infty} \\frac{N_0}{2}|H(f)|^2\\,df$.</li>' +
            '<li><strong>Áp dụng Cauchy–Schwarz</strong> $\\left|\\int A(f)B(f)\\,df\\right|^2 \\le \\left(\\int |A(f)|^2 df\\right)\\left(\\int |B(f)|^2 df\\right)$ với $A(f)=S(f)e^{j2\\pi f T}$ và $B(f)=H(f)$: $$\\mathrm{SNR}(T) = \\frac{|y_s(T)|^2}{\\sigma_n^2} \\le \\frac{\\left(\\int_{-\\infty}^{\\infty}|S(f)|^2 df\\right)\\left(\\int_{-\\infty}^{\\infty}|H(f)|^2 df\\right)}{\\frac{N_0}{2}\\int_{-\\infty}^{\\infty}|H(f)|^2 df} = \\mathbf{\\frac{2E_s}{N_0}}$$</li>' +
            '<li><strong>Dấu "=" xảy ra</strong> khi và chỉ khi $H(f) = k\\,S^*(f)e^{-j2\\pi f T}$ ($k\\neq 0$ tùy ý), biến đổi ngược về miền thời gian được <strong>$h(t) = k\\,s^*(T - t)$</strong> (với tín hiệu thực: $h(t) = k\\,s(T-t)$)!</li>' +
            '</ol>' +
            '<p><em>Hệ quả phổ cực hay thi (CK 2022.1 #a48bea):</em> Khi chọn $k=1$ (hoặc $k$ cho trước), phổ đầu ra khi chỉ đưa tín hiệu $s(t)$ vào chính bộ lọc phối hợp của nó là: $$Y(\\omega) = S(\\omega)H(\\omega) = S(\\omega)\\cdot S^*(\\omega)e^{-j\\omega T} = |S(\\omega)|^2 e^{-j\\omega T} \\implies |Y(\\omega)| = |S(\\omega)|^2$$</p></div>' +
            '<div class="worked-example"><div class="box-title">💡 Ví dụ mẫu (Đề CK 2022.1 #a48bea): Phổ biên độ đầu ra MF của $s(t) = e^{-|t|}$</div>' +
            '<p>Biến đổi Fourier chuẩn của xung hai phía $s(t) = e^{-|t|}$ là $S(\\omega) = \\frac{2}{1 + \\omega^2}$. Do đó biên độ phổ đầu ra của bộ lọc phối hợp tương ứng là:</p>' +
            '<p>$$|Y(\\omega)| = |S(\\omega)|^2 = \\left(\\frac{2}{1 + \\omega^2}\\right)^2 = \\mathbf{\\frac{4}{(1 + \\omega^2)^2}}$$</p>' +
            '<p><em>Mẹo kiểm tra:</em> Ở $\\omega = 0$, $S(0) = \\int_{-\\infty}^\\infty e^{-|t|}dt = 2 \\implies |Y(0)| = 2^2 = 4$! Khớp ngay lập tức!</p></div>'
        },
        {
          id: '6.3',
          title: '6.3 Mở rộng cho chuỗi truyền liên tiếp & Đồng bộ ký hiệu',
          summary: 'Chứng minh lấy mẫu đầu ra MF tại $t = (n+1)T$ tách đúng ký hiệu thứ $n$, ý nghĩa đồng bộ ký hiệu và quy tắc tính $y_j(t)$ tự luận.',
          contentHtml:
            '<p>Khi phát một chuỗi liên tiếp các ký hiệu không chồng lấn $s(t) = \\sum_{k=0}^\\infty s_{T[k]}(t - kT)$ (mỗi xung chỉ tồn tại trên $[0, T]$), nhờ tính chất tuyến tính bất biến theo thời gian (LTI), đầu ra bộ lọc $h_j(t) = b_j(T - t)$ tại thời điểm bất kỳ $t$ là:</p>' +
            '<p>$$y_j(t) = \\int_{t - T}^{t} r(\\tau)\\,b_j(T - t + \\tau)\\,d\\tau$$</p>' +
            '<p>Thay đúng thời điểm lấy mẫu <strong>$t = (n+1)T$</strong>:</p>' +
            '<p>$$y_j\\big((n+1)T\\big) = \\int_{nT}^{(n+1)T} r(\\tau)\\,b_j(\\tau - nT)\\,d\\tau = \\langle s_{T[n]}, b_j \\rangle + n_j[n] = \\mathbf{s_{T[n],j} + n_j[n] = r_j[n]}$$</p>' +
            '<div class="callout warning"><span class="callout-title">Tại sao bắt buộc lấy mẫu tại $t = (n+1)T$ chứ không phải $t = nT$?</span>' +
            'Ký hiệu thứ $n$ (bắt đầu từ $n=0$) được phát trong khoảng thời gian $[nT,\\, (n+1)T]$. Bộ lọc phối hợp nhân quả phải tích lũy đủ năng lượng từ $nT$ đến tận cuối chu kỳ $(n+1)T$ thì mới đạt đỉnh tương quan và $\\mathrm{SNR}_{\\max} = 2E_s/N_0$! Nếu lấy mẫu lệch (lỗi <strong>đồng bộ ký hiệu / symbol sync</strong>), đỉnh tín hiệu giảm xuống đồng thời năng lượng ký hiệu kế cận tràn vào gây ISI!</div>' +
            '<div class="method-box"><div class="box-title">🧭 Mẹo làm bài tự luận tính $y_j(t)$ đầu ra bộ lọc phối hợp</div>' +
            'Đề thi CK hay cho chuỗi 3–4 ký hiệu và yêu cầu vẽ/tính $y_j(t)$ rồi khôi phục chuỗi bit. Các bước: (1) Vẽ/viết rõ $h_j(t) = b_j(T-t)$ trên $[0, T]$; (2) Tính đáp ứng của <strong>từng dạng sóng cơ sở</strong> $g_i(t) = (s_i * h_j)(t)$ trên $[0, 2T]$; (3) Cộng dồn dịch thời gian $y_j(t) = \\sum_n g_{T[n]}(t - nT)$; (4) Đọc giá trị tại đúng $t = T, 2T, 3T, 4T,\\dots$ để thu vector $\\mathbf{r}[n]$!</div>'
        },
        {
          id: '6.4',
          title: '6.4 Bộ thu tương quan (Correlator Receiver)',
          summary: 'Chứng minh khai triển Euclid thành $\\arg\\max_i (\\int_0^T r s_i dt - \\frac{1}{2}E_{s_i})$ và bảng so sánh số nhánh $d$ vs $m$ (bẫy Quiz Ch.6 Q10).',
          contentHtml:
            '<p>Bắt đầu từ quy tắc khoảng cách Euclid ngắn nhất trên kênh AWGN:</p>' +
            '<div class="derivation-box"><div class="box-title">📐 Biến đổi ML về Bộ thu tương quan (Correlator)</div>' +
            '<p>$$\\|\\mathbf{r} - \\mathbf{s}_i\\|^2 = \\|\\mathbf{r}\\|^2 - 2\\langle \\mathbf{r}, \\mathbf{s}_i\\rangle + \\|\\mathbf{s}_i\\|^2$$</p>' +
            '<p>Vì $\\|\\mathbf{r}\\|^2$ là hằng số đối với chỉ số $i$, tối thiểu hóa biểu thức trên tương đương với tối đa hóa $\\langle \\mathbf{r}, \\mathbf{s}_i\\rangle - \\frac{1}{2}\\|\\mathbf{s}_i\\|^2$. Áp dụng <strong>Định lý 4.1 (Bảo toàn tích vô hướng &amp; năng lượng)</strong>, ta đưa thẳng về miền thời gian mà không cần tìm cơ sở trực chuẩn $\\mathcal{B}$:</p>' +
            '<p>$$\\hat{s}_{\\mathrm{ML}} = \\arg\\max_{i=1,\\dots,m} \\left(\\int_0^T r(t)s_i(t)\\,dt - \\frac{1}{2}E_{s_i}\\right)$$</p>' +
            '<p><em>Chú ý số hạng bù năng lượng $-\\frac{1}{2}E_{s_i}$:</em> Khi tất cả ký hiệu có <strong>cùng năng lượng</strong> (như BPSK, QPSK, $m$-PSK, $m$-FSK đẳng biên), $-\\frac{1}{2}E_{s_i}$ giống hệt nhau nên có thể bỏ đi; nhưng với các điều chế <strong>không cùng năng lượng</strong> (như OOK, $m$-PAM, $m$-ASK, $m$-QAM), <strong>bắt buộc phải giữ lại $-\\frac{1}{2}E_{s_i}$</strong> nếu không sẽ quyết định sai!</p></div>' +
            '<div class="table-wrap"><table class="data-table"><thead><tr><th>Tiêu chí so sánh</th><th>Bộ thu tích phân (Không gian tín hiệu)</th><th>Bộ thu lọc phối hợp (Matched Filter)</th><th>Bộ thu tương quan (Correlator)</th></tr></thead><tbody>' +
            '<tr><td><strong>Số nhánh song song</strong></td><td><strong>$d$ nhánh</strong> (số chiều cơ sở)</td><td><strong>$d$ nhánh</strong> (số chiều cơ sở)</td><td><strong>$m$ nhánh</strong> (số ký hiệu trong $\\mathcal{M}$!)</td></tr>' +
            '<tr><td><strong>Ví dụ 512-QAM ($d=2, m=512$)</strong></td><td>2 nhánh</td><td>2 bộ lọc (tối ưu nhất!)</td><td><strong>512 nhánh</strong> (quá cồng kềnh!)</td></tr>' +
            '<tr><td><strong>Cần reset mạch tích phân?</strong></td><td>Có (sau mỗi $T$)</td><td><strong>Không</strong> (mạch LTI chạy liên tục)</td><td>Có (nếu dùng tích phân)</td></tr>' +
            '<tr><td><strong>Cần tìm cơ sở trực chuẩn?</strong></td><td>Có</td><td>Có</td><td>Không (nhân thẳng với $s_i(t)$)</td></tr>' +
            '</tbody></table></div>' +
            '<div class="callout errata"><span class="callout-title">Đính chính bẫy Quiz 2025.1 Ch.6 Q10</span>' +
            'Bộ thu tương quan cần đúng <strong>$m$ nhánh</strong> (bằng số ký hiệu $s_1,\\dots,s_m$), <strong>KHÔNG phải $d$ nhánh</strong>! Chỉ bộ thu không gian tín hiệu (tích phân / Matched Filter) mới chỉ cần $d$ nhánh.</div>'
        }
      ]
    },
    {
      id: 7,
      title: 'Chương 7. Hiệu năng bộ thu',
      description: 'Thước đo SER, BER, hiệu suất phổ $\\eta$, công thức tích phân miền Voronoi, chứng minh $1 \\le \\mathrm{SER}/\\mathrm{BER} \\le k$, bảng tra & biến đổi $\\mathrm{erfc}(x)$ với phương sai nhiễu không chuẩn, và đường cong BER đối cực.',
      subsections: [
        {
          id: '7.1',
          title: '7.1 Các thước đo hiệu năng: SER, BER và Hiệu suất sử dụng phổ $\\eta$',
          summary: 'Định nghĩa $\\mathrm{SER}, \\mathrm{BER}, \\eta = R_b/B$, chứng minh hệ thức vàng $\\mathrm{SNR} = \\frac{E_b}{N_0}\\eta$ và cách đổi đơn vị dB.',
          contentHtml:
            '<p>Để đánh giá khách quan một hệ thống truyền thông số, ta dùng đồng thời 3 thước đo gắn kết chặt chẽ với nhau:</p>' +
            '<ul>' +
            '<li><strong>Xác suất lỗi ký hiệu (SER — Symbol Error Rate):</strong> $\\mathrm{SER} = \\Pr(\\hat{s} \\neq s_T)$.</li>' +
            '<li><strong>Xác suất lỗi bit (BER — Bit Error Rate):</strong> Xác suất trung bình 1 bit bị giải sai. Với hệ nhị phân ($m=2, k=1$), mỗi ký hiệu chỉ chứa 1 bit nên luôn có <strong>$\\mathrm{BER} = \\mathrm{SER}$</strong>.</li>' +
            '<li><strong>Hiệu suất sử dụng phổ $\\eta$ (Spectral Efficiency):</strong> Tốc độ bit truyền được trên mỗi $1\\;\\mathrm{Hz}$ băng thông (càng lớn càng tiết kiệm phổ tần): $$\\eta = \\frac{R_b}{B}\\;[\\mathrm{bps/Hz}]$$</li>' +
            '</ul>' +
            '<div class="derivation-box"><div class="box-title">📐 Hệ thức vàng liên hệ $\\mathrm{SNR}$ và $E_b / N_0$</div>' +
            '<p>Công suất tín hiệu $S = E_b R_b$ (năng lượng 1 bit × số bit/giây), công suất nhiễu trong băng thông $B$ là $N = N_0 B$. Lấy tỷ số:</p>' +
            '<p>$$\\mathrm{SNR} = \\frac{S}{N} = \\frac{E_b R_b}{N_0 B} = \\frac{E_b}{N_0}\\cdot \\eta \\quad \\Longleftrightarrow \\quad \\mathrm{SNR}_{\\mathrm{dB}} = \\left(\\frac{E_b}{N_0}\\right)_{\\mathrm{dB}} + 10\\log_{10}(\\eta)$$</p>' +
            '<p><em>Tại sao đồ thị hiệu năng luôn vẽ theo $E_b/N_0$ thay vì SNR?</em> Vì $E_b/N_0$ là đại lượng chuẩn hóa không phụ thuộc tốc độ bit $R_b$ hay băng thông $B$, cho phép so sánh công bằng các phương pháp điều chế khác nhau (BPSK, QPSK, 16-PAM, 8-PSK) trên cùng một hệ trục!</p></div>'
        },
        {
          id: '7.2',
          title: '7.2 Tính SER & BER qua vùng Voronoi',
          summary: 'Công thức tích phân Voronoi chính xác, công thức BER tổng quát theo khoảng cách Hamming và chứng minh bất đẳng thức $1 \\le \\mathrm{SER}/\\mathrm{BER} \\le k$.',
          contentHtml:
            '<p>Khi bộ thu nhận $\\boldsymbol{\\rho} = \\mathbf{s}_i + \\mathbf{n}$, nó giải mã <strong>đúng</strong> khi $\\boldsymbol{\\rho} \\in \\mathcal{V}(\\mathbf{s}_i)$ và giải mã <strong>sai</strong> sang $\\mathbf{s}_j$ ($j\\neq i$) khi $\\boldsymbol{\\rho} \\in \\mathcal{V}(\\mathbf{s}_j)$:</p>' +
            '<div class="callout formula"><span class="callout-title">Công thức SER &amp; BER chính xác (ký hiệu đồng xác suất $1/m$)</span>' +
            '$$\\mathrm{SER} = 1 - \\frac{1}{m}\\sum_{i=1}^m \\int_{\\mathcal{V}(\\mathbf{s}_i)} p(\\boldsymbol{\\rho}\\mid\\mathbf{s}_i)\\,d\\boldsymbol{\\rho} = \\frac{1}{m}\\sum_{i=1}^m \\sum_{j\\neq i} P_{i\\to j}$$' +
            '$$\\mathrm{BER} = \\frac{1}{m}\\sum_{i=1}^m \\sum_{j\\neq i} \\frac{d_H(\\mathbf{v}_j, \\mathbf{v}_i)}{k}\\,P_{i\\to j}, \\qquad P_{i\\to j} = \\Pr(\\boldsymbol{\\rho}\\in\\mathcal{V}(\\mathbf{s}_j)\\mid\\mathbf{s}_T=\\mathbf{s}_i)$$</div>' +
            '<div class="derivation-box"><div class="box-title">📐 Chứng minh bất đẳng thức $1 \\le \\frac{\\mathrm{SER}}{\\mathrm{BER}} \\le k$</div>' +
            '<p>Với mọi gán nhãn song ánh 1–1 trên $\\mathbb{H}_k = \\{0,1\\}^k$, hai từ mã phân biệt $\\mathbf{v}_i \\neq \\mathbf{v}_j$ luôn khác nhau <strong>ít nhất 1 bit</strong> và <strong>nhiều nhất toàn bộ $k$ bit</strong>, tức $1 \\le d_H(\\mathbf{v}_j, \\mathbf{v}_i) \\le k$. Chia cho $k$ rồi nhân với $P_{i\\to j} \\ge 0$ và cộng toàn bộ $i, j\\neq i$:</p>' +
            '<p>$$\\frac{1}{k}\\,\\mathrm{SER} \\le \\mathrm{BER} \\le \\mathrm{SER} \\quad \\Longleftrightarrow \\quad \\mathbf{1 \\le \\frac{\\mathrm{SER}}{\\mathrm{BER}} \\le k = \\log_2 m}$$</p>' +
            '<p><em>Ứng dụng loại đáp án trắc nghiệm cực nhanh:</em> Với QPSK ($k=2$), tỷ số $\\mathrm{SER}/\\mathrm{BER}$ luôn nằm trong $[1, 2]$; nếu phương án nào ra $\\mathrm{BER} > \\mathrm{SER}$ hoặc $\\mathrm{SER} > 2\\,\\mathrm{BER}$ là <strong>loại ngay không cần tính!</strong></p></div>' +
            '<div class="method-box"><div class="box-title">🧭 Mẹo tính tích phân Voronoi trong không gian 2D (như QPSK, 4-QAM)</div>' +
            'Khi vùng Voronoi $\\mathcal{V}(\\mathbf{s}_i)$ là <strong>hình chữ nhật hoặc góc phần tư</strong> song song hai trục tọa độ $(b_1, b_2)$, vì $n_1$ và $n_2$ <strong>độc lập</strong> nên xác suất đúng tách thành <strong>TÍCH</strong> xác suất theo từng trục: $$\\Pr(\\text{đúng} \\mid \\mathbf{s}_i) = \\Pr(n_1 \\in I_1)\\cdot\\Pr(n_2 \\in I_2) \\implies \\Pr(\\text{sai} \\mid \\mathbf{s}_i) = 1 - (1 - p_1)(1 - p_2) = \\mathbf{p_1 + p_2 - p_1 p_2}$$ Đừng quên số hạng $-p_1 p_2$ (bẫy kinh điển Quiz 2025.1 Ch.11 Q13)!</div>'
        },
        {
          id: '7.3',
          title: '7.3 Hàm bù sai số $\\mathrm{erfc}(x)$ & Xác suất đuôi Gauss',
          summary: 'Liên hệ $\\mathrm{erfc}(x)$ với hàm $Q(x)$, tính chất đối xứng và bảng quy đổi CHUẨN XÁC cho MỌI phương sai nhiễu không chuẩn (hay bẫy trong đề Ôn tập!).',
          contentHtml:
            '<p>Xác suất đuôi của phân phối chuẩn Gauss không thể viết bằng hàm sơ cấp, nên trong IT4593 ta chuẩn hóa qua <strong>hàm bù sai số (complementary error function)</strong>:</p>' +
            '<div class="callout formula"><span class="callout-title">Định nghĩa &amp; Công thức chuyển đổi vạn năng</span>' +
            '$$\\mathrm{erfc}(x) = \\frac{2}{\\sqrt{\\pi}}\\int_x^{\\infty} e^{-t^2}\\,dt = 2Q(\\sqrt{2}x), \\qquad \\mathrm{erfc}(-x) = 2 - \\mathrm{erfc}(x), \\qquad \\mathrm{erfc}(0) = 1$$</div>' +
            '<p>Với mọi biến ngẫu nhiên Gauss $X \\sim \\mathcal{N}(\\mu, \\sigma^2)$ bất kỳ, ta chuẩn hóa về $\\mathcal{N}(0,1)$ bằng $Z = (X - \\mu)/\\sigma$ rồi đổi sang $\\mathrm{erfc}$ qua công thức duy nhất:</p>' +
            '<p>$$\\Pr(X > a) = Q\\!\\left(\\frac{a - \\mu}{\\sigma}\\right) = \\mathbf{\\frac{1}{2}\\mathrm{erfc}\\!\\left(\\frac{a - \\mu}{\\sqrt{2}\\sigma}\\right)}, \\qquad \\Pr(X < b) = \\frac{1}{2}\\mathrm{erfc}\\!\\left(\\frac{\\mu - b}{\\sqrt{2}\\sigma}\\right)$$</p>' +
            '<div class="table-wrap"><table class="data-table"><thead><tr><th>Phương sai nhiễu cho trong đề $\\sigma^2$</th><th>Giá trị $\\sqrt{2}\\sigma$ (mẫu số!)</th><th>Công thức $\\Pr(n > a)$ với $a \\ge 0$</th><th>Ghi chú gặp ở đâu</th></tr></thead><tbody>' +
            '<tr><td><strong>AWGN chuẩn: $\\sigma^2 = \\frac{N_0}{2}$</strong></td><td>$\\sqrt{N_0}$</td><td>$\\frac{1}{2}\\mathrm{erfc}\\!\\left(\\frac{a}{\\sqrt{N_0}}\\right)$</td><td>Mặc định trong lý thuyết &amp; hầu hết đề thi</td></tr>' +
            '<tr><td><strong>$\\sigma^2 = N_0$</strong></td><td>$\\sqrt{2N_0}$</td><td>$\\frac{1}{2}\\mathrm{erfc}\\!\\left(\\frac{a}{\\sqrt{2N_0}}\\right)$</td><td>Bẫy trong Ôn tập tự luận / Quiz</td></tr>' +
            '<tr><td><strong>$\\sigma^2 = 2N_0$</strong></td><td>$2\\sqrt{N_0} = \\sqrt{4N_0}$</td><td>$\\frac{1}{2}\\mathrm{erfc}\\!\\left(\\frac{a}{2\\sqrt{N_0}}\\right)$</td><td><strong>Quiz 2025.1 Ch.11 Q12</strong> (bẫy cực hay!)</td></tr>' +
            '<tr><td><strong>$\\sigma^2 = \\frac{N_0}{4}$</strong></td><td>$\\sqrt{N_0/2}$</td><td>$\\frac{1}{2}\\mathrm{erfc}\\!\\left(\\frac{a\\sqrt{2}}{\\sqrt{N_0}}\\right)$</td><td>Đề biến thể nâng cao</td></tr>' +
            '</tbody></table></div>' +
            '<div class="worked-example"><div class="box-title">💡 Kiểm tra nhanh: Tính xác suất hai phía $\\Pr(|n| > a)$ và trong đoạn $\\Pr(b < n < a)$</div>' +
            '<ul>' +
            '<li>Hai phía (điểm nằm trong giữa 2 láng giềng cách $a$ hai bên): $\\Pr(|n| > a) = 2\\Pr(n > a) = \\mathbf{\\mathrm{erfc}\\!\\left(\\frac{a}{\\sqrt{2}\\sigma}\\right)}$ (mất hệ số $1/2$!).</li>' +
            '<li>Trong đoạn ($0 < b < a$): $\\Pr(b < n < a) = \\Pr(n > b) - \\Pr(n > a) = \\frac{1}{2}\\left[\\mathrm{erfc}\\!\\left(\\frac{b}{\\sqrt{2}\\sigma}\\right) - \\mathrm{erfc}\\!\\left(\\frac{a}{\\sqrt{2}\\sigma}\\right)\\right]$.</li>' +
            '</ul></div>'
        },
        {
          id: '7.4',
          title: '7.4 Hiệu năng hệ nhị phân đối cực & Đường cong BER',
          summary: 'Chứng minh đầy đủ BER/SER hệ đối cực $\\frac{1}{2}\\mathrm{erfc}(\\sqrt{E_b/N_0})$, mốc giá trị dB cần nhớ và biểu đồ tương tác so sánh các điều chế.',
          visualizerId: 'ber_curves',
          contentHtml:
            '<p>Xét hệ nhị phân <strong>đối cực (antipodal)</strong> bất kỳ trong không gian 1 chiều: $\\mathbf{s}_1 = +\\sqrt{E_b}$, $\\mathbf{s}_2 = -\\sqrt{E_b}$ (khoảng cách $d = 2\\sqrt{E_b}$, đồng xác suất $1/2$). Ngưỡng quyết định tối ưu là $0$:</p>' +
            '<div class="derivation-box"><div class="box-title">📐 Chứng minh $\\mathrm{BER} = \\mathrm{SER} = \\frac{1}{2}\\mathrm{erfc}\\left(\\sqrt{E_b/N_0}\\right)$</div>' +
            '<p>$$\\mathrm{SER} = \\frac{1}{2}\\Pr(r < 0 \\mid s_1 = +\\sqrt{E_b}) + \\frac{1}{2}\\Pr(r > 0 \\mid s_2 = -\\sqrt{E_b})$$' +
            '<p>Do tính đối xứng của $n_1 \\sim \\mathcal{N}(0, N_0/2)$: $\\Pr(n_1 < -\\sqrt{E_b}) = \\Pr(n_1 > \\sqrt{E_b})$, suy ra:</p>' +
            '<p>$$\\mathrm{BER} = \\mathrm{SER} = \\Pr(n_1 > \\sqrt{E_b}) = \\frac{1}{2}\\mathrm{erfc}\\!\\left(\\frac{\\sqrt{E_b}}{\\sqrt{N_0}}\\right) = \\mathbf{\\frac{1}{2}\\mathrm{erfc}\\!\\left(\\sqrt{\\frac{E_b}{N_0}}\\right)}$$</p>' +
            '<p><em>Chú ý:</em> Công thức này chỉ phụ thuộc <strong>$E_b/N_0$</strong>, hoàn toàn không phụ thuộc dạng xung $b_1(t)$ (dù là xung chữ nhật, tam giác, hay sin)!</p></div>' +
            '<div class="table-wrap"><table class="data-table"><thead><tr><th>Giá trị $(E_b/N_0)_{\\mathrm{dB}}$</th><th>$0\\;\\mathrm{dB}$ ($1$)</th><th>$4\\;\\mathrm{dB}$ ($2.51$)</th><th>$6.8\\;\\mathrm{dB}$ ($4.79$)</th><th>$8.4\\;\\mathrm{dB}$ ($6.92$)</th><th>$9.6\\;\\mathrm{dB}$ ($9.12$)</th><th>$10.5\\;\\mathrm{dB}$ ($11.2$)</th></tr></thead><tbody>' +
            '<tr><td><strong>BER đối cực</strong></td><td>$\\approx 7.9\\times 10^{-2}$</td><td>$\\approx 1.25\\times 10^{-2}$</td><td>$\\mathbf{10^{-3}}$</td><td>$\\mathbf{10^{-4}}$</td><td>$\\mathbf{10^{-5}}$</td><td>$\\mathbf{10^{-6}}$</td></tr>' +
            '</tbody></table></div>' +
            '<p><em>(Hãy kéo con trỏ trên đồ thị tương tác bên dưới để so sánh đường cong BER của BPSK/QPSK, 2-FSK, 4-PAM, 8-PSK, 16-PAM!)</em></p>'
        }
      ]
    },
    {
      id: 8,
      title: 'Chương 8. Mật độ phổ công suất của tín hiệu',
      description: 'So sánh đối cực vs trực giao (chứng minh lợi ích $3\\;\\mathrm{dB}$), xác suất lỗi tiệm cận (Union Bound & láng giềng gần nhất), mã Gray phản xạ, Định lý 8.1 về PSD của chuỗi xung tuyến tính, hệ LTI và quy tắc dịch phổ thông dải.',
      subsections: [
        {
          id: '8.1',
          title: '8.1 So sánh tín hiệu đối cực và tín hiệu trực giao',
          summary: 'Chứng minh đại số và hình học tín hiệu đối cực lợi đúng $10\\log_{10}(2) \\approx 3\\;\\mathrm{dB}$ so với tín hiệu trực giao ở cùng BER.',
          contentHtml:
            '<p>Hai mô hình điều chế nhị phân cơ bản nhất (cùng năng lượng bit $E_b$) cho ra hai hình học chòm sao khác nhau hoàn toàn:</p>' +
            '<div class="table-wrap"><table class="data-table"><thead><tr><th>Đặc điểm</th><th>Nhị phân đối cực (Bipolar NRZ, BPSK)</th><th>Nhị phân trực giao (2-FSK, PPM)</th></tr></thead><tbody>' +
            '<tr><td><strong>Tọa độ vector</strong></td><td>$s_1 = +\\sqrt{E_b},\\ s_2 = -\\sqrt{E_b}$ ($d=1$)</td><td>$\\mathbf{s}_1 = (\\sqrt{E_b}, 0),\\ \\mathbf{s}_2 = (0, \\sqrt{E_b})$ ($d=2$)</td></tr>' +
            '<tr><td><strong>Khoảng cách Euclid $d_{12}$</strong></td><td>$2\\sqrt{E_b}$</td><td>$\\sqrt{E_b + E_b} = \\sqrt{2E_b}$</td></tr>' +
            '<tr><td><strong>Nửa khoảng cách $d_{12}/2$</strong></td><td>$\\sqrt{E_b}$</td><td>$\\sqrt{E_b / 2}$</td></tr>' +
            '<tr><td><strong>Xác suất lỗi BER</strong></td><td>$\\frac{1}{2}\\mathrm{erfc}\\!\\left(\\sqrt{\\frac{E_b}{N_0}}\\right)$</td><td>$\\frac{1}{2}\\mathrm{erfc}\\!\\left(\\sqrt{\\frac{E_b}{2N_0}}\\right)$</td></tr>' +
            '</tbody></table></div>' +
            '<div class="derivation-box"><div class="box-title">📐 Chứng minh độ lợi năng lượng $3\\;\\mathrm{dB}$ của đối cực so với trực giao</div>' +
            '<p>Để hai hệ đạt <strong>cùng một mức BER</strong>, vì hàm $\\mathrm{erfc}$ đơn điệu giảm (song ánh), đối số bên trong hai hàm bắt buộc phải bằng nhau:</p>' +
            '<p>$$\\sqrt{\\frac{E_{b,\\mathrm{anti}}}{N_0}} = \\sqrt{\\frac{E_{b,\\mathrm{orth}}}{2N_0}} \\implies E_{b,\\mathrm{orth}} = 2\\,E_{b,\\mathrm{anti}}$$</p>' +
            '<p>Tức tín hiệu trực giao (như 2-FSK, OOK) tốn năng lượng bit <strong>gấp đôi</strong> so với tín hiệu đối cực (như BPSK/2-PAM). Tính theo decibel: $$\\Delta\\left(\\frac{E_b}{N_0}\\right)_{\\mathrm{dB}} = 10\\log_{10}(2) \\approx \\mathbf{3.01\\;\\mathrm{dB}}$$</p>' +
            '<p><em>Mẹo tổng quát:</em> Với mọi cặp tín hiệu nhị phân có cùng năng lượng $E_b$ và hệ số tương quan $\\rho = \\frac{\\langle s_1, s_2\\rangle}{E_b} \\in [-1, 1]$, khoảng cách là $d = \\sqrt{2E_b(1-\\rho)}$ nên $\\mathrm{BER} = \\frac{1}{2}\\mathrm{erfc}\\!\\left(\\sqrt{\\frac{(1-\\rho)E_b}{2N_0}}\\right)$. Đối cực ($\\rho=-1$) đạt giá trị tối đa $(1-\\rho)=2$, trực giao ($\\rho=0$) chỉ bằng $1$, còn OOK ($\\rho=0$ nhưng 1 tín hiệu bằng 0, $E_s = E_b$) cũng bằng $d=\\sqrt{2E_b}$ nên <strong>OOK kém BPSK đúng $3\\;\\mathrm{dB}$!</strong></p></div>'
        },
        {
          id: '8.2',
          title: '8.2 Xác suất lỗi tiệm cận ($E_b/N_0 \\to \\infty$) & Công thức cặp điểm',
          summary: 'Suy ra công thức xác suất nhầm cặp, chặn trên Union Bound và xấp xỉ láng giềng gần nhất theo $d_{\\min}, A_{\\min}, w_{\\min}$ kèm ví dụ tính tay.',
          contentHtml:
            '<p>Với chòm sao phức tạp (VD: 16-QAM, 8-PSK, tam giác không đều), việc tính chính xác tích phân Voronoi 2D rất khó. Ta dùng <strong>công thức xác suất nhầm cặp (Pairwise Error Probability)</strong> và <strong>chặn trên hợp (Union Bound)</strong>:</p>' +
            '<div class="derivation-box"><div class="box-title">📐 Từ xác suất nhầm cặp → Union Bound → Xấp xỉ tiệm cận $E_b/N_0 \\to \\infty$</div>' +
            '<ol>' +
            '<li><strong>Xác suất nhầm cặp (PEP):</strong> Nếu chỉ có 2 điểm $\\mathbf{s}_i, \\mathbf{s}_j$ cách nhau $d_{ij} = \\|\\mathbf{s}_j - \\mathbf{s}_i\\|$, biên quyết định cách mỗi điểm $d_{ij}/2$. Do tính đẳng hướng của nhiễu Gauss $\\mathcal{N}(\\mathbf{0}, \\frac{N_0}{2}\\mathbf{I}_d)$, thành phần nhiễu chiếu lên hướng nối $\\mathbf{s}_i\\mathbf{s}_j$ vẫn là $\\mathcal{N}(0, N_0/2)$, nên: $$P_{\\mathrm{pair}}(\\mathbf{s}_i \\to \\mathbf{s}_j) = \\Pr\\!\\left(n > \\frac{d_{ij}}{2}\\right) = \\frac{1}{2}\\mathrm{erfc}\\!\\left(\\frac{d_{ij}}{2\\sqrt{N_0}}\\right)$$</li>' +
            '<li><strong>Chặn trên hợp (Union Bound):</strong> $\\Pr(\\text{sai}\\mid\\mathbf{s}_i) = \\Pr\\!\\left(\\bigcup_{j\\neq i}\\{\\text{nhầm }j\\}\\right) \\le \\sum_{j\\neq i} \\frac{1}{2}\\mathrm{erfc}\\!\\left(\\frac{d_{ij}}{2\\sqrt{N_0}}\\right)$.</li>' +
            '<li><strong>Xấp xỉ tiệm cận (SNR lớn):</strong> Vì $\\mathrm{erfc}(x) \\le e^{-x^2}$ suy giảm siêu nhanh theo hàm mũ của $-d_{ij}^2/(4N_0)$, chỉ những cặp đạt khoảng cách ngắn nhất <strong>$d_{\\min} = \\min_{i\\neq j} d_{ij}$</strong> mới đóng góp đáng kể vào tổng: $$\\mathrm{SER} \\approx A_{\\min}\\cdot\\frac{1}{2}\\mathrm{erfc}\\!\\left(\\frac{d_{\\min}}{2\\sqrt{N_0}}\\right), \\qquad \\mathrm{BER} \\approx \\frac{w_{\\min}}{k}\\cdot\\frac{1}{2}\\mathrm{erfc}\\!\\left(\\frac{d_{\\min}}{2\\sqrt{N_0}}\\right)$$</li>' +
            '</ol>' +
            '<p>Trong đó $A_{\\min} = \\frac{1}{m}\\sum_{i=1}^m N_{\\min}(i)$ là số láng giềng cách $d_{\\min}$ trung bình của 1 ký hiệu, và $w_{\\min} = \\frac{1}{m}\\sum_{i=1}^m \\sum_{j: d_{ij}=d_{\\min}} d_H(\\mathbf{v}_i, \\mathbf{v}_j)$ là tổng khoảng cách Hamming tới các láng giềng gần nhất trung bình.</p></div>' +
            '<div class="worked-example"><div class="box-title">💡 Ví dụ mẫu: Tính $A_{\\min}, w_{\\min}$ cho 4-PAM gán nhãn tự nhiên vs Gray</div>' +
            '<p>Chòm 4-PAM gồm 4 điểm $\\{-3a, -a, +a, +3a\\}$ ($d_{\\min} = 2a, k = 2$):</p>' +
            '<ul>' +
            '<li>Số láng giềng cách $d_{\\min}$ của từng điểm: hai điểm biên ($\\pm 3a$) có $1$ láng giềng; hai điểm giữa ($\\pm a$) có $2$ láng giềng. Vậy $A_{\\min} = \\frac{1+2+2+1}{4} = \\mathbf{1.5}$! (Đúng hệ số $\\frac{m-1}{m}\\cdot 2 = \\frac{3}{4}\\cdot 2 = 1.5$).</li>' +
            '<li>Nếu gán nhãn <strong>Gray</strong> (<code>00, 01, 11, 10</code>): cả 3 cặp láng giềng đều có $d_H = 1 \\implies w_{\\min} = \\frac{1+2+2+1}{4} = 1.5 \\implies \\mathrm{BER} \\approx \\frac{1.5}{2}\\cdot\\frac{1}{2}\\mathrm{erfc}(\\cdot) = \\frac{1}{2}\\mathrm{SER}$.</li>' +
            '<li>Nếu gán nhãn <strong>tự nhiên</strong> (<code>00, 01, 10, 11</code>): cặp giữa (<code>01</code> ↔ <code>10</code>) có $d_H = 2$! Vậy $w_{\\min} = \\frac{1 + (1+2) + (2+1) + 1}{4} = \\mathbf{2.0}$ → BER tăng $33\\%$ so với Gray dù SER y hệt!</li>' +
            '</ul></div>'
        },
        {
          id: '8.3',
          title: '8.3 Gán nhãn Gray (Gray Coding)',
          summary: 'Quy tắc phản xạ sinh mã Gray $k$ bit bất kỳ, lý do giảm BER mà không đổi SER, và kiểm chứng trên 4-PAM / 8-PSK / 16-PAM.',
          contentHtml:
            '<p><strong>Định nghĩa 8.1:</strong> Phép gán nhãn nhị phân gọi là <strong>gán nhãn Gray</strong> nếu mọi cặp điểm tín hiệu láng giềng gần nhất (có khoảng cách Euclid $d_{\\min}$) đều có khoảng cách Hamming giữa hai nhãn bằng đúng $1$: $d_H(\\mathbf{v}_i, \\mathbf{v}_j) = 1$.</p>' +
            '<p>Hệ quả trực tiếp: $w_{\\min} = A_{\\min}$, đạt giá trị nhỏ nhất có thể nên <strong>tối thiểu hóa BER ở vùng SNR cao</strong>: $$\\mathrm{BER}_{\\mathrm{Gray}} \\approx \\frac{\\mathrm{SER}}{\\log_2 m}$$ (Lưu ý: mã Gray <em>chỉ giảm BER</em>, hoàn toàn <strong>không</strong> làm thay đổi SER, băng thông, năng lượng hay hình dạng vùng Voronoi!)</p>' +
            '<div class="method-box"><div class="box-title">🧭 Công thức phản xạ sinh mã Gray $k$ bit (không bao giờ viết sai!)</div>' +
            '<p>Muốn tạo danh sách mã Gray độ dài $k$ ($G_k$) từ độ dài $k-1$ ($G_{k-1}$): (1) Viết $G_{k-1}$ theo thứ tự xuôi rồi thêm bit <code>0</code> vào đầu; (2) Viết <strong>đảo ngược (phản xạ gương)</strong> $G_{k-1}$ ở dưới rồi thêm bit <code>1</code> vào đầu!</p>' +
            '<ul>' +
            '<li>$k = 1$: <code>0, 1</code></li>' +
            '<li>$k = 2$: <code>00, 01, 11, 10</code> (chú ý 2 đầu mút <code>00</code> và <code>10</code> cũng chỉ khác 1 bit → vòng tròn QPSK cũng là Gray!)</li>' +
            '<li>$k = 3$: <code>000, 001, 011, 010, 110, 111, 101, 100</code> (dùng cho 8-PAM và 8-PSK!)</li>' +
            '<li><strong>Mẹo kiểm tra nhanh bằng công thức bit:</strong> Mã Gray của số nguyên nhị phân $i$ là $g(i) = i \\oplus (i \\gg 1)$ (XOR chính nó với bản dịch phải 1 bit).</li>' +
            '</ul></div>'
        },
        {
          id: '8.4',
          title: '8.4 Mật độ phổ công suất (PSD) & Định lý 8.1',
          summary: 'Định lý Wiener–Khinchin, chứng minh đầy đủ Định lý 8.1 về PSD của chuỗi xung tuyến tính, tách 2 thành phần phổ liên tục và vạch phổ Dirac khi $\\mu_a \\neq 0$.',
          contentHtml:
            '<p>Một tín hiệu truyền thông phát liên tục $s(t) = \\sum_{n=-\\infty}^{\\infty} a[n]p(t-nT)$ kéo dài vô hạn nên có năng lượng $E_s = \\infty$ (không có biến đổi Fourier trực tiếp!) nhưng có công suất trung bình hữu hạn (<strong>tín hiệu công suất</strong>). Theo <strong>Định lý Wiener–Khinchin</strong>, mật độ phổ công suất (PSD) là biến đổi Fourier của hàm tự tương quan trung bình theo thời gian:</p>' +
            '<p>$$G_s(f) = \\mathcal{F}\\{R_s(\\tau)\\} = \\int_{-\\infty}^{\\infty} R_s(\\tau)e^{-j2\\pi f\\tau}\\,d\\tau, \\qquad P_s = R_s(0) = \\int_{-\\infty}^{\\infty} G_s(f)\\,df$$</p>' +
            '<div class="derivation-box"><div class="box-title">📐 Chứng minh ý chính Định lý 8.1 (PSD của tín hiệu PAM tuyến tính)</div>' +
            '<p>Gọi $M_a(i) = \\mathbb{E}[a[n]a[n+i]]$ là tự tương quan của chuỗi ký hiệu dừng $a[n]$. Vì $s(t)$ tuần hoàn dừng (cyclostationary) với chu kỳ $T$, ta tính tự tương quan trung bình trên 1 chu kỳ $[0, T]$:</p>' +
            '<p>$$R_s(\\tau) = \\frac{1}{T}\\int_0^T \\mathbb{E}[s(t)s(t+\\tau)]\\,dt = \\frac{1}{T}\\sum_{i=-\\infty}^{\\infty} M_a(i)\\,R_p(\\tau - iT)$$</p>' +
            '<p>với $R_p(\\tau) = \\int_{-\\infty}^\\infty p(t)p(t+\\tau)\\,dt = p(\\tau) * p(-\\tau) \\xleftrightarrow{\\mathcal{F}} |P(f)|^2$. Biến đổi Fourier hai vế (dùng tính chất dịch $\\tau - iT \\leftrightarrow e^{-j2\\pi f i T}$):</p>' +
            '<p>$$G_s(f) = \\underbrace{\\left(\\sum_{i=-\\infty}^{\\infty} M_a(i)e^{-j2\\pi f i T}\\right)}_{S_a(f)}\\cdot\\frac{|P(f)|^2}{T}$$</p>' +
            '<p><strong>Tách trường hợp đặc biệt cực quan trọng khi chuỗi $a[n]$ độc lập thống kê (i.i.d.)</strong> với kỳ vọng $\\mu_a$ và phương sai $\\sigma_a^2$:</p>' +
            '<ul>' +
            '<li>Với $i = 0$: $M_a(0) = \\mathbb{E}[a[n]^2] = \\sigma_a^2 + \\mu_a^2$.</li>' +
            '<li>Với $i \\neq 0$: $M_a(i) = \\mathbb{E}[a[n]]\\mathbb{E}[a[n+i]] = \\mu_a^2$.</li>' +
            '</ul>' +
            '<p>Thay vào $S_a(f) = \\sigma_a^2 + \\mu_a^2\\sum_{i=-\\infty}^\\infty e^{-j2\\pi f i T}$ và áp dụng công thức tổng Poisson $\\sum_{i=-\\infty}^\\infty e^{-j2\\pi f i T} = \\frac{1}{T}\\sum_{k=-\\infty}^\\infty \\delta(f - k/T)$, ta thu được công thức vàng dùng cho mọi mã đường truyền Chương 10:</p>' +
            '<p>$$G_s(f) = \\underbrace{\\frac{\\sigma_a^2}{T}|P(f)|^2}_{\\text{Phổ liên tục}} + \\underbrace{\\frac{\\mu_a^2}{T^2}\\sum_{k=-\\infty}^{\\infty} \\left|P\\!\\left(\\frac{k}{T}\\right)\\right|^2 \\delta\\!\\left(f - \\frac{k}{T}\\right)}_{\\text{Phổ vạch (chỉ xuất hiện khi }\\mu_a\\neq 0\\text{)}}$$</p></div>' +
            '<div class="callout warning"><span class="callout-title">Quy tắc nhanh đọc phổ vạch</span>' +
            'Chỉ cần $\\mu_a = 0$ (ví dụ mã đối cực $\\pm A$), toàn bộ vạch phổ Dirac biến mất → phổ hoàn toàn liên tục. Nếu $\\mu_a \\neq 0$ (ví dụ Unipolar $\\{0, A\\}$), luôn có vạch DC tại $f=0$ (nếu $P(0)\\neq 0$) và có thêm các vạch hài tại $f = k/T$ nếu $P(k/T) \\neq 0$!</div>'
        },
        {
          id: '8.5',
          title: '8.5 PSD qua hệ thống LTI, Điều chế thông dải & Tín hiệu Sinc',
          summary: 'Biến đổi PSD qua bộ lọc LTI, quy tắc dịch phổ thông dải $\\pm f_0$ (gấp đôi băng thông), quy tắc dấu dịch tần của $e^{-j2\\pi f_1 t}$ (bẫy Quiz Ch.8 Q2) và cặp Fourier chuẩn.',
          contentHtml:
            '<ul>' +
            '<li><strong>PSD qua hệ thống LTI có đáp ứng tần số $H(f)$:</strong> Vì $Y(f) = H(f)X(f)$, ta luôn có: $$G_y(f) = |H(f)|^2\\,G_x(f)$$ (Lưu ý: PSD chỉ phụ thuộc <strong>bình phương biên độ</strong> $|H(f)|^2$, hoàn toàn không phụ thuộc pha của bộ lọc!)</li>' +
            '<li><strong>Điều chế thông dải (Passband):</strong> Khi nhân tín hiệu băng cơ sở $p(t)$ với sóng mang $\\cos(2\\pi f_0 t)$ ($f_0 > B_{\\mathrm{bb}}$): $$p_{\\mathrm{pb}}(t) = p(t)\\cos(2\\pi f_0 t) \\xleftrightarrow{\\mathcal{F}} P_{\\mathrm{pb}}(f) = \\frac{1}{2}\\big[P(f - f_0) + P(f + f_0)\\big]$$ Do hai bản sao quanh $+f_0$ và $-f_0$ tách rời nhau (không giao nhau), bình phương biên độ không có tích chéo nên: $$G_{\\mathrm{pb}}(f) = \\frac{1}{4}\\big[G_s(f - f_0) + G_s(f + f_0)\\big]$$ Vì phần tần số dương xung quanh $+f_0$ kéo dài từ $f_0 - B_{\\mathrm{bb}}$ đến $f_0 + B_{\\mathrm{bb}}$, <strong>băng thông thông dải luôn GẤP ĐÔI băng thông băng tần cơ sở</strong> ($B_{\\mathrm{pb}} = 2B_{\\mathrm{bb}}$)!</li>' +
            '<li><strong>Cặp biến đổi Fourier chuẩn hay dùng:</strong>' +
            '<ul>' +
            '<li>Xung chữ nhật $P_T(t) = 1$ trên $[0, T]$: $P(f) = T\\,\\mathrm{sinc}(fT)\\,e^{-j\\pi f T} \\implies |P(f)|^2 = T^2\\,\\mathrm{sinc}^2(fT)$.</li>' +
            '<li>Xung sinc $p(t) = \\mathrm{sinc}(t/T) = \\frac{\\sin(\\pi t/T)}{\\pi t/T} \\xleftrightarrow{\\mathcal{F}} P(f) = T\\,\\mathrm{rect}(fT)$ (bằng $T$ trên $[-\\frac{1}{2T}, \\frac{1}{2T}]$).</li>' +
            '</ul></li>' +
            '</ul>' +
            '<div class="callout errata"><span class="callout-title">Quy tắc dấu khi nhân với $e^{-j2\\pi f_1 t}$ (Đính chính Quiz 2025.1 Ch.8 Q2)</span>' +
            'Theo định nghĩa biến đổi Fourier, $x(t)e^{+j2\\pi f_1 t} \\leftrightarrow X(f - f_1)$ (dịch phải), còn <strong>$x(t)e^{-j2\\pi f_1 t} \\leftrightarrow X(f + f_1)$ (dịch TRÁI!)</strong>.<br>' +
            'Áp dụng cho $x(t) = A\\cos(2\\pi f_0 t)$ có $X(f) = \\frac{A}{2}[\\delta(f - f_0) + \\delta(f + f_0)]$, nhân với $e^{-j2\\pi f_1 t}$ thay $f \\mapsto f + f_1$: $$\\mathcal{F}\\!\\left\\{A\\cos(2\\pi f_0 t)e^{-j2\\pi f_1 t}\\right\\} = \\mathbf{\\frac{A}{2}\\big[\\delta(f + f_1 - f_0) + \\delta(f + f_1 + f_0)\\big]}$$' +
            '<em>Cách tự kiểm tra:</em> Đặt $f_1 = f_0$, vạch $\\delta(f + f_0 - f_0) = \\delta(f)$ phải rơi về DC ($0\\;\\mathrm{Hz}$) vì $\\cos(2\\pi f_0 t)e^{-j2\\pi f_0 t} = \\frac{1}{2}(1 + e^{-j4\\pi f_0 t})$ có DC và $-2f_0$!</div>'
        }
      ]
    }
  ]);
})();
