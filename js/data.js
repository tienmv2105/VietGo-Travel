// data.js - "database giả" dùng chung cho cả nhóm (chỉ đọc, không sửa mảng)

// Danh sách 6 tour; "mau" là màu nền khối thay ảnh
const tours = [
  {
    id: "DL01", ten: "Đà Lạt – Thành phố ngàn hoa", diaDiem: "Đà Lạt",
    soNgay: "3N2Đ", gia: 2990000, mau: "#558b2f",
    moTa: "Săn mây, đồi chè, chợ đêm Đà Lạt.",
    lichTrinh: [
      "Ngày 1: Đón sân bay, tham quan Quảng trường Lâm Viên, chợ đêm.",
      "Ngày 2: Săn mây đồi chè Cầu Đất, vườn hoa thành phố.",
      "Ngày 3: Thiền viện Trúc Lâm, mua quà rồi ra sân bay."
    ]
  },
  {
    id: "PQ01", ten: "Phú Quốc – Đảo ngọc", diaDiem: "Phú Quốc",
    soNgay: "4N3Đ", gia: 5490000, mau: "#0288d1",
    moTa: "Biển xanh, cáp treo Hòn Thơm, chợ đêm Dinh Cậu.",
    lichTrinh: [
      "Ngày 1: Đến Phú Quốc, nhận phòng, tắm biển Bãi Sao.",
      "Ngày 2: Đi cano câu cá, lặn ngắm san hô ở quần đảo An Thới.",
      "Ngày 3: Cáp treo Hòn Thơm, Sunset Sanato.",
      "Ngày 4: Chợ Dương Đông, mua đặc sản rồi về."
    ]
  },
  {
    id: "HL01", ten: "Hạ Long – Kỳ quan thiên nhiên", diaDiem: "Hạ Long",
    soNgay: "2N1Đ", gia: 2490000, mau: "#00897b",
    moTa: "Du thuyền ngắm vịnh, hang Sửng Sốt, chèo kayak.",
    lichTrinh: [
      "Ngày 1: Lên du thuyền, tham quan hang Sửng Sốt, chèo kayak, ngủ đêm trên vịnh.",
      "Ngày 2: Ngắm bình minh, tập Thái Cực Quyền, trả phòng và về Hà Nội."
    ]
  },
  {
    id: "SP01", ten: "Sapa – Mây núi Tây Bắc", diaDiem: "Sapa",
    soNgay: "3N2Đ", gia: 3290000, mau: "#6d4c41",
    moTa: "Ruộng bậc thang, bản Cát Cát, đỉnh Fansipan.",
    lichTrinh: [
      "Ngày 1: Đi Sapa, nhận phòng, dạo nhà thờ đá.",
      "Ngày 2: Bản Cát Cát, thác Tình Yêu, ruộng bậc thang.",
      "Ngày 3: Cáp treo Fansipan rồi về Hà Nội."
    ]
  },
  {
    id: "DN01", ten: "Đà Nẵng – Hội An", diaDiem: "Đà Nẵng – Hội An",
    soNgay: "4N3Đ", gia: 4790000, mau: "#e65100",
    moTa: "Bà Nà Hills, phố cổ Hội An, biển Mỹ Khê.",
    lichTrinh: [
      "Ngày 1: Đến Đà Nẵng, tắm biển Mỹ Khê.",
      "Ngày 2: Bà Nà Hills, Cầu Vàng.",
      "Ngày 3: Phố cổ Hội An, thả đèn hoa đăng.",
      "Ngày 4: Ngũ Hành Sơn, mua quà rồi ra sân bay."
    ]
  },
  {
    id: "NT01", ten: "Nha Trang – Biển xanh nắng vàng", diaDiem: "Nha Trang",
    soNgay: "3N2Đ", gia: 3590000, mau: "#8e24aa",
    moTa: "Tour 4 đảo, tắm bùn khoáng, hải sản tươi.",
    lichTrinh: [
      "Ngày 1: Đến Nha Trang, tắm biển, ăn hải sản.",
      "Ngày 2: Tour 4 đảo, lặn ngắm san hô.",
      "Ngày 3: Tháp Bà Ponagar, tắm bùn khoáng rồi về."
    ]
  }
];

// Danh sách chuyến bay (ngày dạng "YYYY-MM-DD", giờ dạng "HH:MM")
const chuyenBay = [
  { ma: "VN201", hang: "Vietnam Airlines", tu: "Hồ Chí Minh", den: "Hà Nội", ngay: "2026-12-20", gio: "08:00", gia: 1590000 },
  { ma: "VJ123", hang: "Vietjet Air", tu: "Hồ Chí Minh", den: "Hà Nội", ngay: "2026-12-20", gio: "14:30", gia: 1190000 },
  { ma: "VN202", hang: "Vietnam Airlines", tu: "Hà Nội", den: "Hồ Chí Minh", ngay: "2026-12-20", gio: "10:45", gia: 1650000 },
  { ma: "VJ124", hang: "Vietjet Air", tu: "Hà Nội", den: "Hồ Chí Minh", ngay: "2026-12-27", gio: "17:20", gia: 1250000 },
  { ma: "VN130", hang: "Vietnam Airlines", tu: "Hồ Chí Minh", den: "Đà Nẵng", ngay: "2026-12-22", gio: "07:30", gia: 1290000 },
  { ma: "QH215", hang: "Bamboo Airways", tu: "Hồ Chí Minh", den: "Đà Nẵng", ngay: "2026-12-28", gio: "09:05", gia: 1100000 },
  { ma: "VN1315", hang: "Vietnam Airlines", tu: "Hồ Chí Minh", den: "Phú Quốc", ngay: "2026-12-24", gio: "06:45", gia: 1490000 },
  { ma: "VJ391", hang: "Vietjet Air", tu: "Hồ Chí Minh", den: "Phú Quốc", ngay: "2026-12-26", gio: "16:00", gia: 890000 },
  { ma: "VJ720", hang: "Vietjet Air", tu: "Hồ Chí Minh", den: "Nha Trang", ngay: "2027-01-03", gio: "11:25", gia: 850000 },
  { ma: "QH172", hang: "Bamboo Airways", tu: "Hồ Chí Minh", den: "Nha Trang", ngay: "2027-01-05", gio: "13:40", gia: 950000 },
  { ma: "VN1550", hang: "Vietnam Airlines", tu: "Hồ Chí Minh", den: "Đà Lạt", ngay: "2027-01-08", gio: "15:50", gia: 1050000 },
  { ma: "VJ148", hang: "Vietjet Air", tu: "Hồ Chí Minh", den: "Đà Lạt", ngay: "2027-01-09", gio: "18:30", gia: 850000 },
  { ma: "VJ640", hang: "Vietjet Air", tu: "Đà Nẵng", den: "Hà Nội", ngay: "2027-01-10", gio: "20:10", gia: 1180000 },
  { ma: "QH301", hang: "Bamboo Airways", tu: "Phú Quốc", den: "Hồ Chí Minh", ngay: "2026-12-31", gio: "19:15", gia: 990000 },
  { ma: "VN161", hang: "Vietnam Airlines", tu: "Hà Nội", den: "Đà Nẵng", ngay: "2026-12-30", gio: "09:30", gia: 1450000 }
];

// Đổi số thành chuỗi tiền: 2990000 -> "2.990.000đ"
function dinhDangTien(so) {
  const chuoi = String(so);
  let kq = "";
  for (let i = 0; i < chuoi.length; i++) {
    // chèn dấu chấm trước mỗi nhóm 3 chữ số tính từ bên phải
    if (i > 0 && (chuoi.length - i) % 3 === 0) kq += ".";
    kq += chuoi[i];
  }
  return kq + "đ";
}

// Chỉ để node chạy test; trình duyệt không có "module" nên bỏ qua dòng này
if (typeof module !== "undefined") module.exports = { tours, chuyenBay, dinhDangTien };
