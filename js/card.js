/* Trang xem thiệp — logic riêng: giải mã link, mở/đóng thiệp, nghiêng 3D, nhạc YouTube. */
"use strict";

  function resolveCardData(){
    var params = new URLSearchParams(window.location.search);
    var c = params.get("c") || "";
    if (c) {
      var parts = c.split(".");
      if (parts.length === 2) {
        return computeSig(parts[0]).then(function(sig){
          if (sig !== parts[1]) return { title: "", to: "", message: "", signature: "" }; // chữ ký sai: về thiệp chung
          try {
            var data = JSON.parse(b64urlDecode(parts[0]));
            if (data && typeof data === "object") {
              return { title: String(data.t || ""), to: String(data.n || ""), message: String(data.m || ""), signature: String(data.s || "") };
            }
          } catch (e) { /* payload hỏng: về thiệp chung */ }
          return { title: "", to: "", message: "", signature: "" };
        }).catch(function(){ return { title: "", to: "", message: "", signature: "" }; });
      }
      return Promise.resolve({ title: "", to: "", message: "", signature: "" });
    }
    // Link cũ (?title=&to=) vẫn mở được.
    return Promise.resolve({ title: params.get("title") || "", to: params.get("to") || params.get("name") || "", message: "", signature: "" });
  }
  function applyCardData(data){
    var title = data.title, to = data.to;
    var salutation = buildSalutation(title, to);
    var salEl = document.getElementById("salutation");
    if (salEl) salEl.textContent = salutation;
    // "ban cho ..." dùng danh xưng + tên người nhận, không có tên thì giữ "quý vị".
    var blessEl = document.getElementById("blessTarget");
    if (blessEl) blessEl.textContent = displayNameOf(title, to) || "quý vị";
    // Chữ ký riêng (nếu có trong link), không có thì mặc định Maria Hòa.
    var sigEl = document.getElementById("signatureName");
    if (sigEl) sigEl.textContent = (data.signature || "").trim() || DEFAULT_SIGNATURE;
    var coverTo = document.getElementById("coverTo");
    if (coverTo) {
      // Bìa chỉ ghi "Dành tặng: Cha Giuse" — không ghi "Kính gửi"/"Thân gửi".
      var displayName = displayNameOf(title, to);
      coverTo.textContent = displayName ? "Dành tặng: " + displayName : "Dành tặng quý vị";
    }
    // Lời chúc riêng (nếu có trong link) thay toàn bộ lời chúc mặc định.
    var msg = (data.message || "").trim();
    if (msg) {
      var body = document.getElementById("greetingBody");
      if (body) {
        while (body.firstChild) body.removeChild(body.firstChild);
        msg.split(/\n\s*\n/).forEach(function(chunk){
          var text = chunk.replace(/\s*\n\s*/g, " ").trim();
          if (!text) return;
          var p = document.createElement("p");
          p.textContent = text;
          body.appendChild(p);
        });
      }
    }
  }
  resolveCardData().then(applyCardData);
  /* ---------- Open / close ---------- */
  var book = document.getElementById("book");
  var cover = document.getElementById("cover");
  var spread = document.getElementById("spread");
  var openBtn = document.getElementById("openBtn");
  var closeBtn = document.getElementById("closeBtn");
  var tiltWrap = document.getElementById("tiltWrap");
  var isOpen = false;

  function openCard(){
    if (isOpen) return;
    isOpen = true;
    tryPlayMusic(); // mở thiệp là lần chạm đầu tiên -> nhạc bắt đầu phát
    book.classList.add("open");
    cover.setAttribute("aria-label", "Thiệp đang mở");
    spread.setAttribute("aria-hidden", "false");
    closeBtn.hidden = false;
    // Keep the opened spread in view on small screens.
    setTimeout(function(){ book.scrollIntoView({block:"nearest", behavior:"smooth"}); }, 350);
  }
  function closeCard(){
    if (!isOpen) return;
    isOpen = false;
    book.classList.remove("open");
    cover.setAttribute("aria-label", "Thiệp Giáng Sinh đang đóng — nhấn để mở thiệp");
    spread.setAttribute("aria-hidden", "true");
    closeBtn.hidden = true;
    tiltWrap.style.transform = "";
  }
  cover.addEventListener("click", function(e){
    if (!isOpen) openCard();
  });
  cover.addEventListener("keydown", function(e){
    if ((e.key === "Enter" || e.key === " ") && !isOpen) { e.preventDefault(); openCard(); }
  });
  openBtn.addEventListener("click", function(e){ e.stopPropagation(); openCard(); });
  closeBtn.addEventListener("click", closeCard);

  /* ---------- Subtle 3D tilt (fine pointers only; touch keeps scrolling) ---------- */
  var finePointer = window.matchMedia && window.matchMedia("(pointer:fine)").matches;
  var dragging = false;
  function applyTilt(clientX, clientY){
    if (!isOpen || !finePointer) return;
    var r = tiltWrap.getBoundingClientRect();
    var x = (clientX - r.left) / Math.max(1, r.width) - 0.5;
    var y = (clientY - r.top) / Math.max(1, r.height) - 0.5;
    tiltWrap.style.transform = "rotateY(" + (x * 8).toFixed(2) + "deg) rotateX(" + (-y * 6).toFixed(2) + "deg)";
  }
  if (finePointer) {
    var stage = document.querySelector(".wrap");
    stage.addEventListener("mousemove", function(e){ if (!dragging) applyTilt(e.clientX, e.clientY); });
    tiltWrap.addEventListener("pointerdown", function(e){ dragging = true; applyTilt(e.clientX, e.clientY); });
    window.addEventListener("pointermove", function(e){ if (dragging) applyTilt(e.clientX, e.clientY); });
    window.addEventListener("pointerup", function(){ dragging = false; });
    tiltWrap.addEventListener("mouseleave", function(){ if (isOpen) tiltWrap.style.transform = ""; });
  }

  /* ---------- Nhạc nền: YouTube "Silent Night | Piano cover | Linh Nhi" ----------
     Video: https://www.youtube.com/watch?v=5DCfTSeDFF4 — phát lặp lại liên tục.
     Trình duyệt vẫn chặn âm thanh trước lần chạm đầu tiên, nên nhạc sẽ bắt
     đầu ngay khi người nhận nhấn mở thiệp — không cần bấm thêm nút nào. */
  var ytPlayer = null;
  function tryPlayMusic(){
    if (!ytPlayer || typeof ytPlayer.playVideo !== "function") return;
    try {
      ytPlayer.unMute();
      ytPlayer.setVolume(80);
      ytPlayer.playVideo();
    } catch (e) { /* YouTube chưa sẵn sàng, lần chạm sau sẽ thử lại */ }
  }
  // YouTube IFrame API gọi hàm toàn cục này khi sẵn sàng.
  window.onYouTubeIframeAPIReady = function(){
    if (typeof YT === "undefined" || !YT.Player) return;
    ytPlayer = new YT.Player("yt-player", {
      videoId: "5DCfTSeDFF4",
      playerVars: { autoplay: 1, loop: 1, playlist: "5DCfTSeDFF4", controls: 0,
                    disablekb: 1, fs: 0, modestbranding: 1, playsinline: 1, rel: 0 },
      events: { onReady: function(){ tryPlayMusic(); } }
    });
  };
  window.addEventListener("pointerdown", tryPlayMusic);
  window.addEventListener("keydown", tryPlayMusic);
