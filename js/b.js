// PHẦN CỦA B: chuyen-bay, don-cua-toi

// Lọc chuyến bay theo nơi đi, nơi đến (và ngày nếu có chọn)
function locChuyenBay(tu, den, ngay) {
  return chuyenBay.filter(function (cb) {
    const dungNoi = cb.tu === tu && cb.den === den;
    const dungNgay = ngay === "" || cb.ngay === ngay; // không chọn ngày thì bỏ qua
    return dungNoi && dungNgay;
  });
}

// Đổi "2026-12-20" thành "20/12/2026"
function ngayVN(iso) {
  const p = iso.split("-");
  return p[2] + "/" + p[1] + "/" + p[0];
}

// Tạo HTML bảng kết quả (ds rỗng thì trả về câu báo không tìm thấy)
function veBangChuyenBay(ds) {
  if (ds.length === 0) {
    return '<p class="bay-trong">Không tìm thấy chuyến bay phù hợp.</p>';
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
      "</tr>";
  }
  return '<div class="bay-cuon"><table class="bay-bang">' +
    "<thead><tr><th>Mã</th><th>Hãng</th><th>Hành trình</th><th>Ngày</th><th>Giờ</th><th>Giá</th></tr></thead>" +
    "<tbody>" + dong + "</tbody></table></div>";
}

// Chỉ chạy khi có trang web (node test không có document)
if (typeof document !== "undefined") {
  // Đọc form, lọc, rồi vẽ kết quả
  function timChuyenBay() {
    const tu = document.getElementById("bay-tu").value;
    const den = document.getElementById("bay-den").value;
    const ngay = document.getElementById("bay-ngay").value; // rỗng nếu chưa chọn

    if (tu === den) {
      alert("Nơi đi và nơi đến không được trùng nhau.");
      return;
    }
    const ds = locChuyenBay(tu, den, ngay);
    document.getElementById("bay-ket-qua").innerHTML = veBangChuyenBay(ds);
  }

  document.getElementById("bay-form").addEventListener("submit", function (e) {
    e.preventDefault(); // không cho trình duyệt tự gửi form
    timChuyenBay();
  });
}

// Chỉ để node chạy test; trình duyệt không có "module" nên bỏ qua dòng này
if (typeof module !== "undefined") module.exports = { locChuyenBay, ngayVN, veBangChuyenBay };
