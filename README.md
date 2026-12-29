**Bản chạy:** [Local — http://localhost:5191](http://localhost:5191) sau khi chạy `npm start`. Chưa có địa chỉ website công khai hoặc video: trình duyệt kiểm thử không truy cập được server cục bộ và chưa triển khai lên hosting. Cần hoàn thành kiểm thử UI, deploy (hoặc quay video) và cập nhật dòng này trước khi nộp LMS.

# Đặt phòng họp — Session 12

Bản v0.2 (bản local đã build) phát triển từ starter-booking-app chính thức Session 11. Hai quy tắc mới:
- Không hủy lịch khi đã đến hoặc qua giờ bắt đầu theo giờ Việt Nam (UTC+07:00).
- Không hủy lần hai, kể cả yêu cầu hủy chuỗi từ một buổi đã hủy.
- Từ chối trả HTTP 409 và hiện thông báo tiếng Việt trong hộp xác nhận; không xóa dòng hay thay đổi lịch khác.
- Hủy lịch tương lai vẫn hoạt động, mở lại khung giờ; giữ nguyên cơ sở dữ liệu của v0.1.

## Chạy tại máy

Cần Node.js >= 22.13 và npm. Mở terminal trong thư mục này:

```bash
npm ci
npm test
npm run build
npm start
```

Mở http://localhost:5191. Không cần MySQL, SQLite được Node cung cấp. DB mặc định nằm ở `server/data.db` (không đưa lên Git).

## Tài liệu và bằng chứng
- [Tiêu chí nghiệm thu](docs/specs/cancellation-rules.md)
- [Plan TDD](docs/plans/cancellation-rules.md)
- [Nhật ký giao việc](docs/delegation-log.md)
- [Bảng kiểm phát hành](docs/evidence/verification.md)
- [Hướng dẫn triển khai và nộp](docs/deploy.md)
- [Release note](CHANGELOG.md)

## Phiên bản
- `v0.1`: nguyên trạng starter chính thức.
- `v0.2`: bản ứng dụng đã chạy kiểm thử/build cục bộ, tag local; chưa xác nhận phát hành công khai.
- Không coi link localhost là link nộp trên mạng. Cần thực hiện cổng nghiệm thu cuối trong docs/deploy.md.
