// PHẦN CỦA A: trang-chu, gioi-thieu, tour, lien-he

// Chỉ chạy khi có trang web (node test không có document)
if (typeof document !== "undefined") {

  // ===== TRANG CHỦ: ô chọn nhanh tour =====
  const oChonTour = document.getElementById("bia-chon-tour");
  // đổ 6 tour vào <select>: value là id, chữ hiện ra là tên tour
  for (let i = 0; i < tours.length; i++) {
    oChonTour.innerHTML += '<option value="' + tours[i].id + '">' + tours[i].ten + "</option>";
  }
  document.getElementById("bia-nut-dat").addEventListener("click", function () {
    datTourNay(oChonTour.value);
    document.getElementById('dat-tour').scrollIntoView();
  });

  // ===== TOUR: vẽ các thẻ tour =====
  let htmlTour = "";
  for (let i = 0; i < tours.length; i++) {
    htmlTour += veTheTour(tours[i]);
  }
  document.getElementById("tour-danh-sach").innerHTML = htmlTour;

// ===== ANIMATION TOUR KHI CUỘN LÊN / XUỐNG =====

// Lấy 6 khung tour
const cacTheTour = document.querySelectorAll(".tour-the");

// Theo dõi từng khung tour
const observerTour = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        if (entry.isIntersecting) {

            // Khi cuộn đến khung tour
            entry.target.classList.add("tour-hien");

        } else {

            // Khi khung tour ra khỏi màn hình
            // Xóa class để lần sau animation chạy lại
            entry.target.classList.remove("tour-hien");

        }

    });

}, {
    threshold: 0.15
});

// Kích hoạt theo dõi
cacTheTour.forEach((theTour) => {
    observerTour.observe(theTour);
});

  // ===== LIÊN HỆ: kiểm tra form khi bấm gửi =====
  document.getElementById("lh-form").addEventListener("submit", function (e) {
    e.preventDefault(); // không cho trình duyệt tự gửi form
    kiemTraLienHe();
  });
}

// Tạo chuỗi HTML của 1 thẻ tour (t là 1 phần tử trong mảng tours)
function veTheTour(t) {
  const anhTour = {
    DL01: "dalat",
    PQ01: "phuquoc",
    HL01: "halong",
    SP01: "sapa",
    DN01: "danang",
    NT01: "nhatrang"
  };
  // mỗi ngày trong lịch trình là 1 dòng <li>
  let dsNgay = "";
  for (let i = 0; i < t.lichTrinh.length; i++) {
    dsNgay += "<li>" + t.lichTrinh[i] + "</li>";
  }

  return `
    <article class="tour-the the">
      <div class="tour-anh ${anhTour[t.id]}" style="background-color:${t.mau}">
        <span class="tour-ngay">${t.soNgay}</span>
        <span class="tour-dia-diem">${t.diaDiem}</span>
      </div>
      <div class="tour-than">
        <h3>${t.ten}</h3>
        <p class="tour-mo-ta">${t.moTa}</p>
        <p class="tour-gia">${dinhDangTien(t.gia)} <small>/ người</small></p>
        <div class="tour-nut">
          <button type="button" class="nut" id="tour-nut-${t.id}" aria-expanded="false"
                  aria-controls="tour-lich-${t.id}" onclick="hienLichTrinh('${t.id}')">Xem lịch trình</button>
          <button type="button" class="nut tour-nut-dat" onclick="datTourNay('${t.id}')">Đặt tour này</button>
        </div>
        <div class="tour-lich" id="tour-lich-${t.id}" hidden>
          <ul>${dsNgay}</ul>
          <button type="button" class="tour-dong" onclick="hienLichTrinh('${t.id}')">Đóng</button>
        </div>
      </div>
    </article>`;
}

// Ẩn/hiện lịch trình của 1 tour (gọi cả từ nút "Xem lịch trình" và nút "Đóng")
function hienLichTrinh(id) {
  const khung = document.getElementById("tour-lich-" + id);
  const nut = document.getElementById("tour-nut-" + id);
  khung.hidden = !khung.hidden;                 // đang ẩn thì hiện, đang hiện thì ẩn
  nut.setAttribute("aria-expanded", !khung.hidden); // báo cho trình đọc màn hình
}

// Bấm "Đặt tour này": nhờ phần của C chọn sẵn tour trong form đặt tour
function datTourNay(id) {
<<<<<<< Updated upstream
  let newOrder = new tourInfo();
  console.log('Transfer to dat-tour...');
  newOrder.updateFromCard(id);
  console.log(newOrder);
  sessionStorage.setItem('selectedTour', newOrder);
  // if (typeof chonTour === "function") {
  //   //chonTour(id);
  // } else {
  //   location.hash = "#dat-tour"; // phòng khi chonTour của C chưa có
  // }
=======
  if (typeof chonTour === "function") {
    let newOrder = new tourInfo;
    newOrder.updateFromCard(id);
    //chonTour(id);
  } else {
    location.hash = "#dat-tour"; // phòng khi chonTour của C chưa có
  }
>>>>>>> Stashed changes
}

// Hiện hoặc xóa chữ lỗi dưới 1 ô (noiDung rỗng = xóa lỗi)
function datLoiLienHe(ten, noiDung) {
  document.getElementById("lh-loi-" + ten).textContent = noiDung;
}

// Kiểm tra 4 ô của form liên hệ
function kiemTraLienHe() {
  const hoTen = document.getElementById("lh-ten").value.trim();
  const email = document.getElementById("lh-email").value.trim();
  const sdt = document.getElementById("lh-sdt").value.trim();
  const noiDung = document.getElementById("lh-noidung").value.trim();
  let hopLe = true;

  // họ tên: ít nhất 2 ký tự
  if (hoTen.length < 2) {
    datLoiLienHe("ten", "Họ tên cần ít nhất 2 ký tự.");
    hopLe = false;
  } else {
    datLoiLienHe("ten", "");
  }

  // email: có dạng abc@xyz.com (không có khoảng trắng)
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    datLoiLienHe("email", "Email chưa đúng, ví dụ: ten@gmail.com.");
    hopLe = false;
  } else {
    datLoiLienHe("email", "");
  }

  // số điện thoại: 10 số, bắt đầu bằng 0
  if (!/^0\d{9}$/.test(sdt)) {
    datLoiLienHe("sdt", "Số điện thoại gồm 10 số và bắt đầu bằng 0.");
    hopLe = false;
  } else {
    datLoiLienHe("sdt", "");
  }

  // nội dung: ít nhất 10 ký tự
  if (noiDung.length < 10) {
    datLoiLienHe("noidung", "Nội dung cần ít nhất 10 ký tự.");
    hopLe = false;
  } else {
    datLoiLienHe("noidung", "");
  }

  if (hopLe) {
    alert("Cảm ơn " + hoTen + ", chúng tôi sẽ liên hệ sớm!");
    document.getElementById("lh-form").reset();
  }
}
