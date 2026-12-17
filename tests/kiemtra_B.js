// Test phần B: node tests/kiemtra_B.js
const assert = require("assert");
const data = require("../js/data.js");
global.chuyenBay = data.chuyenBay;
global.dinhDangTien = data.dinhDangTien;
const b = require("../js/b.js");

// lọc theo nơi đi + nơi đến
assert.strictEqual(b.locChuyenBay("Hồ Chí Minh", "Hà Nội", "").length, 2);
// có chọn ngày: chỉ lấy đúng ngày
assert.strictEqual(b.locChuyenBay("Hồ Chí Minh", "Hà Nội", "2026-12-20").length, 2);
assert.strictEqual(b.locChuyenBay("Hồ Chí Minh", "Hà Nội", "2026-12-21").length, 0);
// cặp không có chuyến
assert.strictEqual(b.locChuyenBay("Hà Nội", "Phú Quốc", "").length, 0);

// đổi ngày ISO sang dd/mm/yyyy
assert.strictEqual(b.ngayVN("2026-12-20"), "20/12/2026");

// bảng rỗng và bảng có dữ liệu
assert.ok(b.veBangChuyenBay([]).includes("Không tìm thấy chuyến bay phù hợp"));
const html = b.veBangChuyenBay(b.locChuyenBay("Hồ Chí Minh", "Hà Nội", ""));
assert.ok(html.includes("VN201") && html.includes("1.590.000đ") && html.includes("20/12/2026"));

console.log("b.js OK");
