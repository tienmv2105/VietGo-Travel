// PHẦN CỦA B: chuyen-bay, don-cua-toi

// Tên khóa dùng để lưu trong localStorage (C cũng sẽ gọi qua các hàm bên dưới)
const KHOA_DON = "vietgo_don";

// 1. Lọc chuyến bay từ mảng chuyenBay (bên data.js) theo nơi đi, nơi đến, ngày
function locChuyenBay(tu, den, ngay) {
  return chuyenBay.filter(function (cb) {
    const dungNoi = cb.tu === tu && cb.den === den;
    const dungNgay = ngay === "" || cb.ngay === ngay; // nếu không chọn ngày thì bỏ qua điều kiện ngày
    return dungNoi && dungNgay;
  });
}

// 2. Đổi ngày chuẩn "2026-12-20" thành "20/12/2026" cho người Việt dễ đọc
function ngayVN(iso) {
  const p = iso.split("-");
  return p[2] + "/" + p[1] + "/" + p[0];
}

// 3. Tạo chuỗi HTML bảng kết quả chuyến bay (kèm nút "Đặt vé" ở mỗi dòng)
function veBangChuyenBay(ds) {
  if (ds.length === 0) {
    return '<p class="bay-trong the">Không tìm thấy chuyến bay phù hợp.</p>';
  }
  let dong = "";
  for (let i = 0; i < ds.length; i++) {
    const cb = ds[i];
    dong += "<tr>" +
      "<td>" + cb.ma + "</td>" +
      "<td>" + cb.hang + "</td>" +
      "<td>" + cb.tu + " → " + cb.den + "</td>" +
      "<td>" + ngayVN(cb.ngay) + "</td>" +
      "<td>" + cb.gio + "</td>" +
      '<td class="bay-gia">' + dinhDangTien(cb.gia) + "</td>" +
      '<td><button type="button" class="nut bay-nut-dat" onclick="datVeMayBay(\'' + cb.ma + '\')">Đặt vé</button></td>' +
      "</tr>";
  }
  return '<div class="bay-cuon"><table class="bay-bang">' +
    "<thead><tr><th>Mã</th><th>Hãng</th><th>Hành trình</th><th>Ngày</th><th>Giờ</th><th>Giá</th><th>Thao tác</th></tr></thead>" +
    "<tbody>" + dong + "</tbody></table></div>";
}

// 4. Lấy danh sách đơn từ localStorage (trả về mảng, rỗng nếu chưa có gì)
function layDanhSachDon() {
  const duLieu = localStorage.getItem(KHOA_DON);
  if (!duLieu) {
    return [];
  }
  return JSON.parse(duLieu);
}

// 5. Lưu 1 đơn mới vào localStorage (B gọi khi đặt vé, C gọi khi đặt tour)
function luuDon(don) {
  const ds = layDanhSachDon();
  const d = new Date();

  // Tự tạo mã đơn duy nhất và lấy ngày giờ hiện tại (dùng hàm them0 của Tien.js)
  don.maDon = "D" + Date.now();
  don.ngayDat = them0(d.getHours()) + ":" + them0(d.getMinutes()) + " " +
                them0(d.getDate()) + "/" + them0(d.getMonth() + 1) + "/" + d.getFullYear();

  ds.push(don);
  localStorage.setItem(KHOA_DON, JSON.stringify(ds));

  // Lưu xong thì vẽ lại mục "Đơn của tôi" ngay lập tức
  if (typeof document !== "undefined") {
    hienDonCuaToi();
  }
}

// 6. Hủy đơn theo mã đơn
function huyDon(maDon) {
  if (!confirm("Bạn chắc chắn muốn hủy đơn " + maDon + "?")) {
    return;
  }
  const ds = layDanhSachDon();
  const dsMoi = ds.filter(function (don) {
    return don.maDon !== maDon;
  });
  localStorage.setItem(KHOA_DON, JSON.stringify(dsMoi));

  if (typeof document !== "undefined") {
    hienDonCuaToi();
  }
}

// 7. Vẽ danh sách đơn ra mục "Đơn của tôi" (#don-danh-sach)
function hienDonCuaToi() {
  const khung = document.getElementById("don-danh-sach");
  if (!khung) return;

  const ds = layDanhSachDon();
  if (ds.length === 0) {
    khung.innerHTML = '<p class="don-trong the">Bạn chưa có đơn nào.</p>';
    return;
  }

  let html = "";
  for (let i = 0; i < ds.length; i++) {
    const don = ds[i];
    const nhanLoai = don.loai === "bay" ? "✈️ Vé máy bay" : "🧳 Tour du lịch";
    html += `
      <div class="don-the the">
        <div class="don-dau">
          <span class="don-loai">${nhanLoai}</span>
          <span class="don-ma">Mã: <strong>${don.maDon}</strong></span>
        </div>
        <h3 class="don-ten">${don.ten}</h3>
        <div class="don-chi-tiet">
          <p><strong>Khách hàng:</strong> ${don.hoTen} (${don.soNguoi} người)</p>
          <p><strong>Ngày đi:</strong> ${ngayVN(don.ngayDi)}</p>
          <p><strong>Ngày đặt:</strong> ${don.ngayDat}</p>
          <p><strong>Tổng tiền:</strong> <span class="don-tien">${dinhDangTien(don.tongTien)}</span></p>
        </div>
        <button type="button" class="nut don-nut-huy" onclick="huyDon('${don.maDon}')">Hủy đơn</button>
      </div>`;
  }
  khung.innerHTML = '<div class="don-luoi">' + html + "</div>";
}

// 8. Đặt vé máy bay khi khách bấm nút "Đặt vé" trên bảng
function datVeMayBay(maChuyen) {
  // Tìm chuyến bay có mã trùng với maChuyen
  let cb = null;
  for (let i = 0; i < chuyenBay.length; i++) {
    if (chuyenBay[i].ma === maChuyen) {
      cb = chuyenBay[i];
      break;
    }
  }
  if (!cb) return;

  // Hỏi họ tên khách hàng bằng hộp thoại prompt()
  const hoTen = prompt("Nhập họ tên hành khách:");
  if (!hoTen || hoTen.trim().length < 2) {
    alert("Họ tên không hợp lệ (cần ít nhất 2 ký tự).");
    return;
  }

  // Hỏi số lượng vé (từ 1 đến 9)
  const nhapSo = prompt("Nhập số lượng vé (1 – 9):", "1");
  const soVe = Number(nhapSo);
  if (!nhapSo || isNaN(soVe) || soVe < 1 || soVe > 9 || soVe % 1 !== 0) {
    alert("Số vé phải là số nguyên từ 1 đến 9.");
    return;
  }

  // Tạo object đơn đúng chuẩn hợp đồng chung của nhóm
  const donMoi = {
    loai: "bay",
    ten: cb.ma + " " + cb.tu + " → " + cb.den,
    hoTen: hoTen.trim(),
    soNguoi: soVe,
    tongTien: cb.gia * soVe,
    ngayDi: cb.ngay
  };

  luuDon(donMoi);
  alert("Đặt vé thành công! Mã đơn của bạn: " + donMoi.maDon);
}

// Chỉ chạy code đụng tới HTML khi mở trên trình duyệt (Node test không có document)
if (typeof document !== "undefined") {
  function timChuyenBay() {
    const tu = document.getElementById("bay-tu").value;
    const den = document.getElementById("bay-den").value;
    const ngay = document.getElementById("bay-ngay").value;

    if (tu === den) {
      alert("Nơi đi và nơi đến không được trùng nhau.");
      return;
    }
    const ds = locChuyenBay(tu, den, ngay);
    document.getElementById("bay-ket-qua").innerHTML = veBangChuyenBay(ds);
  }

  document.getElementById("bay-form").addEventListener("submit", function (e) {
    e.preventDefault(); // ngăn trình duyệt tải lại trang khi bấm submit
    timChuyenBay();
  });

  // Khi mới mở web, tự động hiển thị các đơn đã lưu trước đó
  hienDonCuaToi();
}

// Xuất hàm cho file test chạy bằng Node.js (trình duyệt bỏ qua)
if (typeof module !== "undefined") {
  module.exports = { locChuyenBay, ngayVN, veBangChuyenBay, layDanhSachDon, luuDon, huyDon };
}
