/* =========================================================
   Detailed Lecture Theory: Chapters 9 - 12 (IT4593)
   Textbook-grade derivations, worked examples & exam recipes
   ========================================================= */
(function () {
  window.KTTT_DATA.registerChapters([
    {
      id: 9,
      title: 'Chương 9. Nhiễu liên kí hiệu (ISI)',
      description: 'Nguyên lý bất định thời gian–tần số, phân tách đầu ra bộ lọc phối hợp, chứng minh tiêu chuẩn Nyquist bằng công thức tổng Poisson (3 trường hợp $f_{\\max}$), bộ lọc LPF lý tưởng, Raised Cosine (RC) vs Root Raised Cosine (RRC).',
      subsections: [
        {
          id: '9.1',
          title: '9.1 Tín hiệu hữu hạn thời gian vs Phổ hữu hạn & Nguyên nhân ISI',
          summary: 'Nguyên lý bất định Fourier, cơ chế vật lý gây chồng lấn ký hiệu (ISI) khi băng thông kênh truyền bị giới hạn và lý do không thể dùng xung chữ nhật trong kênh băng hẹp.',
          contentHtml:
            '<p>Ở các Chương 4–6, ta giả thiết kênh truyền lý tưởng có băng thông vô hạn ($H(f)=1,\\ \\forall f$) nên các xung chữ nhật trên $[0, T]$ giữ nguyên hình dáng gọn gàng, không bao giờ tràn sang chu kỳ lân cận. Trong thực tế, <strong>mọi kênh truyền vật lý đều có băng thông hữu hạn</strong> (dây đồng, cáp quang, quy định phổ tần vô tuyến).</p>' +
            '<div class="callout theorem"><span class="callout-title">Nguyên lý bất định Thời gian – Tần số (Heisenberg / Fourier)</span>' +
            'Một tín hiệu khác $0$ <strong>không thể đồng thời</strong> bị giới hạn nghiêm ngặt trong miền thời gian ($p(t)=0$ khi $|t|>T_0$) lẫn giới hạn nghiêm ngặt trong miền tần số ($P(f)=0$ khi $|f|>B$). Định lượng: $\\Delta t \\cdot \\Delta f \\ge \\frac{1}{4\\pi}$ — ép xung càng gọn theo thời gian thì phổ càng trải rộng theo tần số và ngược lại!</div>' +
            '<h3>Cơ chế vật lý sinh ra Nhiễu liên ký hiệu (ISI — Inter-Symbol Interference)</h3>' +
            '<p>Khi ta lọc xung chữ nhật qua một bộ lọc thông thấp có băng thông giới hạn $B$ (tức nhân phổ với $\\mathrm{rect}(f/(2B))$), trong miền thời gian xung bị <strong>tích chập với hàm $\\mathrm{sinc}(2Bt)$</strong>. Kết quả là mỗi ký hiệu bị "giãn đuôi" dao động vô hạn về cả quá khứ lẫn tương lai! Tại thời điểm lấy mẫu của ký hiệu thứ $n$, giá trị đo được bị cộng dồn thêm đuôi của hàng loạt ký hiệu trước ($n-1, n-2,\\dots$) và sau ($n+1, n+2,\\dots$). Hiện tượng chồng lấn đó chính là <strong>ISI</strong> — ngay cả khi <em>không hề có nhiễu nhiệt AWGN</em>, ISI vẫn có thể làm sai lệch hoàn toàn quyết định ở máy thu!</p>' +
            '<div class="callout warning"><span class="callout-title">Bản chất khắc phục ISI của Nyquist</span>' +
            'Vì xung bị giới hạn băng thông <em>bắt buộc</em> phải có đuôi kéo dài vô hạn theo thời gian, ta <strong>không thể</strong> ép đuôi bằng $0$ ở mọi $t$. Giải pháp thiên tài của Nyquist là: <em>chấp nhận đuôi dao động khác 0 ở các thời điểm trung gian, miễn sao nó đi qua đúng giá trị $0$ tại tất cả các mốc lấy mẫu $t = t_0 + iT$ ($i \\neq 0$)!</em></div>'
        },
        {
          id: '9.2',
          title: '9.2 Phân tách đầu ra bộ lọc phối hợp thành Tín hiệu mong muốn + ISI',
          summary: 'Biểu diễn toán học $x(t)=p(t)*q(t)$, phân tách $\\rho[n]$ thành ký hiệu mong muốn + ISI tiền thân/hậu thân + nhiễu và kiểm tra xung hữu hạn trên $[0, T]$.',
          contentHtml:
            '<p>Xét mô hình truyền thông băng cơ sở tuyến tính tổng quát qua kênh lý tưởng: phát $s(t) = \\sum_{k=-\\infty}^{\\infty} a[k]p(t - kT)$, qua bộ lọc thu có đáp ứng xung $q(t)$ (kênh có đáp ứng $c(t)$ thì gộp $x(t) = p(t) * c(t) * q(t)$). Đầu ra bộ lọc thu trước khi lấy mẫu là:</p>' +
            '<p>$$y(t) = \\sum_{k=-\\infty}^{\\infty} a[k]\\,x(t - kT) + \\tilde{n}(t), \\qquad x(t) = (p * q)(t) \\xleftrightarrow{\\mathcal{F}} X(f) = P(f)Q(f)$$</p>' +
            '<p>Lấy mẫu đồng bộ tại các thời điểm $t_n = t_0 + nT$ ($n\\in\\mathbb{Z}$), đặt $i = n - k$ (suy ra $k = n - i$) và ký hiệu $x[i] = x(t_0 + iT)$:</p>' +
            '<div class="callout formula"><span class="callout-title">Phân tách đầu ra bộ lọc thu tại thời điểm $t_n = t_0 + nT$</span>' +
            '$$\\rho[n] = y(t_0 + nT) = \\underbrace{x[0]\\,a[n]}_{\\text{Tín hiệu mong muốn}} + \\underbrace{\\sum_{i=1}^{\\infty} x[i]\\,a[n-i]}_{\\text{ISI từ ký hiệu quá khứ (tiền thân)}} + \\underbrace{\\sum_{i=-\\infty}^{-1} x[i]\\,a[n-i]}_{\\text{ISI từ ký hiệu tương lai (hậu thân)}} + \\tilde{n}[n]$$</div>' +
            '<div class="worked-example"><div class="box-title">💡 Kiểm chứng: Xung chữ nhật hữu hạn $[0, T]$ có tự triệt tiêu ISI không?</div>' +
            '<p>Cho xung phát $p(t) = P_T(t)$ trên $[0, T]$ và bộ lọc phối hợp $q(t) = p(T - t) = P_T(t)$ trên $[0, T]$. Tích chập $x(t) = (p * q)(t)$ là <strong>tam giác cân trên $[0, 2T]$</strong> có đỉnh $x(T) = T$ và bằng $0$ tại mọi $t \\le 0$ lẫn $t \\ge 2T$.</p>' +
            '<p>Chọn mốc lấy mẫu $t_0 = T$: $x[0] = x(T) = T$ (khác $0$), còn với mọi $i \\neq 0$ thì $t = (1+i)T$ rơi vào $0, 2T, -T, 3T,\\dots$ đều cho <strong>$x[i] = 0$!</strong> Vậy xung hữu hạn trên $[0, T]$ triệt tiêu ISI hoàn hảo — nhưng phải trả giá bằng phổ $\\mathrm{sinc}^2(fT)$ kéo dài vô hạn.</p></div>'
        },
        {
          id: '9.3',
          title: '9.3 Tiêu chuẩn Nyquist triệt tiêu ISI (Miền thời gian & Miền tần số)',
          summary: 'Chứng minh điều kiện tần số $\\sum_n X(f-n/T)=Te^{-j2\\pi f t_0}$ bằng công thức tổng Poisson và phân tích chi tiết 3 trường hợp theo $f_{\\max}$.',
          contentHtml:
            '<p>Từ biểu thức phân tách ở Mục 9.2, để thành phần ISI triệt tiêu tuyệt đối với <em>mọi</em> chuỗi ký hiệu ngẫu nhiên $a[n]$ (sau khi chuẩn hóa hệ số khuếch đại $x(t_0) = 1$), điều kiện cần và đủ là:</p>' +
            '<div class="callout theorem"><span class="callout-title">Tiêu chuẩn Nyquist không có ISI (Hai dạng tương đương)</span>' +
            '<ul>' +
            '<li><strong>Miền thời gian:</strong> $x(t_0 + iT) = \\delta[i] = \\begin{cases} 1, & i = 0 \\\\ 0, & i \\neq 0 \\end{cases}$</li>' +
            '<li><strong>Miền tần số:</strong> $\\displaystyle \\sum_{n=-\\infty}^{\\infty} X\\!\\left(f - \\frac{n}{T}\\right) = T\\,e^{-j2\\pi f t_0},\\; \\forall f \\in \\mathbb{R}$ (với $t_0 = 0$: $\\sum_{n=-\\infty}^{\\infty} X\\!\\left(f - \\frac{n}{T}\\right) = T$).</li>' +
            '</ul></div>' +
            '<div class="derivation-box"><div class="box-title">📐 Chứng minh tương đương miền thời gian ↔ tần số (Công thức tổng Poisson)</div>' +
            '<p>Lấy mẫu tín hiệu $x_s(t) = x(t)\\sum_{i=-\\infty}^{\\infty} \\delta(t - t_0 - iT)$. Do $x(t_0 + iT) = \\delta[i]$, chỉ còn lại đúng <strong>một xung Dirac duy nhất</strong> tại $t = t_0$:</p>' +
            '<p>$$x_s(t) = \\delta(t - t_0) \\xleftrightarrow{\\mathcal{F}} X_s(f) = e^{-j2\\pi f t_0}$$</p>' +
            '<p>Mặt khác, dùng biến đổi Fourier của chuỗi xung Dirac dịch $t_0$ (như đã chứng minh ở Mục 2.1): $X_s(f) = \\frac{1}{T}\\sum_{n=-\\infty}^{\\infty} X\\!\\left(f - \\frac{n}{T}\\right)e^{-j2\\pi n t_0/T}$. Với $t_0 = 0$ (xung đối xứng không trễ), cân bằng hai vế cho ngay:</p>' +
            '<p>$$\\sum_{n=-\\infty}^{\\infty} X\\!\\left(f - \\frac{n}{T}\\right) = T, \\qquad \\forall f \\in \\mathbb{R}$$</p>' +
            '<p><em>Ý nghĩa hình học cực dễ hiểu:</em> Cắt phổ $X(f)$ thành các dải rộng $1/T$ rồi xếp chồng lên nhau trên đoạn $[-\\frac{1}{2T}, +\\frac{1}{2T}]$. Tiêu chuẩn Nyquist thỏa mãn khi và chỉ khi <strong>tổng chiều cao sau khi xếp chồng bằng phẳng tuyệt đối ở độ cao $T$!</strong></p></div>' +
            '<h3>Phân tích 3 trường hợp theo tần số cực đại $f_{\\max}$ của $X(f)$</h3>' +
            '<div class="table-wrap"><table class="data-table"><thead><tr><th>Quan hệ $f_{\\max}$ với $\\frac{1}{2T}$</th><th>Hình dạng bản sao dịch $1/T$</th><th>Kết luận về ISI</th></tr></thead><tbody>' +
            '<tr><td><strong>$f_{\\max} < \\frac{1}{2T}$</strong></td><td>Tách rời nhau, xuất hiện <em>khoảng trống</em> mà tổng $= 0 \\neq T$.</td><td><strong>KHÔNG THỂ triệt tiêu ISI</strong> (chắc chắn có ISI!).</td></tr>' +
            '<tr><td><strong>$f_{\\max} = \\frac{1}{2T}$</strong></td><td>Vừa khít chạm biên nhau, không chồng lấn.</td><td>Nghiệm <strong>duy nhất</strong>: LPF lý tưởng $X(f) = T\\,\\mathrm{rect}(fT) \\iff x(t) = \\mathrm{sinc}(t/T)$.</td></tr>' +
            '<tr><td><strong>$f_{\\max} > \\frac{1}{2T}$</strong></td><td>Các bản sao chồng lấn tại dải chuyển tiếp.</td><td><strong>Vô số nghiệm</strong> (VD: Raised Cosine) có phần sườn <em>đối xứng lẻ</em> quanh $(\\frac{1}{2T}, \\frac{T}{2})$!</td></tr>' +
            '</tbody></table></div>' +
            '<div class="method-box"><div class="box-title">🧭 Mẹo kiểm tra nhanh đồ thị phổ $X(f)$ có thỏa Nyquist hay không (hay thi!)</div>' +
            'Kiểm tra 3 dấu hiệu trên đoạn $[0, 1/T]$: (1) Nếu phổ bằng $0$ ở toàn bộ vùng quanh $f = \\frac{1}{2T}$ (tức $f_{\\max} < \\frac{1}{2T}$) → <strong>LOẠI (có ISI)</strong>; (2) Giá trị tại điểm giữa phải là $X\\!\\left(\\frac{1}{2T}\\right) = \\frac{T}{2}$; (3) Với mọi độ lệch $\\Delta f$: $X\\!\\left(\\frac{1}{2T}-\\Delta f\\right) + X\\!\\left(\\frac{1}{2T}+\\Delta f\\right) = T$ (ví dụ phổ hình <strong>hình thang cân</strong> với góc trên tại $\\frac{1-\\alpha}{2T}$ và chân dưới tại $\\frac{1+\\alpha}{2T}$ cũng thỏa Nyquist hoàn hảo!).</div>'
        },
        {
          id: '9.4',
          title: '9.4 Bộ lọc Thông thấp lý tưởng, Raised Cosine (RC) & Root Raised Cosine (RRC)',
          summary: 'Biểu thức phổ/thời gian của LPF lý tưởng, RC và RRC, chứng minh vì sao 1 bộ lọc RRC KHÔNG thỏa Nyquist nhưng cặp 2 RRC lại thỏa và minh họa biểu đồ mắt.',
          visualizerId: 'nyquist_eye',
          contentHtml:
            '<p>Mặc dù xung $\\mathrm{sinc}(t/T)$ (hệ số uốn $\\alpha = 0$) đạt băng thông băng cơ sở tối thiểu $B_{\\min} = \\frac{1}{2T}$, nó không thể dùng trong thực tế vì 3 lý do: (1) Không nhân quả và sườn cắt thẳng đứng vô hạn; (2) Đuôi suy giảm rất chậm theo $1/|t|$ (chuỗi $\\sum 1/n$ phân kỳ!), chỉ cần lệch nhẹ đồng hồ lấy mẫu (jitter) là ISI cộng dồn rất lớn!</p>' +
            '<h3>1. Bộ lọc Cos nâng (Raised Cosine — RC)</h3>' +
            '<p>Bằng cách đánh đổi thêm một phần băng thông dư $\\alpha \\in [0, 1]$ (<strong>hệ số uốn / roll-off factor</strong>), ta làm tròn sườn cắt theo hàm cosine để băng thông băng cơ sở trở thành $B = \\frac{1 + \\alpha}{2T}$:</p>' +
            '<p>$$X_{\\mathrm{RC}}(f) = \\begin{cases} T, & |f| \\le \\frac{1-\\alpha}{2T} \\\\ \\frac{T}{2}\\left[1 + \\cos\\!\\left(\\frac{\\pi T}{\\alpha}\\left(|f| - \\frac{1-\\alpha}{2T}\\right)\\right)\\right], & \\frac{1-\\alpha}{2T} < |f| \\le \\frac{1+\\alpha}{2T} \\\\ 0, & |f| > \\frac{1+\\alpha}{2T} \\end{cases}$$</p>' +
            '<p>$$x_{\\mathrm{RC}}(t) = \\underbrace{\\frac{\\sin(\\pi t/T)}{\\pi t/T}}_{\\mathrm{sinc}(t/T)}\\cdot\\underbrace{\\frac{\\cos(\\alpha\\pi t/T)}{1 - (2\\alpha t/T)^2}}_{\\text{giảm nhanh }\\sim 1/t^2}$$</p>' +
            '<p>Tích của hai thừa số làm đuôi xung suy giảm theo <strong>$1/|t|^3$</strong> (khi $\\alpha > 0$) — nhanh hơn cực nhiều so với $1/|t|$ của $\\mathrm{sinc}$, đồng thời nhờ thừa số $\\mathrm{sinc}(t/T)$, xung <strong>vẫn cắt trục hoành đúng bằng $0$ tại mọi $t = kT$ ($k \\neq 0$)</strong>!</p>' +
            '<div class="derivation-box"><div class="box-title">📐 Tại sao phải chia thành cặp Root Raised Cosine (RRC)?</div>' +
            '<p>Hệ thống truyền thông số đồng thời đòi hỏi <strong>2 mục tiêu tối ưu</strong>:</p>' +
            '<ol>' +
            '<li><strong>Không có ISI ở đầu ra bộ lọc thu:</strong> $P(f)\\,Q(f) = X_{\\mathrm{RC}}(f)$.</li>' +
            '<li><strong>Tối đa hóa SNR trước nhiễu AWGN (Matched Filter, Mục 6.2):</strong> $Q(f) = P^*(f)$ (bộ lọc thu phối hợp với xung phát).</li>' +
            '</ol>' +
            '<p>Giải hệ hai phương trình trên (vì $X_{\\mathrm{RC}}(f) \\ge 0$ thực không âm): $$|P(f)|^2 = X_{\\mathrm{RC}}(f) \\implies \\mathbf{P(f) = Q(f) = \\sqrt{X_{\\mathrm{RC}}(f)}}$$ Đó chính là bộ lọc <strong>Root Raised Cosine (RRC)</strong>! Cả $P(f)$ lẫn $Q(f)$ đều có cùng vùng khác $0$ nên băng thông vẫn là $B = \\frac{1+\\alpha}{2T}$.</p></div>' +
            '<div class="callout errata"><span class="callout-title">Bẫy đề thi cực kinh điển (CK 2022.1 #aa54ce &amp; Chữa đề p.4)</span>' +
            '• <strong>Chỉ có bộ lọc RC</strong> mới tự mình thỏa mãn tiêu chuẩn Nyquist ($\\sum_n X_{\\mathrm{RC}}(f-n/T) = T$ và $x_{\\mathrm{RC}}(kT)=0$).<br>' +
            '• <strong>Một bộ lọc RRC đứng riêng lẻ KHÔNG thỏa mãn tiêu chuẩn Nyquist!</strong> Vì kiểm chứng ngay tại $f = \\frac{1}{2T}$: $X_{\\mathrm{RRC}}\\!\\left(\\frac{1}{2T}\\right) = \\sqrt{\\frac{T}{2}}$, nên tổng 2 bản sao chồng nhau là $2\\sqrt{\\frac{T}{2}} = \\sqrt{2T} \\neq T$ (trừ khi $T=2$, còn lại sai lệch hẳn!).<br>' +
            '• Chỉ khi <strong>ghép nối tiếp 2 bộ lọc RRC (phát + thu)</strong>: $P_{\\mathrm{RRC}}(f)\\cdot Q_{\\mathrm{RRC}}(f) = X_{\\mathrm{RC}}(f)$ thì mới triệt tiêu được ISI!</div>' +
            '<p><em>(Hãy kéo thanh trượt $\\alpha$ trong công cụ tương tác bên dưới để quan sát đáp ứng xung, phổ và độ mở biểu đồ mắt!)</em></p>'
        }
      ]
    },
    {
      id: 10,
      title: 'Chương 10. Điều chế biên độ xung (PAM & ASK)',
      description: '2-PAM băng cơ sở, 7 định nghĩa băng thông, biểu đồ mắt, chứng minh đầy đủ PSD cho cả 6 mã đường truyền, $m$-PAM ($E_s, dB$ trade-off, Gray 16-PAM) và điều chế thông dải $m$-ASK.',
      subsections: [
        {
          id: '10.1',
          title: '10.1 Điều chế 2-PAM, Băng thông & Hiệu suất phổ',
          summary: 'Hệ 1D băng cơ sở với $B=\\frac{R_b(1+\\alpha)}{2}$, $\\eta=\\frac{2}{1+\\alpha}$ và bảng tóm tắt đầy đủ 7 định nghĩa băng thông trong giáo trình.',
          contentHtml:
            '<p><strong>2-PAM</strong> (Pulse Amplitude Modulation nhị phân) là điều chế tuyến tính <strong>băng tần cơ sở 1 chiều</strong> ($f_0 = 0$), truyền chuỗi xung $s(t) = \\sum_{n=-\\infty}^{\\infty} a[n]p(t - nT)$ với $a[n] \\in \\{-A, +A\\}$ ($\\mu_a = 0, \\sigma_a^2 = A^2$) và $T = T_b = 1/R_b$.</p>' +
            '<p>Theo Định lý 8.1, mật độ phổ công suất là $G_s(f) = \\frac{A^2}{T}|P(f)|^2$. Khi dùng cặp bộ lọc tạo xung <strong>RRC</strong> với hệ số uốn $\\alpha \\in [0, 1]$ (trường hợp $\\alpha=0$ là LPF lý tưởng Nyquist):</p>' +
            '<div class="callout formula"><span class="callout-title">Băng thông &amp; Hiệu suất phổ của 2-PAM</span>' +
            '$$B_{2\\text{-PAM}} = \\frac{1 + \\alpha}{2T} = \\frac{R_b(1 + \\alpha)}{2}\\;[\\mathrm{Hz}], \\qquad \\eta_{2\\text{-PAM}} = \\frac{R_b}{B_{2\\text{-PAM}}} = \\frac{2}{1 + \\alpha}\\;[\\mathrm{bps/Hz}]$$' +
            'Trường hợp lý tưởng ($\\alpha=0$): $B_{\\mathrm{id}} = R_b / 2$, $\\eta_{\\mathrm{id}} = 2\\;\\mathrm{bps/Hz}$. Trường hợp $\\alpha=1$: $B = R_b$, $\\eta = 1\\;\\mathrm{bps/Hz}$.</div>' +
            '<h3>7 Định nghĩa băng thông thường gặp trong kỹ thuật (Chương 10.1)</h3>' +
            '<div class="table-wrap"><table class="data-table"><thead><tr><th>STT &amp; Tên định nghĩa</th><th>Cách xác định từ $G_s(f)$ (băng cơ sở $f \\ge 0$)</th><th>Lưu ý thực tế</th></tr></thead><tbody>' +
            '<tr><td>1. <strong>Băng thông tuyệt đối</strong></td><td>$G_s(f) = 0,\\;\\forall |f| > B$</td><td>Chỉ tồn tại với xung như sinc/RRC; xung chữ nhật có $B=\\infty$.</td></tr>' +
            '<tr><td>2. <strong>Băng thông $3\\;\\mathrm{dB}$ (nửa công suất)</strong></td><td>Tần số nơi $G_s(B) = \\frac{1}{2}G_s(0)$ (hay $-3\\;\\mathrm{dB}$)</td><td>Rất phổ biến trong mạch điện &amp; bộ lọc.</td></tr>' +
            '<tr><td>3. <strong>Băng thông búp chính (null-to-null)</strong></td><td>Vị trí điểm $0$ đầu tiên của $G_s(f)$</td><td>Với NRZ: $B = 1/T$; với RZ: $B = 2/T$.</td></tr>' +
            '<tr><td>4. <strong>Băng thông phần trăm năng lượng</strong></td><td>$\\%p$ tổng công suất nằm trong $[-B, B]$ (VD $90\\%, 99\\%$)</td><td>Dùng đo tín hiệu có đuôi phổ dài vô hạn.</td></tr>' +
            '<tr><td>5. <strong>Băng thông $x\\;\\mathrm{dB}$ (VD $-30\\;\\mathrm{dB}$)</strong></td><td>Mức ngoài $[-B, B]$ luôn thấp hơn đỉnh ít nhất $x\\;\\mathrm{dB}$</td><td>Quy định mặt nạ phổ (spectral mask) WiFi/LTE.</td></tr>' +
            '<tr><td>6. <strong>Băng thông tương đương nhiễu</strong></td><td>$B_N = \\frac{\\int_0^\\infty G_s(f)\\,df}{G_s(0)}$</td><td>Quy đổi về bộ lọc chữ nhật cùng công suất nhiễu.</td></tr>' +
            '<tr><td>7. <strong>Băng thông giới hạn ngoài dải</strong></td><td>Năng lượng ngoài $[-B, B]$ nhỏ hơn ngưỡng tuyệt đối cho trước</td><td>Đảm bảo không gây nhiễu kênh lân cận (ACI).</td></tr>' +
            '</tbody></table></div>'
        },
        {
          id: '10.2',
          title: '10.2 Biểu đồ mắt (Eye Diagram) & Hiệu năng BER của 2-PAM',
          summary: 'Cách dựng và đọc 5 thông số quan trọng trên biểu đồ mắt (độ mở đứng, mở ngang, jitter, độ dốc sườn, số mắt) và hiệu năng BER 2-PAM.',
          contentHtml:
            '<p><strong>Biểu đồ mắt (Eye Diagram)</strong> là công cụ đo kiểm thực nghiệm mạnh nhất trên máy hiện sóng (oscilloscope) để đánh giá chất lượng kênh truyền và ISI mà không cần giải tích phổ: người ta cắt đầu ra bộ lọc thu $y(t)$ thành từng đoạn dài $2T$ (hoặc $T$) rồi <strong>vẽ chồng khít tất cả lên nhau</strong>.</p>' +
            '<div class="table-wrap"><table class="data-table"><thead><tr><th>Đặc trưng trên biểu đồ mắt</th><th>Đại lượng vật lý tương ứng</th><th>Nhận xét khi chất lượng xấu đi</th></tr></thead><tbody>' +
            '<tr><td><strong>Độ mở theo phương đứng (Vertical eye opening)</strong></td><td><strong>Biên độ dự trữ nhiễu (Noise margin / SNR)</strong></td><td>Mắt khép dọc → nhiễu hoặc ISI lớn, BER tăng vọt!</td></tr>' +
            '<tr><td><strong>Độ rộng theo phương ngang &amp; nhòe điểm cắt 0</strong></td><td><strong>Mức độ sai lệch thời gian (Clock jitter / timing error)</strong></td><td>Điểm cắt 0 tỏa rộng → rất khó khôi phục xung nhịp đồng hồ.</td></tr>' +
            '<tr><td><strong>Vị trí mắt mở rộng nhất theo trục ngang</strong></td><td><strong>Thời điểm lấy mẫu tối ưu $t_0$</strong></td><td>Phải khóa mạch đồng bộ đúng tâm mở mắt nhất!</td></tr>' +
            '<tr><td><strong>Độ dốc sườn mắt (Slope)</strong></td><td><strong>Độ nhạy với lỗi đồng bộ lấy mẫu</strong></td><td>Sườn càng dốc → lệch 1 chút $t_0$ làm độ mở dọc tụt mạnh.</td></tr>' +
            '<tr><td><strong>Số mắt xếp chồng theo chiều dọc</strong></td><td><strong>Bậc điều chế: $m - 1$ mắt</strong></td><td>2-PAM có 1 mắt; 4-PAM có 3 mắt; 8-PAM có 7 mắt.</td></tr>' +
            '</tbody></table></div>' +
            '<p><em>Hiệu năng BER của 2-PAM:</em> Khi sử dụng cặp bộ lọc phối hợp RRC ($P(f)=Q(f)=\\sqrt{X_{\\mathrm{RC}}(f)}$) không có ISI trên kênh AWGN, đầu ra lấy mẫu tại $t_n$ tương đương hoàn toàn hệ nhị phân đối cực ở Mục 7.4: $$\\mathrm{BER}_{2\\text{-PAM}} = \\mathrm{SER}_{2\\text{-PAM}} = \\frac{1}{2}\\mathrm{erfc}\\!\\left(\\sqrt{\\frac{E_b}{N_0}}\\right)$$</p>'
        },
        {
          id: '10.3',
          title: '10.3 Các mã đường truyền (Line Codes) & Mật độ phổ công suất',
          summary: 'Chứng minh đầy đủ từng bước PSD cho CẢ 6 mã đường truyền kinh điển theo Định lý 8.1, bảng so sánh DC / đồng bộ / băng thông và công cụ vẽ tương tác.',
          visualizerId: 'linecodes',
          contentHtml:
            '<p>Trong phần tự luận cũng như trắc nghiệm, ta rất hay phải <strong>chứng minh hoặc nhận diện PSD</strong> của 6 mã đường truyền sử dụng tốc độ ký hiệu $R = 1/T$ và nguồn bit i.i.d. đồng xác suất. Công thức gốc duy nhất là Định lý 8.1 (Mục 8.4):</p>' +
            '<p>$$G_s(f) = \\frac{\\sigma_a^2}{T}|P(f)|^2 + \\frac{\\mu_a^2}{T^2}\\sum_{k=-\\infty}^{\\infty}\\left|P\\!\\left(\\frac{k}{T}\\right)\\right|^2 \\delta\\!\\left(f - \\frac{k}{T}\\right)$$</p>' +
            '<div class="derivation-box"><div class="box-title">📐 Chứng minh chi tiết PSD của CẢ 6 mã đường truyền</div>' +
            '<ol>' +
            '<li><strong>Bipolar NRZ:</strong> $a[n]\\in\\{\\pm A\\} \\implies \\mu_a=0,\\ \\sigma_a^2=A^2$. Xung $p(t)=P_T(t)$ trên $[0,T]$ có $|P(f)|^2 = T^2\\mathrm{sinc}^2(fT)$. Thay vào: $$G_{\\text{B-NRZ}}(f) = \\frac{A^2}{T}\\cdot T^2\\mathrm{sinc}^2(fT) = \\mathbf{A^2 T\\,\\mathrm{sinc}^2(fT)}$$</li>' +
            '<li><strong>Bipolar RZ (chu kỳ hoạt động 50%):</strong> $a[n]\\in\\{\\pm A\\} \\implies \\mu_a=0,\\ \\sigma_a^2=A^2$. Xung chỉ rộng $T/2$: $p(t)=P_{T/2}(t)$ nên $|P(f)|^2 = \\left(\\frac{T}{2}\\right)^2 \\mathrm{sinc}^2\\!\\left(\\frac{fT}{2}\\right)$. Thay vào: $$G_{\\text{B-RZ}}(f) = \\frac{A^2}{T}\\cdot \\frac{T^2}{4}\\mathrm{sinc}^2\\!\\left(\\frac{fT}{2}\\right) = \\mathbf{\\frac{A^2 T}{4}\\mathrm{sinc}^2\\!\\left(\\frac{fT}{2}\\right)}$$ (Độ rộng búp chính là $2/T$ — <strong>gấp đôi NRZ</strong>!)</li>' +
            '<li><strong>Bipolar Triangular:</strong> $a[n]\\in\\{\\pm A\\} \\implies \\mu_a=0,\\ \\sigma_a^2=A^2$. Xung tam giác cân cao $1$ trên $[0, T]$ chính là tích chập $p(t) = \\frac{2}{T}\\,P_{T/2}(t) * P_{T/2}(t)$! Do đó $P(f) = \\frac{2}{T}\\left[\\frac{T}{2}\\mathrm{sinc}\\!\\left(\\frac{fT}{2}\\right)\\right]^2 = \\frac{T}{2}\\mathrm{sinc}^2\\!\\left(\\frac{fT}{2}\\right)$. Bình phương lên: $$G_{\\text{Tri}}(f) = \\frac{A^2}{T}\\cdot \\frac{T^2}{4}\\mathrm{sinc}^4\\!\\left(\\frac{fT}{2}\\right) = \\mathbf{\\frac{A^2 T}{4}\\mathrm{sinc}^4\\!\\left(\\frac{fT}{2}\\right)}$$ (Đuôi phổ suy giảm nhanh nhất: tỷ lệ $\\mathbf{1/f^4}$!)</li>' +
            '<li><strong>Manchester (Split-phase, ĐL 10.1):</strong> $a[n]\\in\\{\\pm A\\} \\implies \\mu_a=0,\\ \\sigma_a^2=A^2$. Xung $p(t) = P_{T/2}(t) - P_{T/2}(t - T/2)$ nên: $$P(f) = P_{T/2}(f)\\left(1 - e^{-j\\pi f T}\\right) = \\frac{T}{2}\\mathrm{sinc}\\!\\left(\\frac{fT}{2}\\right)e^{-j\\pi fT/2}\\cdot e^{-j\\pi fT/2}\\cdot\\left(2j\\sin\\!\\left(\\frac{\\pi fT}{2}\\right)\\right)$$ Lấy $|P(f)|^2 = T^2\\mathrm{sinc}^2(fT/2)\\sin^2(\\pi fT/2)$, thay vào: $$G_{\\text{Man}}(f) = \\mathbf{A^2 T\\,\\mathrm{sinc}^2\\!\\left(\\frac{fT}{2}\\right)\\sin^2\\!\\left(\\frac{\\pi fT}{2}\\right)}$$ (Vì $\\sin(0)=0 \\implies G(0)=0$: <strong>triệt tiêu DC tuyệt đối!</strong>)</li>' +
            '<li><strong>Unipolar NRZ (ĐL 10.2):</strong> $a[n]\\in\\{0, A\\} \\implies \\mu_a = \\frac{A}{2},\\ \\sigma_a^2 = \\frac{A^2}{4}$. Với $P(f) = T\\mathrm{sinc}(fT)e^{-j\\pi fT}$, tại $f = k/T$ ta có $\\mathrm{sinc}(k) = 0$ với <em>mọi</em> $k \\neq 0$, chỉ còn lại duy nhất $k=0$ ($\\mathrm{sinc}(0)=1$): $$G_{\\text{U-NRZ}}(f) = \\frac{A^2/4}{T}T^2\\mathrm{sinc}^2(fT) + \\frac{A^2/4}{T^2}T^2\\delta(f) = \\mathbf{\\frac{A^2 T}{4}\\mathrm{sinc}^2(fT) + \\frac{A^2}{4}\\delta(f)}$$</li>' +
            '<li><strong>Unipolar RZ:</strong> $a[n]\\in\\{0, A\\} \\implies \\mu_a = \\frac{A}{2},\\ \\sigma_a^2 = \\frac{A^2}{4}$. Xung $P_{T/2}(t)$ có $P(k/T) = \\frac{T}{2}\\mathrm{sinc}(k/2)e^{-j\\pi k/2}$. Chú ý tại $k$ lẻ ($\\pm 1, \\pm 3,\\dots$), $\\mathrm{sinc}(k/2) \\neq 0$ nên <strong>xuất hiện cả vạch DC lẫn các vạch hài lẻ $f = \\pm 1/T, \\pm 3/T,\\dots$</strong>: $$G_{\\text{U-RZ}}(f) = \\mathbf{\\frac{A^2 T}{16}\\mathrm{sinc}^2\\!\\left(\\frac{fT}{2}\\right) + \\frac{A^2}{16}\\sum_{k=-\\infty}^{\\infty}\\mathrm{sinc}^2\\!\\left(\\frac{k}{2}\\right)\\delta\\!\\left(f - \\frac{k}{T}\\right)}$$</li>' +
            '</ol></div>' +
            '<div class="table-wrap"><table class="data-table"><thead><tr><th>Mã đường truyền</th><th>Có DC $G(0)$?</th><th>Vạch đồng hồ $f=1/T$?</th><th>Búp chính (Null-to-Null)</th><th>Suy giảm đuôi</th></tr></thead><tbody>' +
            '<tr><td><strong>Bipolar NRZ</strong></td><td>Có (phổ liên tục)</td><td>Không</td><td>$1/T$ (hẹp nhất!)</td><td>$1/f^2$</td></tr>' +
            '<tr><td><strong>Bipolar RZ</strong></td><td>Có (phổ liên tục)</td><td>Không</td><td>$2/T$</td><td>$1/f^2$</td></tr>' +
            '<tr><td><strong>Bipolar Triangular</strong></td><td>Có (phổ liên tục)</td><td>Không</td><td>$2/T$</td><td><strong>$1/f^4$ (nhanh nhất!)</strong></td></tr>' +
            '<tr><td><strong>Manchester</strong></td><td><strong>$G(0) = 0$ (Không DC!)</strong></td><td>Tự đồng bộ cạnh giữa bit</td><td>$2/T$</td><td>$1/f^2$</td></tr>' +
            '<tr><td><strong>Unipolar NRZ</strong></td><td>Có vạch Dirac $\\frac{A^2}{4}\\delta(f)$</td><td>Không (vì $\\mathrm{sinc}(1)=0$)</td><td>$1/T$</td><td>$1/f^2$</td></tr>' +
            '<tr><td><strong>Unipolar RZ</strong></td><td>Có vạch Dirac $\\frac{A^2}{16}\\delta(f)$</td><td><strong>Có vạch $\\delta(f\\pm 1/T)$!</strong></td><td>$2/T$</td><td>$1/f^2$</td></tr>' +
            '</tbody></table></div>'
        },
        {
          id: '10.4',
          title: '10.4 Điều chế đa mức $m$-PAM & Đánh đổi Băng thông – Công suất',
          summary: 'Chứng minh $E_s = \\frac{m^2-1}{3}a^2$, công thức SER/BER chính xác, tính toán độ tổn hao dB (VD 256-PAM vs 128-PAM = $-5.44\\;\\mathrm{dB}$) và mã Gray 4-PAM/16-PAM.',
          contentHtml:
            '<p>Để tăng hiệu suất phổ trên kênh băng hẹp mà giữ nguyên số chiều $d=1$, ta dùng $m = 2^k$ mức biên độ cách đều $\\overline{\\mathcal{M}} = \\{\\pm a, \\pm 3a, \\dots, \\pm(m-1)a\\}$ với khoảng cách tối thiểu $d_{\\min} = 2a$.</p>' +
            '<div class="derivation-box"><div class="box-title">📐 Chứng minh năng lượng trung bình $E_s = \\frac{m^2-1}{3}a^2$ và SER chính xác của $m$-PAM</div>' +
            '<ol>' +
            '<li><strong>Tính $E_s$</strong> (dùng tổng bình phương các số lẻ $1^2 + 3^2 + \\dots + (2r-1)^2 = \\frac{r(4r^2-1)}{3}$ với $r = m/2$): $$E_s = \\frac{2}{m}\\sum_{i=1}^{m/2} (2i-1)^2 a^2 = \\frac{2a^2}{m}\\cdot\\frac{\\frac{m}{2}(m^2-1)}{3} = \\mathbf{\\frac{m^2 - 1}{3}a^2} \\implies a = \\sqrt{\\frac{3E_s}{m^2-1}} = \\sqrt{\\frac{3kE_b}{m^2-1}}$$</li>' +
            '<li><strong>Tính SER chính xác:</strong> Hai điểm biên ($\\pm(m-1)a$) chỉ có <strong>1 láng giềng</strong> (lỗi 1 phía: $p = \\frac{1}{2}\\mathrm{erfc}(a/\\sqrt{N_0})$); còn $m-2$ điểm bên trong có <strong>2 láng giềng</strong> (lỗi 2 phía: $2p$). Lấy trung bình: $$\\mathrm{SER}_{m\\text{-PAM}} = \\frac{2\\cdot p + (m-2)\\cdot 2p}{m} = \\frac{2(m-1)}{m}\\cdot\\frac{1}{2}\\mathrm{erfc}\\!\\left(\\frac{a}{\\sqrt{N_0}}\\right) = \\mathbf{\\frac{m-1}{m}\\mathrm{erfc}\\!\\left(\\sqrt{\\frac{3k}{m^2-1}\\frac{E_b}{N_0}}\\right)}$$</li>' +
            '</ol>' +
            '<p>Với gán nhãn Gray, $\\mathrm{BER}_{m\\text{-PAM}} \\approx \\frac{\\mathrm{SER}_{m\\text{-PAM}}}{k}$, trong khi băng thông và hiệu suất phổ là: $$B_{m\\text{-PAM}} = \\frac{R_b(1+\\alpha)}{2k}, \\qquad \\eta_{m\\text{-PAM}} = \\frac{2k}{1+\\alpha}\\;[\\mathrm{bps/Hz}]$$</p></div>' +
            '<div class="worked-example"><div class="box-title">💡 Ví dụ mẫu kiểu đề thi: So sánh công suất 256-PAM vs 128-PAM (hay hỏi!)</div>' +
            '<p>Ở cùng một giá trị BER (xấp xỉ so sánh đối số bên trong hàm $\\mathrm{erfc}$), tỷ số năng lượng bit giữa $m_1 = 256$ ($k_1 = 8$) và $m_2 = 128$ ($k_2 = 7$) là:</p>' +
            '<p>$$\\frac{(E_b/N_0)_{256}}{(E_b/N_0)_{128}} \\approx \\frac{(m_1^2 - 1)/k_1}{(m_2^2 - 1)/k_2} = \\frac{65535 / 8}{16383 / 7} \\approx \\frac{8191.9}{2340.4} \\approx 3.50 \\implies 10\\log_{10}(3.50) \\approx \\mathbf{+5.44\\;\\mathrm{dB}}$$</p>' +
            '<p>Nghĩa là để giữ nguyên hiệu năng lỗi khi nâng từ 128-PAM lên 256-PAM, cần thêm <strong>$+5.44\\;\\mathrm{dB}$</strong> (tức 128-PAM lợi hơn $-5.44\\;\\mathrm{dB}$ so với 256-PAM; khi $m$ rất lớn, quy tắc xấp xỉ là $\\frac{4k}{k+1} \\to 4 \\approx \\mathbf{6\\;\\mathrm{dB}}$ cho mỗi lần nhân đôi $m$!).</p></div>' +
            '<div class="callout errata"><span class="callout-title">Đính chính lỗi mã Gray Hình 10.30 giáo trình &amp; Bảng Gray 16-PAM chuẩn</span>' +
            '• <strong>4-PAM:</strong> Sách in nhầm <code>00, 01, 10, 11</code> (cặp giữa sai 2 bit). Chuẩn Gray phải là: <strong><code>00, 01, 11, 10</code></strong>.<br>' +
            '• <strong>16-PAM (4 bit Gray phản xạ):</strong> <code>0000, 0001, 0011, 0010, 0110, 0111, 0101, 0100, 1100, 1101, 1111, 1110, 1010, 1011, 1001, 1000</code> (mọi cặp kề nhau đều thỏa $d_H = 1$).</div>'
        },
        {
          id: '10.5',
          title: '10.5 Điều chế tuyến tính thông dải $m$-ASK & So sánh với $m$-PAM',
          summary: 'Nhân sóng mang $\\sqrt{2}\\cos(2\\pi f_0 t)$ làm băng thông tăng gấp đôi ($B_{\\mathrm{ASK}} = 2B_{\\mathrm{PAM}}$), $\\eta_{\\mathrm{ASK}} = \\frac{k}{1+\\alpha}$ nhưng giữ nguyên BER/SER.',
          contentHtml:
            '<p>Để truyền tín hiệu $m$-PAM qua kênh thông dải (như sóng vô tuyến, cáp đồng trục dải cao), ta nhân tín hiệu băng cơ sở với sóng mang cosine chuẩn hóa năng lượng:</p>' +
            '<p>$$s_{\\mathrm{ASK}}(t) = \\sqrt{2}\\,s_{\\mathrm{PAM}}(t)\\cos(2\\pi f_0 t) = \\sum_{n=-\\infty}^{\\infty} a[n]\\,\\big[\\sqrt{2}\\,p(t-nT)\\cos(2\\pi f_0 t)\\big]$$</p>' +
            '<div class="table-wrap"><table class="data-table"><thead><tr><th>Chỉ tiêu so sánh (cùng $R_b, m, \\alpha$)</th><th>$m$-PAM (Băng cơ sở)</th><th>$m$-ASK đối cực (Thông dải)</th></tr></thead><tbody>' +
            '<tr><td><strong>Số chiều không gian tín hiệu $d$</strong></td><td>$1$</td><td>$1$ (chỉ dùng trục $\\cos$)</td></tr>' +
            '<tr><td><strong>Băng thông $B$</strong></td><td>$\\frac{R_b(1+\\alpha)}{2k}$</td><td><strong>$\\frac{R_b(1+\\alpha)}{k} = 2 B_{m\\text{-PAM}}$</strong></td></tr>' +
            '<tr><td><strong>Hiệu suất phổ $\\eta$</strong></td><td>$\\frac{2k}{1+\\alpha}$</td><td><strong>$\\frac{k}{1+\\alpha} = \\frac{1}{2}\\eta_{m\\text{-PAM}}$</strong></td></tr>' +
            '<tr><td><strong>Năng lượng $E_s$ và BER/SER</strong></td><td>$\\frac{m^2-1}{3}a^2$</td><td><strong>Giống hệt $m$-PAM</strong> (khi giải điều chế đồng bộ chuẩn!)</td></tr>' +
            '</tbody></table></div>' +
            '<div class="callout warning"><span class="callout-title">Tại sao $m$-ASK tốn gấp đôi băng thông mà không tăng tốc độ (bẫy CK 2023.2 #42e9ea)?</span>' +
            'Nhân với $\\cos(2\\pi f_0 t)$ chia đôi phổ $G_s(f)$ thành 2 dải biên (LSB dưới $f_0$ và USB trên $f_0$) đều mang <em>thông tin y hệt nhau</em> (tín hiệu thực có phổ đối xứng!). Điều đó làm băng thông dương tăng gấp đôi từ $B_{\\mathrm{bb}}$ lên $2B_{\\mathrm{bb}}$, bỏ phí hoàn toàn chiều trực giao $\\sin(2\\pi f_0 t)$! Vì vậy trong thực tế người ta ghép thêm một kênh $m$-PAM thứ hai lên trục $\\sin(2\\pi f_0 t)$ để tạo <strong>$m^2$-QAM</strong> — lấy lại trọn vẹn hiệu suất phổ gấp đôi ($\\eta = \\frac{2k}{1+\\alpha}$)!</div>'
        }
      ]
    },
    {
      id: 11,
      title: 'Chương 11. Điều chế khóa dịch pha (m-PSK)',
      description: 'Điều chế 2-PSK (BPSK) & chứng minh tổn hao sai lệch pha $\\cos^2\\Delta\\theta$, cầu phương I/Q & đường bao phức (Định lý 11.1), QPSK tích Đề-các & $\\mathrm{SER}=1-(1-\\mathrm{BER})^2$, và tổng quát $m$-PSK.',
      subsections: [
        {
          id: '11.1',
          title: '11.1 Điều chế 2-PSK (BPSK) & Sơ đồ thu đồng bộ',
          summary: '2-PSK đối cực (trùng 2-ASK đối cực), biến đổi lượng giác bộ giải điều chế đồng bộ, vai trò LPF loại $2f_0$ và tổn hao $\\cos^2(\\Delta\\theta)$ khi lệch pha sóng mang.',
          contentHtml:
            '<p><strong>2-PSK (hay BPSK — Binary Phase Shift Keying)</strong> mang $k = 1$ bit/ký hiệu bằng hai pha đối nghịch $0$ và $\\pi$ của sóng mang cosine (biên độ không đổi — đường bao hằng số!):</p>' +
            '<p>$$s_1(t) = A p(t)\\cos(2\\pi f_0 t) = +A p(t)\\cos(2\\pi f_0 t), \\qquad s_2(t) = A p(t)\\cos(2\\pi f_0 t + \\pi) = -A p(t)\\cos(2\\pi f_0 t)$$</p>' +
            '<p>Về mặt không gian tín hiệu 1 chiều ($d=1$), 2-PSK <strong>trùng khít</strong> với 2-ASK đối cực: $B_{2\\text{-PSK}} = R_b(1+\\alpha)$, hiệu suất phổ $\\eta_{2\\text{-PSK}} = \\frac{1}{1+\\alpha}$ (chỉ bằng một nửa 2-PAM!), và $\\mathrm{BER} = \\mathrm{SER} = \\frac{1}{2}\\mathrm{erfc}\\!\\left(\\sqrt{\\frac{E_b}{N_0}}\\right)$.</p>' +
            '<div class="derivation-box"><div class="box-title">📐 Phân tích lượng giác bộ giải điều chế đồng bộ 2-PSK &amp; Tổn hao lệch pha $\\Delta\\theta$</div>' +
            '<p>Giả sử tín hiệu phát là $a[n]\\,p(t)\\cos(2\\pi f_0 t)$ ($a[n]\\in\\{\\pm A\\}$) và máy thu tạo sóng mang cục bộ $2\\cos(2\\pi f_0 t + \\Delta\\theta)$ có sai số pha $\\Delta\\theta$. Sau bộ trộn (nhân):</p>' +
            '<p>$$a[n]p(t)\\cos(2\\pi f_0 t)\\cdot 2\\cos(2\\pi f_0 t + \\Delta\\theta) = \\underbrace{a[n]p(t)\\cos(\\Delta\\theta)}_{\\text{Băng cơ sở (LPF giữ lại)}} + \\underbrace{a[n]p(t)\\cos(4\\pi f_0 t + \\Delta\\theta)}_{\\text{Quanh }2f_0\\text{ (LPF cắt bỏ!)}}$$</p>' +
            '<ol>' +
            '<li><strong>Khi đồng bộ pha hoàn hảo ($\\Delta\\theta = 0$):</strong> đầu ra LPF là $a[n]p(t)$, đưa qua bộ lọc phối hợp RRC và lấy mẫu tại $t = (n+1)T$ rồi so ngưỡng $0$ đạt $\\mathrm{BER} = \\frac{1}{2}\\mathrm{erfc}\\!\\left(\\sqrt{E_b/N_0}\\right)$.</li>' +
            '<li><strong>Khi bị lệch pha $\\Delta\\theta \\neq 0$:</strong> biên độ tín hiệu bị suy giảm đi hệ số $\\cos(\\Delta\\theta)$, làm công suất SNR hiệu dụng giảm theo <strong>$\\cos^2(\\Delta\\theta)$</strong>: $$\\mathrm{BER}(\\Delta\\theta) = \\frac{1}{2}\\mathrm{erfc}\\!\\left(\\sqrt{\\frac{E_b}{N_0}\\cos^2(\\Delta\\theta)}\\right)$$ Đặc biệt nếu $\\Delta\\theta = 90^\\circ$, $\\cos(90^\\circ)=0 \\implies \\mathrm{BER} = 0.5$ (mất hoàn toàn tín hiệu!); nếu $\\Delta\\theta = 180^\\circ$, toàn bộ bit bị đảo ngược ($0\\leftrightarrow 1$, hiện tượng mơ hồ pha)!</li>' +
            '</ol></div>'
        },
        {
          id: '11.2',
          title: '11.2 Điều chế cầu phương I/Q & Đường bao phức (Định lý 11.1)',
          summary: 'Chứng minh đầy đủ Định lý 11.1 (lưu ý dấu trừ $-jq(t)$ khi dùng $+q(t)\\sin$), sơ đồ bộ phát/thu I/Q và cách chuyển đổi nhanh sang biên độ–pha.',
          contentHtml:
            '<p>Bất kỳ tín hiệu thông dải 2 chiều nào cũng có thể được biểu diễn dưới dạng tổng hai nhánh vuông pha (cầu phương) — nhánh đồng pha <strong>I (In-phase)</strong> và nhánh vuông pha <strong>Q (Quadrature)</strong>:</p>' +
            '<p>$$s(t) = i(t)\\cos(2\\pi f_0 t) + q(t)\\sin(2\\pi f_0 t), \\qquad i(t) = \\sum_n \\alpha[n]p(t-nT),\\quad q(t) = \\sum_n \\beta[n]p(t-nT)$$</p>' +
            '<div class="derivation-box"><div class="box-title">📐 Chứng minh Định lý 11.1 (Đường bao phức — Chú ý dấu TRỪ!)</div>' +
            '<p>Đặt đường bao phức (complex envelope) $\\tilde{s}(t) = i(t) - j\\,q(t)$ và nhân với hàm mũ phức $e^{j2\\pi f_0 t} = \\cos(2\\pi f_0 t) + j\\sin(2\\pi f_0 t)$:</p>' +
            '<p>$$\\begin{aligned} \\tilde{s}(t)e^{j2\\pi f_0 t} &= \\big(i(t) - jq(t)\\big)\\big(\\cos(2\\pi f_0 t) + j\\sin(2\\pi f_0 t)\\big) \\\\ &= \\underbrace{\\big[i(t)\\cos(2\\pi f_0 t) + q(t)\\sin(2\\pi f_0 t)\\big]}_{\\text{Phần thực } =\\; s(t)} + j\\big[i(t)\\sin(2\\pi f_0 t) - q(t)\\cos(2\\pi f_0 t)\\big] \\end{aligned}$$</p>' +
            '<p>Do đó $s(t) = \\mathrm{Re}\\!\\left\\{\\tilde{s}(t)e^{j2\\pi f_0 t}\\right\\}$ với $\\tilde{s}(t) = \\sum_{n=-\\infty}^{\\infty} (\\alpha[n] - j\\beta[n])p(t - nT)$.</p>' +
            '<p><em>Mẹo tránh sai dấu:</em> Nếu đề viết $s(t) = i(t)\\cos(2\\pi f_0 t) \\mathbf{-} q(t)\\sin(2\\pi f_0 t)$ (chuẩn quốc tế Proakis/IEEE) thì $\\tilde{s}(t) = i(t) \\mathbf{+} jq(t)$. Còn nếu đề theo đúng giáo trình IT4593 viết $s(t) = i(t)\\cos(2\\pi f_0 t) \\mathbf{+} q(t)\\sin(2\\pi f_0 t)$ thì $\\tilde{s}(t) = i(t) \\mathbf{-} jq(t)$! Cách kiểm tra luôn đúng 100%: <strong>nhân khai triển $\\mathrm{Re}\\{\\tilde{s}(t)e^{j2\\pi f_0 t}\\}$ rồi đối chiếu lại đề!</strong></p></div>'
        },
        {
          id: '11.3',
          title: '11.3 Điều chế 4-PSK (QPSK) — Tích Đề-các hai kênh 2-PSK',
          summary: 'Chứng minh QPSK có băng thông giảm 1/2 (gấp đôi $\\eta$), BER bằng đúng 2-PSK và công thức $\\mathrm{SER} = 1-(1-\\mathrm{BER})^2 = \\mathrm{erfc}(\\cdot) - \\frac{1}{4}\\mathrm{erfc}^2(\\cdot)$.',
          contentHtml:
            '<p><strong>4-PSK (QPSK — Quadrature Phase Shift Keying)</strong> là phương pháp điều chế phổ biến bậc nhất (dùng trong WiFi, 4G/5G, vệ tinh DVB-S2): đặt $m = 4$ điểm cách đều trên đường tròn bán kính $\\sqrt{E_s}$, truyền $k = 2\\;\\mathrm{bit/ký\\ hiệu}$ với tốc độ ký hiệu $R_s = R_b / 2$.</p>' +
            '<div class="derivation-box"><div class="box-title">📐 Chứng minh QPSK là tích Đề-các của hai kênh 2-PSK độc lập</div>' +
            '<p>Đặt 4 pha ở các góc lẻ $\\frac{\\pi}{4}, \\frac{3\\pi}{4}, \\frac{5\\pi}{4}, \\frac{7\\pi}{4}$ và gán nhãn Gray (<code>11, 01, 00, 10</code>):</p>' +
            '<ul>' +
            '<li>Tọa độ mỗi điểm: $\\mathbf{s}_i = \\left(\\pm\\sqrt{\\frac{E_s}{2}},\\; \\pm\\sqrt{\\frac{E_s}{2}}\\right) = \\left(\\pm\\sqrt{E_b},\\; \\pm\\sqrt{E_b}\\right)$ vì $E_s = 2E_b$!</li>' +
            '<li><strong>Bit thứ nhất</strong> chọn dấu của nhánh <strong>I</strong> ($\\pm\\sqrt{E_b}$); <strong>Bit thứ hai</strong> chọn dấu của nhánh <strong>Q</strong> ($\\pm\\sqrt{E_b}$).</li>' +
            '<li>Vì 2 hàm cơ sở $\\cos$ và $\\sin$ trực giao và 2 thành phần nhiễu $n_1, n_2 \\stackrel{\\text{i.i.d.}}{\\sim} \\mathcal{N}(0, N_0/2)$ <strong>độc lập thống kê</strong>, ta tách hoàn toàn QPSK thành 2 hệ 2-PSK song song độc lập không hề can nhiễu nhau!</li>' +
            '</ul>' +
            '<ol>' +
            '<li><strong>Băng thông &amp; Hiệu suất phổ:</strong> Cùng tốc độ $R_b$, tốc độ ký hiệu giảm một nửa ($R_s = R_b/2$), nên: $$B_{4\\text{-PSK}} = R_s(1+\\alpha) = \\mathbf{\\frac{R_b}{2}(1+\\alpha)}, \\qquad \\eta_{4\\text{-PSK}} = \\mathbf{\\frac{2}{1+\\alpha}\\;[\\mathrm{bps/Hz}]}$$ (Tiết kiệm <strong>50% băng thông</strong> so với 2-PSK, ngang ngửa 2-PAM!)</li>' +
            '<li><strong>BER (hoàn toàn giống 2-PSK!):</strong> Mỗi bit được quyết định trên 1 kênh 2-PSK năng lượng $E_b$, do đó: $$\\mathrm{BER}_{4\\text{-PSK}} = \\mathbf{\\frac{1}{2}\\mathrm{erfc}\\!\\left(\\sqrt{\\frac{E_b}{N_0}}\\right)} = \\mathrm{BER}_{2\\text{-PSK}}$$</li>' +
            '<li><strong>SER chính xác:</strong> Một ký hiệu QPSK chỉ được giải đúng khi <em>cả hai</em> bit I và Q đều đúng đồng thời! $$\\Pr(\\text{đúng}) = (1 - \\mathrm{BER})^2 \\implies \\mathrm{SER}_{4\\text{-PSK}} = 1 - (1 - \\mathrm{BER})^2 = \\mathbf{\\mathrm{erfc}\\!\\left(\\sqrt{\\frac{E_b}{N_0}}\\right) - \\frac{1}{4}\\mathrm{erfc}^2\\!\\left(\\sqrt{\\frac{E_b}{N_0}}\\right)}$$</li>' +
            '</ol></div>' +
            '<div class="callout errata"><span class="callout-title">Cảnh báo lỗi đánh máy đề CK 2023.2 #8d6652</span>' +
            'Đề thi CK 2023.2 câu <code>#8d6652</code> bị lỗi in thừa mũ thành <code>erfc²(...)</code> ở đáp án BER! Hãy nhớ công thức chuẩn xác tuyệt đối: $\\mathrm{BER}_{\\mathrm{QPSK}} = \\frac{1}{2}\\mathrm{erfc}(\\sqrt{E_b/N_0})$ (không có bình phương!), và $\\mathrm{SER}_{\\mathrm{QPSK}} = \\mathrm{erfc}(\\sqrt{E_b/N_0}) - \\frac{1}{4}\\mathrm{erfc}^2(\\sqrt{E_b/N_0}) \\approx \\mathrm{erfc}(\\sqrt{E_b/N_0}) = 2\\,\\mathrm{BER}$ ở SNR cao!</div>'
        },
        {
          id: '11.4',
          title: '11.4 Điều chế đa mức $m$-PSK (8-PSK, 16-PSK, ...)',
          summary: 'Chứng minh công thức dây cung $d_{\\min}=2\\sqrt{kE_b}\\sin(\\pi/m)$, hiệu suất phổ $\\eta=\\frac{k}{1+\\alpha}$, công thức SER/BER tiệm cận và bảng so sánh 2/4/8/16-PSK.',
          contentHtml:
            '<p>Mở rộng cho $m = 2^k$ pha ($m \\ge 4$) phân bố đều trên đường tròn bán kính $\\sqrt{E_s}$ trong không gian tín hiệu <strong>2 chiều</strong> ($d = 2$): $\\phi_i = \\phi_0 + \\frac{2\\pi i}{m}$ ($i = 0, 1,\\dots, m-1$).</p>' +
            '<div class="derivation-box"><div class="box-title">📐 Chứng minh $d_{\\min}$ và công thức SER/BER tiệm cận của $m$-PSK ($m \\ge 4$)</div>' +
            '<ol>' +
            '<li><strong>Khoảng cách Euclid tối thiểu:</strong> Hai điểm kề nhau chắn cung góc ở tâm $\\Delta\\phi = \\frac{2\\pi}{m}$ trong tam giác cân cạnh $\\sqrt{E_s}$. Kẻ đường cao chia đôi góc ở tâm thành $\\frac{\\pi}{m}$: $$\\frac{d_{\\min}}{2} = \\sqrt{E_s}\\sin\\!\\left(\\frac{\\pi}{m}\\right) \\implies d_{\\min} = \\mathbf{2\\sqrt{E_s}\\sin\\!\\left(\\frac{\\pi}{m}\\right) = 2\\sqrt{k E_b}\\sin\\!\\left(\\frac{\\pi}{m}\\right)}$$</li>' +
            '<li><strong>Số láng giềng gần nhất:</strong> Vì chòm sao xếp trên đường tròn khép kín, <em>mọi</em> điểm ($m \\ge 4$) đều có đúng <strong>$A_{\\min} = 2$</strong> láng giềng cách $d_{\\min}$!</li>' +
            '<li><strong>Áp dụng công thức tiệm cận Mục 8.2</strong> (gán nhãn Gray nên $w_{\\min} = A_{\\min} = 2$): $$\\mathrm{SER}_{m\\text{-PSK}} \\approx 2\\cdot\\frac{1}{2}\\mathrm{erfc}\\!\\left(\\frac{d_{\\min}}{2\\sqrt{N_0}}\\right) = \\mathbf{\\mathrm{erfc}\\!\\left(\\sqrt{k\\frac{E_b}{N_0}\\sin^2\\!\\left(\\frac{\\pi}{m}\\right)}\\right)}$$ $$\\mathrm{BER}_{m\\text{-PSK}} \\approx \\frac{1}{k}\\mathrm{erfc}\\!\\left(\\sqrt{k\\frac{E_b}{N_0}\\sin^2\\!\\left(\\frac{\\pi}{m}\\right)}\\right)$$</li>' +
            '</ol>' +
            '<p>Băng thông và hiệu suất phổ: $B_{m\\text{-PSK}} = \\frac{R_b}{k}(1+\\alpha),\\ \\eta_{m\\text{-PSK}} = \\frac{k}{1+\\alpha}\\;[\\mathrm{bps/Hz}]$.</p></div>' +
            '<div class="table-wrap"><table class="data-table"><thead><tr><th>Điều chế</th><th>Số chiều $d$</th><th>$k = \\log_2 m$</th><th>$\\eta_{\\mathrm{id}}$ (bps/Hz)</th><th>$d_{\\min}$ (theo $\\sqrt{E_b}$)</th><th>Đánh đổi SNR so với QPSK (ở cùng BER)</th></tr></thead><tbody>' +
            '<tr><td><strong>2-PSK (BPSK)</strong></td><td>$1$</td><td>$1$</td><td>$1$</td><td>$2\\sqrt{E_b}$</td><td>$0\\;\\mathrm{dB}$ (kém 2 lần băng thông)</td></tr>' +
            '<tr><td><strong>4-PSK (QPSK)</strong></td><td>$2$</td><td>$2$</td><td>$2$</td><td>$2\\sqrt{E_b}$</td><td>$0\\;\\mathrm{dB}$ (điểm ngọt!)</td></tr>' +
            '<tr><td><strong>8-PSK</strong></td><td>$2$</td><td>$3$</td><td>$3$</td><td>$2\\sqrt{3E_b}\\sin(\\pi/8) \\approx 1.326\\sqrt{E_b}$</td><td>Tốn thêm $\\approx \\mathbf{+3.6\\;\\mathrm{dB}}$</td></tr>' +
            '<tr><td><strong>16-PSK</strong></td><td>$2$</td><td>$4$</td><td>$4$</td><td>$2\\sqrt{4E_b}\\sin(\\pi/16) \\approx 0.780\\sqrt{E_b}$</td><td>Tốn thêm $\\approx \\mathbf{+8.2\\;\\mathrm{dB}}$ (rất kém!)</td></tr>' +
            '</tbody></table></div>' +
            '<p><em>Nhận xét thiết kế hệ thống thực tế:</em> Từ 16 mức trở lên, việc dồn toàn bộ điểm lên 1 vòng tròn duy nhất khiến $d_{\\min}$ co lại quá nhanh — đó là lý do WiFi/4G/5G dùng <strong>16-QAM, 64-QAM, 256-QAM</strong> (tận dụng cả biên độ lẫn pha trong mặt phẳng 2D) thay vì 16-PSK hay 64-PSK!</p>'
        }
      ]
    },
    {
      id: 12,
      title: 'Chương 12. Các bài tập thực hành MATLAB',
      description: 'Giải thích từng dòng mã cho cả 4 bài lab mô phỏng truyền thông số trên MATLAB: Monte-Carlo nhiễu Gaussian, hệ 2-ASK, hệ QPSK & đường cong BER, và vẽ biểu đồ mắt RC/RRC.',
      subsections: [
        {
          id: '12.1',
          title: '12.1 Lab 1: Mô phỏng Monte-Carlo và đặc tính nhiễu Gaussian',
          summary: 'Giải thích từng dòng lệnh MATLAB sinh nhiễu Gauss (<code>randn</code>), chuẩn hóa histogram bằng <code>trapz</code>, tính tự tương quan và PSD qua FFT.',
          contentHtml:
            '<p>Bài lab này nhằm kiểm chứng bằng thực nghiệm 3 tính chất lý thuyết then chốt của nhiễu trắng Gauss $n(t) \\sim \\mathcal{N}(\\mu, \\sigma^2)$: (1) Phân bố biên độ khớp đường cong chuông Gauss khi số mẫu $L$ đủ lớn; (2) Hàm tự tương quan hội tụ về xung Dirac tại độ trễ $0$; (3) Mật độ phổ công suất (PSD) phẳng đều trên mọi tần số.</p>' +
            '<pre class="code-block">L = 100000; mu = 0; sigma = 2;\n' +
            'X = sigma * randn(L, 1) + mu;               % Biến đổi affine từ N(0,1) -> N(mu, sigma^2)\n' +
            '[f, x] = hist(X, 100);                      % Đếm tần suất vào 100 khoảng (bins)\n' +
            'bar(x, f / trapz(x, f)); hold on;           % Chuẩn hóa diện tích = 1 để thành PDF thực nghiệm!\n' +
            'g = (1/(sqrt(2*pi)*sigma)) * exp(-((x-mu).^2)/(2*sigma^2));\n' +
            'plot(x, g, "r", "LineWidth", 2);            % Đối chiếu với PDF lý thuyết\n' +
            'Rxx = (1/L) * conv(flipud(X), X);           % Tự tương quan = tích chập X(-n) với X(n)\n' +
            'lags = (-L+1):1:(L-1);\n' +
            'Z = (1/sqrt(1024)) * fft(randn(1000, 1024) * sigma + mu, [], 2);\n' +
            'Pzavg = fftshift(mean(Z .* conj(Z)));       % PSD ước lượng (periodogram trung bình 1000 lần)</pre>' +
            '<div class="method-box"><div class="box-title">🧭 Giải thích các hàm MATLAB dễ bị hỏi</div>' +
            '<ul>' +
            '<li><strong>Tại sao chia cho <code>trapz(x, f)</code>?</strong> Hàm <code>hist</code> trả về <em>số lượng mẫu</em> (tổng bằng $L$), không phải mật độ xác suất (tích phân bằng $1$). Chia cho diện tích hình thang <code>trapz(x, f)</code> chuẩn hóa đúng về PDF!</li>' +
            '<li><strong>Tại sao dùng <code>1/sqrt(N)</code> trước <code>fft</code> và <code>fftshift</code>?</strong> Theo định lý Parseval rời rạc, nhân $1/\\sqrt{N}$ bảo toàn công suất phương sai $\\sigma^2$; <code>fftshift</code> dời tần số $0$ (DC) vào chính giữa trục vẽ $[-f_s/2, f_s/2]$.</li>' +
            '</ul></div>'
        },
        {
          id: '12.2',
          title: '12.2 Lab 2: Xây dựng hệ thống truyền thông 2-ASK',
          summary: 'Giải thích chuẩn hóa sóng mang $\\sqrt{2/T_b}$, điều chế OOK/2-ASK, giải điều chế tương quan rời rạc và điểm lưu ý về ngưỡng quyết định.',
          contentHtml:
            '<p>Lab 2 mô phỏng chuỗi phát–kênh–thu hoàn chỉnh cho điều chế 2-ASK (hoặc OOK) trên miền thời gian liên tục xấp xỉ rời rạc với bước thời gian $\\Delta t = 0.01$:</p>' +
            '<pre class="code-block">Tb = 1; fc = 10; N = 8;\n' +
            'm = rand(1, N) &gt; 0.5;                       % Sinh N bit ngẫu nhiên 0/1 đồng xác suất\n' +
            'for i = 1:N\n' +
            '  t = (i-1)*Tb : 0.01 : i*Tb;               % Lưới thời gian của ký hiệu thứ i\n' +
            '  c = sqrt(2/Tb) * sin(2*pi*fc*t);          % Hàm cơ sở trực chuẩn b_1(t) năng lượng = 1\n' +
            '  ask_sig(i,:) = c .* (m(i)*ones(size(t))) + randn(size(t));\n' +
            '  demod(i) = sum(c .* ask_sig(i,:)) &gt; 0;    % Giải điều chế tương quan &amp; so ngưỡng\n' +
            'end</pre>' +
            '<div class="method-box"><div class="box-title">🧭 Lưu ý kỹ thuật quan trọng trong code Lab 2</div>' +
            '<ul>' +
            '<li><strong>Hệ số $\\sqrt{2/T_b}$:</strong> Đảm bảo $\\int_0^{T_b} c^2(t)\\,dt = \\frac{2}{T_b}\\cdot\\frac{T_b}{2} = 1$ (đúng hàm cơ sở trực chuẩn!).</li>' +
            '<li><strong>Chú ý ngưỡng quyết định OOK vs Bipolar 2-ASK:</strong> Trong đoạn mã trên, vì dùng <code>m(i) ∈ {0, 1}</code> (OOK, năng lượng $E_0=0, E_1=1$), theo công thức ML bộ thu tương quan (Mục 6.4) ngưỡng đúng toán học phải là $\\mathbf{\\frac{1}{2}E_1 = \\frac{1}{2}}$ (tức sau khi nhân bước tích phân <code>*0.01</code> hoặc dùng <code>trapz</code>). Ngưỡng <code>&gt; 0</code> chỉ chuẩn xác nếu ánh xạ bit thành bipolar <code>{-1, +1}</code>!</li>' +
            '<li><strong>Tính tương đương với BER lý thuyết:</strong> Với 2-ASK bipolar ($\\pm A$), $\\mathrm{BER} = \\frac{1}{2}\\mathrm{erfc}(\\sqrt{E_b/N_0})$; còn với OOK dùng ngưỡng $\\frac{1}{2}E_1$ (cùng năng lượng trung bình $E_b$), $\\mathrm{BER} = \\frac{1}{2}\\mathrm{erfc}(\\sqrt{E_b/(2N_0)})$ — kém hơn $3\\;\\mathrm{dB}$.</li>' +
            '</ul></div>'
        },
        {
          id: '12.3',
          title: '12.3 Lab 3: Xây dựng hệ thống m-PSK (QPSK) & Đường cong BER',
          summary: 'Giải thích ánh xạ Gray 4 pha, quy đổi $E_b/N_0$ từ dB sang phương sai nhiễu mô phỏng, tính tương quan bằng <code>trapz</code> và vẽ đồ thị logarit <code>semilogy</code>.',
          contentHtml:
            '<p>Lab 3 mô phỏng đầy đủ hệ thống QPSK (4-PSK) để đối chiếu thực nghiệm Monte-Carlo với đường cong lý thuyết $\\mathrm{BER} = \\frac{1}{2}\\mathrm{erfc}\\!\\left(\\sqrt{E_b/N_0}\\right)$:</p>' +
            '<pre class="code-block">Eb_No_db = -10:1:4;                         % Quét SNR theo đơn vị dB\n' +
            'Eb_No = 10.^(Eb_No_db / 10);                % Chuyển từ dB sang tỷ số tuyến tính\n' +
            'BER_theory = 0.5 * erfc(sqrt(Eb_No));       % Công thức lý thuyết chuẩn 2-PSK/4-PSK\n' +
            '% Bên trong vòng lặp Monte-Carlo:\n' +
            '% 1. Ghép cặp bit theo Gray: 00-&gt;0, 01-&gt;pi/2, 11-&gt;pi, 10-&gt;3*pi/2\n' +
            '% 2. Cộng nhiễu trắng Gauss với độ lệch chuẩn sigma = sqrt(N0/2) ứng với mỗi Eb/N0\n' +
            '% 3. Dùng trapz(t, r.*b1) và trapz(t, r.*b2) để tính tọa độ chiếu (r1, r2)\n' +
            '% 4. Chọn điểm chòm sao gần nhất (ML) và đếm số bit sai chia tổng số bit -> BER_sim\n' +
            'semilogy(Eb_No_db, BER_theory, "LineWidth", 2); hold on;\n' +
            'semilogy(Eb_No_db, BER_sim, "o", "MarkerSize", 6); grid on;</pre>' +
            '<div class="method-box"><div class="box-title">🧭 Tại sao dùng <code>semilogy</code> thay vì <code>plot</code> &amp; lưu ý khi mô phỏng BER</div>' +
            '<ul>' +
            '<li><strong>Thang logarit trục tung:</strong> Vì giá trị BER trải dài nhiều bậc độ lớn (từ $10^{-1}$ xuống $10^{-5}$–$10^{-6}$). Nếu vẽ trên trục tuyến tính <code>plot</code>, toàn bộ vùng SNR cao sẽ bẹp dí sát trục hoành không đọc được! Dùng <code>semilogy</code> biến trục tung sang thang logarit cơ số 10 giúp đường cong dạng "thác nước" (waterfall curve) hiển thị rõ ràng từng bậc lỗi.</li>' +
            '<li><strong>Quy tắc số lượng bit mô phỏng:</strong> Muốn đo tin cậy mức $\\mathrm{BER} \\approx 10^{-p}$, cần truyền ít nhất $10^{p+2}$ bit (để thu khoảng $100$ lỗi thống kê). Với 500 bit như bài lab nhập môn, đường mô phỏng chỉ mịn ở vùng SNR thấp ($\\mathrm{BER} \\ge 10^{-2}$).</li>' +
            '</ul></div>'
        },
        {
          id: '12.4',
          title: '12.4 Lab 4: Mô phỏng Biểu đồ mắt với bộ lọc RC / RRC ($\\alpha=0.5$ vs $1$)',
          summary: 'Giải thích cơ chế chèn số 0 (upsampling), xử lý điểm kỳ dị $0/0$ của hàm Raised Cosine (giá trị $\\pi/4$) và lệnh <code>reshape</code> tạo biểu đồ mắt.',
          contentHtml:
            '<p>Lab 4 minh họa trực quan ảnh hưởng của hệ số uốn roll-off $\\alpha$ lên hình dạng biểu đồ mắt của chùm QPSK:</p>' +
            '<pre class="code-block">N = 10^4; fs = 10;                          % 10,000 ký hiệu, lấy mẫu thừa fs = 10 mẫu/T\n' +
            'am = 2*(rand(1,N)&gt;0.5)-1 + 1i*(2*(rand(1,N)&gt;0.5)-1);   % Ký hiệu QPSK {±1 ± j}\n' +
            't = -fs:1/fs:fs;                            % Trục thời gian đối xứng chuẩn hóa theo T\n' +
            'sincOp = sin(pi*t) ./ (pi*t); sincOp(abs(t) &lt; 1e-10) = 1;\n' +
            'cosOp = cos(alpha*pi*t) ./ (1 - (2*alpha*t).^2);\n' +
            'cosOp(abs(1 - (2*alpha*t).^2) &lt; 1e-10) = pi/4;         % Khử điểm kỳ dị 0/0 bằng L&#39;Hôpital!\n' +
            'gt = sincOp .* cosOp;                       % Đáp ứng xung Raised Cosine\n' +
            'amU = reshape([am; zeros(fs-1, N)], 1, []); % Upsampling: chèn (fs-1) số 0 giữa các ký hiệu\n' +
            'st = conv(amU, gt);                         % Lọc tạo xung phát (tích chập)\n' +
            'eyeMat = reshape(st(1:10000), fs*2, []).\';  % Cắt thành từng cửa sổ dài 2T = 20 mẫu\n' +
            'plot(0:1/fs:1.99, real(eyeMat).\', "b"); grid on;</pre>' +
            '<div class="method-box"><div class="box-title">🧭 Giải thích 3 chi tiết tinh tế trong đoạn code Lab 4</div>' +
            '<ul>' +
            '<li><strong>Tại sao <code>cosOp</code> gán bằng $\\pi / 4$ khi $1 - (2\\alpha t)^2 = 0$?</strong> Tại $t = \\pm\\frac{T}{2\\alpha}$, cả tử lẫn mẫu đều bằng $0$. Áp dụng quy tắc L\'Hôpital: $\\lim_{t\\to T/(2\\alpha)} \\frac{-\\alpha\\pi\\sin(\\alpha\\pi t/T)}{-8\\alpha^2 t/T^2} = \\frac{-\\alpha\\pi(1)}{-4\\alpha} = \\mathbf{\\frac{\\pi}{4}}$!</li>' +
            '<li><strong>So sánh trực quan $\\alpha = 0.5$ vs $\\alpha = 1$:</strong> Khi $\\alpha = 0.5$ tiết kiệm băng thông hơn ($B = 0.75/T$ so với $1/T$) nhưng mắt hẹp ngang hơn và đường cắt 0 tỏa rộng hơn; khi $\\alpha = 1$, băng thông rộng gấp đôi Nyquist nhưng <strong>độ mở mắt ngang rộng nhất</strong>, cực kỳ bền vững trước sai lệch đồng bộ!</li>' +
            '<li><strong>Lấy <code>real(eyeMat)</code>:</strong> Vẽ kênh đồng pha I (2 mức $\\pm 1$) tạo biểu đồ 1 mắt; nếu dùng <code>imag(eyeMat)</code> ta được biểu đồ mắt của kênh Q.</li>' +
            '</ul></div>'
        }
      ]
    }
  ]);
})();
