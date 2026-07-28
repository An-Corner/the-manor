// ============================================================
// GOOGLE APPS SCRIPT — BẢN GỘP 3 LANDING (17/07/2026)
// Dùng CHUNG cho landing Vinhomes Central Park, Sunwah Pearl VÀ The Manor.
// Làm 2 việc:
//   1. doPost: NHẬN LEAD từ form cả 3 landing → ghi vào sheet "Leads" (13 cột)
//      (cột "Trang" sẽ ghi rõ lead đến từ landing nào)
//   2. doGet:  CUNG CẤP DỮ LIỆU CĂN TRỐNG cho từng landing
//      - Landing Vinhomes gọi: ?action=avail                (như cũ, không đổi)
//      - Landing Sunwah  gọi: ?action=avail&prop=sunwah    (như cũ, không đổi)
//      - Landing The Manor gọi: ?action=avail&prop=manor   (MỚI)
//      - Lấy từ API GoHost + danh sách căn từ Google Sheet "Thông tin căn hộ"
//
// CÁCH CẬP NHẬT (làm đúng thứ tự):
// 1. Mở dự án Apps Script CŨ (cái đang chạy cho landing Vinhomes/Sunwah)
//    → xóa hết code trong Mã.gs → dán toàn bộ file này → Lưu
// 2. Điền 2 dòng GOHOST_API_KEY / SECRET như bản cũ (tenant_id giữ nguyên bên dưới)
// 3. ĐỪNG bấm Chạy doPost/doGet trực tiếp — muốn test thì chạy
//    "test_doGet_manor" (menu thả xuống cạnh nút Chạy).
//    Lần đầu chạy Google sẽ hỏi cấp quyền → Cho phép.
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
var GOHOST_API_SECRET = "tự nhập";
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
var EMAIL_NHAN_LEAD = "ancorner1989@gmail.com, nguyenkhangtisungsg@gmail.com";
// -------------------------------

// ============ 1) NHẬN LEAD TỪ FORM (cả 3 landing) ============
function doPost(e) {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("Leads");
  var data = JSON.parse(e.postData.contents);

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

// ============ 2) CUNG CẤP DỮ LIỆU CĂN TRỐNG ============
// Vinhomes:  {URL}?action=avail             (mặc định, giống bản cũ)
// Sunwah:    {URL}?action=avail&prop=sunwah
// The Manor: {URL}?action=avail&prop=manor
// Trả về JSON: { sheet: [...căn chi tiết...], gohost: [...loại phòng + giá từ...] }
// Cache 5 phút / property để không vượt giới hạn 60 request/5 phút của GoHost.
function doGet(e) {
  var action = (e && e.parameter && e.parameter.action) || "";
  if (action !== "avail") {
    return ContentService.createTextOutput("An Corner API dang chay. Dung ?action=avail (them &prop=sunwah hoac &prop=manor)");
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
function test_doPost() {
  var fake = { postData: { contents: JSON.stringify({
    time: new Date().toLocaleString("vi-VN"),
    name: "Khách Test The Manor", phone: "0900000000", movein: "2026-08-01",
    duration: "1–3 tháng", budget: "13 – 16 triệu/tháng", unittype: "Studio",
    guests: "2 người", need: "Muốn đặt lịch xem nhà", source: "Test",
    page: "Landing The Manor", status: "Mới", staff: ""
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
