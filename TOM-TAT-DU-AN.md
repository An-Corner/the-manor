# Tóm tắt dự án — Landing page The Manor

> **Nếu bạn là phiên trò chuyện mới:** đọc hết file này trước khi làm gì. Sau đó đọc thêm
> `README.md` (cấu trúc repo, khối CONFIG) và `HUONG-DAN-GITHUB.md` (quy trình Git) nếu cần.
> **Cập nhật lần cuối:** 28/07/2026

---

## 1. Dự án là gì

Landing page cho thuê căn hộ Studio / 1PN tại **The Manor, 91 Nguyễn Hữu Cảnh, phường Thạnh Mỹ Tây, TP.HCM**, vận hành bởi **An Corner** (hệ thống 80+ căn hộ dịch vụ).

Toàn bộ trang nằm trong **một file `the-manor/index.html`** — HTML, CSS, JavaScript gộp chung, không build, không framework. Song ngữ Việt / Anh.

---

## 2. Thư mục làm việc

Đường dẫn: `C:\Users\ADMIN\OneDrive\Máy tính\AnCorner\TheManor`

```
the-manor/                  ← TRANG WEB, sửa ở đây
  index.html                  toàn bộ trang
  images/web/                 39 ảnh dùng trên trang
  images/hình web/            ⚠️ ảnh nguồn PNG chưa nén (KHÔNG lên GitHub)
  images/Studio/, images/1PN/ ⚠️ ảnh gốc ~300MB (KHÔNG lên GitHub)
  feedback/                   ⚠️ 16 ảnh đánh giá Agoda/Airbnb — TRANG CÓ DÙNG, phải giữ

shared/                     Apps Script nhận lead + tài liệu bàn giao
README.md                   giới thiệu repo, bảng tra cứu CONFIG
HUONG-DAN-GITHUB.md         hướng dẫn Git cho người mới
TOM-TAT-DU-AN.md            file này

feedback/                   ⚠️ (ở ngoài cùng) 21 ảnh trao đổi nội bộ — KHÔNG lên web
TheManor-deploy-*.zip       gói deploy
index-BAN-CU-*.html         bản trước khi sửa, giữ để đối chiếu
```

---

## 3. Quy trình

**GitHub:** <https://github.com/An-Corner/the-manor> (Private)
Tài khoản chị Thanh: `khangvbeauty`, quyền admin trên repo. Tổ chức `An-Corner` thuộc tài khoản `@ancorner1989` do người khác giữ.
Repo riêng tư + gói miễn phí nên **không khoá được nhánh main** — thay bằng quy ước ghi trong `HUONG-DAN-GITHUB.md`.

**Deploy:** đóng gói thành zip rồi gửi lên **tinhgon.xyz**. Cấu trúc bắt buộc bên trong zip:

```
TheManor-deloy/          ← giữ đúng tên này
  index.html
  images/                ← chỉ web/ + 5 icon lẻ, KHÔNG kèm Studio, 1PN, hình web
  feedback/              ← 16 ảnh shot-ag-*, shot-ab-*
```

Lệnh đóng gói đã dùng:

```bash
mkdir -p /tmp/pack/TheManor-deloy/images
cp the-manor/index.html /tmp/pack/TheManor-deloy/
cp -r the-manor/images/web /tmp/pack/TheManor-deloy/images/
find the-manor/images -maxdepth 1 -type f -exec cp {} /tmp/pack/TheManor-deloy/images/ \;
cp -r the-manor/feedback /tmp/pack/TheManor-deloy/
cd /tmp/pack && zip -rq TheManor-deploy-<ngày>.zip TheManor-deloy
```

Zip đúng phải khoảng **8–9MB**. Nếu ra vài trăm MB là đã lỡ kèm ảnh gốc.

---

## 4. ⚠️ Những cái bẫy đã từng mắc

Đọc kỹ mục này, đây là các lỗi đã xảy ra thật.

**Thư mục `feedback/` không phải toàn ảnh nội bộ.** Trong đó 16 file `shot-ag-01..08.jpg` và `shot-ab-01..08.jpg` là ảnh chụp đánh giá Agoda/Airbnb **hiển thị thật** ở section "Đánh giá" (code gọi qua biến `FB = "feedback/"`). 21 file tên dãy số dài mới là ảnh trao đổi nội bộ. Đã từng loại nhầm cả thư mục làm vỡ section đánh giá.
→ **Trước khi loại bất kỳ thư mục nào, phải grep `index.html` xem có gọi tới không.** Dò cả `images/` lẫn `feedback/`.

**Giá ở đầu trang phải lấy dòng "Theo tháng".** Code cũ lấy *dòng cuối* bảng giá, mà dòng cuối là "Theo năm" (15 triệu) nên hero hiện sai. Đã sửa thành tìm đúng dòng có chữ "tháng" và không có chữ "năm".

**Luật CSS ẩn/hiện ảnh song ngữ rất dễ bị đè.** Cặp `.lang-vi` / `.lang-en` dựa vào `html[lang="en"]`. Viết luật mới cho ảnh mà độ ưu tiên cao hơn là hiện cả hai ngôn ngữ cùng lúc. Đã xảy ra với popup dịch vụ.

**`line-height` quá sát làm cụt dấu tiếng Việt.** Dấu 2 tầng (ắ, ề, ổ, ữ) bị cắt ngọn. Tiêu đề phải để tối thiểu **1.15**. Hiện: `.s-title` 1.16 · `.hero h1` 1.06 · `.final-cta h2` 1.16 · watermark 1.1.

**Ảnh PNG phải nén trước khi đưa lên web.** Ảnh nguồn trong `images/hình web/` là PNG ~1,7MB/tấm. Chuyển sang JPG chất lượng 88 còn ~260KB, mắt thường không phân biệt được.

**Thư mục nằm trong OneDrive.** Sandbox không xoá được file ở đây trừ khi xin quyền trước (`allow_cowork_file_delete`). Git chạy được nhưng thỉnh thoảng kẹt `index.lock`.

---

## 5. Nguyên tắc nội dung — quan trọng

**Không dùng lời quảng cáo vượt quá thực tế.** Sếp đã phản hồi trực tiếp về việc này.

Câu `"sống chuẩn resort"` ở đầu trang đã bị yêu cầu bỏ, lý do: *"nó bị over quá mức, khi người ta đến không phải như vậy thì sẽ rất thất vọng và cảm giác bị lừa."* Đã thay bằng **"dọn vào là ở ngay"** — hấp dẫn nhưng kiểm chứng được (căn full nội thất).

Mọi câu khẳng định phải kiểm chứng được: "full nội thất", "thuê từ 1 đêm", "cạnh Landmark 81". Tránh hứa hẹn trải nghiệm chung chung.

**Xưng hô trên trang:** gọi khách là **"bạn"**, tự xưng là **"An Corner"** (hoặc "chúng tôi"). Không dùng "mình" — đã bị nhắc một lần.
⚠️ Lưu ý: khi trò chuyện với chị Thanh thì xưng "em" gọi "chị", nhưng **tuyệt đối không để lọt cách xưng hô đó vào nội dung trang web**. Đã từng viết nhầm "mình nhắn app đó" lên tiêu đề.

---

## 6. Đã làm xong

**Đợt feedback 1:**
- Giá hero sửa thành 20 triệu/tháng, lấy đúng dòng "Theo tháng" trong bảng giá
- Thêm hàm `priceVi()` tự làm đẹp số từ Google Sheet (`950000` → `950 nghìn`, `20tr` → `20 triệu`)
- Thêm 6 icon chat quốc tế ở footer (WhatsApp, WeChat, LINE, Viber, Telegram, KakaoTalk)
- Thêm nút "Xem thêm căn hộ tại các khu vực khác" → ancornervn.com (nút nổi + CTA cuối trang)
- Thêm popup 2 dịch vụ đi kèm, hiện sau 2,5s, một lần mỗi phiên

**Đợt feedback 2:**
- Tách riêng section `#lienhe` với 8 thẻ liên hệ, lưới 4 cột
- Popup dùng 2 banner ảnh song ngữ thay cho icon + chữ
- 4 app chưa có ID vẫn hiện, ghi "Đang cập nhật", bấm vào mở Zalo
- Nút nổi đổi về cùng màu với nút gọi và Zalo

**Đợt feedback 3:**
- Sửa lỗi popup hiện cả ảnh Việt lẫn Anh (lỗi độ ưu tiên CSS)
- Lưới liên hệ 4+4 cân đối, popup 2 ảnh nằm ngang
- Popup hết giật: tải sẵn ảnh trước, khung có tỉ lệ cố định, hiệu ứng chạy GPU

**Đợt feedback 4:**
- Bỏ "sống chuẩn resort" → "dọn vào là ở ngay"
- 6 icon footer gọn 1 hàng

**Đợt feedback 5:**
- Khôi phục 16 ảnh đánh giá vào `the-manor/feedback/`
- Nới `line-height` 4 chỗ cho hết cụt dấu
- "mình nhắn app đó" → "An Corner nhắn app đó"
- Cập nhật địa chỉ theo sáp nhập hành chính (xem mục 7)
- Bản tiếng Anh hiện địa chỉ không dấu
- Popup nới từ 880px lên 1120px
- Thay 4 banner dịch vụ bằng bản thiết kế mới

**Hạ tầng:** đưa lên GitHub, sắp lại repo theo cấu trúc nhiều landing page, viết README + hướng dẫn Git + mẫu Pull Request.

---

## 7. Địa chỉ sau sáp nhập hành chính

Từ **01/7/2025** (Nghị quyết 1685/NQ-UBTVQH15), TP.HCM bỏ cấp quận. Phường 19, 22 và 25 của quận Bình Thạnh cũ hợp thành **phường Thạnh Mỹ Tây**. The Manor trước thuộc Phường 22.

- Tiếng Việt: **91 Nguyễn Hữu Cảnh, phường Thạnh Mỹ Tây, TP.HCM**
- Tiếng Anh: **91 Nguyen Huu Canh, Thanh My Tay Ward, Ho Chi Minh City** (bỏ dấu)

Không còn dùng "Bình Thạnh" ở bất kỳ đâu trong `index.html`.

---

## 8. Việc còn treo

- [ ] **Tải zip mới nhất lên tinhgon.xyz** — bản trên web hiện vẫn là bản cũ ngày 24/7
- [ ] **Mời anh trưởng phòng vào repo** — Settings → Collaborators → Add people → quyền **Write**
- [ ] **Điền ID 4 app chat** vào `CONFIG.CHAT` trong `the-manor/index.html`: `telegram`, `line`, `wechat`, `kakao`. Điền vào là icon tự đổi từ "Đang cập nhật" sang link thật, không cần sửa gì thêm
- [ ] **Điền mô tả repo** trên GitHub (mục About đang trống)
- [ ] **Câu hỏi chưa trả lời:** câu `"Ngừng tìm kiếm. Bắt đầu tận hưởng."` ở CTA cuối trang có cần đổi cho đồng bộ tinh thần không hứa quá không? Đã hỏi chị Thanh, chưa có câu trả lời

---

## 9. Kiểm tra sau mỗi lần sửa

- [ ] Giá đầu trang hiện "Từ 20 triệu/tháng", khớp dòng "Theo tháng" trong bảng giá
- [ ] Bấm nút EN — **không còn chữ tiếng Việt nào sót lại**, ảnh banner đổi sang bản Anh
- [ ] Section "Đánh giá" hiện đủ 16 ảnh, không có ô trống
- [ ] Popup dịch vụ hiện sau 2,5s, 2 ảnh nằm ngang, bấm X đóng được
- [ ] Section Liên hệ đủ 8 thẻ, lưới 4+4
- [ ] Tiêu đề không bị cụt dấu tiếng Việt
- [ ] Mở trên điện thoại, cuộn hết trang
- [ ] Console (F12) không có lỗi đỏ

Cách kiểm tra tự động đã dùng: dựng DOM bằng `jsdom` trong sandbox rồi gọi `applyLang('en')` để soát bản dịch, và chạy `python -m http.server` trên thư mục giải nén từ zip để chắc mọi đường dẫn ảnh đều trả về HTTP 200.
