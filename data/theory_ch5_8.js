/* =========================================================
   Detailed Lecture Theory: Chapters 5 - 8 (IT4593)
   ========================================================= */
(function () {
  window.KTTT_DATA.registerChapters([
    {
      id: 5,
      title: 'Chương 5. Lý thuyết ra quyết định',
      description: 'Mô hình hóa bộ thu trong không gian tín hiệu, chứng minh thống kê đầy đủ trên kênh AWGN, tiêu chuẩn MAP, ML, nguyên tắc khoảng cách Euclid ngắn nhất và phân hoạch vùng Voronoi.',
      subsections: [
        {
          id: '5.1',
          title: '5.1 Nhiệm vụ và mô hình toán học của bộ thu',
          summary: 'Khôi phục thông tin truyền $\\underline{u}_T$ từ tín hiệu thu $r(t)=s_T(t)+n(t)$ với xác suất lỗi nhỏ nhất.',
          contentHtml:
            '<p>Tại phía phát, chuỗi bit $\\underline{u}_T$ được ánh xạ 1–1 không lỗi sang ký hiệu $s_T(t) \\in \\mathcal{M} = \\{s_1(t),\\dots,s_m(t)\\}$. Qua kênh AWGN, bộ thu nhận được $r(t) = s_T(t) + n(t)$.</p>' +
            '<p>Do ánh xạ ngược từ $\\hat{s}(t)$ về $\\hat{\\underline{u}}$ hoàn toàn tất định (không sinh thêm lỗi), bài toán thiết kế bộ thu tối ưu quy về tìm quy tắc ra quyết định $\\hat{s} = g(r(t))$ sao cho xác suất lỗi ký hiệu $\\Pr(\\hat{s} \\neq s_T)$ đạt giá trị nhỏ nhất.</p>' +
            '<div class="callout warning"><span class="callout-title">Bẫy đề thi (CK 2024.1 #4f)</span>Ngay cả khi phần cứng bộ thu lý tưởng, quá trình khôi phục dữ liệu vẫn xảy ra lỗi tại khâu <strong>khôi phục tín hiệu điều chế từ $r(t)$</strong> do tạp âm $n(t)$; còn khâu ánh xạ ngược về không gian Hamming là <em>error-free</em> (không lỗi).</div>'
        },
        {
          id: '5.2',
          title: '5.2 Chiếu tạp âm trắng Gauss lên cơ sở trực chuẩn',
          summary: 'Tính phân bố xác suất của các thành phần nhiễu rời rạc $n_j = \\langle n, b_j\\rangle \\sim \\mathcal{N}(0, N_0/2)$ độc lập nhau.',
          contentHtml:
            '<p>Gọi $\\mathcal{B} = \\{b_1(t),\\dots,b_d(t)\\}$ là cơ sở trực chuẩn sinh ra không gian tín hiệu $\\mathcal{S}$. Khi chiếu $n(t)$ lên từng hàm cơ sở $b_j(t)$:</p>' +
            '<p>$$n_j = \\int_{-\\infty}^{\\infty} n(t)b_j(t)\\,dt$$</p>' +
            '<ul>' +
            '<li><strong>Kỳ vọng:</strong> $\\mathbb{E}[n_j] = \\int \\mathbb{E}[n(t)]b_j(t)\\,dt = 0$ (do $\\mathbb{E}[n(t)]=0$).</li>' +
            '<li><strong>Hiệp phương sai:</strong> Do $\\mathbb{E}[n(t)n(\\tau)] = \\frac{N_0}{2}\\delta(t-\\tau)$ và $\\mathcal{B}$ trực chuẩn:</li>' +
            '</ul>' +
            '<p>$$\\mathbb{E}[n_j n_k] = \\frac{N_0}{2}\\int_{-\\infty}^{\\infty} b_j(t)b_k(t)\\,dt = \\begin{cases} \\frac{N_0}{2}, & j=k \\\\ 0, & j\\neq k \\end{cases}$$</p>' +
            '<div class="callout formula"><span class="callout-title">Kết quả cốt lõi</span>Các thành phần nhiễu $n_1,\\dots,n_d$ là các biến ngẫu nhiên <strong>Gauss độc lập thống kê</strong>, cùng phân bố $\\mathcal{N}(0, N_0/2)$.</div>'
        },
        {
          id: '5.3',
          title: '5.3 Phân tách tín hiệu thu và Thống kê đầy đủ',
          summary: 'Phân tích $r(t) = r_{\\mathcal{S}}(t) + e(t)$ và chứng minh phần dư $e(t)$ trực giao với $\\mathcal{S}$ không mang thông tin về $s_T(t)$.',
          contentHtml:
            '<p>Chiếu tín hiệu thu $r(t) = s_T(t) + n(t)$ lên $\\mathcal{S}$ ta thu được vector $\\mathbf{r} = (r_1,\\dots,r_d)^T$ với:</p>' +
            '<p>$$r_j = \\langle r, b_j\\rangle = s_{Tj} + n_j \\implies \\mathbf{r} = \\mathbf{s}_T + \\mathbf{n}$$</p>' +
            '<p>Tín hiệu thu được tách thành hai thành phần trực giao: $r(t) = r_{\\mathcal{S}}(t) + e(t)$, trong đó $r_{\\mathcal{S}}(t) = \\sum_{j=1}^d r_j b_j(t) \\in \\mathcal{S}$ và phần dư $e(t) = n(t) - \\sum_{j=1}^d n_j b_j(t) \\perp \\mathcal{S}$.</p>' +
            '<div class="callout theorem"><span class="callout-title">Định lý thống kê đầy đủ (Sufficient Statistic)</span>Trên kênh AWGN, $\\mathbf{r} = \\mathbf{s}_T + \\mathbf{n}$ và $e(t)$ độc lập thống kê; $e(t)$ chỉ phụ thuộc vào nhiễu và không chứa bất kỳ thông tin nào về $s_T$. Do đó, vector hữu hạn chiều $\\mathbf{r} \\in \\mathbb{R}^d$ là <strong>thống kê đầy đủ</strong> để ra quyết định tối ưu.</div>'
        },
        {
          id: '5.4',
          title: '5.4 Tiêu chuẩn MAP (Maximum A Posteriori)',
          summary: 'Tối đa hóa xác suất hậu nghiệm $\\Pr(\\mathbf{s}_i \\mid \\mathbf{r})$ để tối thiểu hóa xác suất lỗi trung bình.',
          contentHtml:
            '<p>Quy tắc MAP chọn ký hiệu $\\hat{\\mathbf{s}}$ sao cho xác suất đúng $\\Pr(\\mathbf{s}_i \\mid \\mathbf{r})$ lớn nhất:</p>' +
            '<p>$$\\hat{\\mathbf{s}}_{\\mathrm{MAP}} = \\arg\\max_{\\mathbf{s}_i \\in \\overline{\\mathcal{M}}} \\Pr(\\mathbf{s}_i \\mid \\mathbf{r}) = \\arg\\max_{\\mathbf{s}_i \\in \\overline{\\mathcal{M}}} \\frac{p(\\mathbf{r} \\mid \\mathbf{s}_i)\\Pr(\\mathbf{s}_i)}{p(\\mathbf{r})} = \\arg\\max_{\\mathbf{s}_i \\in \\overline{\\mathcal{M}}} \\Pr(\\mathbf{s}_i)\\,p(\\mathbf{r} \\mid \\mathbf{s}_i)$$</p>' +
            '<p><strong>Chứng minh tính tối ưu:</strong> Xác suất đúng trung bình là $\\Pr(\\text{correct}) = \\int_{\\mathbb{R}^d} \\Pr(\\hat{\\mathbf{s}}(\\mathbf{r}) \\mid \\mathbf{r})\\,p(\\mathbf{r})\\,d\\mathbf{r}$. Vì $p(\\mathbf{r})\\ge 0$, tích phân đạt cực đại khi tại mọi điểm $\\mathbf{r}$, ta chọn $\\hat{\\mathbf{s}}(\\mathbf{r})$ làm $\\Pr(\\mathbf{s}_i \\mid \\mathbf{r})$ lớn nhất.</p>'
        },
        {
          id: '5.5',
          title: '5.5 Tiêu chuẩn ML (Maximum Likelihood) & Liên hệ với MAP',
          summary: 'Khi các ký hiệu đồng xác suất $\\Pr(\\mathbf{s}_i) = 1/m$, tiêu chuẩn MAP trùng với ML.',
          contentHtml:
            '<p>Tiêu chuẩn <strong>ML (cực đại hóa tương đồng)</strong> bỏ qua xác suất tiên nghiệm $\\Pr(\\mathbf{s}_i)$ và chỉ tối đa hóa hàm hợp lý (likelihood):</p>' +
            '<p>$$\\hat{\\mathbf{s}}_{\\mathrm{ML}} = \\arg\\max_{\\mathbf{s}_i \\in \\overline{\\mathcal{M}}} p(\\mathbf{r} \\mid \\mathbf{s}_i)$$</p>' +
            '<div class="callout"><span class="callout-title">Khi nào ML tương đương MAP?</span>Khi nguồn tin nhị phân lý tưởng phát các bit $0,1$ độc lập với xác suất $1/2$, mọi ký hiệu trong $\\mathcal{M}$ đều đồng xác suất $\\Pr(\\mathbf{s}_i) = \\frac{1}{m}$. Khi đó ML trùng hoàn toàn với MAP và cũng đạt xác suất lỗi tối thiểu. Nếu các ký hiệu <em>không đồng xác suất</em>, MAP cho kết quả tốt hơn ML.</div>'
        },
        {
          id: '5.6',
          title: '5.6 ML cho kênh AWGN & Khoảng cách Euclid ngắn nhất',
          summary: 'Biến đổi hàm mật độ Gauss nhiều chiều thành quy tắc $\\arg\\min_i \\|\\mathbf{r} - \\mathbf{s}_i\\|^2$.',
          contentHtml:
            '<p>Vì $\\mathbf{n} \\sim \\mathcal{N}(\\mathbf{0}, \\frac{N_0}{2}\\mathbf{I}_d)$, hàm mật độ xác suất có điều kiện là:</p>' +
            '<p>$$p(\\mathbf{r} \\mid \\mathbf{s}_i) = \\frac{1}{(\\pi N_0)^{d/2}} \\exp\\!\\left(-\\frac{\\|\\mathbf{r} - \\mathbf{s}_i\\|^2}{N_0}\\right)$$</p>' +
            '<p>Lấy logarit hai vế (hàm $\\ln$ đồng biến) và bỏ các hằng số không phụ thuộc $i$, tiêu chuẩn ML trở thành quy tắc <strong>tìm điểm chòm sao gần nhất theo khoảng cách Euclid</strong>:</p>' +
            '<p>$$\\hat{\\mathbf{s}}_{\\mathrm{ML}} = \\arg\\min_{\\mathbf{s}_i \\in \\overline{\\mathcal{M}}} \\|\\mathbf{r} - \\mathbf{s}_i\\|^2 = \\arg\\min_{\\mathbf{s}_i \\in \\overline{\\mathcal{M}}} \\|\\mathbf{r} - \\mathbf{s}_i\\|$$</p>'
        },
        {
          id: '5.7',
          title: '5.7 Miền quyết định & Phân hoạch Voronoi',
          summary: 'Định nghĩa miền Voronoi $\\mathcal{V}(\\mathbf{s}_i)$ và minh họa tương tác.',
          visualizerId: 'signalspace',
          contentHtml:
            '<p><strong>Miền Voronoi</strong> của điểm tín hiệu $\\mathbf{s}_i$ là tập tất cả các điểm nhận được $\\mathbf{r} \\in \\mathbb{R}^d$ nằm gần $\\mathbf{s}_i$ hơn mọi điểm $\\mathbf{s}_j$ ($j \\neq i$) khác:</p>' +
            '<p>$$\\mathcal{V}(\\mathbf{s}_i) = \\left\\{ \\mathbf{r} \\in \\mathbb{R}^d \\;:\\; \\|\\mathbf{r} - \\mathbf{s}_i\\| < \\|\\mathbf{r} - \\mathbf{s}_j\\|,\\; \\forall j \\neq i \\right\\}$$</p>' +
            '<p>Ranh giới giữa hai miền $\\mathcal{V}(\\mathbf{s}_i)$ và $\\mathcal{V}(\\mathbf{s}_j)$ là siêu phẳng trung trực của đoạn nối $\\mathbf{s}_i\\mathbf{s}_j$. Nếu tín hiệu thu rơi đúng lên biên, có thể chọn ngẫu nhiên một trong hai ký hiệu giáp ranh (xác suất rơi đúng biên với phân bố liên tục bằng 0).</p>' +
            '<p><em>(Khám phá trực tiếp các vùng Voronoi của BPSK, QPSK, 8-PSK, 4-PAM, 2-FSK và đề CK 2024.1 ở công cụ tương tác bên dưới.)</em></p>'
        },
        {
          id: '5.8',
          title: '5.8 Quyết định MAP trong kênh AWGN với xác suất tiên nghiệm bất kỳ',
          summary: 'Biểu thức hàm quyết định MAP khi $\\Pr(\\mathbf{s}_i)$ không đều (thêm số hạng hiệu chỉnh $N_0\\ln\\Pr(\\mathbf{s}_i)$).',
          contentHtml:
            '<p>Khi xác suất tiên nghiệm $\\Pr(\\mathbf{s}_i)$ không bằng nhau, tối đa hóa $\\ln(\\Pr(\\mathbf{s}_i)p(\\mathbf{r}|\\mathbf{s}_i))$ tương đương với:</p>' +
            '<p>$$\\hat{\\mathbf{s}}_{\\mathrm{MAP}} = \\arg\\min_{\\mathbf{s}_i \\in \\overline{\\mathcal{M}}} \\left( \\|\\mathbf{r} - \\mathbf{s}_i\\|^2 - N_0 \\ln \\Pr(\\mathbf{s}_i) \\right)$$</p>' +
            '<p>Nghĩa là điểm nào có xác suất xuất hiện cao hơn thì ranh giới quyết định sẽ dịch chuyển lùi về phía điểm có xác suất thấp hơn để mở rộng vùng quyết định cho điểm phổ biến hơn.</p>'
        }
      ]
    },
    {
      id: 6,
      title: 'Chương 6. Kiến trúc bộ thu',
      description: 'Hiện thực hóa phép chiếu vector bằng bộ thu không gian tín hiệu (bộ tích phân), bộ lọc phối hợp Matched Filter, đồng bộ ký hiệu và bộ thu tương quan.',
      subsections: [
        {
          id: '6.1',
          title: '6.1 Bộ thu không gian tín hiệu (Bộ tích phân $d$ nhánh)',
          summary: 'Tính vector $\\mathbf{r} = (r_1,\\dots,r_d)^T$ bằng $d$ nhánh nhân và tích phân trên $[0, T]$.',
          contentHtml:
            '<p>Để hiện thực hóa phép chiếu $r_j = \\int_0^T r(t)b_j(t)\\,dt$ ($j=1,\\dots,d$), bộ thu không gian tín hiệu dùng $d$ nhánh song song: mỗi nhánh nhân tín hiệu thu $r(t)$ với hàm cơ sở $b_j(t)$ được tạo nội bộ rồi tích phân trên chu kỳ $[0, T]$ (mạch tích phân–xóa / <em>integrate-and-dump</em>).</p>' +
            '<p>Vector đầu ra $\\mathbf{r}$ sau đó đi qua khối quyết định ML (so sánh khoảng cách tới $m$ vector mẫu $\\mathbf{s}_i$) và bộ giải gán nhãn nhị phân.</p>'
        },
        {
          id: '6.2',
          title: '6.2 Bộ lọc phối hợp (Matched Filter — MF)',
          summary: 'Thay thế bộ nhân + tích phân bằng bộ lọc LTI nhân quả có đáp ứng xung $h_j(t) = b_j(T-t)$ lấy mẫu tại $t=T$.',
          contentHtml:
            '<p>Xét bộ lọc tuyến tính bất biến theo thời gian (LTI) có đáp ứng xung $h_j(t) = b_j(T-t)$. Khi đưa $r(t)$ qua bộ lọc này, đầu ra tại thời điểm $t$ là phép tích chập:</p>' +
            '<p>$$y_j(t) = (r * h_j)(t) = \\int_{-\\infty}^{\\infty} r(\\tau)h_j(t-\\tau)\\,d\\tau = \\int_{-\\infty}^{\\infty} r(\\tau)b_j(T - t + \\tau)\\,d\\tau$$</p>' +
            '<p>Khi lấy mẫu đúng tại thời điểm $t = T$, ta thu được chính xác tọa độ chiếu:</p>' +
            '<p>$$y_j(T) = \\int_{0}^{T} r(\\tau)b_j(\\tau)\\,d\\tau = \\langle r, b_j \\rangle = r_j$$</p>' +
            '<div class="callout theorem"><span class="callout-title">Tính chất tối ưu SNR của Bộ lọc phối hợp</span>Với tín hiệu $s(t)$ năng lượng $E_s$ trong nhiễu trắng cộng công suất phổ hai phía $N_0/2$, bộ lọc phối hợp $h(t) = k\\,s^*(T-t)$ tối đa hóa tỷ số tín hiệu trên nhiễu tại thời điểm lấy mẫu $t=T$: $$\\mathrm{SNR}_{\\max} = \\frac{2E_s}{N_0}$$ Nếu tín hiệu vào có phổ $S(\\omega)$, đáp ứng tần số của MF là $H(\\omega)=S^*(\\omega)e^{-j\\omega T}$, nên phổ đầu ra là $Y(\\omega)=|S(\\omega)|^2 e^{-j\\omega T}$ với biên độ $|Y(\\omega)|=|S(\\omega)|^2$.</div>'
        },
        {
          id: '6.3',
          title: '6.3 Mở rộng cho chuỗi truyền liên tiếp & Đồng bộ ký hiệu',
          summary: 'Hoạt động của bộ lọc phối hợp trên chu kỳ $[nT, (n+1)T]$ và vai trò lấy mẫu tại $t = (n+1)T$.',
          contentHtml:
            '<p>Khi phát một chuỗi liên tục $s(t) = \\sum_{n} s_{T[n]}(t - nT)$, do tính bất biến theo thời gian (LTI), ta không cần reset bộ lọc phối hợp như mạch tích phân! Chỉ cần một dãy $d$ bộ lọc cố định $h_j(t) = b_j(T-t)$ chạy liên tục và lấy mẫu đồng bộ tại các thời điểm $t = (n+1)T$:</p>' +
            '<p>$$y_j\\big((n+1)T\\big) = \\int_{nT}^{(n+1)T} r(\\tau)b_j(\\tau - nT)\\,d\\tau = r_j[n]$$</p>' +
            '<p>Tần số lấy mẫu ở đầu ra đúng bằng tốc độ ký hiệu $R = 1/T$. Việc ước lượng chính xác pha thời gian $t = (n+1)T$ gọi là <strong>đồng bộ ký hiệu (symbol synchronization)</strong>.</p>'
        },
        {
          id: '6.4',
          title: '6.4 Bộ thu tương quan (Correlator Receiver)',
          summary: 'Dùng $m$ nhánh tương quan trực tiếp với $m$ tín hiệu mẫu $s_1(t),\\dots,s_m(t)$ và cộng bù năng lượng $-\\frac{1}{2}E_{s_i}$.',
          contentHtml:
            '<p>Triển khai biểu thức khoảng cách Euclid trong quy tắc ML:</p>' +
            '<p>$$\\|\\mathbf{r}-\\mathbf{s}_i\\|^2 = \\|\\mathbf{r}\\|^2 - 2\\langle\\mathbf{r},\\mathbf{s}_i\\rangle + \\|\\mathbf{s}_i\\|^2$$</p>' +
            '<p>Vì $\\|\\mathbf{r}\\|^2$ không phụ thuộc vào chỉ số $i$ và theo bảo toàn năng lượng $\\langle\\mathbf{r},\\mathbf{s}_i\\rangle = \\int_0^T r(t)s_i(t)\\,dt$, $\\|\\mathbf{s}_i\\|^2 = E_{s_i}$, tiêu chuẩn ML tương đương với:</p>' +
            '<p>$$\\hat{s}_{\\mathrm{ML}} = \\arg\\max_{i=1,\\dots,m} \\left( \\int_0^T r(t)s_i(t)\\,dt - \\frac{1}{2}E_{s_i} \\right)$$</p>' +
            '<div class="callout warning"><span class="callout-title">So sánh số nhánh (hay thi trắc nghiệm!)</span>• <strong>Bộ thu không gian tín hiệu (Tích phân hoặc Bộ lọc phối hợp):</strong> dùng <strong>$d$ nhánh</strong> (bằng số chiều cơ sở trực chuẩn).<br>• <strong>Bộ thu tương quan:</strong> dùng <strong>$m$ nhánh</strong> (bằng số ký hiệu trong chùm $\\mathcal{M}$). Khi $d \\ll m$ (VD: 512-QAM có $d=2, m=512$), bộ thu bộ lọc phối hợp chỉ cần 2 bộ lọc, đơn giản hơn hẳn bộ thu tương quan cần 512 nhánh và mạch nhân đồng bộ phức tạp!</div>'
        }
      ]
    },
    {
      id: 7,
      title: 'Chương 7. Hiệu năng bộ thu',
      description: 'Xác suất lỗi ký hiệu (SER), xác suất lỗi bit (BER), hiệu suất sử dụng phổ, hàm bù sai số erfc(x), tính toán SER/BER qua vùng Voronoi và đường cong BER.',
      subsections: [
        {
          id: '7.1',
          title: '7.1 Các thước đo hiệu năng: SER, BER và Hiệu suất sử dụng phổ $\\eta$',
          summary: 'Định nghĩa SER, BER, mối liên hệ $\\mathrm{SNR} = \\frac{E_b}{N_0}\\eta$ và $\\eta = R_b/B$.',
          contentHtml:
            '<p>Ba chỉ tiêu cốt lõi đánh giá hệ thống truyền thông số:</p>' +
            '<ul>' +
            '<li><strong>SER</strong> ($\\Pr_s(e)$): Xác suất một ký hiệu truyền đi bị giải mã sai.</li>' +
            '<li><strong>BER</strong> ($\\Pr_b(e)$): Tỉ lệ bit lỗi trung bình trên tổng số bit truyền. Với hệ nhị phân ($m=2, k=1$), $\\mathrm{SER} = \\mathrm{BER}$.</li>' +
            '<li><strong>Hiệu suất sử dụng phổ</strong> $\\eta$: số bit truyền được trong 1 giây trên mỗi Hz băng thông:</li>' +
            '</ul>' +
            '<p>$$\\eta = \\frac{R_b}{B}\\;[\\mathrm{bps/Hz}], \\qquad \\mathrm{SNR} = \\frac{S}{N} = \\frac{E_b R_b}{N_0 B} = \\frac{E_b}{N_0}\\eta$$</p>'
        },
        {
          id: '7.2',
          title: '7.2 Tính SER & BER qua vùng Voronoi',
          summary: 'Công thức xác suất lỗi chính xác bằng tích phân miền Voronoi và quy đổi sang BER qua khoảng cách Hamming.',
          contentHtml:
            '<p><strong>1. Xác suất lỗi ký hiệu (SER):</strong> Khi các ký hiệu đồng xác suất $1/m$, lỗi xảy ra khi vector thu $\\boldsymbol{\\rho} = \\mathbf{s}_i + \\mathbf{n}$ rơi ra ngoài miền Voronoi $\\mathcal{V}(\\mathbf{s}_i)$:</p>' +
            '<p>$$\\mathrm{SER} = \\frac{1}{m}\\sum_{i=1}^m \\Pr\\!\\big(\\boldsymbol{\\rho}\\notin \\mathcal{V}(\\mathbf{s}_i) \\mid \\mathbf{s}_T=\\mathbf{s}_i\\big) = 1 - \\frac{1}{m}\\sum_{i=1}^m \\int_{\\mathcal{V}(\\mathbf{s}_i)} p(\\boldsymbol{\\rho}\\mid\\mathbf{s}_i)\\,d\\boldsymbol{\\rho}$$</p>' +
            '<p><strong>2. Xác suất lỗi bit (BER):</strong> Nếu $\\mathbf{s}_i$ nhầm sang $\\mathbf{s}_j$, số bit sai là khoảng cách Hamming $d_H(\\mathbf{v}_i, \\mathbf{v}_j)$ trên tổng số $k=\\log_2 m$ bit:</p>' +
            '<p>$$\\mathrm{BER} = \\frac{1}{m}\\sum_{i=1}^m \\sum_{j\\neq i} \\frac{d_H(\\mathbf{v}_j,\\mathbf{v}_i)}{k}\\,\\Pr\\!\\big(\\boldsymbol{\\rho}\\in \\mathcal{V}(\\mathbf{s}_j)\\mid \\mathbf{s}_T=\\mathbf{s}_i\\big)$$</p>' +
            '<p>Với mọi gán nhãn 1–1, vì $1 \\le d_H(\\mathbf{v}_j,\\mathbf{v}_i) \\le k$, ta luôn có bất đẳng thức: $\\frac{1}{k}\\mathrm{SER} \\le \\mathrm{BER} \\le \\mathrm{SER}$ (tức $1 \\le \\frac{\\mathrm{SER}}{\\mathrm{BER}} \\le k$).</p>'
        },
        {
          id: '7.3',
          title: '7.3 Hàm bù sai số $\\mathrm{erfc}(x)$ & Xác suất đuôi Gauss',
          summary: 'Định nghĩa hàm $\\mathrm{erfc}(x)$, liên hệ với hàm $Q(x)$ và cách áp dụng cho biến ngẫu nhiên Gauss bất kỳ.',
          contentHtml:
            '<p>Hàm bù sai số (complementary error function) được định nghĩa:</p>' +
            '<p>$$\\mathrm{erfc}(x) = \\frac{2}{\\sqrt{\\pi}}\\int_{x}^{\\infty} e^{-t^2}\\,dt = 2Q(\\sqrt{2}x)$$</p>' +
            '<p>Với biến ngẫu nhiên $X \\sim \\mathcal{N}(\\mu, \\sigma^2)$, xác suất vượt ngưỡng $a$ là:</p>' +
            '<p>$$\\Pr(X > a) = \\frac{1}{2}\\mathrm{erfc}\\!\\left(\\frac{a - \\mu}{\\sqrt{2}\\sigma}\\right)$$</p>' +
            '<div class="callout formula"><span class="callout-title">Trường hợp đặc biệt hay dùng nhất</span>Trong kênh AWGN chuẩn, thành phần nhiễu chiếu có $n_j \\sim \\mathcal{N}(0, N_0/2)$ (tức $\\sigma = \\sqrt{N_0/2}$), do đó với mọi $a \\ge 0$: $$\\Pr(n_j > a) = \\frac{1}{2}\\mathrm{erfc}\\!\\left(\\frac{a}{\\sqrt{N_0}}\\right)$$ Lưu ý: Nếu đề thi cho phương sai khác (VD: $n \\sim \\mathcal{N}(0, N_0)$ hay $\\mathcal{N}(0, 2N_0)$ như trong Ôn tập tự luận Bài 18, 19, 21), phải thay đúng $\\sigma$ vào công thức tổng quát $\\frac{1}{2}\\mathrm{erfc}\\!\\left(\\frac{a}{\\sqrt{2}\\sigma}\\right)$!</div>'
        },
        {
          id: '7.4',
          title: '7.4 Hiệu năng hệ nhị phân đối cực & Đường cong BER',
          summary: 'Phân tích SER = BER = $\\frac{1}{2}\\mathrm{erfc}(\\sqrt{E_b/N_0})$ và biểu đồ logarit BER theo $E_b/N_0$.',
          visualizerId: 'ber_curves',
          contentHtml:
            '<p>Với cặp tín hiệu nhị phân đối cực $s_1 = +\\sqrt{E_b},\\ s_2 = -\\sqrt{E_b}$ và ngưỡng quyết định tại $0$, xác suất lỗi xảy ra khi nhiễu vượt biên độ $\\sqrt{E_b}$:</p>' +
            '<p>$$\\Pr_b(e) = \\Pr_s(e) = \\Pr(n_1 > \\sqrt{E_b}) = \\frac{1}{2}\\mathrm{erfc}\\!\\left(\\sqrt{\\frac{E_b}{N_0}}\\right)$$</p>' +
            '<p>Đây là giới hạn hiệu năng năng lượng tốt nhất của truyền thông nhị phân không mã hóa kênh trên AWGN (đạt $\\mathrm{BER}=10^{-5}$ tại $E_b/N_0 \\approx 9.6\\;\\mathrm{dB}$, $\\mathrm{BER}=10^{-3}$ tại $\\approx 6.8\\;\\mathrm{dB}$).</p>'
        }
      ]
    },
    {
      id: 8,
      title: 'Chương 8. Mật độ phổ công suất của tín hiệu',
      description: 'So sánh đối cực vs trực giao (lợi ích 3 dB), xác suất lỗi tiệm cận và gán nhãn Gray, mật độ phổ công suất PSD, Định lý 8.1, hệ LTI và điều chế thông dải.',
      subsections: [
        {
          id: '8.1',
          title: '8.1 So sánh tín hiệu đối cực và tín hiệu trực giao',
          summary: 'Chứng minh tín hiệu đối cực tiết kiệm 50% năng lượng (lợi $3\\;\\mathrm{dB}$) so với tín hiệu trực giao ở cùng BER.',
          contentHtml:
            '<ul>' +
            '<li><strong>Nhị phân đối cực</strong> ($s_1 = +\\sqrt{E_b},\\ s_2 = -\\sqrt{E_b}$): khoảng cách $d_{\\mathrm{anti}} = 2\\sqrt{E_b} \\implies \\mathrm{BER} = \\frac{1}{2}\\mathrm{erfc}\\!\\left(\\sqrt{\\frac{E_b}{N_0}}\\right)$.</li>' +
            '<li><strong>Nhị phân trực giao</strong> ($\\mathbf{s}_1 = (\\sqrt{E_b}, 0),\\ \\mathbf{s}_2 = (0, \\sqrt{E_b})$): khoảng cách $d_{\\mathrm{orth}} = \\sqrt{2E_b} \\implies \\mathrm{BER} = \\frac{1}{2}\\mathrm{erfc}\\!\\left(\\sqrt{\\frac{E_b}{2N_0}}\\right)$.</li>' +
            '</ul>' +
            '<p>Để đạt cùng một giá trị BER, hệ trực giao cần năng lượng mỗi bit $E_b$ <strong>gấp đôi</strong> hệ đối cực, tương ứng độ lợi công suất $10\\log_{10}(2) \\approx 3\\;\\mathrm{dB}$ nghiêng về phía tín hiệu đối cực.</p>'
        },
        {
          id: '8.2',
          title: '8.2 Xác suất lỗi tiệm cận ($E_b/N_0 \\to \\infty$) & Công thức cặp điểm',
          summary: 'Xác suất nhầm cặp $\\frac{1}{2}\\mathrm{erfc}\\left(\\frac{d}{2\\sqrt{N_0}}\\right)$ và xấp xỉ láng giềng gần nhất theo $d_{\\min}, A_{\\min}, w_{\\min}$.',
          contentHtml:
            '<p>Xét hai điểm tín hiệu $\\mathbf{s}_i, \\mathbf{s}_j$ cách nhau một khoảng Euclid $d_{ij} = \\|\\mathbf{s}_j - \\mathbf{s}_i\\|$. Nếu chỉ xét quyết định nhị phân giữa hai điểm này trong nhiễu $n \\sim \\mathcal{N}(0, N_0/2)$, xác suất nhầm cặp là $\\Pr(\\mathbf{s}_i \\to \\mathbf{s}_j) = \\frac{1}{2}\\mathrm{erfc}\\!\\left(\\frac{d_{ij}}{2\\sqrt{N_0}}\\right)$.</p>' +
            '<p>Khi tỷ số $E_b/N_0$ lớn, hàm $\\mathrm{erfc}$ suy giảm theo hàm mũ nên các cặp có khoảng cách tối thiểu $d_{\\min} = \\min_{i\\neq j}\\|\\mathbf{s}_i - \\mathbf{s}_j\\|$ chiếm ưu thế tuyệt đối:</p>' +
            '<p>$$\\mathrm{SER} \\approx A_{\\min}\\cdot\\frac{1}{2}\\mathrm{erfc}\\!\\left(\\frac{d_{\\min}}{2\\sqrt{N_0}}\\right), \\qquad \\mathrm{BER} \\approx \\frac{w_{\\min}}{k}\\cdot\\frac{1}{2}\\mathrm{erfc}\\!\\left(\\frac{d_{\\min}}{2\\sqrt{N_0}}\\right)$$</p>' +
            '<p>Trong đó $A_{\\min}$ là số láng giềng cách $d_{\\min}$ trung bình của một ký hiệu, và $w_{\\min} = \\frac{1}{m}\\sum_{i=1}^m \\sum_{j: d_{ij}=d_{\\min}} d_H(\\mathbf{v}_i, \\mathbf{v}_j)$ là tổng trọng số Hamming sai bit trung bình tới các láng giềng gần nhất.</p>'
        },
        {
          id: '8.3',
          title: '8.3 Gán nhãn Gray (Gray Coding)',
          summary: 'Gán nhãn sao cho các cặp láng giềng gần nhất chỉ khác nhau 1 bit ($d_H=1$), suy ra $w_{\\min} = A_{\\min}$.',
          contentHtml:
            '<p><strong>Định nghĩa 8.1 (Gán nhãn Gray):</strong> Phép gán nhãn nhị phân sao cho mọi cặp điểm láng giềng có khoảng cách Euclid ngắn nhất $d_{\\min}$ đều có khoảng cách Hamming $d_H(\\mathbf{v}_i, \\mathbf{v}_j) = 1$.</p>' +
            '<p>Khi gán nhãn Gray thành công, $w_{\\min} = A_{\\min}$, do đó tối thiểu hóa được hệ số lỗi bit khi $E_b/N_0 \\to \\infty$: $$\\mathrm{BER} \\approx \\frac{\\mathrm{SER}}{\\log_2 m}$$ Nếu hoán đổi sai nhãn khiến 2 điểm kề nhau khác $2$ bit ($d_H=2$), $\\mathrm{SER}$ không đổi nhưng $\\mathrm{BER}$ tăng lên!</p>'
        },
        {
          id: '8.4',
          title: '8.4 Mật độ phổ công suất (PSD) & Định lý 8.1',
          summary: 'Tính PSD từ hàm tự tương quan $G_s(f)=\\mathcal{F}\\{R_s(\\tau)\\}$ và công thức Định lý 8.1 cho chuỗi xung tuyến tính.',
          contentHtml:
            '<p>Tín hiệu phát $s(t) = \\sum_{n=-\\infty}^{\\infty} a[n]p(t-nT)$ tồn tại vô hạn nên là <strong>tín hiệu công suất</strong>. Mật độ phổ công suất (PSD) $G_s(f)$ là biến đổi Fourier của hàm tự tương quan $R_s(\\tau)$ (Định lý Wiener–Khinchin), và công suất trung bình bằng $P_s = \\int_{-\\infty}^{\\infty} G_s(f)\\,df$.</p>' +
            '<div class="callout theorem"><span class="callout-title">Định lý 8.1 (PSD của tín hiệu PAM tuyến tính)</span>Với $a[n]$ là quá trình dừng có tự tương quan $M_a(i) = \\mathbb{E}[a[n]a[n+i]]$ và xung cơ sở $p(t) \\leftrightarrow P(f)$: $$G_s(f) = S_a(f)\\frac{|P(f)|^2}{T}, \\qquad S_a(f) = \\sum_{i=-\\infty}^{\\infty} M_a(i)e^{-j2\\pi f i T}$$</div>' +
            '<p><strong>Hai hệ quả cực kỳ quan trọng khi $a[n]$ độc lập thống kê:</strong></p>' +
            '<ul>' +
            '<li>Nếu $\\mu_a = \\mathbb{E}[a[n]] = 0$ (xung đối xứng): $M_a(0)=\\sigma_a^2$ và $M_a(i)=0\\ (i\\neq 0) \\implies G_s(f) = \\frac{\\sigma_a^2}{T}|P(f)|^2$ (phổ hoàn toàn liên tục).</li>' +
            '<li>Nếu $\\mu_a \\neq 0$ (xung đơn cực không đối xứng): xuất hiện thêm thành phần vạch phổ (xung Dirac):</li>' +
            '</ul>' +
            '<p>$$G_s(f) = \\frac{\\sigma_a^2}{T}|P(f)|^2 + \\frac{\\mu_a^2}{T^2}\\sum_{k=-\\infty}^{\\infty}\\left|P\\!\\left(\\frac{k}{T}\\right)\\right|^2 \\delta\\!\\left(f - \\frac{k}{T}\\right)$$</p>'
        },
        {
          id: '8.5',
          title: '8.5 PSD qua hệ thống LTI, Điều chế thông dải & Tín hiệu Sinc',
          summary: 'Quan hệ $G_r(f)=|H(f)|^2 G_s(f)$, dịch phổ thông dải $\\pm f_0$ và cặp Fourier $\\mathrm{sinc} \\leftrightarrow \\mathrm{rect}$.',
          contentHtml:
            '<ul>' +
            '<li><strong>Qua bộ lọc/kênh LTI $H(f)$:</strong> $G_r(f) = |H(f)|^2 G_s(f)$.</li>' +
            '<li><strong>Điều chế thông dải (Passband):</strong> Nếu xung $p_{\\mathrm{pb}}(t) = p(t)\\cos(2\\pi f_0 t)$ với $f_0$ lớn hơn băng thông của $p(t)$, phổ $P_{\\mathrm{pb}}(f) = \\frac{1}{2}[P(f-f_0)+P(f+f_0)]$ nên:</li>' +
            '</ul>' +
            '<p>$$G_{\\mathrm{pb}}(f) = \\frac{1}{4}\\big[G_s(f - f_0) + G_s(f + f_0)\\big]$$</p>' +
            '<p>Do đó băng thông thông dải $B_{\\mathrm{pb}}$ <strong>gấp đôi</strong> băng thông băng tần cơ sở ($2B_{\\mathrm{bb}}$).</p>' +
            '<ul>' +
            '<li><strong>Cặp biến đổi chuẩn:</strong> $p(t) = \\mathrm{sinc}(t/T) = \\frac{\\sin(\\pi t/T)}{\\pi t/T} \\xleftrightarrow{\\mathcal{F}} P(f) = T\\,\\mathrm{rect}(fT)$ (bằng $T$ trên $[-\\frac{1}{2T}, \\frac{1}{2T}]$, bằng $0$ ngoài khoảng đó).</li>' +
            '</ul>'
        }
      ]
    }
  ]);
})();
