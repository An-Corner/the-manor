# BÀN GIAO DỰ ÁN 3 LANDING PAGE AN CORNER — cập nhật 21/07/2026

Copy toàn bộ file này vào chat mới để AI nắm được ngữ cảnh và tiếp tục công việc.

## 1. TỔNG QUAN
An Corner có 3 landing page cho thuê căn hộ, dùng chung 1 Google Apps Script và 2 Google Sheet:
- **Vinhomes Central Park** — folder `C:\Users\ADMIN\OneDrive\Máy tính\AnCorner\VinHomes` — domain `https://vinhomescentralparkvn.com/` — ✅ HOÀN THÀNH, đã deploy chạy ổn.
- **The Manor** — folder `C:\Users\ADMIN\OneDrive\Máy tính\AnCorner\TheManor` — domain `https://themanorapartment.com/` — ✅ CODE XONG, chưa deploy lên hosting.
- **Sunwah Pearl** — folder `C:\Users\ADMIN\OneDrive\Máy tính\AnCorner\Sunwah` — domain `https://sunwahpearlvn.com.vn/` — ✅ CODE XONG 21/07, chưa deploy. Fanpage: https://www.facebook.com/people/Sunwah-Pearl-C%C4%83n-h%E1%BB%99-cho-thu%C3%AA-d%C3%A0i-h%E1%BA%A1n-ng%E1%BA%AFn-h%E1%BA%A1n/100092733936002/ · gid bảng giá **476122839** · loại căn: 1PN + 2PN (không có Studio). Lưu ý khi deploy: KHÔNG upload `images/1pn` + `images/2pn` (59MB ảnh gốc, web không dùng); chỉ upload index.html + images/web/ + images/logo.png + images/favicon.png + images/apple-touch-icon.png + feedback/. (3 file logo/favicon vốn thiếu trong folder, đã copy từ The Manor sang 21/07.)

## 2. HẠ TẦNG DÙNG CHUNG
### Google Sheet "Bảng giá tham khảo" (web đọc giá trực tiếp)
- ID: `1-9IPYp2nK830ns3wJNIwCcRfs3_NMuIyxzrPfbe9dAs`
- 3 tab: `VinHomes` (gid **2009293323**) · `The Manor` (gid **1793241665**) · `Sunwah` (gid CHƯA CÓ — cần hỏi chị Thanh).
- ⚠️ PHẢI gọi theo **gid**, KHÔNG gọi theo tên tab hay tab mặc định (Google từng trả bản cũ bị kẹt cache khi gọi theo tên/mặc định).
- Cột: [Thời gian thuê (đơn vị)] [Studio] [1 phòng ngủ] [2 phòng ngủ nếu có]. Vinhomes 3 cột giá, Manor 2 cột giá.

### Google Sheet "Thông tin căn hộ" (căn trống chi tiết)
- ID: `1p67eA4NGs389n-fuqHOmULhE5sfgRtFAulCHR8xcfGE`
- Tab: `VinHomes Central Park`, `Sunwah Pearl`, `The Manor`. 10 cột: Mã căn, Loại phòng, Giá, Google drive link, Size giường, Diện tích, Đặc điểm, Trạng thái, Ngày trống dự kiến, Cập nhật lúc.

### Google Apps Script (1 web app dùng chung 3 landing)
- URL: `https://script.google.com/macros/s/AKfycbyo4iVKpuEHhZV8aPxULhH-mjpU-M5mSL3EK3r0UCk2z_LfoyfZBQEhu9YkAnLlp03ulA/exec`
- File bản MỚI NHẤT: `VinHomes/apps-script-3-landing-CO-DICH-21-07-2026.gs` — ⚠️ KIỂM TRA đã deploy "Phiên bản mới" chưa (chị Thanh đã test hàm chạy OK trong editor). Khi dán code phải điền lại 2 dòng GOHOST_API_KEY / GOHOST_API_SECRET.
- Các endpoint (GET):
  - `?action=avail` (+`&prop=sunwah`/`&prop=manor`, mặc định vinhome) → JSON `{sheet:[...căn], gohost:[...giá từ + số trống]}`. Cache 5 phút/property. `&nocache=1` bỏ cache.
  - `?action=tr&q=["chuỗi vi",...]` → `{"tr":["bản dịch en",...]}` — trạm dịch LanguageApp (miễn phí, cache 6h, tối đa 50 chuỗi/lần).
  - `?action=prices&gid=XXX` → `{"rows":[[...]]}` — bảng giá theo gid, cache 5 phút, `&nocache=1` bỏ cache.
- doPost: nhận lead 13 cột vào sheet "Leads" + gửi email. GoHost API lấy giá "chỉ từ"/đêm + số phòng trống (giới hạn 60 req/5 phút → nên giữ cache 5 phút, đã thống nhất với chị Thanh).

## 3. BỘ TÍNH NĂNG ĐÃ GẮN VÀO VINHOMES + THE MANOR (Sunwah cần làm y vậy)
1. **Đa ngôn ngữ VI/EN**: nút gạt có cờ VN/Anh trên header (SVG vẽ tay, id `langSw`). Text tĩnh gắn `data-i18n="key"` trong HTML (tiếng Việt giữ nguyên trong HTML là bản gốc), bản dịch trong object `I18N_EN`; text động do JS sinh (căn trống, form, budget...) trong object `T.vi/T.en`; hàm `applyLang(lang)` ở cuối script, lưu lựa chọn vào localStorage key `anc_lang`; đổi cả `document.title` + meta description (`PAGE_META`). Placeholder dùng `data-i18n-ph`. Giá trị gửi về Sheet LUÔN là tiếng Việt (option có value cố định VI).
2. **Dịch dữ liệu Sheet 3 lớp**: (a) `SHEET_GLOSSARY` regex các cụm quen (view nội khu, lầu cao, bpql, dọn phòng...) + hàm `priceEn()` đổi định dạng tiền VN→EN ("4tr9"→"4.9M VND", "850.000đ"→"850,000 VND", chỉ đảo dấu chấm/phẩy BÊN TRONG con số); (b) cụm lạ còn sót chữ Việt → `autoTranslateDynamic()` gom theo lô gọi `?action=tr` (dự phòng: Google gtx endpoint), cache localStorage `anc_tr_*`, chống gọi trùng bằng `window._trInflight`; (c) không dịch được thì giữ nguyên.
3. **Bảng giá 3 đường tải**: `loadPriceSheet()` thử lần lượt: Apps Script `?action=prices&gid=` → `export?format=csv&gid=` → `gviz/tq?tqx=out:csv&gid=` → giá dự phòng `CONFIG.PRICES`. Lý do: trình duyệt chị Thanh chặn fetch docs.google.com khi mở file local, còn script.google.com thì luôn thông. Khi mở `file://` mà không đọc được Sheet sẽ hiện dòng đỏ cạnh ghi chú bảng giá (đèn báo cho founder, khách trên hosting không thấy).
4. **Icon**: toàn bộ emoji thay bằng SVG inline stroke (nét mảnh, màu theo brand từng trang — Vinhomes cam đất `--terra`, Manor vàng champagne `#b08d57`). Gồm: thẻ hình thức thuê, 5 lý do (Vinhomes), nút Tải lại, hint kéo-xoay, nút "Ảnh" (camera), tick thành công form.
5. **Nút liên hệ nổi**: Gọi (viền mảnh) + Zalo (logo thật) + **Facebook** (mới). Logo Zalo/FB **nhúng base64 data-URI thẳng trong HTML** → upload thiếu file không vỡ hình. Fanpage cũng gắn ở footer (class `js-fb`, có track `click_facebook`).
   - Fanpage Vinhomes: https://www.facebook.com/people/VinHome-Central-Park-C%C4%83n-h%E1%BB%99-cho-thu%C3%AA-D%C3%A0i-h%E1%BA%A1nNg%E1%BA%AFn-h%E1%BA%A1n/100092896801291/
   - Fanpage The Manor: https://www.facebook.com/people/The-Manor-C%C4%83n-h%E1%BB%99-cho-thu%C3%AA-D%C3%A0i-h%E1%BA%A1n-Ng%E1%BA%AFn-h%E1%BA%A1n/100092358956209/
6. **Bảng giá mobile**: tab bấm (`#pTabs` + `table.p-table[data-tab]`) thay vì vuốt ngang — mỗi hàng thành thẻ, bấm tab chọn loại căn.
7. **SEO**: canonical + og:url + og:image absolute theo domain, og:locale vi_VN/en_US, theme-color, JSON-LD LodgingBusiness (không gắn aggregateRating vì thiếu review markup trên trang). 
8. **Khác**: dòng "Phiên bản trang: 21.07.2026-X" mờ ở cuối footer để nhận biết bản mới khi cache/OneDrive lằng nhằng (mỗi lần sửa nhớ nâng chữ cái); ảnh đã nén (backup `anh-goc-truoc-khi-nen.zip` + `index-goc-truoc-khi-sua.html` trong mỗi folder, xóa được khi đã ưng); sự kiện tracking: form_submit_success, click_zalo, click_call, click_facebook, click_check_availability, view_unit_photos, click_book_unit, switch_language.

## 3B. BẢO MẬT (rà soát 21/07/2026 — câu hỏi "F12 có lộ gì không")
**KHÔNG lộ:** GOHOST_API_KEY/SECRET (chỉ nằm trong Apps Script phía server) · sheet "Leads" chứa dữ liệu khách (nằm ở spreadsheet khác, ID không xuất hiện trong HTML) · không có password/token đăng nhập nào trong code.

**CÓ lộ (bắt buộc phải lộ để web chạy được):** URL web app Apps Script · AVAIL_SHEET_ID + PRICE_SHEET_ID · link folder Drive ảnh từng căn · số điện thoại/Zalo.

**Rủi ro còn tồn (theo mức ưu tiên):**
1. ⚠️ CHƯA XỬ LÝ — Spreadsheet "Thông tin căn hộ" (ID 1p67eA4...) đang chia sẻ công khai nên **mọi tab đều đọc được**, kể cả tab nội bộ liệt kê 9 tòa nhà với cột "Hướng dẫn nhận phòng" và ghi chú nội bộ. Đối thủ F12 lấy ID là đọc hết tồn kho + quy trình. → Cách sửa: tạo spreadsheet MỚI chỉ chứa 3 tab căn trống (VinHomes Central Park / Sunwah Pearl / The Manor) để chia sẻ công khai, chuyển các tab nội bộ sang file riêng KHÔNG công khai, rồi thay AVAIL_SHEET_ID trong Apps Script + CONFIG của 3 landing.
2. ✅ ĐÃ XỬ LÝ 21/07 — chống spam lead (chi tiết dưới).
3. ⚠️ CHƯA KIỂM TRA — các folder Drive ảnh căn hộ đang public: cần rà soát xem có lẫn ảnh CCCD/passport khách không (quy trình check-in có thu giấy tờ). Nếu có → lộ dữ liệu cá nhân thật sự.
4. Nhẹ: endpoint `?action=tr` ai cũng gọi được, chỉ tốn quota dịch.

**Cơ chế chống spam lead đã cài (21/07/2026):**
- Apps Script: hàm `leadHopLe_()` + `chuKyLead_()`, biến `BAT_CHONG_SPAM` (đổi false để tắt khẩn cấp), `LEAD_SALT="AnC0rner"`, `LEAD_MAX_PER_MIN=20`, `LEAD_DEDUPE_MIN=5`. Lead không hợp lệ bị bỏ IM LẶNG (vẫn trả "OK" để bot không dò được).
- 6 lớp lọc: bẫy ẩn `hp` phải rỗng · thời gian điền form `dt` từ 2 giây đến 12 tiếng · mã chữ ký `t` theo giờ (chấp nhận lệch ±2h) · SĐT đúng dạng `0xxxxxxxxx` · cùng số ĐT trong 5 phút chỉ nhận 1 lần · tối đa 20 lead/phút toàn hệ thống.
- Landing: `CONFIG.LEAD_SALT` (phải GIỐNG HỆT `LEAD_SALT` trong script), hàm `leadToken()`, hằng `PAGE_OPEN_TS`, ô ẩn `#hpCompany` đặt ngay trước nút submit; payload gửi thêm `hp`, `dt`, `t`.
- Test trong Apps Script: chạy hàm `test_chongSpam` (lead thật=true, 3 ca bot=false).
- ⚠️ ĐÁNH ĐỔI CẦN BIẾT: form gửi bằng `mode:'no-cors'` nên trình duyệt không đọc được phản hồi → khách LUÔN thấy thông báo thành công kể cả khi bị bộ lọc chặn. Vì vậy ngưỡng để rộng rãi. Nếu chị Thanh báo "khách nói đã gửi mà không thấy lead", nghi ngay bộ lọc → tạm đặt `BAT_CHONG_SPAM = false` rồi deploy lại để kiểm chứng.
- Lưu ý bản chất: mã chữ ký nằm trong JS nên người rành kỹ thuật vẫn đọc được — lớp này chặn bot tự động và người copy-paste, không chặn được kẻ tấn công có chủ đích. Muốn chặn triệt để cần thêm captcha (VD Cloudflare Turnstile) — chưa làm.

## 4. LƯU Ý VẬN HÀNH
- OneDrive folder này hay giật cục: file có thể mất/kẹt tên tạm khi tạo — nếu sửa xong mà trình duyệt không thấy đổi thì kiểm tra dòng "Phiên bản trang" ở footer + đợi OneDrive sync + Ctrl+F5.
- The Manor: folder `images/1PN` + `images/Studio` (296MB ảnh gốc) KHÔNG được web dùng — KHÔNG upload lên hosting. Chỉ upload: index.html, images/web/, images/favicon.png, images/apple-touch-icon.png, images/logo.png, feedback/.
- Cache 5 phút là chủ đích (đã bàn với chị Thanh): khách ăn cache cho nhanh, founder test thì dùng nocache/`test_bangGia`.
- Test bằng jsdom (sandbox): mock fetch avail/tr/prices + IntersectionObserver + matchMedia rồi gọi `applyLang('en')` kiểm tra từng vùng.

## 5. VIỆC CÒN LẠI
1. ⏳ Chị Thanh xác nhận đã **Triển khai phiên bản mới** Apps Script (file `apps-script-3-landing-CO-DICH-21-07-2026.gs`). Chưa deploy thì: bảng giá vẫn chạy qua đường export/gviz, dịch chạy qua gtx — không hư nhưng kém ổn định.
2. ⏳ The Manor: deploy lên hosting `themanorapartment.com` (danh sách file ở mục 4). Sau deploy kiểm tra: footer hiện "21.07.2026-B", bảng giá ăn theo Sheet tab The Manor.
3. ⚠️ Sheet bảng giá tab **The Manor đang copy y giá tab VinHomes** (từ 700.000, 4tr9, 17tr...) — nhắc chị Thanh sửa lại đúng giá The Manor. Ô "từ 7,7" (tuần, 1PN) thiếu đơn vị → sửa thành "từ 7,7tr". Giá dự phòng trong CONFIG của Manor (850 nghìn/đêm...) cũng cần chị xác nhận.
4. ✅ XONG 21/07 — **Landing Sunwah Pearl** đã gắn đủ bộ mục 3 + chống spam. Còn lại: deploy lên `sunwahpearlvn.com.vn`. ⚠️ Tab Sunwah trong Sheet bảng giá đang copy giá VinHomes (1,1tr / 7,7 / 24tr...) — cần chị Thanh sửa đúng giá Sunwah; ô "từ 7,7" (tuần, 1PN) thiếu đơn vị → sửa "từ 7,7tr". Giá dự phòng trong CONFIG của Sunwah (1,2 triệu/đêm · 16 triệu/tháng) cũng cần xác nhận.
5. (Tùy chọn) Nếu đổi/thêm cụm từ đặc điểm căn mới mà muốn dịch đẹp hơn máy dịch: thêm dòng vào `SHEET_GLOSSARY` trong index.html từng trang.
