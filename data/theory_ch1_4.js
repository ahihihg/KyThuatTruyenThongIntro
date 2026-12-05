/* =========================================================
   Detailed Lecture Theory: Chapters 1 - 4 (IT4593)
   ========================================================= */
(function () {
  window.KTTT_DATA.registerChapters([
    {
      id: 1,
      title: 'Chương 1. Giới thiệu kỹ thuật truyền thông',
      description: 'Khái niệm truyền thông & viễn thông, số hóa tín hiệu, sơ đồ khối hệ thống truyền thông số, băng thông & định lý dung lượng kênh Shannon, tiến hóa 1G–6G, WiFi, Bluetooth và truyền thông vệ tinh.',
      subsections: [
        {
          id: '1.1',
          title: '1.1–1.2 Khái niệm Truyền thông & Viễn thông',
          summary: 'Phân biệt truyền thông (giao tiếp con người/hệ thống) và viễn thông (truyền tin qua khoảng cách xa bằng phương tiện kỹ thuật).',
          contentHtml:
            '<p><strong>Truyền thông (Communication)</strong> là quá trình truyền đạt và trao đổi thông tin giữa nguồn phát và nơi nhận. <strong>Viễn thông (Telecommunication)</strong> là quá trình truyền tải và trao đổi thông tin giữa hai hay nhiều điểm cách xa nhau thông qua các phương tiện kỹ thuật (cáp đồng, cáp quang, sóng vô tuyến, mạng Internet...).</p>' +
            '<p>Trong mô hình phân tầng mạng TCP/IP, các kỹ thuật truyền thông vật lý (mã hóa kênh, điều chế, truyền xung, giải điều chế, đồng bộ và xử lý nhiễu) nằm chủ yếu ở <strong>Tầng Vật lý (Physical Layer)</strong>.</p>'
        },
        {
          id: '1.3',
          title: '1.3 Tín hiệu tương tự, Tín hiệu số & Quá trình Số hóa (Digitization)',
          summary: '3 bước số hóa: Lấy mẫu (Sampling) → Lượng tử hóa (Quantization) → Mã hóa (Encoding), định lý Nyquist và ưu nhược điểm truyền thông số.',
          visualizerId: 'sampling',
          contentHtml:
            '<p>Để chuyển một tín hiệu tương tự (analog — liên tục cả thời gian lẫn biên độ) sang tín hiệu số (digital — rời rạc cả thời gian lẫn biên độ), hệ thống thực hiện <strong>3 bước số hóa</strong>:</p>' +
            '<ol>' +
            '<li><strong>Lấy mẫu (Sampling):</strong> Rời rạc hóa theo trục thời gian với tần số $f_s = 1/T_s$. Theo <em>Định lý lấy mẫu Nyquist–Shannon</em>, để khôi phục nguyên vẹn tín hiệu có tần số lớn nhất $f_{\\max}$ không bị <strong>chồng phổ (aliasing)</strong>, bắt buộc phải thỏa $f_s \\ge 2f_{\\max}$.</li>' +
            '<li><strong>Lượng tử hóa (Quantization):</strong> Rời rạc hóa biên độ thành $L = 2^n$ mức hữu hạn trên khoảng động $B = x_{\\max} - x_{\\min}$. Bước lượng tử $\\Delta = B/2^n$; sai số lượng tử tối đa là $\\Delta/2 = \\frac{B}{2^{n+1}}$ và công suất nhiễu lượng tử đều là $\\sigma_q^2 = \\Delta^2/12$.</li>' +
            '<li><strong>Mã hóa (Encoding):</strong> Chuyển mỗi mức lượng tử thành từ mã nhị phân $n$ bit, tạo tốc độ bit $R_b = n f_s$.</li>' +
            '</ol>' +
            '<div class="callout"><span class="callout-title">Ưu &amp; Nhược điểm của truyền thông số so với tương tự</span>' +
            '<strong>Ưu điểm:</strong> Kháng tạp âm vượt trội (tái tạo lại dạng xung tại bộ lặp mà không tích lũy nhiễu, ít mẫn cảm với môi trường), thuận lợi áp dụng các kỹ thuật DSP hiện đại (nén, mã sửa lỗi, mật mã, ghép kênh) và dễ xử lý trên máy tính.<br>' +
            '<strong>Nhược điểm:</strong> Yêu cầu <strong>băng thông lớn hơn</strong> và hệ thống/thuật toán đồng bộ <strong>phức tạp hơn</strong>.</div>'
        },
        {
          id: '1.4',
          title: '1.4 Sơ đồ khối hệ thống truyền thông kỹ thuật số',
          summary: 'Chức năng từng khối từ Bộ chuyển đổi đầu vào → Mã hóa nguồn → Mã hóa kênh → Điều chế → Kênh truyền → Giải điều chế → Giải mã kênh → Giải mã nguồn.',
          contentHtml:
            '<p>Một hệ thống truyền thông hoàn chỉnh gồm: <strong>Bộ chuyển đổi đầu vào</strong> (Input Transducer: chuyển tín hiệu vật lý thành tín hiệu điện) → <strong>Bộ phát</strong> → <strong>Kênh truyền</strong> → <strong>Bộ thu</strong> → <strong>Bộ chuyển đổi đầu ra</strong>.</p>' +
            '<ul>' +
            '<li><strong>Mã hóa nguồn (Source Coding):</strong> Loại bỏ thông tin dư thừa để nén dữ liệu, giảm số bit cần truyền (VD: MP3, JPEG, H.264).</li>' +
            '<li><strong>Mã hóa kênh (Channel Coding):</strong> Thêm các bit dư thừa có cấu trúc (VD: mã Hamming (7,4), LDPC, Turbo) để phát hiện và sửa lỗi do nhiễu kênh.</li>' +
            '<li><strong>Điều chế (Modulation):</strong> Ánh xạ chuỗi bit thành dạng sóng vật lý phù hợp kênh truyền — cho phép dùng ăng-ten kích thước khả thi ($\\propto \\lambda/4$), truyền đi xa và tách biệt nhiều người dùng (ghép kênh tần số).</li>' +
            '<li><strong>Kênh truyền (Channel):</strong> Kênh có dây (cáp đồng trục, cáp xoắn đôi, cáp quang) hoặc không dây (fading diện rộng do suy hao đường truyền/che chắn; fading diện hẹp do đa đường).</li>' +
            '<li><strong>Giải điều chế &amp; Giải mã kênh/nguồn:</strong> Khôi phục ký hiệu, sửa lỗi bit và giải nén dữ liệu gốc.</li>' +
            '</ul>'
        },
        {
          id: '1.5',
          title: '1.5 Băng thông & Định lý Dung lượng kênh Shannon–Hartley',
          summary: 'Công thức $R = B\\log_2(1+\\mathrm{SNR})$, chuyển đổi dB, nhiễu nhiệt $N_0=kT$ và giới hạn Shannon $-1.59\\;\\mathrm{dB}$.',
          contentHtml:
            '<p><strong>Dung lượng kênh (Channel Capacity)</strong> $C$ (hay $R$) là tốc độ truyền tin tối đa mà kênh AWGN băng thông $B$ [Hz] có thể đạt được với xác suất lỗi nhỏ tùy ý:</p>' +
            '<p>$$C = B\\log_2(1 + \\mathrm{SNR}) = B\\log_2\\!\\left(1 + \\frac{S}{N_0 B}\\right)\\;[\\mathrm{bps}]$$</p>' +
            '<ul>' +
            '<li><strong>Quy đổi dB:</strong> $\\mathrm{SNR}_{\\mathrm{dB}} = 10\\log_{10}(\\mathrm{SNR}) \\iff \\mathrm{SNR} = 10^{\\mathrm{SNR}_{\\mathrm{dB}}/10}$.</li>' +
            '<li><strong>Nhiễu nhiệt:</strong> Bộ thu hoạt động ở nhiệt độ tuyệt đối $T$ [K] sinh nhiễu có mật độ phổ công suất $N_0 = kT$ ($k = 1.38\\times 10^{-23}\\;\\mathrm{J/K}$) và công suất $N = N_0 B = kTB$. Vì vậy nhiệt độ bộ thu càng <strong>thấp</strong> thì tạp âm nhiệt càng nhỏ.</li>' +
            '<li><strong>Giới hạn khi $B \\to \\infty$:</strong> Với công suất phát $S$ hữu hạn, sử dụng xấp xỉ $\\log_2(1+x) \\approx x\\log_2 e$ khi $x = \\frac{S}{BN_0} \\to 0$ (lưu ý: giáo trình Bài tập 1.8 ghi nhầm là "$x$ đủ lớn", đúng phải là "$x$ đủ nhỏ"), ta được:</li>' +
            '</ul>' +
            '<p>$$\\lim_{B\\to\\infty} C = \\frac{S}{N_0}\\log_2 e \\approx 1.44\\frac{S}{N_0} \\implies \\frac{E_b}{N_0} \\ge \\ln 2 \\approx -1.59\\;\\mathrm{dB}$$</p>'
        },
        {
          id: '1.6',
          title: '1.6–1.9 Công nghệ thực tế: 1G–6G, WiFi, Bluetooth & Vệ tinh',
          summary: 'So sánh các thế hệ mạng di động, chuẩn IEEE 802.11, FHSS của Bluetooth và quỹ đạo vệ tinh LEO/MEO/GEO.',
          contentHtml:
            '<div class="table-wrap"><table class="data-table"><thead><tr><th>Hệ thống / Chuẩn</th><th>Đặc điểm cốt lõi cần nhớ khi thi</th></tr></thead><tbody>' +
            '<tr><td><strong>Di động 1G → 5G/6G</strong></td><td><strong>1G</strong>: thoại tương tự (~2.4 kbps); <strong>2G (GSM)</strong>: thế hệ đầu tiên dùng tín hiệu số; <strong>3G</strong>: đa phương tiện/dữ liệu di động; <strong>4G (LTE)</strong>: 100 Mbps–1 Gbps, toàn IP; <strong>5G</strong>: tốc độ tới 10 Gbps, độ trễ 1 ms (eMBB, URLLC, mMTC); <strong>6G</strong>: định hướng THz &amp; AI.</td></tr>' +
            '<tr><td><strong>WiFi (IEEE 802.11)</strong></td><td>Các chuẩn phổ biến: 802.11a/g (54 Mbps), 802.11b (11 Mbps), 802.11n (WiFi 4), 802.11ac (WiFi 5), 802.11ax (WiFi 6, OFDMA), 802.11be (WiFi 7).</td></tr>' +
            '<tr><td><strong>Bluetooth</strong></td><td>Băng tần ISM 2.4 GHz, sử dụng kỹ thuật trải phổ nhảy tần <strong>FHSS</strong> (79 kênh × 1 MHz) chống nhiễu giao thoa.</td></tr>' +
            '<tr><td><strong>Vệ tinh</strong></td><td><strong>LEO</strong> (200–2.000 km, độ trễ &lt; 50 ms, thấp nhất); <strong>MEO</strong> (2.000–35.786 km, VD GPS); <strong>GEO</strong> (~35.786 km, đứng yên tương đối so với Trái Đất, độ trễ ~250 ms — cao nhất).</td></tr>' +
            '</tbody></table></div>'
        }
      ]
    },
    {
      id: 2,
      title: 'Chương 2. Tín hiệu',
      description: '5 tiêu chí phân loại tín hiệu (liên tục/rời rạc, tương tự/số, tuần hoàn/không tuần hoàn, năng lượng/công suất, tất định/ngẫu nhiên), định lý Nyquist–Shannon, quá trình dừng & ergodic, và các phép biến đổi tín hiệu.',
      subsections: [
        {
          id: '2.1',
          title: '2.1–2.4 Tín hiệu liên tục vs rời rạc, Tương tự vs Số & Chuỗi Dirac',
          summary: 'Phân biệt chính xác 4 khái niệm thời gian (liên tục/rời rạc) và biên độ (tương tự/số), cùng mô hình lấy mẫu bằng chuỗi xung Dirac.',
          contentHtml:
            '<div class="table-wrap"><table class="data-table"><thead><tr><th></th><th>Biên độ liên tục</th><th>Biên độ rời rạc (hữu hạn mức)</th></tr></thead><tbody>' +
            '<tr><td><strong>Thời gian liên tục</strong></td><td>Tín hiệu tương tự liên tục (Analog)</td><td>Tín hiệu đã lượng tử hóa nhưng chưa lấy mẫu đều (dạng bậc thang bất kỳ)</td></tr>' +
            '<tr><td><strong>Thời gian rời rạc</strong></td><td><strong>Tín hiệu rời rạc</strong> (Discrete-time — sau lấy mẫu)</td><td><strong>Tín hiệu số</strong> (Digital — sau lấy mẫu + lượng tử hóa)</td></tr>' +
            '</tbody></table></div>' +
            '<p>Quá trình lấy mẫu lý tưởng với chu kỳ $T$ được biểu diễn bằng phép nhân với chuỗi xung Dirac $\\delta_T(t) = \\sum_{n=-\\infty}^{\\infty} \\delta(t - nT)$:</p>' +
            '<p>$$g_s(t) = g(t)\\sum_{n=-\\infty}^{\\infty}\\delta(t - nT) \\xleftrightarrow{\\mathcal{F}} G_s(f) = \\frac{1}{T}\\sum_{k=-\\infty}^{\\infty} G\\!\\left(f - \\frac{k}{T}\\right)$$</p>' +
            '<p>Phổ tín hiệu lấy mẫu lặp lại tuần hoàn theo chu kỳ $f_s = 1/T$. Nếu $f_s < 2f_{\\max}$, các bản sao chồng lên nhau gây aliasing không thể khôi phục nguyên vẹn bằng bộ lọc thông thấp.</p>'
        },
        {
          id: '2.5',
          title: '2.5 Tín hiệu Tuần hoàn vs Không tuần hoàn',
          summary: 'Điều kiện tuần hoàn liên tục $g(t+T_0)=g(t)$ và rời rạc $\\frac{\\omega_0}{2\\pi}\\in\\mathbb{Q}$, tìm tần số Nyquist cho tổng nhiều hình sin.',
          contentHtml:
            '<ul>' +
            '<li><strong>Miền liên tục:</strong> Tín hiệu $g(t)$ tuần hoàn nếu tồn tại chu kỳ $T_0 > 0$ sao cho $g(t + T_0) = g(t),\\;\\forall t\\in\\mathbb{R}$. Tổng của các hàm tuần hoàn chỉ tuần hoàn nếu tỉ số các chu kỳ là số hữu tỉ.</li>' +
            '<li><strong>Miền rời rạc:</strong> Dãy $x[n] = \\cos(\\omega_0 n)$ chỉ tuần hoàn khi tồn tại $N \\in \\mathbb{Z}^+$ sao cho $\\omega_0 N = 2\\pi k \\iff \\frac{\\omega_0}{2\\pi} \\in \\mathbb{Q}$ (VD: $\\cos(2n)$ <em>không</em> tuần hoàn vì $\\frac{2}{2\\pi} = \\frac{1}{\\pi} \\notin \\mathbb{Q}$).</li>' +
            '<li><strong>Mẹo hạ bậc tìm $f_{\\max}$:</strong> Nếu gặp $\\cos^2(2\\pi f_0 t) = \\frac{1+\\cos(4\\pi f_0 t)}{2}$, thành phần tần số là $2f_0$ chứ không phải $f_0$!</li>' +
            '</ul>'
        },
        {
          id: '2.6',
          title: '2.6 Tín hiệu Năng lượng vs Tín hiệu Công suất',
          summary: 'Tính năng lượng $E_g$ và công suất trung bình $P_g$; nhận diện tín hiệu không thuộc cả hai loại; định lý Parseval.',
          contentHtml:
            '<p>$$E_g = \\int_{-\\infty}^{\\infty} |g(t)|^2\\,dt, \\qquad P_g = \\lim_{T\\to\\infty}\\frac{1}{T}\\int_{-T/2}^{T/2} |g(t)|^2\\,dt$$</p>' +
            '<ul>' +
            '<li><strong>Tín hiệu năng lượng:</strong> $0 < E_g < \\infty$ và $P_g = 0$ (thường là các xung hữu hạn thời gian như $P_T(t)$, hoặc tắt dần nhanh như $Ae^{-at}u(t)$ có $E = A^2/(2a)$).</li>' +
            '<li><strong>Tín hiệu công suất:</strong> $0 < P_g < \\infty$ và $E_g = \\infty$ (các tín hiệu tuần hoàn như $A\\cos(2\\pi f_0 t+\\theta)$ có $P = A^2/2$, $Ae^{j(2\\pi f_0 t+\\theta)}$ có $P = A^2$, hằng số khác $0$, hoặc nhiễu trắng dừng).</li>' +
            '<li><strong>Không thuộc cả hai loại:</strong> Một số tín hiệu như $g(t) = t$ hoặc $e^t u(t)$ có cả $E_g = \\infty$ và $P_g = \\infty$ (và $g(t)\\equiv 0$ có $E_g=P_g=0$), do đó không phải tín hiệu nào cũng là tín hiệu năng lượng hoặc công suất!</li>' +
            '<li><strong>Định lý Parseval:</strong> $E_g = \\int_{-\\infty}^{\\infty} |g(t)|^2\\,dt = \\int_{-\\infty}^{\\infty} |G(f)|^2\\,df$.</li>' +
            '</ul>'
        },
        {
          id: '2.7',
          title: '2.7 Tín hiệu Tất định vs Ngẫu nhiên (Kỳ vọng, Phương sai, Tự tương quan)',
          summary: 'Phân biệt tín hiệu tất định và quá trình ngẫu nhiên, phép biến đổi biến ngẫu nhiên Gauss $Y=aX+c$ và tổng các biến Gauss.',
          contentHtml:
            '<p>Tín hiệu tất định biết trước giá trị chính xác ở mọi $t$; tín hiệu ngẫu nhiên (VD nhiễu nhiệt, chuỗi dữ liệu) chỉ mô tả qua các đặc trưng thống kê:</p>' +
            '<ul>' +
            '<li><strong>Kỳ vọng &amp; Phương sai:</strong> $\\mu_X = \\mathbb{E}[X]$, $\\sigma_X^2 = \\mathrm{Var}(X) = \\mathbb{E}[X^2] - \\mu_X^2$. Nếu $Z = aX + c$ thì $\\mathbb{E}[Z] = a\\mu_X + c$ và $\\mathrm{Var}(Z) = a^2\\sigma_X^2$. Với số phức $Z = U + jV$ ($U, V$ độc lập): $\\mathrm{Var}(Z) = \\mathrm{Var}(U) + \\mathrm{Var}(V)$.</li>' +
            '<li><strong>Tổ hợp biến ngẫu nhiên Gauss:</strong> Tổng tuyến tính $aX_1 + bX_2$ của hai biến Gauss độc lập vẫn là Gauss; nhưng <strong>tích $X = X_1 X_2$ KHÔNG còn là phân phối Gauss</strong> (với kỳ vọng 0 độc lập thì phương sai là $\\sigma_1^2\\sigma_2^2$).</li>' +
            '<li><strong>Hàm tự tương quan:</strong> $R_X(t_1, t_2) = \\mathbb{E}[X(t_1)X^*(t_2)]$. Quá trình dừng rộng (WSS) có kỳ vọng hằng số và $R_X(t, t+\\tau) = R_X(\\tau)$.</li>' +
            '</ul>'
        },
        {
          id: '2.8',
          title: '2.8 Các phép biến đổi tín hiệu & Tích chập',
          summary: 'Dịch thời gian, co giãn, đảo trục $y(t)=x(at+b)$ và ảnh hưởng lên năng lượng, công suất, tích chập.',
          contentHtml:
            '<p>Khi biến đổi từ $x(t)$ sang $y(t) = x(at + b)$ ($a\\neq 0$), quy tắc an toàn nhất khi làm bài tập đồ thị là <strong>kiểm tra 2 điểm mút</strong>: giải $at + b = t_{\\text{đầu}}$ và $at + b = t_{\\text{cuối}}$ để tìm khoảng mới trên trục $t$.</p>' +
            '<ul>' +
            '<li><strong>Ảnh hưởng lên năng lượng &amp; công suất:</strong> $E_{x(at+b)} = \\frac{1}{|a|}E_x$ (dịch thời gian không đổi $E$, co giãn chia cho $|a|$), trong khi $P_{x(at+b)} = P_x$.</li>' +
            '<li><strong>Tích chập (Convolution):</strong> $(x * h)(t) = \\int_{-\\infty}^{\\infty} x(\\tau)h(t-\\tau)\\,d\\tau \\xleftrightarrow{\\mathcal{F}} X(f)H(f)$. Với hai xung chữ nhật cùng độ rộng $W$ và biên độ $A$, tích chập cho tam giác cân đỉnh cực đại $A^2 W$.</li>' +
            '</ul>'
        }
      ]
    },
    {
      id: 3,
      title: 'Chương 3. Các hệ thống truyền thông kỹ thuật số',
      description: 'Đặc trưng kênh truyền và bộ tiêu chí đánh giá hệ thống, nguồn nhị phân ngẫu nhiên lý tưởng, chùm tín hiệu và tốc độ ký hiệu, không gian Hamming, gán nhãn nhị phân và các dạng sóng PAM, ASK, PSK, FSK.',
      subsections: [
        {
          id: '3.1',
          title: '3.1–3.2 Kênh truyền & 6 Đại lượng đặc trưng của hệ thống',
          summary: 'Các chỉ tiêu $R_b$, $B$, $\\mathrm{SNR}$, $\\mathrm{BER}$, độ phức tạp, độ trễ và sự đánh đổi giữa chúng.',
          contentHtml:
            '<p>Một hệ thống truyền thông kỹ thuật số tốt đòi hỏi tốc độ truyền cao, độ tin cậy cao và công suất/băng thông hợp lý. Sáu đại lượng đặc trưng gồm:</p>' +
            '<ol>' +
            '<li><strong>Tốc độ bit ($R_b$ [bps]):</strong> Số bit truyền trong 1 giây, thời gian 1 bit $T_b = 1/R_b$.</li>' +
            '<li><strong>Băng thông ($B$ [Hz]):</strong> Độ rộng phổ tần số mà phần lớn năng lượng tập trung ở đó.</li>' +
            '<li><strong>Công suất tín hiệu ($S$) &amp; Tỉ số $\\mathrm{SNR}$:</strong> Quyết định cự ly truyền và chất lượng thu.</li>' +
            '<li><strong>Tỉ lệ lỗi bit ($\\mathrm{BER}$):</strong> Thước đo độ tin cậy của hệ thống.</li>' +
            '<li><strong>Độ phức tạp phần cứng/xử lý</strong> và <strong>Độ trễ</strong> truyền dẫn.</li>' +
            '</ol>'
        },
        {
          id: '3.3',
          title: '3.3–3.5 Chuỗi nhị phân lý tưởng & Chùm tín hiệu (Signal Constellation)',
          summary: 'Nguồn bit i.i.d. $p(0)=p(1)=1/2$, bản số chòm sao $m=2^k$, liên hệ $T=kT_b$, $R_s=R_b/k$.',
          contentHtml:
            '<p><strong>Chuỗi dữ liệu nhị phân ngẫu nhiên lý tưởng</strong> $\\underline{u}_T = (u_T[0], u_T[1], \\dots)$ gồm các bit $u_T[i] \\in \\{0, 1\\}$ độc lập thống kê với $\\Pr(u_T[i]=0)=\\Pr(u_T[i]=1)=1/2$ (suy ra $\\mathbb{E}[u_T[i]] = 1/2$ và $\\mathbb{E}[u_T[i]^2] = 1/2$).</p>' +
            '<p>Thay vì gửi từng bit một, ta nhóm $k$ bit thành một ký hiệu để chọn 1 trong $m$ dạng sóng năng lượng hữu hạn thuộc <strong>chùm tín hiệu</strong> $\\mathcal{M} = \\{s_1(t),\\dots,s_m(t)\\}$ tồn tại trong chu kỳ ký hiệu $T$:</p>' +
            '<p>$$m = |\\mathcal{M}| = 2^k \\iff k = \\log_2 m\\;[\\mathrm{bit/ký\\ hiệu}], \\qquad T = k T_b, \\qquad R_s = \\frac{1}{T} = \\frac{R_b}{k}$$</p>'
        },
        {
          id: '3.6',
          title: '3.6–3.7 Không gian Hamming $\\mathbb{H}_k$ & Gán nhãn nhị phân',
          summary: 'Khoảng cách Hamming $d_H(\\mathbf{u},\\mathbf{v})$, ánh xạ 1–1 không lỗi $e:\\mathbb{H}_k \\leftrightarrow \\mathcal{M}$ và dạng sóng phát.',
          contentHtml:
            '<p><strong>Không gian Hamming</strong> $\\mathbb{H}_k = \\{0, 1\\}^k$ chứa $2^k$ từ mã nhị phân độ dài $k$. <strong>Khoảng cách Hamming</strong> $d_H(\\mathbf{u}, \\mathbf{v})$ là số vị trí bit khác nhau giữa hai vector $\\mathbf{u}$ và $\\mathbf{v}$ — đây là một mê-tric chuẩn (không âm, đối xứng, bất đẳng thức tam giác). Số cặp $\\{\\mathbf{u},\\mathbf{v}\\}$ trong $\\mathbb{H}_k$ có $d_H(\\mathbf{u},\\mathbf{v})=1$ bằng $k 2^{k-1}$.</p>' +
            '<p><strong>Gán nhãn nhị phân (Binary Labelling):</strong> Là phép song ánh 1–1 $e : \\mathbb{H}_k \\leftrightarrow \\mathcal{M}$ (quá trình này hoàn toàn tất định và <em>không gây lỗi</em>). Khi phát chuỗi $\\underline{u}_T$, tín hiệu liên tục truyền đi là:</p>' +
            '<p>$$s(t) = \\sum_{n=0}^{\\infty} s_{T[n]}(t - nT), \\qquad s_{T[n]}(t) = e(\\mathbf{u}_T[n]) \\in \\mathcal{M}$$</p>'
        },
        {
          id: '3.8',
          title: '3.8–3.9 Các dạng sóng điều chế kinh điển (NRZ, RZ, PAM, ASK, PSK, FSK)',
          summary: 'Phân biệt điều chế băng cơ sở (NRZ/RZ/PAM) và thông dải (ASK/PSK/FSK), nhận diện công thức từng phương pháp.',
          contentHtml:
            '<ul>' +
            '<li><strong>Băng tần cơ sở ($f_0 = 0$):</strong> Bipolar NRZ ($\\pm VP_T(t)$), Unipolar NRZ ($VP_T(t), 0$), Bipolar/Unipolar RZ (xung rộng $T/2$), và tổng quát <strong>$m$-PAM</strong> ($a_i P_T(t)$ với $m$ mức biên độ).</li>' +
            '<li><strong>Thông dải ($f_0 \\neq 0$):</strong>' +
            '  <ul>' +
            '  <li><strong>$m$-ASK:</strong> $A_i P_T(t)\\cos(2\\pi f_0 t)$ — thay đổi $m$ mức biên độ của sóng mang cosine (rất nhạy nhiễu biên độ).</li>' +
            '  <li><strong>$m$-PSK:</strong> $A P_T(t)\\cos(2\\pi f_0 t + \\phi_i)$ với $\\phi_i = \\phi_0 + \\frac{2\\pi i}{m}$ — thay đổi $m$ mức góc pha của sóng mang cosine, biên độ không đổi.</li>' +
            '  <li><strong>$m$-FSK:</strong> $A P_T(t)\\cos(2\\pi f_i t)$ — thay đổi $m$ tần số khác nhau (điều chế phi tuyến).</li>' +
            '  </ul>' +
            '</li>' +
            '</ul>'
        }
      ]
    },
    {
      id: 4,
      title: 'Chương 4. Không gian tín hiệu',
      description: 'Quá trình ngẫu nhiên ergodic, mô hình kênh AWGN, khái niệm cơ sở trực chuẩn, thuật toán trực chuẩn hóa Gram–Schmidt, rời rạc hóa tín hiệu, định lý bảo toàn năng lượng, và năng lượng $E_s, E_b$.',
      subsections: [
        {
          id: '4.1',
          title: '4.1–4.2 Quá trình Ergodic & Mô hình kênh AWGN',
          summary: 'Tính chất dừng & ergodic ($\\overline{X}_n = \\overline{X}$), kênh AWGN ($H(f)=1$, $G_n(f)=N_0/2$) và định lý giới hạn trung tâm.',
          contentHtml:
            '<p><strong>Quá trình Ergodic:</strong> Một quá trình ngẫu nhiên dừng là ergodic nếu trung bình theo thời gian của bất kỳ một hiện thực đủ dài nào cũng bằng trung bình thống kê tập hợp ($\\overline{X}_n = \\overline{X}$), giúp nghiên cứu đặc trưng thống kê từ dữ liệu đo theo thời gian.</p>' +
            '<p><strong>Kênh AWGN (Additive White Gaussian Noise):</strong> Có ba tính chất cốt lõi:</p>' +
            '<ul>' +
            '<li><strong>Tuyến tính lý tưởng &amp; Cộng:</strong> $H(f) = 1$, tín hiệu thu $r(t) = s(t) + n(t)$.</li>' +
            '<li><strong>Trắng (White):</strong> Mật độ phổ công suất không đổi trên mọi tần số: $G_n(f) = \\frac{N_0}{2}$ (hai phía), với $N_0 = kT$ [W/Hz]. Trong băng thông $B = f_2 - f_1$, công suất nhiễu là $N = N_0 B$.</li>' +
            '<li><strong>Gaussian &amp; Ergodic:</strong> Xuất phát từ Định lý giới hạn trung tâm (tổng rất nhiều electron nhiệt độc lập), biên độ nhiễu tuân theo phân phối chuẩn $\\mathcal{N}(0, \\sigma^2)$ và có tính dừng, ergodic.</li>' +
            '</ul>'
        },
        {
          id: '4.3',
          title: '4.3–4.4 Cơ sở trực chuẩn & Thuật toán Gram–Schmidt',
          summary: 'Định nghĩa cơ sở trực chuẩn $\\mathcal{B}$, thuật toán Gram–Schmidt biến đổi tập $m$ tín hiệu bất kỳ thành $d\\le m$ hàm cơ sở trực chuẩn.',
          contentHtml:
            '<p>Hệ hàm $\\mathcal{B} = \\{b_1(t),\\dots,b_d(t)\\}$ là <strong>cơ sở trực chuẩn</strong> của không gian tín hiệu $\\mathcal{S} = \\mathrm{span}(\\mathcal{M})$ nếu thỏa đồng thời:</p>' +
            '<p>$$\\langle b_j, b_i \\rangle = \\int_{-\\infty}^{\\infty} b_j(t)b_i(t)\\,dt = \\begin{cases} 1, & j=i\\;(\\text{năng lượng đơn vị}) \\\\ 0, & j\\neq i\\;(\\text{trực giao}) \\end{cases}$$</p>' +
            '<div class="callout formula"><span class="callout-title">Quy trình Thuật toán Gram–Schmidt (hay thi tự luận!)</span>' +
            'Cho $\\mathcal{M} = \\{s_1(t),\\dots,s_m(t)\\}$ trên $[0, T]$:' +
            '<ol>' +
            '<li><strong>Bước 1 ($i=1$):</strong> Tính $E_{s_1} = \\int_0^T s_1^2(t)\\,dt \\implies b_1(t) = \\frac{s_1(t)}{\\sqrt{E_{s_1}}}$.</li>' +
            '<li><strong>Bước $i$ ($i=2,\\dots,m$):</strong> Chiếu $s_i(t)$ lên các hàm cơ sở đã tìm được: $s_{ij} = \\int_0^T s_i(t)b_j(t)\\,dt$.</li>' +
            '<li><strong>Phần dư trực giao:</strong> $g_i(t) = s_i(t) - \\sum_{j=1}^{d_{\\text{hiện\\ tại}}} s_{ij}b_j(t)$.</li>' +
            '<li>Nếu $g_i(t) \\not\\equiv 0$: chuẩn hóa thành hàm cơ sở mới $b_{\\text{mới}}(t) = \\frac{g_i(t)}{\\sqrt{\\int_0^T g_i^2(t)\\,dt}}$. Nếu $g_i(t)\\equiv 0$: bỏ qua (vì $s_i$ phụ thuộc tuyến tính).</li>' +
            '</ol></div>' +
            '<p><em>Lưu ý quan trọng:</em> Số chiều $d \\le m$ ($d=m$ khi và chỉ khi tập ban đầu độc lập tuyến tính). Cơ sở trực chuẩn <strong>không duy nhất</strong> — thay đổi thứ tự các vector đầu vào trong Gram–Schmidt sẽ tạo ra một cơ sở trực chuẩn khác (xoay hệ trục trong cùng không gian $\\mathcal{S}$).</p>'
        },
        {
          id: '4.5',
          title: '4.5–4.9 Rời rạc hóa, Định lý bảo toàn năng lượng & Năng lượng $E_s, E_b$',
          summary: 'Ánh xạ tín hiệu $a(t) \\leftrightarrow \\mathbf{a} \\in \\mathbb{R}^d$, Định lý 4.1 bảo toàn tích vô hướng & khoảng cách Euclid, và cách tính $E_s, E_b$.',
          contentHtml:
            '<p>Mỗi tín hiệu $s_i(t) \\in \\mathcal{S}$ được biểu diễn duy nhất bởi vector tọa độ $\\mathbf{s}_i = (s_{i1},\\dots,s_{id})^T \\in \\mathbb{R}^d$ với $s_{ij} = \\int_0^T s_i(t)b_j(t)\\,dt$ và $s_i(t) = \\sum_{j=1}^d s_{ij}b_j(t)$.</p>' +
            '<div class="callout theorem"><span class="callout-title">Định lý 4.1 (Bảo toàn tích vô hướng, Năng lượng &amp; Khoảng cách)</span>Nhờ tính trực chuẩn của $\\mathcal{B}$, mọi phép đo hình học trong không gian hàm đều bảo toàn sang không gian Euclid $\\mathbb{R}^d$: $$\\int_0^T a(t)c(t)\\,dt = \\langle \\mathbf{a}, \\mathbf{c}\\rangle, \\qquad E_{s_i} = \\int_0^T s_i^2(t)\\,dt = \\|\\mathbf{s}_i\\|^2, \\qquad \\int_0^T (s_i(t)-s_k(t))^2\\,dt = \\|\\mathbf{s}_i - \\mathbf{s}_k\\|^2$$</div>' +
            '<p>Khi các ký hiệu đồng xác suất $1/m$, <strong>năng lượng trung bình mỗi ký hiệu ($E_s$)</strong> và <strong>năng lượng trung bình mỗi bit ($E_b$)</strong> là:</p>' +
            '<p>$$E_s = \\frac{1}{m}\\sum_{i=1}^m E_{s_i} = \\frac{1}{m}\\sum_{i=1}^m \\|\\mathbf{s}_i\\|^2, \\qquad E_b = \\frac{E_s}{\\log_2 m}$$</p>' +
            '<p><em>Mẹo tích phân nhanh cho sóng mang:</em> Nếu $2f_0 T \\in \\mathbb{Z}^+$ (hoặc $f_0 \\gg 1/T$), thì $\\int_0^T \\cos^2(2\\pi f_0 t)\\,dt = \\int_0^T \\sin^2(2\\pi f_0 t)\\,dt = \\frac{T}{2}$ và $\\int_0^T \\cos(2\\pi f_0 t)\\sin(2\\pi f_0 t)\\,dt = 0$.</p>'
        }
      ]
    }
  ]);
})();
