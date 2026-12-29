# Changelog

## v0.2 — 29/12/2026 (bản cục bộ; chưa phát hành công khai)

### Thay đổi mới
- Từ chối hủy lịch khi đã đến hoặc qua giờ bắt đầu theo giờ Việt Nam (`UTC+07:00`), trả `HTTP 409` với thông báo `"Không thể hủy lịch đã bắt đầu"`.
- Từ chối hủy lần thứ hai đối với lịch đã ở trạng thái `Đã hủy` (bao gồm yêu cầu hủy chuỗi `following` từ một buổi đã hủy) trước khi cập nhật dữ liệu, trả `HTTP 409` với thông báo `"Lịch này đã được hủy"`.
- Hiển thị trực tiếp lý do từ chối từ API ngay trong hộp thoại xác nhận hủy.
- Bổ sung kiểm thử TDD, kiểm thử bỏ quy tắc (mutation test), kiểm thử hồi quy và tài liệu bằng chứng trong `docs/`.

### Tương thích và lưu ý phát hành
- Không thay đổi lược đồ (schema) SQLite và không xóa bản ghi lịch đặt.
- Giữ nguyên các luồng hợp lệ: tạo lịch đơn/lặp hằng tuần, xem phòng họp, hủy từng buổi hoặc hủy các buổi còn lại với lịch tương lai và mở lại khung giờ.
- Kiểm thử nâng cấp qua API trên cùng cơ sở dữ liệu từ `v0.1` đạt yêu cầu (giữ nguyên toàn bộ trường dữ liệu).
- Đã hoàn tất kiểm thử giao diện (UI) cục bộ cho toàn bộ `AC-01` đến `AC-05` (`PASS`); cần triển khai công khai (hoặc bổ sung video cục bộ) và cập nhật địa chỉ công khai trước khi xác nhận phát hành công khai.

## v0.1
- Nguyên trạng starter đặt phòng họp (Session 11): đặt lịch đơn và lặp hằng tuần, xem danh sách phòng theo ngày, xem `Lịch của tôi` và hủy lịch bằng đổi trạng thái.
