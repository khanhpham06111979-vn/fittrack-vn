// Dữ liệu gốc: bài tập (cho dàn tập đa năng + tại nhà), món ăn Việt, buổi tập mẫu.
// type: 'machine' (có tạ) | 'bw' (tạ cơ thể, có thể thêm tạ) | 'time' (tính giây)
const EXERCISES = [
  // Ngực
  { id: 'chest-press', name: 'Đẩy ngực (chest press)', g: 'Ngực', type: 'machine', min: 8, max: 12, big: 1, cue: 'Ép bả vai về sau, đẩy thẳng, hạ chậm 2–3 giây.' },
  { id: 'pec-fly', name: 'Ép ngực (butterfly)', g: 'Ngực', type: 'machine', min: 10, max: 15, cue: 'Khuỷu hơi gập, ép bằng ngực, không dùng quán tính.' },
  { id: 'pushup', name: 'Hít đất', g: 'Ngực', type: 'bw', min: 8, max: 20, cue: 'Thân thẳng như tấm ván, ngực chạm gần sàn.' },
  // Vai
  { id: 'shoulder-press', name: 'Đẩy vai (shoulder press)', g: 'Vai', type: 'machine', min: 8, max: 12, big: 1, cue: 'Không ưỡn lưng, đẩy lên đến khi tay gần thẳng.' },
  { id: 'lateral-raise', name: 'Nâng vai bên (cáp)', g: 'Vai', type: 'machine', min: 12, max: 20, cue: 'Nhấc khuỷu lên ngang vai, tạ nhẹ, kiểm soát.' },
  { id: 'face-pull', name: 'Face pull (cáp)', g: 'Vai', type: 'machine', min: 12, max: 20, cue: 'Kéo về phía mặt, mở khuỷu, tốt cho vai sau và tư thế.' },
  // Tay sau
  { id: 'pushdown', name: 'Kéo cáp tay sau (pushdown)', g: 'Tay sau', type: 'machine', min: 10, max: 15, cue: 'Cố định khuỷu sát thân, duỗi thẳng tay.' },
  { id: 'dips', name: 'Dips ghế / xà kép', g: 'Tay sau', type: 'bw', min: 6, max: 15, cue: 'Hạ người đến khi khuỷu khoảng 90°, đẩy lên chậm.' },
  // Lưng
  { id: 'lat-pulldown', name: 'Kéo xô (lat pulldown)', g: 'Lưng', type: 'machine', min: 8, max: 12, big: 1, cue: 'Kéo khuỷu xuống túi quần, ưỡn nhẹ ngực.' },
  { id: 'seated-row', name: 'Kéo cáp ngồi (seated row)', g: 'Lưng', type: 'machine', min: 8, max: 12, big: 1, cue: 'Kéo về bụng, siết bả vai 1 giây rồi thả chậm.' },
  { id: 'straight-arm', name: 'Kéo cáp thẳng tay', g: 'Lưng', type: 'machine', min: 12, max: 15, cue: 'Tay gần thẳng, kéo bằng lưng xô.' },
  { id: 'pullup', name: 'Hít xà', g: 'Lưng', type: 'bw', min: 3, max: 10, cue: 'Kéo cằm qua xà, hạ hết tầm, có thể dùng dây hỗ trợ.' },
  // Tay trước
  { id: 'biceps-curl', name: 'Cuốn cáp tay trước', g: 'Tay trước', type: 'machine', min: 10, max: 15, cue: 'Khuỷu sát thân, không đung đưa người.' },
  // Chân
  { id: 'leg-press', name: 'Đạp đùi (leg press)', g: 'Chân', type: 'machine', min: 8, max: 12, big: 1, cue: 'Gối thẳng hàng mũi chân, không khóa gối khi duỗi.' },
  { id: 'leg-ext', name: 'Duỗi đùi trước (leg extension)', g: 'Chân', type: 'machine', min: 10, max: 15, cue: 'Siết đùi trước ở điểm cao nhất 1 giây.' },
  { id: 'leg-curl', name: 'Gập đùi sau (leg curl)', g: 'Chân', type: 'machine', min: 10, max: 15, cue: 'Gập chậm, hạ chậm, hông không nhấc lên.' },
  { id: 'squat-bw', name: 'Squat tạ cơ thể', g: 'Chân', type: 'bw', min: 12, max: 25, cue: 'Hông ra sau, lưng thẳng, gối theo hướng mũi chân.' },
  { id: 'lunge', name: 'Lunge (bước chùng)', g: 'Chân', type: 'bw', min: 8, max: 15, cue: 'Mỗi bên tính một lần, thân thẳng.' },
  { id: 'glute-bridge', name: 'Cầu mông (glute bridge)', g: 'Mông', type: 'bw', min: 10, max: 20, cue: 'Siết mông ở trên cùng, không ưỡn thắt lưng.' },
  { id: 'calf-raise', name: 'Nâng gót chân', g: 'Bắp chân', type: 'bw', min: 12, max: 25, cue: 'Lên hết cỡ, dừng 1 giây, hạ chậm.' },
  // Core
  { id: 'plank', name: 'Plank', g: 'Core', type: 'time', min: 30, max: 90, cue: 'Siết bụng và mông, không võng lưng. Nhập số giây.' },
  { id: 'crunch', name: 'Gập bụng', g: 'Core', type: 'bw', min: 12, max: 25, cue: 'Cuộn thân trên, thở ra khi gập.' },
  { id: 'ab-roller', name: 'Con lăn bụng (quỳ gối)', g: 'Core', type: 'bw', min: 6, max: 15, img: 'img/ab-roller.webp', cue: 'Quỳ trên thảm, nắm hai tay cầm, siết bụng và mông. Lăn ra từ từ đến khi thân gần song song sàn, giữ lưng thẳng không võng, rồi kéo về bằng bụng. Người mới chỉ lăn 1/2 đến 2/3 tầm. Đau lưng thì dừng.' },
  { id: 'ab-roller-diag', name: 'Con lăn bụng lăn chéo', g: 'Core', type: 'bw', min: 6, max: 12, img: 'img/ab-roller.webp', cue: 'Giống con lăn thẳng nhưng lăn chếch sang một bên rồi bên kia (mỗi bên tính một lần), siết sườn bụng, hông không xoay.' },
  { id: 'twister-chest', name: 'Gập gậy lò xo trước ngực (20 kg)', g: 'Ngực', type: 'machine', min: 12, max: 25, w0: 20, fixed: 1, img: 'img/spring-bar.webp', cue: 'Đứng thẳng, hai tay nắm hai đầu gậy ngang ngực, ép gậy cong bằng ngực, giữ 1 giây rồi nhả chậm. Lực lò xo cố định nên tăng độ khó bằng số lần, nhịp chậm và giữ lâu hơn.' },
  { id: 'twister-shoulder', name: 'Gập gậy lò xo qua đầu (vai)', g: 'Vai', type: 'machine', min: 12, max: 25, w0: 20, fixed: 1, img: 'img/spring-bar.webp', cue: 'Nắm gậy phía trên đầu, ép cong với khuỷu hơi cong, không ưỡn lưng. Bắt đầu bằng biên độ nhỏ nếu vai còn yếu.' },
  { id: 'twister-biceps', name: 'Gập gậy lò xo tay trước', g: 'Tay trước', type: 'machine', min: 12, max: 25, w0: 20, fixed: 1, img: 'img/spring-bar.webp', cue: 'Đặt một đầu gậy chắc vào đùi hoặc cạnh hông, tay kia kéo đầu còn lại về vai như cuốn tạ. Khuỷu sát thân, làm mỗi bên một lượt.' },
  { id: 'twister-triceps', name: 'Gập gậy lò xo tay sau', g: 'Tay sau', type: 'machine', min: 12, max: 25, w0: 20, fixed: 1, img: 'img/spring-bar.webp', cue: 'Một tay giữ đầu gậy sau gáy hoặc vai, tay kia ép đầu còn lại xuống phía thân sau, duỗi thẳng tay. Giữ khuỷu cố định, làm mỗi bên một lượt.' },
  // Tạ đơn lắp đĩa (type 'db': mức tạ chọn theo bộ tạ trong Hồ sơ → Dụng cụ)
  { id: 'db-curl', name: 'Cuốn tạ đơn đứng (biceps curl)', g: 'Tay trước', type: 'db', min: 8, max: 12, w0: 5, img: 'img/dumbbell.webp', cue: 'Đứng thẳng, khuỷu sát thân, cuốn tạ lên vai rồi hạ chậm 2–3 giây. Không đung đưa lưng, làm mỗi tay một lượt. Trước khi tập, vặn chặt ốc khoá đĩa ở hai đầu đòn.' },
  { id: 'db-hammer', name: 'Cuốn tạ đơn kiểu búa (hammer curl)', g: 'Tay trước', type: 'db', min: 8, max: 12, w0: 5, img: 'img/dumbbell.webp', cue: 'Lòng bàn tay hướng vào nhau như cầm búa, cuốn lên giữ khuỷu cố định. Bài này tác động cả cơ cẳng tay. Trước khi tập, vặn chặt ốc khoá đĩa ở hai đầu đòn.' },
  { id: 'db-conc', name: 'Cuốn tập trung (ngồi, chống khuỷu vào đùi)', g: 'Tay trước', type: 'db', min: 8, max: 12, w0: 5, img: 'img/dumbbell.webp', cue: 'Ngồi, chống khuỷu tay vào mặt trong đùi, cuốn tạ lên chậm và siết cơ ở điểm cao nhất. Mỗi tay một lượt. Trước khi tập, vặn chặt ốc khoá đĩa ở hai đầu đòn.' },
  { id: 'db-ohtri', name: 'Duỗi tay sau qua đầu (một tạ, hai tay)', g: 'Tay sau', type: 'db', min: 8, max: 12, w0: 10, img: 'img/dumbbell.webp', cue: 'Hai tay ôm một đầu tạ phía sau đầu, khuỷu chụm về phía trước, duỗi thẳng tay lên rồi hạ chậm. Siết bụng, không ưỡn lưng. Trước khi tập, vặn chặt ốc khoá đĩa ở hai đầu đòn.' },
  { id: 'db-skull', name: 'Duỗi tay sau nằm (skull crusher tạ đơn)', g: 'Tay sau', type: 'db', min: 8, max: 12, w0: 5, img: 'img/dumbbell.webp', cue: 'Nằm ngửa trên ghế hoặc sàn, tay thẳng lên trần, gập khuỷu hạ tạ về phía bên đầu rồi duỗi lên. Khuỷu cố định, tạ nhẹ, kiểm soát chậm. Trước khi tập, vặn chặt ốc khoá đĩa ở hai đầu đòn.' },
  { id: 'db-kick', name: 'Đá tạ ra sau (tricep kickback)', g: 'Tay sau', type: 'db', min: 10, max: 15, w0: 5, img: 'img/dumbbell.webp', cue: 'Cúi người, lưng thẳng, khuỷu sát thân, duỗi thẳng tay ra sau và siết cơ tay sau 1 giây. Mỗi tay một lượt. Trước khi tập, vặn chặt ốc khoá đĩa ở hai đầu đòn.' },
  { id: 'pushup-close', name: 'Hít đất tay hẹp', g: 'Tay sau', type: 'bw', min: 6, max: 15, cue: 'Hai tay đặt hẹp dưới ngực, khuỷu sát thân khi hạ người. Quỳ gối nếu còn nặng.' },
  { id: 'db-row', name: 'Kéo tạ đơn một tay (one-arm row)', g: 'Lưng', type: 'db', min: 8, max: 12, w0: 15, img: 'img/dumbbell.webp', cue: 'Một tay và một gối chống lên ghế, lưng phẳng, kéo tạ về hông bằng lưng (khuỷu dẫn đầu), hạ chậm. Mỗi tay một lượt. Trước khi tập, vặn chặt ốc khoá đĩa ở hai đầu đòn.' },
  { id: 'db-lateral', name: 'Nâng vai bên tạ đơn', g: 'Vai', type: 'db', min: 12, max: 20, w0: 5, img: 'img/dumbbell.webp', cue: 'Khuỷu hơi cong, nâng tạ sang bên đến ngang vai, hạ chậm. Dùng tạ nhẹ, không nhún người. Trước khi tập, vặn chặt ốc khoá đĩa ở hai đầu đòn.' },
  { id: 'db-goblet', name: 'Goblet squat (ôm tạ trước ngực)', g: 'Chân', type: 'db', min: 10, max: 15, w0: 15, img: 'img/dumbbell.webp', cue: 'Ôm một đầu tạ sát ngực, ngồi xuống sâu vừa sức, lưng thẳng, gối theo hướng mũi chân, đứng lên bằng gót. Trước khi tập, vặn chặt ốc khoá đĩa ở hai đầu đòn.' },
  { id: 'leg-raise', name: 'Nâng chân (core dưới)', g: 'Core', type: 'bw', min: 8, max: 15, cue: 'Lưng dán sát, hạ chân chậm.' },
];

const DEFAULT_ROUTINES = [
  { id: 'push', name: 'Đẩy', sub: 'Ngực · Vai · Tay sau', main: 1, ex: [
    { id: 'chest-press', sets: 4 }, { id: 'shoulder-press', sets: 3 }, { id: 'pec-fly', sets: 3 },
    { id: 'lateral-raise', sets: 3 }, { id: 'pushdown', sets: 3 } ] },
  { id: 'pull', name: 'Kéo', sub: 'Lưng · Tay trước · Vai sau', main: 1, ex: [
    { id: 'lat-pulldown', sets: 4 }, { id: 'seated-row', sets: 3 }, { id: 'straight-arm', sets: 3 },
    { id: 'face-pull', sets: 3 }, { id: 'biceps-curl', sets: 3 } ] },
  { id: 'legs', name: 'Chân & Core', sub: 'Đùi · Mông · Bụng', main: 1, ex: [
    { id: 'leg-press', sets: 4 }, { id: 'leg-curl', sets: 3 }, { id: 'leg-ext', sets: 3 },
    { id: 'glute-bridge', sets: 3 }, { id: 'calf-raise', sets: 3 }, { id: 'plank', sets: 3 } ] },
  { id: 'home', seed: 1, name: 'Tại nhà: lò xo và con lăn', sub: 'Gậy lò xo 20 kg · Con lăn bụng', ex: [
    { id: 'twister-chest', sets: 3 }, { id: 'twister-shoulder', sets: 3 }, { id: 'twister-biceps', sets: 3 },
    { id: 'twister-triceps', sets: 3 }, { id: 'ab-roller', sets: 3 }, { id: 'plank', sets: 3 } ] },
  { id: 'arms', name: 'Tay trước và tay sau (tạ đơn)', sub: 'Xen kẽ tay trước, tay sau để tiết kiệm thời gian nghỉ', seed: 1, ex: [
    { id: 'db-curl', sets: 3 }, { id: 'db-ohtri', sets: 3 }, { id: 'db-hammer', sets: 3 },
    { id: 'db-skull', sets: 3 }, { id: 'db-conc', sets: 2 }, { id: 'db-kick', sets: 2 } ] },
  { id: 'full', name: 'Toàn thân nhanh', sub: 'Khoảng 40 phút khi ít thời gian', ex: [
    { id: 'chest-press', sets: 3 }, { id: 'lat-pulldown', sets: 3 }, { id: 'leg-press', sets: 3 },
    { id: 'shoulder-press', sets: 2 }, { id: 'seated-row', sets: 2 }, { id: 'plank', sets: 2 } ] },
];

// k = kcal, p = đạm (g) cho 1 khẩu phần
const FOODS = [
  { n: 'Nước lọc (1 ly 250ml)', g: 250, k: 0, p: 0, w: 1, ml: 1, sf: 1 },
  { n: 'Trà đá/trà xanh không đường (1 ly 250ml)', g: 250, k: 0, p: 0, w: 1, ml: 1, caf: 30, sf: 1 },
  { n: 'Cơm trắng (1 chén)', g: 150, k: 200, p: 4 },
  { n: 'Ức gà luộc (100g)', g: 100, k: 165, p: 31 },
  { n: 'Trứng gà luộc (1 quả)', g: 50, k: 78, p: 6, snk: 1 },
  { n: 'Phở bò (1 tô)', g: 500, k: 450, p: 25, snk: 1 },
  { n: 'Bún bò Huế (1 tô)', g: 500, k: 500, p: 28 },
  { n: 'Hủ tiếu (1 tô)', g: 450, k: 450, p: 20 },
  { n: 'Bún thịt nướng (1 tô)', g: 400, k: 550, p: 25 },
  { n: 'Cơm tấm sườn (1 dĩa)', g: 450, k: 650, p: 30 },
  { n: 'Bánh mì thịt (1 ổ)', g: 200, k: 400, p: 15, snk: 1 },
  { n: 'Thịt bò nạc (100g)', g: 100, k: 170, p: 26 },
  { n: 'Thịt heo nạc (100g)', g: 100, k: 140, p: 21 },
  { n: 'Cá basa/cá thu (100g)', g: 100, k: 110, p: 18 },
  { n: 'Cá hồi (100g)', g: 100, k: 208, p: 20 },
  { n: 'Tôm (100g)', g: 100, k: 99, p: 24, pur: 1 },
  { n: 'Đậu hũ (100g)', g: 100, k: 76, p: 8 },
  { n: 'Trứng ốp la (1 quả)', g: 55, k: 90, p: 6, snk: 1 },
  { n: 'Sữa tươi không đường (1 hộp)', g: 180, k: 110, p: 6, ml: 1, snk: 1, sf: 1 },
  { n: 'Sữa chua không đường (1 hũ)', g: 100, k: 60, p: 4, snk: 1 },
  { n: 'Whey protein (1 muỗng)', g: 30, k: 120, p: 24, snk: 1 },
  { n: 'Yến mạch (40g)', g: 40, k: 150, p: 5, snk: 1 },
  { n: 'Khoai lang (100g)', g: 100, k: 86, p: 2, snk: 1 },
  { n: 'Bắp luộc (1 trái)', g: 150, k: 120, p: 4, snk: 1 },
  { n: 'Chuối (1 quả)', g: 120, k: 105, p: 1, snk: 1 },
  { n: 'Rau luộc (1 đĩa)', g: 100, k: 40, p: 3 },
  { n: 'Đậu phộng (30g)', g: 30, k: 170, p: 7, snk: 1 },
  { n: 'Cà phê sữa (1 ly)', g: 200, k: 120, p: 2, ml: 1, snk: 1, caf: 100 },
  { n: 'Trà sữa (1 ly)', g: 500, k: 350, p: 3, ml: 1, caf: 50 },
  { n: 'Mì gói (1 gói)', g: 80, k: 380, p: 8, snk: 1 },
  { n: 'Cơm gạo lứt (1 chén)', g: 150, k: 215, p: 5 },
  { n: 'Bún tươi (1 chén)', g: 150, k: 220, p: 4 },
  { n: 'Bánh cuốn (1 dĩa)', g: 200, k: 300, p: 10, snk: 1 },
  { n: 'Gỏi cuốn (2 cuốn)', g: 140, k: 180, p: 10 },
  { n: 'Xôi (1 gói)', g: 150, k: 400, p: 8, snk: 1 },
  { n: 'Cháo gà (1 tô)', g: 400, k: 250, p: 15, snk: 1 },
  { n: 'Canh rau/canh chua (1 chén)', g: 200, k: 50, p: 4 },
  { n: 'Đùi gà nướng/luộc (1 cái)', g: 120, k: 210, p: 22 },
  { n: 'Sườn nướng (1 miếng)', g: 80, k: 250, p: 18 },
  { n: 'Cá ngừ hộp (1 hộp)', g: 140, k: 130, p: 28, pur: 1 },
  { n: 'Trứng cút (5 quả)', g: 50, k: 70, p: 6, snk: 1 },
  { n: 'Đậu hũ chiên (1 miếng)', g: 50, k: 90, p: 6 },
  { n: 'Bông cải xanh (100g)', g: 100, k: 34, p: 3 },
  { n: 'Táo (1 quả)', g: 180, k: 95, p: 0.5 },
  { n: 'Cam (1 quả)', g: 150, k: 62, p: 1 },
  { n: 'Dưa hấu (200g)', g: 200, k: 60, p: 1, sf: 1 },
  { n: 'Bơ (1/2 quả)', g: 100, k: 160, p: 2 },
  { n: 'Hạt điều/hạnh nhân (30g)', g: 30, k: 175, p: 6, snk: 1 },
  { n: 'Sinh tố chuối + sữa (1 ly)', g: 300, k: 250, p: 8, ml: 1, fru: 1, mix: 1 },
  { n: 'Bia (1 lon)', g: 330, k: 150, p: 1, ml: 1, alc: 1, eth: 11.7, beer: 1 },
  { n: 'Nước ngọt (1 lon)', g: 330, k: 140, p: 0, ml: 1, caf: 30 },
  { n: 'Bún riêu (1 tô)', g: 450, k: 420, p: 22, pur: 1 },
  { n: 'Bún chả (1 phần)', g: 450, k: 600, p: 30 },
  { n: 'Bún mắm (1 tô)', g: 550, k: 520, p: 28, pur: 1 },
  { n: 'Bún đậu mắm tôm (1 phần)', g: 500, k: 650, p: 25 },
  { n: 'Mì Quảng (1 tô)', g: 500, k: 520, p: 28 },
  { n: 'Bánh canh cua (1 tô)', g: 500, k: 500, p: 22 },
  { n: 'Cao lầu (1 tô)', g: 450, k: 480, p: 22 },
  { n: 'Bún măng vịt (1 tô)', g: 500, k: 450, p: 25 },
  { n: 'Bún thang (1 tô)', g: 450, k: 380, p: 22 },
  { n: 'Phở gà (1 tô)', g: 500, k: 400, p: 26, snk: 1 },
  { n: 'Miến gà (1 tô)', g: 450, k: 350, p: 20 },
  { n: 'Bún cá (1 tô)', g: 450, k: 380, p: 22 },
  { n: 'Bánh đa cua (1 tô)', g: 450, k: 450, p: 20 },
  { n: 'Cơm gà Hội An (1 dĩa)', g: 450, k: 600, p: 32 },
  { n: 'Cơm gà xối mỡ (1 dĩa)', g: 450, k: 700, p: 30 },
  { n: 'Cơm chiên dương châu (1 dĩa)', g: 350, k: 600, p: 14 },
  { n: 'Cơm phần văn phòng (cơm, thịt, rau)', g: 500, k: 650, p: 28 },
  { n: 'Bánh xèo (1 cái)', g: 150, k: 350, p: 8 },
  { n: 'Bánh khọt (6 cái)', g: 150, k: 320, p: 8, snk: 1 },
  { n: 'Bánh bèo (1 dĩa)', g: 150, k: 200, p: 6, snk: 1 },
  { n: 'Bánh bột lọc (5 cái)', g: 150, k: 250, p: 8, snk: 1 },
  { n: 'Bánh ướt chả lụa (1 dĩa)', g: 250, k: 330, p: 12, snk: 1 },
  { n: 'Bánh giò (1 cái)', g: 150, k: 300, p: 9, snk: 1 },
  { n: 'Bánh chưng (1 miếng)', g: 150, k: 300, p: 9, snk: 1 },
  { n: 'Bánh tét (1 miếng)', g: 150, k: 290, p: 8, snk: 1 },
  { n: 'Bánh mì ốp la (1 ổ)', g: 180, k: 380, p: 14, snk: 1 },
  { n: 'Bánh mì chả/pate (1 ổ)', g: 200, k: 420, p: 15, snk: 1 },
  { n: 'Bánh mì không (1 ổ)', g: 80, k: 220, p: 7, snk: 1 },
  { n: 'Bánh tráng trộn (1 bịch)', g: 200, k: 350, p: 8, snk: 1 },
  { n: 'Chả giò/nem rán (2 cái)', g: 80, k: 220, p: 7, snk: 1 },
  { n: 'Nem chua (3 cái)', g: 60, k: 130, p: 10, snk: 1 },
  { n: 'Chả lụa (50g)', g: 50, k: 100, p: 8 },
  { n: 'Thịt kho tàu/thịt kho trứng (1 phần)', g: 100, k: 250, p: 15 },
  { n: 'Cá kho tộ (1 khúc)', g: 100, k: 180, p: 18 },
  { n: 'Cá lóc nướng/hấp (100g)', g: 100, k: 97, p: 18 },
  { n: 'Cá chiên (100g)', g: 100, k: 200, p: 20 },
  { n: 'Canh chua cá (1 chén)', g: 250, k: 90, p: 8 },
  { n: 'Canh khổ qua nhồi thịt (1 chén)', g: 250, k: 100, p: 8 },
  { n: 'Canh bí đao tôm (1 chén)', g: 250, k: 60, p: 5 },
  { n: 'Rau muống xào tỏi (1 dĩa)', g: 150, k: 100, p: 4 },
  { n: 'Đậu hũ sốt cà (1 phần)', g: 150, k: 150, p: 10 },
  { n: 'Trứng chiên/đúc thịt (1 phần)', g: 100, k: 190, p: 13, snk: 1 },
  { n: 'Trứng vịt lộn (1 trái)', g: 70, k: 188, p: 14, snk: 1 },
  { n: 'Tôm rim (100g)', g: 100, k: 170, p: 20, pur: 1 },
  { n: 'Mực xào (100g)', g: 100, k: 130, p: 15, pur: 1 },
  { n: 'Gà rang gừng (100g)', g: 100, k: 200, p: 22 },
  { n: 'Thịt ba chỉ luộc (100g)', g: 100, k: 330, p: 15 },
  { n: 'Gỏi gà bắp cải (1 dĩa)', g: 250, k: 250, p: 20 },
  { n: 'Gỏi ngó sen tôm thịt (1 dĩa)', g: 200, k: 220, p: 14 },
  { n: 'Lẩu (1 phần/người)', g: 600, k: 500, p: 35, pur: 1 },
  { n: 'Cháo lòng (1 tô)', g: 450, k: 400, p: 18, pur: 1, snk: 1 },
  { n: 'Cháo trắng (1 tô)', g: 300, k: 130, p: 3, snk: 1 },
  { n: 'Xôi xéo (1 gói)', g: 200, k: 480, p: 10, snk: 1 },
  { n: 'Xôi mặn (1 gói)', g: 250, k: 500, p: 15, snk: 1 },
  { n: 'Chè đậu xanh (1 ly)', g: 200, k: 230, p: 6, snk: 1 },
  { n: 'Chè thái (1 ly)', g: 300, k: 300, p: 4, snk: 1 },
  { n: 'Chè bưởi (1 ly)', g: 200, k: 250, p: 3, snk: 1 },
  { n: 'Sữa chua nếp cẩm (1 hũ)', g: 150, k: 200, p: 4, snk: 1 },
  { n: 'Bánh flan (1 cái)', g: 80, k: 120, p: 4, snk: 1 },
  { n: 'Kem (1 cây)', g: 80, k: 150, p: 2, snk: 1 },
  { n: 'Khoai mì/sắn luộc (100g)', g: 100, k: 160, p: 1.4 },
  { n: 'Xoài (1 trái)', g: 200, k: 120, p: 1.6 },
  { n: 'Thanh long (1/2 trái)', g: 120, k: 70, p: 2 },
  { n: 'Ổi (1 trái)', g: 150, k: 100, p: 3 },
  { n: 'Đu đủ (200g)', g: 200, k: 85, p: 1 },
  { n: 'Chôm chôm (100g)', g: 100, k: 70, p: 1 },
  { n: 'Nhãn/vải (100g)', g: 100, k: 62, p: 1 },
  { n: 'Mít (100g)', g: 100, k: 95, p: 1.7 },
  { n: 'Sầu riêng (100g)', g: 100, k: 147, p: 1.5 },
  { n: 'Dưa leo (1 trái)', g: 100, k: 15, p: 0.7, sf: 1 },
  { n: 'Nước dừa (1 trái)', g: 300, k: 60, p: 0.5, ml: 1, sf: 1 },
  { n: 'Nước mía (1 ly)', g: 300, k: 140, p: 0, ml: 1 },
  { n: 'Cà phê đen không đường (1 ly)', g: 150, k: 5, p: 0.3, ml: 1, caf: 90, sf: 1 },
  { n: 'Cà phê đen đá có đường (1 ly)', g: 200, k: 60, p: 0.3, ml: 1, caf: 100 },
  { n: 'Bạc xỉu (1 ly)', g: 250, k: 180, p: 3, ml: 1, snk: 1, caf: 60 },
  { n: 'Sinh tố bơ (1 ly)', g: 300, k: 350, p: 5, ml: 1, mix: 1 },
  { n: 'Nước cam vắt (1 ly)', g: 250, k: 110, p: 2, ml: 1, fru: 1, mix: 1, sf: 1 },
  { n: 'Sữa đậu nành (1 ly)', g: 250, k: 120, p: 8, ml: 1, snk: 1 },
  { n: 'Sữa đặc (1 muỗng canh)', g: 20, k: 65, p: 1.6 },
  { n: 'Sinh tố xoài (1 ly)', g: 300, k: 200, p: 3, ml: 1, fru: 1, mix: 1 },
  { n: 'Sinh tố dâu (1 ly)', g: 250, k: 170, p: 3, ml: 1, mix: 1 },
  { n: 'Sinh tố mãng cầu (1 ly)', g: 280, k: 230, p: 4, ml: 1, fru: 1, mix: 1 },
  { n: 'Sinh tố sapôchê (1 ly)', g: 300, k: 280, p: 4, ml: 1, fru: 1, mix: 1 },
  { n: 'Sinh tố đu đủ (1 ly)', g: 250, k: 160, p: 2, ml: 1, mix: 1 },
  { n: 'Sinh tố thập cẩm (1 ly)', g: 300, k: 220, p: 3, ml: 1, fru: 1, mix: 1 },
  { n: 'Nước ép cam (1 ly)', g: 250, k: 110, p: 2, ml: 1, fru: 1, mix: 1, sf: 1 },
  { n: 'Nước ép dưa hấu (1 ly)', g: 300, k: 90, p: 2, ml: 1, mix: 1, sf: 1 },
  { n: 'Nước ép cà rốt (1 ly)', g: 250, k: 100, p: 2, ml: 1, mix: 1, sf: 1 },
  { n: 'Nước ép dứa/thơm (1 ly)', g: 250, k: 120, p: 1, ml: 1, fru: 1, mix: 1, sf: 1 },
  { n: 'Nước ép táo (1 ly)', g: 250, k: 115, p: 0.5, ml: 1, fru: 1, mix: 1, sf: 1 },
  { n: 'Nước ép ổi (1 ly)', g: 250, k: 100, p: 2, ml: 1, mix: 1, sf: 1 },
  { n: 'Nước ép cần tây (1 ly)', g: 250, k: 35, p: 2, ml: 1, mix: 1, sf: 1 },
  { n: 'Nước chanh tươi có đường (1 ly)', g: 250, k: 90, p: 0, ml: 1, mix: 1, sf: 1 },
  { n: 'Nước chanh dây (1 ly)', g: 250, k: 120, p: 1, ml: 1, fru: 1, mix: 1 },
  { n: 'Chanh muối (1 ly)', g: 250, k: 60, p: 0, ml: 1, mix: 1 },
  { n: 'Nước sâm (1 ly)', g: 250, k: 80, p: 0.5, ml: 1, mix: 1 },
  { n: 'Nước rau má (1 ly)', g: 250, k: 70, p: 1, ml: 1, mix: 1 },
  { n: 'Nước đậu đen/đậu xanh (1 ly)', g: 250, k: 100, p: 3, ml: 1, mix: 1 },
  { n: 'Trà hoa cúc không đường (1 ly 250ml)', g: 250, k: 0, p: 0, ml: 1, w: 1, sf: 1 },
  { n: 'Trà gạo lứt/trà lúa mạch (1 ly 250ml)', g: 250, k: 10, p: 0, ml: 1, w: 1, sf: 1 },
  { n: 'Trà gừng không đường (1 ly 250ml)', g: 250, k: 5, p: 0, ml: 1, w: 1, sf: 1 },
  { n: 'Trà atiso (1 ly 250ml)', g: 250, k: 10, p: 0, ml: 1, w: 1, sf: 1 },
  { n: 'Trà đá có đường (1 ly)', g: 250, k: 70, p: 0, ml: 1, caf: 25 },
  { n: 'Trà chanh (1 ly)', g: 300, k: 100, p: 0, ml: 1, caf: 20 },
  { n: 'Trà tắc (1 ly)', g: 300, k: 110, p: 0, ml: 1, caf: 20 },
  { n: 'Trà đào cam sả (1 ly)', g: 400, k: 150, p: 0, ml: 1, caf: 30 },
  { n: 'Trà vải (1 ly)', g: 400, k: 160, p: 0, ml: 1, caf: 30 },
  { n: 'Trà sữa trân châu (1 ly)', g: 500, k: 450, p: 4, ml: 1, caf: 60 },
  { n: 'Matcha latte (1 ly)', g: 350, k: 200, p: 6, ml: 1, caf: 70 },
  { n: 'Cà phê muối (1 ly)', g: 250, k: 170, p: 3, ml: 1, caf: 100 },
  { n: 'Cà phê trứng (1 ly)', g: 150, k: 250, p: 6, ml: 1, caf: 90 },
  { n: 'Latte (1 ly)', g: 250, k: 130, p: 7, ml: 1, caf: 75, sf: 1 },
  { n: 'Cappuccino (1 ly)', g: 200, k: 120, p: 6, ml: 1, caf: 75, sf: 1 },
  { n: 'Americano (1 ly)', g: 250, k: 5, p: 0.5, ml: 1, caf: 95, sf: 1 },
  { n: 'Sữa tươi có đường (1 hộp)', g: 180, k: 120, p: 5, ml: 1, snk: 1 },
  { n: 'Sữa hạt óc chó/hạnh nhân (1 hộp)', g: 250, k: 100, p: 3, ml: 1 },
  { n: 'Sữa chua uống (1 chai)', g: 100, k: 70, p: 2, ml: 1, snk: 1 },
  { n: 'Milo/Ovaltine pha sữa (1 ly)', g: 250, k: 150, p: 5, ml: 1 },
  { n: 'Nước tăng lực (1 lon)', g: 250, k: 110, p: 0, ml: 1, caf: 80 },
  { n: 'Nước điện giải thể thao (1 chai)', g: 500, k: 125, p: 0, ml: 1 },
  { n: 'Nước có ga không đường (1 lon)', g: 330, k: 0, p: 0, ml: 1, sf: 1 },
  { n: 'Bia chai (1 chai 450ml)', g: 450, k: 205, p: 2, ml: 1, alc: 1, eth: 16, beer: 1 },
  { n: 'Bia hơi/bia tươi (1 ly 300ml)', g: 300, k: 125, p: 1, ml: 1, alc: 1, eth: 9.5, beer: 1 },
  { n: 'Bia thủ công IPA (1 lon)', g: 330, k: 200, p: 2, ml: 1, alc: 1, eth: 15.6, beer: 1 },
  { n: 'Bia không cồn (1 lon)', g: 330, k: 70, p: 1, ml: 1 },
  { n: 'Rượu vang đỏ (1 ly 150ml)', g: 150, k: 125, p: 0, ml: 1, alc: 1, eth: 15.4 },
  { n: 'Rượu vang trắng (1 ly 150ml)', g: 150, k: 120, p: 0, ml: 1, alc: 1, eth: 14.2 },
  { n: 'Rượu mạnh: whisky/vodka (1 ly 30ml)', g: 30, k: 70, p: 0, ml: 1, alc: 1, eth: 9.5 },
  { n: 'Rượu đế/rượu gạo (1 chén 50ml)', g: 50, k: 110, p: 0, ml: 1, alc: 1, eth: 16 },
  { n: 'Rượu nếp/rượu cần (1 chén 100ml)', g: 100, k: 110, p: 1, ml: 1, alc: 1, eth: 13 },
  { n: 'Rượu thuốc ngâm (1 chén 50ml)', g: 50, k: 100, p: 0, ml: 1, alc: 1, eth: 13.8 },
  { n: 'Soju (1 chai 360ml)', g: 360, k: 400, p: 0, ml: 1, alc: 1, eth: 48 },
  { n: 'Cocktail/mojito (1 ly)', g: 220, k: 180, p: 0, ml: 1, alc: 1, eth: 17 },
  { n: 'Hard seltzer (1 lon)', g: 330, k: 100, p: 0, ml: 1, alc: 1, eth: 13 },
  { n: 'Bánh bao thịt trứng cút (1 cái)', g: 150, k: 350, p: 13, snk: 1 },
  { n: 'Bánh bao chay/đậu xanh (1 cái)', g: 100, k: 240, p: 5, snk: 1 },
  { n: 'Bánh bao nhân thịt nhỏ (1 cái)', g: 90, k: 210, p: 8, snk: 1 },
  { n: 'Bánh mì xíu mại (1 ổ)', g: 230, k: 450, p: 17, snk: 1 },
  { n: 'Bánh mì bò kho (1 phần)', g: 350, k: 550, p: 25, snk: 1 },
  { n: 'Bánh mì heo quay/thịt nướng (1 ổ)', g: 220, k: 480, p: 20, snk: 1 },
  { n: 'Bánh mì chả cá (1 ổ)', g: 200, k: 400, p: 15, snk: 1 },
  { n: 'Bánh mì chảo (1 phần)', g: 300, k: 650, p: 25, snk: 1 },
  { n: 'Bánh mì sandwich (2 lát)', g: 60, k: 160, p: 6, snk: 1 },
  { n: 'Bánh mì sandwich trứng (1 cái)', g: 150, k: 320, p: 13, snk: 1 },
  { n: 'Bánh mì sandwich bơ đậu phộng (2 lát)', g: 90, k: 310, p: 11, snk: 1 },
  { n: 'Bánh mì ngọt/bơ sữa (1 cái)', g: 80, k: 250, p: 5, snk: 1 },
  { n: 'Bánh mì que pate (1 cái)', g: 80, k: 230, p: 6, snk: 1 },
  { n: 'Xôi đậu xanh (1 gói)', g: 200, k: 380, p: 8, snk: 1 },
  { n: 'Xôi gà (1 gói)', g: 300, k: 520, p: 18, snk: 1 },
  { n: 'Xôi bắp/ngô (1 gói)', g: 200, k: 330, p: 6, snk: 1 },
  { n: 'Xôi lạc/đậu phộng (1 gói)', g: 200, k: 400, p: 9, snk: 1 },
  { n: 'Xôi đậu đen (1 gói)', g: 200, k: 360, p: 8, snk: 1 },
  { n: 'Bánh cuốn nhân thịt (1 dĩa)', g: 200, k: 300, p: 11, snk: 1 },
  { n: 'Cháo sườn (1 tô)', g: 400, k: 280, p: 12, snk: 1 },
  { n: 'Cháo thịt bằm (1 tô)', g: 400, k: 260, p: 11, snk: 1 },
  { n: 'Phở cuốn (1 dĩa 5 cuốn)', g: 200, k: 260, p: 12, snk: 1 },
  { n: 'Bột chiên trứng (1 dĩa)', g: 250, k: 520, p: 14, snk: 1 },
  { n: 'Bánh tằm bì (1 dĩa)', g: 300, k: 450, p: 12, snk: 1 },
  { n: 'Bánh tráng nướng (1 cái)', g: 100, k: 250, p: 8, snk: 1 },
  { n: 'Bánh gối (1 cái)', g: 100, k: 220, p: 6, snk: 1 },
  { n: 'Bánh pía (1 cái)', g: 100, k: 380, p: 5, snk: 1 },
  { n: 'Bánh quy (4 cái)', g: 30, k: 140, p: 2, snk: 1 },
  { n: 'Bánh Oreo (3 cái)', g: 34, k: 160, p: 1.5, snk: 1 },
  { n: 'Bánh bông lan (1 cái)', g: 40, k: 140, p: 3, snk: 1 },
  { n: 'Bánh su kem (1 cái)', g: 60, k: 180, p: 4, snk: 1 },
  { n: 'Bánh donut (1 cái)', g: 75, k: 300, p: 4, snk: 1 },
  { n: 'Bánh croissant (1 cái)', g: 60, k: 230, p: 5, snk: 1 },
  { n: 'Khoai lang nướng (1 củ)', g: 150, k: 135, p: 2, snk: 1 },
  { n: 'Khoai tây chiên (1 phần)', g: 100, k: 312, p: 3.4, snk: 1 },
  { n: 'Bắp xào bơ (1 ly)', g: 150, k: 250, p: 4, snk: 1 },
  { n: 'Chuối chiên (1 cái)', g: 100, k: 250, p: 2, snk: 1 },
  { n: 'Gà rán (1 miếng)', g: 100, k: 270, p: 18, snk: 1 },
  { n: 'Xúc xích (1 cây)', g: 50, k: 150, p: 6, snk: 1 },
  { n: 'Nem nướng (1 phần)', g: 150, k: 300, p: 18, snk: 1 },
  { n: 'Bò viên (5 viên)', g: 100, k: 170, p: 12, snk: 1 },
  { n: 'Cá viên chiên (5 viên)', g: 100, k: 200, p: 10, snk: 1 },
  { n: 'Chả cá chiên (100g)', g: 100, k: 190, p: 15, snk: 1 },
  { n: 'Hạt hướng dương (30g)', g: 30, k: 175, p: 6, snk: 1 },
  { n: 'Trái cây dĩa (1 dĩa)', g: 200, k: 120, p: 1.5, snk: 1 },
  { n: 'Sữa chua trái cây (1 hũ)', g: 100, k: 110, p: 3, snk: 1 },
  { n: 'Sữa chua Hy Lạp (1 hũ)', g: 150, k: 130, p: 15, snk: 1 },
  { n: 'Ngũ cốc ăn sáng + sữa (1 chén)', g: 200, k: 230, p: 8, snk: 1 },
  { n: 'Yến mạch nấu sữa (1 tô)', g: 300, k: 300, p: 12, snk: 1 },
  { n: 'Dưa leo + khóm + gừng (1 ly)', g: 300, k: 75, p: 1.2, ml: 1, mix: 1, ua: 1, sf: 1 },
  { n: 'Dưa leo + cần tây + táo xanh (1 ly)', g: 300, k: 85, p: 1.5, ml: 1, mix: 1, ua: 1, sf: 1 },
  { n: 'Dưa leo + chanh + bạc hà (1 ly)', g: 300, k: 35, p: 1, ml: 1, mix: 1, ua: 1, sf: 1 },
  { n: 'Cần tây + khóm + chanh (1 ly)', g: 300, k: 70, p: 1.2, ml: 1, mix: 1, ua: 1, sf: 1 },
  { n: 'Cần tây + dưa leo + chanh (1 ly)', g: 300, k: 45, p: 1.5, ml: 1, mix: 1, ua: 1, sf: 1 },
  { n: 'Bí đao + chanh (1 ly)', g: 300, k: 40, p: 1, ml: 1, mix: 1, ua: 1, sf: 1 },
  { n: 'Rau má + khóm (1 ly)', g: 300, k: 80, p: 2, ml: 1, mix: 1, ua: 1, sf: 1 },
  { n: 'Cà chua + cần tây + chanh (1 ly)', g: 300, k: 60, p: 2, ml: 1, mix: 1, ua: 1, sf: 1 },
  { n: 'Dưa hấu + dưa leo + chanh (1 ly)', g: 300, k: 90, p: 1.5, ml: 1, mix: 1, ua: 1, sf: 1 },
  { n: 'Dưa hấu + bạc hà (1 ly)', g: 300, k: 100, p: 2, ml: 1, mix: 1, ua: 1, sf: 1 },
  { n: 'Gừng + chanh + bạc hà, không đường (1 ly)', g: 250, k: 10, p: 0, ml: 1, mix: 1, ua: 1, sf: 1 },
  { n: 'Nước gừng chanh không đường (1 ly)', g: 250, k: 15, p: 0.3, ml: 1, mix: 1, ua: 1, sf: 1 },
  { n: 'Nước râu ngô/bắp (1 ly)', g: 250, k: 20, p: 0.5, ml: 1, mix: 1, ua: 1, sf: 1 },
  { n: 'Nước ép anh đào cherry nguyên chất (1 ly)', g: 240, k: 120, p: 1.6, ml: 1, mix: 1, ua: 1, sf: 1 },
  { n: 'Cà rốt + táo + gừng (1 ly)', g: 300, k: 120, p: 1.5, ml: 1, mix: 1, sf: 1 },
  { n: 'Cà rốt + cam + gừng (1 ly)', g: 300, k: 125, p: 2, ml: 1, mix: 1, fru: 1, sf: 1 },
  { n: 'Cần tây + cà rốt + táo (1 ly)', g: 300, k: 110, p: 1.5, ml: 1, mix: 1, sf: 1 },
  { n: 'Củ dền + cà rốt + táo, ABC (1 ly)', g: 300, k: 140, p: 2.5, ml: 1, mix: 1, sf: 1 },
  { n: 'Củ dền + cam + gừng (1 ly)', g: 300, k: 130, p: 2, ml: 1, mix: 1, fru: 1, sf: 1 },
  { n: 'Cải bó xôi + táo + chanh (1 ly)', g: 300, k: 90, p: 2.5, ml: 1, mix: 1, sf: 1 },
  { n: 'Cải kale + dứa + dưa leo, green detox (1 ly)', g: 300, k: 100, p: 3, ml: 1, mix: 1, sf: 1 },
  { n: 'Ổi + khóm (1 ly)', g: 300, k: 130, p: 2, ml: 1, mix: 1, sf: 1 },
  { n: 'Nước ép lựu (1 ly)', g: 200, k: 130, p: 1, ml: 1, mix: 1, fru: 1, sf: 1 },
  { n: 'Cam + dứa (1 ly)', g: 300, k: 150, p: 2, ml: 1, mix: 1, fru: 1, sf: 1 },
  { n: 'Cam + cà rốt + táo (1 ly)', g: 300, k: 140, p: 2, ml: 1, mix: 1, fru: 1, sf: 1 },
  { n: 'Táo + gừng (1 ly)', g: 300, k: 130, p: 0.5, ml: 1, mix: 1, fru: 1, sf: 1 },
  { n: 'Gừng + chanh + mật ong (1 ly)', g: 250, k: 80, p: 0.2, ml: 1, mix: 1, fru: 1 },
  { n: 'Nước ép trái cây hỗn hợp đóng hộp (1 hộp)', g: 200, k: 100, p: 0.5, ml: 1, mix: 1, fru: 1 },
  { n: 'Nước ép cam cà rốt táo đóng chai (1 chai)', g: 330, k: 150, p: 1.5, ml: 1, mix: 1, fru: 1 },
  { n: 'Detox trái cây: cam, dứa, táo, bạc hà (1 ly quán)', g: 350, k: 130, p: 1, ml: 1, mix: 1, fru: 1 },
  { n: 'Trà trái cây nhiệt đới (1 ly quán)', g: 350, k: 140, p: 0.5, ml: 1, mix: 1, fru: 1, caf: 20 },
  { n: 'Soda chanh (1 ly)', g: 300, k: 90, p: 0, ml: 1, mix: 1, fru: 1 },
  { n: 'Sinh tố dâu + chuối (1 ly)', g: 350, k: 220, p: 4, ml: 1, mix: 1, fru: 1 },
  { n: 'Sinh tố xoài + chuối (1 ly)', g: 350, k: 250, p: 4, ml: 1, mix: 1, fru: 1 },
  { n: 'Sinh tố thanh long đỏ (1 ly)', g: 300, k: 180, p: 2, ml: 1, mix: 1, sf: 1 },
  { n: 'Sinh tố rau xanh: cải bó xôi, chuối, sữa hạt (1 ly)', g: 350, k: 160, p: 4, ml: 1, mix: 1, sf: 1 },
  { n: 'Sinh tố yến mạch + chuối (1 ly)', g: 350, k: 280, p: 8, ml: 1, mix: 1, sf: 1 },
  { n: 'Sinh tố protein: whey, chuối, sữa (1 ly)', g: 350, k: 330, p: 28, ml: 1, mix: 1, sf: 1 },
  { n: 'Pre-workout (1 muỗng)', g: 10, k: 10, p: 0, caf: 180 },
  { n: 'Viên caffeine (1 viên)', g: 1, k: 0, p: 0, caf: 200 },
  { n: 'Cà phê hoà tan 3 trong 1 (1 gói)', g: 18, k: 80, p: 1, caf: 60 },
  { n: 'Sô cô la đen (30g)', g: 30, k: 170, p: 2.5, caf: 25 },
  { n: 'Trà ô long/trà xanh đóng chai (1 chai)', g: 500, k: 90, p: 0, ml: 1, caf: 40 },
  { n: 'Tiger bạc Crystal (lon 250ml)', g: 250, k: 97, p: 1.0, ml: 1, alc: 1, beer: 1, eth: 9.1 },
  { n: 'Tiger bạc Crystal (lon 330ml)', g: 330, k: 129, p: 1.3, ml: 1, alc: 1, beer: 1, eth: 12.0 },
  { n: 'Tiger bạc Crystal (lon 500ml)', g: 500, k: 195, p: 2.0, ml: 1, alc: 1, beer: 1, eth: 18.1 },
  { n: 'Tiger bạc Crystal (chai 330ml)', g: 330, k: 129, p: 1.3, ml: 1, alc: 1, beer: 1, eth: 12.0 },
  { n: 'Tiger (lon 250ml)', g: 250, k: 103, p: 1.0, ml: 1, alc: 1, beer: 1, eth: 9.9 },
  { n: 'Tiger (lon 330ml)', g: 330, k: 136, p: 1.3, ml: 1, alc: 1, beer: 1, eth: 13.0 },
  { n: 'Tiger (lon 500ml)', g: 500, k: 206, p: 2.0, ml: 1, alc: 1, beer: 1, eth: 19.7 },
  { n: 'Tiger (chai 330ml)', g: 330, k: 136, p: 1.3, ml: 1, alc: 1, beer: 1, eth: 13.0 },
  { n: 'Heineken (lon 250ml)', g: 250, k: 103, p: 1.0, ml: 1, alc: 1, beer: 1, eth: 9.9 },
  { n: 'Heineken (lon 330ml)', g: 330, k: 136, p: 1.3, ml: 1, alc: 1, beer: 1, eth: 13.0 },
  { n: 'Heineken (lon 500ml)', g: 500, k: 206, p: 2.0, ml: 1, alc: 1, beer: 1, eth: 19.7 },
  { n: 'Heineken (chai 330ml)', g: 330, k: 136, p: 1.3, ml: 1, alc: 1, beer: 1, eth: 13.0 },
  { n: 'Heineken Silver (lon 330ml)', g: 330, k: 118, p: 1.3, ml: 1, alc: 1, beer: 1, eth: 10.4 },
  { n: 'Sài Gòn Lager (lon 330ml)', g: 330, k: 134, p: 1.3, ml: 1, alc: 1, beer: 1, eth: 12.8 },
  { n: 'Sài Gòn Lager (lon 500ml)', g: 500, k: 203, p: 2.0, ml: 1, alc: 1, beer: 1, eth: 19.3 },
  { n: 'Sài Gòn Lager (chai 355ml)', g: 355, k: 144, p: 1.4, ml: 1, alc: 1, beer: 1, eth: 13.7 },
  { n: 'Sài Gòn Special (lon 330ml)', g: 330, k: 134, p: 1.3, ml: 1, alc: 1, beer: 1, eth: 12.8 },
  { n: 'Sài Gòn Special (chai 355ml)', g: 355, k: 144, p: 1.4, ml: 1, alc: 1, beer: 1, eth: 13.7 },
  { n: 'Sài Gòn Export (lon 330ml)', g: 330, k: 134, p: 1.3, ml: 1, alc: 1, beer: 1, eth: 12.8 },
  { n: '333 (lon 330ml)', g: 330, k: 132, p: 1.3, ml: 1, alc: 1, beer: 1, eth: 12.5 },
  { n: '333 (chai 355ml)', g: 355, k: 142, p: 1.4, ml: 1, alc: 1, beer: 1, eth: 13.4 },
  { n: 'Hà Nội (lon 330ml)', g: 330, k: 118, p: 1.3, ml: 1, alc: 1, beer: 1, eth: 10.4 },
  { n: 'Hà Nội (chai 450ml)', g: 450, k: 161, p: 1.8, ml: 1, alc: 1, beer: 1, eth: 14.2 },
  { n: 'Huda (lon 330ml)', g: 330, k: 130, p: 1.3, ml: 1, alc: 1, beer: 1, eth: 12.2 },
  { n: 'Huda (chai 330ml)', g: 330, k: 130, p: 1.3, ml: 1, alc: 1, beer: 1, eth: 12.2 },
  { n: 'Larue (lon 330ml)', g: 330, k: 121, p: 1.3, ml: 1, alc: 1, beer: 1, eth: 10.9 },
  { n: 'Larue (chai 330ml)', g: 330, k: 121, p: 1.3, ml: 1, alc: 1, beer: 1, eth: 10.9 },
  { n: 'Halida (lon 330ml)', g: 330, k: 127, p: 1.3, ml: 1, alc: 1, beer: 1, eth: 11.7 },
  { n: 'Budweiser (lon 330ml)', g: 330, k: 136, p: 1.3, ml: 1, alc: 1, beer: 1, eth: 13.0 },
  { n: 'Carlsberg (lon 330ml)', g: 330, k: 136, p: 1.3, ml: 1, alc: 1, beer: 1, eth: 13.0 },
  { n: 'Sapporo Premium (lon 330ml)', g: 330, k: 136, p: 1.3, ml: 1, alc: 1, beer: 1, eth: 13.0 },
  { n: 'Asahi Super Dry (lon 330ml)', g: 330, k: 136, p: 1.3, ml: 1, alc: 1, beer: 1, eth: 13.0 },
  { n: 'Corona Extra (chai 355ml)', g: 355, k: 136, p: 1.4, ml: 1, alc: 1, beer: 1, eth: 12.6 },
  { n: 'Bia hơi/bia tươi (ly lớn 500ml)', g: 500, k: 178, p: 2.0, ml: 1, alc: 1, beer: 1, eth: 15.8 },
  { n: 'Phở tái (1 tô)', g: 500, k: 420, p: 24, snk: 1 },
  { n: 'Phở chín (1 tô)', g: 500, k: 440, p: 26, snk: 1 },
  { n: 'Phở tái nạm (1 tô)', g: 500, k: 460, p: 27, snk: 1 },
  { n: 'Phở tái gầu (1 tô)', g: 500, k: 520, p: 25, snk: 1 },
  { n: 'Phở nạm gầu gân (1 tô)', g: 520, k: 530, p: 26, snk: 1, pur: 1 },
  { n: 'Phở bò viên (1 tô)', g: 500, k: 450, p: 22, snk: 1, pur: 1 },
  { n: 'Phở tái bò viên (1 tô)', g: 520, k: 470, p: 26, snk: 1, pur: 1 },
  { n: 'Phở đặc biệt: tái, nạm, gầu, gân (1 tô lớn)', g: 650, k: 650, p: 36, snk: 1, pur: 1 },
  { n: 'Phở tái lăn (1 tô)', g: 500, k: 480, p: 25, snk: 1 },
  { n: 'Phở sốt vang (1 tô)', g: 550, k: 540, p: 22, snk: 1 },
  { n: 'Phở tô nhỏ ít bánh (1 tô)', g: 350, k: 330, p: 20, snk: 1 },
  { n: 'Phở không người lái: bánh phở và nước dùng (1 tô)', g: 450, k: 330, p: 6, snk: 1 },
  { n: 'Phở gà ức (1 tô)', g: 500, k: 380, p: 30, snk: 1 },
  { n: 'Phở gà đùi (1 tô)', g: 500, k: 440, p: 24, snk: 1 },
  { n: 'Phở khô (1 dĩa)', g: 350, k: 520, p: 24, snk: 1 },
  { n: 'Phở xào bò (1 dĩa)', g: 350, k: 650, p: 22, snk: 1 },
  { n: 'Phở áp chảo (1 dĩa)', g: 350, k: 700, p: 20, snk: 1 },
  { n: 'Bánh phở (1 chén)', g: 100, k: 110, p: 2, snk: 1 },
  { n: 'Quẩy (1 cái)', g: 40, k: 150, p: 3, snk: 1 },
  { n: 'Trứng chần nước phở (1 quả)', g: 55, k: 80, p: 6, snk: 1 },
  { n: 'Thịt bò tái thêm (1 phần 50g)', g: 50, k: 85, p: 11, snk: 1 },
  { n: 'Nước dùng phở (1 bát)', g: 300, k: 45, p: 4, snk: 1 },
  { n: 'Bún riêu tôm khô, cà chua (1 tô)', g: 450, k: 380, p: 17, snk: 1, pur: 1 },
  { n: 'Bún riêu tôm khô, cà chua, thêm đậu hũ chiên (1 tô)', g: 500, k: 460, p: 23, snk: 1, pur: 1 },
  { n: 'Bún riêu cua đồng (1 tô)', g: 450, k: 420, p: 22, snk: 1, pur: 1 },
  { n: 'Bún riêu ốc (1 tô)', g: 450, k: 400, p: 20, snk: 1, pur: 1 },
  { n: 'Bún riêu chay, đậu hũ cà chua (1 tô)', g: 450, k: 360, p: 13, snk: 1 },
  { n: 'Tôm khô nhỏ (1 muỗng canh 10g)', g: 10, k: 28, p: 5, snk: 1, pur: 1 },
  { n: 'Cà phê sữa tươi không đường (1 ly)', g: 200, k: 60, p: 3, ml: 1, sf: 1, caf: 90 },
  { n: 'Cà phê đen đá không đường (1 ly)', g: 200, k: 5, p: 0.3, ml: 1, sf: 1, caf: 90 },
  { n: 'Bạc xỉu không đường, sữa tươi (1 ly)', g: 250, k: 75, p: 4, ml: 1, sf: 1, caf: 60 },
  { n: 'Trà chanh không đường (1 ly)', g: 300, k: 10, p: 0, ml: 1, sf: 1, caf: 20 },
  { n: 'Trà tắc không đường (1 ly)', g: 300, k: 10, p: 0, ml: 1, sf: 1, caf: 20 },
  { n: 'Trà đào cam sả không đường (1 ly)', g: 400, k: 25, p: 0.5, ml: 1, sf: 1, caf: 30 },
  { n: 'Trà vải không đường (1 ly)', g: 400, k: 25, p: 0.5, ml: 1, sf: 1, caf: 30 },
  { n: 'Trà sữa không đường, sữa tươi (1 ly)', g: 400, k: 90, p: 4, ml: 1, sf: 1, caf: 50 },
  { n: 'Matcha latte không đường, sữa tươi (1 ly)', g: 350, k: 110, p: 6, ml: 1, sf: 1, caf: 70 },
  { n: 'Nước chanh tươi không đường (1 ly)', g: 250, k: 10, p: 0, ml: 1, sf: 1 },
  { n: 'Chanh muối không đường (1 ly)', g: 250, k: 15, p: 0, ml: 1, sf: 1 },
  { n: 'Nước sâm không đường (1 ly)', g: 250, k: 20, p: 0.3, ml: 1, sf: 1 },
  { n: 'Nước rau má nguyên chất không đường (1 ly)', g: 250, k: 25, p: 1, ml: 1, sf: 1 },
  { n: 'Soda chanh không đường (1 ly)', g: 300, k: 5, p: 0, ml: 1, sf: 1 },
  { n: 'Sữa đậu nành không đường (1 ly)', g: 250, k: 80, p: 7, ml: 1, sf: 1 },
  { n: 'Sữa hạnh nhân không đường (1 hộp)', g: 250, k: 35, p: 1, ml: 1, sf: 1 },
  { n: 'Sinh tố bơ không đường, sữa tươi không đường (1 ly)', g: 300, k: 260, p: 6, ml: 1, sf: 1, mix: 1 },
  { n: 'Sinh tố xoài không đường (1 ly)', g: 300, k: 150, p: 3, ml: 1, sf: 1, mix: 1 },
  { n: 'Sinh tố dâu không đường (1 ly)', g: 300, k: 110, p: 3, ml: 1, sf: 1, mix: 1 },
  { n: 'Sinh tố chuối + sữa không đường (1 ly)', g: 300, k: 180, p: 6, ml: 1, sf: 1, mix: 1 },
];

// MET cho cardio (ước tính kcal = MET × kg × giờ); chạy bộ tính riêng theo km
const CARDIO_TYPES = [
  { id: 'run', name: 'Chạy bộ', km: 1 },
  { id: 'walk', name: 'Đi bộ nhanh', km: 1, met: 4.3 },
  { id: 'cycle', name: 'Đạp xe', km: 1, met: 7.5 },
  { id: 'rope', name: 'Nhảy dây', met: 11 },
  { id: 'hiit', name: 'HIIT tại nhà', met: 9 },
  { id: 'other', name: 'Khác', met: 6 },
];

const TIPS = {
  'giam-mo': [
    'Thâm hụt vừa phải (300–500 kcal) giữ được cơ tốt hơn nhịn ăn quá mạnh.',
    'Ăn đủ đạm ở mỗi bữa (25–40g) giúp no lâu và giữ cơ khi giảm mỡ.',
    'Đi bộ 7.000–10.000 bước mỗi ngày đốt thêm calo mà không làm mệt buổi tập tạ.',
    'Cân mỗi sáng sau khi đi vệ sinh, nhìn xu hướng cả tuần thay vì từng ngày.',
  ],
  'tang-co': [
    'Tăng tạ hoặc tăng reps đều đặn mỗi tuần là yếu tố quan trọng nhất để lên cơ.',
    'Ngủ 7–9 tiếng: cơ phát triển lúc nghỉ, không phải lúc tập.',
    'Mỗi nhóm cơ nên được tập ít nhất 2 lần mỗi tuần.',
  ],
  recomp: [
    'Tập tạ nặng dần cộng ăn đủ đạm là công thức giảm mỡ và tăng cơ cùng lúc.',
    'Chạy nhẹ 2 buổi mỗi tuần giúp tim mạch tốt mà không ảnh hưởng nhiều tới phục hồi cơ.',
    'Đừng chạy nặng ngay trước buổi tập chân, hãy để cách nhau ít nhất 6 tiếng.',
  ],
};

// Chỉ số xét nghiệm: [nhóm, mã, tên, đơn vị, thấp, cao, mức lý tưởng (tuỳ chọn)]
// Khoảng tham chiếu là giá trị phổ biến/theo phiếu của phòng khám; luôn theo kết luận của bác sĩ.
const MARKERS = [
  ['Chuyển hoá', 'uric', 'Acid uric', 'mg/dL', 3.4, 7.0],
  ['Chuyển hoá', 'glucose', 'Đường huyết đói', 'mmol/L', 3.9, 6.1],
  ['Chuyển hoá', 'hba1c', 'HbA1c', '%', null, 5.6],
  ['Mỡ máu', 'chol', 'Cholesterol toàn phần', 'mmol/L', 3.9, 5.2],
  ['Mỡ máu', 'ldl', 'LDL-C', 'mmol/L', null, 3.4],
  ['Mỡ máu', 'hdl', 'HDL-C', 'mmol/L', 1.0, null],
  ['Mỡ máu', 'tg', 'Triglyceride', 'mmol/L', 0.5, 2.3, 1.7],
  ['Gan', 'alt', 'SGPT (ALT)', 'U/L', 3, 30],
  ['Gan', 'ast', 'SGOT (AST)', 'U/L', 6, 35],
  ['Gan', 'ggt', 'GGT', 'U/L', null, 55],
  ['Thận', 'creat', 'Creatinine', 'µmol/L', 53, 115],
  ['Thận', 'urea', 'Urea', 'mmol/L', 2.5, 8.2],
  ['Tim mạch', 'sbp', 'Huyết áp tâm thu', 'mmHg', 90, 129],
  ['Tim mạch', 'dbp', 'Huyết áp tâm trương', 'mmHg', 60, 84],
  ['Tim mạch', 'hr', 'Nhịp tim lúc nghỉ', 'lần/phút', 50, 100],
  ['Huyết học', 'wbc', 'WBC (bạch cầu)', 'G/L', 4, 10],
  ['Huyết học', 'rbc', 'RBC (hồng cầu)', 'T/L', 3.8, 5.6],
  ['Huyết học', 'hgb', 'HGB (huyết sắc tố)', 'g/L', 120, 180],
  ['Huyết học', 'hct', 'HCT', 'L/L', 0.35, 0.52],
  ['Huyết học', 'mcv', 'MCV', 'fL', 80, 97],
  ['Huyết học', 'mch', 'MCH', 'pg', 26, 32],
  ['Huyết học', 'mchc', 'MCHC', 'g/L', 310, 360],
  ['Huyết học', 'plt', 'PLT (tiểu cầu)', 'G/L', 130, 400],
  ['Tầm soát', 'afp', 'AFP', 'ng/mL', null, 20],
  ['Tầm soát', 'psa', 'PSA toàn phần', 'ng/mL', null, 4],
  ['Tầm soát', 'ca724', 'CA 72-4', 'U/mL', null, 8.2],
  ['Tầm soát', 'cea', 'CEA', 'ng/mL', null, 4.7],
  ['Tầm soát', 'ca199', 'CA 19-9', 'U/mL', null, 39],
  ['Tầm soát', 'cyfra', 'Cyfra 21-1', 'ng/mL', 0.1, 3.3],
  ['Khác', 'vitd', 'Vitamin D (25-OH)', 'ng/mL', 30, 100],
].map(a => ({ g: a[0], k: a[1], n: a[2], u: a[3], lo: a[4], hi: a[5], opt: a[6] }));


/* ===== Bài tập tại nhà, yoga, pickleball (cho chương trình mẫu) ===== */
(function () {
  const X = (id, name, g, type, min, max, cue) => EXERCISES.push({ id, name, g, type, min, max, cue });
  // Mông, chân
  X('sumo-squat', 'Squat chân rộng (sumo)', 'Chân', 'bw', 12, 20, 'Hai chân rộng hơn vai, mũi chân hướng chéo ra, hạ hông, gối theo hướng mũi chân, siết mông khi đứng lên.');
  X('reverse-lunge', 'Bước chùng lùi', 'Chân', 'bw', 8, 15, 'Bước một chân ra sau, hạ gối sau gần sàn, thân thẳng. Mỗi chân tính một lần, ít áp lực lên gối hơn bước chùng tiến.');
  X('side-lunge', 'Bước chùng ngang', 'Chân', 'bw', 8, 12, 'Bước rộng sang một bên, hông ra sau, chân còn lại thẳng. Mỗi bên tính một lần.');
  X('step-up', 'Bước lên bậc hoặc ghế vững', 'Chân', 'bw', 8, 15, 'Đặt cả bàn chân lên bậc, đẩy bằng gót, đứng thẳng hông. Mỗi chân tính một lần.');
  X('wall-sit', 'Ngồi tựa tường', 'Chân', 'time', 20, 60, 'Lưng áp tường, đùi song song sàn, gối trên cổ chân. Nhập số giây.');
  X('donkey-kick', 'Đá chân ra sau (quỳ chống tay)', 'Mông', 'bw', 12, 20, 'Quỳ chống tay, bụng siết, đá gót lên trần, không võng lưng. Mỗi chân tính một lần.');
  X('fire-hydrant', 'Nâng chân sang ngang (quỳ chống tay)', 'Mông', 'bw', 12, 20, 'Giữ hông ngang, nâng gối sang bên như chó đi tiểu, siết mông ở trên cùng.');
  X('side-leg-raise', 'Nằm nghiêng nâng chân', 'Mông', 'bw', 12, 20, 'Nằm nghiêng, chân trên nâng lên chậm, mũi chân hơi chúc xuống, không xoay hông.');
  X('clamshell', 'Mở khép chân nằm nghiêng (clamshell)', 'Mông', 'bw', 12, 20, 'Nằm nghiêng, gập gối, mở gối trên như vỏ sò, hai gót chạm nhau. Có thể thêm dây kháng lực.');
  X('single-leg-bridge', 'Cầu mông một chân', 'Mông', 'bw', 8, 15, 'Nằm ngửa, một chân thẳng lên, đẩy hông lên bằng chân còn lại, siết mông. Mỗi chân tính một lần.');
  X('band-lateral-walk', 'Đi ngang với dây kháng lực', 'Mông', 'bw', 10, 20, 'Dây quanh trên gối, hạ nhẹ người, bước ngang giữ dây căng. Mỗi hướng tính một bước.');
  // Thân trên
  X('wall-pushup', 'Hít đất chống tường', 'Ngực', 'bw', 12, 25, 'Hai tay chống tường ngang vai, thân thẳng, gập khuỷu đưa ngực gần tường rồi đẩy ra. Bắt đầu nhẹ nhàng nhất.');
  X('knee-pushup', 'Hít đất quỳ gối', 'Ngực', 'bw', 8, 20, 'Quỳ gối, thân thẳng từ gối đến đầu, hạ ngực gần sàn, khuỷu khoảng 45 độ so với thân.');
  X('band-row', 'Kéo dây kháng lực (lưng)', 'Lưng', 'bw', 12, 20, 'Ngồi hoặc đứng, dây quanh vật chắc, kéo khuỷu về sau siết bả vai 1 giây rồi thả chậm. Nhập kg nếu bạn biết mức dây.');
  X('band-pull-apart', 'Kéo giãn dây trước ngực (vai sau)', 'Vai', 'bw', 12, 20, 'Hai tay cầm dây ngang ngực, kéo rộng sang hai bên, siết bả vai, tốt cho tư thế.');
  X('band-shoulder-press', 'Đẩy vai với dây kháng lực', 'Vai', 'bw', 10, 15, 'Giẫm dây dưới chân, đẩy hai tay lên cao, không ưỡn lưng.');
  X('band-curl', 'Cuốn dây kháng lực (tay trước)', 'Tay trước', 'bw', 12, 20, 'Giẫm dây, khuỷu sát thân, cuốn lên vai chậm, hạ chậm.');
  X('band-pushdown', 'Ép dây kháng lực xuống (tay sau)', 'Tay sau', 'bw', 12, 20, 'Dây móc cao, khuỷu sát thân, duỗi thẳng tay xuống và siết tay sau.');
  X('superman', 'Nằm sấp nâng người (superman)', 'Lưng', 'bw', 10, 15, 'Nằm sấp, nâng tay và chân lên cùng lúc, giữ 2 giây, cổ thẳng. Tốt cho lưng dưới.');
  X('side-plank', 'Plank nghiêng', 'Core', 'time', 20, 45, 'Chống khuỷu, thân thẳng từ đầu đến gót, hông nâng cao. Mỗi bên một lần, nhập số giây.');
  // Core
  X('dead-bug', 'Bọ chết (dead bug)', 'Core', 'bw', 8, 15, 'Nằm ngửa, tay chân thẳng lên trần, hạ tay và chân đối diện chậm, lưng dán sàn. Mỗi bên tính một lần.');
  X('bird-dog', 'Chó chim (bird dog)', 'Core', 'bw', 8, 12, 'Quỳ chống tay, duỗi tay và chân đối diện ngang thân, giữ 2 giây, hông không xoay.');
  X('bicycle-crunch', 'Gập bụng đạp xe', 'Core', 'bw', 12, 24, 'Khuỷu chạm gối đối diện chậm, không kéo cổ. Mỗi bên tính một lần.');
  X('russian-twist', 'Xoay người ngồi (Russian twist)', 'Core', 'bw', 12, 24, 'Ngồi ngả nhẹ, chân co, xoay thân sang hai bên. Có thể cầm chai nước.');
  X('mountain-climber', 'Leo núi tại chỗ', 'Core', 'time', 20, 45, 'Tư thế plank tay thẳng, kéo gối về ngực luân phiên. Chậm lại nếu mệt. Nhập số giây.');
  // Cardio nhẹ, ít tác động
  X('jumping-jack', 'Nhảy dang tay chân', 'Cardio', 'time', 30, 60, 'Nhảy nhẹ, tay chân mở khép nhịp nhàng. Giảm tác động bằng cách bước ngang thay vì nhảy.');
  X('march-high-knees', 'Đi nâng cao gối tại chỗ', 'Cardio', 'time', 30, 60, 'Nâng gối cao ngang hông, vung tay, ít tác động lên khớp. Nhập số giây.');
  X('step-touch', 'Bước chạm ngang (step touch)', 'Cardio', 'time', 30, 60, 'Bước sang hai bên nhịp nhàng, vung tay, nâng nhịp theo nhạc.');
  X('skater-hop', 'Trượt băng bước ngang', 'Cardio', 'time', 30, 45, 'Bước chéo sang hai bên như trượt băng, hạ nhẹ người. Giữ gối thẳng hàng mũi chân.');
  X('jump-rope', 'Nhảy dây', 'Cardio', 'time', 30, 90, 'Nhảy thấp, tiếp đất bằng mũi chân, cổ tay quay dây. Nhập số giây.');
  // Yoga và giãn cơ (số giây giữ)
  X('yoga-catcow', 'Mèo bò (cat-cow)', 'Dẻo dai', 'time', 40, 90, 'Quỳ chống tay, thở vào võng lưng, thở ra cong lưng, chậm theo hơi thở.');
  X('yoga-downdog', 'Chó úp mặt', 'Dẻo dai', 'time', 30, 60, 'Hông đẩy lên cao, gót hướng xuống sàn (không cần chạm), lưng thẳng, gập gối nếu đùi sau căng.');
  X('yoga-warrior2', 'Chiến binh II (mỗi bên)', 'Dẻo dai', 'time', 20, 45, 'Chân trước gập 90 độ, hai tay dang ngang, mắt nhìn tay trước. Mỗi bên một lần.');
  X('yoga-triangle', 'Tam giác (mỗi bên)', 'Dẻo dai', 'time', 20, 40, 'Hai chân rộng, nghiêng người sang một bên, tay trên chạm cao, ngực mở. Mỗi bên một lần.');
  X('yoga-chair', 'Thế ghế (utkatasana)', 'Dẻo dai', 'time', 20, 45, 'Ngồi xuống như ghế, tay giơ cao, gối không vượt mũi chân, siết bụng.');
  X('yoga-cobra', 'Rắn hổ mang', 'Dẻo dai', 'time', 20, 40, 'Nằm sấp, chống tay nâng ngực nhẹ, vai thả xa tai, không ưỡn quá sức.');
  X('yoga-pigeon', 'Bồ câu (mỗi bên)', 'Dẻo dai', 'time', 30, 60, 'Giãn cơ hông và mông, nghiêng người về trước nhẹ nhàng, dừng nếu gối đau. Mỗi bên một lần.');
  X('yoga-child', 'Thế em bé', 'Dẻo dai', 'time', 40, 90, 'Ngồi lên gót, gập người về trước, trán chạm sàn, thở sâu và thả lỏng.');
  X('yoga-bridge', 'Thế cây cầu', 'Dẻo dai', 'time', 20, 40, 'Nằm ngửa, nâng hông, vai thả lỏng trên sàn, siết mông.');
  X('yoga-tree', 'Thế cây (cân bằng, mỗi bên)', 'Dẻo dai', 'time', 20, 45, 'Đứng một chân, lòng bàn chân kia đặt lên đùi hoặc bắp chân (không đặt lên gối), tay chắp trước ngực. Mỗi bên một lần.');
  X('yoga-seated-fold', 'Gập người về trước (ngồi)', 'Dẻo dai', 'time', 30, 60, 'Ngồi duỗi chân, gập người từ hông, lưng dài, gập gối nhẹ nếu đùi sau căng.');
  X('stretch-hipflexor', 'Giãn cơ gập hông (mỗi bên)', 'Dẻo dai', 'time', 30, 45, 'Quỳ một gối, đẩy hông ra trước, thân thẳng. Mỗi bên một lần.');
  X('stretch-hamstring', 'Giãn đùi sau (mỗi bên)', 'Dẻo dai', 'time', 30, 45, 'Nằm ngửa, kéo một chân thẳng lên bằng dây hoặc khăn, giữ nhẹ nhàng. Mỗi bên một lần.');
  X('stretch-chest', 'Giãn ngực qua khung cửa', 'Dẻo dai', 'time', 30, 45, 'Tay đặt lên khung cửa ngang vai, bước người về trước, mở ngực.');
  X('yoga-savasana', 'Thả lỏng cuối buổi (savasana)', 'Dẻo dai', 'time', 60, 180, 'Nằm ngửa, thả lỏng toàn thân, thở đều chậm.');
  // Pickleball: thể lực và phòng chấn thương
  X('pb-shuffle', 'Di chuyển ngang (side shuffle)', 'Thể thao', 'time', 20, 40, 'Hạ trọng tâm, bước ngang không bắt chéo chân, tay sẵn sàng đón bóng.');
  X('pb-split-step', 'Split step (nhún chuẩn bị đón bóng)', 'Thể thao', 'time', 20, 40, 'Nhún nhẹ hai bàn chân rộng bằng vai đúng lúc đối thủ chạm bóng, rồi bước tới bóng.');
  X('pb-shadow', 'Vung vợt không bóng (forehand, backhand)', 'Thể thao', 'bw', 15, 30, 'Vung chậm đúng kỹ thuật, xoay hông và vai, kết thúc thăng bằng. Mỗi lần vung tính một lần.');
  X('pb-forearm', 'Cuốn cổ tay (cầm chai nước hoặc tạ nhẹ)', 'Tay trước', 'bw', 15, 25, 'Tỳ cẳng tay lên đùi, gập và duỗi cổ tay chậm. Giúp cẳng tay khoẻ, giảm đau khuỷu khi chơi.');
  X('pb-rotator', 'Xoay vai ngoài với dây (cuff vai)', 'Vai', 'bw', 12, 20, 'Khuỷu sát hông, gập 90 độ, xoay cẳng tay ra ngoài với dây nhẹ. Bảo vệ vai khi đánh bóng.');
  X('pb-lunge-reach', 'Bước chùng với tay (với bóng)', 'Chân', 'bw', 8, 12, 'Bước chùng ra trước, tay với về phía trước như đỡ bóng thấp, giữ lưng thẳng. Mỗi chân tính một lần.');
  X('pb-ankle-hops', 'Nhún cổ chân (ankle hops)', 'Bắp chân', 'time', 20, 30, 'Nhún thấp bằng cổ chân, gối gần như thẳng, tiếp đất nhẹ. Tăng độ vững cổ chân.');
})();

// Thêm các loại cardio khác (đặt sau mục 'Khác' để không đổi vị trí cũ)
CARDIO_TYPES.push({ id: 'pickle', name: 'Pickleball', met: 5.5 }, { id: 'yoga', name: 'Yoga', met: 3 }, { id: 'dance', name: 'Aerobic, nhảy', met: 6.5 }, { id: 'badminton', name: 'Cầu lông', met: 5.5 }, { id: 'swim', name: 'Bơi', met: 7 });

// Chương trình mẫu: chọn khi mở app lần đầu hoặc thêm sau ở tab Tập
const PACKS = [
  { id: 'home', icon: '🏠', name: 'Tại nhà: săn chắc, giảm mỡ', desc: 'Mông và đùi, thân trên với dây kháng lực, core, toàn thân nhanh. Ít dụng cụ.', routines: [
    { id: 'w-glutes', name: 'Mông và đùi tại nhà', sub: 'Squat, bước chùng, cầu mông · khoảng 35 phút', main: 1, ex: [{ id: 'squat-bw', sets: 3 }, { id: 'sumo-squat', sets: 3 }, { id: 'reverse-lunge', sets: 3 }, { id: 'glute-bridge', sets: 3 }, { id: 'donkey-kick', sets: 2 }, { id: 'side-leg-raise', sets: 2 }, { id: 'calf-raise', sets: 2 }] },
    { id: 'w-upper', name: 'Thân trên và tay', sub: 'Hít đất quỳ gối, dây kháng lực · khoảng 30 phút', main: 1, ex: [{ id: 'knee-pushup', sets: 3 }, { id: 'band-row', sets: 3 }, { id: 'band-pull-apart', sets: 3 }, { id: 'band-curl', sets: 2 }, { id: 'band-pushdown', sets: 2 }, { id: 'superman', sets: 2 }] },
    { id: 'w-core', name: 'Core và dáng thẳng', sub: 'Plank, bọ chết, chó chim · khoảng 25 phút', main: 1, ex: [{ id: 'plank', sets: 3 }, { id: 'dead-bug', sets: 3 }, { id: 'bird-dog', sets: 3 }, { id: 'bicycle-crunch', sets: 3 }, { id: 'side-plank', sets: 2 }, { id: 'superman', sets: 2 }] },
    { id: 'w-full', name: 'Toàn thân nhanh 30 phút', sub: 'Khi ít thời gian', ex: [{ id: 'squat-bw', sets: 3 }, { id: 'knee-pushup', sets: 3 }, { id: 'glute-bridge', sets: 3 }, { id: 'band-row', sets: 3 }, { id: 'dead-bug', sets: 2 }, { id: 'plank', sets: 2 }] },
  ] },
  { id: 'yoga', icon: '🧘', name: 'Yoga dẻo dai', desc: 'Một buổi yoga khoảng 25 phút và một buổi giãn cơ ngắn sau tập.', routines: [
    { id: 'w-yoga', name: 'Yoga dẻo dai 25 phút', sub: 'Mèo bò, chó úp mặt, chiến binh, bồ câu, thả lỏng', ex: [{ id: 'yoga-catcow', sets: 1 }, { id: 'yoga-downdog', sets: 2 }, { id: 'yoga-warrior2', sets: 2 }, { id: 'yoga-triangle', sets: 2 }, { id: 'yoga-chair', sets: 2 }, { id: 'yoga-cobra', sets: 2 }, { id: 'yoga-pigeon', sets: 2 }, { id: 'yoga-bridge', sets: 2 }, { id: 'yoga-child', sets: 1 }, { id: 'yoga-savasana', sets: 1 }] },
    { id: 'w-stretch', name: 'Giãn cơ sau tập 10 phút', sub: 'Hông, đùi sau, ngực, lưng', ex: [{ id: 'stretch-hipflexor', sets: 2 }, { id: 'stretch-hamstring', sets: 2 }, { id: 'stretch-chest', sets: 2 }, { id: 'yoga-seated-fold', sets: 1 }, { id: 'yoga-child', sets: 1 }] },
  ] },
  { id: 'pickle', icon: '🏓', name: 'Thể lực cho pickleball', desc: 'Di chuyển, bước chùng, cổ chân và vai để chơi tốt hơn và ít chấn thương.', routines: [
    { id: 'w-pickle', name: 'Thể lực pickleball', sub: 'Di chuyển ngang, split step, vai, cổ chân · khoảng 30 phút', ex: [{ id: 'pb-shuffle', sets: 3 }, { id: 'pb-split-step', sets: 3 }, { id: 'pb-lunge-reach', sets: 3 }, { id: 'pb-shadow', sets: 3 }, { id: 'pb-rotator', sets: 2 }, { id: 'pb-forearm', sets: 2 }, { id: 'pb-ankle-hops', sets: 2 }, { id: 'single-leg-bridge', sets: 2 }] },
  ] },
  { id: 'cardio', icon: '🏃', name: 'Cardio nhẹ tại nhà', desc: 'Buổi cardio ít tác động lên khớp, hợp để đốt mỡ và tăng sức bền.', routines: [
    { id: 'w-cardio', name: 'Cardio nhẹ tại nhà', sub: 'Mỗi bài 40 giây, nghỉ 20 giây · khoảng 25 phút', ex: [{ id: 'march-high-knees', sets: 3 }, { id: 'step-touch', sets: 3 }, { id: 'jumping-jack', sets: 3 }, { id: 'skater-hop', sets: 3 }, { id: 'mountain-climber', sets: 3 }, { id: 'jump-rope', sets: 2 }] },
  ] },
  { id: 'weights', icon: '🏋️', name: 'Tạ và máy: Đẩy, Kéo, Chân', desc: 'Bộ mặc định cho người có dàn tập đa năng hoặc tạ đơn.', routines: DEFAULT_ROUTINES },
];

// Khoảng tham chiếu khác theo giới (nữ). Luôn theo phiếu và kết luận của bác sĩ.
const MARKER_F = { uric: { lo: 2.4, hi: 6.0 }, creat: { lo: 44, hi: 97 }, hgb: { lo: 115, hi: 150 }, rbc: { lo: 3.8, hi: 5.2 }, hct: { lo: 0.35, hi: 0.47 }, ggt: { hi: 36 }, alt: { hi: 33 }, ast: { hi: 32 }, hdl: { lo: 1.3 }, ferritin: { lo: 15, hi: 150 } };
const MARKER_ONLY = { psa: 'm', ca153: 'f', ca125: 'f' };
MARKERS.push(
  { g: 'Tầm soát', k: 'ca153', n: 'CA 15-3', u: 'U/mL', lo: null, hi: 30 },
  { g: 'Tầm soát', k: 'ca125', n: 'CA 125', u: 'U/mL', lo: null, hi: 35 },
  { g: 'Khác', k: 'ferritin', n: 'Ferritin', u: 'ng/mL', lo: 30, hi: 400 },
  { g: 'Khác', k: 'tsh', n: 'TSH (tuyến giáp)', u: 'mIU/L', lo: 0.4, hi: 4.0 },
);


/* ===== Thành phần cơ thể: phân loại kiểu Zepp Life =====
   edges: các mốc giữa các nhóm. edges_m: mặc định lấy từ thanh màu trong ảnh Zepp Life của người dùng nam (38 tuổi, 1/12/2026).
   Zepp tính ngưỡng theo giới, tuổi, chiều cao; app cho chỉnh lại ngưỡng theo thanh màu của từng người. */
const BAND_DEF = {
  bmi:    { n: 'BMI', labels: ['Thấp', 'Tiêu chuẩn', 'Cao', 'Rất cao'], colors: ['#3B82F6', '#84CC16', '#F59E0B', '#EF4444'], good: [1], edges: [18.5, 25, 30] },
  fat:    { n: 'Mỡ cơ thể (%)', labels: ['Rất thấp', 'Thấp', 'Tiêu chuẩn', 'Hơi cao', 'Cao'], colors: ['#1D4ED8', '#60A5FA', '#84CC16', '#F59E0B', '#EF4444'], good: [2], edges_m: [12, 18, 23, 28] },
  water:  { n: 'Lượng nước (%)', labels: ['Không đủ', 'Tiêu chuẩn', 'Tốt'], colors: ['#EF4444', '#84CC16', '#3B82F6'], good: [1, 2], edges_m: [55, 65.1] },
  visc:   { n: 'Mỡ nội tạng', labels: ['Tiêu chuẩn', 'Cao', 'Rất cao'], colors: ['#84CC16', '#F59E0B', '#EF4444'], good: [0], edges: [10, 15] },
  bone:   { n: 'Khối lượng xương (kg)', labels: ['Không đủ', 'Bình thường', 'Tốt'], colors: ['#EF4444', '#84CC16', '#3B82F6'], good: [1, 2], edges_m: [2.9, 4.1] },
  muscle: { n: 'Cơ bắp (kg)', labels: ['Thấp', 'Tiêu chuẩn', 'Tốt'], colors: ['#EF4444', '#84CC16', '#3B82F6'], good: [1, 2] },
  prot:   { n: 'Protein (%)', labels: ['Thấp', 'Tiêu chuẩn', 'Tốt'], colors: ['#EF4444', '#84CC16', '#3B82F6'], good: [1, 2] },
};
const BC_FIELDS = [
  ['fat', 'Mỡ cơ thể', '%', 3, 60], ['water', 'Lượng nước', '%', 30, 80], ['muscle', 'Cơ bắp', 'kg', 10, 100], ['bone', 'Khối lượng xương', 'kg', 0.5, 8],
  ['prot', 'Protein', '%', 5, 40], ['visc', 'Mỡ nội tạng', '', 1, 59], ['bmr', 'Trao đổi chất cơ bản (BMR)', 'kcal', 500, 4000], ['bage', 'Tuổi cơ thể', 'tuổi', 10, 90], ['score', 'Điểm cơ thể', '', 0, 100],
];
