/* Trang tạo thiệp — logic riêng: form, xem trước lời chào/lời chúc, sinh link đã ký, sao chép/mở thử. */
"use strict";



  var titleSelect = document.getElementById("titleSelect");
  var nameInput = document.getElementById("nameInput");
  var preview = document.getElementById("previewSalutation");
  var errorEl = document.getElementById("nameError");
  var form = document.getElementById("createForm");
  var result = document.getElementById("result");
  var linkInput = document.getElementById("linkInput");
  var copyBtn = document.getElementById("copyBtn");
  var openBtn = document.getElementById("openBtn");
  var copiedNote = document.getElementById("copiedNote");
  var fileNote = document.getElementById("fileNote");
  var messageInput = document.getElementById("messageInput");
  var resetMessageBtn = document.getElementById("resetMessageBtn");
  var signatureInput = document.getElementById("signatureInput");
  var previewSignature = document.getElementById("previewSignature");
  var greetingPreviewBody = document.getElementById("greetingPreviewBody");
  var currentLink = "";
  var messageEdited = false;


  function updatePreview(){
    var name = nameInput.value.trim();
    preview.textContent = name ? buildSalutation(titleSelect.value, name) : buildSalutation(titleSelect.value, "Giuse");
    if (name) errorEl.textContent = "";
  }
  function renderMessagePreview(){
    while (greetingPreviewBody.firstChild) greetingPreviewBody.removeChild(greetingPreviewBody.firstChild);
    var text = (messageInput.value || "").trim() || DEFAULT_MESSAGE;
    text.split(/\n\s*\n/).forEach(function(chunk){
      var t = chunk.replace(/\s*\n\s*/g, " ").trim();
      if (!t) return;
      var p = document.createElement("p");
      p.textContent = t;
      greetingPreviewBody.appendChild(p);
    });
  }
  // Tự điền tên người nhận vào câu "ban cho..." trong lời chúc. Chưa sửa tay
  // thì đổi danh xưng/tên ở trên là ô lời chúc cập nhật theo; đã sửa tay thì
  // giữ nguyên lời bạn viết, không tự cập nhật nữa.
  function autoFillMessage(){
    if (messageEdited) return;
    var who = displayNameOf(titleSelect.value, nameInput.value.trim() || "Giuse");
    messageInput.value = DEFAULT_MESSAGE.replace("quý vị", who);
  }
  function onRecipientChange(){
    autoFillMessage();
    updatePreview();
    renderMessagePreview();
  }
  titleSelect.addEventListener("change", onRecipientChange);
  nameInput.addEventListener("input", onRecipientChange);
  messageInput.addEventListener("input", function(){
    messageEdited = true;
    resetMessageBtn.hidden = false;
    renderMessagePreview();
  });
  function updateSignaturePreview(){
    previewSignature.textContent = signatureInput.value.trim() || DEFAULT_SIGNATURE;
  }
  signatureInput.addEventListener("input", updateSignaturePreview);
  resetMessageBtn.addEventListener("click", function(){
    messageEdited = false;
    autoFillMessage();
    resetMessageBtn.hidden = true;
    renderMessagePreview();
  });

  form.addEventListener("submit", function(e){
    e.preventDefault();
    var title = titleSelect.value;
    var name = nameInput.value.trim();
    if (!name) {
      errorEl.textContent = "Vui lòng nhập tên người nhận.";
      nameInput.focus();
      return;
    }
    errorEl.textContent = "";
    var msg = messageInput.value.trim();
    var payload = { v: 1, t: title, n: name };
    // Lời chúc đã tự điền tên người nhận nên thường được đưa vào link. Chỉ khi
    // lời chúc còn đúng nguyên bản "quý vị" thì không đưa vào link — thiệp sẽ
    // tự điền tên người nhận vào câu "ban cho..." lúc mở.
    if (msg && msg !== DEFAULT_MESSAGE) payload.m = msg;
    // Chữ ký khác mặc định thì đưa vào link; để trống hoặc đúng "Maria Hòa"
    // thì thiệp tự dùng chữ ký mặc định.
    var sig = signatureInput.value.trim();
    if (sig && sig !== DEFAULT_SIGNATURE) payload.s = sig;
    var payloadB64 = b64urlEncode(JSON.stringify(payload));
    computeSig(payloadB64).then(function(sig){
      var query = "/?c=" + payloadB64 + "." + sig;
      var isFile = window.location.protocol === "file:" || !window.location.origin || window.location.origin === "null";
      currentLink = isFile ? query : window.location.origin + query;
      linkInput.value = currentLink;
      fileNote.hidden = !isFile;
      copiedNote.textContent = "";
      result.hidden = false;
      result.scrollIntoView({block:"nearest", behavior:"smooth"});
      linkInput.focus();
      linkInput.select();
    });
  });

  copyBtn.addEventListener("click", function(){
    function done(){
      copiedNote.textContent = "Đã sao chép link! Bạn có thể dán và gửi cho người nhận.";
    }
    function fallback(){
      linkInput.focus(); linkInput.select();
      try { document.execCommand("copy"); done(); }
      catch (err) { copiedNote.textContent = "Không copy tự động được — vui lòng bôi đen link rồi nhấn Ctrl+C."; }
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(currentLink).then(done, fallback);
    } else {
      fallback();
    }
  });

  openBtn.addEventListener("click", function(){
    if (currentLink) window.open(currentLink, "_blank", "noopener");
  });

  autoFillMessage();
  updatePreview();
  updateSignaturePreview();
  renderMessagePreview();
