<h1 align="center">Sơ Đồ Tư Duy (Sodotuduy)</h1>

<p align="center">
  Ứng dụng vẽ và quản lý sơ đồ tư duy trực tuyến thuần Việt, hỗ trợ nhiều cấu trúc sơ đồ, chủ đề đa dạng và lưu trữ cục bộ ngay trên trình duyệt.
</p>

## Tính năng nổi bật

- **Giao diện thuần Việt 100%**: Toàn bộ thanh công cụ, cài đặt, phím tắt, cấu trúc, chủ đề và dữ liệu mẫu đều sử dụng tiếng Việt tự nhiên.
- **Đa dạng cấu trúc sơ đồ**:
  - Sơ đồ cấu trúc logic (phải / trái)
  - Sơ đồ tư duy (Mind Map)
  - Sơ đồ tổ chức
  - Sơ đồ mục lục
  - Dòng thời gian (ngang / dọc)
  - Sơ đồ xương cá
- **Phong phú nội dung nút**: Hỗ trợ định dạng chữ nâng cao, hình ảnh, siêu liên kết, biểu tượng, nhãn dán, ghi chú Markdown, thẻ nhãn, công thức toán học (LaTeX), ô việc cần làm, đánh số tự động, tóm tắt, đường liên kết và khung nhóm.
- **Chủ đề & Tùy biến sâu**: Hàng chục chủ đề sáng/tối/tối giản có sẵn, hỗ trợ tùy chỉnh màu nền, ảnh nền, kiểu đường nối, đường cầu vồng, phong cách vẽ tay và hình mờ (watermark).
- **Chế độ làm việc linh hoạt**: Chế độ nền tối (Dark mode), chế độ tập trung (Zen mode), chỉnh sửa dạng dàn ý, bản đồ tổng quan, tìm kiếm & thay thế, và chế độ trình chiếu.
- **Nhập / Xuất đa định dạng**:
  - **Nhập**: `.smm`, `.json`, `.xmind`, `.md` (Markdown)
  - **Xuất**: `.smm`, `.png`, `.svg`, `.pdf`, `.md`, `.xmind`, `.txt`, `.json`
- **Làm việc trực tiếp với tệp trên máy**: Tạo mới, mở và tự động lưu trực tiếp tệp `.smm` trên máy tính (trình duyệt nhân Chromium).

## Cấu trúc dự án

```text
Sodotuduy/
├── web/               # Ứng dụng web (Vue 2 + Element UI)
├── simple-mind-map/   # Thư viện lõi vẽ sơ đồ tư duy bằng SVG
├── dist/              # Mã nguồn đã biên dịch sẵn
└── index.html         # Trang khởi chạy bản tĩnh
```

## Cài đặt và chạy dự án

### Yêu cầu môi trường
- **Node.js** (khuyến nghị Node 16 / 18; nếu dùng Node 18+ / 20+ cần bật `--openssl-legacy-provider` khi chạy Webpack 4)
- **npm**

### Cài đặt thư viện
```powershell
cd web
npm install --legacy-peer-deps
```

### Chạy môi trường phát triển (Dev Server)

**Trên Windows PowerShell:**
```powershell
cd web
$env:NODE_OPTIONS="--openssl-legacy-provider"
npm run serve
```

**Trên macOS / Linux / Git Bash:**
```bash
cd web
NODE_OPTIONS=--openssl-legacy-provider npm run serve
```

Sau khi chạy xong, mở trình duyệt tại địa chỉ hiển thị trên terminal (mặc định `http://localhost:8080`).

### Biên dịch bản phát hành (Build)
```powershell
cd web
$env:NODE_OPTIONS="--openssl-legacy-provider"
npm run build
```

## Phím tắt thông dụng

| Thao tác | Phím tắt |
| --- | --- |
| Thêm nút con | `Tab` hoặc `Insert` |
| Thêm nút cùng cấp | `Enter` |
| Thêm nút cha | `Shift + Tab` |
| Chỉnh sửa nội dung nút | `F2` hoặc nhấp đúp chuột |
| Xuống dòng trong nút | `Shift + Enter` |
| Xóa nút | `Delete` hoặc `Backspace` |
| Hoàn tác / Làm lại | `Ctrl + Z` / `Ctrl + Y` |
| Tìm kiếm & thay thế | `Ctrl + F` |
| Về nút gốc | `Ctrl + Enter` |
| Vừa khung màn hình | `Ctrl + I` |
| Sắp xếp lại bố cục | `Ctrl + L` |

## Giấy phép

Dự án phát triển dựa trên mã nguồn mở `simple-mind-map` theo giấy phép [MIT](./LICENSE).
