# Học ESG mỗi ngày

**Mở ứng dụng:** https://tungvubn1999-cpu.github.io/hoc-esg/

Ứng dụng học ESG bằng tiếng Việt, 30 phút mỗi ngày, từ tiêu chuẩn GRI tới quy định Việt Nam. Mỗi bài gồm phần đọc, flashcard và quiz. Thẻ đã nhớ được ôn lại sau khoảng nghỉ dài dần.

Hiện có 15 bài của Tuần 1 (Ngày 1 đến 5). Ngày 6 đến 20 chưa có bài, xem [lộ trình](lo-trinh.md).

## Cài lên máy

Mở trang, bấm **Cài ứng dụng** và làm theo hướng dẫn. Sau lần mở đầu tiên, ứng dụng học được cả khi mất mạng.

## Cấu trúc

- `app/index.html`: toàn bộ ứng dụng, không cần cài thư viện.
- `app/lessons.json`: dữ liệu bài học mà ứng dụng đọc, được tạo từ các file bên dưới.
- `app/manifest.webmanifest`, `app/sw.js`, `app/icon-*.png`: phần giúp cài đặt và học ngoại tuyến.
- `ngay-XX/bai-N.json`: nội dung gốc của từng bài.
- `build.mjs`: gộp các bài thành `app/lessons.json`.

## Chạy trên máy

Cần Node.js. Ứng dụng tải dữ liệu qua HTTP nên không mở trực tiếp file HTML được.

```
npx http-server app
```

Khi chạy ngoài Claude, tiến độ học lưu trong trình duyệt đang dùng và không đồng bộ giữa các thiết bị.

## Thêm hoặc sửa bài

1. Sửa hoặc thêm file trong `ngay-XX/`, giữ đúng cấu trúc của các bài có sẵn.
2. Chạy `node build.mjs`.

`correct_answer` phải trùng nguyên văn với một phần tử trong `options`. Lệnh trên sẽ báo lỗi nếu không khớp.

## Lưu ý về nội dung

Nội dung do AI biên soạn, chủ yếu từ GRI 1, GRI 2 và GRI 3 (2021), và chưa được chuyên gia duyệt. Hãy đối chiếu văn bản gốc trước khi dùng cho công việc. Doanh nghiệp trong các ví dụ là giả định. Dự án này không thuộc GRI và không được GRI bảo trợ.
