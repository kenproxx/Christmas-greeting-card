# Thiệp Giáng Sinh — Maria Hòa

Thiệp Giáng Sinh tĩnh, phong cách Công giáo (Hang Đá: Chúa Hài Đồng, Đức Mẹ Maria,
Thánh Cả Giuse, thiên thần, Ba Vua). Mở thiệp như mở một cuốn sách:
trang trái là ảnh Hang Đá, trang phải là lời chúc.

Không cần build, không backend, không đăng nhập.
Chỉ HTML/CSS/JS thuần. Nhạc nền là video YouTube
"Silent Night | Piano cover | Linh Nhi" (https://www.youtube.com/watch?v=5DCfTSeDFF4),
phát lặp lại, tự phát khi mở thiệp, không cần bấm nút.
Font: Corinthia (chữ viết tay trang trọng, đã kiểm chứng đủ dấu tiếng Việt) cho
lời chào và chữ ký, Playfair Display cho nội dung lời chúc. Font UTM A&S Christmas
KT Regula không có bản web font miễn phí chính thức (chỉ có trong bộ UTM trả phí /
dùng cá nhân) nên dùng hai font Google Fonts trên thay thế.

- Ảnh bìa thiệp là ảnh do người gửi tải lên, đã nhúng trực tiếp vào `index.html`
  (base64) nên repo tự chứa, không phụ thuộc link ngoài.
- Ảnh Hang Đá bên trong lấy từ link ngoài
  `cdn-media.sforum.vn/.../anh-chua-giang-sinh-1.jpg`; nếu link lỗi, thiệp tự
  hiện lại cảnh Hang Đá vẽ tay (SVG) dự phòng.

## Cấu trúc

- `index.html` — trang xem thiệp (chỉ markup). Đọc link mã hóa `?c=` (hoặc link cũ `?title=&to=`).
- `tao-thiep.html` — trang tạo thiệp (chỉ markup, URL gọn `/tao-thiep`).
- `css/card.css` — giao diện trang xem thiệp (ảnh bìa nhúng base64 trong file này).
- `css/creator.css` — giao diện trang tạo thiệp.
- `js/card-link.js` — code dùng chung: mã hóa/giải mã base64url, ký SHA-256, lời chào theo danh xưng, lời chúc mặc định.
- `js/snow.js` — hiệu ứng tuyết rơi dùng chung cho cả hai trang.
- `js/card.js` — logic riêng trang xem thiệp (mở/đóng thiệp, nhạc YouTube).
- `js/creator.js` — logic riêng trang tạo thiệp (form, xem trước, sinh link).
- `vercel.json` — cấu hình tĩnh cho Vercel (`cleanUrls`, rewrite `/tao-thiep`).
- `assets/cover.jpg` — bản gốc ảnh bìa (chỉ lưu local, đã nhúng vào `css/card.css`).

## Deploy lên Vercel

1. Push repo này lên GitHub.
2. Vào [vercel.com](https://vercel.com) → **Add New → Project** → **Import Git Repository**,
   chọn repo này.
3. **Framework Preset: Other** (hoặc để mặc định). Không cần Build Command,
   không cần Output Directory, không cần biến môi trường.
4. Bấm **Deploy**. Xong — trang chủ là thiệp mẫu, `/tao-thiep` là trang tạo thiệp.

## Cách tạo và gửi thiệp cho từng người

1. Mở `https://<tên-miền-của-bạn>/tao-thiep`.
2. Chọn **danh xưng** (Đức Cha, Cha, Thầy, Sơ, Ông, Bà, Cô, Chú, Bác, Dì, Anh, Chị,
   Em, Bạn, Con), nhập **tên người nhận**, ví dụ `Giuse`, và sửa **lời chúc** trong
   ô textbox nếu muốn. Lời chúc tự điền tên người nhận vào câu "ban cho..."
   (mặc định là Cha Giuse); bạn sửa tay trong ô này thì thiệp giữ nguyên lời đó,
   không tự cập nhật nữa (có nút "Khôi phục lời chúc mặc định" để về lại tự động).
   Xuống dòng hai lần để tách đoạn.
3. Bấm **Tạo link thiệp** → bấm **Sao chép link** → gửi link đó cho người nhận.
   Link có dạng mã hóa: `https://<tên-miền-của-bạn>/?c=<chuỗi mã hóa>.<chữ ký>`
   — tên, danh xưng và lời chúc nằm trong chuỗi mã hóa kèm chữ ký kiểm tra
   (SHA-256), nên ai sửa link thì thiệp sẽ trở về bản chung, không đổi được tên
   hay lời chúc. Link cũ dạng `?title=&to=` vẫn mở được để các thiệp đã gửi
   trước đây không hỏng.
4. Người nhận mở link sẽ thấy thiệp với lời chào riêng, ví dụ
   "Kính gửi Cha Giuse,", và câu "ban cho Cha Giuse một mùa Giáng Sinh an lành...".
   Lời chúc là chung cho mọi người; chữ ký mặc định là Maria Hòa, đổi được ở ô
   Chữ ký khi tạo thiệp.
5. Bấm **Mở thử thiệp này** để xem trước thiệp trước khi gửi.

Lưu ý về link mã hóa: vì thiệp chạy hoàn toàn tĩnh, không có server nên mã bí mật
để ký link nằm trong code trang — cách này chống được việc sửa link tình cờ, chứ
không chống được người cố tình đọc code để giả mạo link.

Danh xưng "Kính gửi" dùng cho: Đức Cha, Cha, Thầy, Sơ, Ông, Bà, Cô, Chú, Bác, Dì.
Danh xưng "Thân gửi" dùng cho: Anh, Chị, Em, Bạn, Con.
Nếu tên đã có sẵn danh xưng (ví dụ nhập "Cha Giuse"), thiệp sẽ không lặp lại danh xưng.

## Chạy thử ở máy local

```bash
python3 -m http.server 8000
# Mở http://localhost:8000/tao-thiep.html
# Mở thử thiệp: http://localhost:8000/?title=Cha&to=Giuse
```

## Ghi chú

- Nhạc nền là video YouTube "Silent Night | Piano cover | Linh Nhi", tự phát khi
  người nhận nhấn mở thiệp (không còn nút nhạc, không còn nhạc tổng hợp Web Audio).
  Trình duyệt chặn âm thanh trước khi người dùng chạm vào trang, nên nhạc bắt đầu
  ngay ở cú nhấn mở thiệp — người nhận không cần bấm thêm gì. Cần mạng để tải
  YouTube; nếu YouTube bị chặn thì thiệp vẫn mở bình thường, chỉ không có nhạc.
- Bìa thiệp chỉ ghi "Dành tặng: Cha Giuse" (danh xưng + tên, không có "Kính gửi").
- Thiệp responsive: điện thoại dọc mở thành một cột cuộn được, điện thoại ngang/máy tính
  mở thành hai trang trái–phải.
