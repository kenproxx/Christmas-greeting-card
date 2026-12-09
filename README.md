# Thiệp Giáng Sinh — Maria Hòa

Thiệp Giáng Sinh tĩnh, phong cách Công giáo (Hang Đá: Chúa Hài Đồng, Đức Mẹ Maria,
Thánh Cả Giuse, thiên thần, ngôi sao Bêlem). Mở thiệp như mở một cuốn sách:
trang trái là cảnh Hang Đá, trang phải là lời chúc.

Không cần build, không backend, không đăng nhập, không ảnh ngoài.
Chỉ HTML/CSS/JS thuần, nhạc "Đêm Thánh Vô Cùng" tổng hợp bằng Web Audio API.

## Cấu trúc

- `index.html` — trang xem thiệp. Đọc `?title=` (danh xưng) và `?to=` (tên người nhận).
- `tao-thiep.html` — trang tạo thiệp (URL gọn `/tao-thiep`).
- `vercel.json` — cấu hình tĩnh cho Vercel (`cleanUrls`, rewrite `/tao-thiep`).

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
   "Kính gửi Cha Giuse,". Lời chúc và chữ ký "Maria Hòa" là chung cho mọi người.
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

- Nhạc chỉ phát sau khi người nhận bấm nút "♪ Nhạc Giáng Sinh" (trình duyệt chặn tự phát nhạc).
- Thiệp responsive: điện thoại dọc mở thành một cột cuộn được, điện thoại ngang/máy tính
  mở thành hai trang trái–phải.
