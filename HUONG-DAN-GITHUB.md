# Hướng dẫn dùng GitHub cho repo An Corner

Tài liệu này viết cho người **chưa từng dùng GitHub**. Cứ làm theo đúng thứ tự, không cần hiểu hết lý thuyết.

Mục lục:

- [Phần 0 — Hiểu nhanh trong 2 phút](#phần-0--hiểu-nhanh-trong-2-phút)
- [Phần 1 — Đẩy repo lên GitHub lần đầu](#phần-1--đẩy-repo-lên-github-lần-đầu-chỉ-làm-một-lần)
- [Phần 2 — Mời người khác vào review](#phần-2--mời-người-khác-vào-review)
  - [Quy ước bắt buộc — thay cho khoá nhánh](#quy-ước-bắt-buộc--thay-cho-khoá-nhánh)
- [Phần 3 — Dành cho người sửa code](#phần-3--dành-cho-người-sửa-code)
- [Phần 4 — Dành cho người duyệt](#phần-4--dành-cho-người-duyệt)
- [Phần 5 — Thêm một landing page mới](#phần-5--thêm-một-landing-page-mới)
- [Phần 6 — Lỗi thường gặp](#phần-6--lỗi-thường-gặp)
- [Phần 7 — Tra cứu nhanh](#phần-7--tra-cứu-nhanh)

---

## Phần 0 — Hiểu nhanh trong 2 phút

**GitHub là gì.** Một chỗ lưu code trên mạng, ghi nhớ **mọi lần sửa** của **mọi người**. Sửa sai lúc nào cũng quay ngược lại được.

Bốn từ cần nhớ:

| Từ | Nghĩa dễ hiểu |
|---|---|
| **Repository** (repo) | Kho chứa toàn bộ dự án |
| **Commit** | Một lần lưu, kèm ghi chú "vừa sửa gì" |
| **Branch** (nhánh) | Bản sao riêng để sửa thoải mái, không đụng bản đang chạy |
| **Pull Request** (PR) | Lời đề nghị: "em sửa xong rồi, chị xem và duyệt giúp" |

**Vì sao phải dùng nhánh.** Nhánh `main` là bản đang chạy thật. Sửa thẳng lên `main` mà sai là khách vào thấy trang lỗi ngay. Sửa trên nhánh riêng thì dù có sai, `main` vẫn nguyên vẹn, và người duyệt xem trước được toàn bộ thay đổi.

Hình dung quy trình:

```
main  ●───────────────────────────●  ← chỉ đổi khi PR được duyệt
       \                         /
        ●──●──●  sửa thoải mái  /   ← nhánh riêng
        Tạo nhánh → sửa → PR → duyệt → gộp
```

---

## Phần 1 — Đẩy repo lên GitHub lần đầu (chỉ làm một lần)

> Phần này dành cho chị Thanh. Repo đã được chuẩn bị sẵn, chỉ còn bấm đẩy lên.

### Bước 1.1 — Cài GitHub Desktop (nếu chưa có)

Tải tại <https://desktop.github.com>, cài xong mở lên, đăng nhập tài khoản GitHub của An Corner.

### Bước 1.2 — Mở thư mục dự án trong GitHub Desktop

1. Menu **`File`** → **`Add local repository`**
2. Bấm **`Choose…`**, trỏ tới thư mục **`TheManor`**
3. Bấm **`Add repository`**

Nếu hiện ra danh sách file bên trái với dòng chữ xanh lá, nghĩa là đã nhận đúng.

### Bước 1.3 — Đẩy lên GitHub

1. Bấm nút **`Publish repository`** ở thanh trên cùng
2. Điền:
   - **Name:** `the-manor`
   - **Description:** `Landing pages cho thuê căn hộ — An Corner`
   - **Organization:** chọn `An-Corner`
   - **Keep this code private:** xem bảng dưới để quyết
3. Bấm **`Publish repository`**, chờ khoảng 1 phút

| | Để private (có tick) | Để public (bỏ tick) |
|---|---|---|
| Ai xem được | Chỉ người được mời | Bất kỳ ai trên Internet |
| Phù hợp khi | Muốn giữ kín cách làm, nội dung | Không ngại ai xem |
| **Khuyến nghị** | ✅ Nên chọn cái này | |

> **Nếu GitHub Desktop báo repo đã tồn tại:** nghĩa là repo `the-manor` đã được tạo sẵn trên mạng. Lúc đó bấm **`Push origin`** thay vì `Publish repository`.

### Bước 1.4 — Kiểm tra

Mở <https://github.com/An-Corner/the-manor>. Phải thấy:

- [ ] Hai thư mục `the-manor/` và `shared/`
- [ ] File `README.md` hiển thị nội dung ngay bên dưới danh sách file
- [ ] **Không** có thư mục `images/Studio`, `images/1PN`, `feedback` (những thứ này cố tình để ngoài cho repo nhẹ)

---

## Phần 2 — Mời người khác vào review

1. Vào <https://github.com/An-Corner/the-manor>
2. Tab **`Settings`** (bánh răng, ngoài cùng bên phải)
3. Menu trái: **`Collaborators`** → bấm **`Add people`**
4. Gõ tên tài khoản GitHub hoặc email của người cần mời
5. Chọn quyền:

| Quyền | Làm được gì | Cho ai |
|---|---|---|
| **Read** | Chỉ xem | Người chỉ cần theo dõi |
| **Write** | Tạo nhánh, sửa, mở PR | ✅ Anh trưởng phòng |
| **Admin** | Toàn quyền, xoá được cả repo | Chỉ chị Thanh |

6. Người được mời sẽ nhận email, bấm **`Accept invitation`** là xong

> **Nếu vào `Settings` mà thấy dòng "You don't have access to repository options"** — tài khoản đang thiếu quyền Admin trên repo. Vào <https://github.com/orgs/An-Corner/people>, tìm tên mình, xem cột **Role**. Nếu là `Member` thì cần một người đang là `Owner` nâng lên `Owner`.

### Vì sao repo này không khoá được nhánh main

Trên GitHub, tính năng khoá nhánh (branch ruleset) **chỉ miễn phí với repo công khai**. Repo riêng tư của tổ chức muốn dùng thì tổ chức phải nâng lên gói GitHub Team có phí.

Repo này để riêng tư và tổ chức đang dùng gói miễn phí, nên **không có gì chặn kỹ thuật** việc đẩy thẳng lên `main`. Thay vào đó, cả nhóm tuân theo quy ước ở phần dưới.

---

## Quy ước bắt buộc — thay cho khoá nhánh

Vì GitHub không chặn giúp, ba quy ước sau là **thoả thuận giữa các thành viên**. Vi phạm không bị báo lỗi, nhưng hậu quả thì có thật.

### 1. Không bao giờ commit khi đang đứng ở nhánh `main`

Trước khi gõ chữ đầu tiên vào bất kỳ file nào, **nhìn lên ô `Current Branch` ở GitHub Desktop**. Nếu thấy chữ `main`, dừng lại và tạo nhánh mới ngay.

Tự tập thói quen: mở GitHub Desktop → việc đầu tiên là nhìn tên nhánh, không phải mở file.

### 2. Không tự gộp Pull Request của chính mình

Người sửa mở PR, **chị Thanh là người bấm Merge**. Kể cả sửa nhỏ, kể cả chắc chắn đúng. Đây là chốt kiểm tra duy nhất còn lại.

### 3. Mỗi người một thư mục web

Anh sửa `the-manor/` thì chị không sửa cùng lúc, và ngược lại. Tránh được gần như toàn bộ xung đột code.

### Lỡ đẩy thẳng lên main rồi thì làm sao

Bình tĩnh, không mất gì cả — Git nhớ hết.

1. Vào <https://github.com/An-Corner/the-manor/commits/main>
2. Tìm commit vừa đẩy nhầm, bấm vào nó
3. Góc trên bên phải bấm **`Revert`** (nếu không thấy nút này, bấm **`⋯`** để hiện thêm)
4. GitHub tạo một PR hoàn tác — duyệt PR đó là `main` quay về như cũ
5. Sau đó tạo nhánh riêng, làm lại cho đúng quy trình

> Nếu sau này nhóm đông hơn hoặc thấy quy ước bị quên nhiều lần, lúc đó hãy tính tới việc nâng gói GitHub Team.

---

## Phần 3 — Dành cho người sửa code

> Phần này gửi cho anh trưởng phòng.

### Bước 3.1 — Lấy code về máy (chỉ làm lần đầu)

1. Cài **GitHub Desktop** tại <https://desktop.github.com>, đăng nhập
2. **`File`** → **`Clone repository`**
3. Tab **`GitHub.com`**, tìm `An-Corner/the-manor`
4. **`Local path`**: chọn chỗ lưu trên máy — **đừng chọn thư mục nằm trong OneDrive, Google Drive hay Dropbox**, dễ xung đột khi đồng bộ
5. Bấm **`Clone`**

### Bước 3.2 — Trước khi sửa, luôn lấy bản mới nhất

Mỗi lần bắt đầu làm việc:

1. Góc trên bên trái, ô **`Current Branch`** → chọn **`main`**
2. Bấm **`Fetch origin`** rồi **`Pull origin`** (nút này chỉ hiện khi có cập nhật mới)

> **Bỏ qua bước này là nguyên nhân số 1 gây xung đột code.** Chỉ mất 5 giây, đừng bỏ.

### Bước 3.3 — Tạo nhánh riêng

1. Ô **`Current Branch`** → **`New Branch`**
2. Đặt tên **không dấu, viết thường, nối bằng gạch ngang**, mô tả việc đang làm:

| Nên | Không nên |
|---|---|
| `sua-bang-gia-thang-8` | `sửa bảng giá` (có dấu, có khoảng trắng) |
| `them-anh-can-ho-1pn` | `test` (không biết là gì) |
| `sua-loi-popup-mobile` | `nhanh-cua-anh-nam` (không nói lên việc) |

3. Bấm **`Create branch`**

### Bước 3.4 — Sửa file

Mở thư mục vừa clone, sửa file như bình thường bằng VS Code, Notepad++ hay bất kỳ trình soạn thảo nào.

Sửa xong, **mở lại trang bằng trình duyệt để xem thử** trước khi làm bước tiếp theo.

### Bước 3.5 — Lưu lại (commit)

Quay lại GitHub Desktop, danh sách file đã sửa hiện bên trái.

1. Xem lại thay đổi ở khung bên phải: <span style="color:green">xanh lá</span> là dòng thêm vào, <span style="color:red">đỏ</span> là dòng bị xoá. **Đọc lướt qua để chắc không sửa nhầm chỗ nào.**
2. Ô **`Summary`** ở góc dưới trái: viết ngắn gọn vừa làm gì

| Nên viết | Không nên |
|---|---|
| `Cập nhật giá thuê tháng 8` | `update` |
| `Sửa lỗi popup không đóng được trên iPhone` | `fix bug` |
| `Thêm 6 ảnh căn 1PN mới` | `abc` |

3. Ô **`Description`** (không bắt buộc): giải thích thêm nếu thay đổi phức tạp, hoặc **vì sao** lại sửa
4. Bấm **`Commit to <tên-nhánh>`**

> Sửa nhiều việc khác nhau thì nên commit nhiều lần, mỗi lần một việc. Sau này cần xem lại hoặc quay ngược sẽ dễ hơn nhiều.

### Bước 3.6 — Đẩy nhánh lên

Bấm **`Publish branch`** ở thanh trên (lần sau nút này đổi thành **`Push origin`**).

### Bước 3.7 — Mở Pull Request

1. GitHub Desktop hiện dòng **`Create Pull Request`** → bấm vào (hoặc `Ctrl` + `R`)
2. Trình duyệt mở ra, điền:
   - **Tiêu đề:** tóm tắt một câu
   - **Nội dung:** dùng mẫu bên dưới
3. Bấm **`Create pull request`**
4. Bên phải, mục **`Reviewers`** → chọn tài khoản chị Thanh
5. Nhắn chị Thanh một tin để chị biết có PR cần xem

**Mẫu nội dung PR** — copy và điền vào:

```markdown
## Sửa gì
- (liệt kê từng thay đổi)

## Vì sao
- (lý do, hoặc ai yêu cầu)

## Đã kiểm tra
- [ ] Mở trên máy tính, cuộn hết trang
- [ ] Mở trên điện thoại, cuộn hết trang
- [ ] Bấm thử cả tiếng Việt và tiếng Anh
- [ ] Các nút Gọi / Zalo / Kiểm tra căn trống vẫn bấm được
- [ ] Bảng giá hiện đúng số
- [ ] Mở Console trình duyệt (F12), không có lỗi đỏ

## Ảnh chụp màn hình
(kéo thả ảnh trước — sau vào đây)
```

### Bước 3.8 — Sau khi được duyệt

Chị Thanh bấm gộp (Merge). Sau đó:

1. Ô **`Current Branch`** → chọn lại **`main`**
2. Bấm **`Pull origin`** để lấy về bản vừa gộp
3. Xoá nhánh cũ cho gọn: **`Branch`** → **`Delete…`**

---

## Phần 4 — Dành cho người duyệt

> Phần này dành cho chị Thanh.

### Nhận thông báo

GitHub gửi email khi có PR mới. Hoặc vào <https://github.com/An-Corner/the-manor/pulls> để xem danh sách.

### Xem thay đổi

1. Mở PR, bấm tab **`Files changed`**
2. Xem từng thay đổi: <span style="color:green">xanh lá</span> = thêm vào, <span style="color:red">đỏ</span> = xoá đi

**Không cần biết code cũng duyệt được.** Tập trung vào những chỗ là chữ tiếng Việt và tiếng Anh mà khách sẽ đọc — đó là phần dễ sai nhất và cũng là phần chị nắm rõ nhất.

### Muốn xem thử trang thật trước khi duyệt

Nhờ người sửa chụp màn hình đính kèm vào PR, hoặc bảo họ ghi rõ đã kiểm tra những gì. Cách chắc chắn nhất là bảo họ quay một đoạn màn hình ngắn.

### Góp ý một dòng cụ thể

1. Trong tab **`Files changed`**, di chuột vào dòng cần góp ý
2. Bấm dấu **`+`** màu xanh hiện bên trái
3. Gõ góp ý → **`Start a review`**
4. Góp ý xong hết, bấm **`Finish your review`** ở góc trên phải, rồi chọn:

| Chọn | Nghĩa |
|---|---|
| **Comment** | Chỉ góp ý, chưa quyết |
| **Approve** | Đồng ý, cho gộp |
| **Request changes** | Cần sửa lại rồi mới duyệt |

### Đồng ý gộp

1. Bấm **`Merge pull request`** → **`Confirm merge`**
2. Bấm **`Delete branch`** để dọn nhánh đã dùng xong

### Lỡ gộp nhầm, muốn quay lại

Vào PR đã gộp, bấm nút **`Revert`** ở cuối trang. GitHub tự tạo một PR mới hoàn tác toàn bộ thay đổi đó. Duyệt PR hoàn tác này là trang quay về như cũ.

---

## Phần 5 — Thêm một landing page mới

An Corner làm theo quy ước **mỗi dự án một repo riêng**, không gộp chung, để lịch sử thay đổi của từng landing tách bạch và dễ kiểm soát.

Hiện có:

| Dự án | Repo |
|---|---|
| The Manor | [`An-Corner/the-manor`](https://github.com/An-Corner/the-manor) |
| Sunwah Pearl | [`An-Corner/sunwah`](https://github.com/An-Corner/sunwah) |
| Vinhomes Central Park | chưa đưa lên |

### Các bước tạo repo mới

1. Trên GitHub, vào tổ chức `An-Corner` → **`New repository`**
2. **Name:** không dấu, viết thường, nối bằng gạch ngang — `vinhomes-central-park`, không phải `Vinhomes Central Park`
3. Tick **`Private`**, bấm **`Create repository`**
4. Trên máy: mở GitHub Desktop → **`File`** → **`Add local repository`** → chọn thư mục dự án → **`Publish repository`**
5. Dựng theo đúng cấu trúc các repo hiện có:
   ```
   ten-du-an/     index.html + images/ + feedback/ (nếu có ảnh đánh giá)
   shared/        file dùng chung
   README.md
   .gitignore
   ```
6. **Kiểm tra dung lượng ảnh trước khi commit.** Chỉ đưa ảnh đã nén, mỗi ảnh nên dưới 500KB. Ảnh gốc từ máy ảnh (5–10MB/tấm) để ngoài repo bằng cách thêm dòng loại trừ vào `.gitignore`. Repo đúng thường chỉ 6–9MB
7. **Mời lại người review** — quyền truy cập không tự chuyển từ repo cũ sang repo mới

> Ba landing dùng chung một Apps Script và chung Google Sheet, phân biệt nhau bằng tham số `prop`. Sửa Apps Script ở repo nào cũng phải kiểm tra không làm hỏng hai landing kia.

---

## Phần 6 — Lỗi thường gặp

### "Authentication failed" hoặc bị hỏi mật khẩu liên tục

GitHub không dùng mật khẩu tài khoản để đẩy code nữa. Trong GitHub Desktop vào **`File`** → **`Options`** → **`Accounts`** → **`Sign out`** rồi **`Sign in`** lại. Cửa sổ trình duyệt hiện ra, đăng nhập ở đó.

### "Merge conflict" — xung đột code

Xảy ra khi hai người cùng sửa một chỗ trong cùng một file.

**Cách tránh:** luôn `Pull origin` trước khi bắt đầu sửa (Bước 3.2), và mỗi người làm một thư mục web khác nhau.

**Nếu đã bị:** GitHub Desktop chỉ ra file nào đang xung đột. Mở file đó, tìm các dòng đánh dấu:

```
<<<<<<< HEAD
(phần của bản trên GitHub)
=======
(phần mình vừa sửa)
>>>>>>> ten-nhanh
```

Giữ lại phần đúng, xoá phần thừa **cùng với cả ba dòng dấu `<<<<<<<`, `=======`, `>>>>>>>`**. Lưu file, quay lại GitHub Desktop bấm **`Continue merge`**.

Không chắc thì đừng đoán — chụp màn hình gửi hỏi trước khi sửa.

### Lỡ commit nhầm, chưa push

GitHub Desktop → menu **`Branch`** → **`Undo last commit`**.

### Đã push rồi mới phát hiện sai

Đừng hoảng. Sửa lại cho đúng rồi commit + push tiếp lên **cùng nhánh đó** — PR tự cập nhật theo. Chưa gộp vào `main` thì bản đang chạy vẫn an toàn.

### File quá nặng, không push được

GitHub chặn file trên 100MB. Kiểm tra xem có lỡ bỏ ảnh gốc hoặc file `.zip` vào không. Thêm nó vào `.gitignore`, rồi bấm **`Undo last commit`** và commit lại.

### Trang mở lên mất hết ảnh

Đường dẫn ảnh bị sai. Kiểm tra `index.html` và thư mục `images/` có nằm **cùng một cấp** trong thư mục web đó không.

### Bảng giá hiện sai hoặc trống

Bình thường nếu mở file trực tiếp bằng `file://` — trình duyệt chặn đọc Google Sheet nên trang dùng giá dự phòng. Chạy `python -m http.server 8000` như hướng dẫn ở README để xem giá thật.

---

## Phần 7 — Tra cứu nhanh

### Mỗi lần sửa, làm đúng 7 bước này

```
1. Current Branch → main
2. Fetch origin → Pull origin        ← đừng bỏ bước này
3. New Branch → đặt tên không dấu
4. Sửa file, mở trình duyệt xem thử
5. Viết Summary → Commit
6. Publish branch
7. Create Pull Request → gán Reviewers
```

### Ba điều tuyệt đối không làm

| Không | Vì sao |
|---|---|
| Sửa thẳng lên nhánh `main` | Sai là khách thấy lỗi ngay lập tức. **GitHub không chặn giúp**, tự mình phải nhớ |
| Tự bấm Merge PR của chính mình | Mất luôn chốt kiểm tra cuối cùng |
| Bỏ qua bước `Pull origin` | Gây xung đột code, mất thời gian gỡ |
| Commit ghi `update`, `fix`, `abc` | Vài tháng sau không ai biết lần đó sửa gì |

> Mỗi lần mở Pull Request, GitHub sẽ tự hiện sẵn bản kê khai gồm checklist kiểm tra và ba mục nhắc quy ước. Cứ điền theo đó.

### Nếu dùng dòng lệnh thay vì GitHub Desktop

```bash
git checkout main && git pull            # lấy bản mới nhất
git checkout -b ten-nhanh-moi            # tạo nhánh
git add .                                # đánh dấu file đã sửa
git commit -m "Mô tả việc vừa làm"       # lưu lại
git push -u origin ten-nhanh-moi         # đẩy lên
# rồi mở github.com, bấm "Compare & pull request"
```

---

Còn vướng chỗ nào cứ chụp màn hình gửi hỏi, đừng đoán rồi bấm bừa.
