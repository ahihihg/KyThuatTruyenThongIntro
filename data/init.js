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
        'CK 2024.1'
      ],
      problemTypes: [
        { id: 1, name: 'Dạng 1: Shannon, Băng thông, Lấy mẫu Nyquist & Số hóa' },
        { id: 2, name: 'Dạng 2: Phân loại tín hiệu (Năng lượng / Công suất) & Phép toán' },
        { id: 3, name: 'Dạng 3: Chùm tín hiệu, Không gian Hamming & Vẽ dạng sóng' },
        { id: 4, name: 'Dạng 4: Thuật toán Gram–Schmidt & Không gian tín hiệu' },
        { id: 5, name: 'Dạng 5: Bộ lọc phối hợp (Matched Filter), Tích chập & Tiêu chuẩn Nyquist ISI' },
        { id: 6, name: 'Dạng 6: Tiêu chuẩn MAP/ML, Miền Voronoi & SER/BER chính xác' },
        { id: 7, name: 'Dạng 7: Gán nhãn Gray, Xác suất lỗi tiệm cận & So sánh điều chế' },
        { id: 8, name: 'Dạng 8: Mật độ phổ công suất (PSD), Mã đường truyền, Hiệu suất phổ & MATLAB' }
      ]
    },
    chapters: [],
    mcqs: [],
    essays: [],
    formulas: null,
    _mcqMap: Object.create(null),
    _essayMap: Object.create(null),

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
    }
  };
})();
