# Form tra cứu chuyến bay (phần B) – thiết kế ngắn

Đã duyệt: 2026-12-15.

## Mục đích
Làm xong phần "tra cứu" của B trong `#chuyen-bay` để B đạt yêu cầu đề, code đủ ngắn để B tự giải thích và viết lại.

## Mục tiêu
- Form: chọn nơi đi, nơi đến, ngày (không bắt buộc), nút "Tìm".
- Kết quả hiện trong bảng. Không có kết quả → dòng "Không tìm thấy chuyến bay phù hợp".
- Nơi đi trùng nơi đến → `alert` báo lỗi.

## Không làm
- Cột/nút "Đặt vé", `luuDon`, `layDanhSachDon`, `huyDon`, `hienDonCuaToi` (thuộc nhiệm vụ lưu đơn của B).
- Tự tìm khi đổi ô chọn (spec yêu cầu bấm "Tìm").

## Ràng buộc
- Chỉ sửa trong section `#chuyen-bay`, `css/b.css` (tiền tố `bay-`), `js/b.js`. Không đặt trùng tên toàn cục (`tours chuyenBay dinhDangTien them0 chuoiThoiGian capNhatDongHo`).
- Code ngắn, mức người mới, chú thích tiếng Việt, tên không dấu camelCase (`timChuyenBay`).
- DOM code bọc trong `if (typeof document !== "undefined")`.
- Dùng `chuyenBay`, `dinhDangTien` từ `data.js`.

## Cách làm (một cách, vì spec đã quy định)
- 6 thành phố gõ sẵn trong HTML: Hồ Chí Minh, Hà Nội, Đà Nẵng, Phú Quốc, Nha Trang, Đà Lạt.
- `timChuyenBay()` dùng `chuyenBay.filter(...)` theo nơi đi + nơi đến (+ ngày nếu có chọn, so khớp đúng ngày).
- Ngày hiển thị dạng `dd/mm/yyyy`; giá bằng `dinhDangTien`.
- Ô ngày chỉ chọn trong 2026-12-20 .. 2027-01-10 (quyết định của người làm).
- Giao diện theo phong cách đã làm cho A: form trong thẻ `.the`, nút `.nut`, bảng cuộn ngang trên điện thoại, mốc `@media (max-width: 768px)`.

## Để người làm quyết
Chi tiết nhỏ về bố cục bảng và nhãn cột.
