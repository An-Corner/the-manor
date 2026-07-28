# An Corner — Landing pages

Kho chứa mã nguồn các trang landing page cho thuê căn hộ của **An Corner**.

Website chính: <https://ancornervn.com/>

> **Người mới vào repo:** đọc [`HUONG-DAN-GITHUB.md`](HUONG-DAN-GITHUB.md) trước — hướng dẫn từng bước cách lấy code về, sửa và gửi duyệt.

---

## Cấu trúc

```
the-manor/          Landing page The Manor — 91 Nguyễn Hữu Cảnh, Bình Thạnh
  index.html          Toàn bộ trang (HTML + CSS + JS trong một file)
  images/             Ảnh dùng trên trang

shared/             Dùng chung cho nhiều landing
  apps-script-nhan-lead-3-landing.gs    Code Google Apps Script nhận lead
  BAN-GIAO-DU-AN-3-LANDING.md           Tài liệu bàn giao dự án

README.md           File này
HUONG-DAN-GITHUB.md Hướng dẫn dùng GitHub từng bước
.gitignore          Danh sách file không đẩy lên
```

Mỗi landing page là **một thư mục riêng, độc lập**. Sửa trang này không ảnh hưởng trang kia.

### Thêm một landing page mới

1. Tạo thư mục mới ở ngoài cùng, đặt tên không dấu, viết thường, nối bằng gạch ngang: `vinhomes-central-park`, `sunwah-pearl`
2. Bỏ `index.html` và thư mục `images/` của trang đó vào
3. Thêm một dòng mô tả vào bảng bên dưới và vào phần Cấu trúc ở trên

| Thư mục | Dự án | Trạng thái |
|---|---|---|
| `the-manor/` | The Manor, 91 Nguyễn Hữu Cảnh, Bình Thạnh | Đang chạy |

---

## Xem thử một trang

Mỗi trang nằm gọn trong **một file `index.html`** đã bao gồm HTML, CSS và JavaScript. Không cần cài đặt, không cần build.

**Cách nhanh:** mở thẳng file `the-manor/index.html` bằng trình duyệt.

Khi mở kiểu này (đường dẫn bắt đầu bằng `file://`), trình duyệt chặn việc đọc Google Sheet nên trang hiện **giá dự phòng** ghi sẵn trong file — trang sẽ báo rõ ngay dưới bảng giá. Muốn thấy giá thật lấy từ Sheet:

```bash
cd the-manor
python -m http.server 8000
# mở http://localhost:8000
```

---

## Sửa nội dung ở đâu

Gần như mọi thứ cần chỉnh thường xuyên đều nằm trong **một khối `CONFIG`** ở đầu thẻ `<script>` trong `index.html`. Tìm chữ `⚙️ CẤU HÌNH`:

| Mục trong CONFIG | Dùng để |
|---|---|
| `SHEETS_URL` | Link Google Apps Script nhận lead |
| `PROP` | Mã nhận dạng dự án khi gửi lead về Sheet (mỗi landing một mã) |
| `PHONE`, `PHONE_DISPLAY` | Số hotline |
| `ZALO` | Link Zalo OA |
| `MAIN_SITE` | Link nút "Xem thêm căn hộ tại các khu vực khác" |
| `CHAT` | ID các app chat: WhatsApp, Viber, Telegram, LINE, WeChat, KakaoTalk |
| `AVAIL_SHEET_ID`, `AVAIL_SHEET_TAB` | Google Sheet kiểm tra căn trống |
| `PRICE_SHEET_ID`, `PRICE_SHEET_GID` | Google Sheet bảng giá |
| `PRICES` | Giá dự phòng khi không đọc được Sheet |

### Vài điểm cần biết trước khi sửa

**Song ngữ VI/EN.** Chữ tiếng Việt nằm thẳng trong HTML, bản dịch tiếng Anh nằm ở object `I18N_EN`. Thêm chữ mới thì gắn `data-i18n="ten_khoa"` vào thẻ HTML, rồi thêm `ten_khoa: "..."` vào `I18N_EN`. Quên bước thứ hai thì khi khách chuyển sang tiếng Anh, chữ đó vẫn hiện tiếng Việt.

**Ảnh song ngữ.** Banner có hai bản `-vi` và `-en`, gắn class `lang-vi` / `lang-en`. CSS tự ẩn/hiện theo `html[lang]`. Lưu ý: nếu viết luật CSS mới cho ảnh mà độ ưu tiên cao hơn, nó sẽ đè mất luật ẩn/hiện này và làm hiện cả hai ngôn ngữ cùng lúc.

**Giá.** Trang tự đọc bảng giá từ Google Sheet. Hàm `priceVi()` tự làm đẹp con số (`950000` → `950 nghìn`, `20tr` → `20 triệu`) nên không cần bắt Sheet ghi đúng định dạng. Giá ở đầu trang lấy đúng dòng **"Theo tháng"**, không phải dòng cuối bảng.

**Popup dịch vụ.** Hiện sau 2,5 giây, một lần mỗi phiên truy cập (ghi nhớ bằng `sessionStorage`). Trang chờ tải xong ảnh mới bật popup để không bị giật.

---

## Nguyên tắc viết nội dung

Trang này bán dịch vụ thật cho khách thuê thật. **Không dùng lời quảng cáo vượt quá thực tế.**

Mọi câu khẳng định phải kiểm chứng được: "full nội thất", "thuê từ 1 đêm", "cạnh Landmark 81" — đều là sự thật, khách đến kiểm tra được. Tránh những cụm hứa hẹn trải nghiệm chung chung kiểu "sống chuẩn resort", "đẳng cấp thượng lưu": khách đến nơi thấy không đúng sẽ thất vọng và khiếu nại, thiệt hại lớn hơn nhiều so với chút hấp dẫn thu được.

---

© An Corner. Nội dung, hình ảnh và thương hiệu thuộc về An Corner.
