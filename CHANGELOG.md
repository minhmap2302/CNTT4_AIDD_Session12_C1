# Changelog

## 0.2 — 29/12/2026 (local; chưa phát hành công khai)
### Added
- Từ chối hủy lịch đã bắt đầu (HTTP 409), tính theo UTC+07:00.
- Từ chối hủy lịch đã hủy (HTTP 409) trước khi thay đổi dữ liệu.
- Hiển thị lý do từ chối trong hộp thoại xác nhận hủy.
- Test TDD, kiểm hồi quy và tài liệu bằng chứng.

### Compatibility
- Không thay đổi schema SQLite hoặc xóa bản ghi.
- Giữ chức năng hủy từng buổi/chuỗi hợp lệ, mở lại khung giờ, tạo lịch và xem phòng.
- Kiểm thử API nâng cấp dùng cùng DB từ v0.1 thành công.
- Cần xác nhận UI và địa chỉ public trước khi coi là release trên mạng.

## 0.1
- Starter đặt phòng, danh sách phòng, lịch cá nhân, đặt lịch theo tuần, hủy bằng đổi trạng thái.
