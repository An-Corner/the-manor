# The Manor — Landing page cho thuê căn hộ

Landing page giới thiệu và nhận khách thuê căn hộ Studio / 1PN tại **The Manor, 91 Nguyễn Hữu Cảnh, Bình Thạnh, TP.HCM**, vận hành bởi **An Corner**.

Website chính: <https://ancornervn.com/>

---

## Xem thử

Toàn bộ trang nằm trong **một file `index.html` duy nhất** (đã gồm HTML + CSS + JavaScript). Không cần cài đặt, không cần build.

- **Cách nhanh nhất:** tải repo về, mở `index.html` bằng trình duyệt.
- **Lưu ý:** khi mở trực tiếp bằng `file://`, trình duyệt sẽ chặn việc đọc Google Sheet nên trang hiển thị **giá dự phòng** ghi trong file. Trang sẽ báo rõ điều này ngay dưới bảng giá. Muốn thấy giá thật, chạy một web server đơn giản:

  ```bash
  # trong thư mục repo
  python -m http.server 8000
  # rồi mở http://localhost:8000
  ```

---

## Cấu trúc

```
index.html                          Toàn bộ trang web (HTML + CSS + JS)
apps-script-nhan-lead-3-landing.gs  Code Google Apps Script nhận lead, dùng chung 3 landing
BAN-GIAO-DU-AN-3-LANDING.md         Tài liệu bàn giao dự án
images/web/                         Ảnh dùng trên web (đã tối ưu dung lượng)
images/logo.png, favicon.png, ...   Logo và icon
```

**Không có trong repo** (xem `.gitignore`): thư mục ảnh gốc `images/Studio`, `images/1PN`, `images/hình web` (~300MB), các file `.zip` và ảnh feedback nội bộ. Những file này nằm ở thư mục làm việc của An Corner, không cần cho việc chạy web.

---

## Sửa nội dung ở đâu

Gần như mọi thứ cần chỉnh sửa thường xuyên đều nằm trong **một khối `CONFIG`** ở đầu thẻ `<script>` trong `index.html` (tìm chữ `⚙️ CẤU HÌNH`):

| Mục | Việc |
|---|---|
| `SHEETS_URL` | Link Google Apps Script nhận lead |
| `PHONE`, `PHONE_DISPLAY` | Số hotline |
| `ZALO` | Link Zalo OA |
| `MAIN_SITE` | Link nút "Xem thêm căn hộ tại các khu vực khác" |
| `CHAT` | ID các app chat: WhatsApp, Viber, Telegram, LINE, WeChat, KakaoTalk |
| `AVAIL_SHEET_ID` | Google Sheet kiểm tra căn trống |
| `PRICE_SHEET_ID`, `PRICE_SHEET_GID` | Google Sheet bảng giá |
| `PRICES` | Giá dự phòng khi không đọc được Sheet |

### Vài điểm cần biết

- **Song ngữ VI/EN.** Chữ tiếng Việt nằm thẳng trong HTML, bản dịch tiếng Anh nằm ở object `I18N_EN`. Thêm chữ mới thì gắn `data-i18n="ten_khoa"` vào thẻ HTML rồi thêm `ten_khoa: "..."` vào `I18N_EN`.
- **Ảnh song ngữ.** Ảnh banner có 2 bản `-vi` và `-en`, dùng class `lang-vi` / `lang-en`, CSS tự đổi theo `html[lang]`.
- **Giá.** Web tự đọc bảng giá từ Google Sheet. Hàm `priceVi()` tự làm đẹp con số (`950000` → `950 nghìn`, `20tr` → `20 triệu`) nên không cần bắt Sheet ghi đúng định dạng.
- **Popup dịch vụ.** Hiện sau 2,5 giây, một lần mỗi phiên truy cập (lưu bằng `sessionStorage`).

---

## Quy trình cập nhật

Nhánh `main` là **bản đang chạy thật**. Không sửa trực tiếp lên `main`.

1. **Tạo nhánh riêng** cho mỗi lần sửa, đặt tên dễ hiểu:
   ```bash
   git checkout -b sua-bang-gia-thang-8
   ```
2. **Sửa và commit.** Mỗi commit làm một việc, mô tả bằng tiếng Việt cũng được:
   ```bash
   git add index.html
   git commit -m "Cập nhật giá thuê tháng 8"
   ```
3. **Đẩy nhánh lên:**
   ```bash
   git push -u origin sua-bang-gia-thang-8
   ```
4. **Mở Pull Request** trên GitHub, mô tả ngắn gọn đã sửa gì và vì sao.
5. **Chờ duyệt.** Chị Thanh xem và đồng ý thì mới gộp vào `main`.

> Nếu dùng **GitHub Desktop**: mục `Current Branch` → `New Branch` để làm bước 1, `Commit to <tên nhánh>` cho bước 2, `Publish branch` cho bước 3, rồi bấm `Create Pull Request` cho bước 4.

### Trước khi mở Pull Request, kiểm tra giúp

- [ ] Mở trang trên **cả máy tính và điện thoại**, cuộn hết từ đầu đến cuối
- [ ] Bấm thử **cả hai ngôn ngữ** VI và EN — không còn chữ nào hiện sai ngôn ngữ
- [ ] Các nút **Gọi, Zalo, Kiểm tra căn trống** vẫn bấm được
- [ ] **Bảng giá** hiện đúng số, hero khớp với dòng "Theo tháng"
- [ ] Mở **Console** trình duyệt (F12), không có lỗi màu đỏ

---

## Lưu ý về nội dung

Trang này bán dịch vụ thật cho khách thuê thật, nên **không dùng lời quảng cáo vượt quá thực tế**. Mọi câu khẳng định trên trang cần kiểm chứng được (ví dụ "full nội thất", "thuê từ 1 đêm", "cạnh Landmark 81"). Tránh những cụm hứa hẹn trải nghiệm chung chung — khách đến nơi thấy không đúng sẽ khiếu nại.

---

© An Corner. Nội dung, hình ảnh và thương hiệu thuộc về An Corner.
