# Kế hoạch TDD — Quy tắc hủy lịch (`cancellation-rules`)

## Phạm vi và bảo toàn dữ liệu
- **Baseline:** Tag `v0.1` (starter chính thức Session 11) với 8 ca kiểm thử gốc đã đạt. Không sửa các tệp test gốc; bổ sung bộ kiểm thử mới tại `tests/cancellation-rules.test.js`.
- **Quy trình TDD:** Thực hiện 2 task độc lập; mỗi task gồm 2 bước: viết test → chạy và lưu log RED → commit test; triển khai mã nguồn → chạy và lưu log GREEN → xác nhận `git diff -- tests` trống → commit tính năng.
- **Bảo toàn dữ liệu:** Không thay đổi lược đồ (schema) SQLite và không xóa DB. Kiểm thử nâng cấp trên một DB tạm chứa dữ liệu được tạo từ bản `v0.1`, sau đó chạy bản `v0.2` trên chính DB đó.
- **Chất lượng kiểm thử:** Ca kiểm thử RED phải trượt do thiếu hành vi nghiệp vụ, không do lỗi cú pháp. Giữ nguyên và kiểm tra hồi quy cho các tiêu chí đã có ở `v0.1`.
- **Đặc tả tham chiếu:** [docs/specs/cancellation-rules.md](../specs/cancellation-rules.md). Giờ nghiệp vụ áp dụng theo múi giờ Việt Nam (`UTC+07:00`), không phụ thuộc múi giờ hệ điều hành.
- **Rà soát và nghiệm thu:** Kế hoạch do AI Agent đề xuất theo đặc tả; cần rà soát lại kế hoạch và thực hiện nghiệm thu trực tiếp trên giao diện trình duyệt trước khi phát hành và nộp bài.

## Task 1 — Từ chối hủy lịch đã bắt đầu (`AC-01`, `AC-02`, `AC-04`, `AC-05`)
- **RED:** Viết test API cho lịch ngày hôm trước, lịch bắt đầu đúng phút hiện tại theo giờ Việt Nam và hủy chuỗi xuất phát từ buổi đã bắt đầu; kiểm tra trả về `HTTP 409` và toàn bộ dữ liệu giữ nguyên. Bộ test cũ phải tiếp tục đạt.
- **GREEN:** Bổ sung kiểm tra ngày + giờ bắt đầu ở server trước khi cập nhật trạng thái; hiển thị thông báo lỗi từ API ngay trong hộp thoại xác nhận hủy (giữ nguyên quy tắc hiển thị nút trong `AGENTS.md`).
- **Kiểm thử giao diện:** Thao tác hủy lịch đã bắt đầu → bị từ chối và hiển thị thông báo; bấm `Quay lại`; hủy lịch tương lai thành công và đặt lại đúng khung giờ.

## Task 2 — Từ chối hủy lịch đã hủy (`AC-03`, `AC-05`)
- **RED:** Viết test API hủy lần thứ hai (`PATCH`/`POST`), kiểm tra trạng thái và bản ghi giữ nguyên; chọn một buổi đã hủy trong chuỗi để gửi yêu cầu hủy các buổi còn lại (`following`), phải bị từ chối và không làm thay đổi các buổi khác.
- **GREEN:** Kiểm tra trạng thái `cancelled` của bản ghi được chọn trước cả hai nhánh `single` và `following`, trả `HTTP 409`, giữ nguyên phần hiển thị lỗi từ Task 1 và không sửa test.
- **Kiểm thử giao diện:** Mở 2 tab cùng hiển thị `Lịch của tôi`, hủy ở tab A rồi thao tác hủy trên tab B đang giữ dữ liệu cũ để kiểm tra thông báo từ chối; tải lại trang và kiểm tra thẻ. Tạo chuỗi tương lai, hủy các buổi còn lại từ buổi 2 và xác nhận buổi 1 giữ nguyên.

## Cổng kết thúc
Tạm bỏ guard kiểm tra lịch đã hủy trong `server/index.js` (không commit), chạy `npm test` xác nhận test trượt, sau đó chạy `git restore server/index.js` và chạy lại test đạt xanh. Hoàn tất kiểm thử giao diện với `npm start`, chạy `npm test` và `npm run build` lần cuối, cập nhật `CHANGELOG.md`, `docs/deploy.md`, bảng kiểm và nhật ký giao việc. Chỉ push/tag bản phát hành công khai sau khi xác nhận đúng commit đang chạy; nếu chưa triển khai công khai, ghi rõ hiện trạng và chuẩn bị video kiểm thử cục bộ.
