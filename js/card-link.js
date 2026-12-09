/* Card-data helpers — dùng chung cho trang xem thiệp và trang tạo thiệp.
   Plain script, globals (không dùng module). Nạp TRƯỚC js/snow.js và js/card.js / js/creator.js. */
"use strict";

/* ---------- Salutation ---------- */
  var KINH = ["Đức Cha","Cha","Thầy","Sơ","Ông","Bà","Cô","Chú","Bác","Dì"];
  var THAN = ["Anh","Chị","Em","Bạn","Con"];
  function inList(list, v){ return list.indexOf(v) !== -1; }

  function buildSalutation(title, name){
    var t = (title || "").trim();
    var n = (name || "").trim();
    if (!n) return "Kính gửi Quý vị,";
    var prefix = "Kính gửi";
    if (inList(THAN, t)) prefix = "Thân gửi";
    else if (inList(KINH, t)) prefix = "Kính gửi";
    else if (t) prefix = "Kính gửi";
    // Do not duplicate the title if the name already starts with it.
    if (t) {
      var lowN = n.toLowerCase(), lowT = t.toLowerCase();
      if (lowN === lowT || lowN.indexOf(lowT + " ") === 0) return prefix + " " + n + ",";
    }
    return prefix + " " + (t ? t + " " : "") + n + ",";
  }

  /* ---------- Link thiệp: mã hóa + ký kiểm tra ----------
     Link mới do trang tạo thiệp sinh ra có dạng /?c=<payload>.<chữ ký>, trong đó
     payload là JSON {v, t (danh xưng), n (tên), m (lời chúc)} mã base64url, còn
     chữ ký là SHA-256 của (payload + mã bí mật chung). Người nhận mở link:
     trang giải mã, tính lại chữ ký và chỉ dùng nội dung khi khớp — sửa một ký
     tự trong link cũng làm chữ ký sai và thiệp trở về bản chung. Lưu ý: mã bí
     mật nằm trong code trang (không có server) nên chỉ chống sửa link tình cờ,
     không chống được người cố tình đọc code để giả mạo.
     Link cũ dạng ?title=&to= vẫn mở được để các thiệp đã gửi trước đây không hỏng. */
  var CARD_SALT = "maria-hoa-giang-sinh-2026";
  function b64urlEncode(str){
    var bytes = new TextEncoder().encode(str);
    var bin = "";
    for (var i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
    return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  }
  function b64urlDecode(s){
    s = s.replace(/-/g, "+").replace(/_/g, "/");
    while (s.length % 4) s += "=";
    var bin = atob(s);
    var bytes = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return new TextDecoder().decode(bytes);
  }
  function cyrb53(str, seed){
    var h1 = 0xdeadbeef ^ seed, h2 = 0x41c6ce57 ^ seed;
    for (var i = 0; i < str.length; i++) {
      var ch = str.charCodeAt(i);
      h1 = Math.imul(h1 ^ ch, 2654435761);
      h2 = Math.imul(h2 ^ ch, 1597334677);
    }
    h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
    h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
    return (h2 >>> 0).toString(16).padStart(8, "0") + (h1 >>> 0).toString(16).padStart(8, "0");
  }
  function computeSig(payloadB64){
    if (window.crypto && crypto.subtle && crypto.subtle.digest) {
      return crypto.subtle.digest("SHA-256", new TextEncoder().encode(payloadB64 + "|" + CARD_SALT))
        .then(function(buf){
          var bytes = new Uint8Array(buf), hex = "";
          for (var i = 0; i < 16; i++) hex += bytes[i].toString(16).padStart(2, "0");
          return hex;
        });
    }
    return Promise.resolve(cyrb53(payloadB64 + "|" + CARD_SALT, 7) + cyrb53(payloadB64 + "|" + CARD_SALT, 13));
  }
  function displayNameOf(title, name){
    var t = (title || "").trim(), n = (name || "").trim();
    if (!n) return "";
    if (t) {
      var lowN = n.toLowerCase(), lowT = t.toLowerCase();
      if (lowN === lowT || lowN.indexOf(lowT + " ") === 0) return n;
      return t + " " + n;
    }
    return n;
  }
/* ---------- Lời chúc mặc định (3 đoạn) ---------- */
  var DEFAULT_MESSAGE = "Trong đêm thánh Giáng Sinh, khi ánh sao Bêlem bừng sáng trên hang đá, Chúa Hài Đồng đã đến giữa chúng ta, mang theo bình an và hy vọng cho toàn thế giới.\n\nNguyện xin Chúa Hài Đồng, qua lời chuyển cầu của Đức Mẹ Maria và Thánh Cả Giuse, ban cho quý vị một mùa Giáng Sinh an lành, ấm áp bên gia đình, tràn đầy ơn thánh, sức khỏe và niềm vui.\n\nChúc mừng Giáng Sinh và Năm Mới bình an!";
  var DEFAULT_SIGNATURE = "Maria Hòa";
