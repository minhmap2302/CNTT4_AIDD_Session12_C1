# Nhật ký giao việc — Session 12

Thực hiện bởi trợ lý AI ChatGPT tại yêu cầu “hãy làm sau đó gửi lại file cho tôi”, sử dụng prompt trong đề làm khung; không phải phiên Antigravity riêng. Người dùng chưa tự kiểm duyệt plan hoặc thao tác UI; bảng ghi kiểm tra do AI thực hiện, không tuyên bố nghiệm thu thay người dùng.

| Task | Lời giao (tóm tắt) | Agent làm gì | Cách kiểm thực tế | Chỗ lệch / xử lý | Commit |
|---|---|---|---|---|---|
| Baseline | Nhập starter chính thức, không sửa code | Lấy Session 11, xác minh SHA-256 theo Drive, import starter, tag v0.1 | npm test 8/8; build PASS | Gói Session 12 chỉ chứa đề, lấy đúng starter từ link đề | 325395d |
| Plan | Đọc AGENTS/spec, viết ít nhất 4 AC, plan 2 task | Viết 5 AC, phân chia 2 vòng theo hai guard | Đọc spec và đối chiếu handler/API/UI; commit trước khi thêm test/code | Chưa có duyệt plan của sinh viên, cần tự đọc | 14c0783 |
| Dữ liệu cũ | Tạo một lịch bằng v0.1 | Chạy npm start với DB kiểm thử | POST API, lưu bản ghi ID 4 | Chromium không có binary, dùng API thay thế và ghi rõ | 7e4ecab |
| RED 1 | Chỉ viết test lịch đã bắt đầu | 3 test AC-02/05 | npm test 8 PASS, 3 FAIL vì 200 != 409 | Không lỗi cú pháp/đường dẫn | 698c3d1 |
| GREEN 1 | Viết code cho guard giờ bắt đầu, không sửa test | API check giờ Việt Nam, hiện lỗi trong modal | npm test 11/11, diff tests trống | Không đổi schema; giữ nút theo AGENTS.md | 8bed737 |
| RED 2 | Chỉ viết test hủy lại, kể cả following | 2 test AC-03/05 | npm test 11 PASS, 2 FAIL do 200 != 409 | Không lỗi syntax | e202e98 |
| GREEN 2 | Thêm guard trạng thái trước update | API 409, không sửa test | npm test 13/13, diff tests trống | Không đổi dữ liệu khác | 9e325b5 |
| Mutation | Tạm bỏ guard đã hủy, test, restore | Bỏ guard, không commit thay đổi code, chạy test, git restore | 2 FAIL rồi 13/13 PASS | Ghi cả diff và log thật | 9ea9356 |
| Hồi quy | Kiểm tra thao tác hợp lệ | Thêm 2 test dương future + chuỗi, test mở slot | 15/15 PASS | Test dương xanh ngay là hồi quy, không dùng làm chứng cứ RED | f1c9732 |
| Nâng cấp | Chạy 0.2 trên DB của v0.1 | Kiểm bằng API thật; giữ tất cả trường, hủy/đặt lại | upgrade-api.txt | Không thay cho click UI; browser cloud không kết nối localhost | Xem commit tài liệu cuối |
| Release local | Test/build, changelog, deploy guide, kiểm Git | Chuẩn bị repo và tag local 0.2 | final-check.txt, git status sạch | Chưa có public deploy/video; người dùng hoàn tất trước LMS | Tag v0.2 |
