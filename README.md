# Ảnh sang PDF

Công cụ tiếng Việt để gom nhiều hình ảnh thành một file PDF, căn trang và chuẩn bị in. Chạy trực tiếp trong trình duyệt, không cần cài đặt hoặc kết nối Internet.

## Sử dụng

1. Mở `outputs/Anh-sang-PDF.html` bằng Chrome hoặc Microsoft Edge.
2. Chọn nhiều ảnh, sắp xếp thứ tự hoặc xoay ảnh.
3. Chọn khổ giấy, số ảnh mỗi trang và chất lượng xuất.
4. Tải PDF hoặc mở PDF để in.

Khi in, chọn khổ giấy trùng với PDF và tỷ lệ 100%.

## Chức năng

- Kéo thả ảnh, sắp xếp và xoay ảnh.
- Khổ A4, A5 và Letter; hướng dọc hoặc ngang.
- 1, 2, 4, 6 hoặc 9 ảnh mỗi trang.
- Điều chỉnh lề, khoảng cách và chất lượng 96/150/300 dpi.
- Xem trước, xuất ảnh đen trắng, tải PDF hoặc mở để in.
- Giao diện thích ứng màn hình nhỏ, dùng font hệ thống hỗ trợ tiếng Việt.

Ảnh được xử lý trên thiết bị, không gửi đến máy chủ. JPG, PNG và WebP được hỗ trợ tùy trình duyệt; các định dạng khác cần trình duyệt đọc được. PDF chứa ảnh, không thực hiện OCR.

## Cấu trúc

- `outputs/Anh-sang-PDF.html`: ứng dụng độc lập, bao gồm HTML, CSS và JavaScript, không có thư viện ngoài.
- `outputs/Huong-dan.txt`: hướng dẫn sử dụng.
- `docs/index.html`: bản web dành cho GitHub Pages.

## GitHub Pages

Chạy `node scripts/build-pages.cjs` sau khi cập nhật ứng dụng để đồng bộ bản web.
Trong Settings → Pages, chọn Deploy from a branch, nhánh `main`, thư mục `/docs`.
