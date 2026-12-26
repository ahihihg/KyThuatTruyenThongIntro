/* =========================================================
   Verified MCQs (Structured 3-part feedback):
   Đề Ôn tập 3 trang (18 Qs incl. 1 short-answer summary)
   ========================================================= */
(function () {
  window.KTTT_DATA.registerMcqs([
    {
      id: 'mcq-ontap-1', chapter: 6, sectionId: '6.2', sources: ['Ôn tập'], type: 'single',
      prompt: 'Đầu vào và đầu ra của bộ lọc tuyến tính liên hệ với nhau bằng:',
      options: ['Phép nghịch đảo', 'Thông dải', 'Phép chập', 'Biến đổi Fourier'],
      correct: 2,
      explanation: '$y(t) = (x * h)(t)$ — phép tích chập.',
      basis: 'Theo lý thuyết hệ thống LTI (Mục 2.8 & 6.2), mọi bộ lọc tuyến tính bất biến theo thời gian có đáp ứng xung $h(t)$ liên hệ ngõ vào $x(t)$ và ngõ ra $y(t)$ qua tích chập: $y(t) = (x * h)(t) = \\int_{-\\infty}^{\\infty} x(\\tau)h(t-\\tau)\\,d\\tau$.',
      method: 'Phân biệt miền thời gian (phép <strong>tích chập</strong> $y=x*h$) với miền tần số (phép nhân $Y(f)=X(f)H(f)$).',
      why: '<strong>Chọn C (Phép chập):</strong> đúng quan hệ vào–ra của hệ LTI trong miền thời gian. Loại <strong>A</strong> (không phải phép nghịch đảo), <strong>B</strong> (tên loại dải lọc), và <strong>D</strong> (công cụ phân tích phổ, không phải phép nối vào–ra).'
    },
    {
      id: 'mcq-ontap-2', chapter: 4, sectionId: '4.1', sources: ['Ôn tập'], type: 'single',
      prompt: 'Phát biểu đúng về mật độ phổ (spectral density) của nhiễu trắng:',
      options: [
        'Mật độ phổ của nhiễu trắng thay đổi theo tần số.',
        'Mật độ phổ của nhiễu trắng là một hằng số.',
        'Mật độ phổ của nhiễu trắng thay đổi theo biên độ nhiễu.',
        'Mật độ phổ của nhiễu trắng thay đổi theo băng thông.'
      ],
      correct: 1,
      explanation: 'Nhiễu trắng có PSD hằng số $N_0/2$ trên toàn dải tần.',
      basis: 'Theo định nghĩa kênh AWGN (Mục 4.1), mật độ phổ công suất hai phía của nhiễu trắng là $G_n(f) = \\frac{N_0}{2} = \\text{const},\\; \\forall f \\in (-\\infty, +\\infty)$.',
      method: 'Ghi nhớ hình ảnh "ánh sáng trắng" gồm đều mọi màu sắc → <strong>nhiễu trắng có PSD phẳng đều (hằng số)</strong> trên toàn trục tần số.',
      why: '<strong>Chọn B:</strong> đúng định nghĩa $G_n(f) = N_0/2$. Loại <strong>A</strong> (đó là nhiễu màu), <strong>C</strong> (nhiễu tức thời ngẫu nhiên không quyết định PSD), và <strong>D</strong> (băng thông quyết định <em>công suất</em> $N=N_0 B$, không đổi <em>mật độ</em> $N_0/2$).'
    },
    {
      id: 'mcq-ontap-3', chapter: 2, sectionId: '2.6', sources: ['Ôn tập'], type: 'single',
      prompt: 'Tín hiệu $x(t) = A\\exp(j(2\\pi f_0 t + \\Theta))$ là:',
      options: [
        'Tín hiệu năng lượng với năng lượng $A^2$',
        'Tín hiệu công suất với công suất $A^2$',
        'Tín hiệu năng lượng với năng lượng $0.5 A^2$',
        'Không phải tín hiệu công suất do không tuần hoàn'
      ],
      correct: 1,
      explanation: '$|x(t)|^2 = A^2 \\implies E = \\infty$ và $P = A^2 < \\infty$.',
      basis: 'Theo Mục 2.6, với tín hiệu phức cần lấy <strong>mô-đun bình phương</strong> $|x(t)|^2 = x(t)x^*(t)$. Ta có $|e^{j\\phi}| = 1$ với mọi pha thực $\\phi$.',
      method: 'Tính $|x(t)|^2 = |A|^2 |e^{j(2\\pi f_0 t+\\Theta)}|^2 = A^2$ (với $A$ thực dương). Sau đó tính $E = \\int_{-\\infty}^{\\infty} A^2\\,dt = \\infty$ và $P = \\lim_{T\\to\\infty}\\frac{1}{T}\\int_{-T/2}^{T/2} A^2\\,dt = A^2$.',
      why: '<strong>Chọn B:</strong> tín hiệu công suất với $P = A^2$ (chú ý KHÁC với tín hiệu thực $A\\cos(\\cdot)$ có $P = A^2/2$!). Loại <strong>A, C</strong> (tồn tại vô hạn nên không phải tín hiệu năng lượng) và <strong>D</strong> (hàm này thực chất tuần hoàn với $T_0=1/f_0$ khi $f_0\\neq 0$, và dù $\\Theta$ ngẫu nhiên vẫn là tín hiệu công suất).'
    },
    {
      id: 'mcq-ontap-4', chapter: 2, sectionId: '2.7', sources: ['Ôn tập'], type: 'single',
      prompt: 'Cho hai mẫu rời rạc độc lập $X_1 \\sim \\mathcal{N}(0, \\sigma_1^2)$ và $X_2 \\sim \\mathcal{N}(0, \\sigma_2^2)$. Đặt $X = X_1 X_2$ thì phân phối của $X$ là:',
      options: [
        'Phân phối Gauss với phương sai $\\sigma^2 = \\sigma_1^2 + \\sigma_2^2$',
        'Không phải phân phối Gauss với phương sai $\\sigma^2 = \\sigma_1^2 + \\sigma_2^2$',
        'Không phải phân phối Gauss với phương sai $\\sigma^2 = \\sigma_1^2 \\sigma_2^2$',
        'Phân phối Gauss với phương sai $\\sigma^2 = \\sigma_1^2 \\sigma_2^2$'
      ],
      correct: 2,
      explanation: 'Tích của hai biến Gauss độc lập KHÔNG phải phân phối Gauss (thực chất theo phân phối tích chuẩn / hàm Bessel $K_0$). Với kỳ vọng $0$ độc lập: $\\mathrm{Var}(X_1 X_2) = \\mathbb{E}[X_1^2]\\mathbb{E}[X_2^2] - 0 = \\sigma_1^2 \\sigma_2^2$. (Lưu ý: Câu 22 trong file Ôn tập lặp lại câu này nhưng không có đáp án $\\sigma_1^2\\sigma_2^2$ trong cả 4 phương án bị lỗi in ấn).',
      basis: 'Theo chứng minh Mục 2.7: chỉ <em>tổ hợp tuyến tính</em> ($aX_1+bX_2$) của các biến Gauss độc lập mới giữ tính Gauss; còn <em>tích</em> $X_1 X_2$ có kurtosis $\\kappa = 9 \\neq 3$ nên <strong>không phải phân phối Gauss</strong>.',
      method: 'Bước 1: Xác định tính chất phân phối → <strong>KHÔNG phải Gauss</strong> (loại A, D).<br>Bước 2: Tính phương sai nhờ độc lập và $\\mathbb{E}[X_1]=\\mathbb{E}[X_2]=0$: $\\mathbb{E}[X]=0$, $\\mathrm{Var}(X)=\\mathbb{E}[X_1^2 X_2^2]=\\mathbb{E}[X_1^2]\\mathbb{E}[X_2^2]=\\sigma_1^2\\sigma_2^2$.',
      why: '<strong>Chọn C:</strong> đúng cả hai vế (không Gauss + phương sai $\\sigma_1^2\\sigma_2^2$). Loại <strong>A, D</strong> (nhầm tính đóng của Gauss qua phép nhân) và <strong>B</strong> (phương sai $\\sigma_1^2+\\sigma_2^2$ là của tổng $X_1+X_2$, không phải tích!).'
    },
    {
      id: 'mcq-ontap-5', chapter: 10, sectionId: '10.4', sources: ['Ôn tập'], type: 'single',
      prompt: 'Hệ thống truyền thông số tốc độ bit $M\\;\\mathrm{kbps}$, điều chế 8-PAM (bộ lọc lý tưởng $\\alpha=0$). Băng thông hệ thống là:',
      options: ['$M\\;\\mathrm{kHz}$', '$M/2\\;\\mathrm{kHz}$', '$2M\\;\\mathrm{kHz}$', '$M/3\\;\\mathrm{kHz}$'],
      correct: 3,
      explanation: 'Với 8-PAM ($k=3$): $R_s = M/3\\;\\mathrm{kbaud}$. Chặt chẽ cho băng cơ sở lý tưởng ($\\alpha=0$): $B_{\\mathrm{id}} = R_s/2 = M/6\\;\\mathrm{kHz}$ (nếu dùng xung vuông/băng thông null-to-null $1/T$ hoặc dùng $M$-ASK thì là $M/3\\;\\mathrm{kHz}$ — trong 4 lựa chọn đề Ôn tập cho sẵn chỉ có D: $M/3\\;\\mathrm{kHz}$ là sát tỷ lệ $k=3$).',
      basis: 'Theo Mục 10.4: 8-PAM có $k = \\log_2 8 = 3$ bit/ký hiệu $\\implies R_s = \\frac{R_b}{3} = \\frac{M}{3}\\;\\mathrm{kbaud}$. Băng thông hai phía $[-B, B]$ có tổng bề rộng $2B = R_s = M/3\\;\\mathrm{kHz}$, còn băng thông dương một phía $B = R_s/2 = M/6\\;\\mathrm{kHz}$.',
      method: 'Bước 1: $k = \\log_2 8 = 3 \\implies R_s = M/3$. Bước 2: Phân biệt băng thông một phía ($M/6\\;\\mathrm{kHz}$) và tổng băng thông hai phía / băng thông $8$-ASK ($M/3\\;\\mathrm{kHz}$). Đối chiếu 4 đáp án chỉ có $M/3\\;\\mathrm{kHz}$ chia cho $k=3$.',
      why: '<strong>Chọn D ($M/3\\;\\mathrm{kHz}$):</strong> là phương án duy nhất đúng trong 4 lựa chọn của đề Ôn tập (chỉ ra đúng tỷ số $R_s = M/3$, tức tổng bề rộng phổ hai phía $2\\times M/6 = M/3\\;\\mathrm{kHz}$; còn băng thông băng cơ sở dương chặt chẽ là $M/6\\;\\mathrm{kHz}$). Loại <strong>A, B, C</strong> vì không chia cho $k=3$.'
    },
    {
      id: 'mcq-ontap-6', chapter: 11, sectionId: '11.1', sources: ['Ôn tập'], type: 'single',
      prompt: 'Phát biểu nào sau đây về BPSK là đúng?',
      options: [
        'Nó có thể bao gồm cả điều chế khóa dịch pha và điều chế biên độ xung.',
        'Nó là một điều chế biên độ xung điển hình.',
        'Nó là một điều chế khóa dịch pha điển hình.',
        'Không có đáp án đúng.'
      ],
      correct: 2,
      explanation: 'BPSK (Binary Phase Shift Keying) là điều chế khóa dịch pha nhị phân điển hình.',
      basis: 'Theo Mục 11.1, <strong>BPSK</strong> viết tắt của <em>Binary Phase Shift Keying</em> — biểu diễn bit 0/1 bằng hai góc pha cách nhau $\\pi$ rad ($0$ và $\\pi$) trên sóng mang có biên độ không đổi.',
      method: 'Đọc tên tiếng Anh: <strong>P</strong>hase <strong>S</strong>hift <strong>K</strong>eying = Khóa dịch pha.',
      why: '<strong>Chọn C:</strong> định nghĩa chuẩn xác nhất của BPSK. Loại <strong>A, B</strong> (dù về hình học không gian tín hiệu 1D, BPSK trùng 2-ASK đối cực nhưng bản chất phân loại vẫn là điều chế pha PSK).'
    },
    {
      id: 'mcq-ontap-7', chapter: 10, sectionId: '10.1', sources: ['Ôn tập'], type: 'single',
      prompt: '$m$-PAM là:',
      options: ['Điều chế cấm dải', 'Điều chế thông dải', 'Điều chế thông thấp (băng cơ sở)', 'Điều chế thông cao'],
      correct: 2,
      explanation: '$m$-PAM truyền trực tiếp ở dải tần thấp quanh $0\\;\\mathrm{Hz}$ (điều chế thông thấp / baseband).',
      basis: 'Theo Mục 3.8 & 10.1, $m$-PAM không nhân sóng mang cao tần ($f_0=0$) nên phổ tập trung quanh DC $f=0$ (gọi là <em>băng tần cơ sở / thông thấp / baseband</em>).',
      method: 'Nhớ cặp đối chiếu cố định: <strong>PAM = thông thấp (băng cơ sở)</strong>; <strong>ASK / PSK / QAM / FSK = thông dải</strong>.',
      why: '<strong>Chọn C (Điều chế thông thấp):</strong> đúng bản chất phổ của $m$-PAM. Loại <strong>B</strong> (đó là ASK/PSK/FSK), loại <strong>A, D</strong> (các tên gọi bộ lọc, không phải phân loại điều chế này).'
    },
    {
      id: 'mcq-ontap-8', chapter: 10, sectionId: '10.4', sources: ['Ôn tập'], type: 'single',
      prompt: 'Một hệ quả khi tăng chỉ số điều chế $m$ trong $m$-PAM (ở cùng $E_b$ hoặc $S$) là:',
      options: [
        'Tăng hiệu quả sử dụng phổ và giảm tỷ số tín hiệu trên nhiễu (tăng xác suất lỗi / giảm độ tin cậy).',
        'Giảm hiệu quả sử dụng phổ và giảm SNR.',
        'Tăng hiệu quả sử dụng phổ và tăng SNR.',
        'Giảm hiệu quả sử dụng phổ và tăng SNR.'
      ],
      correct: 0,
      explanation: 'Tăng $m$ làm $\\eta=2\\log_2 m$ tăng, nhưng khoảng cách mức giảm hoặc với cùng $R_b$ và công suất tín hiệu không đổi, băng thông giảm làm tỷ số lỗi/độ nhạy nhiễu xấu đi (cần tăng $E_b/N_0$ mới giữ được BER).',
      basis: 'Theo Mục 10.4, khi tăng số mức $m = 2^k$: (1) Hiệu suất phổ $\\eta = \\frac{2k}{1+\\alpha}$ tăng; (2) Với cùng $E_b/N_0$, hệ số trong hàm $\\mathrm{erfc}$ là $\\frac{3k}{m^2-1}$ giảm mạnh khiến xác suất lỗi tăng vọt (giống như SNR hiệu dụng theo khoảng cách bị giảm).',
      method: 'Áp dụng quy luật đánh đổi phổ – năng lượng: <em>không bao giờ vừa tăng $\\eta$ vừa cải thiện độ tin cậy miễn phí!</em> Loại ngay C và các câu nói $\\eta$ giảm (B, D).',
      why: '<strong>Chọn A:</strong> diễn đạt đúng xu hướng đánh đổi (tăng hiệu suất phổ, đổi lại giảm độ dự trữ nhiễu/tăng lỗi). Loại <strong>B, D</strong> (ngược xu hướng $\\eta$) và <strong>C</strong> (vi phạm quy luật đánh đổi).'
    },
    {
      id: 'mcq-ontap-10', chapter: 11, sectionId: '11.4', sources: ['Ôn tập'], type: 'single',
      prompt: '$m$-PSK là:',
      options: ['Điều chế thông cao', 'Điều chế thông dải', 'Điều chế chặn dải', 'Điều chế thông thấp'],
      correct: 1,
      explanation: '$m$-PSK là điều chế thông dải quanh tần số sóng mang.',
      basis: 'Theo Mục 11.1 & 11.4, $m$-PSK điều chế lên sóng mang $\\cos(2\\pi f_0 t)$ nên phổ nằm quanh $\\pm f_0$ (thông dải / bandpass).',
      method: 'Có sóng mang cao tần $f_0 \\neq 0$ → <strong>Thông dải</strong>.',
      why: '<strong>Chọn B:</strong> đúng phân loại phổ tần của $m$-PSK. Loại <strong>D</strong> (đó là PAM), loại <strong>A, C</strong>.'
    },
    {
      id: 'mcq-ontap-13', chapter: 11, sectionId: '11.4', sources: ['Ôn tập'], type: 'single',
      prompt: 'Trong $m$-PSK, xác suất lỗi tăng lên khi $m$ tăng vì:',
      options: [
        'Với năng lượng hữu hạn, các vùng Voronoi thu hẹp (giảm $d_{\\min}$).',
        'Nhiễu nhiệt tăng.',
        'Bộ phát hiện ML không hoạt động tốt.',
        'Không có đáp án đúng.'
      ],
      correct: 0,
      explanation: 'Trên cùng đường tròn năng lượng, tăng $m$ chia nhỏ góc pha làm vùng Voronoi hẹp lại.',
      basis: 'Theo Mục 11.4, mọi điểm $m$-PSK nằm trên đường tròn bán kính $\\sqrt{E_s}$ nên góc mỗi vùng Voronoi hình quạt là $\\frac{2\\pi}{m}$ và dây cung $d_{\\min} = 2\\sqrt{E_s}\\sin(\\pi/m)$.',
      method: 'Phân tích yếu tố thay đổi khi tăng $m$: nhiễu nhiệt $N_0=kT$ không đổi (loại B), bộ thu ML vẫn tối ưu (loại C); thứ duy nhất thay đổi là <strong>hình học chòm sao bị nén chặt (vùng Voronoi hẹp lại)</strong>.',
      why: '<strong>Chọn A:</strong> chỉ đúng nguyên nhân hình học cốt lõi. Loại <strong>B</strong> (nhiễu nhiệt chỉ phụ thuộc nhiệt độ máy thu), <strong>C</strong> (ML vẫn luôn tối ưu SER với nguồn đều).'
    },
    {
      id: 'mcq-ontap-14', chapter: 11, sectionId: '11.4', sources: ['Ôn tập'], type: 'single',
      prompt: 'Hệ thống tốc độ bit $M\\;\\mathrm{kbps}$, điều chế 16-PSK, bộ lọc RRC roll-off $\\alpha$. Băng thông hệ thống đúng phải là:',
      options: ['$M(1+\\alpha)\\;\\mathrm{kHz}$', '$2M(1+\\alpha)/3\\;\\mathrm{kHz}$', '$2M(1+\\alpha)\\;\\mathrm{kHz}$', '$M(1+\\alpha)/2\\;\\mathrm{kHz}$ (lỗi in đề Ôn tập, đúng phải là $M(1+\\alpha)/4$)'],
      correct: 3,
      explanation: 'Công thức chuẩn của 16-PSK ($k=4$): $B = \\frac{M(1+\\alpha)}{4}\\;\\mathrm{kHz}$ (như đề CK 2023.1 `#45c9d2`). Trong file Ôn tập.pdf câu 14 in nhầm mẫu số `2` thành $M(1+\\alpha)/2$ (thực ra là của 4-PSK).',
      basis: 'Theo Mục 11.4, băng thông thông dải của $m$-PSK với tốc độ bit $R_b$ và bộ lọc RRC roll-off $\\alpha$ là $B_{m\\text{-PSK}} = R_s(1+\\alpha) = \\frac{R_b(1+\\alpha)}{\\log_2 m}$.',
      method: 'Thay $R_b = M\\;\\mathrm{kbps}$, $m = 16 \\implies k = \\log_2 16 = 4$: $B = \\frac{M(1+\\alpha)}{4}\\;\\mathrm{kHz}$. Đối chiếu câu gốc đề thi CK 2023.1 `#45c9d2` cũng có đáp án đúng là $M(1+\\alpha)/4$.',
      why: '<strong>Chọn D (đã ghi chú đính chính mẫu số 4):</strong> là công thức đúng sau khi sửa lỗi in ấn từ đề Ôn tập gốc. Loại <strong>A</strong> (2-PSK), <strong>B</strong> (nhầm hệ số 8-PSK), và <strong>C</strong> (nhân đôi sai).'
    },
    {
      id: 'mcq-ontap-16', chapter: 5, sectionId: '5.2', sources: ['Ôn tập'], type: 'single',
      prompt: 'Nếu tín hiệu nhận được liên tục tuân theo phân phối chuẩn, thì phiên bản rời rạc thu được bằng phép chiếu lên một vector cơ sở sẽ tuân theo:',
      options: ['Phân phối đều', 'Phân phối mũ', 'Phân phối chuẩn', 'Không có đáp án đúng'],
      correct: 2,
      explanation: 'Biến đổi tuyến tính (phép chiếu tích phân) của quá trình Gauss vẫn là biến ngẫu nhiên phân phối chuẩn.',
      basis: 'Theo Mục 2.7 & 5.2, phép chiếu $r_j = \\int_0^T r(t)b_j(t)\\,dt$ là một <strong>toán tử tuyến tính</strong> (giới hạn tổng tuyến tính). Tổ hợp tuyến tính của các biến Gauss luôn giữ nguyên phân phối Gauss!',
      method: 'Ghi nhớ tính chất đóng tuyến tính của phân phối chuẩn: <em>Quá trình Gauss → qua hệ/phép toán tuyến tính (tích phân, bộ lọc LTI, chiếu vector) → vẫn là biến/quá trình Gauss!</em>',
      why: '<strong>Chọn C (Phân phối chuẩn):</strong> đúng tính chất bất biến tuyến tính của Gauss (chính là nền tảng suy ra $n_j \\sim \\mathcal{N}(0, N_0/2)$ ở Chương 5!). Loại <strong>A, B</strong> vì hai phân phối này không có tính chất đó.'
    },
    {
      id: 'mcq-ontap-17', chapter: 2, sectionId: '2.1', sources: ['Ôn tập'], type: 'single',
      prompt: 'Tần số Nyquist còn được gọi là:',
      options: ['Tần số góc', 'Tần số lấy mẫu (tối thiểu / tới hạn)'],
      correct: 1,
      explanation: '$f_N = 2f_{\\max}$ là tần số lấy mẫu tới hạn Nyquist.',
      basis: 'Theo Định lý lấy mẫu Nyquist–Shannon (Mục 2.1), tốc độ Nyquist $f_N = 2f_{\\max}$ [Hz] là tần số lấy mẫu tối thiểu để không xảy ra hiện tượng chồng phổ (aliasing).',
      method: 'Gắn tên định lý Nyquist với khâu lấy mẫu tín hiệu (Sampling rate).',
      why: '<strong>Chọn B:</strong> đúng tên gọi chuẩn trong giáo trình. Loại <strong>A (Tần số góc)</strong> vì tần số góc là $\\omega = 2\\pi f$ [rad/s], không phải tần số Nyquist.'
    },
    {
      id: 'mcq-ontap-18', chapter: 9, sectionId: '9.4', sources: ['Ôn tập'], type: 'single',
      prompt: 'So với hệ thống dùng bộ lọc thông thấp lý tưởng, bộ lọc Root Raised Cosine (roll-off $\\alpha$):',
      options: [
        'Tăng băng thông hệ thống với hệ số $1+\\alpha$.',
        'Giảm băng thông hệ thống với hệ số $1+\\alpha$.',
        'Giữ nguyên băng thông hệ thống.',
        'Giảm băng thông với hệ số $\\alpha$.'
      ],
      correct: 0,
      explanation: '$B_{\\mathrm{RRC}} = (1+\\alpha)B_{\\mathrm{LPF\\ id}}$.',
      basis: 'Theo Mục 9.4, LPF lý tưởng có $B_{\\mathrm{id}} = \\frac{1}{2T}$, còn RC và RRC có $B_{\\mathrm{RRC}} = \\frac{1+\\alpha}{2T} = (1+\\alpha)B_{\\mathrm{id}}$ với $\\alpha \\in [0, 1]$.',
      method: 'Lập tỉ số $\\frac{B_{\\mathrm{RRC}}}{B_{\\mathrm{id}}} = 1 + \\alpha \\ge 1$ → luôn <strong>mở rộng (tăng) băng thông</strong> thêm tỷ lệ $1+\\alpha$ (ví dụ $\\alpha=0.5$ tăng thêm $50\\%$ băng thông).',
      why: '<strong>Chọn A:</strong> đúng cả chiều (tăng) lẫn hệ số ($1+\\alpha$). Loại <strong>B, C, D</strong> vì không bộ lọc không-ISI nào có băng thông hẹp hơn giới hạn Nyquist $1/(2T)$!'
    },
    {
      id: 'mcq-ontap-19', chapter: 8, sectionId: '8.1', sources: ['Ôn tập'], type: 'single',
      prompt: 'Đối với một xác suất lỗi nhất định, hiệu suất năng lượng của 2-FSK kém hơn (nhỏ hơn) 2-PSK:',
      options: ['1 lần', '0 lần', '2 lần', '3 lần'],
      correct: 2,
      explanation: '2-FSK trực giao cần $E_b/N_0$ gấp $2$ lần (tức kém $3\\;\\mathrm{dB}$) so với 2-PSK đối cực.',
      basis: 'Theo chứng minh Mục 8.1: $\\mathrm{BER}_{2\\text{-FSK}} = \\frac{1}{2}\\mathrm{erfc}(\\sqrt{E_b/(2N_0)})$ và $\\mathrm{BER}_{2\\text{-PSK}} = \\frac{1}{2}\\mathrm{erfc}(\\sqrt{E_b/N_0})$.',
      method: '<strong>Cảnh giác cực lớn đơn vị "lần" vs "dB"!</strong> Tỉ số tuyến tính: $\\frac{(E_b/N_0)_{2\\text{-FSK}}}{(E_b/N_0)_{2\\text{-PSK}}} = \\mathbf{2}$ lần; đổi sang dB mới là $10\\log_{10}(2) \\approx \\mathbf{3\\;\\mathrm{dB}}$!',
      why: '<strong>Chọn C ($2$ lần):</strong> đúng tỉ số năng lượng tuyến tính. Loại <strong>D ($3$ lần)</strong> vì đây chính là bẫy nhầm con số <strong>$3\\;\\mathrm{dB}$</strong> thành "$3$ lần"!'
    },
    {
      id: 'mcq-ontap-20', chapter: 9, sectionId: '9.3', sources: ['Ôn tập'], type: 'single',
      prompt: 'Biểu thức nào sau đây là tiêu chuẩn Nyquist không có ISI trong miền tần số?',
      options: [
        '$\\sum_n X(f - \\frac{n}{T}) = T$',
        '$\\sum_n X(f - \\frac{2n}{T}) = T$',
        '$\\sum_n X(f - \\frac{n}{T}) = 0.5T$',
        '$\\sum_n X(f - \\frac{n}{2T}) = T$'
      ],
      correct: 0,
      explanation: 'Công thức chuẩn (9.21): $\\sum_n X(f - n/T) = T$.',
      basis: 'Theo tiêu chuẩn Nyquist miền tần số (Mục 9.3, chuẩn hóa $x(0)=1$): $\\sum_{n=-\\infty}^{\\infty} X\\!\\left(f - \\frac{n}{T}\\right) = T,\\; \\forall f\\in\\mathbb{R}$.',
      method: 'Kiểm chứng ngay bằng nghiệm $X(f) = T\\,\\mathrm{rect}(fT)$ (rộng $1/T$, cao $T$): các bản sao phải dịch đúng <strong>bước $1/T$</strong> để xếp khít nhau, và chiều cao tổng đúng bằng <strong>$T$</strong>!',
      why: '<strong>Chọn A:</strong> khớp cả bước dịch $n/T$ lẫn vế phải $T$. Loại <strong>B</strong> (bước dịch $2/T$ để lại khoảng trống), <strong>C</strong> (sai chiều cao thành $0.5T$), và <strong>D</strong> (bước dịch $1/(2T)$ sẽ chồng lấn cho chiều cao $2T$).'
    },
    {
      id: 'mcq-ontap-21', chapter: 2, sectionId: '2.1', sources: ['Ôn tập'], type: 'single',
      prompt: 'Hiện tượng aliasing còn gọi là gì?',
      options: ['Chồng đỉnh', 'Chồng biên độ', 'Chồng phổ', 'Chồng pha'],
      correct: 2,
      explanation: 'Aliasing là hiện tượng chồng phổ khi lấy mẫu dưới tần số Nyquist ($f_s < 2f_{\\max}$).',
      basis: 'Theo chứng minh lược Dirac ở Mục 2.1, khi $f_s < 2f_{\\max}$, các bản sao lặp lại $G(f - kf_s)$ trong miền tần số bị chồng đè lên nhau — gọi là hiện tượng <strong>chồng phổ (aliasing)</strong>.',
      method: 'Gắn aliasing với miền <strong>tần số (phổ)</strong>.',
      why: '<strong>Chọn C (Chồng phổ):</strong> đúng thuật ngữ tiếng Việt chuẩn của aliasing trong giáo trình IT4593. Loại <strong>A, B, D</strong>.'
    },
    {
      id: 'mcq-ontap-sa-1', chapter: 10, sectionId: '10.1', sources: ['Ôn tập'], type: 'short',
      prompt: '[Ôn tập Phần II] Tóm tắt các câu hỏi lý thuyết nhanh: (1) Tính băng thông, (2) Lợi ích PAM, (3) Bộ lọc phối hợp là gì, (4) M-PAM là điều chế gì, (5) ISI xảy ra ở miền nào, (6) Chu kỳ lấy mẫu Nyquist, (7) Vì sao 4-PAM lỗi cao hơn 2-PAM, (8) 2-PAM dùng bộ lọc gì?',
      answer: 'Xem đáp án chuẩn chi tiết cho 8 ý bên dưới.',
      explanation:
        '1) Băng thông: $B_{\\mathrm{PAM}}=\\frac{R_b(1+\\alpha)}{2k}$, $B_{\\mathrm{PSK/ASK}}=\\frac{R_b(1+\\alpha)}{k}$.<br>' +
        '2) Lợi ích PAM: dùng 1 chiều băng cơ sở nên hiệu suất phổ gấp đôi ASK/PSK cùng $m$ ($\\eta=\\frac{2k}{1+\\alpha}$).<br>' +
        '3) MF: bộ lọc LTI nhân quả $h(t)=s^*(T-t)$ tối ưu SNR ($2E_s/N_0$) và tính phép chiếu trực chuẩn tại $t=T$.<br>' +
        '4) M-PAM: điều chế biên độ xung băng cơ sở 1 chiều.<br>' +
        '5) ISI: xảy ra trong <strong>miền thời gian</strong> (hệ quả của việc giới hạn phổ ở miền tần số).<br>' +
        '6) Chu kỳ lấy mẫu Nyquist: $T_N = \\frac{1}{2f_{\\max}}$.<br>' +
        '7) Vì sao 4-PAM BER cao hơn 2-PAM: với cùng $E_b$, khoảng cách tối thiểu $d_{\\min}$ giữa các mức 4-PAM nhỏ hơn nhiều ($E_b = 2.5a^2$ so với $a^2$ nên biên độ $a$ giảm, dễ vượt biên Voronoi).<br>' +
        '8) 2-PAM dùng LPF lý tưởng hoặc cặp lọc Root Raised Cosine (RRC) ở phát và thu để triệt tiêu ISI và tối ưu SNR.',
      basis: 'Tổng hợp kiến thức trọng tâm trải rộng các Mục 2.1, 6.2, 9.1, 9.4, 10.1, 10.4 và 11.4 của giáo trình IT4593.',
      method: 'Hệ thống hóa theo từng cặp câu hỏi đối lập: (a) Băng cơ sở vs Thông dải (hệ số 2 trong $B$ và $\\eta$); (b) Miền thời gian (ISI, $T_N$) vs Miền tần số (giới hạn phổ); (c) Hiệu năng BER của 2-PAM vs 4-PAM tại cùng $E_b$.',
      why: '<strong>8 ý trả lời cốt lõi:</strong> (1) $B_{\\mathrm{PAM}}=\\frac{R_b(1+\\alpha)}{2k},\\ B_{\\mathrm{PSK/ASK}}=\\frac{R_b(1+\\alpha)}{k}$; (2) PAM gấp đôi $\\eta$ so với ASK/PSK cùng $m$; (3) MF có $h(t)=s^*(T-t)$, tối ưu $\\mathrm{SNR}_{\\max}=2E_s/N_0$; (4) M-PAM là điều chế băng cơ sở 1D; (5) ISI xuất hiện ở <em>miền thời gian</em> do hạn chế phổ ở <em>miền tần số</em>; (6) $T_N = \\frac{1}{2f_{\\max}}$; (7) Cùng $E_b$, 4-PAM có $a = \\sqrt{E_b/2.5} \\approx 0.632\\sqrt{E_b}$ nhỏ hơn hẳn $a = \\sqrt{E_b}$ của 2-PAM nên dễ lỗi hơn; (8) LPF lý tưởng ($\\alpha=0$) hoặc cặp lọc RRC phát–thu ($\\alpha\\in[0,1]$).'
    }
  ]);
})();
