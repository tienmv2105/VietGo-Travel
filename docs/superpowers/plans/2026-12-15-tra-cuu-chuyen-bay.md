# Tra cứu chuyến bay (phần B) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans. Steps use checkbox (`- [ ]`) syntax.

**Goal:** Form tra cứu chuyến bay (nơi đi, nơi đến, ngày) và bảng kết quả trong `#chuyen-bay`.

**Architecture:** Logic thuần (`locChuyenBay`, `ngayVN`, `veBangChuyenBay`) tách khỏi DOM để test bằng node; `timChuyenBay()` nối form với logic. Giao diện dùng `.the`, `.nut`, `.loi` của `chung.css`.

**Tech Stack:** HTML/CSS/JS thuần, test bằng `node` + `assert`.

**Spec:** `docs/superpowers/specs/2026-12-15-tra-cuu-chuyen-bay-design.md`

## Global Constraints
- Chỉ sửa `#chuyen-bay` trong `index.html`, `css/b.css` (tiền tố `bay-`), `js/b.js`, thêm `tests/kiemtra_B.js`.
- Không trùng tên toàn cục: `tours chuyenBay dinhDangTien them0 chuoiThoiGian capNhatDongHo tourInfo test displayOrder veTheTour hienLichTrinh datTourNay datLoiLienHe kiemTraLienHe`.
- Chú thích tiếng Việt ngắn, tên không dấu camelCase, DOM bọc trong `if (typeof document !== "undefined")`, cuối file `module.exports`.
- Một mốc `@media (max-width: 768px)`.

## Review Focus
- Nơi đi trùng nơi đến → `alert`, không vẽ bảng.
- Không có ngày → bỏ qua điều kiện ngày; có ngày → so khớp đúng ngày.
- Cặp không có chuyến (Hà Nội → Phú Quốc) → dòng "Không tìm thấy chuyến bay phù hợp".
- Chọn ngày ngoài 2026-12-20..2027-01-10 → ô ngày chặn bằng `min`/`max`; nếu gõ tay thì kết quả rỗng.

### Task 1: Logic lọc và vẽ bảng (có test)
**Files:** Create `tests/kiemtra_B.js`; Modify `js/b.js`
**Interfaces:** Produces `locChuyenBay(tu: string, den: string, ngay: string) -> object[]` (`ngay` rỗng = bỏ qua), `ngayVN(iso: string) -> string` ("2026-12-20" → "20/12/2026"), `veBangChuyenBay(ds: object[]) -> string` (HTML; rỗng → chữ "Không tìm thấy chuyến bay phù hợp").
- [ ] Viết `tests/kiemtra_B.js`: HCM→Hà Nội = 2 chuyến; kèm ngày "2026-12-20" = 2, "2026-12-21" = 0; Hà Nội→Phú Quốc = 0; `ngayVN`; bảng rỗng có câu báo; bảng có "1.590.000đ" và "VN201".
- [ ] Chạy `node tests/kiemtra_B.js`, thấy FAIL (hàm chưa có).
- [ ] Cài 3 hàm trong `js/b.js` + `module.exports`.
- [ ] Chạy lại, thấy `b.js OK`.

### Task 2: Form, nối DOM, giao diện
**Files:** Modify `index.html` (section `#chuyen-bay`), `js/b.js`, `css/b.css`
**Interfaces:** Consumes Task 1. Produces `timChuyenBay()` (đọc `#bay-tu`, `#bay-den`, `#bay-ngay`; trùng nơi → `alert`; ghi kết quả vào `#bay-ket-qua`).
- [ ] HTML: form `#bay-form` (2 `<select>` 6 thành phố, `<input type="date" min="2026-12-20" max="2027-01-10">`, nút Tìm) + `#bay-ket-qua`.
- [ ] JS: bắt `submit` của `#bay-form` gọi `timChuyenBay()`.
- [ ] CSS: form lưới tự co, bảng cuộn ngang trên điện thoại, hợp chế độ tối.
- [ ] Kiểm tra trên trình duyệt: tìm có kết quả, không kết quả, trùng nơi, điện thoại, chế độ tối; `node tests/kiemtra_Tien.js` và `kiemtra_B.js` vẫn OK.
