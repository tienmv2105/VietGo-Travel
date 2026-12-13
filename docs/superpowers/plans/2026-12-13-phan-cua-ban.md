# Phần của Bạn (trưởng nhóm) – Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Dựng khung chung của web VietGo Travel để A, B, C pull về làm song song: `index.html`, `css/chung.css`, `js/data.js`, `js/ban.js`, cùng tài liệu.

**Architecture:** Một trang `index.html` có header, 7 section trống (có `id`, tiêu đề, chỗ đánh dấu cho từng người) và footer. `data.js` khai báo dữ liệu + `dinhDangTien`. `ban.js` chứa đồng hồ, đổi màu nền, chế độ tối, Text-to-Speech, menu điện thoại.

**Tech Stack:** HTML/CSS/JS thuần, không thư viện. Kiểm tra logic bằng `node tests/kiemtra_ban.js` (assert), kiểm tra giao diện bằng trình duyệt.

**Spec:** `docs/superpowers/specs/2026-12-13-vietgo-travel-design.md` (§5, §6, §7, §8 "Bạn", §9, §10, §11)

## Global Constraints

- `<html lang="vi">`, `<meta charset="UTF-8">`, `<meta name="viewport" content="width=device-width, initial-scale=1.0">`.
- Mở trực tiếp file, không server; phần của Bạn không dùng thư viện ngoài.
- Tiền tố class/id của Bạn: `hd-` (header), `ft-` (footer). Ngoại lệ: id 7 section: `trang-chu`, `gioi-thieu`, `tour`, `chuyen-bay`, `dat-tour`, `don-cua-toi`, `lien-he`.
- Lớp chung chỉ khai báo trong `chung.css`: `.nut`, `.loi`, `.khung` (container), `.tieu-de-muc`.
- Biến màu trong `:root`: `--mau-chinh: #1f6fb2`, `--mau-nen`, `--mau-chu`, `--mau-the`; `body.toi` đổi các biến sang tông tối.
- Một mốc responsive: `@media (max-width: 768px)`.
- Thứ tự script cuối `<body>`: `data.js`, `ban.js`, `b.js`, `a.js`, `c.js`. CSS: `chung.css`, `a.css`, `b.css`, `c.css`.
- Tên biến/hàm tiếng Việt không dấu camelCase. Code đơn giản, có chú thích tiếng Việt ngắn.

## Review Focus

1. Trình duyệt không có giọng `vi-VN` hoặc không hỗ trợ `speechSynthesis` → vẫn đọc bằng giọng mặc định hoặc `alert` báo, không lỗi console.
2. Bấm "Đổi màu" khi đang tối → tắt tối rồi đổi; bật tối sau khi đã đổi màu → nền tối thật (không giữ nền nhạt).
3. Giờ/phút/giây < 10 hiện có số 0 đứng trước (`09:05:03`).
4. File CSS/JS của A, B, C chưa tồn tại → trang vẫn chạy, không vỡ phần của Bạn (chỉ 404 trong console). Tạo sẵn file rỗng có chú thích để tránh 404.
5. Màn hình hẹp: menu ẩn, nút ☰ mở/đóng được, bấm link thì menu đóng; header không tràn ngang.

---

### Task 1: Khung `index.html` + `css/chung.css` + file rỗng cho A, B, C

**Files:**
- Create (đổi tên): `main.html` → `index.html`
- Create: `css/chung.css`, `css/a.css`, `css/b.css`, `css/c.css`, `js/a.js`, `js/b.js`, `js/c.js`, `images/.gitkeep`

**Interfaces:**
- Produces: các id trong header mà `ban.js` dùng: `hd-dong-ho`, `hd-nut-nghe`, `hd-nut-mau`, `hd-nut-toi`, `hd-nut-menu`, `hd-menu` (thẻ `<nav>`). Mỗi section có `<h2 class="tieu-de-muc">` và một chú thích `<!-- PHẦN CỦA A: chỉ sửa trong section này -->`. Footer: `© 2026 VietGo Travel – Nhóm …. All rights reserved.`
- File a/b/c chỉ có 1 dòng chú thích người phụ trách.

- [ ] Step 1: `git mv main.html index.html`, viết khung theo spec §6 (menu 7 link, đồng hồ, 3 nút, nút ☰).
- [ ] Step 2: Viết `chung.css`: biến màu, `body.toi`, header cố định (`position: sticky`), menu ngang, `.nut` có hover (`transform` + đổi màu), section, footer, `scroll-margin-top` để header không che tiêu đề, `@media 768px` ẩn menu / hiện ☰ / `nav.mo` hiện dọc.
- [ ] Step 3: Tạo các file rỗng cho A, B, C và `images/.gitkeep`.
- [ ] Step 4: Mở trong trình duyệt ở 1280px và 375px: không lỗi console, menu cuộn tới đúng section.
- [ ] Step 5: Commit `Dựng khung index.html và chung.css`.

### Task 2: `js/data.js` + kiểm tra bằng node

**Files:**
- Create: `js/data.js`, `tests/kiemtra_ban.js`

**Interfaces:**
- Produces (toàn cục): `tours` (6 phần tử, khóa `id, ten, diaDiem, soNgay, gia, mau, moTa, lichTrinh`), `chuyenBay` (12–15 phần tử, khóa `ma, hang, tu, den, ngay "YYYY-MM-DD", gio "HH:MM", gia`), `dinhDangTien(so) -> string`.
- Cuối `data.js`: `if (typeof module !== "undefined") module.exports = { tours, chuyenBay, dinhDangTien };` (chỉ để node test; trình duyệt bỏ qua).

- [ ] Step 1: Viết test (thất bại vì chưa có file):
```js
const assert = require("assert");
const { tours, chuyenBay, dinhDangTien } = require("../js/data.js");
assert.strictEqual(dinhDangTien(2990000), "2.990.000đ");
assert.strictEqual(dinhDangTien(500), "500đ");
assert.strictEqual(tours.length, 6);
assert.deepStrictEqual(tours.map(t => t.gia), [2990000, 5490000, 2490000, 3290000, 4790000, 3590000]);
assert.ok(chuyenBay.length >= 12 && chuyenBay.length <= 15);
chuyenBay.forEach(c => { assert.match(c.ngay, /^\d{4}-\d{2}-\d{2}$/); assert.notStrictEqual(c.tu, c.den); });
assert.strictEqual(new Set(tours.map(t => t.id)).size, 6);
console.log("data.js OK");
```
- [ ] Step 2: `node tests/kiemtra_ban.js` → lỗi không tìm thấy module.
- [ ] Step 3: Viết `data.js` theo spec §7 (6 tour đúng thứ tự + giá; chuyến bay 20/12/2026 – 10/01/2027, mỗi tuyến phổ biến ≥ 2 chuyến). `dinhDangTien`: vòng lặp chèn dấu chấm mỗi 3 chữ số (dễ giải thích hơn `toLocaleString`).
- [ ] Step 4: `node tests/kiemtra_ban.js` → `data.js OK`.
- [ ] Step 5: Commit `Thêm database giả data.js`.

### Task 3: `js/ban.js`

**Files:**
- Create: `js/ban.js`; Modify: `tests/kiemtra_ban.js`

**Interfaces:**
- Consumes: id header ở Task 1.
- Produces: `chuoiThoiGian(d: Date) -> string` dạng `"09:05:03 – Thứ Hai, 21/12/2026"` (Chủ nhật → `"Chủ nhật"`). Không hàm nào khác được người khác dùng.
- Cuối file: export `chuoiThoiGian` cho node như Task 2; mọi đoạn đụng `document` bọc trong `if (typeof document !== "undefined")`.

- [ ] Step 1: Thêm test:
```js
const { chuoiThoiGian } = require("../js/ban.js");
assert.strictEqual(chuoiThoiGian(new Date(2026, 11, 21, 9, 5, 3)), "09:05:03 – Thứ Hai, 21/12/2026");
assert.strictEqual(chuoiThoiGian(new Date(2026, 11, 20, 23, 59, 59)), "23:59:59 – Chủ nhật, 20/12/2026");
console.log("ban.js OK");
```
- [ ] Step 2: Chạy → lỗi thiếu module.
- [ ] Step 3: Viết `ban.js`: `chuoiThoiGian` + `setInterval` 1 giây; đổi màu (mảng 4 màu nhạt, xoay vòng, tắt `toi` trước); nút tối (toggle `toi`, xóa `--mau-nen` inline); TTS theo spec §8 (bôi đen → đọc đoạn đó, không thì đọc `#gioi-thieu`; đang đọc → dừng; không hỗ trợ → `alert`); menu ☰ toggle `mo`, bấm link đóng menu.
- [ ] Step 4: `node tests/kiemtra_ban.js` → cả 2 dòng OK.
- [ ] Step 5: Kiểm tra trình duyệt theo Review Focus 1, 2, 3, 5.
- [ ] Step 6: Commit `Thêm ban.js: đồng hồ, đổi màu, chế độ tối, TTS, menu`.

### Task 4: Tài liệu + push

**Files:**
- Create: `GIAI_THICH_Ban.md`, `HUONG_DAN_GIT.md`

- [ ] Step 1: `GIAI_THICH_Ban.md`: theo thứ tự trình duyệt chạy (HTML → CSS → data.js → ban.js), giải thích biến CSS, `setInterval`, `Date`, `classList`, `speechSynthesis`; cuối file mục "Nếu bị xóa thì viết lại từ đâu".
- [ ] Step 2: `HUONG_DAN_GIT.md`: clone, `git pull → sửa → git add <file của mình> → git commit → git push`, xử lý xung đột ở `index.html`, quy ước chỉ sửa section của mình.
- [ ] Step 3: Commit `Thêm tài liệu giải thích và hướng dẫn Git`, `git push`.
