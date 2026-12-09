/* Hiệu ứng tuyết rơi — dùng chung cho cả hai trang.
   Tự chạy khi nạp: canvas #snow phải tồn tại trước thẻ <script> (đặt cuối <body>).
   Bông tuyết 6 cánh có nhánh phụ + sao lấp lánh + chấm sáng; tôn trọng prefers-reduced-motion. */
"use strict";

/* ---------- Snow (varied flakes, like source 1: . o * /) ---------- */
  var canvas = document.getElementById("snow");
  var ctx = canvas.getContext("2d");
  var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var flakes = [];
  function resize(){
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  function makeFlakes(n){
    flakes = [];
    for (var i = 0; i < n; i++) {
      flakes.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: 3 + Math.random() * 7,
        speed: 0.3 + Math.random() * 1.1,
        drift: Math.random() * Math.PI * 2,
        driftSpeed: 0.004 + Math.random() * 0.012,
        rot: Math.random() * Math.PI,
        rotSpeed: (Math.random() - 0.5) * 0.01,
        kind: Math.random() < 0.6 ? 0 : (Math.random() < 0.5 ? 1 : 2), // 0 bông tuyết 6 cánh, 1 sao lấp lánh, 2 chấm sáng
        alpha: 0.4 + Math.random() * 0.55
      });
    }
  }
  // Bông tuyết 6 cánh có nhánh phụ, vẽ bằng đường thẳng mảnh — đẹp và rõ hơn chấm tròn.
  function drawDendrite(f){
    var s = f.r;
    ctx.save();
    ctx.translate(f.x, f.y);
    ctx.rotate(f.rot);
    ctx.lineWidth = Math.max(1, s * 0.14);
    ctx.lineCap = "round";
    for (var a = 0; a < 6; a++) {
      ctx.rotate(Math.PI / 3);
      ctx.beginPath();
      ctx.moveTo(0, 0); ctx.lineTo(0, -s);
      // hai cặp nhánh phụ ở 45 độ
      ctx.moveTo(0, -s * 0.45); ctx.lineTo(-s * 0.28, -s * 0.68);
      ctx.moveTo(0, -s * 0.45); ctx.lineTo(s * 0.28, -s * 0.68);
      ctx.moveTo(0, -s * 0.7); ctx.lineTo(-s * 0.2, -s * 0.88);
      ctx.moveTo(0, -s * 0.7); ctx.lineTo(s * 0.2, -s * 0.88);
      ctx.stroke();
    }
    ctx.beginPath(); ctx.arc(0, 0, Math.max(1, s * 0.12), 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }
  function drawSparkle(f){
    var s = f.r * 1.6;
    ctx.save();
    ctx.translate(f.x, f.y);
    ctx.rotate(f.rot);
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(0, -s); ctx.quadraticCurveTo(0, 0, 0, s);
    ctx.moveTo(-s, 0); ctx.quadraticCurveTo(0, 0, s, 0);
    ctx.moveTo(-s * 0.45, -s * 0.45); ctx.lineTo(s * 0.45, s * 0.45);
    ctx.moveTo(s * 0.45, -s * 0.45); ctx.lineTo(-s * 0.45, s * 0.45);
    ctx.stroke();
    ctx.beginPath(); ctx.arc(0, 0, Math.max(1, f.r * 0.22), 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }
  function drawFlake(f){
    ctx.globalAlpha = f.alpha;
    ctx.strokeStyle = "#fff"; ctx.fillStyle = "#fff";
    if (f.kind === 0) drawDendrite(f);
    else if (f.kind === 1) drawSparkle(f);
    else { ctx.beginPath(); ctx.arc(f.x, f.y, f.r * 0.35, 0, Math.PI * 2); ctx.fill(); }
    ctx.globalAlpha = 1;
  }
  function drawStatic(){
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    flakes.forEach(drawFlake);
  }
  function tick(){
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (var i = 0; i < flakes.length; i++) {
      var f = flakes[i];
      f.drift += f.driftSpeed;
      f.rot += f.rotSpeed;
      f.y += f.speed;
      f.x += Math.sin(f.drift) * 0.4;
      if (f.y > canvas.height + 6) { f.y = -6; f.x = Math.random() * canvas.width; }
      if (f.x > canvas.width + 6) f.x = -6;
      if (f.x < -6) f.x = canvas.width + 6;
      drawFlake(f);
    }
    requestAnimationFrame(tick);
  }
  resize();
  window.addEventListener("resize", function(){ resize(); makeFlakes(reduced ? 30 : 120); if (reduced) drawStatic(); });
  makeFlakes(reduced ? 30 : 120);
  if (reduced) drawStatic(); else requestAnimationFrame(tick);

  