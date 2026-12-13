# Giải thích phần của Trưởng nhóm ("Bạn")

Phần của mình gồm 4 file: `index.html` (khung, header, footer), `css/chung.css`, `js/data.js`, `js/ban.js`.
Đọc theo đúng thứ tự trình duyệt chạy: **HTML dựng khung → CSS tô màu → data.js nạp dữ liệu → ban.js gắn hành vi**.

---

# Phần 1: `index.html`

## 1.1. Phần `<head>`
```html
<html lang="vi">
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<link rel="stylesheet" href="css/chung.css">
<link rel="stylesheet" href="css/a.css">
```
- `lang="vi"`: trang tiếng Việt. `charset="UTF-8"`: hiện đúng dấu.
- `viewport`: co giãn đúng trên điện thoại.
- 4 thẻ `<link>`: **`chung.css` nạp trước**, rồi tới `a.css`, `b.css`, `c.css`. Sau đè lên trước nếu trùng, nên file chung phải đứng đầu.

## 1.2. Header (id mà `ban.js` sẽ tìm)
```html
<header class="hd-header">
<nav id="hd-menu" class="hd-menu">
<span id="hd-dong-ho" class="hd-dong-ho">🕒 --:--:--</span>
<button id="hd-nut-nghe" ...>   <!-- 🔊 -->
<button id="hd-nut-mau" ...>    <!-- 🎨 -->
<button id="hd-nut-toi" ...>    <!-- 🌙 -->
<button id="hd-nut-menu" ...>   <!-- ☰ -->
```
- `id` để JS tìm bằng `getElementById`. Class `hd-` là tiền tố của mình (tránh trùng với A, B, C).
- Mỗi nút (trừ nút ☰) có `<span class="hd-chu">`: chữ đi kèm emoji, điện thoại sẽ ẩn chữ (xem phần CSS).
- `aria-label`, `title`: cho trình đọc màn hình và tooltip khi chỉ chuột vào.
- Link menu dạng `href="#tour"`: nhảy tới phần tử có `id="tour"`.

## 1.3. 7 section và id của chúng
| id | Của ai |
|---|---|
| `trang-chu` | A |
| `gioi-thieu` | A |
| `tour` | A |
| `chuyen-bay` | B |
| `dat-tour` | C |
| `don-cua-toi` | B |
| `lien-he` | A |

Mỗi section có dạng `<section id="...">` + comment "PHẦN CỦA ..." + `<div class="khung"><h2 class="tieu-de-muc">...`. **Không đổi id**, vì menu, footer và code của A/B/C đều dùng. `ban.js` cũng dùng `gioi-thieu` cho nút 🔊.

## 1.4. Khối chatbot của C
Giữa `</main>` và `<footer>` có `<div id="chat-hop"></div>` kèm comment "PHẦN CỦA C". Đây là chỗ để C làm nút 💬 + khung chat; C chỉ sửa trong khối này.

## 1.5. Footer
`<footer class="ft-footer">`: dòng bản quyền + lặp lại 7 link menu. Tiền tố `ft-`.

## 1.6. Thứ tự nạp script (cuối `<body>`)
```html
<script src="js/data.js"></script>
<script src="js/ban.js"></script>
<script src="js/b.js"></script>
<script src="js/a.js"></script>
<script src="js/c.js"></script>
```
- Đặt cuối `<body>` để HTML đã dựng xong, `getElementById` mới tìm thấy phần tử.
- **`data.js` phải đứng đầu** vì a.js, b.js, c.js dùng `tours`, `chuyenBay`, `dinhDangTien`. Các file `<script>` thường chia sẻ chung biến toàn cục, nhưng chỉ khi biến đã được tạo ở file chạy trước.

---

# Phần 2: `css/chung.css`

## 2.1. Biến CSS (`:root`)
```css
:root {
    --mau-chinh: #1f6fb2;
    --mau-nen: #f4f8fb;
    --mau-chu: #222222;
    --mau-the: #ffffff;
}
```
- **Biến CSS** = đặt tên cho một giá trị, dùng nhiều chỗ bằng `var(--tên)`. Đổi một chỗ là đổi cả trang.
- `:root` = thẻ `<html>`, nên biến dùng được ở mọi nơi.
- Dùng: `background: var(--mau-nen);` trong `body`.

## 2.2. Chế độ tối `body.toi`
```css
body.toi {
    --mau-nen: #1b1f27;
    ...
}
```
Khi `body` có class `toi`, 3 biến bị **ghi đè** bằng màu tối. Mọi chỗ dùng `var(...)` tự đổi theo. JS chỉ cần thêm/bớt class `toi`.

## 2.3. Các quy tắc quan trọng khác
- `* { box-sizing: border-box; }`: width gồm cả padding, dễ tính kích thước.
- `html { scroll-behavior: smooth; }`: bấm link `#tour` thì cuộn mượt.
- `.nut:hover`: nền đậm hơn + `transform: translateY(-2px)` (nút nhích lên 2px), có `transition` cho mượt.
- `section { scroll-margin-top: 110px; }`: header dính trên cùng sẽ che đầu section khi cuộn tới. Chừa 110px để tiêu đề không bị che (header có thể cao 2 dòng).
- Header dính trên cùng:
```css
.hd-header {
    position: sticky;
    top: 0;
    z-index: 100;
```
`sticky` + `top: 0`: cuộn tới đâu header dính ở trên cùng. `z-index: 100`: nằm đè lên nội dung.
- `.hd-thanh` dùng `display: flex` + `flex-wrap: wrap`: các mục xếp ngang, **hết chỗ thì tự xuống dòng** thay vì vỡ chữ.
- Lớp dùng chung (`.nut`, `.loi`, `.khung`, `.tieu-de-muc`) và style `input, select, textarea` chỉ định nghĩa ở đây. A, B, C không viết lại.

## 2.4. Responsive `@media (max-width: 768px)`
```css
@media (max-width: 768px) {
    .hd-chu { display: none; }
    #hd-nut-menu { display: inline-block; }
    .hd-menu { display: none; flex-direction: column; width: 100%; }
    .hd-menu.mo { display: flex; }
}
```
Khi màn hình rộng ≤ 768px (điện thoại), viết gọn mỗi quy tắc trên một dòng:
- `.hd-chu` bị ẩn: nút chỉ còn emoji.
- Nút ☰ (mặc định `display: none`) được hiện.
- Menu ẩn; có thêm class `mo` thì hiện dọc. Class `mo` do `ban.js` thêm/bớt.

---

# Phần 3: `js/data.js`

## 3.1. Mảng các object
```js
const tours = [
  {
    id: "DL01", ten: "Đà Lạt – Thành phố ngàn hoa", diaDiem: "Đà Lạt",
    soNgay: "3N2Đ", gia: 2990000, mau: "#558b2f",
    moTa: "...",
    lichTrinh: [ "Ngày 1: ...", ... ]
  },
```
- `tours`: mảng 6 object. Mỗi object có các thuộc tính `id`, `ten`, `diaDiem`, `soNgay`, `gia`, `mau`, `moTa` và `lichTrinh` (mảng chuỗi, số phần tử = số ngày).
- `mau`: màu nền khối thay cho ảnh.
- `chuyenBay`: mảng 15 object `{ ma, hang, tu, den, ngay, gio, gia }`, ngày dạng `"2026-12-20"` (so sánh chuỗi được vì cùng định dạng).
- Truy cập: `tours[0].ten`, `tours[0].lichTrinh[1]`.

## 3.2. Hàm `dinhDangTien`
```js
function dinhDangTien(so) {
  const chuoi = String(so);
  let kq = "";
  for (let i = 0; i < chuoi.length; i++) {
    if (i > 0 && (chuoi.length - i) % 3 === 0) kq += ".";
    kq += chuoi[i];
  }
  return kq + "đ";
}
```
Ví dụ `2990000` → chuỗi `"2990000"` (7 ký tự):
- Duyệt từng ký tự. Tại vị trí `i`, còn lại `chuoi.length - i` ký tự phía sau (gồm cả nó).
- Nếu số ký tự còn lại chia hết cho 3 (và không phải ký tự đầu) thì chèn dấu `.` trước.
- `i=1` còn 6 → chèn `.`; `i=4` còn 3 → chèn `.`. Kết quả `"2.990.000đ"`.

## 3.3. Dòng cuối: `module.exports`
```js
if (typeof module !== "undefined") module.exports = { tours, chuyenBay, dinhDangTien };
```
- Trình duyệt **không có** `module` nên `typeof module` là `"undefined"` → bỏ qua, không lỗi.
- Node (khi chạy test) có `module` → xuất ra để `require` dùng.
- Phải dùng `typeof` vì gọi thẳng `module` ở trình duyệt sẽ báo lỗi chưa khai báo.

---

# Phần 4: `js/ban.js`

## 4.1. `them0` và `chuoiThoiGian`
```js
function them0(so) {
  return so < 10 ? "0" + so : "" + so;
}
```
Toán tử 3 ngôi: nhỏ hơn 10 thì thêm "0" phía trước (5 → `"05"`).

```js
function chuoiThoiGian(d) {
  const thu = ["Chủ nhật", "Thứ Hai", ..., "Thứ Bảy"];
  return them0(d.getHours()) + ":" + them0(d.getMinutes()) + ":" + them0(d.getSeconds()) +
    " – " + thu[d.getDay()] + ", " + them0(d.getDate()) + "/" + them0(d.getMonth() + 1) + "/" + d.getFullYear();
}
```
- `d` là đối tượng `Date`. `getHours()`, `getMinutes()`, `getSeconds()`: giờ, phút, giây.
- `getDay()` trả 0..6 (0 = Chủ nhật), dùng làm chỉ số mảng `thu`.
- `getMonth()` trả 0..11 nên **phải `+ 1`**.
- `getDate()` = ngày trong tháng; `getFullYear()` = năm 4 chữ số.
- Hàm đặt ngoài `if` để Node test được.

## 4.2. Khối `if (typeof document !== "undefined")`
Node không có `document`, nên toàn bộ code đụng trang web nằm trong `if` này để Node không bị lỗi.

## 4.3. Đồng hồ
```js
const dongHo = document.getElementById("hd-dong-ho");
function capNhatDongHo() {
  dongHo.textContent = chuoiThoiGian(new Date());
}
capNhatDongHo();
setInterval(capNhatDongHo, 1000);
```
- `new Date()` = giờ hiện tại.
- Gọi `capNhatDongHo()` **một lần ngay** để khỏi chờ 1 giây mới thấy giờ.
- `setInterval(hàm, 1000)`: lặp lại hàm **mỗi 1000 ms, mãi mãi**. (`setTimeout` chỉ chạy **một lần** sau khi chờ.)
- Chú ý truyền `capNhatDongHo` không có `()`: truyền hàm, không gọi ngay.

## 4.4. Đổi màu nền
```js
const dsMau = ["#f4f8fb", "#fff4e6", "#eaf7ee", "#f5eefa"];
let viTriMau = 0;
document.getElementById("hd-nut-mau").addEventListener("click", function () {
  document.body.classList.remove("toi");
  viTriMau = (viTriMau + 1) % dsMau.length;
  document.body.style.setProperty("--mau-nen", dsMau[viTriMau]);
});
```
- `addEventListener("click", ...)`: khi bấm nút thì chạy hàm.
- `classList.remove("toi")`: thoát chế độ tối trước.
- `(viTriMau + 1) % dsMau.length`: tăng 1, tới cuối thì quay về 0 (xoay vòng 4 màu).
- `style.setProperty("--mau-nen", ...)`: **gán trực tiếp biến CSS** lên `body`. Vì ghi trên `body` nên thắng giá trị `:root`; mọi `var(--mau-nen)` đổi theo.

## 4.5. Chế độ tối / sáng
```js
document.body.classList.toggle("toi");
if (document.body.classList.contains("toi")) {
  document.body.style.removeProperty("--mau-nen");
}
```
- `classList.toggle("toi")`: có class thì bỏ, chưa có thì thêm.
- `contains("toi")`: kiểm tra có class không.
- `removeProperty("--mau-nen")`: xóa màu nền đã chọn ở 4.4. Lý do: style gắn thẳng vào phần tử (inline) mạnh hơn `body.toi` trong file CSS, nếu không xóa thì chế độ tối không đổi được nền.

## 4.6. Đọc văn bản (Text-to-Speech)
```js
if (!("speechSynthesis" in window)) {
  alert("Trình duyệt của bạn không hỗ trợ đọc văn bản.");
  return;
}
if (speechSynthesis.speaking) {
  speechSynthesis.cancel();
  return;
}
let noiDung = window.getSelection().toString().trim();
if (noiDung === "") {
  noiDung = document.getElementById("gioi-thieu").innerText;
}
const doc = new SpeechSynthesisUtterance(noiDung);
doc.lang = "vi-VN";
speechSynthesis.speak(doc);
```
Từng bước:
1. Kiểm tra trình duyệt có `speechSynthesis` không; không có thì báo và thoát (`return`).
2. Đang đọc (`speaking`) mà bấm nữa thì `cancel()` để dừng.
3. `window.getSelection().toString()`: lấy **đoạn người dùng bôi đen**; `trim()` cắt khoảng trắng hai đầu.
4. Không bôi đen (rỗng) thì lấy chữ của section `gioi-thieu`.
5. Tạo `SpeechSynthesisUtterance` (một "câu cần đọc"), đặt `lang = "vi-VN"` để đọc giọng Việt, rồi `speak()`.

## 4.7. Menu ☰ trên điện thoại
```js
const menu = document.getElementById("hd-menu");
document.getElementById("hd-nut-menu").addEventListener("click", function () {
  menu.classList.toggle("mo");
});
const dsLink = menu.querySelectorAll("a");
for (let i = 0; i < dsLink.length; i++) {
  dsLink[i].addEventListener("click", function () {
    menu.classList.remove("mo");
  });
}
```
- Bấm ☰: bật/tắt class `mo` (CSS `.hd-menu.mo` hiện menu).
- `querySelectorAll("a")` lấy mọi link trong menu; vòng `for` gắn sự kiện: bấm link nào thì đóng menu lại.

## 4.8. Dòng cuối
`if (typeof module !== "undefined") module.exports = { chuoiThoiGian };`: giống `data.js`, chỉ để Node test.

---

# Phần 5: Hàm/biến người khác dùng

| Tên | Ở file | Dùng để | Ai dùng |
|---|---|---|---|
| `tours` | `data.js` | mảng 6 tour | A (danh sách tour), C (chọn tour) |
| `chuyenBay` | `data.js` | mảng chuyến bay | B (tra cứu) |
| `dinhDangTien(so)` | `data.js` | số → `"2.990.000đ"` | A, B, C |

**Cảnh báo:** các file JS dùng chung một phạm vi toàn cục. Tên của mình là `tours`, `chuyenBay`, `dinhDangTien`, `them0`, `chuoiThoiGian`, `capNhatDongHo`; A, B, C **không được đặt trùng** (trùng `const`/`let` → lỗi, cả file ngừng chạy) và phải đặt tên theo phần của mình (vd `veTheTour`, `timChuyenBay`, `datTour`).

7 id section: `trang-chu`, `gioi-thieu`, `tour`, `chuyen-bay`, `dat-tour`, `don-cua-toi`, `lien-he`.

---

# Phần 6: Chạy test

```
node tests/kiemtra_ban.js
```
Kết quả đúng là 2 dòng:
```
data.js OK
ban.js OK
```
Có lỗi thì Node in `AssertionError` và dừng.

---

# Phần 7: Câu hỏi thầy có thể hỏi

- **Tại sao `data.js` phải nạp trước?** Vì file sau (`ban.js`, `a.js`, `b.js`, `c.js`) dùng `tours`, `chuyenBay`, `dinhDangTien`; nạp sau thì lúc chạy các biến chưa tồn tại, báo lỗi.
- **`setInterval` khác `setTimeout`?** `setInterval` lặp mãi theo chu kỳ; `setTimeout` chạy đúng một lần sau khi chờ.
- **Biến CSS là gì?** Một tên đặt cho giá trị (`--mau-chinh`), dùng bằng `var(--mau-chinh)`; đổi một chỗ là đổi cả trang.
- **Tại sao đặt script cuối `<body>`?** Để HTML dựng xong rồi JS mới tìm phần tử.
- **`classList.toggle` làm gì?** Có class thì xóa, chưa có thì thêm.
- **Tại sao `getMonth() + 1`?** Vì tháng đếm từ 0 đến 11.
- **Tại sao có `typeof module`?** Trình duyệt không có `module`; dòng này chỉ chạy trên Node để test.
- **Tại sao phải `removeProperty` khi bật chế độ tối?** Style gắn trực tiếp vào `body` mạnh hơn CSS trong file, che mất màu tối.
- **`position: sticky` là gì?** Cuộn bình thường, tới mép trên thì dính lại.
- **`flex-wrap: wrap` để làm gì?** Hết chỗ thì phần tử xuống dòng.

---

# Phần 8: Nếu bị xóa thì viết lại từ đâu

## Thứ tự viết
1. **`data.js`** (dễ nhất, các bạn khác cần)
   - Viết mảng `tours` (id, ten, diaDiem, soNgay, gia, mau, moTa, lichTrinh) và `chuyenBay` (ma, hang, tu, den, ngay, gio, gia).
   - Hàm `dinhDangTien`: `String(so)` → vòng `for` → `if (i > 0 && (chuoi.length - i) % 3 === 0) kq += "."` → `return kq + "đ"`.
   - Dòng cuối: `if (typeof module !== "undefined") module.exports = {...}`.
2. **`index.html`**: `<head>` (4 link CSS) → header (logo, `nav#hd-menu`, đồng hồ, 4 nút có id `hd-nut-nghe/mau/toi/menu`) → 7 section (đúng id) → footer → 5 thẻ script, `data.js` đầu tiên.
3. **`chung.css`**:
   - `:root` 4 biến + `body.toi` ghi đè 3 biến.
   - `body` dùng `var(...)`.
   - `.hd-header { position: sticky; top: 0; z-index: 100 }`, `.hd-thanh` flex + `flex-wrap: wrap`.
   - `section { scroll-margin-top: 110px }`, `html { scroll-behavior: smooth }`.
   - `.nut:hover` có `translateY(-2px)`.
   - `@media (max-width: 768px)`: ẩn `.hd-chu`, hiện `#hd-nut-menu`, `.hd-menu` ẩn dọc, `.hd-menu.mo` hiện.
4. **`ban.js`**, viết theo thứ tự:
   - `them0` → `chuoiThoiGian` (Date + mảng `thu`, nhớ `getMonth() + 1`).
   - Bọc phần còn lại trong `if (typeof document !== "undefined")`.
   - Đồng hồ: `capNhatDongHo()` + `setInterval(capNhatDongHo, 1000)`.
   - Đổi màu: `(viTriMau + 1) % dsMau.length` + `style.setProperty("--mau-nen", ...)`.
   - Tối/sáng: `classList.toggle("toi")` + `removeProperty` khi bật tối.
   - Đọc: kiểm tra `"speechSynthesis" in window`, không có thì `alert` rồi `return`; nếu `speechSynthesis.speaking` thì `cancel()` rồi `return`; còn lại `getSelection` + `SpeechSynthesisUtterance` + `lang = "vi-VN"` + `speak`.
   - Menu: `classList.toggle("mo")`, rồi vòng `for` qua các link trong menu, bấm link thì `classList.remove("mo")`.
5. Chạy `node tests/kiemtra_ban.js`, phải thấy `data.js OK` và `ban.js OK`; rồi mở `index.html` bấm thử từng nút.

## Tự kiểm tra (trả lời được hết là ổn)
- [ ] Vì sao `chung.css` nạp trước `a.css`?
- [ ] Vì sao `data.js` nạp trước `ban.js`?
- [ ] Biến CSS khai báo ở đâu, dùng thế nào?
- [ ] Chế độ tối hoạt động ra sao (class nào, ghi đè biến nào)?
- [ ] Vì sao phải `removeProperty` khi bật chế độ tối?
- [ ] Giải thích từng dòng `dinhDangTien` với số `2990000`.
- [ ] `setInterval` khác `setTimeout` thế nào; vì sao gọi `capNhatDongHo()` một lần trước?
- [ ] Vì sao `getMonth() + 1`?
- [ ] Nút 🔊 đọc gì khi có và khi không bôi đen?
- [ ] Menu ☰ chỉ hiện khi nào, class `mo` do ai thêm?
- [ ] Vì sao có `typeof module` và `typeof document`?
