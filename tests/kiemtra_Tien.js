const assert = require("assert");
const { tours, chuyenBay, dinhDangTien } = require("../js/data.js");
assert.strictEqual(dinhDangTien(2990000), "2.990.000đ");
assert.strictEqual(dinhDangTien(500), "500đ");
assert.strictEqual(tours.length, 6);
assert.deepStrictEqual(tours.map(t => t.gia), [2990000, 5490000, 2490000, 3290000, 4790000, 3590000]);
assert.ok(chuyenBay.length >= 12 && chuyenBay.length <= 15);
chuyenBay.forEach(c => { assert.match(c.ngay, /^\d{4}-\d{2}-\d{2}$/); assert.notStrictEqual(c.tu, c.den); });
assert.strictEqual(new Set(tours.map(t => t.id)).size, 6);
tours.forEach(t => assert.strictEqual(t.lichTrinh.length, parseInt(t.soNgay)));
[["Hồ Chí Minh", "Hà Nội"], ["Hà Nội", "Hồ Chí Minh"], ["Hồ Chí Minh", "Đà Nẵng"],
 ["Hồ Chí Minh", "Phú Quốc"], ["Hồ Chí Minh", "Đà Lạt"], ["Hồ Chí Minh", "Nha Trang"]].forEach(([tu, den]) => {
  assert.ok(chuyenBay.filter(c => c.tu === tu && c.den === den).length >= 2, tu + " -> " + den);
});
chuyenBay.forEach(c => { assert.ok(c.ngay >= "2026-12-20" && c.ngay <= "2027-01-10"); assert.ok(c.gia >= 800000 && c.gia <= 3000000); });
assert.strictEqual(new Set(chuyenBay.map(c => c.ma)).size, chuyenBay.length);
assert.strictEqual(dinhDangTien(0), "0đ");
assert.strictEqual(dinhDangTien(1000), "1.000đ");
tours.forEach(t => assert.match(t.mau, /^#[0-9a-f]{6}$/i));
console.log("data.js OK");
const { chuoiThoiGian } = require("../js/Tien.js");
assert.strictEqual(chuoiThoiGian(new Date(2026, 11, 21, 9, 5, 3)), "09:05:03 – Thứ Hai, 21/12/2026");
assert.strictEqual(chuoiThoiGian(new Date(2026, 11, 20, 23, 59, 59)), "23:59:59 – Chủ nhật, 20/12/2026");
console.log("ban.js OK");
