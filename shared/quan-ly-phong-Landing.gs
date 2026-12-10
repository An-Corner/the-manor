// ============================================================
// LANDING — kiểm tra phòng trống theo ngày khách chọn (thêm 10/12/2026)
// Web app: GET ?action=check&prop=manor&in=YYYY-MM-DD&out=YYYY-MM-DD
// Trả về số căn trống + giá DỰ KIẾN "chỉ từ" (làm tròn XUỐNG 50 nghìn) theo loại phòng.
// CHỈ ĐỌC GoHost: không tạo đơn, không ghi gì vào GoHost. Lead vẫn vào sheet qua script "Lead".
// Dùng chung TOKEN + ghFetch_ + CONFIG trong Mã.gs — chỉ 1 key GoHost cho cả hệ thống.
// ============================================================

// prop trên landing → chữ có trong tên loại phòng GoHost (vd "Manor - Studio")
var LANDING_PROPS = { manor: 'manor', vinhome: 'vinhome', sunwah: 'sunwah', soho: 'soho' };
var LANDING_MAX_CALLS = 30;   // tối đa 30 lần gọi GoHost / 5 phút cho landing (để dành quota cho syncAll)
var LANDING_CACHE_SEC = 600;  // cùng tòa + cùng ngày → dùng lại kết quả trong 10 phút

function doGet(e) {
  var p = (e && e.parameter) || {};
  var out;
  try {
    out = (p.action === 'check') ? landingCheck_(p) : { ok: false, error: 'unknown_action' };
  } catch (err) {
    console.error('landingCheck_: ' + err);
    out = { ok: false, error: 'server' };
  }
  return ContentService.createTextOutput(JSON.stringify(out))
    .setMimeType(ContentService.MimeType.JSON);
}

function landingCheck_(p) {
  var prop = String(p.prop || '').toLowerCase();
  var filter = LANDING_PROPS[prop];
  if (!filter) return { ok: false, error: 'prop' };

  var dIn = String(p['in'] || ''), dOut = String(p.out || '');
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dIn) || !/^\d{4}-\d{2}-\d{2}$/.test(dOut)) return { ok: false, error: 'date' };
  var today = Utilities.formatDate(new Date(), CONFIG.TZ, 'yyyy-MM-dd');
  var day = 86400000;
  var nights = Math.round((Date.parse(dOut) - Date.parse(dIn)) / day);
  var ahead = Math.round((Date.parse(dIn) - Date.parse(today)) / day);
  if (dIn < today || !(nights >= 1 && nights <= 60) || ahead > 365) return { ok: false, error: 'range' };

  var cache = CacheService.getScriptCache();
  var key = 'chk_' + prop + '_' + dIn + '_' + dOut;
  var hit = cache.get(key);
  if (hit) return JSON.parse(hit);

  var bucket = 'lp_calls_' + Math.floor(Date.now() / 300000);
  var n = Number(cache.get(bucket) || 0);
  if (n >= LANDING_MAX_CALLS) return { ok: false, error: 'busy' };
  cache.put(bucket, String(n + 1), 600);

  var body = ghFetch_('/properties/' + encodeURIComponent(CONFIG.TENANT_ID) +
    '/room_types?checkin_date=' + dIn + '&checkout_date=' + dOut);

  var types = [];
  (body.data || []).forEach(function (item) {
    var rt = item.room_types || item;
    var title = String(rt.title || '');
    if (title.toLowerCase().indexOf(filter) === -1) return;
    var minP = null;
    (rt.rate_plans || []).forEach(function (rp) {
      (rp.days_breakdown || []).forEach(function (d) {
        var v = Number(d.price);
        if (v > 0 && (minP === null || v < minP)) minP = v;
      });
    });
    types.push({
      title: title,
      available: Number(rt.quantity) || 0,
      from: minP === null ? null : Math.floor(minP / 50000) * 50000
    });
  });

  var res = { ok: true, prop: prop, 'in': dIn, out: dOut, nights: nights, types: types,
              at: Utilities.formatDate(new Date(), CONFIG.TZ, 'HH:mm dd/MM/yyyy') };
  cache.put(key, JSON.stringify(res), LANDING_CACHE_SEC);
  return res;
}

// Chạy thử trong trình biên tập: xem kết quả ở Nhật ký thực thi
function test_landingCheck() {
  var d = new Date(), d2 = new Date(d.getTime() + 2 * 86400000);
  var f = function (x) { return Utilities.formatDate(x, CONFIG.TZ, 'yyyy-MM-dd'); };
  Logger.log(JSON.stringify(landingCheck_({ prop: 'manor', 'in': f(d), out: f(d2) })));
}
