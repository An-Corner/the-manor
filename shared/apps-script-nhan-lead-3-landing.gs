// ============================================================
// GOOGLE APPS SCRIPT — BẢN GỘP 3 LANDING + DỊCH TỰ ĐỘNG (21/07/2026)
// Dùng CHUNG cho landing Vinhomes Central Park, Sunwah Pearl VÀ The Manor.
// Làm 3 việc:
//   1. doPost: NHẬN LEAD từ form cả 3 landing → ghi vào sheet "Leads" (13 cột)
//   2. doGet ?action=avail: CUNG CẤP DỮ LIỆU CĂN TRỐNG cho từng landing
//   3. doGet ?action=tr (MỚI): DỊCH tiếng Việt → tiếng Anh cho chế độ EN
//      của landing. Dùng LanguageApp của Google — chính chủ, miễn phí.
//      Có cache 6 tiếng nên mỗi cụm chỉ dịch 1 lần, không tốn quota.
//
// CÁCH CẬP NHẬT (làm đúng thứ tự):
// 1. Mở dự án Apps Script ĐANG CHẠY → xóa hết code trong Mã.gs
//    → dán toàn bộ file này → Lưu
// 2. Điền lại 2 dòng GOHOST_API_KEY / GOHOST_API_SECRET như bản đang chạy
//    (tenant_id giữ nguyên bên dưới)
// 3. Muốn test: chạy "test_dich" hoặc "test_doGet_manor" (menu thả xuống
//    cạnh nút Chạy). Lần đầu Google hỏi cấp quyền → Cho phép.
// 4. QUAN TRỌNG NHẤT: bấm "Triển khai" → "Quản lý các lần triển khai"
//    → ✏️ → Phiên bản: "Phiên bản mới" → Triển khai.
//    (URL web app KHÔNG đổi nên cả 3 landing tự chạy được ngay)
//
// LƯU Ý:
// - Sheet "Thông tin căn hộ" phải có tab "The Manor" (đã có sẵn ✓)
// - Ảnh từng căn chỉ hiện trên landing nếu folder Drive chia sẻ
//   "Bất kỳ ai có đường liên kết - Người xem"
// - GOHOST_ROOMTYPE_FILTER cho Manor: chữ "Manor" — nếu trên GoHost tên
//   loại phòng không chứa chữ "Manor" thì sửa lại cho khớp (chạy
//   xemLoaiPhongGoHost để xem danh sách tên).
// ============================================================

// ---------- CẤU HÌNH ----------
var GOHOST_API_KEY    = "tự nhập";
var GOHOST_API_SECRET = "Tụ nhập";
var GOHOST_TENANT_ID  = "a39e31ad-cda3-40a5-b5fd-cfca95f5e2c8"; // property "Ancorner - Manor" (gộp nhiều tòa)

// Cấu hình theo từng landing (prop):
var PROPS = {
  vinhome: {
    tab:    "VinHomes Central Park",   // tên tab trong sheet Thông tin căn hộ
    filter: "Vinhome",                 // lọc loại phòng GoHost theo chữ này
    cache:  "avail_vinhome_v1"
  },
  sunwah: {
    tab:    "Sunwah Pearl",
    filter: "Sunwah",
    cache:  "avail_sunwah_v1"
  },
  manor: {
    tab:    "The Manor",
    filter: "Manor",
    cache:  "avail_manor_v1"
  }
};

var AVAIL_SHEET_ID  = "1p67eA4NGs389n-fuqHOmULhE5sfgRtFAulCHR8xcfGE"; // sheet Thông tin căn hộ
var PRICE_SHEET_ID  = "1-9IPYp2nK830ns3wJNIwCcRfs3_NMuIyxzrPfbe9dAs"; // sheet Bảng giá tham khảo (3 tab: VinHomes/The Manor/Sunwah)
var EMAIL_NHAN_LEAD = "ancorner1989@gmail.com, nguyenkhangtisungsg@gmail.com";

// ---------- CHỐNG SPAM LEAD ----------
// Muốn TẮT hoàn toàn bộ lọc (nếu nghi ngờ đang chặn nhầm khách): đổi thành false.
var BAT_CHONG_SPAM = true;
// Chuỗi bí mật dùng chung giữa landing và script. Muốn đổi: sửa ở ĐÂY và sửa
// đúng chuỗi đó trong CONFIG.LEAD_SALT của CẢ 3 landing (phải giống hệt nhau).
var LEAD_SALT = "AnC0rner";
var LEAD_MAX_PER_MIN = 20;   // tối đa số lead nhận trong 1 phút (chặn bơm hàng loạt)
var LEAD_DEDUPE_MIN  = 5;    // cùng 1 số điện thoại chỉ nhận lại sau N phút
// -------------------------------------

// ============ 1) NHẬN LEAD TỪ FORM (cả 3 landing) ============
function doPost(e) {
  var data = JSON.parse(e.postData.contents);

  // ===== BỘ LỌC CHỐNG SPAM =====
  // Bot/không hợp lệ → im lặng trả OK (không báo lỗi để bot không dò được cách vượt).
  if (BAT_CHONG_SPAM && !leadHopLe_(data)) return ContentService.createTextOutput("OK");

  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("Leads");

  if (sheet.getLastRow() === 0) {
    sheet.appendRow([
      "Thời gian", "Họ tên", "SĐT/Zalo", "Ngày nhận nhà", "Thời gian thuê",
      "Ngân sách", "Loại căn", "Số người", "Nhu cầu", "Nguồn quảng cáo",
      "Trang", "Trạng thái", "Nhân viên phụ trách"
    ]);
  }

  sheet.appendRow([
    data.time || new Date().toLocaleString("vi-VN"),
    data.name || "",
    "'" + (data.phone || ""),
    data.movein || "",
    data.duration || "",
    data.budget || "",
    data.unittype || "",
    data.guests || "",
    data.need || "",
    data.source || "",
    data.page || "",
    data.status || "Mới",
    data.staff || ""
  ]);

  MailApp.sendEmail(
    EMAIL_NHAN_LEAD,
    "🔔 LEAD MỚI - " + (data.page || "Landing") + ": " + data.name + " - " + data.phone,
    "Trang: "          + (data.page || "") + "\n" +
    "Họ tên: "         + data.name + "\n" +
    "SĐT/Zalo: "       + data.phone + "\n" +
    "Loại căn: "       + (data.unittype || "Chưa xác định") + "\n" +
    "Ngày nhận nhà: "  + (data.movein   || "Chưa chọn") + "\n" +
    "Thời gian thuê: " + (data.duration || "Chưa chọn") + "\n" +
    "Ngân sách: "      + (data.budget   || "Chưa chọn") + "\n" +
    "Số người: "       + (data.guests   || "Chưa chọn") + "\n" +
    "Nhu cầu: "        + data.need + "\n" +
    "Nguồn: "          + data.source + "\n" +
    "Thời gian gửi: "  + data.time
  );

  return ContentService.createTextOutput("OK");
}

// --- Bộ lọc chống spam lead: bẫy ẩn + thời gian điền + mã chữ ký + giới hạn tần suất ---
function leadHopLe_(data) {
  try {
    // 1. Bẫy ẩn (honeypot): người thật không thấy ô này nên luôn để trống, bot thì điền.
    if (data.hp) return false;

    // 2. Thời gian điền form: dưới 2 giây là máy, quá 12 tiếng là tab cũ/bot.
    //    (Để 2 giây cho rộng rãi — thà lọt ít spam còn hơn chặn nhầm khách thật.)
    var dt = Number(data.dt || 0);
    if (!(dt >= 2000 && dt <= 43200000)) return false;

    // 3. Mã chữ ký theo giờ — chấp nhận lệch ±2 giờ (múi giờ/đồng hồ máy khách).
    var ok = false;
    var hNow = Math.floor(new Date().getTime() / 3600000);
    for (var d = -2; d <= 2; d++) {
      if (String(data.t || "") === chuKyLead_(hNow + d)) { ok = true; break; }
    }
    if (!ok) return false;

    // 4. Số điện thoại phải đúng định dạng Việt Nam (kiểm tra lại ở máy chủ).
    var phone = String(data.phone || "").replace(/\D/g, "");
    if (!/^0\d{9}$/.test(phone)) return false;

    var cache = CacheService.getScriptCache();

    // 5. Cùng số điện thoại gửi lại liên tục → bỏ qua (chặn bấm nút nhiều lần / bot lặp).
    var kPhone = "lead_p_" + phone;
    if (cache.get(kPhone)) return false;
    cache.put(kPhone, "1", LEAD_DEDUPE_MIN * 60);

    // 6. Giới hạn tổng số lead mỗi phút (chặn bơm hàng loạt).
    var kMin = "lead_m_" + Math.floor(new Date().getTime() / 60000);
    var n = Number(cache.get(kMin) || 0) + 1;
    cache.put(kMin, String(n), 120);
    if (n > LEAD_MAX_PER_MIN) return false;

    return true;
  } catch (err) {
    return true; // lỗi bất ngờ thì vẫn nhận lead, thà thừa còn hơn mất khách
  }
}

// Tạo mã chữ ký từ LEAD_SALT + số giờ. Landing có hàm y hệt để tạo mã gửi kèm.
function chuKyLead_(h) {
  var x = h % 100000, s = "";
  for (var i = 0; i < LEAD_SALT.length; i++) {
    s += String.fromCharCode(LEAD_SALT.charCodeAt(i) ^ ((x >> (i % 8)) & 31));
  }
  return h + "." + Utilities.base64Encode(s);
}

// ============ 2) CUNG CẤP DỮ LIỆU CĂN TRỐNG + 3) DỊCH TỰ ĐỘNG ============
// Vinhomes:  {URL}?action=avail             (mặc định, giống bản cũ)
// Sunwah:    {URL}?action=avail&prop=sunwah
// The Manor: {URL}?action=avail&prop=manor
// Dịch:      {URL}?action=tr&q=["chuỗi 1","chuỗi 2",...]  → {"tr":["string 1","string 2",...]}
// Cache avail 5 phút / property để không vượt giới hạn 60 request/5 phút của GoHost.
function doGet(e) {
  var action = (e && e.parameter && e.parameter.action) || "";

  // --- MỚI: dịch tiếng Việt → tiếng Anh cho chế độ EN của landing ---
  if (action === "tr") return dichTuDong(e);

  // --- MỚI: bảng giá theo tab (gid) — landing gọi qua đây để không bị
  //     trình duyệt chặn khi đọc thẳng Google Sheet ---
  if (action === "prices") return layBangGia(e);

  if (action !== "avail") {
    return ContentService.createTextOutput("An Corner API dang chay. Dung ?action=avail (them &prop=sunwah hoac &prop=manor) hoac ?action=tr&q=[...]");
  }

  var propKey = (e && e.parameter && e.parameter.prop) || "vinhome";
  var prop = PROPS[propKey] || PROPS.vinhome;

  var cache = CacheService.getScriptCache();
  var noCache = (e && e.parameter && e.parameter.nocache) === "1";
  var cached = noCache ? null : cache.get(prop.cache);
  if (cached) {
    return ContentService.createTextOutput(cached)
      .setMimeType(ContentService.MimeType.JSON);
  }

  var result = {
    sheet: laySheetCanHo(prop.tab),
    gohost: layGoHost(prop.filter),
    generated: new Date().toLocaleString("vi-VN")
  };

  var out = JSON.stringify(result);
  cache.put(prop.cache, out, 300); // cache 5 phút
  return ContentService.createTextOutput(out)
    .setMimeType(ContentService.MimeType.JSON);
}

// --- MỚI: Trạm dịch VI → EN dùng chung cho cả 3 landing ---
// Nhận tối đa 50 chuỗi/lần (mỗi chuỗi tối đa 500 ký tự).
// Mỗi chuỗi dịch xong được cache 6 tiếng → cùng nội dung không dịch lại,
// gần như không đụng tới hạn mức LanguageApp của Google.
function dichTuDong(e) {
  var q = (e && e.parameter && e.parameter.q) || "";
  var arr;
  try { arr = JSON.parse(q); } catch (err) { arr = [q]; }
  if (!Array.isArray(arr)) arr = [String(arr)];
  arr = arr.slice(0, 50);

  var cache = CacheService.getScriptCache();
  var out = arr.map(function (t) {
    t = String(t || "").slice(0, 500).trim();
    if (!t) return "";
    var key = "tr_" + Utilities.base64EncodeWebSafe(
      Utilities.computeDigest(Utilities.DigestAlgorithm.MD5, t, Utilities.Charset.UTF_8)
    ).slice(0, 40);
    var c = cache.get(key);
    if (c !== null) return c;
    var en = "";
    try { en = LanguageApp.translate(t, "vi", "en"); } catch (err) { en = ""; }
    try { cache.put(key, en, 21600); } catch (err2) {}
    return en;
  });

  return ContentService.createTextOutput(JSON.stringify({ tr: out }))
    .setMimeType(ContentService.MimeType.JSON);
}

// --- MỚI: Trả về bảng giá từ sheet "Bảng giá tham khảo" theo mã tab (gid) ---
// Landing gọi: {URL}?action=prices&gid=2009293323 (VinHomes)
// Trả về: {"rows": [[dòng tiêu đề], [Theo ngày..., giá, giá, giá], ...]}
// Cache 5 phút. gid của từng tab: mở tab trong Sheet, nhìn ...edit?gid=XXXXX trên thanh địa chỉ.
function layBangGia(e) {
  var gid = String((e && e.parameter && e.parameter.gid) || "");
  var cache = CacheService.getScriptCache();
  var key = "prices_" + gid;
  var noCache = (e && e.parameter && e.parameter.nocache) === "1"; // &nocache=1 → đọc thẳng Sheet, bỏ cache
  var cached = noCache ? null : cache.get(key);
  if (cached) {
    return ContentService.createTextOutput(cached)
      .setMimeType(ContentService.MimeType.JSON);
  }
  var rows = [];
  try {
    var ss = SpreadsheetApp.openById(PRICE_SHEET_ID);
    var sh = null;
    ss.getSheets().forEach(function (s) {
      if (String(s.getSheetId()) === gid) sh = s;
    });
    if (!sh) sh = ss.getSheets()[0]; // không tìm thấy gid → lấy tab đầu
    rows = sh.getDataRange().getDisplayValues(); // giữ nguyên định dạng chữ founder gõ
  } catch (err) {
    rows = [];
  }
  var out = JSON.stringify({ rows: rows });
  cache.put(key, out, 300); // cache 5 phút
  return ContentService.createTextOutput(out)
    .setMimeType(ContentService.MimeType.JSON);
}

// --- Đọc 1 tab trong sheet "Thông tin căn hộ" (danh sách từng căn + link ảnh Drive) ---
function laySheetCanHo(tabName) {
  try {
    var sh = SpreadsheetApp.openById(AVAIL_SHEET_ID).getSheetByName(tabName);
    var values = sh.getDataRange().getValues();
    if (values.length < 2) return [];
    var tz = Session.getScriptTimeZone();
    var units = [];
    for (var i = 1; i < values.length; i++) { // bỏ dòng tiêu đề
      var r = values[i];
      if (!r[0]) continue;
      var freeDate = r[8];
      if (freeDate instanceof Date) freeDate = Utilities.formatDate(freeDate, tz, "yyyy-MM-dd");
      units.push({
        code:     String(r[0]).trim(),
        type:     String(r[1] || "").trim(),
        price:    String(r[2] || "").trim(),
        drive:    String(r[3] || "").trim(),
        bed:      String(r[4] || "").trim(),
        size:     String(r[5] || "").trim(),
        feat:     String(r[6] || "").trim(),
        status:   String(r[7] || "").trim(),
        freeDate: String(freeDate || "").trim(),
        updated:  String(r[9] || "").trim(),
        photos:   layAnhDrive(r[3])   // ảnh hiện ngay trên landing, khách không cần vào Drive
      });
    }
    return units;
  } catch (err) {
    return [];
  }
}

// --- Lấy danh sách ID ảnh trong folder Drive của từng căn (tối đa 24 ảnh) ---
function layAnhDrive(driveUrl) {
  try {
    var m = String(driveUrl || "").match(/folders\/([A-Za-z0-9_-]+)/);
    if (!m) {
      m = String(driveUrl || "").match(/[?&]id=([A-Za-z0-9_-]+)/); // hỗ trợ link dạng open?id=...
    }
    if (!m) return [];
    var files = DriveApp.getFolderById(m[1]).getFiles();
    var ids = [];
    while (files.hasNext() && ids.length < 24) {
      var f = files.next();
      if (String(f.getMimeType()).indexOf("image/") === 0) ids.push(f.getId());
    }
    return ids;
  } catch (err) {
    return [];
  }
}

// --- Gọi API GoHost: loại phòng nào còn trống HÔM NAY + giá "chỉ từ"/đêm ---
// roomTypeFilter: chỉ lấy loại phòng có chữ này trong tên (vì property gộp nhiều tòa)
function layGoHost(roomTypeFilter) {
  if (GOHOST_API_KEY.indexOf("DÁN_") === 0 || GOHOST_API_KEY === "tự nhập") return null; // chưa cấu hình
  try {
    var tz = Session.getScriptTimeZone();
    var today = new Date();
    var tomorrow = new Date(today.getTime() + 24 * 60 * 60 * 1000);
    var url = "https://platform.gohost.vn/pms/api/public/v1/properties/" +
      encodeURIComponent(GOHOST_TENANT_ID) + "/room_types" +
      "?checkin_date="  + Utilities.formatDate(today, tz, "yyyy-MM-dd") +
      "&checkout_date=" + Utilities.formatDate(tomorrow, tz, "yyyy-MM-dd");

    var res = UrlFetchApp.fetch(url, {
      headers: { "Authorization": "Bearer " + GOHOST_API_KEY + ":" + GOHOST_API_SECRET },
      muteHttpExceptions: true
    });
    if (res.getResponseCode() !== 200) return null;
    var body = JSON.parse(res.getContentText());
    if (!body.success || !body.data) return null;

    var list = [];
    body.data.forEach(function (item) {
      var rt = item.room_types || item;
      if (roomTypeFilter &&
          String(rt.title || "").toLowerCase().indexOf(roomTypeFilter.toLowerCase()) === -1) return;
      var minPrice = null;
      (rt.rate_plans || []).forEach(function (rp) {
        (rp.days_breakdown || []).forEach(function (d) {
          if (minPrice === null || d.price < minPrice) minPrice = d.price;
        });
      });
      list.push({
        title: rt.title,
        quantity: rt.quantity,
        minNight: minPrice
      });
    });
    return list;
  } catch (err) {
    return null;
  }
}

// --- Chạy hàm này 1 lần để xem danh sách loại phòng trên GoHost (Nhật ký thực thi) ---
// Dùng để kiểm tra tên loại phòng The Manor có chứa chữ "Manor" không.
function xemLoaiPhongGoHost() {
  var tz = Session.getScriptTimeZone();
  var today = new Date();
  var tomorrow = new Date(today.getTime() + 24 * 60 * 60 * 1000);
  var url = "https://platform.gohost.vn/pms/api/public/v1/properties/" +
    encodeURIComponent(GOHOST_TENANT_ID) + "/room_types" +
    "?checkin_date="  + Utilities.formatDate(today, tz, "yyyy-MM-dd") +
    "&checkout_date=" + Utilities.formatDate(tomorrow, tz, "yyyy-MM-dd");
  var res = UrlFetchApp.fetch(url, {
    headers: { "Authorization": "Bearer " + GOHOST_API_KEY + ":" + GOHOST_API_SECRET },
    muteHttpExceptions: true
  });
  var body = JSON.parse(res.getContentText());
  (body.data || []).forEach(function (item) {
    var rt = item.room_types || item;
    Logger.log(rt.title + " | trống: " + rt.quantity);
  });
}

// ============ HÀM TEST ============
function test_bangGia() {
  // nocache: "1" → luôn đọc số MỚI NHẤT trong Sheet, không dính cache 5 phút
  var fake = { parameter: { action: "prices", gid: "2009293323", nocache: "1" } };
  Logger.log(layBangGia(fake).getContent());
}

function test_dich() {
  var fake = { parameter: { action: "tr", q: JSON.stringify([
    "Lầu cao, view thành phố + view xéo sông",
    "View hồ bơi và khu BBQ ngoài trời",
    "Bao gồm phí quản lý, wifi. Dịch vụ dọn phòng 1 tuần/lần"
  ]) } };
  Logger.log(dichTuDong(fake).getContent());
}

// Test bộ lọc chống spam: lead "sạch" phải TRUE, lead bot phải FALSE
function test_chongSpam() {
  var h = Math.floor(new Date().getTime() / 3600000);
  var sach = { phone: "0901234567", dt: 9000, t: chuKyLead_(h), hp: "" };
  Logger.log("Lead thật (phải là true): " + leadHopLe_(sach));
  Logger.log("Bot điền bẫy ẩn (phải false): " + leadHopLe_({ phone: "0901234568", dt: 9000, t: chuKyLead_(h), hp: "x" }));
  Logger.log("Bot không có mã (phải false): " + leadHopLe_({ phone: "0901234569", dt: 9000, t: "" }));
  Logger.log("Điền quá nhanh (phải false): " + leadHopLe_({ phone: "0901234560", dt: 500, t: chuKyLead_(h) }));
}

function test_doPost() {
  var fake = { postData: { contents: JSON.stringify({
    time: new Date().toLocaleString("vi-VN"),
    name: "Khách Test The Manor", phone: "0900000000", movein: "2026-08-01",
    duration: "1–3 tháng", budget: "13 – 16 triệu/tháng", unittype: "Studio",
    guests: "2 người", need: "Muốn đặt lịch xem nhà", source: "Test",
    page: "Landing The Manor", status: "Mới", staff: "",
    hp: "", dt: 9000, t: chuKyLead_(Math.floor(new Date().getTime() / 3600000))
  })}};
  Logger.log(doPost(fake).getContent());
}

function test_doGet_vinhome() {
  var fake = { parameter: { action: "avail" } };
  Logger.log(doGet(fake).getContent());
}

function test_doGet_sunwah() {
  var fake = { parameter: { action: "avail", prop: "sunwah" } };
  Logger.log(doGet(fake).getContent());
}

function test_doGet_manor() {
  var fake = { parameter: { action: "avail", prop: "manor" } };
  Logger.log(doGet(fake).getContent());
}