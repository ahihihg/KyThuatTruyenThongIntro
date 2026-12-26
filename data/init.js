/* =========================================================
   Global Data Registry for IT4593 Study App
   Loaded synchronously via <script> for file:// compatibility
   ========================================================= */
(function () {
  window.KTTT_DATA = {
    meta: {
      courseCode: 'IT4593',
      courseName: 'Nhập môn Kỹ thuật truyền thông',
      institution: 'Trường CNTT&TT (SoICT) — ĐH Bách khoa Hà Nội',
      sources: [
        'Giáo trình IT4593',
        'Quiz 2025.1',
        'Ôn tập',
        'Ôn tập tự luận',
        'GK 2022.1',
        'GK 2023.1 (GK1-Đề 1)',
        'GK 2023.1 (GK1-Đề 2)',
        'GK 2023.1 (GK2-Đề 01)',
        'GK 2024.2',
        'Chữa đề các kì',
        'Chữa đề (GK2-Đề 02)',
        'CK 2021.1',
        'CK 2022.1',
        'CK 2023.1',
        'CK 2023.2',
        'CK 2024.1',
        'Tự luyện nâng cao (Mới)'
      ],
      problemTypes: [
        {
          id: 1,
          name: 'Dạng 1: Shannon, Băng thông, Lấy mẫu Nyquist & Số hóa',
          generalMethodHtml:
            '<p><strong>Dấu hiệu nhận biết:</strong> Đề cho băng thông $B$, $\\mathrm{SNR}$ (theo dB hoặc $P, N_0$), số bit lượng tử $n$, tần số cực đại $f_{\\max}$ hoặc yêu cầu tính dung lượng kênh $C$, tốc độ lấy mẫu Nyquist $f_N$, bước lượng tử $\\Delta$, tốc độ bit $R_b$.</p>' +
            '<ol>' +
            '<li><strong>Đồng nhất đơn vị về chuẩn SI</strong> ($\\mathrm{Hz}, \\mathrm{W}, \\mathrm{W/Hz}, \\mathrm{s}$) và đổi decibel sang tuyến tính: $\\mathrm{SNR} = 10^{\\mathrm{SNR}_{\\mathrm{dB}}/10}$ (công suất), $N = N_0 B = kTB$.</li>' +
            '<li><strong>Shannon–Hartley:</strong> Áp dụng $C = B\\log_2(1 + \\mathrm{SNR})$ [bps]; nếu tìm băng thông tối thiểu thì $B_{\\min} = \\frac{R_b}{\\log_2(1 + \\mathrm{SNR})}$; giới hạn khi $B\\to\\infty$ là $C_{\\max} = \\frac{S}{N_0}\\log_2 e \\approx 1.44\\frac{S}{N_0}$.</li>' +
            '<li><strong>Số hóa (ADC):</strong> $f_s \\ge 2f_{\\max}$ (lưu ý hạ bậc lượng giác như $\\cos^2$ trước khi tìm $f_{\\max}$!); $L = 2^n$, $\\Delta = \\frac{x_{\\max}-x_{\\min}}{2^n}$, $|e|_{\\max}=\\frac{\\Delta}{2}$, $\\sigma_q^2=\\frac{\\Delta^2}{12}$, $R_b = n f_s$, $\\mathrm{SQNR}_{\\mathrm{dB}} \\approx 6.02n + 1.76$.</li>' +
            '<li><strong>Kiểm tra aliasing:</strong> Nếu $f_s &lt; 2f_{\\max}$, tần số gập nằm trong $[0, f_s/2]$ của $|f_0 - k f_s|$ ($k\\in\\mathbb{Z}$).</li>' +
            '</ol>' +
            '<p><strong>Bẫy hay gặp:</strong> Quên đổi dB sang tuyến tính; quên chữ <em>mW/MHz</em>; quên hạ bậc $\\cos^2(2\\pi f_0 t)$ hoặc tích $\\sin\\cdot\\cos$; nhầm $x = S/(BN_0) \\to 0$ (đủ nhỏ, không phải đủ lớn) khi $B\\to\\infty$.</p>'
        },
        {
          id: 2,
          name: 'Dạng 2: Phân loại tín hiệu (Năng lượng / Công suất) & Phép toán',
          generalMethodHtml:
            '<p><strong>Dấu hiệu nhận biết:</strong> Đề yêu cầu phân loại tín hiệu theo 5 tiêu chí, tính năng lượng $E_g$ hoặc công suất $P_g$, vẽ/xác định hàm biến đổi $y(t)=x(at+b)$, hoặc tính kỳ vọng/phương sai/tự tương quan của quá trình ngẫu nhiên.</p>' +
            '<ol>' +
            '<li><strong>Tính $E_g$ và $P_g$:</strong> $E_g = \\int_{-\\infty}^{\\infty} |g(t)|^2\\,dt$; $P_g = \\lim_{T\\to\\infty}\\frac{1}{T}\\int_{-T/2}^{T/2} |g(t)|^2\\,dt$. (Với tín hiệu phức nhớ lấy $|g(t)|^2 = g(t)g^*(t)$, VD $|Ae^{j\\phi}|^2 = A^2$!).</li>' +
            '<li><strong>Kết luận loại tín hiệu:</strong> $0 &lt; E_g &lt; \\infty \\implies$ năng lượng ($P_g=0$); $0 &lt; P_g &lt; \\infty \\implies$ công suất ($E_g=\\infty$); cả hai bằng $\\infty$ (VD $t$, $e^t u(t)$) hoặc cả hai bằng $0$ ($g\\equiv 0$) $\\implies$ <em>không thuộc cả hai</em>.</li>' +
            '<li><strong>Biến đổi thời gian $y(t)=x(at+b)$:</strong> Dùng <em>quy tắc 2 điểm mút</em>: giải $at+b = \\tau_{\\text{đặc biệt}} \\implies t = (\\tau-b)/a$. Kiểm tra $E_y = E_x/|a|$ và $P_y = P_x$.</li>' +
            '<li><strong>Thống kê ngẫu nhiên:</strong> $\\mathbb{E}[aX+c]=a\\mu_X+c$, $\\mathrm{Var}(aX+c)=a^2\\sigma_X^2$; với biến phức độc lập $Z=U+jV$: $\\mathrm{Var}(Z)=\\mathrm{Var}(U)+\\mathrm{Var}(V)$.</li>' +
            '</ol>' +
            '<p><strong>Bẫy hay gặp:</strong> Quên nhân $2$ trên số mũ khi bình phương $e^{-at} \\to e^{-2at}$; nhầm công suất $Ae^{j2\\pi f_0 t}$ ($A^2$) với $A\\cos(2\\pi f_0 t)$ ($A^2/2$); quên điều kiện rời rạc $\\omega_0/(2\\pi)\\in\\mathbb{Q}$ khi xét tuần hoàn.</p>'
        },
        {
          id: 3,
          name: 'Dạng 3: Chùm tín hiệu, Không gian Hamming & Vẽ dạng sóng',
          generalMethodHtml:
            '<p><strong>Dấu hiệu nhận biết:</strong> Đề cho chuỗi bit $\\underline{u}_T$, tốc độ bit $R_b$ và chùm dạng sóng $\\mathcal{M}=\\{s_1,\\dots,s_m\\}$; yêu cầu xác định $\\mathbb{H}_k$, gán nhãn nhị phân, tính khoảng cách Hamming $d_H$, hoặc vẽ dạng sóng truyền $s(t)$ (NRZ, RZ, PAM, ASK, PSK, FSK).</p>' +
            '<ol>' +
            '<li><strong>Xác định tham số ký hiệu:</strong> Đếm bản số $m=|\\mathcal{M}| \\implies k = \\log_2 m$ bit/ký hiệu; $T_b = 1/R_b$; $T = k T_b$; $R_s = R_b/k$.</li>' +
            '<li><strong>Xây dựng $\\mathbb{H}_k$ &amp; gán nhãn:</strong> Liệt kê $2^k$ vector nhị phân độ dài $k$. Thiết lập song ánh 1–1 $e:\\mathbb{H}_k\\leftrightarrow\\mathcal{M}$ (ưu tiên mã Gray phản xạ để các mức kề nhau có $d_H=1$).</li>' +
            '<li><strong>Tính $d_H$ &amp; số cạnh:</strong> $d_H(\\mathbf{u},\\mathbf{v}) = \\sum_i (u_i\\oplus v_i)$; số cặp không thứ tự cách $1$ bit trong $\\mathbb{H}_k$ bằng $k\\cdot 2^{k-1}$.</li>' +
            '<li><strong>Vẽ dạng sóng $s(t)$:</strong> Cắt $\\underline{u}_T$ thành từng nhóm $k$ bit từ trái sang phải; trên mỗi đoạn $[nT,(n+1)T)$ vẽ đúng dạng sóng $e(\\mathbf{u}_T[n])$ (chú ý RZ chỉ phát ở nửa đầu $[nT, nT+T/2)$, sóng mang có đúng $f_0 T$ chu kỳ!).</li>' +
            '</ol>' +
            '<p><strong>Bẫy hay gặp:</strong> Quên nhân $k$ vào $T$ ($T=kT_b$, không phải $T_b/k$); vẽ sai số chu kỳ sóng mang $f_0 T$; trùng nhãn khi gán nhãn nhị phân; nhầm thứ tự 4-PAM Gray là <code>00,01,10,11</code> (đúng phải là <code>00,01,11,10</code>).</p>'
        },
        {
          id: 4,
          name: 'Dạng 4: Thuật toán Gram–Schmidt & Không gian tín hiệu',
          generalMethodHtml:
            '<p><strong>Dấu hiệu nhận biết:</strong> Đề cho chùm $\\mathcal{M}=\\{s_1(t),\\dots,s_m(t)\\}$ trên $[0,T]$; yêu cầu tìm cơ sở trực chuẩn $\\mathcal{B}=\\{b_1,\\dots,b_d\\}$, tọa độ vector $\\mathbf{s}_i$, vẽ chòm sao Euclid, định nghĩa không gian $\\mathcal{S}$, tính năng lượng $E_s, E_b$.</p>' +
            '<ol>' +
            '<li><strong>Khởi tạo hàm cơ sở đầu:</strong> Chọn $s_1(t)\\not\\equiv 0$, tính $E_{s_1}=\\int_0^T s_1^2(t)\\,dt \\implies b_1(t)=\\frac{s_1(t)}{\\sqrt{E_{s_1}}}$, tọa độ $\\mathbf{s}_1=(\\sqrt{E_{s_1}}, 0, \\dots)^T$.</li>' +
            '<li><strong>Lặp với $i=2,\\dots,m$:</strong> Tính các hình chiếu $s_{ij}=\\int_0^T s_i(t)b_j(t)\\,dt$ với mọi $j$ hiện có; tìm phần dư trực giao $g_i(t)=s_i(t)-\\sum_j s_{ij}b_j(t)$. Nếu $g_i(t)\\not\\equiv 0$, chuẩn hóa $b_{\\text{mới}}=\\frac{g_i}{\\sqrt{E_{g_i}}}$ (tọa độ mới là $\\sqrt{E_{g_i}}$); nếu $g_i\\equiv 0$ thì giữ nguyên số chiều $d$.</li>' +
            '<li><strong>Tích phân sóng mang nhanh:</strong> Khi $2f_0 T\\in\\mathbb{Z}^+$ (hoặc $f_0\\gg 1/T$), $\\int_0^T\\cos^2=\\int_0^T\\sin^2=T/2$ và $\\int_0^T\\cos\\sin=0$.</li>' +
            '<li><strong>Tính $E_s, E_b$ &amp; Tự kiểm tra Định lý 4.1:</strong> $E_s=\\frac{1}{m}\\sum\\|\\mathbf{s}_i\\|^2$, $E_b=E_s/\\log_2 m$. Bắt buộc kiểm tra lại <em>mọi</em> $\\|\\mathbf{s}_i\\|^2=E_{s_i}$ và $\\langle\\mathbf{s}_i,\\mathbf{s}_k\\rangle=\\int_0^T s_i s_k\\,dt$!</li>' +
            '</ol>' +
            '<p><strong>Bẫy hay gặp:</strong> Đổi thứ tự tín hiệu đầu vào trong Gram–Schmidt sẽ tạo ra cơ sở trực chuẩn <em>khác</em> (nhưng cùng không gian $\\mathcal{S}$ và số chiều $d$); quên hệ số $\\sqrt{2/T}$ khi chuẩn hóa $\\cos/\\sin$; nhầm $E_b=E_s/m$ thay vì $E_s/\\log_2 m$.</p>'
        },
        {
          id: 5,
          name: 'Dạng 5: Bộ lọc phối hợp (Matched Filter), Tích chập & Tiêu chuẩn Nyquist ISI',
          generalMethodHtml:
            '<p><strong>Dấu hiệu nhận biết:</strong> Đề yêu cầu tìm đáp ứng xung bộ lọc phối hợp $h_j(t)$, tính/vẽ đầu ra $y_j(t)=(r*h_j)(t)$, khôi phục chuỗi bit từ đầu ra lấy mẫu, tính $\\mathrm{SNR}_{\\max}$ hoặc phổ $|Y(\\omega)|$, hay kiểm tra tiêu chuẩn Nyquist không ISI cho $x(t)$ / $X(f)$ / bộ lọc RC, RRC.</p>' +
            '<ol>' +
            '<li><strong>Xây dựng bộ lọc phối hợp:</strong> $h_j(t) = b_j^*(T-t)$ (với tín hiệu thực: lật ngược quanh trục tung rồi dịch phải $T$). Khi lấy mẫu chuỗi liên tiếp trên $[nT,(n+1)T]$, <strong>luôn lấy mẫu tại cuối chu kỳ $t=(n+1)T$</strong>.</li>' +
            '<li><strong>Tính tích chập &amp; SNR/Phổ đầu ra:</strong> Với từng tín hiệu mẫu tính $g_i(t)=(s_i*h_j)(t)$ trên $[0,2T]$ rồi cộng dồn dịch $nT$; dùng $\\mathrm{SNR}_{\\max}=\\frac{2E_s}{N_0}$ và $|Y(\\omega)|=|S(\\omega)|^2$.</li>' +
            '<li><strong>Kiểm tra Nyquist không ISI:</strong> Miền thời gian $x(t_0+iT)=\\delta[i]$ (chuẩn hóa $x(t_0)=1$); miền tần số $\\sum_{n=-\\infty}^{\\infty} X(f-n/T)=Te^{-j2\\pi f t_0}$. Nếu $f_{\\max}&lt;\\frac{1}{2T}$ chắc chắn có ISI; $=\\frac{1}{2T}$ chỉ có LPF lý tưởng $\\mathrm{sinc}(t/T)$; $&gt;\\frac{1}{2T}$ có vô số nghiệm (như RC).</li>' +
            '<li><strong>Phân biệt RC vs RRC:</strong> Chỉ $X_{\\mathrm{RC}}$ tự thỏa Nyquist; 1 bộ RRC đơn lẻ KHÔNG thỏa Nyquist, nhưng cặp RRC phát + RRC thu ghép lại thành RC nên vừa triệt tiêu ISI vừa tối ưu SNR!</li>' +
            '</ol>' +
            '<p><strong>Bẫy hay gặp:</strong> Lấy mẫu nhầm tại $t=nT$ thay vì $(n+1)T$; quên dấu lật ngược $T-t$ của $h(t)$; quên nhân thêm $H(\\omega)=S^*(\\omega)$ khi tính phổ đầu ra MF.</p>'
        },
        {
          id: 6,
          name: 'Dạng 6: Tiêu chuẩn MAP/ML, Miền Voronoi & SER/BER chính xác',
          generalMethodHtml:
            '<p><strong>Dấu hiệu nhận biết:</strong> Đề cho tọa độ chòm sao $\\overline{\\mathcal{M}}$, xác suất tiên nghiệm $\\Pr(\\mathbf{s}_i)$ (đều hoặc không đều), mật độ/phương sai nhiễu $\\sigma^2$; yêu cầu viết quy tắc quyết định MAP/ML, dựng miền Voronoi $\\mathcal{V}(\\mathbf{s}_i)$, hoặc tính chính xác SER/BER bằng hàm $\\mathrm{erfc}$.</p>' +
            '<ol>' +
            '<li><strong>Chọn quy tắc quyết định:</strong> Nếu $\\Pr(\\mathbf{s}_i)=1/m$ $\\implies$ ML = MAP: $\\arg\\min_i \\|\\mathbf{r}-\\mathbf{s}_i\\|^2$. Nếu không đồng xác suất $\\implies$ MAP: $\\arg\\min_i \\left(\\|\\mathbf{r}-\\mathbf{s}_i\\|^2 - N_0\\ln\\Pr(\\mathbf{s}_i)\\right)$ (ngưỡng dịch lùi về phía điểm ít xuất hiện hơn).</li>' +
            '<li><strong>Dựng miền Voronoi:</strong> Viết phương trình trung trực $2\\langle\\mathbf{s}_j-\\mathbf{s}_i,\\mathbf{r}\\rangle=\\|\\mathbf{s}_j\\|^2-\\|\\mathbf{s}_i\\|^2$ cho từng cặp láng giềng; nhớ mọi miền Voronoi luôn là giao các nửa không gian nên <em>luôn lồi</em>.</li>' +
            '<li><strong>Tính xác suất đuôi Gauss chuẩn xác:</strong> Luôn dùng công thức tổng quát $\\Pr(n&gt;a)=\\frac{1}{2}\\mathrm{erfc}\\!\\left(\\frac{a}{\\sqrt{2}\\sigma}\\right)$! Với AWGN chuẩn $\\sigma^2=N_0/2$ thì mẫu là $\\sqrt{N_0}$; nhưng nếu đề cho $\\sigma^2=N_0$ thì mẫu là $\\sqrt{2N_0}$, cho $\\sigma^2=2N_0$ thì mẫu là $\\sqrt{4N_0}=2\\sqrt{N_0}$!</li>' +
            '<li><strong>Miền 2D chữ nhật/góc phần tư &amp; kiểm chứng:</strong> Do $n_1,n_2$ độc lập, $\\Pr(\\text{sai}\\mid\\mathbf{s}_i)=1-(1-p_1)(1-p_2)=p_1+p_2-p_1p_2$. Quy đổi $\\mathrm{BER}=\\frac{1}{m}\\sum_i\\sum_{j\\neq i}\\frac{d_H(v_j,v_i)}{k}P_{i\\to j}$ và kiểm tra bất đẳng thức $1\\le\\mathrm{SER}/\\mathrm{BER}\\le k$!</li>' +
            '</ol>' +
            '<p><strong>Bẫy hay gặp:</strong> Quên điều chỉnh $\\sqrt{2}\\sigma$ khi đề cho phương sai nhiễu khác $N_0/2$; thiếu số hạng $-p_1 p_2$ ở góc phần tư 2D; viết sai dấu dịch chuyển ngưỡng MAP.</p>'
        },
        {
          id: 7,
          name: 'Dạng 7: Gán nhãn Gray, Xác suất lỗi tiệm cận & So sánh điều chế',
          generalMethodHtml:
            '<p><strong>Dấu hiệu nhận biết:</strong> Đề cho chòm sao bất kỳ kèm nhãn nhị phân (hoặc yêu cầu gán nhãn Gray), hỏi xấp xỉ $\\mathrm{SER}, \\mathrm{BER}$ khi $E_b/N_0 \\to \\infty$, hoặc yêu cầu so sánh độ lợi công suất (dB) giữa đối cực, trực giao, $m$-PAM, $m$-PSK.</p>' +
            '<ol>' +
            '<li><strong>Tìm $d_{\\min}$, $A_{\\min}$ và $E_b$:</strong> Tính tất cả khoảng cách cặp gần nhất để lấy $d_{\\min}=\\min_{i\\neq j}\\|\\mathbf{s}_i-\\mathbf{s}_j\\|$; tính số láng giềng cách $d_{\\min}$ trung bình $A_{\\min}=\\frac{1}{m}\\sum_i N_{\\min}(i)$; quy đổi $E_b = \\frac{1}{mk}\\sum_i\\|\\mathbf{s}_i\\|^2$.</li>' +
            '<li><strong>Gán nhãn Gray &amp; tính $w_{\\min}$:</strong> Sinh mã Gray $k$ bit bằng phản xạ gương (hoặc công thức $g(i)=i\\oplus(i\\gg 1)$). Với nhãn tùy ý, tính $w_{\\min}=\\frac{1}{m}\\sum_i\\sum_{j:d_{ij}=d_{\\min}} d_H(\\mathbf{v}_i,\\mathbf{v}_j)$ (nếu đạt chuẩn Gray thì $w_{\\min}=A_{\\min}$).</li>' +
            '<li><strong>Xấp xỉ tiệm cận SNR cao:</strong> $\\mathrm{SER}\\approx A_{\\min}\\cdot\\frac{1}{2}\\mathrm{erfc}\\!\\left(\\frac{d_{\\min}}{2\\sqrt{N_0}}\\right)$ và $\\mathrm{BER}\\approx\\frac{w_{\\min}}{k}\\cdot\\frac{1}{2}\\mathrm{erfc}\\!\\left(\\frac{d_{\\min}}{2\\sqrt{N_0}}\\right)$.</li>' +
            '<li><strong>So sánh độ lợi công suất (dB):</strong> Cân bằng hai đối số bên trong $\\mathrm{erfc}(\\cdot)$ để suy ra tỉ số $E_{b,1}/E_{b,2}$, sau đó đổi sang dB bằng $10\\log_{10}(E_{b,1}/E_{b,2})$ (VD: đối cực lợi $3\\;\\mathrm{dB}$ so với trực giao; 128-PAM lợi $5.44\\;\\mathrm{dB}$ so với 256-PAM).</li>' +
            '</ol>' +
            '<p><strong>Bẫy hay gặp:</strong> Dùng nhầm $d_{\\min}$ thay vì $d_{\\min}/2$ trong $\\mathrm{erfc}$; quên chia $k=\\log_2 m$ khi đổi từ SER sang BER; nhầm "$2$ lần" với "$2\\;\\mathrm{dB}$" (đúng là $3\\;\\mathrm{dB}$); in nhầm Gray 4-PAM.</p>'
        },
        {
          id: 8,
          name: 'Dạng 8: Mật độ phổ công suất (PSD), Mã đường truyền, Hiệu suất phổ & MATLAB',
          generalMethodHtml:
            '<p><strong>Dấu hiệu nhận biết:</strong> Đề yêu cầu tìm PSD $G_s(f)$ của chuỗi xung tuyến tính / 6 mã đường truyền (NRZ, RZ, Triangular, Manchester, Unipolar), tính băng thông $B$ và hiệu suất phổ $\\eta$, so sánh $m$-PAM vs $m$-ASK/$m$-PSK, hoặc phân tích/viết mã mô phỏng MATLAB.</p>' +
            '<ol>' +
            '<li><strong>Tính thống kê ký hiệu $a[n]$:</strong> Với nguồn i.i.d., tính $\\mu_a = \\mathbb{E}[a[n]]$ và $\\sigma_a^2 = \\mathbb{E}[a[n]^2] - \\mu_a^2$. (Mã lưỡng cực $\\pm A$: $\\mu_a=0, \\sigma_a^2=A^2$; mã đơn cực $\\{0,A\\}$: $\\mu_a=A/2, \\sigma_a^2=A^2/4$).</li>' +
            '<li><strong>Tìm phổ xung $P(f)$ &amp; áp dụng Định lý 8.1:</strong> $$G_s(f) = \\frac{\\sigma_a^2}{T}|P(f)|^2 + \\frac{\\mu_a^2}{T^2}\\sum_{k=-\\infty}^{\\infty}\\left|P\\!\\left(\\frac{k}{T}\\right)\\right|^2\\delta\\!\\left(f-\\frac{k}{T}\\right)$$ Luôn kiểm chứng lại bằng cách xét $G_s(0)$ (có DC không?), vạch hài $k/T$ (Unipolar RZ có vạch lẻ!), và tốc độ tắt đuôi ($1/f^2$ vs $1/f^4$).</li>' +
            '<li><strong>Băng thông &amp; Hiệu suất phổ:</strong> Băng cơ sở ($m$-PAM): $B=\\frac{R_b(1+\\alpha)}{2k},\\ \\eta=\\frac{2k}{1+\\alpha}$. Thông dải ($m$-ASK, $m$-PSK): $B=\\frac{R_b(1+\\alpha)}{k},\\ \\eta=\\frac{k}{1+\\alpha}$ (tốn gấp đôi băng thông băng cơ sở!).</li>' +
            '<li><strong>Bài tập mô phỏng MATLAB:</strong> Nêu rõ 4 khối: sinh dữ liệu ngẫu nhiên $\\to$ điều chế/lọc tạo xung (<code>conv</code>, upsampling) $\\to$ cộng nhiễu AWGN chuẩn hóa phương sai (<code>randn</code>) $\\to$ giải điều chế (<code>trapz</code>/<code>sum</code>), đếm lỗi/vẽ <code>semilogy</code> hoặc biểu đồ mắt (<code>reshape</code>).</li>' +
            '</ol>' +
            '<p><strong>Bẫy hay gặp:</strong> Quên thành phần phổ vạch Dirac khi $\\mu_a\\neq 0$; quên bình phương biên độ $|P(f)|^2$; nhầm công thức băng thông băng cơ sở ($2k$ ở mẫu) với thông dải ($k$ ở mẫu); trong MATLAB quên chia <code>trapz(x,f)</code> khi vẽ PDF thực nghiệm.</p>'
        }
      ]
    },
    chapters: [],
    mcqs: [],
    essays: [],
    formulas: null,
    _mcqMap: Object.create(null),
    _essayMap: Object.create(null),
    _unknownDiagramIds: [],

    registerChapters: function (list) {
      for (var i = 0; i < list.length; i++) {
        this.chapters.push(list[i]);
      }
    },
    registerMcqs: function (list) {
      for (var i = 0; i < list.length; i++) {
        var item = list[i];
        if (this._mcqMap[item.id]) {
          // Merge sources if registered twice
          var existing = this._mcqMap[item.id];
          var srcSet = {};
          (existing.sources || []).forEach(function (s) { srcSet[s] = true; });
          (item.sources || []).forEach(function (s) {
            if (!srcSet[s]) {
              existing.sources.push(s);
              srcSet[s] = true;
            }
          });
          if (item.pdfErrataNote && !existing.pdfErrataNote) {
            existing.pdfErrataNote = item.pdfErrataNote;
          }
        } else {
          this._mcqMap[item.id] = item;
          this.mcqs.push(item);
        }
      }
    },
    registerEssays: function (list) {
      for (var i = 0; i < list.length; i++) {
        var item = list[i];
        if (!this._essayMap[item.id]) {
          this._essayMap[item.id] = item;
          this.essays.push(item);
        }
      }
    },
    attachEssayDiagrams: function (map) {
      if (!map) return;
      var keys = Object.keys(map);
      for (var i = 0; i < keys.length; i++) {
        var id = keys[i];
        var es = this._essayMap[id];
        if (!es) {
          this._unknownDiagramIds.push(id);
          continue;
        }
        var cfg = map[id];
        if (cfg.diagram !== undefined) {
          es.diagram = cfg.diagram;
        }
        if (cfg.solutionDiagrams !== undefined) {
          es.solutionDiagrams = Array.isArray(cfg.solutionDiagrams)
            ? cfg.solutionDiagrams
            : (cfg.solutionDiagrams ? [cfg.solutionDiagrams] : undefined);
        }
      }
    }
  };
})();
