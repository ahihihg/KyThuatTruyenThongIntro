/* =========================================================
   Interactive Calculators for IT4593
   1) dB <-> Linear & Shannon Capacity
   2) Bandwidth & Spectral Efficiency (PAM / ASK / PSK / RRC)
   3) erfc(x), Q(x) & BER / SER Modulation Calculator
   4) Binary <-> Gray Code & Hamming Distance
   ========================================================= */
(function () {
  function fmtExp(val) {
    if (!isFinite(val)) return 'N/A';
    if (val === 0) return '0';
    if (val < 1e-3 && val > 0) return val.toExponential(4);
    return val.toFixed(6).replace(/0+$/, '').replace(/\.$/, '');
  }

  function binToGray(b) {
    if (!/^[01]+$/.test(b)) return null;
    var out = b[0];
    for (var i = 1; i < b.length; i++) {
      out += b[i - 1] === b[i] ? '0' : '1';
    }
    return out;
  }

  function grayToBin(g) {
    if (!/^[01]+$/.test(g)) return null;
    var out = g[0];
    for (var i = 1; i < g.length; i++) {
      out += out[i - 1] === g[i] ? '0' : '1';
    }
    return out;
  }

  function hammingDist(a, b) {
    if (!/^[01]+$/.test(a) || !/^[01]+$/.test(b) || a.length !== b.length) return null;
    var d = 0;
    for (var i = 0; i < a.length; i++) {
      if (a[i] !== b[i]) d++;
    }
    return d;
  }

  function renderCalculators(container) {
    if (!container) return;
    container.innerHTML =
      '<div class="grid-2">' +
      // 1. Shannon & dB
      '  <div class="card">' +
      '    <h3 style="margin-top:0">1. Quy đổi dB &amp; Dung lượng kênh Shannon</h3>' +
      '    <div class="viz-controls">' +
      '      <label>Băng thông $B$ (kHz): <input id="calc-sh-b" type="number" value="4" step="0.5" min="0.001" style="width:90px"></label>' +
      '      <label>$\\mathrm{SNR}_{\\mathrm{dB}}$ (dB): <input id="calc-sh-snrdb" type="number" value="10" step="0.5" style="width:90px"></label>' +
      '    </div>' +
      '    <div class="viz-controls">' +
      '      <label>Hoặc nhập $\\mathrm{SNR}$ tuyến tính: <input id="calc-sh-snrlin" type="number" value="10" step="0.5" min="0" style="width:110px"></label>' +
      '    </div>' +
      '    <div id="calc-sh-out" class="callout formula"></div>' +
      '  </div>' +

      // 2. Bandwidth & Spectral efficiency
      '  <div class="card">' +
      '    <h3 style="margin-top:0">2. Băng thông $B$ &amp; Hiệu suất phổ $\\eta$</h3>' +
      '    <div class="viz-controls">' +
      '      <label>Điều chế: <select id="calc-bw-mod">' +
      '        <option value="PAM">m-PAM (Băng cơ sở)</option>' +
      '        <option value="ASK">m-ASK (Thông dải)</option>' +
      '        <option value="PSK" selected>m-PSK (Thông dải)</option>' +
      '      </select></label>' +
      '      <label>Số mức $m$: <select id="calc-bw-m">' +
      '        <option value="2">2</option>' +
      '        <option value="4" selected>4</option>' +
      '        <option value="8">8</option>' +
      '        <option value="16">16</option>' +
      '        <option value="64">64</option>' +
      '        <option value="256">256</option>' +
      '      </select></label>' +
      '    </div>' +
      '    <div class="viz-controls">' +
      '      <label>$R_b$ (kbps): <input id="calc-bw-rb" type="number" value="100" step="1" min="0.1" style="width:90px"></label>' +
      '      <label>Roll-off $\\alpha$: <input id="calc-bw-alpha" type="number" value="0.5" step="0.05" min="0" max="1" style="width:80px"></label>' +
      '    </div>' +
      '    <div id="calc-bw-out" class="callout formula"></div>' +
      '  </div>' +

      // 3. erfc / Q / BER
      '  <div class="card">' +
      '    <h3 style="margin-top:0">3. Tra cứu $\\mathrm{erfc}(x)$, $Q(x)$ &amp; Tính BER/SER</h3>' +
      '    <div class="viz-controls">' +
      '      <label>Đối số $x$: <input id="calc-erfc-x" type="number" value="1" step="0.1" style="width:85px"></label>' +
      '      <label>$E_b/N_0$ (dB): <input id="calc-ebn0-db" type="number" value="7" step="0.5" style="width:85px"></label>' +
      '      <label>Số mức $m$: <select id="calc-ber-m">' +
      '        <option value="2">2</option>' +
      '        <option value="4" selected>4</option>' +
      '        <option value="8">8</option>' +
      '        <option value="16">16</option>' +
      '      </select></label>' +
      '    </div>' +
      '    <div id="calc-ber-out" class="callout formula"></div>' +
      '  </div>' +

      // 4. Gray & Hamming
      '  <div class="card">' +
      '    <h3 style="margin-top:0">4. Mã Gray &amp; Khoảng cách Hamming</h3>' +
      '    <div class="viz-controls">' +
      '      <label>Chuỗi A: <input id="calc-ham-a" type="text" value="110101" style="width:120px" class="mono"></label>' +
      '      <label>Chuỗi B: <input id="calc-ham-b" type="text" value="111011" style="width:120px" class="mono"></label>' +
      '    </div>' +
      '    <div id="calc-ham-out" class="callout formula"></div>' +
      '  </div>' +
      '</div>';

    var shB = document.getElementById('calc-sh-b');
    var shDb = document.getElementById('calc-sh-snrdb');
    var shLin = document.getElementById('calc-sh-snrlin');
    var shOut = document.getElementById('calc-sh-out');

    function updateShannon(fromLin) {
      var B = parseFloat(shB.value) || 0;
      var snrLin;
      if (fromLin) {
        snrLin = Math.max(0, parseFloat(shLin.value) || 0);
        shDb.value = snrLin > 0 ? (10 * Math.log10(snrLin)).toFixed(3) : '-Infinity';
      } else {
        var db = parseFloat(shDb.value) || 0;
        snrLin = Math.pow(10, db / 10);
        shLin.value = snrLin.toFixed(4);
      }
      var C = B * Math.log2(1 + snrLin);
      shOut.innerHTML =
        '<div><strong>SNR tuyến tính:</strong> ' + fmtExp(snrLin) +
        ' &nbsp;|&nbsp; <strong>Dung lượng $C$:</strong> ' + fmtExp(C) + ' kbps (' + fmtExp(C * 1000) + ' bps)</div>' +
        '<div style="font-size:12.5px;color:var(--text-muted);margin-top:4px">Hiệu suất phổ tối đa $C/B = ' + fmtExp(Math.log2(1 + snrLin)) + '\\;\\mathrm{bps/Hz}$</div>';
      window.KTTT_MATH.renderMath(shOut);
    }
    shB.addEventListener('input', function () { updateShannon(false); });
    shDb.addEventListener('input', function () { updateShannon(false); });
    shLin.addEventListener('input', function () { updateShannon(true); });
    updateShannon(false);

    var bwMod = document.getElementById('calc-bw-mod');
    var bwM = document.getElementById('calc-bw-m');
    var bwRb = document.getElementById('calc-bw-rb');
    var bwAlpha = document.getElementById('calc-bw-alpha');
    var bwOut = document.getElementById('calc-bw-out');

    function updateBw() {
      var mod = bwMod.value;
      var m = parseInt(bwM.value, 10);
      var k = Math.log2(m);
      var rb = parseFloat(bwRb.value) || 0;
      var alpha = Math.min(1, Math.max(0, parseFloat(bwAlpha.value) || 0));
      var rs = rb / k;
      var B = mod === 'PAM' ? (rs * (1 + alpha)) / 2 : rs * (1 + alpha);
      var eta = B > 0 ? rb / B : 0;
      bwOut.innerHTML =
        '<div><strong>Số bit/ký hiệu $k$:</strong> ' + k + ' &nbsp;|&nbsp; <strong>Tốc độ ký hiệu $R_s$:</strong> ' + fmtExp(rs) + ' kbaud</div>' +
        '<div><strong>Băng thông $B$:</strong> ' + fmtExp(B) + ' kHz &nbsp;|&nbsp; <strong>Hiệu suất phổ $\\eta$:</strong> ' + fmtExp(eta) + ' bps/Hz</div>';
      window.KTTT_MATH.renderMath(bwOut);
    }
    [bwMod, bwM, bwRb, bwAlpha].forEach(function (el) { el.addEventListener('input', updateBw); });
    updateBw();

    var erfcX = document.getElementById('calc-erfc-x');
    var ebDb = document.getElementById('calc-ebn0-db');
    var berM = document.getElementById('calc-ber-m');
    var berOut = document.getElementById('calc-ber-out');

    function updateBer() {
      var x = parseFloat(erfcX.value) || 0;
      var erfcVal = window.KTTT_MATH.erfc(x);
      var qVal = window.KTTT_MATH.Q(x);
      var db = parseFloat(ebDb.value) || 0;
      var ebn0 = Math.pow(10, db / 10);
      var m = parseInt(berM.value, 10);
      var k = Math.log2(m);

      var berBpsk = 0.5 * window.KTTT_MATH.erfc(Math.sqrt(ebn0));
      var berBfsk = 0.5 * window.KTTT_MATH.erfc(Math.sqrt(ebn0 / 2));
      var serPam = ((m - 1) / m) * window.KTTT_MATH.erfc(Math.sqrt(((3 * k) / (m * m - 1)) * ebn0));
      var berPam = serPam / k;
      var berPsk = m <= 4
        ? berBpsk
        : (1 / k) * window.KTTT_MATH.erfc(Math.sqrt(k * ebn0 * Math.pow(Math.sin(Math.PI / m), 2)));

      berOut.innerHTML =
        '<div><strong>$\\mathrm{erfc}(' + x + ')$:</strong> ' + fmtExp(erfcVal) + ' &nbsp;|&nbsp; <strong>$Q(' + x + ')$:</strong> ' + fmtExp(qVal) + '</div>' +
        '<div style="margin-top:6px;font-size:13px">' +
        'Tại $E_b/N_0 = ' + db + '\\;\\mathrm{dB}$ (' + fmtExp(ebn0) + '):<br>' +
        '• 2-PAM / 2-PSK / 4-PSK BER: <strong>' + fmtExp(berBpsk) + '</strong><br>' +
        '• 2-FSK trực giao BER: <strong>' + fmtExp(berBfsk) + '</strong><br>' +
        '• ' + m + '-PAM BER (tiệm cận Gray): <strong>' + fmtExp(berPam) + '</strong><br>' +
        '• ' + m + '-PSK BER (tiệm cận Gray): <strong>' + fmtExp(berPsk) + '</strong>' +
        '</div>';
      window.KTTT_MATH.renderMath(berOut);
    }
    [erfcX, ebDb, berM].forEach(function (el) { el.addEventListener('input', updateBer); });
    updateBer();

    var hamA = document.getElementById('calc-ham-a');
    var hamB = document.getElementById('calc-ham-b');
    var hamOut = document.getElementById('calc-ham-out');

    function updateHam() {
      var a = hamA.value.trim();
      var b = hamB.value.trim();
      var d = hammingDist(a, b);
      var gA = binToGray(a);
      var bFromGA = grayToBin(a);
      var gB = binToGray(b);
      var bFromGB = grayToBin(b);
      hamOut.innerHTML =
        '<div><strong>Khoảng cách Hamming $d_H(A,B)$:</strong> ' +
        (d === null ? '<span style="color:var(--danger)">Nhập 2 chuỗi nhị phân cùng độ dài</span>' : d) + '</div>' +
        '<div style="margin-top:6px;font-size:13px">' +
        '• Chuỗi A: Gray = <code>' + (gA || '—') + '</code> | Nếu A là Gray $\\to$ Nhị phân = <code>' + (bFromGA || '—') + '</code> (' + (bFromGA ? parseInt(bFromGA, 2) : '—') + ')<br>' +
        '• Chuỗi B: Gray = <code>' + (gB || '—') + '</code> | Nếu B là Gray $\\to$ Nhị phân = <code>' + (bFromGB || '—') + '</code> (' + (bFromGB ? parseInt(bFromGB, 2) : '—') + ')' +
        '</div>';
      window.KTTT_MATH.renderMath(hamOut);
    }
    hamA.addEventListener('input', updateHam);
    hamB.addEventListener('input', updateHam);
    updateHam();
  }

  window.KTTT_CALC = {
    renderCalculators: renderCalculators
  };
})();
