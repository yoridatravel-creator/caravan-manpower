/* Caravan Manpower — shared config and helpers */
window.CARAVAN = {
  SUPABASE_URL: 'https://bkrnfoinwsdjfqkrkhpe.supabase.co',
  SUPABASE_KEY: 'sb_publishable_8KVU6kdB051TAL_EUE5JYQ_E5xV-wbS'
};

/* call the Supabase REST / Storage / Auth API with the public key */
function cvCall(path, options) {
  options = options || {};
  var headers = options.headers || {};
  headers['apikey'] = window.CARAVAN.SUPABASE_KEY;
  headers['Authorization'] = 'Bearer ' + (options.token || window.CARAVAN.SUPABASE_KEY);
  var init = { method: options.method || 'GET', headers: headers };
  if (options.body !== undefined) {
    init.body = typeof options.body === 'string' ? options.body : JSON.stringify(options.body);
  }
  return fetch(window.CARAVAN.SUPABASE_URL + path, init).then(function (res) {
    return res.text().then(function (text) {
      var data = null;
      try { data = text ? JSON.parse(text) : null; } catch (e) { data = text; }
      if (!res.ok) {
        var err = new Error((data && (data.message || data.msg || data.error_description || data.error)) || 'request failed');
        err.status = res.status;
        err.data = data;
        throw err;
      }
      return data;
    });
  });
}

function cvShow(el, type, msg) {
  el.className = 'alert alert-' + type + ' show';
  el.textContent = msg;
}
function cvHide(el) { el.className = 'alert'; el.textContent = ''; }

/* Egyptian / international phone check: at least 8 digits */
function cvPhoneOk(v) {
  var d = (v || '').replace(/[^0-9]/g, '');
  return d.length >= 8 && d.length <= 15;
}

/* small date formatter for the admin panel */
function cvDate(iso) {
  if (!iso) return '';
  var d = new Date(iso);
  if (isNaN(d.getTime())) return iso;
  var pad = function (n) { return n < 10 ? '0' + n : '' + n; };
  return pad(d.getDate()) + '/' + pad(d.getMonth() + 1) + '/' + d.getFullYear() +
    ' - ' + pad(d.getHours()) + ':' + pad(d.getMinutes());
}
