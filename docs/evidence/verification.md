# Bảng kiểm bản 0.2

Link local: http://localhost:5191 (npm start)
Link công khai/video: **Chưa có — người dùng cần hoàn thiện trước khi nộp.**
Commit local: xem `git rev-parse v0.2`. Tag local chưa đại diện cho bản chạy công khai.

## Đỏ rồi xanh
| Task | Test trượt lúc đỏ | Kết quả xanh | Diff tests lúc green |
|---|---|---|---|
| 1 | 3 test AC-02/05: 200 thay vì 409 (red-1.txt, exit 1) | 11/11 PASS (green-1.txt, exit 0) | Trống |
| 2 | 2 test AC-03/05: 200 thay vì 409 (red-2.txt, exit 1) | 13/13 PASS (green-2.txt, exit 0) | Trống |

Hai test hồi quy dương thêm sau hai vòng TDD chạy xanh ngay có chủ đích; không tính là bằng chứng đỏ. Bộ cuối 15/15 PASS trong regression.txt.

## Thử bỏ quy tắc
| Quy tắc tạm bỏ | Test trượt | Đã khôi phục? |
|---|---|---|
| Từ chối khi đã hủy | AC-03/04 hủy lần hai; AC-05 dùng buổi đã hủy hủy các buổi sau (11/13 PASS, 2 FAIL) | Có: git restore server/index.js, 13/13 PASS, diff tests/server trống |

Xem mutation.txt.

## Thử trên trình duyệt (người dùng tự bấm)
AI thử khởi chạy Chromium headless nhưng thiếu binary, trình duyệt cloud trả ERR_CONNECTION_REFUSED khi mở localhost. Không ghi PASS giả cho UI. API và build được xác minh riêng. Điền trạng thái thực tế sau khi bấm.

| Tiêu chí | Các bước trên UI và kết quả cần thấy | Local UI | Public UI |
|---|---|---|---|
| AC-01 | Đặt lịch tương lai ở Phòng Sen 01/01/2099 09:00–10:00. Mở Lịch của tôi > Hủy lịch > Quay lại: còn Đã đặt. Mở lại và Xác nhận hủy: Đã hủy, mất nút. | Chưa kiểm | Chưa deploy |
| AC-02 | Mở thẻ Họp nhóm tuần ngày 14/12/2026 (đã bắt đầu), Hủy lịch > Xác nhận hủy: thông báo “Không thể hủy lịch đã bắt đầu”. Quay lại, thẻ còn Đã đặt. | Chưa kiểm | Chưa deploy |
| AC-03 | Đặt lịch tương lai khác. Mở Lịch của tôi ở 2 tab trước khi hủy. Xác nhận ở tab A, rồi tại tab B đang hiển thị trạng thái cũ: báo “Lịch này đã được hủy”. Reload tab B, mất nút và vẫn thấy thẻ. | Chưa kiểm | Chưa deploy |
| AC-04 | Reload, tìm thẻ AC-01 vẫn tồn tại; Phòng họp > lọc 01/01/2099, xem Phòng Sen giờ 09:00–10:00 trống; đặt lại cùng khung giờ. | Chưa kiểm | Chưa deploy |
| AC-05 | Tạo chuỗi 3 tuần tương lai; hủy các buổi còn lại từ buổi 2. Thấy buổi 1 Đã đặt, 2–3 Đã hủy. Kiểm thêm hủy chuỗi bắt đầu trong quá khứ bị từ chối. | Chưa kiểm | Chưa deploy |

## Dữ liệu từ v0.1
PASS (API thật, không phải UI): dùng npm start bản v0.1 tạo bản ghi ID 4 trong DB tạm; lưu v01-data.json. Sau nâng cấp, chạy npm start v0.2 cùng DB, toàn bộ ID/trường nguyên vẹn, hủy không xóa, từ chối hủy tiếp, lịch quá khứ còn Đã đặt, khung giờ mở và đặt lại thành công. Xem upgrade-api.txt. Không đưa file DB vào Git.

## Cách quay lại v0.1
Xem docs/deploy.md, mục 5. Tag v0.1 là starter chưa chỉnh sửa; schema không đổi.

## Cổng nộp
- [x] Hai vòng Red/Green có commit riêng.
- [x] Mutation test bắt lỗi và khôi phục.
- [x] Test dữ liệu cũ qua API, npm test, npm run build.
- [ ] Người dùng tự bấm tất cả tiêu chí.
- [ ] Deploy public hoặc quay video fallback.
- [ ] Cập nhật README, xác nhận tag trỏ đúng commit công khai, push GitHub và kiểm link.
