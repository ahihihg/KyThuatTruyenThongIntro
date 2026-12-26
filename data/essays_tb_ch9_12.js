/* =========================================================
   Upgraded Textbook Essays (Chapters 9 - 12, 28 essays)
   Each essay includes: approach, detailed step-by-step solutionHtml, generalMethod
   ========================================================= */
(function () {
  window.KTTT_DATA.registerEssays([
    // --- CHƯƠNG 9 (9 essays) ---
    {
      id: 'es-tb-9-1', chapter: 9, sectionId: '9.2', typeId: 5, source: 'Giáo trình IT4593',
      title: 'BT 9.1: Kiểm tra Nyquist cho cơ sở xung rộng $2T$ ($b_1(t)=\\frac{1}{\\sqrt{2T}}P_{2T}(t)$)',
      prompt: 'Cho $\\mathcal{B}=\\{\\frac{1}{\\sqrt{2T}}P_{2T}(t)\\}$ với bộ lọc phối hợp. 1) Định nghĩa và vẽ $p(t), q(t), x(t)$; 2) Kiểm tra tiêu chuẩn Nyquist miền thời gian.',
      hint: '$p(t)$ rộng $2T$, tích chập với $q(t)=p(2T-t)$ cho tam giác rộng $4T$ đỉnh tại $2T$.',
      approach: 'Bài toán kiểm tra điều kiện triệt tiêu ISI khi xung phát có độ rộng <strong>$2T$</strong> (dài gấp đôi chu kỳ ký hiệu $T$!). Ta thiết kế bộ lọc phối hợp tương ứng $q(t) = p(2T - t)$, tính tích chập $x(t) = (p*q)(t)$ trên $[0, 4T]$, rồi đánh giá các mẫu $x(t_0 + iT)$ tại $t_0 = 2T$ (Mục 9.2 &amp; 9.3).',
      solutionHtml:
        '<ol>' +
        '<li><strong>1) Xác định $p(t), q(t)$ và tích chập $x(t) = p(t) * q(t)$:</strong><br>' +
        '• Xung phát: $p(t) = \\frac{1}{\\sqrt{2T}}P_{2T}(t)$ (cao $\\frac{1}{\\sqrt{2T}}$ trên $[0, 2T]$, bằng $0$ ngoài).<br>' +
        '• Bộ lọc phối hợp: $q(t) = p(2T - t) = \\frac{1}{\\sqrt{2T}}P_{2T}(t)$ (do $P_{2T}$ đối xứng trên $[0, 2T]$).<br>' +
        '• Tích chập hai xung chữ nhật rộng $2T$ cao $\\frac{1}{\\sqrt{2T}}$ cho <strong>tam giác cân trên $[0, 4T]$</strong>: $$x(t) = \\begin{cases} \\frac{t}{2T}, & 0 \\le t \\le 2T \\\\ 2 - \\frac{t}{2T}, & 2T &lt; t \\le 4T \\\\ 0, & \\text{khác} \\end{cases}$$ (Kiểm tra đỉnh: $x(2T) = 1 = E_p$ ✓; cắt $0$ tại $t=0$ và $t=4T$).</li>' +
        '<li><strong>2) Kiểm tra tiêu chuẩn Nyquist miền thời gian (tại mốc đỉnh $t_0 = 2T$):</strong><br>' +
        '• $i = 0$: $x(2T) = 1$.<br>' +
        '• $i = -1$: $x(2T - T) = x(T) = \\frac{T}{2T} = \\mathbf{0.5 \\neq 0}$!<br>' +
        '• $i = +1$: $x(2T + T) = x(3T) = 2 - \\frac{3T}{2T} = \\mathbf{0.5 \\neq 0}$!<br>' +
        '• Các $|i| \\ge 2$: $x(2T + iT) = 0$.<br>' +
        '<strong>Kết luận:</strong> Do $x(t_0 \\pm T) = 0.5 \\neq 0$, hệ thống <strong>KHÔNG thỏa mãn tiêu chuẩn Nyquist</strong> — mỗi ký hiệu bị chồng ISI từ cả ký hiệu ngay trước lẫn ngay sau ($\\rho[n] = a[n] + 0.5a[n-1] + 0.5a[n+1]$)!</li>' +
        '</ol>',
      generalMethod: 'Khi kiểm tra Nyquist miền thời gian cho xung chữ nhật rộng $W$: tích chập MF là tam giác cân rộng $2W$ đỉnh tại $t_0 = W$. Chỉ cần so $W$ với chu kỳ ký hiệu $T$: nếu $W \\le T$ thì $x(t_0 \\pm kT) = 0\\ (k\\neq 0)$ (<strong>không ISI</strong>); nếu $W &gt; T$ thì ít nhất $x(t_0 \\pm T) = 1 - T/W &gt; 0$ (<strong>có ISI</strong>!).'
    },
    {
      id: 'es-tb-9-2', chapter: 9, sectionId: '9.4', typeId: 5, source: 'Giáo trình IT4593',
      title: 'BT 9.2: Tìm $p(t)$ cho bộ lọc thông thấp lý tưởng với $p(t)=q(t)$',
      prompt: 'Cho bộ lọc thông thấp lý tưởng có đáp ứng tổng $X(f)=T\\,\\mathrm{rect}(fT)$. Biết $p(t)=q(t)$, tìm $p(t)$.',
      hint: 'Vì $P(f)=Q(f)=\\sqrt{X(f)}$ và $\\mathrm{rect}$ bằng $\\sqrt{T}\\,\\mathrm{rect}$, chỉ thay đổi biên độ thành $\\frac{1}{\\sqrt{T}}$.',
      approach: 'Vì đáp ứng tổng thể của bộ tạo xung phát và bộ lọc thu là $X(f) = P(f)Q(f)$, khi thiết kế cân đối $p(t) = q(t)$ (vừa thỏa Nyquist không ISI vừa tối ưu SNR theo Matched Filter đối với xung chẵn thực!), ta lấy căn bậc hai $P(f) = \\sqrt{X(f)}$ rồi biến đổi Fourier ngược (Mục 9.4).',
      solutionHtml:
        '<ol>' +
        '<li><strong>Bước 1 — Tách căn bậc hai trong miền tần số:</strong> Từ $P(f)Q(f) = X(f) = T\\,\\mathrm{rect}(fT)$ và $P(f) = Q(f)$ (vì $\\mathrm{rect}(fT) \\in \\{0, 1\\}$ nên $\\sqrt{\\mathrm{rect}(fT)} = \\mathrm{rect}(fT)$): $$P(f) = Q(f) = \\sqrt{T\\,\\mathrm{rect}(fT)} = \\sqrt{T}\\,\\mathrm{rect}(fT)$$</li>' +
        '<li><strong>Bước 2 — Biến đổi Fourier ngược</strong> (dùng cặp chuẩn $T\\,\\mathrm{rect}(fT) \\leftrightarrow \\mathrm{sinc}(t/T)$): $$p(t) = \\mathcal{F}^{-1}\\!\\left\\{\\frac{1}{\\sqrt{T}}\\cdot T\\,\\mathrm{rect}(fT)\\right\\} = \\mathbf{\\frac{1}{\\sqrt{T}}\\,\\mathrm{sinc}\\!\\left(\\frac{t}{T}\\right) = \\frac{1}{\\sqrt{T}}\\frac{\\sin(\\pi t/T)}{\\pi t/T}}$$</li>' +
        '<li><strong>Bước 3 — Kiểm tra năng lượng đơn vị:</strong> Theo Parseval, $E_p = \\int_{-\\infty}^{\\infty} |P(f)|^2\\,df = \\int_{-1/(2T)}^{1/(2T)} T\\,df = T \\cdot \\frac{1}{T} = \\mathbf{1}$ ✓!</li>' +
        '</ol>',
      generalMethod: 'Mỗi khi đề yêu cầu tách $X(f) = P(f)Q(f)$ thành hai bộ lọc giống hệt nhau ($p(t)=q(t)$) cho kênh không méo: (1) Kiểm tra $X(f) \\ge 0$ thực chẵn; (2) Lấy $P(f) = \\sqrt{X(f)}$; (3) Biến đổi Fourier ngược và tự kiểm chứng năng lượng $\\int |P(f)|^2 df = \\int X(f) df$ (bằng $x(0)=1$!).'
    },
    {
      id: 'es-tb-9-3', chapter: 9, sectionId: '9.4', typeId: 5, source: 'Giáo trình IT4593',
      title: 'BT 9.3: Tìm $p(t)$ khi $X(f)$ là Raised Cosine và $p(t)=q(t)$ (RRC)',
      prompt: 'Cho đáp ứng tổng là Raised Cosine $X(f)$. Biết bộ lọc phát và thu giống nhau $p(t)=q(t)$, tìm công thức $p(t)$.',
      hint: 'Đây chính là đáp ứng xung của bộ lọc Root Raised Cosine (RRC).',
      approach: 'Tương tự BT 9.2 nhưng thay $X(f)$ từ LPF lý tưởng sang bộ lọc Raised Cosine $X_{\\mathrm{RC}}(f)$ với hệ số uốn $\\alpha \\in [0, 1]$ (Mục 9.4). Lấy $P(f) = Q(f) = \\sqrt{X_{\\mathrm{RC}}(f)}$ thu được bộ lọc <strong>Root Raised Cosine (RRC)</strong>.',
      solutionHtml:
        '<ol>' +
        '<li><strong>Bước 1 — Đáp ứng tần số RRC:</strong> Vì $X_{\\mathrm{RC}}(f) \\ge 0$ thực chẵn trên toàn trục tần số: $$P(f) = Q(f) = \\sqrt{X_{\\mathrm{RC}}(f)} = \\begin{cases} \\sqrt{T}, & |f| \\le \\frac{1-\\alpha}{2T} \\\\ \\sqrt{\\frac{T}{2}\\left[1 + \\cos\\!\\left(\\frac{\\pi T}{\\alpha}\\left(|f| - \\frac{1-\\alpha}{2T}\\right)\\right)\\right]}, & \\frac{1-\\alpha}{2T} &lt; |f| \\le \\frac{1+\\alpha}{2T} \\\\ 0, & |f| &gt; \\frac{1+\\alpha}{2T} \\end{cases}$$</li>' +
        '<li><strong>Bước 2 — Đáp ứng xung miền thời gian $p(t) = \\mathcal{F}^{-1}\\{P(f)\\}$:</strong> $$p(t) = \\mathbf{\\frac{1}{\\sqrt{T}}\\frac{\\sin\\!\\left(\\pi\\frac{t}{T}(1-\\alpha)\\right) + 4\\alpha\\frac{t}{T}\\cos\\!\\left(\\pi\\frac{t}{T}(1+\\alpha)\\right)}{\\pi\\frac{t}{T}\\left[1 - \\left(4\\alpha\\frac{t}{T}\\right)^2\\right]}}$$</li>' +
        '<li><strong>Bước 3 — Giá trị tại 2 điểm kỳ dị $0/0$ (dùng khi code MATLAB):</strong><br>' +
        '• Tại $t = 0$: $p(0) = \\frac{1}{\\sqrt{T}}\\left(1 - \\alpha + \\frac{4\\alpha}{\\pi}\\right)$.<br>' +
        '• Tại $t = \\pm\\frac{T}{4\\alpha}$: $p\\!\\left(\\pm\\frac{T}{4\\alpha}\\right) = \\frac{\\alpha}{\\sqrt{2T}}\\left[\\left(1+\\frac{2}{\\pi}\\right)\\sin\\!\\left(\\frac{\\pi}{4\\alpha}\\right) + \\left(1-\\frac{2}{\\pi}\\right)\\cos\\!\\left(\\frac{\\pi}{4\\alpha}\\right)\\right]$.</li>' +
        '</ol>',
      generalMethod: 'Phân biệt nhanh công thức RC vs RRC trong thi cử: (1) <strong>RC</strong> có mẫu $1 - (2\\alpha t/T)^2$, tự thỏa Nyquist; (2) <strong>RRC</strong> có thừa số $1/\\sqrt{T}$ và mẫu $1 - (4\\alpha t/T)^2$, chỉ thỏa Nyquist khi ghép nối tiếp cặp 2 bộ lọc RRC (phát + thu).'
    },
    {
      id: 'es-tb-9-4', chapter: 9, sectionId: '9.2', typeId: 5, source: 'Giáo trình IT4593',
      title: 'BT 9.4: Tích chập & kiểm tra ISI cho $p(t)=\\frac{1}{\\sqrt{T}}P_T(t)$',
      prompt: 'Cho $p(t)=\\frac{1}{\\sqrt{T}}$ trên $[0, T)$ ($0$ khác). 1) Tìm MF $q(t)$; 2) Tính $x(t)=p(t)*q(t)$; 3) Vẽ $x(t)$ và kiểm tra ISI.',
      hint: 'Xung hữu hạn trên $[0, T)$ tự triệt tiêu ISI tại $t_0=T$.',
      approach: 'Đây là dạng bài đối lập trực tiếp với BT 9.1 (xung rộng đúng bằng $T$ thay vì $2T$!). Thực hiện đủ 3 bước chuẩn: xác định $q(t)=p(T-t)$, tính tích chập ra tam giác cân trên $[0, 2T]$, rồi thay mốc lấy mẫu $t_n = T + iT$ để kiểm tra $x(t_n) = \\delta[i]$ (Mục 9.2).',
      solutionHtml:
        '<ol>' +
        '<li><strong>1) Bộ lọc phối hợp $q(t)$:</strong> $$q(t) = p(T - t) = \\frac{1}{\\sqrt{T}}P_T(T - t) = \\frac{1}{\\sqrt{T}}P_T(t) = \\begin{cases} \\frac{1}{\\sqrt{T}}, & 0 &lt; t \\le T \\\\ 0, & \\text{khác} \\end{cases}$$</li>' +
        '<li><strong>2) Tích chập $x(t) = (p * q)(t)$:</strong><br>' +
        '• $0 \\le t \\le T$: $x(t) = \\int_0^t \\frac{1}{\\sqrt{T}}\\cdot\\frac{1}{\\sqrt{T}}\\,d\\tau = \\mathbf{\\frac{t}{T}}$.<br>' +
        '• $T &lt; t \\le 2T$: $x(t) = \\int_{t-T}^T \\frac{1}{T}\\,d\\tau = \\mathbf{2 - \\frac{t}{T}}$.<br>' +
        '• Ngoài $[0, 2T]$: $x(t) = \\mathbf{0}$.</li>' +
        '<li><strong>3) Mô tả đồ thị &amp; kiểm tra ISI:</strong> $x(t)$ là tam giác cân trên $[0, 2T]$, đỉnh tại $(T, 1)$ (bằng $E_p = 1$). Chọn mốc lấy mẫu $t_0 = T$:<br>' +
        '• $i = 0$: $x(T) = 1$.<br>' +
        '• Mọi $i \\in \\mathbb{Z}\\setminus\\{0\\}$: $t = (1+i)T \\in \\{\\dots, -T, 0, 2T, 3T, \\dots\\} \\implies x(T + iT) = \\mathbf{0}$.<br>' +
        '<strong>Kết luận:</strong> Hệ thống thỏa mãn tiêu chuẩn Nyquist — <strong>không gây ISI</strong> (tuy nhiên phổ $\\mathrm{sinc}^2(fT)$ kéo dài vô hạn).</li>' +
        '</ol>',
      generalMethod: 'Mọi xung hữu hạn thời gian nằm gọn trong $[0, T]$ khi ghép với bộ lọc phối hợp $q(t)=p(T-t)$ đều tạo ra $x(t)$ chỉ khác $0$ trên $(0, 2T)$, do đó tự động thỏa mãn $x(T+iT) = E_p\\,\\delta[i]$ (zero ISI) — cái giá phải trả là băng thông tuyệt đối vô hạn!'
    },
    {
      id: 'es-tb-9-5', chapter: 9, sectionId: '9.3', typeId: 5, source: 'Giáo trình IT4593',
      title: 'BT 9.5: Kiểm tra tiêu chuẩn Nyquist và băng thông của $x(t)=\\mathrm{sinc}(t/T)$',
      prompt: 'Cho $x(t)=\\frac{\\sin(\\pi t/T)}{\\pi t/T}$. 1) Tính $x(iT)$ ($i\\in\\mathbb{Z}$); 2) Có triệt tiêu ISI không?; 3) Tính băng thông chiếm dụng.',
      hint: 'Với $i\\neq 0$, $\\sin(\\pi i)=0$.',
      approach: 'Xung $\\mathrm{sinc}(t/T)$ là nghiệm lý tưởng kinh điển của tiêu chuẩn Nyquist với băng thông nhỏ nhất có thể ($\\alpha = 0$, Mục 9.3 &amp; 9.4). Ta kiểm tra trường hợp $i=0$ bằng giới hạn cơ bản $\\lim_{u\\to 0}\\frac{\\sin u}{u}=1$, các $i\\neq 0$ bằng $\\sin(\\pi i)=0$, rồi đọc băng thông từ phổ $X(f)=T\\,\\mathrm{rect}(fT)$.',
      solutionHtml:
        '<ol>' +
        '<li><strong>1) Tính $x(iT)$ với mọi $i \\in \\mathbb{Z}$:</strong><br>' +
        '• Với $i = 0$ ($t \\to 0$): $x(0) = \\lim_{t\\to 0}\\frac{\\sin(\\pi t/T)}{\\pi t/T} = \\mathbf{1}$.<br>' +
        '• Với $i \\in \\mathbb{Z}\\setminus\\{0\\}$: $x(iT) = \\frac{\\sin(\\pi i)}{\\pi i} = \\frac{0}{\\pi i} = \\mathbf{0}$.<br>' +
        'Tóm tắt: $x(iT) = \\delta[i]$.</li>' +
        '<li><strong>2) Kết luận ISI:</strong> Thỏa mãn hoàn toàn tiêu chuẩn Nyquist miền thời gian (tại mốc $t_0 = 0$) nên <strong>triệt tiêu 100% ISI</strong> (dù xung kéo dài vô hạn hai phía!).</li>' +
        '<li><strong>3) Băng thông chiếm dụng:</strong> Theo cặp biến đổi Fourier $x(t) = \\mathrm{sinc}(t/T) \\leftrightarrow X(f) = T\\,\\mathrm{rect}(fT)$, phổ chỉ khác $0$ trên $[-\\frac{1}{2T},\\ +\\frac{1}{2T}]$. Vậy băng thông băng cơ sở tuyệt đối là <strong>$B = \\frac{1}{2T} = \\frac{R_s}{2}$</strong> (đây là giới hạn tối thiểu Nyquist!).</li>' +
        '</ol>',
      generalMethod: 'Khi kiểm tra Nyquist cho bất kỳ hàm dạng $x(t) = \\mathrm{sinc}(t/T) \\cdot g(t)$: chỉ cần xác nhận (1) $g(0) = 1$; (2) $g(iT)$ hữu hạn với mọi $i \\neq 0$ (nếu gặp $0/0$ dùng L\'Hôpital); khi đó tự động suy ra $x(iT) = \\delta[i]$!'
    },
    {
      id: 'es-tb-9-6', chapter: 9, sectionId: '9.4', typeId: 5, source: 'Giáo trình IT4593',
      title: 'BT 9.6: Băng thông bộ lọc Cos nâng ($\\alpha=0.5,\\ R=1\\;\\mathrm{MHz}$) & So sánh $\\alpha=0$ vs $1$',
      prompt: 'Cho hệ thống Raised Cosine $\\alpha=0.5$, tốc độ ký hiệu $R=1/T=1\\;\\mathrm{MHz}$. 1) Tính băng thông; 2) Viết dạng $p(t)$ khi dùng RRC phát–thu; 3) So sánh băng thông khi $\\alpha=0$ và $\\alpha=1$.',
      hint: '$B = \\frac{1+\\alpha}{2T} = \\frac{R(1+\\alpha)}{2}$.',
      approach: 'Vận dụng trực tiếp công thức băng thông của Raised Cosine / Root Raised Cosine (Mục 9.4) và minh họa sự đánh đổi cốt lõi của hệ số uốn roll-off $\\alpha \\in [0, 1]$ giữa <strong>tiết kiệm băng thông</strong> ($\\alpha$ nhỏ) và <strong>dễ thực thi / độ mở mắt rộng chống jitter</strong> ($\\alpha$ lớn).',
      solutionHtml:
        '<ol>' +
        '<li><strong>1) Băng thông tuyệt đối băng cơ sở khi $\\alpha = 0.5$:</strong> $$B = \\frac{1 + \\alpha}{2T} = \\frac{R(1 + \\alpha)}{2} = \\frac{1\\;\\mathrm{MHz} \\times (1 + 0.5)}{2} = \\mathbf{0.75\\;[\\mathrm{MHz}]}$$ (Lưu ý: nếu là kênh thông dải như $m$-PSK/$m$-ASK thì băng thông gấp đôi $= R(1+\\alpha) = 1.5\\;\\mathrm{MHz}$).</li>' +
        '<li><strong>2) Dạng đáp ứng xung $p(t)$ khi dùng cặp RRC phát–thu</strong> ($T = 1/R = 1\\;\\mu\\mathrm{s},\\ \\alpha = 0.5$): $$p(t) = \\frac{1}{\\sqrt{T}}\\frac{\\sin\\!\\left(0.5\\pi t/T\\right) + 2(t/T)\\cos\\!\\left(1.5\\pi t/T\\right)}{\\pi (t/T)\\left[1 - (2t/T)^2\\right]}$$</li>' +
        '<li><strong>3) So sánh $\\alpha = 0$ vs $\\alpha = 1$:</strong><br>' +
        '• Khi $\\alpha = 0$ (LPF lý tưởng): $B = \\frac{R}{2} = \\mathbf{0.5\\;\\mathrm{MHz}}$ — tiết kiệm phổ nhất nhưng không khả thi thực tế (đuôi $1/|t|$, rất nhạy jitter).<br>' +
        '• Khi $\\alpha = 1$: $B = R = \\mathbf{1.0\\;\\mathrm{MHz}}$ — tốn gấp đôi băng thông so với $\\alpha=0$ (và thêm $33\\%$ so với $\\alpha=0.5$), bù lại đuôi tắt cực nhanh ($1/|t|^3$) và độ mở mắt ngang rộng nhất.</li>' +
        '</ol>',
      generalMethod: 'Khi tính băng thông Raised Cosine / RRC: luôn xác nhận ngay kênh là <strong>băng cơ sở</strong> ($B = \\frac{R_s(1+\\alpha)}{2}$) hay <strong>thông dải</strong> ($B = R_s(1+\\alpha)$), và lưu ý $R_s = R_b / \\log_2 m$ nếu đề cho tốc độ bit $R_b$.'
    },
    {
      id: 'es-tb-9-7', chapter: 9, sectionId: '9.4', typeId: 5, source: 'Giáo trình IT4593',
      title: 'BT 9.7: Thiết kế roll-off $\\alpha$ tối đa khi $B\\le 2.5\\;\\mathrm{MHz}$ ($R=1\\;\\mathrm{MHz}$)',
      prompt: 'Yêu cầu không ISI, $B\\le 2.5\\;\\mathrm{MHz}$, $R=1/T=1\\;\\mathrm{MHz}$. 1) Tìm $\\alpha_{\\max}$ của Raised Cosine; 2) Băng thông bộ lọc RRC mỗi bên.',
      hint: 'Lưu ý $0 \\le \\alpha \\le 1$ theo định nghĩa Raised Cosine!',
      approach: 'Bài toán có một <strong>bẫy ràng buộc miền xác định</strong> rất hay gặp: giải bất phương trình băng thông cho $\\alpha \\le 4$, nhưng theo định nghĩa chuẩn của bộ lọc Raised Cosine thì $\\alpha$ chỉ được phép nằm trong đoạn <strong>$[0, 1]$</strong>!',
      solutionHtml:
        '<ol>' +
        '<li><strong>1) Giải điều kiện băng thông kết hợp ràng buộc $\\alpha \\in [0, 1]$:</strong><br>' +
        '• Băng thông băng cơ sở RC: $B = \\frac{R(1+\\alpha)}{2} \\le 2.5\\;\\mathrm{MHz} \\iff \\frac{1\\cdot(1+\\alpha)}{2} \\le 2.5 \\iff 1 + \\alpha \\le 5 \\iff \\alpha \\le 4$.<br>' +
        '• Kết hợp điều kiện định nghĩa chuẩn của bộ lọc Cos nâng $0 \\le \\alpha \\le 1$: $$\\alpha_{\\max} = \\min(4,\\ 1) = \\mathbf{1}$$ (Nếu đề là kênh thông dải $B = R(1+\\alpha) \\le 2.5 \\implies \\alpha \\le 1.5$, vẫn bị chặn bởi $\\alpha_{\\max} = 1$!).</li>' +
        '<li><strong>2) Băng thông mỗi bộ lọc RRC (phát và thu):</strong><br>' +
        'Vì $P_{\\mathrm{RRC}}(f) = \\sqrt{X_{\\mathrm{RC}}(f)}$ có cùng miền hỗ trợ tần số khác $0$ với $X_{\\mathrm{RC}}(f)$, nên băng thông tuyệt đối của <strong>mỗi bộ lọc RRC</strong> vẫn đúng bằng $B_{\\mathrm{RC}}$: với $\\alpha = 1$, $B_{\\mathrm{RRC}} = \\frac{1+1}{2}\\times 1\\;\\mathrm{MHz} = \\mathbf{1.0\\;\\mathrm{MHz}}$ (dư $1.5\\;\\mathrm{MHz}$ so với giới hạn $2.5\\;\\mathrm{MHz}$, có thể dùng làm dải bảo vệ).</li>' +
        '</ol>',
      generalMethod: 'Khi tìm $\\alpha_{\\max}$ của bộ lọc RC/RRC từ giới hạn băng thông $B_{\\max}$: luôn giải $\\alpha \\le \\frac{2B_{\\max}}{R_s} - 1$ (băng cơ sở) rồi lấy <strong>$\\min(\\cdot,\\ 1)$</strong> vì $\\alpha$ không bao giờ được vượt quá $1$ (và nếu ra âm thì không tồn tại nghiệm không-ISI!).'
    },
    {
      id: 'es-tb-9-8', chapter: 9, sectionId: '9.4', typeId: 5, source: 'Giáo trình IT4593',
      title: 'BT 9.8: Kiểm tra tiêu chuẩn Nyquist miền tần số cho RC với $\\alpha = 1$',
      prompt: 'Cho $x(t) = \\frac{\\sin(\\pi t/T)}{\\pi t/T}\\frac{\\cos(\\pi t/T)}{1-(2t/T)^2}$. 1) Tìm $X(f)$; 2) Kiểm tra tiêu chuẩn Nyquist miền tần số với các khoảng dịch $f_{\\max} \\lessgtr 1/(2T)$.',
      hint: 'Đây là bộ lọc Raised Cosine ứng với $\\alpha = 1$, phổ khác $0$ trên $[-1/T, 1/T]$.',
      approach: 'Nhận diện ngay hệ số nhân trước $\\pi t/T$ trong hàm cosine là $\\alpha = 1$ (vì $\\frac{1-\\alpha}{2T} = 0$, không còn vùng phẳng!). Ta viết $X(f)$ ở dạng gọn $T\\cos^2(\\pi fT/2)$ và kiểm tra tổng Poisson $\\sum_n X(f-n/T) = T$ trên chu kỳ $[0, 1/T]$.',
      solutionHtml:
        '<ol>' +
        '<li><strong>1) Phổ $X(f)$ của Raised Cosine với $\\alpha = 1$:</strong> $$X(f) = \\begin{cases} \\frac{T}{2}\\big[1 + \\cos(\\pi f T)\\big] = T\\cos^2\\!\\left(\\frac{\\pi f T}{2}\\right), & |f| \\le \\frac{1}{T} \\\\ 0, & |f| &gt; \\frac{1}{T} \\end{cases}$$ (Đỉnh $X(0) = T$, giảm mượt về $0$ tại $f = \\pm 1/T$; băng thông cực đại $f_{\\max} = \\frac{1}{T}$).</li>' +
        '<li><strong>2) Kiểm tra tiêu chuẩn Nyquist miền tần số $\\sum_{n=-\\infty}^{\\infty} X(f - n/T) = T$:</strong><br>' +
        'Vì tổng tuần hoàn với chu kỳ $1/T$, ta chỉ cần kiểm tra trên $f \\in [0, 1/T]$. Ở đây $f_{\\max} = \\frac{1}{T} &gt; \\frac{1}{2T}$, nên trên $[0, 1/T]$ <em>chỉ có đúng 2 bản sao</em> khác $0$ chồng lên nhau là $n = 0$ ($X(f)$) và $n = 1$ ($X(f - 1/T)$): $$\\begin{aligned} \\sum_{n=-\\infty}^{\\infty} X\\!\\left(f - \\frac{n}{T}\\right) &= X(f) + X\\!\\left(f - \\frac{1}{T}\\right) \\\\ &= T\\cos^2\\!\\left(\\frac{\\pi f T}{2}\\right) + T\\cos^2\\!\\left(\\frac{\\pi f T}{2} - \\frac{\\pi}{2}\\right) \\\\ &= T\\left[\\cos^2\\!\\left(\\frac{\\pi f T}{2}\\right) + \\sin^2\\!\\left(\\frac{\\pi f T}{2}\\right)\\right] = \\mathbf{T} \\end{aligned}$$' +
        'Ngược lại, nếu cắt phổ xuống $f_{\\max} &lt; \\frac{1}{2T}$, sẽ xuất hiện khoảng trống tần số $(f_{\\max},\\ \\frac{1}{T}-f_{\\max})$ khiến tổng bằng $0 \\neq T$ (chắc chắn có ISI!).</li>' +
        '</ol>',
      generalMethod: 'Mẹo kiểm tra $\\sum_{n} X(f - n/T) = T$ trong 3 bước: (1) Vì tổng tuần hoàn chu kỳ $1/T$, chỉ xét trên $f\\in[0, 1/T]$ (hoặc $[-\\frac{1}{2T}, \\frac{1}{2T}]$); (2) Liệt kê các chỉ số $n$ sao cho $|f - n/T| \\le f_{\\max}$; (3) Cộng đại số/lượng giác xem có triệt tiêu biến $f$ về đúng hằng số $T$ không.'
    },
    {
      id: 'es-tb-9-9', chapter: 9, sectionId: '9.4', typeId: 5, source: 'Giáo trình IT4593',
      title: 'BT 9.9: Kiểm tra tiêu chuẩn Nyquist miền tần số cho RC tổng quát ($0\\le\\alpha\\le 1$)',
      prompt: 'Cho $x(t)=\\frac{\\sin(\\pi t/T)}{\\pi t/T}\\frac{\\cos(\\alpha\\pi t/T)}{1-(2\\alpha t/T)^2}$. 1) Viết $X(f)$; 2) Kiểm tra tổng $\\sum X(f-n/T)=T$ với $f_{\\max} \\lessgtr \\frac{1+\\alpha}{2T}$.',
      hint: 'Tính đối xứng lẻ của vùng chuyển tiếp quanh $f=\\frac{1}{2T}$ giúp tổng hai bản sao luôn bằng $T$.',
      approach: 'Mở rộng phép kiểm chứng ở BT 9.8 cho hệ số roll-off bất kỳ $\\alpha \\in [0, 1]$. Ta chia đoạn chu kỳ $[0,\\ 1/T]$ thành 3 đoạn con (đầu phẳng, vùng chuyển tiếp chồng lấn, cuối phẳng) và chứng minh tổng $\\sum X(f-n/T)$ đều bằng đúng $T$ trên cả 3 đoạn.',
      solutionHtml:
        '<ol>' +
        '<li><strong>1) Phổ tổng quát của Raised Cosine:</strong> $$X(f) = \\begin{cases} T, & |f| \\le \\frac{1-\\alpha}{2T} \\\\ \\frac{T}{2}\\left[1 + \\cos\\!\\left(\\frac{\\pi T}{\\alpha}\\left(|f| - \\frac{1-\\alpha}{2T}\\right)\\right)\\right], & \\frac{1-\\alpha}{2T} &lt; |f| \\le \\frac{1+\\alpha}{2T} \\\\ 0, & |f| &gt; \\frac{1+\\alpha}{2T} \\end{cases}$$ (Băng thông cực đại $f_{\\max} = \\frac{1+\\alpha}{2T}$).</li>' +
        '<li><strong>2) Kiểm tra tổng $\\sum_{n} X(f - n/T)$ trên chu kỳ $f \\in [0,\\ 1/T]$:</strong><br>' +
        '• <em>Đoạn 1: $0 \\le f \\le \\frac{1-\\alpha}{2T}$:</em> Chỉ có $n=0$ khác $0$ (vì $1/T - f \\ge \\frac{1+\\alpha}{2T}$), nên tổng $= X(f) = \\mathbf{T}$.<br>' +
        '• <em>Đoạn 2 (chồng lấn): $\\frac{1-\\alpha}{2T} &lt; f &lt; \\frac{1+\\alpha}{2T}$:</em> Chỉ có $n=0$ và $n=1$ khác $0$. Đặt $\\theta = \\frac{\\pi T}{\\alpha}\\left(f - \\frac{1-\\alpha}{2T}\\right)$, suy ra với $|f - 1/T| = 1/T - f$: $$\\frac{\\pi T}{\\alpha}\\left(\\frac{1}{T} - f - \\frac{1-\\alpha}{2T}\\right) = \\frac{\\pi T}{\\alpha}\\left(\\frac{\\alpha}{T} - \\left(f - \\frac{1-\\alpha}{2T}\\right)\\right) = \\pi - \\theta$$ Cộng lại (nhờ $\\cos(\\pi - \\theta) = -\\cos\\theta$): $$X(f) + X\\!\\left(f - \\frac{1}{T}\\right) = \\frac{T}{2}(1 + \\cos\\theta) + \\frac{T}{2}(1 - \\cos\\theta) = \\mathbf{T}$$' +
        '• <em>Đoạn 3: $\\frac{1+\\alpha}{2T} \\le f \\le \\frac{1}{T}$:</em> Chỉ có $n=1$ khác $0$, nên tổng $= X(f-1/T) = \\mathbf{T}$.<br>' +
        '<em>Lưu ý:</em> Nếu cắt phổ làm $f_{\\max} &lt; \\frac{1+\\alpha}{2T}$, phần bù $\\frac{T}{2}(1-\\cos\\theta)$ ở đoạn 2 bị mất đi $\\implies$ phá vỡ tính đối xứng lẻ và sinh ISI!</li>' +
        '</ol>',
      generalMethod: 'Mọi bộ lọc không-ISI có dải chuyển tiếp (không nhất thiết cos nâng — có thể là hình thang, tuyến tính...) chỉ cần thỏa <strong>điều kiện đối xứng lẻ quanh điểm $(\\frac{1}{2T},\\ \\frac{T}{2})$</strong>: $X(\\frac{1}{2T} - \\Delta f) + X(\\frac{1}{2T} + \\Delta f) = T$ với mọi $0 \\le \\Delta f \\le \\frac{\\alpha}{2T}$.'
    },

    // --- CHƯƠNG 10 (9 essays) ---
    {
      id: 'es-tb-10-1', chapter: 10, sectionId: '10.1', typeId: 8, source: 'Giáo trình IT4593',
      title: 'BT 10.1: Tốc độ bit tối đa của 2-PAM trên kênh băng cơ sở $B=4000\\;\\mathrm{Hz}$',
      prompt: 'Cho kênh băng cơ sở $B=4000\\;\\mathrm{Hz}$, tính $R_{b,\\max}$ của 2-PAM khi dùng: 1) LPF lý tưởng; 2) RRC $\\alpha=0.25$.',
      hint: '$R_b = \\frac{2B}{1+\\alpha}$.',
      approach: 'Áp dụng trực tiếp công thức hiệu suất phổ băng cơ sở của 2-PAM ($k = 1$, Mục 10.1): $B = \\frac{R_b(1+\\alpha)}{2} \\implies R_{b,\\max} = \\frac{2B}{1+\\alpha}$.',
      solutionHtml:
        '<ol>' +
        '<li><strong>1) Với LPF lý tưởng ($\\alpha = 0$):</strong> $$\\eta_{\\mathrm{id}} = 2\\;\\mathrm{bps/Hz} \\implies R_{b,\\max} = 2B = 2 \\times 4000 = \\mathbf{8000\\;[\\mathrm{bps}] = 8\\;[\\mathrm{kbps}]}$$</li>' +
        '<li><strong>2) Với cặp lọc RRC ($\\alpha = 0.25$):</strong> $$\\eta = \\frac{2}{1 + 0.25} = 1.6\\;\\mathrm{bps/Hz} \\implies R_{b,\\max} = \\frac{2B}{1 + \\alpha} = \\frac{8000}{1.25} = \\mathbf{6400\\;[\\mathrm{bps}] = 6.4\\;[\\mathrm{kbps}]}$$</li>' +
        '<li><strong>Nhận xét:</strong> Thêm roll-off $\\alpha=0.25$ làm tốc độ tối đa giảm còn $1/1.25 = 80\\%$ so với giới hạn lý tưởng Nyquist (giảm $1.6\\;\\mathrm{kbps}$), đổi lại bộ lọc thực thi được và bền với jitter.</li>' +
        '</ol>',
      generalMethod: 'Công thức vạn năng tính $R_{b,\\max}$ trên kênh băng thông $B$: (1) Băng cơ sở ($m$-PAM): $R_{b,\\max} = \\frac{2kB}{1+\\alpha}$; (2) Thông dải ($m$-ASK, $m$-PSK): $R_{b,\\max} = \\frac{kB}{1+\\alpha}$ (bằng đúng một nửa!).'
    },
    {
      id: 'es-tb-10-2', chapter: 10, sectionId: '10.4', typeId: 8, source: 'Giáo trình IT4593',
      title: 'BT 10.2: Tốc độ bit tối đa của 256-PAM trên kênh băng cơ sở $B=4000\\;\\mathrm{Hz}$',
      prompt: 'Cho $B=4000\\;\\mathrm{Hz}$, tính $R_{b,\\max}$ của 256-PAM khi dùng: 1) LPF lý tưởng; 2) RRC $\\alpha=0.2$.',
      hint: '256-PAM có $k = \\log_2 256 = 8$ bit/ký hiệu $\\implies R_b = \\frac{2kB}{1+\\alpha}$.',
      approach: 'Cùng kênh $4000\\;\\mathrm{Hz}$ như BT 10.1 nhưng nâng lên điều chế đa mức 256-PAM ($k = \\log_2 256 = 8$ bit/ký hiệu, Mục 10.4). Tốc độ ký hiệu tối đa $R_{s,\\max}$ giữ nguyên không đổi, còn tốc độ bit tăng đúng $k = 8$ lần!',
      solutionHtml:
        '<ol>' +
        '<li><strong>Bước 1 — Số bit trên mỗi ký hiệu:</strong> $m = 256 = 2^8 \\implies k = \\log_2 256 = \\mathbf{8\\;\\mathrm{bit/ký\\ hiệu}}$.</li>' +
        '<li><strong>1) Với LPF lý tưởng ($\\alpha = 0$):</strong><br>$R_{s,\\max} = 2B = 8000\\;\\mathrm{baud} \\implies R_{b,\\max} = k R_{s,\\max} = 8 \\times 8000 = \\mathbf{64{,}000\\;[\\mathrm{bps}] = 64\\;[\\mathrm{kbps}]}$ ($\\eta = 16\\;\\mathrm{bps/Hz}$).</li>' +
        '<li><strong>2) Với cặp lọc RRC ($\\alpha = 0.2$):</strong> $$R_{b,\\max} = \\frac{2kB}{1 + \\alpha} = \\frac{64{,}000}{1.2} \\approx \\mathbf{53{,}333.33\\;[\\mathrm{bps}] \\approx 53.33\\;[\\mathrm{kbps}]}$$ ($\\eta = 16/1.2 \\approx 13.33\\;\\mathrm{bps/Hz}$).</li>' +
        '</ol>',
      generalMethod: 'Khi tăng bậc $m$-PAM trên cùng một kênh băng thông $B$: luôn nhớ $R_{s,\\max} = \\frac{2B}{1+\\alpha}$ không hề thay đổi; chỉ nhân thêm $k = \\log_2 m$ để ra $R_{b,\\max}$ (và lưu ý thực tế cần SNR cực cao để duy trì BER chấp nhận được cho 256-PAM!).'
    },
    {
      id: 'es-tb-10-3', chapter: 10, sectionId: '10.4', typeId: 7, source: 'Giáo trình IT4593',
      title: 'BT 10.3: Tính $d_{\\min}$ của 4-PAM và 8-PAM khi $E_b = 1$',
      prompt: 'Vẽ chòm sao 4-PAM và 8-PAM. Tính khoảng cách Euclid tối thiểu $d_{\\min}$ khi năng lượng trung bình mỗi bit $E_b = 1$.',
      hint: 'Từ $E_b = \\frac{m^2-1}{12k}d_{\\min}^2 \\implies d_{\\min} = \\sqrt{\\frac{12k E_b}{m^2-1}}$.',
      approach: 'So sánh trực quan khoảng cách giữa các điểm chòm sao 4-PAM và 8-PAM khi chuẩn hóa <strong>cùng năng lượng trung bình mỗi bit $E_b = 1$</strong> (Mục 10.4). Ta suy diễn trực tiếp từ $E_s = \\frac{m^2-1}{3}a^2$ và $d_{\\min} = 2a$ để giải thích lý do BER tăng nhanh khi $m$ tăng.',
      solutionHtml:
        '<ol>' +
        '<li><strong>Công thức liên hệ tổng quát:</strong> Với $m$-PAM $\\{\\pm a, \\pm 3a, \\dots, \\pm(m-1)a\\}$ ($d_{\\min} = 2a \\implies a = d_{\\min}/2$): $$E_s = \\frac{m^2 - 1}{3}a^2 = \\frac{m^2 - 1}{12}d_{\\min}^2 \\implies E_b = \\frac{E_s}{k} = \\frac{m^2 - 1}{12k}d_{\\min}^2 \\implies d_{\\min} = \\sqrt{\\frac{12k E_b}{m^2 - 1}}$$</li>' +
        '<li><strong>4-PAM ($m=4,\\ k=2,\\ E_b=1$):</strong> Chòm sao 4 điểm đối xứng trên trục 1D: $\\{-3a, -a, +a, +3a\\}$. $$d_{\\min} = \\sqrt{\\frac{12\\times 2\\times 1}{4^2 - 1}} = \\sqrt{\\frac{24}{15}} = \\sqrt{1.6} \\approx \\mathbf{1.2649} \\qquad (a \\approx 0.6325)$$</li>' +
        '<li><strong>8-PAM ($m=8,\\ k=3,\\ E_b=1$):</strong> Chòm sao 8 điểm: $\\{\\pm a, \\pm 3a, \\pm 5a, \\pm 7a\\}$. $$d_{\\min} = \\sqrt{\\frac{12\\times 3\\times 1}{8^2 - 1}} = \\sqrt{\\frac{36}{63}} = \\sqrt{\\frac{4}{7}} \\approx \\mathbf{0.7559} \\qquad (a \\approx 0.3780)$$</li>' +
        '<li><strong>Nhận xét:</strong> Từ $4$-PAM lên $8$-PAM ở cùng $E_b$, $d_{\\min}$ giảm đi $1.67$ lần ($d_{\\min}^2$ giảm $2.8$ lần $\\approx 4.47\\;\\mathrm{dB}$!), làm xác suất lỗi tăng mạnh.</li>' +
        '</ol>',
      generalMethod: 'Khi so sánh $d_{\\min}$ của $m$-PAM ở cùng $E_b$: thuộc lòng $d_{\\min} = \\sqrt{\\frac{12k E_b}{m^2-1}}$ (hay nửa khoảng cách $a = \\sqrt{\\frac{3k E_b}{m^2-1}}$). Kiểm tra lại bằng 2-PAM ($m=2, k=1$): $d_{\\min} = \\sqrt{12/3} = 2\\sqrt{E_b}$ ✓!'
    },
    {
      id: 'es-tb-10-4', chapter: 10, sectionId: '10.2', typeId: 6, source: 'Giáo trình IT4593',
      title: 'BT 10.4: Tính BER của 2-PAM khi $E_b/N_0 = 8\\;\\mathrm{dB}$',
      prompt: 'Hệ thống 2-PAM trên kênh AWGN có $E_b/N_0 = 8\\;\\mathrm{dB}$. Tính xác suất lỗi bit lý thuyết và giải thích ý nghĩa.',
      hint: '$8\\;\\mathrm{dB} = 10^{0.8} \\approx 6.3096$.',
      approach: '2-PAM không ISI trên kênh AWGN đạt đúng giới hạn hiệu năng năng lượng đối cực (Mục 7.4 &amp; 10.2). Quy trình: đổi $8\\;\\mathrm{dB}$ sang tỷ số tuyến tính → khai căn → thay vào $\\frac{1}{2}\\mathrm{erfc}(\\cdot)$ → diễn giải thành số bit truyền trung bình có $1$ bit lỗi.',
      solutionHtml:
        '<ol>' +
        '<li><strong>Bước 1 — Đổi dB sang tuyến tính:</strong> $$\\frac{E_b}{N_0} = 10^{8/10} = 10^{0.8} \\approx 6.3096 \\implies \\sqrt{\\frac{E_b}{N_0}} \\approx 2.5119$$</li>' +
        '<li><strong>Bước 2 — Tính xác suất lỗi bit:</strong> $$\\mathrm{BER}_{2\\text{-PAM}} = \\frac{1}{2}\\mathrm{erfc}\\!\\left(\\sqrt{\\frac{E_b}{N_0}}\\right) = \\frac{1}{2}\\mathrm{erfc}(2.5119) \\approx \\frac{1}{2}(3.818\\times 10^{-4}) \\approx \\mathbf{1.91\\times 10^{-4}}$$</li>' +
        '<li><strong>Bước 3 — Giải thích ý nghĩa vật lý:</strong> Nghịch đảo $\\frac{1}{1.91\\times 10^{-4}} \\approx 5{,}236$, nghĩa là trung bình cứ truyền đi khoảng <strong>$5{,}236$ bit</strong> (tương đương ~654 byte) thì xảy ra <strong>$1$ bit bị lỗi</strong>. (Kiểm tra theo 2 mốc nhớ nhanh: $8\\;\\mathrm{dB}$ nằm giữa $6.8\\;\\mathrm{dB}\\leftrightarrow 10^{-3}$ và $8.4\\;\\mathrm{dB}\\leftrightarrow 10^{-4}$, nên $1.91\\times 10^{-4}$ hoàn toàn hợp lý!).</li>' +
        '</ol>',
      generalMethod: 'Khi tính BER từ $(E_b/N_0)_{\\mathrm{dB}}$: luôn nhớ (1) Đổi dB bằng $10^{\\mathrm{dB}/10}$ (không phải $10^{\\mathrm{dB}/20}$!); (2) Kiểm chứng độ hợp lý bằng 3 mốc chuẩn BPSK ($6.8\\to 10^{-3}$, $8.4\\to 10^{-4}$, $9.6\\to 10^{-5}$).'
    },
    {
      id: 'es-tb-10-5', chapter: 10, sectionId: '10.4', typeId: 4, source: 'Giáo trình IT4593',
      title: 'BT 10.5: Năng lượng từng ký hiệu trong 2-PAM và 4-PAM ($b_1(t)=\\frac{1}{\\sqrt{T}}P_T(t)$)',
      prompt: 'Với cơ sở trực chuẩn $b_1(t)=\\frac{1}{\\sqrt{T}}P_T(t)$ và bước mức $a$, tính năng lượng từng tín hiệu và $E_s, E_b$ cho 2-PAM và 4-PAM.',
      hint: 'Tín hiệu thứ $i$ có vector tọa độ $s_i$, năng lượng $E_{s_i} = s_i^2$.',
      approach: 'Áp dụng Định lý 4.1 (Bảo toàn năng lượng, Mục 4.5) cho các chùm $m$-PAM chuẩn đối xứng qua gốc với nửa khoảng cách $a$ ($d_{\\min} = 2a$, Mục 10.4), đồng thời đối chiếu với công thức tổng quát $E_s = \\frac{m^2-1}{3}a^2$.',
      solutionHtml:
        '<ol>' +
        '<li><strong>Trường hợp 2-PAM ($m=2,\\ k=1,\\ \\overline{\\mathcal{M}}=\\{-a, +a\\}$):</strong><br>' +
        '• Năng lượng từng tín hiệu: $E_{s_1} = (-a)^2 = a^2$, $E_{s_2} = (+a)^2 = a^2$.<br>' +
        '• Trung bình (đồng xác suất $1/2$): $E_s = \\frac{a^2 + a^2}{2} = \\mathbf{a^2}$, $E_b = \\frac{E_s}{1} = \\mathbf{a^2}$.<br>' +
        '• Kiểm tra công thức: $\\frac{2^2-1}{3}a^2 = a^2$ ✓.</li>' +
        '<li><strong>Trường hợp 4-PAM ($m=4,\\ k=2,\\ \\overline{\\mathcal{M}}=\\{-3a, -a, +a, +3a\\}$):</strong><br>' +
        '• Năng lượng từng tín hiệu: $E_{s_1} = E_{s_4} = (\\pm 3a)^2 = 9a^2$; $E_{s_2} = E_{s_3} = (\\pm a)^2 = a^2$.<br>' +
        '• Trung bình (đồng xác suất $1/4$): $E_s = \\frac{9a^2 + a^2 + a^2 + 9a^2}{4} = \\frac{20a^2}{4} = \\mathbf{5a^2}$; $E_b = \\frac{E_s}{2} = \\mathbf{2.5a^2}$.<br>' +
        '• Kiểm tra công thức: $\\frac{4^2-1}{3}a^2 = 5a^2$ ✓.</li>' +
        '</ol>',
      generalMethod: 'Với mọi $m$-PAM $\\{\\pm a, \\pm 3a,\\dots,\\pm(m-1)a\\}$ viết trên hàm cơ sở đơn vị $b_1(t)$: (1) Năng lượng từng mức là $(2i-1)^2 a^2$; (2) Trung bình $E_s = \\frac{m^2-1}{3}a^2$; (3) $E_b = E_s / \\log_2 m$ (lưu ý nếu đề viết thẳng biên độ $\\pm a P_T(t)$ chưa chia $\\sqrt{T}$ thì phải nhân thêm $T$!).'
    },
    {
      id: 'es-tb-10-6', chapter: 10, sectionId: '10.1', typeId: 8, source: 'Giáo trình IT4593',
      title: 'BT 10.6: PSD, Băng thông & Hiệu suất phổ của 2-PAM và 4-PAM với xung sinc',
      prompt: 'Dùng bộ định dạng xung $p(t)=\\frac{1}{\\sqrt{T}}\\mathrm{sinc}(t/T)$. Mô tả $G(f)$, băng thông và $\\eta$ của 2-PAM và 4-PAM.',
      hint: '$|P(f)|^2 = T\\,\\mathrm{rect}(fT)$ phẳng hoàn toàn trong $[-\\frac{1}{2T}, \\frac{1}{2T}]$.',
      approach: 'Áp dụng Định lý 8.1 (Mục 8.4) kết hợp cặp biến đổi Fourier của xung sinc chuẩn hóa đơn vị. Điểm thú vị cần làm nổi bật là <strong>PSD có cùng hình dạng chữ nhật và cùng băng thông $B = \\frac{1}{2T}$</strong> ở cả 2-PAM lẫn 4-PAM (cùng $T$), nhưng 4-PAM cho hiệu suất phổ gấp đôi!',
      solutionHtml:
        '<ol>' +
        '<li><strong>Bước 1 — Phổ xung &amp; Định lý 8.1:</strong> $P(f) = \\sqrt{T}\\,\\mathrm{rect}(fT) \\implies |P(f)|^2 = T\\,\\mathrm{rect}(fT)$. Do cả 2-PAM và 4-PAM đối xứng nên $\\mu_a = 0$ (không có vạch phổ Dirac): $$G_s(f) = \\frac{\\sigma_a^2}{T}|P(f)|^2 = \\sigma_a^2\\,\\mathrm{rect}(fT) = \\begin{cases} \\sigma_a^2, & |f| \\le \\frac{1}{2T} \\\\ 0, & |f| &gt; \\frac{1}{2T} \\end{cases}$$ (Với 2-PAM: $\\sigma_a^2 = a^2$; với 4-PAM: $\\sigma_a^2 = 5a^2$).</li>' +
        '<li><strong>Bước 2 — Băng thông tuyệt đối:</strong> Cả hai đều có PSD phẳng hình chữ nhật trên $[-\\frac{1}{2T},\\ +\\frac{1}{2T}]$, nên băng thông băng cơ sở đều là <strong>$B = \\frac{1}{2T} = \\frac{R_s}{2}$</strong>.</li>' +
        '<li><strong>Bước 3 — Hiệu suất sử dụng phổ $\\eta = R_b / B$:</strong><br>' +
        '• 2-PAM ($k=1, R_b = 1/T$): $\\eta_{2\\text{-PAM}} = \\frac{1/T}{1/(2T)} = \\mathbf{2\\;[\\mathrm{bps/Hz}]}$.<br>' +
        '• 4-PAM ($k=2, R_b = 2/T$): $\\eta_{4\\text{-PAM}} = \\frac{2/T}{1/(2T)} = \\mathbf{4\\;[\\mathrm{bps/Hz}]}$ (gấp đôi 2-PAM!).</li>' +
        '</ol>',
      generalMethod: 'Khi so sánh PSD giữa các bậc $m$-PAM dùng chung xung $p(t)$ và chu kỳ $T$: <em>hình dáng phổ và băng thông $B$ không hề đổi</em>; chỉ có biên độ PSD tăng theo phương sai $\\sigma_a^2 = E_s$ và hiệu suất phổ $\\eta = 2\\log_2 m/(1+\\alpha)$ tăng tuyến tính theo $\\log_2 m$.'
    },
    {
      id: 'es-tb-10-7', chapter: 10, sectionId: '10.4', typeId: 8, source: 'Giáo trình IT4593',
      title: 'BT 10.7: Băng thông & Hiệu suất phổ 8-PAM ($\\alpha=0.3,\\ R_b=48\\;\\mathrm{kbps}$)',
      prompt: 'Hệ thống 8-PAM dùng RRC $\\alpha=0.3$, tốc độ bit $R_b=48\\;\\mathrm{kbps}$. Tính băng thông chiếm dụng và hiệu suất sử dụng phổ.',
      hint: '8-PAM có $k=3$.',
      approach: 'Tính tuần tự từ $m=8 \\to k=3 \\to R_s = R_b/3 \\to B = \\frac{R_s(1+\\alpha)}{2}$ rồi kiểm chứng chéo hiệu suất phổ bằng hai công thức độc lập $\\eta = R_b/B$ và $\\eta = \\frac{2k}{1+\\alpha}$ (Mục 10.4).',
      solutionHtml:
        '<ol>' +
        '<li><strong>Bước 1 — Số bit/ký hiệu &amp; tốc độ ký hiệu:</strong> $$k = \\log_2 8 = 3\\;\\mathrm{bit/ký\\ hiệu} \\implies R_s = \\frac{R_b}{k} = \\frac{48\\;\\mathrm{kbps}}{3} = \\mathbf{16\\;[\\mathrm{kbaud}]}$$</li>' +
        '<li><strong>Bước 2 — Băng thông băng cơ sở chiếm dụng (RRC $\\alpha = 0.3$):</strong> $$B = \\frac{R_s(1 + \\alpha)}{2} = \\frac{16 \\times (1 + 0.3)}{2} = 8 \\times 1.3 = \\mathbf{10.4\\;[\\mathrm{kHz}]}$$</li>' +
        '<li><strong>Bước 3 — Hiệu suất sử dụng phổ (kiểm tra 2 cách):</strong><br>' +
        '• Cách 1: $\\eta = \\frac{R_b}{B} = \\frac{48\\;\\mathrm{kbps}}{10.4\\;\\mathrm{kHz}} \\approx \\mathbf{4.615\\;[\\mathrm{bps/Hz}]}$.<br>' +
        '• Cách 2: $\\eta = \\frac{2k}{1+\\alpha} = \\frac{2\\times 3}{1.3} = \\frac{6}{1.3} \\approx \\mathbf{4.615\\;[\\mathrm{bps/Hz}]}$ ✓!</li>' +
        '</ol>',
      generalMethod: 'Mọi bài tính $(B, \\eta)$ cho $m$-PAM / $m$-ASK / $m$-PSK: luôn tính $\\eta$ theo <em>cả hai cách</em> ($R_b/B$ và công thức lý thuyết $\\frac{2k}{1+\\alpha}$ hoặc $\\frac{k}{1+\\alpha}$) để tự xác nhận không hề sai thừa số $2$!'
    },
    {
      id: 'es-tb-10-8', chapter: 10, sectionId: '10.5', typeId: 8, source: 'Giáo trình IT4593',
      title: 'BT 10.8: Điều chế tuyến tính thông dải & Giải thích vì sao BER không đổi',
      prompt: 'Xét hệ thống điều chế $p(t)\\cos(2\\pi f_0 t)$ với $p(t)$ là LPF lý tưởng. Xác định PSD tín hiệu phát và giải thích vì sao BER không đổi khi giải điều chế đồng bộ.',
      hint: 'Biến đổi sóng mang nhân $\\cos(2\\pi f_0 t)$ chỉ xoay/dịch phổ trong miền tần số mà bảo toàn hình học không gian tín hiệu.',
      approach: 'Câu hỏi nối liền hai góc nhìn ở Mục 8.5 &amp; 10.5: (1) Miền tần số (nhân cosine làm tách đôi PSD sang $\\pm f_0$, tăng gấp đôi băng thông dương $B$); (2) Miền không gian tín hiệu (phép nhân $\\sqrt{2}\\cos(2\\pi f_0 t)$ là ánh xạ bảo toàn tích vô hướng/khoảng cách nên BER giữ nguyên!).',
      solutionHtml:
        '<ol>' +
        '<li><strong>PSD &amp; Băng thông thông dải:</strong> Với $p(t) = \\frac{1}{\\sqrt{T}}\\mathrm{sinc}(t/T)$ (băng cơ sở $G_{\\mathrm{bb}}(f) = \\sigma_a^2\\,\\mathrm{rect}(fT)$ trên $[-\\frac{1}{2T}, \\frac{1}{2T}]$), nhân với sóng mang $\\cos(2\\pi f_0 t)$ ($f_0 &gt; \\frac{1}{2T}$) tạo: $$G_{\\mathrm{pb}}(f) = \\frac{1}{4}\\Big[G_{\\mathrm{bb}}(f - f_0) + G_{\\mathrm{bb}}(f + f_0)\\Big]$$ Đồ thị gồm hai hình chữ nhật cao $\\frac{\\sigma_a^2}{4}$, mỗi hình rộng $\\frac{1}{T}$, đặt tâm tại $+f_0$ và $-f_0$. Phần tần số dương chiếm $[f_0 - \\frac{1}{2T},\\ f_0 + \\frac{1}{2T}]$ nên băng thông <strong>$B_{\\mathrm{pb}} = \\frac{1}{T} = 2 B_{\\mathrm{bb}}$</strong> (gấp đôi băng cơ sở!).</li>' +
        '<li><strong>Vì sao BER không đổi khi giải điều chế đồng bộ?</strong><br>' +
        'Xét sóng mang chuẩn hóa $b_{\\mathrm{pb}}(t) = \\sqrt{2}\\,p(t)\\cos(2\\pi f_0 t)$ ($f_0 \\gg 1/T$). Vì tích phân $\\int 2\\cos^2(2\\pi f_0 t)\\,dt \\approx \\int 1\\,dt$, phép ánh xạ từ không gian băng cơ sở sang thông dải là phép <strong>đẳng cự (bảo toàn năng lượng $E_s, E_b$ và khoảng cách Euclid $d_{\\min}$)</strong>! Khi máy thu giải điều chế đồng bộ qua LPF cắt $2f_0$ và bộ lọc phối hợp, vector thu $\\mathbf{r}$ có cùng tọa độ và cùng nhiễu $\\mathcal{N}(0, N_0/2)$ như hệ băng cơ sở $\\implies$ <strong>BER hoàn toàn giống hệt nhau!</strong></li>' +
        '</ol>',
      generalMethod: 'Khi so sánh hệ băng cơ sở $m$-PAM với hệ thông dải $m$-ASK/$m$-PSK tương ứng: nhớ quy tắc 2 vế — <strong>Băng thông tăng gấp đôi</strong> ($\\eta$ giảm một nửa) do dịch phổ đối xứng hai biên, nhưng <strong>BER/SER theo $E_b/N_0$ không đổi</strong> nếu giải điều chế đồng bộ lý tưởng!'
    },
    {
      id: 'es-tb-10-9', chapter: 10, sectionId: '10.4', typeId: 8, source: 'Giáo trình IT4593',
      title: 'BT 10.9: So sánh 2-PAM lý tưởng vs 8-PAM RRC ($\\alpha=0.5$)',
      prompt: 'Cùng tốc độ bit $R_b$, so sánh $\\eta$ và độ nhạy nhiễu của Hệ A (2-PAM, LPF lý tưởng) và Hệ B (8-PAM, RRC $\\alpha=0.5$).',
      hint: 'Tính $\\eta_A = 2$, $\\eta_B = \\frac{6}{1.5} = 4$ và so hệ số trong căn của BER.',
      approach: 'Bài toán đánh đổi toàn diện giữa 2 hệ thống truyền thông thực tế (Mục 10.4). Ta đặt cả hai hệ lên bàn cân theo đúng 3 tiêu chí: (1) Hiệu suất phổ $\\eta$ &amp; băng thông $B$; (2) Độ nhạy nhiễu / công suất $E_b/N_0$ chênh lệch theo dB (cân bằng đối số hàm $\\mathrm{erfc}$!); (3) Khả năng thực thi phần cứng.',
      solutionHtml:
        '<ol>' +
        '<li><strong>Hệ A (2-PAM, LPF lý tưởng $\\alpha = 0, k = 1$):</strong><br>' +
        '• $\\eta_A = \\frac{2\\times 1}{1+0} = \\mathbf{2\\;\\mathrm{bps/Hz}}$, băng thông $B_A = \\frac{R_b}{2}$.<br>' +
        '• $\\mathrm{BER}_A = \\frac{1}{2}\\mathrm{erfc}\\!\\left(\\sqrt{\\mathbf{1}\\cdot\\frac{E_b}{N_0}}\\right)$.</li>' +
        '<li><strong>Hệ B (8-PAM, RRC $\\alpha = 0.5, k = 3$):</strong><br>' +
        '• $\\eta_B = \\frac{2\\times 3}{1+0.5} = \\mathbf{4\\;\\mathrm{bps/Hz}}$, băng thông $B_B = \\frac{R_b}{4}$ (chỉ bằng <strong>một nửa</strong> Hệ A!).<br>' +
        '• $\\mathrm{BER}_B \\approx \\frac{7}{24}\\mathrm{erfc}\\!\\left(\\sqrt{\\frac{3\\times 3}{8^2 - 1}\\cdot\\frac{E_b}{N_0}}\\right) = \\frac{7}{24}\\mathrm{erfc}\\!\\left(\\sqrt{\\mathbf{\\frac{1}{7}}\\cdot\\frac{E_b}{N_0}}\\right)$.</li>' +
        '<li><strong>So sánh độ lợi/tổn hao công suất (dB) &amp; kết luận:</strong><br>' +
        'Để giữ xấp xỉ cùng BER, Hệ B cần $E_b/N_0$ lớn gấp $\\mathbf{7}$ lần Hệ A: $$10\\log_{10}(7) \\approx \\mathbf{8.45\\;\\mathrm{dB}}$$' +
        'Vậy Hệ B <strong>tiết kiệm $50\\%$ băng thông và khả thi phần cứng</strong> (nhờ RRC $\\alpha=0.5$), nhưng phải trả giá bằng việc tăng công suất phát thêm khoảng $8.45\\;\\mathrm{dB}$ (kém bền nhiễu hơn nhiều so với Hệ A)!</li>' +
        '</ol>',
      generalMethod: 'Khi so sánh hai cấu hình điều chế $(m_1, \\alpha_1)$ và $(m_2, \\alpha_2)$ ở cùng $R_b$: lập bảng 3 dòng — (1) $\\eta$ và $B$; (2) Công thức BER/SER và hệ số $c_i$ trong căn $\\sqrt{c_i E_b/N_0}$; (3) Độ chênh công suất xấp xỉ $10\\log_{10}(c_1/c_2)$ [dB] cùng nhận xét tính khả thi phần cứng ($\\alpha=0$ vs $\\alpha&gt;0$).'
    },

    // --- CHƯƠNG 11 (6 essays) ---
    {
      id: 'es-tb-11-1', chapter: 11, sectionId: '11.1', typeId: 8, source: 'Giáo trình IT4593',
      title: 'BT 11.1: Tốc độ bit tối đa của 2-PSK trên kênh thông dải $B=4000\\;\\mathrm{Hz}$',
      prompt: 'Cho kênh thông dải $B=4000\\;\\mathrm{Hz}$ quanh $f_0=2\\;\\mathrm{GHz}$. Tính $R_{b,\\max}$ cho 2-PSK với: 1) LPF lý tưởng; 2) RRC $\\alpha=0.2$.',
      hint: 'Kênh thông dải có $B = R_s(1+\\alpha) = R_b(1+\\alpha)$ cho 2-PSK.',
      approach: 'Chú ý đây là <strong>kênh thông dải</strong> với điều chế 2-PSK ($k=1$, Mục 11.1). Tần số sóng mang trung tâm $f_0 = 2\\;\\mathrm{GHz}$ chỉ khẳng định $f_0 \\gg B$ (thỏa điều kiện thông dải chuẩn) và <em>không</em> đi vào công thức băng thông $B = R_b(1+\\alpha)$.',
      solutionHtml:
        '<ol>' +
        '<li><strong>1) Với LPF lý tưởng ($\\alpha = 0$):</strong> $$\\eta_{\\mathrm{id}} = 1\\;\\mathrm{bps/Hz} \\implies R_{b,\\max} = B = \\mathbf{4000\\;[\\mathrm{bps}] = 4\\;[\\mathrm{kbps}]}$$ (Bằng đúng một nửa so với 2-PAM băng cơ sở ở BT 10.1!).</li>' +
        '<li><strong>2) Với cặp lọc RRC ($\\alpha = 0.2$):</strong> $$R_{b,\\max} = \\frac{B}{1 + \\alpha} = \\frac{4000}{1.2} \\approx \\mathbf{3333.33\\;[\\mathrm{bps}] \\approx 3.33\\;[\\mathrm{kbps}]}$$ ($\\eta = 1/1.2 \\approx 0.833\\;\\mathrm{bps/Hz}$).</li>' +
        '</ol>',
      generalMethod: 'Khi gặp bài kênh thông dải quanh $f_0$ dùng $m$-PSK (hoặc $m$-ASK): bỏ qua giá trị số $f_0$ (miễn $f_0 &gt; B/2$) và dùng ngay $R_{b,\\max} = \\frac{kB}{1+\\alpha}$ (với $k = \\log_2 m$).'
    },
    {
      id: 'es-tb-11-2', chapter: 11, sectionId: '11.1', typeId: 4, source: 'Giáo trình IT4593',
      title: 'BT 11.2: Năng lượng 1 bit và xác định biên độ $A$ của 2-PSK',
      prompt: 'Cho 2-PSK $s(t)=\\sum_n a[n]p(t-nT)\\cos(2\\pi f_0(t-nT))$ ($a[n]\\in\\{\\pm A\\}$, $\\int_0^T p^2(t)dt=1$, $f_0\\gg 1/T$). 1) Tính năng lượng 1 bit; 2) Tìm $A$ để công suất trung bình bằng $E_b/T$.',
      hint: '$\\int_0^T p^2(t)\\cos^2(2\\pi f_0 t)dt \\approx \\frac{1}{2}\\int_0^T p^2(t)dt = \\frac{1}{2}$.',
      approach: 'Dùng công thức hạ bậc $\\cos^2(\\theta) = \\frac{1 + \\cos(2\\theta)}{2}$ và tính chất thành phần cao tần $2f_0$ tích phân xấp xỉ $0$ khi $f_0 \\gg 1/T$ (Mục 4.5 &amp; 11.1) để liên hệ chính xác biên độ $A$ với năng lượng mỗi bit $E_b$.',
      solutionHtml:
        '<ol>' +
        '<li><strong>1) Tính năng lượng $E$ của 1 ký hiệu (cũng là 1 bit vì 2-PSK có $k=1$):</strong><br>' +
        'Xét ký hiệu thứ $n=0$: $s_0(t) = a[0]p(t)\\cos(2\\pi f_0 t)$ với $a[0]^2 = A^2$: $$E = A^2\\int_0^T p^2(t)\\cos^2(2\\pi f_0 t)\\,dt = \\frac{A^2}{2}\\int_0^T p^2(t)\\,dt + \\frac{A^2}{2}\\underbrace{\\int_0^T p^2(t)\\cos(4\\pi f_0 t)\\,dt}_{\\approx\\,0\\text{ do }f_0\\gg 1/T}$$ Vì $\\int_0^T p^2(t)\\,dt = 1$, ta thu được: $$E \\approx \\mathbf{\\frac{A^2}{2}}$$</li>' +
        '<li><strong>2) Xác định biên độ $A$ để công suất trung bình bằng $E_b / T$:</strong><br>' +
        'Công suất trung bình là $P = \\frac{E}{T} = \\frac{A^2}{2T}$. Cân bằng với $\\frac{E_b}{T}$: $$\\frac{A^2}{2T} = \\frac{E_b}{T} \\iff \\frac{A^2}{2} = E_b \\implies \\mathbf{A = \\sqrt{2E_b}}$$</li>' +
        '</ol>',
      generalMethod: 'Với mọi xung thông dải dạng $A\\,p(t)\\cos(2\\pi f_0 t)$ ($f_0 \\gg 1/T$): năng lượng luôn bằng $\\frac{A^2}{2}E_p$. Do đó muốn chuẩn hóa năng lượng bằng $E_b$ trên xung $p(t)$ có $E_p=1$, biên độ bắt buộc phải chọn là $A = \\sqrt{2E_b}$ (chú ý thừa số $\\sqrt{2}$!).'
    },
    {
      id: 'es-tb-11-3', chapter: 11, sectionId: '11.3', typeId: 6, source: 'Giáo trình IT4593',
      title: 'BT 11.3: Vùng Voronoi của chòm sao 4-PSK trên hai trục tọa độ',
      prompt: 'Cho $\\overline{\\mathcal{M}}=\\{\\mathbf{s}_0=(A,0),\\ \\mathbf{s}_1=(0,A),\\ \\mathbf{s}_2=(-A,0),\\ \\mathbf{s}_3=(0,-A)\\}$. Xác định vùng Voronoi ứng với từng tín hiệu.',
      hint: 'Đường phân giác giữa các điểm kề là hai đường chéo $y = x$ và $y = -x$.',
      approach: 'So sánh với BT 5.6 (QPSK xoay $45^\\circ$ ở 4 góc phần tư): ở đây 4 điểm nằm ngay trên 2 trục tọa độ, nên hai đường biên trung trực xoay tương ứng thành <strong>hai đường phân giác $y = x$ và $y = -x$</strong> (Mục 5.7 &amp; 11.3).',
      solutionHtml:
        '<ol>' +
        '<li><strong>Bước 1 — Tìm phương trình các đường biên trung trực:</strong><br>' +
        '• Giữa $\\mathbf{s}_0(A,0)$ và $\\mathbf{s}_1(0,A)$: $(x-A)^2+y^2 = x^2+(y-A)^2 \\iff -2Ax = -2Ay \\iff \\mathbf{y = x}$.<br>' +
        '• Giữa $\\mathbf{s}_1(0,A)$ và $\\mathbf{s}_2(-A,0)$: $x^2+(y-A)^2 = (x+A)^2+y^2 \\iff -2Ay = 2Ax \\iff \\mathbf{y = -x}$.<br>' +
        '• Hai cặp còn lại cũng cho đúng $y=x$ và $y=-x$.</li>' +
        '<li><strong>Bước 2 — Viết chính xác 4 miền Voronoi (4 hình quạt góc $90^\\circ$):</strong><br>' +
        '• $\\mathcal{V}(\\mathbf{s}_0) = \\{(x,y)\\in\\mathbb{R}^2 : x &gt; |y|\\}$ (tức $-x &lt; y &lt; x$, chứa tia dương $Ox$).<br>' +
        '• $\\mathcal{V}(\\mathbf{s}_1) = \\{(x,y)\\in\\mathbb{R}^2 : y &gt; |x|\\}$ (chứa tia dương $Oy$).<br>' +
        '• $\\mathcal{V}(\\mathbf{s}_2) = \\{(x,y)\\in\\mathbb{R}^2 : x &lt; -|y|\\}$ (chứa tia âm $Ox$).<br>' +
        '• $\\mathcal{V}(\\mathbf{s}_3) = \\{(x,y)\\in\\mathbb{R}^2 : y &lt; -|x|\\}$ (chứa tia âm $Oy$).</li>' +
        '<li><strong>Bước 3 — Kiểm tra:</strong> Điểm mẫu $\\mathbf{r}=(0.2, 0.7)$ (BT 5.5) có $0.7 &gt; |0.2|$ nên rơi đúng vào $\\mathcal{V}(\\mathbf{s}_1)$ ✓!</li>' +
        '</ol>',
      generalMethod: 'Mẹo hình học cho $m$-PSK đặt trên vòng tròn: các miền Voronoi luôn là <strong>$m$ hình quạt bằng nhau góc $\\frac{2\\pi}{m}$</strong> xuất phát từ gốc tọa độ $O$, mỗi biên là tia phân giác góc ở tâm giữa hai pha láng giềng — rất dễ kiểm tra bằng tọa độ cực $\\theta = \\mathrm{atan2}(y, x)$!'
    },
    {
      id: 'es-tb-11-4', chapter: 11, sectionId: '11.4', typeId: 8, source: 'Giáo trình IT4593',
      title: 'BT 11.4: Tốc độ bit tối đa của 8-PSK và 16-PSK ($B=4000\\;\\mathrm{Hz}$)',
      prompt: 'Kênh thông dải $B=4000\\;\\mathrm{Hz}$ ($f_0=2\\;\\mathrm{GHz}$), tính $R_{b,\\max}$ cho $8$-PSK và $16$-PSK trong 2 trường hợp ($\\alpha=0$ và $\\alpha=0.2$).',
      hint: '$R_b = \\frac{k B}{1+\\alpha}$ với $k=3$ (8-PSK) và $k=4$ (16-PSK).',
      approach: 'Mở rộng BT 11.1 lên $m=8$ ($k=3$) và $m=16$ ($k=4$) trên cùng kênh thông dải $4000\\;\\mathrm{Hz}$ (Mục 11.4). Áp dụng trực tiếp $R_{b,\\max} = \\frac{kB}{1+\\alpha}$.',
      solutionHtml:
        '<ol>' +
        '<li><strong>8-PSK ($m=8 \\implies k = \\log_2 8 = 3$):</strong><br>' +
        '• LPF lý tưởng ($\\alpha = 0$): $R_{b,\\max} = 3 \\times 4000 = \\mathbf{12{,}000\\;[\\mathrm{bps}] = 12\\;[\\mathrm{kbps}]}$ ($\\eta = 3\\;\\mathrm{bps/Hz}$).<br>' +
        '• RRC ($\\alpha = 0.2$): $R_{b,\\max} = \\frac{12{,}000}{1.2} = \\mathbf{10{,}000\\;[\\mathrm{bps}] = 10\\;[\\mathrm{kbps}]}$ ($\\eta = 2.5\\;\\mathrm{bps/Hz}$).</li>' +
        '<li><strong>16-PSK ($m=16 \\implies k = \\log_2 16 = 4$):</strong><br>' +
        '• LPF lý tưởng ($\\alpha = 0$): $R_{b,\\max} = 4 \\times 4000 = \\mathbf{16{,}000\\;[\\mathrm{bps}] = 16\\;[\\mathrm{kbps}]}$ ($\\eta = 4\\;\\mathrm{bps/Hz}$).<br>' +
        '• RRC ($\\alpha = 0.2$): $R_{b,\\max} = \\frac{16{,}000}{1.2} \\approx \\mathbf{13{,}333.33\\;[\\mathrm{bps}] \\approx 13.33\\;[\\mathrm{kbps}]}$ ($\\eta \\approx 3.33\\;\\mathrm{bps/Hz}$).</li>' +
        '<li><strong>Nhận xét:</strong> So với 2-PSK ($4\\;\\mathrm{kbps}$), 8-PSK tăng tốc độ $3$ lần và 16-PSK tăng $4$ lần mà không tốn thêm băng thông — nhưng 16-PSK đòi hỏi SNR cao hơn khoảng $+8.2\\;\\mathrm{dB}$ so với QPSK!</li>' +
        '</ol>',
      generalMethod: 'Khi tính nhanh $R_{b,\\max}$ cho nhiều bậc $m$-PSK trên cùng kênh $(B, \\alpha)$: tính trước tốc độ ký hiệu tối đa $R_{s,\\max} = \\frac{B}{1+\\alpha}$, sau đó chỉ cần nhân lần lượt với $k = 1, 2, 3, 4,\\dots$!'
    },
    {
      id: 'es-tb-11-5', chapter: 11, sectionId: '11.4', typeId: 7, source: 'Giáo trình IT4593',
      title: 'BT 11.5: Bảng ánh xạ Gray, $d_{\\min}$ và BER của 8-PSK',
      prompt: 'Cho 8-PSK dùng mã Gray. Viết bảng ánh xạ 3-bit, tính $d_{\\min}$ theo $E_b$ và xác định BER xấp xỉ dùng hàm $Q$.',
      hint: 'Lưu ý liên hệ $\\frac{1}{2}\\mathrm{erfc}(u) = Q(\\sqrt{2}u)$.',
      approach: 'Bài toán kết hợp gán nhãn Gray vòng tròn 3-bit (Mục 8.3), công thức dây cung $d_{\\min}$ của $m$-PSK (Mục 11.4) và phép chuyển đổi quan trọng giữa hàm <strong>$\\mathrm{erfc}$ và hàm $Q$</strong> (Mục 7.3).',
      solutionHtml:
        '<ol>' +
        '<li><strong>Bước 1 — Bảng ánh xạ Gray 3-bit cho 8 pha ($\\phi_i = i\\cdot 45^\\circ$):</strong><br>' +
        '$0^\\circ\\to$ <code>000</code>, $45^\\circ\\to$ <code>001</code>, $90^\\circ\\to$ <code>011</code>, $135^\\circ\\to$ <code>010</code>, $180^\\circ\\to$ <code>110</code>, $225^\\circ\\to$ <code>111</code>, $270^\\circ\\to$ <code>101</code>, $315^\\circ\\to$ <code>100</code>.<br>' +
        '<em>Kiểm tra khép vòng:</em> <code>100</code> ($315^\\circ$) và <code>000</code> ($0^\\circ$) chỉ khác $1$ bit ($d_H=1$) ✓!</li>' +
        '<li><strong>Bước 2 — Khoảng cách Euclid tối thiểu $d_{\\min}$ theo $E_b$:</strong><br>' +
        'Với $m=8, k=3 \\implies E_s = 3E_b$. Xét tam giác cân cạnh $\\sqrt{E_s}$ có góc ở tâm $2\\pi/8 = \\pi/4$: $$d_{\\min} = 2\\sqrt{E_s}\\sin\\!\\left(\\frac{\\pi}{8}\\right) = \\mathbf{2\\sqrt{3E_b}\\sin\\!\\left(\\frac{\\pi}{8}\\right)} \\approx 1.326\\sqrt{E_b}$$</li>' +
        '<li><strong>Bước 3 — BER xấp xỉ theo $\\mathrm{erfc}$ rồi đổi sang hàm $Q$:</strong><br>' +
        'Từ $\\mathrm{SER}_{8\\text{-PSK}} \\approx \\mathrm{erfc}\\!\\left(\\sqrt{3\\frac{E_b}{N_0}\\sin^2(\\pi/8)}\\right)$ và $\\mathrm{BER} \\approx \\mathrm{SER}/3$: $$\\mathrm{BER} \\approx \\frac{1}{3}\\mathrm{erfc}\\!\\left(\\sqrt{3\\frac{E_b}{N_0}\\sin^2\\!\\left(\\frac{\\pi}{8}\\right)}\\right)$$ Áp dụng đẳng thức $\\mathrm{erfc}(u) = 2Q(\\sqrt{2}\\,u)$ (nhân $\\sqrt{2}$ vào trong căn thành hệ số $2\\times 3 = 6$!): $$\\mathrm{BER} \\approx \\mathbf{\\frac{2}{3}Q\\!\\left(\\sqrt{6\\frac{E_b}{N_0}\\sin^2\\!\\left(\\frac{\\pi}{8}\\right)}\\right)}$$</li>' +
        '</ol>',
      generalMethod: 'Khi chuyển qua lại giữa $\\mathrm{erfc}$ và $Q$: nhớ cặp đẳng thức vàng $\\mathrm{erfc}(u) = 2Q(\\sqrt{2}u)$ và $Q(v) = \\frac{1}{2}\\mathrm{erfc}(v/\\sqrt{2})$. Kiểm tra nhanh ở BPSK: $\\frac{1}{2}\\mathrm{erfc}(\\sqrt{E_b/N_0}) = Q(\\sqrt{2E_b/N_0})$ ✓!'
    },
    {
      id: 'es-tb-11-6', chapter: 11, sectionId: '11.4', typeId: 7, source: 'Giáo trình IT4593',
      title: 'BT 11.6: Tính gần đúng BER của 16-PSK tại $E_b/N_0 = 12\\;\\mathrm{dB}$',
      prompt: 'Hệ thống 16-PSK trên AWGN với $E_b/N_0 = 12\\;\\mathrm{dB}$. Tính xấp xỉ BER.',
      hint: '$k=4,\\ \\sin^2(\\pi/16) \\approx 0.03806,\\ E_b/N_0 = 10^{1.2} \\approx 15.849$.',
      approach: 'Áp dụng công thức BER tiệm cận gán nhãn Gray của $m$-PSK (Mục 11.4) với $m=16, k=4$, rồi so sánh trực tiếp con số thu được với 4-PSK ở cùng $E_b/N_0 = 12\\;\\mathrm{dB}$ (BT 8.2) để thấy rõ sự suy giảm hiệu năng công suất của 16-PSK.',
      solutionHtml:
        '<ol>' +
        '<li><strong>Bước 1 — Công thức &amp; đổi thông số:</strong><br>' +
        '$m = 16 \\implies k = \\log_2 16 = 4$; $\\frac{E_b}{N_0} = 10^{12/10} \\approx 15.8489$.<br>' +
        '$\\sin(\\pi/16) = \\sin(11.25^\\circ) \\approx 0.19509 \\implies \\sin^2(\\pi/16) \\approx 0.03806$.</li>' +
        '<li><strong>Bước 2 — Tính đối số bên trong $\\mathrm{erfc}$:</strong> $$u = \\sqrt{k\\frac{E_b}{N_0}\\sin^2\\!\\left(\\frac{\\pi}{16}\\right)} = \\sqrt{4 \\times 15.8489 \\times 0.03806} = \\sqrt{2.4128} \\approx 1.5533$$</li>' +
        '<li><strong>Bước 3 — Tính xấp xỉ BER:</strong> $$\\mathrm{BER}_{16\\text{-PSK}} \\approx \\frac{1}{k}\\mathrm{erfc}(u) = \\frac{1}{4}\\mathrm{erfc}(1.5533) \\approx \\frac{1}{4}(0.0280) \\approx \\mathbf{7.0\\times 10^{-3}}$$</li>' +
        '<li><strong>So sánh với 4-PSK cùng $12\\;\\mathrm{dB}$ (BT 8.2):</strong> 4-PSK đạt $\\mathrm{BER}\\approx 9.0\\times 10^{-9}$, còn 16-PSK tệ tới $7.0\\times 10^{-3}$ (kém hơn gần $10^6$ lần!). Đó là lý do thực tế dùng <strong>16-QAM</strong> thay cho 16-PSK.</li>' +
        '</ol>',
      generalMethod: 'Các bước giải bài tính số BER/SER cho $m$-PSK: (1) Tìm $k = \\log_2 m$; (2) Đổi $E_b/N_0$ từ dB sang tuyến tính $10^{\\mathrm{dB}/10}$; (3) Tính $\\sin^2(\\pi/m)$ (chú ý chế độ Radian/Degree trên máy tính cầm tay!); (4) Thay vào $\\mathrm{BER} \\approx \\frac{1}{k}\\mathrm{erfc}(\\sqrt{k(E_b/N_0)\\sin^2(\\pi/m)})$.'
    },

    // --- CHƯƠNG 12: THỰC HÀNH MATLAB (4 essays — deepened thoroughly!) ---
    {
      id: 'es-tb-12-1', chapter: 12, sectionId: '12.1', typeId: 8, source: 'Giáo trình IT4593',
      title: 'Lab 12.1: Mô phỏng Monte-Carlo nhiễu Gaussian (PDF, Tự tương quan & PSD)',
      prompt: 'Viết chương trình MATLAB kiểm chứng PDF lý thuyết vs histogram ($N=10^5$), tính hàm tự tương quan `conv(flipud(X),X)` và vẽ PSD của nhiễu trắng Gauss bằng `fft`.',
      hint: 'Dùng `bar(x, f/trapz(x,f))` để chuẩn hóa diện tích histogram về $1$ trước khi so với PDF.',
      approach: 'Bài thực hành nhằm kiểm chứng bằng số 3 định lý trụ cột của nhiễu AWGN: (1) Phân phối chuẩn $\\mathcal{N}(\\mu, \\sigma^2)$ qua histogram chuẩn hóa; (2) Hàm tự tương quan hội tụ về $\\sigma^2\\delta(\\tau)$ (các mẫu độc lập); (3) Mật độ phổ công suất (PSD) phẳng đều bằng $\\sigma^2$ theo Định lý Wiener–Khinchin (Mục 12.1).',
      solutionHtml:
        '<ol>' +
        '<li><strong>Bước 1 — Sinh biến ngẫu nhiên Gauss &amp; đối chiếu PDF:</strong> Dùng biến đổi affine `X = sigma * randn(L,1) + mu` (lưu ý `sigma = 2` $\\implies$ phương sai $\\sigma^2 = 4$). Khi vẽ histogram `[f, x] = hist(X, 100)`, bắt buộc chia cho diện tích `trapz(x, f)` để tổng tích phân bằng $1$ trước khi chồng đường PDF lý thuyết `g`.</li>' +
        '<li><strong>Bước 2 — Tính tự tương quan thực nghiệm:</strong> Phép tương quan $R_{XX}[k] = \\frac{1}{L}\\sum_n X[n]X[n+k]$ được tính gọn bằng tích chập với vector đảo chiều `Rxx = (1/L)*conv(flipud(X), X)` trên trục độ trễ `lags = -(L-1):(L-1)`. Kết quả cho đỉnh nhọn $R_{XX}[0] \\approx \\sigma^2 = 4$ và xấp xỉ $0$ ở mọi $k \\neq 0$.</li>' +
        '<li><strong>Bước 3 — Ước lượng PSD phẳng qua Periodogram trung bình:</strong> Sinh $1000$ hiện thực dài $N_{\\mathrm{fft}} = 1024$, nhân $1/\\sqrt{N_{\\mathrm{fft}}}$ trước `fft` (bảo toàn công suất theo Parseval rời rạc), lấy trung bình $|Z|^2$ qua $1000$ lần chạy rồi `fftshift` để dời tần số $0$ ra giữa trục vẽ $[-f_s/2, f_s/2]$.</li>' +
        '</ol>' +
        '<pre class="code-block">L = 1e5; mu = 0; sigma = 2;\n' +
        'X = sigma * randn(L, 1) + mu;\n' +
        'figure(1); [f, x] = hist(X, 100);\n' +
        'bar(x, f / trapz(x, f)); hold on;\n' +
        'g = (1/(sqrt(2*pi)*sigma)) * exp(-((x-mu).^2)/(2*sigma^2));\n' +
        'plot(x, g, "r", "LineWidth", 2); title("PDF thuc nghiem vs ly thuyet");\n' +
        'figure(2); Rxx = (1/L) * conv(flipud(X), X); lags = (-L+1):(L-1);\n' +
        'plot(lags, Rxx); xlim([-50 50]); title("Tu tuong quan Rxx(lag)");\n' +
        'figure(3); Nfft = 1024; M = 1000;\n' +
        'Xmat = mu + sigma * randn(M, Nfft);\n' +
        'Z = (1/sqrt(Nfft)) * fft(Xmat, [], 2);\n' +
        'Pz = fftshift(mean(Z .* conj(Z), 1));\n' +
        'plot(-0.5:1/Nfft:0.5-1/Nfft, Pz); ylim([0 8]); title("PSD nhieu trang Gauss");</pre>',
      generalMethod: 'Khi viết script MATLAB kiểm chứng thống kê của bất kỳ quá trình ngẫu nhiên nào: (1) Luôn chuẩn hóa histogram bằng `trapz(x, f)` mới so được PDF; (2) Dùng `conv(flipud(X), X)/L` cho tự tương quan; (3) Tính periodogram trung bình nhiều hiện thực với chuẩn hóa `1/sqrt(Nfft)` và `fftshift` để giảm phương sai ước lượng PSD.'
    },
    {
      id: 'es-tb-12-2', chapter: 12, sectionId: '12.2', typeId: 8, source: 'Giáo trình IT4593',
      title: 'Lab 12.2: Xây dựng hệ thống điều chế & giải điều chế 2-ASK trên MATLAB',
      prompt: 'Sinh chuỗi bit ngẫu nhiên, điều chế 2-ASK với sóng mang chuẩn hóa $\\sqrt{2/T_b}\\sin(2\\pi f_c t)$, cộng AWGN, giải điều chế tương quan và vẽ đồ thị BER.',
      hint: 'Nhân tín hiệu thu từng chu kỳ bit với sóng mang đồng bộ rồi lấy tổng/tích phân so ngưỡng.',
      approach: 'Xây dựng đầy đủ chuỗi phát–kênh–thu trên miền thời gian liên tục xấp xỉ rời rạc với bước lấy mẫu $\\Delta t = 0.01$ (Mục 12.2). Lưu ý cực quan trọng về <strong>ngưỡng quyết định ML</strong>: nếu ánh xạ OOK ($m\\in\\{0,1\\}$) thì ngưỡng chuẩn toán học phải là $\\frac{1}{2}E_1 = 0.5$ (dùng `trapz` hoặc `*dt`); nếu ánh xạ bipolar ($\\pm 1$) thì ngưỡng là $0$!',
      solutionHtml:
        '<ol>' +
        '<li><strong>Bước 1 — Chuẩn hóa sóng mang cơ sở trực chuẩn:</strong> Tạo $c(t) = \\sqrt{2/T_b}\\sin(2\\pi f_c t)$ trên lưới $t \\in [0, T_b]$ với $f_c T_b = 10\\in\\mathbb{Z}^+$, đảm bảo `trapz(t, c.^2) ≈ 1` (năng lượng đơn vị!).</li>' +
        '<li><strong>Bước 2 — Điều chế 2-ASK &amp; truyền qua AWGN:</strong> Với 2-ASK đối cực ($a_i = 2b_i - 1 \\in \\{-1, +1\\}$, $E_b = 1$), cộng nhiễu liên tục có phương sai $\\sigma^2 = N_0 / (2\\Delta t)$ để sau tích phân hình thang `trapz(t, r.*c)` thu đúng nhiễu chiếu $\\mathcal{N}(0, N_0/2)$!</li>' +
        '<li><strong>Bước 3 — Giải điều chế tương quan &amp; vẽ BER:</strong> Tính tọa độ $r_i = \\int_{(i-1)T_b}^{iT_b} r(t)c(t)\\,dt$ bằng `trapz`, so với ngưỡng $0$ (bipolar) để khôi phục bit $\\hat{b}_i$, rồi so sánh `semilogy` với lý thuyết $\\frac{1}{2}\\mathrm{erfc}(\\sqrt{E_b/N_0})$ (nếu dùng OOK `0/1`, ngưỡng là $0.5$ và lý thuyết kém $3\\;\\mathrm{dB}$!).</li>' +
        '</ol>' +
        '<pre class="code-block">Tb = 1; fc = 10; dt = 0.01; N = 20000;\n' +
        'EbN0_dB = 0:1:8; EbN0 = 10.^(EbN0_dB/10);\n' +
        't0 = 0:dt:Tb; c = sqrt(2/Tb) * sin(2*pi*fc*t0); % E_c = 1\n' +
        'bits = rand(1, N) &gt; 0.5; a = 2*bits - 1;          % Bipolar 2-ASK (Eb=1)\n' +
        'BER_sim = zeros(size(EbN0));\n' +
        'for k = 1:length(EbN0)\n' +
        '  N0 = 1 / EbN0(k);\n' +
        '  sigma = sqrt(N0 / (2*dt));  % Scale cho nhieu thoi gian roi rac buoc dt\n' +
        '  err = 0;\n' +
        '  for i = 1:N\n' +
        '    r = a(i)*c + sigma*randn(size(t0));\n' +
        '    y = trapz(t0, r .* c);    % Bo thu tuong quan\n' +
        '    b_hat = (y &gt; 0);          % Nguong ML cho bipolar (+/-1)\n' +
        '    err = err + (b_hat ~= bits(i));\n' +
        '  end\n' +
        '  BER_sim(k) = err / N;\n' +
        'end\n' +
        'semilogy(EbN0_dB, 0.5*erfc(sqrt(EbN0)), "LineWidth", 2); hold on;\n' +
        'semilogy(EbN0_dB, BER_sim, "o"); grid on;</pre>',
      generalMethod: 'Khi mô phỏng bộ thu tương quan dạng sóng liên tục với bước lưới $\\Delta t$ trong MATLAB: luôn nhớ quy tắc <strong>bảo toàn năng lượng &amp; phương sai nhiễu</strong> — (1) dùng `trapz(t, ...)` thay vì `sum(...)` thô; (2) đặt `sigma = sqrt(N0 / (2*dt))` để đầu ra tích phân có đúng phương sai $N_0/2$; (3) đặt đúng ngưỡng ML ($0$ cho bipolar, $0.5E_1$ cho OOK).'
    },
    {
      id: 'es-tb-12-3', chapter: 12, sectionId: '12.3', typeId: 8, source: 'Giáo trình IT4593',
      title: 'Lab 12.3: Mô phỏng đường cong BER của QPSK vs Lý thuyết',
      prompt: 'Ánh xạ Gray 2-bit sang 4 pha QPSK, quét $E_b/N_0$ theo dB, giải điều chế bằng tích phân hình thang `trapz` và so sánh `semilogy` với `0.5*erfc(sqrt(Eb_No))`.',
      hint: 'Nhớ chia năng lượng ký hiệu $E_s$ cho $k=\\log_2 M$ để lấy đúng $E_b$ khi tính $N_0 = E_b / (10^{\\mathrm{dB}/10})$.',
      approach: 'Mở rộng Lab 12.2 lên không gian <strong>2 chiều</strong> cho QPSK (Mục 11.3 &amp; 12.3): mỗi ký hiệu gồm $2$ bit ($k = 2$), dùng $2$ hàm cơ sở trực chuẩn $\\cos$ và $-\\sin$, áp dụng ánh xạ Gray để tách ngưỡng độc lập hoặc tìm khoảng cách Euclid ngắn nhất, và đảm bảo quy đổi đúng $E_b = E_s / 2$.',
      solutionHtml:
        '<ol>' +
        '<li><strong>Bước 1 — Ghép cặp bit theo mã Gray &amp; tạo 4 pha:</strong> `00` $\\to 0$, `01` $\\to \\pi/2$, `11` $\\to \\pi$, `10` $\\to 3\\pi/2$ (hoặc đặt lệch $\\pi/4, 3\\pi/4, 5\\pi/4, 7\\pi/4$ để hai nhánh I, Q độc lập). Mỗi sóng có biên độ $\\sqrt{2E_s/T}$ ($E_s = 2 \\implies E_b = 1$).</li>' +
        '<li><strong>Bước 2 — Truyền qua AWGN &amp; giải điều chế 2 nhánh `trapz`:</strong> Dùng $b_1(t) = \\sqrt{2/T}\\cos(2\\pi f_c t)$ và $b_2(t) = -\\sqrt{2/T}\\sin(2\\pi f_c t)$, chiếu tín hiệu thu $r(t)$ thành vector $(r_1, r_2)$ rồi chọn pha có khoảng cách Euclid tới $(\\sqrt{E_s}\\cos\\theta_m, \\sqrt{E_s}\\sin\\theta_m)$ nhỏ nhất.</li>' +
        '<li><strong>Bước 3 — Đếm lỗi bit &amp; vẽ `semilogy`:</strong> Ánh xạ ngược $\\hat{m}$ về 2 bit theo bảng Gray, đếm tổng số bit sai chia cho $2\\times N_{\\mathrm{sym}}$, vẽ chồng lên đường lý thuyết `0.5*erfc(sqrt(Eb_No))`.</li>' +
        '</ol>' +
        '<pre class="code-block">T = 1; fc = 5; dt = 0.02; t = 0:dt:T; Nsym = 50000;\n' +
        'b1 = sqrt(2/T)*cos(2*pi*fc*t); b2 = -sqrt(2/T)*sin(2*pi*fc*t);\n' +
        'phases = [pi/4, 3*pi/4, 5*pi/4, 7*pi/4]; % Gray: 00, 01, 11, 10\n' +
        'grayBits = [0 0; 0 1; 1 1; 1 0];\n' +
        'Es = 2; Eb = Es / 2; % k = log2(4) = 2\n' +
        'refVec = sqrt(Es) * [cos(phases); sin(phases)].\';\n' +
        'EbN0_dB = -2:1:8; EbN0 = 10.^(EbN0_dB/10);\n' +
        'txIdx = randi([1 4], Nsym, 1); BER_sim = zeros(size(EbN0));\n' +
        'for k = 1:length(EbN0)\n' +
        '  N0 = Eb / EbN0(k); sigma = sqrt(N0 / (2*dt)); bitErr = 0;\n' +
        '  for i = 1:Nsym\n' +
        '    s = refVec(txIdx(i),1)*b1 + refVec(txIdx(i),2)*b2;\n' +
        '    r = s + sigma*randn(size(t));\n' +
        '    rVec = [trapz(t, r.*b1), trapz(t, r.*b2)];\n' +
        '    [~, estIdx] = min(sum((refVec - rVec).^2, 2));\n' +
        '    bitErr = bitErr + sum(grayBits(estIdx,:) ~= grayBits(txIdx(i),:));\n' +
        '  end\n' +
        '  BER_sim(k) = bitErr / (2*Nsym);\n' +
        'end\n' +
        'semilogy(EbN0_dB, 0.5*erfc(sqrt(EbN0)), "LineWidth", 2); hold on;\n' +
        'semilogy(EbN0_dB, BER_sim, "o"); grid on;</pre>',
      generalMethod: 'Khi mô phỏng bất kỳ điều chế $m$-PSK/$m$-QAM nào: (1) Luôn tính `Eb = Es / log2(m)` rồi mới suy ra `N0 = Eb / EbN0` (lỗi hay gặp nhất là quên chia $k$!); (2) Dùng bảng `grayBits` và `min(sum((refVec - rVec).^2, 2))` để tự động tìm ML; (3) Đếm lỗi bit sau giải mã ngược và chia tổng số bit `Nsym * k`.'
    },
    {
      id: 'es-tb-12-4', chapter: 12, sectionId: '12.4', typeId: 8, source: 'Giáo trình IT4593',
      title: 'Lab 12.4: Vẽ Biểu đồ mắt QPSK với Raised Cosine ($\\alpha=0.5$ vs $\\alpha=1$)',
      prompt: 'Tạo xung Raised Cosine với $\\alpha=0.5$ và $\\alpha=1$, upsample chuỗi ký hiệu QPSK, lọc bằng `conv` và `reshape` theo cửa sổ $2T$ để so sánh độ mở mắt.',
      hint: 'Xử lý điểm kỳ dị $0/0$ tại $t=0$ và $t=\\pm T/(2\\alpha)$ bằng giới hạn $1$ và $\\pi/4$.',
      approach: 'Lab này trực quan hóa ảnh hưởng của hệ số roll-off $\\alpha$ lên độ mở biểu đồ mắt và độ nhạy đồng bộ (Mục 9.4, 10.2 &amp; 12.4). Ba kỹ thuật lập trình MATLAB cần nắm vững là: (1) khử điểm kỳ dị $0/0$ của hàm RC bằng L\'Hôpital; (2) chèn $f_s - 1$ số $0$ (upsampling) trước khi lọc `conv`; (3) cắt ma trận cửa sổ $2T$ bằng `reshape` rồi vẽ chồng cột.',
      solutionHtml:
        '<ol>' +
        '<li><strong>Bước 1 — Khử điểm kỳ dị khi tạo xung Raised Cosine `gt`:</strong><br>' +
        '• Thừa số `sincOp = sin(pi*t)./(pi*t)`: tại $t=0$ có dạng $0/0$, thay bằng $1$.<br>' +
        '• Thừa số `cosOp = cos(alpha*pi*t)./(1-(2*alpha*t).^2)`: tại $t = \\pm\\frac{1}{2\\alpha}$ có dạng $0/0$, dùng quy tắc L\'Hôpital thay bằng <strong>$\\pi / 4$</strong>!</li>' +
        '<li><strong>Bước 2 — Upsampling &amp; lọc tạo xung:</strong> Sinh $N=10^4$ ký hiệu QPSK phức $a_m \\in \\{\\pm 1 \\pm j\\}$. Chèn `fs - 1` số $0$ giữa hai ký hiệu liên tiếp (`reshape([am; zeros(fs-1, N)], 1, [])`) để mỗi chu kỳ $T$ có đúng `fs = 10` mẫu, rồi tính `st = conv(amU, gt)`.</li>' +
        '<li><strong>Bước 3 — Cắt cửa sổ $2T$ &amp; so sánh $\\alpha = 0.5$ vs $\\alpha = 1$:</strong> Cắt `st` thành các dòng dài `2*fs = 20` mẫu (bỏ đoạn quá độ đầu do chiều dài bộ lọc `gt`!) và vẽ `real(eyeMat)` (kênh I).<br>' +
        '<em>So sánh:</em> $\\alpha=0.5$ tiết kiệm băng thông ($0.75/T$ so với $1/T$) nhưng mắt hẹp ngang và các đường cắt $0$ tỏa rộng (nhạy jitter); $\\alpha=1$ tốn băng thông gấp đôi Nyquist nhưng <strong>độ mở mắt ngang rộng nhất</strong>, rất dễ khôi phục đồng hồ.</li>' +
        '</ol>' +
        '<pre class="code-block">N = 10^4; fs = 10; % fs mau tren 1 chu ky ky hieu T\n' +
        'am = (2*(rand(1,N)&gt;0.5)-1) + 1i*(2*(rand(1,N)&gt;0.5)-1);\n' +
        'amU = reshape([am; zeros(fs-1, N)], 1, []);\n' +
        't = -fs:1/fs:fs;  % Do dai bo loc = 2*fs*fs + 1 mau\n' +
        'alphas = [0.5, 1.0];\n' +
        'for idx = 1:2\n' +
        '  alpha = alphas(idx);\n' +
        '  sincOp = sin(pi*t)./(pi*t); sincOp(abs(t) &lt; 1e-10) = 1;\n' +
        '  denom = 1 - (2*alpha*t).^2;\n' +
        '  cosOp = cos(alpha*pi*t)./denom; cosOp(abs(denom) &lt; 1e-10) = pi/4;\n' +
        '  gt = sincOp .* cosOp;\n' +
        '  st = conv(amU, gt, "same");\n' +
        '  eyeMat = reshape(st(1:fs*2*500), fs*2, []).\';\n' +
        '  subplot(1,2,idx); plot(0:1/fs:2-1/fs, real(eyeMat).\', "b"); grid on;\n' +
        '  title(sprintf("Eye Diagram RC (alpha = %.1f)", alpha));\n' +
        'end</pre>',
      generalMethod: 'Khi viết chương trình vẽ biểu đồ mắt của MỌI dạng xung RC/RRC: (1) Luôn đặt ngưỡng `abs(...) &lt; 1e-10` để tránh giá trị `NaN` tại các điểm kỳ dị $0/0$; (2) Dùng `conv(..., "same")` (hoặc bỏ phần quá độ đầu/cuối) trước khi `reshape` theo bội nguyên của `2*fs`; (3) So sánh trực quan cả độ mở dọc (SNR/ISI) lẫn độ mở ngang (jitter).'
    }
  ]);
})();
