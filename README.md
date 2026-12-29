# Đặt phòng họp — Session 12

**Video demo bản v0.2:** https://drive.google.com/file/d/1nBJxzmiXRzTpfvw9ba_4xwyLEGXSBKnL/view?usp=sharing
**Lý do không triển khai online:** Lựa chọn phương án video demo chạy bằng `npm start` theo yêu cầu đề bài (thay cho triển khai công khai).
**Bản chạy cục bộ:** `http://localhost:5191` (sau khi chạy `npm start`).

Phiên bản `v0.2` được phát triển từ `starter-booking-app` chính thức của Session 11 (`v0.1`).

## Quy tắc mới ở v0.2
- Không cho phép hủy lịch khi đã đến hoặc qua giờ bắt đầu theo giờ Việt Nam (`UTC+07:00`).
- Không cho phép hủy lần thứ hai đối với lịch đã ở trạng thái `Đã hủy`, kể cả yêu cầu hủy chuỗi (`scope: "following"`) từ một buổi đã hủy.
- Yêu cầu vi phạm trả về `HTTP 409` kèm thông báo tiếng Việt hiển thị ngay trong hộp thoại xác nhận; không xóa bản ghi và không làm thay đổi các lịch khác.
- Hủy lịch tương lai hợp lệ vẫn chuyển trạng thái sang `Đã hủy`, mở lại khung giờ để đặt mới và giữ nguyên cấu trúc cơ sở dữ liệu của `v0.1`.

## Chạy tại máy

Yêu cầu `Node.js >= 22.13.0` và `npm`. Mở terminal trong thư mục dự án và chạy:

```bash
npm ci
npm test
npm run build
npm start
```

Mở trình duyệt tại `http://localhost:5191`. Ứng dụng dùng SQLite tích hợp sẵn trong Node.js (không cần cài MySQL). Cơ sở dữ liệu mặc định nằm ở `server/data.db` (không đưa lên Git).

## Tài liệu và bằng chứng
- [Quy tắc sản phẩm và giao diện](AGENTS.md)
- [Đặc tả quy tắc hủy lịch (v0.2)](docs/specs/cancellation-rules.md)
- [Đặc tả đặt lịch lặp hằng tuần (v0.1)](docs/specs/weekly-booking.md)
- [Kế hoạch TDD](docs/plans/cancellation-rules.md)
- [Nhật ký giao việc](docs/delegation-log.md)
- [Bảng kiểm phát hành](docs/evidence/verification.md)
- [Hướng dẫn triển khai và nộp bài](docs/deploy.md)
- [Nhật ký thay đổi (Changelog)](CHANGELOG.md)

## Phiên bản
- `v0.1`: Nguyên trạng starter chính thức từ Session 11.
- `v0.2`: Bản phát hành hoàn chỉnh đã qua kiểm thử tự động (`15/15 PASS`), kiểm thử giao diện cục bộ (`AC-01` đến `AC-05` đều `PASS`), build sản phẩm và kèm video demo chạy bằng `npm start`.
- Xem quy trình triển khai công khai (nếu cần) và hướng dẫn quay lại `v0.1` trong [docs/deploy.md](docs/deploy.md).
