/* =========================================================
   Interactive Visualizers (Canvas) & Question/Essay Diagrams (SVG)
   ========================================================= */
(function () {
  function getCssVar(name, fallback) {
    var val = getComputedStyle(document.documentElement).getPropertyValue(name);
    return val ? val.trim() : fallback;
  }

  function themeColors() {
    return {
      bg: getCssVar('--surface', '#ffffff'),
      grid: getCssVar('--border', '#e2e8f0'),
      axis: getCssVar('--text-soft', '#64748b'),
      text: getCssVar('--text', '#0f172a'),
      primary: getCssVar('--primary', '#1d4ed8'),
      accent: getCssVar('--accent', '#0f766e'),
      danger: getCssVar('--danger', '#b91c1c'),
      warn: getCssVar('--warn', '#b45309'),
      purple: getCssVar('--purple', '#6d28d9')
    };
  }

  /* -------------------------------------------------------
     1. Sampling & Aliasing Visualizer (Ch 1 / Ch 2)
     ------------------------------------------------------- */
  function mountSampling(el) {
    el.innerHTML =
      '<div class="viz-box">' +
      '  <div class="viz-controls">' +
      '    <label>Tần số tín hiệu $f_{\\max}$ (Hz): <input type="range" class="s-fmax" min="1" max="10" step="0.5" value="3"> <span class="s-fmax-v">3</span></label>' +
      '    <label>Tần số lấy mẫu $f_s$ (Hz): <input type="range" class="s-fs" min="2" max="24" step="0.5" value="8"> <span class="s-fs-v">8</span></label>' +
      '  </div>' +
      '  <canvas class="viz-canvas" width="760" height="230"></canvas>' +
      '  <div class="viz-stats s-stats"></div>' +
      '</div>';

    var fmaxIn = el.querySelector('.s-fmax');
    var fsIn = el.querySelector('.s-fs');
    var fmaxV = el.querySelector('.s-fmax-v');
    var fsV = el.querySelector('.s-fs-v');
    var stats = el.querySelector('.s-stats');
    var canvas = el.querySelector('canvas');
    var ctx = canvas.getContext('2d');

    function draw() {
      var fm = parseFloat(fmaxIn.value);
      var fs = parseFloat(fsIn.value);
      fmaxV.textContent = fm;
      fsV.textContent = fs;
      var c = themeColors();
      var W = canvas.width, H = canvas.height;
      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = c.bg;
      ctx.fillRect(0, 0, W, H);

      var padL = 40, padR = 20, padT = 20, padB = 30;
      var pw = W - padL - padR, ph = H - padT - padB;
      var midY = padT + ph / 2;

      // Grid
      ctx.strokeStyle = c.grid;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(padL, midY); ctx.lineTo(W - padR, midY);
      ctx.moveTo(padL, padT); ctx.lineTo(padL, H - padB);
      ctx.stroke();

      // Original wave x(t) = sin(2 pi fm t), t in [0, 1]
      ctx.strokeStyle = c.primary;
      ctx.lineWidth = 2;
      ctx.beginPath();
      for (var i = 0; i <= 400; i++) {
        var t = i / 400;
        var y = Math.sin(2 * Math.PI * fm * t);
        var px = padL + t * pw;
        var py = midY - y * (ph * 0.4);
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();

      // Alias frequency if fs < 2*fm
      var aliased = fs < 2 * fm;
      if (aliased) {
        var fa = Math.abs(fm - Math.round(fm / fs) * fs);
        var sign = (fm - Math.round(fm / fs) * fs) < 0 ? -1 : 1;
        ctx.strokeStyle = c.danger;
        ctx.setLineDash([6, 4]);
        ctx.lineWidth = 2;
        ctx.beginPath();
        for (var j = 0; j <= 400; j++) {
          var t2 = j / 400;
          var y2 = sign * Math.sin(2 * Math.PI * fa * t2);
          var px2 = padL + t2 * pw;
          var py2 = midY - y2 * (ph * 0.4);
          if (j === 0) ctx.moveTo(px2, py2);
          else ctx.lineTo(px2, py2);
        }
        ctx.stroke();
        ctx.setLineDash([]);
      }

      // Samples
      var N = Math.floor(fs);
      ctx.strokeStyle = c.accent;
      ctx.fillStyle = c.accent;
      for (var n = 0; n <= N; n++) {
        var ts = n / fs;
        if (ts > 1) break;
        var ys = Math.sin(2 * Math.PI * fm * ts);
        var sx = padL + ts * pw;
        var sy = midY - ys * (ph * 0.4);
        ctx.beginPath();
        ctx.moveTo(sx, midY);
        ctx.lineTo(sx, sy);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(sx, sy, 4.5, 0, Math.PI * 2);
        ctx.fill();
      }

      stats.innerHTML =
        '<span class="badge badge-primary">Tần số Nyquist: $2f_{\\max} = ' + (2 * fm) + '\\;\\mathrm{Hz}$</span>' +
        '<span class="badge ' + (aliased ? 'badge-danger' : 'badge-success') + '">' +
        (aliased ? 'Cảnh báo: Chồng phổ (Aliasing) do $f_s < 2f_{\\max}$!' : 'Đạt chuẩn Nyquist ($f_s \\ge 2f_{\\max}$) — Không Aliasing') +
        '</span>' +
        '<span class="badge">Xanh dương: gốc | Xanh lục: mẫu rời rạc' + (aliased ? ' | Đỏ nét đứt: sóng giả' : '') + '</span>';
      window.KTTT_MATH.renderMath(stats);
    }

    fmaxIn.addEventListener('input', draw);
    fsIn.addEventListener('input', draw);
    draw();
  }

  /* -------------------------------------------------------
     2. Line Codes & Waveform / PSD Visualizer (Ch 3 & Ch 10)
     ------------------------------------------------------- */
  function mountLineCodes(el) {
    el.innerHTML =
      '<div class="viz-box">' +
      '  <div class="viz-controls">' +
      '    <label>Chuỗi bit: <input type="text" class="lc-bits mono" value="10110010" maxlength="16" style="width:140px"></label>' +
      '    <label>Mã đường truyền: <select class="lc-type">' +
      '      <option value="bnrz">Bipolar NRZ (2-PAM)</option>' +
      '      <option value="brz">Bipolar RZ</option>' +
      '      <option value="man">Manchester</option>' +
      '      <option value="unrz">Unipolar NRZ</option>' +
      '      <option value="urz">Unipolar RZ</option>' +
      '      <option value="4pam">4-PAM (2 bit/ký hiệu)</option>' +
      '    </select></label>' +
      '  </div>' +
      '  <canvas class="viz-canvas" width="760" height="230"></canvas>' +
      '  <div class="viz-stats lc-stats"></div>' +
      '</div>';

    var bitsIn = el.querySelector('.lc-bits');
    var typeIn = el.querySelector('.lc-type');
    var stats = el.querySelector('.lc-stats');
    var canvas = el.querySelector('canvas');
    var ctx = canvas.getContext('2d');

    function draw() {
      var raw = bitsIn.value.replace(/[^01]/g, '');
      if (!raw) raw = '10110010';
      var mode = typeIn.value;
      var c = themeColors();
      var W = canvas.width, H = canvas.height;
      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = c.bg;
      ctx.fillRect(0, 0, W, H);

      var padL = 45, padR = 20, padT = 26, padB = 26;
      var pw = W - padL - padR, ph = H - padT - padB;
      var midY = padT + ph / 2;

      // Segments
      var segs = [];
      if (mode === '4pam') {
        if (raw.length % 2 === 1) raw += '0';
        var map4 = { '00': -1, '01': -1 / 3, '11': 1 / 3, '10': 1 };
        for (var i = 0; i < raw.length; i += 2) {
          var pair = raw.slice(i, i + 2);
          segs.push({ label: pair, parts: [[0, 1, map4[pair]]] });
        }
      } else {
        for (var j = 0; j < raw.length; j++) {
          var b = raw[j] === '1';
          if (mode === 'bnrz') segs.push({ label: raw[j], parts: [[0, 1, b ? 0.8 : -0.8]] });
          else if (mode === 'brz') segs.push({ label: raw[j], parts: [[0, 0.5, b ? 0.8 : -0.8], [0.5, 1, 0]] });
          else if (mode === 'man') segs.push({ label: raw[j], parts: [[0, 0.5, b ? 0.8 : -0.8], [0.5, 1, b ? -0.8 : 0.8]] });
          else if (mode === 'unrz') segs.push({ label: raw[j], parts: [[0, 1, b ? 0.8 : 0]] });
          else if (mode === 'urz') segs.push({ label: raw[j], parts: [[0, 0.5, b ? 0.8 : 0], [0.5, 1, 0]] });
        }
      }

      var n = segs.length;
      var sw = pw / n;

      // Grid & symbol boundaries
      ctx.strokeStyle = c.grid;
      ctx.lineWidth = 1;
      for (var k = 0; k <= n; k++) {
        var gx = padL + k * sw;
        ctx.beginPath(); ctx.moveTo(gx, padT); ctx.lineTo(gx, H - padB); ctx.stroke();
        if (k < n) {
          ctx.fillStyle = c.axis;
          ctx.font = 'bold 12px Inter, sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText(segs[k].label, gx + sw / 2, 16);
        }
      }
      ctx.strokeStyle = c.axis;
      ctx.beginPath(); ctx.moveTo(padL, midY); ctx.lineTo(W - padR, midY); ctx.stroke();

      // Waveform
      ctx.strokeStyle = c.primary;
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      var amp = ph * 0.42;
      var started = false;
      segs.forEach(function (sg, idx) {
        sg.parts.forEach(function (pt) {
          var x1 = padL + (idx + pt[0]) * sw;
          var x2 = padL + (idx + pt[1]) * sw;
          var y = midY - pt[2] * amp;
          if (!started) { ctx.moveTo(x1, y); started = true; }
          else ctx.lineTo(x1, y);
          ctx.lineTo(x2, y);
        });
      });
      ctx.stroke();

      var desc = {
        bnrz: '$G_s(f) = A^2T\\,\\mathrm{sinc}^2(fT)$ — Không vạch phổ, hiệu suất phổ tốt.',
        brz: '$G_s(f) = \\frac{A^2T}{4}\\mathrm{sinc}^2(fT/2)$ — Băng thông gấp đôi NRZ.',
        man: '$G_s(f) = A^2T\\,\\mathrm{sinc}^2(fT/2)\\sin^2(\\pi fT/2)$ — Triệt tiêu DC tại $f=0$, tự đồng bộ.',
        unrz: '$G_s(f) = \\frac{A^2T}{4}\\mathrm{sinc}^2(fT) + \\frac{A^2}{4}\\delta(f)$ — Có vạch phổ DC mạnh.',
        urz: '$G_s(f) = \\frac{A^2T}{16}\\mathrm{sinc}^2(fT/2) + \\text{vạch phổ tại } k/T$.',
        '4pam': '4-PAM ($m=4, k=2$ bit/ký hiệu, gán nhãn Gray 00, 01, 11, 10). Hiệu suất phổ lý tưởng $\\eta=4\\;\\mathrm{bps/Hz}$.'
      }[mode];
      stats.innerHTML = '<span class="badge badge-accent">' + desc + '</span>';
      window.KTTT_MATH.renderMath(stats);
    }

    bitsIn.addEventListener('input', draw);
    typeIn.addEventListener('change', draw);
    draw();
  }

  /* -------------------------------------------------------
     3. 2D Signal Space & Voronoi Visualizer (Ch 4, 5, 11)
     ------------------------------------------------------- */
  function mountSignalSpace(el) {
    el.innerHTML =
      '<div class="viz-box">' +
      '  <div class="viz-controls">' +
      '    <label>Chòm sao: <select class="ss-preset">' +
      '      <option value="bpsk">2-PSK / 2-PAM (Đối cực)</option>' +
      '      <option value="4pam">4-PAM (1D, Gray)</option>' +
      '      <option value="qpsk" selected>4-PSK / QPSK (2D, Gray)</option>' +
      '      <option value="8psk">8-PSK (2D, Gray)</option>' +
      '      <option value="2fsk">2-FSK trực giao (2D)</option>' +
      '      <option value="ck20241">Đề CK 2024.1 (#6c3235 — 3 điểm $\\pi/3$)</option>' +
      '      <option value="ot2">Ôn tập: Hình bình hành / 3 điểm lệch</option>' +
      '    </select></label>' +
      '    <span style="font-size:12px;color:var(--text-soft)">Rê chuột hoặc chạm vào biểu đồ để kiểm tra điểm thu $\\mathbf{r}$ rơi vào miền Voronoi nào!</span>' +
      '  </div>' +
      '  <canvas class="viz-canvas" width="760" height="300"></canvas>' +
      '  <div class="viz-stats ss-stats"></div>' +
      '</div>';

    var sel = el.querySelector('.ss-preset');
    var stats = el.querySelector('.ss-stats');
    var canvas = el.querySelector('canvas');
    var ctx = canvas.getContext('2d');
    var hoverPt = null;

    var presets = {
      bpsk: {
        pts: [{ x: -1, y: 0, lbl: 's1 (0)' }, { x: 1, y: 0, lbl: 's2 (1)' }],
        note: 'Không gian 1D. $d_{\\min} = 2\\sqrt{E_b}$. Miền Voronoi: $r_1 < 0$ vs $r_1 > 0$.'
      },
      '4pam': {
        pts: [
          { x: -1.5, y: 0, lbl: '00 (-3a)' },
          { x: -0.5, y: 0, lbl: '01 (-a)' },
          { x: 0.5, y: 0, lbl: '11 (+a)' },
          { x: 1.5, y: 0, lbl: '10 (+3a)' }
        ],
        note: '4-PAM (1D, mã Gray chuẩn: 00, 01, 11, 10). Các biên Voronoi: $-2a, 0, +2a$.'
      },
      qpsk: {
        pts: [
          { x: 1, y: 1, lbl: 's1 (11)' },
          { x: -1, y: 1, lbl: 's2 (01)' },
          { x: -1, y: -1, lbl: 's3 (00)' },
          { x: 1, y: -1, lbl: 's4 (10)' }
        ],
        note: '4-PSK / QPSK (2D). Biên Voronoi là trục $\\phi_1=0$ và $\\phi_2=0$. $k=2,\\ E_s=2E_b$.'
      },
      '8psk': {
        pts: (function () {
          var grays = ['000', '001', '011', '010', '110', '111', '101', '100'];
          var arr = [];
          for (var i = 0; i < 8; i++) {
            var th = (i * Math.PI) / 4;
            arr.push({ x: 1.2 * Math.cos(th), y: 1.2 * Math.sin(th), lbl: grays[i] });
          }
          return arr;
        })(),
        note: '8-PSK (2D, $k=3$). Các điểm cách đều trên đường tròn bán kính $\\sqrt{E_s}$, $d_{\\min}=2\\sqrt{E_s}\\sin(\\pi/8)$.'
      },
      '2fsk': {
        pts: [{ x: 1.2, y: 0, lbl: 's1 (0)' }, { x: 0, y: 1.2, lbl: 's2 (1)' }],
        note: '2-FSK trực giao: hai vector vuông góc, $d_{\\min} = \\sqrt{2E_b}$ (kém 3 dB so với đối cực $2\\sqrt{E_b}$).'
      },
      ck20241: {
        pts: [
          { x: 1.2, y: 0, lbl: 's1' },
          { x: 0, y: 1.2, lbl: 's2' },
          { x: -1.2 * Math.sqrt(3) / 2, y: -0.6, lbl: 's3 (-150°)' }
        ],
        note: 'Đề CK 2024.1 (#6c3235): $s_1(R,0),\\ s_2(0,R),\\ s_3(-\\frac{\\sqrt{3}}{2}R, -\\frac{1}{2}R)$, cùng $E_s=\\frac{A^2T}{2},\\ E_b=\\frac{E_s}{\\log_2 3}$.'
      },
      ot2: {
        pts: [
          { x: 1.0, y: 0, lbl: 's1' },
          { x: 0, y: 1.0, lbl: 's2' },
          { x: -1.0, y: -1.0, lbl: 's3' }
        ],
        note: 'Chòm sao 3 điểm lệch đối xứng: $E_s = \\frac{1}{3}(1 + 1 + 2) = \\frac{4}{3}E$, $E_b = \\frac{E_s}{\\log_2 3}$.'
      }
    };

    var palette = [
      'rgba(59,130,246,0.14)',
      'rgba(16,185,129,0.14)',
      'rgba(245,158,11,0.14)',
      'rgba(139,92,246,0.14)',
      'rgba(236,72,153,0.14)',
      'rgba(6,182,212,0.14)',
      'rgba(239,68,68,0.14)',
      'rgba(132,204,22,0.14)'
    ];

    function draw() {
      var p = presets[sel.value];
      var c = themeColors();
      var W = canvas.width, H = canvas.height;
      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = c.bg;
      ctx.fillRect(0, 0, W, H);

      var cx = W / 2, cy = H / 2, scale = 80;

      // Pixel-step Voronoi shading (step 4px for instant speed)
      var step = 4;
      for (var py = 0; py < H; py += step) {
        for (var px = 0; px < W; px += step) {
          var ux = (px - cx) / scale;
          var uy = (cy - py) / scale;
          var best = 0, bestD = Infinity;
          for (var i = 0; i < p.pts.length; i++) {
            var dx = ux - p.pts[i].x, dy = uy - p.pts[i].y;
            var d = dx * dx + dy * dy;
            if (d < bestD) { bestD = d; best = i; }
          }
          ctx.fillStyle = palette[best % palette.length];
          ctx.fillRect(px, py, step, step);
        }
      }

      // Axes
      ctx.strokeStyle = c.axis;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(20, cy); ctx.lineTo(W - 20, cy);
      ctx.moveTo(cx, 14); ctx.lineTo(cx, H - 14);
      ctx.stroke();
      ctx.fillStyle = c.axis;
      ctx.font = '12px Inter, sans-serif';
      ctx.fillText('φ1', W - 36, cy - 6);
      ctx.fillText('φ2', cx + 8, 24);

      // Constellation points
      p.pts.forEach(function (pt, idx) {
        var sx = cx + pt.x * scale;
        var sy = cy - pt.y * scale;
        ctx.fillStyle = c.primary;
        ctx.beginPath();
        ctx.arc(sx, sy, 6.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = c.bg;
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.fillStyle = c.text;
        ctx.font = 'bold 12px Inter, sans-serif';
        ctx.fillText(pt.lbl, sx + 9, sy - 6);
      });

      var nearestMsg = '';
      if (hoverPt) {
        var hx = cx + hoverPt.x * scale;
        var hy = cy - hoverPt.y * scale;
        var bestI = 0, bestDist = Infinity;
        p.pts.forEach(function (pt, idx) {
          var d2 = (hoverPt.x - pt.x) * (hoverPt.x - pt.x) + (hoverPt.y - pt.y) * (hoverPt.y - pt.y);
          if (d2 < bestDist) { bestDist = d2; bestI = idx; }
        });
        var win = p.pts[bestI];
        ctx.strokeStyle = c.danger;
        ctx.setLineDash([4, 3]);
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(hx, hy);
        ctx.lineTo(cx + win.x * scale, cy - win.y * scale);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillStyle = c.danger;
        ctx.beginPath(); ctx.arc(hx, hy, 5, 0, Math.PI * 2); ctx.fill();
        nearestMsg = '<span class="badge badge-danger">ML quyết định tại r=(' + hoverPt.x.toFixed(2) + ', ' + hoverPt.y.toFixed(2) + '): ' + win.lbl + '</span>';
      }

      stats.innerHTML = '<span class="badge badge-primary">' + p.note + '</span>' + nearestMsg;
      window.KTTT_MATH.renderMath(stats);
    }

    canvas.addEventListener('mousemove', function (e) {
      var rect = canvas.getBoundingClientRect();
      var px = (e.clientX - rect.left) * (canvas.width / rect.width);
      var py = (e.clientY - rect.top) * (canvas.height / rect.height);
      hoverPt = { x: (px - canvas.width / 2) / 80, y: (canvas.height / 2 - py) / 80 };
      draw();
    });
    canvas.addEventListener('mouseleave', function () { hoverPt = null; draw(); });
    sel.addEventListener('change', draw);
    draw();
  }

  /* -------------------------------------------------------
     4. Nyquist / Raised Cosine & Eye Diagram (Ch 9 & Ch 10)
     ------------------------------------------------------- */
  function mountNyquistEye(el) {
    el.innerHTML =
      '<div class="viz-box">' +
      '  <div class="viz-controls">' +
      '    <label>Hệ số uốn (roll-off) $\\alpha$: <input type="range" class="ny-alpha" min="0" max="1" step="0.05" value="0.5"> <span class="ny-alpha-v">0.5</span></label>' +
      '    <label>Hiển thị: <select class="ny-view">' +
      '      <option value="both">Phổ X(f) &amp; Đáp ứng xung x(t)</option>' +
      '      <option value="eye">Biểu đồ mắt (Eye Diagram)</option>' +
      '    </select></label>' +
      '  </div>' +
      '  <canvas class="viz-canvas" width="760" height="240"></canvas>' +
      '  <div class="viz-stats ny-stats"></div>' +
      '</div>';

    var alphaIn = el.querySelector('.ny-alpha');
    var alphaV = el.querySelector('.ny-alpha-v');
    var viewIn = el.querySelector('.ny-view');
    var stats = el.querySelector('.ny-stats');
    var canvas = el.querySelector('canvas');
    var ctx = canvas.getContext('2d');

    function rcImpulse(t, alpha) {
      // Normalized T = 1
      var sinc = Math.abs(t) < 1e-6 ? 1 : Math.sin(Math.PI * t) / (Math.PI * t);
      if (alpha === 0) return sinc;
      var denom = 1 - Math.pow(2 * alpha * t, 2);
      if (Math.abs(denom) < 1e-5) {
        return (Math.PI / 4) * (Math.sin(Math.PI / (2 * alpha)) / (Math.PI / (2 * alpha)));
      }
      return (sinc * Math.cos(Math.PI * alpha * t)) / denom;
    }

    function rcFreq(f, alpha) {
      var af = Math.abs(f);
      var f1 = (1 - alpha) / 2;
      var f2 = (1 + alpha) / 2;
      if (af <= f1) return 1;
      if (af <= f2 && alpha > 0) return 0.5 * (1 + Math.cos((Math.PI / alpha) * (af - f1)));
      return 0;
    }

    function draw() {
      var alpha = parseFloat(alphaIn.value);
      alphaV.textContent = alpha.toFixed(2);
      var mode = viewIn.value;
      var c = themeColors();
      var W = canvas.width, H = canvas.height;
      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = c.bg;
      ctx.fillRect(0, 0, W, H);

      if (mode === 'both') {
        // Left: Spectrum X(f), Right: Impulse x(t)
        var half = W / 2;
        // Left panel
        var padL = 30, pw = half - 50, padT = 30, ph = H - 60, baseY = H - 30;
        ctx.strokeStyle = c.axis; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(padL, baseY); ctx.lineTo(padL + pw, baseY);
        ctx.moveTo(padL + pw / 2, padT); ctx.lineTo(padL + pw / 2, baseY); ctx.stroke();
        ctx.fillStyle = c.text; ctx.font = 'bold 12px Inter, sans-serif';
        ctx.fillText('Phổ Raised Cosine X(f)/T', padL + 10, 18);

        ctx.strokeStyle = c.primary; ctx.lineWidth = 2.4;
        ctx.beginPath();
        for (var i = 0; i <= 200; i++) {
          var f = -1.2 + (2.4 * i) / 200;
          var val = rcFreq(f, alpha);
          var px = padL + (i / 200) * pw;
          var py = baseY - val * ph;
          if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.stroke();

        // Right panel: x(t)
        var rPadL = half + 25, rPw = half - 45, rZero = padT + ph * 0.72;
        ctx.strokeStyle = c.axis; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(rPadL, rZero); ctx.lineTo(rPadL + rPw, rZero);
        ctx.moveTo(rPadL + rPw / 2, padT); ctx.lineTo(rPadL + rPw / 2, H - 25); ctx.stroke();
        ctx.fillStyle = c.text;
        ctx.fillText('Đáp ứng xung x(t) — Triệt tiêu tại t = ±kT', rPadL + 10, 18);

        ctx.strokeStyle = c.accent; ctx.lineWidth = 2.2;
        ctx.beginPath();
        for (var j = 0; j <= 240; j++) {
          var t = -3.5 + (7 * j) / 240;
          var x = rcImpulse(t, alpha);
          var rx = rPadL + (j / 240) * rPw;
          var ry = rZero - x * (ph * 0.68);
          if (j === 0) ctx.moveTo(rx, ry); else ctx.lineTo(rx, ry);
        }
        ctx.stroke();

        // Zero crossings at kT
        ctx.fillStyle = c.danger;
        [-3, -2, -1, 0, 1, 2, 3].forEach(function (k) {
          var kx = rPadL + ((k + 3.5) / 7) * rPw;
          var ky = rZero - (k === 0 ? ph * 0.68 : 0);
          ctx.beginPath(); ctx.arc(kx, ky, 4, 0, Math.PI * 2); ctx.fill();
        });
      } else {
        // Eye Diagram across 2 symbol intervals [-1, 1]
        var ePadL = 45, ePw = W - 70, ePadT = 22, ePh = H - 48, eMid = ePadT + ePh / 2;
        ctx.strokeStyle = c.grid; ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(ePadL, eMid); ctx.lineTo(ePadL + ePw, eMid);
        [-1, -0.5, 0, 0.5, 1].forEach(function (u) {
          var gx = ePadL + ((u + 1) / 2) * ePw;
          ctx.moveTo(gx, ePadT); ctx.lineTo(gx, H - 26);
        });
        ctx.stroke();

        // Generate deterministic 32 bit patterns over window
        ctx.strokeStyle = c.primary;
        ctx.globalAlpha = 0.45;
        ctx.lineWidth = 1.6;
        for (var p = 0; p < 32; p++) {
          var syms = [];
          for (var b = 0; b < 7; b++) {
            syms.push(((p >> (b % 5)) ^ (b * 3 + p)) & 1 ? 1 : -1);
          }
          ctx.beginPath();
          for (var s = 0; s <= 120; s++) {
            var tau = -1 + (2 * s) / 120;
            var valSum = 0;
            for (var k2 = -3; k2 <= 3; k2++) {
              valSum += syms[k2 + 3] * rcImpulse(tau - k2, alpha);
            }
            var ex = ePadL + (s / 120) * ePw;
            var ey = eMid - valSum * (ePh * 0.34);
            if (s === 0) ctx.moveTo(ex, ey); else ctx.lineTo(ex, ey);
          }
          ctx.stroke();
        }
        ctx.globalAlpha = 1;
        ctx.fillStyle = c.danger;
        ctx.font = 'bold 12px Inter, sans-serif';
        ctx.fillText('Mắt mở cực đại tại t = 0 & t = ±T (ISI = 0)', ePadL + 10, 16);
      }

      stats.innerHTML =
        '<span class="badge badge-primary">Băng thông băng cơ sở: $B = \\frac{1+\\alpha}{2T} = ' + ((1 + alpha) / 2).toFixed(3) + '/T$</span>' +
        '<span class="badge badge-accent">Hiệu suất phổ 2-PAM: $\\eta = \\frac{2}{1+\\alpha} = ' + (2 / (1 + alpha)).toFixed(3) + '\\;\\mathrm{bps/Hz}$</span>';
      window.KTTT_MATH.renderMath(stats);
    }

    alphaIn.addEventListener('input', draw);
    viewIn.addEventListener('change', draw);
    draw();
  }

  /* -------------------------------------------------------
     5. Log BER vs Eb/N0 Curves (Ch 7, 8, 10, 11)
     ------------------------------------------------------- */
  function mountBerCurves(el) {
    el.innerHTML =
      '<div class="viz-box">' +
      '  <div class="viz-controls">' +
      '    <label>$E_b/N_0$ đánh dấu (dB): <input type="range" class="ber-eb" min="0" max="16" step="0.5" value="8"> <span class="ber-eb-v">8</span> dB</label>' +
      '  </div>' +
      '  <canvas class="viz-canvas" width="760" height="270"></canvas>' +
      '  <div class="viz-stats ber-stats"></div>' +
      '</div>';

    var ebIn = el.querySelector('.ber-eb');
    var ebV = el.querySelector('.ber-eb-v');
    var stats = el.querySelector('.ber-stats');
    var canvas = el.querySelector('canvas');
    var ctx = canvas.getContext('2d');

    function draw() {
      var markerDb = parseFloat(ebIn.value);
      ebV.textContent = markerDb;
      var c = themeColors();
      var W = canvas.width, H = canvas.height;
      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = c.bg;
      ctx.fillRect(0, 0, W, H);

      var padL = 62, padR = 24, padT = 22, padB = 34;
      var pw = W - padL - padR, ph = H - padT - padB;
      var minDb = 0, maxDb = 16;
      var minLog = -6, maxLog = 0; // 10^-6 to 10^0

      function xOf(db) { return padL + ((db - minDb) / (maxDb - minDb)) * pw; }
      function yOf(ber) {
        var lg = Math.max(minLog, Math.min(maxLog, Math.log10(Math.max(ber, 1e-8))));
        return padT + ((maxLog - lg) / (maxLog - minLog)) * ph;
      }

      // Grid
      ctx.strokeStyle = c.grid; ctx.lineWidth = 1;
      ctx.fillStyle = c.axis; ctx.font = '11px Inter, sans-serif';
      for (var lg = minLog; lg <= maxLog; lg++) {
        var py = padT + ((maxLog - lg) / (maxLog - minLog)) * ph;
        ctx.beginPath(); ctx.moveTo(padL, py); ctx.lineTo(W - padR, py); ctx.stroke();
        ctx.fillText('1e' + lg, 14, py + 4);
      }
      for (var db = 0; db <= 16; db += 2) {
        var px = xOf(db);
        ctx.beginPath(); ctx.moveTo(px, padT); ctx.lineTo(px, H - padB); ctx.stroke();
        ctx.fillText(db + ' dB', px - 10, H - 12);
      }

      var erfc = window.KTTT_MATH.erfc;
      var curves = [
        { name: '2-PAM / BPSK / QPSK', color: c.primary, fn: function (g) { return 0.5 * erfc(Math.sqrt(g)); } },
        { name: '2-FSK trực giao (kém 3dB)', color: c.accent, fn: function (g) { return 0.5 * erfc(Math.sqrt(g / 2)); } },
        { name: '4-PAM (Gray)', color: c.purple, fn: function (g) { return (3 / 8) * erfc(Math.sqrt((2 / 5) * g)); } },
        { name: '8-PSK (Gray)', color: c.warn, fn: function (g) { return (1 / 3) * erfc(Math.sqrt(3 * g * Math.pow(Math.sin(Math.PI / 8), 2))); } },
        { name: '16-PSK (Gray)', color: c.danger, fn: function (g) { return (1 / 4) * erfc(Math.sqrt(4 * g * Math.pow(Math.sin(Math.PI / 16), 2))); } }
      ];

      curves.forEach(function (cv, idx) {
        ctx.strokeStyle = cv.color; ctx.lineWidth = 2.2;
        ctx.beginPath();
        for (var i = 0; i <= 160; i++) {
          var dbi = (16 * i) / 160;
          var g = Math.pow(10, dbi / 10);
          var vx = xOf(dbi), vy = yOf(cv.fn(g));
          if (i === 0) ctx.moveTo(vx, vy); else ctx.lineTo(vx, vy);
        }
        ctx.stroke();

        // Legend
        ctx.fillStyle = cv.color;
        ctx.fillRect(W - 220, padT + 8 + idx * 18, 12, 3);
        ctx.fillStyle = c.text;
        ctx.fillText(cv.name, W - 202, padT + 13 + idx * 18);
      });

      // Vertical marker
      var mx = xOf(markerDb);
      ctx.strokeStyle = c.axis; ctx.setLineDash([4, 4]);
      ctx.beginPath(); ctx.moveTo(mx, padT); ctx.lineTo(mx, H - padB); ctx.stroke();
      ctx.setLineDash([]);

      var gM = Math.pow(10, markerDb / 10);
      stats.innerHTML = curves.map(function (cv) {
        var b = cv.fn(gM);
        return '<span class="badge">' + cv.name + ': <strong>' + (b < 1e-3 ? b.toExponential(2) : b.toFixed(4)) + '</strong></span>';
      }).join('');
    }

    ebIn.addEventListener('input', draw);
    draw();
  }

  function mountVisualizer(id, container) {
    if (!container) return;
    if (id === 'sampling') mountSampling(container);
    else if (id === 'linecodes') mountLineCodes(container);
    else if (id === 'signalspace') mountSignalSpace(container);
    else if (id === 'nyquist_eye') mountNyquistEye(container);
    else if (id === 'ber_curves') mountBerCurves(container);
  }

  /* -------------------------------------------------------
     Static & Parametric SVG Diagrams for Questions & Essays
     All colors use CSS variables so Light & Dark modes match.
     NEVER put $...$ inside <svg>; put LaTeX only in caption.
     ------------------------------------------------------- */
  function escXml(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function fnum(v) {
    if (!Number.isFinite(v)) return '0';
    return v.toFixed(1);
  }

  function resolveColor(c, fallback) {
    if (!c) return fallback || 'var(--primary)';
    if (c === 'primary') return 'var(--primary)';
    if (c === 'accent') return 'var(--accent)';
    if (c === 'danger') return 'var(--danger)';
    if (c === 'warn') return 'var(--warn)';
    if (c === 'purple') return 'var(--purple)';
    if (c === 'success') return 'var(--success)';
    if (c === 'muted') return 'var(--text-muted)';
    if (c === 'soft') return 'var(--text-soft)';
    if (c === 'text') return 'var(--text)';
    return c;
  }

  function softFill(c) {
    if (c === 'primary' || c === 'var(--primary)') return 'rgba(59,130,246,0.16)';
    if (c === 'accent' || c === 'var(--accent)') return 'rgba(20,184,166,0.16)';
    if (c === 'danger' || c === 'var(--danger)') return 'rgba(239,68,68,0.16)';
    if (c === 'warn' || c === 'var(--warn)') return 'rgba(245,158,11,0.18)';
    if (c === 'purple' || c === 'var(--purple)') return 'rgba(139,92,246,0.16)';
    if (c === 'success' || c === 'var(--success)') return 'rgba(34,197,94,0.16)';
    return 'rgba(100,116,139,0.14)';
  }

  function wrapDiagram(svgHtml, spec) {
    if (spec && spec.caption) {
      return '<figure class="diagram-box">' + svgHtml +
        '<figcaption class="diagram-caption">' + spec.caption + '</figcaption></figure>';
    }
    return '<div class="diagram-box">' + svgHtml + '</div>';
  }

  var _svgUid = 0;
  function nextUid(prefix) {
    _svgUid += 1;
    return (prefix || 'dg') + '-' + _svgUid;
  }

  function arrowMarkers(uid) {
    return '<defs>' +
      '<marker id="' + uid + '-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">' +
      '<path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="var(--text-soft)"/></marker>' +
      '<marker id="' + uid + '-arr-p" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">' +
      '<path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="var(--primary)"/></marker>' +
      '<marker id="' + uid + '-arr-a" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">' +
      '<path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="var(--accent)"/></marker>' +
      '<marker id="' + uid + '-arr-d" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">' +
      '<path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="var(--danger)"/></marker>' +
      '</defs>';
  }

  function svgErfc(x) {
    if (window.KTTT_MATH && typeof window.KTTT_MATH.erfc === 'function') {
      return window.KTTT_MATH.erfc(x);
    }
    var sign = x < 0 ? -1 : 1;
    var ax = Math.abs(x);
    var t = 1.0 / (1.0 + 0.3275911 * ax);
    var poly = ((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t;
    var val = poly * Math.exp(-ax * ax);
    return sign >= 0 ? val : 2.0 - val;
  }

  function rcTimeVal(t, alpha) {
    var sinc = Math.abs(t) < 1e-6 ? 1 : Math.sin(Math.PI * t) / (Math.PI * t);
    if (!alpha) return sinc;
    var denom = 1 - Math.pow(2 * alpha * t, 2);
    if (Math.abs(denom) < 1e-4) {
      return (Math.PI / 4) * (Math.abs(1 / (2 * alpha)) < 1e-6 ? 1 : Math.sin(Math.PI / (2 * alpha)) / (Math.PI / (2 * alpha)));
    }
    return (sinc * Math.cos(Math.PI * alpha * t)) / denom;
  }

  function rcFreqVal(f, alpha) {
    var af = Math.abs(f);
    var f1 = (1 - alpha) / 2;
    var f2 = (1 + alpha) / 2;
    if (af <= f1) return 1;
    if (af <= f2 && alpha > 0) return 0.5 * (1 + Math.cos((Math.PI / alpha) * (af - f1)));
    return 0;
  }

  /* ---- Helper: render a single constellation inside box (ox, oy, bw, bh) ---- */
  function drawConstellationPanel(p, ox, oy, bw, bh, uid) {
    var out = '';
    var padT = p.title ? 28 : 14;
    var padB = 26;
    var padL = 26;
    var padR = 26;
    var iw = bw - padL - padR;
    var ih = bh - padT - padB;
    var pts = p.points || [];

    // Border frame for multi-panel mode
    if (p._framed) {
      out += '<rect x="' + fnum(ox + 2) + '" y="' + fnum(oy + 2) + '" width="' + fnum(bw - 4) + '" height="' + fnum(bh - 4) + '" rx="8" fill="none" stroke="var(--border-strong)" stroke-width="1"/>';
    }
    if (p.title) {
      out += '<text x="' + fnum(ox + bw / 2) + '" y="' + fnum(oy + 18) + '" font-size="12.5" font-weight="700" text-anchor="middle" fill="var(--text)">' + escXml(p.title) + '</text>';
    }

    if (p.dim === 1) {
      // 1D Horizontal Axis
      var minX = -1, maxX = 1;
      var xs = pts.map(function (pt) { return pt.x; });
      if (p.thresholds) p.thresholds.forEach(function (th) { xs.push(th.x); });
      if (p.regions) p.regions.forEach(function (rg) { if (Number.isFinite(rg.x1)) xs.push(rg.x1); if (Number.isFinite(rg.x2)) xs.push(rg.x2); });
      if (xs.length) {
        minX = Math.min.apply(null, xs);
        maxX = Math.max.apply(null, xs);
        if (minX === maxX) { minX -= 1; maxX += 1; }
        var span = maxX - minX;
        minX -= span * 0.25;
        maxX += span * 0.25;
      }
      if (Number.isFinite(p.xMin)) minX = p.xMin;
      if (Number.isFinite(p.xMax)) maxX = p.xMax;
      var mapX1 = function (x) { return ox + padL + ((x - minX) / (maxX - minX)) * iw; };
      var axisY = oy + padT + ih * 0.54;

      // Shaded Voronoi regions
      if (p.regions) {
        p.regions.forEach(function (rg, rIdx) {
          var rx1 = mapX1(Number.isFinite(rg.x1) ? rg.x1 : minX);
          var rx2 = mapX1(Number.isFinite(rg.x2) ? rg.x2 : maxX);
          var rc = resolveColor(rg.color || ['primary', 'accent', 'purple', 'warn'][rIdx % 4]);
          out += '<rect x="' + fnum(rx1) + '" y="' + fnum(axisY - 38) + '" width="' + fnum(Math.max(1, rx2 - rx1)) + '" height="76" fill="' + softFill(rc) + '"/>';
          if (rg.lbl) {
            out += '<text x="' + fnum((rx1 + rx2) / 2) + '" y="' + fnum(axisY - 43) + '" font-size="10.5" font-weight="600" text-anchor="middle" fill="' + rc + '">' + escXml(rg.lbl) + '</text>';
          }
        });
      }

      // Main axis line
      out += '<line x1="' + fnum(ox + padL - 6) + '" y1="' + fnum(axisY) + '" x2="' + fnum(ox + bw - padR + 8) + '" y2="' + fnum(axisY) + '" stroke="var(--text-soft)" stroke-width="1.3" marker-end="url(#' + uid + '-arr)"/>';
      out += '<text x="' + fnum(ox + bw - padR + 6) + '" y="' + fnum(axisY + 17) + '" font-size="11.5" font-weight="600" text-anchor="end" fill="var(--text-muted)">' + escXml(p.axisLabel || (p.axisLabels && p.axisLabels[0]) || 'φ₁') + '</text>';

      // Origin tick if inside
      if (minX < 0 && maxX > 0 && !(p.thresholds || []).some(function (th) { return Math.abs(th.x) < 1e-6; })) {
        var ox0 = mapX1(0);
        out += '<line x1="' + fnum(ox0) + '" y1="' + fnum(axisY - 5) + '" x2="' + fnum(ox0) + '" y2="' + fnum(axisY + 5) + '" stroke="var(--text-soft)" stroke-width="1"/>';
        out += '<text x="' + fnum(ox0) + '" y="' + fnum(axisY + 18) + '" font-size="10" text-anchor="middle" fill="var(--text-soft)">0</text>';
      }

      // Threshold vertical dashed lines
      if (p.thresholds) {
        p.thresholds.forEach(function (th) {
          var tx = mapX1(th.x);
          out += '<line x1="' + fnum(tx) + '" y1="' + fnum(axisY - 38) + '" x2="' + fnum(tx) + '" y2="' + fnum(axisY + 38) + '" stroke="var(--danger)" stroke-width="1.4" stroke-dasharray="4,3"/>';
          if (th.lbl) {
            out += '<text x="' + fnum(tx) + '" y="' + fnum(axisY + 50) + '" font-size="10.5" font-weight="600" text-anchor="middle" fill="var(--danger)">' + escXml(th.lbl) + '</text>';
          }
        });
      }

      // d_min arrow
      if (p.dminPair && pts[p.dminPair[0]] && pts[p.dminPair[1]]) {
        var a1 = mapX1(pts[p.dminPair[0]].x);
        var b1 = mapX1(pts[p.dminPair[1]].x);
        var dyBar = axisY - 24;
        out += '<line x1="' + fnum(a1) + '" y1="' + fnum(dyBar) + '" x2="' + fnum(b1) + '" y2="' + fnum(dyBar) + '" stroke="var(--accent)" stroke-width="1.5" marker-start="url(#' + uid + '-arr-a)" marker-end="url(#' + uid + '-arr-a)"/>';
        if (p.dminPair[2]) {
          out += '<text x="' + fnum((a1 + b1) / 2) + '" y="' + fnum(dyBar - 5) + '" font-size="10.5" font-weight="700" text-anchor="middle" fill="var(--accent)">' + escXml(p.dminPair[2]) + '</text>';
        }
      }

      // Points
      pts.forEach(function (pt) {
        var px = mapX1(pt.x);
        var col = resolveColor(pt.color, 'var(--primary)');
        out += '<circle cx="' + fnum(px) + '" cy="' + fnum(axisY) + '" r="5.5" fill="' + col + '" stroke="var(--surface)" stroke-width="1.5"/>';
        if (pt.lbl) {
          out += '<text x="' + fnum(px + (pt.dx || 0)) + '" y="' + fnum(axisY + (pt.dy != null ? pt.dy : 20)) + '" font-size="11" font-weight="700" text-anchor="' + (pt.anchor || 'middle') + '" fill="var(--text)">' + escXml(pt.lbl) + '</text>';
        }
        if (pt.sub) {
          out += '<text x="' + fnum(px + (pt.dx || 0)) + '" y="' + fnum(axisY + (pt.dy != null ? pt.dy + 13 : 33)) + '" font-size="10" text-anchor="' + (pt.anchor || 'middle') + '" fill="var(--text-muted)">' + escXml(pt.sub) + '</text>';
        }
      });

      if (p.note) {
        out += '<text x="' + fnum(ox + bw / 2) + '" y="' + fnum(oy + bh - 6) + '" font-size="10.5" text-anchor="middle" fill="var(--text-muted)">' + escXml(p.note) + '</text>';
      }
      return out;
    }

    // 2D Constellation Plane
    var maxAbs = 1;
    pts.forEach(function (pt) {
      maxAbs = Math.max(maxAbs, Math.abs(pt.x), Math.abs(pt.y));
    });
    if (p.circleR) maxAbs = Math.max(maxAbs, p.circleR);
    if (p.rxPoint) maxAbs = Math.max(maxAbs, Math.abs(p.rxPoint.x), Math.abs(p.rxPoint.y));
    if (Number.isFinite(p.range)) maxAbs = p.range;
    var bound = maxAbs * 1.48;
    var cx = ox + padL + iw / 2;
    var cy = oy + padT + ih / 2;
    var sc = Math.min(iw, ih) / (2 * bound);
    var mapX = function (x) { return cx + x * sc; };
    var mapY = function (y) { return cy - y * sc; };
    var halfW = iw / 2;
    var halfH = ih / 2;

    var clipId = uid + '-cp-' + Math.round(ox) + '-' + Math.round(oy);
    out += '<clipPath id="' + clipId + '"><rect x="' + fnum(cx - halfW) + '" y="' + fnum(cy - halfH) + '" width="' + fnum(iw) + '" height="' + fnum(ih) + '"/></clipPath>';
    out += '<g clip-path="url(#' + clipId + ')">';

    // Voronoi shading & boundaries
    if (p.voronoi === 'axes') {
      out += '<rect x="' + fnum(cx) + '" y="' + fnum(cy - halfH) + '" width="' + fnum(halfW) + '" height="' + fnum(halfH) + '" fill="rgba(59,130,246,0.10)"/>';
      out += '<rect x="' + fnum(cx - halfW) + '" y="' + fnum(cy - halfH) + '" width="' + fnum(halfW) + '" height="' + fnum(halfH) + '" fill="rgba(20,184,166,0.10)"/>';
      out += '<rect x="' + fnum(cx - halfW) + '" y="' + fnum(cy) + '" width="' + fnum(halfW) + '" height="' + fnum(halfH) + '" fill="rgba(139,92,246,0.10)"/>';
      out += '<rect x="' + fnum(cx) + '" y="' + fnum(cy) + '" width="' + fnum(halfW) + '" height="' + fnum(halfH) + '" fill="rgba(245,158,11,0.10)"/>';
      out += '<line x1="' + fnum(cx - halfW) + '" y1="' + fnum(cy) + '" x2="' + fnum(cx + halfW) + '" y2="' + fnum(cy) + '" stroke="var(--danger)" stroke-width="1.3" stroke-dasharray="5,4"/>';
      out += '<line x1="' + fnum(cx) + '" y1="' + fnum(cy - halfH) + '" x2="' + fnum(cx) + '" y2="' + fnum(cy + halfH) + '" stroke="var(--danger)" stroke-width="1.3" stroke-dasharray="5,4"/>';
    } else if (p.voronoi === 'diag') {
      var Rdiag = Math.max(halfW, halfH) * 1.6;
      out += '<polygon points="' + fnum(cx) + ',' + fnum(cy) + ' ' + fnum(cx + Rdiag) + ',' + fnum(cy - Rdiag) + ' ' + fnum(cx + Rdiag) + ',' + fnum(cy + Rdiag) + '" fill="rgba(59,130,246,0.10)"/>';
      out += '<polygon points="' + fnum(cx) + ',' + fnum(cy) + ' ' + fnum(cx - Rdiag) + ',' + fnum(cy - Rdiag) + ' ' + fnum(cx + Rdiag) + ',' + fnum(cy - Rdiag) + '" fill="rgba(20,184,166,0.10)"/>';
      out += '<polygon points="' + fnum(cx) + ',' + fnum(cy) + ' ' + fnum(cx - Rdiag) + ',' + fnum(cy - Rdiag) + ' ' + fnum(cx - Rdiag) + ',' + fnum(cy + Rdiag) + '" fill="rgba(139,92,246,0.10)"/>';
      out += '<polygon points="' + fnum(cx) + ',' + fnum(cy) + ' ' + fnum(cx - Rdiag) + ',' + fnum(cy + Rdiag) + ' ' + fnum(cx + Rdiag) + ',' + fnum(cy + Rdiag) + '" fill="rgba(245,158,11,0.10)"/>';
      out += '<line x1="' + fnum(cx - Rdiag) + '" y1="' + fnum(cy + Rdiag) + '" x2="' + fnum(cx + Rdiag) + '" y2="' + fnum(cy - Rdiag) + '" stroke="var(--danger)" stroke-width="1.4" stroke-dasharray="5,4"/>';
      out += '<line x1="' + fnum(cx - Rdiag) + '" y1="' + fnum(cy - Rdiag) + '" x2="' + fnum(cx + Rdiag) + '" y2="' + fnum(cy + Rdiag) + '" stroke="var(--danger)" stroke-width="1.4" stroke-dasharray="5,4"/>';
    } else if (p.voronoi === 'sectors' && p.sectorCount) {
      var Rsec = Math.max(halfW, halfH) * 1.5;
      var offDeg = p.sectorOffsetDeg || 0;
      for (var s = 0; s < p.sectorCount; s++) {
        var ang = ((offDeg + (s * 360) / p.sectorCount) * Math.PI) / 180;
        out += '<line x1="' + fnum(cx) + '" y1="' + fnum(cy) + '" x2="' + fnum(cx + Rsec * Math.cos(ang)) + '" y2="' + fnum(cy - Rsec * Math.sin(ang)) + '" stroke="var(--danger)" stroke-width="1.1" stroke-dasharray="4,3" opacity="0.75"/>';
      }
    }

    // Optional custom Voronoi / grid lines
    if (p.lines) {
      p.lines.forEach(function (ln) {
        out += '<line x1="' + fnum(mapX(ln.x1)) + '" y1="' + fnum(mapY(ln.y1)) + '" x2="' + fnum(mapX(ln.x2)) + '" y2="' + fnum(mapY(ln.y2)) + '" stroke="' + resolveColor(ln.color, 'var(--danger)') + '" stroke-width="' + (ln.width || 1.3) + '"' + (ln.dashed === false ? '' : ' stroke-dasharray="5,3"') + '/>';
      });
    }

    // Reference noise clouds around points
    if (p.noiseCloudR) {
      pts.forEach(function (pt) {
        out += '<circle cx="' + fnum(mapX(pt.x)) + '" cy="' + fnum(mapY(pt.y)) + '" r="' + fnum(p.noiseCloudR * sc) + '" fill="rgba(239,68,68,0.09)" stroke="var(--danger)" stroke-width="1" stroke-dasharray="3,2" opacity="0.8"/>';
      });
    }

    // Optional polygon / edges connecting points (e.g. broken Gray edges)
    if (p.edges) {
      p.edges.forEach(function (ed) {
        var pa = pts[ed.from], pb = pts[ed.to];
        if (!pa || !pb) return;
        var ec = resolveColor(ed.color, 'var(--text-soft)');
        out += '<line x1="' + fnum(mapX(pa.x)) + '" y1="' + fnum(mapY(pa.y)) + '" x2="' + fnum(mapX(pb.x)) + '" y2="' + fnum(mapY(pb.y)) + '" stroke="' + ec + '" stroke-width="' + (ed.width || 2) + '"' + (ed.dashed ? ' stroke-dasharray="4,3"' : '') + '/>';
        if (ed.lbl) {
          var mx = (mapX(pa.x) + mapX(pb.x)) / 2;
          var my = (mapY(pa.y) + mapY(pb.y)) / 2;
          out += '<text x="' + fnum(mx + (ed.dx || 0)) + '" y="' + fnum(my + (ed.dy || -4)) + '" font-size="9.8" font-weight="700" text-anchor="middle" fill="' + ec + '">' + escXml(ed.lbl) + '</text>';
        }
      });
    }

    // Reference circle
    if (p.circleR) {
      out += '<circle cx="' + fnum(cx) + '" cy="' + fnum(cy) + '" r="' + fnum(p.circleR * sc) + '" fill="none" stroke="var(--border-strong)" stroke-width="1.2" stroke-dasharray="4,3"/>';
    }

    // Optional radius rays from origin
    if (p.rays) {
      pts.forEach(function (pt) {
        out += '<line x1="' + fnum(cx) + '" y1="' + fnum(cy) + '" x2="' + fnum(mapX(pt.x)) + '" y2="' + fnum(mapY(pt.y)) + '" stroke="var(--text-soft)" stroke-width="1" stroke-dasharray="3,3" opacity="0.65"/>';
      });
    }

    out += '</g>';

    // Axes
    var axLabels = p.axisLabels || ['φ₁', 'φ₂'];
    out += '<line x1="' + fnum(cx - halfW) + '" y1="' + fnum(cy) + '" x2="' + fnum(cx + halfW + 6) + '" y2="' + fnum(cy) + '" stroke="var(--text-soft)" stroke-width="1.2" marker-end="url(#' + uid + '-arr)"/>';
    out += '<line x1="' + fnum(cx) + '" y1="' + fnum(cy + halfH) + '" x2="' + fnum(cx) + '" y2="' + fnum(cy - halfH - 6) + '" stroke="var(--text-soft)" stroke-width="1.2" marker-end="url(#' + uid + '-arr)"/>';
    out += '<text x="' + fnum(cx + halfW + 4) + '" y="' + fnum(cy - 6) + '" font-size="11" font-weight="600" text-anchor="end" fill="var(--text-muted)">' + escXml(axLabels[0]) + '</text>';
    out += '<text x="' + fnum(cx + 8) + '" y="' + fnum(cy - halfH + 6) + '" font-size="11" font-weight="600" fill="var(--text-muted)">' + escXml(axLabels[1]) + '</text>';

    // Region annotations inside 2D plane
    if (p.regionLabels) {
      p.regionLabels.forEach(function (rl) {
        out += '<text x="' + fnum(mapX(rl.x)) + '" y="' + fnum(mapY(rl.y)) + '" font-size="10.5" font-weight="700" text-anchor="middle" fill="' + resolveColor(rl.color, 'var(--text-muted)') + '" opacity="0.88">' + escXml(rl.lbl) + '</text>';
      });
    }

    // Optional right-angle marker near origin (for 2-FSK / orthogonal pairs)
    if (p.rightAngle) {
      var ra = 10;
      out += '<polyline points="' + fnum(cx + ra) + ',' + fnum(cy) + ' ' + fnum(cx + ra) + ',' + fnum(cy - ra) + ' ' + fnum(cx) + ',' + fnum(cy - ra) + '" fill="none" stroke="var(--accent)" stroke-width="1.2"/>';
    }

    // d_min pair indicator
    if (p.dminPair && pts[p.dminPair[0]] && pts[p.dminPair[1]]) {
      var pA = pts[p.dminPair[0]], pB = pts[p.dminPair[1]];
      var x1 = mapX(pA.x), y1 = mapY(pA.y), x2 = mapX(pB.x), y2 = mapY(pB.y);
      out += '<line x1="' + fnum(x1) + '" y1="' + fnum(y1) + '" x2="' + fnum(x2) + '" y2="' + fnum(y2) + '" stroke="var(--accent)" stroke-width="1.8" marker-start="url(#' + uid + '-arr-a)" marker-end="url(#' + uid + '-arr-a)"/>';
      if (p.dminPair[2]) {
        out += '<text x="' + fnum((x1 + x2) / 2 + (p.dminPair[3] || 0)) + '" y="' + fnum((y1 + y2) / 2 + (p.dminPair[4] != null ? p.dminPair[4] : -7)) + '" font-size="10.5" font-weight="700" text-anchor="middle" fill="var(--accent)">' + escXml(p.dminPair[2]) + '</text>';
      }
    }

    // Points + smart non-clipping radial labels
    pts.forEach(function (pt) {
      var sx = mapX(pt.x), sy = mapY(pt.y);
      var col = resolveColor(pt.color, 'var(--primary)');
      out += '<circle cx="' + fnum(sx) + '" cy="' + fnum(sy) + '" r="5" fill="' + col + '" stroke="var(--surface)" stroke-width="1.4"/>';
      if (pt.lbl) {
        var dx = pt.dx, dy = pt.dy, anchor = pt.anchor;
        if (dx == null && dy == null) {
          if (Math.abs(pt.x) < 1e-4 && Math.abs(pt.y) < 1e-4) { dx = 8; dy = -8; anchor = 'start'; }
          else if (Math.abs(pt.x) < 1e-4) { dx = 9; dy = pt.y > 0 ? -4 : 13; anchor = 'start'; }
          else if (Math.abs(pt.y) < 1e-4) { dx = pt.x > 0 ? 0 : 0; dy = -10; anchor = 'middle'; }
          else {
            dx = pt.x > 0 ? 8 : -8;
            dy = pt.y > 0 ? -6 : 14;
            anchor = pt.x > 0 ? 'start' : 'end';
          }
        }
        out += '<text x="' + fnum(sx + (dx || 0)) + '" y="' + fnum(sy + (dy || 0)) + '" font-size="10.5" font-weight="700" text-anchor="' + (anchor || 'start') + '" fill="var(--text)">' + escXml(pt.lbl) + '</text>';
        if (pt.sub) {
          out += '<text x="' + fnum(sx + (dx || 0)) + '" y="' + fnum(sy + (dy || 0) + 12) + '" font-size="9.5" text-anchor="' + (anchor || 'start') + '" fill="var(--text-muted)">' + escXml(pt.sub) + '</text>';
        }
      }
    });

    // Received noisy point r (for ML decision exercises)
    if (p.rxPoint) {
      var rx = mapX(p.rxPoint.x), ry = mapY(p.rxPoint.y);
      if (p.rxPoint.nearestIdx != null && pts[p.rxPoint.nearestIdx]) {
        var np = pts[p.rxPoint.nearestIdx];
        out += '<line x1="' + fnum(rx) + '" y1="' + fnum(ry) + '" x2="' + fnum(mapX(np.x)) + '" y2="' + fnum(mapY(np.y)) + '" stroke="var(--danger)" stroke-width="1.6" stroke-dasharray="4,3"/>';
      }
      out += '<circle cx="' + fnum(rx) + '" cy="' + fnum(ry) + '" r="5" fill="var(--danger)" stroke="var(--surface)" stroke-width="1.4"/>';
      out += '<text x="' + fnum(rx + (p.rxPoint.dx != null ? p.rxPoint.dx : 8)) + '" y="' + fnum(ry + (p.rxPoint.dy != null ? p.rxPoint.dy : 4)) + '" font-size="10.5" font-weight="700" text-anchor="' + (p.rxPoint.anchor || 'start') + '" fill="var(--danger)">' + escXml(p.rxPoint.lbl || 'r') + '</text>';
    }

    if (p.note) {
      out += '<text x="' + fnum(ox + bw / 2) + '" y="' + fnum(oy + bh - 6) + '" font-size="10" text-anchor="middle" fill="var(--text-muted)">' + escXml(p.note) + '</text>';
    }
    return out;
  }

  /* ---- Helper: render a single function plot panel ---- */
  function drawFunctionPanel(p, ox, oy, bw, bh, uid) {
    var out = '';
    var padT = p.title ? 28 : 16;
    var padB = p.legend ? 44 : 28;
    var padL = p.padL || 48;
    var padR = p.padR || 20;
    var iw = bw - padL - padR;
    var ih = bh - padT - padB;
    var xMin = p.xMin != null ? p.xMin : -3;
    var xMax = p.xMax != null ? p.xMax : 3;
    var yMin = p.yMin != null ? p.yMin : -0.5;
    var yMax = p.yMax != null ? p.yMax : 1.5;

    var mapX = function (x) { return ox + padL + ((x - xMin) / (xMax - xMin)) * iw; };
    var mapY = function (y) { return oy + padT + ((yMax - y) / (yMax - yMin)) * ih; };

    if (p._framed) {
      out += '<rect x="' + fnum(ox + 2) + '" y="' + fnum(oy + 2) + '" width="' + fnum(bw - 4) + '" height="' + fnum(bh - 4) + '" rx="8" fill="none" stroke="var(--border-strong)" stroke-width="1"/>';
    }
    if (p.title) {
      out += '<text x="' + fnum(ox + bw / 2) + '" y="' + fnum(oy + 17) + '" font-size="12" font-weight="700" text-anchor="middle" fill="var(--text)">' + escXml(p.title) + '</text>';
    }

    // Light grid lines at ticks
    if (p.yTicks) {
      p.yTicks.forEach(function (tk) {
        var gy = mapY(tk.v);
        if (gy >= oy + padT - 1 && gy <= oy + padT + ih + 1) {
          out += '<line x1="' + fnum(ox + padL) + '" y1="' + fnum(gy) + '" x2="' + fnum(ox + padL + iw) + '" y2="' + fnum(gy) + '" stroke="var(--border)" stroke-width="0.9"/>';
        }
      });
    }
    if (p.xTicks) {
      p.xTicks.forEach(function (tk) {
        var gx = mapX(tk.v);
        if (gx >= ox + padL - 1 && gx <= ox + padL + iw + 1) {
          out += '<line x1="' + fnum(gx) + '" y1="' + fnum(oy + padT) + '" x2="' + fnum(gx) + '" y2="' + fnum(oy + padT + ih) + '" stroke="var(--border)" stroke-width="0.9"/>';
        }
      });
    }

    // Shaded bands (e.g. Nyquist spectral gap)
    if (p.shadedBands) {
      p.shadedBands.forEach(function (sb) {
        var bx1 = mapX(sb.x1), bx2 = mapX(sb.x2);
        var bc = resolveColor(sb.color, 'var(--danger)');
        out += '<rect x="' + fnum(bx1) + '" y="' + fnum(oy + padT) + '" width="' + fnum(Math.max(1, bx2 - bx1)) + '" height="' + fnum(ih) + '" fill="' + softFill(bc) + '" stroke="' + bc + '" stroke-width="0.8" stroke-dasharray="3,2"/>';
        if (sb.lbl) {
          out += '<text x="' + fnum((bx1 + bx2) / 2) + '" y="' + fnum(oy + padT + 14) + '" font-size="9.5" font-weight="700" text-anchor="middle" fill="' + bc + '">' + escXml(sb.lbl) + '</text>';
        }
      });
    }

    // Axes positions
    var zeroY = (yMin <= 0 && yMax >= 0) ? mapY(0) : mapY(yMin);
    var zeroX = (xMin <= 0 && xMax >= 0) ? mapX(0) : mapX(xMin);
    out += '<line x1="' + fnum(ox + padL) + '" y1="' + fnum(zeroY) + '" x2="' + fnum(ox + padL + iw + 6) + '" y2="' + fnum(zeroY) + '" stroke="var(--text-soft)" stroke-width="1.2" marker-end="url(#' + uid + '-arr)"/>';
    out += '<line x1="' + fnum(zeroX) + '" y1="' + fnum(oy + padT + ih) + '" x2="' + fnum(zeroX) + '" y2="' + fnum(oy + padT - 4) + '" stroke="var(--text-soft)" stroke-width="1.2" marker-end="url(#' + uid + '-arr)"/>';

    // Axis labels
    if (p.xLabel) {
      out += '<text x="' + fnum(ox + padL + iw + 4) + '" y="' + fnum(zeroY + 14) + '" font-size="10.5" font-weight="600" text-anchor="end" fill="var(--text-muted)">' + escXml(p.xLabel) + '</text>';
    }
    if (p.yLabel) {
      out += '<text x="' + fnum(zeroX + 6) + '" y="' + fnum(oy + padT + 6) + '" font-size="10.5" font-weight="600" fill="var(--text-muted)">' + escXml(p.yLabel) + '</text>';
    }

    // Ticks labels
    if (p.xTicks) {
      p.xTicks.forEach(function (tk) {
        var gx = mapX(tk.v);
        out += '<line x1="' + fnum(gx) + '" y1="' + fnum(zeroY - 3) + '" x2="' + fnum(gx) + '" y2="' + fnum(zeroY + 3) + '" stroke="var(--text-soft)" stroke-width="1"/>';
        out += '<text x="' + fnum(gx) + '" y="' + fnum(Math.min(oy + bh - (p.legend ? 22 : 6), zeroY + 14)) + '" font-size="9.8" text-anchor="middle" fill="var(--text-muted)">' + escXml(tk.lbl) + '</text>';
      });
    }
    if (p.yTicks) {
      p.yTicks.forEach(function (tk) {
        var gy = mapY(tk.v);
        out += '<text x="' + fnum(ox + padL - 6) + '" y="' + fnum(gy + 3.5) + '" font-size="9.5" text-anchor="end" fill="var(--text-muted)">' + escXml(tk.lbl) + '</text>';
      });
    }

    // Reference hLines / vLines
    if (p.hLines) {
      p.hLines.forEach(function (hl) {
        var ly = mapY(hl.y);
        var lc = resolveColor(hl.color, 'var(--danger)');
        out += '<line x1="' + fnum(ox + padL) + '" y1="' + fnum(ly) + '" x2="' + fnum(ox + padL + iw) + '" y2="' + fnum(ly) + '" stroke="' + lc + '" stroke-width="1.4"' + (hl.dashed === false ? '' : ' stroke-dasharray="5,3"') + '/>';
        if (hl.lbl) {
          out += '<text x="' + fnum(ox + padL + iw - 2) + '" y="' + fnum(ly - 4) + '" font-size="9.8" font-weight="700" text-anchor="end" fill="' + lc + '">' + escXml(hl.lbl) + '</text>';
        }
      });
    }
    if (p.vLines) {
      p.vLines.forEach(function (vl) {
        var lx = mapX(vl.x);
        var lc = resolveColor(vl.color, 'var(--danger)');
        out += '<line x1="' + fnum(lx) + '" y1="' + fnum(oy + padT) + '" x2="' + fnum(lx) + '" y2="' + fnum(oy + padT + ih) + '" stroke="' + lc + '" stroke-width="1.3"' + (vl.dashed === false ? '' : ' stroke-dasharray="4,3"') + '/>';
        if (vl.lbl) {
          out += '<text x="' + fnum(lx + (vl.dx || 3)) + '" y="' + fnum(oy + padT + (vl.dy || 11)) + '" font-size="9.5" font-weight="700" text-anchor="' + (vl.anchor || 'start') + '" fill="' + lc + '">' + escXml(vl.lbl) + '</text>';
        }
      });
    }

    // Clip curves to plotting area
    var clipId = uid + '-fp-' + Math.round(ox) + '-' + Math.round(oy);
    out += '<clipPath id="' + clipId + '"><rect x="' + fnum(ox + padL - 2) + '" y="' + fnum(oy + padT - 2) + '" width="' + fnum(iw + 4) + '" height="' + fnum(ih + 4) + '"/></clipPath>';
    out += '<g clip-path="url(#' + clipId + ')">';

    // Curves
    (p.curves || []).forEach(function (cv) {
      var col = resolveColor(cv.color, 'var(--primary)');
      var dash = cv.dashed ? ' stroke-dasharray="5,3"' : '';
      var sw = cv.width || 2.1;

      if (cv.kind === 'eye_rc') {
        var alpha = cv.alpha != null ? cv.alpha : 0.5;
        for (var pat = 0; pat < 24; pat++) {
          var syms = [];
          for (var bb = 0; bb < 7; bb++) {
            syms.push(((pat >> (bb % 5)) ^ (bb * 3 + pat)) & 1 ? 1 : -1);
          }
          var ePts = [];
          for (var ss = 0; ss <= 90; ss++) {
            var tau = xMin + ((xMax - xMin) * ss) / 90;
            var sum = 0;
            for (var kk = -3; kk <= 3; kk++) {
              sum += syms[kk + 3] * rcTimeVal(tau - kk, alpha);
            }
            ePts.push(fnum(mapX(tau)) + ',' + fnum(mapY(sum)));
          }
          out += '<polyline points="' + ePts.join(' ') + '" fill="none" stroke="' + col + '" stroke-width="1.25" opacity="0.48"/>';
        }
        return;
      }

      var samples = [];
      var N = cv.samples || 140;
      if (cv.kind === 'polyline') {
        samples = cv.pts || [];
      } else if (cv.kind === 'exp_decay') {
        var x0 = cv.x0 != null ? cv.x0 : 0;
        var xE = cv.xEnd != null ? cv.xEnd : xMax;
        for (var i = 0; i <= N; i++) {
          var tx = x0 + ((xE - x0) * i) / N;
          var vy = (cv.A != null ? cv.A : 1) * Math.exp(-(cv.a != null ? cv.a : 1) * (tx - x0));
          samples.push([tx, cv.square ? vy * vy : vy]);
        }
      } else if (cv.kind === 'cos') {
        var cx0 = cv.x0 != null ? cv.x0 : xMin;
        var cxE = cv.xEnd != null ? cv.xEnd : xMax;
        var phRad = ((cv.phaseDeg || 0) * Math.PI) / 180;
        for (var i2 = 0; i2 <= N; i2++) {
          var t2 = cx0 + ((cxE - cx0) * i2) / N;
          samples.push([t2, (cv.A != null ? cv.A : 1) * Math.cos(2 * Math.PI * (cv.freq || 1) * t2 + phRad)]);
        }
      } else if (cv.kind === 'shannon') {
        var sx0 = cv.xStart != null ? cv.xStart : Math.max(0.05, xMin);
        var sxE = cv.xEnd != null ? cv.xEnd : xMax;
        var snrS = cv.snrScale != null ? cv.snrScale : 1;
        for (var i3 = 0; i3 <= N; i3++) {
          var b3 = sx0 + ((sxE - sx0) * i3) / N;
          var c3 = b3 > 0 ? b3 * (Math.log(1 + snrS / b3) / Math.LN2) : 0;
          samples.push([b3, c3]);
        }
      } else if (cv.kind === 'sinc' || cv.kind === 'sinc2') {
        var scT = cv.scaleT || 1;
        var fSh = cv.fShift || 0;
        var ampS = cv.amp != null ? cv.amp : 1;
        for (var i4 = 0; i4 <= N; i4++) {
          var u4 = xMin + ((xMax - xMin) * i4) / N;
          var arg = Math.PI * (u4 - fSh) * scT;
          var sv = Math.abs(arg) < 1e-6 ? 1 : Math.sin(arg) / arg;
          samples.push([u4, ampS * (cv.kind === 'sinc2' ? sv * sv : sv)]);
        }
      } else if (cv.kind === 'rc_time') {
        var aT = cv.alpha != null ? cv.alpha : 0.5;
        var ampT = cv.amp != null ? cv.amp : 1;
        for (var i5 = 0; i5 <= N; i5++) {
          var u5 = xMin + ((xMax - xMin) * i5) / N;
          samples.push([u5, ampT * rcTimeVal(u5, aT)]);
        }
      } else if (cv.kind === 'rc_freq') {
        var aF = cv.alpha != null ? cv.alpha : 0.5;
        var shF = cv.fShift || 0;
        var ampF = cv.amp != null ? cv.amp : 1;
        for (var i6 = 0; i6 <= N; i6++) {
          var u6 = xMin + ((xMax - xMin) * i6) / N;
          var v6 = rcFreqVal(u6 - shF, aF);
          if (cv.sqrt) v6 = Math.sqrt(Math.max(0, v6));
          samples.push([u6, ampF * v6]);
        }
      } else if (cv.kind === 'rect_freq') {
        var hw = cv.halfW != null ? cv.halfW : 0.5;
        var shR = cv.fShift || 0;
        var hR = cv.height != null ? cv.height : 1;
        samples = [
          [shR - hw, 0],
          [shR - hw, hR],
          [shR + hw, hR],
          [shR + hw, 0]
        ];
      } else if (cv.kind === 'gauss') {
        var mu = cv.mu || 0;
        var sig = cv.sigma || 1;
        var ampG = cv.amp != null ? cv.amp : 1;
        for (var i7 = 0; i7 <= N; i7++) {
          var u7 = xMin + ((xMax - xMin) * i7) / N;
          var z = (u7 - mu) / sig;
          samples.push([u7, ampG * Math.exp(-0.5 * z * z)]);
        }
        if (cv.shadeFrom != null || cv.shadeTo != null) {
          var sf = cv.shadeFrom != null ? cv.shadeFrom : xMin;
          var st = cv.shadeTo != null ? cv.shadeTo : xMax;
          var poly = [fnum(mapX(sf)) + ',' + fnum(zeroY)];
          for (var i8 = 0; i8 <= 60; i8++) {
            var u8 = sf + ((st - sf) * i8) / 60;
            var z8 = (u8 - mu) / sig;
            poly.push(fnum(mapX(u8)) + ',' + fnum(mapY(ampG * Math.exp(-0.5 * z8 * z8))));
          }
          poly.push(fnum(mapX(st)) + ',' + fnum(zeroY));
          out += '<polygon points="' + poly.join(' ') + '" fill="' + softFill(cv.shadeColor || 'danger') + '"/>';
        }
      } else if (cv.kind === 'ber_log') {
        var mod = cv.mod || 'bpsk';
        for (var i9 = 0; i9 <= 120; i9++) {
          var db = xMin + ((xMax - xMin) * i9) / 120;
          var g = Math.pow(10, db / 10);
          var ber = 0.5 * svgErfc(Math.sqrt(g));
          if (mod === '2fsk') ber = 0.5 * svgErfc(Math.sqrt(g / 2));
          else if (mod === '4pam') ber = (3 / 8) * svgErfc(Math.sqrt((2 / 5) * g));
          else if (mod === '8psk') ber = (1 / 3) * svgErfc(Math.sqrt(3 * g * Math.pow(Math.sin(Math.PI / 8), 2)));
          else if (mod === '16psk') ber = (1 / 4) * svgErfc(Math.sqrt(4 * g * Math.pow(Math.sin(Math.PI / 16), 2)));
          var ly9 = Math.max(yMin - 0.5, Math.min(yMax, Math.log10(Math.max(ber, 1e-9))));
          samples.push([db, ly9]);
        }
      }

      if (samples.length) {
        var strPts = samples.map(function (pt) { return fnum(mapX(pt[0])) + ',' + fnum(mapY(pt[1])); }).join(' ');
        if (cv.fill) {
          var fPts = fnum(mapX(samples[0][0])) + ',' + fnum(zeroY) + ' ' + strPts + ' ' + fnum(mapX(samples[samples.length - 1][0])) + ',' + fnum(zeroY);
          out += '<polygon points="' + fPts + '" fill="' + softFill(col) + '"/>';
        }
        out += '<polyline points="' + strPts + '" fill="none" stroke="' + col + '" stroke-width="' + sw + '"' + dash + '/>';
      }
    });

    // Impulses (Dirac deltas or discrete sample stems)
    if (p.impulses) {
      p.impulses.forEach(function (imp) {
        var ix = mapX(imp.x), iy = mapY(imp.h);
        var ic = resolveColor(imp.color, 'var(--danger)');
        out += '<line x1="' + fnum(ix) + '" y1="' + fnum(zeroY) + '" x2="' + fnum(ix) + '" y2="' + fnum(iy) + '" stroke="' + ic + '" stroke-width="2"/>';
        out += '<circle cx="' + fnum(ix) + '" cy="' + fnum(iy) + '" r="3.5" fill="' + ic + '"/>';
        if (imp.lbl) {
          out += '<text x="' + fnum(ix) + '" y="' + fnum(iy - 6) + '" font-size="9.5" font-weight="700" text-anchor="middle" fill="' + ic + '">' + escXml(imp.lbl) + '</text>';
        }
      });
    }

    out += '</g>';

    // Dots (sample points, peaks, intersections, zero crossings)
    if (p.dots) {
      p.dots.forEach(function (dt) {
        var dx = mapX(dt.x), dy = mapY(dt.y);
        var dc = resolveColor(dt.color || (dt.status === 'isi' ? 'danger' : (dt.status === 'ok' ? 'success' : (dt.status === 'peak' ? 'accent' : 'primary'))));
        out += '<circle cx="' + fnum(dx) + '" cy="' + fnum(dy) + '" r="' + (dt.r || 4.2) + '" fill="' + (dt.hollow ? 'var(--surface)' : dc) + '" stroke="' + dc + '" stroke-width="1.8"/>';
        if (dt.lbl) {
          out += '<text x="' + fnum(dx + (dt.dx || 0)) + '" y="' + fnum(dy + (dt.dy != null ? dt.dy : -8)) + '" font-size="9.8" font-weight="700" text-anchor="' + (dt.anchor || 'middle') + '" fill="' + dc + '">' + escXml(dt.lbl) + '</text>';
        }
      });
    }

    // Free text annotations
    if (p.annotations) {
      p.annotations.forEach(function (an) {
        out += '<text x="' + fnum(mapX(an.x)) + '" y="' + fnum(mapY(an.y)) + '" font-size="' + (an.size || 10) + '" font-weight="700" text-anchor="' + (an.anchor || 'middle') + '" fill="' + resolveColor(an.color, 'var(--text)') + '">' + escXml(an.text) + '</text>';
      });
    }

    // Legend strip along bottom
    if (p.legend && p.legend.length) {
      var lxCursor = ox + padL;
      var lyLeg = oy + bh - 8;
      var stepW = Math.max(95, iw / p.legend.length);
      p.legend.forEach(function (lg, idx) {
        var lc = resolveColor(lg.color, 'var(--primary)');
        var xStart = lxCursor + idx * stepW;
        out += '<line x1="' + fnum(xStart) + '" y1="' + fnum(lyLeg - 3.5) + '" x2="' + fnum(xStart + 16) + '" y2="' + fnum(lyLeg - 3.5) + '" stroke="' + lc + '" stroke-width="2.2"' + (lg.dashed ? ' stroke-dasharray="4,2"' : '') + '/>';
        out += '<text x="' + fnum(xStart + 20) + '" y="' + fnum(lyLeg) + '" font-size="9.8" fill="var(--text-muted)">' + escXml(lg.lbl) + '</text>';
      });
    }

    return out;
  }

  /* ---- Helper: render a single waveform track ---- */
  function drawWaveformTrack(tr, ox, oy, bw, bh, uid) {
    var out = '';
    var padL = 48, padR = 24, padT = tr.title ? 34 : 24, padB = 22;
    var iw = bw - padL - padR;
    var ih = bh - padT - padB;
    var yMin = tr.yMin != null ? tr.yMin : -1.2;
    var yMax = tr.yMax != null ? tr.yMax : 1.2;
    var segs = tr.segments || [];
    var n = Math.max(1, segs.length);
    var sw = iw / n;
    var mapY = function (y) { return oy + padT + ((yMax - y) / (yMax - yMin)) * ih; };
    var zeroY = (yMin <= 0 && yMax >= 0) ? mapY(0) : mapY(yMin);

    if (tr.title) {
      out += '<text x="' + fnum(ox + padL) + '" y="' + fnum(oy + 14) + '" font-size="11.5" font-weight="700" fill="var(--text)">' + escXml(tr.title) + '</text>';
    }

    // Vertical grid & bit/symbol labels
    for (var k = 0; k <= n; k++) {
      var gx = ox + padL + k * sw;
      out += '<line x1="' + fnum(gx) + '" y1="' + fnum(oy + padT) + '" x2="' + fnum(gx) + '" y2="' + fnum(oy + padT + ih) + '" stroke="var(--border)" stroke-width="1" stroke-dasharray="3,2"/>';
      if (tr.xTicks && tr.xTicks[k] != null) {
        out += '<text x="' + fnum(gx) + '" y="' + fnum(oy + padT + ih + 14) + '" font-size="9.5" text-anchor="middle" fill="var(--text-muted)">' + escXml(tr.xTicks[k]) + '</text>';
      }
      if (k < n && segs[k].bitLabel) {
        out += '<text x="' + fnum(gx + sw / 2) + '" y="' + fnum(oy + padT - 6) + '" font-size="10.2" font-weight="700" text-anchor="middle" fill="var(--primary)">' + escXml(segs[k].bitLabel) + '</text>';
      }
    }

    // Baseline zero & Y-axis
    out += '<line x1="' + fnum(ox + padL) + '" y1="' + fnum(zeroY) + '" x2="' + fnum(ox + padL + iw + 8) + '" y2="' + fnum(zeroY) + '" stroke="var(--text-soft)" stroke-width="1.2" marker-end="url(#' + uid + '-arr)"/>';
    out += '<line x1="' + fnum(ox + padL) + '" y1="' + fnum(oy + padT + ih) + '" x2="' + fnum(ox + padL) + '" y2="' + fnum(oy + padT - 4) + '" stroke="var(--text-soft)" stroke-width="1.2" marker-end="url(#' + uid + '-arr)"/>';

    // Y ticks
    if (tr.yTicks) {
      tr.yTicks.forEach(function (tk) {
        var ty = mapY(tk.v);
        out += '<line x1="' + fnum(ox + padL - 3) + '" y1="' + fnum(ty) + '" x2="' + fnum(ox + padL + 2) + '" y2="' + fnum(ty) + '" stroke="var(--text-soft)" stroke-width="1"/>';
        out += '<text x="' + fnum(ox + padL - 7) + '" y="' + fnum(ty + 3.5) + '" font-size="9.8" text-anchor="end" fill="var(--text-muted)">' + escXml(tk.lbl) + '</text>';
      });
    }

    // Optional horizontal threshold line
    if (tr.hLines) {
      tr.hLines.forEach(function (hl) {
        var hy = mapY(hl.y);
        var hc = resolveColor(hl.color, 'var(--danger)');
        out += '<line x1="' + fnum(ox + padL) + '" y1="' + fnum(hy) + '" x2="' + fnum(ox + padL + iw) + '" y2="' + fnum(hy) + '" stroke="' + hc + '" stroke-width="1.3" stroke-dasharray="5,3"/>';
        if (hl.lbl) {
          out += '<text x="' + fnum(ox + padL + iw - 2) + '" y="' + fnum(hy - 4) + '" font-size="9.5" font-weight="700" text-anchor="end" fill="' + hc + '">' + escXml(hl.lbl) + '</text>';
        }
      });
    }

    // Signal path
    var col = resolveColor(tr.color, 'var(--primary)');
    var pts = [];
    segs.forEach(function (sg, idx) {
      var xBase = ox + padL + idx * sw;
      if (sg.kind === 'carrier') {
        var cyc = sg.cycles || 1;
        var amp = sg.amp != null ? sg.amp : 1;
        var ph = ((sg.phaseDeg || 0) * Math.PI) / 180;
        var steps = Math.max(24, Math.round(cyc * 36));
        for (var i = 0; i <= steps; i++) {
          var u = i / steps;
          var ang = 2 * Math.PI * cyc * u + ph;
          var val = sg.fn === 'sin' ? Math.sin(ang) : Math.cos(ang);
          pts.push(fnum(xBase + u * sw) + ',' + fnum(mapY(amp * val)));
        }
      } else {
        // step / pulse segments
        var parts = sg.parts || [[0, 1, sg.amp != null ? sg.amp : 0]];
        parts.forEach(function (pt) {
          var px1 = xBase + pt[0] * sw;
          var px2 = xBase + pt[1] * sw;
          var py = mapY(pt[2]);
          pts.push(fnum(px1) + ',' + fnum(py));
          pts.push(fnum(px2) + ',' + fnum(py));
        });
      }
    });
    if (pts.length) {
      out += '<polyline points="' + pts.join(' ') + '" fill="none" stroke="' + col + '" stroke-width="2.2" stroke-linejoin="round"/>';
    }
    return out;
  }

  /* ---- Helper: render matched_filter panel ---- */
  function drawMfPanel(p, ox, oy, bw, bh, uid) {
    var curves = (p.curves || []).map(function (cv) {
      return { kind: 'polyline', pts: cv.pts, color: cv.color || 'primary', dashed: cv.dashed, fill: cv.fill, width: cv.width || 2.2 };
    });
    return drawFunctionPanel({
      _framed: p._framed,
      title: p.title,
      xMin: p.xMin,
      xMax: p.xMax,
      yMin: p.yMin,
      yMax: p.yMax,
      xTicks: p.xTicks,
      yTicks: p.yTicks,
      xLabel: p.xLabel,
      yLabel: p.yLabel,
      curves: curves,
      dots: p.dots,
      hLines: p.hLines,
      vLines: p.vLines,
      annotations: p.annotations,
      padL: p.padL || 46,
      padR: p.padR || 20
    }, ox, oy, bw, bh, uid);
  }

  function renderDiagram(spec) {
    if (!spec) return '';
    var uid = nextUid('dg');

    // Legacy 1: mf_triangle
    if (spec.type === 'mf_triangle') {
      return wrapDiagram(
        '<svg viewBox="0 0 640 160" width="600" height="150" style="max-width:100%">' +
        '<text x="15" y="18" font-size="12" font-weight="bold" fill="var(--text)">Tín hiệu s(t):</text>' +
        '<line x1="20" y1="110" x2="130" y2="110" stroke="var(--text-soft)" stroke-width="1"/>' +
        '<line x1="35" y1="30" x2="35" y2="120" stroke="var(--text-soft)" stroke-width="1"/>' +
        '<polygon points="35,110 105,40 105,110" fill="rgba(59,130,246,0.18)" stroke="var(--primary)" stroke-width="2.2"/>' +
        '<text x="30" y="126" font-size="11" fill="var(--text)">0</text><text x="101" y="126" font-size="11" fill="var(--text)">T</text><text x="20" y="45" font-size="11" fill="var(--text)">1</text>' +
        '<text x="160" y="18" font-size="11" fill="var(--text)">A: Tam giác [0,2T]</text>' +
        '<line x1="155" y1="110" x2="265" y2="110" stroke="var(--text-soft)" stroke-width="1"/>' +
        '<polyline points="165,110 210,45 255,110" fill="none" stroke="var(--text-soft)" stroke-width="2"/>' +
        '<text x="285" y="18" font-size="11" fill="var(--text)">B: Tăng [0,T]</text>' +
        '<line x1="280" y1="110" x2="380" y2="110" stroke="var(--text-soft)" stroke-width="1"/>' +
        '<polyline points="295,110 355,45 355,110" fill="none" stroke="var(--text-soft)" stroke-width="2"/>' +
        '<text x="405" y="18" font-size="11" font-weight="bold" fill="var(--success)">C: Giảm [0,T]</text>' +
        '<line x1="400" y1="110" x2="500" y2="110" stroke="var(--text-soft)" stroke-width="1"/>' +
        '<polyline points="415,45 415,110 475,110" fill="none" stroke="var(--text-soft)" stroke-width="1"/>' +
        '<polyline points="415,45 475,110" fill="none" stroke="var(--success)" stroke-width="2.5"/>' +
        '<text x="470" y="126" font-size="11" fill="var(--text)">T</text>' +
        '<text x="520" y="18" font-size="11" fill="var(--text)">D: Tăng [-T,0]</text>' +
        '<line x1="515" y1="110" x2="625" y2="110" stroke="var(--text-soft)" stroke-width="1"/>' +
        '<polyline points="530,110 585,45 585,110" fill="none" stroke="var(--text-soft)" stroke-width="2"/>' +
        '<text x="524" y="126" font-size="11" fill="var(--text)">-T</text><text x="582" y="126" font-size="11" fill="var(--text)">0</text>' +
        '</svg>', spec);
    }

    // Legacy 2: digital_4panels
    if (spec.type === 'digital_4panels') {
      return wrapDiagram(
        '<svg viewBox="0 0 640 130" width="620" height="126" style="max-width:100%">' +
        '<rect x="5" y="8" width="145" height="110" rx="6" fill="none" stroke="var(--border-strong)"/>' +
        '<text x="14" y="24" font-size="11" font-weight="bold" fill="var(--text)">(1) Tương tự</text>' +
        '<path d="M 15 80 Q 45 30, 75 75 T 135 65" fill="none" stroke="var(--primary)" stroke-width="2.2"/>' +
        '<rect x="165" y="8" width="145" height="110" rx="6" fill="none" stroke="var(--border-strong)"/>' +
        '<text x="174" y="24" font-size="11" font-weight="bold" fill="var(--text)">(2) Bậc thang (t liên tục)</text>' +
        '<polyline points="175,85 200,85 200,55 235,55 235,75 270,75 270,60 298,60" fill="none" stroke="var(--accent)" stroke-width="2.2"/>' +
        '<rect x="325" y="8" width="145" height="110" rx="6" fill="none" stroke="var(--border-strong)"/>' +
        '<text x="334" y="24" font-size="11" font-weight="bold" fill="var(--text)">(3) Lấy mẫu (A liên tục)</text>' +
        '<line x1="335" y1="98" x2="458" y2="98" stroke="var(--text-soft)" stroke-width="1"/>' +
        '<line x1="350" y1="98" x2="350" y2="62" stroke="var(--warn)" stroke-width="3"/><line x1="375" y1="98" x2="375" y2="43" stroke="var(--warn)" stroke-width="3"/>' +
        '<line x1="400" y1="98" x2="400" y2="71" stroke="var(--warn)" stroke-width="3"/><line x1="425" y1="98" x2="425" y2="54" stroke="var(--warn)" stroke-width="3"/>' +
        '<rect x="485" y="8" width="150" height="110" rx="6" fill="none" stroke="var(--success)" stroke-width="1.6"/>' +
        '<text x="494" y="24" font-size="11" font-weight="bold" fill="var(--success)">(4) Tín hiệu SỐ</text>' +
        '<line x1="495" y1="98" x2="622" y2="98" stroke="var(--text-soft)" stroke-width="1"/>' +
        '<line x1="495" y1="78" x2="622" y2="78" stroke="var(--text-soft)" stroke-dasharray="2,2" opacity="0.4"/>' +
        '<line x1="495" y1="58" x2="622" y2="58" stroke="var(--text-soft)" stroke-dasharray="2,2" opacity="0.4"/>' +
        '<line x1="495" y1="38" x2="622" y2="38" stroke="var(--text-soft)" stroke-dasharray="2,2" opacity="0.4"/>' +
        '<line x1="510" y1="98" x2="510" y2="58" stroke="var(--success)" stroke-width="4"/><line x1="538" y1="98" x2="538" y2="38" stroke="var(--success)" stroke-width="4"/>' +
        '<line x1="566" y1="98" x2="566" y2="78" stroke="var(--success)" stroke-width="4"/><line x1="594" y1="98" x2="594" y2="58" stroke="var(--success)" stroke-width="4"/>' +
        '</svg>', spec);
    }

    // Legacy 3 & 4: time_tri_de1 / time_tri_de2
    if (spec.type === 'time_tri_de1' || spec.type === 'time_tri_de2') {
      var isDe1 = spec.type === 'time_tri_de1';
      return wrapDiagram(
        '<svg viewBox="0 0 420 130" width="400" height="125" style="max-width:100%">' +
        '<text x="15" y="18" font-size="11" font-weight="bold" fill="var(--text)">(a) x(t)</text>' +
        '<line x1="20" y1="100" x2="180" y2="100" stroke="var(--text-soft)"/>' +
        '<line x1="40" y1="25" x2="40" y2="110" stroke="var(--text-soft)"/>' +
        '<polygon points="40,40 40,100 140,100" fill="rgba(59,130,246,0.18)" stroke="var(--primary)" stroke-width="2"/>' +
        '<text x="35" y="114" font-size="10" fill="var(--text)">0</text><text x="137" y="114" font-size="10" fill="var(--text)">3</text><text x="26" y="45" font-size="10" fill="var(--text)">1</text>' +
        '<text x="220" y="18" font-size="11" font-weight="bold" fill="var(--text)">(b) y(t)</text>' +
        '<line x1="220" y1="100" x2="395" y2="100" stroke="var(--text-soft)"/>' +
        '<line x1="315" y1="25" x2="315" y2="110" stroke="var(--text-soft)"/>' +
        (isDe1
          ? '<polygon points="255,100 345,40 345,100" fill="rgba(20,184,166,0.18)" stroke="var(--accent)" stroke-width="2"/>' +
            '<text x="245" y="114" font-size="10" fill="var(--text)">-2/3</text><text x="340" y="114" font-size="10" fill="var(--text)">1/3</text><text x="303" y="45" font-size="10" fill="var(--text)">1</text>'
          : '<polygon points="265,40 265,100 340,100" fill="rgba(20,184,166,0.18)" stroke="var(--accent)" stroke-width="2"/>' +
            '<text x="259" y="114" font-size="10" fill="var(--text)">-1</text><text x="333" y="114" font-size="10" fill="var(--text)">1/2</text><text x="303" y="45" font-size="10" fill="var(--text)">1</text>') +
        '</svg>', spec);
    }

    // 1. Constellation (1D, 2D, or multi-panel gallery)
    if (spec.type === 'constellation') {
      if (Array.isArray(spec.panels) && spec.panels.length) {
        var cols = spec.cols || (spec.panels.length === 2 ? 2 : 3);
        var rows = Math.ceil(spec.panels.length / cols);
        var pw = spec.panelW || (cols === 2 ? 320 : 220);
        var ph = spec.panelH || (spec.panels[0].dim === 1 ? 155 : 210);
        var Wc = cols * pw + (cols - 1) * 8;
        var Hc = rows * ph + (rows - 1) * 8;
        var bodyC = arrowMarkers(uid);
        spec.panels.forEach(function (pl, idx) {
          var r = Math.floor(idx / cols), c = idx % cols;
          var copy = Object.assign({}, pl, { _framed: true });
          bodyC += drawConstellationPanel(copy, c * (pw + 8), r * (ph + 8), pw, ph, uid);
        });
        return wrapDiagram('<svg viewBox="0 0 ' + Wc + ' ' + Hc + '" width="' + Wc + '" height="' + Hc + '" style="max-width:100%">' + bodyC + '</svg>', spec);
      }
      var cw = spec.width || (spec.dim === 1 ? 560 : 380);
      var ch = spec.height || (spec.dim === 1 ? 155 : 290);
      return wrapDiagram('<svg viewBox="0 0 ' + cw + ' ' + ch + '" width="' + cw + '" height="' + ch + '" style="max-width:100%">' +
        arrowMarkers(uid) + drawConstellationPanel(spec, 0, 0, cw, ch, uid) + '</svg>', spec);
    }

    // 2. Waveform (single track or stacked tracks)
    if (spec.type === 'waveform') {
      var tracks = Array.isArray(spec.tracks) && spec.tracks.length ? spec.tracks : [spec];
      var trH = spec.trackH || 108;
      var Ww = spec.width || 660;
      var topPad = spec.title ? 24 : 0;
      var Hw = topPad + tracks.length * trH + (tracks.length - 1) * 8;
      var bodyW = arrowMarkers(uid);
      if (spec.title) {
        bodyW += '<text x="' + fnum(Ww / 2) + '" y="16" font-size="12.5" font-weight="700" text-anchor="middle" fill="var(--text)">' + escXml(spec.title) + '</text>';
      }
      tracks.forEach(function (tr, idx) {
        bodyW += drawWaveformTrack(tr, 0, topPad + idx * (trH + 8), Ww, trH, uid);
      });
      return wrapDiagram('<svg viewBox="0 0 ' + Ww + ' ' + Hw + '" width="' + Ww + '" height="' + Hw + '" style="max-width:100%">' + bodyW + '</svg>', spec);
    }

    // 3. Matched Filter (row or stacked panels)
    if (spec.type === 'matched_filter') {
      var mfPanels = spec.panels || [];
      var isStack = spec.layout === 'stack';
      var Wm = spec.width || (isStack ? 660 : 680);
      var Hm, bodyM = arrowMarkers(uid);
      var headM = spec.title ? 24 : 0;
      if (spec.title) {
        bodyM += '<text x="' + fnum(Wm / 2) + '" y="16" font-size="12.5" font-weight="700" text-anchor="middle" fill="var(--text)">' + escXml(spec.title) + '</text>';
      }
      if (isStack) {
        var spH = spec.panelH || 145;
        Hm = headM + mfPanels.length * spH + Math.max(0, mfPanels.length - 1) * 8;
        mfPanels.forEach(function (mp, idx) {
          bodyM += drawMfPanel(Object.assign({}, mp, { _framed: true }), 0, headM + idx * (spH + 8), Wm, spH, uid);
        });
      } else {
        var cnt = Math.max(1, mfPanels.length);
        var mpW = (Wm - (cnt - 1) * 10) / cnt;
        var mpH = spec.panelH || 195;
        Hm = headM + mpH;
        mfPanels.forEach(function (mp, idx) {
          bodyM += drawMfPanel(Object.assign({}, mp, { _framed: true }), idx * (mpW + 10), headM, mpW, mpH, uid);
        });
      }
      return wrapDiagram('<svg viewBox="0 0 ' + Wm + ' ' + Hm + '" width="' + Wm + '" height="' + Hm + '" style="max-width:100%">' + bodyM + '</svg>', spec);
    }

    // 4. Function Plot (single, 2-col row, 3-col row, or 2x2 grid)
    if (spec.type === 'function_plot') {
      var fPanels = Array.isArray(spec.panels) && spec.panels.length ? spec.panels : [spec];
      var fCols = spec.cols || (fPanels.length === 1 ? 1 : (fPanels.length === 3 ? 3 : 2));
      var fRows = Math.ceil(fPanels.length / fCols);
      var fPW = spec.panelW || (fCols === 1 ? 620 : (fCols === 3 ? 226 : 330));
      var fPH = spec.panelH || (fCols === 1 ? 245 : (fCols === 3 ? 195 : 210));
      var headF = (fPanels.length > 1 && spec.title) ? 24 : 0;
      var Wf = fCols * fPW + (fCols - 1) * 10;
      var Hf = headF + fRows * fPH + (fRows - 1) * 10;
      var bodyF = arrowMarkers(uid);
      if (headF) {
        bodyF += '<text x="' + fnum(Wf / 2) + '" y="16" font-size="12.5" font-weight="700" text-anchor="middle" fill="var(--text)">' + escXml(spec.title) + '</text>';
      }
      fPanels.forEach(function (fp, idx) {
        var rr = Math.floor(idx / fCols), cc = idx % fCols;
        bodyF += drawFunctionPanel(Object.assign({}, fp, { _framed: fPanels.length > 1 }), cc * (fPW + 10), headF + rr * (fPH + 10), fPW, fPH, uid);
      });
      return wrapDiagram('<svg viewBox="0 0 ' + Wf + ' ' + Hf + '" width="' + Wf + '" height="' + Hf + '" style="max-width:100%">' + bodyF + '</svg>', spec);
    }

    // 5. Block Diagram (linear chain or 2-branch I/Q receiver)
    if (spec.type === 'block_diagram') {
      var bodyB = arrowMarkers(uid);
      if (spec.layout === 'iq_receiver') {
        var Wi = 680, Hi = 235;
        if (spec.title) {
          bodyB += '<text x="340" y="18" font-size="12.5" font-weight="700" text-anchor="middle" fill="var(--text)">' + escXml(spec.title) + '</text>';
        }
        var hasBias = !!spec.hasBias;
        var yTop = 82, yBot = 172, yMid = 127;
        // Input r(t)
        bodyB += '<line x1="18" y1="' + yMid + '" x2="78" y2="' + yMid + '" stroke="var(--primary)" stroke-width="2" marker-end="url(#' + uid + '-arr-p)"/>';
        bodyB += '<text x="44" y="' + (yMid - 8) + '" font-size="11" font-weight="700" text-anchor="middle" fill="var(--primary)">' + escXml(spec.inputLbl || 'r(t)') + '</text>';
        bodyB += '<circle cx="84" cy="' + yMid + '" r="3.5" fill="var(--primary)"/>';
        // Branch split lines
        bodyB += '<polyline points="84,' + yMid + ' 84,' + yTop + ' 118,' + yTop + '" fill="none" stroke="var(--primary)" stroke-width="1.8" marker-end="url(#' + uid + '-arr-p)"/>';
        bodyB += '<polyline points="84,' + yMid + ' 84,' + yBot + ' 118,' + yBot + '" fill="none" stroke="var(--primary)" stroke-width="1.8" marker-end="url(#' + uid + '-arr-p)"/>';
        // Matched Filter boxes
        var drawBox = function (x, y, w, h, title, sub, col) {
          var bc = resolveColor(col, 'var(--primary)');
          bodyB += '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="8" fill="' + softFill(bc) + '" stroke="' + bc + '" stroke-width="1.6"/>';
          bodyB += '<text x="' + (x + w / 2) + '" y="' + (y + (sub ? h / 2 - 3 : h / 2 + 4)) + '" font-size="11" font-weight="700" text-anchor="middle" fill="var(--text)">' + escXml(title) + '</text>';
          if (sub) {
            bodyB += '<text x="' + (x + w / 2) + '" y="' + (y + h / 2 + 12) + '" font-size="9.5" text-anchor="middle" fill="var(--text-muted)">' + escXml(sub) + '</text>';
          }
        };
        drawBox(122, yTop - 26, 132, 52, spec.b1Title || 'MF: h₁(t) = b₁(T−t)', spec.b1Sub || 'Nhánh I (đồng pha)', 'primary');
        drawBox(122, yBot - 26, 132, 52, spec.b2Title || 'MF: h₂(t) = b₂(T−t)', spec.b2Sub || 'Nhánh Q (vuông pha)', 'accent');
        // Arrows to samplers
        bodyB += '<line x1="254" y1="' + yTop + '" x2="296" y2="' + yTop + '" stroke="var(--text-soft)" stroke-width="1.6" marker-end="url(#' + uid + '-arr)"/>';
        bodyB += '<line x1="254" y1="' + yBot + '" x2="296" y2="' + yBot + '" stroke="var(--text-soft)" stroke-width="1.6" marker-end="url(#' + uid + '-arr)"/>';
        // Samplers (switch icon)
        [yTop, yBot].forEach(function (yy) {
          bodyB += '<circle cx="304" cy="' + yy + '" r="3.5" fill="var(--text-soft)"/>';
          bodyB += '<line x1="306" y1="' + yy + '" x2="334" y2="' + (yy - 16) + '" stroke="var(--warn)" stroke-width="2.2"/>';
          bodyB += '<circle cx="340" cy="' + yy + '" r="3.5" fill="var(--text-soft)"/>';
          bodyB += '<text x="322" y="' + (yy + 18) + '" font-size="9.5" font-weight="600" text-anchor="middle" fill="var(--warn)">t=(n+1)T</text>';
        });
        if (hasBias) {
          bodyB += '<line x1="344" y1="' + yTop + '" x2="386" y2="' + yTop + '" stroke="var(--text-soft)" stroke-width="1.6" marker-end="url(#' + uid + '-arr)"/>';
          bodyB += '<line x1="344" y1="' + yBot + '" x2="386" y2="' + yBot + '" stroke="var(--text-soft)" stroke-width="1.6" marker-end="url(#' + uid + '-arr)"/>';
          [yTop, yBot].forEach(function (yy, i) {
            bodyB += '<circle cx="404" cy="' + yy + '" r="15" fill="var(--surface-2)" stroke="var(--purple)" stroke-width="1.6"/>';
            bodyB += '<text x="404" y="' + (yy + 4) + '" font-size="14" font-weight="700" text-anchor="middle" fill="var(--purple)">+</text>';
            bodyB += '<text x="404" y="' + (yy + 28) + '" font-size="9.5" font-weight="700" text-anchor="middle" fill="var(--danger)">' + (i === 0 ? (spec.bias1 || '−E₁/2') : (spec.bias2 || '−E₂/2')) + '</text>';
          });
          bodyB += '<polyline points="419,' + yTop + ' 454,' + yTop + ' 454,' + (yMid - 14) + ' 474,' + (yMid - 14) + '" fill="none" stroke="var(--text-soft)" stroke-width="1.6" marker-end="url(#' + uid + '-arr)"/>';
          bodyB += '<polyline points="419,' + yBot + ' 454,' + yBot + ' 454,' + (yMid + 14) + ' 474,' + (yMid + 14) + '" fill="none" stroke="var(--text-soft)" stroke-width="1.6" marker-end="url(#' + uid + '-arr)"/>';
        } else {
          bodyB += '<polyline points="344,' + yTop + ' 446,' + yTop + ' 446,' + (yMid - 14) + ' 474,' + (yMid - 14) + '" fill="none" stroke="var(--text-soft)" stroke-width="1.6" marker-end="url(#' + uid + '-arr)"/>';
          bodyB += '<polyline points="344,' + yBot + ' 446,' + yBot + ' 446,' + (yMid + 14) + ' 474,' + (yMid + 14) + '" fill="none" stroke="var(--text-soft)" stroke-width="1.6" marker-end="url(#' + uid + '-arr)"/>';
          bodyB += '<text x="398" y="' + (yTop - 7) + '" font-size="10.5" font-weight="700" text-anchor="middle" fill="var(--primary)">r₁</text>';
          bodyB += '<text x="398" y="' + (yBot - 7) + '" font-size="10.5" font-weight="700" text-anchor="middle" fill="var(--accent)">r₂</text>';
        }
        drawBox(478, yMid - 34, 130, 68, spec.decTitle || 'Quyết định ML', spec.decSub || 'argmin ‖r − sᵢ‖²', 'purple');
        bodyB += '<line x1="608" y1="' + yMid + '" x2="652" y2="' + yMid + '" stroke="var(--success)" stroke-width="2" marker-end="url(#' + uid + '-arr)"/>';
        bodyB += '<text x="656" y="' + (yMid + 4) + '" font-size="11.5" font-weight="700" fill="var(--success)">' + escXml(spec.outputLbl || 'û') + '</text>';
        return wrapDiagram('<svg viewBox="0 0 ' + Wi + ' ' + Hi + '" width="' + Wi + '" height="' + Hi + '" style="max-width:100%">' + bodyB + '</svg>', spec);
      }

      // Linear chain block diagram
      var blocks = spec.blocks || [];
      var nb = Math.max(1, blocks.length);
      var gap = 22;
      var boxW = Math.min(118, Math.max(76, Math.floor((660 - (nb - 1) * gap - 20) / nb)));
      var boxH = 60;
      var Wb = 20 + nb * boxW + (nb - 1) * gap;
      var Hb = (spec.title ? 26 : 10) + boxH + (spec.subNote ? 30 : 18);
      var by = spec.title ? 32 : 12;
      if (spec.title) {
        bodyB += '<text x="' + fnum(Wb / 2) + '" y="18" font-size="12.5" font-weight="700" text-anchor="middle" fill="var(--text)">' + escXml(spec.title) + '</text>';
      }
      blocks.forEach(function (bl, idx) {
        var bx = 10 + idx * (boxW + gap);
        var bc = resolveColor(bl.color, idx % 2 === 0 ? 'var(--primary)' : 'var(--accent)');
        bodyB += '<rect x="' + bx + '" y="' + by + '" width="' + boxW + '" height="' + boxH + '" rx="8" fill="' + softFill(bc) + '" stroke="' + bc + '" stroke-width="1.6"/>';
        bodyB += '<text x="' + (bx + boxW / 2) + '" y="' + (by + (bl.sub ? 24 : 34)) + '" font-size="10.2" font-weight="700" text-anchor="middle" fill="var(--text)">' + escXml(bl.title) + '</text>';
        if (bl.sub) {
          bodyB += '<text x="' + (bx + boxW / 2) + '" y="' + (by + 40) + '" font-size="8.8" text-anchor="middle" fill="var(--text-muted)">' + escXml(bl.sub) + '</text>';
        }
        if (bl.sub2) {
          bodyB += '<text x="' + (bx + boxW / 2) + '" y="' + (by + 51) + '" font-size="8.4" text-anchor="middle" fill="var(--text-soft)">' + escXml(bl.sub2) + '</text>';
        }
        if (idx < nb - 1) {
          bodyB += '<line x1="' + (bx + boxW + 1) + '" y1="' + (by + boxH / 2) + '" x2="' + (bx + boxW + gap - 2) + '" y2="' + (by + boxH / 2) + '" stroke="var(--text-soft)" stroke-width="1.6" marker-end="url(#' + uid + '-arr)"/>';
          if (spec.arrows && spec.arrows[idx]) {
            bodyB += '<text x="' + (bx + boxW + gap / 2) + '" y="' + (by + boxH / 2 - 6) + '" font-size="8.8" font-weight="600" text-anchor="middle" fill="var(--text-muted)">' + escXml(spec.arrows[idx]) + '</text>';
          }
        }
      });
      if (spec.subNote) {
        bodyB += '<text x="' + fnum(Wb / 2) + '" y="' + (Hb - 8) + '" font-size="10" text-anchor="middle" fill="var(--text-muted)">' + escXml(spec.subNote) + '</text>';
      }
      return wrapDiagram('<svg viewBox="0 0 ' + Wb + ' ' + Hb + '" width="' + Wb + '" height="' + Hb + '" style="max-width:100%">' + bodyB + '</svg>', spec);
    }

    // 6. 3D Hamming Space H_3 Hypercube
    if (spec.type === 'hypercube') {
      var Wh = 390, Hh = 270;
      var bodyH = arrowMarkers(uid);
      if (spec.title) {
        bodyH += '<text x="195" y="18" font-size="12.5" font-weight="700" text-anchor="middle" fill="var(--text)">' + escXml(spec.title) + '</text>';
      }
      // Isometric coordinates for 3-bit vertices
      var verts = {
        '000': [120, 195],
        '001': [225, 195],
        '010': [120, 95],
        '011': [225, 95],
        '100': [175, 152],
        '101': [280, 152],
        '110': [175, 52],
        '111': [280, 52]
      };
      var edges12 = [
        ['000', '001'], ['000', '010'], ['000', '100'],
        ['001', '011'], ['001', '101'],
        ['010', '011'], ['010', '110'],
        ['100', '101'], ['100', '110'],
        ['011', '111'], ['101', '111'], ['110', '111']
      ];
      edges12.forEach(function (e) {
        var p1 = verts[e[0]], p2 = verts[e[1]];
        bodyH += '<line x1="' + p1[0] + '" y1="' + p1[1] + '" x2="' + p2[0] + '" y2="' + p2[1] + '" stroke="var(--border-strong)" stroke-width="1.6"/>';
      });
      if (spec.highlights) {
        spec.highlights.forEach(function (hl) {
          var a = verts[hl.from], b = verts[hl.to];
          if (!a || !b) return;
          var hc = resolveColor(hl.color, 'var(--danger)');
          bodyH += '<line x1="' + a[0] + '" y1="' + a[1] + '" x2="' + b[0] + '" y2="' + b[1] + '" stroke="' + hc + '" stroke-width="2.6"' + (hl.dashed ? ' stroke-dasharray="6,4"' : '') + '/>';
          if (hl.lbl) {
            bodyH += '<text x="' + fnum((a[0] + b[0]) / 2 + (hl.dx || 0)) + '" y="' + fnum((a[1] + b[1]) / 2 + (hl.dy != null ? hl.dy : -6)) + '" font-size="10.2" font-weight="700" text-anchor="middle" fill="' + hc + '">' + escXml(hl.lbl) + '</text>';
          }
        });
      }
      var lblOffsets = {
        '000': [-12, 16, 'end'], '001': [12, 16, 'start'],
        '010': [-12, 4, 'end'], '011': [-10, -8, 'end'],
        '100': [-8, 15, 'end'], '101': [12, 6, 'start'],
        '110': [-8, -8, 'end'], '111': [12, 0, 'start']
      };
      var vLabels = spec.labels || {};
      Object.keys(verts).forEach(function (k) {
        var xy = verts[k], off = lblOffsets[k];
        var txt = vLabels[k] ? k + ' → ' + vLabels[k] : k;
        bodyH += '<circle cx="' + xy[0] + '" cy="' + xy[1] + '" r="6" fill="var(--primary)" stroke="var(--surface)" stroke-width="1.6"/>';
        bodyH += '<text x="' + (xy[0] + off[0]) + '" y="' + (xy[1] + off[1]) + '" font-size="10.8" font-weight="700" text-anchor="' + off[2] + '" fill="var(--text)">' + escXml(txt) + '</text>';
      });
      if (spec.note) {
        bodyH += '<text x="195" y="252" font-size="10.5" text-anchor="middle" fill="var(--text-muted)">' + escXml(spec.note) + '</text>';
      }
      return wrapDiagram('<svg viewBox="0 0 ' + Wh + ' ' + Hh + '" width="' + Wh + '" height="' + Hh + '" style="max-width:100%">' + bodyH + '</svg>', spec);
    }

    return '';
  }

  window.KTTT_VIZ = {
    mountVisualizer: mountVisualizer,
    renderDiagram: renderDiagram
  };
})();
