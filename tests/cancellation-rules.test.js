import assert from 'node:assert/strict';
import {after, before, test} from 'node:test';
import {startTestServer} from './support/app-server.js';

let app;
before(async () => { app = await startTestServer(); });
after(async () => { await app.stop(); });

// Đồng hồ Việt Nam (UTC+7). Không phụ thuộc TZ của hệ điều hành.
const vietnamTime = (offsetDays = 0, offsetMinutes = 0) =>
  new Date(Date.now() + (7 * 60 + offsetMinutes + offsetDays * 24 * 60) * 60_000).toISOString();
const cancel = (id, scope = 'single', method = 'PATCH') =>
  app.api(`/api/bookings/${id}/cancel`, method, {scope});
const findByTitle = async (title) =>
  (await app.listBookings()).find((booking) => booking.title === title);

test('AC-02: từ chối hủy lịch ngày hôm trước, giữ nguyên dữ liệu', async () => {
  const title = 'Lịch đã bắt đầu hôm trước';
  assert.equal((await app.book({title, date: vietnamTime(-1).slice(0, 10)})).status, 201);
  const original = await findByTitle(title);
  const response = await cancel(original.id);
  assert.equal(response.status, 409);
  assert.equal(response.body.error, 'Không thể hủy lịch đã bắt đầu');
  assert.deepEqual(await findByTitle(title), original);
});

test('AC-02: từ chối ngay từ phút bắt đầu theo giờ Việt Nam', async () => {
  const title = 'Lịch bắt đầu đúng phút';
  let start = vietnamTime();
  // Nếu đang ở phút cuối ngày, dùng lịch bắt đầu trước đó một phút.
  if (start.slice(11, 16) === '23:59') start = vietnamTime(0, -1);
  const end = new Date(Date.parse(start) + 60_000).toISOString();
  assert.equal((await app.book({
    roomId: 2, title, date: start.slice(0, 10),
    startTime: start.slice(11, 16), endTime: end.slice(11, 16),
  })).status, 201);
  const original = await findByTitle(title);
  const response = await cancel(original.id, 'single', 'POST');
  assert.equal(response.status, 409);
  assert.equal(response.body.error, 'Không thể hủy lịch đã bắt đầu');
  assert.deepEqual(await findByTitle(title), original);
});

test('AC-05: hủy chuỗi từ buổi đã bắt đầu bị từ chối toàn bộ', async () => {
  const title = 'Chuỗi có buổi đã bắt đầu';
  const created = await app.book({
    roomId: 3, title, date: vietnamTime(-1).slice(0, 10),
    repeatWeekly: true, weeks: 3,
  });
  assert.equal(created.status, 201);
  const original = (await app.listBookings()).filter((booking) => booking.seriesId === created.body.seriesId);
  assert.equal(original.length, 3);
  const response = await cancel(original[0].id, 'following');
  assert.equal(response.status, 409);
  assert.equal(response.body.error, 'Không thể hủy lịch đã bắt đầu');
  assert.deepEqual((await app.listBookings()).filter((booking) => booking.seriesId === created.body.seriesId), original);
});
