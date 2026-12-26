/* =========================================================
   Declarative SVG Diagrams Attached to Essay Exercises
   All SVG text uses clean Unicode; LaTeX goes in caption.
   Colors automatically adapt to Light & Dark modes.
   ========================================================= */
(function () {
  var R2 = Math.SQRT1_2;
  var S3_2 = Math.sqrt(3) / 2;

  function pskPts(n, R, labels, startDeg) {
    var out = [];
    for (var i = 0; i < n; i++) {
      var deg = (startDeg || 0) + (i * 360) / n;
      var rad = (deg * Math.PI) / 180;
      out.push({
        x: R * Math.cos(rad),
        y: R * Math.sin(rad),
        lbl: labels && labels[i] ? labels[i] : 's' + i
      });
    }
    return out;
  }

  window.KTTT_DATA.attachEssayDiagrams({
    // ================= CHƯƠNG 1 (4) =================
    'es-tb-1-3': {
      solutionDiagrams: {
        type: 'function_plot',
        cols: 2,
        panelW: 320,
        panelH: 205,
        title: 'So sánh tốc độ tăng của dung lượng kênh Shannon C',
        panels: [
          {
            title: 'C theo băng thông B (SNR = const)',
            xMin: 0, xMax: 10, yMin: 0, yMax: 35,
            xLabel: 'B (MHz)', yLabel: 'C (Mbps)',
            xTicks: [{ v: 2, lbl: '2' }, { v: 5, lbl: '5' }, { v: 10, lbl: '10' }],
            yTicks: [{ v: 10, lbl: '10' }, { v: 20, lbl: '20' }, { v: 30, lbl: '30' }],
            curves: [{ kind: 'polyline', pts: [[0, 0], [10, 33.2]], color: 'primary', width: 2.4 }],
            dots: [{ x: 5, y: 16.6, lbl: 'B', dy: -9 }, { x: 10, y: 33.2, lbl: '2B → ~2C', dx: -24, dy: -9, color: 'accent' }]
          },
          {
            title: 'C theo SNR tuyến tính (B = 1 MHz)',
            xMin: 0, xMax: 20, yMin: 0, yMax: 6,
            xLabel: 'SNR', yLabel: 'C (Mbps)',
            xTicks: [{ v: 5, lbl: '5' }, { v: 10, lbl: '10' }, { v: 20, lbl: '20' }],
            yTicks: [{ v: 2, lbl: '2' }, { v: 4, lbl: '4' }, { v: 6, lbl: '6' }],
            curves: [{
              kind: 'polyline',
              pts: (function () {
                var a = [];
                for (var x = 0; x <= 20; x += 0.5) a.push([x, Math.log(1 + x) / Math.LN2]);
                return a;
              })(),
              color: 'accent', width: 2.4
            }],
            dots: [
              { x: 10, y: 3.46, lbl: 'SNR', dy: 14 },
              { x: 20, y: 4.39, lbl: '2·SNR', dx: -14, dy: -10, color: 'warn' }
            ]
          }
        ],
        caption: 'Khi băng thông nhỏ vừa phải, tăng $B$ giúp $C$ tăng gần tuyến tính, còn tăng $\\mathrm{SNR}$ chỉ giúp $C$ tăng theo hàm $\\log_2$ (bão hòa nhanh).'
      }
    },

    'es-tb-1-5': {
      solutionDiagrams: {
        type: 'block_diagram',
        layout: 'chain',
        title: 'Sơ đồ khối tổng quát hệ thống truyền thông số',
        blocks: [
          { title: 'Nguồn tin', sub: 'Âm thanh/Ảnh', color: 'primary' },
          { title: 'Mã hóa nguồn', sub: 'Nén ZIP/MP3', color: 'accent' },
          { title: 'Mã hóa kênh', sub: 'Sửa lỗi LDPC', color: 'purple' },
          { title: 'Điều chế', sub: 'QPSK / QAM', color: 'primary' },
          { title: 'Kênh AWGN', sub: 'Cáp / Vô tuyến', color: 'warn' },
          { title: 'Giải điều chế', sub: 'MF / ML', color: 'primary' },
          { title: 'Giải mã', sub: 'Khôi phục bit', color: 'success' }
        ],
        subNote: 'Phía thu thực hiện ngược lại tuần tự: Giải điều chế → Giải mã kênh → Giải mã nguồn → Đích nhận tin',
        caption: 'Mỗi khối đảm nhận một nhiệm vụ độc lập: nén dư thừa (mã hóa nguồn), chống nhiễu (mã hóa kênh) và thích ứng vật lý với kênh (điều chế).'
      }
    },

    'es-tb-1-7': {
      solutionDiagrams: {
        type: 'function_plot',
        panelW: 540, panelH: 220,
        title: 'Hàm dung lượng kênh Shannon C(B) đồng biến trên [B_min, B_max]',
        xMin: 0, xMax: 12, yMin: 0, yMax: 1.6,
        xLabel: 'B / (S/N₀)', yLabel: 'C / (S/N₀)',
        xTicks: [{ v: 2, lbl: 'B_min' }, { v: 10, lbl: 'B_max' }],
        yTicks: [{ v: 0.5, lbl: '0.5' }, { v: 1.0, lbl: '1.0' }, { v: 1.4427, lbl: '1.44' }],
        curves: [{ kind: 'shannon', snrScale: 1, xStart: 0.05, xEnd: 12, color: 'primary', width: 2.5 }],
        hLines: [{ y: 1.4427, lbl: 'Tiệm cận 1.44·S/N₀', color: 'danger' }],
        vLines: [
          { x: 2, lbl: '', color: 'soft' },
          { x: 10, lbl: '', color: 'success' }
        ],
        dots: [
          { x: 2, y: 2 * Math.log(1.5) / Math.LN2, lbl: 'C(B_min)', dy: 15, color: 'soft' },
          { x: 10, y: 10 * Math.log(1.1) / Math.LN2, lbl: 'C_max tại B_max', dx: -16, dy: -10, status: 'ok' }
        ],
        caption: 'Vì $C\'(B) &gt; 0$ với mọi $B &gt; 0$, dung lượng Shannon luôn đạt cực đại tại biên phải $B = B_{\\max}$.'
      }
    },

    'es-tb-1-8': {
      solutionDiagrams: {
        type: 'function_plot',
        panelW: 540, panelH: 225,
        title: 'Giới hạn Shannon–Hartley khi băng thông B → ∞',
        xMin: 0, xMax: 25, yMin: 0, yMax: 1.75,
        xLabel: 'B / (S/N₀)', yLabel: 'C / (S/N₀)',
        xTicks: [{ v: 1, lbl: '1' }, { v: 5, lbl: '5' }, { v: 10, lbl: '10' }, { v: 20, lbl: '20' }],
        yTicks: [{ v: 0.5, lbl: '0.5' }, { v: 1.0, lbl: '1.0' }, { v: 1.4427, lbl: 'log₂e ≈ 1.44' }],
        curves: [{ kind: 'shannon', snrScale: 1, xStart: 0.05, xEnd: 25, color: 'primary', width: 2.6 }],
        hLines: [{ y: 1.4427, lbl: 'C_∞ = (S/N₀)·log₂e ≈ 1.44·S/N₀', color: 'danger' }],
        dots: [
          { x: 1, y: 1, lbl: 'x = 1', dy: 14, dx: 8, color: 'warn' },
          { x: 10, y: 10 * Math.log(1.1) / Math.LN2, lbl: 'x = 0.1', dy: 14, color: 'accent' }
        ],
        caption: 'Khi $B \\to \\infty$, đặt $x = \\frac{S}{BN_0} \\to 0$ (chứ không phải $x$ lớn!), ta thu giới hạn tiệm cận ngang $C_{\\infty} = \\frac{S}{N_0}\\log_2 e \\approx 1.44\\frac{S}{N_0}$.'
      }
    },

    // ================= CHƯƠNG 2 (7) =================
    'es-tb-2-1': {
      solutionDiagrams: {
        type: 'digital_4panels',
        caption: 'Phân biệt 4 loại tín hiệu theo hai trục rời rạc hóa: thời gian (liên tục/rời rạc) và biên độ (liên tục/rời rạc).'
      }
    },

    'es-tb-2-3': {
      solutionDiagrams: {
        type: 'function_plot',
        cols: 2,
        panelW: 315, panelH: 170,
        title: 'Phép biến đổi thời gian trên xung chữ nhật x(t) = rect(t/2)',
        panels: [
          {
            title: 'Gốc: x(t) trên [−1, 1]',
            xMin: -2, xMax: 3, yMin: -0.2, yMax: 1.4,
            xTicks: [{ v: -1, lbl: '-1' }, { v: 0, lbl: '0' }, { v: 1, lbl: '1' }, { v: 2, lbl: '2' }],
            yTicks: [{ v: 1, lbl: '1' }],
            curves: [{ kind: 'rect_freq', fShift: 0, halfW: 1, height: 1, color: 'primary', fill: true }]
          },
          {
            title: '1) x(t − 1): dịch phải 1 → [0, 2]',
            xMin: -2, xMax: 3, yMin: -0.2, yMax: 1.4,
            xTicks: [{ v: -1, lbl: '-1' }, { v: 0, lbl: '0' }, { v: 1, lbl: '1' }, { v: 2, lbl: '2' }],
            yTicks: [{ v: 1, lbl: '1' }],
            curves: [{ kind: 'rect_freq', fShift: 1, halfW: 1, height: 1, color: 'accent', fill: true }]
          },
          {
            title: '2) x(2t): nén 2 lần → [−0.5, 0.5]',
            xMin: -2, xMax: 3, yMin: -0.2, yMax: 1.4,
            xTicks: [{ v: -0.5, lbl: '-0.5' }, { v: 0, lbl: '0' }, { v: 0.5, lbl: '0.5' }, { v: 2, lbl: '2' }],
            yTicks: [{ v: 1, lbl: '1' }],
            curves: [{ kind: 'rect_freq', fShift: 0, halfW: 0.5, height: 1, color: 'purple', fill: true }]
          },
          {
            title: '3) x(−t + 1): lật & dịch phải 1 → [0, 2]',
            xMin: -2, xMax: 3, yMin: -0.2, yMax: 1.4,
            xTicks: [{ v: -1, lbl: '-1' }, { v: 0, lbl: '0' }, { v: 1, lbl: '1' }, { v: 2, lbl: '2' }],
            yTicks: [{ v: 1, lbl: '1' }],
            curves: [{ kind: 'rect_freq', fShift: 1, halfW: 1, height: 1, color: 'warn', fill: true }]
          }
        ],
        caption: 'Quy tắc hai điểm mút: giải $-1 \\le at+b \\le 1$ để xác định chính xác miền hỗ trợ mới của $y(t)=x(at+b)$.'
      }
    },

    'es-tb-2-4': {
      solutionDiagrams: {
        type: 'function_plot',
        cols: 2,
        panelW: 325, panelH: 205,
        title: 'Hiện tượng chồng phổ (Aliasing) khi f_max = 6 kHz, f_s = 8 kHz < 12 kHz',
        panels: [
          {
            title: 'Miền thời gian: sóng 6 kHz vs sóng giả 2 kHz',
            xMin: 0, xMax: 0.5, yMin: -1.35, yMax: 1.35,
            xLabel: 't (ms)', yLabel: 'x(t)',
            xTicks: [{ v: 0, lbl: '0' }, { v: 0.125, lbl: '0.125' }, { v: 0.25, lbl: '0.25' }, { v: 0.375, lbl: '0.375' }, { v: 0.5, lbl: '0.5' }],
            yTicks: [{ v: -1, lbl: '-1' }, { v: 1, lbl: '1' }],
            curves: [
              { kind: 'cos', A: 1, freq: 6, x0: 0, xEnd: 0.5, color: 'primary', width: 2 },
              { kind: 'cos', A: 1, freq: 2, x0: 0, xEnd: 0.5, color: 'danger', dashed: true, width: 2 }
            ],
            dots: [
              { x: 0, y: 1, status: 'ok' },
              { x: 0.125, y: 0, status: 'ok' },
              { x: 0.25, y: -1, status: 'ok' },
              { x: 0.375, y: 0, status: 'ok' },
              { x: 0.5, y: 1, status: 'ok' }
            ],
            legend: [
              { lbl: 'Gốc 6 kHz', color: 'primary' },
              { lbl: 'Sóng giả 2 kHz', color: 'danger', dashed: true }
            ]
          },
          {
            title: 'Miền tần số: phổ chồng lấn tại f_s = 8 kHz',
            xMin: -10, xMax: 10, yMin: 0, yMax: 1.35,
            xLabel: 'f (kHz)', yLabel: '|X_s(f)|',
            xTicks: [{ v: -8, lbl: '-8' }, { v: -6, lbl: '-6' }, { v: -2, lbl: '-2' }, { v: 2, lbl: '2' }, { v: 6, lbl: '6' }, { v: 8, lbl: '8' }],
            yTicks: [{ v: 1, lbl: '1' }],
            shadedBands: [{ x1: -4, x2: -2, lbl: '', color: 'danger' }, { x1: 2, x2: 4, lbl: 'Aliasing', color: 'danger' }],
            curves: [
              { kind: 'polyline', pts: [[-6, 0], [0, 1], [6, 0]], color: 'primary', width: 2 },
              { kind: 'polyline', pts: [[2, 0], [8, 1], [10, 0.67]], color: 'danger', dashed: true, width: 1.8 },
              { kind: 'polyline', pts: [[-10, 0.67], [-8, 1], [-2, 0]], color: 'danger', dashed: true, width: 1.8 }
            ],
            vLines: [{ x: 4, lbl: 'f_s/2', color: 'warn' }, { x: -4, lbl: '-f_s/2', color: 'warn', dx: -4, anchor: 'end' }]
          }
        ],
        caption: 'Vì $f_s = 8\\;\\mathrm{kHz} &lt; 2f_{\\max} = 12\\;\\mathrm{kHz}$, mọi mẫu của sóng $6\\;\\mathrm{kHz}$ trùng khít với sóng giả $f_a = |6 - 8| = 2\\;\\mathrm{kHz}$.'
      }
    },

    'es-tb-2-7': {
      solutionDiagrams: {
        type: 'function_plot',
        panelW: 520, panelH: 205,
        title: 'Tín hiệu hàm mũ nhân quả x(t) = A·e⁻ᵃᵗ·u(t) (a > 0)',
        xMin: -1, xMax: 5, yMin: -0.15, yMax: 1.35,
        xLabel: 't', yLabel: 'x(t)',
        xTicks: [{ v: -1, lbl: '-1' }, { v: 0, lbl: '0' }, { v: 1, lbl: '1/a' }, { v: 2, lbl: '2/a' }, { v: 4, lbl: '4/a' }],
        yTicks: [{ v: 0.368, lbl: 'A/e' }, { v: 1, lbl: 'A' }],
        curves: [
          { kind: 'polyline', pts: [[-1, 0], [0, 0]], color: 'primary', width: 2.3 },
          { kind: 'exp_decay', A: 1, a: 1, x0: 0, xEnd: 5, color: 'primary', fill: true, width: 2.4 },
          { kind: 'exp_decay', A: 1, a: 1, x0: 0, xEnd: 5, square: true, color: 'accent', dashed: true, width: 2 }
        ],
        dots: [{ x: 0, y: 1, lbl: '(0, A)', dx: 18, dy: -4, color: 'primary' }],
        legend: [
          { lbl: 'x(t) = A·e⁻ᵃᵗ·u(t)', color: 'primary' },
          { lbl: '|x(t)|² = A²·e⁻²ᵃᵗ (diện tích = A²/2a)', color: 'accent', dashed: true }
        ],
        caption: 'Hàm mũ suy giảm nhanh nên tích phân năng lượng $\\int_0^{\\infty} A^2 e^{-2at}\\,dt = \\frac{A^2}{2a}$ hội tụ hữu hạn ($P_x = 0$).'
      }
    },

    'es-tb-2-8': {
      solutionDiagrams: {
        type: 'block_diagram',
        layout: 'chain',
        title: 'Chuỗi ADC → Lưu trữ số → DAC trong máy ghi âm tiếng nói (4 kHz)',
        blocks: [
          { title: 'Micro', sub: 'Âm → Điện', color: 'primary' },
          { title: 'LPF chống gập', sub: 'fc = 4 kHz', color: 'warn' },
          { title: 'Lấy mẫu', sub: 'fs = 8 kHz', color: 'accent' },
          { title: 'Lượng tử + Mã', sub: '8 bit (256 mức)', color: 'purple' },
          { title: 'Bộ nhớ số', sub: '64 kbps PCM', color: 'primary' },
          { title: 'DAC + LPF', sub: 'Làm mượt → Loa', color: 'success' }
        ],
        subNote: 'Tốc độ bit PCM G.711: R_b = n × f_s = 8 bit × 8 000 mẫu/s = 64 kbps',
        caption: 'Toàn bộ 5 mắt xích thực tế từ thu âm tương tự, số hóa Nyquist 3 bước (Lấy mẫu – Lượng tử – Mã hóa), lưu trữ cho tới tái tạo.'
      }
    },

    'es-ot-u1': {
      solutionDiagrams: {
        type: 'function_plot',
        cols: 2,
        panelW: 325, panelH: 180,
        title: 'Minh họa 4 tín hiệu năng lượng / công suất (Bài mở đầu 1)',
        panels: [
          {
            title: 'a) A·cos(2πf₀t) — Công suất (P = A²/2)',
            xMin: -2, xMax: 2, yMin: -1.35, yMax: 1.35,
            xTicks: [{ v: -1, lbl: '-T₀' }, { v: 0, lbl: '0' }, { v: 1, lbl: 'T₀' }],
            yTicks: [{ v: -1, lbl: '-A' }, { v: 1, lbl: 'A' }],
            curves: [{ kind: 'cos', A: 1, freq: 1, x0: -2, xEnd: 2, color: 'primary', width: 2.1 }]
          },
          {
            title: 'b) Cắt 1 chu kỳ — Năng lượng (E = A²T₀/2)',
            xMin: -1.5, xMax: 1.5, yMin: -1.35, yMax: 1.35,
            xTicks: [{ v: -0.5, lbl: '-T₀/2' }, { v: 0, lbl: '0' }, { v: 0.5, lbl: 'T₀/2' }],
            yTicks: [{ v: -1, lbl: '-A' }, { v: 1, lbl: 'A' }],
            curves: [
              { kind: 'polyline', pts: [[-1.5, 0], [-0.5, 0]], color: 'accent', width: 2.2 },
              { kind: 'cos', A: 1, freq: 1, x0: -0.5, xEnd: 0.5, color: 'accent', fill: true, width: 2.2 },
              { kind: 'polyline', pts: [[0.5, 0], [1.5, 0]], color: 'accent', width: 2.2 }
            ]
          },
          {
            title: 'c) A·e⁻ᵃᵗ (t > 0) — Năng lượng (E = A²/2a)',
            xMin: -1, xMax: 4, yMin: -0.2, yMax: 1.3,
            xTicks: [{ v: 0, lbl: '0' }, { v: 1, lbl: '1/a' }, { v: 3, lbl: '3/a' }],
            yTicks: [{ v: 1, lbl: 'A' }],
            curves: [
              { kind: 'polyline', pts: [[-1, 0], [0, 0]], color: 'purple', width: 2.2 },
              { kind: 'exp_decay', A: 1, a: 1, x0: 0, xEnd: 4, color: 'purple', fill: true, width: 2.2 }
            ]
          },
          {
            title: 'd) Mô-đun |A·eʲ⁽²πᶠ⁰ᵗ⁺ᵠ⁾| = A — Công suất (P = A²)',
            xMin: -2, xMax: 2, yMin: -0.2, yMax: 1.4,
            xTicks: [{ v: -1, lbl: '-T₀' }, { v: 0, lbl: '0' }, { v: 1, lbl: 'T₀' }],
            yTicks: [{ v: 1, lbl: 'A' }],
            curves: [{ kind: 'polyline', pts: [[-2, 1], [2, 1]], color: 'warn', fill: true, width: 2.4 }]
          }
        ],
        caption: 'Hàm mũ phức có biên độ tức thời luôn bằng $|A|$ nên công suất $A^2$ lớn gấp đôi sóng cosine thực ($A^2/2$).'
      }
    },

    'es-ot-u2': {
      diagram: {
        type: 'function_plot',
        cols: 2,
        panelW: 325, panelH: 185,
        title: 'Đồ thị 2 tín hiệu g(t) (Bài mở đầu 2)',
        panels: [
          {
            title: 'a) Hàm mũ ghép mảnh (E = 8 → Năng lượng)',
            xMin: -2, xMax: 4, yMin: -0.3, yMax: 2.5,
            xLabel: 't', yLabel: 'g(t)',
            xTicks: [{ v: -1, lbl: '-1' }, { v: 0, lbl: '0' }, { v: 2, lbl: '2' }, { v: 4, lbl: '4' }],
            yTicks: [{ v: 1, lbl: '1' }, { v: 2, lbl: '2' }],
            curves: [
              { kind: 'polyline', pts: [[-2, 0], [-1, 0], [-1, 2], [0, 2]], color: 'primary', fill: true, width: 2.3 },
              { kind: 'exp_decay', A: 2, a: 0.5, x0: 0, xEnd: 4, color: 'primary', fill: true, width: 2.3 }
            ]
          },
          {
            title: 'b) Răng cưa tuần hoàn T = 2 (P = 1/3 → Công suất)',
            xMin: -3, xMax: 3, yMin: -1.35, yMax: 1.35,
            xLabel: 't', yLabel: 'g(t)',
            xTicks: [{ v: -3, lbl: '-3' }, { v: -1, lbl: '-1' }, { v: 0, lbl: '0' }, { v: 1, lbl: '1' }, { v: 3, lbl: '3' }],
            yTicks: [{ v: -1, lbl: '-1' }, { v: 1, lbl: '1' }],
            curves: [
              { kind: 'polyline', pts: [[-3, -1], [-1, 1]], color: 'accent', width: 2.2 },
              { kind: 'polyline', pts: [[-1, -1], [1, 1]], color: 'accent', width: 2.5 },
              { kind: 'polyline', pts: [[1, -1], [3, 1]], color: 'accent', width: 2.2 }
            ]
          }
        ],
        caption: 'Câu (a) tính năng lượng trên $[-1,0)$ và $[0,\\infty)$; câu (b) tính công suất trung bình trên đúng 1 chu kỳ $[-1,1)$.'
      }
    },

    // ================= CHƯƠNG 3 (10) =================
    'es-tb-3-1': {
      solutionDiagrams: {
        type: 'waveform',
        title: 'Dạng sóng 4-PAM (mã Gray: 00→−3, 01→−1, 11→+1, 10→+3) — Chuỗi 10011100',
        trackH: 138,
        yMin: -3.8, yMax: 3.8,
        yTicks: [{ v: -3, lbl: '-3' }, { v: -1, lbl: '-1' }, { v: 1, lbl: '+1' }, { v: 3, lbl: '+3' }],
        xTicks: ['0', '2µs', '4µs', '6µs', '8µs'],
        segments: [
          { bitLabel: '10 (+3)', parts: [[0, 1, 3]] },
          { bitLabel: '01 (−1)', parts: [[0, 1, -1]] },
          { bitLabel: '11 (+1)', parts: [[0, 1, 1]] },
          { bitLabel: '00 (−3)', parts: [[0, 1, -3]] }
        ],
        caption: 'Với $R_b = 1\\;\\mathrm{Mbps}$ và $k = 2$ bit/ký hiệu, mỗi ký hiệu chiếm $T = 2T_b = 2\\;\\mu\\mathrm{s}$.'
      }
    },

    'es-tb-3-2': {
      solutionDiagrams: {
        type: 'waveform',
        title: 'Dạng sóng 4-PSK Gray (f₀T = 2 chu kỳ/ký hiệu) — Chuỗi (10)(01)(11)(00)',
        trackH: 132,
        yMin: -1.3, yMax: 1.3,
        yTicks: [{ v: -1, lbl: '-V' }, { v: 0, lbl: '0' }, { v: 1, lbl: '+V' }],
        xTicks: ['0', '2µs', '4µs', '6µs', '8µs'],
        color: 'accent',
        segments: [
          { bitLabel: '10: +Vsin', kind: 'carrier', fn: 'sin', amp: 1, cycles: 2, phaseDeg: 0 },
          { bitLabel: '01: −Vsin', kind: 'carrier', fn: 'sin', amp: -1, cycles: 2, phaseDeg: 0 },
          { bitLabel: '11: −Vcos', kind: 'carrier', fn: 'cos', amp: -1, cycles: 2, phaseDeg: 0 },
          { bitLabel: '00: +Vcos', kind: 'carrier', fn: 'cos', amp: 1, cycles: 2, phaseDeg: 0 }
        ],
        caption: 'Quan sát rõ bước nhảy pha tại mỗi biên ký hiệu $2\\;\\mu\\mathrm{s},\\ 4\\;\\mu\\mathrm{s},\\ 6\\;\\mu\\mathrm{s}$ (tổng cộng $8$ chu kỳ sóng mang trên $8\\;\\mu\\mathrm{s}$).'
      }
    },

    'es-tb-3-3': {
      solutionDiagrams: {
        type: 'waveform',
        title: 'So sánh 4 mã đường truyền cho chuỗi bit 10011100 (T_b = 1 µs)',
        trackH: 96,
        tracks: [
          {
            title: 'a) NRZ lưỡng cực (Bipolar NRZ: 1→+A, 0→−A)',
            yMin: -1.3, yMax: 1.3, yTicks: [{ v: -1, lbl: '-A' }, { v: 1, lbl: '+A' }],
            xTicks: ['0', '1', '2', '3', '4', '5', '6', '7', '8µs'],
            color: 'primary',
            segments: [
              { bitLabel: '1', parts: [[0, 1, 1]] }, { bitLabel: '0', parts: [[0, 1, -1]] },
              { bitLabel: '0', parts: [[0, 1, -1]] }, { bitLabel: '1', parts: [[0, 1, 1]] },
              { bitLabel: '1', parts: [[0, 1, 1]] }, { bitLabel: '1', parts: [[0, 1, 1]] },
              { bitLabel: '0', parts: [[0, 1, -1]] }, { bitLabel: '0', parts: [[0, 1, -1]] }
            ]
          },
          {
            title: 'b) NRZ đơn cực (Unipolar NRZ: 1→+A, 0→0)',
            yMin: -0.35, yMax: 1.3, yTicks: [{ v: 0, lbl: '0' }, { v: 1, lbl: '+A' }],
            xTicks: ['0', '1', '2', '3', '4', '5', '6', '7', '8µs'],
            color: 'accent',
            segments: [
              { bitLabel: '1', parts: [[0, 1, 1]] }, { bitLabel: '0', parts: [[0, 1, 0]] },
              { bitLabel: '0', parts: [[0, 1, 0]] }, { bitLabel: '1', parts: [[0, 1, 1]] },
              { bitLabel: '1', parts: [[0, 1, 1]] }, { bitLabel: '1', parts: [[0, 1, 1]] },
              { bitLabel: '0', parts: [[0, 1, 0]] }, { bitLabel: '0', parts: [[0, 1, 0]] }
            ]
          },
          {
            title: 'c) RZ lưỡng cực (Bipolar RZ: nửa sau luôn về 0)',
            yMin: -1.3, yMax: 1.3, yTicks: [{ v: -1, lbl: '-A' }, { v: 0, lbl: '0' }, { v: 1, lbl: '+A' }],
            xTicks: ['0', '1', '2', '3', '4', '5', '6', '7', '8µs'],
            color: 'purple',
            segments: [
              { bitLabel: '1', parts: [[0, 0.5, 1], [0.5, 1, 0]] }, { bitLabel: '0', parts: [[0, 0.5, -1], [0.5, 1, 0]] },
              { bitLabel: '0', parts: [[0, 0.5, -1], [0.5, 1, 0]] }, { bitLabel: '1', parts: [[0, 0.5, 1], [0.5, 1, 0]] },
              { bitLabel: '1', parts: [[0, 0.5, 1], [0.5, 1, 0]] }, { bitLabel: '1', parts: [[0, 0.5, 1], [0.5, 1, 0]] },
              { bitLabel: '0', parts: [[0, 0.5, -1], [0.5, 1, 0]] }, { bitLabel: '0', parts: [[0, 0.5, -1], [0.5, 1, 0]] }
            ]
          },
          {
            title: 'd) RZ đơn cực (Unipolar RZ: bit 1 xung rộng T_b/2)',
            yMin: -0.35, yMax: 1.3, yTicks: [{ v: 0, lbl: '0' }, { v: 1, lbl: '+A' }],
            xTicks: ['0', '1', '2', '3', '4', '5', '6', '7', '8µs'],
            color: 'warn',
            segments: [
              { bitLabel: '1', parts: [[0, 0.5, 1], [0.5, 1, 0]] }, { bitLabel: '0', parts: [[0, 1, 0]] },
              { bitLabel: '0', parts: [[0, 1, 0]] }, { bitLabel: '1', parts: [[0, 0.5, 1], [0.5, 1, 0]] },
              { bitLabel: '1', parts: [[0, 0.5, 1], [0.5, 1, 0]] }, { bitLabel: '1', parts: [[0, 0.5, 1], [0.5, 1, 0]] },
              { bitLabel: '0', parts: [[0, 1, 0]] }, { bitLabel: '0', parts: [[0, 1, 0]] }
            ]
          }
        ],
        caption: 'Hai mã RZ tự quay về $0$ ở nửa sau mỗi chu kỳ bit nên dễ khôi phục đồng hồ hơn nhưng tiêu tốn băng thông gấp đôi NRZ.'
      }
    },

    'es-tb-3-4': {
      solutionDiagrams: {
        type: 'hypercube',
        title: 'Siêu lập phương không gian Hamming H₃ (8 đỉnh, 12 cạnh d_H = 1)',
        highlights: [
          { from: '000', to: '111', color: 'danger', dashed: true, lbl: 'd_H = 3', dx: -16, dy: -8 },
          { from: '101', to: '100', color: 'success', lbl: 'd_H = 1', dy: 14 },
          { from: '001', to: '011', color: 'accent', lbl: 'd_H = 1', dx: 26, dy: 2 }
        ],
        note: 'Mỗi đỉnh có bậc 3 ⇒ Tổng số cặp không thứ tự d_H = 1 là (8×3)/2 = 12 cạnh',
        caption: 'Khoảng cách Hamming $d_H(\\mathbf{u},\\mathbf{v})$ chính là số cạnh ngắn nhất nối hai đỉnh trên khối lập phương đơn vị $\\mathbb{H}_3$.'
      }
    },

    'es-tb-3-5': {
      solutionDiagrams: {
        type: 'hypercube',
        title: 'Ánh xạ 8 tín hiệu M = {s₀..s₇} lên chu trình Gray trên H₃',
        labels: {
          '000': 's₀', '001': 's₁', '011': 's₂', '010': 's₃',
          '110': 's₄', '111': 's₅', '101': 's₆', '100': 's₇'
        },
        highlights: [
          { from: '000', to: '001', color: 'accent' },
          { from: '001', to: '011', color: 'accent' },
          { from: '011', to: '010', color: 'accent' },
          { from: '010', to: '110', color: 'accent' },
          { from: '110', to: '111', color: 'accent' },
          { from: '111', to: '101', color: 'accent' },
          { from: '101', to: '100', color: 'accent' },
          { from: '100', to: '000', color: 'warn', dashed: true }
        ],
        note: 'Chu trình khép kín đi qua đủ 8 đỉnh: mỗi ký hiệu kề nhau chỉ khác đúng 1 bit',
        caption: 'Đây chính là nền tảng gán nhãn Gray vòng tròn cho điều chế $8$-PSK ($3$ bit/ký hiệu).'
      }
    },

    'es-ot-1': {
      solutionDiagrams: {
        type: 'waveform',
        title: 'Dạng sóng 2 mức bất đối xứng (−3 và +10) — Chuỗi 0110011',
        trackH: 132,
        yMin: -5, yMax: 12,
        yTicks: [{ v: -3, lbl: '-3' }, { v: 0, lbl: '0' }, { v: 10, lbl: '+10' }],
        xTicks: ['0', 'T', '2T', '3T', '4T', '5T', '6T', '7T'],
        segments: [
          { bitLabel: '0', parts: [[0, 1, -3]] },
          { bitLabel: '1', parts: [[0, 1, 10]] },
          { bitLabel: '1', parts: [[0, 1, 10]] },
          { bitLabel: '0', parts: [[0, 1, -3]] },
          { bitLabel: '0', parts: [[0, 1, -3]] },
          { bitLabel: '1', parts: [[0, 1, 10]] },
          { bitLabel: '1', parts: [[0, 1, 10]] }
        ],
        caption: 'Chòm sao bất đối xứng quanh $0$ có giá trị trung bình khác $0$ ($\\mu_a = +3.5$ nếu đồng xác suất), nên phổ xuất hiện vạch DC mạnh.'
      }
    },

    'es-ot-2': {
      solutionDiagrams: {
        type: 'waveform',
        title: 'Dạng sóng 4-ASK (f₀T = 2, nhãn tự nhiên: 00→+3, 01→+1, 10→−2, 11→−4)',
        trackH: 145,
        yMin: -4.6, yMax: 4.6,
        yTicks: [{ v: -4, lbl: '-4' }, { v: -2, lbl: '-2' }, { v: 1, lbl: '+1' }, { v: 3, lbl: '+3' }],
        xTicks: ['0', 'T', '2T', '3T', '4T'],
        color: 'primary',
        segments: [
          { bitLabel: '10 (s₃: −2cos)', kind: 'carrier', fn: 'cos', amp: -2, cycles: 2 },
          { bitLabel: '01 (s₂: +1cos)', kind: 'carrier', fn: 'cos', amp: 1, cycles: 2 },
          { bitLabel: '11 (s₄: −4cos)', kind: 'carrier', fn: 'cos', amp: -4, cycles: 2 },
          { bitLabel: '00 (s₁: +3cos)', kind: 'carrier', fn: 'cos', amp: 3, cycles: 2 }
        ],
        caption: 'Dấu âm tương đương đảo pha $180^\\circ$ so với $+\\cos(2\\pi f_0 t)$; mỗi ô chứa đúng $f_0 T = 2$ chu kỳ sóng mang.'
      }
    },

    'es-ot-3': {
      solutionDiagrams: {
        type: 'waveform',
        title: 'Dạng sóng 2-FSK trực giao (f₁T = 1, f₂T = 2) — Chuỗi 10011100',
        trackH: 126,
        yMin: -1.35, yMax: 1.35,
        yTicks: [{ v: -1, lbl: '-1' }, { v: 0, lbl: '0' }, { v: 1, lbl: '+1' }],
        xTicks: ['0', 'T', '2T', '3T', '4T', '5T', '6T', '7T', '8T'],
        color: 'accent',
        segments: [
          { bitLabel: '1 (f₂)', kind: 'carrier', fn: 'cos', amp: 1, cycles: 2 },
          { bitLabel: '0 (f₁)', kind: 'carrier', fn: 'cos', amp: 1, cycles: 1 },
          { bitLabel: '0 (f₁)', kind: 'carrier', fn: 'cos', amp: 1, cycles: 1 },
          { bitLabel: '1 (f₂)', kind: 'carrier', fn: 'cos', amp: 1, cycles: 2 },
          { bitLabel: '1 (f₂)', kind: 'carrier', fn: 'cos', amp: 1, cycles: 2 },
          { bitLabel: '1 (f₂)', kind: 'carrier', fn: 'cos', amp: 1, cycles: 2 },
          { bitLabel: '0 (f₁)', kind: 'carrier', fn: 'cos', amp: 1, cycles: 1 },
          { bitLabel: '0 (f₁)', kind: 'carrier', fn: 'cos', amp: 1, cycles: 1 }
        ],
        caption: 'Đường bao biên độ không đổi bằng $1$ và nối liên tục tại $+1$ ở mọi biên $nT$ (pha liên tục CPFSK).'
      }
    },

    'es-ot-4': {
      solutionDiagrams: {
        type: 'waveform',
        title: 'Dạng sóng Unipolar RZ (2P_{T/2}(t) và 0) — Chuỗi 10011100',
        trackH: 122,
        yMin: -0.4, yMax: 2.5,
        yTicks: [{ v: 0, lbl: '0' }, { v: 2, lbl: '+2' }],
        xTicks: ['0', 'T', '2T', '3T', '4T', '5T', '6T', '7T', '8T'],
        color: 'warn',
        segments: [
          { bitLabel: '1', parts: [[0, 0.5, 2], [0.5, 1, 0]] }, { bitLabel: '0', parts: [[0, 1, 0]] },
          { bitLabel: '0', parts: [[0, 1, 0]] }, { bitLabel: '1', parts: [[0, 0.5, 2], [0.5, 1, 0]] },
          { bitLabel: '1', parts: [[0, 0.5, 2], [0.5, 1, 0]] }, { bitLabel: '1', parts: [[0, 0.5, 2], [0.5, 1, 0]] },
          { bitLabel: '0', parts: [[0, 1, 0]] }, { bitLabel: '0', parts: [[0, 1, 0]] }
        ],
        caption: 'Ba bit <code>111</code> liên tiếp vẫn tạo $3$ xung tách rời có sườn xuống về $0$ tại mỗi nửa chu kỳ $nT + T/2$.'
      }
    },

    'es-ot-5': {
      solutionDiagrams: {
        type: 'waveform',
        title: 'Dạng sóng 4-PAM (nhãn tự nhiên: 00→+3, 01→+1, 10→−1, 11→−3) — Chuỗi 10011100',
        trackH: 136,
        yMin: -3.8, yMax: 3.8,
        yTicks: [{ v: -3, lbl: '-3' }, { v: -1, lbl: '-1' }, { v: 1, lbl: '+1' }, { v: 3, lbl: '+3' }],
        xTicks: ['0', 'T', '2T', '3T', '4T'],
        segments: [
          { bitLabel: '10 (−1)', parts: [[0, 1, -1]] },
          { bitLabel: '01 (+1)', parts: [[0, 1, 1]] },
          { bitLabel: '11 (−3)', parts: [[0, 1, -3]] },
          { bitLabel: '00 (+3)', parts: [[0, 1, 3]] }
        ],
        caption: 'Với ánh xạ tự nhiên của tài liệu Ôn tập, 4 cặp bit tạo các mức lần lượt $-1, +1, -3, +3$ (so sánh với ánh xạ Gray ở BT 3.1).'
      }
    },

    // ================= CHƯƠNG 4 (15) =================
    'es-tb-4-1': {
      solutionDiagrams: {
        type: 'constellation', dim: 1, width: 480, height: 145,
        title: 'Không gian tín hiệu 1D: M = {0, +P_T(t)} (b₁ = P_T/√T)',
        points: [
          { x: 0, y: 0, lbl: 's₁ (0)', dy: 21, color: 'accent' },
          { x: 1, y: 0, lbl: 's₂ (√T)', dy: 21 }
        ],
        dminPair: [0, 1, 'd_min = √T'],
        xMin: -0.5, xMax: 1.5,
        caption: 'Chòm sao đơn cực 1 chiều: năng lượng trung bình $E_s = E_b = \\frac{T}{2}$.'
      }
    },

    'es-tb-4-2': {
      solutionDiagrams: {
        type: 'constellation', dim: 1, width: 480, height: 145,
        title: 'Không gian tín hiệu 1D: 2-PSK thông dải (b₁ = √(2/T)·P_T·cos)',
        points: [
          { x: -1, y: 0, lbl: 's₂ (−√(T/2))', dy: 21 },
          { x: 1, y: 0, lbl: 's₁ (+√(T/2))', dy: 21 }
        ],
        dminPair: [0, 1, 'd_min = √(2T)'],
        xMin: -1.6, xMax: 1.6,
        caption: 'Đối xứng qua gốc $O$, bảo toàn năng lượng $\\|\\mathbf{s}_i\\|^2 = T/2 = E_{s_i}$.'
      }
    },

    'es-tb-4-4': {
      solutionDiagrams: {
        type: 'constellation',
        cols: 3, panelW: 218, panelH: 165,
        panels: [
          {
            dim: 1, title: 'NRZ lưỡng cực (1D)', xMin: -1.6, xMax: 1.6,
            points: [{ x: -1, y: 0, lbl: '−V√T' }, { x: 1, y: 0, lbl: '+V√T' }],
            dminPair: [0, 1, '2V√T']
          },
          {
            dim: 1, title: 'NRZ đơn cực (1D)', xMin: -0.4, xMax: 1.6,
            points: [{ x: 0, y: 0, lbl: '0' }, { x: 1, y: 0, lbl: 'V√T' }],
            dminPair: [0, 1, 'V√T']
          },
          {
            dim: 1, title: '4-PAM (1D, Gray)', xMin: -2, xMax: 2,
            points: [
              { x: -1.5, y: 0, lbl: '-3a', sub: '00' },
              { x: -0.5, y: 0, lbl: '-a', sub: '01' },
              { x: 0.5, y: 0, lbl: '+a', sub: '11' },
              { x: 1.5, y: 0, lbl: '+3a', sub: '10' }
            ],
            dminPair: [1, 2, '2a']
          },
          {
            dim: 1, title: '2-PSK / BPSK (1D)', xMin: -1.6, xMax: 1.6,
            points: [{ x: -1, y: 0, lbl: '−√Eb' }, { x: 1, y: 0, lbl: '+√Eb' }],
            dminPair: [0, 1, '2√Eb']
          },
          {
            dim: 2, title: '4-PSK / QPSK (2D)', circleR: 1,
            points: pskPts(4, 1, ['00', '01', '11', '10'], 45)
          },
          {
            dim: 2, title: '2-FSK trực giao (2D)', rightAngle: true,
            points: [{ x: 1, y: 0, lbl: 's₁' }, { x: 0, y: 1, lbl: 's₂' }],
            dminPair: [0, 1, '√(2Eb)', 14, -4]
          }
        ],
        caption: 'Toàn cảnh 6 chòm sao điều chế kinh điển trong không gian tín hiệu Euclid (BT 4.4).'
      }
    },

    'es-tb-4-5': {
      solutionDiagrams: {
        type: 'constellation', dim: 2, width: 350, height: 260,
        title: 'Chòm sao trực giao {V·P_T·cos, V·P_T·sin}',
        rightAngle: true, rays: true,
        points: [
          { x: 1, y: 0, lbl: 's₁(R, 0)', dx: 6, dy: 16, anchor: 'middle' },
          { x: 0, y: 1, lbl: 's₂(0, R)', dx: 10, dy: -2, anchor: 'start' }
        ],
        dminPair: [0, 1, 'd = R√2 = V√T', 24, -4],
        note: 'Đặt R = V√(T/2) — hai vector vuông góc tại gốc O',
        caption: 'Vì $\\langle s_1, s_2\\rangle = 0$ nên góc giữa hai vector tín hiệu đúng bằng $90^\\circ$ ($E_s = E_b = V^2 T / 2$).'
      }
    },

    'es-tb-4-6': {
      solutionDiagrams: {
        type: 'constellation', dim: 2, width: 360, height: 240,
        title: 'Hai vector s₁ = (1, 1) và s₂ = (−1, 1)',
        rays: true,
        points: [
          { x: 1, y: 1, lbl: 's₁(1, 1)' },
          { x: -1, y: 1, lbl: 's₂(−1, 1)' }
        ],
        dminPair: [0, 1, 'd_E = 2'],
        caption: 'Khoảng cách Euclid $d_E = \\sqrt{(1-(-1))^2 + (1-1)^2} = 2$; việc hoán đổi nhãn không làm đổi $d_E$ hay SER.'
      }
    },

    'es-tb-4-7': {
      solutionDiagrams: {
        type: 'constellation', dim: 2, width: 460, height: 270,
        title: 'Chòm sao 8-QAM chữ nhật {(±1, ±1), (±3, ±1)}',
        axisLabels: ['I (φ₁)', 'Q (φ₂)'],
        lines: [
          { x1: -2, y1: -3, x2: -2, y2: 3 },
          { x1: 0, y1: -3, x2: 0, y2: 3 },
          { x1: 2, y1: -3, x2: 2, y2: 3 },
          { x1: -4, y1: 0, x2: 4, y2: 0 }
        ],
        points: [
          { x: -3, y: 1, lbl: '(-3,1)' }, { x: -1, y: 1, lbl: '(-1,1)' },
          { x: 1, y: 1, lbl: '(1,1)' }, { x: 3, y: 1, lbl: '(3,1)' },
          { x: -3, y: -1, lbl: '(-3,-1)' }, { x: -1, y: -1, lbl: '(-1,-1)' },
          { x: 1, y: -1, lbl: '(1,-1)' }, { x: 3, y: -1, lbl: '(3,-1)' }
        ],
        dminPair: [2, 3, 'd_min = 2'],
        note: 'E_s = 6, E_b = E_s / log₂8 = 2 (tiết kiệm công suất hơn 8-PSK)',
        caption: 'Các đường nét đứt là biên Voronoi tự nhiên chia mặt phẳng thành $8$ ô quyết định chữ nhật.'
      }
    },

    'es-tb-4-8': {
      solutionDiagrams: {
        type: 'constellation', dim: 2, width: 350, height: 270,
        title: 'Chòm sao 4-PSK (θᵢ ∈ {0, π/2, π, 3π/2})',
        circleR: 1, rays: true,
        points: [
          { x: 1, y: 0, lbl: 's₀(1,0)', dx: 8, dy: 16, anchor: 'start' },
          { x: 0, y: 1, lbl: 's₁(0,1)', dx: 10, dy: -2, anchor: 'start' },
          { x: -1, y: 0, lbl: 's₂(−1,0)', dx: -8, dy: 16, anchor: 'end' },
          { x: 0, y: -1, lbl: 's₃(0,−1)', dx: 10, dy: 12, anchor: 'start' }
        ],
        dminPair: [0, 1, 'd_min = √2', 20, -4],
        caption: 'Bốn điểm nằm trên đường tròn đơn vị bán kính $R = 1$ trong cơ sở $\\left\\{\\sqrt{\\frac{2}{T}}P_T\\cos,\\ -\\sqrt{\\frac{2}{T}}P_T\\sin\\right\\}$.'
      }
    },

    'es-ot-6': {
      solutionDiagrams: {
        type: 'constellation', dim: 1, width: 480, height: 145,
        title: 'Không gian tín hiệu 1D: NRZ lưỡng cực (±V·P_T(t))',
        points: [
          { x: -1, y: 0, lbl: 's₂ (−V√T)', dy: 21 },
          { x: 1, y: 0, lbl: 's₁ (+V√T)', dy: 21 }
        ],
        dminPair: [0, 1, 'd_min = 2V√T'],
        xMin: -1.6, xMax: 1.6,
        caption: 'Cơ sở trực chuẩn $b_1(t) = \\frac{1}{\\sqrt{T}}P_T(t)$, $E_s = E_b = V^2 T$.'
      }
    },

    'es-ot-7': {
      solutionDiagrams: {
        type: 'constellation', dim: 1, width: 480, height: 145,
        title: 'Không gian tín hiệu 1D: NRZ đơn cực (+V·P_T(t), 0)',
        points: [
          { x: 0, y: 0, lbl: 's₂ (0)', dy: 21, color: 'accent' },
          { x: 1, y: 0, lbl: 's₁ (+V√T)', dy: 21 }
        ],
        dminPair: [0, 1, 'd_min = V√T'],
        xMin: -0.5, xMax: 1.6,
        caption: 'Với cùng biên độ $V$, khoảng cách chỉ bằng một nửa NRZ lưỡng cực (kém $3\\;\\mathrm{dB}$ theo cùng $E_b$).'
      }
    },

    'es-ot-8': {
      solutionDiagrams: {
        type: 'constellation', dim: 1, width: 480, height: 145,
        title: 'Không gian tín hiệu 1D: 2-PSK (±A·P_T·cos)',
        points: [
          { x: -1, y: 0, lbl: 's₂ (−A√(T/2))', dy: 21 },
          { x: 1, y: 0, lbl: 's₁ (+A√(T/2))', dy: 21 }
        ],
        dminPair: [0, 1, 'd_min = A√(2T)'],
        xMin: -1.6, xMax: 1.6,
        caption: 'Cơ sở $b_1(t) = \\sqrt{\\frac{2}{T}}P_T(t)\\cos(2\\pi f_0 t)$, $E_s = E_b = \\frac{A^2 T}{2}$.'
      }
    },

    'es-ot-9': {
      solutionDiagrams: {
        type: 'constellation', dim: 2, width: 360, height: 270,
        title: 'Chòm sao 4-PSK (2D) — Bán kính R = A√(T/2)',
        circleR: 1, rays: true,
        points: [
          { x: 1, y: 0, lbl: 's₁(R, 0)', dx: 8, dy: 16, anchor: 'start' },
          { x: 0, y: 1, lbl: 's₂(0, R)', dx: 10, dy: -2, anchor: 'start' },
          { x: -1, y: 0, lbl: 's₃(−R, 0)', dx: -8, dy: 16, anchor: 'end' },
          { x: 0, y: -1, lbl: 's₄(0, −R)', dx: 10, dy: 12, anchor: 'start' }
        ],
        dminPair: [0, 1, 'd_min = R√2 = A√T', 26, -4],
        caption: 'Bốn điểm nằm đều trên vòng tròn năng lượng $E_s = R^2 = \\frac{A^2 T}{2}$ ($E_b = \\frac{A^2 T}{4}$).'
      }
    },

    'es-ot-10a': {
      solutionDiagrams: {
        type: 'waveform',
        title: '3 xung đầu vào: x₃(t) = x₁(t) + x₂(t) (phụ thuộc tuyến tính ⇒ d = 2)',
        trackH: 82,
        tracks: [
          { title: 'x₁(t) = 1 trên [0, 2]', yMin: -0.2, yMax: 1.35, yTicks: [{ v: 1, lbl: '1' }], xTicks: ['0', '1', '2', '3'], color: 'primary', segments: [{ parts: [[0, 1, 1]] }, { parts: [[0, 1, 1]] }, { parts: [[0, 1, 0]] }] },
          { title: 'x₂(t) = 1 trên [2, 3] (trực giao x₁)', yMin: -0.2, yMax: 1.35, yTicks: [{ v: 1, lbl: '1' }], xTicks: ['0', '1', '2', '3'], color: 'accent', segments: [{ parts: [[0, 1, 0]] }, { parts: [[0, 1, 0]] }, { parts: [[0, 1, 1]] }] },
          { title: 'x₃(t) = 1 trên [0, 3] (= x₁ + x₂)', yMin: -0.2, yMax: 1.35, yTicks: [{ v: 1, lbl: '1' }], xTicks: ['0', '1', '2', '3'], color: 'purple', segments: [{ parts: [[0, 1, 1]] }, { parts: [[0, 1, 1]] }, { parts: [[0, 1, 1]] }] }
        ],
        caption: 'Hai đoạn hỗ trợ rời nhau $[0,2]$ và $[2,3]$ tạo thành cơ sở trực chuẩn 2 chiều $b_1 = x_1/\\sqrt{2},\\ b_2 = x_2$.'
      }
    },

    'es-ot-10b': {
      solutionDiagrams: {
        type: 'waveform',
        title: '3 xung bậc thang trực giao (hàm Walsh–Hadamard) trên [0, 4]',
        trackH: 86,
        tracks: [
          { title: 's₁(t) = +1/3 trên [0, 4] (E₁ = 4/9)', yMin: -0.45, yMax: 0.45, yTicks: [{ v: -0.33, lbl: '-1/3' }, { v: 0.33, lbl: '+1/3' }], xTicks: ['0', '1', '2', '3', '4'], color: 'primary', segments: [{ parts: [[0, 1, 0.33]] }, { parts: [[0, 1, 0.33]] }, { parts: [[0, 1, 0.33]] }, { parts: [[0, 1, 0.33]] }] },
          { title: 's₂(t) = ±1/5 (E₂ = 4/25)', yMin: -0.32, yMax: 0.32, yTicks: [{ v: -0.2, lbl: '-1/5' }, { v: 0.2, lbl: '+1/5' }], xTicks: ['0', '1', '2', '3', '4'], color: 'accent', segments: [{ parts: [[0, 1, 0.2]] }, { parts: [[0, 1, 0.2]] }, { parts: [[0, 1, -0.2]] }, { parts: [[0, 1, -0.2]] }] },
          { title: 's₃(t) = ±1/4 (E₃ = 1/4)', yMin: -0.38, yMax: 0.38, yTicks: [{ v: -0.25, lbl: '-1/4' }, { v: 0.25, lbl: '+1/4' }], xTicks: ['0', '1', '2', '3', '4'], color: 'purple', segments: [{ parts: [[0, 1, 0.25]] }, { parts: [[0, 1, -0.25]] }, { parts: [[0, 1, 0.25]] }, { parts: [[0, 1, -0.25]] }] }
        ],
        caption: 'Với mọi cặp tín hiệu, hai khoảng cùng dấu triệt tiêu đúng hai khoảng trái dấu ⇒ đôi một trực giao.'
      }
    },

    'es-ontap-1': {
      solutionDiagrams: {
        type: 'constellation', dim: 2, width: 350, height: 255,
        title: 'Chòm sao 2D trực giao {A·sin, −A·cos}',
        rightAngle: true, rays: true,
        points: [
          { x: 1, y: 0, lbl: 's₁(R, 0)', dx: 6, dy: 16, anchor: 'middle' },
          { x: 0, y: 1, lbl: 's₂(0, R)', dx: 10, dy: -2, anchor: 'start' }
        ],
        dminPair: [0, 1, 'd = A√T', 20, -4],
        note: 'R = A√(T/2), E_s = E_b = A²T/2',
        caption: 'Chòm sao trực giao trong cơ sở $b_1 = \\sqrt{\\frac{2}{T}}P_T\\sin$, $b_2 = -\\sqrt{\\frac{2}{T}}P_T\\cos$.'
      }
    },

    'es-ex-ck241': {
      diagram: {
        type: 'constellation', dim: 2, width: 380, height: 290,
        title: 'Đề CK 2024.1 (#6c3235): Chòm sao 3 điểm trên đường tròn R = A√(T/2)',
        circleR: 1, rays: true,
        axisLabels: ['φ₁ (sin)', 'φ₂ (−cos)'],
        points: [
          { x: 1, y: 0, lbl: 's₁(R, 0)', sub: '0°', dx: 8, dy: 16, anchor: 'start' },
          { x: 0, y: 1, lbl: 's₂(0, R)', sub: '90°', dx: 10, dy: -2, anchor: 'start' },
          { x: -S3_2, y: -0.5, lbl: 's₃(−√3R/2, −R/2)', sub: '−150°', dx: -6, dy: 18, anchor: 'middle', color: 'accent' }
        ],
        note: 'E₁ = E₂ = E₃ = R² = A²T/2, E_b = E_s / log₂3',
        caption: 'Ba điểm cùng cách gốc một đoạn $R = A\\sqrt{T/2}$: $s_3$ là tổ hợp tuyến tính của $s_1$ và $s_2$ nên không gian chỉ có $d=2$ chiều.'
      }
    },

    // ================= CHƯƠNG 5 (3) =================
    'es-tb-5-5': {
      solutionDiagrams: {
        type: 'constellation', dim: 2, width: 380, height: 280,
        title: 'Quyết định ML cho r = (0.2, 0.7) trên miền Voronoi chéo',
        voronoi: 'diag', circleR: 1,
        points: [
          { x: -1, y: 0, lbl: 's₂(−1, 0)', dx: -8, dy: 16, anchor: 'end' },
          { x: 1, y: 0, lbl: 's₀(1, 0)', dx: 8, dy: 16, anchor: 'start' },
          { x: 0, y: 1, lbl: 's₁(0, 1) ✓', dx: 8, dy: -6, anchor: 'start', color: 'success' },
          { x: 0, y: -1, lbl: 's₃(0, −1)', dx: 8, dy: 14, anchor: 'start' }
        ],
        rxPoint: { x: 0.2, y: 0.7, lbl: 'r(0.2, 0.7)', nearestIdx: 2, dx: 8, dy: 10 },
        caption: 'Vì $d^2(\\mathbf{r},\\mathbf{s}_1) = 0.04 + 0.09 = 0.13$ nhỏ nhất (rơi vào quạt $y &gt; |x|$), bộ thu ML quyết định $\\mathbf{s}_1 = (0, 1)$.'
      }
    },

    'es-tb-5-6': {
      solutionDiagrams: {
        type: 'constellation', dim: 2, width: 360, height: 270,
        title: '4 miền Voronoi của chòm sao QPSK {(±1, ±1)}',
        voronoi: 'axes',
        points: [
          { x: 1, y: 1, lbl: 's₁(1, 1)' },
          { x: -1, y: 1, lbl: 's₂(−1, 1)' },
          { x: -1, y: -1, lbl: 's₃(−1, −1)' },
          { x: 1, y: -1, lbl: 's₄(1, −1)' }
        ],
        regionLabels: [
          { x: 0.9, y: 0.3, lbl: 'V₁ (x>0, y>0)', color: 'primary' },
          { x: -0.9, y: 0.3, lbl: 'V₂ (x<0, y>0)', color: 'accent' },
          { x: -0.9, y: -0.35, lbl: 'V₃ (x<0, y<0)', color: 'purple' },
          { x: 0.9, y: -0.35, lbl: 'V₄ (x>0, y<0)', color: 'warn' }
        ],
        caption: 'Hai trục tọa độ $x = 0$ và $y = 0$ là hai đường trung trực chia mặt phẳng thành 4 góc phần tư rời nhau.'
      }
    },

    'es-tb-5-8': {
      solutionDiagrams: {
        type: 'constellation', dim: 2, width: 370, height: 275,
        title: 'Vùng Voronoi ML bất biến khi tăng phương sai nhiễu σ²',
        voronoi: 'axes', noiseCloudR: 0.55,
        points: [
          { x: 1, y: 1, lbl: 's₁' }, { x: -1, y: 1, lbl: 's₂' },
          { x: -1, y: -1, lbl: 's₃' }, { x: 1, y: -1, lbl: 's₄' }
        ],
        note: 'Vòng nét đứt đỏ: đám mây nhiễu Gauss lan rộng qua biên → tăng SER nhưng biên không đổi',
        caption: 'Với AWGN đồng phương sai và ký hiệu đồng xác suất, biên Voronoi ML chỉ phụ thuộc vị trí $\\mathbf{s}_i$, KHÔNG phụ thuộc $\\sigma^2$.'
      }
    },

    // ================= CHƯƠNG 6 (10) =================
    'es-tb-6-1': {
      solutionDiagrams: {
        type: 'matched_filter', layout: 'row', width: 680, panelH: 185,
        title: 'Bộ lọc phối hợp cho xung chữ nhật s(t) = P_T(t)',
        panels: [
          {
            title: 's(t) = P_T(t)', xMin: -0.3, xMax: 1.4, yMin: -0.2, yMax: 1.35,
            xTicks: [{ v: 0, lbl: '0' }, { v: 1, lbl: 'T' }], yTicks: [{ v: 1, lbl: '1' }],
            curves: [{ pts: [[-0.2, 0], [0, 0], [0, 1], [1, 1], [1, 0], [1.3, 0]], color: 'primary', fill: true }]
          },
          {
            title: 'MF: h(t) = s(T − t)', xMin: -0.3, xMax: 1.4, yMin: -0.2, yMax: 1.35,
            xTicks: [{ v: 0, lbl: '0' }, { v: 1, lbl: 'T' }], yTicks: [{ v: 1, lbl: '1' }],
            curves: [{ pts: [[-0.2, 0], [0, 0], [0, 1], [1, 1], [1, 0], [1.3, 0]], color: 'accent', fill: true }]
          },
          {
            title: 'Đầu ra y(t) = (s * h)(t)', xMin: -0.2, xMax: 2.3, yMin: -0.2, yMax: 1.35,
            xTicks: [{ v: 0, lbl: '0' }, { v: 1, lbl: 'T' }, { v: 2, lbl: '2T' }], yTicks: [{ v: 1, lbl: 'T' }],
            curves: [{ pts: [[0, 0], [1, 1], [2, 0]], color: 'purple', fill: true }],
            dots: [{ x: 1, y: 1, lbl: 'Đỉnh y(T) = T', dy: -9, status: 'peak' }]
          }
        ],
        caption: 'Tích chập hai xung chữ nhật cùng độ rộng $T$ tạo tam giác cân trên $[0, 2T]$ đạt đỉnh năng lượng $E_s = T$ tại $t = T$.'
      }
    },

    'es-tb-6-2': {
      solutionDiagrams: {
        type: 'matched_filter', layout: 'stack', width: 660, panelH: 138,
        title: 'Chuỗi thu–phát 2-PAM (101010) qua bộ lọc phối hợp chuẩn hóa h(t) = P_T(t)/√T',
        panels: [
          {
            title: 'Tín hiệu phát s(t) (1→+1, 0→−1)', xMin: 0, xMax: 7, yMin: -1.4, yMax: 1.4,
            xTicks: [{ v: 0, lbl: '0' }, { v: 1, lbl: 'T' }, { v: 2, lbl: '2T' }, { v: 3, lbl: '3T' }, { v: 4, lbl: '4T' }, { v: 5, lbl: '5T' }, { v: 6, lbl: '6T' }, { v: 7, lbl: '7T' }],
            yTicks: [{ v: -1, lbl: '-1' }, { v: 1, lbl: '+1' }],
            curves: [{ pts: [[0, 1], [1, 1], [1, -1], [2, -1], [2, 1], [3, 1], [3, -1], [4, -1], [4, 1], [5, 1], [5, -1], [6, -1], [6, 0]], color: 'primary' }]
          },
          {
            title: 'Đầu ra MF y(t) — Lấy mẫu không ISI tại t = (n+1)T', xMin: 0, xMax: 7, yMin: -1.45, yMax: 1.45,
            xTicks: [{ v: 0, lbl: '0' }, { v: 1, lbl: 'T' }, { v: 2, lbl: '2T' }, { v: 3, lbl: '3T' }, { v: 4, lbl: '4T' }, { v: 5, lbl: '5T' }, { v: 6, lbl: '6T' }, { v: 7, lbl: '7T' }],
            yTicks: [{ v: -1, lbl: '-√T' }, { v: 1, lbl: '+√T' }],
            hLines: [{ y: 0, lbl: 'Ngưỡng γ = 0', color: 'danger' }],
            curves: [{ pts: [[0, 0], [1, 1], [2, -1], [3, 1], [4, -1], [5, 1], [6, -1], [7, 0]], color: 'accent', width: 2.4 }],
            dots: [
              { x: 1, y: 1, lbl: '1', dy: -8, status: 'ok' },
              { x: 2, y: -1, lbl: '0', dy: 15, status: 'ok' },
              { x: 3, y: 1, lbl: '1', dy: -8, status: 'ok' },
              { x: 4, y: -1, lbl: '0', dy: 15, status: 'ok' },
              { x: 5, y: 1, lbl: '1', dy: -8, status: 'ok' },
              { x: 6, y: -1, lbl: '0', dy: 15, status: 'ok' }
            ]
          }
        ],
        caption: 'Tại mỗi thời điểm lấy mẫu $t = (n+1)T$, giá trị mẫu đạt đúng $\\pm\\sqrt{T}$ và khôi phục chính xác chuỗi <code>101010</code>.'
      }
    },

    'es-tb-6-3': {
      solutionDiagrams: {
        type: 'block_diagram', layout: 'chain',
        title: 'Sơ đồ bộ thu tương quan tối ưu cho BPSK (±A·cos(2πf_c t) + n)',
        blocks: [
          { title: 'Thu r(t)', sub: '±Acos + n(t)', color: 'primary' },
          { title: 'Nhân (Mixer)', sub: '√(2/T)·cos(2πf_ct)', color: 'accent' },
          { title: 'Tích phân', sub: '∫₀ᵀ (·) dt', color: 'purple' },
          { title: 'Quyết định ML', sub: 'So ngưỡng γ = 0', color: 'warn' },
          { title: 'Ước lượng û', sub: 'r₁>0 → 1, r₁<0 → 0', color: 'success' }
        ],
        subNote: 'Tương đương hoàn toàn với Bộ lọc phối hợp h(t) = b₁(T − t) lấy mẫu tại t = T',
        caption: 'Sơ đồ bộ thu tương quan 1 nhánh: phép nhân với sóng mang đồng bộ rồi tích phân trên $[0, T]$ đạt $\\mathrm{SNR}_{\\max} = \\frac{2E_b}{N_0}$.'
      }
    },

    'es-tb-6-4': {
      solutionDiagrams: {
        type: 'block_diagram', layout: 'iq_receiver',
        title: 'Bộ thu Bộ lọc phối hợp 2 nhánh I/Q cho QPSK (m = 4, k = 2)',
        b1Title: 'MF: h₁(t) = b₁(T − t)', b1Sub: '√(2/T)·cos(2πf_ct)',
        b2Title: 'MF: h₂(t) = b₂(T − t)', b2Sub: '−√(2/T)·sin(2πf_ct)',
        decTitle: 'Quyết định ML 2D', decSub: 'Chọn (s₁..s₄) gần r nhất',
        outputLbl: 'û (2 bit)',
        caption: 'Do $b_1$ và $b_2$ trực giao nên hai nhánh nhiễu $n_1, n_2$ độc lập thống kê; mỗi ký hiệu giải mã ra 2 bit.'
      }
    },

    'es-tb-6-6': {
      solutionDiagrams: {
        type: 'block_diagram', layout: 'iq_receiver',
        title: 'Bộ thu tương quan ML có bù năng lượng không đều (−Eᵢ/2)',
        hasBias: true,
        b1Title: 'Tương quan s₁(t)', b1Sub: '∫₀ᵀ r(t)·s₁(t) dt',
        b2Title: 'Tương quan s₂(t)', b2Sub: '∫₀ᵀ r(t)·s₂(t) dt',
        bias1: '−E₁/2', bias2: '−E₂/2',
        decTitle: 'Bộ so sánh max', decSub: 'argmax {⟨r,sᵢ⟩ − Eᵢ/2}',
        outputLbl: 'ŝ_ML',
        caption: 'Khi các tín hiệu có năng lượng $E_1 \\neq E_2$ (như OOK hay 4-PAM), bắt buộc phải trừ hằng số bù $-E_i/2$ ở từng nhánh!'
      }
    },

    'es-ot-13-1': {
      solutionDiagrams: {
        type: 'matched_filter', layout: 'row', width: 680, panelH: 190,
        title: 'Bài 13.1: Bộ lọc phối hợp & Kiểm chứng không ISI (xung rộng T)',
        panels: [
          {
            title: 'ρ(t) = A trên [0, T]', xMin: -0.3, xMax: 1.4, yMin: -0.2, yMax: 1.35,
            xTicks: [{ v: 0, lbl: '0' }, { v: 1, lbl: 'T' }], yTicks: [{ v: 1, lbl: 'A' }],
            curves: [{ pts: [[-0.2, 0], [0, 0], [0, 1], [1, 1], [1, 0], [1.3, 0]], color: 'primary', fill: true }]
          },
          {
            title: 'h(t) = ρ(T − t)', xMin: -0.3, xMax: 1.4, yMin: -0.2, yMax: 1.35,
            xTicks: [{ v: 0, lbl: '0' }, { v: 1, lbl: 'T' }], yTicks: [{ v: 1, lbl: 'A' }],
            curves: [{ pts: [[-0.2, 0], [0, 0], [0, 1], [1, 1], [1, 0], [1.3, 0]], color: 'accent', fill: true }]
          },
          {
            title: 'y(t) = ρ * h — Không ISI', xMin: -0.2, xMax: 2.3, yMin: -0.2, yMax: 1.38,
            xTicks: [{ v: 0, lbl: '0' }, { v: 1, lbl: 'T' }, { v: 2, lbl: '2T' }], yTicks: [{ v: 1, lbl: 'A²T' }],
            curves: [{ pts: [[0, 0], [1, 1], [2, 0]], color: 'purple', fill: true }],
            dots: [
              { x: 0, y: 0, lbl: '0', dy: 14, status: 'ok' },
              { x: 1, y: 1, lbl: 'y(T) = A²T', dy: -9, status: 'peak' },
              { x: 2, y: 0, lbl: '0', dy: 14, status: 'ok' }
            ]
          }
        ],
        caption: 'Đỉnh đúng bằng năng lượng xung $A^2 T$ (đính chính ảnh PDF ghi nhầm $A$) và triệt tiêu tại mọi $T + nT\\ (n\\neq 0)$.'
      }
    },

    'es-ot-14': {
      solutionDiagrams: {
        type: 'matched_filter', layout: 'row', width: 690, panelH: 205,
        title: 'Bài 14: Bộ lọc phối hợp cho xung Manchester (+A / −A) — Đính chính đỉnh y(T) = A²T',
        panels: [
          {
            title: 's(t) Manchester', xMin: -0.2, xMax: 1.25, yMin: -1.35, yMax: 1.35,
            xTicks: [{ v: 0, lbl: '0' }, { v: 0.5, lbl: 'T/2' }, { v: 1, lbl: 'T' }],
            yTicks: [{ v: -1, lbl: '-A' }, { v: 1, lbl: '+A' }],
            curves: [{ pts: [[0, 1], [0.5, 1], [0.5, -1], [1, -1]], color: 'primary', fill: true }]
          },
          {
            title: 'h(t) = s(T − t) (đổi dấu!)', xMin: -0.2, xMax: 1.25, yMin: -1.35, yMax: 1.35,
            xTicks: [{ v: 0, lbl: '0' }, { v: 0.5, lbl: 'T/2' }, { v: 1, lbl: 'T' }],
            yTicks: [{ v: -1, lbl: '-A' }, { v: 1, lbl: '+A' }],
            curves: [{ pts: [[0, -1], [0.5, -1], [0.5, 1], [1, 1]], color: 'accent', fill: true }]
          },
          {
            title: 'y(t) = s * h (4 đoạn tuyến tính)', xMin: -0.1, xMax: 2.15, yMin: -0.8, yMax: 1.35,
            xTicks: [{ v: 0, lbl: '0' }, { v: 0.5, lbl: 'T/2' }, { v: 1, lbl: 'T' }, { v: 1.5, lbl: '3T/2' }, { v: 2, lbl: '2T' }],
            yTicks: [{ v: -0.5, lbl: '-A²T/2' }, { v: 1, lbl: '+A²T' }],
            curves: [{ pts: [[0, 0], [0.5, -0.5], [1, 1], [1.5, -0.5], [2, 0]], color: 'purple', width: 2.4 }],
            dots: [
              { x: 0.5, y: -0.5, lbl: '−A²T/2', dy: 15, color: 'warn' },
              { x: 1, y: 1, lbl: 'max = +A²T', dy: -9, status: 'peak' },
              { x: 1.5, y: -0.5, lbl: '−A²T/2', dy: 15, color: 'warn' }
            ]
          }
        ],
        caption: 'Hàm tự tương quan của xung Manchester có 4 đoạn tuyến tính trên $[0, 2T]$ và đạt cực đại $y(T) = E_s = A^2 T$ (không phải $A^2T/2$ như chữ viết trong PDF!).'
      }
    },

    'es-ot-15': {
      solutionDiagrams: {
        type: 'matched_filter', layout: 'stack', width: 660, panelH: 138,
        title: 'Bài 15: Chuỗi thu–phát 2-PAM (101010) qua bộ lọc phối hợp h(t) = P_T(t)/√T',
        panels: [
          {
            title: 'Sóng phát s(t)', xMin: 0, xMax: 7, yMin: -1.4, yMax: 1.4,
            xTicks: [{ v: 0, lbl: '0' }, { v: 1, lbl: 'T' }, { v: 2, lbl: '2T' }, { v: 3, lbl: '3T' }, { v: 4, lbl: '4T' }, { v: 5, lbl: '5T' }, { v: 6, lbl: '6T' }, { v: 7, lbl: '7T' }],
            yTicks: [{ v: -1, lbl: '-1' }, { v: 1, lbl: '+1' }],
            curves: [{ pts: [[0, 1], [1, 1], [1, -1], [2, -1], [2, 1], [3, 1], [3, -1], [4, -1], [4, 1], [5, 1], [5, -1], [6, -1], [6, 0]], color: 'primary' }]
          },
          {
            title: 'Đầu ra y(t) & các mẫu ρ₁[i] = y((i+1)T)', xMin: 0, xMax: 7, yMin: -1.45, yMax: 1.45,
            xTicks: [{ v: 0, lbl: '0' }, { v: 1, lbl: 'T' }, { v: 2, lbl: '2T' }, { v: 3, lbl: '3T' }, { v: 4, lbl: '4T' }, { v: 5, lbl: '5T' }, { v: 6, lbl: '6T' }, { v: 7, lbl: '7T' }],
            yTicks: [{ v: -1, lbl: '-√T' }, { v: 1, lbl: '+√T' }],
            hLines: [{ y: 0, lbl: 'γ = 0', color: 'danger' }],
            curves: [{ pts: [[0, 0], [1, 1], [2, -1], [3, 1], [4, -1], [5, 1], [6, -1], [7, 0]], color: 'accent', width: 2.4 }],
            dots: [
              { x: 1, y: 1, lbl: '1', dy: -8, status: 'ok' }, { x: 2, y: -1, lbl: '0', dy: 15, status: 'ok' },
              { x: 3, y: 1, lbl: '1', dy: -8, status: 'ok' }, { x: 4, y: -1, lbl: '0', dy: 15, status: 'ok' },
              { x: 5, y: 1, lbl: '1', dy: -8, status: 'ok' }, { x: 6, y: -1, lbl: '0', dy: 15, status: 'ok' }
            ]
          }
        ],
        caption: 'Chồng tuyến tính 6 xung tam giác cho đường gấp khúc đi qua đúng các đỉnh $\\pm\\sqrt{T}$ tại $t = (i+1)T$.'
      }
    },

    'es-ex-gk231-d2': {
      solutionDiagrams: {
        type: 'matched_filter', layout: 'stack', width: 670, panelH: 145,
        title: 'Đề GK1 2023.1 (Đề 2): Chòm sao bất đối xứng (+2P_T, −P_T) — Chuỗi 10101001',
        panels: [
          {
            title: 'Sóng phát s(t) (1→+2, 0→−1)', xMin: 0, xMax: 9, yMin: -1.6, yMax: 2.6,
            xTicks: [{ v: 0, lbl: '0' }, { v: 1, lbl: 'T' }, { v: 2, lbl: '2T' }, { v: 3, lbl: '3T' }, { v: 4, lbl: '4T' }, { v: 5, lbl: '5T' }, { v: 6, lbl: '6T' }, { v: 7, lbl: '7T' }, { v: 8, lbl: '8T' }, { v: 9, lbl: '9T' }],
            yTicks: [{ v: -1, lbl: '-1' }, { v: 2, lbl: '+2' }],
            curves: [{ pts: [[0, 2], [1, 2], [1, -1], [2, -1], [2, 2], [3, 2], [3, -1], [4, -1], [4, 2], [5, 2], [5, -1], [7, -1], [7, 2], [8, 2], [8, 0]], color: 'primary' }]
          },
          {
            title: 'Đầu ra MF y(t) & Ngưỡng tối ưu γ = +0.5√T', xMin: 0, xMax: 9, yMin: -1.65, yMax: 2.65,
            xTicks: [{ v: 0, lbl: '0' }, { v: 1, lbl: 'T' }, { v: 2, lbl: '2T' }, { v: 3, lbl: '3T' }, { v: 4, lbl: '4T' }, { v: 5, lbl: '5T' }, { v: 6, lbl: '6T' }, { v: 7, lbl: '7T' }, { v: 8, lbl: '8T' }, { v: 9, lbl: '9T' }],
            yTicks: [{ v: -1, lbl: '-√T' }, { v: 0.5, lbl: '0.5√T' }, { v: 2, lbl: '+2√T' }],
            hLines: [{ y: 0.5, lbl: 'Ngưỡng ML γ = +0.5√T', color: 'danger' }],
            curves: [{ pts: [[0, 0], [1, 2], [2, -1], [3, 2], [4, -1], [5, 2], [6, -1], [7, -1], [8, 2], [9, 0]], color: 'accent', width: 2.4 }],
            dots: [
              { x: 1, y: 2, lbl: '1', dy: -8, status: 'ok' }, { x: 2, y: -1, lbl: '0', dy: 15, status: 'ok' },
              { x: 3, y: 2, lbl: '1', dy: -8, status: 'ok' }, { x: 4, y: -1, lbl: '0', dy: 15, status: 'ok' },
              { x: 5, y: 2, lbl: '1', dy: -8, status: 'ok' }, { x: 6, y: -1, lbl: '0', dy: 15, status: 'ok' },
              { x: 7, y: -1, lbl: '0', dy: 15, status: 'ok' }, { x: 8, y: 2, lbl: '1', dy: -8, status: 'ok' }
            ]
          }
        ],
        caption: 'Đoạn $[6T, 7T]$ nằm ngang ở mức $-\\sqrt{T}$ do hai bit <code>00</code> kề nhau; ngưỡng quyết định tối ưu phải đặt tại trung điểm $\\gamma = +0.5\\sqrt{T}$ (không phải $0$!).'
      }
    },

    'es-ex-ck232': {
      solutionDiagrams: {
        type: 'matched_filter', layout: 'stack', width: 660, panelH: 140,
        title: 'Đề CK 2023.2 (#a165e3): 2-PAM (010101: 0→+A, 1→−A) & Đầu ra MF',
        panels: [
          {
            title: 'Sóng phát s(t)', xMin: 0, xMax: 7, yMin: -1.4, yMax: 1.4,
            xTicks: [{ v: 0, lbl: '0' }, { v: 1, lbl: 'T' }, { v: 2, lbl: '2T' }, { v: 3, lbl: '3T' }, { v: 4, lbl: '4T' }, { v: 5, lbl: '5T' }, { v: 6, lbl: '6T' }, { v: 7, lbl: '7T' }],
            yTicks: [{ v: -1, lbl: '-A' }, { v: 1, lbl: '+A' }],
            curves: [{ pts: [[0, 1], [1, 1], [1, -1], [2, -1], [2, 1], [3, 1], [3, -1], [4, -1], [4, 1], [5, 1], [5, -1], [6, -1], [6, 0]], color: 'primary' }]
          },
          {
            title: 'Đầu ra y(t) tại t = (n+1)T — Khôi phục chính xác 010101', xMin: 0, xMax: 7, yMin: -1.45, yMax: 1.45,
            xTicks: [{ v: 0, lbl: '0' }, { v: 1, lbl: 'T' }, { v: 2, lbl: '2T' }, { v: 3, lbl: '3T' }, { v: 4, lbl: '4T' }, { v: 5, lbl: '5T' }, { v: 6, lbl: '6T' }, { v: 7, lbl: '7T' }],
            yTicks: [{ v: -1, lbl: '-A√T' }, { v: 1, lbl: '+A√T' }],
            hLines: [{ y: 0, lbl: 'Ngưỡng γ = 0', color: 'danger' }],
            curves: [{ pts: [[0, 0], [1, 1], [2, -1], [3, 1], [4, -1], [5, 1], [6, -1], [7, 0]], color: 'accent', width: 2.4 }],
            dots: [
              { x: 1, y: 1, lbl: '0', dy: -8, status: 'ok' }, { x: 2, y: -1, lbl: '1', dy: 15, status: 'ok' },
              { x: 3, y: 1, lbl: '0', dy: -8, status: 'ok' }, { x: 4, y: -1, lbl: '1', dy: 15, status: 'ok' },
              { x: 5, y: 1, lbl: '0', dy: -8, status: 'ok' }, { x: 6, y: -1, lbl: '1', dy: 15, status: 'ok' }
            ]
          }
        ],
        caption: 'Vì xung tam giác $g(t) = \\frac{1}{T}(P_T * P_T)(t)$ thỏa $g(T)=1$ và $g(mT)=0\\;(\\forall m\\neq 1)$, ta luôn có $y((n+1)T) = c_n$.'
      }
    },

    // ================= CHƯƠNG 7 (9) =================
    'es-tb-7-1': {
      solutionDiagrams: {
        type: 'function_plot', panelW: 520, panelH: 205,
        title: 'Hàm phân phối chuẩn tắc & phần đuôi erfc(x) (x ≥ 0)',
        xMin: -3.5, xMax: 3.5, yMin: -0.1, yMax: 1.25,
        xLabel: 't', yLabel: 'f(t)',
        xTicks: [{ v: -2, lbl: '-2' }, { v: 0, lbl: '0' }, { v: 1, lbl: 'x ≥ 0' }, { v: 2, lbl: '2' }],
        yTicks: [{ v: 1, lbl: '1/√(2π)' }],
        curves: [{ kind: 'gauss', mu: 0, sigma: 1, amp: 1, shadeFrom: 1, shadeTo: 3.5, shadeColor: 'danger', color: 'primary', width: 2.4 }],
        vLines: [{ x: 1, lbl: 't = x', color: 'danger' }],
        annotations: [{ x: 2.15, y: 0.42, text: 'Diện tích = ½·erfc(x/√2)', color: 'danger' }],
        caption: 'Vì xác suất lỗi luôn nhỏ hơn $0.5$ và hàm $\\mathrm{erfc}(0) = 1$, nên với bài toán thực tế ta luôn xét $x \\ge 0$ (và dùng tính đối xứng $\\mathrm{erfc}(-x)=2-\\mathrm{erfc}(x)$ nếu cần).'
      }
    },

    'es-tb-7-2': {
      solutionDiagrams: {
        type: 'constellation', dim: 1, width: 580, height: 175,
        title: 'Miền Voronoi 4-PAM {−3A, −A, +A, +3A} & Lỗi 1 phía vs 2 phía',
        xMin: -4.2, xMax: 4.2,
        regions: [
          { x1: -4.2, x2: -2, lbl: 'V₁ (1 phía)', color: 'primary' },
          { x1: -2, x2: 0, lbl: 'V₂ (2 phía)', color: 'accent' },
          { x1: 0, x2: 2, lbl: 'V₃ (2 phía)', color: 'purple' },
          { x1: 2, x2: 4.2, lbl: 'V₄ (1 phía)', color: 'warn' }
        ],
        thresholds: [{ x: -2, lbl: '-2A' }, { x: 0, lbl: '0' }, { x: 2, lbl: '+2A' }],
        points: [
          { x: -3, y: 0, lbl: '−3A' }, { x: -1, y: 0, lbl: '−A' },
          { x: 1, y: 0, lbl: '+A' }, { x: 3, y: 0, lbl: '+3A' }
        ],
        dminPair: [1, 2, 'd_min = 2A'],
        caption: 'Hai điểm biên chỉ sai về 1 phía; hai điểm giữa sai về cả 2 phía ⇒ $P_s(e) = \\frac{1}{4}(1+2+2+1)\\Pr(n &gt; A) = \\frac{3}{4}\\mathrm{erfc}\\!\\left(\\frac{A}{\\sqrt{N_0}}\\right)$.'
      }
    },

    'es-tb-7-3': {
      solutionDiagrams: {
        type: 'constellation', dim: 2, width: 360, height: 265,
        title: '2-FSK trực giao: Đường trung trực y = x & d_min = √(2E_b)',
        rightAngle: true, rays: true,
        lines: [{ x1: -1.3, y1: -1.3, x2: 1.5, y2: 1.5, lbl: 'y = x' }],
        points: [
          { x: 1, y: 0, lbl: 's₁(√Eb, 0)', dx: 6, dy: 16, anchor: 'middle' },
          { x: 0, y: 1, lbl: 's₂(0, √Eb)', dx: 8, dy: -4, anchor: 'start' }
        ],
        dminPair: [0, 1, 'd = √(2Eb)', 24, -4],
        regionLabels: [
          { x: 0.9, y: -0.5, lbl: 'V(s₁): r₁ > r₂', color: 'primary' },
          { x: -0.55, y: 0.85, lbl: 'V(s₂): r₂ > r₁', color: 'accent' }
        ],
        caption: 'Khoảng cách bằng $\\sqrt{2E_b}$ (chỉ bằng $1/\\sqrt{2}$ so với BPSK $2\\sqrt{E_b}$), nên 2-FSK trực giao kém BPSK đúng $3\\;\\mathrm{dB}$.'
      }
    },

    'es-tb-7-4': {
      solutionDiagrams: {
        type: 'function_plot', panelW: 520, panelH: 205,
        title: 'Đuôi phải phân phối Gauss n ~ N(0, σ²)',
        xMin: -3.5, xMax: 3.5, yMin: -0.1, yMax: 1.25,
        xLabel: 'n', yLabel: 'f_n(u)',
        xTicks: [{ v: -2, lbl: '-2σ' }, { v: 0, lbl: '0' }, { v: 1.2, lbl: 'x' }, { v: 2, lbl: '2σ' }],
        yTicks: [{ v: 1, lbl: '1/(√2π·σ)' }],
        curves: [{ kind: 'gauss', mu: 0, sigma: 1, amp: 1, shadeFrom: 1.2, shadeTo: 3.5, shadeColor: 'danger', color: 'primary', width: 2.4 }],
        vLines: [{ x: 1.2, lbl: 'u = x', color: 'danger' }],
        annotations: [{ x: 2.25, y: 0.4, text: 'Pr(n > x) = ½·erfc(x / (√2·σ))', color: 'danger' }],
        caption: 'Phép đổi biến $t = \\frac{u}{\\sqrt{2}\\,\\sigma}$ đưa tích phân đuôi Gauss về đúng định nghĩa hàm lỗi bổ sung $\\mathrm{erfc}$.'
      }
    },

    'es-tb-7-5': {
      solutionDiagrams: {
        type: 'function_plot', panelW: 560, panelH: 235,
        title: 'Đường cong BER của BPSK: So sánh mốc 10⁻³ vs 10⁻⁵ (+2.8 dB)',
        xMin: 0, xMax: 12, yMin: -6, yMax: 0,
        xLabel: 'E_b/N₀ (dB)', yLabel: 'log₁₀(BER)',
        xTicks: [{ v: 0, lbl: '0' }, { v: 4, lbl: '4' }, { v: 6.79, lbl: '6.8' }, { v: 9.59, lbl: '9.6' }, { v: 12, lbl: '12' }],
        yTicks: [{ v: 0, lbl: '10⁰' }, { v: -2, lbl: '10⁻²' }, { v: -3, lbl: '10⁻³' }, { v: -4, lbl: '10⁻⁴' }, { v: -5, lbl: '10⁻⁵' }, { v: -6, lbl: '10⁻⁶' }],
        curves: [{ kind: 'ber_log', mod: 'bpsk', color: 'primary', width: 2.5 }],
        hLines: [
          { y: -3, lbl: 'BER = 10⁻³', color: 'warn' },
          { y: -5, lbl: 'BER = 10⁻⁵', color: 'danger' }
        ],
        dots: [
          { x: 6.79, y: -3, lbl: '6.79 dB', dx: -18, dy: 14, color: 'warn' },
          { x: 9.59, y: -5, lbl: '9.59 dB (+2.8 dB)', dx: -26, dy: 14, color: 'danger' }
        ],
        caption: 'Giảm BER từ $10^{-3}$ xuống $10^{-5}$ (tốt hơn 100 lần) đòi hỏi tăng $E_b/N_0$ thêm $2.80\\;\\mathrm{dB}$ (tăng gần $1.9$ lần công suất).'
      }
    },

    'es-tb-7-6': {
      solutionDiagrams: {
        type: 'function_plot', panelW: 560, panelH: 235,
        title: 'BER lý thuyết vs điểm mô phỏng Monte-Carlo của BPSK (0–12 dB)',
        xMin: 0, xMax: 12, yMin: -6, yMax: 0,
        xLabel: 'E_b/N₀ (dB)', yLabel: 'log₁₀(BER)',
        xTicks: [{ v: 0, lbl: '0' }, { v: 2, lbl: '2' }, { v: 4, lbl: '4' }, { v: 6, lbl: '6' }, { v: 8, lbl: '8' }, { v: 10, lbl: '10' }, { v: 12, lbl: '12' }],
        yTicks: [{ v: 0, lbl: '10⁰' }, { v: -1, lbl: '10⁻¹' }, { v: -2, lbl: '10⁻²' }, { v: -3, lbl: '10⁻³' }, { v: -4, lbl: '10⁻⁴' }, { v: -5, lbl: '10⁻⁵' }, { v: -6, lbl: '10⁻⁶' }],
        curves: [{ kind: 'ber_log', mod: 'bpsk', color: 'primary', width: 2.4 }],
        dots: [
          { x: 0, y: -1.10, hollow: true, color: 'danger' },
          { x: 2, y: -1.43, hollow: true, color: 'danger' },
          { x: 4, y: -1.91, hollow: true, color: 'danger' },
          { x: 6, y: -2.62, hollow: true, color: 'danger' },
          { x: 8, y: -3.72, hollow: true, color: 'danger' },
          { x: 9, y: -4.46, hollow: true, color: 'danger' }
        ],
        legend: [
          { lbl: 'Lý thuyết: ½·erfc(√(E_b/N₀))', color: 'primary' },
          { lbl: 'Điểm mô phỏng Monte-Carlo', color: 'danger' }
        ],
        caption: 'Trên trục logarit <code>semilogy</code>, đường cong BER dốc xuống theo kiểu "thác nước" (waterfall) đặc trưng của kênh AWGN.'
      }
    },

    'es-tb-7-7': {
      solutionDiagrams: {
        type: 'constellation', dim: 1, width: 580, height: 175,
        title: '4-PAM gán nhãn Gray (00, 01, 11, 10) — Biên Voronoi −2A, 0, +2A',
        xMin: -4.2, xMax: 4.2,
        thresholds: [{ x: -2, lbl: '-2A' }, { x: 0, lbl: '0' }, { x: 2, lbl: '+2A' }],
        points: [
          { x: -3, y: 0, lbl: '−3A', sub: '00' },
          { x: -1, y: 0, lbl: '−A', sub: '01' },
          { x: 1, y: 0, lbl: '+A', sub: '11' },
          { x: 3, y: 0, lbl: '+3A', sub: '10' }
        ],
        dminPair: [1, 2, 'd_min = 2A'],
        caption: 'Với $E_s = 5A^2 = 2E_b \\implies A = \\sqrt{2E_b/5}$, ta thu $\\mathrm{BER} \\approx \\frac{3}{8}\\mathrm{erfc}\\!\\left(\\sqrt{\\frac{2E_b}{5N_0}}\\right)$.'
      }
    },

    'es-ot-18': {
      solutionDiagrams: [
        {
          type: 'constellation', dim: 1, width: 520, height: 155,
          title: 'Chòm sao 2-PAM (±5√T) chịu nhiễu n ~ N(0, N₀) (lưu ý σ² = N₀!)',
          xMin: -1.6, xMax: 1.6,
          regions: [
            { x1: -1.6, x2: 0, lbl: 'V(s₁): r < 0', color: 'primary' },
            { x1: 0, x2: 1.6, lbl: 'V(s₂): r > 0', color: 'accent' }
          ],
          thresholds: [{ x: 0, lbl: '0' }],
          points: [
            { x: -1, y: 0, lbl: 's₁ (−5√T)', sub: 'bit 0' },
            { x: 1, y: 0, lbl: 's₂ (+5√T)', sub: 'bit 1' }
          ],
          dminPair: [0, 1, 'd_min = 10√T'],
          caption: 'Vì phương sai nhiễu $\\sigma^2 = N_0$ (gấp đôi chuẩn $N_0/2$), mẫu số bên trong $\\mathrm{erfc}$ là $\\sqrt{2}\\,\\sigma = \\sqrt{2N_0}$.'
        },
        {
          type: 'waveform',
          title: 'Dạng sóng 2-PAM (±5) cho chuỗi 1001110010',
          trackH: 112,
          yMin: -6.5, yMax: 6.5,
          yTicks: [{ v: -5, lbl: '-5' }, { v: 5, lbl: '+5' }],
          xTicks: ['0', 'T', '2T', '3T', '4T', '5T', '6T', '7T', '8T', '9T', '10T'],
          segments: [
            { bitLabel: '1', parts: [[0, 1, 5]] }, { bitLabel: '0', parts: [[0, 1, -5]] },
            { bitLabel: '0', parts: [[0, 1, -5]] }, { bitLabel: '1', parts: [[0, 1, 5]] },
            { bitLabel: '1', parts: [[0, 1, 5]] }, { bitLabel: '1', parts: [[0, 1, 5]] },
            { bitLabel: '0', parts: [[0, 1, -5]] }, { bitLabel: '0', parts: [[0, 1, -5]] },
            { bitLabel: '1', parts: [[0, 1, 5]] }, { bitLabel: '0', parts: [[0, 1, -5]] }
          ]
        }
      ]
    },

    'es-ot-19': {
      solutionDiagrams: {
        type: 'constellation', dim: 1, width: 580, height: 175,
        title: '4-PAM Gray (−3α, −α, +α, +3α) với nhiễu n ~ N(0, 2N₀)',
        xMin: -4.2, xMax: 4.2,
        regions: [
          { x1: -4.2, x2: -2, lbl: 'V₁ (1 phía)', color: 'primary' },
          { x1: -2, x2: 0, lbl: 'V₂ (2 phía)', color: 'accent' },
          { x1: 0, x2: 2, lbl: 'V₃ (2 phía)', color: 'purple' },
          { x1: 2, x2: 4.2, lbl: 'V₄ (1 phía)', color: 'warn' }
        ],
        thresholds: [{ x: -2, lbl: '-2α' }, { x: 0, lbl: '0' }, { x: 2, lbl: '+2α' }],
        points: [
          { x: -3, y: 0, lbl: '−3α', sub: '00' },
          { x: -1, y: 0, lbl: '−α', sub: '01' },
          { x: 1, y: 0, lbl: '+α', sub: '11' },
          { x: 3, y: 0, lbl: '+3α', sub: '10' }
        ],
        dminPair: [1, 2, 'd_min = 2α'],
        caption: 'Với $\\sigma^2 = 2N_0 \\implies \\sqrt{2}\\,\\sigma = 2\\sqrt{N_0}$, kết hợp $E_b = 2.5\\alpha^2$ cho $P_b \\approx \\frac{3}{8}\\mathrm{erfc}\\!\\left(\\sqrt{\\frac{E_b}{10N_0}}\\right)$.'
      }
    },

    // ================= CHƯƠNG 8 (9) =================
    'es-tb-8-1': {
      solutionDiagrams: {
        type: 'function_plot', cols: 2, panelW: 325, panelH: 195,
        title: 'Xác suất nhầm cặp giữa hai điểm tín hiệu cách nhau d',
        panels: [
          {
            title: 'Đường biên trung trực vuông góc s₂ − s₁',
            xMin: -2, xMax: 2, yMin: -1.3, yMax: 1.3,
            xLabel: 'u', yLabel: 'v',
            vLines: [{ x: 0, lbl: 'Biên u = 0', color: 'danger' }],
            curves: [{ kind: 'polyline', pts: [[-1, 0], [1, 0]], color: 'accent', dashed: true, width: 1.6 }],
            dots: [
              { x: -1, y: 0, lbl: 's₁ (−d/2)', dy: 16, color: 'primary' },
              { x: 1, y: 0, lbl: 's₂ (+d/2)', dy: 16, color: 'primary' }
            ]
          },
          {
            title: 'Chiếu nhiễu 1D: n_u ~ N(0, N₀/2)',
            xMin: -2.8, xMax: 2.8, yMin: -0.1, yMax: 1.25,
            xLabel: 'u', yLabel: 'f(u)',
            xTicks: [{ v: -1, lbl: '-d/2' }, { v: 0, lbl: '0' }, { v: 1, lbl: '+d/2' }],
            curves: [{ kind: 'gauss', mu: -1, sigma: 0.72, amp: 1, shadeFrom: 0, shadeTo: 2.8, shadeColor: 'danger', color: 'primary', width: 2.3 }],
            vLines: [{ x: 0, lbl: 'Ngưỡng', color: 'danger' }],
            annotations: [{ x: 1.2, y: 0.45, text: 'P(s₁→s₂) = ½·erfc(d/(2√N₀))', color: 'danger', size: 9 }]
          }
        ],
        caption: 'Chỉ cần chiếu vector nhiễu lên trục nối hai điểm $s_1, s_2$ là thu ngay xác suất nhầm cặp PEP phụ thuộc duy nhất vào khoảng cách $d$.'
      }
    },

    'es-tb-8-2': {
      solutionDiagrams: {
        type: 'constellation', dim: 2, width: 370, height: 270,
        title: '4-PSK (QPSK) gán nhãn Gray — R = √(2E_b), d_min = 2√E_b',
        circleR: 1, voronoi: 'axes',
        points: pskPts(4, 1, ['s₀ (00)', 's₁ (01)', 's₂ (11)', 's₃ (10)'], 45),
        dminPair: [0, 1, 'd_min = 2√Eb'],
        note: 'A_min = 2, w_min = 2, k = 2 ⇒ BER ≈ ½·erfc(√(Eb/N₀))',
        caption: 'Tại $E_b/N_0 = 12\\;\\mathrm{dB}$ ($15.85$ tuyến tính): $\\mathrm{BER} \\approx 9.0\\times 10^{-9}$.'
      }
    },

    'es-tb-8-3': {
      solutionDiagrams: {
        type: 'function_plot', panelW: 540, panelH: 215,
        title: 'Mật độ phổ công suất (PSD) tín hiệu đối cực ±A·P_T(t): G_s(f) = A²T·sinc²(fT)',
        xMin: -3.4, xMax: 3.4, yMin: -0.1, yMax: 1.25,
        xLabel: 'f', yLabel: 'G_s(f)',
        xTicks: [{ v: -3, lbl: '-3/T' }, { v: -2, lbl: '-2/T' }, { v: -1, lbl: '-1/T' }, { v: 0, lbl: '0' }, { v: 1, lbl: '1/T' }, { v: 2, lbl: '2/T' }, { v: 3, lbl: '3/T' }],
        yTicks: [{ v: 0.5, lbl: '0.5A²T' }, { v: 1, lbl: 'A²T' }],
        curves: [{ kind: 'sinc2', amp: 1, scaleT: 1, color: 'primary', fill: true, width: 2.5 }],
        dots: [{ x: 0, y: 1, lbl: 'Đỉnh A²T', dy: -9, status: 'peak' }],
        caption: 'Vì $\\mu_a = 0$ nên không có vạch phổ rời rạc; búp chính nằm trong $[-1/T, +1/T]$ chứa hơn $90\\%$ tổng công suất.'
      }
    },

    'es-tb-8-4': {
      solutionDiagrams: {
        type: 'function_plot', panelW: 580, panelH: 215,
        title: 'PSD tín hiệu thông dải BPSK tại ±f₀ (búp chính rộng 2/T mỗi phía)',
        xMin: -6.5, xMax: 6.5, yMin: -0.1, yMax: 1.25,
        xLabel: 'f', yLabel: 'G_s(f)',
        xTicks: [{ v: -5, lbl: '-f₀-1/T' }, { v: -4, lbl: '-f₀' }, { v: -3, lbl: '-f₀+1/T' }, { v: 0, lbl: '0' }, { v: 3, lbl: 'f₀-1/T' }, { v: 4, lbl: 'f₀' }, { v: 5, lbl: 'f₀+1/T' }],
        yTicks: [{ v: 0.5, lbl: 'A²T/4' }],
        curves: [
          { kind: 'sinc2', amp: 0.9, scaleT: 1, fShift: 4, color: 'primary', fill: true, width: 2.2 },
          { kind: 'sinc2', amp: 0.9, scaleT: 1, fShift: -4, color: 'primary', fill: true, width: 2.2 }
        ],
        caption: 'Nhân với sóng mang $\\cos(2\\pi f_0 t)$ dịch phổ băng cơ sở ra hai bên $\\pm f_0$, khiến băng thông thông dải rộng gấp đôi băng cơ sở.'
      }
    },

    'es-tb-8-5': {
      solutionDiagrams: {
        type: 'constellation', dim: 2, width: 390, height: 290,
        title: 'Chòm sao 8-PSK Gray — R = √(3E_b), d_min = 2√(3E_b)·sin(π/8)',
        circleR: 1, voronoi: 'sectors', sectorCount: 8, sectorOffsetDeg: 22.5,
        points: pskPts(8, 1, ['000', '001', '011', '010', '110', '111', '101', '100'], 0),
        dminPair: [0, 1, 'd_min', 14, -2],
        caption: 'Mỗi điểm có đúng $2$ láng giềng cách $d_{\\min}$ ($A_{\\min} = w_{\\min} = 2$), ở $15\\;\\mathrm{dB}$ đạt $\\mathrm{BER} \\approx 3.8\\times 10^{-5}$.'
      }
    },

    'es-tb-8-6': {
      solutionDiagrams: {
        type: 'function_plot', cols: 2, panelW: 325, panelH: 195,
        title: 'Cặp đối ngẫu Fourier: sinc(t/T) ↔ rect(fT) (A = 1, T = 1 s)',
        panels: [
          {
            title: 'Xung thời gian p(t) = sinc(t/T)',
            xMin: -3.5, xMax: 3.5, yMin: -0.35, yMax: 1.25,
            xLabel: 't', yLabel: 'p(t)',
            xTicks: [{ v: -3, lbl: '-3' }, { v: -2, lbl: '-2' }, { v: -1, lbl: '-1' }, { v: 0, lbl: '0' }, { v: 1, lbl: '1' }, { v: 2, lbl: '2' }, { v: 3, lbl: '3' }],
            yTicks: [{ v: 1, lbl: '1' }],
            curves: [{ kind: 'sinc', amp: 1, scaleT: 1, color: 'accent', width: 2.3 }],
            dots: [{ x: -2, y: 0, status: 'ok' }, { x: -1, y: 0, status: 'ok' }, { x: 1, y: 0, status: 'ok' }, { x: 2, y: 0, status: 'ok' }]
          },
          {
            title: 'PSD phẳng giới hạn băng G_s(f) = rect(f)',
            xMin: -1.5, xMax: 1.5, yMin: -0.2, yMax: 1.35,
            xLabel: 'f (Hz)', yLabel: 'G_s(f)',
            xTicks: [{ v: -0.5, lbl: '-0.5' }, { v: 0, lbl: '0' }, { v: 0.5, lbl: '+0.5' }],
            yTicks: [{ v: 1, lbl: '1' }],
            curves: [{ kind: 'rect_freq', fShift: 0, halfW: 0.5, height: 1, color: 'primary', fill: true, width: 2.4 }]
          }
        ],
        caption: 'Xung $\\mathrm{sinc}(t/T)$ đạt băng thông Nyquist nhỏ nhất $B = \\frac{1}{2T} = 0.5\\;\\mathrm{Hz}$ nhưng kéo dài vô hạn theo thời gian.'
      }
    },

    'es-ot-16': {
      solutionDiagrams: {
        type: 'constellation', cols: 2, panelW: 295, panelH: 235,
        panels: [
          {
            title: 'b) Nhãn Gray chuẩn (w_min = 2)', circleR: 1,
            points: pskPts(4, 1, ['00', '01', '11', '10'], 45),
            edges: [
              { from: 0, to: 1, color: 'success', lbl: 'dH=1' },
              { from: 1, to: 2, color: 'success', lbl: 'dH=1' },
              { from: 2, to: 3, color: 'success', lbl: 'dH=1', dy: 12 },
              { from: 3, to: 0, color: 'success', lbl: 'dH=1', dx: 18 }
            ]
          },
          {
            title: 'c) Đổi s₂ ↔ s₃ (w_min = 3, BER ×1.5)', circleR: 1,
            points: pskPts(4, 1, ['00', '01', '10', '11'], 45),
            edges: [
              { from: 0, to: 1, color: 'success', lbl: 'dH=1' },
              { from: 1, to: 2, color: 'danger', lbl: 'dH=2!', dx: -18 },
              { from: 2, to: 3, color: 'success', lbl: 'dH=1', dy: 12 },
              { from: 3, to: 0, color: 'danger', lbl: 'dH=2!', dx: 18 }
            ]
          }
        ],
        caption: 'Hình học chòm sao không đổi nên <strong>SER giữ nguyên</strong>, nhưng $2$ cạnh bị $d_H = 2$ đẩy trọng số Hamming trung bình từ $2$ lên $3$.'
      }
    },

    'es-ot-17': {
      solutionDiagrams: {
        type: 'constellation', dim: 2, width: 410, height: 310,
        title: '8-PSK sau khi đổi s₆ ↔ s₇ (2 cạnh đỏ có d_H = 2)',
        circleR: 1,
        points: pskPts(8, 1, ['s₀(000)', 's₁(001)', 's₂(011)', 's₃(010)', 's₄(110)', 's₅(111)', 's₆(100)', 's₇(101)'], 0),
        edges: [
          { from: 0, to: 1, color: 'success' }, { from: 1, to: 2, color: 'success' },
          { from: 2, to: 3, color: 'success' }, { from: 3, to: 4, color: 'success' },
          { from: 4, to: 5, color: 'success' },
          { from: 5, to: 6, color: 'danger', width: 2.8, lbl: 'dH=2!', dx: -20, dy: 12 },
          { from: 6, to: 7, color: 'success' },
          { from: 7, to: 0, color: 'danger', width: 2.8, lbl: 'dH=2!', dx: 24, dy: 12 }
        ],
        note: '6 cạnh xanh d_H = 1, 2 cạnh đỏ d_H = 2 ⇒ w̄_min = 2(6·1 + 2·2)/8 = 2.5',
        caption: 'Đính chính PDF p.28: trung bình trên cả $8$ điểm là $\\overline{w}_{\\min} = 2.5 \\implies P_b \\approx \\frac{5}{12}\\mathrm{erfc}(\\dots)$ (không phải $\\frac{1}{2}\\mathrm{erfc}$!).'
      }
    },

    'es-ex-gk231-d1': {
      solutionDiagrams: [
        {
          type: 'constellation', dim: 1, width: 540, height: 145,
          title: 'a) Không gian vector 1D của 4-PAM (±√T, ±3√T)',
          xMin: -4.2, xMax: 4.2,
          points: [
            { x: -3, y: 0, lbl: 's₄ (−3√T)' }, { x: -1, y: 0, lbl: 's₃ (−√T)' },
            { x: 1, y: 0, lbl: 's₂ (+√T)' }, { x: 3, y: 0, lbl: 's₁ (+3√T)' }
          ],
          dminPair: [1, 2, '2√T']
        },
        {
          type: 'function_plot', panelW: 540, panelH: 215,
          title: 'c–d) Mật độ phổ công suất 4-PAM: G(f) = 5T·sinc²(fT)',
          xMin: -3.4, xMax: 3.4, yMin: -0.1, yMax: 1.25,
          xLabel: 'f', yLabel: 'G(f)',
          xTicks: [{ v: -3, lbl: '-3/T' }, { v: -2, lbl: '-2/T' }, { v: -1, lbl: '-1/T' }, { v: 0, lbl: '0' }, { v: 1, lbl: '1/T' }, { v: 2, lbl: '2/T' }, { v: 3, lbl: '3/T' }],
          yTicks: [{ v: 0.5, lbl: '2.5T' }, { v: 1, lbl: '5T' }],
          curves: [{ kind: 'sinc2', amp: 1, scaleT: 1, color: 'primary', fill: true, width: 2.5 }],
          dots: [{ x: 0, y: 1, lbl: 'Đỉnh 5T', dy: -9, status: 'peak' }],
          caption: 'Vì $\\mu_a = 0$ và $\\sigma_a^2 = 5$, phổ hoàn toàn liên tục với đỉnh $G(0) = 5T$ và triệt tiêu tại mọi $f = \\pm k/T$.'
        }
      ]
    },

    // ================= CHƯƠNG 9 (11) =================
    'es-tb-9-1': {
      solutionDiagrams: {
        type: 'matched_filter', layout: 'row', width: 690, panelH: 195,
        title: 'BT 9.1: Xung rộng 2T vi phạm tiêu chuẩn Nyquist (gây ISI tại T và 3T)',
        panels: [
          {
            title: 'p(t) = P_{2T}/√(2T)', xMin: -0.3, xMax: 2.4, yMin: -0.2, yMax: 1.35,
            xTicks: [{ v: 0, lbl: '0' }, { v: 2, lbl: '2T' }], yTicks: [{ v: 1, lbl: '1/√2T' }],
            curves: [{ pts: [[0, 0], [0, 1], [2, 1], [2, 0]], color: 'primary', fill: true }]
          },
          {
            title: 'q(t) = p(2T − t)', xMin: -0.3, xMax: 2.4, yMin: -0.2, yMax: 1.35,
            xTicks: [{ v: 0, lbl: '0' }, { v: 2, lbl: '2T' }], yTicks: [{ v: 1, lbl: '1/√2T' }],
            curves: [{ pts: [[0, 0], [0, 1], [2, 1], [2, 0]], color: 'accent', fill: true }]
          },
          {
            title: 'x(t) = p * q — CÓ ISI!', xMin: -0.2, xMax: 4.3, yMin: -0.2, yMax: 1.35,
            xTicks: [{ v: 0, lbl: '0' }, { v: 1, lbl: 'T' }, { v: 2, lbl: '2T' }, { v: 3, lbl: '3T' }, { v: 4, lbl: '4T' }],
            yTicks: [{ v: 0.5, lbl: '0.5' }, { v: 1, lbl: '1' }],
            curves: [{ pts: [[0, 0], [2, 1], [4, 0]], color: 'purple', fill: true }],
            dots: [
              { x: 1, y: 0.5, lbl: 'ISI = 0.5', dx: -16, dy: -8, status: 'isi' },
              { x: 2, y: 1, lbl: '1', dy: -8, status: 'peak' },
              { x: 3, y: 0.5, lbl: 'ISI = 0.5', dx: 18, dy: -8, status: 'isi' }
            ]
          }
        ],
        caption: 'Tại thời điểm lấy mẫu $t_0 \\pm T$ (tức $T$ và $3T$), $x(T) = x(3T) = 0.5 \\neq 0$ — vi phạm nghiêm trọng tiêu chuẩn Nyquist.'
      }
    },

    'es-tb-9-2': {
      solutionDiagrams: {
        type: 'function_plot', cols: 2, panelW: 325, panelH: 195,
        title: 'LPF lý tưởng với p(t) = q(t): Phổ rect & Xung sinc',
        panels: [
          {
            title: 'P(f) = √X(f) = √T·rect(fT)',
            xMin: -1.3, xMax: 1.3, yMin: -0.15, yMax: 1.35,
            xLabel: 'f', yLabel: 'P(f)',
            xTicks: [{ v: -0.5, lbl: '-1/2T' }, { v: 0, lbl: '0' }, { v: 0.5, lbl: '1/2T' }],
            yTicks: [{ v: 1, lbl: '√T' }],
            curves: [{ kind: 'rect_freq', halfW: 0.5, height: 1, color: 'primary', fill: true }]
          },
          {
            title: 'p(t) = sinc(t/T)/√T',
            xMin: -3.5, xMax: 3.5, yMin: -0.35, yMax: 1.25,
            xLabel: 't', yLabel: 'p(t)',
            xTicks: [{ v: -2, lbl: '-2T' }, { v: -1, lbl: '-T' }, { v: 0, lbl: '0' }, { v: 1, lbl: 'T' }, { v: 2, lbl: '2T' }],
            yTicks: [{ v: 1, lbl: '1/√T' }],
            curves: [{ kind: 'sinc', amp: 1, scaleT: 1, color: 'accent', width: 2.3 }],
            dots: [{ x: -2, y: 0, status: 'ok' }, { x: -1, y: 0, status: 'ok' }, { x: 1, y: 0, status: 'ok' }, { x: 2, y: 0, status: 'ok' }]
          }
        ],
        caption: 'Vì $X(f) = T\\,\\mathrm{rect}(fT)$ chỉ nhận $0$ hoặc $1$, lấy căn bậc hai giữ nguyên dạng $\\mathrm{rect}$ nên $p(t) = \\frac{1}{\\sqrt{T}}\\mathrm{sinc}(t/T)$.'
      }
    },

    'es-tb-9-3': {
      solutionDiagrams: {
        type: 'function_plot', panelW: 540, panelH: 220,
        title: 'So sánh phổ Raised Cosine X(f)/T và Root-Raised Cosine √(X(f)/T) (α = 0.5)',
        xMin: -1.0, xMax: 1.0, yMin: -0.1, yMax: 1.28,
        xLabel: 'fT', yLabel: 'Biên độ chuẩn hóa',
        xTicks: [{ v: -0.75, lbl: '-0.75' }, { v: -0.5, lbl: '-0.5' }, { v: -0.25, lbl: '-0.25' }, { v: 0, lbl: '0' }, { v: 0.25, lbl: '0.25' }, { v: 0.5, lbl: '0.5' }, { v: 0.75, lbl: '0.75' }],
        yTicks: [{ v: 0.5, lbl: '0.5' }, { v: 0.707, lbl: '0.71' }, { v: 1, lbl: '1.0' }],
        curves: [
          { kind: 'rc_freq', alpha: 0.5, amp: 1, color: 'primary', fill: true, width: 2.3 },
          { kind: 'rc_freq', alpha: 0.5, amp: 1, sqrt: true, color: 'accent', dashed: true, width: 2.4 }
        ],
        dots: [{ x: 0.5, y: 0.5, lbl: '0.5', dy: 14, color: 'primary' }, { x: 0.5, y: 0.707, lbl: '1/√2', dy: -9, color: 'accent' }],
        legend: [
          { lbl: 'Raised Cosine X_RC(f)/T', color: 'primary' },
          { lbl: 'RRC phát/thu P(f) = √X_RC(f)', color: 'accent', dashed: true }
        ],
        caption: 'Hai bộ RRC ở phát và thu nhân lại thành đúng phổ Raised Cosine: vừa tối ưu SNR (lọc phối hợp), vừa triệt tiêu ISI!'
      }
    },

    'es-tb-9-4': {
      solutionDiagrams: {
        type: 'matched_filter', layout: 'row', width: 620, panelH: 185,
        title: 'BT 9.4: p(t) = q(t) = P_T(t)/√T thỏa mãn tiêu chuẩn Nyquist',
        panels: [
          {
            title: 'p(t) = q(t) trên [0, T)', xMin: -0.25, xMax: 1.35, yMin: -0.2, yMax: 1.35,
            xTicks: [{ v: 0, lbl: '0' }, { v: 1, lbl: 'T' }], yTicks: [{ v: 1, lbl: '1/√T' }],
            curves: [{ pts: [[0, 0], [0, 1], [1, 1], [1, 0]], color: 'primary', fill: true }]
          },
          {
            title: 'x(t) = p * q — Không ISI', xMin: -0.2, xMax: 2.3, yMin: -0.2, yMax: 1.35,
            xTicks: [{ v: 0, lbl: '0' }, { v: 1, lbl: 'T' }, { v: 2, lbl: '2T' }], yTicks: [{ v: 1, lbl: '1' }],
            curves: [{ pts: [[0, 0], [1, 1], [2, 0]], color: 'accent', fill: true }],
            dots: [
              { x: 0, y: 0, lbl: '0', dy: 14, status: 'ok' },
              { x: 1, y: 1, lbl: 'x(T) = 1', dy: -9, status: 'peak' },
              { x: 2, y: 0, lbl: '0', dy: 14, status: 'ok' }
            ]
          }
        ],
        caption: 'Mọi mẫu $x(T + kT)$ với $k \\neq 0$ đều bằng $0$ tuyệt đối ⇒ không có nhiễu xuyên ký tự.'
      }
    },

    'es-tb-9-5': {
      solutionDiagrams: {
        type: 'function_plot', panelW: 560, panelH: 205,
        title: 'Xung Nyquist lý tưởng x(t) = sinc(t/T) — Điểm không tại ±kT',
        xMin: -4.2, xMax: 4.2, yMin: -0.35, yMax: 1.25,
        xLabel: 't / T', yLabel: 'x(t)',
        xTicks: [{ v: -4, lbl: '-4' }, { v: -3, lbl: '-3' }, { v: -2, lbl: '-2' }, { v: -1, lbl: '-1' }, { v: 0, lbl: '0' }, { v: 1, lbl: '1' }, { v: 2, lbl: '2' }, { v: 3, lbl: '3' }, { v: 4, lbl: '4' }],
        yTicks: [{ v: -0.22, lbl: '-0.22' }, { v: 1, lbl: '1' }],
        curves: [{ kind: 'sinc', amp: 1, scaleT: 1, color: 'primary', width: 2.4 }],
        dots: [
          { x: -3, y: 0, status: 'ok' }, { x: -2, y: 0, status: 'ok' }, { x: -1, y: 0, status: 'ok' },
          { x: 0, y: 1, lbl: '1', dy: -8, status: 'peak' },
          { x: 1, y: 0, status: 'ok' }, { x: 2, y: 0, status: 'ok' }, { x: 3, y: 0, status: 'ok' }
        ],
        caption: 'Tại mọi $t = kT$ ($k \\neq 0$), $\\mathrm{sinc}(k) = 0$ trong khi băng thông chỉ là $B = \\frac{1}{2T}$ (nhỏ nhất có thể).'
      }
    },

    'es-tb-9-6': {
      solutionDiagrams: {
        type: 'function_plot', panelW: 560, panelH: 225,
        title: 'So sánh phổ Raised Cosine với α = 0, α = 0.5 và α = 1 (R = 1 MHz)',
        xMin: -1.15, xMax: 1.15, yMin: -0.1, yMax: 1.25,
        xLabel: 'f (MHz)', yLabel: 'X(f) / T',
        xTicks: [{ v: -1, lbl: '-1.0' }, { v: -0.75, lbl: '-0.75' }, { v: -0.5, lbl: '-0.5' }, { v: 0, lbl: '0' }, { v: 0.5, lbl: '0.5' }, { v: 0.75, lbl: '0.75' }, { v: 1, lbl: '1.0' }],
        yTicks: [{ v: 0.5, lbl: '0.5' }, { v: 1, lbl: '1.0' }],
        curves: [
          { kind: 'rc_freq', alpha: 0, amp: 1, color: 'soft', dashed: true, width: 1.9 },
          { kind: 'rc_freq', alpha: 0.5, amp: 1, color: 'primary', width: 2.5 },
          { kind: 'rc_freq', alpha: 1.0, amp: 1, color: 'accent', width: 2.2 }
        ],
        dots: [{ x: 0.5, y: 0.5, lbl: 'Điểm cố định (1/2T, T/2)', dx: 18, dy: -8, color: 'danger' }],
        legend: [
          { lbl: 'α = 0 (B = 0.5 MHz)', color: 'soft', dashed: true },
          { lbl: 'α = 0.5 (B = 0.75 MHz)', color: 'primary' },
          { lbl: 'α = 1 (B = 1.0 MHz)', color: 'accent' }
        ],
        caption: 'Tăng $\\alpha$ làm rộng băng thông theo $B = \\frac{R(1+\\alpha)}{2}$ nhưng đổi lại đuôi xung tắt nhanh hơn, dễ đồng bộ.'
      }
    },

    'es-tb-9-8': {
      solutionDiagrams: {
        type: 'function_plot', panelW: 580, panelH: 215,
        title: 'Kiểm chứng Nyquist miền tần số cho Raised Cosine (α = 1): ∑ X(f − k/T) = T',
        xMin: -1.6, xMax: 1.6, yMin: -0.1, yMax: 1.32,
        xLabel: 'fT', yLabel: 'Biên độ / T',
        xTicks: [{ v: -1, lbl: '-1/T' }, { v: -0.5, lbl: '-1/2T' }, { v: 0, lbl: '0' }, { v: 0.5, lbl: '1/2T' }, { v: 1, lbl: '1/T' }],
        yTicks: [{ v: 0.5, lbl: '0.5' }, { v: 1, lbl: '1' }],
        curves: [
          { kind: 'rc_freq', alpha: 1, amp: 1, fShift: -1, color: 'accent', dashed: true, width: 1.9 },
          { kind: 'rc_freq', alpha: 1, amp: 1, fShift: 0, color: 'primary', width: 2.5 },
          { kind: 'rc_freq', alpha: 1, amp: 1, fShift: 1, color: 'purple', dashed: true, width: 1.9 }
        ],
        hLines: [{ y: 1, lbl: 'Tổng không đổi = T', color: 'success' }],
        caption: 'Nhờ đẳng thức $\\cos^2(\\frac{\\pi fT}{2}) + \\sin^2(\\frac{\\pi fT}{2}) = 1$, tổng các bản sao phổ dịch $k/T$ phẳng tuyệt đối bằng $T$!'
      }
    },

    'es-tb-9-9': {
      solutionDiagrams: {
        type: 'function_plot', panelW: 580, panelH: 215,
        title: 'Đối xứng lẻ của dốc chuyển tiếp RC (α = 0.5) quanh f = ±1/(2T)',
        xMin: -1.5, xMax: 1.5, yMin: -0.1, yMax: 1.32,
        xLabel: 'fT', yLabel: 'Biên độ / T',
        xTicks: [{ v: -1, lbl: '-1/T' }, { v: -0.5, lbl: '-1/2T' }, { v: 0, lbl: '0' }, { v: 0.5, lbl: '1/2T' }, { v: 1, lbl: '1/T' }],
        yTicks: [{ v: 0.5, lbl: '0.5' }, { v: 1, lbl: '1' }],
        curves: [
          { kind: 'rc_freq', alpha: 0.5, amp: 1, fShift: -1, color: 'accent', dashed: true, width: 1.9 },
          { kind: 'rc_freq', alpha: 0.5, amp: 1, fShift: 0, color: 'primary', width: 2.5 },
          { kind: 'rc_freq', alpha: 0.5, amp: 1, fShift: 1, color: 'purple', dashed: true, width: 1.9 }
        ],
        hLines: [{ y: 1, lbl: '∑ X(f − k/T) = T', color: 'success' }],
        dots: [{ x: 0.5, y: 0.5, lbl: '0.5+0.5=1', dy: -10, status: 'ok' }, { x: -0.5, y: 0.5, lbl: '0.5+0.5=1', dy: -10, status: 'ok' }],
        caption: 'Hai phần dốc chuyển tiếp đối xứng bù trừ nhau quanh điểm $(1/(2T), T/2)$ nên tổng luôn hằng bằng $T$ với mọi $\\alpha \\in [0, 1]$.'
      }
    },

    'es-ot-13-2': {
      solutionDiagrams: {
        type: 'matched_filter', layout: 'row', width: 690, panelH: 195,
        title: 'Bài 13.2: Xung rộng 2T và bộ lọc dịch h(t) = ρ(t − T) — Gây ISI tại 2T và 4T',
        panels: [
          {
            title: 'ρ(t) = A trên [0, 2T]', xMin: -0.3, xMax: 2.5, yMin: -0.2, yMax: 1.35,
            xTicks: [{ v: 0, lbl: '0' }, { v: 2, lbl: '2T' }], yTicks: [{ v: 1, lbl: 'A' }],
            curves: [{ pts: [[0, 0], [0, 1], [2, 1], [2, 0]], color: 'primary', fill: true }]
          },
          {
            title: 'h(t) = A trên [T, 3T]', xMin: 0, xMax: 3.4, yMin: -0.2, yMax: 1.35,
            xTicks: [{ v: 1, lbl: 'T' }, { v: 3, lbl: '3T' }], yTicks: [{ v: 1, lbl: 'A' }],
            curves: [{ pts: [[1, 0], [1, 1], [3, 1], [3, 0]], color: 'accent', fill: true }]
          },
          {
            title: 'y(t) trên [T, 5T] — CÓ ISI!', xMin: 0.6, xMax: 5.4, yMin: -0.2, yMax: 1.38,
            xTicks: [{ v: 1, lbl: 'T' }, { v: 2, lbl: '2T' }, { v: 3, lbl: '3T' }, { v: 4, lbl: '4T' }, { v: 5, lbl: '5T' }],
            yTicks: [{ v: 0.5, lbl: 'A²T' }, { v: 1, lbl: '2A²T' }],
            curves: [{ pts: [[1, 0], [3, 1], [5, 0]], color: 'purple', fill: true }],
            dots: [
              { x: 2, y: 0.5, lbl: 'ISI = A²T', dx: -14, dy: -8, status: 'isi' },
              { x: 3, y: 1, lbl: '2A²T', dy: -9, status: 'peak' },
              { x: 4, y: 0.5, lbl: 'ISI = A²T', dx: 14, dy: -8, status: 'isi' }
            ]
          }
        ],
        caption: 'Tại hai điểm lấy mẫu lân cận $3T \\pm T$ ($2T$ và $4T$), tín hiệu vẫn còn bằng $50\\%$ biên độ đỉnh ⇒ <strong>KHÔNG thỏa Nyquist</strong>.'
      }
    },

    'es-ot-20': {
      solutionDiagrams: {
        type: 'function_plot', panelW: 580, panelH: 225,
        title: 'Đáp ứng xung thời gian Raised Cosine x(t) cho α = 0, α = 0.5 và α = 1',
        xMin: -3.5, xMax: 3.5, yMin: -0.35, yMax: 1.25,
        xLabel: 't / T', yLabel: 'x(t)',
        xTicks: [{ v: -3, lbl: '-3' }, { v: -2, lbl: '-2' }, { v: -1, lbl: '-1' }, { v: 0, lbl: '0' }, { v: 1, lbl: '1' }, { v: 2, lbl: '2' }, { v: 3, lbl: '3' }],
        yTicks: [{ v: -0.22, lbl: '-0.22' }, { v: 1, lbl: '1' }],
        curves: [
          { kind: 'rc_time', alpha: 0, amp: 1, color: 'soft', dashed: true, width: 1.9 },
          { kind: 'rc_time', alpha: 0.5, amp: 1, color: 'primary', width: 2.3 },
          { kind: 'rc_time', alpha: 1.0, amp: 1, color: 'accent', width: 2.2 }
        ],
        dots: [
          { x: -3, y: 0, status: 'ok' }, { x: -2, y: 0, status: 'ok' }, { x: -1, y: 0, status: 'ok' },
          { x: 0, y: 1, status: 'peak' },
          { x: 1, y: 0, status: 'ok' }, { x: 2, y: 0, status: 'ok' }, { x: 3, y: 0, status: 'ok' }
        ],
        legend: [
          { lbl: 'α = 0 (LPF sinc)', color: 'soft', dashed: true },
          { lbl: 'α = 0.5', color: 'primary' },
          { lbl: 'α = 1 (tắt nhanh 1/|t|³)', color: 'accent' }
        ],
        caption: 'Mọi đường RC đều cắt $0$ đúng tại $t = \\pm nT$ ($n \\neq 0$); khi $\\alpha \\to 0$ thì $\\hat{x}(t) \\to \\mathrm{sinc}(t/T)$.'
      }
    },

    'es-ex-gk231-gk2': {
      solutionDiagrams: {
        type: 'function_plot', cols: 2, panelW: 330, panelH: 215,
        title: 'Chứng minh phản chứng điều kiện Nyquist: f_max ≥ 1/(2T)',
        panels: [
          {
            title: 'SAI: f_max < 1/(2T) (xuất hiện khe hở = 0)',
            xMin: -0.6, xMax: 1.6, yMin: -0.1, yMax: 1.32,
            xLabel: 'f', yLabel: 'X(f)',
            xTicks: [{ v: 0, lbl: '0' }, { v: 0.32, lbl: 'f_max' }, { v: 0.68, lbl: '1/T−f_max' }, { v: 1, lbl: '1/T' }],
            yTicks: [{ v: 1, lbl: 'T' }],
            shadedBands: [{ x1: 0.32, x2: 0.68, lbl: '∑ = 0 ≠ T!', color: 'danger' }],
            curves: [
              { kind: 'rc_freq', alpha: 0, amp: 1, fShift: 0, color: 'primary', width: 2.2 },
              { kind: 'rect_freq', halfW: 0.32, height: 1, fShift: 0, color: 'primary', fill: true },
              { kind: 'rect_freq', halfW: 0.32, height: 1, fShift: 1, color: 'accent', fill: true }
            ]
          },
          {
            title: 'ĐÚNG: f_max = 1/(2T) (chạm khít, ∑ = T)',
            xMin: -0.6, xMax: 1.6, yMin: -0.1, yMax: 1.32,
            xLabel: 'f', yLabel: 'X(f)',
            xTicks: [{ v: 0, lbl: '0' }, { v: 0.5, lbl: '1/(2T)' }, { v: 1, lbl: '1/T' }],
            yTicks: [{ v: 1, lbl: 'T' }],
            curves: [
              { kind: 'rect_freq', halfW: 0.5, height: 1, fShift: 0, color: 'primary', fill: true },
              { kind: 'rect_freq', halfW: 0.5, height: 1, fShift: 1, color: 'accent', fill: true }
            ],
            hLines: [{ y: 1, lbl: '∑ X(f − k/T) = T', color: 'success' }]
          }
        ],
        caption: 'Khi $f_{\\max} &lt; \\frac{1}{2T}$, giữa hai bản sao kề nhau $k=0$ và $k=1$ luôn hở ra dải tần $(f_{\\max},\\ \\frac{1}{T}-f_{\\max})$ có tổng bằng $0 \\neq T$!'
      }
    },

    // ================= CHƯƠNG 10 (3) =================
    'es-tb-10-3': {
      solutionDiagrams: {
        type: 'constellation', cols: 2, panelW: 325, panelH: 155,
        panels: [
          {
            dim: 1, title: '4-PAM (E_b = 1 ⇒ d_min = 0.894)', xMin: -2.0, xMax: 2.0,
            points: [
              { x: -1.34, y: 0, lbl: '−3a', sub: '00' }, { x: -0.45, y: 0, lbl: '−a', sub: '01' },
              { x: 0.45, y: 0, lbl: '+a', sub: '11' }, { x: 1.34, y: 0, lbl: '+3a', sub: '10' }
            ],
            dminPair: [1, 2, '0.894']
          },
          {
            dim: 1, title: '8-PAM (E_b = 1 ⇒ d_min = 0.535)', xMin: -2.3, xMax: 2.3,
            points: [
              { x: -1.87, y: 0, lbl: '-7a' }, { x: -1.34, y: 0, lbl: '-5a' },
              { x: -0.80, y: 0, lbl: '-3a' }, { x: -0.27, y: 0, lbl: '-a' },
              { x: 0.27, y: 0, lbl: '+a' }, { x: 0.80, y: 0, lbl: '+3a' },
              { x: 1.34, y: 0, lbl: '+5a' }, { x: 1.87, y: 0, lbl: '+7a' }
            ],
            dminPair: [3, 4, '0.535']
          }
        ],
        caption: 'Cùng năng lượng bit $E_b = 1$, tăng từ 4-PAM lên 8-PAM làm $d_{\\min}$ thu hẹp từ $0.894$ xuống $0.535$ (kém khoảng $4.47\\;\\mathrm{dB}$!).'
      }
    },

    'es-tb-10-5': {
      solutionDiagrams: {
        type: 'constellation', cols: 2, panelW: 325, panelH: 155,
        panels: [
          {
            dim: 1, title: '2-PAM (E_s = E_b = a²)', xMin: -2, xMax: 2,
            points: [
              { x: -1, y: 0, lbl: '−a', sub: 'E = a²' },
              { x: 1, y: 0, lbl: '+a', sub: 'E = a²' }
            ]
          },
          {
            dim: 1, title: '4-PAM (E_s = 5a², E_b = 2.5a²)', xMin: -4.2, xMax: 4.2,
            points: [
              { x: -3, y: 0, lbl: '−3a', sub: '9a²' }, { x: -1, y: 0, lbl: '−a', sub: 'a²' },
              { x: 1, y: 0, lbl: '+a', sub: 'a²' }, { x: 3, y: 0, lbl: '+3a', sub: '9a²' }
            ]
          }
        ],
        caption: 'Hai mức ngoài $\\pm 3a$ tiêu tốn năng lượng gấp $9$ lần hai mức trong $\\pm a$, đẩy trung bình lên $E_s = 5a^2$.'
      }
    },

    'es-tb-10-6': {
      solutionDiagrams: {
        type: 'function_plot', panelW: 520, panelH: 205,
        title: 'PSD của 2-PAM và 4-PAM với xung sinc lý tưởng (băng thông B = 1/(2T))',
        xMin: -1.1, xMax: 1.1, yMin: -0.1, yMax: 1.35,
        xLabel: 'fT', yLabel: 'G_s(f)',
        xTicks: [{ v: -0.5, lbl: '-1/(2T)' }, { v: 0, lbl: '0' }, { v: 0.5, lbl: '+1/(2T)' }],
        yTicks: [{ v: 0.25, lbl: 'σ² (2-PAM)' }, { v: 1.0, lbl: 'σ² (4-PAM)' }],
        curves: [
          { kind: 'rect_freq', halfW: 0.5, height: 1.0, color: 'purple', fill: true, width: 2.3 },
          { kind: 'rect_freq', halfW: 0.5, height: 0.25, color: 'primary', fill: true, width: 2.2 }
        ],
        legend: [
          { lbl: '4-PAM (η = 4 bps/Hz)', color: 'purple' },
          { lbl: '2-PAM (η = 2 bps/Hz)', color: 'primary' }
        ],
        caption: 'Cả hai chiếm đúng cùng băng thông tối thiểu $B = \\frac{1}{2T}$, nên 4-PAM đạt hiệu suất phổ gấp đôi 2-PAM.'
      }
    },

    // ================= CHƯƠNG 11 (4) =================
    'es-tb-11-3': {
      solutionDiagrams: {
        type: 'constellation', dim: 2, width: 380, height: 290,
        title: '4 miền Voronoi hình quạt của 4-PSK đặt trên hai trục',
        voronoi: 'diag', circleR: 1,
        points: [
          { x: 1, y: 0, lbl: 's₀(A, 0)', dx: 8, dy: 16, anchor: 'start' },
          { x: 0, y: 1, lbl: 's₁(0, A)', dx: 8, dy: -4, anchor: 'start' },
          { x: -1, y: 0, lbl: 's₂(−A, 0)', dx: -8, dy: 16, anchor: 'end' },
          { x: 0, y: -1, lbl: 's₃(0, −A)', dx: 8, dy: 14, anchor: 'start' }
        ],
        regionLabels: [
          { x: 0.9, y: -0.35, lbl: 'V(s₀): x>|y|', color: 'primary' },
          { x: 0, y: 0.55, lbl: 'V(s₁): y>|x|', color: 'accent' },
          { x: -0.9, y: -0.35, lbl: 'V(s₂): x<-|y|', color: 'purple' },
          { x: 0, y: -0.62, lbl: 'V(s₃): y<-|x|', color: 'warn' }
        ],
        caption: 'Hai đường phân giác $y = x$ và $y = -x$ chia mặt phẳng thành 4 góc quạt $90^\\circ$ đối xứng.'
      }
    },

    'es-tb-11-5': {
      solutionDiagrams: {
        type: 'constellation', dim: 2, width: 400, height: 300,
        title: 'Ánh xạ Gray 3-bit & d_min của 8-PSK',
        circleR: 1, rays: true,
        points: pskPts(8, 1, ['000', '001', '011', '010', '110', '111', '101', '100'], 0),
        dminPair: [0, 1, '2√(3Eb)sin(π/8)', 36, -3],
        note: 'Mọi cặp kề nhau (kể cả 100 ↔ 000) chỉ khác đúng 1 bit',
        caption: 'Áp dụng $\\mathrm{erfc}(u) = 2Q(\\sqrt{2}u)$ suy ra $\\mathrm{BER} \\approx \\frac{2}{3}Q\\!\\left(\\sqrt{6\\frac{E_b}{N_0}\\sin^2\\!\\left(\\frac{\\pi}{8}\\right)}\\right)$.'
      }
    },

    'es-ot-21': {
      solutionDiagrams: {
        type: 'waveform',
        title: 'Dạng sóng 2-PSK (±5·cos(2πf₀t), f₀ = R_b ⇒ 1 chu kỳ/bit) — 101010',
        trackH: 132,
        yMin: -6.4, yMax: 6.4,
        yTicks: [{ v: -5, lbl: '-5' }, { v: 0, lbl: '0' }, { v: 5, lbl: '+5' }],
        xTicks: ['0', 'T', '2T', '3T', '4T', '5T', '6T'],
        color: 'primary',
        segments: [
          { bitLabel: '1 (+5cos)', kind: 'carrier', fn: 'cos', amp: 5, cycles: 1 },
          { bitLabel: '0 (−5cos)', kind: 'carrier', fn: 'cos', amp: -5, cycles: 1 },
          { bitLabel: '1 (+5cos)', kind: 'carrier', fn: 'cos', amp: 5, cycles: 1 },
          { bitLabel: '0 (−5cos)', kind: 'carrier', fn: 'cos', amp: -5, cycles: 1 },
          { bitLabel: '1 (+5cos)', kind: 'carrier', fn: 'cos', amp: 5, cycles: 1 },
          { bitLabel: '0 (−5cos)', kind: 'carrier', fn: 'cos', amp: -5, cycles: 1 }
        ],
        caption: 'Đảo pha $180^\\circ$ rõ rệt tại mọi ranh giới $T, 2T, 3T, 4T, 5T$. Năng lượng mỗi bit $E_b = 12.5T$.'
      }
    },

    'es-ot-22': {
      solutionDiagrams: {
        type: 'constellation', dim: 2, width: 400, height: 280,
        title: 'Chòm sao chữ nhật (±α, ±β) gán nhãn Gray & Miền Voronoi độc lập',
        voronoi: 'axes',
        points: [
          { x: 1.35, y: 0.8, lbl: 's₁(α, β)', sub: '00' },
          { x: -1.35, y: 0.8, lbl: 's₂(−α, β)', sub: '01' },
          { x: -1.35, y: -0.8, lbl: 's₃(−α, −β)', sub: '11' },
          { x: 1.35, y: -0.8, lbl: 's₄(α, −β)', sub: '10' }
        ],
        regionLabels: [
          { x: 0.72, y: 0.25, lbl: 'V₁: x>0, y>0', color: 'primary' },
          { x: -0.72, y: 0.25, lbl: 'V₂: x<0, y>0', color: 'accent' }
        ],
        caption: 'Hai trục độc lập thống kê nên $P_s(e) = 1 - \\left[1 - \\frac{1}{2}\\mathrm{erfc}\\!\\left(\\frac{\\alpha}{\\sqrt{N_0}}\\right)\\right]\\left[1 - \\frac{1}{2}\\mathrm{erfc}\\!\\left(\\frac{\\beta}{\\sqrt{N_0}}\\right)\\right]$.'
      }
    },

    // ================= CHƯƠNG 12: MATLAB LABS (4) =================
    'es-tb-12-1': {
      solutionDiagrams: {
        type: 'function_plot', cols: 3, panelW: 224, panelH: 185,
        title: 'Lab 12.1: 3 đặc trưng kiểm chứng nhiễu trắng Gauss N(0, σ² = 4)',
        panels: [
          {
            title: '1) PDF chuẩn hóa (σ = 2)', xMin: -6, xMax: 6, yMin: 0, yMax: 0.25,
            xTicks: [{ v: -4, lbl: '-4' }, { v: 0, lbl: '0' }, { v: 4, lbl: '4' }],
            yTicks: [{ v: 0.2, lbl: '0.2' }],
            curves: [{ kind: 'gauss', mu: 0, sigma: 2, amp: 0.199, color: 'danger', fill: true, width: 2.1 }]
          },
          {
            title: '2) Tự tương quan R_xx[k]', xMin: -20, xMax: 20, yMin: -0.5, yMax: 4.8,
            xTicks: [{ v: -10, lbl: '-10' }, { v: 0, lbl: '0' }, { v: 10, lbl: '10' }],
            yTicks: [{ v: 4, lbl: 'σ²=4' }],
            impulses: [{ x: 0, h: 4, lbl: '4', color: 'primary' }, { x: -10, h: 0.1, color: 'soft' }, { x: 10, h: -0.1, color: 'soft' }]
          },
          {
            title: '3) PSD phẳng đều ≈ σ²', xMin: -0.5, xMax: 0.5, yMin: 0, yMax: 6,
            xTicks: [{ v: -0.5, lbl: '-½' }, { v: 0, lbl: '0' }, { v: 0.5, lbl: '+½' }],
            yTicks: [{ v: 4, lbl: '4' }],
            hLines: [{ y: 4, lbl: 'σ² = 4', color: 'accent' }],
            curves: [{ kind: 'polyline', pts: [[-0.5, 4.1], [-0.35, 3.85], [-0.2, 4.15], [-0.05, 3.92], [0.1, 4.08], [0.25, 3.88], [0.4, 4.12], [0.5, 3.95]], color: 'primary', width: 1.7 }]
          }
        ],
        caption: 'Minh họa đầu ra kỳ vọng của 3 <code>figure</code> trong mã MATLAB Lab 12.1 (chuẩn hóa diện tích histogram bằng <code>trapz</code>).'
      }
    },

    'es-tb-12-2': {
      solutionDiagrams: {
        type: 'block_diagram', layout: 'chain',
        title: 'Lab 12.2: Lưu đồ mô phỏng hệ thống 2-ASK trên MATLAB',
        blocks: [
          { title: 'Sinh bit bᵢ', sub: 'rand > 0.5', color: 'primary' },
          { title: 'Điều chế', sub: '(2bᵢ−1)·c(t)', color: 'accent' },
          { title: '+ AWGN', sub: 'σ=√(N₀/2Δt)', color: 'warn' },
          { title: 'Tương quan', sub: 'trapz(t, r.*c)', color: 'purple' },
          { title: 'So ngưỡng', sub: 'y > 0 → b̂ᵢ', color: 'primary' },
          { title: 'Đếm BER', sub: 'semilogy', color: 'success' }
        ],
        subNote: 'c(t) = √(2/T_b)·sin(2πf_ct) đảm bảo trapz(t, c.²) ≈ 1 (năng lượng đơn vị)',
        caption: 'Quy tắc sống còn khi rời rạc hóa thời gian bước $\\Delta t$: bắt buộc nhân $1/\\sqrt{\\Delta t}$ vào độ lệch chuẩn nhiễu!'
      }
    },

    'es-tb-12-3': {
      solutionDiagrams: {
        type: 'function_plot', panelW: 540, panelH: 225,
        title: 'Lab 12.3: Đường cong BER lý thuyết QPSK vs mô phỏng Monte-Carlo',
        xMin: -2, xMax: 8, yMin: -4.5, yMax: 0,
        xLabel: 'E_b/N₀ (dB)', yLabel: 'log₁₀(BER)',
        xTicks: [{ v: -2, lbl: '-2' }, { v: 0, lbl: '0' }, { v: 2, lbl: '2' }, { v: 4, lbl: '4' }, { v: 6, lbl: '6' }, { v: 8, lbl: '8' }],
        yTicks: [{ v: 0, lbl: '10⁰' }, { v: -1, lbl: '10⁻¹' }, { v: -2, lbl: '10⁻²' }, { v: -3, lbl: '10⁻³' }, { v: -4, lbl: '10⁻⁴' }],
        curves: [{ kind: 'ber_log', mod: 'bpsk', color: 'primary', width: 2.4 }],
        dots: [
          { x: -2, y: -0.88, hollow: true, color: 'danger' },
          { x: 0, y: -1.10, hollow: true, color: 'danger' },
          { x: 2, y: -1.43, hollow: true, color: 'danger' },
          { x: 4, y: -1.91, hollow: true, color: 'danger' },
          { x: 6, y: -2.62, hollow: true, color: 'danger' },
          { x: 8, y: -3.72, hollow: true, color: 'danger' }
        ],
        legend: [
          { lbl: '0.5·erfc(√(E_b/N₀))', color: 'primary' },
          { lbl: 'Mô phỏng QPSK (E_b = E_s / 2)', color: 'danger' }
        ],
        caption: 'Khi chia đúng $E_b = E_s / \\log_2 4 = E_s / 2$, đường cong mô phỏng QPSK trùng khít hoàn toàn với lý thuyết BPSK!'
      }
    },

    'es-tb-12-4': {
      solutionDiagrams: {
        type: 'function_plot', cols: 2, panelW: 330, panelH: 215,
        title: 'Lab 12.4: So sánh Biểu đồ mắt (Eye Diagram) QPSK — α = 0.5 vs α = 1.0',
        panels: [
          {
            title: 'α = 0.5 (Băng thông hẹp, nhạy jitter hơn)',
            xMin: -1, xMax: 1, yMin: -2.0, yMax: 2.0,
            xLabel: 't / T', yLabel: 'Biên độ kênh I',
            xTicks: [{ v: -1, lbl: '-T' }, { v: 0, lbl: '0' }, { v: 1, lbl: '+T' }],
            yTicks: [{ v: -1, lbl: '-1' }, { v: 0, lbl: '0' }, { v: 1, lbl: '+1' }],
            curves: [{ kind: 'eye_rc', alpha: 0.5, color: 'primary' }],
            vLines: [{ x: 0, lbl: 'Mở cực đại', color: 'danger' }]
          },
          {
            title: 'α = 1.0 (Băng thông ×2, mắt ngang rộng nhất)',
            xMin: -1, xMax: 1, yMin: -2.0, yMax: 2.0,
            xLabel: 't / T', yLabel: 'Biên độ kênh I',
            xTicks: [{ v: -1, lbl: '-T' }, { v: 0, lbl: '0' }, { v: 1, lbl: '+T' }],
            yTicks: [{ v: -1, lbl: '-1' }, { v: 0, lbl: '0' }, { v: 1, lbl: '+1' }],
            curves: [{ kind: 'eye_rc', alpha: 1.0, color: 'accent' }],
            vLines: [{ x: 0, lbl: 'Mở cực đại', color: 'danger' }]
          }
        ],
        caption: 'Tại $t = 0$ mọi đường đều đi qua đúng $\\pm 1$ (ISI $= 0$). Tăng $\\alpha$ từ $0.5$ lên $1.0$ mở rộng tối đa khoảng trống ngang giúp dễ khóa đồng hồ.'
      }
    }
  });
})();
