# Plan TDD — cancellation-rules

## Phạm vi / bảo toàn dữ liệu
- Baseline: tag v0.1 (starter chính thức), 8 test gốc đã qua. Không sửa test gốc, tạo test mới ở tests/cancellation-rules.test.js.
- Thực hiện 2 task độc lập; mỗi task: chỉ test → chạy và lưu red → commit test; chỉ triển khai → chạy và lưu green → kiểm git diff -- tests trống → commit feat.
- Không đổi DB schema hay xóa DB. Thử nâng cấp với một DB tạm chứa dữ liệu tạo thật bằng v0.1, chạy v0.2 trên chính DB đó.
- Từ chối phải do hành vi thiếu, không phải lỗi cú pháp. Các AC đã có ở v0.1 vẫn kiểm hồi quy.
- Đặc tả: docs/specs/cancellation-rules.md. Giờ nghiệp vụ Việt Nam (UTC+07:00), không phụ thuộc timezone máy chạy.
- AI thực hiện theo yêu cầu người dùng; người dùng cần tự đọc, kiểm lại plan và tự bấm nghiệm thu trước khi nộp. Không ghi nhận phê duyệt cá nhân nếu chưa xảy ra.

## Task 1 — Từ chối hủy lịch đã bắt đầu (AC-01, AC-02, AC-04, AC-05)
- RED: viết test API cho lịch ngày trước, lịch bắt đầu đúng phút hiện tại, chuỗi chọn buổi đã bắt đầu; kiểm 409 và toàn bộ dữ liệu không đổi. Test cũ phải vẫn qua.
- GREEN: bổ sung kiểm tra ngày + giờ ở server trước cập nhật; hiển thị lỗi API ngay tại hộp xác nhận (không đổi quy tắc hiển thị nút trong AGENTS.md).
- Web: bấm hủy lịch đã qua; xác nhận bị từ chối; Quay lại; hủy lịch tương lai thành công và đặt lại khung giờ.

## Task 2 — Từ chối hủy lịch đã hủy (AC-03, AC-05)
- RED: viết test API hủy lần hai (PATCH/POST), kiểm trạng thái và dòng giữ nguyên; chọn buổi đã hủy trong chuỗi để yêu cầu hủy các buổi còn lại, phải từ chối và giữ các buổi khác.
- GREEN: kiểm trạng thái bản ghi được chọn trước cả nhánh single/following; trả 409, giữ giao diện lỗi từ Task 1, không sửa test.
- Web: mở 2 tab cùng lịch, hủy ở tab A, hủy bằng dữ liệu cũ ở tab B và thấy thông báo; tải lại, kiểm thẻ. Tạo chuỗi tương lai, hủy từ buổi 2 và kiểm buổi 1 không đổi.

## Cổng kết thúc
Tạm bỏ guard đã hủy (không commit), chạy test phải đỏ, git restore server/index.js, chạy lại xanh. Kiểm trình duyệt bằng npm start, test/build lần cuối, CHANGELOG, docs/deploy.md, bảng kiểm và nhật ký. Chỉ push/tag bản phát hành công khai sau khi xác nhận đúng commit đang chạy; nếu chưa deploy, ghi rõ và giao video local.
