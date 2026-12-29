# Đặc tả v0.2 — Quy tắc từ chối khi hủy lịch

Nguồn: starter-booking-app chính thức trong gói Session 11, tag v0.1. Luồng hủy đã có; bổ sung hai quy tắc từ chối theo đề Session 12, không đổi schema, không xóa lịch, không thêm đăng nhập.

Giờ nghiệp vụ: Việt Nam (UTC+07:00). Lịch đã bắt đầu khi thời điểm hiện tại bằng hoặc sau ngày + giờ bắt đầu. API PATCH/POST /api/bookings/:id/cancel trả HTTP 409 với thông báo tiếng Việt cho trường hợp xung đột. Nếu thẻ đã hủy, ưu tiên thông báo đã hủy. Với scope following, kiểm tra buổi được chọn trước khi cập nhật bất kỳ buổi nào; các buổi sau đã hủy vẫn được giữ nguyên.

## Tiêu chí nghiệm thu

| ID | Ví dụ thao tác | Kết quả mong đợi |
|---|---|---|
| AC-01 | Tạo lịch ngày 01/01/2099, 09:00–10:00; Lịch của tôi > Hủy lịch > Quay lại; sau đó Hủy lịch > Xác nhận hủy | Quay lại không đổi dữ liệu; xác nhận thành công (200); thẻ chuyển Đã hủy, không còn nút Hủy lịch. |
| AC-02 | Chọn lịch Họp nhóm tuần ngày 14/12/2026 09:00–10:00 sau thời điểm bắt đầu; xác nhận hủy | Từ chối (409), hiện “Không thể hủy lịch đã bắt đầu” ngay trong hộp thoại; thẻ vẫn Đã đặt. Bao gồm lịch bắt đầu đúng phút hiện tại. |
| AC-03 | Mở cùng lịch tương lai trên 2 tab trước khi hủy; hủy ở tab A; xác nhận ở tab B đang giữ dữ liệu cũ | Tab B nhận 409 và hiện “Lịch này đã được hủy”; không thay đổi dữ liệu. Tải lại vẫn Đã hủy, nút Hủy lịch không còn. |
| AC-04 | Sau AC-01, tải lại trang rồi lọc Phòng họp ngày 01/01/2099, chọn cùng phòng và đặt lại 09:00–10:00 | Thẻ cũ tồn tại cùng ID và dữ liệu, khung giờ được mở, lịch mới đặt thành công. |
| AC-05 | Tạo chuỗi 3 tuần bắt đầu 01/02/2099; chọn buổi 2 rồi Hủy các buổi còn lại; thử gửi hủy tiếp từ buổi 2 đã hủy | Buổi 1 còn Đã đặt, buổi 2–3 Đã hủy, lần hủy lại 409; không được dùng buổi đã hủy để hủy buổi khác. Nếu chọn buổi đã bắt đầu, hủy chuỗi bị từ chối và các buổi còn lại không đổi. |

Ví dụ ngày quá khứ được thực hiện sau mốc tương ứng; khi kiểm thử tự động, sinh ngày quá khứ theo thời gian thực để tránh phụ thuộc ngày chạy.
