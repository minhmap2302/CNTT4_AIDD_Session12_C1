# Đặc tả v0.2 — Quy tắc từ chối khi hủy lịch

## Phạm vi và quy tắc nghiệp vụ
- **Nguồn nền tảng:** `starter-booking-app` chính thức từ Session 11 (tag `v0.1`). Luồng hủy cơ bản đã có sẵn; phiên bản `v0.2` bổ sung hai quy tắc từ chối theo yêu cầu Session 12, không thay đổi lược đồ (schema) cơ sở dữ liệu, không xóa bản ghi lịch và không thêm màn hình đăng nhập.
- **Giờ nghiệp vụ:** Việt Nam (`UTC+07:00`). Một lịch được tính là đã bắt đầu khi thời điểm hiện tại bằng hoặc sau `ngày + giờ bắt đầu` của lịch đó.
- **Phản hồi API:** `PATCH` / `POST /api/bookings/:id/cancel` trả về `HTTP 409` kèm thông báo lỗi tiếng Việt trong các trường hợp xung đột nghiệp vụ:
  - Nếu bản ghi đã ở trạng thái `Đã hủy` (`status = 'cancelled'`), ưu tiên trả về `"Lịch này đã được hủy"`.
  - Nếu bản ghi đã đến hoặc qua giờ bắt đầu, trả về `"Không thể hủy lịch đã bắt đầu"`.
- **Hủy theo chuỗi (`scope: "following"`):** Kiểm tra các điều kiện trên đối với buổi được chọn trước khi cập nhật bất kỳ buổi nào; khi thao tác hợp lệ, các buổi phía sau đã ở trạng thái `Đã hủy` trước đó vẫn được giữ nguyên.

## Tiêu chí nghiệm thu

| ID | Ví dụ thao tác | Kết quả mong đợi |
|---|---|---|
| AC-01 | Tạo lịch ngày `01/01/2099`, `09:00–10:00`; vào `Lịch của tôi` > `Hủy lịch` > `Quay lại`; sau đó `Hủy lịch` > `Xác nhận hủy`. | `Quay lại` không đổi dữ liệu; xác nhận hủy thành công (`HTTP 200`); thẻ chuyển sang `Đã hủy` và không còn nút `Hủy lịch`. |
| AC-02 | Chọn lịch `Họp nhóm tuần` ngày `14/12/2026`, `09:00–10:00` sau thời điểm bắt đầu; bấm `Xác nhận hủy`. | Bị từ chối (`HTTP 409`), hiển thị `"Không thể hủy lịch đã bắt đầu"` ngay trong hộp thoại; thẻ giữ trạng thái `Đã đặt`. Áp dụng cho cả lịch bắt đầu đúng phút hiện tại. |
| AC-03 | Mở cùng một lịch tương lai trên 2 tab trước khi hủy; hủy ở tab A; bấm xác nhận hủy ở tab B đang giữ dữ liệu cũ. | Tab B nhận `HTTP 409` và hiển thị `"Lịch này đã được hủy"`; không thay đổi dữ liệu. Tải lại trang vẫn hiển thị `Đã hủy` và không còn nút `Hủy lịch`. |
| AC-04 | Sau `AC-01`, tải lại trang, lọc `Phòng họp` ngày `01/01/2099`, chọn cùng phòng và đặt lại khung giờ `09:00–10:00`. | Thẻ cũ vẫn tồn tại với đúng ID và dữ liệu; khung giờ được mở lại và lịch mới đặt thành công. |
| AC-05 | Tạo chuỗi 3 tuần bắt đầu `01/02/2099`; chọn buổi 2 rồi `Hủy các buổi còn lại`; thử gửi yêu cầu hủy tiếp từ buổi 2 đã hủy. | Buổi 1 giữ `Đã đặt`, buổi 2–3 chuyển `Đã hủy`, lần hủy tiếp theo trả `HTTP 409`; không thể dùng buổi đã hủy để hủy buổi khác. Nếu chọn buổi đã bắt đầu, hủy chuỗi bị từ chối và các buổi còn lại giữ nguyên. |

## Lưu ý kiểm thử
Các ví dụ mốc ngày quá khứ được kiểm tra sau thời điểm tương ứng; trong kiểm thử tự động (`tests/cancellation-rules.test.js`), mốc ngày quá khứ và tương lai gần được sinh động theo thời gian thực (`UTC+07:00`) để tránh phụ thuộc ngày chạy.
