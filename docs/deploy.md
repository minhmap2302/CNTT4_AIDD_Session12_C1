# Hướng dẫn phát hành v0.2

## 1. Nghiệm thu cục bộ trước khi triển khai
1. Cài đặt `Node.js >= 22.13.0` và `npm`.
2. Mở đúng thư mục dự án có `package.json` và `.git` (không chạy `git init` lại).
3. Chạy các lệnh kiểm tra: `git status --short`, `git log --oneline --decorate`, `git tag`, `npm ci`, `npm test`, `npm run build`.
4. Chạy `npm start`, mở `http://localhost:5191`; thực hiện kiểm thử thủ công toàn bộ các tiêu chí nghiệm thu (`AC-01` đến `AC-05`) trong [docs/evidence/verification.md](evidence/verification.md) và ghi nhận kết quả thực tế.
5. Nếu dùng phương án nộp video thay thế, quay màn hình đầy đủ các thao tác kiểm thử (không để lộ token, mật khẩu hoặc thông tin riêng tư).

## 2. Triển khai lên máy chủ Linux/VPS (nếu có)
- Clone repository GitHub vào thư mục riêng cho ứng dụng. Cài đặt `Node.js >= 22.13.0`, sau đó chạy `npm ci`, `npm test`, `npm run build`.
- Khởi chạy bằng máy chủ Node.js (`npm start`), không dùng riêng Vite dev server; máy chủ Node.js phục vụ đồng thời API và thư mục tĩnh `dist/`.
- Lưu tệp cơ sở dữ liệu ở thư mục bền vững nằm ngoài mã nguồn (ví dụ `/var/lib/session12-booking/data.db`) và cấp quyền đọc/ghi cho tài khoản chạy dịch vụ. Nếu nâng cấp từ `v0.1`, dừng dịch vụ cũ, sao lưu tệp DB trước khi nâng cấp, rồi trỏ `DB_PATH` tới đúng tệp DB cũ (không khởi tạo lại hoặc xóa dữ liệu).
- Ví dụ lệnh khởi chạy trên Linux (điều chỉnh đường dẫn phù hợp với máy chủ):

```sh
PORT=5191 DB_PATH=/var/lib/session12-booking/data.db npm start
```

- Duy trì tiến trình bằng trình quản lý dịch vụ trên VPS (`systemd` hoặc công cụ tương đương) và cấu hình reverse proxy HTTPS trỏ tới cổng `5191`. Thiết lập tường lửa chỉ mở công khai cổng HTTP/HTTPS; theo `AGENTS.md`, ứng dụng không có đăng nhập nên chỉ sử dụng dữ liệu mẫu, không đưa dữ liệu riêng tư lên bản công khai.
- Kiểm tra `/api/health` trả `{"ok":true}` và giao diện tải bình thường. Lặp lại bảng kiểm trình duyệt trên tên miền công khai.
- Đối chiếu đúng mã commit đang chạy trên máy chủ bằng `git rev-parse HEAD`.

## 3. GitHub, README và gắn tag chính thức
Tạo một repository công khai trống trên GitHub theo quy ước đặt tên của lớp (ví dụ `CNTT4_AIDD_Session12_BTVN`), không khởi tạo sẵn `README.md` để tránh xung đột lịch sử commit.

Trong thư mục dự án, sau khi có địa chỉ website công khai hoặc đường dẫn video:
- Cập nhật thông tin đường dẫn và trạng thái phát hành ở phần đầu `README.md`, cùng với `docs/evidence/verification.md` và `CHANGELOG.md`.
- Commit phần cập nhật tài liệu, triển khai lại đúng commit hoàn chỉnh và kiểm tra lại ứng dụng.
- Tag cục bộ `v0.2` hiện đánh dấu bản đã kiểm thử và build cục bộ. Chỉ khi tag này chưa được đẩy lên remote mới có thể cập nhật tới commit phát hành bằng `git tag -f v0.2 HEAD`; nếu tag đã được push thì không ghi đè tag đã phát hành.
- Với repository mới:

```bash
git status
git remote add github https://github.com/TEN_TAI_KHOAN/CNTT4_AIDD_Session12_BTVN.git
git push -u github --all
git push github --tags
```

Nếu đã cấu hình sẵn remote GitHub đúng dự án, dùng `git push` và `git push --tags`. Không đưa `.env`, tệp DB, `dist/`, `node_modules/` hoặc khóa/token lên Git. Kiểm tra lại repository công khai, tag `v0.2` và đường dẫn ứng dụng trước khi nộp link repository lên LMS (không nộp tệp nén).

## 4. Phương án thay thế nếu chưa có website công khai
Nếu chưa triển khai lên máy chủ công khai, quay video màn hình khi `npm start` đang chạy để minh chứng đầy đủ `AC-01` đến `AC-05` (dùng hai tab trình duyệt cho `AC-03`), tải lại trang để kiểm chứng dữ liệu được lưu bền vững và hiển thị kết quả `git tag`. Tải video lên nền tảng giảng viên truy cập được, ghi đường dẫn video kèm lý do chưa triển khai công khai ở phần đầu `README.md`. Theo yêu cầu bài tập, phương án nộp video thay thế được tính tối đa `35/50` điểm phần sản phẩm.

## 5. Quy trình quay lại v0.1
Sao lưu tệp DB sau khi đã dừng dịch vụ. Dùng `git worktree add --detach ../booking-v01 v0.1` để kiểm tra hoặc chạy bản `v0.1` mà không ảnh hưởng working tree của `v0.2`; cài dependencies, build và chạy `v0.1` với `DB_PATH` trỏ tới bản sao DB dùng cho kiểm tra. Phiên bản `v0.2` không thay đổi lược đồ cơ sở dữ liệu. Lưu ý bản `v0.1` không có hai quy tắc chặn hủy mới nên chỉ thực hiện quay lại khi thực sự cần thiết và không tự ý xóa dữ liệu.
