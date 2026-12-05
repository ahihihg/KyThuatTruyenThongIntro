/* =========================================================
   Detailed Lecture Theory: Chapters 9 - 12 (IT4593)
   ========================================================= */
(function () {
  window.KTTT_DATA.registerChapters([
    {
      id: 9,
      title: 'Chương 9. Nhiễu liên kí hiệu (ISI)',
      description: 'Nguyên nhân sinh ra ISI do giới hạn băng tần, phân tách đầu ra bộ lọc phối hợp, điều kiện Nyquist triệt tiêu ISI miền thời gian và tần số, bộ lọc thông thấp lý tưởng, Raised Cosine và Root Raised Cosine.',
      subsections: [
        {
          id: '9.1',
          title: '9.1 Tín hiệu hữu hạn thời gian vs Phổ hữu hạn & Nguyên nhân ISI',
          summary: 'Một tín hiệu không thể vừa hữu hạn thời gian vừa hữu hạn băng thông; giới hạn phổ làm xung giãn rộng gây chồng lấn (ISI).',
          contentHtml:
            '<p>Theo nguyên lý bất định của biến đổi Fourier, <strong>một tín hiệu không thể đồng thời bị giới hạn cả trong miền thời gian lẫn miền tần số</strong>. Tín hiệu truyền thực tế luôn phải đi qua các bộ lọc thông thấp/thông dải để vừa vặn băng thông kênh truyền (hoặc do đáp ứng kênh truyền hữu hạn băng tần).</p>' +
            '<p>Khi phổ của xung phát bị cắt gọn theo tần số, xung trong miền thời gian bị trải dài vô hạn (đuôi dao động như $\\mathrm{sinc}$), dẫn đến đuôi của các ký hiệu trước và sau tràn vào thời điểm lấy mẫu của ký hiệu hiện tại — gọi là <strong>nhiễu liên ký hiệu (ISI — Inter-Symbol Interference)</strong>.</p>'
        },
        {
          id: '9.2',
          title: '9.2 Phân tách đầu ra bộ lọc phối hợp thành Tín hiệu mong muốn + ISI',
          summary: 'Biểu diễn $\\rho[n] = x[0]a[n] + \\sum_{i=1}^{\\infty}x[i]a[n-i] + \\sum_{i=-\\infty}^{-1}x[i]a[n-i]$ với $x(t) = p(t) * q(t)$.',
          contentHtml:
            '<p>Xét tín hiệu phát dạng chuỗi xung $s(t) = \\sum_{k=-\\infty}^{\\infty} a[k]p(t-kT)$, đi qua bộ lọc thu có đáp ứng xung $q(t)$ (với kênh lý tưởng, đáp ứng tổng của bộ tạo xung phát và bộ lọc thu là $x(t) = p(t) * q(t)$). Đầu ra chưa có nhiễu là $y(t) = \\sum_{k=-\\infty}^{\\infty} a[k]x(t-kT)$.</p>' +
            '<p>Lấy mẫu tại các thời điểm đồng bộ $t_n = t_0 + nT$ và đặt $x[i] = x(t_0 + iT)$, ta thu được:</p>' +
            '<p>$$\\rho[n] = y(t_0 + nT) = \\underbrace{x[0]\\,a[n]}_{\\text{Ký hiệu mong muốn}} + \\underbrace{\\sum_{i=1}^{\\infty} x[i]\\,a[n-i]}_{\\text{ISI từ các ký hiệu trước}} + \\underbrace{\\sum_{i=-\\infty}^{-1} x[i]\\,a[n-i]}_{\\text{ISI từ các ký hiệu sau}}$$</p>' +
            '<p>Trong trường hợp $p(t)$ chỉ tồn tại trên $[0, T]$ và $q(t) = p(T-t)$, tích chập $x(t)$ chỉ khác $0$ trên $(0, 2T)$, do đó tại $t_0 = T$: $x(T) = E_p$ và $x(T + iT) = 0\\;\\forall i\\neq 0$ — tức tín hiệu hữu hạn trên $[0, T]$ tự triệt tiêu ISI, nhưng bù lại phổ bị kéo dài vô hạn.</p>'
        },
        {
          id: '9.3',
          title: '9.3 Tiêu chuẩn Nyquist triệt tiêu ISI (Miền thời gian & Miền tần số)',
          summary: 'Điều kiện cần và đủ: $x(t_0 + iT) = \\delta[i] \\iff \\sum_n X(f - n/T) = T e^{-j2\\pi f t_0}$. Cần $f_{\\max} \\ge \\frac{1}{2T}$.',
          contentHtml:
            '<div class="callout theorem"><span class="callout-title">Tiêu chuẩn Nyquist không có ISI</span>Để loại bỏ hoàn toàn ISI tại các thời điểm lấy mẫu $t_0 + nT$ (chuẩn hóa $x(t_0)=1$):' +
            '<ul>' +
            '<li><strong>Miền thời gian:</strong> $x(t_0 + iT) = \\begin{cases} 1, & i=0 \\\\ 0, & i\\neq 0 \\end{cases}$</li>' +
            '<li><strong>Miền tần số (công thức tổng Poisson):</strong> $\\displaystyle \\sum_{n=-\\infty}^{\\infty} X\\!\\left(f - \\frac{n}{T}\\right) = T\\,e^{-j2\\pi f t_0},\\;\\forall f\\in\\mathbb{R}$ (với $t_0=0$ là $\\sum_{n=-\\infty}^{\\infty} X(f - n/T) = T$).</li>' +
            '</ul></div>' +
            '<p><strong>Phân tích 3 trường hợp theo tần số cực đại $f_{\\max}$ của $X(f)$:</strong></p>' +
            '<ul>' +
            '<li><strong>$f_{\\max} < \\frac{1}{2T}$:</strong> Khoảng cách giữa các bản sao dịch tần là $\\frac{1}{T} > 2f_{\\max}$, tạo ra các khoảng trống tần số mà tại đó tổng $\\sum_n X(f-n/T) = 0 \\neq T$. <strong>Không thể triệt tiêu ISI</strong> (chắc chắn có ISI)!</li>' +
            '<li><strong>$f_{\\max} = \\frac{1}{2T}$:</strong> Tồn tại nghiệm duy nhất là <strong>bộ lọc thông thấp lý tưởng</strong> $X(f) = T\\,\\mathrm{rect}(fT) \\iff x(t) = \\mathrm{sinc}(t/T)$.</li>' +
            '<li><strong>$f_{\\max} > \\frac{1}{2T}$:</strong> Các bản sao $X(f-n/T)$ chồng lấn nhau ở miền chuyển tiếp, cho phép thiết kế vô số bộ lọc thực tế (như Raised Cosine) sao cho phần chồng lấn cộng lại bằng đúng hằng số $T$.</li>' +
            '</ul>'
        },
        {
          id: '9.4',
          title: '9.4 Bộ lọc Thông thấp lý tưởng, Raised Cosine (RC) & Root Raised Cosine (RRC)',
          summary: 'Phổ và đáp ứng xung của RC và RRC với hệ số uốn $\\alpha\\in[0,1]$, băng thông $B = \\frac{1+\\alpha}{2T}$ và minh họa biểu đồ mắt.',
          visualizerId: 'nyquist_eye',
          contentHtml:
            '<ul>' +
            '<li><strong>Bộ lọc thông thấp lý tưởng (Nyquist tối thiểu, $\\alpha=0$):</strong> $x(t) = \\mathrm{sinc}(t/T)$, băng thông băng cơ sở tối thiểu $B_{\\min} = \\frac{1}{2T}$. Nhược điểm thực tế: không nhân quả, sườn cắt thẳng đứng vô hạn, và đuôi $\\mathrm{sinc}$ suy giảm chậm theo $1/|t|$ nên rất nhạy với sai lệch đồng bộ (time jitter).</li>' +
            '<li><strong>Bộ lọc Cos nâng (Raised Cosine — RC):</strong> Mở rộng băng thông với hệ số uốn (roll-off factor) $\\alpha \\in [0, 1]$ thành $B = \\frac{1+\\alpha}{2T}$:</li>' +
            '</ul>' +
            '<p>$$x_{\\mathrm{RC}}(t) = \\frac{\\sin(\\pi t/T)}{\\pi t/T}\\cdot\\frac{\\cos(\\alpha\\pi t/T)}{1 - (2\\alpha t/T)^2}$$</p>' +
            '<p>Đuôi của $x_{\\mathrm{RC}}(t)$ suy giảm nhanh theo $1/|t|^3$ khi $\\alpha > 0$, giảm mạnh ảnh hưởng của jitter mà vẫn giữ $x_{\\mathrm{RC}}(nT) = \\delta[n]$ (thỏa tiêu chuẩn Nyquist không ISI với mọi $\\alpha\\in[0,1]$).</p>' +
            '<ul>' +
            '<li><strong>Bộ lọc Root Raised Cosine (RRC):</strong> Để vừa triệt tiêu ISI tổng thể ($P(f)Q(f)=X_{\\mathrm{RC}}(f)$) vừa đạt bộ lọc phối hợp tối ưu SNR ($Q(f)=P^*(f)$), ta chia đôi căn bậc hai sang cả phát và thu: $P(f) = Q(f) = \\sqrt{X_{\\mathrm{RC}}(f)}$, vẫn có băng thông $B = \\frac{1+\\alpha}{2T}$.</li>' +
            '</ul>' +
            '<div class="callout errata"><span class="callout-title">Phân biệt chuẩn xác RC và RRC</span><strong>Chỉ bộ lọc Raised Cosine (RC)</strong> mới tự mình thỏa mãn tiêu chuẩn Nyquist không ISI ($x_{\\mathrm{RC}}(kT)=0, k\\neq 0$). Một bộ lọc <strong>RRC đứng riêng lẻ KHÔNG thỏa mãn tiêu chuẩn Nyquist</strong> (các mẫu tại $kT$ khác $0$), nhưng <strong>cặp 2 bộ lọc RRC (phát + thu)</strong> ghép nối tiếp tạo ra RC nên triệt tiêu được ISI!</div>'
        }
      ]
    },
    {
      id: 10,
      title: 'Chương 10. Điều chế biên độ xung (PAM & ASK)',
      description: '2-PAM băng tần cơ sở, 7 định nghĩa băng thông, biểu đồ mắt, 6 mã đường truyền và PSD của chúng, mở rộng m-PAM, đánh đổi băng thông vs BER, và điều chế thông dải m-ASK.',
      subsections: [
        {
          id: '10.1',
          title: '10.1 Điều chế 2-PAM, Băng thông & Hiệu suất phổ',
          summary: 'Hệ thống băng cơ sở 1 chiều với $B_{\\mathrm{id}} = R_b/2,\\ \\eta_{\\mathrm{id}} = 2\\;\\mathrm{bps/Hz}$ và với RRC: $B = \\frac{R_b(1+\\alpha)}{2},\\ \\eta = \\frac{2}{1+\\alpha}$.',
          contentHtml:
            '<p><strong>2-PAM</strong> (Pulse Amplitude Modulation nhị phân) là điều chế <strong>băng tần cơ sở 1 chiều</strong> ($f_0 = 0$), truyền chuỗi $s(t) = \\sum_n a[n]p(t-nT)$ với $a[n] \\in \\{+A, -A\\}$ và $T = T_b = 1/R_b$.</p>' +
            '<p>Vì $G_s(f) = \\frac{A^2}{T}|P(f)|^2$, trong trường hợp dùng cặp lọc RRC có roll-off $\\alpha \\in [0, 1]$ (với $\\alpha=0$ là LPF lý tưởng):</p>' +
            '<p>$$B_{2\\text{-PAM}} = \\frac{1+\\alpha}{2T} = \\frac{R_b(1+\\alpha)}{2}, \\qquad \\eta_{2\\text{-PAM}} = \\frac{R_b}{B} = \\frac{2}{1+\\alpha}\\;[\\mathrm{bps/Hz}]$$</p>' +
            '<p>Giáo trình cũng lưu ý 7 cách định nghĩa băng thông trong kỹ thuật: băng thông tuyệt đối, băng thông $3\\;\\mathrm{dB}$ (nửa công suất), băng thông búp chính (null-to-null), băng thông phần trăm năng lượng ($90\\%, 99\\%$), băng thông $x\\;\\mathrm{dB}$ (ví dụ $-30\\;\\mathrm{dB}$), băng thông tương đương nhiễu và băng thông giới hạn công suất ngoài dải.</p>'
        },
        {
          id: '10.2',
          title: '10.2 Biểu đồ mắt (Eye Diagram) & Hiệu năng BER của 2-PAM',
          summary: 'Đọc độ mở mắt đứng/ngang, jitter, dự trữ nhiễu trên biểu đồ mắt và công thức BER 2-PAM.',
          contentHtml:
            '<p><strong>Biểu đồ mắt (Eye diagram)</strong> được tạo bằng cách chồng các đoạn tín hiệu đầu ra bộ lọc thu trong cửa sổ $2T$ lên nhau. Từ biểu đồ mắt ta đánh giá được:</p>' +
            '<ul>' +
            '<li><strong>Độ mở theo phương đứng (vertical opening):</strong> phản ánh <strong>biên độ dự trữ nhiễu / tỷ số SNR</strong> tại thời điểm lấy mẫu tối ưu (vị trí mắt mở rộng nhất).</li>' +
            '<li><strong>Độ mở ngang &amp; độ nhòe điểm cắt 0 (distortion of zero crossings):</strong> phản ánh mức độ sai khác thời gian / <strong>clock jitter (time jitter)</strong>.</li>' +
            '<li><strong>Số lượng mắt chồng theo chiều dọc:</strong> phản ánh số mức biên độ / bậc điều chế ($m$-PAM có $m-1$ mắt).</li>' +
            '<li><strong>Độ dốc sườn mắt:</strong> mức độ nhạy cảm với sai lệch đồng bộ lấy mẫu.</li>' +
            '</ul>' +
            '<p>Trong kênh AWGN không ISI (RRC phát + RRC thu), BER của 2-PAM trùng với giới hạn đối cực: $$\\mathrm{BER}_{2\\text{-PAM}} = \\frac{1}{2}\\mathrm{erfc}\\!\\left(\\sqrt{\\frac{E_b}{N_0}}\\right)$$</p>'
        },
        {
          id: '10.3',
          title: '10.3 Các mã đường truyền (Line Codes) & Mật độ phổ công suất',
          summary: 'Phân tích 6 mã đường truyền kinh điển: Bipolar NRZ, Bipolar RZ, Bipolar Triangular, Manchester, Unipolar NRZ, Unipolar RZ.',
          visualizerId: 'linecodes',
          contentHtml:
            '<p>Giả sử xung chữ nhật $P_T(t) = 1$ trên $[0, T]$, tốc độ bit $R = 1/T$. Mật độ phổ công suất 6 mã đường truyền theo Định lý 8.1:</p>' +
            '<div class="table-wrap"><table class="data-table"><thead><tr><th>Mã đường truyền</th><th>Mức $a[n]$ &amp; Thống kê</th><th>Dạng xung cơ sở</th><th>Mật độ phổ công suất $G_s(f)$</th></tr></thead><tbody>' +
            '<tr><td><strong>Bipolar NRZ</strong></td><td>$\\pm A$, $\\mu_a=0, \\sigma_a^2=A^2$</td><td>$P_T(t)$ trên $[0,T]$</td><td>$A^2 T\\,\\mathrm{sinc}^2(fT)$</td></tr>' +
            '<tr><td><strong>Bipolar RZ</strong></td><td>$\\pm A$, $\\mu_a=0, \\sigma_a^2=A^2$</td><td>$P_{T/2}(t)$ trên $[0,T/2]$</td><td>$\\frac{A^2 T}{4}\\mathrm{sinc}^2\\!\\left(\\frac{fT}{2}\\right)$</td></tr>' +
            '<tr><td><strong>Bipolar Triangular</strong></td><td>$\\pm A$, $\\mu_a=0, \\sigma_a^2=A^2$</td><td>Tam giác cân $[0,T]$</td><td>$\\frac{A^2 T}{4}\\mathrm{sinc}^4\\!\\left(\\frac{fT}{2}\\right)$</td></tr>' +
            '<tr><td><strong>Manchester (ĐL 10.1)</strong></td><td>$\\pm A$, $\\mu_a=0, \\sigma_a^2=A^2$</td><td>$P_{T/2}(t)-P_{T/2}(t-T/2)$</td><td>$A^2 T\\,\\mathrm{sinc}^2\\!\\left(\\frac{fT}{2}\\right)\\sin^2\\!\\left(\\frac{\\pi f T}{2}\\right)$</td></tr>' +
            '<tr><td><strong>Unipolar NRZ (ĐL 10.2)</strong></td><td>$\\{0, A\\}$, $\\mu_a=\\frac{A}{2}, \\sigma_a^2=\\frac{A^2}{4}$</td><td>$P_T(t)$ trên $[0,T]$</td><td>$\\frac{A^2 T}{4}\\mathrm{sinc}^2(fT) + \\frac{A^2}{4}\\delta(f)$</td></tr>' +
            '<tr><td><strong>Unipolar RZ</strong></td><td>$\\{0, A\\}$, $\\mu_a=\\frac{A}{2}, \\sigma_a^2=\\frac{A^2}{4}$</td><td>$P_{T/2}(t)$ trên $[0,T/2]$</td><td>$\\frac{A^2 T}{16}\\mathrm{sinc}^2\\!\\left(\\frac{fT}{2}\\right) + \\frac{A^2}{16}\\sum_k \\mathrm{sinc}^2\\!\\left(\\frac{k}{2}\\right)\\delta\\!\\left(f-\\frac{k}{T}\\right)$</td></tr>' +
            '</tbody></table></div>' +
            '<p><em>Điểm nhấn:</em> <strong>Manchester</strong> có $G_s(0)=0$ (triệt tiêu hoàn toàn thành phần DC và luôn có chuyển mức ở giữa mỗi bit để khôi phục đồng hồ); <strong>Unipolar NRZ/RZ</strong> có vạch phổ Dirac $\\delta(f)$ tại $f=0$ (chứa công suất DC vô ích nhưng các vạch hài ở $k/T$ của RZ giúp đồng bộ nhịp); <strong>Triangular</strong> có đuôi phổ suy giảm nhanh nhất ($f^{-4}$).</p>'
        },
        {
          id: '10.4',
          title: '10.4 Điều chế đa mức $m$-PAM & Đánh đổi Băng thông – Công suất',
          summary: 'Chùm $m$-PAM ($m=2^k$), hiệu suất phổ $\\eta = \\frac{2k}{1+\\alpha}$ và công thức BER tiệm cận khi $m$ tăng.',
          contentHtml:
            '<p>Trong $m$-PAM ($m = 2^k$, ký hiệu $\\overline{\\mathcal{M}} = \\{\\pm a, \\pm 3a, \\dots, \\pm(m-1)a\\}$ với $d_{\\min} = 2a$):</p>' +
            '<ul>' +
            '<li><strong>Năng lượng trung bình mỗi ký hiệu &amp; mỗi bit:</strong> $E_s = \\frac{m^2 - 1}{3}a^2$ và $E_b = \\frac{E_s}{k} = \\frac{m^2 - 1}{3k}a^2$.</li>' +
            '<li><strong>Băng thông &amp; Hiệu suất phổ:</strong> $R_s = \\frac{R_b}{k}$, do đó:</li>' +
            '</ul>' +
            '<p>$$B_{m\\text{-PAM}} = \\frac{R_b(1+\\alpha)}{2k}, \\qquad \\eta_{m\\text{-PAM}} = \\frac{2k}{1+\\alpha}\\;[\\mathrm{bps/Hz}]$$</p>' +
            '<p><strong>Xác suất lỗi ký hiệu (chính xác) &amp; lỗi bit (tiệm cận Gray):</strong></p>' +
            '<p>$$\\mathrm{SER}_{m\\text{-PAM}} = \\frac{m-1}{m}\\mathrm{erfc}\\!\\left(\\sqrt{\\frac{3k}{m^2-1}\\frac{E_b}{N_0}}\\right), \\qquad \\mathrm{BER}_{m\\text{-PAM}} \\approx \\frac{\\mathrm{SER}_{m\\text{-PAM}}}{k}$$</p>' +
            '<div class="callout warning"><span class="callout-title">Đánh đổi &amp; Lỗi mã Gray Hình 10.30 trong sách</span>Khi tăng số mức $m$ (VD $2 \\to 4 \\to 8 \\to 16$), tốc độ truyền / hiệu suất phổ $\\eta$ <strong>tăng tuyến tính</strong> theo $k=\\log_2 m$, nhưng tại cùng $E_b/N_0$ xác suất lỗi BER <strong>tăng mạnh</strong> (hoặc cần tăng $E_b/N_0$ xấp xỉ $6\\;\\mathrm{dB}$ mỗi khi thêm $1$ bit/ký hiệu ở $m$ lớn).<br><strong>Lưu ý Hình 10.30 giáo trình:</strong> Sách in nhầm nhãn 4-PAM là <code>00, 01, 10, 11</code> (làm <code>01</code> kề <code>10</code> khác tới 2 bit); thứ tự gán nhãn Gray chuẩn cho 4-PAM phải là <strong><code>00, 01, 11, 10</code></strong>!</div>'
        },
        {
          id: '10.5',
          title: '10.5 Điều chế tuyến tính thông dải $m$-ASK & So sánh với $m$-PAM',
          summary: 'Nâng tín hiệu $m$-PAM lên sóng mang $\\cos(2\\pi f_0 t)$ làm băng thông tăng gấp đôi ($B_{\\mathrm{ASK}} = 2B_{\\mathrm{PAM}}$), $\\eta_{\\mathrm{ASK}} = \\frac{k}{1+\\alpha}$.',
          contentHtml:
            '<p>Điều chế khóa dịch biên độ <strong>$m$-ASK</strong> là phép điều chế tuyến tính thông dải thu được bằng cách nhân tín hiệu $m$-PAM băng cơ sở với sóng mang $\\sqrt{2}\\cos(2\\pi f_0 t)$ (với $f_0 \\gg 1/T$).</p>' +
            '<ul>' +
            '<li>Do dịch phổ sang hai phía quanh $+f_0$ và $-f_0$, băng thông dương của $m$-ASK <strong>gấp đôi</strong> băng thông của $m$-PAM cùng tốc độ bit:</li>' +
            '</ul>' +
            '<p>$$B_{m\\text{-ASK}} = \\frac{R_b(1+\\alpha)}{k} = 2 B_{m\\text{-PAM}}, \\qquad \\eta_{m\\text{-ASK}} = \\frac{k}{1+\\alpha} = \\frac{1}{2}\\eta_{m\\text{-PAM}}$$</p>' +
            '<ul>' +
            '<li>Nếu giải điều chế kết hợp (coherent) chuẩn xác, không gian tín hiệu và khoảng cách giữa các điểm vẫn giữ nguyên nên <strong>BER của $m$-ASK đối cực hoàn toàn bằng BER của $m$-PAM</strong> ở cùng $E_b/N_0$.</li>' +
            '<li>Trong thực tế $m$-ASK hiếm khi dùng ở các modem tốc độ cao vì rất nhạy với nhiễu biên độ/fading kênh truyền và lãng phí một nửa hiệu suất phổ so với $m$-QAM (dùng cả 2 thành phần I và Q).</li>' +
            '</ul>'
        }
      ]
    },
    {
      id: 11,
      title: 'Chương 11. Điều chế khóa dịch pha (m-PSK)',
      description: 'Điều chế 2-PSK (BPSK), sơ đồ phát/thu đồng bộ, điều chế cầu phương I/Q và đường bao phức (Định lý 11.1), 4-PSK (QPSK) như tích Đề-các hai kênh 2-PSK, và mở rộng m-PSK.',
      subsections: [
        {
          id: '11.1',
          title: '11.1 Điều chế 2-PSK (BPSK) & Sơ đồ thu đồng bộ',
          summary: '2-PSK đối cực trùng về hình học với 2-ASK đối cực: $B=R_b(1+\\alpha)$, $\\eta=\\frac{1}{1+\\alpha}$, $\\mathrm{BER}=\\frac{1}{2}\\mathrm{erfc}(\\sqrt{E_b/N_0})$.',
          contentHtml:
            '<p><strong>2-PSK (hay BPSK)</strong> biểu diễn 1 bit/ký hiệu bằng hai pha lệch nhau $\\pi$ rad của sóng mang cosine: $s_1(t) = +A p(t)\\cos(2\\pi f_0 t)$ (pha $0$) và $s_2(t) = A p(t)\\cos(2\\pi f_0 t + \\pi) = -A p(t)\\cos(2\\pi f_0 t)$ (pha $\\pi$).</p>' +
            '<p>Không gian tín hiệu 1 chiều ($d=1$) giống hệt 2-ASK đối cực: $B_{2\\text{-PSK}} = R_b(1+\\alpha)$, hiệu suất phổ $\\eta_{2\\text{-PSK}} = \\frac{1}{1+\\alpha}$ (bằng $\\frac{1}{2}$ so với 2-PAM), và $\\mathrm{BER} = \\mathrm{SER} = \\frac{1}{2}\\mathrm{erfc}\\!\\left(\\sqrt{\\frac{E_b}{N_0}}\\right)$.</p>' +
            '<p><strong>Kiến trúc bộ giải điều chế đồng bộ 2-PSK:</strong> Tín hiệu thu nhân với sóng mang nội bộ $\\cos(2\\pi f_0 t)$ $\\to$ qua <strong>bộ lọc thông thấp (LPF)</strong> loại bỏ thành phần tần số cao quanh $2f_0$ $\\to$ qua bộ lọc phối hợp RRC $\\to$ lấy mẫu tại cuối mỗi chu kỳ $t=(n+1)T$ $\\to$ so ngưỡng $0$. Cần cả <em>đồng bộ sóng mang</em> (carrier sync) và <em>đồng bộ ký hiệu</em>.</p>'
        },
        {
          id: '11.2',
          title: '11.2 Điều chế cầu phương I/Q & Đường bao phức (Định lý 11.1)',
          summary: 'Biểu diễn mọi tín hiệu thông dải 2 chiều qua hai nhánh trực giao I/Q: $s(t) = \\mathrm{Re}\\{\\tilde{s}(t)e^{j2\\pi f_0 t}\\}$.',
          contentHtml:
            '<p>Một tín hiệu thông dải 2 chiều tổng quát được tạo từ hai kênh trực giao <strong>In-phase ($I$)</strong> và <strong>Quadrature ($Q$)</strong>:</p>' +
            '<p>$$s(t) = i(t)\\cos(2\\pi f_0 t) + q(t)\\sin(2\\pi f_0 t)$$</p>' +
            '<p>trong đó $i(t) = \\sum_n \\alpha[n]p(t-nT)$ và $q(t) = \\sum_n \\beta[n]p(t-nT)$ (lưu ý dấu trừ trong đường bao phức khi giữ dấu $+$ trước $q(t)\\sin$).</p>' +
            '<div class="callout theorem"><span class="callout-title">Định lý 11.1 (Đường bao phức — Complex Envelope)</span>Đặt đường bao phức $\\tilde{s}(t) = i(t) - j q(t) = \\sum_{n=-\\infty}^{\\infty} (\\alpha[n] - j\\beta[n])p(t-nT)$ và tín hiệu phức hợp $\\dot{s}(t) = \\tilde{s}(t)e^{j2\\pi f_0 t}$. Khi đó: $$s(t) = \\mathrm{Re}\\!\\left\\{\\tilde{s}(t)e^{j2\\pi f_0 t}\\right\\}$$</div>'
        },
        {
          id: '11.3',
          title: '11.3 Điều chế 4-PSK (QPSK) — Tích Đề-các hai kênh 2-PSK',
          summary: 'Không gian 2D ($k=2$), băng thông bằng nửa 2-PSK ($\\eta_{\\mathrm{id}}=2$), BER bằng 2-PSK và $\\mathrm{SER} = 1-(1-\\mathrm{BER})^2$.',
          contentHtml:
            '<p><strong>4-PSK (QPSK)</strong> đặt 4 điểm cách đều trên đường tròn bán kính $\\sqrt{E_s}$, truyền $k = 2\\;\\mathrm{bit/ký\\ hiệu}$ với $R_s = R_b/2$. Với gán nhãn Gray ($11, 01, 00, 10$ cho 4 góc phần tư), QPSK chính là <strong>tích Đề-các của hai kênh 2-PSK độc lập</strong> trên hai trục trực giao $\\cos(2\\pi f_0 t)$ và $\\sin(2\\pi f_0 t)$ (mỗi kênh mang một nửa năng lượng ký hiệu $E_s/2 = E_b$):</p>' +
            '<ul>' +
            '<li><strong>Băng thông &amp; Hiệu suất phổ:</strong> $B_{4\\text{-PSK}} = \\frac{R_b}{2}(1+\\alpha)$, $\\eta_{4\\text{-PSK}} = \\frac{2}{1+\\alpha}$ (gấp đôi 2-PSK, ngang 2-PAM!).</li>' +
            '<li><strong>BER và SER chính xác:</strong></li>' +
            '</ul>' +
            '<p>$$\\mathrm{BER}_{4\\text{-PSK}} = \\frac{1}{2}\\mathrm{erfc}\\!\\left(\\sqrt{\\frac{E_b}{N_0}}\\right) = \\mathrm{BER}_{2\\text{-PSK}}$$</p>' +
            '<p>$$\\mathrm{SER}_{4\\text{-PSK}} = 1 - (1 - \\mathrm{BER})^2 = \\mathrm{erfc}\\!\\left(\\sqrt{\\frac{E_b}{N_0}}\\right) - \\frac{1}{4}\\mathrm{erfc}^2\\!\\left(\\sqrt{\\frac{E_b}{N_0}}\\right) \\approx \\mathrm{erfc}\\!\\left(\\sqrt{\\frac{E_b}{N_0}}\\right)$$</p>' +
            '<p>Do đó tỷ số $1 \\le \\frac{\\mathrm{SER}}{\\mathrm{BER}} \\le 2$, và ở SNR cao $\\mathrm{SER} \\approx 2\\,\\mathrm{BER}$.</p>'
        },
        {
          id: '11.4',
          title: '11.4 Điều chế đa mức $m$-PSK (8-PSK, 16-PSK, ...)',
          summary: 'Tất cả $m$-PSK ($m\\ge 4$) đều có không gian 2D, $\\eta = \\frac{\\log_2 m}{1+\\alpha}$, nhưng $d_{\\min}=2\\sqrt{E_s}\\sin(\\pi/m)$ giảm khi $m$ tăng.',
          contentHtml:
            '<p>Mở rộng cho $m = 2^k$ pha cách đều $\\phi_i = \\phi_0 + \\frac{2\\pi i}{m}$ ($i=0,\\dots,m-1$) trên đường tròn bán kính $\\sqrt{E_s}$ trong không gian tín hiệu <strong>2 chiều</strong> ($d=2$):</p>' +
            '<ul>' +
            '<li><strong>Băng thông &amp; Hiệu suất phổ:</strong> $B_{m\\text{-PSK}} = \\frac{R_b}{k}(1+\\alpha), \\qquad \\eta_{m\\text{-PSK}} = \\frac{k}{1+\\alpha}\\;[\\mathrm{bps/Hz}]$.</li>' +
            '<li><strong>Khoảng cách cực tiểu:</strong> $d_{\\min} = 2\\sqrt{E_s}\\sin\\!\\left(\\frac{\\pi}{m}\\right) = 2\\sqrt{k E_b}\\sin\\!\\left(\\frac{\\pi}{m}\\right)$.</li>' +
            '<li><strong>Xác suất lỗi tiệm cận ($m\\ge 4$, gán nhãn Gray, $A_{\\min}=w_{\\min}=2$):</strong></li>' +
            '</ul>' +
            '<p>$$\\mathrm{SER}_{m\\text{-PSK}} \\approx \\mathrm{erfc}\\!\\left(\\sqrt{k\\frac{E_b}{N_0}\\sin^2\\!\\left(\\frac{\\pi}{m}\\right)}\\right), \\qquad \\mathrm{BER}_{m\\text{-PSK}} \\approx \\frac{1}{k}\\mathrm{erfc}\\!\\left(\\sqrt{k\\frac{E_b}{N_0}\\sin^2\\!\\left(\\frac{\\pi}{m}\\right)}\\right)$$</p>' +
            '<p>Khi $m \\to \\infty$, các điểm chòm sao sít lại ($d_{\\min} \\to 0$), miền Voronoi hẹp dần về 0 nên xác suất lỗi ký hiệu tiến tới $1$.</p>'
        }
      ]
    },
    {
      id: 12,
      title: 'Chương 12. Các bài tập thực hành MATLAB',
      description: 'Tổng hợp 4 bài lab mô phỏng truyền thông số trên MATLAB: nhiễu Gaussian Monte-Carlo, hệ thống 2-ASK, hệ thống m-PSK / QPSK và vẽ biểu đồ mắt với bộ lọc RC / RRC.',
      subsections: [
        {
          id: '12.1',
          title: '12.1 Lab 1: Mô phỏng Monte-Carlo và đặc tính nhiễu Gaussian',
          summary: 'Sinh biến ngẫu nhiên Gauss bằng <code>randn</code>, kiểm chứng histogram PDF, tự tương quan và PSD bằng FFT.',
          contentHtml:
            '<p>Bài thực hành kiểm chứng các đặc tính thống kê của nhiễu trắng Gauss: hàm mật độ xác suất lý thuyết vs histogram thực nghiệm (với $N=10^2\\dots 10^6$), hàm tự tương quan (dùng <code>conv(flipud(X),X)</code>) hội tụ về xung Dirac tại độ trễ $0$, và PSD phẳng đều qua <code>fft</code> + <code>fftshift</code>.</p>' +
            '<pre class="code-block">L=100000; mu=0; sigma=2; X=sigma*randn(L,1)+mu;\n' +
            '[f,x]=hist(X,100); bar(x,f/trapz(x,f)); hold on;\n' +
            'g=(1/(sqrt(2*pi)*sigma))*exp(-((x-mu).^2)/(2*sigma^2)); plot(x,g);\n' +
            'Rxx=1/L*conv(flipud(X),X); lags=(-L+1):1:(L-1);\n' +
            'Z = 1/sqrt(1024)*fft(repmat(mu*ones(1,1024),1000,1) + randn(1000,1024)*chol(sigma^2*eye(1024)), [], 2);\n' +
            'Pzavg = fftshift(mean(Z.*conj(Z)));</pre>'
        },
        {
          id: '12.2',
          title: '12.2 Lab 2: Xây dựng hệ thống truyền thông 2-ASK',
          summary: 'Điều chế chuỗi bit lên sóng mang sin, cộng AWGN và giải điều chế tương quan.',
          contentHtml:
            '<p>Tạo sóng mang chuẩn hóa năng lượng $c = \\sqrt{2/T_b}\\sin(2\\pi f_c t)$, điều chế OOK/2-ASK, cộng nhiễu <code>randn</code>, giải điều chế bằng tích chập/tương quan <code>sum(c.*ask_sig)</code> và so sánh với ngưỡng.</p>' +
            '<pre class="code-block">Tb=1; fc=10; N=8; m=rand(1,N)&gt;0.5;\n' +
            'for i=1:N\n' +
            '  t=(i-1)*Tb : 0.01 : i*Tb; c=sqrt(2/Tb)*sin(2*pi*fc*t);\n' +
            '  ask_sig(i,:) = c.*(m(i)*ones(size(t))) + randn(size(t));\n' +
            '  demod(i) = sum(c.*ask_sig(i,:)) &gt; 0;\n' +
            'end</pre>'
        },
        {
          id: '12.3',
          title: '12.3 Lab 3: Xây dựng hệ thống m-PSK (QPSK) & Đường cong BER',
          summary: 'Ánh xạ Gray 2-bit sang 4 pha, cộng AWGN theo $E_b/N_0$, giải điều chế bằng <code>trapz</code> và vẽ <code>semilogy</code> so với $\\frac{1}{2}\\mathrm{erfc}(\\sqrt{E_b/N_0})$.',
          contentHtml:
            '<p>Sinh 500 bit, ghép cặp theo mã Gray (<code>00,01,11,10</code> $\\leftrightarrow 0,\\pi/2,\\pi,3\\pi/2$), quét $E_b/N_0$ từ $-10$ đến $4\\;\\mathrm{dB}$, tính tương quan bằng tích phân hình thang <code>trapz</code> để tìm pha gần nhất và đối chiếu với <code>0.5*erfc(sqrt(Eb_No))</code>.</p>' +
            '<pre class="code-block">Eb_No = 10.^(Eb_No_db/10);\n' +
            'BER_theory = 0.5 * erfc(sqrt(Eb_No));\n' +
            'semilogy(Eb_No_db, BER_theory, "LineWidth", 2); hold on;\n' +
            'semilogy(Eb_No_db, BER_sim, ".", "MarkerSize", 10); grid on;</pre>'
        },
        {
          id: '12.4',
          title: '12.4 Lab 4: Mô phỏng Biểu đồ mắt với bộ lọc RC / RRC ($\\alpha=0.5$ vs $1$)',
          summary: 'Upsample ký hiệu QPSK, lọc qua đáp ứng xung Raised Cosine và <code>reshape</code> vẽ biểu đồ mắt.',
          contentHtml:
            '<p>Khảo sát ảnh hưởng của hệ số roll-off $\\alpha$: với $\\alpha=0.5$, băng thông tiết kiệm hơn nhưng mắt hẹp ngang hơn và nhạy với sai lệch thời điểm lấy mẫu; với $\\alpha=1$, băng thông rộng hơn ($2\\times$ Nyquist) nhưng độ mở mắt rộng nhất và sườn dốc thoải mái, ít ISI khi đồng bộ lệch.</p>' +
            '<pre class="code-block">N = 10^4; fs = 10; am = 2*(rand(1,N)&gt;0.5)-1 + 1i*(2*(rand(1,N)&gt;0.5)-1);\n' +
            't = -fs:1/fs:fs; sincOp = sin(pi*t)./(pi*t); sincOp(abs(t)&lt;1e-10)=1;\n' +
            'cosOp = cos(alpha*pi*t)./(1-(2*alpha*t).^2); cosOp(abs(1-(2*alpha*t).^2)&lt;1e-10)=pi/4;\n' +
            'gt = sincOp .* cosOp; amU = reshape([am; zeros(fs-1,N)], 1, []);\n' +
            'st = conv(amU, gt); eyeMat = reshape(st(1:10000), fs*2, []).\';\n' +
            'plot(0:1/fs:1.99, real(eyeMat).\', "b"); grid on;</pre>'
        }
      ]
    }
  ]);
})();
