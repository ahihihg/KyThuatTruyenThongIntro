/* =========================================================
   Upgraded Textbook Essays (Chapters 1 - 4, 33 essays)
   Each essay includes: approach, detailed step-by-step solutionHtml, generalMethod
   ========================================================= */
(function () {
  window.KTTT_DATA.registerEssays([
    // --- CHƯƠNG 1 (8 essays) ---
    {
      id: 'es-tb-1-1', chapter: 1, sectionId: '1.5', typeId: 1, source: 'Giáo trình IT4593',
      title: 'BT 1.1: Tính dung lượng kênh Shannon ($B=10\\;\\mathrm{MHz},\\ \\mathrm{SNR}=15\\;\\mathrm{dB}$)',
      prompt: 'Cho hệ thống có băng thông $B = 10\\;[\\mathrm{MHz}]$, tỉ số tín hiệu trên nhiễu $\\mathrm{SNR} = 15\\;[\\mathrm{dB}]$. Tính dung lượng kênh.',
      hint: 'Đổi $\\mathrm{SNR}_{\\mathrm{dB}}$ sang tuyến tính rồi thay vào $R = B\\log_2(1+\\mathrm{SNR})$.',
      approach: 'Đề bài cho trực tiếp băng thông kênh $B$ (MHz) và $\\mathrm{SNR}$ ở thang logarit (dB), hỏi dung lượng tối đa theo định lý Shannon–Hartley (Mục 1.5). Lưu ý quan trọng nhất là công thức Shannon <strong>bắt buộc</strong> dùng $\\mathrm{SNR}$ ở thang tuyến tính (không thứ nguyên), do đó ta phải đổi $15\\;\\mathrm{dB}$ sang tỷ số tuyến tính trước khi cộng $1$ và lấy $\\log_2$.',
      solutionHtml:
        '<ol>' +
        '<li><strong>Bước 1 — Đổi đơn vị về chuẩn SI:</strong> $B = 10\\;\\mathrm{MHz} = 10 \\times 10^6\\;\\mathrm{Hz}$.</li>' +
        '<li><strong>Bước 2 — Quy đổi $\\mathrm{SNR}$ từ dB sang tuyến tính:</strong> $$\\mathrm{SNR} = 10^{\\mathrm{SNR}_{\\mathrm{dB}}/10} = 10^{15/10} = 10^{1.5} = 10\\sqrt{10} \\approx 31.6228$$</li>' +
        '<li><strong>Bước 3 — Thay vào công thức dung lượng kênh Shannon–Hartley:</strong> $$R = B\\log_2(1 + \\mathrm{SNR}) = 10\\times 10^6 \\cdot \\log_2(1 + 31.6228) = 10^7 \\cdot \\log_2(32.6228)$$</li>' +
        '<li><strong>Bước 4 — Tính giá trị số (kiểm tra nhẩm $\\log_2 32 = 5$):</strong> $\\log_2(32.6228) = \\frac{\\ln(32.6228)}{\\ln 2} \\approx 5.0278$. Suy ra: $$R \\approx 10^7 \\times 5.0278 = 50.28\\times 10^6\\;\\mathrm{bps} = \\mathbf{50.28\\;[\\mathrm{Mbps}]}$$</li>' +
        '</ol>',
      generalMethod: 'Khi tính dung lượng kênh Shannon với $B$ và $\\mathrm{SNR}_{\\mathrm{dB}}$: (1) Đổi $B$ về Hz (hoặc giữ MHz để ra Mbps); (2) Chuyển $\\mathrm{SNR} = 10^{\\mathrm{SNR}_{\\mathrm{dB}}/10}$ (dùng chia $10$ vì là tỷ số công suất); (3) Tính $C = B\\log_2(1 + \\mathrm{SNR})$ [bps]; (4) Kiểm tra nhanh bậc độ lớn bằng lũy thừa của $2$ gần $1+\\mathrm{SNR}$ nhất (ở đây $32.62 \\approx 2^5 \\implies C \\approx 5B = 50\\;\\mathrm{Mbps}$).'
    },
    {
      id: 'es-tb-1-2', chapter: 1, sectionId: '1.5', typeId: 1, source: 'Giáo trình IT4593',
      title: 'BT 1.2: Tính dung lượng kênh khi cho công suất phát và $N_0$',
      prompt: 'Một kênh truyền sử dụng băng thông $B = 5\\;[\\mathrm{MHz}]$ với công suất tín hiệu truyền là $P = 10\\;[\\mathrm{mW}]$, nhiễu trắng có mật độ phổ công suất $N_0 = 10^{-9}\\;[\\mathrm{W/Hz}]$. Tính dung lượng kênh theo công thức Shannon.',
      hint: 'Tính công suất nhiễu $N = N_0 B$ trước khi tính $\\mathrm{SNR} = P/N$.',
      approach: 'Bài toán không cho sẵn $\\mathrm{SNR}$ mà cho công suất tín hiệu $P$ (mW) và mật độ phổ công suất nhiễu trắng $N_0$ (W/Hz). Hướng làm theo Mục 1.5 &amp; 4.1 là tính tổng công suất nhiễu $N = N_0 B$ lọt vào băng thông $B$ của kênh, lập tỷ số $\\mathrm{SNR} = P/N$ (cùng đơn vị Watt), rồi mới áp dụng Shannon–Hartley.',
      solutionHtml:
        '<ol>' +
        '<li><strong>Bước 1 — Đồng nhất đơn vị về SI (W, Hz):</strong> $B = 5\\;\\mathrm{MHz} = 5\\times 10^6\\;\\mathrm{Hz}$; $P = 10\\;\\mathrm{mW} = 10\\times 10^{-3}\\;\\mathrm{W} = 0.01\\;\\mathrm{W}$; $N_0 = 10^{-9}\\;\\mathrm{W/Hz}$.</li>' +
        '<li><strong>Bước 2 — Tính công suất nhiễu trong băng thông $B$:</strong> $$N = N_0 B = 10^{-9}\\times (5\\times 10^6) = 5\\times 10^{-3}\\;\\mathrm{W} = 5\\;[\\mathrm{mW}]$$</li>' +
        '<li><strong>Bước 3 — Tính tỷ số tín hiệu trên nhiễu $\\mathrm{SNR}$:</strong> $$\\mathrm{SNR} = \\frac{P}{N} = \\frac{10\\;\\mathrm{mW}}{5\\;\\mathrm{mW}} = 2$$</li>' +
        '<li><strong>Bước 4 — Tính dung lượng kênh Shannon:</strong> $$R = B\\log_2(1 + \\mathrm{SNR}) = 5\\times 10^6 \\cdot \\log_2(1 + 2) = 5\\log_2 3 \\approx 5 \\times 1.5850 = \\mathbf{7.925\\;[\\mathrm{Mbps}]}$$</li>' +
        '</ol>',
      generalMethod: 'Với bài Shannon cho $(P, N_0, B)$: (1) Quy đổi tất cả về $\\mathrm{W}, \\mathrm{Hz}, \\mathrm{W/Hz}$ (đặc biệt cẩn thận tiền tố $\\mathrm{mW}, \\mu\\mathrm{W}, \\mathrm{kHz}, \\mathrm{MHz}$); (2) Tính $N = N_0 B$ (nếu đề cho nhiệt độ $T$ [K] thì tính $N_0 = kT$ với $k=1.38\\times 10^{-23}\\;\\mathrm{J/K}$); (3) Tính $\\mathrm{SNR} = P/N$; (4) Áp dụng $C = B\\log_2(1+\\mathrm{SNR})$.'
    },
    {
      id: 'es-tb-1-3', chapter: 1, sectionId: '1.5', typeId: 1, source: 'Giáo trình IT4593',
      title: 'BT 1.3: So sánh dung lượng kênh giữa mở rộng $B$ và tăng $\\mathrm{SNR}$',
      prompt: 'So sánh tốc độ truyền dữ liệu lý thuyết tối đa của hai hệ thống:<br>• Hệ thống A: băng thông $20\\;[\\mathrm{MHz}]$, $\\mathrm{SNR}=10\\;[\\mathrm{dB}]$<br>• Hệ thống B: băng thông $10\\;[\\mathrm{MHz}]$, $\\mathrm{SNR}=20\\;[\\mathrm{dB}]$',
      hint: 'Tăng gấp đôi băng thông thường hiệu quả hơn tăng gấp 10 lần công suất phát.',
      approach: 'Đề bài yêu cầu so sánh hiệu quả của hai chiến lược: tăng gấp đôi băng thông (Hệ A) so với tăng thêm $+10\\;\\mathrm{dB}$ (gấp 10 lần) $\\mathrm{SNR}$ (Hệ B). Ta tính riêng $R_A, R_B$ theo Shannon–Hartley rồi rút ra nhận xét vật lý về vai trò <em>tuyến tính</em> của $B$ so với vai trò <em>logarit</em> của $\\mathrm{SNR}$.',
      solutionHtml:
        '<ol>' +
        '<li><strong>Hệ thống A ($B_A = 20\\;\\mathrm{MHz},\\ \\mathrm{SNR}_A = 10\\;\\mathrm{dB}$):</strong><br>Đổi dB: $\\mathrm{SNR}_A = 10^{10/10} = 10$.<br>$$R_A = 20\\times 10^6 \\cdot \\log_2(1 + 10) = 20\\log_2(11)\\;\\mathrm{Mbps} \\approx 20 \\times 3.4594 = \\mathbf{69.19\\;[\\mathrm{Mbps}]}$$</li>' +
        '<li><strong>Hệ thống B ($B_B = 10\\;\\mathrm{MHz},\\ \\mathrm{SNR}_B = 20\\;\\mathrm{dB}$):</strong><br>Đổi dB: $\\mathrm{SNR}_B = 10^{20/10} = 100$.<br>$$R_B = 10\\times 10^6 \\cdot \\log_2(1 + 100) = 10\\log_2(101)\\;\\mathrm{Mbps} \\approx 10 \\times 6.6582 = \\mathbf{66.58\\;[\\mathrm{Mbps}]}$$</li>' +
        '<li><strong>So sánh &amp; nhận xét:</strong> $R_A - R_B \\approx 2.61\\;\\mathrm{Mbps} > 0 \\implies R_A > R_B$. Dù hệ B có $\\mathrm{SNR}$ gấp $10$ lần hệ A, tốc độ tối đa vẫn thấp hơn vì $C$ tăng <em>tuyến tính</em> theo $B$ nhưng chỉ tăng <em>theo $\\log_2$</em> của $\\mathrm{SNR}$!</li>' +
        '</ol>',
      generalMethod: 'Để so sánh hai hệ thống Shannon $(B_1, \\mathrm{SNR}_1)$ và $(B_2, \\mathrm{SNR}_2)$: luôn đổi cả hai $\\mathrm{SNR}$ về tuyến tính rồi tính $R_1, R_2$ cùng đơn vị Mbps. Nguyên tắc thiết kế: ở vùng SNR cao, <strong>mở rộng băng thông</strong> (nếu giữ cố định SNR) hiệu quả hơn rất nhiều so với tăng công suất phát theo hàm mũ.'
    },
    {
      id: 'es-tb-1-4', chapter: 1, sectionId: '1.5', typeId: 1, source: 'Giáo trình IT4593',
      title: 'BT 1.4: Tìm băng thông tối thiểu cho mạng 5G tốc độ $1\\;\\mathrm{Gbps}$',
      prompt: 'Một sinh viên nghiên cứu mạng 5G với tốc độ truyền dữ liệu kỳ vọng là $1\\;[\\mathrm{Gbps}]$. Giả sử $\\mathrm{SNR}=30\\;[\\mathrm{dB}]$, hãy tính băng thông tối thiểu cần thiết để đạt tốc độ này.',
      hint: 'Từ $R \\le B\\log_2(1+\\mathrm{SNR}) \\implies B_{\\min} = \\frac{R}{\\log_2(1+\\mathrm{SNR})}$.',
      approach: 'Đây là bài toán ngược của Shannon–Hartley: biết tốc độ mục tiêu $R_b = 1\\;\\mathrm{Gbps}$ và chất lượng kênh $\\mathrm{SNR} = 30\\;\\mathrm{dB}$, yêu cầu tìm băng thông tối thiểu $B_{\\min}$ để có thể truyền tin tin cậy ($R_b \\le C$). Ta giải bất phương trình Shannon theo ẩn $B$.',
      solutionHtml:
        '<ol>' +
        '<li><strong>Bước 1 — Quy đổi đơn vị:</strong> $R_b = 1\\;\\mathrm{Gbps} = 10^9\\;\\mathrm{bps} = 1000\\;\\mathrm{Mbps}$; $\\mathrm{SNR} = 10^{30/10} = 1000$.</li>' +
        '<li><strong>Bước 2 — Tính hiệu suất phổ tối đa theo Shannon:</strong> $$\\eta_{\\max} = \\log_2(1 + \\mathrm{SNR}) = \\log_2(1001) \\approx 9.9672\\;[\\mathrm{bps/Hz}]$$</li>' +
        '<li><strong>Bước 3 — Suy ra băng thông tối thiểu:</strong> Từ $R_b \\le C = B\\log_2(1+\\mathrm{SNR})$: $$B_{\\min} = \\frac{R_b}{\\log_2(1 + \\mathrm{SNR})} = \\frac{10^9}{9.9672} \\approx 100.33\\times 10^6\\;\\mathrm{Hz} = \\mathbf{100.33\\;[\\mathrm{MHz}]}$$</li>' +
        '<li><strong>Kiểm chứng:</strong> Với $B = 100.33\\;\\mathrm{MHz}$ và $\\mathrm{SNR}=1000$, ta thu đúng $C = 100.33\\times 9.9672 \\approx 1000\\;\\mathrm{Mbps} = 1\\;\\mathrm{Gbps}$.</li>' +
        '</ol>',
      generalMethod: 'Bài toán ngược tìm $B_{\\min}$ từ $(R_b, \\mathrm{SNR}_{\\mathrm{dB}})$: (1) Đổi $\\mathrm{SNR} = 10^{\\mathrm{SNR}_{\\mathrm{dB}}/10}$; (2) Tính số bit tối đa trên mỗi Hz $\\eta_{\\max} = \\log_2(1+\\mathrm{SNR})$; (3) Chia $B_{\\min} = R_b / \\eta_{\\max}$ (chú ý nếu đề cho $N_0$ thay vì SNR cố định thì phải giải phương trình siêu việt $B\\log_2(1 + P/(N_0 B)) = R_b$ bằng lặp/đồ thị!).'
    },
    {
      id: 'es-tb-1-5', chapter: 1, sectionId: '1.4', typeId: 1, source: 'Giáo trình IT4593',
      title: 'BT 1.5: Mô tả chức năng và ví dụ từng khối trong hệ thống truyền thông số',
      prompt: 'Cho sơ đồ hệ thống truyền thông cơ bản gồm các khối: nguồn, mã hóa nguồn, mã hóa kênh, điều chế, kênh truyền, giải điều chế, giải mã kênh, giải mã nguồn. 1) Mô tả chức năng từng khối. 2) Nêu ví dụ thực tế tương ứng.',
      hint: 'Phân biệt mã hóa nguồn (nén, bỏ dư thừa) với mã hóa kênh (thêm bit dư để sửa lỗi).',
      approach: 'Đây là câu hỏi lý thuyết tổng hợp toàn bộ kiến trúc hệ thống truyền thông số ở Mục 1.4. Hướng trình bày đạt điểm tối đa là sắp xếp rõ ràng theo đúng luồng dữ liệu <strong>Phía phát → Kênh truyền → Phía thu</strong>, chỉ rõ mỗi khối làm <em>thao tác gì lên dữ liệu</em> (giảm bit dư, thêm bit dư, biến thành dạng sóng) và ghép kèm ít nhất 1–2 ví dụ thực tế chuẩn xác.',
      solutionHtml:
        '<ol>' +
        '<li><strong>Nguồn tin (Source):</strong> Tạo bản tin cần truyền (văn bản, giọng nói, ảnh, video). <em>Ví dụ:</em> luồng âm thanh micro, video camera 4K.</li>' +
        '<li><strong>Mã hóa nguồn (Source Coding):</strong> Loại bỏ thông tin dư thừa để <strong>nén dữ liệu</strong>, giảm tốc độ bit $R_b$ và tiết kiệm băng thông/bộ nhớ. <em>Ví dụ:</em> Huffman, ZIP, MP3, JPEG, H.264/H.265.</li>' +
        '<li><strong>Mã hóa kênh (Channel Coding):</strong> <strong>Thêm bit dư thừa có cấu trúc</strong> để phía thu phát hiện và sửa lỗi sinh ra bởi nhiễu kênh. <em>Ví dụ:</em> mã chẵn lẻ, CRC, Hamming $(7,4)$, mã xoắn, Turbo, LDPC, Polar (5G).</li>' +
        '<li><strong>Điều chế (Modulation):</strong> Ánh xạ chuỗi bit thành dạng sóng vật lý phù hợp phổ tần kênh truyền (giúp giảm kích thước ăng-ten $\\ell \\approx \\lambda/4$, truyền xa và ghép nhiều người dùng). <em>Ví dụ:</em> BPSK, QPSK, 16-QAM, 64-QAM, OFDM.</li>' +
        '<li><strong>Kênh truyền (Channel):</strong> Môi trường vật lý mang tín hiệu, gây suy hao, méo dạng và cộng tạp âm/nhiễu. <em>Ví dụ:</em> cáp quang, cáp đồng xoắn đôi, sóng vô tuyến không gian tự do.</li>' +
        '<li><strong>Giải điều chế (Demodulation):</strong> Lọc nhiễu (Matched Filter / Correlator), lấy mẫu và ra quyết định ML/MAP khôi phục chuỗi bit (<strong>đây là khâu phát sinh lỗi bit</strong>). <em>Ví dụ:</em> bộ thu cầu phương I/Q giải mã QPSK/QAM.</li>' +
        '<li><strong>Giải mã kênh (Channel Decoding):</strong> Dùng các bit kiểm tra để phát hiện và sửa lỗi bit còn sót sau giải điều chế. <em>Ví dụ:</em> thuật toán Viterbi, giải mã hội chứng Hamming.</li>' +
        '<li><strong>Giải mã nguồn (Source Decoding):</strong> Giải nén dữ liệu đã sửa lỗi về bản tin gốc để phát ra thiết bị đầu ra. <em>Ví dụ:</em> bộ giải mã MP3, H.264 trên điện thoại.</li>' +
        '</ol>',
      generalMethod: 'Khi trả lời câu hỏi sơ đồ khối truyền thông số: luôn đi theo cặp đối xứng phát–thu (<em>Mã hóa nguồn ↔ Giải mã nguồn</em>, <em>Mã hóa kênh ↔ Giải mã kênh</em>, <em>Điều chế ↔ Giải điều chế</em>), nhấn mạnh sự đối lập giữa nén (bỏ dư thừa) và chống lỗi (thêm dư thừa có cấu trúc).'
    },
    {
      id: 'es-tb-1-6', chapter: 1, sectionId: '1.5', typeId: 1, source: 'Giáo trình IT4593',
      title: 'BT 1.6: Phân tích giới hạn dung lượng kênh SNR thấp và giải pháp vùng núi',
      prompt: 'Một công ty viễn thông triển khai mạng ở miền núi có SNR thấp ($\\approx 5\\;\\mathrm{dB}$). 1) Vì sao dung lượng kênh bị hạn chế? 2) Những giải pháp kỹ thuật hoặc kiến trúc nào cải thiện hiệu suất?',
      hint: 'Xét các yếu tố đường truyền vô tuyến: che chắn địa hình, suy hao khoảng cách, băng thông và điều chế thích nghi.',
      approach: 'Câu hỏi kết hợp định lý Shannon (Mục 1.5) với thực tế truyền sóng vô tuyến (Mục 1.4, 1.6). Ta quy đổi $\\mathrm{SNR} = 5\\;\\mathrm{dB}$ để định lượng ngay hiệu suất phổ trần theo Shannon, giải thích nguyên nhân vật lý tại sao SNR thấp ở vùng núi, rồi đề xuất các nhóm giải pháp tương ứng trực tiếp với từng tham số trong công thức $C = B\\log_2(1 + S/(N_0 B))$.',
      solutionHtml:
        '<ol>' +
        '<li><strong>Phân tích nguyên nhân hạn chế dung lượng:</strong><br>' +
        '• Đổi tuyến tính: $\\mathrm{SNR} = 10^{5/10} \\approx 3.162$. Theo Shannon, hiệu suất phổ tối đa chỉ là $\\eta_{\\max} = \\log_2(1 + 3.162) \\approx \\mathbf{2.057\\;\\mathrm{bps/Hz}}$ — không thể dùng các điều chế bậc cao như 64-QAM ($6\\;\\mathrm{bps/Hz}$) vì BER sẽ tăng rất cao.<br>' +
        '• Nguyên nhân địa hình: Đồi núi gây <em>che chắn (shadowing)</em> và mất tầm nhìn thẳng (NLOS), suy hao đường truyền lớn do khoảng cách trạm gốc xa, và <em>đa đường (multipath fading)</em> làm tín hiệu thu $S$ yếu sát nền nhiễu nhiệt $N_0 B$.</li>' +
        '<li><strong>Các giải pháp kỹ thuật &amp; kiến trúc (tác động vào từng tham số Shannon):</strong><br>' +
        '• <em>Tối ưu tầng Vật lý (thích nghi SNR thấp):</em> Dùng điều chế bậc thấp bền nhiễu (BPSK/QPSK) kết hợp mã sửa lỗi kênh mạnh (LDPC, Turbo, Polar) và điều chế/mã hóa thích nghi (AMC).<br>' +
        '• <em>Tăng băng thông $B$:</em> Cấp phát thêm dải tần hoặc dùng trải phổ khi công suất bị giới hạn.<br>' +
        '• <em>Tăng công suất thu $S$ &amp; giảm suy hao:</em> Dùng ăng-ten định hướng độ lợi cao, kỹ thuật đa ăng-ten MIMO/beamforming, đặt thêm trạm chuyển tiếp (relay/repeater) vượt đỉnh núi.<br>' +
        '• <em>Kiến trúc phủ sóng thay thế:</em> Kết hợp mạng vệ tinh quỹ đạo thấp <strong>LEO</strong> (độ trễ thấp &lt; 50 ms) để phủ vùng lõm sóng.</li>' +
        '</ol>',
      generalMethod: 'Với mọi câu hỏi phân tích thiết kế thực tế dựa trên Shannon: (1) Định lượng ngay trần $\\eta_{\\max} = \\log_2(1+\\mathrm{SNR})$; (2) Chỉ ra yếu tố nào làm giảm $S$, tăng $N_0$, hoặc hẹp $B$; (3) Đề xuất giải pháp theo 4 trục: <em>Băng thông $B$</em>, <em>Công suất/Ăng-ten/Relay ($S$)</em>, <em>Điều chế &amp; Mã hóa bền nhiễu (AMC/ECC)</em>, và <em>Kiến trúc mạng (LEO/backhaul)</em>.'
    },
    {
      id: 'es-tb-1-7', chapter: 1, sectionId: '1.5', typeId: 1, source: 'Giáo trình IT4593',
      title: 'BT 1.7: Cực đại hóa dung lượng Shannon theo băng thông $B\\in[B_{\\min}, B_{\\max}]$',
      prompt: 'Cho dung lượng kênh $R = B\\log_2\\left(1 + \\frac{S}{BN_0}\\right)$ với $B\\in[B_{\\min}, B_{\\max}]$. Xác định $B$ để $R$ đạt cực đại.',
      hint: 'Khảo sát đạo hàm $dR/dB$ hoặc tính đơn điệu của $x\\ln(1 + 1/x)$.',
      approach: 'Khi $B$ tăng, nhân tử ngoài $B$ tăng nhưng SNR bên trong $\\frac{S}{BN_0}$ lại giảm nên không thể đoán bằng mắt mà phải khảo sát dấu đạo hàm $R\'(B)$. Để gọn gàng, đặt ẩn phụ không thứ nguyên $u = \\frac{BN_0}{S} > 0$ và chứng minh hàm luôn đồng biến nghiêm ngặt trên $(0, \\infty)$.',
      solutionHtml:
        '<ol>' +
        '<li><strong>Bước 1 — Đổi biến không thứ nguyên:</strong> Đặt $u = \\frac{BN_0}{S} > 0 \\implies B = \\frac{S}{N_0}u$. Biểu thức dung lượng kênh trở thành: $$R(u) = \\frac{S}{N_0\\ln 2}\\cdot \\underbrace{u\\ln\\!\\left(1 + \\frac{1}{u}\\right)}_{f(u)}$$ Do hằng số $\\frac{S}{N_0\\ln 2} > 0$, việc tìm cực đại của $R(B)$ tương đương tìm cực đại của $f(u)$ trên $[u_{\\min}, u_{\\max}]$.</li>' +
        '<li><strong>Bước 2 — Tính đạo hàm bậc nhất của $f(u)$:</strong> $$f\'(u) = \\ln\\!\\left(1 + \\frac{1}{u}\\right) + u\\cdot\\frac{-1/u^2}{1 + 1/u} = \\ln\\!\\left(1 + \\frac{1}{u}\\right) - \\frac{1}{u + 1}$$</li>' +
        '<li><strong>Bước 3 — Chứng minh $f\'(u) > 0\\;\\forall u > 0$:</strong> Đặt $t = \\frac{1}{u} > 0$, ta có $\\frac{1}{u+1} = \\frac{t}{1+t}$. Xét $h(t) = \\ln(1+t) - \\frac{t}{1+t}$ với $t \\ge 0$:<br>• $h(0) = 0$.<br>• $h\'(t) = \\frac{1}{1+t} - \\frac{1}{(1+t)^2} = \\frac{t}{(1+t)^2} > 0\\;\\forall t > 0$.<br>Suy ra $h(t) > h(0) = 0\\;\\forall t > 0 \\implies f\'(u) > 0\\;\\forall u > 0$.</li>' +
        '<li><strong>Kết luận:</strong> Hàm $R(B)$ <strong>đồng biến nghiêm ngặt</strong> theo $B$ trên $[B_{\\min}, B_{\\max}]$, nên dung lượng kênh đạt cực đại tại biên trên <strong>$B^* = B_{\\max}$</strong>.</li>' +
        '</ol>',
      generalMethod: 'Để khảo sát cực trị của biểu thức Shannon có tham số $B$ ở cả ngoài lẫn trong $\\log_2$: (1) Chuẩn hóa ẩn không thứ nguyên $u = BN_0/S$; (2) Chuyển $\\log_2(\\cdot)$ sang $\\frac{\\ln(\\cdot)}{\\ln 2}$ để lấy đạo hàm sạch sẽ; (3) Áp dụng bất đẳng thức sơ cấp $\\ln(1+t) > \\frac{t}{1+t}$ (hoặc $\\ln(1+t) < t$) để xét dấu đạo hàm; (4) Kết luận cực trị tại biên nếu hàm đơn điệu.'
    },
    {
      id: 'es-tb-1-8', chapter: 1, sectionId: '1.5', typeId: 1, source: 'Giáo trình IT4593',
      title: 'BT 1.8: Giới hạn dung lượng Shannon khi $B\\to\\infty$ (Sửa gợi ý sách)',
      prompt: 'Cho $R = B\\log_2\\left(1 + \\frac{S}{BN_0}\\right)$ với công suất hữu hạn $S$. Tìm giới hạn của dung lượng kênh khi $B\\to\\infty$.<br><em>Gợi ý sách:</em> Dùng xấp xỉ $\\log_2(1+x)\\approx x\\log_2 e$ (sách ghi nhầm "$x$ đủ lớn", đúng phải là "$x$ đủ nhỏ").',
      hint: 'Khi $B\\to\\infty$ thì $x = \\frac{S}{BN_0} \\to 0$ (đủ nhỏ).',
      approach: 'Khi mở rộng băng thông $B \\to \\infty$ mà công suất phát $S$ giữ hữu hạn, biểu thức tạo ra dạng vô định $\\infty \\cdot 0$. Ta đặt biến nhỏ $x = \\frac{S}{BN_0} \\to 0^+$, dùng khai triển Taylor bậc 1 của $\\ln(1+x) \\approx x$ khi $x \\to 0$ (đồng thời đính chính lỗi in trong gợi ý giáo trình) để tìm giới hạn trần và suy ra giới hạn Shannon $-1.59\\;\\mathrm{dB}$.',
      solutionHtml:
        '<ol>' +
        '<li><strong>Bước 1 — Đính chính gợi ý &amp; đặt biến phụ:</strong> Đặt $x = \\frac{S}{BN_0}$. Khi $B \\to \\infty$ (với $S, N_0$ hữu hạn dương), ta có <strong>$x \\to 0^+$ ("$x$ đủ nhỏ")</strong>, không phải "$x$ đủ lớn" như bản in gợi ý giáo trình!</li>' +
        '<li><strong>Bước 2 — Khai triển Taylor bậc 1 khi $x \\to 0$:</strong> $$\\ln(1+x) = x - \\frac{x^2}{2} + \\dots \\approx x \\implies \\log_2(1+x) = \\frac{\\ln(1+x)}{\\ln 2} \\approx x\\log_2 e$$</li>' +
        '<li><strong>Bước 3 — Tính giới hạn:</strong> $$\\lim_{B\\to\\infty} R = \\lim_{B\\to\\infty} B\\cdot \\frac{S}{BN_0}\\log_2 e = \\frac{S}{N_0}\\log_2 e = \\frac{S}{N_0\\ln 2} \\approx \\mathbf{1.4427\\,\\frac{S}{N_0}\\;[\\mathrm{bps}]}$$</li>' +
        '<li><strong>Bước 4 — Hệ quả giới hạn Shannon tối thiểu:</strong> Để truyền tin tin cậy ở tốc độ $R_b \\le R_{\\max}$ (với $S = E_b R_b$), ta có: $$R_b \\le \\frac{E_b R_b}{N_0\\ln 2} \\implies \\frac{E_b}{N_0} \\ge \\ln 2 \\approx 0.6931 \\iff \\left(\\frac{E_b}{N_0}\\right)_{\\mathrm{dB}} \\ge 10\\log_{10}(\\ln 2) \\approx \\mathbf{-1.59\\;\\mathrm{dB}}$$</li>' +
        '</ol>',
      generalMethod: 'Khi tính giới hạn dạng $\\infty \\cdot \\log(1 + c/B)$ khi $B \\to \\infty$: (1) Đặt $x = c/B \\to 0^+$; (2) Dùng giới hạn cơ bản $\\lim_{x\\to 0}\\frac{\\ln(1+x)}{x} = 1$ (hoặc $\\log_2(1+x)\\sim x\\log_2 e$); (3) Triệt tiêu $B$ ở tử và mẫu để thu hằng số hữu hạn $\\frac{S}{N_0\\ln 2}$.'
    },

    // --- CHƯƠNG 2 (9 essays) ---
    {
      id: 'es-tb-2-1', chapter: 2, sectionId: '2.1', typeId: 1, source: 'Giáo trình IT4593',
      title: 'BT 2.1: Phân biệt Tín hiệu liên tục, rời rạc, tương tự và số',
      prompt: 'Phân biệt các khái niệm tín hiệu liên tục, tín hiệu rời rạc (trong miền thời gian) với tín hiệu tương tự – tín hiệu số.',
      hint: 'Xét đồng thời hai trục: trục thời gian (biến độc lập) và trục biên độ (giá trị hàm).',
      approach: 'Đây là câu hỏi phân biệt khái niệm hay bị nhầm nhất ở Chương 1–2 (cũng thường ra trong trắc nghiệm kiểu CK 2021.1 Q1 &amp; Quiz Ch.1 Q11). Hướng làm tốt nhất là tách độc lập hai trục: <strong>trục thời gian (miền xác định $t$)</strong> và <strong>trục biên độ (miền giá trị $x$)</strong>, rồi lập bảng ma trận $2\\times 2$ kèm ví dụ.',
      solutionHtml:
        '<ol>' +
        '<li><strong>Cặp 1 — Xét theo trục thời gian (biến độc lập):</strong><br>' +
        '• <em>Tín hiệu liên tục theo thời gian (continuous-time):</em> xác định tại mọi $t\\in\\mathbb{R}$ (VD: $x(t)=\\cos(2\\pi f t)$).<br>' +
        '• <em>Tín hiệu rời rạc theo thời gian (discrete-time):</em> chỉ xác định tại các mốc rời rạc $t=nT_s$ ($n\\in\\mathbb{Z}$) — là kết quả <strong>ngay sau bước Lấy mẫu</strong>.</li>' +
        '<li><strong>Cặp 2 — Xét theo trục biên độ (giá trị hàm):</strong><br>' +
        '• <em>Tín hiệu tương tự (analog):</em> biên độ nhận vô hạn giá trị liên tục trong một khoảng thực.<br>' +
        '• <em>Tín hiệu số (digital):</em> biên độ chỉ nhận một tập <strong>hữu hạn mức rời rạc</strong> (và trong truyền thông số thường rời rạc cả thời gian sau khi Lấy mẫu + Lượng tử hóa).</li>' +
        '<li><strong>Bảng tổng kết $2\\times 2$:</strong> (1) Liên tục $t$ + liên tục biên độ = <em>Analog</em>; (2) Liên tục $t$ + rời rạc biên độ = <em>Lượng tử hóa liên tục thời gian</em>; (3) Rời rạc $t$ + liên tục biên độ = <em>Rời rạc (Discrete-time)</em>; (4) Rời rạc $t$ + rời rạc biên độ = <em>Số (Digital)</em>.</li>' +
        '</ol>',
      generalMethod: 'Mỗi khi phân loại 4 khái niệm này (kể cả trên đồ thị 4 hình như CK 2021.1 Q1): luôn đặt 2 câu hỏi độc lập — <em>(1) Trục hoành nét liền hay từng vạch chấm?</em> và <em>(2) Trục tung tự do hay bị kẹp đúng các mức lưới hữu hạn?</em>'
    },
    {
      id: 'es-tb-2-2', chapter: 2, sectionId: '2.5', typeId: 2, source: 'Giáo trình IT4593',
      title: 'BT 2.2: Phân loại 4 tín hiệu theo 5 tiêu chí',
      prompt: 'Phân loại theo 5 tiêu chí đã học: 1) Nhiệt độ đo mỗi phút trong ngày; 2) $x(t)=\\sin(2\\pi t)$; 3) Chuỗi nhịp tim từ cảm biến; 4) Dữ liệu nhị phân $x[n]=\\{0,1,0,1,\\dots\\}$.',
      hint: 'Kiểm tra từng cặp: liên tục/rời rạc, tương tự/số, tuần hoàn/không, năng lượng/công suất, tất định/ngẫu nhiên.',
      approach: 'Đề bài kiểm tra khả năng vận dụng đồng thời đủ 5 tiêu chí phân loại của Chương 2. Thay vì trả lời rời rạc, ta lập thành danh sách chuẩn 5 mục cho từng tín hiệu và chỉ rõ căn cứ toán học/vật lý (chu kỳ $T_0$ hay $N$, năng lượng $E$ hay công suất $P$).',
      solutionHtml:
        '<ol>' +
        '<li><strong>Nhiệt độ đo mỗi phút trong ngày:</strong> (a) <em>Rời rạc theo thời gian</em> ($T_s = 60\\;\\mathrm{s}$); (b) <em>Tương tự</em> (nếu đọc giá trị thực chưa lượng tử) hoặc <em>Số</em> (nếu nhiệt kế số làm tròn $0.1^\\circ\\mathrm{C}$); (c) <em>Không tuần hoàn</em>; (d) <em>Năng lượng</em> (nếu chỉ đo hữu hạn 1440 mẫu trong 1 ngày); (e) <em>Ngẫu nhiên</em>.</li>' +
        '<li><strong>$x(t) = \\sin(2\\pi t)$:</strong> (a) <em>Liên tục</em> ($t\\in\\mathbb{R}$); (b) <em>Tương tự</em> (giá trị trong $[-1,1]$); (c) <em>Tuần hoàn</em> với chu kỳ cơ bản $T_0 = 2\\pi/(2\\pi) = 1\\;\\mathrm{s}$; (d) <em>Công suất</em> ($P = 1^2/2 = 0.5$, $E = \\infty$); (e) <em>Tất định</em>.</li>' +
        '<li><strong>Chuỗi nhịp tim từ cảm biến:</strong> (a) <em>Liên tục</em> (tín hiệu sinh học thô) hoặc <em>Rời rạc</em> (sau ADC); (b) <em>Tương tự</em> (chưa lượng tử) hoặc <em>Số</em> (sau lượng tử); (c) <em>Không tuần hoàn chặt</em> (chỉ gần tuần hoàn do nhịp tim biến thiên); (d) <em>Năng lượng</em> (hữu hạn thời gian đo) hoặc <em>Công suất</em> (mô hình hóa kéo dài vô hạn); (e) <em>Ngẫu nhiên</em>.</li>' +
        '<li><strong>$x[n] = \\{0, 1, 0, 1, \\dots\\}$:</strong> (a) <em>Rời rạc</em>; (b) <em>Số</em> (chỉ nhận tập hữu hạn $\\{0, 1\\}$); (c) <em>Tuần hoàn</em> với chu kỳ cơ bản $N = 2$; (d) <em>Công suất</em> ($P = \\frac{1}{2}(0^2 + 1^2) = 0.5$, $E = \\infty$); (e) <em>Tất định</em> (biết quy luật luân phiên).</li>' +
        '</ol>',
      generalMethod: 'Khi phân loại bất kỳ tín hiệu nào theo 5 tiêu chí Chương 2, hãy duyệt đúng checklist: (1) Miền $t$ liên tục hay rời rạc? (2) Giá trị biên độ vô hạn hay hữu hạn mức? (3) Có lặp lại $x(t+T_0)=x(t)$ (hay $x[n+N]=x[n]$) không? (4) $0&lt;E&lt;\\infty$ hay $0&lt;P&lt;\\infty$ hay không thuộc cả hai? (5) Có công thức xác định trước không?'
    },
    {
      id: 'es-tb-2-3', chapter: 2, sectionId: '2.8', typeId: 2, source: 'Giáo trình IT4593',
      title: 'BT 2.3: Phép biến đổi dịch thời gian, co giãn và đảo trục hàm $\\mathrm{rect}$',
      prompt: 'Cho $x(t)=1$ trên $[-1, 1]$ và $0$ ngoài đoạn đó. Mô tả: 1) $x(t-1)$; 2) $x(2t)$; 3) $x(-t+1)$.',
      hint: 'Giải bất phương trình $-1 \\le \\text{biểu thức} \\le 1$.',
      approach: 'Hàm $x(\\tau)$ bằng $1$ khi và chỉ khi $\\tau \\in [-1, 1]$. Với mọi phép biến đổi dạng $y(t) = x(at + b)$, cách an toàn và không bao giờ nhầm thứ tự dịch/co/lật là áp dụng <strong>quy tắc 2 điểm mút</strong> (Mục 2.8): thay $\\tau = at + b$ thẳng vào bất phương trình $-1 \\le at + b \\le 1$ rồi giải tìm $t$!',
      solutionHtml:
        '<ol>' +
        '<li><strong>$y_1(t) = x(t - 1)$:</strong> Giải $-1 \\le t - 1 \\le 1 \\iff \\mathbf{0 \\le t \\le 2}$.<br><em>Ý nghĩa:</em> Xung chữ nhật cao $1$ rộng $2$ bị <strong>dịch sang phải $1$ đơn vị</strong> (từ $[-1,1]$ sang $[0,2]$). Năng lượng giữ nguyên $E_1 = E_x = 2$.</li>' +
        '<li><strong>$y_2(t) = x(2t)$:</strong> Giải $-1 \\le 2t \\le 1 \\iff \\mathbf{-0.5 \\le t \\le 0.5}$.<br><em>Ý nghĩa:</em> Xung cao $1$ bị <strong>nén thời gian $2$ lần</strong> (độ rộng giảm còn $1$). Năng lượng giảm $2$ lần: $E_2 = E_x/|2| = 1$.</li>' +
        '<li><strong>$y_3(t) = x(-t + 1)$:</strong> Giải $-1 \\le -t + 1 \\le 1 \\iff -2 \\le -t \\le 0 \\iff \\mathbf{0 \\le t \\le 2}$ (nhớ đổi chiều bất đẳng thức khi nhân $-1$!).<br><em>Ý nghĩa:</em> Đảo trục quanh gốc ($x(-t)$) rồi dịch phải $1$ đơn vị ($x(-(t-1))$). Vì $\\mathrm{rect}$ là hàm chẵn nên kết quả trùng $[0, 2]$. Năng lượng $E_3 = E_x/|-1| = 2$.</li>' +
        '</ol>',
      generalMethod: 'Với mọi bài vẽ/mô tả $y(t) = x(at + b)$: tuyệt đối không đoán mò "dịch trước hay co trước"! Chỉ cần giải trực tiếp $t_k = (\\tau_k - b)/a$ cho từng điểm mút/điểm gãy $\\tau_k$ của đồ thị gốc $x(\\tau)$, giữ nguyên tung độ và nối lại theo đúng thứ tự.'
    },
    {
      id: 'es-tb-2-4', chapter: 2, sectionId: '2.1', typeId: 1, source: 'Giáo trình IT4593',
      title: 'BT 2.4: Tần số lấy mẫu Nyquist và hiện tượng Aliasing ($f_{\\max}=6\\;\\mathrm{kHz}$)',
      prompt: 'Tín hiệu $x(t)$ có $f_{\\max}=6\\;\\mathrm{kHz}$. 1) Tần số lấy mẫu tối thiểu Nyquist là bao nhiêu? 2) Điều gì xảy ra nếu lấy mẫu ở $f_s=8\\;\\mathrm{kHz}$ và $f_s=4\\;\\mathrm{kHz}$?',
      hint: 'So sánh $f_s$ với $2f_{\\max}=12\\;\\mathrm{kHz}$.',
      approach: 'Bài toán kiểm tra trực tiếp Định lý lấy mẫu Nyquist–Shannon và hiện tượng gập phổ (aliasing) ở Mục 2.1. Ta tính ngưỡng $f_N = 2f_{\\max}$ trước, rồi kiểm tra sự chồng lấn của các bản sao phổ $X(f - kf_s)$ trong miền tần số khi $f_s$ nhỏ hơn $f_N$.',
      solutionHtml:
        '<ol>' +
        '<li><strong>Tần số lấy mẫu tối thiểu Nyquist:</strong> Theo định lý Nyquist–Shannon, để không xảy ra chồng phổ: $$f_{s,\\min} = f_N = 2f_{\\max} = 2 \\times 6\\;\\mathrm{kHz} = \\mathbf{12\\;[\\mathrm{kHz}]}$$</li>' +
        '<li><strong>Trường hợp $f_s = 8\\;\\mathrm{kHz} &lt; 12\\;\\mathrm{kHz}$:</strong> Chắc chắn xảy ra <strong>chồng phổ (aliasing)</strong>! Phổ gốc nằm trên $[-6, 6]\\;\\mathrm{kHz}$, bản sao $k=+1$ nằm trên $[8-6,\\ 8+6] = [2, 14]\\;\\mathrm{kHz}$, đè chồng lên dải $[2, 6]\\;\\mathrm{kHz}$ của phổ gốc. Tần số biên $6\\;\\mathrm{kHz}$ bị gập vào $[0, f_s/2]=[0, 4]\\;\\mathrm{kHz}$ thành $f_{\\mathrm{alias}} = |6 - 8| = \\mathbf{2\\;\\mathrm{kHz}}$.</li>' +
        '<li><strong>Trường hợp $f_s = 4\\;\\mathrm{kHz} &lt; 12\\;\\mathrm{kHz}$:</strong> Aliasing còn nặng hơn nữa! Bản sao $k=+1$ nằm trên $[-2, 10]\\;\\mathrm{kHz}$ và $k=-1$ trên $[-10, 2]\\;\\mathrm{kHz}$ chồng kín toàn bộ phổ gốc $[-6, 6]\\;\\mathrm{kHz}$. Thành phần $6\\;\\mathrm{kHz}$ bị gập vào $[0, 2]\\;\\mathrm{kHz}$ thành $f_{\\mathrm{alias}} = |6 - 4| = \\mathbf{2\\;\\mathrm{kHz}}$ (mất hoàn toàn khả năng khôi phục tín hiệu gốc).</li>' +
        '</ol>',
      generalMethod: 'Khi xét lấy mẫu tín hiệu băng giới hạn $f_{\\max}$ ở tần số $f_s$: (1) So sánh $f_s$ với $2f_{\\max}$; (2) Nếu $f_s &lt; 2f_{\\max}$, vẽ nhanh phổ gốc $[-f_{\\max}, f_{\\max}]$ và bản sao dịch $[f_s-f_{\\max}, f_s+f_{\\max}]$ để chỉ ra khoảng chồng $[f_s-f_{\\max}, f_{\\max}]$; (3) Tần số gập của vạch $f_0$ là giá trị duy nhất thuộc $[0, f_s/2]$ của $|f_0 - kf_s|$ ($k\\in\\mathbb{Z}$).'
    },
    {
      id: 'es-tb-2-5', chapter: 2, sectionId: '2.6', typeId: 2, source: 'Giáo trình IT4593',
      title: 'BT 2.5: So sánh tín hiệu công suất và tín hiệu năng lượng',
      prompt: 'Giải thích sự khác nhau giữa tín hiệu công suất và tín hiệu năng lượng. Cho ví dụ minh họa cụ thể cho từng loại.',
      hint: 'Xét $E_g$ và $P_g$ trên toàn trục $(-\\infty, +\\infty)$.',
      approach: 'Theo Mục 2.6, bản chất khác biệt nằm ở việc tích phân năng lượng trên toàn trục $(-\\infty, +\\infty)$ có hội tụ hay không. Để câu trả lời chặt chẽ và đầy đủ, cần nêu định nghĩa $E_g, P_g$, tính loại trừ nhau, sự tồn tại của lớp tín hiệu <em>không thuộc cả hai</em> và ví dụ kèm kết quả tính cụ thể.',
      solutionHtml:
        '<ol>' +
        '<li><strong>Tín hiệu năng lượng:</strong> Thỏa $0 &lt; E_g = \\int_{-\\infty}^{\\infty} |g(t)|^2\\,dt &lt; \\infty$, khi đó công suất trung bình <strong>luôn bằng $0$</strong> ($P_g = 0$). Thường là các xung tồn tại hữu hạn thời gian hoặc suy giảm nhanh về $0$ khi $|t|\\to\\infty$.<br><em>Ví dụ:</em> Xung chữ nhật $A P_T(t)$ ($E = A^2 T$), hàm mũ tắt $A e^{-at}u(t)$ ($E = A^2/(2a)$), xung $\\mathrm{sinc}(t/T)$ ($E = T$).</li>' +
        '<li><strong>Tín hiệu công suất:</strong> Thỏa $0 &lt; P_g = \\lim_{T\\to\\infty}\\frac{1}{T}\\int_{-T/2}^{T/2} |g(t)|^2\\,dt &lt; \\infty$, khi đó năng lượng toàn phần <strong>luôn bằng $+\\infty$</strong> ($E_g = \\infty$). Thường là các tín hiệu tuần hoàn kéo dài vô hạn, hằng số khác $0$, hoặc quá trình ngẫu nhiên dừng.<br><em>Ví dụ:</em> $A\\cos(2\\pi f_0 t+\\theta)$ ($P=A^2/2$), $Ae^{j2\\pi f_0 t}$ ($P=A^2$), nhiễu trắng trong băng $B$ ($P=N_0 B$).</li>' +
        '<li><strong>Lưu ý quan trọng:</strong> Hai lớp này hoàn toàn <strong>rời nhau</strong> (không có tín hiệu nào vừa là năng lượng vừa là công suất) và <strong>không phủ kín</strong> mọi tín hiệu (VD $g(t)=t$ hay $e^t u(t)$ có $E=P=\\infty$; $g(t)\\equiv 0$ có $E=P=0$).</li>' +
        '</ol>',
      generalMethod: 'Khi so sánh 2 khái niệm phân loại tín hiệu trong bài thi tự luận: luôn nêu đủ 4 ý — (1) Định nghĩa công thức; (2) Giá trị độ đo còn lại ($P=0$ hoặc $E=\\infty$); (3) Quan hệ tập hợp (rời nhau + có phần tử không thuộc cả hai); (4) Ví dụ minh họa có tính số cụ thể.'
    },
    {
      id: 'es-tb-2-6', chapter: 2, sectionId: '2.7', typeId: 2, source: 'Giáo trình IT4593',
      title: 'BT 2.6: Tính tất định khi cộng nhiễu trắng vào hàm sin',
      prompt: 'Tín hiệu $x(t)=\\cos(2\\pi t)$ là tất định. Nếu cộng thêm nhiễu trắng $n(t)$ để tạo $y(t)=\\cos(2\\pi t)+n(t)$ thì $y(t)$ có còn tất định không? Giải thích.',
      hint: 'Tổng của tín hiệu tất định và quá trình ngẫu nhiên là một quá trình ngẫu nhiên.',
      approach: 'Phân tích bản chất của $y(t)$ theo định nghĩa tín hiệu tất định và quá trình ngẫu nhiên ở Mục 2.7: một tín hiệu chỉ là tất định nếu biết chính xác giá trị tại mọi thời điểm $t$. Khi cộng thêm thành phần ngẫu nhiên không biết trước $n(t)$, ta xét các đặc trưng thống kê của $y(t)$ (kỳ vọng và phương sai).',
      solutionHtml:
        '<ol>' +
        '<li><strong>Kết luận:</strong> $y(t) = \\cos(2\\pi t) + n(t)$ <strong>KHÔNG còn là tín hiệu tất định</strong> mà trở thành một <strong>quá trình ngẫu nhiên</strong>.</li>' +
        '<li><strong>Giải thích:</strong> Tại mỗi thời điểm $t$ cố định, dù $\\cos(2\\pi t)$ là một hằng số biết trước, $n(t)$ là biến ngẫu nhiên không thể dự đoán chính xác giá trị tức thời. Do đó $y(t)$ chỉ có thể mô tả thông qua phân bố xác suất và các mô-men thống kê (ví dụ với $n(t)\\sim\\mathcal{N}(0, \\sigma^2)$): $$\\mathbb{E}[y(t)] = \\cos(2\\pi t), \\qquad \\mathrm{Var}(y(t)) = \\mathrm{Var}(n(t)) = \\sigma^2$$ (cụ thể $y(t) \\sim \\mathcal{N}(\\cos(2\\pi t),\\, \\sigma^2)$).</li>' +
        '<li><strong>Nhận xét thêm:</strong> Vì kỳ vọng $\\mathbb{E}[y(t)] = \\cos(2\\pi t)$ phụ thuộc vào $t$, quá trình $y(t)$ cũng <em>không phải</em> là quá trình dừng rộng (WSS).</li>' +
        '</ol>',
      generalMethod: 'Khi xét tổng $Y(t) = s(t) + n(t)$ giữa tín hiệu tất định và nhiễu ngẫu nhiên: (1) $Y(t)$ luôn là quá trình ngẫu nhiên; (2) Kỳ vọng dịch theo $s(t)$: $\\mu_Y(t) = s(t) + \\mu_n$; (3) Phương sai không đổi: $\\sigma_Y^2 = \\sigma_n^2$; (4) Nếu $s(t)$ thay đổi theo $t$ thì $Y(t)$ không dừng.'
    },
    {
      id: 'es-tb-2-7', chapter: 2, sectionId: '2.6', typeId: 2, source: 'Giáo trình IT4593',
      title: 'BT 2.7: Kiểm tra và tính năng lượng của $x(t)=Ae^{-at}u(t)$',
      prompt: 'Xét $x(t)=Ae^{-at}$ ($t>0,\\ A>0,\\ a>0$; bằng $0$ khi $t\\le 0$). Hãy kiểm tra đây là tín hiệu năng lượng hay công suất và tính giá trị tương ứng.',
      hint: 'Tính $E = \\int_0^\\infty A^2 e^{-2at}\\,dt$.',
      approach: 'Hàm mũ tắt $Ae^{-at}u(t)$ ($a>0$) suy giảm rất nhanh về $0$ khi $t\\to\\infty$ nên dự đoán ngay là <strong>tín hiệu năng lượng</strong>. Ta tính trực tiếp tích phân $E_x = \\int_{-\\infty}^{\\infty} |x(t)|^2\\,dt$ (cẩn thận nhân $2$ trên số mũ khi bình phương!), kiểm tra tính hữu hạn dương rồi kết luận $P_x = 0$.',
      solutionHtml:
        '<ol>' +
        '<li><strong>Bước 1 — Thiết lập tích phân năng lượng:</strong> Vì $x(t) = 0$ khi $t\\le 0$: $$E_x = \\int_{-\\infty}^{\\infty} |x(t)|^2\\,dt = \\int_0^{\\infty} \\left(A e^{-at}\\right)^2\\,dt = A^2\\int_0^{\\infty} e^{-2at}\\,dt$$</li>' +
        '<li><strong>Bước 2 — Tính nguyên hàm và thế cận (nhờ $a > 0 \\implies e^{-2at}\\to 0$ khi $t\\to\\infty$):</strong> $$E_x = A^2\\left[-\\frac{1}{2a}e^{-2at}\\right]_0^{\\infty} = A^2\\left(0 - \\left(-\\frac{1}{2a}\\right)\\right) = \\mathbf{\\frac{A^2}{2a}}$$</li>' +
        '<li><strong>Bước 3 — Kết luận phân loại:</strong> Vì $A>0, a>0$, ta có $0 &lt; E_x = \\frac{A^2}{2a} &lt; \\infty$ nên $P_x = \\lim_{T\\to\\infty}\\frac{E_x}{T} = 0$. Vậy $x(t)$ là <strong>tín hiệu năng lượng</strong> với $E_x = \\frac{A^2}{2a}$.</li>' +
        '</ol>',
      generalMethod: 'Với mọi tín hiệu dạng hàm mũ $Ae^{-a|t|}$ hoặc $Ae^{-at}u(t)$ ($a>0$): luôn nhớ (1) Bình phương cả $A$ lẫn số mũ ($e^{-2at}$); (2) Với 1 phía ($t>0$) được $E = \\frac{A^2}{2a}$; (3) Với 2 phía ($t\\in\\mathbb{R}$) nhân đôi được $E = \\frac{A^2}{a}$; (4) Nếu $a \\le 0$ thì năng lượng phân kỳ tới $\\infty$!'
    },
    {
      id: 'es-tb-2-8', chapter: 2, sectionId: '2.1', typeId: 1, source: 'Giáo trình IT4593',
      title: 'BT 2.8: Quy trình ADC → Lưu trữ số → DAC trong ứng dụng ghi âm tiếng nói',
      prompt: 'Mô tả quá trình chuyển đổi tín hiệu tiếng nói từ analog $\\to$ số $\\to$ lưu trữ $\\to$ phát lại (digital $\\to$ analog), liên hệ các khái niệm đã học.',
      hint: 'Tiếng nói thoại thường giới hạn $\\le 3.4\\text{–}4\\;\\mathrm{kHz} \\implies f_s = 8\\;\\mathrm{kHz}$.',
      approach: 'Câu hỏi liên kết trực tiếp chuỗi kiến thức số hóa (Mục 1.3), lấy mẫu Nyquist (Mục 2.1) và tái tạo tín hiệu bằng LPF vào một hệ thống thực tế quen thuộc (ghi âm thoại / chuẩn PCM). Ta mô tả rõ từng khối nối tiếp và lồng ghép con số kỹ thuật thực tế ($4\\;\\mathrm{kHz}$, $8\\;\\mathrm{kHz}$, $8\\;\\mathrm{bit}$, $64\\;\\mathrm{kbps}$).',
      solutionHtml:
        '<ol>' +
        '<li><strong>Thu nhận (Input Transducer):</strong> Micro biến dao động áp suất sóng âm thành điện áp tương tự liên tục theo thời gian và biên độ.</li>' +
        '<li><strong>Lọc chống chồng phổ (Anti-aliasing LPF):</strong> Cắt bỏ các tần số cao hơn $f_{\\max} \\approx 4\\;\\mathrm{kHz}$ (dải thoại hữu ích) để đảm bảo bước lấy mẫu sau đó không bị aliasing.</li>' +
        '<li><strong>Chuyển đổi tương tự – số (ADC — 3 bước số hóa):</strong><br>' +
        '• <em>Lấy mẫu (Sampling):</em> Theo Nyquist, lấy mẫu ở $f_s = 2\\times 4\\;\\mathrm{kHz} = 8\\;\\mathrm{kHz}$ ($T_s = 125\\;\\mu\\mathrm{s}$) thu tín hiệu rời rạc thời gian.<br>' +
        '• <em>Lượng tử hóa (Quantization):</em> Làm tròn biên độ về $L = 2^8 = 256$ mức rời rạc ($\\Delta = B/256$, nhiễu $\\sigma_q^2 = \\Delta^2/12$).<br>' +
        '• <em>Mã hóa (Encoding):</em> Biểu diễn mỗi mức bằng từ mã nhị phân $8$ bit $\\implies$ tốc độ bit $R_b = 8\\times 8000 = 64\\;\\mathrm{kbps}$ (chuẩn PCM G.711).</li>' +
        '<li><strong>Lưu trữ / Nén số:</strong> Lưu chuỗi bit trên bộ nhớ (hoặc nén MP3/AAC — mã hóa nguồn để giảm dung lượng).</li>' +
        '<li><strong>Phát lại (DAC &amp; Tái tạo):</strong> Giải mã bit thành các xung/bậc thang biên độ (DAC), đưa qua <em>bộ lọc thông thấp tái tạo (reconstruction LPF)</em> cắt tần số $&gt; 4\\;\\mathrm{kHz}$ để làm mượt thành tín hiệu điện tương tự, rồi cấp ra loa (Output Transducer) phát lại âm thanh.</li>' +
        '</ol>',
      generalMethod: 'Khi mô tả bất kỳ quy trình ADC → xử lý/lưu trữ → DAC thực tế nào: luôn nhắc đủ 5 mắt xích cốt lõi — <em>Transducer vào → Anti-aliasing LPF → (Lấy mẫu, Lượng tử hóa, Mã hóa) → Lưu trữ/Truyền dẫn số → DAC + Reconstruction LPF + Transducer ra</em> — kèm thông số Nyquist minh họa.'
    },
    {
      id: 'es-tb-2-9', chapter: 2, sectionId: '2.6', typeId: 2, source: 'Giáo trình IT4593',
      title: 'BT 2.9: Chứng minh hai mệnh đề liên hệ giữa $E_x$ hữu hạn và $P_x$',
      prompt: 'Chứng minh: a) Nếu năng lượng của $x(t)$ hữu hạn thì công suất trung bình bằng $0$. b) Nếu công suất trung bình khác $0$ thì năng lượng vô hạn.',
      hint: 'Từ định nghĩa $P_x = \\lim_{T\\to\\infty} \\frac{1}{T}\\int_{-T/2}^{T/2} |x(t)|^2 dt \\le \\lim_{T\\to\\infty} \\frac{E_x}{T}$.',
      approach: 'Đây là chứng minh nền tảng giải thích vì sao tập tín hiệu năng lượng và tập tín hiệu công suất rời nhau (Mục 2.6). Câu (a) dùng tính không âm của $|x(t)|^2$ và nguyên lý kẹp giới hạn; câu (b) suy trực tiếp bằng mệnh đề phản đảo logic của câu (a).',
      solutionHtml:
        '<ol>' +
        '<li><strong>Câu a) Giả thiết $E_x = \\int_{-\\infty}^{\\infty} |x(t)|^2\\,dt &lt; \\infty$ (hữu hạn):</strong><br>' +
        'Vì $|x(t)|^2 \\ge 0$ với mọi $t\\in\\mathbb{R}$ nên với mọi $T &gt; 0$, tích phân trên đoạn con $[-T/2, T/2]$ luôn bị chặn trên bởi tích phân toàn trục: $$0 \\le \\int_{-T/2}^{T/2} |x(t)|^2\\,dt \\le \\int_{-\\infty}^{\\infty} |x(t)|^2\\,dt = E_x$$ ' +
        'Chia cả ba vế cho $T &gt; 0$: $$0 \\le \\frac{1}{T}\\int_{-T/2}^{T/2} |x(t)|^2\\,dt \\le \\frac{E_x}{T}$$ ' +
        'Cho $T \\to +\\infty$, vì $E_x$ là hằng số hữu hạn nên $\\lim_{T\\to\\infty}\\frac{E_x}{T} = 0$. Theo nguyên lý kẹp: $$P_x = \\lim_{T\\to\\infty}\\frac{1}{T}\\int_{-T/2}^{T/2} |x(t)|^2\\,dt = \\mathbf{0}$$</li>' +
        '<li><strong>Câu b) Giả thiết $P_x \\neq 0$ (chú ý $P_x &gt; 0$ hoặc $P_x = +\\infty$):</strong><br>' +
        'Ta chứng minh bằng phản chứng (hay mệnh đề phản đảo của câu a): Giả sử ngược lại rằng $E_x &lt; \\infty$. Áp dụng ngay kết quả câu (a), ta buộc phải có $P_x = 0$ — mâu thuẫn với giả thiết $P_x \\neq 0$! Do đó $E_x$ không thể hữu hạn, tức <strong>$E_x = +\\infty$</strong>.</li>' +
        '</ol>',
      generalMethod: 'Khi chứng minh tính loại trừ $P \\implies Q$ và $\\neg Q \\implies \\neg P$: chứng minh trực tiếp chiều thuận bằng bất đẳng thức kẹp từ định nghĩa tích phân, rồi dùng phép <em>phản đảo</em> (chỉ 2 dòng!) cho chiều còn lại để bài trình bày ngắn gọn, chặt chẽ tuyệt đối.'
    },

    // --- CHƯƠNG 3 (7 essays) ---
    {
      id: 'es-tb-3-1', chapter: 3, sectionId: '3.6', typeId: 3, source: 'Giáo trình IT4593',
      title: 'BT 3.1: Gán nhãn & Vẽ sóng 4-PAM cho $\\mathbf{u}_T=(10011100\\dots)$ ($R_b=1\\;\\mathrm{Mbps}$)',
      prompt: 'Cho $\\mathbf{u}_T=(10011100\\dots)$, $R_b=1\\;\\mathrm{Mbps}$ và $\\mathcal{M}=\\{s_1=-3P_T(t),\\ s_2=-P_T(t),\\ s_3=P_T(t),\\ s_4=3P_T(t)\\}$. a) Định nghĩa $\\mathbb{H}_k$ và gán nhãn. b) Vẽ dạng sóng $s(t)$.',
      hint: '$k=2, T_b=1\\;\\mu\\mathrm{s} \\implies T=2\\;\\mu\\mathrm{s}$.',
      approach: 'Chùm $\\mathcal{M}$ có $m=4$ xung băng cơ sở 4-PAM, do đó mỗi ký hiệu mang $k=\\log_2 4=2$ bit và chiếm $T = 2T_b$. Theo Mục 3.6 &amp; 8.3, ta ưu tiên <strong>gán nhãn Gray</strong> (`00, 01, 11, 10`) dọc theo trục biên độ tăng dần để tối ưu BER, sau đó chia chuỗi bit đầu vào thành từng cặp 2 bit để dựng dạng sóng $s(t)$.',
      solutionHtml:
        '<ol>' +
        '<li><strong>a) Thông số, không gian Hamming &amp; gán nhãn Gray:</strong><br>' +
        '• Bản số $m = |\\mathcal{M}| = 4 = 2^2 \\implies k = 2$ bit/ký hiệu.<br>' +
        '• Thời gian 1 bit: $T_b = \\frac{1}{R_b} = 1\\;\\mu\\mathrm{s} \\implies$ chu kỳ ký hiệu $T = k T_b = 2\\;\\mu\\mathrm{s}$ ($R_s = 0.5\\;\\mathrm{Mbaud}$).<br>' +
        '• Không gian Hamming: $\\mathbb{H}_2 = \\{(0,0),\\ (0,1),\\ (1,0),\\ (1,1)\\}$.<br>' +
        '• Song ánh gán nhãn Gray $e:\\mathbb{H}_2 \\leftrightarrow \\mathcal{M}$ (hai mức kề nhau chỉ khác $1$ bit):<br>' +
        '&nbsp;&nbsp;<code>00</code> $\\leftrightarrow s_1(t) = -3P_T(t)$;&nbsp; <code>01</code> $\\leftrightarrow s_2(t) = -P_T(t)$;&nbsp; <code>11</code> $\\leftrightarrow s_3(t) = +P_T(t)$;&nbsp; <code>10</code> $\\leftrightarrow s_4(t) = +3P_T(t)$.</li>' +
        '<li><strong>b) Mô tả vẽ dạng sóng $s(t) = \\sum_{n=0}^{3} e(\\mathbf{u}_T[n])(t - nT)$:</strong><br>' +
        'Chia chuỗi bit thành 4 cặp: $(10),\\ (01),\\ (11),\\ (00)$:<br>' +
        '• $[0,\\ 2\\;\\mu\\mathrm{s})$: cặp <code>10</code> $\\implies$ mức biên độ <strong>$+3$</strong>.<br>' +
        '• $[2\\;\\mu\\mathrm{s},\\ 4\\;\\mu\\mathrm{s})$: cặp <code>01</code> $\\implies$ mức biên độ <strong>$-1$</strong>.<br>' +
        '• $[4\\;\\mu\\mathrm{s},\\ 6\\;\\mu\\mathrm{s})$: cặp <code>11</code> $\\implies$ mức biên độ <strong>$+1$</strong>.<br>' +
        '• $[6\\;\\mu\\mathrm{s},\\ 8\\;\\mu\\mathrm{s})$: cặp <code>00</code> $\\implies$ mức biên độ <strong>$-3$</strong>.</li>' +
        '</ol>',
      generalMethod: 'Quy trình chuẩn cho mọi bài gán nhãn &amp; vẽ sóng $m$-PAM: (1) Tính $k=\\log_2 m$, $T_b=1/R_b$, $T=kT_b$; (2) Sắp xếp $m$ mức theo thứ tự biên độ tăng dần và gán mã Gray phản xạ; (3) Nhóm chuỗi bit thành từng cụm $k$ bit; (4) Vẽ bậc thang giữ mức trên từng đoạn $[nT, (n+1)T)$ và ghi rõ mốc thời gian + giá trị biên độ trên hai trục.'
    },
    {
      id: 'es-tb-3-2', chapter: 3, sectionId: '3.8', typeId: 3, source: 'Giáo trình IT4593',
      title: 'BT 3.2: Gán nhãn & Vẽ sóng 4-PSK ($f_0=1\\;\\mathrm{MHz},\\ R_b=1\\;\\mathrm{Mbps}$)',
      prompt: 'Cho $\\mathbf{u}_T=(10011100\\dots)$, $R_b=1\\;\\mathrm{Mbps}$, $\\mathcal{M}=\\{VP_T\\cos(2\\pi f_0 t),\\ VP_T\\sin(2\\pi f_0 t),\\ -VP_T\\cos(2\\pi f_0 t),\\ -VP_T\\sin(2\\pi f_0 t)\\}$ với $f_0=1\\;\\mathrm{MHz}$. a) Gán nhãn. b) Dạng sóng $s(t)$.',
      hint: 'Mỗi ký hiệu kéo dài $T=2\\;\\mu\\mathrm{s}$ chứa $f_0 T = 2$ chu kỳ sóng mang.',
      approach: 'Đây là điều chế 4-PSK (QPSK) đặt 4 pha ở $0,\\ -\\pi/2,\\ \\pi,\\ +\\pi/2$. Ta cần quy đổi cả 4 hàm về dạng chuẩn $VP_T(t)\\cos(2\\pi f_0 t + \\phi_i)$ để thấy rõ thứ tự vòng tròn pha, gán nhãn Gray quanh vòng tròn, tính số chu kỳ sóng mang $f_0 T$ trong 1 ký hiệu, rồi mô tả chính xác điểm bắt đầu và bước nhảy pha tại mỗi mốc $nT$.',
      solutionHtml:
        '<ol>' +
        '<li><strong>a) Thông số &amp; gán nhãn Gray theo vòng pha:</strong><br>' +
        '• $m=4 \\implies k=2$, $T_b=1\\;\\mu\\mathrm{s}$, $T=2T_b = 2\\;\\mu\\mathrm{s}$. Số chu kỳ sóng mang trong 1 ký hiệu: $f_0 T = (1\\;\\mathrm{MHz})(2\\;\\mu\\mathrm{s}) = \\mathbf{2\\text{ chu kỳ}}$.<br>' +
        '• Viết về dạng cosine (nhớ $\\sin\\alpha = \\cos(\\alpha - \\pi/2)$ và $-\\sin\\alpha = \\cos(\\alpha + \\pi/2)$):<br>' +
        '&nbsp;&nbsp;$s_1 = V\\cos(2\\pi f_0 t)$ (pha $0$); $s_2 = V\\cos(2\\pi f_0 t - \\pi/2)$ (pha $-\\pi/2$); $s_3 = V\\cos(2\\pi f_0 t + \\pi)$ (pha $\\pi$); $s_4 = V\\cos(2\\pi f_0 t + \\pi/2)$ (pha $+\\pi/2$).<br>' +
        '• Theo thứ tự vòng tròn pha ($0 \\to +\\pi/2 \\to \\pi \\to -\\pi/2$): <code>00</code> $\\leftrightarrow s_1$, <code>01</code> $\\leftrightarrow s_4$, <code>11</code> $\\leftrightarrow s_3$, <code>10</code> $\\leftrightarrow s_2$ (mọi cặp kề nhau kể cả $s_2$–$s_1$ đều có $d_H = 1$!).</li>' +
        '<li><strong>b) Mô tả vẽ dạng sóng $s(t)$ cho $(10)(01)(11)(00)$:</strong><br>' +
        'Mỗi đoạn rộng $2\\;\\mu\\mathrm{s}$ vẽ đúng $2$ chu kỳ sóng hình sin biên độ đỉnh $V$:<br>' +
        '• $[0,\\ 2\\;\\mu\\mathrm{s})$ (<code>10</code> $\\to s_2 = +V\\sin$): bắt đầu tại $0$, đi lên $+V$.<br>' +
        '• $[2,\\ 4\\;\\mu\\mathrm{s})$ (<code>01</code> $\\to s_4 = -V\\sin$): bắt đầu tại $0$, đi xuống $-V$ (đảo pha $180^\\circ$).<br>' +
        '• $[4,\\ 6\\;\\mu\\mathrm{s})$ (<code>11</code> $\\to s_3 = -V\\cos$): nhảy xuống bắt đầu tại $-V$, đi lên.<br>' +
        '• $[6,\\ 8\\;\\mu\\mathrm{s})$ (<code>00</code> $\\to s_1 = +V\\cos$): nhảy lên bắt đầu tại $+V$, đi xuống.</li>' +
        '</ol>',
      generalMethod: 'Khi vẽ sóng $m$-PSK: (1) Đưa mọi tín hiệu về cùng hàm cơ sở $\\cos(2\\pi f_0 t + \\phi_i)$; (2) Tính số chu kỳ trong 1 ký hiệu $N_c = f_0 T$; (3) Gán mã Gray theo vòng tròn góc pha; (4) Vẽ đúng $N_c$ chu kỳ trên mỗi $[nT,(n+1)T)$ và đánh dấu rõ bước nhảy pha tại các biên $t = nT$.'
    },
    {
      id: 'es-tb-3-3', chapter: 3, sectionId: '3.8', typeId: 3, source: 'Giáo trình IT4593',
      title: 'BT 3.3: Vẽ 4 dạng sóng NRZ/RZ lưỡng cực và đơn cực',
      prompt: 'Cho $\\mathbf{u}_T=(10011100\\dots)$ với $R_b=1\\;\\mathrm{Mbps}$. Vẽ sóng $s(t)$ bằng: a) NRZ lưỡng cực; b) NRZ đơn cực; c) RZ lưỡng cực; d) RZ đơn cực.',
      hint: '$T_b = 1\\;\\mu\\mathrm{s}$; RZ chỉ phát xung trong nửa đầu $[0, 0.5\\;\\mu\\mathrm{s})$ rồi về $0$.',
      approach: 'Bài tập kiểm tra sự phân biệt chính xác hai cặp thuật ngữ của mã đường truyền (Mục 3.8 &amp; 10.3): <strong>Unipolar (đơn cực: $\\{0, +A\\}$) vs Bipolar (lưỡng cực: $\\{-A, +A\\}$)</strong> và <strong>NRZ (không về 0: giữ suốt $T_b$) vs RZ (về 0: chỉ giữ $T_b/2$)</strong>.',
      solutionHtml:
        '<p>Tham số chung: $m=2 \\implies k=1$, $T = T_b = \\frac{1}{1\\;\\mathrm{Mbps}} = 1\\;\\mu\\mathrm{s}$, chuỗi $8$ bit chiếm $[0,\\ 8\\;\\mu\\mathrm{s})$: <code>1, 0, 0, 1, 1, 1, 0, 0</code>.</p>' +
        '<ol>' +
        '<li><strong>a) NRZ lưỡng cực (Bipolar NRZ):</strong> Bit $1\\mapsto +A$, bit $0\\mapsto -A$ suốt $1\\;\\mu\\mathrm{s}$:<br>Lần lượt trên $[0,1),[1,2),\\dots,[7,8)\\;\\mu\\mathrm{s}$: <strong>$+A, -A, -A, +A, +A, +A, -A, -A$</strong> (không bao giờ chạm $0$).</li>' +
        '<li><strong>b) NRZ đơn cực (Unipolar NRZ):</strong> Bit $1\\mapsto +A$, bit $0\\mapsto 0$ suốt $1\\;\\mu\\mathrm{s}$:<br>Lần lượt: <strong>$+A, 0, 0, +A, +A, +A, 0, 0$</strong> (chú ý có DC trung bình $\\mu_a = +A/2$).</li>' +
        '<li><strong>c) RZ lưỡng cực (Bipolar RZ):</strong> Giống (a) ở <em>nửa đầu</em> $[n, n+0.5)\\;\\mu\\mathrm{s}$, luôn về <strong>$0$</strong> ở <em>nửa sau</em> $[n+0.5, n+1)\\;\\mu\\mathrm{s}$:<br>Các mức theo từng nửa chu kỳ $0.5\\;\\mu\\mathrm{s}$: <strong>$(+A,0),(-A,0),(-A,0),(+A,0),(+A,0),(+A,0),(-A,0),(-A,0)$</strong>.</li>' +
        '<li><strong>d) RZ đơn cực (Unipolar RZ):</strong> Bit $1$ phát $+A$ trên nửa đầu rồi về $0$; bit $0$ bằng $0$ cả chu kỳ:<br><strong>$(+A,0),(0,0),(0,0),(+A,0),(+A,0),(+A,0),(0,0),(0,0)$</strong>.</li>' +
        '</ol>',
      generalMethod: 'Khi vẽ bất kỳ mã đường truyền nào: luôn chia lưới thời gian theo độ rộng xung cơ sở nhỏ nhất ($T_b$ cho NRZ, $T_b/2$ cho RZ/Manchester), ghi quy ước ánh xạ bit $0/1$ rõ ràng ngay đầu bài, rồi điền biên độ từng ô một để không bị lệch vị trí bit!'
    },
    {
      id: 'es-tb-3-4', chapter: 3, sectionId: '3.6', typeId: 3, source: 'Giáo trình IT4593',
      title: 'BT 3.4: Không gian Hamming $\\mathbb{H}_3$ & Đếm cặp cách nhau 1 bit',
      prompt: 'Cho $\\mathbb{H}_3$: a) Liệt kê toàn bộ phần tử; b) Tính $d_H$ giữa $(000)$–$(111)$, $(101)$–$(100)$, $(001)$–$(011)$; c) Tìm số cặp vector có $d_H=1$.',
      hint: 'Trong $\\mathbb{H}_k$ có $2^k$ phần tử và $k 2^{k-1}$ cặp không thứ tự cách nhau $1$ bit.',
      approach: 'Bài tập trực tiếp vận dụng cấu trúc siêu lập phương (hypercube) của không gian Hamming $\\mathbb{H}_k = \\{0, 1\\}^k$ ở Mục 3.6: có $2^k$ đỉnh, khoảng cách $d_H$ là số bit khác nhau (số bit $1$ của phép XOR), và mỗi đỉnh có bậc $k$.',
      solutionHtml:
        '<ol>' +
        '<li><strong>a) Liệt kê đầy đủ $|\\mathbb{H}_3| = 2^3 = 8$ phần tử:</strong> $$\\mathbb{H}_3 = \\{(000),\\ (001),\\ (010),\\ (011),\\ (100),\\ (101),\\ (110),\\ (111)\\}$$</li>' +
        '<li><strong>b) Tính khoảng cách Hamming bằng phép XOR từng vị trí bit:</strong><br>' +
        '• $d_H(000, 111) = w_H(000 \\oplus 111) = w_H(111) = \\mathbf{3}$.<br>' +
        '• $d_H(101, 100) = w_H(101 \\oplus 100) = w_H(001) = \\mathbf{1}$.<br>' +
        '• $d_H(001, 011) = w_H(001 \\oplus 011) = w_H(010) = \\mathbf{1}$.</li>' +
        '<li><strong>c) Số cặp không thứ tự $\\{\\mathbf{u}, \\mathbf{v}\\}$ có $d_H(\\mathbf{u}, \\mathbf{v}) = 1$:</strong><br>' +
        'Mỗi trong $2^3 = 8$ đỉnh đổi 1 bit tại 1 trong $3$ vị trí cho $3$ láng giềng. Chia $2$ để không đếm lặp cặp $\\{\\mathbf{u}, \\mathbf{v}\\}$ và $\\{\\mathbf{v}, \\mathbf{u}\\}$: $$N_{d_H=1} = \\frac{k\\cdot 2^k}{2} = k\\cdot 2^{k-1} = 3 \\times 2^{2} = \\mathbf{12\\text{ cặp}}$$ (đúng bằng $12$ cạnh của hình lập phương 3 chiều!).</li>' +
        '</ol>',
      generalMethod: 'Mọi bài toán trên không gian Hamming $\\mathbb{H}_k$: (1) Tổng số từ mã $= 2^k$; (2) $d_H(\\mathbf{u},\\mathbf{v}) = w_H(\\mathbf{u}\\oplus\\mathbf{v})$; (3) Số từ mã cách $\\mathbf{u}$ đúng $r$ bit là $\\binom{k}{r}$; (4) Số cặp không thứ tự cách $r$ bit là $\\frac{2^k}{2}\\binom{k}{r}$ (riêng $r=1$ là $k2^{k-1}$).'
    },
    {
      id: 'es-tb-3-5', chapter: 3, sectionId: '3.6', typeId: 3, source: 'Giáo trình IT4593',
      title: 'BT 3.5: Hệ $m=8$ tín hiệu và không gian Hamming $\\mathbb{H}_3$',
      prompt: 'Chùm gồm $m=8$ tín hiệu. a) Xác định $k$; b) Liệt kê $\\mathbb{H}_k$; c) Đề xuất sơ đồ gán nhãn hợp lý.',
      hint: '$k = \\log_2 8 = 3$; ưu tiên mã Gray nếu là $8$-PAM hoặc $8$-PSK.',
      approach: 'Đề bài yêu cầu ghép nối một chùm $m = 8$ ký hiệu với không gian Hamming $\\mathbb{H}_k$ thông qua phép song ánh $e:\\mathbb{H}_k \\leftrightarrow \\mathcal{M}$. Để tối ưu hiệu năng lỗi bit BER (Mục 3.6 &amp; 8.3), sơ đồ gán nhãn hợp lý nhất luôn là <strong>mã Gray 3 bit</strong> sinh bằng quy tắc phản xạ gương.',
      solutionHtml:
        '<ol>' +
        '<li><strong>a) Số bit mỗi ký hiệu:</strong> Vì $|\\mathcal{M}| = m = 8 = 2^3 \\implies k = \\log_2 8 = \\mathbf{3\\text{ bit/ký hiệu}}$.</li>' +
        '<li><strong>b) Liệt kê không gian Hamming $\\mathbb{H}_3$:</strong> $\\mathbb{H}_3 = \\{000, 001, 010, 011, 100, 101, 110, 111\\}$ (đủ $8$ vector 3-bit phân biệt).</li>' +
        '<li><strong>c) Đề xuất gán nhãn Gray phản xạ</strong> (từ $G_2 = \\{00, 01, 11, 10\\}$, ghép thêm bit <code>0</code> phía trước theo thứ tự xuôi và bit <code>1</code> theo thứ tự ngược):<br>' +
        '<code>000, 001, 011, 010, 110, 111, 101, 100</code>.<br>' +
        '<em>Kiểm chứng:</em> Mọi cặp liền kề (kể cả cặp khép vòng <code>100</code> $\\leftrightarrow$ <code>000</code> cho 8-PSK!) đều thỏa mãn $d_H = 1$, giúp tối thiểu hóa BER ở SNR cao ($\\mathrm{BER}\\approx \\mathrm{SER}/3$).</li>' +
        '</ol>',
      generalMethod: 'Khi thiết kế gán nhãn cho chùm $m = 2^k$ tín hiệu 1D ($m$-PAM/ASK) hoặc vòng tròn ($m$-PSK): luôn dùng <strong>mã Gray phản xạ $k$-bit</strong> (hoặc công thức $g(i) = i \\oplus (i \\gg 1)$) và kiểm tra lại cả cặp đầu–cuối nếu là chùm khép vòng PSK.'
    },
    {
      id: 'es-tb-3-6', chapter: 3, sectionId: '3.3', typeId: 1, source: 'Giáo trình IT4593',
      title: 'BT 3.6: Tính tốc độ bit sau lấy mẫu $f_s=8\\;\\mathrm{kHz}$ và lượng tử $3\\;\\mathrm{bit}$',
      prompt: 'a) Mô tả vai trò lấy mẫu và lượng tử hóa. b) Nếu $f_s=8\\;\\mathrm{kHz}$, mỗi mẫu $3\\;\\mathrm{bit}$, tính tốc độ bit $R_b$.',
      hint: '$R_b = n \\cdot f_s$.',
      approach: 'Liên kết 3 bước số hóa (Mục 1.3) với định nghĩa tốc độ dòng bit $R_b$ (Mục 3.3): mỗi giây thu được $f_s$ mẫu và mỗi mẫu được mã hóa bằng $n$ bit, nên tổng tốc độ bit là tích $n \\cdot f_s$.',
      solutionHtml:
        '<ol>' +
        '<li><strong>a) Vai trò hai bước:</strong><br>' +
        '• <em>Lấy mẫu (Sampling):</em> Rời rạc hóa tín hiệu theo <strong>trục thời gian</strong> ở các mốc $t_k = k/f_s$; giữ nguyên thông tin phổ nếu $f_s \\ge 2f_{\\max}$.<br>' +
        '• <em>Lượng tử hóa (Quantization):</em> Rời rạc hóa <strong>biên độ</strong> về $L = 2^3 = 8$ mức hữu hạn, chấp nhận sai số lượng tử không đổi $\\sigma_q^2 = \\Delta^2/12$ để có thể biểu diễn bằng bit.</li>' +
        '<li><strong>b) Tốc độ dòng bit đầu ra:</strong> $$R_b = n \\cdot f_s = 3\\;[\\mathrm{bit/mẫu}] \\times 8000\\;[\\mathrm{mẫu/s}] = 24{,}000\\;[\\mathrm{bps}] = \\mathbf{24\\;[\\mathrm{kbps}]}$$ (Và thời gian mỗi bit là $T_b = 1/R_b \\approx 41.67\\;\\mu\\mathrm{s}$).</li>' +
        '</ol>',
      generalMethod: 'Với bài toán tính tốc độ bit sau số hóa ADC: (1) Nếu đề cho $f_{\\max}$ thì lấy $f_s \\ge 2f_{\\max}$; (2) Nếu đề cho số mức $L$ thì lấy $n = \\lceil\\log_2 L\\rceil$; (3) Tính $R_b = n \\cdot f_s$ [bps] (nếu đa kênh âm thanh stereo thì nhân thêm số kênh!).'
    },
    {
      id: 'es-tb-3-7', chapter: 3, sectionId: '3.6', typeId: 3, source: 'Giáo trình IT4593',
      title: 'BT 3.7: Khoảng cách Hamming và tỷ lệ lỗi bit giữa hai chuỗi 8-bit',
      prompt: 'Truyền $\\mathbf{u}_T=(10101010)$, thu $\\hat{\\mathbf{u}}_T=(10100010)$. a) Tính $d_H$; b) Đánh giá số lỗi và mức sai lệch.',
      hint: 'So sánh từng vị trí bit từ trái sang phải.',
      approach: 'So sánh trực tiếp chuỗi phát và chuỗi thu theo từng cột bit (phép XOR), từ đó suy ra khoảng cách Hamming $d_H$ (chính là số bit lỗi!) và tỷ lệ lỗi bit thực nghiệm $\\mathrm{BER} = d_H / N$ (Mục 3.6 &amp; 7.1).',
      solutionHtml:
        '<ol>' +
        '<li><strong>a) Khoảng cách Hamming:</strong> So từng cột từ trái sang phải (vị trí $1 \\dots 8$):<br>' +
        '<code>u_T   = 1 0 1 0 1 0 1 0</code><br>' +
        '<code>u_hat = 1 0 1 0 0 0 1 0</code><br>' +
        '<code>XOR   = 0 0 0 0 1 0 0 0</code><br>' +
        'Chỉ khác nhau duy nhất tại vị trí thứ <strong>5</strong> $\\implies d_H(\\mathbf{u}_T, \\hat{\\mathbf{u}}_T) = \\mathbf{1}$.</li>' +
        '<li><strong>b) Đánh giá mức sai lệch:</strong> Có $1$ bit bị đảo trên tổng số $8$ bit truyền đi, tương ứng tỷ lệ lỗi bit thực nghiệm: $$\\mathrm{BER} = \\frac{d_H}{N} = \\frac{1}{8} = 0.125 = \\mathbf{12.5\\%}$$ Mức lỗi này rất lớn so với yêu cầu thực tế ($10^{-3}$ cho thoại, $10^{-6}\\text{–}10^{-9}$ cho dữ liệu) nên cần nâng SNR hoặc dùng mã sửa lỗi kênh (VD: Hamming $(7,4)$ sửa được lỗi 1 bit!).</li>' +
        '</ol>',
      generalMethod: 'Khi đánh giá lỗi giữa chuỗi bit phát $\\mathbf{u}_T$ và thu $\\hat{\\mathbf{u}}_T$ dài $N$: (1) Tính vector lỗi $\\mathbf{e} = \\mathbf{u}_T \\oplus \\hat{\\mathbf{u}}_T$; (2) Số bit lỗi $= d_H = w_H(\\mathbf{e})$; (3) $\\mathrm{BER} = d_H / N$; (4) Nếu đề hỏi SER với ký hiệu dài $k$ bit, chia chuỗi thành $N/k$ khối rồi đếm số khối có chứa ít nhất 1 bit $1$ trong $\\mathbf{e}$!'
    },

    // --- CHƯƠNG 4 (9 essays) ---
    {
      id: 'es-tb-4-1', chapter: 4, sectionId: '4.3', typeId: 4, source: 'Giáo trình IT4593',
      title: 'BT 4.1: Cơ sở trực chuẩn cho $\\mathcal{M}=\\{0,\\ +P_T(t)\\}$',
      prompt: 'Cho $\\mathcal{M}=\\{s_1(t)=0,\\ s_2(t)=+P_T(t)\\}$, xây dựng cơ sở trực chuẩn $\\mathcal{B}$.',
      hint: 'Bỏ qua $s_1(t)=0$, chuẩn hóa $s_2(t)$.',
      approach: 'Đây là bước khởi đầu cơ bản nhất của thuật toán Gram–Schmidt (Mục 4.3). Cần chú ý xử lý <strong>tín hiệu không $s_1(t) \\equiv 0$</strong>: vì năng lượng của nó bằng $0$, ta không được phép chia cho $\\sqrt{E_{s_1}}$ mà phải bỏ qua để lấy tín hiệu khác không đầu tiên là $s_2(t)$.',
      solutionHtml:
        '<ol>' +
        '<li><strong>Bước 1 — Xét $s_1(t) \\equiv 0$:</strong> $E_{s_1} = 0$, không tạo được hàm cơ sở có năng lượng đơn vị $\\implies$ bỏ qua (nhưng vẫn biểu diễn được dưới dạng vector $\\mathbf{s}_1 = (0)$ sau này!).</li>' +
        '<li><strong>Bước 2 — Xét $s_2(t) = P_T(t)$ ($=1$ trên $[0,T]$):</strong> $$E_{s_2} = \\int_0^T s_2^2(t)\\,dt = \\int_0^T 1^2\\,dt = T$$ Chuẩn hóa đơn vị: $$b_1(t) = \\frac{s_2(t)}{\\sqrt{E_{s_2}}} = \\mathbf{\\frac{1}{\\sqrt{T}}P_T(t)}$$</li>' +
        '<li><strong>Kết luận &amp; kiểm tra:</strong> $\\mathcal{B} = \\left\\{\\frac{1}{\\sqrt{T}}P_T(t)\\right\\}$ ($d = 1$ chiều). Kiểm tra: $\\int_0^T b_1^2(t)\\,dt = \\frac{1}{T}\\cdot T = 1$ ✓. Tọa độ: $\\mathbf{s}_1 = (0),\\ \\mathbf{s}_2 = (\\sqrt{T})$.</li>' +
        '</ol>',
      generalMethod: 'Trong Gram–Schmidt: gặp bất kỳ tín hiệu $s_i(t) \\equiv 0$ hoặc phần dư $g_i(t) \\equiv 0$ nào đều <strong>bỏ qua</strong> (không tăng số chiều $d$, không bao giờ chia cho $0$), sau đó vẫn biểu diễn được $s_i$ thành vector không $\\mathbf{0}$ trên cơ sở đã thu.'
    },
    {
      id: 'es-tb-4-2', chapter: 4, sectionId: '4.3', typeId: 4, source: 'Giáo trình IT4593',
      title: 'BT 4.2: Cơ sở trực chuẩn cho $\\mathcal{M}=\\{\\pm P_T(t)\\cos(2\\pi f_0 t)\\}$',
      prompt: 'Cho $\\mathcal{M}=\\{s_1(t)=+P_T(t)\\cos(2\\pi f_0 t),\\ s_2(t)=-P_T(t)\\cos(2\\pi f_0 t)\\}$, xây dựng cơ sở trực chuẩn $\\mathcal{B}$.',
      hint: 'Lưu ý trường hợp tổng quát khi $2f_0 T$ chưa chắc nguyên.',
      approach: 'Hai tín hiệu đối nhau $s_2 = -s_1$ nên phụ thuộc tuyến tính ($d=1$). Để lời giải chặt chẽ ở mọi mức điểm, ta tính chính xác tích phân $\\int_0^T \\cos^2(2\\pi f_0 t)\\,dt$ bằng công thức hạ bậc trước (không nhảy cóc!), rồi mới xét điều kiện thông dụng $2f_0 T \\in \\mathbb{Z}^+$ (hoặc $f_0 \\gg 1/T$).',
      solutionHtml:
        '<ol>' +
        '<li><strong>Bước 1 — Tính năng lượng $s_1(t)$ (hạ bậc $\\cos^2$):</strong> $$E_{s_1} = \\int_0^T \\cos^2(2\\pi f_0 t)\\,dt = \\int_0^T \\frac{1 + \\cos(4\\pi f_0 t)}{2}\\,dt = \\frac{T}{2} + \\frac{\\sin(4\\pi f_0 T)}{8\\pi f_0}$$</li>' +
        '<li><strong>Bước 2 — Chuẩn hóa tổng quát &amp; trường hợp chuẩn:</strong><br>' +
        '• Tổng quát: $b_1(t) = \\frac{P_T(t)\\cos(2\\pi f_0 t)}{\\sqrt{\\frac{T}{2} + \\frac{\\sin(4\\pi f_0 T)}{8\\pi f_0}}}$.<br>' +
        '• Khi $2f_0 T \\in \\mathbb{Z}^+$ (khi đó $\\sin(4\\pi f_0 T) = 0$) hoặc $f_0 \\gg 1/T$ (số hạng thứ hai $\\to 0$), ta có $E_{s_1} = \\frac{T}{2}$, suy ra: $$b_1(t) = \\mathbf{\\sqrt{\\frac{2}{T}}P_T(t)\\cos(2\\pi f_0 t)}$$</li>' +
        '<li><strong>Bước 3 — Xét $s_2(t) = -s_1(t)$:</strong> Chiếu lên $b_1$: $s_{21} = -\\sqrt{E_{s_1}}$, phần dư $g_2(t) = s_2(t) - s_{21}b_1(t) \\equiv 0$ (bỏ qua). Vậy $\\mathcal{B} = \\{b_1(t)\\}$ ($d = 1$ chiều).</li>' +
        '</ol>',
      generalMethod: 'Khi chuẩn hóa tín hiệu sóng mang $A P_T(t)\\cos(2\\pi f_0 t)$: luôn viết rõ điều kiện $2f_0 T \\in \\mathbb{Z}^+$ (hoặc $f_0 \\gg 1/T$) để rút gọn tích phân $\\cos^2$ về $T/2$ và thu hàm cơ sở chuẩn $\\sqrt{\\frac{2}{T}}P_T(t)\\cos(2\\pi f_0 t)$.'
    },
    {
      id: 'es-tb-4-3', chapter: 4, sectionId: '4.5', typeId: 4, source: 'Giáo trình IT4593',
      title: 'BT 4.3: Định nghĩa không gian tín hiệu $\\mathcal{S}$ từ cơ sở trực chuẩn',
      prompt: 'Cho $\\mathcal{B}=\\{b_1(t)=\\sqrt{\\frac{2}{T}}P_T(t)\\cos(2\\pi f_0 t)\\}$, định nghĩa không gian tín hiệu $\\mathcal{S}$.',
      hint: 'Tập hợp mọi tổ hợp tuyến tính thực của $b_1(t)$.',
      approach: 'Theo Mục 4.3 &amp; 4.5, không gian tín hiệu $\\mathcal{S} = \\mathrm{span}(\\mathcal{B})$ là bao tuyến tính trên trường số thực $\\mathbb{R}$ của các hàm cơ sở trong $\\mathcal{B}$. Ta viết rõ dưới dạng tập hợp chuẩn kèm nhận xét về hệ số biên độ và số chiều.',
      solutionHtml:
        '<ol>' +
        '<li><strong>Định nghĩa toán học:</strong> $$\\mathcal{S} = \\mathrm{span}(\\mathcal{B}) = \\left\\{a(t) = a_1 b_1(t) = a_1\\sqrt{\\frac{2}{T}}P_T(t)\\cos(2\\pi f_0 t) \\;\\middle|\\; a_1 \\in \\mathbb{R}\\right\\}$$</li>' +
        '<li><strong>Cách viết rút gọn tương đương:</strong> Vì $\\sqrt{\\frac{2}{T}} > 0$ là hằng số thực, đặt $k = a_1\\sqrt{2/T} \\in \\mathbb{R}$ ta cũng viết được: $\\mathcal{S} = \\{k\\,P_T(t)\\cos(2\\pi f_0 t) \\mid k \\in \\mathbb{R}\\}$.</li>' +
        '<li><strong>Đặc trưng hình học:</strong> $\\mathcal{S}$ là không gian vector thực $1$ chiều ($\\dim(\\mathcal{S})=1$), đẳng cấu với trục số thực $\\mathbb{R}$; mỗi tín hiệu $a(t)\\in\\mathcal{S}$ có năng lượng $E_a = a_1^2$.</li>' +
        '</ol>',
      generalMethod: 'Muốn định nghĩa không gian tín hiệu $\\mathcal{S}$ từ cơ sở trực chuẩn $\\mathcal{B} = \\{b_1,\\dots,b_d\\}$: chỉ cần viết $\\mathcal{S} = \\left\\{\\sum_{j=1}^d a_j b_j(t) \\mid a_1,\\dots,a_d \\in \\mathbb{R}\\right\\}$. Chú ý hệ số $a_j$ chạy khắp $\\mathbb{R}$ (không giới hạn hữu hạn hay không âm!).'
    },
    {
      id: 'es-tb-4-4', chapter: 4, sectionId: '4.5', typeId: 4, source: 'Giáo trình IT4593',
      title: 'BT 4.4 (Tổng hợp): 5 bước phân tích không gian tín hiệu cho 6 bộ điều chế kinh điển',
      prompt: 'Thực hiện đủ 5 bước (Cơ sở $\\mathcal{B}$, vector $\\mathbf{s}_i$, đồ thị Euclid, không gian $\\mathcal{S}$, $E_s$ và $E_b$) cho: 1) NRZ lưỡng/đơn cực; 2) RZ lưỡng/đơn cực; 3) 4-PAM; 4) 4-ASK; 5) 2-PSK, 4-PSK; 6) 2-FSK.',
      hint: '1–4 có $d=1$; 4-PSK và 2-FSK trực giao có $d=2$.',
      approach: 'Đây là bài tập tổng hợp "xương sống" của toàn bộ Chương 4 — nắm chắc 6 mẫu này là giải được hầu hết đề tự luận Gram–Schmidt &amp; không gian tín hiệu. Ta thống nhất thực hiện đủ 5 bước (Cơ sở → Vector → Hình học → Không gian $\\mathcal{S}$ → $E_s, E_b$) cho từng điều chế và kiểm tra bảo toàn năng lượng.',
      solutionHtml:
        '<ol>' +
        '<li><strong>NRZ lưỡng cực ($\\pm VP_T$) &amp; đơn cực ($VP_T, 0$):</strong> $\\mathcal{B}=\\left\\{b_1=\\frac{P_T}{\\sqrt{T}}\\right\\}$ ($d=1$), $\\mathcal{S}=\\{a_1 b_1 \\mid a_1\\in\\mathbb{R}\\}$.<br>' +
        '• Lưỡng cực: $\\mathbf{s}_{1,2}=(\\pm V\\sqrt{T})$, $E_s = E_b = V^2 T$.<br>' +
        '• Đơn cực: $\\mathbf{s}_1=(V\\sqrt{T}),\\ \\mathbf{s}_2=(0)$, $E_s = E_b = \\frac{1}{2}V^2 T$.</li>' +
        '<li><strong>RZ lưỡng cực ($\\pm VP_{T/2}$) &amp; đơn cực ($VP_{T/2}, 0$):</strong> $E(P_{T/2})=T/2 \\implies \\mathcal{B}=\\left\\{b_1=\\sqrt{\\frac{2}{T}}P_{T/2}(t)\\right\\}$ ($d=1$).<br>' +
        '• Lưỡng cực: $\\mathbf{s}_{1,2}=(\\pm V\\sqrt{T/2})$, $E_s = E_b = \\frac{1}{2}V^2 T$.<br>' +
        '• Đơn cực: $\\mathbf{s}_1=(V\\sqrt{T/2}),\\ \\mathbf{s}_2=(0)$, $E_s = E_b = \\frac{1}{4}V^2 T$.</li>' +
        '<li><strong>4-PAM ($\\{\\pm a, \\pm 3a\\}P_T$):</strong> $\\mathcal{B}=\\left\\{\\frac{P_T}{\\sqrt{T}}\\right\\}$ ($d=1$). Vector trên 1 trục: $\\{\\pm a\\sqrt{T},\\ \\pm 3a\\sqrt{T}\\}$. $E_s = \\frac{2(a^2 T + 9a^2 T)}{4} = 5a^2 T$; $k=2 \\implies E_b = 2.5 a^2 T$.</li>' +
        '<li><strong>4-ASK ($\\{\\pm a, \\pm 3a\\}P_T\\cos(2\\pi f_0 t)$):</strong> $\\mathcal{B}=\\left\\{\\sqrt{\\frac{2}{T}}P_T\\cos(2\\pi f_0 t)\\right\\}$ ($d=1$). Vector: $\\{\\pm a\\sqrt{T/2},\\ \\pm 3a\\sqrt{T/2}\\}$. $E_s = 2.5a^2 T$; $k=2 \\implies E_b = 1.25 a^2 T$.</li>' +
        '<li><strong>2-PSK &amp; 4-PSK (biên độ $A$, $2f_0 T\\in\\mathbb{Z}^+$):</strong><br>' +
        '• 2-PSK: $\\mathcal{B}=\\{\\sqrt{2/T}P_T\\cos(2\\pi f_0 t)\\}$ ($d=1$), $\\mathbf{s}_{1,2}=(\\pm A\\sqrt{T/2})$, $E_s=E_b=A^2 T/2$.<br>' +
        '• 4-PSK: $\\mathcal{B}=\\{\\sqrt{2/T}P_T\\cos(2\\pi f_0 t),\\ \\sqrt{2/T}P_T\\sin(2\\pi f_0 t)\\}$ ($d=2$), 4 điểm trên 2 trục (hoặc 4 góc phần tư) cách gốc $R=A\\sqrt{T/2}$, $E_s=A^2 T/2$, $k=2 \\implies E_b = A^2 T/4$.</li>' +
        '<li><strong>2-FSK trực giao ($AP_T\\cos(2\\pi f_1 t),\\ AP_T\\cos(2\\pi f_2 t)$ với $|f_2-f_1|=k/(2T)$):</strong> $\\mathcal{B}=\\{\\sqrt{2/T}P_T\\cos(2\\pi f_1 t),\\ \\sqrt{2/T}P_T\\cos(2\\pi f_2 t)\\}$ ($d=2$). Vector: $\\mathbf{s}_1=(A\\sqrt{T/2}, 0),\\ \\mathbf{s}_2=(0, A\\sqrt{T/2})$, $E_s = E_b = A^2 T/2$.</li>' +
        '</ol>',
      generalMethod: 'Cấu trúc 5 bước chuẩn cho MỌI bài phân tích không gian tín hiệu: (1) Gram–Schmidt tìm $\\mathcal{B}$ &amp; số chiều $d$; (2) Tính tọa độ $s_{ij}=\\langle s_i, b_j\\rangle$; (3) Vẽ chòm sao $\\mathbb{R}^d$; (4) Viết $\\mathcal{S}=\\mathrm{span}(\\mathcal{B})$; (5) Tính $E_s=\\frac{1}{m}\\sum\\|\\mathbf{s}_i\\|^2$ và $E_b=E_s/\\log_2 m$ (kiểm chứng $\\|\\mathbf{s}_i\\|^2=E_{s_i}$!).'
    },
    {
      id: 'es-tb-4-5', chapter: 4, sectionId: '4.3', typeId: 4, source: 'Giáo trình IT4593',
      title: 'BT 4.5: Kiểm tra trực giao & Chuẩn hóa $\\{VP_T\\cos, VP_T\\sin\\}$',
      prompt: 'Cho $\\mathcal{M}=\\{s_1=VP_T(t)\\cos(2\\pi f_0 t),\\ s_2=VP_T(t)\\sin(2\\pi f_0 t)\\}$ ($2f_0 T\\in\\mathbb{Z}^+$). Kiểm tra trực giao, tìm $\\mathcal{B}$, vector và $E_s, E_b$.',
      hint: 'Tích $\\cos\\cdot\\sin = \\frac{1}{2}\\sin(4\\pi f_0 t)$ tích phân trên $[0, T]$ bằng $0$.',
      approach: 'Với cặp tín hiệu $\\cos$ và $\\sin$ cùng tần số $f_0$, ta dùng công thức lượng giác nhân đôi để chứng minh tích vô hướng bằng $0$ dưới giả thiết $2f_0 T \\in \\mathbb{Z}^+$, sau đó chuẩn hóa riêng từng tín hiệu bằng $\\sqrt{E_i}$ để thu ngay cơ sở trực chuẩn 2 chiều.',
      solutionHtml:
        '<ol>' +
        '<li><strong>a) Kiểm tra tính trực giao:</strong> $$\\langle s_1, s_2\\rangle = V^2\\int_0^T \\cos(2\\pi f_0 t)\\sin(2\\pi f_0 t)\\,dt = \\frac{V^2}{2}\\int_0^T \\sin(4\\pi f_0 t)\\,dt = \\frac{V^2}{8\\pi f_0}\\big[1 - \\cos(4\\pi f_0 T)\\big]$$ Vì $2f_0 T \\in \\mathbb{Z}^+ \\implies 4\\pi f_0 T = 2\\pi k \\implies \\cos(4\\pi f_0 T) = 1$, nên $\\langle s_1, s_2\\rangle = \\mathbf{0}$ (trực giao!).</li>' +
        '<li><strong>b) Năng lượng &amp; cơ sở trực chuẩn $\\mathcal{B}$:</strong> $E_{s_1} = E_{s_2} = \\frac{V^2 T}{2}$ (vì $\\sin(4\\pi f_0 T)=0$). Chia cho $\\sqrt{V^2 T/2} = V\\sqrt{T/2}$: $$b_1(t) = \\sqrt{\\frac{2}{T}}P_T(t)\\cos(2\\pi f_0 t), \\qquad b_2(t) = \\sqrt{\\frac{2}{T}}P_T(t)\\sin(2\\pi f_0 t)$$</li>' +
        '<li><strong>c) Biểu diễn vector:</strong> $\\mathbf{s}_1 = (V\\sqrt{T/2},\\ 0)^T$, $\\mathbf{s}_2 = (0,\\ V\\sqrt{T/2})^T$ (nằm vuông góc trên 2 trục).</li>' +
        '<li><strong>d) Năng lượng trung bình:</strong> $E_s = \\frac{1}{2}(E_{s_1}+E_{s_2}) = \\frac{V^2 T}{2}$; vì $m=2 \\implies k=1$, nên $E_b = E_s = \\mathbf{\\frac{V^2 T}{2}}$.</li>' +
        '</ol>',
      generalMethod: 'Khi đề cho 2 tín hiệu đã trực giao nhau ($\\langle s_1, s_2\\rangle = 0$): không cần trừ hình chiếu trong Gram–Schmidt, chỉ cần tính $E_{s_i}$ và chia $b_i = s_i/\\sqrt{E_{s_i}}$. Lưu ý luôn ghi rõ giá trị biên $\\cos(4\\pi f_0 T)=1$ khi dùng điều kiện $2f_0 T\\in\\mathbb{Z}^+$.'
    },
    {
      id: 'es-tb-4-6', chapter: 4, sectionId: '4.5', typeId: 4, source: 'Giáo trình IT4593',
      title: 'BT 4.6: Chuyển từ vector $(1,1), (-1,1)$ sang dạng sóng và khoảng cách Euclid',
      prompt: 'Cho $\\mathcal{B}=\\{b_1(t), b_2(t)\\}$, $\\mathbf{s}_1=(1,1),\\ \\mathbf{s}_2=(-1,1)$. a) Viết $s_1(t), s_2(t)$; b) Tính $d_E(\\mathbf{s}_1, \\mathbf{s}_2)$; c) Tác động nếu đổi vị trí $\\mathbf{s}_1, \\mathbf{s}_2$.',
      hint: '$s_i(t) = s_{i1}b_1(t) + s_{i2}b_2(t)$.',
      approach: 'Đây là bài toán ngược của phép rời rạc hóa (Tổng hợp tín hiệu từ vector tọa độ, Mục 4.5). Dùng công thức tổng hợp $s_i(t) = \\sum_j s_{ij} b_j(t)$ và Định lý 4.1 bảo toàn khoảng cách Euclid.',
      solutionHtml:
        '<ol>' +
        '<li><strong>a) Biểu diễn dạng sóng thời gian:</strong> $$s_1(t) = 1\\cdot b_1(t) + 1\\cdot b_2(t) = b_1(t) + b_2(t), \\qquad s_2(t) = -1\\cdot b_1(t) + 1\\cdot b_2(t) = -b_1(t) + b_2(t)$$ (Năng lượng: $E_{s_1} = E_{s_2} = 1^2 + 1^2 = 2$; tích vô hướng $\\langle s_1, s_2\\rangle = -1 + 1 = 0$, tức hai tín hiệu trực giao!).</li>' +
        '<li><strong>b) Khoảng cách Euclid:</strong> $$d_E(\\mathbf{s}_1, \\mathbf{s}_2) = \\|\\mathbf{s}_1 - \\mathbf{s}_2\\| = \\sqrt{(1-(-1))^2 + (1-1)^2} = \\sqrt{4 + 0} = \\mathbf{2}$$ (Kiểm tra miền thời gian: $\\int_0^T (s_1-s_2)^2 dt = \\int_0^T (2b_1)^2 dt = 4 = d_E^2$ ✓).</li>' +
        '<li><strong>c) Tác động khi hoán đổi vị trí $\\mathbf{s}_1 \\leftrightarrow \\mathbf{s}_2$:</strong> Tập hình học các điểm không đổi nên <strong>khoảng cách $d_E$, năng lượng $E_s, E_b$, vùng Voronoi và xác suất lỗi SER/BER hoàn toàn không thay đổi</strong>; chỉ đảo quy ước ánh xạ bit $0 \\leftrightarrow 1$ giữa hai dạng sóng.</li>' +
        '</ol>',
      generalMethod: 'Khi chuyển ngược từ tọa độ sang hàm thời gian: nhân từng tọa độ $s_{ij}$ với hàm cơ sở $b_j(t)$ tương ứng rồi cộng lại. Khoảng cách hình học, năng lượng và hiệu năng SER luôn bất biến trước phép hoán vị tên gọi (hoặc quay trực giao) của các điểm chòm sao.'
    },
    {
      id: 'es-tb-4-7', chapter: 4, sectionId: '4.5', typeId: 4, source: 'Giáo trình IT4593',
      title: 'BT 4.7: Phân tích chòm sao 8-QAM chữ nhật $\\{(\\pm 1, \\pm 1), (\\pm 3, \\pm 1)\\}$',
      prompt: 'Cho $\\overline{\\mathcal{M}} = \\{(\\pm 1, \\pm 1), (\\pm 3, \\pm 1)\\}$. a) Vẽ đồ thị 2D; b) Tính $E_s, E_b$; c) Nhận diện sơ đồ điều chế.',
      hint: '4 điểm có năng lượng $1^2+1^2=2$ và 4 điểm có năng lượng $3^2+1^2=10$.',
      diagram: { type: 'constellation', points: [{ x: 0.5, y: 0.5, lbl: '(1,1)' }, { x: -0.5, y: 0.5, lbl: '(-1,1)' }, { x: -0.5, y: -0.5, lbl: '(-1,-1)' }, { x: 0.5, y: -0.5, lbl: '(1,-1)' }, { x: 1.5, y: 0.5, lbl: '(3,1)' }, { x: -1.5, y: 0.5, lbl: '(-3,1)' }, { x: -1.5, y: -0.5, lbl: '(-3,-1)' }, { x: 1.5, y: -0.5, lbl: '(3,-1)' }] },
      approach: 'Chòm sao đã cho sẵn dạng vector 2 chiều $\\overline{\\mathcal{M}} \\subset \\mathbb{R}^2$. Ta phân nhóm các điểm theo khoảng cách tới gốc để tính nhanh $E_s, E_b$ (giả thiết đồng xác suất $1/8$), rồi so sánh khoảng cách tối thiểu $d_{\\min}$ với 8-PAM và 8-PSK để nhận diện ưu thế của <strong>8-QAM chữ nhật</strong>.',
      solutionHtml:
        '<ol>' +
        '<li><strong>a) Đặc điểm đồ thị 2D:</strong> 8 điểm tạo thành lưới chữ nhật $4 \\times 2$ đối xứng qua cả hai trục tọa độ: trục hoành $I$ có 4 mức $\\{-3, -1, +1, +3\\}$, trục tung $Q$ có 2 mức $\\{-1, +1\\}$ (chính là tích Đề-các $4\\text{-PAM} \\times 2\\text{-PAM}$!).</li>' +
        '<li><strong>b) Năng lượng trung bình $E_s, E_b$:</strong><br>' +
        '• 4 điểm trong $(\\pm 1, \\pm 1)$: $E_{\\text{trong}} = 1^2 + 1^2 = 2$.<br>' +
        '• 4 điểm ngoài $(\\pm 3, \\pm 1)$: $E_{\\text{ngoài}} = 3^2 + 1^2 = 10$.<br>' +
        '• $E_s = \\frac{4\\cdot 2 + 4\\cdot 10}{8} = \\frac{48}{8} = \\mathbf{6}$; vì $m=8 \\implies k=\\log_2 8=3$, suy ra $E_b = \\frac{E_s}{3} = \\mathbf{2}$.</li>' +
        '<li><strong>c) Nhận diện điều chế &amp; ưu điểm:</strong> Đây là điều chế <strong>8-QAM chữ nhật</strong> (thay đổi cả biên độ lẫn pha trên 2 nhánh trực giao I/Q). Ta có $d_{\\min} = 2$ nên tỷ số $d_{\\min}^2/E_b = 4/2 = 2$ (lớn hơn hẳn 8-PSK có $d_{\\min}^2/E_b = 12\\sin^2(\\pi/8) \\approx 1.757$ và 8-PAM có $d_{\\min}^2/E_b = 4/7 \\approx 0.571$!).</li>' +
        '</ol>',
      generalMethod: 'Khi phân tích chòm sao 2D bất kỳ dạng lưới: (1) Tách nhóm các điểm cùng bán kính (hoặc tách $E_s = E_I + E_Q$ nếu là tích Đề-các độc lập — kiểm tra nhanh: $E_I = 5, E_Q = 1 \\implies E_s = 5+1 = 6$!); (2) Tính $E_b = E_s / \\log_2 m$; (3) So sánh độ hiệu quả năng lượng giữa hai chòm sao qua chỉ số bất biến $d_{\\min}^2 / E_b$.'
    },
    {
      id: 'es-tb-4-8', chapter: 4, sectionId: '4.5', typeId: 4, source: 'Giáo trình IT4593',
      title: 'BT 4.8: Phân tích chòm sao $s_i(t)=\\sqrt{\\frac{2}{T}}P_T(t)\\cos(2\\pi f_0 t + \\theta_i)$',
      prompt: 'Cho $\\theta_i \\in \\{0, \\pi/2, \\pi, 3\\pi/2\\}$. a) Tìm $\\mathcal{B}$; b) Biểu diễn vector; c) Tính $d_{\\min}$; d) Tên điều chế.',
      hint: 'Khai triển $\\cos(\\alpha + \\theta_i) = \\cos\\theta_i\\cos\\alpha - \\sin\\theta_i\\sin\\alpha$.',
      approach: 'Mọi tín hiệu đều có cùng hệ số chuẩn hóa năng lượng đơn vị $\\sqrt{2/T}$ và chỉ khác nhau ở pha $\\theta_i$. Khai triển công thức cộng góc của hàm $\\cos$ sẽ lộ ra ngay 2 hàm cơ sở trực chuẩn $\\cos$ và $-\\sin$ cùng tọa độ $(\\cos\\theta_i, \\sin\\theta_i)$ nằm trên đường tròn đơn vị!',
      solutionHtml:
        '<ol>' +
        '<li><strong>a) Khai triển &amp; tìm cơ sở trực chuẩn $\\mathcal{B}$</strong> (với $2f_0 T\\in\\mathbb{Z}^+$): $$s_i(t) = (\\cos\\theta_i)\\underbrace{\\sqrt{\\frac{2}{T}}P_T(t)\\cos(2\\pi f_0 t)}_{b_1(t)} + (\\sin\\theta_i)\\underbrace{\\left(-\\sqrt{\\frac{2}{T}}P_T(t)\\sin(2\\pi f_0 t)\\right)}_{b_2(t)}$$ Hai hàm $b_1, b_2$ trực giao và có năng lượng bằng $1 \\implies \\mathcal{B} = \\{b_1(t),\\ b_2(t)\\}$ ($d=2$).</li>' +
        '<li><strong>b) Tọa độ vector $\\mathbf{s}_i = (\\cos\\theta_i,\\ \\sin\\theta_i)^T$:</strong><br>' +
        '• $\\theta_1=0 \\implies \\mathbf{s}_1 = (1,\\ 0)^T$;&nbsp; $\\theta_2=\\pi/2 \\implies \\mathbf{s}_2 = (0,\\ 1)^T$;<br>' +
        '• $\\theta_3=\\pi \\implies \\mathbf{s}_3 = (-1,\\ 0)^T$;&nbsp; $\\theta_4=3\\pi/2 \\implies \\mathbf{s}_4 = (0,\\ -1)^T$.</li>' +
        '<li><strong>c) Khoảng cách Euclid tối thiểu:</strong> Giữa hai điểm kề nhau (VD $\\mathbf{s}_1$ và $\\mathbf{s}_2$): $$d_{\\min} = \\sqrt{(1-0)^2 + (0-1)^2} = \\mathbf{\\sqrt{2}}$$ (Khớp công thức $m$-PSK: $2\\sqrt{E_s}\\sin(\\pi/4) = 2(1)(\\sqrt{2}/2) = \\sqrt{2}$ ✓).</li>' +
        '<li><strong>d) Tên điều chế:</strong> 4 điểm cách đều $\\pi/2$ trên đường tròn đơn vị $\\implies$ điều chế <strong>4-PSK (hay QPSK)</strong>.</li>' +
        '</ol>',
      generalMethod: 'Khi gặp họ tín hiệu pha $s_i(t) = A P_T(t)\\cos(2\\pi f_0 t + \\theta_i)$: dùng ngay đồng nhất thức $\\cos(2\\pi f_0 t + \\theta_i) = \\cos\\theta_i\\cos(2\\pi f_0 t) - \\sin\\theta_i\\sin(2\\pi f_0 t)$ để chọn $b_1=\\sqrt{2/T}\\cos, b_2=-\\sqrt{2/T}\\sin$, khi đó vector luôn là $R(\\cos\\theta_i, \\sin\\theta_i)$ với $R=A\\sqrt{T/2}$!'
    },
    {
      id: 'es-tb-4-9', chapter: 4, sectionId: '4.5', typeId: 4, source: 'Giáo trình IT4593',
      title: 'BT 4.9: Năng lượng và ý nghĩa khoảng cách Euclid',
      prompt: 'Cho $E_{s_1}=E_{s_2}=2$ và $d_E=2$. a) Tính $E_s, E_b$; b) Vai trò của khoảng cách Euclid đối với xác suất lỗi.',
      hint: 'Từ $d_E^2 = E_{s_1}+E_{s_2}-2\\langle s_1, s_2\\rangle = 4 \\implies \\langle s_1, s_2\\rangle = 0$ (trực giao).',
      approach: 'Ngoài việc tính trực tiếp $E_s, E_b$, ta khai triển bình phương khoảng cách $d_E^2 = \\|\\mathbf{s}_1 - \\mathbf{s}_2\\|^2$ để nhận diện thêm <strong>quan hệ hình học</strong> giữa hai tín hiệu (trực giao!) — từ đó liên hệ chính xác công thức xác suất lỗi BER theo $d_E$ trên kênh AWGN.',
      solutionHtml:
        '<ol>' +
        '<li><strong>a) Tính $E_s, E_b$ và nhận diện góc giữa hai vector:</strong><br>' +
        '• $E_s = \\frac{E_{s_1} + E_{s_2}}{2} = \\frac{2 + 2}{2} = \\mathbf{2}$.<br>' +
        '• Vì có $m=2$ ký hiệu ($k = \\log_2 2 = 1$), nên $E_b = \\frac{E_s}{1} = \\mathbf{2}$.<br>' +
        '• <em>Kiểm tra thêm:</em> $d_E^2 = E_{s_1} + E_{s_2} - 2\\langle\\mathbf{s}_1, \\mathbf{s}_2\\rangle \\implies 4 = 2 + 2 - 2\\langle\\mathbf{s}_1, \\mathbf{s}_2\\rangle \\implies \\langle\\mathbf{s}_1, \\mathbf{s}_2\\rangle = 0$ (hai tín hiệu <strong>trực giao nhau</strong>!).</li>' +
        '<li><strong>b) Vai trò của khoảng cách Euclid đối với xác suất lỗi:</strong><br>' +
        'Trên kênh AWGN có phương sai nhiễu chiếu $\\sigma^2 = N_0/2$, xác suất nhầm giữa hai điểm cách nhau $d_E$ là: $$\\Pr(\\mathbf{s}_1 \\to \\mathbf{s}_2) = \\frac{1}{2}\\mathrm{erfc}\\!\\left(\\frac{d_E}{2\\sqrt{N_0}}\\right) = \\frac{1}{2}\\mathrm{erfc}\\!\\left(\\sqrt{\\frac{E_b}{2N_0}}\\right)$$ Vì $\\mathrm{erfc}$ giảm cực nhanh theo hàm mũ của $-d_E^2/(4N_0)$, <strong>$d_E$ (hay $d_{\\min}$) càng lớn thì biên an toàn trước nhiễu càng rộng và BER giảm càng mạnh!</strong> (Cùng $E_b=2$, nếu là đối cực $d_E=2\\sqrt{2}$ sẽ lợi hơn $3\\;\\mathrm{dB}$ so với trực giao $d_E=2$).</li>' +
        '</ol>',
      generalMethod: 'Khi biết $(E_{s_1}, E_{s_2}, d_E)$ của hệ nhị phân: luôn kiểm tra tích vô hướng qua định lý cos $\\langle s_1, s_2\\rangle = \\frac{E_{s_1}+E_{s_2}-d_E^2}{2}$ để phân loại hệ (bằng $0$: trực giao; bằng $-E_b$: đối cực), và thay thẳng $d_E$ vào $\\frac{1}{2}\\mathrm{erfc}(d_E/(2\\sqrt{N_0}))$.'
    }
  ]);
})();
