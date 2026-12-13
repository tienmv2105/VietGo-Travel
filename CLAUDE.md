# VietGo Travel — map for Claude

Student group project (4 people, Web Design course). One static page, plain HTML/CSS/JS, no build, no server, no framework. Open `index.html` directly. Grading rule: every member must understand and be able to rewrite their own part → keep code short, simple, beginner-level, with short Vietnamese comments.

Read this file first; open other files only for the part you are touching.

## Owners → files (never edit another owner's files/sections)

| Owner | index.html | CSS | JS | Class/id prefix |
|---|---|---|---|---|
| Tiến (lead, "Bạn") | header, footer, skeleton | `css/chung.css` | `js/data.js`, lead JS (`js/ban.js`, being renamed to `js/Tien.js`) | `hd-`, `ft-` |
| A | `#trang-chu` `#gioi-thieu` `#tour` `#lien-he` | `css/a.css` | `js/a.js` | `bia-` `gt-` `tour-` `lh-` |
| B | `#chuyen-bay` `#don-cua-toi` | `css/b.css` | `js/b.js` | `bay-` `don-` |
| C | `#dat-tour` + `<div id="chat-hop">` (after `</main>`) | `css/c.css` | `js/c.js` | `dat-` `chat-` |

Each section in `index.html` has a `<!-- PHẦN CỦA X -->` marker; the owner edits only inside it (h2 included). The 7 section ids are shared (menu links).

## Load order
CSS: `chung.css` → `a.css` → `b.css` → `c.css`. JS (end of body): `data.js` → lead JS → `b.js` → `a.js` → `c.js`. All files share one global scope (plain scripts, no modules) → duplicate `const`/`let` names crash the whole file.

## Shared contract (globals)
| Name | Defined in | Used by | Does |
|---|---|---|---|
| `tours` (6), `chuyenBay` (15) | data.js | A, B, C | read-only data arrays |
| `dinhDangTien(so)` | data.js | A, B, C | `2990000` → `"2.990.000đ"` |
| `chonTour(id)` | C | A | preselect tour in form, scroll to `#dat-tour` |
| `luuDon(don)`, `layDanhSachDon()`, `huyDon(maDon)`, `hienDonCuaToi()` | B | B, C | localStorage key `"vietgo_don"` (JSON array) |

Order shape: `{ maDon:"D"+Date.now(), ngayDat, loai:"tour"|"bay", ten, hoTen, soNguoi, tongTien, ngayDi }`.
Tour: `{ id, ten, diaDiem, soNgay:"3N2Đ", gia, mau:"#hex", moTa, lichTrinh:[...] }` (`lichTrinh.length === parseInt(soNgay)`).
Flight: `{ ma, hang, tu, den, ngay:"YYYY-MM-DD", gio:"HH:MM", gia }`, dates 2026-12-20..2027-01-10.
Reserved lead names (do not reuse): `tours chuyenBay dinhDangTien them0 chuoiThoiGian capNhatDongHo`.

## chung.css (lead) — reuse, don't redefine
Vars in `:root`: `--mau-chinh #1f6fb2`, `--mau-nen`, `--mau-chu`, `--mau-the`; `body.toi` = dark theme. Shared classes: `.khung` (container), `.tieu-de-muc`, `.nut`, `.loi` (red error text), base `input/select/textarea`. One breakpoint: `@media (max-width: 768px)`; each owner adds their own same-breakpoint block in their file.

## Lead JS features
Clock `#hd-dong-ho` (setInterval 1s, hand-built string, no toLocaleString) · color cycle `--mau-nen` (turns dark mode off first) · dark toggle `body.toi` · TTS button reads selection else `#gioi-thieu` (vi-VN, click again stops) · ☰ toggles `.mo` on `#hd-menu`. DOM code wrapped in `if (typeof document !== "undefined")`; files end with `if (typeof module !== "undefined") module.exports = {...}` so node tests can `require` them.

## Status (2026-12-13)
Done: skeleton, chung.css, data.js, lead JS, tests. `a/b/c.css|js` are 1-line stubs — A/B/C not started.
Open: rename ban.js → Tien.js is half done — `index.html` still loads `js/ban.js` and `tests/kiemtra_Tien.js` still requires `../js/ban.js`.

## Test
`node tests/kiemtra_Tien.js` (plain `assert`, prints `data.js OK` / `ban.js OK`). UI: open `index.html` in a browser, check desktop + ≤768px.

## Conventions
- Identifiers: Vietnamese without accents, camelCase (`timChuyenBay`, `veTheTour`).
- External libs allowed only if the owner can explain/customize them (note it in `GIAI_THICH_x.md`); core must work offline.
- Out of scope: backend, payment, login, real email, i18n, editing orders (cancel only), multiple pages.
- Each owner gets `GIAI_THICH_<Name>.md` (explains code in run order + "how to rewrite if deleted").

## Where to look (only when needed)
- Full spec incl. per-part requirements for A/B/C and chatbot rules: `docs/superpowers/specs/2026-12-13-vietgo-travel-design.md` §8 (A/B/C details), §9 (contract).
- Lead's build plan: `docs/superpowers/plans/2026-12-13-phan-cua-ban.md`.
- Line-by-line explanation of lead code (long, student-facing): `GIAI_THICH_Ban.md`.
- Git workflow for members: `HUONG_DAN_GIT.md`.
- `PhanCong_MiniProject.xlsx`: task assignment (convert with `markitdown` to read).
