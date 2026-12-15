// Tien.js - đồng hồ, đổi màu nền, chế độ tối, đọc văn bản, menu điện thoại

// Thêm số 0 phía trước nếu chỉ có 1 chữ số (5 -> "05")
function them0(so) {
  return so < 10 ? "0" + so : "" + so;
}

// Trả về chuỗi như "09:05:03 – Thứ Hai, 21/12/2026"
function chuoiThoiGian(d) {
  const thu = ["Chủ nhật", "Thứ Hai", "Thứ Ba", "Thứ Tư", "Thứ Năm", "Thứ Sáu", "Thứ Bảy"];
  return them0(d.getHours()) + ":" + them0(d.getMinutes()) + ":" + them0(d.getSeconds()) +
    " – " + thu[d.getDay()] + ", " + them0(d.getDate()) + "/" + them0(d.getMonth() + 1) + "/" + d.getFullYear();
}

// Chỉ chạy khi có trang web (node test không có document)
if (typeof document !== "undefined") {
  // ----- Đồng hồ: cập nhật ngay, rồi mỗi 1 giây -----
  const dongHo = document.getElementById("hd-dong-ho");
  function capNhatDongHo() {
    dongHo.textContent = chuoiThoiGian(new Date());
  }
  capNhatDongHo();
  setInterval(capNhatDongHo, 1000);

  // ----- Đổi màu nền: xoay vòng 4 màu nhạt -----
  const dsMau = ["#f4f8fb", "#fff4e6", "#eaf7ee", "#f5eefa"];
  let viTriMau = 0;
  document.getElementById("hd-nut-mau").addEventListener("click", function () {
    document.body.classList.remove("toi");
    viTriMau = (viTriMau + 1) % dsMau.length;
    document.body.style.setProperty("--mau-nen", dsMau[viTriMau]);
  });

  // ----- Chế độ tối / sáng -----
  document.getElementById("hd-nut-toi").addEventListener("click", function () {
    document.body.classList.toggle("toi");
    if (document.body.classList.contains("toi")) {
      // xóa màu nền đã chọn để màu tối có hiệu lực
      document.body.style.removeProperty("--mau-nen");
    }
  });

  // ----- Đọc văn bản (Text-to-Speech) -----
  document.getElementById("hd-nut-nghe").addEventListener("click", function () {
    if (!("speechSynthesis" in window)) {
      alert("Trình duyệt của bạn không hỗ trợ đọc văn bản.");
      return;
    }
    // đang đọc thì bấm lần nữa để dừng
    if (speechSynthesis.speaking) {
      speechSynthesis.cancel();
      return;
    }
    let noiDung = window.getSelection().toString().trim();
    if (noiDung === "") {
      noiDung = document.getElementById("gioi-thieu").innerText; // không bôi đen thì đọc phần giới thiệu
    }
    const doc = new SpeechSynthesisUtterance(noiDung);
    doc.lang = "vi-VN";
    speechSynthesis.speak(doc);
  });

  // ----- Menu ☰ trên điện thoại -----
  const menu = document.getElementById("hd-menu");
  document.getElementById("hd-nut-menu").addEventListener("click", function () {
    menu.classList.toggle("mo");
  });
  // bấm vào link nào trong menu thì đóng menu
  const dsLink = menu.querySelectorAll("a");
  for (let i = 0; i < dsLink.length; i++) {
    dsLink[i].addEventListener("click", function () {
      menu.classList.remove("mo");
    });
  }

  // ----- Tô sáng link menu của mục đang xem -----
  /* Tạo một người canh, đặt tên là theoDoi.
      Khi có section chạm/rời vạch, 
      trình duyệt chạy hàm này và đưa danh sách thay đổi vào ds
  */
  const theoDoi = new IntersectionObserver(function (ds) {
    // Xét từng section trong danh sách ds, bắt đầu từ số 0
    for (let i = 0; i < ds.length; i++) {
       // Section này đang chạm vạch thì gắn class "dang-toi", rời vạch thì gỡ ra
      if (ds[i].isIntersecting) {
        for (let j = 0; j < dsLink.length; j++) {
          const dung = dsLink[j].getAttribute("href") === "#" + ds[i].target.id;
          dsLink[j].classList.toggle("dang-xem", dung);
        }
      }
    }
  }, { rootMargin: "-50% 0px -50% 0px" }); // chỉ xét vạch giữa màn hình

  const dsMuc = document.querySelectorAll("main section");
  for (let i = 0; i < dsMuc.length; i++) theoDoi.observe(dsMuc[i]);

  // Nút lên đầu trang (↑) chỉ hiện khi cuộn xuống
  const nutLenDau = document.querySelector(".ft-len-dau");
  window.addEventListener("scroll", function () {
    nutLenDau.classList.toggle("hien", window.scrollY > 250);
  });
}


// Chỉ để node chạy test; trình duyệt không có "module" nên bỏ qua dòng này
if (typeof module !== "undefined") module.exports = { chuoiThoiGian };
