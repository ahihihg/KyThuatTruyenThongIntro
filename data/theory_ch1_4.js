/* =========================================================
   Detailed Lecture Theory: Chapters 1 - 4 (IT4593)
   Textbook-grade derivations, worked examples & exam recipes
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
          summary: 'Phân biệt truyền thông (giao tiếp con người/hệ thống) và viễn thông (truyền tin qua khoảng cách xa bằng phương tiện kỹ thuật), vai trò tầng Vật lý trong mô hình TCP/IP.',
          contentHtml:
            '<p><strong>Bản chất thông tin &amp; nhu cầu truyền tin:</strong> Trong mọi hệ thống kỹ thuật hay xã hội, thông tin luôn được sinh ra tại một <em>nguồn (source)</em> và cần được chuyển tới một <em>đích (destination)</em> với độ tin cậy cao, tốc độ đủ nhanh và chi phí hợp lý.</p>' +
            '<ul>' +
            '<li><strong>Truyền thông (Communication):</strong> Là quá trình truyền đạt và trao đổi thông tin giữa nguồn phát và nơi nhận nói chung (bao gồm cả giao tiếp trực tiếp giữa người với người qua lời nói, chữ viết, cử chỉ lẫn giao tiếp giữa các thiết bị).</li>' +
            '<li><strong>Viễn thông (Telecommunication):</strong> Xuất phát từ tiền tố Hy Lạp <em>tele-</em> (xa), chỉ quá trình truyền tải và trao đổi thông tin giữa hai hay nhiều điểm <strong>cách xa nhau</strong> thông qua các <strong>phương tiện kỹ thuật</strong> (tín hiệu điện, quang, sóng vô tuyến truyền trên cáp đồng, cáp quang, không gian tự do, mạng Internet...).</li>' +
            '</ul>' +
            '<div class="table-wrap"><table class="data-table"><thead><tr><th>Tiêu chí so sánh</th><th>Truyền thông (Communication)</th><th>Viễn thông (Telecommunication)</th></tr></thead><tbody>' +
            '<tr><td><strong>Phạm vi khoảng cách</strong></td><td>Bất kỳ (gần hoặc xa)</td><td>Bắt buộc qua khoảng cách xa</td></tr>' +
            '<tr><td><strong>Phương tiện truyền tải</strong></td><td>Tự nhiên (âm thanh, ánh sáng trực tiếp) hoặc kỹ thuật</td><td>Bắt buộc dùng thiết bị/môi trường kỹ thuật (cáp, sóng EM, quang)</td></tr>' +
            '<tr><td><strong>Mối quan hệ bao hàm</strong></td><td>Khái niệm rộng hơn</td><td>Là tập con chuyên biệt của truyền thông</td></tr>' +
            '</tbody></table></div>' +
            '<h3>Vị trí của môn Kỹ thuật truyền thông trong mô hình TCP/IP &amp; OSI</h3>' +
            '<p>Khi gửi một tệp tin qua Internet, dữ liệu đi qua 4 tầng TCP/IP (hoặc 7 tầng OSI): Tầng Ứng dụng → Tầng Giao vận (TCP/UDP) → Tầng Mạng (IP) → Tầng Liên kết dữ liệu (MAC/Frame) → <strong>Tầng Vật lý (Physical Layer)</strong>. Toàn bộ nội dung cốt lõi của IT4593 — từ rời rạc hóa tín hiệu, gán nhãn bit, điều chế (PAM/ASK/PSK/FSK), mô hình nhiễu AWGN, lọc phối hợp, tối thiểu hóa BER/SER cho đến triệt tiêu ISI — đều giải quyết bài toán cốt lõi ở <strong>Tầng Vật lý</strong>: <em>làm sao biến dãy bit 0/1 trừu tượng thành dạng sóng vật lý đi qua kênh nhiễu và khôi phục lại ở phía thu với xác suất lỗi nhỏ nhất.</em></p>' +
            '<div class="method-box"><div class="box-title">🧭 Mẹo làm bài trắc nghiệm Chương 1.1–1.2</div>' +
            '<ul>' +
            '<li>Gặp câu hỏi phân biệt khái niệm: chỉ cần nhớ <strong>Viễn thông = Truyền thông + khoảng cách xa + phương tiện kỹ thuật</strong>.</li>' +
            '<li>Các kỹ thuật xử lý bit trên đường truyền (điều chế, giải điều chế, lọc nhiễu, đồng bộ ký hiệu, chọn dạng xung) luôn thuộc <strong>Tầng Vật lý (Layer 1)</strong>, không thuộc tầng Mạng hay Giao vận.</li>' +
            '</ul></div>'
        },
        {
          id: '1.3',
          title: '1.3 Tín hiệu tương tự, Tín hiệu số & Quá trình Số hóa (Digitization)',
          summary: '3 bước số hóa: Lấy mẫu (Sampling) → Lượng tử hóa (Quantization) → Mã hóa (Encoding), chứng minh nhiễu lượng tử $\\Delta^2/12$, công thức SQNR và ưu nhược điểm truyền thông số.',
          visualizerId: 'sampling',
          contentHtml:
            '<p>Trong tự nhiên, tiếng nói, nhiệt độ, hình ảnh là <strong>tín hiệu tương tự (analog)</strong> — liên tục cả theo trục thời gian lẫn trục biên độ. Để máy tính xử lý và tận dụng khả năng tái tạo chống nhiễu của truyền thông số, ta cần biến đổi chúng thành <strong>tín hiệu số (digital)</strong> — rời rạc cả thời gian lẫn biên độ — thông qua <strong>3 bước nối tiếp</strong>:</p>' +
            '<ol>' +
            '<li><strong>Lấy mẫu (Sampling):</strong> Chuyển thời gian liên tục thành thời gian rời rạc bằng cách đo giá trị tín hiệu ở các mốc đều đặn $t_n = nT_s$ với tần số lấy mẫu $f_s = 1/T_s$. Theo <em>Định lý lấy mẫu Nyquist–Shannon</em>, để khôi phục nguyên vẹn tín hiệu băng giới hạn có tần số lớn nhất $f_{\\max}$ mà không bị <strong>chồng phổ (aliasing)</strong>, bắt buộc phải thỏa $f_s \\ge 2f_{\\max}$.</li>' +
            '<li><strong>Lượng tử hóa (Quantization):</strong> Chia toàn bộ khoảng động biên độ $B = x_{\\max} - x_{\\min}$ thành $L = 2^n$ mức hữu hạn cách đều nhau. Mỗi mẫu nằm trong một khoảng sẽ được làm tròn về mức đại diện gần nhất. Bước lượng tử là: $$\\Delta = \\frac{B}{L} = \\frac{x_{\\max} - x_{\\min}}{2^n}$$</li>' +
            '<li><strong>Mã hóa (Encoding):</strong> Gán cho mỗi mức trong $L = 2^n$ mức một từ mã nhị phân duy nhất dài $n = \\log_2 L$ bit. Khi đó tốc độ bit sinh ra sau số hóa là: $$R_b = n \\cdot f_s\\;[\\mathrm{bps}]$$</li>' +
            '</ol>' +
            '<div class="derivation-box"><div class="box-title">📐 Chứng minh phương sai nhiễu lượng tử đều $\\sigma_q^2 = \\Delta^2 / 12$ và SQNR</div>' +
            '<p>Khi làm tròn biên độ về tâm của khoảng lượng tử rộng $\\Delta$, sai số lượng tử $e = x - Q(x)$ nằm trong khoảng $[-\\Delta/2,\\, +\\Delta/2]$. Khi bước lượng tử đủ nhỏ và tín hiệu biến thiên phong phú, $e$ được mô hình hóa là biến ngẫu nhiên phân phối đều $e \\sim \\mathcal{U}(-\\Delta/2,\\, \\Delta/2)$ với mật độ xác suất $p(e) = 1/\\Delta$:</p>' +
            '<ol>' +
            '<li><strong>Sai số tuyệt đối lớn nhất:</strong> $|e|_{\\max} = \\frac{\\Delta}{2} = \\frac{B}{2^{n+1}}$.</li>' +
            '<li><strong>Kỳ vọng sai số:</strong> $\\mathbb{E}[e] = \\int_{-\\Delta/2}^{\\Delta/2} e\\cdot\\frac{1}{\\Delta}\\,de = 0$.</li>' +
            '<li><strong>Công suất (phương sai) nhiễu lượng tử:</strong> $$\\sigma_q^2 = \\mathbb{E}[e^2] = \\int_{-\\Delta/2}^{\\Delta/2} \\frac{e^2}{\\Delta}\\,de = \\frac{1}{\\Delta}\\left[\\frac{e^3}{3}\\right]_{-\\Delta/2}^{\\Delta/2} = \\frac{1}{\\Delta}\\cdot\\frac{2(\\Delta^3/8)}{3} = \\frac{\\Delta^2}{12}$$</li>' +
            '<li><strong>Tỷ số tín hiệu trên nhiễu lượng tử (SQNR) cho sóng sin biên độ đỉnh $A$ ($B = 2A$):</strong> Công suất tín hiệu là $P_s = A^2/2$, bước lượng tử $\\Delta = 2A/2^n$, do đó: $$\\mathrm{SQNR} = \\frac{P_s}{\\sigma_q^2} = \\frac{A^2/2}{(2A/2^n)^2 / 12} = \\frac{3}{2}\\cdot 2^{2n}$$ Lấy $10\\log_{10}$ hai vế: $$\\mathrm{SQNR}_{\\mathrm{dB}} = 10\\log_{10}(1.5) + 20n\\log_{10}(2) \\approx 6.02n + 1.76\\;[\\mathrm{dB}]$$</li>' +
            '</ol>' +
            '<p><em>Ý nghĩa vật lý:</em> Cứ <strong>thêm 1 bit lượng tử</strong> ($n \\to n+1$), sai số tối đa giảm đi một nửa và chất lượng $\\mathrm{SQNR}$ tăng xấp xỉ <strong>$6\\;\\mathrm{dB}$</strong> (công suất nhiễu giảm 4 lần)!</p></div>' +
            '<div class="worked-example"><div class="box-title">💡 Ví dụ mẫu: Số hóa tín hiệu thoại chuẩn PCM (G.711)</div>' +
            '<p>Tín hiệu thoại có phổ hữu ích nằm trong $[0,\\, 4\\;\\mathrm{kHz}]$, biên độ trong $[-5\\;\\mathrm{V},\\, +5\\;\\mathrm{V}]$, lượng tử hóa đều $n = 8$ bit/mẫu. Tính $f_s$, $\\Delta$, $|e|_{\\max}$, $\\sigma_q^2$, $R_b$ và SQNR.</p>' +
            '<ol>' +
            '<li>Tần số lấy mẫu tối thiểu: $f_s = 2 f_{\\max} = 2 \\times 4\\;\\mathrm{kHz} = 8\\;\\mathrm{kHz}$ ($T_s = 125\\;\\mu\\mathrm{s}$).</li>' +
            '<li>Số mức lượng tử: $L = 2^8 = 256$ mức; khoảng động $B = 5 - (-5) = 10\\;\\mathrm{V}$.</li>' +
            '<li>Bước lượng tử: $\\Delta = \\frac{10}{256} \\approx 0.03906\\;\\mathrm{V} = 39.06\\;\\mathrm{mV}$.</li>' +
            '<li>Sai số tối đa: $|e|_{\\max} = \\frac{\\Delta}{2} \\approx 19.53\\;\\mathrm{mV}$.</li>' +
            '<li>Công suất nhiễu lượng tử: $\\sigma_q^2 = \\frac{\\Delta^2}{12} = \\frac{(0.03906)^2}{12} \\approx 1.27 \\times 10^{-4}\\;\\mathrm{V}^2$.</li>' +
            '<li>Tốc độ bit: $R_b = n f_s = 8 \\times 8000 = 64\\;\\mathrm{kbps}$ (chính là chuẩn kênh thoại DS0!).</li>' +
            '<li>SQNR (nếu thoại đạt biên độ đỉnh sin): $\\approx 6.02\\times 8 + 1.76 = 49.92\\;\\mathrm{dB}$.</li>' +
            '</ol></div>' +
            '<div class="callout"><span class="callout-title">Ưu &amp; Nhược điểm của truyền thông số so với tương tự</span>' +
            '<strong>Tại sao truyền thông số kháng nhiễu vượt trội?</strong> Ở hệ thống tương tự, mỗi bộ khuếch đại (repeater) khuếch đại <em>cả tín hiệu lẫn nhiễu</em> nên SNR suy giảm dần theo khoảng cách. Ở hệ thống số, mỗi bộ tái tạo (regenerative repeater) chỉ cần phân biệt 0 hay 1 rồi <strong>tạo lại xung mới sạch sẽ</strong>, do đó nhiễu không bị tích lũy qua các chặng! Ngoài ra, dữ liệu số dễ nén, mã hóa sửa lỗi, mật mã hóa, ghép kênh và xử lý bằng phần mềm (DSP).<br>' +
            '<strong>Nhược điểm bắt buộc phải đánh đổi:</strong> Yêu cầu <strong>băng thông lớn hơn</strong> (vì 1 tín hiệu thoại $4\\;\\mathrm{kHz}$ biến thành luồng $64\\;\\mathrm{kbps}$ cần ít nhất $32\\;\\mathrm{kHz}$ băng cơ sở!) và mạch <strong>đồng bộ thời gian/tần số phức tạp hơn</strong>.</div>'
        },
        {
          id: '1.4',
          title: '1.4 Sơ đồ khối hệ thống truyền thông kỹ thuật số',
          summary: 'Vai trò, cơ chế và lý do tồn tại của từng khối từ Nguồn → Mã hóa nguồn → Mã hóa kênh → Điều chế → Kênh → Giải điều chế → Giải mã kênh → Giải mã nguồn.',
          contentHtml:
            '<p>Mỗi khối trong sơ đồ truyền thông số giải quyết một bài toán vật lý hoặc lý thuyết thông tin hoàn toàn riêng biệt:</p>' +
            '<p><code>Nguồn tin → Bộ chuyển đổi vào → Mã hóa nguồn → Mã hóa kênh → Điều chế → [Kênh truyền + Nhiễu] → Giải điều chế → Giải mã kênh → Giải mã nguồn → Bộ chuyển đổi ra → Đích</code></p>' +
            '<div class="table-wrap"><table class="data-table"><thead><tr><th>Khối chức năng</th><th>Nhiệm vụ cốt lõi</th><th>Nguyên lý &amp; Ví dụ thực tế</th></tr></thead><tbody>' +
            '<tr><td><strong>Bộ chuyển đổi đầu vào (Input Transducer)</strong></td><td>Chuyển đại lượng vật lý (âm thanh, ánh sáng, nhiệt độ) thành tín hiệu điện.</td><td>Micro, cảm biến CMOS camera, cảm biến nhiệt.</td></tr>' +
            '<tr><td><strong>Mã hóa nguồn (Source Coding)</strong></td><td>Loại bỏ độ dư thừa của nguồn tin để <strong>nén dữ liệu</strong>, giảm số bit cần truyền $R_b$.</td><td>Mã Huffman, ZIP, MP3 (âm thanh), JPEG (ảnh), H.264/H.265 (video).</td></tr>' +
            '<tr><td><strong>Mã hóa kênh (Channel Coding)</strong></td><td><strong>Thêm bit dư thừa có cấu trúc</strong> để phát hiện và sửa lỗi do nhiễu kênh gây ra.</td><td>Parity, CRC, Hamming (7,4), mã xoắn (Convolutional), Turbo, LDPC, Polar (5G).</td></tr>' +
            '<tr><td><strong>Điều chế (Modulation)</strong></td><td>Ánh xạ chuỗi bit thành <strong>dạng sóng vật lý</strong> có phổ tần phù hợp kênh truyền.</td><td>BPSK, QPSK, 16-QAM, OFDM; chuyển tín hiệu băng cơ sở lên tần số sóng mang $f_c$.</td></tr>' +
            '<tr><td><strong>Kênh truyền (Channel)</strong></td><td>Môi trường vật lý mang tín hiệu; gây suy hao, méo dạng và cộng tạp âm.</td><td>Hữu tuyến (cáp xoắn đôi, đồng trục, cáp quang) hoặc vô tuyến (AWGN + Fading).</td></tr>' +
            '<tr><td><strong>Giải điều chế (Demodulation)</strong></td><td>Chiếu/lọc tín hiệu thu nhiễm nhiễu, ra quyết định khôi phục chuỗi bit.</td><td>Matched Filter / Correlator + Quyết định ML/MAP (<strong>nơi sinh lỗi bit!</strong>).</td></tr>' +
            '<tr><td><strong>Giải mã kênh &amp; Giải mã nguồn</strong></td><td>Phát hiện/sửa lỗi bit (nếu có) rồi giải nén về dữ liệu gốc ban đầu.</td><td>Thuật toán Viterbi, giải mã hội chứng (syndrome), giải nén MP3/JPEG.</td></tr>' +
            '</tbody></table></div>' +
            '<div class="derivation-box"><div class="box-title">📐 Tại sao bắt buộc phải Điều chế? Chứng minh kích thước ăng-ten $\\ell \\approx \\lambda / 4$</div>' +
            '<p>Để một ăng-ten bức xạ sóng điện từ hiệu quả, chiều dài vật lý của nó phải cùng bậc với bước sóng $\\lambda = c / f$ (thường dùng ăng-ten đơn cực $\\ell = \\lambda/4$ hoặc lưỡng cực $\\ell = \\lambda/2$, với $c = 3\\times 10^8\\;\\mathrm{m/s}$).</p>' +
            '<ul>' +
            '<li><strong>Nếu truyền trực tiếp tiếng nói ($f = 3\\;\\mathrm{kHz}$):</strong> $\\lambda = \\frac{3\\times 10^8}{3\\times 10^3} = 100\\;\\mathrm{km} \\implies \\ell = \\lambda/4 = \\mathbf{25\\;\\mathrm{km}}$! Hoàn toàn bất khả thi!</li>' +
            '<li><strong>Nếu điều chế lên sóng mang $f_c = 1\\;\\mathrm{GHz}$ (di động):</strong> $\\lambda = \\frac{3\\times 10^8}{10^9} = 0.3\\;\\mathrm{m} = 30\\;\\mathrm{cm} \\implies \\ell = \\lambda/4 = \\mathbf{7.5\\;\\mathrm{cm}}$ — vừa gọn trong điện thoại!</li>' +
            '</ul>' +
            '<p>Ngoài kích thước ăng-ten, điều chế còn mang lại 2 lợi ích sống còn: (1) <strong>Ghép kênh phân chia theo tần số (FDM/FDMA)</strong> giúp nhiều trạm phát đồng thời không đè phổ lên nhau, và (2) <strong>Đưa tín hiệu vào dải tần ít suy hao</strong> phù hợp môi trường truyền (VD cửa sổ quang 1550 nm trong sợi quang).</p></div>' +
            '<div class="callout warning"><span class="callout-title">Phân biệt 2 loại Fading trên kênh vô tuyến (hay hỏi trắc nghiệm)</span>' +
            '• <strong>Fading diện rộng (Large-scale fading):</strong> công suất trung bình thay đổi chậm theo khoảng cách lớn (hàng chục đến hàng trăm mét) do <em>suy hao đường truyền (path loss)</em> và <em>che chắn bởi tòa nhà/đồi núi (shadowing)</em>.<br>' +
            '• <strong>Fading diện hẹp (Small-scale fading):</strong> biên độ và pha dao động rất nhanh trong phạm vi vài bước sóng do hiện tượng <em>truyền đa đường (multipath)</em> gây giao thoa tăng cường/triệt tiêu và hiệu ứng Doppler.</div>' +
            '<div class="method-box"><div class="box-title">🧭 Mẹo phân biệt nhanh Mã hóa nguồn vs Mã hóa kênh</div>' +
            'Học sinh rất hay nhầm hai khối này! Nhớ quy tắc đối lập: <strong>Mã hóa nguồn = GIẢM bit dư thừa (nén)</strong> để tiết kiệm băng thông; <strong>Mã hóa kênh = THÊM bit dư thừa (có quy luật)</strong> để tăng khả năng chống lỗi. Luôn thực hiện <em>Mã hóa nguồn trước → Mã hóa kênh sau</em> ở máy phát (và ngược lại ở máy thu).</div>'
        },
        {
          id: '1.5',
          title: '1.5 Băng thông & Định lý Dung lượng kênh Shannon–Hartley',
          summary: 'Công thức $C = B\\log_2(1+\\mathrm{SNR})$, quy đổi dB, nhiễu nhiệt $N_0=kT$, chứng minh giới hạn Shannon $-1.59\\;\\mathrm{dB}$ bằng khai triển Taylor và quy tắc tính nhanh.',
          contentHtml:
            '<p><strong>Dung lượng kênh (Channel Capacity) $C$</strong> là tốc độ truyền tin tối đa trên kênh AWGN có băng thông $B$ [Hz] và công suất tín hiệu thu $S$ [W] sao cho tồn tại phương án mã hóa đạt xác suất lỗi nhỏ tùy ý (nếu truyền $R_b > C$ thì <em>không thể</em> đảm bảo lỗi nhỏ tùy ý):</p>' +
            '<div class="callout formula"><span class="callout-title">Định lý Shannon–Hartley</span>$$C = B\\log_2(1 + \\mathrm{SNR}) = B\\log_2\\!\\left(1 + \\frac{S}{N}\\right) = B\\log_2\\!\\left(1 + \\frac{S}{N_0 B}\\right)\\;[\\mathrm{bps}]$$</div>' +
            '<p>Trong đó <strong>mật độ phổ công suất nhiễu nhiệt</strong> là $N_0 = kT$ [W/Hz] với hằng số Boltzmann $k = 1.38 \\times 10^{-23}\\;\\mathrm{J/K}$ và nhiệt độ tuyệt đối của bộ thu $T$ [K] ($T(\\mathrm{K}) = T(^\\circ\\mathrm{C}) + 273.15$). Công suất nhiễu trong băng thông $B$ là $N = N_0 B = kTB$ [W]. Vì vậy, muốn giảm tạp âm nhiệt để nâng SNR, <strong>nhiệt độ bộ thu càng THẤP càng tốt</strong> (đó là lý do các đài thiên văn vô tuyến và trạm thu vệ tinh dùng bộ khuếch đại làm lạnh bằng nitơ/heli lỏng!).</p>' +
            '<h3>Quy tắc quy đổi Decibel (dB) không cần máy tính</h3>' +
            '<p>Định nghĩa: $X_{\\mathrm{dB}} = 10\\log_{10}(X) \\iff X = 10^{X_{\\mathrm{dB}}/10}$ (dành cho <em>tỷ số công suất</em>; với biên độ/điện áp dùng hệ số $20$). Bảng quy đổi nhẩm nhanh đi thi:</p>' +
            '<div class="table-wrap"><table class="data-table"><thead><tr><th>Giá trị dB</th><th>$-3\\;\\mathrm{dB}$</th><th>$0\\;\\mathrm{dB}$</th><th>$+3\\;\\mathrm{dB}$</th><th>$+6\\;\\mathrm{dB}$</th><th>$+10\\;\\mathrm{dB}$</th><th>$+20\\;\\mathrm{dB}$</th><th>$+30\\;\\mathrm{dB}$</th></tr></thead><tbody>' +
            '<tr><td><strong>Tỷ số tuyến tính $X$</strong></td><td>$\\approx 0.5$</td><td>$1$</td><td>$\\approx 2$</td><td>$\\approx 4$</td><td>$10$</td><td>$100$</td><td>$1000$</td></tr>' +
            '</tbody></table></div>' +
            '<p><em>Mẹo cộng dB:</em> Nhân trong miền tuyến tính = Cộng trong miền dB. Ví dụ: $+13\\;\\mathrm{dB} = 10\\;\\mathrm{dB} + 3\\;\\mathrm{dB} \\implies 10 \\times 2 = 20$; $+7\\;\\mathrm{dB} = 10\\;\\mathrm{dB} - 3\\;\\mathrm{dB} \\implies 10 / 2 = 5$.</p>' +
            '<div class="derivation-box"><div class="box-title">📐 Chứng minh giới hạn băng thông vô hạn &amp; Giới hạn Shannon $(E_b/N_0)_{\\min} = -1.59\\;\\mathrm{dB}$</div>' +
            '<p>Giữ nguyên công suất phát $S$ và mật độ nhiễu $N_0$, cho băng thông $B \\to \\infty$. Đặt biến nhỏ $x = \\frac{S}{N_0 B}$. Khi $B \\to \\infty$ thì $x \\to 0^+$ (<strong>chú ý:</strong> giáo trình Bài tập 1.8 ghi nhầm là "$x$ đủ lớn", đúng toán học phải là <strong>"$x$ đủ nhỏ"</strong>!). Áp dụng khai triển Taylor $\\ln(1+x) = x - \\frac{x^2}{2} + \\dots \\approx x$ khi $x \\to 0$:</p>' +
            '<ol>' +
            '<li>Chuyển đổi cơ số logarit: $\\log_2(1+x) = \\frac{\\ln(1+x)}{\\ln 2} = \\ln(1+x)\\log_2 e \\approx x\\log_2 e$.</li>' +
            '<li>Thay vào công thức Shannon: $$\\lim_{B\\to\\infty} C = \\lim_{B\\to\\infty} B \\cdot \\frac{S}{N_0 B}\\log_2 e = \\frac{S}{N_0}\\log_2 e = \\frac{S}{N_0\\ln 2} \\approx 1.4427\\,\\frac{S}{N_0}$$</li>' +
            '<li>Để truyền đáng tin cậy ở tốc độ $R_b \\le C$, sử dụng quan hệ công suất $S = E_b R_b$: $$R_b \\le \\frac{E_b R_b}{N_0 \\ln 2} \\implies \\frac{E_b}{N_0} \\ge \\ln 2 \\approx 0.6931$$</li>' +
            '<li>Đổi sang dB: $$\\left(\\frac{E_b}{N_0}\\right)_{\\min,\\mathrm{dB}} = 10\\log_{10}(\\ln 2) \\approx -1.59\\;\\mathrm{dB}$$</li>' +
            '</ol>' +
            '<p><em>Hệ quả sâu sắc:</em> Mở rộng băng thông vô hạn <strong>không</strong> làm dung lượng $C$ tăng vô hạn, vì băng thông càng lớn thì công suất nhiễu thu vào $N = N_0 B$ cũng tăng tỷ lệ thuận! Kênh chỉ đạt được dung lượng trần hữu hạn $\\approx 1.44\\,S/N_0$.</p></div>' +
            '<div class="worked-example"><div class="box-title">💡 Ví dụ mẫu: Tính dung lượng kênh &amp; đổi SNR tuyến tính</div>' +
            '<p>Một kênh thoại có $B = 3.1\\;\\mathrm{kHz}$ và $\\mathrm{SNR} = 30\\;\\mathrm{dB}$. Tìm dung lượng tối đa $C$. Nếu giữ nguyên $C$ và tăng $\\mathrm{SNR}$ thêm $3\\;\\mathrm{dB}$ (tức nhân đôi SNR) thì cần $B$ thay đổi thế nào?</p>' +
            '<ol>' +
            '<li>Đổi dB: $\\mathrm{SNR} = 10^{30/10} = 1000$.</li>' +
            '<li>Tính dung lượng: $C = 3100\\log_2(1 + 1000) \\approx 3100 \\times 9.967 \\approx \\mathbf{30.9\\;\\mathrm{kbps}}$ (giải thích tại sao modem quay số cổ điển đạt ~33.6 kbps!).</li>' +
            '<li><strong>Bẫy hay gặp:</strong> Khi tăng SNR gấp đôi ($+3\\;\\mathrm{dB}$), $\\log_2(1+2000) \\approx 10.97$ chỉ tăng ~10%, chứ dung lượng $C$ <em>không</em> tăng gấp đôi! Ngược lại, tăng $B$ gấp đôi (khi $N$ cố định) làm $C$ tăng gấp đôi.</li>' +
            '</ol></div>'
        },
        {
          id: '1.6',
          title: '1.6–1.9 Công nghệ thực tế: 1G–6G, WiFi, Bluetooth & Vệ tinh',
          summary: 'Bảng so sánh tiến hóa mạng di động 1G–6G, các chuẩn IEEE 802.11, kỹ thuật FHSS của Bluetooth và đặc điểm quỹ đạo vệ tinh LEO/MEO/GEO.',
          contentHtml:
            '<p>Phần này tổng hợp kiến thức thực tế thường xuất hiện dưới dạng câu hỏi lý thuyết ghi nhớ trong đề kiểm tra giữa kỳ/cuối kỳ và Quiz 2025.1.</p>' +
            '<div class="table-wrap"><table class="data-table"><thead><tr><th>Hệ thống / Chuẩn</th><th>Đặc điểm kỹ thuật cốt lõi</th><th>Điểm nhấn dễ bị hỏi trong đề</th></tr></thead><tbody>' +
            '<tr><td><strong>1G (Analog)</strong></td><td>Thoại tương tự FDMA, tốc độ tương đương ~2.4 kbps.</td><td>Nhiễu cao, bảo mật kém, chỉ truyền thoại.</td></tr>' +
            '<tr><td><strong>2G (GSM / CDMA)</strong></td><td>Chuyển sang <strong>tín hiệu số</strong>, TDMA/CDMA, hỗ trợ SMS.</td><td><strong>Thế hệ ĐẦU TIÊN dùng tín hiệu số!</strong></td></tr>' +
            '<tr><td><strong>3G (UMTS / WCDMA)</strong></td><td>Truyền dữ liệu đa phương tiện, Internet di động (vài trăm kbps – vài Mbps).</td><td>Mở đầu kỷ nguyên smartphone và dữ liệu gói.</td></tr>' +
            '<tr><td><strong>4G (LTE / LTE-A)</strong></td><td>Toàn IP, sử dụng <strong>OFDMA</strong> &amp; MIMO, tốc độ 100 Mbps – 1 Gbps.</td><td>Loại bỏ chuyển mạch kênh truyền thống.</td></tr>' +
            '<tr><td><strong>5G (NR)</strong></td><td>Tốc độ đỉnh tới <strong>10 Gbps</strong>, độ trễ cực thấp ~<strong>1 ms</strong>.</td><td>3 kịch bản: eMBB (băng rộng), URLLC (siêu tin cậy/trễ thấp), mMTC (IoT dày đặc).</td></tr>' +
            '<tr><td><strong>6G (Định hướng)</strong></td><td>Dải tần THz, tích hợp AI bản địa, thông tin – cảm biến hợp nhất.</td><td>Hướng tới trễ &lt; 0.1 ms, tốc độ Tbps.</td></tr>' +
            '</tbody></table></div>' +
            '<h3>Chuẩn WiFi (IEEE 802.11), Bluetooth &amp; Hệ thống vệ tinh</h3>' +
            '<div class="table-wrap"><table class="data-table"><thead><tr><th>Công nghệ</th><th>Băng tần / Độ cao</th><th>Kỹ thuật &amp; Tốc độ đặc trưng</th></tr></thead><tbody>' +
            '<tr><td><strong>WiFi 802.11a / g</strong></td><td>5 GHz (a), 2.4 GHz (g)</td><td>OFDM, tốc độ tối đa <strong>54 Mbps</strong>.</td></tr>' +
            '<tr><td><strong>WiFi 802.11b</strong></td><td>2.4 GHz</td><td>DSSS/CCK, tốc độ tối đa <strong>11 Mbps</strong>.</td></tr>' +
            '<tr><td><strong>WiFi 4 (802.11n) / 5 (ac)</strong></td><td>2.4 &amp; 5 GHz (n), 5 GHz (ac)</td><td>MIMO (n), MU-MIMO &amp; kênh rộng 80/160 MHz (ac).</td></tr>' +
            '<tr><td><strong>WiFi 6 (802.11ax) / 7 (be)</strong></td><td>2.4 / 5 / 6 GHz</td><td>OFDMA, 1024-QAM (WiFi 6); 4096-QAM, MLO (WiFi 7).</td></tr>' +
            '<tr><td><strong>Bluetooth</strong></td><td>ISM 2.4 GHz (tầm ngắn)</td><td>Trải phổ nhảy tần <strong>FHSS</strong> (79 kênh × 1 MHz, nhảy 1600 lần/s) chống nhiễu giao thoa với WiFi.</td></tr>' +
            '<tr><td><strong>Vệ tinh LEO</strong></td><td>200 – 2.000 km</td><td><strong>Độ trễ thấp nhất</strong> (&lt; 50 ms), vùng phủ nhỏ, cần chùm lớn (VD: Starlink).</td></tr>' +
            '<tr><td><strong>Vệ tinh MEO</strong></td><td>2.000 – 35.786 km</td><td>Độ trễ trung bình (~70–130 ms); ứng dụng điển hình: định vị <strong>GPS</strong> (~20.200 km).</td></tr>' +
            '<tr><td><strong>Vệ tinh GEO</strong></td><td>$\\approx 35.786\\;\\mathrm{km}$ (địa tĩnh)</td><td>Đứng yên tương đối so với Trái Đất, phủ 1/3 địa cầu, <strong>độ trễ cao nhất</strong> (~250 ms khứ hồi).</td></tr>' +
            '</tbody></table></div>' +
            '<div class="worked-example"><div class="box-title">💡 Kiểm chứng nhanh độ trễ truyền sóng vệ tinh GEO</div>' +
            '<p>Khoảng cách từ mặt đất thẳng lên vệ tinh GEO là $h \\approx 35{,}786\\;\\mathrm{km}$. Một tín hiệu truyền từ trạm A → vệ tinh GEO → trạm B đi quãng đường tối thiểu $2h \\approx 71{,}572\\;\\mathrm{km}$ với vận tốc ánh sáng $c = 3\\times 10^5\\;\\mathrm{km/s}$:</p>' +
            '<p>$$\\tau_{\\text{1 chiều}} = \\frac{2 \\times 35{,}786}{3 \\times 10^5} \\approx 0.239\\;\\mathrm{s} = \\mathbf{239\\;\\mathrm{ms}}$$</p>' +
            '<p>Cộng thêm trễ góc nghiêng (~10–20 ms), ta có con số kinh điển ~<strong>250 ms</strong> (gây cảm giác khựng rõ khi gọi thoại qua vệ tinh GEO, còn khứ hồi RTT $\\approx 500\\;\\mathrm{ms}$).</p></div>'
        }
      ]
    },
    {
      id: 2,
      title: 'Chương 2. Tín hiệu',
      description: '5 tiêu chí phân loại tín hiệu (liên tục/rời rạc, tương tự/số, tuần hoàn/không tuần hoàn, năng lượng/công suất, tất định/ngẫu nhiên), định lý lấy mẫu Nyquist–Shannon & hiện tượng gập phổ, biến ngẫu nhiên Gauss và các phép biến đổi tín hiệu.',
      subsections: [
        {
          id: '2.1',
          title: '2.1–2.4 Tín hiệu liên tục vs rời rạc, Tương tự vs Số & Chuỗi Dirac',
          summary: 'Ma trận 2×2 phân biệt thời gian (liên tục/rời rạc) và biên độ (tương tự/số), chứng minh phổ tín hiệu lấy mẫu bằng chuỗi xung Dirac và công thức tính tần số gập (aliasing).',
          contentHtml:
            '<p>Rất nhiều thí sinh mất điểm oan ở Chương 2 vì đánh đồng "tín hiệu rời rạc" với "tín hiệu số". Thực chất hai cặp thuật ngữ mô tả <strong>hai trục hoàn toàn độc lập</strong>:</p>' +
            '<div class="table-wrap"><table class="data-table"><thead><tr><th>Trục thời gian \\ Trục biên độ</th><th>Biên độ liên tục (vô hạn giá trị)</th><th>Biên độ rời rạc (hữu hạn mức)</th></tr></thead><tbody>' +
            '<tr><td><strong>Thời gian liên tục ($t \\in \\mathbb{R}$)</strong></td><td><strong>Tín hiệu tương tự (Analog)</strong><br>VD: sóng âm, điện áp micro $x(t)=\\sin(2\\pi f t)$.</td><td><strong>Lượng tử hóa liên tục thời gian</strong><br>VD: tín hiệu bậc thang biên độ cố định nhưng đổi mức ở mọi thời điểm bất kỳ.</td></tr>' +
            '<tr><td><strong>Thời gian rời rạc ($t = nT_s$)</strong></td><td><strong>Tín hiệu rời rạc (Discrete-time)</strong><br>Kết quả <em>chỉ sau bước Lấy mẫu</em> (chưa lượng tử hóa).</td><td><strong>Tín hiệu số (Digital)</strong><br>Kết quả sau <em>cả Lấy mẫu lẫn Lượng tử hóa</em> (đầu vào bộ mã hóa bit).</td></tr>' +
            '</tbody></table></div>' +
            '<div class="derivation-box"><div class="box-title">📐 Chứng minh Định lý lấy mẫu Nyquist–Shannon bằng chuỗi xung Dirac</div>' +
            '<p>Xét tín hiệu tương tự $g(t)$ có phổ $G(f)$ băng giới hạn trong $[-B,\\, B]$ (tức $G(f)=0$ khi $|f|>B$). Mô hình hóa lấy mẫu lý tưởng chu kỳ $T_s = 1/f_s$ bằng phép nhân với chuỗi xung Dirac (lược Dirac):</p>' +
            '<ol>' +
            '<li><strong>Miền thời gian:</strong> $g_s(t) = g(t)\\cdot \\delta_{T_s}(t) = g(t)\\sum_{n=-\\infty}^{\\infty} \\delta(t - nT_s) = \\sum_{n=-\\infty}^{\\infty} g(nT_s)\\delta(t - nT_s)$.</li>' +
            '<li><strong>Chuỗi Fourier của lược Dirac:</strong> $\\delta_{T_s}(t)$ tuần hoàn với chu kỳ $T_s$ nên có hệ số Fourier $c_k = \\frac{1}{T_s}\\int_{-T_s/2}^{T_s/2}\\delta(t)e^{-j2\\pi k t/T_s}\\,dt = \\frac{1}{T_s}$ (mọi $k$!). Do đó: $$\\delta_{T_s}(t) = \\frac{1}{T_s}\\sum_{k=-\\infty}^{\\infty} e^{j2\\pi k f_s t} \\xleftrightarrow{\\mathcal{F}} \\frac{1}{T_s}\\sum_{k=-\\infty}^{\\infty} \\delta(f - k f_s)$$</li>' +
            '<li><strong>Biến đổi Fourier (nhân thời gian = tích chập tần số):</strong> $$G_s(f) = G(f) * \\left[f_s \\sum_{k=-\\infty}^{\\infty} \\delta(f - k f_s)\\right] = f_s \\sum_{k=-\\infty}^{\\infty} G(f - k f_s)$$</li>' +
            '<li><strong>Điều kiện tách phổ bằng bộ lọc thông thấp lý tưởng (LPF):</strong> Bản sao gốc ($k=0$) nằm trên $[-B, B]$, bản sao kế cận ($k=1$) nằm trên $[f_s - B,\\, f_s + B]$. Để chúng <em>không chồng lấn</em>, bắt buộc biên trái của bản sao $k=1$ không nhỏ hơn biên phải của bản sao gốc: $$f_s - B \\ge B \\iff f_s \\ge 2B = 2f_{\\max}$$</li>' +
            '</ol>' +
            '<p>Khi thỏa điều kiện trên, ta cho $g_s(t)$ qua LPF lý tưởng có độ lợi $T_s$ và tần số cắt $f_c \\in [B,\\, f_s - B]$ để khôi phục <strong>chính xác tuyệt đối</strong> $g(t)$ (công thức nội suy sinc Whittaker–Shannon: $g(t) = \\sum_{n=-\\infty}^\\infty g(nT_s)\\,\\mathrm{sinc}\\!\\left(\\frac{t - nT_s}{T_s}\\right)$).</p></div>' +
            '<div class="worked-example"><div class="box-title">💡 Ví dụ mẫu: Xác định tần số bị gập (Aliasing Frequency)</div>' +
            '<p>Cho tín hiệu $x(t) = \\cos(2\\pi \\cdot 700\\,t)$ được lấy mẫu ở tần số $f_s = 1000\\;\\mathrm{Hz}$. Hỏi sau bộ LPF lý tưởng cắt tại $f_s/2 = 500\\;\\mathrm{Hz}$, ta thu được tần số nào?</p>' +
            '<ol>' +
            '<li>Kiểm tra Nyquist: $f_0 = 700\\;\\mathrm{Hz} > f_s/2 = 500\\;\\mathrm{Hz} \\implies$ <strong>chắc chắn xảy ra chồng phổ (aliasing)!</strong></li>' +
            '<li>Phổ gốc có vạch tại $\\pm 700\\;\\mathrm{Hz}$. Sau lấy mẫu, các bản sao lặp lại tại $\\pm 700 + k\\cdot 1000$: với $k = -1$ ta được $700 - 1000 = -300\\;\\mathrm{Hz}$ và với $k = +1$ ta được $-700 + 1000 = +300\\;\\mathrm{Hz}$.</li>' +
            '<li>Cả hai vạch $\\pm 300\\;\\mathrm{Hz}$ rơi lọt vào dải $[-500,\\, 500]\\;\\mathrm{Hz}$ nên tín hiệu khôi phục là $\\cos(2\\pi \\cdot 300\\,t)$ (tức $f_{\\mathrm{alias}} = |f_0 - f_s| = \\mathbf{300\\;\\mathrm{Hz}}$)!</li>' +
            '</ol></div>' +
            '<div class="callout warning"><span class="callout-title">Quy tắc nhớ nhanh về Aliasing &amp; Chống chồng phổ</span>' +
            '• Tần số alias luôn là tần số nằm trong $[0,\\, f_s/2]$ của tập $|f_0 - k f_s|$ với $k \\in \\mathbb{Z}$.<br>' +
            '• Khi $f_s < 2B$ gọi là <strong>lấy mẫu dưới chuẩn (undersampling)</strong> gây aliasing không thể đảo ngược. Vì vậy trong thực tế luôn đặt một <strong>bộ lọc chống chồng phổ (anti-aliasing LPF)</strong> <em>trước</em> khối lấy mẫu để cắt bỏ mọi thành phần tần số trên $f_s/2$.</div>'
        },
        {
          id: '2.5',
          title: '2.5 Tín hiệu Tuần hoàn vs Không tuần hoàn',
          summary: 'Điều kiện tuần hoàn liên tục $g(t+T_0)=g(t)$ và rời rạc $\\frac{\\omega_0}{2\\pi}\\in\\mathbb{Q}$, tìm chu kỳ cơ bản $T_0$ và hạ bậc lượng giác tìm tần số Nyquist.',
          contentHtml:
            '<p>Tính tuần hoàn hoàn toàn khác biệt giữa miền thời gian liên tục và miền thời gian rời rạc:</p>' +
            '<div class="table-wrap"><table class="data-table"><thead><tr><th>Đặc trưng</th><th>Miền liên tục $g(t)$</th><th>Miền rời rạc $x[n]$</th></tr></thead><tbody>' +
            '<tr><td><strong>Định nghĩa</strong></td><td>$\\exists T_0 > 0 : g(t+T_0) = g(t),\\;\\forall t\\in\\mathbb{R}$</td><td>$\\exists N \\in \\mathbb{Z}^+ : x[n+N] = x[n],\\;\\forall n\\in\\mathbb{Z}$</td></tr>' +
            '<tr><td><strong>Hàm sin/cos cơ bản</strong></td><td>$\\cos(\\Omega_0 t)$ <strong>luôn</strong> tuần hoàn với $T_0 = 2\\pi / \\Omega_0$.</td><td>$\\cos(\\omega_0 n)$ chỉ tuần hoàn khi <strong>$\\frac{\\omega_0}{2\\pi} \\in \\mathbb{Q}$</strong> (hữu tỉ)!</td></tr>' +
            '<tr><td><strong>Tổng 2 hàm tuần hoàn</strong></td><td>Tuần hoàn khi $T_1 / T_2 \\in \\mathbb{Q}$; chu kỳ chung là $\\mathrm{BCNN}(T_1, T_2)$.</td><td><strong>Luôn</strong> tuần hoàn nếu từng thành phần tuần hoàn; $N = \\mathrm{BCNN}(N_1, N_2)$.</td></tr>' +
            '</tbody></table></div>' +
            '<div class="derivation-box"><div class="box-title">📐 Chứng minh điều kiện tuần hoàn rời rạc $\\omega_0/(2\\pi) \\in \\mathbb{Q}$</div>' +
            '<p>Xét $x[n] = \\cos(\\omega_0 n)$. Hàm tuần hoàn chu kỳ nguyên dương $N$ khi và chỉ khi:</p>' +
            '<p>$$\\cos(\\omega_0(n+N)) = \\cos(\\omega_0 n)\\;\\forall n \\iff \\omega_0 N = 2\\pi k\\; (k \\in \\mathbb{Z}^+) \\iff \\frac{\\omega_0}{2\\pi} = \\frac{k}{N} \\in \\mathbb{Q}$$</p>' +
            '<p>Khi viết phân số $\\frac{\\omega_0}{2\\pi} = \\frac{k}{N}$ dưới dạng <strong>tối giản</strong> ($\\gcd(k, N) = 1$), thì <strong>mẫu số $N$ chính là chu kỳ cơ bản</strong> nhỏ nhất của dãy! Ví dụ: $\\cos(2n)$ có $\\frac{2}{2\\pi} = \\frac{1}{\\pi} \\notin \\mathbb{Q}$ nên <strong>không tuần hoàn</strong>; còn $\\cos(2\\pi n / 7)$ có $\\frac{2\\pi/7}{2\\pi} = \\frac{1}{7} \\in \\mathbb{Q}$ nên tuần hoàn với $N = 7$.</p></div>' +
            '<div class="worked-example"><div class="box-title">💡 Ví dụ mẫu: Tìm $f_{\\max}$ &amp; tần số Nyquist cho tích/lũy thừa lượng giác</div>' +
            '<p>Tìm tần số lấy mẫu Nyquist tối thiểu của tín hiệu $g(t) = 3\\cos^2(200\\pi t) + 2\\sin(300\\pi t)\\cos(500\\pi t)$.</p>' +
            '<ol>' +
            '<li><strong>Sai lầm phổ biến:</strong> Nhìn $200\\pi t$ tưởng $f_1=100$, nhìn $500\\pi t$ tưởng $f_2=250$ rồi kết luận $f_{\\max}=250$ là <strong>SAI!</strong></li>' +
            '<li><strong>Hạ bậc &amp; biến đổi tích thành tổng:</strong>' +
            '<ul>' +
            '<li>$\\cos^2(200\\pi t) = \\frac{1 + \\cos(400\\pi t)}{2} \\implies$ các tần số: $0\\;\\mathrm{Hz}$ (DC) và $f = 200\\;\\mathrm{Hz}$.</li>' +
            '<li>$\\sin(300\\pi t)\\cos(500\\pi t) = \\frac{1}{2}[\\sin(800\\pi t) + \\sin(-200\\pi t)] \\implies$ các tần số: $100\\;\\mathrm{Hz}$ và $400\\;\\mathrm{Hz}$.</li>' +
            '</ul></li>' +
            '<li>Vậy tần số cực đại thực sự là $f_{\\max} = \\max\\{0, 100, 200, 400\\} = \\mathbf{400\\;\\mathrm{Hz}}$, suy ra $f_{s,\\min} = 2 f_{\\max} = \\mathbf{800\\;\\mathrm{Hz}}$.</li>' +
            '</ol></div>' +
            '<div class="method-box"><div class="box-title">🧭 Công thức tính nhanh tần số Nyquist của $g^m(t)$ và $g_1(t)g_2(t)$</div>' +
            'Nếu $g(t)$ có tần số cực đại $B$, thì $g^m(t)$ (tích chập phổ $m$ lần) có tần số cực đại <strong>$mB$</strong>, và $g_1(t)g_2(t)$ có tần số cực đại <strong>$B_1 + B_2$</strong>! Kiểm tra ví dụ trên: $\\cos^2$ nhân đôi $100\\to 200\\;\\mathrm{Hz}$; $\\sin(150)\\cos(250)$ cộng thành $150+250=400\\;\\mathrm{Hz}$.</div>'
        },
        {
          id: '2.6',
          title: '2.6 Tín hiệu Năng lượng vs Tín hiệu Công suất',
          summary: 'Định nghĩa $E_g, P_g$, chứng minh tính loại trừ nhau ($E_g<\\infty \\implies P_g=0$), tín hiệu không thuộc cả hai loại, bảng kết quả chuẩn và định lý Parseval.',
          contentHtml:
            '<p>Với mọi tín hiệu liên tục $g(t)$ (có thể phức), ta định nghĩa năng lượng toàn phần $E_g$ và công suất trung bình $P_g$ trên toàn trục thời gian:</p>' +
            '<div class="callout formula"><span class="callout-title">Định nghĩa Năng lượng &amp; Công suất</span>$$E_g = \\int_{-\\infty}^{\\infty} |g(t)|^2\\,dt, \\qquad P_g = \\lim_{T\\to\\infty}\\frac{1}{T}\\int_{-T/2}^{T/2} |g(t)|^2\\,dt$$</div>' +
            '<div class="derivation-box"><div class="box-title">📐 Chứng minh 2 mệnh đề kinh điển hay thi trắc nghiệm</div>' +
            '<ol>' +
            '<li><strong>Một tín hiệu không thể vừa là tín hiệu năng lượng vừa là tín hiệu công suất:</strong> Giả sử $g(t)$ là tín hiệu năng lượng, tức $0 < E_g < \\infty$. Vì tích phân trên $[-T/2, T/2]$ luôn nhỏ hơn hoặc bằng toàn trục, ta có: $$0 \\le P_g = \\lim_{T\\to\\infty} \\frac{1}{T}\\int_{-T/2}^{T/2}|g(t)|^2\\,dt \\le \\lim_{T\\to\\infty} \\frac{E_g}{T} = 0 \\implies P_g = 0$$ Vậy $P_g$ không thể nằm trong $(0, \\infty)$. Đảo lại, nếu $0 < P_g < \\infty$ thì bắt buộc $E_g = \\infty$.</li>' +
            '<li><strong>Tồn tại tín hiệu KHÔNG là năng lượng lẫn KHÔNG là công suất (bẫy CK 2024.1 #1ae01b):</strong> Xét $g(t) = t$ (hoặc $e^t u(t)$): $\\int_{-T/2}^{T/2} t^2\\,dt = \\frac{T^3}{12} \\implies E_g = \\infty$ và $P_g = \\lim_{T\\to\\infty} \\frac{T^2}{12} = \\infty$. Ngoài ra tín hiệu không $g(t) \\equiv 0$ có $E_g = P_g = 0$. Tất cả các tín hiệu này <strong>không thuộc cả hai lớp</strong>!</li>' +
            '</ol></div>' +
            '<div class="table-wrap"><table class="data-table"><thead><tr><th>Dạng tín hiệu tiêu biểu</th><th>$E_g$</th><th>$P_g$</th><th>Phân loại</th></tr></thead><tbody>' +
            '<tr><td>Xung chữ nhật $A\\,P_T(t)$</td><td>$A^2 T$</td><td>$0$</td><td>Năng lượng</td></tr>' +
            '<tr><td>Hàm mũ tắt $A e^{-at} u(t)$ ($a>0$)</td><td>$A^2 / (2a)$</td><td>$0$</td><td>Năng lượng</td></tr>' +
            '<tr><td>Hàm sinc $A\\,\\mathrm{sinc}(t/T)$</td><td>$A^2 T$</td><td>$0$</td><td>Năng lượng</td></tr>' +
            '<tr><td>Cos/Sin thực $A\\cos(2\\pi f_0 t + \\theta)$</td><td>$\\infty$</td><td>$A^2 / 2$</td><td>Công suất</td></tr>' +
            '<tr><td>Mũ phức $A e^{j(2\\pi f_0 t + \\theta)}$</td><td>$\\infty$</td><td>$A^2$</td><td>Công suất</td></tr>' +
            '<tr><td>Hằng số DC $C \\neq 0$ hoặc bước nhảy $A\\,u(t)$</td><td>$\\infty$</td><td>$C^2$ (hoặc $A^2/2$)</td><td>Công suất</td></tr>' +
            '<tr><td>$t$, $t u(t)$, $e^{at} u(t)$ ($a>0$)</td><td>$\\infty$</td><td>$\\infty$</td><td><strong>Không thuộc cả hai</strong></td></tr>' +
            '</tbody></table></div>' +
            '<p><strong>Định lý Parseval (bảo toàn năng lượng qua biến đổi Fourier):</strong> Với mọi tín hiệu năng lượng, năng lượng tính trong miền thời gian và miền tần số bằng nhau tuyệt đối: $$E_g = \\int_{-\\infty}^{\\infty} |g(t)|^2\\,dt = \\int_{-\\infty}^{\\infty} |G(f)|^2\\,df = \\frac{1}{2\\pi}\\int_{-\\infty}^{\\infty} |G(\\omega)|^2\\,d\\omega$$</p>' +
            '<div class="worked-example"><div class="box-title">💡 Ví dụ mẫu: Tính công suất của tổng các hình sin khác tần số</div>' +
            '<p>Tính công suất trung bình của $g(t) = 4 + 6\\cos(20\\pi t) + 2\\sin(60\\pi t)$.</p>' +
            '<p>Vì các thành phần có tần số phân biệt ($0, 10, 30\\;\\mathrm{Hz}$) trực giao với nhau trên một chu kỳ chung, công suất tổng bằng <strong>tổng công suất từng thành phần</strong>:</p>' +
            '<p>$$P_g = 4^2 + \\frac{6^2}{2} + \\frac{2^2}{2} = 16 + 18 + 2 = \\mathbf{36\\;\\mathrm{W}}$$</p>' +
            '<p><em>Cảnh báo:</em> Nếu hai thành phần <strong>cùng tần số</strong> (VD $\\cos(20\\pi t) + \\sin(20\\pi t)$), phải gộp pha trước rồi mới lấy $A_{\\text{gộp}}^2 / 2$!</p></div>'
        },
        {
          id: '2.7',
          title: '2.7 Tín hiệu Tất định vs Ngẫu nhiên (Kỳ vọng, Phương sai, Tự tương quan)',
          summary: 'Đặc trưng thống kê, biến đổi tuyến tính của biến Gauss, chứng minh tích 2 biến Gauss KHÔNG phải Gauss, và quá trình dừng rộng (WSS).',
          contentHtml:
            '<p>Tín hiệu <strong>tất định (deterministic)</strong> có giá trị hoàn toàn xác định ở mọi thời điểm $t$ (biểu diễn được bằng công thức giải tích). Ngược lại, tín hiệu mang tin và tạp âm nhiệt là <strong>tín hiệu ngẫu nhiên (random process)</strong> — chỉ có thể mô tả qua phân bố xác suất và các mô-men thống kê:</p>' +
            '<ul>' +
            '<li><strong>Kỳ vọng (mean) &amp; Phương sai (variance):</strong> $\\mu_X = \\mathbb{E}[X]$, $\\sigma_X^2 = \\mathrm{Var}(X) = \\mathbb{E}[(X-\\mu_X)^2] = \\mathbb{E}[X^2] - \\mu_X^2$.</li>' +
            '<li><strong>Phép biến đổi tuyến tính (affine) $Z = aX + c$:</strong> $$\\mathbb{E}[Z] = a\\mu_X + c, \\qquad \\mathrm{Var}(Z) = a^2\\sigma_X^2$$ (cộng hằng số $c$ chỉ dịch kỳ vọng, <em>không</em> đổi phương sai; nhân $a$ làm phương sai nhân $a^2$!).</li>' +
            '<li><strong>Biến ngẫu nhiên phức $Z = U + jV$ ($U, V$ thực độc lập):</strong> $$\\mathbb{E}[Z] = \\mathbb{E}[U] + j\\mathbb{E}[V], \\qquad \\mathrm{Var}(Z) = \\mathbb{E}[|Z-\\mu_Z|^2] = \\mathrm{Var}(U) + \\mathrm{Var}(V)$$</li>' +
            '<li><strong>Tổng 2 biến độc lập:</strong> $\\mathbb{E}[X_1+X_2]=\\mu_1+\\mu_2$ và $\\mathrm{Var}(X_1\\pm X_2) = \\sigma_1^2 + \\sigma_2^2$ (lưu ý: dấu trừ vẫn <strong>cộng</strong> phương sai!).</li>' +
            '</ul>' +
            '<div class="derivation-box"><div class="box-title">📐 Tại sao Tổng biến Gauss vẫn là Gauss, nhưng TÍCH thì KHÔNG?</div>' +
            '<p>Cho $X_1 \\sim \\mathcal{N}(0, \\sigma_1^2)$ và $X_2 \\sim \\mathcal{N}(0, \\sigma_2^2)$ độc lập:</p>' +
            '<ol>' +
            '<li><strong>Tổ hợp tuyến tính $Y = aX_1 + bX_2$:</strong> Hàm đặc trưng là tích hai hàm mũ bậc hai $\\varphi_Y(u) = e^{-\\frac{1}{2}(a^2\\sigma_1^2 + b^2\\sigma_2^2)u^2}$, vẫn đúng dạng hàm đặc trưng của phân phối Gauss $\\mathcal{N}(0, a^2\\sigma_1^2 + b^2\\sigma_2^2)$.</li>' +
            '<li><strong>Tích $W = X_1 X_2$:</strong> Dùng tính độc lập ta tính được kỳ vọng $\\mathbb{E}[W] = \\mathbb{E}[X_1]\\mathbb{E}[X_2] = 0$ và phương sai $\\mathrm{Var}(W) = \\mathbb{E}[X_1^2]\\mathbb{E}[X_2^2] = \\sigma_1^2\\sigma_2^2$. Tuy nhiên, mô-men bậc 4 là $\\mathbb{E}[W^4] = \\mathbb{E}[X_1^4]\\mathbb{E}[X_2^4] = (3\\sigma_1^4)(3\\sigma_2^4) = 9\\sigma_1^4\\sigma_2^4$, dẫn đến hệ số nhọn (kurtosis) $\\kappa = \\frac{\\mathbb{E}[W^4]}{\\mathrm{Var}(W)^2} = \\mathbf{9 \\neq 3}$! (Mọi phân phối Gauss đều có $\\kappa = 3$). Do đó $W = X_1 X_2$ <strong>KHÔNG phải phân phối Gauss</strong> (mà có PDF chứa hàm Bessel $K_0$ có đỉnh nhọn vô hạn tại $0$!).</li>' +
            '</ol></div>' +
            '<h3>Hàm tự tương quan &amp; Quá trình dừng rộng (WSS)</h3>' +
            '<p>Hàm tự tương quan đo mức độ giống nhau giữa tín hiệu ở hai thời điểm $t_1, t_2$: $R_X(t_1, t_2) = \\mathbb{E}[X(t_1)X^*(t_2)]$. Quá trình gọi là <strong>dừng rộng (Wide-Sense Stationary — WSS)</strong> nếu thỏa 2 điều kiện: (1) $\\mathbb{E}[X(t)] = \\mu_X = \\text{const}$ (không phụ thuộc $t$), và (2) $R_X(t, t+\\tau) = R_X(\\tau)$ (chỉ phụ thuộc độ trễ $\\tau$). Khi đó $R_X(0) = \\mathbb{E}[|X(t)|^2] = P_X$ (công suất trung bình) và $|R_X(\\tau)| \\le R_X(0)$.</p>'
        },
        {
          id: '2.8',
          title: '2.8 Các phép biến đổi tín hiệu & Tích chập',
          summary: 'Quy tắc 2 điểm mút cho đồ thị $y(t)=x(at+b)$, chứng minh ảnh hưởng lên năng lượng/công suất và tính chất tích chập hai xung chữ nhật.',
          contentHtml:
            '<p>Phép biến đổi trục thời gian tổng quát từ $x(t)$ sang $y(t) = x(at + b)$ ($a \\neq 0$) gồm 3 thành phần: <strong>dịch</strong> ($b$), <strong>co/giãn</strong> ($|a|$), và <strong>đảo trục</strong> (nếu $a < 0$). Rất nhiều sinh viên bị nhầm thứ tự "dịch trước hay co trước" nên vẽ ngược đồ thị!</p>' +
            '<div class="method-box"><div class="box-title">🧭 Quy tắc 2 điểm mút (Không bao giờ sai khi vẽ $y(t) = x(at + b)$!)</div>' +
            '<p>Nếu $x(\\tau)$ khác $0$ trên đoạn $[\\tau_{\\text{đầu}},\\, \\tau_{\\text{cuối}}]$ với đỉnh/điểm gãy tại $\\tau_0$, hãy đặt $\\tau = at + b$ rồi giải thẳng ra $t = \\frac{\\tau - b}{a}$ cho từng điểm đặc biệt:</p>' +
            '<ol>' +
            '<li>Hai điểm mút mới: $t_1 = \\frac{\\tau_{\\text{đầu}} - b}{a}$ và $t_2 = \\frac{\\tau_{\\text{cuối}} - b}{a}$.</li>' +
            '<li>Mọi điểm gãy $\\tau_0$ chuyển tới $t_0 = \\frac{\\tau_0 - b}{a}$ (giữ nguyên giá trị tung độ!).</li>' +
            '<li>Nối lại theo đúng hình dạng ban đầu (nếu $a < 0$ hình sẽ tự động lật ngược!).</li>' +
            '</ol></div>' +
            '<div class="worked-example"><div class="box-title">💡 Ví dụ mẫu: Vẽ $y(t) = x(-2t + 4)$</div>' +
            '<p>Giả sử xung $x(\\tau)$ khác $0$ trên $[0,\\, 2]$ tăng tuyến tính từ $0$ (tại $\\tau=0$) lên $3$ (tại $\\tau=2$) rồi rơi thẳng xuống $0$. Giải $-2t + 4 = \\tau$:</p>' +
            '<ul>' +
            '<li>$\\tau = 0 \\implies -2t+4 = 0 \\implies t = 2$ (tung độ $0$).</li>' +
            '<li>$\\tau = 2 \\implies -2t+4 = 2 \\implies t = 1$ (tung độ $3$).</li>' +
            '</ul>' +
            '<p>Vậy $y(t)$ tồn tại trên $[1,\\, 2]$ (độ rộng giảm 2 lần do $|a|=2$), nhảy lên $3$ tại $t=1$ rồi giảm tuyến tính về $0$ tại $t=2$ (bị lật ngược do $a < 0$).</p></div>' +
            '<div class="derivation-box"><div class="box-title">📐 Chứng minh ảnh hưởng của $y(t) = x(at+b)$ lên Năng lượng &amp; Công suất</div>' +
            '<p>Đổi biến $u = at + b \\implies dt = \\frac{du}{a}$. Chú ý nếu $a < 0$, hai cận tích phân đảo ngược nên $|dt| = \\frac{du}{|a|}$:</p>' +
            '<ul>' +
            '<li><strong>Năng lượng:</strong> $E_y = \\int_{-\\infty}^{\\infty} |x(at+b)|^2\\,dt = \\frac{1}{|a|}\\int_{-\\infty}^{\\infty} |x(u)|^2\\,du = \\mathbf{\\frac{1}{|a|}E_x}$. (Dịch thời gian không đổi $E$, nén thời gian $|a|>1$ làm $E$ giảm!).</li>' +
            '<li><strong>Công suất:</strong> Khi tính $\\frac{1}{T}\\int_{-T/2}^{T/2}|x(at+b)|^2\\,dt$, độ rộng miền tích phân mới là $|a|T$, triệt tiêu đúng với hệ số $1/|a|$, nên $P_y = \\mathbf{P_x}$ (bất biến với cả dịch lẫn co giãn!).</li>' +
            '</ul></div>' +
            '<p><strong>Tích chập (Convolution):</strong> $(x * h)(t) = \\int_{-\\infty}^{\\infty} x(\\tau)h(t-\\tau)\\,d\\tau \\xleftrightarrow{\\mathcal{F}} X(f)H(f)$. Với hai xung chữ nhật cùng độ rộng $W$ (trên $[0, W]$) và biên độ $A_1, A_2$, tích chập là một <strong>tam giác cân trên $[0, 2W]$</strong> có đỉnh cực đại tại $t = W$ bằng <strong>$A_1 A_2 W$</strong> (diện tích phần chồng lấn lớn nhất!).</p>'
        }
      ]
    },
    {
      id: 3,
      title: 'Chương 3. Các hệ thống truyền thông kỹ thuật số',
      description: '6 đại lượng đặc trưng của hệ thống số, nguồn nhị phân i.i.d. lý tưởng, chùm tín hiệu & tốc độ ký hiệu, không gian Hamming $\\mathbb{H}_k$, phép gán nhãn nhị phân không lỗi và các dạng sóng điều chế cơ sở/thông dải.',
      subsections: [
        {
          id: '3.1',
          title: '3.1–3.2 Kênh truyền & 6 Đại lượng đặc trưng của hệ thống',
          summary: '6 chỉ tiêu $R_b, B, S/\\mathrm{SNR}, \\mathrm{BER}$, độ phức tạp, độ trễ và tam giác đánh đổi cốt lõi giữa Tốc độ – Công suất – Băng thông.',
          contentHtml:
            '<p>Để thiết kế hoặc so sánh công bằng hai hệ thống truyền thông số, kỹ sư dựa trên <strong>6 đại lượng đặc trưng</strong> sau:</p>' +
            '<div class="table-wrap"><table class="data-table"><thead><tr><th>Đại lượng</th><th>Ký hiệu &amp; Đơn vị</th><th>Ý nghĩa kỹ thuật &amp; Mục tiêu tối ưu</th></tr></thead><tbody>' +
            '<tr><td><strong>1. Tốc độ bit</strong></td><td>$R_b = 1/T_b$ [bps]</td><td>Số bit hữu ích truyền đi trong 1 giây (càng cao càng tốt).</td></tr>' +
            '<tr><td><strong>2. Băng thông</strong></td><td>$B$ [Hz]</td><td>Độ rộng dải tần chiếm dụng (càng hẹp càng tiết kiệm phổ!).</td></tr>' +
            '<tr><td><strong>3. Công suất &amp; SNR</strong></td><td>$S$ [W], $\\mathrm{SNR}$ [dB]</td><td>Năng lượng tiêu thụ máy phát và độ mạnh so với nhiễu (cần SNR nhỏ nhất ở cùng BER).</td></tr>' +
            '<tr><td><strong>4. Tỷ lệ lỗi bit</strong></td><td>$\\mathrm{BER}$ (không thứ nguyên)</td><td>Xác suất 1 bit bị giải sai ở đầu thu (thoại $\\sim 10^{-3}$, dữ liệu $\\sim 10^{-6}$–$10^{-9}$).</td></tr>' +
            '<tr><td><strong>5. Độ phức tạp</strong></td><td>Số nhánh lọc, phép toán, bộ nhớ</td><td>Quyết định giá thành, điện năng tiêu thụ và kích thước chip.</td></tr>' +
            '<tr><td><strong>6. Độ trễ (Latency)</strong></td><td>$\\tau$ [ms]</td><td>Tổng thời gian từ lúc bit rời nguồn đến lúc khôi phục tại đích (quan trọng với game, phẫu thuật từ xa).</td></tr>' +
            '</tbody></table></div>' +
            '<div class="callout"><span class="callout-title">Quy luật đánh đổi bất biến trong Truyền thông số</span>' +
            'Không bao giờ có hệ thống đồng thời: tốc độ cực cao + băng thông cực hẹp + công suất cực thấp + BER bằng 0 + rẻ tiền! Ví dụ: tăng bậc điều chế ($4\\to 16\\to 64$-QAM) giúp <strong>tiết kiệm băng thông</strong> nhưng phải trả giá bằng <strong>công suất SNR cao hơn</strong> và bộ thu phức tạp hơn; dùng mã sửa lỗi kênh giúp <strong>giảm BER/công suất</strong> nhưng phải trả giá bằng <strong>băng thông lớn hơn và độ trễ giải mã</strong>.</div>'
        },
        {
          id: '3.3',
          title: '3.3–3.5 Chuỗi nhị phân lý tưởng & Chùm tín hiệu (Signal Constellation)',
          summary: 'Thống kê nguồn bit i.i.d. ($\\mathbb{E}[u]=1/2, \\mathrm{Var}(u)=1/4$), bản số chùm $m=2^k$, quan hệ $T=kT_b, R_s=R_b/k$ và ví dụ quy đổi tốc độ.',
          contentHtml:
            '<p>Để phân tích hiệu năng hệ thống mà không phụ thuộc nội dung bản tin cụ thể, giáo trình mô hình hóa đầu vào bộ điều chế là <strong>chuỗi dữ liệu nhị phân ngẫu nhiên lý tưởng</strong> $\\underline{u}_T = (u_T[0], u_T[1], \\dots)$ với các bit $u_T[i] \\in \\{0, 1\\}$ <em>độc lập thống kê và phân bố đều</em> (i.i.d.):</p>' +
            '<ul>' +
            '<li>$\\Pr(u_T[i] = 0) = \\Pr(u_T[i] = 1) = \\frac{1}{2}$.</li>' +
            '<li><strong>Kỳ vọng:</strong> $\\mathbb{E}[u_T[i]] = 0\\cdot\\frac{1}{2} + 1\\cdot\\frac{1}{2} = \\frac{1}{2}$.</li>' +
            '<li><strong>Mô-men bậc 2:</strong> $\\mathbb{E}[u_T[i]^2] = 0^2\\cdot\\frac{1}{2} + 1^2\\cdot\\frac{1}{2} = \\frac{1}{2}$.</li>' +
            '<li><strong>Phương sai:</strong> $\\mathrm{Var}(u_T[i]) = \\mathbb{E}[u_T[i]^2] - (\\mathbb{E}[u_T[i]])^2 = \\frac{1}{2} - \\frac{1}{4} = \\frac{1}{4}$.</li>' +
            '<li><em>Lưu ý cực hay ra thi:</em> Trong mã hóa bipolar $a[n] = 2u[n]-1 \\in \\{-1, +1\\}$, ta có $\\mathbb{E}[a[n]] = 0$, $\\mathbb{E}[a[n]^2] = \\mathrm{Var}(a[n]) = 1$.</li>' +
            '</ul>' +
            '<h3>Chùm tín hiệu (Signal Constellation) &amp; Tốc độ ký hiệu</h3>' +
            '<p>Thay vì phát từng bit một, bộ điều chế gom mỗi nhóm <strong>$k$ bit</strong> liên tiếp thành một ký hiệu (symbol) và chọn $1$ trong $m = 2^k$ dạng sóng năng lượng hữu hạn thuộc chùm tín hiệu $\\mathcal{M} = \\{s_1(t),\\dots,s_m(t)\\}$:</p>' +
            '<div class="callout formula"><span class="callout-title">Liên hệ Bit ↔ Ký hiệu (Bắt buộc thuộc lòng)</span>$$m = |\\mathcal{M}| = 2^k \\iff k = \\log_2 m\\;[\\mathrm{bit/ký\\ hiệu}], \\qquad T = k T_b, \\qquad R_s = \\frac{1}{T} = \\frac{R_b}{k}\\;[\\mathrm{baud\\ hoặc\\ sym/s}]$$</div>' +
            '<div class="worked-example"><div class="box-title">💡 Ví dụ mẫu: Quy đổi $R_b \\leftrightarrow R_s$ và $T_b \\leftrightarrow T$</div>' +
            '<p>Hệ thống 16-QAM truyền với tốc độ bit $R_b = 12\\;\\mathrm{Mbps}$. Tính $k$, $R_s$, $T_b$ và chu kỳ ký hiệu $T$.</p>' +
            '<p>Số bit/ký hiệu: $k = \\log_2 16 = 4$. Tốc độ ký hiệu: $R_s = \\frac{12\\;\\mathrm{Mbps}}{4} = \\mathbf{3\\;\\mathrm{Mbaud}}$ ($3\\times 10^6\\;\\mathrm{sym/s}$). Thời gian 1 bit: $T_b = \\frac{1}{12\\;\\mathrm{Mbps}} \\approx 83.3\\;\\mathrm{ns}$. Thời gian 1 ký hiệu: $T = 4 T_b = \\mathbf{333.3\\;\\mathrm{ns}}$.</p></div>'
        },
        {
          id: '3.6',
          title: '3.6–3.7 Không gian Hamming $\\mathbb{H}_k$ & Gán nhãn nhị phân',
          summary: 'Tính chất mê-tric của khoảng cách Hamming $d_H$, chứng minh số cặp cạnh $k 2^{k-1}$, song ánh gán nhãn không lỗi và biểu thức sóng phát.',
          contentHtml:
            '<p><strong>Không gian Hamming</strong> $\\mathbb{H}_k = \\{0, 1\\}^k$ là tập tất cả $2^k$ vector (từ mã) nhị phân độ dài $k$. Khoảng cách giữa hai vector $\\mathbf{u} = (u_1,\\dots,u_k)$ và $\\mathbf{v} = (v_1,\\dots,v_k)$ được đo bằng <strong>khoảng cách Hamming</strong> — số vị trí bit khác nhau (bằng trọng số Hamming của $\\mathbf{u} \\oplus \\mathbf{v}$):</p>' +
            '<p>$$d_H(\\mathbf{u}, \\mathbf{v}) = |\\{i \\in \\{1,\\dots,k\\} : u_i \\neq v_i\\}| = \\sum_{i=1}^k (u_i \\oplus v_i)$$</p>' +
            '<p><strong>3 tiên đề mê-tric:</strong> (1) $d_H(\\mathbf{u}, \\mathbf{v}) \\ge 0$ và $=0 \\iff \\mathbf{u}=\\mathbf{v}$; (2) Đối xứng $d_H(\\mathbf{u}, \\mathbf{v}) = d_H(\\mathbf{v}, \\mathbf{u})$; (3) Bất đẳng thức tam giác $d_H(\\mathbf{u}, \\mathbf{w}) \\le d_H(\\mathbf{u}, \\mathbf{v}) + d_H(\\mathbf{v}, \\mathbf{w})$.</p>' +
            '<div class="derivation-box"><div class="box-title">📐 Chứng minh số cặp vector có $d_H(\\mathbf{u}, \\mathbf{v}) = 1$ trong $\\mathbb{H}_k$ là $k \\cdot 2^{k-1}$</div>' +
            '<p>Hình dung $\\mathbb{H}_k$ là đồ thị siêu lập phương (hypercube) $k$ chiều:</p>' +
            '<ol>' +
            '<li>Có tổng cộng $2^k$ đỉnh (mỗi đỉnh là 1 vector nhị phân độ dài $k$).</li>' +
            '<li>Từ mỗi đỉnh $\\mathbf{u}$, muốn tạo vector khác đúng $1$ bit, ta có đúng $k$ cách chọn vị trí bit để đảo (vậy mỗi đỉnh có bậc $k$).</li>' +
            '<li>Theo bổ đề bắt tay (mỗi cặp không thứ tự $\\{\\mathbf{u}, \\mathbf{v}\\}$ bị đếm đúng 2 lần ở hai đầu), số cặp có $d_H = 1$ là: $$N_{d_H=1} = \\frac{2^k \\cdot k}{2} = \\mathbf{k \\cdot 2^{k-1}}$$</li>' +
            '</ol>' +
            '<p><em>Kiểm tra nhanh:</em> $k=2$ (hình vuông): $2\\cdot 2^1 = 4$ cạnh; $k=3$ (lập phương): $3\\cdot 2^2 = 12$ cạnh; $k=4$: $4\\cdot 2^3 = 32$ cạnh.</p></div>' +
            '<h3>Gán nhãn nhị phân (Binary Labelling) &amp; Dạng sóng truyền</h3>' +
            '<p>Ánh xạ <strong>gán nhãn nhị phân</strong> là một phép <strong>song ánh 1–1</strong> $e : \\mathbb{H}_k \\leftrightarrow \\mathcal{M}$. Vì phép ánh xạ này hoàn toàn tất định ở cả máy phát ($e$) lẫn máy thu ($e^{-1}$), nó <strong>không bao giờ tự sinh ra lỗi</strong>. Tuy nhiên, <em>cách</em> gán nhãn (ví dụ Gray vs tự nhiên) sẽ quyết định số bit sai trung bình (BER) mỗi khi bộ giải điều chế nhầm một ký hiệu sang ký hiệu bên cạnh!</p>' +
            '<p>Tín hiệu liên tục thực sự phát lên kênh là chuỗi ghép nối các dạng sóng dịch đi từng chu kỳ $T$: $$s(t) = \\sum_{n=0}^{\\infty} s_{T[n]}(t - nT), \\qquad s_{T[n]}(t) = e(\\mathbf{u}_T[n]) \\in \\mathcal{M}$$</p>'
        },
        {
          id: '3.8',
          title: '3.8–3.9 Các dạng sóng điều chế kinh điển (NRZ, RZ, PAM, ASK, PSK, FSK)',
          summary: 'Phân loại rõ băng tần cơ sở ($f_0=0$) vs thông dải ($f_0 \\neq 0$), tuyến tính vs phi tuyến, và đặc trưng biên độ/pha/tần số của từng dạng sóng.',
          contentHtml:
            '<p>Dựa trên việc có dùng sóng mang cao tần hay không và đại lượng nào của sóng mang biến đổi theo dữ liệu, ta có bảng phân loại tổng thể sau:</p>' +
            '<div class="table-wrap"><table class="data-table"><thead><tr><th>Phương pháp</th><th>Nhóm &amp; Tuyến tính?</th><th>Biểu thức tín hiệu trên $[0, T]$</th><th>Đặc trưng cần nhớ</th></tr></thead><tbody>' +
            '<tr><td><strong>Unipolar NRZ</strong></td><td>Băng cơ sở ($f_0=0$)</td><td>$s_1 = V P_T(t),\\ s_2 = 0$</td><td>Có thành phần DC khác 0; đơn giản nhưng tốn công suất.</td></tr>' +
            '<tr><td><strong>Bipolar NRZ (2-PAM)</strong></td><td>Băng cơ sở ($f_0=0$), Tuyến tính</td><td>$s_1 = +V P_T(t),\\ s_2 = -V P_T(t)$</td><td>Đối cực, không DC ($\\mu=0$), tối ưu SNR băng cơ sở.</td></tr>' +
            '<tr><td><strong>RZ (Return-to-Zero)</strong></td><td>Băng cơ sở ($f_0=0$)</td><td>Xung chỉ rộng $T/2$ rồi về $0$</td><td>Dễ khôi phục đồng hồ nhưng tốn băng thông gấp đôi NRZ.</td></tr>' +
            '<tr><td><strong>$m$-PAM</strong></td><td>Băng cơ sở ($f_0=0$), Tuyến tính</td><td>$s_i(t) = a_i P_T(t)$ ($m$ mức)</td><td>Không gian 1D; tăng $m$ tăng tốc độ nhưng tăng BER.</td></tr>' +
            '<tr><td><strong>$m$-ASK</strong></td><td>Thông dải ($f_0\\neq 0$), Tuyến tính</td><td>$A_i P_T(t)\\cos(2\\pi f_0 t)$</td><td>Thay đổi biên độ; rất nhạy với nhiễu/fading biên độ.</td></tr>' +
            '<tr><td><strong>$m$-PSK</strong></td><td>Thông dải ($f_0\\neq 0$), Tuyến tính*</td><td>$A P_T(t)\\cos(2\\pi f_0 t + \\phi_i)$</td><td>Đường bao <strong>hằng số</strong> (tốt cho mạch khuếch đại phi tuyến); 2D khi $m\\ge 4$.</td></tr>' +
            '<tr><td><strong>$m$-FSK</strong></td><td>Thông dải ($f_0\\neq 0$), <strong>Phi tuyến</strong></td><td>$A P_T(t)\\cos(2\\pi f_i t)$</td><td>$m$ tần số trực giao; không gian $m$ chiều; tốn băng thông nhưng bền nhiễu.</td></tr>' +
            '</tbody></table></div>' +
            '<p><em>(*) Ghi chú:</em> $m$-PSK có thể biểu diễn tuyến tính qua tổ hợp cầu phương $I\\cos + Q\\sin$ với biên độ $I, Q$ đổi theo ký hiệu.</p>' +
            '<div class="method-box"><div class="box-title">🧭 Mẹo nhận diện nhanh dạng điều chế trong câu hỏi trắc nghiệm</div>' +
            '<ul>' +
            '<li>Không có $\\cos(2\\pi f_0 t)$ / $\\sin(2\\pi f_0 t)$ → <strong>Băng tần cơ sở</strong> (NRZ, RZ, Manchester, PAM).</li>' +
            '<li>Có sóng mang cố định $f_0$, hệ số trước $\\cos$ đổi mức → <strong>ASK</strong> (nếu 2 mức $\\{0, A\\}$ gọi là <strong>OOK</strong>; nếu $\\{\\pm A\\}$ gọi là <strong>2-ASK đối cực</strong> — trùng BPSK!).</li>' +
            '<li>Có sóng mang $f_0$, biên độ $A$ cố định, góc pha $\\phi_i$ đổi → <strong>PSK</strong>.</li>' +
            '<li>Tần số $f_i$ đổi theo ký hiệu → <strong>FSK</strong> (chú ý: <strong>FSK là điều chế phi tuyến</strong>, khác với PAM/ASK/PSK/QAM).</li>' +
            '</ul></div>'
        }
      ]
    },
    {
      id: 4,
      title: 'Chương 4. Không gian tín hiệu',
      description: 'Quá trình dừng & ergodic, mô hình kênh AWGN, cơ sở trực chuẩn, thuật toán Gram–Schmidt kèm ví dụ hoàn chỉnh và phản ví dụ thứ tự, chứng minh Định lý 4.1 bảo toàn năng lượng/khoảng cách và cách tính $E_s, E_b$.',
      subsections: [
        {
          id: '4.1',
          title: '4.1–4.2 Quá trình Ergodic & Mô hình kênh AWGN',
          summary: 'Phân biệt dừng vs ergodic ($\\overline{X}_n = \\overline{X}$), 3 tính chất của kênh AWGN, ý nghĩa $N_0/2$ (hai phía) vs $N_0$ (một phía) và Định lý giới hạn trung tâm.',
          contentHtml:
            '<p>Một quá trình ngẫu nhiên $X(t)$ gồm vô số hiện thực (sample paths) $x_k(t)$. Trong thực tế phòng thí nghiệm hay bộ thu, ta chỉ quan sát được <strong>duy nhất một hiện thực</strong> theo thời gian — nên cần tính chất <strong>ergodic</strong> để thay trung bình tập hợp (ensemble average) bằng trung bình thời gian (time average):</p>' +
            '<div class="table-wrap"><table class="data-table"><thead><tr><th>Khái niệm</th><th>Phát biểu toán học</th><th>Ghi chú quan trọng</th></tr></thead><tbody>' +
            '<tr><td><strong>Dừng nghiêm ngặt / rộng (WSS)</strong></td><td>$\\mathbb{E}[X(t)] = \\mu$ và $R_X(t, t+\\tau) = R_X(\\tau)$</td><td>Đặc trưng thống kê không thay đổi khi dịch thời gian.</td></tr>' +
            '<tr><td><strong>Ergodic (về trung bình &amp; tương quan)</strong></td><td>$\\lim_{T\\to\\infty}\\frac{1}{T}\\int_0^T x_k(t)\\,dt = \\mathbb{E}[X(t)]$</td><td><strong>Ergodic $\\implies$ Dừng</strong>, nhưng ngược lại <strong>không phải lúc nào cũng đúng!</strong></td></tr>' +
            '</tbody></table></div>' +
            '<p><em>Phản ví dụ kinh điển (Dừng nhưng KHÔNG Ergodic):</em> Xét $X(t) = A$ là hằng số ngẫu nhiên ($A = +1$ với xác suất $0.5$, $A = -1$ với xác suất $0.5$). Mọi hiện thực đều phẳng nên thống kê không đổi theo $t$ (dừng), nhưng trung bình thời gian của hiện thực $A=+1$ luôn bằng $+1$, khác kỳ vọng tập hợp $\\mathbb{E}[X]=0$!</p>' +
            '<h3>Mô hình kênh AWGN (Additive White Gaussian Noise)</h3>' +
            '<p>Đây là mô hình chuẩn nhất để thiết kế bộ thu tối ưu trong toàn bộ giáo trình IT4593:</p>' +
            '<ol>' +
            '<li><strong>Additive (Cộng &amp; tuyến tính lý tưởng):</strong> $H(f) = 1$, tín hiệu thu là tổng đơn giản $r(t) = s(t) + n(t)$ (nhiễu độc lập với $s(t)$).</li>' +
            '<li><strong>White (Trắng):</strong> Mật độ phổ công suất <strong>hai phía</strong> phẳng đều trên toàn bộ trục tần số âm và dương: $$G_n(f) = \\frac{N_0}{2}\\;[\\mathrm{W/Hz}], \\qquad \\forall f \\in (-\\infty, +\\infty) \\iff R_n(\\tau) = \\frac{N_0}{2}\\delta(\\tau)$$ Công suất nhiễu đi lọt qua bộ lọc thông thấp/thông dải có băng thông dương $B$ [Hz] (chiếm tổng độ rộng $2B$ trên trục hai phía!) là: $$N = \\int_{-B}^{B} \\frac{N_0}{2}\\,df = N_0 B = kTB\\;[\\mathrm{W}]$$</li>' +
            '<li><strong>Gaussian:</strong> Theo <strong>Định lý giới hạn trung tâm (CLT)</strong>, nhiễu nhiệt là tổng hợp chuyển động nhiệt hỗn loạn của hàng tỷ electron độc lập trong điện trở/linh kiện, nên biên độ nhiễu tại mọi thời điểm tuân theo phân phối chuẩn $\\mathcal{N}(0, \\sigma^2)$ và có tính dừng, ergodic.</li>' +
            '</ol>' +
            '<div class="callout warning"><span class="callout-title">Cẩn thận nhầm lẫn giữa PSD hai phía $N_0/2$ và một phía $N_0$</span>' +
            'Mật độ phổ công suất <strong>hai phía</strong> (vẽ cả $f < 0$ lẫn $f > 0$) luôn bằng <strong>$N_0 / 2$</strong>; mật độ phổ công suất <strong>một phía</strong> (chỉ vẽ $f \\ge 0$) bằng <strong>$N_0 = kT$</strong>. Khi tính công suất nhiễu trong băng thông dương $B$, tích phân trên cả âm lẫn dương cho ra đúng $N = 2B \\cdot \\frac{N_0}{2} = N_0 B$.</div>'
        },
        {
          id: '4.3',
          title: '4.3–4.4 Cơ sở trực chuẩn & Thuật toán Gram–Schmidt',
          summary: 'Định nghĩa cơ sở trực chuẩn $\\mathcal{B}$, thuật toán Gram–Schmidt chi tiết từng bước, ví dụ tính tay hoàn chỉnh kiểu đề thi CK và phản ví dụ chứng minh cơ sở phụ thuộc thứ tự.',
          contentHtml:
            '<p>Không gian tín hiệu $\\mathcal{S} = \\mathrm{span}(\\mathcal{M})$ là tập tất cả các tổ hợp tuyến tính của các dạng sóng $\\mathcal{M} = \\{s_1(t),\\dots,s_m(t)\\}$. Hệ gồm $d$ hàm $\\mathcal{B} = \\{b_1(t),\\dots,b_d(t)\\}$ được gọi là <strong>cơ sở trực chuẩn</strong> của $\\mathcal{S}$ nếu vừa sinh ra toàn bộ $\\mathcal{S}$, vừa thỏa:</p>' +
            '<p>$$\\langle b_j, b_i \\rangle = \\int_{0}^{T} b_j(t)b_i(t)\\,dt = \\delta_{ji} = \\begin{cases} 1, & j=i\\;(\\text{chuẩn hóa đơn vị}) \\\\ 0, & j\\neq i\\;(\\text{trực giao đôi một}) \\end{cases}$$</p>' +
            '<div class="callout formula"><span class="callout-title">Quy trình Thuật toán Gram–Schmidt (Dạng bài chắc chắn có trong tự luận CK!)</span>' +
            '<ol>' +
            '<li><strong>Khởi tạo ($i=1$):</strong> Tính năng lượng $E_{s_1} = \\int_0^T s_1^2(t)\\,dt$. Đặt $b_1(t) = \\frac{s_1(t)}{\\sqrt{E_{s_1}}}$. (Nếu $s_1 \\equiv 0$ thì bỏ qua để lấy tín hiệu khác 0 đầu tiên).</li>' +
            '<li><strong>Với mỗi tín hiệu $s_i(t)$ ($i=2,\\dots,m$):</strong> Tính các hình chiếu lên toàn bộ hàm cơ sở hiện có: $s_{ij} = \\int_0^T s_i(t)b_j(t)\\,dt$ ($j=1,\\dots,d_{\\text{hiện}}$).</li>' +
            '<li><strong>Trừ hình chiếu để lấy phần dư trực giao:</strong> $g_i(t) = s_i(t) - \\sum_{j=1}^{d_{\\text{hiện}}} s_{ij}b_j(t)$.</li>' +
            '<li><strong>Kiểm tra:</strong> Nếu $g_i(t) \\not\\equiv 0$, tính $E_{g_i} = \\int_0^T g_i^2(t)\\,dt$ và kết nạp $b_{\\text{mới}}(t) = \\frac{g_i(t)}{\\sqrt{E_{g_i}}}$. Nếu $g_i(t) \\equiv 0$, bỏ qua (không tăng số chiều $d$).</li>' +
            '</ol></div>' +
            '<div class="worked-example"><div class="box-title">💡 Ví dụ mẫu hoàn chỉnh: Gram–Schmidt cho 3 xung chữ nhật trên $[0, 3]$</div>' +
            '<p>Cho $s_1(t) = P_{[0,2]}(t)$, $s_2(t) = P_{[1,3]}(t)$, $s_3(t) = -P_{[0,1]}(t) + P_{[2,3]}(t)$.</p>' +
            '<ol>' +
            '<li>$E_{s_1} = \\int_0^2 1^2\\,dt = 2 \\implies b_1(t) = \\frac{1}{\\sqrt{2}}P_{[0,2]}(t)$. Tọa độ $\\mathbf{s}_1 = (\\sqrt{2},\\, 0)^T$.</li>' +
            '<li>Chiếu $s_2$ lên $b_1$: $s_{21} = \\int_1^2 1 \\cdot \\frac{1}{\\sqrt{2}}\\,dt = \\frac{1}{\\sqrt{2}}$.<br>Phần dư: $g_2(t) = s_2(t) - \\frac{1}{2}P_{[0,2]}(t) = -\\frac{1}{2}P_{[0,1]}(t) + \\frac{1}{2}P_{[1,2]}(t) + 1\\cdot P_{[2,3]}(t)$.<br>Năng lượng phần dư: $E_{g_2} = \\frac{1}{4}(1) + \\frac{1}{4}(1) + 1^2(1) = \\frac{3}{2} \\implies \\sqrt{E_{g_2}} = \\sqrt{\\frac{3}{2}}$.<br>Vậy $b_2(t) = \\sqrt{\\frac{2}{3}}g_2(t)$, và tọa độ $\\mathbf{s}_2 = \\left(\\frac{1}{\\sqrt{2}},\\, \\sqrt{\\frac{3}{2}}\\right)^T$.</li>' +
            '<li>Xét $s_3(t)$: nhận xét nhanh $s_3(t) = s_2(t) - s_1(t)$! Do đó $g_3(t) \\equiv 0$ (phụ thuộc tuyến tính), số chiều vẫn là <strong>$d = 2$</strong> và $\\mathbf{s}_3 = \\mathbf{s}_2 - \\mathbf{s}_1 = \\left(-\\frac{1}{\\sqrt{2}},\\, \\sqrt{\\frac{3}{2}}\\right)^T$!</li>' +
            '</ol>' +
            '<p><em>Kiểm chứng bằng Bảo toàn năng lượng:</em> $\\|\\mathbf{s}_2\\|^2 = \\frac{1}{2}+\\frac{3}{2}=2 = E_{s_2}$ ✓, $\\|\\mathbf{s}_3\\|^2 = \\frac{1}{2}+\\frac{3}{2}=2 = E_{s_3}$ ✓.</p></div>' +
            '<div class="callout errata"><span class="callout-title">Phản ví dụ kinh điển (Quiz 2025.1 Ch.11 Q6 &amp; CK 2023.2 #3e7f3d)</span>' +
            'Đảo thứ tự tín hiệu đầu vào trong Gram–Schmidt <strong>CHO MỘT CƠ SỞ TRỰC CHUẨN KHÁC</strong>! Ví dụ trong $\\mathbb{R}^2$, với $\\mathbf{s}_1=(1,0),\\ \\mathbf{s}_2=(1,1)$:<br>' +
            '• Thứ tự $(\\mathbf{s}_1, \\mathbf{s}_2) \\implies \\mathbf{b}_1 = (1,0),\\ \\mathbf{b}_2 = (0,1)$.<br>' +
            '• Thứ tự $(\\mathbf{s}_2, \\mathbf{s}_1) \\implies \\mathbf{b}_1\' = \\left(\\frac{1}{\\sqrt{2}}, \\frac{1}{\\sqrt{2}}\\right),\\ \\mathbf{b}_2\' = \\left(\\frac{1}{\\sqrt{2}}, -\\frac{1}{\\sqrt{2}}\\right)$.<br>' +
            'Hai cơ sở khác nhau (chúng là phép quay trực giao của nhau) nhưng <strong>số chiều $d$</strong>, <strong>không gian sinh $\\mathcal{S}$</strong> và <strong>mọi khoảng cách/góc/BER/SER đều bất biến!</strong></div>'
        },
        {
          id: '4.5',
          title: '4.5–4.9 Rời rạc hóa, Định lý bảo toàn năng lượng & Năng lượng $E_s, E_b$',
          summary: 'Ánh xạ $a(t)\\leftrightarrow\\mathbf{a}\\in\\mathbb{R}^d$, chứng minh đầy đủ Định lý 4.1, công thức $E_s, E_b$, mẹo tích phân sóng mang và phép kiểm tra nhanh chống tính sai.',
          contentHtml:
            '<p>Với một cơ sở trực chuẩn $\\mathcal{B} = \\{b_1(t),\\dots,b_d(t)\\}$ của $\\mathcal{S}$, mỗi tín hiệu $s_i(t) \\in \\mathcal{S}$ tương ứng 1–1 với vector tọa độ $\\mathbf{s}_i = (s_{i1},\\dots,s_{id})^T \\in \\mathbb{R}^d$ thông qua hai công thức song hành (Phân tích &amp; Tổng hợp):</p>' +
            '<p>$$s_{ij} = \\int_0^T s_i(t)b_j(t)\\,dt \\qquad \\Longleftrightarrow \\qquad s_i(t) = \\sum_{j=1}^d s_{ij}\\,b_j(t)$$</p>' +
            '<div class="derivation-box"><div class="box-title">📐 Chứng minh Định lý 4.1 (Bảo toàn tích vô hướng, năng lượng &amp; khoảng cách Euclid)</div>' +
            '<p>Cho hai tín hiệu bất kỳ $a(t) = \\sum_{j=1}^d a_j b_j(t)$ và $c(t) = \\sum_{k=1}^d c_k b_k(t)$ trong $\\mathcal{S}$:</p>' +
            '<p>$$\\int_0^T a(t)c(t)\\,dt = \\int_0^T \\left(\\sum_{j=1}^d a_j b_j(t)\\right)\\left(\\sum_{k=1}^d c_k b_k(t)\\right)dt = \\sum_{j=1}^d \\sum_{k=1}^d a_j c_k \\underbrace{\\int_0^T b_j(t)b_k(t)\\,dt}_{\\delta_{jk}} = \\sum_{j=1}^d a_j c_j = \\langle \\mathbf{a}, \\mathbf{c}\\rangle$$</p>' +
            '<ul>' +
            '<li>Chọn $c(t) = a(t)$ ta được <strong>bảo toàn năng lượng:</strong> $E_a = \\int_0^T a^2(t)\\,dt = \\|\\mathbf{a}\\|^2 = \\sum_{j=1}^d a_j^2$.</li>' +
            '<li>Chọn $a(t) = c(t) = s_i(t) - s_k(t)$ ta được <strong>bảo toàn khoảng cách:</strong> $\\int_0^T (s_i(t)-s_k(t))^2\\,dt = \\|\\mathbf{s}_i - \\mathbf{s}_k\\|^2$.</li>' +
            '</ul></div>' +
            '<h3>Năng lượng trung bình ký hiệu ($E_s$) &amp; mỗi bit ($E_b$)</h3>' +
            '<p>Với nguồn nhị phân lý tưởng (mọi ký hiệu đồng xác suất $P(\\mathbf{s}_i) = 1/m$, mỗi ký hiệu mang $k = \\log_2 m$ bit):</p>' +
            '<div class="callout formula"><span class="callout-title">Công thức tính $E_s$ và $E_b$</span>$$E_s = \\frac{1}{m}\\sum_{i=1}^m E_{s_i} = \\frac{1}{m}\\sum_{i=1}^m \\|\\mathbf{s}_i\\|^2, \\qquad E_b = \\frac{E_s}{k} = \\frac{E_s}{\\log_2 m}$$</div>' +
            '<p><em>Trường hợp tổng quát không đồng xác suất:</em> $E_s = \\sum_{i=1}^m \\Pr(\\mathbf{s}_i)\\|\\mathbf{s}_i\\|^2$.</p>' +
            '<div class="method-box"><div class="box-title">🧭 Mẹo tích phân sóng mang &amp; Kiểm chứng tự luận Chương 4</div>' +
            '<ul>' +
            '<li>Nếu $2f_0 T \\in \\mathbb{Z}^+$ (hoặc $f_0 \\gg 1/T$), bỏ qua phần đuôi tần số $2f_0$ vì tích phân xấp xỉ $0$: $$\\int_0^T \\cos^2(2\\pi f_0 t)\\,dt = \\int_0^T \\sin^2(2\\pi f_0 t)\\,dt = \\frac{T}{2}, \\qquad \\int_0^T \\cos(2\\pi f_0 t)\\sin(2\\pi f_0 t)\\,dt = 0$$ Vậy cặp hàm cơ sở trực chuẩn thông dải chuẩn là $b_1(t) = \\sqrt{\\frac{2}{T}}\\cos(2\\pi f_0 t)$ và $b_2(t) = \\sqrt{\\frac{2}{T}}\\sin(2\\pi f_0 t)$.</li>' +
            '<li><strong>Mẹo tự chấm điểm sau khi làm Gram–Schmidt:</strong> Luôn kiểm tra nhanh 2 điều: (1) $\\sum_j s_{ij}^2$ có đúng bằng $E_{s_i} = \\int_0^T s_i^2(t)\\,dt$? (2) $\\langle \\mathbf{s}_i, \\mathbf{s}_k \\rangle$ có đúng bằng $\\int_0^T s_i(t)s_k(t)\\,dt$? Nếu khớp cả hai, bài làm của bạn chắc chắn đúng 100%!</li>' +
            '</ul></div>'
        }
      ]
    }
  ]);
})();
