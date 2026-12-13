# Hướng dẫn Git cho nhóm VietGo Travel

Repo: https://github.com/tienmv2105/VietGo-Travel (repo **riêng tư**).
Việc đầu tiên: mở email mời cộng tác (collaborator invite) từ GitHub và bấm **Accept invitation**. Chưa chấp nhận thì không clone được.

---

## 1. Cài Git và đăng nhập (làm một lần)

1. Cài Git: https://git-scm.com/downloads (Mac có thể gõ `git --version`, máy sẽ tự gợi ý cài).
2. Khai báo tên và email (dùng email GitHub của bạn):
```
git config --global user.name "Tên của bạn"
git config --global user.email "email@cua-ban.com"
git config --global pull.rebase false
```
(Dòng `pull.rebase false` giúp `git pull` không bị hỏi cách gộp khi hai người cùng push.)
3. Đăng nhập GitHub, chọn một trong hai cách:
   - Cách dễ: cài GitHub CLI rồi chạy `gh auth login`, làm theo hướng dẫn trên màn hình.
   - Hoặc dùng HTTPS + token: khi `git clone` hỏi mật khẩu thì dán **Personal Access Token** (tạo ở GitHub → Settings → Developer settings → Personal access tokens), không dùng mật khẩu tài khoản.

## 2. Clone (lấy code về máy, làm một lần)
```
git clone https://github.com/tienmv2105/VietGo-Travel.git
cd VietGo-Travel
```
Mở thư mục này bằng VS Code.

## 3. Mở trang web để xem
- Cách 1: nhấp đúp file `index.html`.
- Cách 2: trong VS Code cài extension **Live Server**, chuột phải `index.html` → **Open with Live Server** (tự tải lại khi lưu file).

---

## 4. Mỗi lần làm việc (5 bước)

```
git pull
(sửa file của mình)
git add <đúng file của mình>
git commit -m "Mô tả ngắn việc đã làm"
git push
```
Ví dụ của A:
```
git pull
git add css/a.css js/a.js index.html
git commit -m "A: thêm danh sách tour"
git push
```
Lưu ý:
- **Luôn `git pull` trước khi bắt đầu sửa** để có code mới nhất của cả nhóm (hoặc commit việc của mình rồi mới `git pull`). Nếu Git báo "local changes would be overwritten": `git add <file của mình>` → `git commit` → rồi `git pull` lại.
- **Không tự chạy** `git reset --hard`, `git checkout .` hay `git stash`: chúng có thể xóa mất việc của bạn. Hỏi trưởng nhóm trước.
- **KHÔNG dùng `git add .`** (nó thêm cả file rác, file của người khác). Chỉ `git add` đúng file mình sửa.
- Chạy `git status` trước `git add` để xem mình đã sửa gì và chắc chắn chỉ có file của mình.

---

## 5. Ai sở hữu file nào

| Người | `index.html` | CSS | JS |
|---|---|---|---|
| Tiến (trưởng nhóm) | khung, header, footer | `css/chung.css` | `js/data.js`, `js/ban.js` |
| A | section `trang-chu`, `gioi-thieu`, `tour`, `lien-he` | `css/a.css` | `js/a.js` |
| B | section `chuyen-bay`, `don-cua-toi` | `css/b.css` | `js/b.js` |
| C | section `dat-tour` + khối chatbot `#chat-hop` (nằm dưới `</main>`) | `css/c.css` | `js/c.js` |

Quy tắc: **chỉ sửa trong section của mình** ở `index.html` (có comment "PHẦN CỦA ..."). **Mọi thứ trong section của bạn là của bạn, kể cả tiêu đề `h2`.** C còn có khối `<div id="chat-hop">` (chatbot) dưới `</main>`. Không sửa file của người khác; muốn đổi thứ của người khác thì nhắn người phụ trách phần đó (không chắc thì hỏi trưởng nhóm).

### Quy ước đặt tên (tiền tố) để không trùng
| Người | Tiền tố class/id |
|---|---|
| Bạn | `hd-`, `ft-` |
| A | `bia-`, `gt-`, `tour-`, `lh-` |
| B | `bay-`, `don-` |
| C | `dat-`, `chat-` |

Ví dụ: A viết `.tour-the`, B viết `.bay-ket-qua`, C viết `.chat-hop`.

**Tên hàm/biến JS toàn cục cũng theo phần của mình** (vd A: `veTheTour`, B: `timChuyenBay`, C: `datTour`). **Không dùng lại** tên của trưởng nhóm: `tours`, `chuyenBay`, `dinhDangTien`, `them0`, `chuoiThoiGian`, `capNhatDongHo`. Lý do: mọi file JS dùng chung một phạm vi toàn cục, trùng tên `const`/`let` → lỗi, cả file ngừng chạy.

### Lớp dùng chung (chỉ có trong `chung.css`)
`.nut`, `.loi`, `.khung`, `.tieu-de-muc` và style chung cho `input, select, textarea` đã có sẵn. **Đừng viết lại** trong `a.css`, `b.css`, `c.css`; cứ dùng class đó trong HTML.

---

## 6. Gặp sự cố

### 6.1. `git push` bị từ chối (rejected)
Có người đã push trước bạn. Làm:
```
git pull --no-edit
git push
```
Nếu vẫn mở ra một trình soạn thảo (vim), gõ `:wq` rồi Enter. Nếu `git pull` báo `CONFLICT` thì làm theo mục 6.2.

### 6.2. Xung đột (conflict) ở `index.html`
Xảy ra khi hai người cùng sửa một chỗ. Sau `git pull`, Git báo `CONFLICT` và đánh dấu trong file:
```
<<<<<<< HEAD
(phần của bạn)
=======
(phần của người khác)
>>>>>>> 3f2a1bc
```
Cách xử lý:
1. Mở `index.html` trong VS Code, tìm `<<<<<<<`.
2. Thường mỗi bên sửa một section khác nhau → **giữ cả hai phần**.
3. **Xóa 3 dòng đánh dấu** `<<<<<<<`, `=======`, `>>>>>>>`.
4. Lưu file, mở thử trang xem còn chạy không.
5. Rồi:
```
git add index.html
git commit -m "Gộp xung đột index.html"
git push
```
(Giữ nguyên nội dung `<section>` của người khác, đừng xóa nhầm.)

### 6.3. Không chắc thì hỏi
Thấy lạ, sợ làm hỏng, hoặc không hiểu thông báo: **dừng lại và nhắn trưởng nhóm**, đừng thử bừa (đặc biệt đừng `git push --force`).

### 6.4. Không commit file khóa của Excel/LibreOffice
File bắt đầu bằng `.~` hoặc `~$` (vd `.~lock.abc.xlsx#`, `~$abc.xlsx`) là file khóa tạm khi đang mở. **Không `git add` chúng**. Vì mình chỉ `git add` đúng file của mình nên sẽ không dính.

---

### 6.5. File `.gitignore`
Repo có sẵn `.gitignore` để Git bỏ qua file khóa `.~*`, `~$*`, file `.DS_Store` và thư mục `.superpowers/`.

---

## Tóm tắt nhanh
`git pull` → sửa → `git add <file của mình>` → `git commit -m "..."` → `git push`
