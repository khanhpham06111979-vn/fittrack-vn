/* Lịch hoạt động, nhóm cơ đã tập, xuất CSV. Chỉ định nghĩa hàm; dùng biến toàn cục của app.js khi gọi. */
const MUSX = ['Ngực', 'Lưng', 'Vai', 'Tay trước', 'Tay sau', 'Core', 'Chân', 'Mông', 'Bắp chân'];

function vHeat() {
  const W = 13, ws = weekStart(Date.now()), start = ws - (W - 1) * 7 * 864e5, lv = {}, tip = {};
  S.sessions.forEach(s => { const k = dk(s.date); lv[k] = (lv[k] || 0) | 1; tip[k] = (tip[k] || '') + ' tạ'; });
  S.cardio.forEach(c => { const k = dk(c.date); lv[k] = (lv[k] || 0) | 2; tip[k] = (tip[k] || '') + ' ' + ({ run: 'chạy', walk: 'đi bộ', cycle: 'đạp xe' }[c.type] || 'cardio'); });
  const now = Date.now(); let cells = '', act = 0;
  for (let c = 0; c < W; c++) for (let r = 0; r < 7; r++) {
    const t = new Date(start + (c * 7 + r) * 864e5); t.setHours(12); const k = dk(t.getTime()), v = lv[k] || 0, fut = t.getTime() > now;
    if (v) act++;
    cells += `<i class="hm h${fut ? 'f' : v}" title="${k}${tip[k] ? ':' + tip[k] : ''}" style="grid-column:${c + 1};grid-row:${r + 1}"></i>`;
  }
  const days = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'].map((d, i) => `<span style="grid-row:${i + 1}">${i % 2 ? '' : d}</span>`).join('');
  return `<h2>Lịch hoạt động 13 tuần</h2><div class="card"><div class="hmw"><div class="hmd">${days}</div><div class="hmg">${cells}</div></div>
  <div class="hml"><span class="hm h0"></span> Nghỉ <span class="hm h1"></span> Tạ <span class="hm h2"></span> Cardio <span class="hm h3"></span> Cả hai</div>
  <div class="sub mt">${act} ngày có hoạt động trong 13 tuần qua. Mỗi ô là một ngày, cột cuối là tuần này.</div></div>`;
}

function muscleSets(days) {
  const from = Date.now() - days * 864e5, m = {};
  S.sessions.filter(s => s.date >= from).forEach(s => s.exs.forEach(e => { const g = exOf(e.id).g; if (!MUSX.includes(g)) return; m[g] = (m[g] || 0) + e.sets.length; }));
  return m;
}
function vMuscle() {
  if (!S.sessions.length) return '';
  const w = muscleSets(7), mo = muscleSets(28), goal = 10;
  const rows = MUSX.map(g => { const n = w[g] || 0, pc = Math.min(100, n / goal * 100); return `<div class="mrow"><span class="mn">${g}</span><div class="bar"><i style="width:${pc}%"></i></div><b>${n}</b></div>`; }).join('');
  const miss = MUSX.filter(g => !(w[g] || 0) && (mo[g] || 0)), none = MUSX.filter(g => !(mo[g] || 0));
  const hint = (miss.length ? `Tuần này chưa tập: <b>${miss.join(', ')}</b> (4 tuần qua có tập).` : 'Tuần này các nhóm cơ chính đều đã được tập.') + (none.length ? ` Chưa có dữ liệu 4 tuần qua: ${none.join(', ')}.` : '');
  return `<h2>Nhóm cơ đã tập (số hiệp, 7 ngày)</h2><div class="card">${rows}<div class="sub mt">${hint}</div><div class="sub">Mốc tham khảo chung: khoảng 10 hiệp mỗi nhóm cơ mỗi tuần. Hợp với từng người khác nhau, hãy theo giáo án của bạn.</div></div>`;
}

const XA = {
  csv() {
    const q = v => { v = String(v == null ? '' : v); return /[",\n]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v; }, L = [['Loại', 'Ngày', 'Buổi/Bài', 'Nhóm cơ', 'Hiệp', 'Tạ (kg)', 'Số lần', 'Km', 'Phút', 'Bước'].join(',')];
    S.sessions.filter(s => !s.demo).forEach(s => s.exs.forEach(e => { const ex = exOf(e.id); e.sets.forEach((z, i) => L.push(['Tạ', dk(s.date), s.name + ' / ' + ex.name, MUSX.includes(ex.g) ? ex.g : '', i + 1, z.w, z.r, '', '', ''].map(q).join(','))); }));
    S.cardio.filter(c => !c.demo).forEach(c => L.push(['Cardio', dk(c.date), ({ run: 'Chạy', walk: 'Đi bộ', cycle: 'Đạp xe' }[c.type] || c.type), '', '', '', '', c.km || '', c.min || '', c.steps || ''].map(q).join(',')));
    S.body.filter(b => !b.demo).forEach(b => L.push(['Cân nặng', dk(b.date), '', '', '', b.weight || '', '', '', '', ''].map(q).join(',')));
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob(['﻿' + L.join('\n')], { type: 'text/csv;charset=utf-8' })); a.download = 'my-gym-home-' + dk() + '.csv'; a.click(); toast('Đã xuất ' + (L.length - 1) + ' dòng');
  }
};
