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
     Static SVG Diagrams for Questions & Essays
     ------------------------------------------------------- */
  function renderDiagram(spec) {
    if (!spec) return '';
    if (spec.type === 'mf_triangle') {
      // Matched filter question: s(t)=t/T on [0,T] + 4 choices
      return '<div class="diagram-box">' +
        '<svg viewBox="0 0 640 160" width="600" height="150" style="max-width:100%">' +
        '<text x="15" y="18" font-size="12" font-weight="bold" fill="currentColor">Tín hiệu s(t):</text>' +
        '<line x1="20" y1="110" x2="130" y2="110" stroke="currentColor" stroke-width="1"/>' +
        '<line x1="35" y1="30" x2="35" y2="120" stroke="currentColor" stroke-width="1"/>' +
        '<polygon points="35,110 105,40 105,110" fill="rgba(29,78,216,0.18)" stroke="#1d4ed8" stroke-width="2.2"/>' +
        '<text x="30" y="126" font-size="11" fill="currentColor">0</text><text x="101" y="126" font-size="11" fill="currentColor">T</text><text x="20" y="45" font-size="11" fill="currentColor">1</text>' +
        // Option A: isosceles
        '<text x="160" y="18" font-size="11" fill="currentColor">A: Tam giác [0,2T]</text>' +
        '<line x1="155" y1="110" x2="265" y2="110" stroke="currentColor" stroke-width="1"/>' +
        '<polyline points="165,110 210,45 255,110" fill="none" stroke="#64748b" stroke-width="2"/>' +
        // Option B: same as s(t)
        '<text x="285" y="18" font-size="11" fill="currentColor">B: Tăng [0,T]</text>' +
        '<line x1="280" y1="110" x2="380" y2="110" stroke="currentColor" stroke-width="1"/>' +
        '<polyline points="295,110 355,45 355,110" fill="none" stroke="#64748b" stroke-width="2"/>' +
        // Option C: s(T-t) decreasing [0,T]
        '<text x="405" y="18" font-size="11" font-weight="bold" fill="#15803d">C: Giảm [0,T]</text>' +
        '<line x1="400" y1="110" x2="500" y2="110" stroke="currentColor" stroke-width="1"/>' +
        '<polyline points="415,45 415,110 475,110" fill="none" stroke="currentColor" stroke-width="1"/>' +
        '<polyline points="415,45 475,110" fill="none" stroke="#15803d" stroke-width="2.5"/>' +
        '<text x="470" y="126" font-size="11" fill="currentColor">T</text>' +
        // Option D: [-T,0]
        '<text x="520" y="18" font-size="11" fill="currentColor">D: Tăng [-T,0]</text>' +
        '<line x1="515" y1="110" x2="625" y2="110" stroke="currentColor" stroke-width="1"/>' +
        '<polyline points="530,110 585,45 585,110" fill="none" stroke="#64748b" stroke-width="2"/>' +
        '<text x="524" y="126" font-size="11" fill="currentColor">-T</text><text x="582" y="126" font-size="11" fill="currentColor">0</text>' +
        '</svg></div>';
    }
    if (spec.type === 'digital_4panels') {
      return '<div class="diagram-box">' +
        '<svg viewBox="0 0 640 130" width="600" height="125" style="max-width:100%">' +
        // (1) Analog
        '<rect x="5" y="8" width="145" height="110" rx="6" fill="none" stroke="currentColor" opacity="0.3"/>' +
        '<text x="14" y="24" font-size="11" font-weight="bold" fill="currentColor">(1) Tương tự</text>' +
        '<path d="M 15 80 Q 45 30, 75 75 T 135 65" fill="none" stroke="#1d4ed8" stroke-width="2"/>' +
        // (2) Quantized continuous-time
        '<rect x="165" y="8" width="145" height="110" rx="6" fill="none" stroke="currentColor" opacity="0.3"/>' +
        '<text x="174" y="24" font-size="11" font-weight="bold" fill="currentColor">(2) Bậc thang (t liên tục)</text>' +
        '<polyline points="175,85 200,85 200,55 235,55 235,75 270,75 270,60 298,60" fill="none" stroke="#0f766e" stroke-width="2"/>' +
        // (3) Sampled continuous-amp
        '<rect x="325" y="8" width="145" height="110" rx="6" fill="none" stroke="currentColor" opacity="0.3"/>' +
        '<text x="334" y="24" font-size="11" font-weight="bold" fill="currentColor">(3) Lấy mẫu (A liên tục)</text>' +
        '<line x1="335" y1="98" x2="458" y2="98" stroke="currentColor" stroke-width="1"/>' +
        '<line x1="350" y1="98" x2="350" y2="62" stroke="#b45309" stroke-width="3"/><line x1="375" y1="98" x2="375" y2="43" stroke="#b45309" stroke-width="3"/>' +
        '<line x1="400" y1="98" x2="400" y2="71" stroke="#b45309" stroke-width="3"/><line x1="425" y1="98" x2="425" y2="54" stroke="#b45309" stroke-width="3"/>' +
        // (4) Digital
        '<rect x="485" y="8" width="150" height="110" rx="6" fill="none" stroke="#15803d" stroke-width="1.5"/>' +
        '<text x="494" y="24" font-size="11" font-weight="bold" fill="#15803d">(4) Tín hiệu SỐ</text>' +
        '<line x1="495" y1="98" x2="622" y2="98" stroke="currentColor" stroke-width="1"/>' +
        '<line x1="495" y1="78" x2="622" y2="78" stroke="currentColor" stroke-dasharray="2,2" opacity="0.4"/>' +
        '<line x1="495" y1="58" x2="622" y2="58" stroke="currentColor" stroke-dasharray="2,2" opacity="0.4"/>' +
        '<line x1="495" y1="38" x2="622" y2="38" stroke="currentColor" stroke-dasharray="2,2" opacity="0.4"/>' +
        '<line x1="510" y1="98" x2="510" y2="58" stroke="#15803d" stroke-width="4"/><line x1="538" y1="98" x2="538" y2="38" stroke="#15803d" stroke-width="4"/>' +
        '<line x1="566" y1="98" x2="566" y2="78" stroke="#15803d" stroke-width="4"/><line x1="594" y1="98" x2="594" y2="58" stroke="#15803d" stroke-width="4"/>' +
        '</svg></div>';
    }
    if (spec.type === 'constellation' && Array.isArray(spec.points)) {
      var W = 320, H = 220, cx = W / 2, cy = H / 2, sc = 56;
      var svgPts = spec.points.map(function (pt) {
        var sx = cx + pt.x * sc, sy = cy - pt.y * sc;
        return '<circle cx="' + sx + '" cy="' + sy + '" r="5" fill="#1d4ed8"/>' +
          '<text x="' + (sx + 8) + '" y="' + (sy - 5) + '" font-size="11" font-weight="bold" fill="currentColor">' + pt.lbl + '</text>';
      }).join('');
      return '<div class="diagram-box"><svg viewBox="0 0 320 220" width="320" height="220">' +
        '<line x1="20" y1="' + cy + '" x2="' + (W - 20) + '" y2="' + cy + '" stroke="currentColor" opacity="0.4"/>' +
        '<line x1="' + cx + '" y1="15" x2="' + cx + '" y2="' + (H - 15) + '" stroke="currentColor" opacity="0.4"/>' +
        '<text x="' + (W - 30) + '" y="' + (cy - 6) + '" font-size="11" fill="currentColor">φ1</text>' +
        '<text x="' + (cx + 6) + '" y="22" font-size="11" fill="currentColor">φ2</text>' +
        svgPts + '</svg></div>';
    }
    if (spec.type === 'time_tri_de1') {
      return '<div class="diagram-box"><svg viewBox="0 0 420 130" width="400" height="125">' +
        '<text x="15" y="18" font-size="11" font-weight="bold" fill="currentColor">(a) x(t)</text>' +
        '<line x1="20" y1="100" x2="180" y2="100" stroke="currentColor"/>' +
        '<line x1="40" y1="25" x2="40" y2="110" stroke="currentColor"/>' +
        '<polygon points="40,40 40,100 140,100" fill="rgba(29,78,216,0.18)" stroke="#1d4ed8" stroke-width="2"/>' +
        '<text x="35" y="114" font-size="10" fill="currentColor">0</text><text x="137" y="114" font-size="10" fill="currentColor">3</text><text x="26" y="45" font-size="10" fill="currentColor">1</text>' +
        '<text x="220" y="18" font-size="11" font-weight="bold" fill="currentColor">(b) y(t)</text>' +
        '<line x1="220" y1="100" x2="395" y2="100" stroke="currentColor"/>' +
        '<line x1="315" y1="25" x2="315" y2="110" stroke="currentColor"/>' +
        '<polygon points="255,100 345,40 345,100" fill="rgba(15,118,110,0.18)" stroke="#0f766e" stroke-width="2"/>' +
        '<text x="245" y="114" font-size="10" fill="currentColor">-2/3</text><text x="340" y="114" font-size="10" fill="currentColor">1/3</text><text x="303" y="45" font-size="10" fill="currentColor">1</text>' +
        '</svg></div>';
    }
    if (spec.type === 'time_tri_de2') {
      return '<div class="diagram-box"><svg viewBox="0 0 420 130" width="400" height="125">' +
        '<text x="15" y="18" font-size="11" font-weight="bold" fill="currentColor">(a) x(t)</text>' +
        '<line x1="20" y1="100" x2="180" y2="100" stroke="currentColor"/>' +
        '<line x1="40" y1="25" x2="40" y2="110" stroke="currentColor"/>' +
        '<polygon points="40,40 40,100 140,100" fill="rgba(29,78,216,0.18)" stroke="#1d4ed8" stroke-width="2"/>' +
        '<text x="35" y="114" font-size="10" fill="currentColor">0</text><text x="137" y="114" font-size="10" fill="currentColor">3</text><text x="26" y="45" font-size="10" fill="currentColor">1</text>' +
        '<text x="220" y="18" font-size="11" font-weight="bold" fill="currentColor">(b) y(t)</text>' +
        '<line x1="220" y1="100" x2="395" y2="100" stroke="currentColor"/>' +
        '<line x1="315" y1="25" x2="315" y2="110" stroke="currentColor"/>' +
        '<polygon points="265,40 265,100 340,100" fill="rgba(15,118,110,0.18)" stroke="#0f766e" stroke-width="2"/>' +
        '<text x="259" y="114" font-size="10" fill="currentColor">-1</text><text x="333" y="114" font-size="10" fill="currentColor">1/2</text><text x="303" y="45" font-size="10" fill="currentColor">1</text>' +
        '</svg></div>';
    }
    return '';
  }

  window.KTTT_VIZ = {
    mountVisualizer: mountVisualizer,
    renderDiagram: renderDiagram
  };
})();
