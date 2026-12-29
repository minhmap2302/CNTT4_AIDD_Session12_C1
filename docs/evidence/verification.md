# Bảng kiểm phát hành v0.2

- **Địa chỉ cục bộ:** `http://localhost:5191` (`npm start`)
- **Video demo (thay cho triển khai công khai):** https://drive.google.com/file/d/1nBJxzmiXRzTpfvw9ba_4xwyLEGXSBKnL/view?usp=sharing
- **Lý do không triển khai online:** Lựa chọn phương án video demo chạy bằng `npm start` theo yêu cầu đề bài.
- **Tag phát hành:** `v0.2` (xem `git rev-parse v0.2`).

## Đỏ rồi xanh (TDD)

| Task | Test trượt lúc đỏ (RED) | Kết quả xanh (GREEN) | Diff thư mục `tests/` lúc GREEN |
|---|---|---|---|
| 1 | 3 test `AC-02`/`AC-05`: trả `200` thay vì `409` ([red-1.txt](red-1.txt), exit `1`) | 11/11 PASS ([green-1.txt](green-1.txt), exit `0`) | Trống |
| 2 | 2 test `AC-03`/`AC-05`: trả `200` thay vì `409` ([red-2.txt](red-2.txt), exit `1`) | 13/13 PASS ([green-2.txt](green-2.txt), exit `0`) | Trống |

Hai ca kiểm thử hồi quy dương bổ sung sau hai vòng TDD chạy xanh ngay có chủ đích và không tính làm bằng chứng RED. Bộ kiểm thử cuối cùng đạt 15/15 PASS trong [regression.txt](regression.txt) và [final-check.txt](final-check.txt).

## Thử bỏ quy tắc (Mutation test)

| Quy tắc tạm bỏ | Test trượt | Đã khôi phục? |
|---|---|---|
| Từ chối khi đã hủy | `AC-03/04` hủy lần hai; `AC-05` dùng buổi đã hủy để hủy các buổi sau (11/13 PASS, 2 FAIL) | Có: `git restore server/index.js`, 13/13 PASS, diff `tests/` và `server/` trống |

Chi tiết log và diff trong [mutation.txt](mutation.txt).

## Kiểm thử trên trình duyệt (thủ công)

Đã hoàn tất kiểm thử thủ công trực tiếp trên trình duyệt bản cục bộ (`http://localhost:5191`) vào ngày 29/12/2026: toàn bộ 5 tiêu chí `AC-01` đến `AC-05` đều đạt (`PASS`) và đã quay video demo minh chứng (lựa chọn phương án video demo chạy bằng `npm start` theo yêu cầu đề bài, không triển khai online).

| Tiêu chí | Các bước trên giao diện và kết quả mong đợi | UI cục bộ | UI công khai |
|---|---|---|---|
| AC-01 | Đặt lịch tương lai tại `Phòng Sen` ngày `01/01/2099`, `09:00–10:00`. Vào `Lịch của tôi` > `Hủy lịch` > `Quay lại`: vẫn là `Đã đặt`. Mở lại và bấm `Xác nhận hủy`: chuyển sang `Đã hủy`, không còn nút `Hủy lịch`. | PASS | Không áp dụng (nộp video demo) |
| AC-02 | Chọn thẻ `Họp nhóm tuần` ngày `14/12/2026` (đã bắt đầu), bấm `Hủy lịch` > `Xác nhận hủy`: hiển thị thông báo `"Không thể hủy lịch đã bắt đầu"`. Bấm `Quay lại`, thẻ vẫn ở trạng thái `Đã đặt`. | PASS | Không áp dụng (nộp video demo) |
| AC-03 | Đặt một lịch tương lai khác. Mở `Lịch của tôi` trên 2 tab trước khi hủy. Xác nhận hủy ở tab A, sau đó thao tác hủy trên tab B đang giữ dữ liệu cũ: hiển thị `"Lịch này đã được hủy"`. Tải lại tab B: thẻ vẫn còn với trạng thái `Đã hủy` và không còn nút `Hủy lịch`. | PASS | Không áp dụng (nộp video demo) |
| AC-04 | Tải lại trang, xác nhận thẻ từ `AC-01` vẫn tồn tại; sang `Phòng họp` > lọc ngày `01/01/2099`, kiểm tra `Phòng Sen` trống khung `09:00–10:00` và đặt lại thành công. | PASS | Không áp dụng (nộp video demo) |
| AC-05 | Tạo chuỗi lặp 3 tuần trong tương lai; chọn buổi 2 và bấm `Hủy các buổi còn lại`: buổi 1 giữ `Đã đặt`, buổi 2–3 chuyển `Đã hủy`. Kiểm tra thêm trường hợp hủy chuỗi từ buổi đã bắt đầu bị từ chối và không làm đổi các buổi còn lại. | PASS | Không áp dụng (nộp video demo) |

## Dữ liệu từ v0.1
PASS (kiểm chứng ở tầng API, không thay thế kiểm thử UI): chạy `npm start` bản `v0.1` tạo bản ghi ID `4` trong DB tạm và lưu ảnh chụp tại [v01-data.json](v01-data.json). Khi chạy `npm start` bản `v0.2` trên chính DB đó, toàn bộ ID và trường dữ liệu được giữ nguyên; hủy không xóa dòng; từ chối hủy lần hai (`HTTP 409`); từ chối hủy lịch quá khứ (`HTTP 409`); khung giờ sau khi hủy được mở và đặt lại thành công. Chi tiết trong [upgrade-api.txt](upgrade-api.txt). Không đưa tệp DB vào Git.

## Cách quay lại v0.1
Xem mục 5 trong [docs/deploy.md](../deploy.md). Tag `v0.1` giữ nguyên starter ban đầu và `v0.2` không thay đổi schema cơ sở dữ liệu.

## Cổng nộp bài
- [x] Hai vòng Red/Green có commit riêng biệt.
- [x] Mutation test bắt được lỗi khi bỏ quy tắc và đã khôi phục sạch.
- [x] Kiểm thử dữ liệu cũ từ `v0.1` qua API, `npm test` và `npm run build` đạt.
- [x] Hoàn tất kiểm thử thủ công toàn bộ `AC-01` đến `AC-05` trên trình duyệt cục bộ (`http://localhost:5191`).
- [x] Hoàn thành video demo chạy bằng `npm start` thay cho triển khai công khai.
- [x] Cập nhật `README.md`, `CHANGELOG.md`, `docs/evidence/verification.md`, gắn tag `v0.2` đúng commit phát hành và đẩy lên GitHub.
