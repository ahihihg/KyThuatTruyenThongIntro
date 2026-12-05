/* =========================================================
   Complete Textbook Exercises (Ch 1 - 12) from IT4593_LectureNotes.pdf
   ========================================================= */
(function () {
  window.KTTT_DATA.registerEssays([
    // --- CHƯƠNG 1 ---
    {
      id: 'es-tb-1-1', chapter: 1, sectionId: '1.5', typeId: 1, source: 'Giáo trình IT4593',
      title: 'BT 1.1: Tính dung lượng kênh Shannon ($B=10\\;\\mathrm{MHz},\\ \\mathrm{SNR}=15\\;\\mathrm{dB}$)',
      prompt: 'Cho hệ thống có băng thông $B = 10\\;[\\mathrm{MHz}]$, tỉ số tín hiệu trên nhiễu $\\mathrm{SNR} = 15\\;[\\mathrm{dB}]$. Tính dung lượng kênh.',
      hint: 'Đổi $\\mathrm{SNR}_{\\mathrm{dB}}$ sang tuyến tính rồi thay vào $R = B\\log_2(1+\\mathrm{SNR})$.',
      solutionHtml: '<p>$\\mathrm{SNR} = 10^{15/10} = 10^{1.5} \\approx 31.6228$. Dung lượng kênh: $$R = 10\\times 10^6 \\cdot \\log_2(1 + 31.6228) \\approx 50.28\\;[\\mathrm{Mbps}]$$</p>'
    },
    {
      id: 'es-tb-1-2', chapter: 1, sectionId: '1.5', typeId: 1, source: 'Giáo trình IT4593',
      title: 'BT 1.2: Tính dung lượng kênh khi cho công suất phát và $N_0$',
      prompt: 'Một kênh truyền sử dụng băng thông $B = 5\\;[\\mathrm{MHz}]$ với công suất tín hiệu truyền là $P = 10\\;[\\mathrm{mW}]$, nhiễu trắng có mật độ phổ công suất $N_0 = 10^{-9}\\;[\\mathrm{W/Hz}]$. Tính dung lượng kênh theo công thức Shannon.',
      hint: 'Tính công suất nhiễu $N = N_0 B$ trước khi tính $\\mathrm{SNR} = P/N$.',
      solutionHtml: '<p>$N = N_0 B = 10^{-9}\\times 5\\times 10^6 = 5\\times 10^{-3}\\;\\mathrm{W} = 5\\;\\mathrm{mW}$. Suy ra $\\mathrm{SNR} = 10/5 = 2$, dung lượng kênh: $$R = 5\\times 10^6\\log_2(1+2) = 5\\log_2 3 \\approx 7.925\\;[\\mathrm{Mbps}]$$</p>'
    },
    {
      id: 'es-tb-1-3', chapter: 1, sectionId: '1.5', typeId: 1, source: 'Giáo trình IT4593',
      title: 'BT 1.3: So sánh dung lượng kênh giữa mở rộng $B$ và tăng $\\mathrm{SNR}$',
      prompt: 'So sánh tốc độ truyền dữ liệu lý thuyết tối đa của hai hệ thống:<br>• Hệ thống A: băng thông $20\\;[\\mathrm{MHz}]$, $\\mathrm{SNR}=10\\;[\\mathrm{dB}]$<br>• Hệ thống B: băng thông $10\\;[\\mathrm{MHz}]$, $\\mathrm{SNR}=20\\;[\\mathrm{dB}]$',
      hint: 'Tăng gấp đôi băng thông thường hiệu quả hơn tăng gấp 10 lần công suất phát.',
      solutionHtml: '<p>• Hệ thống A: $\\mathrm{SNR}_A = 10 \\implies R_A = 20\\log_2(11) \\approx 69.19\\;\\mathrm{Mbps}$.<br>• Hệ thống B: $\\mathrm{SNR}_B = 100 \\implies R_B = 10\\log_2(101) \\approx 66.58\\;\\mathrm{Mbps}$.<br>Vậy hệ thống A có dung lượng lớn hơn ($R_A > R_B$).</p>'
    },
    {
      id: 'es-tb-1-4', chapter: 1, sectionId: '1.5', typeId: 1, source: 'Giáo trình IT4593',
      title: 'BT 1.4: Tìm băng thông tối thiểu cho mạng 5G tốc độ $1\\;\\mathrm{Gbps}$',
      prompt: 'Một sinh viên nghiên cứu mạng 5G với tốc độ truyền dữ liệu kỳ vọng là $1\\;[\\mathrm{Gbps}]$. Giả sử $\\mathrm{SNR}=30\\;[\\mathrm{dB}]$, hãy tính băng thông tối thiểu cần thiết để đạt tốc độ này.',
      hint: 'Từ $R \\le B\\log_2(1+\\mathrm{SNR}) \\implies B_{\\min} = \\frac{R}{\\log_2(1+\\mathrm{SNR})}$.',
      solutionHtml: '<p>$\\mathrm{SNR} = 10^{30/10} = 1000$. Băng thông tối thiểu: $$B_{\\min} = \\frac{10^9}{\\log_2(1001)} \\approx \\frac{10^9}{9.9672} \\approx 100.33\\;[\\mathrm{MHz}]$$</p>'
    },
    {
      id: 'es-tb-1-5', chapter: 1, sectionId: '1.4', typeId: 1, source: 'Giáo trình IT4593',
      title: 'BT 1.5: Mô tả chức năng và ví dụ từng khối trong hệ thống truyền thông số',
      prompt: 'Cho sơ đồ hệ thống truyền thông cơ bản gồm các khối: nguồn, mã hóa nguồn, mã hóa kênh, điều chế, kênh truyền, giải điều chế, giải mã kênh, giải mã nguồn. 1) Mô tả chức năng từng khối. 2) Nêu ví dụ thực tế tương ứng.',
      hint: 'Phân biệt mã hóa nguồn (nén, bỏ dư thừa) với mã hóa kênh (thêm bit dư để sửa lỗi).',
      solutionHtml: '<p>1) <strong>Nguồn tin</strong> tạo bản tin; <strong>Mã hóa nguồn</strong> nén dữ liệu (VD: MP3, H.264, ZIP); <strong>Mã hóa kênh</strong> thêm bit kiểm tra chống lỗi (VD: Hamming (7,4), LDPC, Polar 5G); <strong>Điều chế</strong> ánh xạ bit sang sóng vật lý (VD: QPSK, 64-QAM); <strong>Kênh truyền</strong> (cáp quang, vô tuyến); phía thu thực hiện ngược lại để khôi phục bản tin tin cậy.</p>'
    },
    {
      id: 'es-tb-1-6', chapter: 1, sectionId: '1.5', typeId: 1, source: 'Giáo trình IT4593',
      title: 'BT 1.6: Phân tích giới hạn dung lượng kênh SNR thấp và giải pháp vùng núi',
      prompt: 'Một công ty viễn thông triển khai mạng ở miền núi có SNR thấp ($\\approx 5\\;\\mathrm{dB}$). 1) Vì sao dung lượng kênh bị hạn chế? 2) Những giải pháp kỹ thuật hoặc kiến trúc nào cải thiện hiệu suất?',
      hint: 'Xét các yếu tố đường truyền vô tuyến: che chắn địa hình, suy hao khoảng cách, băng thông và điều chế thích nghi.',
      solutionHtml: '<p>1) Vì địa hình đồi núi gây che chắn (shadowing), suy hao truyền dẫn lớn và cự ly trạm gốc xa làm SNR thu thấp, giới hạn $C = B\\log_2(1+\\mathrm{SNR})$.<br>2) Giải pháp: dùng điều chế bậc thấp bền nhiễu (BPSK/QPSK), mã sửa lỗi mạnh (LDPC/Turbo), mở rộng băng thông $B$, trạm lặp/relay hoặc phủ sóng vệ tinh LEO, tăng độ lợi ăng-ten định hướng/MIMO.</p>'
    },
    {
      id: 'es-tb-1-7', chapter: 1, sectionId: '1.5', typeId: 1, source: 'Giáo trình IT4593',
      title: 'BT 1.7: Cực đại hóa dung lượng Shannon theo băng thông $B\\in[B_{\\min}, B_{\\max}]$',
      prompt: 'Cho dung lượng kênh $R = B\\log_2\\left(1 + \\frac{S}{BN_0}\\right)$ với $B\\in[B_{\\min}, B_{\\max}]$. Xác định $B$ để $R$ đạt cực đại.',
      hint: 'Khảo sát đạo hàm $dR/dB$ hoặc tính đơn điệu của $x\\ln(1 + 1/x)$.',
      solutionHtml: '<p>Đặt $u = \\frac{BN_0}{S} > 0$, hàm $f(u) = u\\ln(1+1/u)$ có $f\'(u) = \\ln(1+1/u) - \\frac{1}{u+1} > 0\\;\\forall u>0$ (vì $\\ln(1+t) > \\frac{t}{1+t}$ với $t=1/u>0$). Vậy $R(B)$ đồng biến nghiêm ngặt theo $B$, đạt cực đại tại $B = B_{\\max}$.</p>'
    },
    {
      id: 'es-tb-1-8', chapter: 1, sectionId: '1.5', typeId: 1, source: 'Giáo trình IT4593',
      title: 'BT 1.8: Giới hạn dung lượng Shannon khi $B\\to\\infty$ (Sửa gợi ý sách)',
      prompt: 'Cho $R = B\\log_2\\left(1 + \\frac{S}{BN_0}\\right)$ với công suất hữu hạn $S$. Tìm giới hạn của dung lượng kênh khi $B\\to\\infty$.<br><em>Gợi ý sách:</em> Dùng xấp xỉ $\\log_2(1+x)\\approx x\\log_2 e$ (sách ghi nhầm "$x$ đủ lớn", đúng phải là "$x$ đủ nhỏ").',
      hint: 'Khi $B\\to\\infty$ thì $x = \\frac{S}{BN_0} \\to 0$ (đủ nhỏ).',
      solutionHtml: '<p>Khi $B\\to\\infty$, đặt $x = \\frac{S}{BN_0} \\to 0$: $$\\lim_{B\\to\\infty} R = \\lim_{B\\to\\infty} B\\cdot \\frac{S}{BN_0}\\log_2 e = \\frac{S}{N_0}\\log_2 e \\approx 1.4427\\frac{S}{N_0}\\;[\\mathrm{bps}]$$ Từ đó suy ra giới hạn Shannon tối thiểu $E_b/N_0 \\ge \\ln 2 \\approx -1.59\\;\\mathrm{dB}$ để truyền tin tin cậy.</p>'
    },

    // --- CHƯƠNG 2 ---
    {
      id: 'es-tb-2-1', chapter: 2, sectionId: '2.1', typeId: 1, source: 'Giáo trình IT4593',
      title: 'BT 2.1: Phân biệt Tín hiệu liên tục, rời rạc, tương tự và số',
      prompt: 'Phân biệt các khái niệm tín hiệu liên tục, tín hiệu rời rạc (trong miền thời gian) với tín hiệu tương tự – tín hiệu số.',
      hint: 'Xét đồng thời hai trục: trục thời gian (biến độc lập) và trục biên độ (giá trị hàm).',
      solutionHtml: '<p>• <strong>Liên tục vs Rời rạc</strong> xét trên <em>miền thời gian</em>: tín hiệu liên tục xác định tại mọi $t\\in\\mathbb{R}$; tín hiệu rời rạc chỉ xác định tại các thời điểm $t=nT_s$.<br>• <strong>Tương tự vs Số</strong> xét trên <em>miền biên độ</em>: tương tự có biên độ nhận vô hạn giá trị liên tục; tín hiệu số có biên độ rời rạc trong tập hữu hạn mức (thường đi kèm thời gian rời rạc sau lấy mẫu và lượng tử hóa).</p>'
    },
    {
      id: 'es-tb-2-2', chapter: 2, sectionId: '2.5', typeId: 2, source: 'Giáo trình IT4593',
      title: 'BT 2.2: Phân loại 4 tín hiệu theo 5 tiêu chí',
      prompt: 'Phân loại theo 5 tiêu chí đã học: 1) Nhiệt độ đo mỗi phút trong ngày; 2) $x(t)=\\sin(2\\pi t)$; 3) Chuỗi nhịp tim từ cảm biến; 4) Dữ liệu nhị phân $x[n]=\\{0,1,0,1,\\dots\\}$.',
      hint: 'Kiểm tra từng cặp: liên tục/rời rạc, tương tự/số, tuần hoàn/không, năng lượng/công suất, tất định/ngẫu nhiên.',
      solutionHtml: '<p>1) Nhiệt độ mỗi phút: Rời rạc thời gian, tương tự (chưa lượng tử), không tuần hoàn, ngẫu nhiên.<br>2) $\\sin(2\\pi t)$: Liên tục, tương tự, tuần hoàn ($T_0=1$), công suất ($P=1/2$), tất định.<br>3) Nhịp tim cảm biến: Liên tục (hoặc rời rạc nếu đã lấy mẫu), tương tự, gần tuần hoàn/không tuần hoàn chặt, ngẫu nhiên.<br>4) $x[n]=\\{0,1,0,1,\\dots\\}$: Rời rạc, số, tuần hoàn ($N=2$), công suất ($P=1/2$), tất định.</p>'
    },
    {
      id: 'es-tb-2-3', chapter: 2, sectionId: '2.8', typeId: 2, source: 'Giáo trình IT4593',
      title: 'BT 2.3: Phép biến đổi dịch thời gian, co giãn và đảo trục hàm $\\mathrm{rect}$',
      prompt: 'Cho $x(t)=1$ trên $[-1, 1]$ và $0$ ngoài đoạn đó. Mô tả: 1) $x(t-1)$; 2) $x(2t)$; 3) $x(-t+1)$.',
      hint: 'Giải bất phương trình $-1 \\le \\text{biểu thức} \\le 1$.',
      solutionHtml: '<p>1) $x(t-1)=1 \\iff -1\\le t-1\\le 1 \\iff t\\in[0, 2]$ (dịch phải $1$).<br>2) $x(2t)=1 \\iff -1\\le 2t\\le 1 \\iff t\\in[-0.5, 0.5]$ (nén $2$ lần).<br>3) $x(-t+1)=1 \\iff -1\\le -t+1\\le 1 \\iff t\\in[0, 2]$ (đảo dấu rồi dịch — do $\\mathrm{rect}$ chẵn nên kết quả trùng $[0,2]$).</p>'
    },
    {
      id: 'es-tb-2-4', chapter: 2, sectionId: '2.1', typeId: 1, source: 'Giáo trình IT4593',
      title: 'BT 2.4: Tần số lấy mẫu Nyquist và hiện tượng Aliasing ($f_{\\max}=6\\;\\mathrm{kHz}$)',
      prompt: 'Tín hiệu $x(t)$ có $f_{\\max}=6\\;\\mathrm{kHz}$. 1) Tần số lấy mẫu tối thiểu Nyquist là bao nhiêu? 2) Điều gì xảy ra nếu lấy mẫu ở $f_s=8\\;\\mathrm{kHz}$ và $f_s=4\\;\\mathrm{kHz}$?',
      hint: 'So sánh $f_s$ với $2f_{\\max}=12\\;\\mathrm{kHz}$.',
      solutionHtml: '<p>1) $f_{N} = 2f_{\\max} = 12\\;\\mathrm{kHz}$.<br>2) Cả $f_s=8\\;\\mathrm{kHz}$ và $f_s=4\\;\\mathrm{kHz}$ đều nhỏ hơn $12\\;\\mathrm{kHz}$ nên xảy ra <strong>chồng phổ (aliasing)</strong>: ở $f_s=8\\;\\mathrm{kHz}$ thành phần $6\\;\\mathrm{kHz}$ bị gấp thành $|8-6|=2\\;\\mathrm{kHz}$; ở $f_s=4\\;\\mathrm{kHz}$ bị gấp thành $|6-4|=2\\;\\mathrm{kHz}$ (không thể khôi phục tín hiệu gốc).</p>'
    },
    {
      id: 'es-tb-2-5', chapter: 2, sectionId: '2.6', typeId: 2, source: 'Giáo trình IT4593',
      title: 'BT 2.5: So sánh tín hiệu công suất và tín hiệu năng lượng',
      prompt: 'Giải thích sự khác nhau giữa tín hiệu công suất và tín hiệu năng lượng. Cho ví dụ minh họa cụ thể cho từng loại.',
      hint: 'Xét $E_g$ và $P_g$ trên toàn trục $(-\\infty, +\\infty)$.',
      solutionHtml: '<p>Tín hiệu năng lượng có $0<E_g<\\infty$ và $P_g=0$ (VD: xung chữ nhật $P_T(t)$ hoặc $e^{-t}u(t)$). Tín hiệu công suất có $0<P_g<\\infty$ và $E_g=\\infty$ (VD: $\\cos(2\\pi f_0 t)$ với $P=1/2$, hằng số khác $0$, nhiễu trắng). Hai tập hợp này rời nhau.</p>'
    },
    {
      id: 'es-tb-2-6', chapter: 2, sectionId: '2.7', typeId: 2, source: 'Giáo trình IT4593',
      title: 'BT 2.6: Tính tất định khi cộng nhiễu trắng vào hàm sin',
      prompt: 'Tín hiệu $x(t)=\\cos(2\\pi t)$ là tất định. Nếu cộng thêm nhiễu trắng $n(t)$ để tạo $y(t)=\\cos(2\\pi t)+n(t)$ thì $y(t)$ có còn tất định không? Giải thích.',
      hint: 'Tổng của tín hiệu tất định và quá trình ngẫu nhiên là một quá trình ngẫu nhiên.',
      solutionHtml: '<p><strong>Không còn tất định.</strong> Vì $n(t)$ là quá trình ngẫu nhiên nên tại bất kỳ thời điểm $t$ nào giá trị $y(t)$ là biến ngẫu nhiên có kỳ vọng $\\cos(2\\pi t)$ và phương sai bằng phương sai nhiễu.</p>'
    },
    {
      id: 'es-tb-2-7', chapter: 2, sectionId: '2.6', typeId: 2, source: 'Giáo trình IT4593',
      title: 'BT 2.7: Kiểm tra và tính năng lượng của $x(t)=Ae^{-at}u(t)$',
      prompt: 'Xét $x(t)=Ae^{-at}$ ($t>0,\\ A>0,\\ a>0$; bằng $0$ khi $t\\le 0$). Hãy kiểm tra đây là tín hiệu năng lượng hay công suất và tính giá trị tương ứng.',
      hint: 'Tính $E = \\int_0^\\infty A^2 e^{-2at}\\,dt$.',
      solutionHtml: '<p>$$E = \\int_0^{\\infty} A^2 e^{-2at}\\,dt = \\left.-\\frac{A^2}{2a}e^{-2at}\\right|_0^{\\infty} = \\frac{A^2}{2a} < \\infty$$ Suy ra $P=0$, vậy $x(t)$ là <strong>tín hiệu năng lượng</strong> với $E = \\frac{A^2}{2a}$.</p>'
    },
    {
      id: 'es-tb-2-8', chapter: 2, sectionId: '2.1', typeId: 1, source: 'Giáo trình IT4593',
      title: 'BT 2.8: Quy trình ADC → Lưu trữ số → DAC trong ứng dụng ghi âm tiếng nói',
      prompt: 'Mô tả quá trình chuyển đổi tín hiệu tiếng nói từ analog $\\to$ số $\\to$ lưu trữ $\\to$ phát lại (digital $\\to$ analog), liên hệ các khái niệm đã học.',
      hint: 'Tiếng nói thoại thường giới hạn $\\le 3.4\\text{–}4\\;\\mathrm{kHz} \\implies f_s = 8\\;\\mathrm{kHz}$.',
      solutionHtml: '<p>Micro chuyển sóng âm sang điện áp tương tự $\\to$ lọc chống chồng phổ (anti-aliasing LPF) $\\to$ lấy mẫu ($f_s \\ge 2f_{\\max}$) $\\to$ lượng tử hóa &amp; mã hóa thành chuỗi bit lưu trữ (ADC). Khi phát lại, DAC chuyển chuỗi bit thành bậc thang/xung và qua LPF tái tạo tín hiệu âm thanh liên tục.</p>'
    },
    {
      id: 'es-tb-2-9', chapter: 2, sectionId: '2.6', typeId: 2, source: 'Giáo trình IT4593',
      title: 'BT 2.9: Chứng minh hai mệnh đề liên hệ giữa $E_x$ hữu hạn và $P_x$',
      prompt: 'Chứng minh: a) Nếu năng lượng của $x(t)$ hữu hạn thì công suất trung bình bằng $0$. b) Nếu công suất trung bình khác $0$ thì năng lượng vô hạn.',
      hint: 'Từ định nghĩa $P_x = \\lim_{T\\to\\infty} \\frac{1}{T}\\int_{-T/2}^{T/2} |x(t)|^2 dt \\le \\lim_{T\\to\\infty} \\frac{E_x}{T}$.',
      solutionHtml: '<p>a) $0 \\le P_x = \\lim_{T\\to\\infty} \\frac{1}{T}\\int_{-T/2}^{T/2}|x(t)|^2 dt \\le \\lim_{T\\to\\infty}\\frac{E_x}{T} = 0$ (do $E_x < \\infty$) $\\implies P_x = 0$.<br>b) Là mệnh đề phản đảo của câu a): nếu $P_x > 0$ thì không thể có $E_x < \\infty$, suy ra $E_x = \\infty$.</p>'
    },

    // --- CHƯƠNG 3 ---
    {
      id: 'es-tb-3-1', chapter: 3, sectionId: '3.6', typeId: 3, source: 'Giáo trình IT4593',
      title: 'BT 3.1: Gán nhãn & Vẽ sóng 4-PAM cho $\\mathbf{u}_T=(10011100\\dots)$ ($R_b=1\\;\\mathrm{Mbps}$)',
      prompt: 'Cho $\\mathbf{u}_T=(10011100\\dots)$, $R_b=1\\;\\mathrm{Mbps}$ và $\\mathcal{M}=\\{s_1=-3P_T(t),\\ s_2=-P_T(t),\\ s_3=P_T(t),\\ s_4=3P_T(t)\\}$. a) Định nghĩa $\\mathbb{H}_k$ và gán nhãn. b) Vẽ dạng sóng $s(t)$.',
      hint: '$k=2, T_b=1\\;\\mu\\mathrm{s} \\implies T=2\\;\\mu\\mathrm{s}$.',
      solutionHtml: '<p>a) $m=4\\implies k=2$, $T=2T_b=2\\;\\mu\\mathrm{s}$. $\\mathbb{H}_2=\\{00,01,11,10\\}$. Gán Gray: $00\\leftrightarrow -3P_T,\\ 01\\leftrightarrow -P_T,\\ 11\\leftrightarrow +P_T,\\ 10\\leftrightarrow +3P_T$.<br>b) Nhóm $(10)(01)(11)(00)$ phát các xung rộng $2\\;\\mu\\mathrm{s}$ có biên độ lần lượt $+3, -1, +1, -3$ trên $[0, 8\\;\\mu\\mathrm{s}]$.</p>'
    },
    {
      id: 'es-tb-3-2', chapter: 3, sectionId: '3.8', typeId: 3, source: 'Giáo trình IT4593',
      title: 'BT 3.2: Gán nhãn & Vẽ sóng 4-PSK ($f_0=1\\;\\mathrm{MHz},\\ R_b=1\\;\\mathrm{Mbps}$)',
      prompt: 'Cho $\\mathbf{u}_T=(10011100\\dots)$, $R_b=1\\;\\mathrm{Mbps}$, $\\mathcal{M}=\\{VP_T\\cos(2\\pi f_0 t),\\ VP_T\\sin(2\\pi f_0 t),\\ -VP_T\\cos(2\\pi f_0 t),\\ -VP_T\\sin(2\\pi f_0 t)\\}$ với $f_0=1\\;\\mathrm{MHz}$. a) Gán nhãn. b) Dạng sóng $s(t)$.',
      hint: 'Mỗi ký hiệu kéo dài $T=2\\;\\mu\\mathrm{s}$ chứa $f_0 T = 2$ chu kỳ sóng mang.',
      solutionHtml: '<p>a) $k=2,\\ T=2\\;\\mu\\mathrm{s}$. Gán Gray: $00\\leftrightarrow s_1,\\ 01\\leftrightarrow s_2,\\ 11\\leftrightarrow s_3,\\ 10\\leftrightarrow s_4$.<br>b) Mỗi đoạn $2\\;\\mu\\mathrm{s}$ gồm đúng $2$ chu kỳ sóng mang cosine với pha tương ứng $0, -\\pi/2, \\pi, +\\pi/2$ cho $s_1,s_2,s_3,s_4$.</p>'
    },
    {
      id: 'es-tb-3-3', chapter: 3, sectionId: '3.8', typeId: 3, source: 'Giáo trình IT4593',
      title: 'BT 3.3: Vẽ 4 dạng sóng NRZ/RZ lưỡng cực và đơn cực',
      prompt: 'Cho $\\mathbf{u}_T=(10011100\\dots)$ với $R_b=1\\;\\mathrm{Mbps}$. Vẽ sóng $s(t)$ bằng: a) NRZ lưỡng cực; b) NRZ đơn cực; c) RZ lưỡng cực; d) RZ đơn cực.',
      hint: '$T_b = 1\\;\\mu\\mathrm{s}$; RZ chỉ phát xung trong nửa đầu $[0, 0.5\\;\\mu\\mathrm{s})$ rồi về $0$.',
      solutionHtml: '<p>Với $T_b=1\\;\\mu\\mathrm{s}$ và bit $1\\mapsto +A, 0\\mapsto -A$ (lưỡng cực) hoặc $0$ (đơn cực):<br>• a) Bipolar NRZ: $+A, -A, -A, +A, +A, +A, -A, -A$ giữ hết chu kỳ $1\\;\\mu\\mathrm{s}$.<br>• b) Unipolar NRZ: $+A, 0, 0, +A, +A, +A, 0, 0$.<br>• c) Bipolar RZ: nửa đầu chu kỳ mang $\\pm A$, nửa sau luôn bằng $0$.<br>• d) Unipolar RZ: bit $1$ mang $+A$ nửa đầu rồi về $0$; bit $0$ bằng $0$ cả chu kỳ.</p>'
    },
    {
      id: 'es-tb-3-4', chapter: 3, sectionId: '3.6', typeId: 3, source: 'Giáo trình IT4593',
      title: 'BT 3.4: Không gian Hamming $\\mathbb{H}_3$ & Đếm cặp cách nhau 1 bit',
      prompt: 'Cho $\\mathbb{H}_3$: a) Liệt kê toàn bộ phần tử; b) Tính $d_H$ giữa $(000)$–$(111)$, $(101)$–$(100)$, $(001)$–$(011)$; c) Tìm số cặp vector có $d_H=1$.',
      hint: 'Trong $\\mathbb{H}_k$ có $2^k$ phần tử và $k 2^{k-1}$ cặp không thứ tự cách nhau $1$ bit.',
      solutionHtml: '<p>a) $8$ vector: $000, 001, 010, 011, 100, 101, 110, 111$.<br>b) $d_H(000,111)=3$; $d_H(101,100)=1$; $d_H(001,011)=1$.<br>c) Số cặp không thứ tự có $d_H=1$ là $k2^{k-1} = 3\\cdot 2^2 = 12$ cặp (tương ứng $12$ cạnh của hình lập phương 3D).</p>'
    },
    {
      id: 'es-tb-3-5', chapter: 3, sectionId: '3.6', typeId: 3, source: 'Giáo trình IT4593',
      title: 'BT 3.5: Hệ $m=8$ tín hiệu và không gian Hamming $\\mathbb{H}_3$',
      prompt: 'Chùm gồm $m=8$ tín hiệu. a) Xác định $k$; b) Liệt kê $\\mathbb{H}_k$; c) Đề xuất sơ đồ gán nhãn hợp lý.',
      hint: '$k = \\log_2 8 = 3$; ưu tiên mã Gray nếu là $8$-PAM hoặc $8$-PSK.',
      solutionHtml: '<p>a) $k=\\log_2 8 = 3$ bit/ký hiệu.<br>b) $\\mathbb{H}_3 = \\{000,001,010,011,100,101,110,111\\}$.<br>c) Gán theo thứ tự mã Gray $000, 001, 011, 010, 110, 111, 101, 100$ để hai ký hiệu lân cận chỉ sai khác đúng $1$ bit.</p>'
    },
    {
      id: 'es-tb-3-6', chapter: 3, sectionId: '3.3', typeId: 1, source: 'Giáo trình IT4593',
      title: 'BT 3.6: Tính tốc độ bit sau lấy mẫu $f_s=8\\;\\mathrm{kHz}$ và lượng tử $3\\;\\mathrm{bit}$',
      prompt: 'a) Mô tả vai trò lấy mẫu và lượng tử hóa. b) Nếu $f_s=8\\;\\mathrm{kHz}$, mỗi mẫu $3\\;\\mathrm{bit}$, tính tốc độ bit $R_b$.',
      hint: '$R_b = n \\cdot f_s$.',
      solutionHtml: '<p>a) Lấy mẫu rời rạc hóa thời gian; lượng tử hóa rời rạc hóa biên độ.<br>b) $R_b = 3 \\times 8\\;\\mathrm{kHz} = 24\\;\\mathrm{kbps}$.</p>'
    },
    {
      id: 'es-tb-3-7', chapter: 3, sectionId: '3.6', typeId: 3, source: 'Giáo trình IT4593',
      title: 'BT 3.7: Khoảng cách Hamming và tỷ lệ lỗi bit giữa hai chuỗi 8-bit',
      prompt: 'Truyền $\\mathbf{u}_T=(10101010)$, thu $\\hat{\\mathbf{u}}_T=(10100010)$. a) Tính $d_H$; b) Đánh giá số lỗi và mức sai lệch.',
      hint: 'So sánh từng vị trí bit từ trái sang phải.',
      solutionHtml: '<p>a) Hai chuỗi chỉ khác nhau tại vị trí thứ 5 (tính từ 1) $\\implies d_H = 1$.<br>b) Có $1$ bit lỗi trên $8$ bit truyền, tỷ lệ lỗi bit $\\mathrm{BER} = 1/8 = 12.5\\%$.</p>'
    },

    // --- CHƯƠNG 4 ---
    {
      id: 'es-tb-4-1', chapter: 4, sectionId: '4.3', typeId: 4, source: 'Giáo trình IT4593',
      title: 'BT 4.1: Cơ sở trực chuẩn cho $\\mathcal{M}=\\{0,\\ +P_T(t)\\}$',
      prompt: 'Cho $\\mathcal{M}=\\{s_1(t)=0,\\ s_2(t)=+P_T(t)\\}$, xây dựng cơ sở trực chuẩn $\\mathcal{B}$.',
      hint: 'Bỏ qua $s_1(t)=0$, chuẩn hóa $s_2(t)$.',
      solutionHtml: '<p>$E(s_2)=\\int_0^T 1^2 dt = T \\implies \\mathcal{B}=\\left\\{b_1(t)=\\frac{1}{\\sqrt{T}}P_T(t)\\right\\}$.</p>'
    },
    {
      id: 'es-tb-4-2', chapter: 4, sectionId: '4.3', typeId: 4, source: 'Giáo trình IT4593',
      title: 'BT 4.2: Cơ sở trực chuẩn cho $\\mathcal{M}=\\{\\pm P_T(t)\\cos(2\\pi f_0 t)\\}$',
      prompt: 'Cho $\\mathcal{M}=\\{s_1(t)=+P_T(t)\\cos(2\\pi f_0 t),\\ s_2(t)=-P_T(t)\\cos(2\\pi f_0 t)\\}$, xây dựng cơ sở trực chuẩn $\\mathcal{B}$.',
      hint: 'Lưu ý trường hợp tổng quát khi $2f_0 T$ chưa chắc nguyên.',
      solutionHtml: '<p>Tổng quát: $b_1(t) = \\frac{P_T(t)\\cos(2\\pi f_0 t)}{\\sqrt{\\int_0^T \\cos^2(2\\pi f_0 t)dt}}$. Khi $2f_0 T\\in\\mathbb{Z}^+$ (hoặc $f_0\\gg 1/T$) thì tích phân bằng $T/2 \\implies b_1(t)=\\sqrt{\\frac{2}{T}}P_T(t)\\cos(2\\pi f_0 t)$.</p>'
    },
    {
      id: 'es-tb-4-3', chapter: 4, sectionId: '4.5', typeId: 4, source: 'Giáo trình IT4593',
      title: 'BT 4.3: Định nghĩa không gian tín hiệu $\\mathcal{S}$ từ cơ sở trực chuẩn',
      prompt: 'Cho $\\mathcal{B}=\\{b_1(t)=\\sqrt{\\frac{2}{T}}P_T(t)\\cos(2\\pi f_0 t)\\}$, định nghĩa không gian tín hiệu $\\mathcal{S}$.',
      hint: 'Tập hợp mọi tổ hợp tuyến tính thực của $b_1(t)$.',
      solutionHtml: '<p>$$\\mathcal{S} = \\mathrm{span}(\\mathcal{B}) = \\left\\{a(t) = a_1\\sqrt{\\frac{2}{T}}P_T(t)\\cos(2\\pi f_0 t) \\;\\middle|\\; a_1\\in\\mathbb{R}\\right\\}$$</p>'
    },
    {
      id: 'es-tb-4-4', chapter: 4, sectionId: '4.5', typeId: 4, source: 'Giáo trình IT4593',
      title: 'BT 4.4 (Tổng hợp): 5 bước phân tích không gian tín hiệu cho 6 bộ điều chế kinh điển',
      prompt: 'Thực hiện đủ 5 bước (Cơ sở $\\mathcal{B}$, vector $\\mathbf{s}_i$, đồ thị Euclid, không gian $\\mathcal{S}$, $E_s$ và $E_b$) cho: 1) NRZ lưỡng/đơn cực; 2) RZ lưỡng/đơn cực; 3) 4-PAM; 4) 4-ASK; 5) 2-PSK, 4-PSK; 6) 2-FSK.',
      hint: '1–4 có $d=1$; 4-PSK và 2-FSK trực giao có $d=2$.',
      solutionHtml: '<p>• <strong>1 &amp; 3 (PAM/NRZ):</strong> $\\mathcal{B}=\\{\\frac{P_T}{\\sqrt{T}}\\}$, 4-PAM ($\\pm a, \\pm 3a$) có $E_s=5a^2 T, E_b=2.5a^2 T$.<br>• <strong>2 (RZ):</strong> $\\mathcal{B}=\\{\\sqrt{\\frac{2}{T}}P_{T/2}(t)\\}$; lưỡng cực $E_s=E_b=V^2 T/2$; đơn cực $E_s=E_b=V^2 T/4$.<br>• <strong>4 (4-ASK) &amp; 5a (2-PSK):</strong> $\\mathcal{B}=\\{\\sqrt{\\frac{2}{T}}P_T\\cos(2\\pi f_0 t)\\}$; 2-PSK có $E_s=E_b=A^2 T/2$.<br>• <strong>5b (4-PSK):</strong> $\\mathcal{B}=\\{\\sqrt{\\frac{2}{T}}P_T\\cos, \\sqrt{\\frac{2}{T}}P_T\\sin\\}$, $E_s=A^2 T/2, E_b=A^2 T/4$.<br>• <strong>6 (2-FSK trực giao):</strong> $\\mathcal{B}=\\{\\sqrt{\\frac{2}{T}}P_T\\cos(2\\pi f_1 t), \\sqrt{\\frac{2}{T}}P_T\\cos(2\\pi f_2 t)\\}$ với $|f_2-f_1|=\\frac{k}{2T}$, $\\mathbf{s}_1=(A\\sqrt{T/2},0),\\ \\mathbf{s}_2=(0,A\\sqrt{T/2})$.</p>'
    },
    {
      id: 'es-tb-4-5', chapter: 4, sectionId: '4.3', typeId: 4, source: 'Giáo trình IT4593',
      title: 'BT 4.5: Kiểm tra trực giao & Chuẩn hóa $\\{VP_T\\cos, VP_T\\sin\\}$',
      prompt: 'Cho $\\mathcal{M}=\\{s_1=VP_T(t)\\cos(2\\pi f_0 t),\\ s_2=VP_T(t)\\sin(2\\pi f_0 t)\\}$ ($2f_0 T\\in\\mathbb{Z}^+$). Kiểm tra trực giao, tìm $\\mathcal{B}$, vector và $E_s, E_b$.',
      hint: 'Tích $\\cos\\cdot\\sin = \\frac{1}{2}\\sin(4\\pi f_0 t)$ tích phân trên $[0, T]$ bằng $0$.',
      solutionHtml: '<p>a) $\\int_0^T s_1 s_2 dt = \\frac{V^2}{2}\\int_0^T \\sin(4\\pi f_0 t)dt = 0$ (với $2f_0 T\\in\\mathbb{Z}^+$) $\\implies$ trực giao.<br>b) $b_1(t)=\\sqrt{\\frac{2}{T}}P_T\\cos(2\\pi f_0 t),\\ b_2(t)=\\sqrt{\\frac{2}{T}}P_T\\sin(2\\pi f_0 t)$.<br>c) $\\mathbf{s}_1=(V\\sqrt{T/2},0),\\ \\mathbf{s}_2=(0,V\\sqrt{T/2})$.<br>d) $E_s = E_b = V^2 T / 2$.</p>'
    },
    {
      id: 'es-tb-4-6', chapter: 4, sectionId: '4.5', typeId: 4, source: 'Giáo trình IT4593',
      title: 'BT 4.6: Chuyển từ vector $(1,1), (-1,1)$ sang dạng sóng và khoảng cách Euclid',
      prompt: 'Cho $\\mathcal{B}=\\{b_1(t), b_2(t)\\}$, $\\mathbf{s}_1=(1,1),\\ \\mathbf{s}_2=(-1,1)$. a) Viết $s_1(t), s_2(t)$; b) Tính $d_E(\\mathbf{s}_1, \\mathbf{s}_2)$; c) Tác động nếu đổi vị trí $\\mathbf{s}_1, \\mathbf{s}_2$.',
      hint: '$s_i(t) = s_{i1}b_1(t) + s_{i2}b_2(t)$.',
      solutionHtml: '<p>a) $s_1(t)=b_1(t)+b_2(t)$, $s_2(t)=-b_1(t)+b_2(t)$.<br>b) $d_E = \\sqrt{(1-(-1))^2 + (1-1)^2} = 2$.<br>c) Đổi chỗ gán nhãn giữa hai vector không đổi khoảng cách $d_E$ hay SER/BER của hệ nhị phân, chỉ đảo quy ước bit $0 \\leftrightarrow 1$.</p>'
    },
    {
      id: 'es-tb-4-7', chapter: 4, sectionId: '4.5', typeId: 4, source: 'Giáo trình IT4593',
      title: 'BT 4.7: Phân tích chòm sao 8-QAM chữ nhật $\\{(\\pm 1, \\pm 1), (\\pm 3, \\pm 1)\\}$',
      prompt: 'Cho $\\overline{\\mathcal{M}} = \\{(\\pm 1, \\pm 1), (\\pm 3, \\pm 1)\\}$. a) Vẽ đồ thị 2D; b) Tính $E_s, E_b$; c) Nhận diện sơ đồ điều chế.',
      hint: '4 điểm có năng lượng $1^2+1^2=2$ và 4 điểm có năng lượng $3^2+1^2=10$.',
      diagram: { type: 'constellation', points: [{ x: 0.5, y: 0.5, lbl: '(1,1)' }, { x: -0.5, y: 0.5, lbl: '(-1,1)' }, { x: -0.5, y: -0.5, lbl: '(-1,-1)' }, { x: 0.5, y: -0.5, lbl: '(1,-1)' }, { x: 1.5, y: 0.5, lbl: '(3,1)' }, { x: -1.5, y: 0.5, lbl: '(-3,1)' }, { x: -1.5, y: -0.5, lbl: '(-3,-1)' }, { x: 1.5, y: -0.5, lbl: '(3,-1)' }] },
      solutionHtml: '<p>b) $E_s = \\frac{4\\cdot 2 + 4\\cdot 10}{8} = 6$. Vì $m=8 \\implies k=3 \\implies E_b = \\frac{6}{3} = 2$.<br>c) Đây là điều chế <strong>8-QAM chữ nhật</strong> (thay đổi cả pha và biên độ trên hai nhánh I/Q, đạt $d_{\\min}=2$ tốt hơn 8-PAM và tiết kiệm năng lượng hơn 8-PSK ở cùng $d_{\\min}$).</p>'
    },
    {
      id: 'es-tb-4-8', chapter: 4, sectionId: '4.5', typeId: 4, source: 'Giáo trình IT4593',
      title: 'BT 4.8: Phân tích chòm sao $s_i(t)=\\sqrt{\\frac{2}{T}}P_T(t)\\cos(2\\pi f_0 t + \\theta_i)$',
      prompt: 'Cho $\\theta_i \\in \\{0, \\pi/2, \\pi, 3\\pi/2\\}$. a) Tìm $\\mathcal{B}$; b) Biểu diễn vector; c) Tính $d_{\\min}$; d) Tên điều chế.',
      hint: 'Khai triển $\\cos(\\alpha + \\theta_i) = \\cos\\theta_i\\cos\\alpha - \\sin\\theta_i\\sin\\alpha$.',
      solutionHtml: '<p>a) $b_1(t)=\\sqrt{\\frac{2}{T}}P_T\\cos(2\\pi f_0 t)$, $b_2(t)=-\\sqrt{\\frac{2}{T}}P_T\\sin(2\\pi f_0 t)$.<br>b) $\\mathbf{s}_1=(1,0),\\ \\mathbf{s}_2=(0,1),\\ \\mathbf{s}_3=(-1,0),\\ \\mathbf{s}_4=(0,-1)$.<br>c) $d_{\\min} = \\sqrt{1^2+1^2} = \\sqrt{2}$.<br>d) Điều chế <strong>4-PSK (QPSK)</strong>.</p>'
    },
    {
      id: 'es-tb-4-9', chapter: 4, sectionId: '4.5', typeId: 4, source: 'Giáo trình IT4593',
      title: 'BT 4.9: Năng lượng và ý nghĩa khoảng cách Euclid',
      prompt: 'Cho $E_{s_1}=E_{s_2}=2$ và $d_E=2$. a) Tính $E_s, E_b$; b) Vai trò của khoảng cách Euclid đối với xác suất lỗi.',
      hint: 'Từ $d_E^2 = E_{s_1}+E_{s_2}-2\\langle s_1, s_2\\rangle = 4 \\implies \\langle s_1, s_2\\rangle = 0$ (trực giao).',
      solutionHtml: '<p>a) $E_s = E_b = 2$.<br>b) Trong kênh AWGN, $\\mathrm{BER} \\propto \\mathrm{erfc}\\!\\left(\\frac{d_{\\min}}{2\\sqrt{N_0}}\\right)$ nên $d_{\\min}$ càng lớn thì khả năng chống nhiễu càng tốt và xác suất lỗi giảm theo hàm mũ.</p>'
    },

    // --- CHƯƠNG 5 ---
    {
      id: 'es-tb-5-1', chapter: 5, sectionId: '5.5', typeId: 6, source: 'Giáo trình IT4593',
      title: 'BT 5.1: So sánh và điều kiện tương đương giữa MAP và ML',
      prompt: 'Trình bày sự khác nhau và mối liên hệ giữa tiêu chuẩn MAP và ML. Khi nào chúng cho kết quả giống nhau?',
      hint: 'MAP nhân thêm xác suất tiên nghiệm $\\Pr(s_T=s_i)$.',
      solutionHtml: '<p>MAP cực đại hóa $\\Pr(s_i)\\,p(\\mathbf{r}|s_i)$ nên tối thiểu hóa xác suất lỗi thực tế ngay cả khi phân bố nguồn lệch; ML cực đại hóa $p(\\mathbf{r}|s_i)$ không cần biết phân bố tiên nghiệm. Chúng trùng nhau khi các ký hiệu đồng xác suất $\\Pr(s_i)=1/m$.</p>'
    },
    {
      id: 'es-tb-5-2', chapter: 5, sectionId: '5.6', typeId: 6, source: 'Giáo trình IT4593',
      title: 'BT 5.2: Chứng minh ML trong AWGN $\\iff$ Khoảng cách Euclid ngắn nhất',
      prompt: 'Chứng minh với nhiễu Gaussian $\\mathbf{n}\\sim\\mathcal{N}(\\mathbf{0}, \\frac{N_0}{2}\\mathbf{I}_d)$, tiêu chuẩn ML tương đương tối thiểu hóa khoảng cách Euclid.',
      hint: 'Lấy logarit tự nhiên hàm mật độ nhiều chiều.',
      solutionHtml: '<p>$\\arg\\max_i \\frac{1}{(\\pi N_0)^{d/2}}\\exp(-\\|\\mathbf{r}-\\mathbf{s}_i\\|^2/N_0) = \\arg\\min_i \\|\\mathbf{r}-\\mathbf{s}_i\\|^2 = \\arg\\min_i \\|\\mathbf{r}-\\mathbf{s}_i\\|$.</p>'
    },
    {
      id: 'es-tb-5-3', chapter: 5, sectionId: '5.2', typeId: 6, source: 'Giáo trình IT4593',
      title: 'BT 5.3: Kỳ vọng, moment bậc hai và phương sai tổng 2 biến Gauss độc lập',
      prompt: 'Cho $X_1\\sim\\mathcal{N}(0,9)$ và $X_2\\sim\\mathcal{N}(4,81)$ độc lập, $X=X_1+X_2$. Tính: a) $\\mathbb{E}\\{X\\}$; b) $\\mathbb{E}\\{X^2\\}$; c) $\\sigma_X^2$.',
      hint: 'Với biến độc lập, phương sai của tổng bằng tổng các phương sai.',
      solutionHtml: '<p>a) $\\mathbb{E}\\{X\\} = 0 + 4 = 4$.<br>c) $\\sigma_X^2 = 9 + 81 = 90$.<br>b) $\\mathbb{E}\\{X^2\\} = \\sigma_X^2 + (\\mathbb{E}\\{X\\})^2 = 90 + 16 = 106$.</p>'
    },
    {
      id: 'es-tb-5-4', chapter: 5, sectionId: '5.2', typeId: 6, source: 'Giáo trình IT4593',
      title: 'BT 5.4: Tính moment bậc 4 của phân phối chuẩn tắc $\\mathcal{N}(0,1)$',
      prompt: 'Cho $X\\sim\\mathcal{N}(0,1)$, tính $\\mathbb{E}\\{X^4\\}$.',
      hint: 'Tích phân từng phần $\\int_{-\\infty}^{\\infty} x^3 \\cdot x e^{-x^2/2} dx$.',
      solutionHtml: '<p>$$\\mathbb{E}\\{X^4\\} = \\frac{1}{\\sqrt{2\\pi}}\\int_{-\\infty}^{\\infty} x^4 e^{-x^2/2}\\,dx = 3\\cdot \\mathbb{E}\\{X^2\\} = 3$$</p>'
    },
    {
      id: 'es-tb-5-5', chapter: 5, sectionId: '5.6', typeId: 6, source: 'Giáo trình IT4593',
      title: 'BT 5.5: Quyết định ML cho $\\mathbf{r}=(0.2, 0.7)$',
      prompt: 'Cho $\\overline{\\mathcal{M}}=\\{(-1,0),(1,0),(0,1),(0,-1)\\}$ và $\\mathbf{r}=(0.2, 0.7)$. Tìm điểm quyết định ML.',
      hint: 'So sánh bình phương khoảng cách Euclid từ $\\mathbf{r}$ tới 4 điểm.',
      solutionHtml: '<p>$d^2((0,1)) = 0.2^2 + 0.3^2 = 0.13$ (nhỏ nhất, so với $0.8^2+0.7^2=1.13$ tới $(1,0)$). Chọn <strong>$(0, 1)$</strong>.</p>'
    },
    {
      id: 'es-tb-5-6', chapter: 5, sectionId: '5.7', typeId: 6, source: 'Giáo trình IT4593',
      title: 'BT 5.6: Vẽ vùng Voronoi cho QPSK $\\{(\\pm 1, \\pm 1)\\}$',
      prompt: 'Vẽ vùng Voronoi trong $\\mathbb{R}^2$ cho $\\overline{\\mathcal{M}}=\\{(-1,-1),(-1,1),(1,-1),(1,1)\\}$.',
      hint: 'Đường trung trực giữa các cặp kề là trục tung $x=0$ và trục hoành $y=0$.',
      solutionHtml: '<p>4 vùng Voronoi là đúng 4 góc phần tư của mặt phẳng: $(1,1)\\leftrightarrow\\{x>0, y>0\\}$, $(-1,1)\\leftrightarrow\\{x<0, y>0\\}$, $(-1,-1)\\leftrightarrow\\{x<0, y<0\\}$, $(1,-1)\\leftrightarrow\\{x>0, y<0\\}$.</p>'
    },
    {
      id: 'es-tb-5-7', chapter: 5, sectionId: '5.6', typeId: 8, source: 'Giáo trình IT4593',
      title: 'BT 5.7: Mô phỏng ML cho BPSK trên kênh AWGN',
      prompt: 'Mô tả thuật toán MATLAB/Python mô phỏng quyết định ML cho BPSK và so sánh đường cong BER với lý thuyết.',
      hint: 'Sinh bit $\\to$ ánh xạ $\\pm 1$ $\\to$ cộng nhiễu $\\sigma = \\sqrt{N_0/2}$ $\\to$ so ngưỡng $0$.',
      solutionHtml: '<p>Với mỗi mức $\\gamma=E_b/N_0$: sinh $N$ bit $b\\in\\{0,1\\}$, ánh xạ $s=2b-1$, cộng $n\\sim\\mathcal{N}(0, 1/(2\\gamma))$, giải mã $\\hat{b}=(r>0)$, đếm $\\mathrm{BER}_{\\mathrm{sim}}$ và đối chiếu với $\\frac{1}{2}\\mathrm{erfc}(\\sqrt{\\gamma})$.</p>'
    },
    {
      id: 'es-tb-5-8', chapter: 5, sectionId: '5.7', typeId: 6, source: 'Giáo trình IT4593',
      title: 'BT 5.8: Ảnh hưởng của nhiễu tới hình dạng vùng Voronoi',
      prompt: 'Giải thích ý nghĩa đường biên Voronoi. Khi công suất nhiễu tăng thì hình dạng vùng Voronoi có thay đổi không?',
      hint: 'Phân biệt quy tắc phân hoạch không gian (tất định theo chòm sao) và xác suất điểm thu vượt biên.',
      solutionHtml: '<p>Hình dạng vùng Voronoi ML <strong>không đổi</strong> khi nhiễu tăng vì nó chỉ phụ thuộc vào hình học tập tín hiệu mẫu $\\overline{\\mathcal{M}}$. Nhiễu tăng chỉ làm đám mây điểm thu phân tán rộng hơn, khiến xác suất vượt sang vùng Voronoi khác tăng lên.</p>'
    },
    {
      id: 'es-tb-5-9', chapter: 5, sectionId: '5.6', typeId: 6, source: 'Giáo trình IT4593',
      title: 'BT 5.9: Tiêu chuẩn ML trên kênh Rayleigh fading $r = hs + n$',
      prompt: 'Với kênh Rayleigh fading $r = hs + n$, tiêu chuẩn ML có còn là $d_E(r, s)$ nhỏ nhất không? Đề xuất điều chỉnh.',
      hint: 'Phân bố có điều kiện là $\\mathcal{N}(hs_i, N_0/2)$.',
      solutionHtml: '<p>Không giữ $d_E(r, s)$ gốc mà phải nhân bù hệ số kênh $h$ tại phía thu: $\\hat{s}_{\\mathrm{ML}} = \\arg\\min_i \\|r - h s_i\\|^2$ (khi biết $h$ hoàn hảo — CSI). Nếu dùng chuẩn hóa kênh (equalizer), $\\tilde{r}=r/h = s + n/h$.</p>'
    },

    // --- CHƯƠNG 6 ---
    {
      id: 'es-tb-6-1', chapter: 6, sectionId: '6.2', typeId: 5, source: 'Giáo trình IT4593',
      title: 'BT 6.1: Đáp ứng xung và đầu ra Bộ lọc phối hợp của $P_T(t)$',
      prompt: 'Cho $s(t)=1$ trên $[0,T]$ ($0$ khác). a) Định nghĩa và vẽ $h(t)$ của MF; b) Tìm và vẽ đầu ra $y(t)=s(t)*h(t)$.',
      hint: '$h(t)=s(T-t)$, tích chập 2 xung chữ nhật là tam giác cân.',
      solutionHtml: '<p>a) $h(t)=s(T-t)=P_T(t)$.<br>b) $y(t) = \\begin{cases} t, & 0\\le t\\le T \\\\ 2T-t, & T<t\\le 2T \\\\ 0, & \\text{khác} \\end{cases}$, đạt đỉnh $T$ tại $t=T$.</p>'
    },
    {
      id: 'es-tb-6-2', chapter: 6, sectionId: '6.3', typeId: 5, source: 'Giáo trình IT4593',
      title: 'BT 6.2: Chuỗi thu–phát $\\pm P_T(t)$ qua Bộ lọc phối hợp ($u_T=101010\\dots$)',
      prompt: 'Cho $\\mathcal{M}=\\{\\pm P_T(t)\\}$ và $u_T=101010\\dots$ Thực hiện 4 ý (a–d) tương tự Bài 15 Ôn tập tự luận.',
      hint: 'Xem chi tiết lời giải tại Bài 15 (Ôn tập tự luận).',
      solutionHtml: '<p>Tương tự hoàn toàn <strong>Bài 15 (Ôn tập tự luận)</strong>: $h(t)=\\frac{1}{\\sqrt{T}}P_T(t)$, đầu ra $y(t)$ là đường gấp khúc tam giác qua $\\pm\\sqrt{T}$ tại $t=(n+1)T$, khôi phục chính xác chuỗi $101010\\dots$</p>'
    },
    {
      id: 'es-tb-6-3', chapter: 6, sectionId: '6.1', typeId: 5, source: 'Giáo trình IT4593',
      title: 'BT 6.3: Bộ thu cho $\\pm A\\cos(2\\pi f_c t)$ trên AWGN',
      prompt: 'Cho $\\mathcal{M}=\\{\\pm A\\cos(2\\pi f_c t)\\}$ ($0\\le t<T$). a) Xây dựng $\\mathcal{B}$; b) Tính tọa độ chiếu $\\rho_1$ khi phát $s_1$ cộng AWGN; c) Quy tắc ML.',
      hint: '$\\rho_1 = s_{11} + n_1$ với $n_1 \\sim \\mathcal{N}(0, N_0/2)$.',
      solutionHtml: '<p>a) $b_1(t)=\\sqrt{\\frac{2}{T}}P_T(t)\\cos(2\\pi f_c t)$. b) $\\rho_1 = A\\sqrt{\\frac{T}{2}} + n_1$ với $n_1\\sim\\mathcal{N}(0, N_0/2)$. c) Nếu $\\rho_1 > 0$ chọn $s_1$, nếu $\\rho_1 < 0$ chọn $s_2$.</p>'
    },
    {
      id: 'es-tb-6-4', chapter: 6, sectionId: '6.2', typeId: 5, source: 'Giáo trình IT4593',
      title: 'BT 6.4: Sơ đồ bộ thu Bộ lọc phối hợp cho QPSK ($m=4, k=2$)',
      prompt: 'Viết biểu thức 4 tín hiệu QPSK và xây dựng sơ đồ bộ thu dùng bộ lọc phối hợp.',
      hint: 'QPSK có $d=2$ nên chỉ cần đúng 2 bộ lọc phối hợp $h_1(t)=b_1(T-t)$ và $h_2(t)=b_2(T-t)$.',
      solutionHtml: '<p>$s_i(t) = \\sqrt{\\frac{2E_s}{T}}\\cos(2\\pi f_c t + (2i-1)\\frac{\\pi}{4})$. Bộ thu gồm 2 nhánh song song (2 bộ lọc phối hợp $b_1(T-t), b_2(T-t)$) lấy mẫu tại $t=(n+1)T$ ra $(r_1, r_2)$, sau đó so dấu của $r_1$ và $r_2$ để giải mã 2 bit.</p>'
    },
    {
      id: 'es-tb-6-5', chapter: 6, sectionId: '6.3', typeId: 5, source: 'Giáo trình IT4593',
      title: 'BT 6.5: Tần suất lấy mẫu đầu ra MF & Đồng bộ ký hiệu ($R_b=1\\;\\mathrm{Mbps}, k=3$)',
      prompt: 'Cho $R_b = 1\\;\\mathrm{Mbps}$, $k=3\\;\\mathrm{bit/ký\\ hiệu}$. a) Tính $R_s, T$; b) Tần suất lấy mẫu đầu ra MF; c) Vai trò đồng bộ ký hiệu.',
      hint: '$R_s = R_b / k$, mỗi ký hiệu chỉ lấy 1 mẫu tại $t=(n+1)T$.',
      solutionHtml: '<p>a) $R_s = 1/3\\;\\mathrm{Mbaud} \\approx 333.33\\;\\mathrm{kbaud}$, $T = 3\\;\\mu\\mathrm{s}$.<br>b) Tần suất lấy mẫu đầu ra bằng $R_s = 1/3\\;\\mathrm{MHz}$.<br>c) Đồng bộ sai thời điểm lấy mẫu làm biên độ đỉnh giảm và sinh thêm ISI gây tăng BER.</p>'
    },
    {
      id: 'es-tb-6-6', chapter: 6, sectionId: '6.4', typeId: 6, source: 'Giáo trình IT4593',
      title: 'BT 6.6: Quyết định ML trên Bộ thu tương quan có năng lượng không bằng nhau',
      prompt: 'Một bộ thu tương quan $m=3$ tín hiệu có $E_{s_1}=1, E_{s_2}=2, E_{s_3}=1.5$. Giá trị tương quan đo được là $0.9, 1.5, 1.0$. Chọn tín hiệu nào?',
      hint: 'Dùng đại lượng ML cho bộ thu tương quan: $\\Lambda_i = R_{\\rho, s_i} - \\frac{1}{2}E_{s_i}$.',
      solutionHtml: '<p>$\\Lambda_1 = 0.9 - 0.5 = 0.40$; $\\Lambda_2 = 1.5 - 1.0 = 0.50$; $\\Lambda_3 = 1.0 - 0.75 = 0.25$. Do $\\Lambda_2$ lớn nhất, bộ thu chọn <strong>$s_2$</strong>.</p>'
    },
    {
      id: 'es-tb-6-7', chapter: 6, sectionId: '6.2', typeId: 5, source: 'Giáo trình IT4593',
      title: 'BT 6.7: SNR đầu ra bộ lọc phối hợp cho $s(t)=\\sqrt{\\frac{2E_b}{T}}\\cos(2\\pi f_c t)$',
      prompt: 'Cho $s(t)=\\sqrt{\\frac{2E_b}{T}}\\cos(2\\pi f_c t)$ trên $[0, T]$, nhiễu $N_0/2$. a) Thiết kế MF; b) Tính SNR đầu ra; c) So với tích phân thường.',
      hint: '$E_s = E_b \\implies \\mathrm{SNR}_{\\max} = \\frac{2E_b}{N_0}$.',
      solutionHtml: '<p>a) $h(t) = s(T-t) = \\sqrt{\\frac{2E_b}{T}}\\cos(2\\pi f_c(T-t))$.<br>b) $\\mathrm{SNR}_{\\max} = \\frac{2E_b}{N_0}$.<br>c) Với xung phẳng chữ nhật thì mạch tích phân thường đạt cùng SNR, nhưng với xung dạng cos/tam giác/RC thì tích phân thường không nhân trọng số dạng sóng nên SNR thấp hơn MF.</p>'
    },
    {
      id: 'es-tb-6-8', chapter: 6, sectionId: '6.2', typeId: 5, source: 'Giáo trình IT4593',
      title: 'BT 6.8: Chứng minh tính tối ưu SNR của Bộ lọc phối hợp $h(t)=s(T-t)$',
      prompt: 'Chứng minh với kênh $r(t)=s(t)+n(t)$, lựa chọn $h(t)=s(T-t)$ làm $\\mathrm{SNR}(T)$ đạt cực đại.',
      hint: 'Dùng bất đẳng thức Cauchy–Schwarz trong miền tần số.',
      solutionHtml: '<p>Tín hiệu ra tại $T$: $y_s(T)=\\int_{-\\infty}^\\infty S(f)H(f)e^{j2\\pi fT}df$. Công suất nhiễu ra: $\\sigma_n^2 = \\frac{N_0}{2}\\int_{-\\infty}^\\infty |H(f)|^2 df$. Theo Cauchy–Schwarz: $$\\mathrm{SNR}(T) = \\frac{|\\int S(f)H(f)e^{j2\\pi fT}df|^2}{\\frac{N_0}{2}\\int |H(f)|^2 df} \\le \\frac{2}{N_0}\\int_{-\\infty}^{\\infty}|S(f)|^2 df = \\frac{2E_s}{N_0}$$ Dấu bằng đạt khi $H(f) = c\\,S^*(f)e^{-j2\\pi fT} \\iff h(t) = c\\,s^*(T-t)$.</p>'
    },

    // --- CHƯƠNG 7 ---
    {
      id: 'es-tb-7-1', chapter: 7, sectionId: '7.3', typeId: 6, source: 'Giáo trình IT4593',
      title: 'BT 7.1: Vì sao chỉ xét $\\mathrm{erfc}(x)$ trên $x\\ge 0$ trong tính xác suất lỗi?',
      prompt: 'Tại sao khi tính xác suất lỗi trong kênh AWGN ta không quan tâm giá trị $\\mathrm{erfc}(x)$ với $x < 0$?',
      hint: 'Liên hệ dấu của $x$ với khoảng cách từ điểm phát tới biên Voronoi và xác suất lỗi tối đa $1/2$.',
      solutionHtml: '<p>Mọi điểm phát $\\mathbf{s}_i$ luôn nằm bên trong miền Voronoi $\\mathcal{V}(\\mathbf{s}_i)$ của chính nó, nên khoảng cách tới biên quyết định luôn không âm ($a \\ge 0$). Với hệ đối xứng không lỗi khi không nhiễu, xác suất vượt biên $\\Pr(n > a) = \\frac{1}{2}\\mathrm{erfc}(a/\\sqrt{N_0})$ luôn ứng với đối số $x = a/\\sqrt{N_0} \\ge 0$ (nếu $x<0$ nghĩa là $a$ nằm bên phía sai của biên, xác suất lỗi $> 0.5$).</p>'
    },
    {
      id: 'es-tb-7-2', chapter: 7, sectionId: '7.2', typeId: 6, source: 'Giáo trình IT4593',
      title: 'BT 7.2: Định nghĩa vùng Voronoi và công thức SER cho 4-PAM ($\\pm A, \\pm 3A$)',
      prompt: 'Cho $\\overline{\\mathcal{M}}=\\{-3A, -A, +A, +3A\\}$ trên AWGN $n\\sim\\mathcal{N}(0, N_0/2)$. Định nghĩa các vùng Voronoi và xây dựng công thức SER.',
      hint: 'Biên tại $-2A, 0, +2A$; tính tổng xác suất rơi ra ngoài từng vùng rồi chia $4$.',
      solutionHtml: '<p>Vùng Voronoi: $V(-3A)=(-\\infty, -2A),\\ V(-A)=(-2A, 0),\\ V(+A)=(0, 2A),\\ V(+3A)=(2A, +\\infty)$.<br>Hai điểm biên chỉ sai về 1 phía: $\\Pr(e|\\pm 3A) = \\frac{1}{2}\\mathrm{erfc}(A/\\sqrt{N_0})$; hai điểm giữa sai cả 2 phía: $\\Pr(e|\\pm A) = \\mathrm{erfc}(A/\\sqrt{N_0})$. Trung bình 4 điểm: $$\\mathrm{SER} = \\frac{1}{4}\\left(\\frac{1}{2}+1+1+\\frac{1}{2}\\right)\\mathrm{erfc}\\!\\left(\\frac{A}{\\sqrt{N_0}}\\right) = \\frac{3}{4}\\mathrm{erfc}\\!\\left(\\frac{A}{\\sqrt{N_0}}\\right)$$</p>'
    },
    {
      id: 'es-tb-7-3', chapter: 7, sectionId: '7.2', typeId: 6, source: 'Giáo trình IT4593',
      title: 'BT 7.3: Tín hiệu trực giao FSK — Cơ sở, vector và Xác suất lỗi',
      prompt: 'Cho $\\mathcal{M}=\\{s_1=\\sqrt{\\frac{2E_b}{T}}\\cos(2\\pi f_0 t),\\ s_2=\\sqrt{\\frac{2E_b}{T}}\\cos(2\\pi f_1 t)\\}$ với $|f_1-f_0|=\\frac{1}{T}$. 1) Tính năng lượng; 2) Tìm $\\mathcal{B}$ và $\\mathcal{S}$; 3) Rời rạc hóa; 4) Tính xác suất lỗi trong $n\\sim\\mathcal{N}(0,N_0/2)$.',
      hint: 'Hai tín hiệu trực giao tạo chòm sao 2D tại $(\\sqrt{E_b}, 0)$ và $(0, \\sqrt{E_b})$ với $d_{\\min}=\\sqrt{2E_b}$.',
      solutionHtml: '<p>1) $E_1 = E_2 = E_b$.<br>2) $\\mathcal{B} = \\{\\sqrt{\\frac{2}{T}}\\cos(2\\pi f_0 t),\\ \\sqrt{\\frac{2}{T}}\\cos(2\\pi f_1 t)\\}$ (2D).<br>3) $\\mathbf{s}_1=(\\sqrt{E_b}, 0),\\ \\mathbf{s}_2=(0, \\sqrt{E_b})$.<br>4) Khoảng cách $d = \\sqrt{2E_b}$, biên là đường $r_1=r_2 \\implies P_e = \\Pr(n_2 - n_1 > \\sqrt{E_b}) = \\frac{1}{2}\\mathrm{erfc}\\!\\left(\\sqrt{\\frac{E_b}{2N_0}}\\right)$.</p>'
    },
    {
      id: 'es-tb-7-4', chapter: 7, sectionId: '7.3', typeId: 6, source: 'Giáo trình IT4593',
      title: 'BT 7.4: Chứng minh $\\Pr(n > x)$ qua $\\mathrm{erfc}$ cho $n\\sim\\mathcal{N}(0, \\sigma^2)$',
      prompt: 'Chứng minh với $n\\sim\\mathcal{N}(0,\\sigma^2)$, xác suất $\\Pr(n>x) = \\frac{1}{2}\\mathrm{erfc}\\left(\\frac{x}{\\sqrt{2}\\sigma}\\right)$ và giải thích ý nghĩa vật lý.',
      hint: 'Đặt biến đổi $t = \\frac{u}{\\sqrt{2}\\sigma}$ trong tích phân hàm mật độ Gauss.',
      solutionHtml: '<p>$$\\Pr(n>x) = \\int_x^{\\infty} \\frac{1}{\\sqrt{2\\pi}\\sigma}e^{-u^2/(2\\sigma^2)}\\,du \\stackrel{t=u/(\\sqrt{2}\\sigma)}{=} \\frac{1}{\\sqrt{\\pi}}\\int_{x/(\\sqrt{2}\\sigma)}^{\\infty} e^{-t^2}\\,dt = \\frac{1}{2}\\mathrm{erfc}\\!\\left(\\frac{x}{\\sqrt{2}\\sigma}\\right)$$ Về vật lý, đó là xác suất biên độ nhiễu vượt quá khoảng an toàn (nửa khoảng cách $d/2$) làm ký hiệu thu lọt sang miền quyết định sai.</p>'
    },
    {
      id: 'es-tb-7-5', chapter: 7, sectionId: '7.4', typeId: 6, source: 'Giáo trình IT4593',
      title: 'BT 7.5: Tìm $E_b/N_0$ [dB] cần thiết để BPSK đạt $\\mathrm{BER}=10^{-5}$ vs $10^{-3}$',
      prompt: 'Cho $\\mathrm{BER}=\\frac{1}{2}\\mathrm{erfc}(\\sqrt{E_b/N_0})$. Tính $E_b/N_0$ (dB) để đạt $\\mathrm{BER}=10^{-5}$ và so sánh với $\\mathrm{BER}=10^{-3}$.',
      hint: 'Tra ngược $\\mathrm{erfc}(u) = 2\\cdot 10^{-5} \\implies u \\approx 3.016$; $\\mathrm{erfc}(u)=2\\cdot 10^{-3} \\implies u\\approx 2.185$.',
      solutionHtml: '<p>• Với $\\mathrm{BER}=10^{-5}$: $\\mathrm{erfc}(\\sqrt{E_b/N_0}) = 2\\times 10^{-5} \\implies \\sqrt{E_b/N_0} \\approx 3.016 \\implies E_b/N_0 \\approx 9.095 \\approx 9.59\\;\\mathrm{dB}$.<br>• Với $\\mathrm{BER}=10^{-3}$: $\\sqrt{E_b/N_0} \\approx 2.185 \\implies E_b/N_0 \\approx 4.775 \\approx 6.79\\;\\mathrm{dB}$.<br>Nhận xét: Chỉ cần tăng thêm khoảng $2.8\\;\\mathrm{dB}$ đã giảm được 100 lần xác suất lỗi nhờ hàm $\\mathrm{erfc}$ suy giảm cực nhanh.</p>'
    },
    {
      id: 'es-tb-7-6', chapter: 7, sectionId: '7.4', typeId: 8, source: 'Giáo trình IT4593',
      title: 'BT 7.6: Đường cong BER lý thuyết vs Monte-Carlo của BPSK ($0\\dots 12\\;\\mathrm{dB}$)',
      prompt: 'Mô tả cách vẽ đường cong BER lý thuyết và mô phỏng Monte-Carlo cho BPSK với $E_b/N_0 \\in [0, 12]\\;\\mathrm{dB}$ trên thang logarit.',
      hint: 'Dùng `semilogy` trong MATLAB và cần đủ lớn số bit (tối thiểu $10^6$ bit ở $10\\;\\mathrm{dB}$) để đếm lỗi mượt.',
      solutionHtml: '<p>Dùng thang `semilogy` vì BER thay đổi từ $10^{-1}$ xuống $10^{-8}$. Tại $E_b/N_0$ cao (trên $9\\;\\mathrm{dB}$), để đường mô phỏng khớp khít lý thuyết cần phát ít nhất $100/\\mathrm{BER}$ bit (ví dụ $\\ge 10^6\\text{–}10^7$ bit).</p>'
    },
    {
      id: 'es-tb-7-7', chapter: 7, sectionId: '7.2', typeId: 6, source: 'Giáo trình IT4593',
      title: 'BT 7.7: 4-PAM ($\\pm A, \\pm 3A$) — Tính $d_{\\min}$, SER và BER Gray theo $E_b/N_0$',
      prompt: 'Với 4-PAM $\\{\\pm A, \\pm 3A\\}$ trên kênh AWGN: 1) Tìm $d_{\\min}$; 2) Viết công thức SER theo $E_b/N_0$; 3) Tính BER xấp xỉ khi dùng mã Gray.',
      hint: '$E_s = 5A^2, k=2 \\implies E_b = 2.5A^2 \\implies A = \\sqrt{0.4 E_b}$.',
      solutionHtml: '<p>1) $d_{\\min} = 2A$.<br>2) Từ $E_b = \\frac{5}{2}A^2 \\implies \\frac{A}{\\sqrt{N_0}} = \\sqrt{\\frac{2E_b}{5N_0}}$, suy ra: $$\\mathrm{SER} = \\frac{3}{4}\\mathrm{erfc}\\!\\left(\\sqrt{\\frac{2E_b}{5N_0}}\\right)$$<br>3) Với gán nhãn Gray ($k=2$): $\\mathrm{BER} \\approx \\frac{\\mathrm{SER}}{2} = \\frac{3}{8}\\mathrm{erfc}\\!\\left(\\sqrt{\\frac{2E_b}{5N_0}}\\right)$.</p>'
    },

    // --- CHƯƠNG 8 ---
    {
      id: 'es-tb-8-1', chapter: 8, sectionId: '8.2', typeId: 7, source: 'Giáo trình IT4593',
      title: 'BT 8.1: Chứng minh công thức xác suất nhầm cặp $\\frac{1}{2}\\mathrm{erfc}\\!\\left(\\sqrt{\\frac{d}{4N_0}}\\right)$',
      prompt: 'Chứng minh với hai điểm $\\mathbf{s}_i, \\mathbf{s}_j$ có khoảng cách bình phương $d = \\|\\mathbf{s}_j - \\mathbf{s}_i\\|^2$ trong AWGN ($N_0/2$), xác suất nhầm cặp là $\\frac{1}{2}\\mathrm{erfc}\\left(\\sqrt{\\frac{d}{4N_0}}\\right)$.',
      hint: 'Chiếu vector thu $\\mathbf{r}$ lên trục nối từ $\\mathbf{s}_i$ sang $\\mathbf{s}_j$; nhiễu chiếu vẫn là $\\mathcal{N}(0, N_0/2)$.',
      solutionHtml: '<p>Đặt vector đơn vị $\\mathbf{u} = \\frac{\\mathbf{s}_j-\\mathbf{s}_i}{\\sqrt{d}}$. Lỗi cặp xảy ra khi $\\langle \\mathbf{r}-\\mathbf{s}_i, \\mathbf{u}\\rangle > \\frac{\\sqrt{d}}{2} \\iff n_u > \\frac{\\sqrt{d}}{2}$, với $n_u = \\langle\\mathbf{n}, \\mathbf{u}\\rangle \\sim \\mathcal{N}(0, N_0/2)$. Suy ra $\\Pr(\\mathbf{s}_i\\to\\mathbf{s}_j) = \\frac{1}{2}\\mathrm{erfc}\\!\\left(\\frac{\\sqrt{d}/2}{\\sqrt{N_0}}\\right) = \\frac{1}{2}\\mathrm{erfc}\\!\\left(\\sqrt{\\frac{d}{4N_0}}\\right)$.</p>'
    },
    {
      id: 'es-tb-8-2', chapter: 8, sectionId: '8.3', typeId: 7, source: 'Giáo trình IT4593',
      title: 'BT 8.2: 4-PSK Gray ở $E_b/N_0=12\\;\\mathrm{dB}$ — Tìm $d_{\\min}, A_{\\min}, w_{\\min}$, SER & BER',
      prompt: 'Xét 4-PSK năng lượng bit $E_b$ dùng gán nhãn Gray trên AWGN. 1) Tìm $d_{\\min}, A_{\\min}, w_{\\min}$; 2) Tính xấp xỉ SER, BER tại $E_b/N_0 = 12\\;\\mathrm{dB}$.',
      hint: '$E_s=2E_b \\implies d_{\\min}=\\sqrt{2E_s}=2\\sqrt{E_b}$, $A_{\\min}=w_{\\min}=2$, $12\\;\\mathrm{dB} \\approx 15.849$.',
      solutionHtml: '<p>1) $d_{\\min} = 2\\sqrt{E_b}$, $A_{\\min}=2$, $w_{\\min}=2$.<br>2) Tại $E_b/N_0 = 10^{1.2} \\approx 15.8489$ ($\\sqrt{15.8489}\\approx 3.9811$): $$\\mathrm{BER} \\approx \\frac{1}{2}\\mathrm{erfc}(3.9811) \\approx 9.01\\times 10^{-9}, \\qquad \\mathrm{SER} \\approx \\mathrm{erfc}(3.9811) \\approx 1.80\\times 10^{-8}$$</p>'
    },
    {
      id: 'es-tb-8-3', chapter: 8, sectionId: '8.4', typeId: 8, source: 'Giáo trình IT4593',
      title: 'BT 8.3: Tính phương sai $\\sigma_a^2$ và PSD của tín hiệu đối cực $\\{\\pm A P_T(t)\\}$',
      prompt: 'Tín hiệu đối cực $\\{\\pm AP_T(t)\\}$ dùng sóng $p(t)=\\frac{1}{\\sqrt{T}}P_T(t)$. 1) Tính $\\sigma_a^2$ khi $\\mu_a=0$; 2) Xác định và vẽ $G_s(f)$.',
      hint: 'Nếu $s(t)=\\sum a[n]p(t-nT)=\\sum (\\pm A\\sqrt{T})p(t-nT)$ thì $\\sigma_a^2 = A^2 T$; $|P(f)|^2 = T\\,\\mathrm{sinc}^2(fT)$.',
      solutionHtml: '<p>Viết theo $p(t)=\\frac{1}{\\sqrt{T}}P_T(t)$ thì hệ số $a[n]\\in\\{\\pm A\\sqrt{T}\\} \\implies \\sigma_a^2 = A^2 T$. Với $P(f)=\\sqrt{T}\\,\\mathrm{sinc}(fT)e^{-j\\pi fT}$, Định lý 8.1 cho: $$G_s(f) = \\frac{\\sigma_a^2}{T}|P(f)|^2 = A^2 T\\,\\mathrm{sinc}^2(fT)$$ Đỉnh bằng $A^2 T$ tại $f=0$, các điểm không tại $f=\\pm k/T$.</p>'
    },
    {
      id: 'es-tb-8-4', chapter: 8, sectionId: '8.5', typeId: 8, source: 'Giáo trình IT4593',
      title: 'BT 8.4: Phổ và PSD của tín hiệu điều chế thông dải $p(t)=\\sqrt{\\frac{2}{T}}P_T(t)\\cos(2\\pi f_0 t)$',
      prompt: 'Với xung $p(t)=\\sqrt{\\frac{2}{T}}P_T(t)\\cos(2\\pi f_0 t)$: 1) Tìm $|P(f)|^2$; 2) Viết $G_s(f)$ và nêu búp chính, búp phụ, độ rộng băng tần.',
      hint: 'Dịch phổ của $P_T(f)$ lên $\\pm f_0$.',
      solutionHtml: '<p>1) $|P(f)|^2 \\approx \\frac{T}{2}\\big[\\mathrm{sinc}^2((f-f_0)T) + \\mathrm{sinc}^2((f+f_0)T)\\big]$ (khi $f_0\\gg 1/T$).<br>2) $G_s(f) = \\frac{\\sigma_a^2}{T}|P(f)|^2 = \\frac{\\sigma_a^2}{2}[\\mathrm{sinc}^2((f-f_0)T) + \\mathrm{sinc}^2((f+f_0)T)]$. Búp chính nằm trong $[f_0 - 1/T,\\ f_0 + 1/T]$ có độ rộng $2/T$ (gấp đôi băng cơ sở).</p>'
    },
    {
      id: 'es-tb-8-5', chapter: 8, sectionId: '8.3', typeId: 7, source: 'Giáo trình IT4593',
      title: 'BT 8.5: 8-PSK tiệm cận với $E_b/N_0 = 15\\;\\mathrm{dB}$',
      prompt: 'Với 8-PSK trên kênh AWGN: 1) Viết biểu thức SER tiệm cận; 2) Tính SER và BER khi $E_b/N_0 = 15\\;\\mathrm{dB}$ (gán nhãn Gray).',
      hint: '$k=3, \\sin^2(\\pi/8) = \\frac{2-\\sqrt{2}}{4} \\approx 0.14645$, $15\\;\\mathrm{dB} = 10^{1.5} \\approx 31.623$.',
      solutionHtml: '<p>1) $\\mathrm{SER} \\approx \\mathrm{erfc}\\!\\left(\\sqrt{3\\frac{E_b}{N_0}\\sin^2\\!\\left(\\frac{\\pi}{8}\\right)}\\right)$.<br>2) Đối số: $\\sqrt{3\\times 31.6228\\times 0.14645} = \\sqrt{13.893} \\approx 3.7273$. Suy ra $\\mathrm{SER} \\approx \\mathrm{erfc}(3.7273) \\approx 1.36\\times 10^{-7}$ và $\\mathrm{BER} \\approx \\mathrm{SER}/3 \\approx 4.53\\times 10^{-8}$.</p>'
    },
    {
      id: 'es-tb-8-6', chapter: 8, sectionId: '8.5', typeId: 8, source: 'Giáo trình IT4593',
      title: 'BT 8.6: Biến đổi Fourier và PSD của tín hiệu $p(t)=\\mathrm{sinc}(t/T)$',
      prompt: 'Cho $p(t)=\\frac{\\sin(\\pi t/T)}{\\pi t/T}$. 1) Tìm $P(f)$ dạng $\\mathrm{rect}$; 2) Tìm $G_s(f)$ khi $A=1, T=1\\;\\mathrm{s}$ ($a[n]\\in\\{\\pm A\\}$).',
      hint: 'Đối ngẫu Fourier: $\\mathrm{sinc}(t/T) \\leftrightarrow T\\,\\mathrm{rect}(fT)$.',
      solutionHtml: '<p>1) $P(f) = T\\,\\mathrm{rect}(fT) = \\begin{cases} T, & |f|\\le \\frac{1}{2T} \\\\ 0, & |f|>\\frac{1}{2T} \\end{cases}$.<br>2) Với $\\sigma_a^2=A^2=1, T=1$: $G_s(f)=\\frac{1}{1}|P(f)|^2 = \\mathrm{rect}(f)$ (bằng $1$ trên $[-0.5, 0.5]$ Hz, bằng $0$ ngoài).</p>'
    },

    // --- CHƯƠNG 9 ---
    {
      id: 'es-tb-9-1', chapter: 9, sectionId: '9.2', typeId: 5, source: 'Giáo trình IT4593',
      title: 'BT 9.1: Kiểm tra Nyquist cho cơ sở xung rộng $2T$ ($b_1(t)=\\frac{1}{\\sqrt{2T}}P_{2T}(t)$)',
      prompt: 'Cho $\\mathcal{B}=\\{\\frac{1}{\\sqrt{2T}}P_{2T}(t)\\}$ với bộ lọc phối hợp. 1) Định nghĩa và vẽ $p(t), q(t), x(t)$; 2) Kiểm tra tiêu chuẩn Nyquist miền thời gian.',
      hint: '$p(t)$ rộng $2T$, tích chập với $q(t)=p(2T-t)$ cho tam giác rộng $4T$ đỉnh tại $2T$.',
      solutionHtml: '<p>1) $p(t)=q(t)=\\frac{1}{\\sqrt{2T}}P_{2T}(t)$; $x(t)=p(t)*q(t)$ là tam giác trên $[0, 4T]$, đỉnh $x(2T)=1$, tuyến tính xuống $0$ tại $0$ và $4T$.<br>2) Tại $t_0=2T$: $x(2T\\pm T) = 0.5 \\neq 0 \\implies$ <strong>KHÔNG thỏa mãn</strong> tiêu chuẩn Nyquist không ISI.</p>'
    },
    {
      id: 'es-tb-9-2', chapter: 9, sectionId: '9.4', typeId: 5, source: 'Giáo trình IT4593',
      title: 'BT 9.2: Tìm $p(t)$ cho bộ lọc thông thấp lý tưởng với $p(t)=q(t)$',
      prompt: 'Cho bộ lọc thông thấp lý tưởng có đáp ứng tổng $X(f)=T\\,\\mathrm{rect}(fT)$. Biết $p(t)=q(t)$, tìm $p(t)$.',
      hint: 'Vì $P(f)=Q(f)=\\sqrt{X(f)}$ và $\\mathrm{rect}$ bằng $\\sqrt{T}\\,\\mathrm{rect}$, chỉ thay đổi biên độ thành $\\frac{1}{\\sqrt{T}}$.',
      solutionHtml: '<p>$P(f)=\\sqrt{X(f)} = \\sqrt{T}\\,\\mathrm{rect}(fT) \\implies p(t) = \\mathcal{F}^{-1}\\{P(f)\\} = \\frac{1}{\\sqrt{T}}\\mathrm{sinc}\\!\\left(\\frac{t}{T}\\right)$.</p>'
    },
    {
      id: 'es-tb-9-3', chapter: 9, sectionId: '9.4', typeId: 5, source: 'Giáo trình IT4593',
      title: 'BT 9.3: Tìm $p(t)$ khi $X(f)$ là Raised Cosine và $p(t)=q(t)$ (RRC)',
      prompt: 'Cho đáp ứng tổng là Raised Cosine $X(f)$. Biết bộ lọc phát và thu giống nhau $p(t)=q(t)$, tìm công thức $p(t)$.',
      hint: 'Đây chính là đáp ứng xung của bộ lọc Root Raised Cosine (RRC).',
      solutionHtml: '<p>$P(f)=Q(f)=\\sqrt{X_{\\mathrm{RC}}(f)} \\implies$ biến đổi Fourier ngược cho xung RRC: $$p(t) = \\frac{1}{\\sqrt{T}}\\frac{\\sin\\!\\left(\\pi\\frac{t}{T}(1-\\alpha)\\right) + 4\\alpha\\frac{t}{T}\\cos\\!\\left(\\pi\\frac{t}{T}(1+\\alpha)\\right)}{\\pi\\frac{t}{T}\\left(1 - \\left(4\\alpha\\frac{t}{T}\\right)^2\\right)}$$</p>'
    },
    {
      id: 'es-tb-9-4', chapter: 9, sectionId: '9.2', typeId: 5, source: 'Giáo trình IT4593',
      title: 'BT 9.4: Tích chập & kiểm tra ISI cho $p(t)=\\frac{1}{\\sqrt{T}}P_T(t)$',
      prompt: 'Cho $p(t)=\\frac{1}{\\sqrt{T}}$ trên $[0, T)$ ($0$ khác). 1) Tìm MF $q(t)$; 2) Tính $x(t)=p(t)*q(t)$; 3) Vẽ $x(t)$ và kiểm tra ISI.',
      hint: 'Xung hữu hạn trên $[0, T)$ tự triệt tiêu ISI tại $t_0=T$.',
      solutionHtml: '<p>1) $q(t)=p(T-t)=\\frac{1}{\\sqrt{T}}P_T(t)$.<br>2) $x(t)=\\begin{cases} t/T, & 0\\le t\\le T \\\\ 2-t/T, & T<t\\le 2T \\\\ 0, & \\text{khác} \\end{cases}$.<br>3) Tại $t_0=T$: $x(T)=1$ và $x(T+iT)=0\\;\\forall i\\neq 0 \\implies$ <strong>không gây ISI</strong>.</p>'
    },
    {
      id: 'es-tb-9-5', chapter: 9, sectionId: '9.3', typeId: 5, source: 'Giáo trình IT4593',
      title: 'BT 9.5: Kiểm tra tiêu chuẩn Nyquist và băng thông của $x(t)=\\mathrm{sinc}(t/T)$',
      prompt: 'Cho $x(t)=\\frac{\\sin(\\pi t/T)}{\\pi t/T}$. 1) Tính $x(iT)$ ($i\\in\\mathbb{Z}$); 2) Có triệt tiêu ISI không?; 3) Tính băng thông chiếm dụng.',
      hint: 'Với $i\\neq 0$, $\\sin(\\pi i)=0$.',
      solutionHtml: '<p>1) $x(0)=1$, $x(iT)=0\\;\\forall i\\in\\mathbb{Z}\\setminus\\{0\\}$.<br>2) Thỏa mãn điều kiện Nyquist không ISI.<br>3) Phổ $X(f)=T\\,\\mathrm{rect}(fT) \\implies$ băng thông băng cơ sở chiếm dụng là $B = \\frac{1}{2T}$.</p>'
    },
    {
      id: 'es-tb-9-6', chapter: 9, sectionId: '9.4', typeId: 5, source: 'Giáo trình IT4593',
      title: 'BT 9.6: Băng thông bộ lọc Cos nâng ($\\alpha=0.5,\\ R=1\\;\\mathrm{MHz}$) & So sánh $\\alpha=0$ vs $1$',
      prompt: 'Cho hệ thống Raised Cosine $\\alpha=0.5$, tốc độ ký hiệu $R=1/T=1\\;\\mathrm{MHz}$. 1) Tính băng thông; 2) Viết dạng $p(t)$ khi dùng RRC phát–thu; 3) So sánh băng thông khi $\\alpha=0$ và $\\alpha=1$.',
      hint: '$B = \\frac{1+\\alpha}{2T} = \\frac{R(1+\\alpha)}{2}$.',
      solutionHtml: '<p>1) $B = \\frac{1+0.5}{2}\\times 1\\;\\mathrm{MHz} = 0.75\\;\\mathrm{MHz}$.<br>2) $p(t)$ là hàm đáp ứng xung RRC (như BT 9.3 với $\\alpha=0.5, T=1\\;\\mu\\mathrm{s}$).<br>3) Khi $\\alpha=0$: $B=0.5\\;\\mathrm{MHz}$ (tối thiểu Nyquist); khi $\\alpha=1$: $B=1.0\\;\\mathrm{MHz}$ (gấp đôi $\\alpha=0$, nhưng mắt mở rộng nhất và ít nhạy jitter).</p>'
    },
    {
      id: 'es-tb-9-7', chapter: 9, sectionId: '9.4', typeId: 5, source: 'Giáo trình IT4593',
      title: 'BT 9.7: Thiết kế roll-off $\\alpha$ tối đa khi $B\\le 2.5\\;\\mathrm{MHz}$ ($R=1\\;\\mathrm{MHz}$)',
      prompt: 'Yêu cầu không ISI, $B\\le 2.5\\;\\mathrm{MHz}$, $R=1/T=1\\;\\mathrm{MHz}$. 1) Tìm $\\alpha_{\\max}$ của Raised Cosine; 2) Băng thông bộ lọc RRC mỗi bên.',
      hint: 'Lưu ý $0 \\le \\alpha \\le 1$ theo định nghĩa Raised Cosine!',
      solutionHtml: '<p>1) Điều kiện băng thông: $B = \\frac{R(1+\\alpha)}{2} \\le 2.5 \\implies 1+\\alpha \\le 5$, kết hợp ràng buộc định nghĩa $0\\le \\alpha\\le 1$ ta chọn được $\\alpha_{\\max} = 1$ (khi đó $B = 1\\;\\mathrm{MHz} \\le 2.5\\;\\mathrm{MHz}$).<br>2) Mỗi bộ lọc RRC (phát và thu) có băng thông cắt tuyệt đối bằng $B = \\frac{1+\\alpha}{2T} = 1\\;\\mathrm{MHz}$ (nếu chọn $\\alpha=1$).</p>'
    },
    {
      id: 'es-tb-9-8', chapter: 9, sectionId: '9.4', typeId: 5, source: 'Giáo trình IT4593',
      title: 'BT 9.8: Kiểm tra tiêu chuẩn Nyquist miền tần số cho RC với $\\alpha = 1$',
      prompt: 'Cho $x(t) = \\frac{\\sin(\\pi t/T)}{\\pi t/T}\\frac{\\cos(\\pi t/T)}{1-(2t/T)^2}$. 1) Tìm $X(f)$; 2) Kiểm tra tiêu chuẩn Nyquist miền tần số với các khoảng dịch $f_{\\max} \\lessgtr 1/(2T)$.',
      hint: 'Đây là bộ lọc Raised Cosine ứng với $\\alpha = 1$, phổ khác $0$ trên $[-1/T, 1/T]$.',
      solutionHtml: '<p>1) $X(f) = \\frac{T}{2}[1 + \\cos(\\pi f T)] = T\\cos^2\\!\\left(\\frac{\\pi f T}{2}\\right)$ với $|f| \\le \\frac{1}{T}$ (và $0$ ngoài khoảng đó).<br>2) Ở đây $f_{\\max} = \\frac{1}{T} > \\frac{1}{2T}$. Khi cộng các bản sao dịch đi $n/T$: tại mọi $f\\in[0, 1/T]$ chỉ có 2 số hạng $n=0$ và $n=1$ chồng lên nhau: $T\\cos^2(\\frac{\\pi f T}{2}) + T\\cos^2(\\frac{\\pi (f-1/T) T}{2}) = T(\\cos^2 + \\sin^2) = T$ (thỏa mãn!). Nếu cố cắt phổ xuống $f_{\\max} < \\frac{1}{2T}$ sẽ tạo khoảng trống tần số làm tổng bằng $0\\neq T$.</p>'
    },
    {
      id: 'es-tb-9-9', chapter: 9, sectionId: '9.4', typeId: 5, source: 'Giáo trình IT4593',
      title: 'BT 9.9: Kiểm tra tiêu chuẩn Nyquist miền tần số cho RC tổng quát ($0\\le\\alpha\\le 1$)',
      prompt: 'Cho $x(t)=\\frac{\\sin(\\pi t/T)}{\\pi t/T}\\frac{\\cos(\\alpha\\pi t/T)}{1-(2\\alpha t/T)^2}$. 1) Viết $X(f)$; 2) Kiểm tra tổng $\\sum X(f-n/T)=T$ với $f_{\\max} \\lessgtr \\frac{1+\\alpha}{2T}$.',
      hint: 'Tính đối xứng lẻ của vùng chuyển tiếp quanh $f=\\frac{1}{2T}$ giúp tổng hai bản sao luôn bằng $T$.',
      solutionHtml: '<p>1) $X(f)=T$ với $|f|\\le\\frac{1-\\alpha}{2T}$; $=\\frac{T}{2}[1+\\cos(\\frac{\\pi T}{\\alpha}(|f|-\\frac{1-\\alpha}{2T}))]$ trên $[\\frac{1-\\alpha}{2T}, \\frac{1+\\alpha}{2T}]$; $=0$ khi $|f|>\\frac{1+\\alpha}{2T}$.<br>2) Bề rộng thực của phổ là $f_{\\max}=\\frac{1+\\alpha}{2T}$. Cộng $X(f)+X(f-1/T)$ trên $[\\frac{1-\\alpha}{2T}, \\frac{1+\\alpha}{2T}]$ triệt tiêu hai phần cos ngược dấu nhau, cho tổng đúng bằng $T$. Nếu cắt bớt làm $f_{\\max}<\\frac{1+\\alpha}{2T}$ sẽ phá vỡ sự bù trừ đối xứng gây ISI.</p>'
    },

    // --- CHƯƠNG 10 ---
    {
      id: 'es-tb-10-1', chapter: 10, sectionId: '10.1', typeId: 8, source: 'Giáo trình IT4593',
      title: 'BT 10.1: Tốc độ bit tối đa của 2-PAM trên kênh băng cơ sở $B=4000\\;\\mathrm{Hz}$',
      prompt: 'Cho kênh băng cơ sở $B=4000\\;\\mathrm{Hz}$, tính $R_{b,\\max}$ của 2-PAM khi dùng: 1) LPF lý tưởng; 2) RRC $\\alpha=0.25$.',
      hint: '$R_b = \\frac{2B}{1+\\alpha}$.',
      solutionHtml: '<p>1) LPF lý tưởng ($\\alpha=0$): $R_b = 2B = 8000\\;\\mathrm{bps} = 8\\;\\mathrm{kbps}$.<br>2) RRC ($\\alpha=0.25$): $R_b = \\frac{2\\times 4000}{1.25} = 6400\\;\\mathrm{bps} = 6.4\\;\\mathrm{kbps}$.</p>'
    },
    {
      id: 'es-tb-10-2', chapter: 10, sectionId: '10.4', typeId: 8, source: 'Giáo trình IT4593',
      title: 'BT 10.2: Tốc độ bit tối đa của 256-PAM trên kênh băng cơ sở $B=4000\\;\\mathrm{Hz}$',
      prompt: 'Cho $B=4000\\;\\mathrm{Hz}$, tính $R_{b,\\max}$ của 256-PAM khi dùng: 1) LPF lý tưởng; 2) RRC $\\alpha=0.2$.',
      hint: '256-PAM có $k = \\log_2 256 = 8$ bit/ký hiệu $\\implies R_b = \\frac{2kB}{1+\\alpha}$.',
      solutionHtml: '<p>Với $k=8$:<br>1) LPF lý tưởng: $R_b = 2\\times 8\\times 4000 = 64\\;\\mathrm{kbps}$.<br>2) RRC ($\\alpha=0.2$): $R_b = \\frac{64000}{1.2} \\approx 53.333\\;\\mathrm{kbps}$.</p>'
    },
    {
      id: 'es-tb-10-3', chapter: 10, sectionId: '10.4', typeId: 7, source: 'Giáo trình IT4593',
      title: 'BT 10.3: Tính $d_{\\min}$ của 4-PAM và 8-PAM khi $E_b = 1$',
      prompt: 'Vẽ chòm sao 4-PAM và 8-PAM. Tính khoảng cách Euclid tối thiểu $d_{\\min}$ khi năng lượng trung bình mỗi bit $E_b = 1$.',
      hint: 'Từ $E_b = \\frac{m^2-1}{12k}d_{\\min}^2 \\implies d_{\\min} = \\sqrt{\\frac{12k E_b}{m^2-1}}$.',
      solutionHtml: '<p>• <strong>4-PAM</strong> ($m=4, k=2$): $d_{\\min} = \\sqrt{\\frac{24}{15}} = \\sqrt{1.6} \\approx 1.265$ (ứng với $a \\approx 0.632$).<br>• <strong>8-PAM</strong> ($m=8, k=3$): $d_{\\min} = \\sqrt{\\frac{36}{63}} = \\sqrt{\\frac{4}{7}} \\approx 0.756$ (ứng với $a \\approx 0.378$).<br>Khoảng cách giảm rõ rệt khi tăng $m$ ở cùng $E_b$.</p>'
    },
    {
      id: 'es-tb-10-4', chapter: 10, sectionId: '10.2', typeId: 6, source: 'Giáo trình IT4593',
      title: 'BT 10.4: Tính BER của 2-PAM khi $E_b/N_0 = 8\\;\\mathrm{dB}$',
      prompt: 'Hệ thống 2-PAM trên kênh AWGN có $E_b/N_0 = 8\\;\\mathrm{dB}$. Tính xác suất lỗi bit lý thuyết và giải thích ý nghĩa.',
      hint: '$8\\;\\mathrm{dB} = 10^{0.8} \\approx 6.3096$.',
      solutionHtml: '<p>$\\frac{E_b}{N_0} = 10^{0.8} \\approx 6.3096 \\implies \\sqrt{\\frac{E_b}{N_0}} \\approx 2.5119$. Vậy $$\\mathrm{BER} = \\frac{1}{2}\\mathrm{erfc}(2.5119) \\approx 1.91\\times 10^{-4}$$ Nghĩa là trung bình truyền khoảng $5236$ bit thì có $1$ bit bị lỗi.</p>'
    },
    {
      id: 'es-tb-10-5', chapter: 10, sectionId: '10.4', typeId: 4, source: 'Giáo trình IT4593',
      title: 'BT 10.5: Năng lượng từng ký hiệu trong 2-PAM và 4-PAM ($b_1(t)=\\frac{1}{\\sqrt{T}}P_T(t)$)',
      prompt: 'Với cơ sở trực chuẩn $b_1(t)=\\frac{1}{\\sqrt{T}}P_T(t)$ và bước mức $a$, tính năng lượng từng tín hiệu và $E_s, E_b$ cho 2-PAM và 4-PAM.',
      hint: 'Tín hiệu thứ $i$ có vector tọa độ $s_i$, năng lượng $E_{s_i} = s_i^2$.',
      solutionHtml: '<p>• <strong>2-PAM</strong> ($\\{\\pm a\\}$): $E_{s_1}=E_{s_2}=a^2 \\implies E_s = E_b = a^2$.<br>• <strong>4-PAM</strong> ($\\{\\pm a, \\pm 3a\\}$): hai mức trong có năng lượng $a^2$, hai mức ngoài có năng lượng $9a^2$. Suy ra $E_s = \\frac{2(a^2+9a^2)}{4} = 5a^2$ và $E_b = E_s/2 = 2.5a^2$.</p>'
    },
    {
      id: 'es-tb-10-6', chapter: 10, sectionId: '10.1', typeId: 8, source: 'Giáo trình IT4593',
      title: 'BT 10.6: PSD, Băng thông & Hiệu suất phổ của 2-PAM và 4-PAM với xung sinc',
      prompt: 'Dùng bộ định dạng xung $p(t)=\\frac{1}{\\sqrt{T}}\\mathrm{sinc}(t/T)$. Mô tả $G(f)$, băng thông và $\\eta$ của 2-PAM và 4-PAM.',
      hint: '$|P(f)|^2 = T\\,\\mathrm{rect}(fT)$ phẳng hoàn toàn trong $[-\\frac{1}{2T}, \\frac{1}{2T}]$.',
      solutionHtml: '<p>Cả 2-PAM và 4-PAM đều có PSD phẳng hình chữ nhật trong dải $[-\\frac{1}{2T}, \\frac{1}{2T}]$ (băng thông $B = \\frac{1}{2T}$ theo tốc độ ký hiệu $R_s=1/T$). Nhưng vì 4-PAM truyền $2$ bit/ký hiệu nên $\\eta_{2\\text{-PAM}}=2\\;\\mathrm{bps/Hz}$ còn $\\eta_{4\\text{-PAM}}=4\\;\\mathrm{bps/Hz}$.</p>'
    },
    {
      id: 'es-tb-10-7', chapter: 10, sectionId: '10.4', typeId: 8, source: 'Giáo trình IT4593',
      title: 'BT 10.7: Băng thông & Hiệu suất phổ 8-PAM ($\\alpha=0.3,\\ R_b=48\\;\\mathrm{kbps}$)',
      prompt: 'Hệ thống 8-PAM dùng RRC $\\alpha=0.3$, tốc độ bit $R_b=48\\;\\mathrm{kbps}$. Tính băng thông chiếm dụng và hiệu suất sử dụng phổ.',
      hint: '8-PAM có $k=3$.',
      solutionHtml: '<p>$R_s = 48/3 = 16\\;\\mathrm{kbaud}$. Băng thông băng cơ sở: $B = \\frac{16(1+0.3)}{2} = 10.4\\;\\mathrm{kHz}$. Hiệu suất phổ: $\\eta = \\frac{2\\times 3}{1.3} = \\frac{48}{10.4} \\approx 4.615\\;\\mathrm{bps/Hz}$.</p>'
    },
    {
      id: 'es-tb-10-8', chapter: 10, sectionId: '10.5', typeId: 8, source: 'Giáo trình IT4593',
      title: 'BT 10.8: Điều chế tuyến tính thông dải & Giải thích vì sao BER không đổi',
      prompt: 'Xét hệ thống điều chế $p(t)\\cos(2\\pi f_0 t)$ với $p(t)$ là LPF lý tưởng. Xác định PSD tín hiệu phát và giải thích vì sao BER không đổi khi giải điều chế đồng bộ.',
      hint: 'Biến đổi sóng mang nhân $\\cos(2\\pi f_0 t)$ chỉ xoay/dịch phổ trong miền tần số mà bảo toàn hình học không gian tín hiệu.',
      solutionHtml: '<p>PSD thông dải có dạng hai hình chữ nhật rộng $1/T$ tập trung quanh $+f_0$ và $-f_0$ (tổng băng thông dương $B=1/T$, gấp đôi băng cơ sở). Khi giải điều chế đồng bộ bằng sóng mang $\\sqrt{2}\\cos(2\\pi f_0 t)$, phép chiếu lên hàm cơ sở bảo toàn nguyên vẹn khoảng cách Euclid $d_{\\min}$ và năng lượng $E_b$, nên BER trong AWGN hoàn toàn không đổi.</p>'
    },
    {
      id: 'es-tb-10-9', chapter: 10, sectionId: '10.4', typeId: 8, source: 'Giáo trình IT4593',
      title: 'BT 10.9: So sánh 2-PAM lý tưởng vs 8-PAM RRC ($\\alpha=0.5$)',
      prompt: 'Cùng tốc độ bit $R_b$, so sánh $\\eta$ và độ nhạy nhiễu của Hệ A (2-PAM, LPF lý tưởng) và Hệ B (8-PAM, RRC $\\alpha=0.5$).',
      hint: 'Tính $\\eta_A = 2$, $\\eta_B = \\frac{6}{1.5} = 4$ và so hệ số trong căn của BER.',
      solutionHtml: '<p>• Hệ A: $\\eta_A = 2\\;\\mathrm{bps/Hz}$, $B_A = R_b/2$, $\\mathrm{BER}_A = \\frac{1}{2}\\mathrm{erfc}(\\sqrt{E_b/N_0})$.<br>• Hệ B: $\\eta_B = \\frac{2\\times 3}{1+0.5} = 4\\;\\mathrm{bps/Hz}$, $B_B = R_b/4$ (tiết kiệm một nửa băng thông và thực thi được nhờ $\\alpha=0.5$), nhưng hệ số trong căn BER chỉ còn $\\frac{3\\times 3}{63} = \\frac{1}{7}$ (kém hơn Hệ A khoảng $8.45\\;\\mathrm{dB}$ về công suất để giữ cùng BER).</p>'
    },

    // --- CHƯƠNG 11 ---
    {
      id: 'es-tb-11-1', chapter: 11, sectionId: '11.1', typeId: 8, source: 'Giáo trình IT4593',
      title: 'BT 11.1: Tốc độ bit tối đa của 2-PSK trên kênh thông dải $B=4000\\;\\mathrm{Hz}$',
      prompt: 'Cho kênh thông dải $B=4000\\;\\mathrm{Hz}$ quanh $f_0=2\\;\\mathrm{GHz}$. Tính $R_{b,\\max}$ cho 2-PSK với: 1) LPF lý tưởng; 2) RRC $\\alpha=0.2$.',
      hint: 'Kênh thông dải có $B = R_s(1+\\alpha) = R_b(1+\\alpha)$ cho 2-PSK.',
      solutionHtml: '<p>1) Lý tưởng ($\\alpha=0$): $R_b = B = 4000\\;\\mathrm{bps} = 4\\;\\mathrm{kbps}$.<br>2) RRC ($\\alpha=0.2$): $R_b = \\frac{4000}{1.2} \\approx 3333.33\\;\\mathrm{bps}$.</p>'
    },
    {
      id: 'es-tb-11-2', chapter: 11, sectionId: '11.1', typeId: 4, source: 'Giáo trình IT4593',
      title: 'BT 11.2: Năng lượng 1 bit và xác định biên độ $A$ của 2-PSK',
      prompt: 'Cho 2-PSK $s(t)=\\sum_n a[n]p(t-nT)\\cos(2\\pi f_0(t-nT))$ ($a[n]\\in\\{\\pm A\\}$, $\\int_0^T p^2(t)dt=1$, $f_0\\gg 1/T$). 1) Tính năng lượng 1 bit; 2) Tìm $A$ để công suất trung bình bằng $E_b/T$.',
      hint: '$\\int_0^T p^2(t)\\cos^2(2\\pi f_0 t)dt \\approx \\frac{1}{2}\\int_0^T p^2(t)dt = \\frac{1}{2}$.',
      solutionHtml: '<p>1) $E = \\int_0^T A^2 p^2(t)\\cos^2(2\\pi f_0 t)\\,dt \\approx \\frac{A^2}{2}$.<br>2) Để công suất trung bình $E/T = E_b/T \\iff \\frac{A^2}{2} = E_b \\implies A = \\sqrt{2E_b}$.</p>'
    },
    {
      id: 'es-tb-11-3', chapter: 11, sectionId: '11.3', typeId: 6, source: 'Giáo trình IT4593',
      title: 'BT 11.3: Vùng Voronoi của chòm sao 4-PSK trên hai trục tọa độ',
      prompt: 'Cho $\\overline{\\mathcal{M}}=\\{\\mathbf{s}_0=(A,0),\\ \\mathbf{s}_1=(0,A),\\ \\mathbf{s}_2=(-A,0),\\ \\mathbf{s}_3=(0,-A)\\}$. Xác định vùng Voronoi ứng với từng tín hiệu.',
      hint: 'Đường phân giác giữa các điểm kề là hai đường chéo $y = x$ và $y = -x$.',
      solutionHtml: '<p>Hai đường biên là $y=x$ và $y=-x$ chia mặt phẳng thành 4 góc phần tư xoay $45^\\circ$: $V(\\mathbf{s}_0)=\\{x > |y|\\}$; $V(\\mathbf{s}_1)=\\{y > |x|\\}$; $V(\\mathbf{s}_2)=\\{x < -|y|\\}$; $V(\\mathbf{s}_3)=\\{y < -|x|\\}$.</p>'
    },
    {
      id: 'es-tb-11-4', chapter: 11, sectionId: '11.4', typeId: 8, source: 'Giáo trình IT4593',
      title: 'BT 11.4: Tốc độ bit tối đa của 8-PSK và 16-PSK ($B=4000\\;\\mathrm{Hz}$)',
      prompt: 'Kênh thông dải $B=4000\\;\\mathrm{Hz}$ ($f_0=2\\;\\mathrm{GHz}$), tính $R_{b,\\max}$ cho $8$-PSK và $16$-PSK trong 2 trường hợp ($\\alpha=0$ và $\\alpha=0.2$).',
      hint: '$R_b = \\frac{k B}{1+\\alpha}$ với $k=3$ (8-PSK) và $k=4$ (16-PSK).',
      solutionHtml: '<p>• <strong>8-PSK ($k=3$):</strong> LPF lý tưởng $12\\;\\mathrm{kbps}$; RRC ($\\alpha=0.2$) $\\frac{12}{1.2}=10\\;\\mathrm{kbps}$.<br>• <strong>16-PSK ($k=4$):</strong> LPF lý tưởng $16\\;\\mathrm{kbps}$; RRC ($\\alpha=0.2$) $\\frac{16}{1.2}\\approx 13.333\\;\\mathrm{kbps}$.</p>'
    },
    {
      id: 'es-tb-11-5', chapter: 11, sectionId: '11.4', typeId: 7, source: 'Giáo trình IT4593',
      title: 'BT 11.5: Bảng ánh xạ Gray, $d_{\\min}$ và BER của 8-PSK',
      prompt: 'Cho 8-PSK dùng mã Gray. Viết bảng ánh xạ 3-bit, tính $d_{\\min}$ theo $E_b$ và xác định BER xấp xỉ dùng hàm $Q$.',
      hint: 'Lưu ý liên hệ $\\frac{1}{2}\\mathrm{erfc}(u) = Q(\\sqrt{2}u)$.',
      solutionHtml: '<p>Bảng Gray (theo pha $0^\\circ, 45^\\circ,\\dots,315^\\circ$): $000, 001, 011, 010, 110, 111, 101, 100$. Khoảng cách cực tiểu $d_{\\min}=2\\sqrt{3E_b}\\sin(\\pi/8)$. Từ $\\mathrm{BER}\\approx\\frac{1}{3}\\mathrm{erfc}\\!\\left(\\sqrt{3\\frac{E_b}{N_0}\\sin^2(\\pi/8)}\\right)$, đổi sang hàm $Q$: $$\\mathrm{BER} \\approx \\frac{2}{3}Q\\!\\left(\\sqrt{6\\frac{E_b}{N_0}\\sin^2\\!\\left(\\frac{\\pi}{8}\\right)}\\right)$$</p>'
    },
    {
      id: 'es-tb-11-6', chapter: 11, sectionId: '11.4', typeId: 7, source: 'Giáo trình IT4593',
      title: 'BT 11.6: Tính gần đúng BER của 16-PSK tại $E_b/N_0 = 12\\;\\mathrm{dB}$',
      prompt: 'Hệ thống 16-PSK trên AWGN với $E_b/N_0 = 12\\;\\mathrm{dB}$. Tính xấp xỉ BER.',
      hint: '$k=4,\\ \\sin^2(\\pi/16) \\approx 0.03806,\\ E_b/N_0 = 10^{1.2} \\approx 15.849$.',
      solutionHtml: '<p>Đối số căn: $\\sqrt{4\\times 15.8489\\times 0.03806} = \\sqrt{2.4128} \\approx 1.5533$. Theo công thức (11.84): $$\\mathrm{BER} \\approx \\frac{1}{4}\\mathrm{erfc}(1.5533) \\approx \\frac{1}{4}(0.0280) \\approx 7.0\\times 10^{-3}$$</p>'
    },

    // --- CHƯƠNG 12 (THỰC HÀNH MATLAB) ---
    {
      id: 'es-tb-12-1', chapter: 12, sectionId: '12.1', typeId: 8, source: 'Giáo trình IT4593',
      title: 'Lab 12.1: Mô phỏng Monte-Carlo nhiễu Gaussian (PDF, Tự tương quan & PSD)',
      prompt: 'Viết chương trình MATLAB kiểm chứng PDF lý thuyết vs histogram ($N=10^5$), tính hàm tự tương quan `conv(flipud(X),X)` và vẽ PSD của nhiễu trắng Gauss bằng `fft`.',
      hint: 'Dùng `bar(x, f/trapz(x,f))` để chuẩn hóa diện tích histogram về $1$ trước khi so với PDF.',
      solutionHtml: '<p>Xem mã nguồn MATLAB tham khảo đầy đủ ngay trong mục <strong>12.1</strong> (chú ý trong code sách đặt <code>sigma=2</code> nên phương sai thực tế là $\\sigma^2=4$).</p>'
    },
    {
      id: 'es-tb-12-2', chapter: 12, sectionId: '12.2', typeId: 8, source: 'Giáo trình IT4593',
      title: 'Lab 12.2: Xây dựng hệ thống điều chế & giải điều chế 2-ASK trên MATLAB',
      prompt: 'Sinh chuỗi bit ngẫu nhiên, điều chế 2-ASK với sóng mang chuẩn hóa $\\sqrt{2/T_b}\\sin(2\\pi f_c t)$, cộng AWGN, giải điều chế tương quan và vẽ đồ thị BER.',
      hint: 'Nhân tín hiệu thu từng chu kỳ bit với sóng mang đồng bộ rồi lấy tổng/tích phân so ngưỡng.',
      solutionHtml: '<p>Xem mã nguồn MATLAB tham khảo đầy đủ trong mục <strong>12.2</strong>.</p>'
    },
    {
      id: 'es-tb-12-3', chapter: 12, sectionId: '12.3', typeId: 8, source: 'Giáo trình IT4593',
      title: 'Lab 12.3: Mô phỏng đường cong BER của QPSK vs Lý thuyết',
      prompt: 'Ánh xạ Gray 2-bit sang 4 pha QPSK, quét $E_b/N_0$ theo dB, giải điều chế bằng tích phân hình thang `trapz` và so sánh `semilogy` với `0.5*erfc(sqrt(Eb_No))`.',
      hint: 'Nhớ chia năng lượng ký hiệu $E_s$ cho $k=\\log_2 M$ để lấy đúng $E_b$ khi tính $N_0 = E_b / (10^{\\mathrm{dB}/10})$.',
      solutionHtml: '<p>Xem mã nguồn MATLAB tham khảo đầy đủ trong mục <strong>12.3</strong>.</p>'
    },
    {
      id: 'es-tb-12-4', chapter: 12, sectionId: '12.4', typeId: 8, source: 'Giáo trình IT4593',
      title: 'Lab 12.4: Vẽ Biểu đồ mắt QPSK với Raised Cosine ($\\alpha=0.5$ vs $\\alpha=1$)',
      prompt: 'Tạo xung Raised Cosine với $\\alpha=0.5$ và $\\alpha=1$, upsample chuỗi ký hiệu QPSK, lọc bằng `conv` và `reshape` theo cửa sổ $2T$ để so sánh độ mở mắt.',
      hint: 'Xử lý điểm kỳ dị $0/0$ tại $t=0$ và $t=\\pm T/(2\\alpha)$ bằng giới hạn $1$ và $\\pi/4$.',
      solutionHtml: '<p>Xem mã nguồn MATLAB tham khảo đầy đủ trong mục <strong>12.4</strong>.</p>'
    }
  ]);
})();
