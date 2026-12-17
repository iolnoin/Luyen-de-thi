# ÔnThi Hub — Web Luyện Đề Thi Đa Môn

Ứng dụng web luyện thi trực quan, chia tách riêng biệt theo từng môn học gồm **Bài test theo từng chương/bài** và **Các bài test kĩ năng tổng hợp**.

**Link truy cập sau khi bật GitHub Pages:**
`https://iolnoin.github.io/Luyen-de-thi/`

---

## Tính năng chính

- **Đa môn học tách biệt**: Có sẵn trọn bộ đề cương **Triết học Mác - Lênin (`MLN111`)** với **9 chương/bài** (269 câu hỏi nguyên bản) và **3 Bài Test Kĩ Năng** (`KN1: Bài 1–3`, `KN2: Bài 4–6`, `KN3: Bài 7–9`).
- **Đủ 6 dạng câu hỏi tương tác**: Chọn 1 đáp án, Chọn nhiều đáp án (2–3 ý), Đúng/Sai nhiều phát biểu, Kéo thả phân loại cột, Kéo thả ghép cặp và Kéo thả điền chỗ trống (hỗ trợ cả kéo thả chuột lẫn bấm chọn thẻ).
- **Phòng thi thử tính giờ**: Đồng hồ đếm ngược tự nộp khi hết giờ, tự động lưu nháp trên trình duyệt, bản đồ câu hỏi, gắn cờ xem lại, phím tắt `←` / `→`.
- **Chấm điểm thang 10 & Xem lại chi tiết**: Chấm điểm thành phần cho câu Đúng/Sai & Kéo thả, thống kê tỷ lệ đúng theo từng chương, nút **Thi lại các câu sai**.
- **Quản lý môn & nhập/xuất JSON**: Tự tạo môn học mới, thêm chương, cấu hình bài test kĩ năng, thêm câu hỏi bằng form hoặc dán văn bản mẫu / file `.json`, xuất file sao lưu `.json`.
- **Giao diện Sáng / Tối (Dark Mode)**.

---

## Bật tự động Deploy trên GitHub Pages (1 bước)

1. Vào repository trên GitHub → chọn tab **Settings** → **Pages**.
2. Tại mục **Build and deployment → Source**, chọn **GitHub Actions**.
3. Workflow `.github/workflows/deploy.yml` sẽ tự động chạy mỗi khi `push` lên nhánh `main` và xuất bản trang web tại `https://iolnoin.github.io/Luyen-de-thi/`.

---

## Chạy thử trên máy local

```bash
npm install
npm run dev
```

Chạy kiểm thử và build bản tĩnh:

```bash
npm test
npm run build
```
