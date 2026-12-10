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

/* ---------- Máy tính tạ (1RM, % tạ, khởi động) ---------- */
const TC = { w: '', r: '', bar: '' };
const tcRound = x => Math.round(x / 2.5) * 2.5;
function tcOut() {
  const w = num(TC.w), r = Math.round(num(TC.r)); if (!(w > 0) || !(r >= 1) || r > 30) return '<div class="sub">Nhập mức tạ và số lần làm được để xem kết quả.</div>';
  const rm = r === 1 ? w : e1rm(w, r), bar = num(TC.bar);
  const pct = [[95, 2], [90, 3], [85, 5], [80, 7], [75, 9], [70, 11], [60, 15], [50, 20]].map(([p, n]) => `<tr><td>${p}%</td><td><b>${tcRound(rm * p / 100)} kg</b></td><td>khoảng ${n} lần</td></tr>`).join('');
  const wu = [[0.4, 10], [0.6, 5], [0.8, 3], [0.9, 1]].map(([p, n]) => `<tr><td>${Math.round(p * 100)}%</td><td><b>${tcRound(w * p)} kg</b> × ${n}</td><td>${bar > 0 && w * p > bar ? 'mỗi bên ' + round((tcRound(w * p) - bar) / 2, 2) + ' kg đĩa' : ''}</td></tr>`).join('');
  return `<div class="grid2"><div class="stat"><b>${round(rm, 1)} kg</b><span>1RM ước tính</span></div><div class="stat"><b>${tcRound(rm * .8)} kg</b><span>Tạ 80% (khoảng 7 lần)</span></div></div>
  <h2>Bảng % tạ</h2><div class="card"><table class="tct">${pct}</table></div>
  <h2>Hiệp khởi động trước set ${w} kg</h2><div class="card"><table class="tct">${wu}</table><div class="sub mt">Nghỉ 30–60 giây giữa các hiệp khởi động. Số liệu là ước tính theo công thức Epley, chỉ để tham khảo. Với tạ đơn, chọn mức tạ gần nhất bộ của bạn có.</div></div>`;
}
function vTools() {
  return `${head('Máy tính tạ', '#/train')}<div class="card"><div class="grid3"><div><label>Tạ (kg)</label><input inputmode="decimal" data-tc="w" value="${esc(TC.w)}" placeholder="40"></div><div><label>Số lần</label><input inputmode="numeric" data-tc="r" value="${esc(TC.r)}" placeholder="8"></div><div><label>Đòn (kg)</label><input inputmode="decimal" data-tc="bar" value="${esc(TC.bar)}" placeholder="0"></div></div>
  <div class="sub mt">Nhập mức tạ và số lần bạn làm được (ví dụ 40 kg × 8). Điền khối lượng đòn nếu dùng tạ đòn để biết mỗi bên cần bao nhiêu đĩa.</div></div><div id="tc-out">${tcOut()}</div>`;
}
document.addEventListener('input', e => { const el = e.target; if (!el.dataset || !el.dataset.tc) return; TC[el.dataset.tc] = el.value; const o = document.getElementById('tc-out'); if (o) o.innerHTML = tcOut(); });

/* ---------- Kỷ lục theo số lần ---------- */
function vRepPR(id) {
  if (!id) return ''; const ex = exOf(id); if (ex.type === 'time') return '';
  const sets = S.sessions.flatMap(s => s.exs.filter(e => e.id === id).flatMap(e => e.sets.map(z => ({ ...z, d: s.date })))).filter(z => z.w > 0 && z.r > 0);
  if (!sets.length) return '';
  const rows = [1, 2, 3, 5, 8, 10, 12, 15].map(n => { const c = sets.filter(z => z.r >= n); if (!c.length) return ''; const b = c.reduce((a, z) => z.w > a.w || (z.w === a.w && z.d < a.d) ? z : a, c[0]); return `<tr><td>${n} lần</td><td><b>${b.w} kg</b>${b.r > n ? ` <span class="sub">(làm được ${b.r})</span>` : ''}</td><td class="sub">${fmtD(b.d)}</td></tr>`; }).join('');
  return `<div class="sub mt">Kỷ lục theo số lần (mức tạ nặng nhất làm được ít nhất bấy nhiêu lần)</div><table class="tct">${rows}</table>`;
}

/* ---------- Tổng kết tháng (ảnh chia sẻ) ---------- */
function recapData(y, m) {
  const a = new Date(y, m, 1).getTime(), b = new Date(y, m + 1, 1).getTime(), o = { ...clAgg(a, b), s: S.sessions.filter(s => !s.demo && s.date >= a && s.date < b).length }, vol = {}, best = {}, prior = {};
  S.sessions.filter(s => !s.demo).forEach(s => s.exs.forEach(e => { const ex = exOf(e.id); if (ex.type === 'time') return; e.sets.forEach(z => {
    const v = e1rm(z.w, z.r);
    if (s.date >= a && s.date < b) { vol[e.id] = (vol[e.id] || 0) + z.w * z.r; best[e.id] = Math.max(best[e.id] || 0, v); } else if (s.date < a) prior[e.id] = Math.max(prior[e.id] || 0, v); }); }));
  const top = Object.entries(vol).sort((p, q) => q[1] - p[1])[0], prs = Object.keys(best).filter(id => prior[id] && best[id] > prior[id] + 0.01).length;
  const bw = S.body.filter(x => !x.demo && x.weight && x.date >= a && x.date < b).sort((p, q) => p.date - q.date), dw = bw.length > 1 ? round(bw[bw.length - 1].weight - bw[0].weight, 1) : null;
  return { y, m, o, top: top ? exOf(top[0]).name : '', prs, dw };
}
function recapCanvas(d) {
  const c = document.createElement('canvas'); c.width = 1080; c.height = 1350; const x = c.getContext('2d'), ac = S.profile.accent || '#B7E21E';
  const g = x.createLinearGradient(0, 0, 1080, 1350); g.addColorStop(0, '#0f1115'); g.addColorStop(1, '#1c2330'); x.fillStyle = g; x.fillRect(0, 0, 1080, 1350);
  x.fillStyle = ac; x.fillRect(0, 0, 1080, 16);
  const T = (t, px, py, sz, col, w = 'bold', al = 'left') => { x.font = `${w} ${sz}px system-ui,-apple-system,"Segoe UI",Roboto,sans-serif`; x.fillStyle = col; x.textAlign = al; x.fillText(t, px, py); };
  const who = (typeof CL !== 'undefined' && CL.nick) || (S.profile.name || '').trim() || 'Thành viên My Gym Home';
  T('MY GYM HOME', 70, 120, 40, ac); T('Tổng kết tháng ' + (d.m + 1) + '/' + d.y, 70, 230, 76, '#fff'); T(who.slice(0, 28), 70, 300, 44, '#9aa6b8', 'normal');
  const o = d.o, tile = (i, ico, val, lab) => { const px = 70 + (i % 2) * 480, py = 350 + Math.floor(i / 2) * 250; x.fillStyle = '#ffffff12'; x.beginPath(); x.roundRect(px, py, 460, 226, 32); x.fill(); T(ico, px + 36, py + 76, 48, '#fff', 'normal'); T(String(val), px + 36, py + 154, 64, ac); T(lab, px + 36, py + 202, 30, '#9aa6b8', 'normal'); };
  tile(0, '🏋️', o.s, 'buổi tập tạ'); tile(1, '🏗️', o.v >= 1000 ? round(o.v / 1000, 1).toLocaleString('vi-VN') + ' tấn' : o.v + ' kg', 'khối lượng tạ');
  tile(2, '🏃', round(o.km, 1).toLocaleString('vi-VN') + ' km', 'đi bộ, chạy, đạp xe'); tile(3, '👟', o.st.toLocaleString('vi-VN'), 'bước chân');
  tile(4, '📅', (o.d || 0) + ' ngày', 'ngày có hoạt động'); tile(5, '🏆', d.prs, 'bài đạt kỷ lục mới');
  const fit = (t, mx, sz) => { x.font = `normal ${sz}px system-ui,sans-serif`; while (t.length > 4 && x.measureText(t).width > mx) t = t.slice(0, -2); return t; };
  let y = 1140; if (d.top) { const nm = d.top.replace(/\s*\(.*$/, ''); T('Bài nhiều nhất:', 70, y, 32, '#9aa6b8', 'normal'); const f = fit(nm, 940, 40); T(f + (f.length < nm.length ? '…' : ''), 70, y + 52, 40, '#fff', 'normal'); y += 100; }
  if (d.dw !== null) T((d.dw > 0 ? '+' : '') + String(d.dw).replace('.', ',') + ' kg cân nặng trong tháng', 70, y - (d.top ? 0 : 52) + 0, 36, '#fff', 'normal');
  T('Tập luyện mỗi ngày, tiến bộ mỗi tháng', 70, 1326, 28, '#9aa6b8', 'normal'); return c;
}
let RC = null;
function recapOpen(off) {
  const n = new Date(), t = new Date(n.getFullYear(), n.getMonth() - off, 1), d = recapData(t.getFullYear(), t.getMonth()); RC = d;
  modal(`<h3>Tổng kết tháng ${d.m + 1}/${d.y}</h3><img alt="Thẻ tổng kết tháng" style="width:100%;border-radius:14px" src="${recapCanvas(d).toDataURL('image/png')}"><div class="grid2 mt"><button class="btn ${off ? '' : 'on'}" data-a="rcOpen" data-o="0">Tháng này</button><button class="btn ${off ? 'on' : ''}" data-a="rcOpen" data-o="1">Tháng trước</button></div><button class="btn pri block mt" data-a="rcShare">📤 Chia sẻ / tải ảnh</button><button class="btn block mt" data-a="closeModal">Đóng</button>`);
}
XA.rcOpen = el => recapOpen(+(el && el.dataset ? el.dataset.o : 0) || 0);
XA.rcShare = async function () {
  if (!RC) return; const c = recapCanvas(RC), blob = await new Promise(r => c.toBlob(r, 'image/png')); if (!blob) return toast('Không tạo được ảnh');
  const f = new File([blob], 'my-gym-home-tong-ket-thang.png', { type: 'image/png' });
  if (navigator.canShare && navigator.canShare({ files: [f] })) { try { await navigator.share({ files: [f], title: 'Tổng kết tháng My Gym Home' }); return; } catch (e) { if (e.name === 'AbortError') return; } }
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = f.name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); toast('Đã tải ảnh về máy');
};
