/**
 * search.js
 * Chứa logic tìm kiếm dựa trên cấu trúc dữ liệu dataConfig
 */

const dataConfig = {
  'chinh-tri': [
    { label: 'Tổng số đảng viên', unit: 'người', cite: 25 },
    { label: 'Đảng viên mới kết nạp', unit: 'người', cite: 28 },
    { label: 'Hồ sơ TTHC tiếp nhận', unit: 'hồ sơ', cite: 43 },
    { label: 'Số chi bộ trực thuộc', unit: 'chi bộ', cite: 1 },
    { label: 'Đảng viên nữ', unit: 'người', cite: 3 }
  ],
  'kinh-te': [
    { label: 'Diện tích gieo trồng', unit: 'ha', cite: 56 },
    { label: 'Sản lượng lương thực', unit: 'tấn', cite: 57 },
    { label: 'Thu ngân sách địa bàn', unit: 'đồng', cite: 72 },
    { label: 'Tổng đàn gia súc', unit: 'con', cite: 28 },
    { label: 'Số hộ kinh doanh cá thể', unit: 'hộ', cite: 35 }
  ],
  'van-hoa': [
    { label: 'Tổng số hộ nghèo', unit: 'hộ', cite: 101 },
    { label: 'Tỷ lệ tham gia BHYT', unit: '%', cite: 94 },
    { label: 'Dân số toàn xã', unit: 'người', cite: 43 },
    { label: 'Tổng số học sinh', unit: 'học sinh', cite: 50 },
    { label: 'Số trường học', unit: 'trường', cite: 48 }
  ],
  'an-ninh': [
    { label: 'Số vụ vi phạm ANTT', unit: 'vụ', cite: 114 },
    { label: 'Vụ việc được giải quyết', unit: 'vụ', cite: 123 },
    { label: 'Tổng quân số dân quân', unit: 'người', cite: 65 },
    { label: 'Tai nạn giao thông', unit: 'vụ', cite: 73 }
  ]
};

// Dữ liệu mẫu theo tháng
const duLieuThang = {
  '2026-02': {
    'chinh-tri': {
      'Tổng số đảng viên': 252,
      'Đảng viên mới kết nạp': 2,
      'Hồ sơ TTHC tiếp nhận': 52,
      'Số chi bộ trực thuộc': 12,
      'Đảng viên nữ': 78
    },
    'kinh-te': {
      'Diện tích gieo trồng': 125,
      'Sản lượng lương thực': 580,
      'Thu ngân sách địa bàn': 850000000,
      'Tổng đàn gia súc': 1250,
      'Số hộ kinh doanh cá thể': 87
    },
    'van-hoa': {
      'Tổng số hộ nghèo': 125,
      'Tỷ lệ tham gia BHYT': 96.0,
      'Dân số toàn xã': 4520,
      'Tổng số học sinh': 452,
      'Số trường học': 3
    },
    'an-ninh': {
      'Số vụ vi phạm ANTT': 1,
      'Vụ việc được giải quyết': 1,
      'Tổng quân số dân quân': 80,
      'Tai nạn giao thông': 0
    }
  },
  '2026-01': {
    'chinh-tri': {
      'Tổng số đảng viên': 250,
      'Đảng viên mới kết nạp': 1,
      'Hồ sơ TTHC tiếp nhận': 45,
      'Số chi bộ trực thuộc': 12,
      'Đảng viên nữ': 77
    },
    'kinh-te': {
      'Diện tích gieo trồng': 120,
      'Sản lượng lương thực': 550,
      'Thu ngân sách địa bàn': 800000000,
      'Tổng đàn gia súc': 1230,
      'Số hộ kinh doanh cá thể': 85
    },
    'van-hoa': {
      'Tổng số hộ nghèo': 127,
      'Tỷ lệ tham gia BHYT': 95.5,
      'Dân số toàn xã': 4500,
      'Tổng số học sinh': 450,
      'Số trường học': 3
    },
    'an-ninh': {
      'Số vụ vi phạm ANTT': 2,
      'Vụ việc được giải quyết': 2,
      'Tổng quân số dân quân': 80,
      'Tai nạn giao thông': 1
    }
  }
};

/**
 * Hàm tìm kiếm chỉ tiêu theo từ khóa
 * @param {string} keyword - Từ khóa tìm kiếm (ví dụ: "đảng viên")
 * @returns {Array} - Danh sách các kết quả khớp
 */
function searchInConfig(keyword) {
  if (!keyword) return [];
  
  const results = [];
  const searchLower = keyword.toLowerCase();

  // Duyệt qua từng danh mục (chinh-tri, kinh-te...)
  for (const category in dataConfig) {
    const items = dataConfig[category];
    
    // Lọc các item có label chứa từ khóa
    const matches = items.filter(item => 
      item.label.toLowerCase().includes(searchLower)
    );

    // Thêm vào kết quả kèm theo thông tin danh mục
    matches.forEach(match => {
      results.push({
        category: category,
        ...match
      });
    });
  }

  return results;
}

/**
 * Thực hiện tìm kiếm và hiển thị kết quả
 */
function performSearch() {
  const field = document.getElementById('searchField').value;
  const time = document.getElementById('searchTime').value;
  const keyword = document.getElementById('searchKeyword').value;
  
  if (!keyword && !field) {
    alert('Vui lòng nhập từ khóa hoặc chọn lĩnh vực để tìm kiếm!');
    return;
  }

  // Tìm kiếm
  let results = [];
  
  if (keyword) {
    results = searchInConfig(keyword);
  } else if (field) {
    results = dataConfig[field].map(item => ({
      category: field,
      ...item
    }));
  }

  // Lọc theo lĩnh vực nếu có
  if (field && keyword) {
    results = results.filter(r => r.category === field);
  }

  // Hiển thị kết quả
  displaySearchResults(results, time);
}

/**
 * Hiển thị kết quả tìm kiếm
 */
function displaySearchResults(results, time) {
  const resultDiv = document.getElementById('searchResult');
  
  if (results.length === 0) {
    resultDiv.innerHTML = `
      <div class="alert alert-warning">
        <i class="bi bi-exclamation-triangle"></i> Không tìm thấy kết quả phù hợp.
      </div>
    `;
    resultDiv.classList.remove('d-none');
    return;
  }

  // Lấy dữ liệu thực tế từ tháng được chọn
  const monthData = duLieuThang[time] || duLieuThang['2026-02'];

  let html = `
    <div class="alert alert-success">
      <i class="bi bi-check-circle"></i> Tìm thấy <strong>${results.length}</strong> kết quả
    </div>
    <div class="table-responsive">
      <table class="table table-hover table-bordered">
        <thead class="table-light">
          <tr>
            <th width="5%">STT</th>
            <th width="25%">Lĩnh vực</th>
            <th width="35%">Chỉ tiêu</th>
            <th width="15%">Giá trị</th>
            <th width="10%">Đơn vị</th>
            <th width="10%">Thao tác</th>
          </tr>
        </thead>
        <tbody>
  `;

  results.forEach((item, index) => {
    const categoryName = {
      'chinh-tri': 'Chính trị',
      'kinh-te': 'Kinh tế',
      'van-hoa': 'Văn hóa - Xã hội',
      'an-ninh': 'Quốc phòng - An ninh'
    }[item.category];

    const value = monthData[item.category][item.label] || '--';
    const displayValue = typeof value === 'number' ? value.toLocaleString() : value;

    html += `
      <tr>
        <td class="text-center">${index + 1}</td>
        <td><span class="badge bg-primary">${categoryName}</span></td>
        <td>${item.label}</td>
        <td class="text-center fw-bold text-primary">${displayValue}</td>
        <td class="text-center">${item.unit}</td>
        <td class="text-center">
          <button class="btn btn-sm btn-outline-info" onclick="xemChiTiet('${item.label}', '${item.category}')">
            <i class="bi bi-eye"></i>
          </button>
        </td>
      </tr>
    `;
  });

  html += `
        </tbody>
      </table>
    </div>
  `;

  resultDiv.innerHTML = html;
  resultDiv.classList.remove('d-none');
}

/**
 * Xem chi tiết một chỉ tiêu
 */
function xemChiTiet(label, category) {
  alert(`Xem chi tiết: ${label}\n\nChức năng này sẽ hiển thị:\n- Biểu đồ biến động theo thời gian\n- So sánh với kỳ trước\n- Phân tích xu hướng`);
}

// Tìm kiếm nhanh từ header
if (document.getElementById('quickSearch')) {
  document.getElementById('quickSearch').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
      const keyword = this.value;
      if (keyword) {
        const results = searchInConfig(keyword);
        if (results.length > 0) {
          // Điều hướng đến trang tìm kiếm với kết quả
          alert(`Tìm thấy ${results.length} kết quả cho "${keyword}"\n\nChức năng điều hướng sẽ được bổ sung sau.`);
        } else {
          alert(`Không tìm thấy kết quả cho "${keyword}"`);
        }
      }
    }
  });
}