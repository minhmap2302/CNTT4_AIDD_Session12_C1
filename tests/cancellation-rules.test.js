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

test('AC-03/04: hủy lần đầu thành công và mở khung giờ, hủy lần hai trả 409', async () => {
  const title = 'Lịch tương lai hủy hai lần';
  const date = '2099-01-01';
  assert.equal((await app.book({title, date})).status, 201);
  const original = await findByTitle(title);
  const first = await cancel(original.id);
  assert.equal(first.status, 200);
  assert.deepEqual(first.body.cancelledIds, [original.id]);
  const cancelled = await findByTitle(title);
  assert.deepEqual(cancelled, {...original, status: 'cancelled'});
  const rooms = (await app.api(`/api/rooms?date=${date}`)).body;
  assert.deepEqual(rooms.find((room) => room.id === original.roomId).bookedSlots, []);
  assert.equal((await app.book({date, title: 'Đặt lại khung giờ đã hủy'})).status, 201);

  const response = await cancel(original.id, 'single', 'POST');
  assert.equal(response.status, 409);
  assert.equal(response.body.error, 'Lịch này đã được hủy');
  assert.deepEqual(await findByTitle(title), cancelled);
  assert.equal((await findByTitle('Đặt lại khung giờ đã hủy')).status, 'booked');
});

test('AC-05: không thể dùng buổi đã hủy để hủy các buổi sau trong chuỗi', async () => {
  const title = 'Chuỗi tương lai có buổi đã hủy';
  const created = await app.book({roomId: 2, title, date: '2099-02-01', repeatWeekly: true, weeks: 3});
  assert.equal(created.status, 201);
  const list = async () => (await app.listBookings()).filter((booking) => booking.seriesId === created.body.seriesId);
  const original = await list();
  assert.equal(original.length, 3);
  assert.equal((await cancel(original[1].id)).status, 200);

  const afterFirst = await list();
  assert.deepEqual(afterFirst.map((booking) => booking.status), ['booked', 'cancelled', 'booked']);
  const response = await cancel(original[1].id, 'following');
  assert.equal(response.status, 409);
  assert.equal(response.body.error, 'Lịch này đã được hủy');
  assert.deepEqual(await list(), afterFirst);
});

test('Hồi quy AC-05: hủy từ buổi giữa chuỗi tương lai, giữ buổi trước và buổi đã hủy', async () => {
  const created = await app.book({
    roomId: 3, title: 'Chuỗi tương lai hợp lệ', date: '2099-03-01',
    repeatWeekly: true, weeks: 4,
  });
  assert.equal(created.status, 201);
  const list = async () => (await app.listBookings()).filter((booking) => booking.seriesId === created.body.seriesId);
  const original = await list();
  assert.equal(original.length, 4);
  assert.equal((await cancel(original[3].id)).status, 200);
  const response = await cancel(original[1].id, 'following');
  assert.equal(response.status, 200);
  assert.deepEqual(response.body.cancelledIds, [original[1].id, original[2].id]);
  assert.deepEqual(await list(), original.map((booking, i) => i === 0 ? booking : {...booking, status: 'cancelled'}));
});

test('Hồi quy AC-01: vẫn cho hủy lịch còn cách giờ bắt đầu ít nhất 5 phút', async () => {
  const title = 'Lịch chưa bắt đầu trong vài phút';
  let start = vietnamTime(0, 5);
  if (start.slice(11, 16) === '23:59') start = vietnamTime(1, 5);
  if (start.slice(11, 16) === '23:59') start = new Date(Date.parse(start) + 60_000).toISOString();
  const end = new Date(Date.parse(start) + 60_000).toISOString();
  assert.equal((await app.book({
    roomId: 2, title, date: start.slice(0, 10),
    startTime: start.slice(11, 16), endTime: end.slice(11, 16),
  })).status, 201);
  const original = await findByTitle(title);
  assert.equal((await cancel(original.id)).status, 200);
  assert.deepEqual(await findByTitle(title), {...original, status: 'cancelled'});
});
