# Hướng dẫn phát hành 0.2

## 1. Nghiệm thu trước khi deploy
1. Cài Node.js >= 22.13.
2. Giải nén ZIP, mở đúng thư mục có package.json và .git (không git init lại).
3. Chạy `git status --short`, `git log --oneline --decorate`, `git tag`, `npm ci`, `npm test`, `npm run build`.
4. Chạy `npm start`, mở http://localhost:5191; tự bấm tất cả AC trong docs/evidence/verification.md và ghi đúng kết quả.
5. Quay màn hình các thao tác nếu cần nộp video fallback. Không quay token, mật khẩu hoặc nội dung riêng tư.

## 2. Triển khai bằng máy chủ Linux/VPS (nếu có)
- Clone repo GitHub của bạn vào thư mục riêng cho ứng dụng. Cài Node.js >=22.13; chạy `npm ci`, `npm test`, `npm run build`.
- Dùng Node server (không dùng riêng Vite dev server); server phục vụ cả API và dist.
- Dùng thư mục dữ liệu bền vững ngoài source code: ví dụ /var/lib/session12-booking/data.db. Tài khoản chạy service cần quyền đọc/ghi. Nếu đã có DB v0.1, dừng service cũ và sao lưu DB trước nâng cấp; trỏ DB_PATH đến đúng DB cũ, không chạy seed/reset từ đầu.
- Ví dụ lệnh khởi động Linux (thay đường dẫn cho phù hợp):

```sh
PORT=5191 DB_PATH=/var/lib/session12-booking/data.db npm start
```

- Giữ tiến trình bằng service manager trên VPS (systemd hoặc công cụ tương đương), cấu hình reverse proxy HTTPS tới cổng 5191. Kiểm tra firewall chỉ cho public HTTP/HTTPS; ứng dụng không có đăng nhập theo AGENTS.md, chỉ dùng dữ liệu demo, không đưa dữ liệu riêng tư lên bản công khai.
- Kiểm tra `/api/health` trả `{"ok":true}` và trang chủ hiển thị. Lặp lại bảng kiểm trình duyệt trên domain thật.
- Xác nhận bản đang chạy đúng Git commit bằng `git rev-parse HEAD` trên máy deploy.

## 3. GitHub, README và tag chính thức
Tạo repository public trống theo tên lớp (ví dụ CNTT4_AIDD_Session12_BTVN nếu đúng lớp của bạn). Không tự thêm README để tránh lịch sử xung đột.

Trong thư mục dự án, sau khi có URL công khai hoặc link video (thay các phần ghi chú/thay thế cho đúng thực tế):
- Cập nhật dòng đầu README.md, docs/evidence/verification.md, CHANGELOG.md.
- Commit thay đổi tài liệu; triển khai lại đúng commit hoàn chỉnh, kiểm tra website.
- Tag local v0.2 hiện có trong gói đánh dấu bản đã chạy local. CHỈ khi tag này chưa được push, có thể di chuyển tới commit đã phát hành bằng `git tag -f v0.2 HEAD`; nếu đã push tag, không ghi đè tag đã phát hành.
- Với repo mới:

```bash
git status
git remote add github https://github.com/TEN_TAI_KHOAN/CNTT4_AIDD_Session12_BTVN.git
git push -u github --all
git push github --tags
```

Nếu đã có remote GitHub đúng dự án, dùng `git push` và `git push --tags` thay vì thêm remote. Không đẩy .env, DB, dist, node_modules, khóa/token. Kiểm repo public và v0.2, kiểm địa chỉ website, rồi nộp link repo vào LMS (không nộp ZIP).

## 4. Fallback nếu không có website công khai
Quay video khi `npm start` đang chạy: AC-01 đến AC-05 (dùng hai tab cho AC-03), tải lại để thấy dữ liệu, kiểm `git tag`. Tải video lên nơi giảng viên truy cập được, ghi URL + lý do không deploy ở đầu README. Theo đề, phần sản phẩm tối đa 35/50. Hiện chưa có video vì môi trường AI không mở được ứng dụng local bằng trình duyệt; sinh viên phải thực hiện trên máy thật.

## 5. Quay lại v0.1
Sao lưu DB khi server đã dừng. Dùng `git worktree add --detach ../booking-v01 v0.1` để không làm đổi working tree bản v0.2; cài dependencies, build và chạy v0.1, đặt DB_PATH tới bản sao DB chỉ dùng cho kiểm tra. v0.2 không đổi schema. Lưu ý v0.1 không có hai guard mới nên chỉ rollback khi có lý do, không tự xóa dữ liệu.
