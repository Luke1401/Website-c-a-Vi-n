# Viện Giáo dục và Phát triển Nguồn nhân lực (IEHRD)

Website giới thiệu chính thức của **Viện Giáo dục và Phát triển Nguồn nhân lực (IEHRD)**, trực thuộc Hội Khoa học Phát triển Nguồn nhân lực - Nhân tài Việt Nam.

Trang web giới thiệu hồ sơ pháp lý, tầm nhìn - sứ mệnh, lĩnh vực nghiên cứu, hình thức hợp tác, chương trình đào tạo và mạng lưới 23 Trung tâm kỹ năng sống - kỹ năng tự học 3S trên toàn quốc.

## Nội dung chính

- Thư ngỏ của Viện trưởng
- Cơ sở pháp lý, hội đồng sáng lập và sơ đồ tổ chức
- Tầm nhìn, sứ mệnh và giá trị cốt lõi
- Lĩnh vực nghiên cứu và đào tạo
- Mô hình hợp tác trong và ngoài nhà trường
- Bốn hình thức hợp tác và chuyển giao
- Chương trình **Đọc nhớ nhanh** và **Master Voice**
- Bản đồ mạng lưới 23 cơ sở 3S
- Bộ lọc và tìm kiếm cơ sở theo khu vực
- Phiếu soạn đề nghị hợp tác
- Xem hình ảnh trong hộp thoại toàn trang

## Công nghệ

Dự án là website tĩnh, không sử dụng framework hoặc cơ sở dữ liệu:

- HTML5
- CSS3
- JavaScript thuần
- Google Fonts

Website không lưu hoặc gửi dữ liệu phiếu hợp tác lên máy chủ. Thông tin nhập tại biểu mẫu chỉ được soạn và hiển thị trên trình duyệt để người dùng sao chép hoặc gọi trực tiếp hotline.

## Cấu trúc thư mục

```text
.
├── index.html
├── css/
│   └── styles.css
├── js/
│   └── main.js
├── assets/
│   ├── logo.png
│   ├── cover.png
│   ├── so-do-to-chuc.png
│   ├── master-voice.png
│   ├── tap-huan-tieu-hoc.png
│   └── tap-huan-thcs.png
└── README.md
```

## Chạy website trên máy

Không cần cài đặt package hoặc build. Có thể mở trực tiếp `index.html` bằng trình duyệt.

Để có đường dẫn tương đối và thao tác tải trang ổn định hơn, khuyến nghị chạy một máy chủ tĩnh cục bộ:

### Với VS Code

1. Cài extension **Live Server**.
2. Mở thư mục dự án trong VS Code.
3. Nhấn chuột phải vào `index.html`.
4. Chọn **Open with Live Server**.

### Với Python

```powershell
cd "C:\Users\admin\Downloads\Website cho viện giáo dục\Website-c-a-Vi-n"
python -m http.server 8000
```

Sau đó truy cập `http://localhost:8000`.

## Triển khai

Dự án có thể được triển khai lên:

- GitHub Pages
- Netlify
- Vercel
- Dịch vụ lưu trữ tĩnh khác

Khi triển khai, hãy đặt `index.html` làm trang khởi đầu và giữ nguyên cấu trúc thư mục `css`, `js` và `assets`.

## Tùy chỉnh nội dung

- Nội dung và liên kết nội trang: chỉnh trong `index.html`
- Kiểu dáng, màu sắc và bố cục: chỉnh trong `css/styles.css`
- Điều hướng, bộ lọc cơ sở, phiếu hợp tác và hộp xem ảnh: chỉnh trong `js/main.js`
- Logo, ảnh bìa, sơ đồ và áp phích: thay trong thư mục `assets/`

Khi thay đổi hình ảnh, hãy cập nhật tên tệp và thuộc tính `src` hoặc `data-src` tương ứng trong `index.html`.

## Liên hệ

- **Đơn vị:** Viện Giáo dục và Phát triển Nguồn nhân lực (IEHRD)
- **Trụ sở:** Số 14, thôn Hoàng Trạch, xã Mễ Sở, tỉnh Hưng Yên
- **Hotline:** [0985.997.280](tel:+84985997280)
- **Tổ chức KH&CN:** Số A-2976

## Giấy phép

Chưa cấu hình thông tin giấy phép cho mã nguồn hoặc tài liệu truyền thông của dự án.