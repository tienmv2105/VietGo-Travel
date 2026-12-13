# Thiết kế: Web du lịch VietGo Travel (Mini Project DWD)

Ngày: 13/12/2026 · Repo: `tienmv2105/VietGo-Travel` (private) · Phân công chi tiết: `PhanCong_MiniProject.xlsx`

## 1. Mục đích và lý do

Bài Mini Project nhóm 4 người (Bạn – trưởng nhóm, A, B, C) môn Thiết kế Web động. Web giới thiệu một **công ty du lịch giả "VietGo Travel"**: khách xem tour trong nước, **đặt tour**, **tra cứu và đặt vé máy bay**, xem lại / hủy đơn, hỏi chatbot về giá và lịch trình.

Cách chấm của thầy/cô: **mỗi người phải hiểu phần mình code, bị xóa thì viết lại được.** Đây là yêu cầu chi phối mọi quyết định bên dưới: code ngắn, đơn giản, đúng trình độ môn, mỗi phần tách riêng theo người.

**Ai viết code:** Claude viết toàn bộ code lần đầu, tách đúng theo người phụ trách; kèm `GIAI_THICH_x.md` cho từng người. Mỗi thành viên đọc hiểu, tự commit phần mình lên GitHub và tập xóa – viết lại phần đó.

Bố cục tham khảo web mẫu https://github.com/TacticalReader/Travel-Website (chỉ lấy bố cục, **không** lấy code: web mẫu dựng toàn bộ HTML bên trong JS, khó giải thích).

## 2. Mục tiêu / Không làm / Thất bại nếu

**Mục tiêu** (đủ yêu cầu đề bài + những gì nhóm chốt thêm):
- Trang chủ có tiêu đề và menu điều hướng; mục Giới thiệu; form Liên hệ; footer bản quyền.
- CSS: hiệu ứng hover/animation; responsive điện thoại và máy tính.
- JS: `alert()` khi bấm nút; đồng hồ thời gian thực; validate form; Text-to-Speech; đổi màu nền; chatbot rule-based (không dùng AI API).
- Thêm: "database giả" `data.js` (tour + chuyến bay); tra cứu chuyến bay; đặt tour và đặt vé lưu vào `localStorage`; mục "Đơn của tôi" xem và hủy đơn.

**Không làm:** backend/server, thanh toán, đăng nhập, gửi email thật, đa ngôn ngữ, sửa đơn (chỉ hủy), nhiều trang HTML.

**Thất bại nếu** (dù web chạy được):
- Có thành viên không giải thích hoặc không viết lại được phần mình.
- Dùng thư viện ngoài hoặc cú pháp mà người phụ trách không giải thích, không sửa / thêm / tùy biến được.
- Code các thành viên dẫm lên nhau (sửa file của người khác, trùng tên class/hàm).

## 3. Ràng buộc

- HTML/CSS/JS, mở `index.html` trực tiếp bằng trình duyệt (không cần server, không build). **Được dùng thư viện ngoài** (vd Font Awesome, AOS) với điều kiện người dùng nó biết cách sửa, thêm, tùy biến; ghi rõ trong `GIAI_THICH_x.md`. Không dùng framework (React, Vue…). Phần lõi (header, dữ liệu, đặt đơn) phải chạy được khi không có mạng; thư viện qua CDN mất mạng thì chỉ mất icon/hiệu ứng.
- Kiến thức có thể chưa học (chuỗi template, `filter()`, `localStorage`/`JSON`, `normalize`, biến CSS, `@keyframes`, `speechSynthesis`): giữ nguyên, giải thích kỹ trong `GIAI_THICH_x.md`.
- Ngày bay trong `data.js` để 20/12/2026 – 10/01/2027 (chưa có hạn nộp); nếu thuyết trình muộn hơn thì chỉ cần sửa ngày trong `data.js`.
- `<html lang="vi">`, `<meta charset="UTF-8">`, có `<meta name="viewport">`.
- Không có ảnh: tạm dùng **khối màu có chữ**; ảnh Việt Nam thay sau (để chỗ sẵn, xem §8).
- Chưa có logo: tạm dùng chữ "VietGo Travel" + emoji ✈️.
- Mỗi người làm, commit và push phần mình qua GitHub (`git pull → code → commit → push`).

## 4. Các cách đã cân nhắc

| Cách | Ưu | Nhược | Kết quả |
|---|---|---|---|
| **1. Một trang, mỗi người một bộ file CSS/JS riêng** | Gần như không xung đột Git; "xóa phần của X" = xóa file của X + section của X | `index.html` dùng chung, cần quy ước chỉ sửa trong section của mình | **Nhóm chọn** |
| 2. Nhiều trang, mỗi người một trang | Ranh giới rõ nhất | Menu, footer, đồng hồ, chatbot, nút đổi màu phải lặp ở 4 trang, dễ lệch | Loại |
| 3. Cả nhóm sửa chung bằng VS Code Live Share | Thấy nhau gõ trực tiếp | Khó biết ai viết dòng nào, phải online cùng lúc | Chỉ dùng khi gỡ lỗi chung |

Đồng bộ: **GitHub**, repo riêng của nhóm (chọn thay vì dùng repo cá nhân DWD để A, B, C không thấy và sửa nhầm bài học cá nhân).

## 5. Cấu trúc file

```
VietGo-Travel/
├── index.html              ← dùng chung (đổi tên từ main.html)
├── css/
│   ├── chung.css           ← Bạn
│   ├── a.css  b.css  c.css
├── js/
│   ├── data.js             ← Bạn (database giả)
│   ├── ban.js  a.js  b.js  c.js
├── images/                 ← để trống, chờ ảnh
├── GIAI_THICH_Ban.md  GIAI_THICH_A.md  GIAI_THICH_B.md  GIAI_THICH_C.md
├── HUONG_DAN_GIT.md
├── PhanCong_MiniProject.xlsx
└── docs/superpowers/specs/ ← tài liệu thiết kế này
```

Thứ tự nạp trong `index.html`: `chung.css` (Bạn, gồm cả header/footer) rồi 3 file CSS của A, B, C trong `<head>`; cuối `<body>`: `data.js` → `ban.js` → `b.js` → `a.js` → `c.js`.

## 6. Bố cục trang (thứ tự từ trên xuống) và người phụ trách

| `id` section | Nội dung | Người |
|---|---|---|
| `<header>` | Logo chữ, menu (link tới các section), **đồng hồ**, nút **🔊 Nghe**, **🎨 Đổi màu**, **🌙 Tối/Sáng**, nút ☰ trên điện thoại | Bạn |
| `#trang-chu` | Ảnh bìa (khối màu gradient + khẩu hiệu "Khám phá Việt Nam cùng VietGo") + nút "Xem tour" | A |
| `#gioi-thieu` | Giới thiệu công ty: 1 đoạn văn + 3 ô số liệu (năm kinh nghiệm, số khách, số tour) | A |
| `#tour` | Lưới 6 thẻ tour tạo từ `data.js`; mỗi thẻ có nút "Xem lịch trình" và "Đặt tour này" | A |
| `#chuyen-bay` | Form tra cứu (nơi đi, nơi đến, ngày) + bảng kết quả + nút "Đặt vé" | B |
| `#dat-tour` | Form đặt tour + dòng "Tổng tiền" tự cập nhật | C |
| `#don-cua-toi` | Danh sách đơn (tour + vé) từ `localStorage`, nút "Hủy" từng đơn | B |
| `#lien-he` | Thông tin liên hệ (giả) + form liên hệ | A |
| `<footer>` | "© 2026 VietGo Travel – Nhóm …. All rights reserved." + link menu | Bạn |
| Chatbot | Nút tròn 💬 cố định góc phải dưới, bấm mở khung chat | C |

Menu: Trang chủ · Giới thiệu · Tour · Chuyến bay · Đặt tour · Đơn của tôi · Liên hệ.

Phác thảo máy tính:
```
[✈️ VietGo Travel]  Trang chủ Giới thiệu Tour ...   🕒 14:05:32  🔊 🎨 🌙
┌──────────────── Khám phá Việt Nam cùng VietGo ────────────────┐
│                         [ Xem tour ]                          │
└───────────────────────────────────────────────────────────────┘
 [Đà Lạt ] [Phú Quốc] [Hạ Long]      ← lưới 3 cột (điện thoại: 1 cột)
 [Sapa   ] [Đà Nẵng ] [Nha Trang]
                                                        (💬)
```

## 7. Database giả – `js/data.js` (Bạn)

Khai báo 2 mảng và 1 hàm dùng chung `dinhDangTien(so)` (`2990000` → `"2.990.000đ"`, đặt ở đây vì A, B, C đều cần khi tải trang). Mọi người **chỉ đọc**, không sửa mảng.

```js
const tours = [
  {
    id: "DL01", ten: "Đà Lạt – Thành phố ngàn hoa", diaDiem: "Đà Lạt",
    soNgay: "3N2Đ", gia: 2990000, mau: "#7cb342",
    moTa: "Săn mây, đồi chè, chợ đêm Đà Lạt.",
    lichTrinh: ["Ngày 1: ...", "Ngày 2: ...", "Ngày 3: ..."]
  },
  // ... 6 tour
];

const chuyenBay = [
  { ma: "VN201", hang: "Vietnam Airlines", tu: "Hồ Chí Minh", den: "Hà Nội",
    ngay: "2026-12-20", gio: "08:00", gia: 1590000 },
  // ... 12–15 chuyến
];
```

6 tour: Đà Lạt 3N2Đ 2.990.000đ · Phú Quốc 4N3Đ 5.490.000đ · Hạ Long 2N1Đ 2.490.000đ · Sapa 3N2Đ 3.290.000đ · Đà Nẵng – Hội An 4N3Đ 4.790.000đ · Nha Trang 3N2Đ 3.590.000đ. `mau` là màu nền khối thay ảnh.

Chuyến bay: 12–15 chuyến giữa Hồ Chí Minh, Hà Nội, Đà Nẵng, Phú Quốc, Nha Trang, Đà Lạt; ngày trong khoảng 20/12/2026 – 10/01/2027; hãng giả lập tên hãng thật Việt Nam ở mức tên gọi (không logo). Mỗi tuyến phổ biến có ít nhất 2 chuyến để tra cứu có kết quả.

Tên thuộc tính tiếng Việt không dấu, kiểu camelCase.

## 8. Chi tiết từng phần

### Bạn – `chung.css`, `data.js`, `ban.js`
- **chung.css**: biến màu trong `:root` (`--mau-chinh: #1f6fb2`, `--mau-nen`, `--mau-chu`, `--mau-the`), font hệ thống (`Arial, sans-serif`), `scroll-behavior: smooth`, kiểu chung cho `section`, `.nut` (nút), `input/select/textarea`, header cố định trên cùng, footer. Lớp `body.toi` đổi các biến màu sang tông tối.
- **Responsive**: một mốc `@media (max-width: 768px)`. Trong `chung.css`: menu ẩn, hiện nút ☰, giảm lề. Mỗi người tự thêm `@media` cùng mốc trong file của mình cho phần riêng (vd A chuyển lưới tour 3 cột → 1 cột).
- **Đồng hồ**: `setInterval` mỗi 1 giây, hiện `giờ:phút:giây – thứ, ngày/tháng/năm` bằng `Date` (tự ghép chuỗi, không dùng `toLocaleString` để dễ giải thích).
- **Đổi màu nền**: mỗi lần bấm đổi `--mau-nen` theo vòng 4 màu nhạt có sẵn trong một mảng. Nếu đang ở chế độ tối thì tự tắt chế độ tối trước rồi mới đổi (tránh nền nhạt + chữ sáng). Bật chế độ tối thì bỏ màu nền đã chọn (`body.style` xóa biến) để dùng màu tối.
- **Tối/Sáng**: `document.body.classList.toggle("toi")`.
- **Text-to-Speech**: `speechSynthesis` + `SpeechSynthesisUtterance`, `lang = "vi-VN"`. Nếu người dùng đang bôi đen chữ thì đọc đoạn đó, không thì đọc đoạn văn trong `#gioi-thieu`. Bấm lần nữa khi đang đọc thì dừng. Trình duyệt không hỗ trợ thì `alert` báo.
- **Menu điện thoại**: nút ☰ bật/tắt lớp `mo` trên `<nav>`; bấm 1 link thì đóng menu.

### A – `a.css`, `a.js`
- **Ảnh bìa**: `#trang-chu` nền gradient; chữ khẩu hiệu có animation `@keyframes` (trượt lên + hiện dần khi tải trang).
- **Thẻ tour**: vòng lặp qua `tours`, tạo HTML bằng chuỗi template rồi gán `innerHTML` cho `#tour-danh-sach`. Thẻ gồm khối màu `mau` có tên địa điểm (chỗ thay ảnh), tên tour, số ngày, giá định dạng `2.990.000đ`, 2 nút. Hover: thẻ nhấc lên (`transform`) và đổ bóng.
- **Xem lịch trình**: khung ẩn/hiện dưới thẻ (hoặc hộp nổi) liệt kê `lichTrinh`; có nút đóng.
- **"Đặt tour này"**: gọi `chonTour(id)` của C (xem §9).
- **Form liên hệ**: họ tên (bắt buộc, ≥ 2 ký tự), email (RegExp), số điện thoại (RegExp `^0\d{9}$`), nội dung (≥ 10 ký tự). Lỗi hiện chữ đỏ dưới ô; hợp lệ thì `alert("Cảm ơn ..., chúng tôi sẽ liên hệ sớm!")` và xóa form. Không lưu.
- Giá hiển thị bằng `dinhDangTien(so)` trong `data.js`.

### B – `b.css`, `b.js`
- **Tra cứu**: 2 `<select>` nơi đi / nơi đến (danh sách thành phố gõ sẵn trong HTML), 1 `<input type="date">` (không bắt buộc). Bấm "Tìm" → `chuyenBay.filter(...)` theo nơi đi + nơi đến (+ ngày nếu có chọn). Nơi đi trùng nơi đến → `alert` báo lỗi. Kết quả hiện trong `<table>`; không có → dòng "Không tìm thấy chuyến bay phù hợp".
- **Đặt vé**: mỗi dòng có nút "Đặt vé" → `prompt` hỏi họ tên và số vé (1–9, kiểm tra hợp lệ) → tạo đơn → `luuDon(don)` → `alert("Đặt vé thành công!")`.
- **localStorage** (B là chủ, người khác chỉ gọi hàm):
  - Khóa: `"vietgo_don"`, giá trị: mảng đơn dạng JSON.
  - `layDanhSachDon()` → mảng (rỗng nếu chưa có).
  - `luuDon(don)` → gán `don.maDon = "D" + Date.now()`, `don.ngayDat` = ngày giờ hiện tại, thêm vào mảng, lưu, rồi gọi `hienDonCuaToi()`.
  - `huyDon(maDon)` → `confirm("Bạn chắc chắn hủy đơn?")` → xóa khỏi mảng, lưu, vẽ lại.
  - `hienDonCuaToi()` → vẽ danh sách vào `#don-danh-sach`; gọi khi tải trang. Rỗng → "Bạn chưa có đơn nào".
- **Dạng đơn** (chung cho cả 2 loại):
  ```js
  { maDon, ngayDat, loai: "tour" | "bay", ten /* tên tour hoặc "VN201 Hồ Chí Minh → Hà Nội" */,
    hoTen, soNguoi, tongTien, ngayDi }
  ```

### C – `c.css`, `c.js`
- **Form đặt tour** `#dat-form`: chọn tour (`<select>` tạo từ `tours`), họ tên, số điện thoại, email, ngày đi (phải sau hôm nay), số người (1–20). Mỗi khi đổi tour hoặc số người → cập nhật "Tổng tiền = giá × số người". Validate như form liên hệ (lỗi chữ đỏ dưới ô). Hợp lệ → tạo đơn `loai: "tour"` → `luuDon(don)` → `alert("Đặt tour thành công! Mã đơn ...")` → xóa form.
- **`chonTour(id)`**: chọn sẵn tour trong `<select>`, cập nhật tổng tiền, cuộn tới `#dat-tour`.
- **Chatbot**:
  - Nút 💬 cố định góc phải dưới; bấm mở/đóng khung chat. Khung có lời chào sẵn, ô nhập, nút Gửi (Enter cũng gửi).
  - Xử lý: đổi câu hỏi về chữ thường, **bỏ dấu tiếng Việt** (`normalize("NFD")` + RegExp xóa dấu, đổi `đ`→`d`) để khách gõ có dấu hay không đều hiểu; rồi kiểm tra từ khóa bằng `if/else` / `includes`.
  - Luật (theo thứ tự ưu tiên):
    1. Có tên địa điểm của tour (da lat, phu quoc, ha long, sapa, da nang/hoi an, nha trang) + "gia" → trả giá và số ngày tour đó, lấy từ `tours`.
    2. Địa điểm + "lich trinh" → trả `lichTrinh` của tour.
    3. Chỉ có địa điểm → mô tả ngắn + giá.
    4. "tour" / "danh sach" → liệt kê 6 tour kèm giá.
    5. "re nhat" / "dat nhat" → tour giá thấp nhất / cao nhất.
    6. "chuyen bay" / "ve may bay" → hướng dẫn dùng mục Chuyến bay.
    7. "dat" / "huy" / "don" → hướng dẫn đặt tour, xem "Đơn của tôi".
    8. "lien he" / "sdt" / "email" / "dia chi" → thông tin liên hệ.
    9. "xin chao" / "hello" / "hi" → chào lại; "cam on" → đáp lễ.
    10. Không khớp → "Xin lỗi, mình chưa hiểu. Bạn thử hỏi về giá tour, lịch trình, chuyến bay hoặc liên hệ nhé."
  - Tin nhắn khách bên phải, bot bên trái; tự cuộn xuống tin mới.

## 9. Chỗ nối giữa các phần (hợp đồng chung)

Tất cả là hàm/biến toàn cục (script thường, không dùng `module`). `data.js` phải nạp **trước** mọi file khác vì A, B, C dùng `tours`, `chuyenBay`, `dinhDangTien` ngay khi tải trang (vẽ thẻ tour, tạo `<select>`, vẽ đơn). `chonTour` và `luuDon` chỉ được gọi khi người dùng bấm, nên thứ tự giữa `a.js`, `b.js`, `c.js` không quan trọng.

| Hàm | Ai viết | Ai gọi | Làm gì |
|---|---|---|---|
| `tours`, `chuyenBay` | Bạn (`data.js`) | A, B, C | Dữ liệu |
| `chonTour(id)` | C | A | Chọn sẵn tour, cuộn tới form đặt tour |
| `luuDon(don)` | B | B, C | Lưu đơn vào localStorage, vẽ lại "Đơn của tôi" |
| `dinhDangTien(so)` | Bạn (`data.js`) | A, B, C | `2990000` → `"2.990.000đ"` |

**Quy ước tránh dẫm chân:**
- Mỗi người chỉ sửa trong `<section>` của mình trong `index.html` và file `css/x.css`, `js/x.js` của mình.
- Tên class/id bắt đầu bằng tiền tố phần mình: A: `bia-` (ảnh bìa), `gt-` (giới thiệu), `tour-`, `lh-` (liên hệ); B: `bay-`, `don-`; C: `dat-`, `chat-`; Bạn: `hd-` (header), `ft-` (footer). Ngoại lệ: `id` của 7 section ở §6 (dùng cho menu). Lớp chung (`.nut`, `.loi`…) chỉ khai báo trong `chung.css`.
- Muốn đổi thứ của người khác → nhắn người đó.

## 10. Tài liệu đi kèm

- `GIAI_THICH_x.md` cho mỗi người: giải thích code theo thứ tự trình duyệt chạy (như `S10/formHocTap/GIAI_THICH.md`), cuối file có mục **"Nếu bị xóa thì viết lại từ đâu"**: các bước dựng lại phần đó từ đầu.
- `HUONG_DAN_GIT.md`: clone, quy trình pull → commit → push, xử lý xung đột ở `index.html`.

## 11. Thứ tự làm

1. Bạn: đổi `main.html` → `index.html` với khung đầy đủ (header, footer, các section trống có `id` và tiêu đề), `chung.css`, `data.js` → push.
2. A, B, C pull về, làm song song phần mình.
3. Ghép, kiểm tra trên điện thoại + máy tính; viết `GIAI_THICH_x.md`; mỗi người tập viết lại phần mình.

## 12. Những gì người code tự quyết

Màu cụ thể, chữ trong các đoạn giới thiệu, chi tiết lịch trình từng ngày, danh sách chuyến bay cụ thể, kiểu dáng thẻ/bảng/khung chat, câu trả lời cụ thể của chatbot — miễn đúng các điểm ở trên.
