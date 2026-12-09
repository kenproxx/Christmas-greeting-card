# Thiệp Giáng Sinh — Maria Hòa

Thiệp Giáng Sinh tĩnh, phong cách Công giáo (Hang Đá: Chúa Hài Đồng, Đức Mẹ Maria,
Thánh Cả Giuse, thiên thần, Ba Vua). Mở thiệp như mở một cuốn sách:
trang trái là ảnh Hang Đá, trang phải là lời chúc.

Không cần build, không backend, không đăng nhập.
Chỉ HTML/CSS/JS thuần, nhạc "Đêm Thánh Vô Cùng" tổng hợp bằng Web Audio API
(tự phát khi mở thiệp, không cần bấm nút). Font chữ viết tay Great Vibes
(hỗ trợ đầy đủ tiếng Việt) cho lời chào và chữ ký.

- Ảnh bìa thiệp là ảnh do người gửi tải lên, đã nhúng trực tiếp vào `index.html`
  (base64) nên repo tự chứa, không phụ thuộc link ngoài.
- Ảnh Hang Đá bên trong lấy từ link ngoài
  `cdn-media.sforum.vn/.../anh-chua-giang-sinh-1.jpg`; nếu link lỗi, thiệp tự
  hiện lại cảnh Hang Đá vẽ tay (SVG) dự phòng.

## Cấu trúc

- `index.html` — trang xem thiệp. Đọc `?title=` (danh xưng) và `?to=` (tên người nhận).
- `tao-thiep.html` — trang tạo thiệp (URL gọn `/tao-thiep`).
- `vercel.json` — cấu hình tĩnh cho Vercel (`cleanUrls`, rewrite `/tao-thiep`).
- `assets/cover.jpg` — bản gốc ảnh bìa (chỉ lưu local, đã nhúng vào `index.html`).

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
   Em, Bạn, Con) và nhập **tên người nhận**, ví dụ `Giuse`.
3. Bấm **Tạo link thiệp** → bấm **Sao chép link** → gửi link đó cho người nhận.
   Link có dạng: `https://<tên-miền-của-bạn>/?title=Cha&to=Giuse`
4. Người nhận mở link sẽ thấy thiệp với lời chào riêng, ví dụ
   "Kính gửi Cha Giuse,", và câu "ban cho Cha Giuse một mùa Giáng Sinh an lành...".
   Lời chúc và chữ ký "Maria Hòa" là chung cho mọi người.
5. Bấm **Mở thử thiệp này** để xem trước thiệp trước khi gửi.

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

- Nhạc tự phát khi người nhận nhấn mở thiệp (không còn nút nhạc). Trình duyệt chặn
  âm thanh trước khi người dùng chạm vào trang, nên nhạc bắt đầu ngay ở cú nhấn mở
  thiệp — người nhận không cần bấm thêm gì.
- Thiệp responsive: điện thoại dọc mở thành một cột cuộn được, điện thoại ngang/máy tính
  mở thành hai trang trái–phải.
