/* =========================================================
   IT4593 Study App Controller (SPA without ES modules)
   ========================================================= */
(function () {
  var DATA = window.KTTT_DATA;
  var MATH = window.KTTT_MATH;
  var VIZ = window.KTTT_VIZ;
  var CALC = window.KTTT_CALC;

  var STORAGE_KEY = 'kttt_it4593_state_v2';
  var defaultState = {
    view: 'dashboard',
    activeChapter: 1,
    readSections: {},
    mcqAnswers: {},
    mcqBookmarks: {},
    masteredEssays: {},
    mockHistory: [],
    theme: 'light',
    mcqFilter: { chapter: 'all', source: 'all', type: 'all', status: 'all', q: '' },
    essayFilter: { mode: 'type', chapter: 'all', source: 'all', type: 'all', q: '' }
  };

  function loadState() {
    try {
      localStorage.removeItem('kttt_it4593_state_v1');
      var raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return JSON.parse(JSON.stringify(defaultState));
      var parsed = JSON.parse(raw);
      return Object.assign(JSON.parse(JSON.stringify(defaultState)), parsed);
    } catch (e) {
      return JSON.parse(JSON.stringify(defaultState));
    }
  }

  var state = loadState();
  var activeMock = null;
  var mockTimerHandle = null;

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) { /* ignore storage quota errors */ }
  }

  function resetAllProgress() {
    if (!window.confirm('Bạn có chắc muốn xóa toàn bộ tiến độ ôn tập (mục lý thuyết đã đọc, đáp án trắc nghiệm, câu đã lưu, tự luận đã thành thạo, lịch sử thi thử) để làm lại từ đầu không?')) {
      return;
    }
    stopMockTimer();
    activeMock = null;
    var curTheme = state.theme;
    state = JSON.parse(JSON.stringify(defaultState));
    state.theme = curTheme;
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch (e) { /* ignore storage errors */ }
    saveState();
    renderAll();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function escHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function applyTheme() {
    document.documentElement.setAttribute('data-theme', state.theme || 'light');
    var btn = document.getElementById('btn-theme-toggle');
    if (btn) btn.textContent = state.theme === 'dark' ? '☀️' : '🌙';
  }

  function navigate(view, opts) {
    state.view = view;
    if (opts && opts.chapter) state.activeChapter = opts.chapter;
    saveState();
    renderAll();
    if (opts && opts.anchor) {
      setTimeout(function () {
        var el = document.getElementById('sub-' + opts.anchor);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  function getTotalSubsections() {
    var count = 0;
    DATA.chapters.forEach(function (c) { count += c.subsections.length; });
    return count;
  }

  /* -------------------------------------------------------
     Sidebar Renderer
     ------------------------------------------------------- */
  function renderSidebar() {
    var box = document.getElementById('sidebar-content');
    if (!box) return;

    if (state.view === 'chapters' || state.view === 'dashboard') {
      var html = '<div class="side-section-title">12 Chương Giáo Trình</div>';
      DATA.chapters.forEach(function (ch) {
        var isActive = state.view === 'chapters' && state.activeChapter === ch.id;
        var doneCount = ch.subsections.filter(function (s) { return state.readSections[s.id]; }).length;
        html +=
          '<div class="side-item ' + (isActive ? 'active' : '') + '" data-nav-ch="' + ch.id + '">' +
          '  <span>Ch.' + ch.id + ': ' + escHtml(ch.title.replace(/^Chương \d+\.\s*/, '')) + '</span>' +
          '  <span class="badge">' + doneCount + '/' + ch.subsections.length + '</span>' +
          '</div>';
        if (isActive) {
          html += '<div class="side-sub-list">';
          ch.subsections.forEach(function (sub) {
            var isDone = !!state.readSections[sub.id];
            html +=
              '<div class="side-sub-item ' + (isDone ? 'done' : '') + '" data-scroll-sub="' + sub.id + '">' +
              '  <span>' + (isDone ? '✓ ' : '• ') + escHtml(sub.title.split(' ').slice(0, 6).join(' ')) + '</span>' +
              '</div>';
          });
          html += '</div>';
        }
      });
      box.innerHTML = html;

      box.querySelectorAll('[data-nav-ch]').forEach(function (el) {
        el.addEventListener('click', function () {
          navigate('chapters', { chapter: parseInt(el.getAttribute('data-nav-ch'), 10) });
        });
      });
      box.querySelectorAll('[data-scroll-sub]').forEach(function (el) {
        el.addEventListener('click', function () {
          var target = document.getElementById('sub-' + el.getAttribute('data-scroll-sub'));
          if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
      });
      MATH.renderMath(box);
      return;
    }

    // Contextual sidebar for other views
    var totalSub = getTotalSubsections();
    var readSub = Object.keys(state.readSections).filter(function (k) { return state.readSections[k]; }).length;
    var mcqDone = Object.keys(state.mcqAnswers).length;
    var mcqRight = Object.keys(state.mcqAnswers).filter(function (k) { return state.mcqAnswers[k].isCorrect; }).length;
    var esDone = Object.keys(state.masteredEssays).filter(function (k) { return state.masteredEssays[k]; }).length;

    box.innerHTML =
      '<div class="side-section-title">Tiến độ ôn tập</div>' +
      '<div class="card" style="padding:12px 14px">' +
      '  <div style="font-size:12.5px;margin-bottom:6px">Mục lý thuyết: <strong>' + readSub + '/' + totalSub + '</strong></div>' +
      '  <div class="progress-bar" style="margin-bottom:10px"><div class="progress-fill" style="width:' + Math.round((readSub / Math.max(1, totalSub)) * 100) + '%"></div></div>' +
      '  <div style="font-size:12.5px;margin-bottom:6px">Trắc nghiệm đúng: <strong>' + mcqRight + '/' + mcqDone + '</strong> (Tổng ' + DATA.mcqs.length + ')</div>' +
      '  <div class="progress-bar" style="margin-bottom:10px"><div class="progress-fill" style="width:' + Math.round((mcqRight / Math.max(1, DATA.mcqs.length)) * 100) + '%"></div></div>' +
      '  <div style="font-size:12.5px;margin-bottom:6px">Tự luận đã luyện: <strong>' + esDone + '/' + DATA.essays.length + '</strong></div>' +
      '  <div class="progress-bar"><div class="progress-fill" style="width:' + Math.round((esDone / Math.max(1, DATA.essays.length)) * 100) + '%"></div></div>' +
      '  <button class="btn btn-sm" id="side-reset-progress" style="width:100%;margin-top:10px;color:var(--danger);border-color:var(--danger)">🔄 Reset tiến độ ôn tập</button>' +
      '</div>' +
      '<div class="side-section-title">Chuyển nhanh</div>' +
      '<div class="side-item" data-jump="chapters">📖 Lý thuyết 12 Chương</div>' +
      '<div class="side-item" data-jump="mcq">✅ Ngân hàng Trắc nghiệm (' + DATA.mcqs.length + ')</div>' +
      '<div class="side-item" data-jump="essays">✍️ Tự luận &amp; Đề thi (' + DATA.essays.length + ')</div>' +
      '<div class="side-item" data-jump="mock">⏱️ Thi thử tính giờ</div>' +
      '<div class="side-item" data-jump="formulas">∑ Công thức &amp; Máy tính</div>';

    box.querySelectorAll('[data-jump]').forEach(function (el) {
      el.addEventListener('click', function () {
        navigate(el.getAttribute('data-jump'));
      });
    });
    var sideResetBtn = document.getElementById('side-reset-progress');
    if (sideResetBtn) sideResetBtn.addEventListener('click', resetAllProgress);
  }

  /* -------------------------------------------------------
     Dashboard View
     ------------------------------------------------------- */
  function renderDashboard(root) {
    var totalSub = getTotalSubsections();
    var readSub = Object.keys(state.readSections).filter(function (k) { return state.readSections[k]; }).length;
    var mcqDone = Object.keys(state.mcqAnswers).length;
    var mcqRight = Object.keys(state.mcqAnswers).filter(function (k) { return state.mcqAnswers[k].isCorrect; }).length;
    var esDone = Object.keys(state.masteredEssays).filter(function (k) { return state.masteredEssays[k]; }).length;

    var chCards = DATA.chapters.map(function (ch) {
      var done = ch.subsections.filter(function (s) { return state.readSections[s.id]; }).length;
      var mcqCnt = DATA.mcqs.filter(function (m) { return m.chapter === ch.id; }).length;
      var esCnt = DATA.essays.filter(function (e) { return e.chapter === ch.id; }).length;
      return (
        '<div class="card" style="cursor:pointer;margin-bottom:0" data-open-ch="' + ch.id + '">' +
        '  <div class="card-header" style="margin-bottom:6px">' +
        '    <span class="badge badge-primary">Chương ' + ch.id + '</span>' +
        '    <span class="badge ' + (done === ch.subsections.length ? 'badge-success' : '') + '">' + done + '/' + ch.subsections.length + ' mục</span>' +
        '  </div>' +
        '  <h3 style="margin:4px 0 6px;font-size:15px">' + escHtml(ch.title.replace(/^Chương \d+\.\s*/, '')) + '</h3>' +
        '  <p style="font-size:12.5px;color:var(--text-muted);margin:0 0 10px">' + escHtml(ch.description) + '</p>' +
        '  <div style="display:flex;gap:6px;flex-wrap:wrap">' +
        '    <span class="badge badge-accent">' + mcqCnt + ' Trắc nghiệm</span>' +
        '    <span class="badge badge-purple">' + esCnt + ' Tự luận</span>' +
        '  </div>' +
        '</div>'
      );
    }).join('');

    root.innerHTML =
      '<div class="chapter-hero">' +
      '  <span class="badge badge-primary">IT4593 • HUST SoICT • Tổng hợp đầy đủ 13 tài liệu PDF</span>' +
      '  <h1>Trung tâm Ôn thi Cuối kì Kỹ thuật Truyền thông</h1>' +
      '  <p style="margin:0;color:var(--text-muted)">Bao phủ trọn vẹn 12 chương giáo trình, bài tập tự luận gắn trực tiếp theo từng mục lý thuyết, bộ câu hỏi trắc nghiệm (2021–2025) đã kiểm chứng toán học kèm đính chính các lỗi sai trong file PDF gốc.</p>' +
      '  <div style="display:flex;flex-wrap:wrap;gap:10px;margin-top:14px">' +
      '    <button class="btn btn-primary" id="dash-go-ch">Bắt đầu học Chương ' + state.activeChapter + '</button>' +
      '    <button class="btn" id="dash-go-mcq">Luyện ' + DATA.mcqs.length + ' câu Trắc nghiệm</button>' +
      '    <button class="btn" id="dash-go-mock">Làm đề Thi thử</button>' +
      '    <button class="btn" id="dash-go-essays">Ôn ' + DATA.essays.length + ' bài Tự luận</button>' +
      '    <button class="btn" id="dash-reset-progress" style="color:var(--danger);border-color:var(--danger)">🔄 Làm lại từ đầu (Reset)</button>' +
      '  </div>' +
      '</div>' +

      '<div class="grid-4" style="margin-bottom:20px">' +
      '  <div class="stat-card"><div class="stat-num">' + readSub + '/' + totalSub + '</div><div class="stat-label">Mục lý thuyết đã đọc</div></div>' +
      '  <div class="stat-card"><div class="stat-num">' + mcqRight + '/' + DATA.mcqs.length + '</div><div class="stat-label">Câu trắc nghiệm làm đúng (' + mcqDone + ' đã làm)</div></div>' +
      '  <div class="stat-card"><div class="stat-num">' + esDone + '/' + DATA.essays.length + '</div><div class="stat-label">Bài tự luận đã thành thạo</div></div>' +
      '  <div class="stat-card"><div class="stat-num">' + DATA.formulas.errata.length + '</div><div class="stat-label">Lỗi sai trong PDF gốc đã đính chính</div></div>' +
      '</div>' +

      '<div class="card">' +
      '  <h2 style="margin-top:0;font-size:18px">Trọng tâm thi cuối kỳ &amp; Lộ trình ôn tập 12 Chương</h2>' +
      '  <div class="callout warning" style="margin-bottom:14px">' +
      '    <span class="callout-title">Cấu trúc đề thi các kỳ gần đây (2021.1 – 2025.1)</span>' +
      '    • <strong>Phần Trắc nghiệm (30–36 câu):</strong> Phủ đều từ Chương 1–11 (mật độ cao nhất ở Ch.2 Lấy mẫu &amp; Năng lượng/Công suất, Ch.4–6 Cơ sở trực chuẩn &amp; Bộ lọc phối hợp, Ch.7–8 BER/SER &amp; PSD, Ch.9–11 Nyquist/RC/RRC, PAM/ASK/PSK &amp; Hiệu suất phổ).<br>' +
      '    • <strong>Phần Tự luận (thường 1 bài 4–5 ý, như CK 2023.2 &amp; CK 2024.1):</strong> Rơi nhiều nhất vào <strong>Gram–Schmidt &amp; Không gian tín hiệu</strong>, <strong>Bộ lọc phối hợp &amp; Khôi phục tại $t=(n+1)T$</strong>, <strong>Tiêu chuẩn Nyquist ISI</strong>, và <strong>Voronoi + Tính SER/BER</strong>.' +
      '  </div>' +
      '  <div class="grid-3">' + chCards + '</div>' +
      '</div>';

    document.getElementById('dash-go-ch').addEventListener('click', function () { navigate('chapters'); });
    document.getElementById('dash-go-mcq').addEventListener('click', function () { navigate('mcq'); });
    document.getElementById('dash-go-mock').addEventListener('click', function () { navigate('mock'); });
    document.getElementById('dash-go-essays').addEventListener('click', function () { navigate('essays'); });
    document.getElementById('dash-reset-progress').addEventListener('click', resetAllProgress);
    root.querySelectorAll('[data-open-ch]').forEach(function (el) {
      el.addEventListener('click', function () {
        navigate('chapters', { chapter: parseInt(el.getAttribute('data-open-ch'), 10) });
      });
    });
  }

  /* -------------------------------------------------------
     Reusable MCQ Card Renderer & Binder
     ------------------------------------------------------- */
  function buildFeedbackInner(m, statusHeaderHtml, isOk) {
    var statusCls = isOk === true ? 'ok' : (isOk === false ? 'bad' : '');
    var jumpBtn = m.sectionId
      ? '<button type="button" class="fb-jump-btn" data-jump-ch="' + m.chapter + '" data-jump-sec="' + escHtml(m.sectionId) + '">📖 Xem lý thuyết Mục ' + escHtml(m.sectionId) + '</button>'
      : '';
    var hasStructured = m.basis || m.method || m.why;
    var bodyHtml = '';
    if (hasStructured) {
      bodyHtml =
        '<div class="fb-grid">' +
        (m.basis ? '<div class="fb-block fb-basis"><span class="fb-block-title">📚 Căn cứ lý thuyết</span>' + m.basis + '</div>' : '') +
        (m.method ? '<div class="fb-block fb-method"><span class="fb-block-title">🧭 Phương pháp làm &amp; Các bước giải</span>' + m.method + '</div>' : '') +
        (m.why ? '<div class="fb-block fb-why"><span class="fb-block-title">🔍 Tại sao chọn đáp án này &amp; Loại trừ đáp án sai</span>' + m.why + '</div>' : '') +
        '</div>';
    } else if (m.explanation) {
      bodyHtml = '<div style="margin-top:4px">' + m.explanation + '</div>';
    }
    return (
      '<div class="fb-header">' +
      '  <div class="fb-status ' + statusCls + '">' + statusHeaderHtml + '</div>' +
      jumpBtn +
      '</div>' +
      bodyHtml +
      (m.pdfErrataNote ? '<div class="callout errata" style="margin-top:10px;margin-bottom:0"><strong>Lưu ý lỗi PDF:</strong> ' + m.pdfErrataNote + '</div>' : '')
    );
  }

  function buildMcqHtml(m, idxLabel) {
    var saved = state.mcqAnswers[m.id];
    var isBookmarked = !!state.mcqBookmarks[m.id];
    var letters = ['A', 'B', 'C', 'D', 'E'];

    var srcBadges = (m.sources || []).map(function (s) {
      return '<span class="badge">' + escHtml(s) + '</span>';
    }).join('');

    var bodyHtml = '';
    if (m.type === 'short') {
      bodyHtml =
        '<div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center">' +
        '  <button class="btn btn-sm btn-primary" data-short-reveal="' + m.id + '">Xem đáp án &amp; giải thích</button>' +
        '</div>' +
        '<div class="mcq-feedback ' + (saved ? '' : 'hidden') + '" id="fb-' + m.id + '">' +
        buildFeedbackInner(m, 'Đáp án chuẩn: ' + m.answer, null) +
        '</div>';
    } else {
      var isMulti = m.type === 'multi';
      var chosenArr = saved ? (Array.isArray(saved.chosen) ? saved.chosen : [saved.chosen]) : [];
      var corrArr = Array.isArray(m.correct) ? m.correct : [m.correct];

      var optsHtml = m.options.map(function (opt, i) {
        var cls = 'mcq-option';
        if (saved) {
          if (corrArr.indexOf(i) !== -1) cls += ' correct';
          else if (chosenArr.indexOf(i) !== -1) cls += ' wrong';
        }
        return (
          '<button type="button" class="' + cls + '" data-mcq-id="' + m.id + '" data-opt-idx="' + i + '" data-multi="' + (isMulti ? '1' : '0') + '">' +
          '  <span class="opt-key">' + (isMulti ? '☐ ' : '') + letters[i] + '.</span>' +
          '  <span>' + opt + '</span>' +
          '</button>'
        );
      }).join('');

      var savedHeader = saved
        ? (saved.isCorrect ? '✓ Chính xác!' : '✗ Chưa chính xác — Đáp án đúng: ' + corrArr.map(function (k) { return letters[k]; }).join(', '))
        : '';

      bodyHtml =
        '<div class="mcq-options" id="opts-' + m.id + '">' + optsHtml + '</div>' +
        (isMulti ? '<div style="margin-top:8px"><button class="btn btn-sm btn-primary" data-check-multi="' + m.id + '">Kiểm tra (Chọn nhiều đáp án)</button></div>' : '') +
        '<div class="mcq-feedback ' + (saved ? '' : 'hidden') + '" id="fb-' + m.id + '">' +
        (saved ? buildFeedbackInner(m, savedHeader, !!saved.isCorrect) : '') +
        '</div>';
    }

    return (
      '<div class="mcq-card" id="card-' + m.id + '">' +
      '  <div class="mcq-meta">' +
      '    <span class="badge badge-primary">' + (idxLabel || m.id) + '</span>' +
      '    <span class="badge badge-accent">Ch.' + m.chapter + ' (' + m.sectionId + ')</span>' +
      (m.type === 'multi' ? '<span class="badge badge-purple">Nhiều đáp án</span>' : (m.type === 'short' ? '<span class="badge badge-warn">Trả lời ngắn</span>' : '')) +
      srcBadges +
      (m.pdfErrataNote ? '<span class="badge badge-danger">Đính chính PDF</span>' : '') +
      '    <button class="btn btn-sm" style="margin-left:auto" data-bm-mcq="' + m.id + '">' + (isBookmarked ? '★ Đã lưu' : '☆ Lưu') + '</button>' +
      '  </div>' +
      '  <div class="mcq-prompt">' + m.prompt + '</div>' +
      (m.diagram ? VIZ.renderDiagram(m.diagram) : '') +
      bodyHtml +
      '</div>'
    );
  }

  function bindMcqEvents(container) {
    if (!container) return;
    var letters = ['A', 'B', 'C', 'D', 'E'];

    container.querySelectorAll('[data-mcq-id]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var id = btn.getAttribute('data-mcq-id');
        var optIdx = parseInt(btn.getAttribute('data-opt-idx'), 10);
        var isMulti = btn.getAttribute('data-multi') === '1';
        var m = DATA._mcqMap[id];
        if (!m) return;

        if (isMulti) {
          btn.classList.toggle('selected');
          var keySpan = btn.querySelector('.opt-key');
          if (keySpan) {
            keySpan.textContent = (btn.classList.contains('selected') ? '☑ ' : '☐ ') + letters[optIdx] + '.';
          }
          return;
        }

        // Single choice instant check
        var isOk = optIdx === m.correct;
        state.mcqAnswers[id] = { chosen: optIdx, isCorrect: isOk };
        saveState();

        var wrap = document.getElementById('opts-' + id) || btn.parentElement;
        wrap.querySelectorAll('.mcq-option').forEach(function (o) {
          var oi = parseInt(o.getAttribute('data-opt-idx'), 10);
          o.classList.remove('correct', 'wrong', 'selected');
          if (oi === m.correct) o.classList.add('correct');
          else if (oi === optIdx) o.classList.add('wrong');
        });
        var fb = document.getElementById('fb-' + id) || btn.closest('.mcq-card').querySelector('.mcq-feedback');
        if (fb) {
          fb.classList.remove('hidden');
          fb.innerHTML = buildFeedbackInner(m, isOk ? '✓ Chính xác!' : '✗ Chưa chính xác — Đáp án đúng: ' + letters[m.correct], isOk);
          MATH.renderMath(fb);
        }
      });
    });

    container.querySelectorAll('[data-check-multi]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var id = btn.getAttribute('data-check-multi');
        var m = DATA._mcqMap[id];
        if (!m) return;
        var card = btn.closest('.mcq-card');
        var chosen = [];
        card.querySelectorAll('.mcq-option.selected').forEach(function (o) {
          chosen.push(parseInt(o.getAttribute('data-opt-idx'), 10));
        });
        chosen.sort(function (a, b) { return a - b; });
        var corr = (Array.isArray(m.correct) ? m.correct : [m.correct]).slice().sort(function (a, b) { return a - b; });
        var isOk = chosen.length === corr.length && chosen.every(function (v, idx) { return v === corr[idx]; });
        state.mcqAnswers[id] = { chosen: chosen, isCorrect: isOk };
        saveState();

        card.querySelectorAll('.mcq-option').forEach(function (o) {
          var oi = parseInt(o.getAttribute('data-opt-idx'), 10);
          o.classList.remove('correct', 'wrong');
          if (corr.indexOf(oi) !== -1) o.classList.add('correct');
          else if (chosen.indexOf(oi) !== -1) o.classList.add('wrong');
        });
        var fb = card.querySelector('.mcq-feedback');
        if (fb) {
          fb.classList.remove('hidden');
          fb.innerHTML = buildFeedbackInner(m, isOk ? '✓ Chính xác!' : '✗ Chưa chính xác — Đáp án đúng: ' + corr.map(function (k) { return letters[k]; }).join(', '), isOk);
          MATH.renderMath(fb);
        }
      });
    });

    container.querySelectorAll('[data-short-reveal]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var id = btn.getAttribute('data-short-reveal');
        var fb = btn.closest('.mcq-card').querySelector('.mcq-feedback');
        if (fb) {
          fb.classList.toggle('hidden');
          state.mcqAnswers[id] = { chosen: 'revealed', isCorrect: true };
          saveState();
          MATH.renderMath(fb);
        }
      });
    });

    container.querySelectorAll('[data-bm-mcq]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var id = btn.getAttribute('data-bm-mcq');
        state.mcqBookmarks[id] = !state.mcqBookmarks[id];
        saveState();
        btn.textContent = state.mcqBookmarks[id] ? '★ Đã lưu' : '☆ Lưu';
      });
    });
  }

  /* -------------------------------------------------------
     Reusable Essay Card Renderer & Binder
     ------------------------------------------------------- */
  function buildEssayHtml(es) {
    var isMastered = !!state.masteredEssays[es.id];
    var typeObj = DATA.meta.problemTypes.find(function (t) { return t.id === es.typeId; });
    var jumpBtn = es.sectionId
      ? '<button type="button" class="fb-jump-btn" data-jump-ch="' + es.chapter + '" data-jump-sec="' + escHtml(es.sectionId) + '">📖 Xem lý thuyết Mục ' + escHtml(es.sectionId) + '</button>'
      : '';
    var hasStructured = es.approach || es.generalMethod || (es.solutionDiagrams && es.solutionDiagrams.length);
    var hasFig = !!(es.diagram || (es.solutionDiagrams && es.solutionDiagrams.length));
    var figBlockHtml = (es.solutionDiagrams && es.solutionDiagrams.length)
      ? '<div class="es-block es-figures"><span class="es-block-title">🖼️ Hình minh họa &amp; Đồ thị lời giải</span><div class="es-fig-mount" data-es-figs="' + escHtml(es.id) + '"></div></div>'
      : '';
    var solInnerHtml = '';
    if (hasStructured) {
      solInnerHtml =
        '<div class="es-sol-grid">' +
        (es.approach ? '<div class="es-block es-approach"><span class="es-block-title">🧭 Hướng làm &amp; Phân tích đề bài</span>' + es.approach + '</div>' : '') +
        '<div class="es-block es-steps"><span class="es-block-title">📝 Lời giải chi tiết từng bước</span>' + es.solutionHtml + '</div>' +
        figBlockHtml +
        (es.generalMethod ? '<div class="es-block es-general"><span class="es-block-title">📐 Cách giải chung khi gặp dạng bài này</span>' + es.generalMethod + '</div>' : '') +
        '</div>';
    } else {
      solInnerHtml = '<div class="es-block es-steps">' + es.solutionHtml + '</div>';
    }

    return (
      '<div class="card" id="essay-' + es.id + '">' +
      '  <div class="card-header">' +
      '    <div>' +
      '      <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:6px">' +
      '        <span class="badge badge-primary">' + escHtml(es.source) + '</span>' +
      '        <span class="badge badge-accent">Ch.' + es.chapter + ' (' + es.sectionId + ')</span>' +
      (typeObj ? '<span class="badge badge-purple">' + escHtml(typeObj.name.split(':')[0]) + '</span>' : '') +
      (hasFig ? '<span class="badge badge-fig">🖼️ Hình minh họa</span>' : '') +
      '      </div>' +
      '      <h3 style="margin:0;font-size:16px">' + es.title + '</h3>' +
      '    </div>' +
      '    <button class="btn btn-sm ' + (isMastered ? 'btn-success' : '') + '" data-master-es="' + es.id + '">' +
      (isMastered ? '✓ Đã thành thạo' : 'Đánh dấu thành thạo') +
      '    </button>' +
      '  </div>' +
      '  <div style="margin:8px 0 12px">' + es.prompt + '</div>' +
      (es.diagram ? VIZ.renderDiagram(es.diagram) : '') +
      '  <div style="display:flex;flex-wrap:wrap;gap:8px">' +
      (es.hint ? '<button class="btn btn-sm" data-toggle-hint="' + es.id + '">💡 Gợi ý</button>' : '') +
      '    <button class="btn btn-sm btn-primary" data-toggle-sol="' + es.id + '">📝 Xem lời giải &amp; cách giải chung</button>' +
      '  </div>' +
      (es.hint ? '<div class="callout hidden" id="hint-' + es.id + '" style="margin-top:10px"><strong>Gợi ý:</strong> ' + es.hint + '</div>' : '') +
      '  <div class="es-sol-panel hidden" id="sol-' + es.id + '">' +
      '    <div class="es-sol-header"><span class="es-sol-title">Hướng dẫn giải chi tiết &amp; Phương pháp tổng quát</span>' + jumpBtn + '</div>' +
      solInnerHtml +
      '  </div>' +
      '</div>'
    );
  }

  function bindEssayEvents(container) {
    if (!container) return;
    container.querySelectorAll('[data-toggle-hint]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var box = btn.closest('.card').querySelector('#hint-' + btn.getAttribute('data-toggle-hint'));
        if (box) { box.classList.toggle('hidden'); MATH.renderMath(box); }
      });
    });
    container.querySelectorAll('[data-toggle-sol]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var esId = btn.getAttribute('data-toggle-sol');
        var box = btn.closest('.card').querySelector('#sol-' + esId);
        if (box) {
          box.classList.toggle('hidden');
          var isOpen = !box.classList.contains('hidden');
          btn.textContent = isOpen ? '▲ Ẩn lời giải' : '📝 Xem lời giải & cách giải chung';
          if (isOpen) {
            var figMount = box.querySelector('[data-es-figs]');
            if (figMount && !figMount.dataset.rendered) {
              var esObj = DATA._essayMap ? DATA._essayMap[esId] : DATA.essays.find(function (x) { return x.id === esId; });
              if (esObj && esObj.solutionDiagrams && esObj.solutionDiagrams.length) {
                figMount.innerHTML = esObj.solutionDiagrams.map(VIZ.renderDiagram).join('');
              }
              figMount.dataset.rendered = '1';
            }
            MATH.renderMath(box);
          }
        }
      });
    });
    container.querySelectorAll('[data-master-es]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var id = btn.getAttribute('data-master-es');
        state.masteredEssays[id] = !state.masteredEssays[id];
        saveState();
        btn.classList.toggle('btn-success', !!state.masteredEssays[id]);
        btn.textContent = state.masteredEssays[id] ? '✓ Đã thành thạo' : 'Đánh dấu thành thạo';
        renderSidebar();
      });
    });
  }

  /* -------------------------------------------------------
     Chapters View (Detailed Theory + Embedded Practice per Subsection)
     ------------------------------------------------------- */
  function renderChapters(root) {
    var ch = DATA.chapters.find(function (c) { return c.id === state.activeChapter; }) || DATA.chapters[0];
    var prevCh = DATA.chapters.find(function (c) { return c.id === ch.id - 1; });
    var nextCh = DATA.chapters.find(function (c) { return c.id === ch.id + 1; });

    var subsHtml = ch.subsections.map(function (sub) {
      var isDone = !!state.readSections[sub.id];
      var linkedEssays = DATA.essays.filter(function (e) { return e.sectionId === sub.id; });
      var linkedMcqs = DATA.mcqs.filter(function (m) { return m.sectionId === sub.id; });
      var totalLinked = linkedEssays.length + linkedMcqs.length;

      var linkedInner = '';
      if (totalLinked > 0) {
        var esList = linkedEssays.map(buildEssayHtml).join('');
        var mcqList = linkedMcqs.map(function (m, i) { return buildMcqHtml(m, 'Câu liên quan #' + (i + 1)); }).join('');
        linkedInner =
          '<details class="linked-practice">' +
          '  <summary class="linked-practice-summary">' +
          '    <span>🎯 Bài tập &amp; Câu hỏi liên quan mục ' + sub.id + ' (' + linkedEssays.length + ' tự luận, ' + linkedMcqs.length + ' trắc nghiệm)</span>' +
          '    <span>Nhấn để mở/thu gọn ▾</span>' +
          '  </summary>' +
          '  <div class="linked-practice-body">' +
          (linkedEssays.length ? '<h4 style="margin:0 0 10px">Bài tập tự luận áp dụng</h4>' + esList : '') +
          (linkedMcqs.length ? '<h4 style="margin:12px 0 10px">Câu hỏi trắc nghiệm kiểm tra nhanh</h4>' + mcqList : '') +
          '  </div>' +
          '</details>';
      }

      return (
        '<section class="subsection-card" id="sub-' + sub.id + '">' +
        '  <div class="subsection-title-row">' +
        '    <h2>' + sub.title + '</h2>' +
        '    <button class="btn btn-sm ' + (isDone ? 'btn-success' : '') + '" data-toggle-read="' + sub.id + '">' +
        (isDone ? '✓ Đã học' : 'Đánh dấu đã học') +
        '    </button>' +
        '  </div>' +
        '  <p style="font-size:13.5px;color:var(--text-soft);margin-top:0"><em>Tóm tắt: ' + sub.summary + '</em></p>' +
        '  <div class="theory-body">' + sub.contentHtml + '</div>' +
        (sub.visualizerId ? '<div id="viz-mount-' + sub.id + '" data-viz="' + sub.visualizerId + '"></div>' : '') +
        linkedInner +
        '</section>'
      );
    }).join('');

    root.innerHTML =
      '<div class="chapter-hero">' +
      '  <span class="badge badge-primary">Chương ' + ch.id + ' / ' + DATA.chapters.length + '</span>' +
      '  <h1>' + escHtml(ch.title) + '</h1>' +
      '  <p style="margin:0;color:var(--text-muted)">' + escHtml(ch.description) + '</p>' +
      '</div>' +
      subsHtml +
      '<div style="display:flex;justify-content:space-between;gap:12px;margin-top:24px">' +
      (prevCh ? '<button class="btn" id="btn-prev-ch">← ' + escHtml(prevCh.title) + '</button>' : '<span></span>') +
      (nextCh ? '<button class="btn btn-primary" id="btn-next-ch">' + escHtml(nextCh.title) + ' →</button>' : '<span></span>') +
      '</div>';

    // Mount interactive visualizers
    root.querySelectorAll('[data-viz]').forEach(function (mountEl) {
      VIZ.mountVisualizer(mountEl.getAttribute('data-viz'), mountEl);
    });

    root.querySelectorAll('[data-toggle-read]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var sid = btn.getAttribute('data-toggle-read');
        state.readSections[sid] = !state.readSections[sid];
        saveState();
        btn.classList.toggle('btn-success', !!state.readSections[sid]);
        btn.textContent = state.readSections[sid] ? '✓ Đã học' : 'Đánh dấu đã học';
        renderSidebar();
      });
    });

    bindEssayEvents(root);
    bindMcqEvents(root);

    var pBtn = document.getElementById('btn-prev-ch');
    var nBtn = document.getElementById('btn-next-ch');
    if (pBtn && prevCh) pBtn.addEventListener('click', function () { navigate('chapters', { chapter: prevCh.id }); });
    if (nBtn && nextCh) nBtn.addEventListener('click', function () { navigate('chapters', { chapter: nextCh.id }); });
  }

  /* -------------------------------------------------------
     MCQ Bank View
     ------------------------------------------------------- */
  function renderMcqBank(root) {
    var f = state.mcqFilter;
    var filtered = DATA.mcqs.filter(function (m) {
      if (f.chapter !== 'all' && m.chapter !== parseInt(f.chapter, 10)) return false;
      if (f.source !== 'all' && (m.sources || []).indexOf(f.source) === -1) return false;
      if (f.type !== 'all' && m.type !== f.type) return false;
      if (f.status === 'unanswered' && state.mcqAnswers[m.id]) return false;
      if (f.status === 'wrong' && (!state.mcqAnswers[m.id] || state.mcqAnswers[m.id].isCorrect)) return false;
      if (f.status === 'bookmarked' && !state.mcqBookmarks[m.id]) return false;
      if (f.q) {
        var kw = f.q.toLowerCase();
        var hay = (m.prompt + ' ' + (m.options || []).join(' ') + ' ' + (m.explanation || '') + ' ' + (m.basis || '') + ' ' + (m.method || '') + ' ' + (m.why || '')).toLowerCase();
        if (hay.indexOf(kw) === -1) return false;
      }
      return true;
    });

    var sourceOpts = '<option value="all">Tất cả nguồn tài liệu</option>' +
      DATA.meta.sources.map(function (s) {
        return '<option value="' + escHtml(s) + '" ' + (f.source === s ? 'selected' : '') + '>' + escHtml(s) + '</option>';
      }).join('');

    var chOpts = '<option value="all">Tất cả 12 chương</option>' +
      DATA.chapters.map(function (c) {
        return '<option value="' + c.id + '" ' + (String(f.chapter) === String(c.id) ? 'selected' : '') + '>Chương ' + c.id + '</option>';
      }).join('');

    var cardsHtml = filtered.slice(0, 60).map(function (m, i) {
      return buildMcqHtml(m, 'Câu ' + (i + 1) + '/' + filtered.length);
    }).join('');
    if (!filtered.length) {
      cardsHtml = '<div class="card">Không tìm thấy câu hỏi nào khớp bộ lọc.</div>';
    } else if (filtered.length > 60) {
      cardsHtml += '<div class="card" style="text-align:center"><button class="btn btn-primary" id="btn-show-all-mcq">Hiển thị tất cả ' + filtered.length + ' câu</button></div>';
    }

    root.innerHTML =
      '<div class="chapter-hero">' +
      '  <span class="badge badge-primary">Ngân hàng Trắc nghiệm &amp; Trả lời ngắn đã kiểm chứng toán học</span>' +
      '  <h1>Tổng hợp ' + DATA.mcqs.length + ' câu hỏi Trắc nghiệm (2021–2025)</h1>' +
      '  <p style="margin:0;color:var(--text-muted)">Đã gộp câu trùng lặp giữa Giáo trình, Quiz 2025.1, Đề Ôn tập và toàn bộ 9 đề thi Giữa kỳ / Cuối kỳ, gắn nhãn từng nguồn xuất hiện.</p>' +
      '</div>' +
      '<div class="filter-bar">' +
      '  <select id="f-mcq-ch">' + chOpts + '</select>' +
      '  <select id="f-mcq-src">' + sourceOpts + '</select>' +
      '  <select id="f-mcq-type">' +
      '    <option value="all"' + (f.type === 'all' ? ' selected' : '') + '>Mọi dạng câu</option>' +
      '    <option value="single"' + (f.type === 'single' ? ' selected' : '') + '>Chọn 1 đáp án</option>' +
      '    <option value="multi"' + (f.type === 'multi' ? ' selected' : '') + '>Chọn nhiều đáp án</option>' +
      '    <option value="short"' + (f.type === 'short' ? ' selected' : '') + '>Trả lời ngắn</option>' +
      '  </select>' +
      '  <select id="f-mcq-st">' +
      '    <option value="all"' + (f.status === 'all' ? ' selected' : '') + '>Mọi trạng thái</option>' +
      '    <option value="unanswered"' + (f.status === 'unanswered' ? ' selected' : '') + '>Chưa làm</option>' +
      '    <option value="wrong"' + (f.status === 'wrong' ? ' selected' : '') + '>Câu làm sai</option>' +
      '    <option value="bookmarked"' + (f.status === 'bookmarked' ? ' selected' : '') + '>Câu đã lưu ★</option>' +
      '  </select>' +
      '  <input id="f-mcq-q" type="search" value="' + escHtml(f.q) + '" placeholder="Lọc từ khóa..." style="flex:1;min-width:160px">' +
      '  <span class="badge badge-primary">' + filtered.length + ' câu</span>' +
      '  <button class="btn btn-sm" id="btn-reset-mcq">Đặt lại</button>' +
      '</div>' +
      '<div id="mcq-list-wrap">' + cardsHtml + '</div>';

    var wrap = document.getElementById('mcq-list-wrap');
    bindMcqEvents(wrap);

    function applyFilter() {
      state.mcqFilter = {
        chapter: document.getElementById('f-mcq-ch').value,
        source: document.getElementById('f-mcq-src').value,
        type: document.getElementById('f-mcq-type').value,
        status: document.getElementById('f-mcq-st').value,
        q: document.getElementById('f-mcq-q').value.trim()
      };
      saveState();
      renderMcqBank(root);
      MATH.renderMath(root);
    }

    ['f-mcq-ch', 'f-mcq-src', 'f-mcq-type', 'f-mcq-st'].forEach(function (id) {
      document.getElementById(id).addEventListener('change', applyFilter);
    });
    document.getElementById('f-mcq-q').addEventListener('input', function () {
      clearTimeout(window._mcqSearchT);
      window._mcqSearchT = setTimeout(applyFilter, 220);
    });
    document.getElementById('btn-reset-mcq').addEventListener('click', function () {
      state.mcqFilter = { chapter: 'all', source: 'all', type: 'all', status: 'all', q: '' };
      saveState();
      renderMcqBank(root);
      MATH.renderMath(root);
    });
    var showAllBtn = document.getElementById('btn-show-all-mcq');
    if (showAllBtn) {
      showAllBtn.addEventListener('click', function () {
        wrap.innerHTML = filtered.map(function (m, i) { return buildMcqHtml(m, 'Câu ' + (i + 1) + '/' + filtered.length); }).join('');
        bindMcqEvents(wrap);
        MATH.renderMath(wrap);
      });
    }
  }

  /* -------------------------------------------------------
     Mock Exam View
     ------------------------------------------------------- */
  function stopMockTimer() {
    if (mockTimerHandle) {
      clearInterval(mockTimerHandle);
      mockTimerHandle = null;
    }
  }

  function renderMock(root) {
    if (!activeMock) {
      var histHtml = state.mockHistory.length
        ? state.mockHistory.slice(-6).reverse().map(function (h) {
            return '<tr><td>' + escHtml(h.date) + '</td><td>' + h.score + '/' + h.total + ' (' + Math.round((h.score / h.total) * 100) + '%)</td><td>' + escHtml(h.scope) + '</td></tr>';
          }).join('')
        : '<tr><td colspan="3" style="color:var(--text-soft)">Chưa có lịch sử thi thử.</td></tr>';

      root.innerHTML =
        '<div class="chapter-hero">' +
        '  <span class="badge badge-primary">Chế độ Thi thử Cuối kì / Giữa kì</span>' +
        '  <h1>Phòng Thi thử Trắc nghiệm Tính giờ</h1>' +
        '  <p style="margin:0;color:var(--text-muted)">Trộn ngẫu nhiên câu hỏi từ ngân hàng đã kiểm chứng, tính giờ làm bài và chấm điểm chi tiết theo từng chương.</p>' +
        '</div>' +
        '<div class="grid-2">' +
        '  <div class="card">' +
        '    <h3 style="margin-top:0">Cấu hình đề thi thử</h3>' +
        '    <div style="display:flex;flex-direction:column;gap:12px">' +
        '      <label>Số câu hỏi: <select id="mock-count">' +
        '        <option value="15">15 câu (20 phút)</option>' +
        '        <option value="25">25 câu (30 phút)</option>' +
        '        <option value="35" selected>35 câu chuẩn Cuối kì (45 phút)</option>' +
        '      </select></label>' +
        '      <label>Phạm vi kiến thức: <select id="mock-scope">' +
        '        <option value="all" selected>Toàn bộ Chương 1–12 (Đề Cuối kì)</option>' +
        '        <option value="gk1">Giữa kì 1 (Chương 1–6)</option>' +
        '        <option value="gk2">Giữa kì 2 (Chương 7–12)</option>' +
        '        <option value="exams">Chỉ trích từ Đề thi các kì trước</option>' +
        '        <option value="extra">Bộ 60 câu Tự luyện nâng cao (Ch.1–12)</option>' +
        '      </select></label>' +
        '      <button class="btn btn-primary" id="btn-start-mock">🚀 Bắt đầu làm bài</button>' +
        '    </div>' +
        '  </div>' +
        '  <div class="card">' +
        '    <h3 style="margin-top:0">Lịch sử làm bài gần đây</h3>' +
        '    <table class="data-table"><thead><tr><th>Thời gian</th><th>Điểm</th><th>Phạm vi</th></tr></thead><tbody>' + histHtml + '</tbody></table>' +
        '  </div>' +
        '</div>';

      document.getElementById('btn-start-mock').addEventListener('click', function () {
        var cnt = parseInt(document.getElementById('mock-count').value, 10);
        var scope = document.getElementById('mock-scope').value;
        var pool = DATA.mcqs.filter(function (m) {
          if (m.type === 'short') return false;
          if (scope === 'gk1') return m.chapter >= 1 && m.chapter <= 6;
          if (scope === 'gk2') return m.chapter >= 7 && m.chapter <= 12;
          if (scope === 'exams') return (m.sources || []).some(function (s) { return s.indexOf('CK') === 0 || s.indexOf('GK') === 0 || s.indexOf('Chữa đề') === 0; });
          if (scope === 'extra') return (m.sources || []).indexOf('Tự luyện nâng cao (Mới)') !== -1;
          return true;
        });
        // Fisher-Yates shuffle
        var arr = pool.slice();
        for (var i = arr.length - 1; i > 0; i--) {
          var j = Math.floor(Math.random() * (i + 1));
          var tmp = arr[i]; arr[i] = arr[j]; arr[j] = tmp;
        }
        var picked = arr.slice(0, Math.min(cnt, arr.length));
        activeMock = {
          questions: picked,
          answers: {},
          submitted: false,
          secondsLeft: cnt === 15 ? 1200 : (cnt === 25 ? 1800 : 2700),
          scopeLabel: document.getElementById('mock-scope').selectedOptions[0].textContent
        };
        stopMockTimer();
        mockTimerHandle = setInterval(function () {
          if (!activeMock || activeMock.submitted) { stopMockTimer(); return; }
          activeMock.secondsLeft--;
          var tEl = document.getElementById('mock-timer');
          if (tEl) {
            var mm = String(Math.floor(activeMock.secondsLeft / 60)).padStart(2, '0');
            var ss = String(activeMock.secondsLeft % 60).padStart(2, '0');
            tEl.textContent = mm + ':' + ss;
          }
          if (activeMock.secondsLeft <= 0) {
            gradeMock();
          }
        }, 1000);
        renderMock(root);
        MATH.renderMath(root);
      });
      return;
    }

    function gradeMock() {
      stopMockTimer();
      activeMock.submitted = true;
      var score = 0;
      activeMock.questions.forEach(function (m) {
        var ans = activeMock.answers[m.id] || [];
        var corr = Array.isArray(m.correct) ? m.correct : [m.correct];
        var ok = ans.length === corr.length && ans.slice().sort().every(function (v, idx) { return v === corr.slice().sort()[idx]; });
        if (ok) score++;
        state.mcqAnswers[m.id] = { chosen: Array.isArray(m.correct) ? ans : ans[0], isCorrect: ok };
      });
      state.mockHistory.push({
        date: new Date().toLocaleString('vi-VN'),
        score: score,
        total: activeMock.questions.length,
        scope: activeMock.scopeLabel
      });
      saveState();
      renderMock(root);
      MATH.renderMath(root);
    }

    var letters = ['A', 'B', 'C', 'D', 'E'];
    var mm = String(Math.floor(activeMock.secondsLeft / 60)).padStart(2, '0');
    var ss = String(activeMock.secondsLeft % 60).padStart(2, '0');

    var summaryBanner = '';
    if (activeMock.submitted) {
      var correctCount = 0;
      var byCh = {};
      activeMock.questions.forEach(function (m) {
        if (!byCh[m.chapter]) byCh[m.chapter] = { right: 0, total: 0 };
        byCh[m.chapter].total++;
        var ans = activeMock.answers[m.id] || [];
        var corr = Array.isArray(m.correct) ? m.correct : [m.correct];
        if (ans.length === corr.length && ans.slice().sort().every(function (v, i) { return v === corr.slice().sort()[i]; })) {
          correctCount++;
          byCh[m.chapter].right++;
        }
      });
      var chBreakdown = Object.keys(byCh).sort(function (a, b) { return a - b; }).map(function (c) {
        return '<span class="badge badge-primary">Ch.' + c + ': ' + byCh[c].right + '/' + byCh[c].total + '</span>';
      }).join(' ');
      summaryBanner =
        '<div class="card" style="border-left:5px solid var(--success)">' +
        '  <h2 style="margin:0 0 8px">Kết quả: ' + correctCount + ' / ' + activeMock.questions.length + ' câu (' + Math.round((correctCount / activeMock.questions.length) * 100) + '%)</h2>' +
        '  <div style="display:flex;flex-wrap:wrap;gap:6px">' + chBreakdown + '</div>' +
        '</div>';
    }

    var qHtml = activeMock.questions.map(function (m, idx) {
      var isMulti = m.type === 'multi';
      var chosen = activeMock.answers[m.id] || [];
      var corr = Array.isArray(m.correct) ? m.correct : [m.correct];
      var opts = m.options.map(function (opt, i) {
        var cls = 'mcq-option';
        if (activeMock.submitted) {
          if (corr.indexOf(i) !== -1) cls += ' correct';
          else if (chosen.indexOf(i) !== -1) cls += ' wrong';
        } else if (chosen.indexOf(i) !== -1) {
          cls += ' selected';
        }
        return (
          '<button type="button" class="' + cls + '" data-mock-q="' + m.id + '" data-mock-opt="' + i + '">' +
          '  <span class="opt-key">' + letters[i] + '.</span><span>' + opt + '</span>' +
          '</button>'
        );
      }).join('');

      return (
        '<div class="mcq-card">' +
        '  <div class="mcq-meta"><span class="badge badge-primary">Câu ' + (idx + 1) + '</span><span class="badge badge-accent">Ch.' + m.chapter + '</span>' +
        (isMulti ? '<span class="badge badge-purple">Chọn nhiều</span>' : '') + '</div>' +
        '  <div class="mcq-prompt">' + m.prompt + '</div>' +
        (m.diagram ? VIZ.renderDiagram(m.diagram) : '') +
        '  <div class="mcq-options">' + opts + '</div>' +
        (activeMock.submitted ? '<div class="mcq-feedback">' + buildFeedbackInner(
          m,
          (chosen.length === corr.length && chosen.slice().sort().every(function (v, idx) { return v === corr.slice().sort()[idx]; }))
            ? '✓ Chính xác! — Đáp án: ' + corr.map(function (k) { return letters[k]; }).join(', ')
            : '✗ Chưa chính xác — Đáp án đúng: ' + corr.map(function (k) { return letters[k]; }).join(', '),
          chosen.length === corr.length && chosen.slice().sort().every(function (v, idx) { return v === corr.slice().sort()[idx]; })
        ) + '</div>' : '') +
        '</div>'
      );
    }).join('');

    root.innerHTML =
      '<div class="filter-bar" style="position:sticky;top:72px;z-index:20">' +
      '  <strong>' + escHtml(activeMock.scopeLabel) + ' (' + activeMock.questions.length + ' câu)</strong>' +
      '  <span class="badge badge-warn" style="font-size:14px">⏱️ <span id="mock-timer">' + mm + ':' + ss + '</span></span>' +
      '  <div style="margin-left:auto;display:flex;gap:8px">' +
      (!activeMock.submitted ? '<button class="btn btn-primary" id="btn-submit-mock">Nộp bài &amp; Chấm điểm</button>' : '') +
      '    <button class="btn" id="btn-exit-mock">' + (activeMock.submitted ? 'Làm đề mới' : 'Thoát') + '</button>' +
      '  </div>' +
      '</div>' +
      summaryBanner +
      qHtml;

    if (!activeMock.submitted) {
      root.querySelectorAll('[data-mock-q]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var qid = btn.getAttribute('data-mock-q');
          var oi = parseInt(btn.getAttribute('data-mock-opt'), 10);
          var m = activeMock.questions.find(function (x) { return x.id === qid; });
          if (!m) return;
          if (m.type === 'multi') {
            var cur = activeMock.answers[qid] || [];
            var pos = cur.indexOf(oi);
            if (pos === -1) cur.push(oi); else cur.splice(pos, 1);
            activeMock.answers[qid] = cur;
          } else {
            activeMock.answers[qid] = [oi];
          }
          btn.parentElement.querySelectorAll('.mcq-option').forEach(function (o) {
            var idx = parseInt(o.getAttribute('data-mock-opt'), 10);
            o.classList.toggle('selected', (activeMock.answers[qid] || []).indexOf(idx) !== -1);
          });
        });
      });
      document.getElementById('btn-submit-mock').addEventListener('click', gradeMock);
    }
    document.getElementById('btn-exit-mock').addEventListener('click', function () {
      stopMockTimer();
      activeMock = null;
      renderMock(root);
    });
  }

  /* -------------------------------------------------------
     Essays & Past Exams View
     ------------------------------------------------------- */
  function renderEssays(root) {
    var f = state.essayFilter;
    var filtered = DATA.essays.filter(function (e) {
      if (f.chapter !== 'all' && e.chapter !== parseInt(f.chapter, 10)) return false;
      if (f.source !== 'all' && e.source !== f.source) return false;
      if (f.type !== 'all' && e.typeId !== parseInt(f.type, 10)) return false;
      if (f.q) {
        var kw = f.q.toLowerCase();
        var hay = (e.title + ' ' + e.prompt + ' ' + (e.approach || '') + ' ' + e.solutionHtml + ' ' + (e.generalMethod || '')).toLowerCase();
        if (hay.indexOf(kw) === -1) return false;
      }
      return true;
    });

    var essaySources = [];
    DATA.essays.forEach(function (e) { if (essaySources.indexOf(e.source) === -1) essaySources.push(e.source); });

    var groupedHtml = '';
    if (f.mode === 'type') {
      DATA.meta.problemTypes.forEach(function (tp) {
        var list = filtered.filter(function (e) { return e.typeId === tp.id; });
        if (!list.length) return;
        var openAttr = String(f.type) === String(tp.id) ? ' open' : '';
        groupedHtml += '<h2 style="margin:22px 0 10px;font-size:18px;color:var(--primary)">' + escHtml(tp.name) + ' (' + list.length + ' bài)</h2>';
        if (tp.generalMethodHtml) {
          groupedHtml +=
            '<details class="type-playbook"' + openAttr + '>' +
            '  <summary class="type-playbook-summary">' +
            '    <span>📘 Phương pháp giải chung — ' + escHtml(tp.name.split(':')[0]) + ' (Quy trình chuẩn &amp; các bẫy hay gặp)</span>' +
            '    <span>Nhấn để mở/thu gọn ▾</span>' +
            '  </summary>' +
            '  <div class="type-playbook-body">' + tp.generalMethodHtml + '</div>' +
            '</details>';
        }
        groupedHtml += list.map(buildEssayHtml).join('');
      });
    } else {
      DATA.chapters.forEach(function (ch) {
        var list = filtered.filter(function (e) { return e.chapter === ch.id; });
        if (!list.length) return;
        groupedHtml += '<h2 style="margin:22px 0 10px;font-size:18px;color:var(--primary)">' + escHtml(ch.title) + ' (' + list.length + ' bài)</h2>';
        groupedHtml += list.map(buildEssayHtml).join('');
      });
    }
    if (!groupedHtml) groupedHtml = '<div class="card">Không có bài tự luận nào khớp bộ lọc.</div>';

    var figTotal = DATA.essays.filter(function (e) { return !!(e.diagram || (e.solutionDiagrams && e.solutionDiagrams.length)); }).length;
    root.innerHTML =
      '<div class="chapter-hero">' +
      '  <span class="badge badge-primary">Tổng hợp ' + DATA.essays.length + ' bài Tự luận &amp; Đề thi các kì • ' + figTotal + ' bài có hình minh họa SVG</span>' +
      '  <h1>Kho Tự luận Có Lời giải Chi tiết (Giáo trình + Ôn tập + Đề thi)</h1>' +
      '  <p style="margin:0;color:var(--text-muted)">Gồm toàn bộ bài tập tự luận Chương 1–12, 23 bài Ôn tập tự luận, đề Ôn tập và toàn bộ bài tự luận đề GK/CK 2023.1, 2023.2, 2024.1 — kèm đồ thị dạng sóng, chòm sao, Voronoi, bộ lọc phối hợp, phổ PSD và biểu đồ mắt.</p>' +
      '</div>' +
      '<div class="filter-bar">' +
      '  <select id="f-es-mode">' +
      '    <option value="type"' + (f.mode === 'type' ? ' selected' : '') + '>Nhóm theo 8 Dạng bài thi</option>' +
      '    <option value="chapter"' + (f.mode === 'chapter' ? ' selected' : '') + '>Nhóm theo Chương 1–12</option>' +
      '  </select>' +
      '  <select id="f-es-src"><option value="all">Tất cả nguồn</option>' +
      essaySources.map(function (s) { return '<option value="' + escHtml(s) + '" ' + (f.source === s ? 'selected' : '') + '>' + escHtml(s) + '</option>'; }).join('') +
      '  </select>' +
      '  <select id="f-es-ch"><option value="all">Tất cả chương</option>' +
      DATA.chapters.map(function (c) { return '<option value="' + c.id + '" ' + (String(f.chapter) === String(c.id) ? 'selected' : '') + '>Chương ' + c.id + '</option>'; }).join('') +
      '  </select>' +
      '  <select id="f-es-type"><option value="all">Tất cả 8 dạng</option>' +
      DATA.meta.problemTypes.map(function (t) { return '<option value="' + t.id + '" ' + (String(f.type) === String(t.id) ? 'selected' : '') + '>' + escHtml(t.name.split(':')[0]) + '</option>'; }).join('') +
      '  </select>' +
      '  <input id="f-es-q" type="search" value="' + escHtml(f.q) + '" placeholder="Tìm bài tự luận..." style="flex:1;min-width:150px">' +
      '  <span class="badge badge-primary">' + filtered.length + ' bài</span>' +
      '</div>' +
      '<div id="essays-wrap">' + groupedHtml + '</div>';

    bindEssayEvents(document.getElementById('essays-wrap'));

    function applyEsFilter() {
      state.essayFilter = {
        mode: document.getElementById('f-es-mode').value,
        source: document.getElementById('f-es-src').value,
        chapter: document.getElementById('f-es-ch').value,
        type: document.getElementById('f-es-type').value,
        q: document.getElementById('f-es-q').value.trim()
      };
      saveState();
      renderEssays(root);
      MATH.renderMath(root);
    }
    ['f-es-mode', 'f-es-src', 'f-es-ch', 'f-es-type'].forEach(function (id) {
      document.getElementById(id).addEventListener('change', applyEsFilter);
    });
    document.getElementById('f-es-q').addEventListener('input', function () {
      clearTimeout(window._esSearchT);
      window._esSearchT = setTimeout(applyEsFilter, 220);
    });
  }

  /* -------------------------------------------------------
     Formulas & Interactive Calculators View
     ------------------------------------------------------- */
  function renderFormulas(root) {
    var fm = DATA.formulas;
    var groupsHtml = fm.groups.map(function (g) {
      var items = g.items.map(function (it) {
        return '<div class="callout formula" style="margin-bottom:10px"><strong>' + it.name + '</strong>' + it.latex + '<div style="font-size:13px;color:var(--text-muted)">' + it.note + '</div></div>';
      }).join('');
      return '<div class="card"><h3 style="margin-top:0;color:var(--primary)">' + g.title + '</h3>' + items + '</div>';
    }).join('');

    var modRows = fm.modulationTable.map(function (r) {
      return '<tr><td><strong>' + r.name + '</strong></td><td>' + r.dim + '</td><td>' + r.k + '</td><td>' + r.bIdeal + '</td><td>' + r.bRrc + '</td><td>' + r.etaIdeal + '</td><td>' + r.ser + '</td><td>' + r.ber + '</td></tr>';
    }).join('');

    var lcRows = fm.lineCodesTable.map(function (r) {
      return '<tr><td><strong>' + r.name + '</strong></td><td>' + r.aStats + '</td><td>' + r.pulse + '</td><td>' + r.psd + '</td><td>' + r.dc + '</td></tr>';
    }).join('');

    var erfcRows = fm.erfcTable.map(function (r) {
      return '<tr><td>' + r.x + '</td><td>' + r.erfc + '</td><td>' + r.qAtSqrt2x + '</td></tr>';
    }).join('');

    var errataRows = fm.errata.map(function (e) {
      return '<tr><td><strong>' + escHtml(e.source) + '</strong></td><td style="color:var(--danger)">' + e.wrong + '</td><td>' + e.right + '</td></tr>';
    }).join('');

    root.innerHTML =
      '<div class="chapter-hero">' +
      '  <span class="badge badge-primary">Tra cứu nhanh &amp; Tính toán thông số</span>' +
      '  <h1>Bảng Công Thức Tổng Hợp, Máy Tính Nhanh &amp; Đính Chính Lỗi PDF</h1>' +
      '  <p style="margin:0;color:var(--text-muted)">Mọi công thức quan trọng từ Chương 1 đến Chương 11, bảng so sánh 8 phương pháp điều chế, 6 mã đường truyền, bảng tra erfc và 4 máy tính tương tác.</p>' +
      '</div>' +
      '<h2 style="font-size:19px">Máy tính Tương tác</h2>' +
      '<div id="calc-mount"></div>' +
      '<h2 style="font-size:19px;margin-top:22px">Bảng Công thức Cốt lõi</h2>' +
      groupsHtml +
      '<div class="card"><h3 style="margin-top:0">So sánh các Phương pháp Điều chế (Ch.10–11)</h3><div class="table-wrap"><table class="data-table"><thead><tr><th>Điều chế</th><th>Số chiều</th><th>Bit/ký hiệu</th><th>$B_{\\mathrm{id}}$</th><th>$B_{\\mathrm{RRC}}$</th><th>$\\eta_{\\mathrm{id}}$ (bps/Hz)</th><th>SER</th><th>BER</th></tr></thead><tbody>' + modRows + '</tbody></table></div></div>' +
      '<div class="card"><h3 style="margin-top:0">6 Mã Đường truyền &amp; Mật độ phổ công suất (Ch.10.4)</h3><div class="table-wrap"><table class="data-table"><thead><tr><th>Mã</th><th>Thống kê $a[n]$</th><th>Xung cơ sở</th><th>$G_s(f)$</th><th>Đặc tính nổi bật</th></tr></thead><tbody>' + lcRows + '</tbody></table></div></div>' +
      '<div class="card"><h3 style="margin-top:0">Bảng tra nhanh $\\mathrm{erfc}(x)$ &amp; $\\frac{1}{2}\\mathrm{erfc}(x)$</h3><div class="table-wrap"><table class="data-table"><thead><tr><th>$x$</th><th>$\\mathrm{erfc}(x)$</th><th>$\\frac{1}{2}\\mathrm{erfc}(x) = Q(\\sqrt{2}x)$</th></tr></thead><tbody>' + erfcRows + '</tbody></table></div></div>' +
      '<div class="card" style="border-left:4px solid var(--danger)"><h3 style="margin-top:0;color:var(--danger)">Danh sách Lỗi sai / Bẫy trong các tài liệu PDF gốc đã đính chính</h3><div class="table-wrap"><table class="data-table"><thead><tr><th>Nguồn tài liệu</th><th>Lỗi trong PDF / Bài làm SV</th><th>Kết quả toán học chính xác</th></tr></thead><tbody>' + errataRows + '</tbody></table></div></div>';

    CALC.renderCalculators(document.getElementById('calc-mount'));
  }

  /* -------------------------------------------------------
     Quick Formula Drawer & Global Search
     ------------------------------------------------------- */
  function initDrawerAndSearch() {
    var drawer = document.getElementById('formula-drawer');
    var backdrop = document.getElementById('drawer-backdrop');
    var drawerBody = document.getElementById('formula-drawer-body');

    function openDrawer() {
      if (!drawerBody.dataset.built) {
        drawerBody.innerHTML = DATA.formulas.groups.map(function (g) {
          return '<h4 style="margin:12px 0 6px;color:var(--primary)">' + g.title + '</h4>' +
            g.items.map(function (it) {
              return '<div class="callout formula" style="padding:8px 10px;margin:6px 0"><strong>' + it.name + '</strong>' + it.latex + '</div>';
            }).join('');
        }).join('');
        drawerBody.dataset.built = '1';
        MATH.renderMath(drawerBody);
      }
      drawer.classList.remove('hidden');
      backdrop.classList.remove('hidden');
    }
    function closeDrawer() {
      drawer.classList.add('hidden');
      backdrop.classList.add('hidden');
    }
    document.getElementById('btn-formula-drawer').addEventListener('click', openDrawer);
    document.getElementById('btn-close-drawer').addEventListener('click', closeDrawer);
    backdrop.addEventListener('click', closeDrawer);

    var sIn = document.getElementById('global-search-input');
    var sDrop = document.getElementById('global-search-results');

    sIn.addEventListener('input', function () {
      var q = sIn.value.trim().toLowerCase();
      if (q.length < 2) { sDrop.classList.add('hidden'); return; }
      var hits = [];
      DATA.chapters.forEach(function (ch) {
        ch.subsections.forEach(function (sub) {
          if ((sub.title + ' ' + sub.summary + ' ' + sub.contentHtml).toLowerCase().indexOf(q) !== -1) {
            hits.push({ kind: 'Lý thuyết Ch.' + ch.id, title: sub.title, action: function () { navigate('chapters', { chapter: ch.id, anchor: sub.id }); } });
          }
        });
      });
      DATA.essays.forEach(function (es) {
        var hay = (es.title + ' ' + es.prompt + ' ' + (es.approach || '') + ' ' + (es.generalMethod || '')).toLowerCase();
        if (hay.indexOf(q) !== -1) {
          hits.push({ kind: 'Tự luận (' + es.source + ')', title: es.title, action: function () { state.essayFilter.q = q; navigate('essays'); } });
        }
      });
      DATA.mcqs.forEach(function (m) {
        var hay = (m.prompt + ' ' + (m.explanation || '') + ' ' + (m.basis || '') + ' ' + (m.method || '') + ' ' + (m.why || '')).toLowerCase();
        if (hay.indexOf(q) !== -1) {
          hits.push({ kind: 'Trắc nghiệm Ch.' + m.chapter, title: m.prompt.replace(/<[^>]+>/g, '').slice(0, 90), action: function () { state.mcqFilter.q = q; navigate('mcq'); } });
        }
      });

      var top = hits.slice(0, 12);
      sDrop.innerHTML = top.length
        ? top.map(function (h, i) {
            return '<div class="search-item" data-hit="' + i + '"><div class="search-item-type">' + escHtml(h.kind) + '</div><div class="search-item-title">' + h.title + '</div></div>';
          }).join('')
        : '<div class="search-item">Không tìm thấy kết quả phù hợp.</div>';
      sDrop.classList.remove('hidden');
      MATH.renderMath(sDrop);
      sDrop.querySelectorAll('[data-hit]').forEach(function (el) {
        el.addEventListener('click', function () {
          var idx = parseInt(el.getAttribute('data-hit'), 10);
          sDrop.classList.add('hidden');
          top[idx].action();
        });
      });
    });

    document.addEventListener('click', function (e) {
      if (!e.target.closest('.search-wrap')) sDrop.classList.add('hidden');
    });
  }

  /* -------------------------------------------------------
     Master Render Loop
     ------------------------------------------------------- */
  function renderAll() {
    applyTheme();
    document.querySelectorAll('.nav-tab').forEach(function (tab) {
      tab.classList.toggle('active', tab.getAttribute('data-view') === state.view);
    });

    renderSidebar();
    var root = document.getElementById('view-root');
    if (state.view === 'dashboard') renderDashboard(root);
    else if (state.view === 'chapters') renderChapters(root);
    else if (state.view === 'mcq') renderMcqBank(root);
    else if (state.view === 'mock') renderMock(root);
    else if (state.view === 'essays') renderEssays(root);
    else if (state.view === 'formulas') renderFormulas(root);

    MATH.renderMath(root);
  }

  document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('.nav-tab').forEach(function (tab) {
      tab.addEventListener('click', function () {
        navigate(tab.getAttribute('data-view'));
      });
    });
    document.getElementById('brand-home').addEventListener('click', function () { navigate('dashboard'); });
    document.getElementById('btn-theme-toggle').addEventListener('click', function () {
      state.theme = state.theme === 'dark' ? 'light' : 'dark';
      saveState();
      renderAll();
    });
    document.getElementById('btn-sidebar-toggle').addEventListener('click', function () {
      document.getElementById('sidebar').classList.toggle('collapsed');
    });
    document.addEventListener('click', function (e) {
      var jumpBtn = e.target.closest('[data-jump-sec]');
      if (!jumpBtn) return;
      var ch = parseInt(jumpBtn.getAttribute('data-jump-ch'), 10);
      var sec = jumpBtn.getAttribute('data-jump-sec');
      if (!isNaN(ch) && sec) {
        navigate('chapters', { chapter: ch, anchor: sec });
      }
    });
    initDrawerAndSearch();
    renderAll();
  });
})();
