# PHMAX Landing Page Project

Cấu trúc dự án theo mô hình **Section-based Architecture** (Kiến trúc dựa trên Section) giúp tối ưu hóa việc quản lý mã nguồn cho các Landing Page phức tạp.

## 📁 Cấu trúc thư mục

- `public/`: Chứa các tài nguyên tĩnh không đổi (favicon, v.v.).
- `src/`: Thư mục mã nguồn chính.
    - `assets/`: Hình ảnh, icons, videos, fonts.
    - `styles/`: Hệ thống CSS chia nhỏ (Base, Components, Sections).
    - `js/`: Logic xử lý JavaScript.
    - `sections/`: Các khối giao diện lớn (Hero, About, Pricing).
    - `components/`: Các thành phần nhỏ tái sử dụng (Buttons, Cards).
    - `data/`: Chứa dữ liệu JSON hoặc file cấu hình nội dung.
- `index.html`: File entry point của ứng dụng.

## 🚀 Cách phát triển

1. Thêm biến CSS vào `src/styles/base/variables.css`.
2. Định nghĩa các section trong thư mục `src/sections/`.
3. Import các file CSS tương ứng vào file style chính.
