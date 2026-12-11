/* Hỏi nhanh thời tiết bằng giọng nói và đọc câu trả lời (giọng nam trầm nếu máy có). Dùng WXP/wxFetch trong widgets.js. */
const VCK = 'mgh-vc-v1';
const vcUA = navigator.userAgent, vcOS = /iPad|iPhone|iPod/.test(vcUA) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1) ? 'ios' : /Android/.test(vcUA) ? 'android' : /Mac/.test(vcUA) ? 'mac' : /Win/.test(vcUA) ? 'win' : 'khac';
const vcBr = /coc_coc_browser/i.test(vcUA) ? 'coccoc' : /SamsungBrowser/i.test(vcUA) ? 'samsung' : /Edg\//.test(vcUA) || /EdgA|EdgiOS/.test(vcUA) ? 'edge' : /Firefox|FxiOS/i.test(vcUA) ? 'firefox' : /OPR\/|Opera/i.test(vcUA) ? 'opera' : /Chrome|CriOS/i.test(vcUA) ? 'chrome' : /Safari/i.test(vcUA) ? 'safari' : 'khac';
const vcBrName = { coccoc: 'Cốc Cốc', samsung: 'Samsung Internet', edge: 'Edge', firefox: 'Firefox', opera: 'Opera', chrome: 'Chrome', safari: 'Safari', khac: 'trình duyệt này' }[vcBr] + { ios: ' trên iPhone/iPad', android: ' trên Android', mac: ' trên Mac', win: ' trên Windows', khac: '' }[vcOS];
const vcKey = vcBr + '-' + vcOS;
// Giọng Edge "Natural" và giọng Google qua mạng thường bỏ qua độ trầm; Safari/iOS thường chịu độ trầm.
let VC = { speak: true, by: {} };
try { const o = JSON.parse(localStorage.getItem(VCK) || '{}'); VC = { speak: o.speak !== false, by: o.by || {} }; if (o.voice !== undefined && !VC.by[vcKey]) VC.by[vcKey] = { voice: o.voice || '', pitch: o.pitch || 0.6, rate: o.rate || 0.95 }; } catch (e) { }
const vcCfg = () => VC.by[vcKey] = VC.by[vcKey] || { voice: '', pitch: vcOS === 'ios' || vcBr === 'safari' ? 0.55 : 0.6, rate: 0.95, online: 'auto' };
const vcSave = () => { try { localStorage.setItem(VCK, JSON.stringify(VC)); } catch (e) { } };
const vcNorm = s => String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd').replace(/[^a-z0-9 ]+/g, ' ').replace(/\s+/g, ' ').trim();
const VC_PLACES = [
  ['dong nam bo', ['hcm'], 'Đông Nam Bộ'], ['tay nam bo', ['ct', 'cm'], 'Tây Nam Bộ'], ['mien tay', ['ct', 'cm'], 'miền Tây'], ['bac trung bo', ['vinh', 'hue'], 'Bắc Trung Bộ'], ['nam trung bo', ['dn', 'qn', 'nt'], 'Nam Trung Bộ'],
  ['dong bang bac bo', ['hn', 'hp'], 'đồng bằng Bắc Bộ'], ['tay nguyen', ['bmt'], 'Tây Nguyên'], ['tay bac', ['dbp'], 'Tây Bắc'], ['dong bac', ['ls'], 'Đông Bắc'],
  ['mien bac', ['dbp', 'ls', 'hn', 'hp'], 'miền Bắc'], ['bac bo', ['dbp', 'ls', 'hn', 'hp'], 'Bắc Bộ'], ['mien trung', ['vinh', 'hue', 'dn', 'qn', 'nt'], 'miền Trung'], ['trung bo', ['vinh', 'hue', 'dn', 'qn', 'nt'], 'Trung Bộ'],
  ['mien nam', ['hcm', 'ct', 'cm'], 'miền Nam'], ['nam bo', ['hcm', 'ct', 'cm'], 'Nam Bộ'], ['ca nuoc', null, 'cả nước'], ['toan quoc', null, 'cả nước'], ['ca ba mien', null, 'cả nước'],
  ['ha noi', ['hn']], ['hanoi', ['hn']], ['thu do', ['hn']], ['hai phong', ['hp']], ['dien bien', ['dbp']], ['lang son', ['ls']], ['vinh', ['vinh']], ['nghe an', ['vinh']], ['hue', ['hue']], ['thua thien', ['hue']],
  ['da nang', ['dn']], ['quang nam', ['dn']], ['quy nhon', ['qn']], ['binh dinh', ['qn']], ['nha trang', ['nt']], ['khanh hoa', ['nt']], ['buon ma thuot', ['bmt']], ['dak lak', ['bmt']], ['dac lac', ['bmt']],
  ['thanh pho ho chi minh', ['hcm']], ['ho chi minh', ['hcm']], ['thanh pho ho chi', ['hcm']], ['sai gon', ['hcm']], ['saigon', ['hcm']], ['tp hcm', ['hcm']], ['tphcm', ['hcm']], ['hcm', ['hcm']], ['can tho', ['ct']], ['ca mau', ['cm']]
].sort((a, b) => b[0].length - a[0].length);

function vcLev(a, b) { const m = a.length, n = b.length; if (!m) return n; const d = Array.from({ length: m + 1 }, (_, i) => [i]); for (let j = 1; j <= n; j++) d[0][j] = j; for (let i = 1; i <= m; i++) for (let j = 1; j <= n; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); return d[m][n]; }
function vcFuzzy(t) {
  const w = t.trim().split(' '); let best = null;
  for (const p of VC_PLACES) { if (p[0].length < 6) continue; const k = p[0].split(' ').length, tol = Math.max(1, Math.floor(p[0].length * 0.2)); for (let i = 0; i + k <= w.length; i++) { const seg = w.slice(i, i + k).join(' '), d = vcLev(seg, p[0]); if (d <= tol && (!best || d < best.d)) best = { d, p, seg }; } }
  return best;
}
function vcParse(text) {
  let t = ' ' + vcNorm(text) + ' ', out = { ids: null, label: '', day: 0, topic: '', here: false };
  for (const p of VC_PLACES) if (t.includes(' ' + p[0] + ' ')) { out.ids = p[1] || WX_CITIES.map(c => c.id); out.label = p[2] || ''; t = t.replace(' ' + p[0] + ' ', ' '); break; }
  if (!out.ids) { const f = vcFuzzy(t); if (f) { out.ids = f.p[1] || WX_CITIES.map(c => c.id); out.label = f.p[2] || ''; t = t.replace(' ' + f.seg + ' ', ' '); } }
  if (/ ngay kia | ngay mot | hai ngay nua /.test(t)) out.day = 2; else if (/ ngay mai | mai /.test(t)) out.day = 1;
  if (/ mua /.test(t)) out.topic = 'rain'; else if (/ nang | uv /.test(t)) out.topic = 'sun'; else if (/ tap | chay bo | di bo | ra ngoai /.test(t)) out.topic = 'train';
  return out;
}
function vcDay(c, k) {
  const w = (WXP.data || {})[c.id]; if (!w) return null; if (k === 0) return { cur: true, t: w.t, f: w.f, h: w.h, w: w.w, c: w.c, ...(w.d[0] || {}), day: w.day, raw: w };
  const x = (w.d || [])[k]; return x ? { cur: false, ...x } : null;
}
const vcDeg = v => r0(v);
function vcOne(c, k, topic) {
  const x = vcDay(c, k); if (!x) return c.n + ': chưa có dữ liệu.';
  const when = ['hôm nay', 'ngày mai', 'ngày kia'][k] || 'hôm nay', desc = WX_DESC(x.c).toLowerCase();
  if (topic === 'rain') { const p = vcDeg(x.p); return `Khả năng mưa ở ${c.n} ${when} là ${p} phần trăm, ${x.p >= 60 ? 'nên mang ô hoặc áo mưa.' : x.p >= 30 ? 'có thể có mưa rào, nên mang theo áo mưa.' : 'ít khả năng có mưa.'}`; }
  if (topic === 'sun') return `Chỉ số UV ở ${c.n} ${when} là ${vcDeg(x.uv)}, ${x.uv >= 8 ? 'rất cao, nên tránh nắng giữa trưa và che chắn kỹ.' : x.uv >= 6 ? 'cao, nên bôi kem chống nắng.' : 'ở mức vừa phải.'} Cao nhất ${vcDeg(x.hi)} độ.`;
  if (k === 0) {
    const adv = wxAdvice(x.raw), tail = topic === 'train' && adv ? ' ' + adv[1] : '';
    return `${c.n} hiện ${vcDeg(x.t)} độ, ${desc}. Cảm giác như ${vcDeg(x.f)} độ. Độ ẩm ${vcDeg(x.h)} phần trăm, gió ${vcDeg(x.w)} ki-lô-mét một giờ. Hôm nay cao nhất ${vcDeg(x.hi)} độ, thấp nhất ${vcDeg(x.lo)} độ, khả năng mưa ${vcDeg(x.p)} phần trăm.${topic === 'train' ? tail : adv ? ' ' + adv[1] : ''}`;
  }
  return `${c.n} ${when}: ${desc}, từ ${vcDeg(x.lo)} đến ${vcDeg(x.hi)} độ, khả năng mưa ${vcDeg(x.p)} phần trăm, chỉ số UV ${vcDeg(x.uv)}.`;
}
function vcAnswer(text) {
  const q = vcParse(text), D = WXP.data; if (!D) return 'Chưa tải được dữ liệu thời tiết. Hãy kiểm tra kết nối mạng rồi hỏi lại.';
  const all = wxCities(); let ids = q.ids, note = '';
  if (!ids) { ids = [WXP.city]; note = ''; }
  const cs = ids.map(id => all.find(c => c.id === id)).filter(c => c && D[c.id]);
  if (!cs.length) return 'Chưa có dữ liệu cho khu vực này.';
  if (cs.length === 1) return note + vcOne(cs[0], q.day, q.topic);
  const when = ['hôm nay', 'ngày mai', 'ngày kia'][q.day], rows = cs.map(c => { const x = vcDay(c, q.day); return x ? { c, x } : null; }).filter(Boolean);
  const head = `Thời tiết ${q.label || 'các khu vực'} ${when}: `;
  if (q.topic === 'rain') { const m = [...rows].sort((a, b) => b.x.p - a.x.p), top = m[0]; return head.replace('Thời tiết', 'Khả năng mưa').replace(': ', ': ') + rows.map(r => `${r.c.n} ${vcDeg(r.x.p)} phần trăm`).join(', ') + `. Mưa nhiều nhất ở ${top.c.n}.`; }
  const body = rows.map(r => q.day === 0 ? `${r.c.n} ${vcDeg(r.x.t)} độ, ${WX_DESC(r.x.c).toLowerCase()}` : `${r.c.n} ${vcDeg(r.x.lo)} đến ${vcDeg(r.x.hi)} độ, ${WX_DESC(r.x.c).toLowerCase()}`).join('; ');
  const wet = rows.filter(r => r.x.p >= 60).map(r => r.c.n);
  return head + body + '.' + (wet.length ? ` Khả năng mưa cao ở ${wet.join(', ')}.` : ' Nhìn chung ít mưa.');
}

/* --- Đọc to --- */
const vcSyn = () => window.speechSynthesis || null;
function vcVoices() { const s = vcSyn(); return s ? s.getVoices().filter(v => /^vi/i.test(v.lang)) : []; }
const vcFem = v => /hoai|my\b|linh|mai|lan|huong|female|woman|thu|ngoc|ha\b|an\b/i.test(v.name), vcMale = v => /nam|male|minh|duc|khoi|tuan|quan|hung|man\b/i.test(v.name);
const vcTag = v => (vcMale(v) && !vcFem(v) ? 'nam' : vcFem(v) && !vcMale(v) ? 'nữ' : 'chưa rõ') + (v.localService === false ? ', qua mạng' : '');
function vcPick() {
  const vs = vcVoices(); if (!vs.length) return null; const mine = vs.find(v => v.name === vcCfg().voice); if (mine) return mine;
  const sc = v => (/nam|male|minh|duc|khoi|tuan|quan|hung|nguyen|man/i.test(v.name) ? 3 : 0) - (/hoai|my\b|linh|mai|lan|huong|female|woman|thu|ngoc/i.test(v.name) ? 3 : 0) + (/natural|online|neural/i.test(v.name) ? 1 : 0);
  return [...vs].sort((a, b) => sc(b) - sc(a))[0];
}
/* Giọng tiếng Việt trực tuyến dự phòng (dịch vụ đọc của Google Dịch, không chính thức), dùng khi máy chưa có giọng tiếng Việt. */
let vcAud = null, vcQueue = 0;
function vcChunks(t) { const out = []; String(t).replace(/\s+/g, ' ').split(/(?<=[.!?;:])\s+/).forEach(p => { while (p.length > 170) { let k = p.lastIndexOf(',', 170); if (k < 40) k = p.lastIndexOf(' ', 170); if (k < 40) k = 170; out.push(p.slice(0, k + 1).trim()); p = p.slice(k + 1).trim(); } if (p) out.push(p); }); return out; }
function vcOnlineStop() { vcQueue++; if (vcAud) { try { vcAud.pause(); } catch (e) { } vcAud = null; } }
const VC_TTS = [q => 'https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=vi&q=' + q, q => 'https://translate.googleapis.com/translate_tts?ie=UTF-8&client=gtx&tl=vi&q=' + q, q => 'https://translate.google.com/translate_tts?ie=UTF-8&client=gtx&tl=vi&q=' + q];
function vcOnline(text) {
  vcOnlineStop(); const my = vcQueue, parts = vcChunks(text), C = vcCfg(), rate = Math.max(0.6, Math.min(1.25, 0.55 + C.pitch * 0.5)); let i = 0, ep = 0, codes = [];
  const hide = () => { const b = document.getElementById('vc-stop'); if (b) b.hidden = true; };
  const giveUp = blocked => { if (my !== vcQueue) return; hide(); vcSet('vc-st', blocked ? 'Trình duyệt chặn tự phát âm thanh. Bấm “Nghe lại” để đọc.' : 'Giọng đọc trực tuyến không tải được (' + codes.join(', ') + '). Có thể mạng, trình duyệt hoặc dịch vụ đã chặn. <button class="btn sm" data-a="vcUseMms">Thử giọng đọc trên máy (thử nghiệm, chất lượng thấp)</button>'); };
  const next = () => {
    if (my !== vcQueue) return; if (i >= parts.length) return hide();
    const q = encodeURIComponent(parts[i]), a = vcAud = new Audio(VC_TTS[ep](q));
    a.preservesPitch = false; a.mozPreservesPitch = false; a.webkitPreservesPitch = false; a.playbackRate = rate; a.onended = () => { i++; ep = 0; next(); };
    const retry = (why) => { if (my !== vcQueue) return; codes.push('nguồn ' + (ep + 1) + ': ' + why); if (ep + 1 < VC_TTS.length) { ep++; next(); } else giveUp(false); };
    a.onerror = () => retry('lỗi ' + ((a.error && a.error.code) || '?'));
    const p = a.play(); if (p && p.catch) p.catch(e => { if (e && e.name === 'NotAllowedError') giveUp(true); else retry((e && e.name) || 'lỗi'); });
  };
  next(); const b = document.getElementById('vc-stop'); if (b) b.hidden = false; return true;
}
const vcUseOnline = () => { const m = vcCfg().online || 'auto'; return m === 'on' || (m === 'auto' && !vcVoices().length); };
const vcUseMms = () => vcCfg().online === 'mms';
function vcSay(text) {
  if (!VC.speak) return false; const s = vcSyn();
  if (vcUseMms()) { try { if (s) s.cancel(); } catch (e) { } vcOnlineStop(); return vcMmsSay(text); }
  if (vcUseOnline()) { try { if (s) s.cancel(); } catch (e) { } return vcOnline(text); }
  if (!s) return false; vcOnlineStop(); s.cancel(); const u = new SpeechSynthesisUtterance(text); u.lang = 'vi-VN'; const v = vcPick(); if (v) u.voice = v; const C = vcCfg(); u.pitch = Math.max(0.1, Math.min(2, C.pitch)); u.rate = Math.max(0.5, Math.min(1.5, C.rate));
  u.onend = u.onerror = () => { const b = document.getElementById('vc-stop'); if (b) b.hidden = true; }; s.speak(u); const b = document.getElementById('vc-stop'); if (b) b.hidden = false; return true;
}
let vcRec = null, vcUnl = false;
const vcIOS = vcOS === 'ios', vcSaf = vcBr === 'safari' || vcIOS, vcStand = window.navigator.standalone === true || (window.matchMedia && matchMedia('(display-mode: standalone)').matches && vcIOS);
function vcUnlock() { const s = vcSyn(); if (vcUnl || !s) return; vcUnl = true; try { const u = new SpeechSynthesisUtterance(' '); u.volume = 0; u.lang = 'vi-VN'; s.speak(u); } catch (e) { } }
function vcStopAll() { vcOnlineStop(); vcMmsStop(); try { if (vcRec) { vcRec.onend = null; vcRec.abort(); } } catch (e) { } vcRec = null; try { const s = vcSyn(); if (s) s.cancel(); } catch (e) { } }
const vcSet = (id, h) => { const e = document.getElementById(id); if (e) e.innerHTML = h; };

async function vcAsk(text) {
  text = String(text || '').trim(); if (!text) return;
  vcSet('vc-box', `<div class="sub">Bạn hỏi: “${esc(text)}”</div><div class="vc-ans sub">Đang lấy dữ liệu...</div>`);
  if (!WXP.data || Date.now() - WXP.ts > 18e5) await wxFetch(true);
  const ans = vcAnswer(text), spoke = vcSay(ans);
  vcSet('vc-box', `<div class="sub">Bạn hỏi: “${esc(text)}”</div><div class="vc-ans">${esc(ans)}</div><div class="row mt" style="gap:8px"><button class="btn sm" data-a="vcReplay">🔊 Nghe lại</button><button class="btn sm" id="vc-stop" data-a="vcStopSay" ${spoke ? '' : 'hidden'}>⏹ Dừng</button></div>${!vcSyn() && !vcUseOnline() && !vcUseMms() ? '<div class="sub mt">Thiết bị không hỗ trợ đọc to.</div>' : ''}`);
  VCL = ans;
}
let VCL = '';

function vcVoiceList() {
  const vs = vcVoices(), cur = vcPick(), C = vcCfg();
  if (!vs.length) return '<div class="sub mt">' + (vcBr === 'coccoc' ? 'Cốc Cốc chưa thấy giọng tiếng Việt nào trên máy.' : 'Trình duyệt chưa báo có giọng tiếng Việt.') + (vcUseOnline() ? ' Hiện app đang dùng giọng tiếng Việt trực tuyến.' : '') + ' Danh sách có thể đang tải, hãy mở lại mục này sau vài giây.</div>';
  return `<div class="sub mt">Giọng tiếng Việt có trên ${esc(vcBrName)}: bấm “Nghe” để thử, bấm “Chọn” để dùng.</div>` + vs.map(v => `<div class="item" style="padding:8px 0"><div class="sp"><b style="font-size:14px">${esc(v.name.replace(/^(Microsoft|Google) /, '$1 '))}</b><div class="sub">${vcTag(v)}${cur && cur.name === v.name ? ' · đang dùng' : ''}</div></div><button class="btn sm" data-a="vcHear" data-v="${esc(v.name)}">Nghe</button><button class="btn sm ${cur && cur.name === v.name ? 'pri' : ''}" data-a="vcChoose" data-v="${esc(v.name)}">${cur && cur.name === v.name && C.voice === v.name ? 'Đã chọn' : 'Chọn'}</button></div>`).join('') + `<button class="btn sm mt" data-a="vcAuto">Tự chọn giọng nam tốt nhất</button>`;
}
function vcHelp() {
  if (vcBr === 'coccoc') return 'Cốc Cốc dùng giọng của Windows. Để có giọng nam/nữ tiếng Việt ngay trên máy: Cài đặt Windows > Thời gian và ngôn ngữ > Ngôn ngữ và khu vực > thêm Tiếng Việt (chọn Chuyển văn bản thành giọng nói), hoặc mục Giọng nói > Thêm giọng nói, rồi khởi động lại Cốc Cốc. Nếu Windows báo lỗi 0x800F0950 khi tải: thử bật Windows Update, tắt kết nối đo mức dùng (metered), khởi động lại máy, hoặc cài bằng lệnh DISM (xem hướng dẫn của tôi trong cuộc trò chuyện). Cốc Cốc thường không có nhận giọng nói của Google, hãy gõ câu hỏi hoặc bấm Win+H để đọc chính tả vào ô câu hỏi.';
  if (vcBr === 'safari' || vcOS === 'ios') return 'Trên iPhone và Mac thường chỉ có giọng nữ. Tải thêm giọng tại Cài đặt > Trợ năng > Nội dung được đọc > Giọng nói > Tiếng Việt. Độ trầm có tác dụng với giọng của Safari.';
  if (vcBr === 'edge') return 'Edge có giọng nam “NamMinh” rất tự nhiên (cần mạng). Giọng tự nhiên qua mạng thường bỏ qua độ trầm.';
  if (vcBr === 'chrome' && vcOS === 'android' || vcBr === 'samsung') return 'Android dùng giọng của dịch vụ Chuyển văn bản thành giọng nói. Có thể tải thêm giọng tại Cài đặt > Quản lý chung > Chuyển văn bản thành giọng nói.';
  if (vcBr === 'chrome') return 'Chrome dùng giọng của hệ điều hành, và vài giọng Google qua mạng sẽ bỏ qua độ trầm. Muốn có giọng nam tự nhiên, thử mở app bằng Edge.';
  if (vcBr === 'firefox') return 'Firefox dùng giọng của hệ điều hành và chưa hỗ trợ nhận giọng nói, bạn gõ câu hỏi để được đọc to.';
  return 'Danh sách giọng phụ thuộc hệ điều hành và trình duyệt.';
}
const vcRefresh = () => vcSet('vc-vl', vcVoiceList());
const VA = {
  vcHear(el) { const C = vcCfg(), old = C.voice; C.voice = el.dataset.v; vcSay('Xin chào, đây là giọng đọc thời tiết của My Gym Home.'); C.voice = old; },
  vcChoose(el) { vcCfg().voice = el.dataset.v; vcSave(); vcRefresh(); toast('Đã chọn giọng'); },
  vcAuto() { vcCfg().voice = ''; vcSave(); vcRefresh(); toast('Đã tự chọn giọng nam tốt nhất'); },
  vcOpen() {
    const sr = window.SpeechRecognition || window.webkitSpeechRecognition, vs = vcVoices();
    modal(`<h3>🎤 Hỏi nhanh thời tiết</h3>
    <div class="sub" id="vc-st">${vcStand ? 'Khi mở từ biểu tượng ngoài màn hình chính, iPhone không cho app nhận giọng nói trực tiếp. Hãy bấm biểu tượng micro trên bàn phím (Đọc chính tả) để nói vào ô bên dưới rồi bấm Hỏi, hoặc mở trang bằng Safari để dùng nút micro.' : sr ? 'Bấm micro rồi nói, ví dụ: “Thời tiết miền Trung ngày mai thế nào?”' + (vcIOS ? ' Hoặc dùng micro trên bàn phím để đọc chính tả vào ô bên dưới.' : '') : 'Trình duyệt này chưa hỗ trợ nhận giọng nói. ' + (vcIOS ? 'Hãy bấm biểu tượng micro trên bàn phím (Đọc chính tả) rồi bấm Hỏi, hoặc gõ câu hỏi.' : 'Hãy gõ câu hỏi ở ô bên dưới.')}</div>
    ${sr && !vcStand ? '<button class="btn pri block mt" id="vc-mic" data-a="vcListen">🎤 Bấm để nói</button>' : ''}
    <button class="btn ${sr && !vcStand ? '' : 'pri'} block mt" id="vc-off" data-a="vcOffListen">🎙️ Nói không cần mạng (nhận giọng trên máy)</button>
    ${vcOS === 'win' ? '<button class="btn block mt" data-a="vcDict">⌨️ Đọc chính tả Windows (Win+H)</button>' : ''}
    <div id="vc-pg"></div>
    <div class="row mt" style="gap:8px"><input id="vc-in" placeholder="Hoặc gõ: thời tiết Hà Nội" aria-label="Câu hỏi" enterkeyhint="send" autocomplete="off" lang="vi" style="flex:1"><button class="btn" data-a="vcSend">Hỏi</button></div>
    <div class="days mt">${['Hà Nội', 'TP.HCM', 'Miền Trung ngày mai', 'Tây Nguyên có mưa không', 'Cả nước'].map(q => `<button class="btn sm" data-a="vcQ" data-q="${esc(q)}">${esc(q)}</button>`).join('')}</div>
    <div id="vc-box" class="mt"></div>
    <details class="mt" open><summary class="sub" style="cursor:pointer">Giọng đọc (${esc(vcBrName)})</summary><label style="display:flex;gap:10px;align-items:center;font-size:15px"><input type="checkbox" style="width:auto" data-vc="speak" ${VC.speak ? 'checked' : ''}> Đọc to câu trả lời</label>
      <div id="vc-vl">${vcVoiceList()}</div>
      <label>Độ trầm: <b id="vc-pv">${vcCfg().pitch.toFixed(2)}</b> (thấp hơn là trầm hơn)</label><input type="range" min="0.3" max="1.2" step="0.05" value="${vcCfg().pitch}" data-vc="pitch" style="width:100%">
      <label>Tốc độ: <b id="vc-rv">${vcCfg().rate.toFixed(2)}</b></label><input type="range" min="0.6" max="1.3" step="0.05" value="${vcCfg().rate}" data-vc="rate" style="width:100%">
      <label>Mô hình nhận giọng nói trên máy</label><select data-vc="model" data-str="1">${Object.entries(VC_MODELS).map(([k, m]) => `<option value="${k}" ${(vcCfg().model || 'base') === k ? 'selected' : ''}>${m[3]} (~${m[1]}, ${m[2]})</option>`).join('')}</select><div class="sub">Tải một lần rồi dùng offline. Mô hình lớn nghe chính xác hơn nhưng nặng hơn và xử lý lâu hơn.</div><label>Giọng tiếng Việt trực tuyến (dự phòng)</label><select data-vc="online" data-str="1"><option value="auto" ${vcCfg().online === 'auto' ? 'selected' : ''}>Tự dùng khi máy chưa có giọng tiếng Việt</option><option value="on" ${vcCfg().online === 'on' ? 'selected' : ''}>Luôn dùng</option><option value="mms" ${vcCfg().online === 'mms' ? 'selected' : ''}>Giọng trên máy (thử nghiệm, chất lượng thấp, tải một lần)</option><option value="off" ${vcCfg().online === 'off' ? 'selected' : ''}>Tắt</option></select><div class="sub">Dùng dịch vụ đọc của Google qua mạng, chỉ gửi nội dung câu trả lời thời tiết. Giọng này là giọng nữ, app hạ độ trầm để nghe trầm hơn (độ trầm cũng làm đọc chậm hơn).</div><div class="sub mt">Mỗi trình duyệt có bộ giọng riêng, nên app nhớ giọng chọn riêng cho từng trình duyệt. ${esc(vcHelp())}</div></details>
    <div class="sub mt">Khi nói, trình duyệt (Chrome, Edge, Safari) có thể gửi âm thanh tới máy chủ của hãng để nhận dạng. App không lưu âm thanh. Gõ câu hỏi thì không gửi gì.</div>
    <button class="btn block mt" data-a="closeModal">Đóng</button>`);
  },
  vcSend() { vcUnlock(); const i = document.getElementById('vc-in'); if (i) vcAsk(i.value); },
  vcQ(el) { vcUnlock(); const i = document.getElementById('vc-in'); if (i) i.value = el.dataset.q; vcAsk(el.dataset.q); },
  vcReplay() { if (VCL) vcSay(VCL); }, vcStopSay() { vcOnlineStop(); vcMmsStop(); const s = vcSyn(); if (s) s.cancel(); const b = document.getElementById('vc-stop'); if (b) b.hidden = true; },
  vcTest() { vcSay('Xin chào, đây là giọng đọc thời tiết của My Gym Home.'); },
  vcListen() {
    vcUnlock(); const SR = window.SpeechRecognition || window.webkitSpeechRecognition; if (!SR) return toast('Trình duyệt chưa hỗ trợ nhận giọng nói');
    if (vcRec) { try { vcRec.stop(); } catch (e) { } return; } try { const s = vcSyn(); if (s) s.cancel(); } catch (e) { }
    const r = vcRec = new SR(); r.lang = 'vi-VN'; r.interimResults = true; r.maxAlternatives = 1; let fin = '', got = false, last = '';
    const btn = document.getElementById('vc-mic'); if (btn) btn.textContent = '🔴 Đang nghe... (bấm để dừng)'; vcSet('vc-st', 'Đang nghe, hãy nói...');
    r.onresult = ev => { let tx = ''; for (let i = ev.resultIndex; i < ev.results.length; i++) { tx += ev.results[i][0].transcript; if (ev.results[i].isFinal) fin = tx; } got = true; last = tx; const i = document.getElementById('vc-in'); if (i) i.value = fin || tx; };
    r.onerror = ev => { const m = { 'not-allowed': vcSaf ? 'Chưa được phép dùng micro. Trên iPhone: Cài đặt > Safari > Micro > Cho phép, và bật Cài đặt > Cài đặt chung > Bàn phím > Bật Đọc chính tả.' : 'Chưa được cho phép dùng micro. Hãy bật quyền micro cho trang này.', 'service-not-allowed': vcSaf ? 'Safari chưa được bật nhận giọng nói. Vào Cài đặt > Cài đặt chung > Bàn phím > bật Đọc chính tả (và Siri), hoặc gõ câu hỏi.' : 'Trình duyệt chặn nhận giọng nói. Hãy gõ câu hỏi.', 'no-speech': 'Không nghe thấy giọng nói, hãy thử lại.', 'network': vcBr === 'coccoc' ? 'Cốc Cốc không có dịch vụ nhận giọng nói. Hãy bấm Win+H (đọc chính tả của Windows) rồi nói vào ô câu hỏi, hoặc dùng Chrome hay Edge.' : 'Nhận giọng nói cần có mạng.', 'audio-capture': 'Không tìm thấy micro.' }; vcSet('vc-st', m[ev.error] || 'Không nhận được giọng nói, hãy thử lại hoặc gõ câu hỏi.'); };
    r.onend = () => { vcRec = null; const b = document.getElementById('vc-mic'); if (b) b.textContent = '🎤 Bấm để nói'; const i = document.getElementById('vc-in'); const t = fin || last; if (t) { vcSet('vc-st', 'Đã nghe xong.'); vcAsk(t); } };
    try { r.start(); } catch (e) { vcRec = null; vcSet('vc-st', 'Không bật được micro, hãy thử lại.'); }
  }
};
document.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target && e.target.id === 'vc-in') { e.preventDefault(); vcUnlock(); vcAsk(e.target.value); } });
document.addEventListener('change', e => { const el = e.target; if (!el.dataset || !el.dataset.vc) return; const k = el.dataset.vc; if (k === 'speak') VC.speak = el.checked; else if (el.dataset.str) vcCfg()[k] = el.value; else vcCfg()[k] = +el.value; vcSave(); if (k === 'online') vcRefresh(); });
document.addEventListener('input', e => { const el = e.target; if (!el.dataset || !el.dataset.vc) return; if (el.dataset.vc === 'pitch') { vcCfg().pitch = +el.value; vcSet('vc-pv', (+el.value).toFixed(2)); } if (el.dataset.vc === 'rate') { vcCfg().rate = +el.value; vcSet('vc-rv', (+el.value).toFixed(2)); } vcSave(); });
document.addEventListener('click', e => { if (e.target.closest && e.target.closest('[data-a="closeModal"]')) vcStopAll(); }, true);
window.addEventListener('hashchange', vcStopAll);
if (window.speechSynthesis) { try { speechSynthesis.getVoices(); } catch (e) { } }

if (window.speechSynthesis && speechSynthesis.addEventListener) speechSynthesis.addEventListener('voiceschanged', () => { if (document.getElementById('vc-vl')) vcRefresh(); });

/* --- Nhận giọng nói offline: Whisper chạy ngay trên máy (thư viện transformers.js, mô hình tải một lần và được trình duyệt lưu lại) --- */
const VC_MODELS = { tiny: ['Xenova/whisper-tiny', '40 MB', 'nhanh, kém chính xác hơn', 'Nhỏ'], base: ['Xenova/whisper-base', '80 MB', 'cân bằng', 'Vừa'], small: ['Xenova/whisper-small', '250 MB', 'chính xác hơn, nặng', 'Lớn'] };
let vcAsr = null, vcAsrKey = '', vcOffRun = null;
async function vcLoadAsr() {
  if (window.__ASR_MOCK) return window.__ASR_MOCK; const key = vcCfg().model || 'base';
  if (vcAsr && vcAsrKey === key) return vcAsr;
  const M = VC_MODELS[key];
  if (!vcCfg()['dl_' + key] && !confirm('Tải mô hình nhận giọng nói tiếng Việt (khoảng ' + M[1] + ')? Chỉ tải một lần, nên dùng Wi-Fi. Sau đó nói được cả khi không có mạng.')) throw { code: 'cancel' };
  vcSet('vc-st', 'Đang tải thư viện nhận giọng nói...');
  const T = await import('https://cdn.jsdelivr.net/npm/@xenova/transformers@2.17.2'); T.env.allowLocalModels = false;
  const files = {};
  vcAsr = await T.pipeline('automatic-speech-recognition', M[0], { progress_callback: p => { if (p.status === 'progress' && p.total) { files[p.file] = [p.loaded, p.total]; let l = 0, t = 0; for (const f in files) { l += files[f][0]; t += files[f][1]; } vcSet('vc-pg', '<div class="bar mt"><i style="width:' + Math.round(l / t * 100) + '%"></i></div>'); vcSet('vc-st', 'Đang tải mô hình: ' + Math.round(l / 1048576) + ' / ' + Math.round(t / 1048576) + ' MB'); } } });
  vcAsrKey = key; vcCfg()['dl_' + key] = 1; vcSave(); vcSet('vc-pg', ''); return vcAsr;
}
async function vcDecode(blob) {
  const ab = await blob.arrayBuffer(), AC = window.AudioContext || window.webkitAudioContext, c = new AC(), buf = await new Promise((ok, no) => c.decodeAudioData(ab, ok, no)); try { c.close(); } catch (e) { }
  const OC = window.OfflineAudioContext || window.webkitOfflineAudioContext, oc = new OC(1, Math.max(1, Math.ceil(buf.duration * 16000)), 16000), src = oc.createBufferSource(); src.buffer = buf; src.connect(oc.destination); src.start();
  return (await oc.startRendering()).getChannelData(0);
}
function vcRecord(run) {
  return new Promise(async (res, rej) => {
    let st; try { st = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } }); } catch (e) { return rej(e); }
    const chunks = [], mr = new MediaRecorder(st), AC = window.AudioContext || window.webkitAudioContext, ac = new AC(), an = ac.createAnalyser(); an.fftSize = 1024; ac.createMediaStreamSource(st).connect(an);
    const buf = new Float32Array(an.fftSize); let spoke = false, last = Date.now(), t0 = Date.now(), done = false;
    const fin = () => { if (done) return; done = true; clearInterval(iv); try { mr.stop(); } catch (e) { } };
    const iv = setInterval(() => { an.getFloatTimeDomainData(buf); let s = 0; for (let i = 0; i < buf.length; i++) s += buf[i] * buf[i]; const rms = Math.sqrt(s / buf.length), now = Date.now(); if (rms > 0.012) { spoke = true; last = now; } if ((spoke && now - last > 1400) || now - t0 > 12000 || (!spoke && now - t0 > 7000)) fin(); }, 100);
    mr.ondataavailable = e => e.data && e.data.size && chunks.push(e.data);
    mr.onstop = () => { st.getTracks().forEach(t => t.stop()); try { ac.close(); } catch (e) { } res({ blob: new Blob(chunks, { type: mr.mimeType || 'audio/webm' }), spoke }); };
    run.stop = fin; mr.start();
  });
}
Object.assign(VA, {
  vcDict() { const i = document.getElementById('vc-in'); if (i) { i.focus(); i.select(); } vcSet('vc-st', 'Bấm tổ hợp phím Win+H rồi nói câu hỏi. Khi chữ hiện trong ô, bấm “Hỏi” (hoặc Enter). Win+H dùng dịch vụ của Windows, cần có mạng.'); },
  async vcOffListen() {
    const btn = document.getElementById('vc-off'); if (vcOffRun) { if (vcOffRun.stop) vcOffRun.stop(); return; } vcUnlock();
    if (!navigator.mediaDevices || !window.MediaRecorder) return vcSet('vc-st', 'Trình duyệt này chưa cho ghi âm trong app. Hãy gõ câu hỏi hoặc dùng Win+H.');
    const run = vcOffRun = {}; const lbl = btn ? btn.innerHTML : '', reset = () => { vcOffRun = null; const b = document.getElementById('vc-off'); if (b) { b.innerHTML = lbl; b.disabled = false; } };
    try {
      if (btn) btn.disabled = true; const asr = await vcLoadAsr(); const b2 = document.getElementById('vc-off'); if (b2) { b2.disabled = false; b2.textContent = '🔴 Đang nghe... (bấm để dừng)'; }
      vcSet('vc-st', 'Đang nghe, hãy nói. Dừng nói khoảng 1 giây là app tự dừng.');
      const r = await vcRecord(run); if (!r.spoke) { reset(); return vcSet('vc-st', 'Không nghe thấy giọng nói, hãy thử lại gần micro hơn.'); }
      const b3 = document.getElementById('vc-off'); if (b3) { b3.disabled = true; b3.textContent = '⏳ Đang chuyển giọng nói thành chữ...'; } vcSet('vc-st', 'Đang xử lý trên máy của bạn, vài giây...');
      const data = window.__ASR_MOCK ? null : await vcDecode(r.blob), out = await asr(data, { language: 'vietnamese', task: 'transcribe', chunk_length_s: 30 }), tx = String(out && out.text || '').trim();
      reset(); if (!tx) return vcSet('vc-st', 'Không nhận ra câu nói, hãy thử lại.');
      const i = document.getElementById('vc-in'); if (i) i.value = tx; vcSet('vc-st', 'Đã nghe xong.'); vcAsk(tx);
    } catch (e) {
      reset(); const m = e && e.code === 'cancel' ? 'Đã huỷ tải mô hình.' : e && (e.name === 'NotAllowedError' || e.name === 'SecurityError') ? 'Chưa được phép dùng micro. Hãy bật quyền micro cho trang này.' : e && e.name === 'NotFoundError' ? 'Không tìm thấy micro.' : 'Không chạy được nhận giọng nói trên máy (có thể không tải được mô hình do mạng, hoặc thiết bị quá yếu). Hãy gõ câu hỏi hoặc dùng Win+H.';
      vcSet('vc-pg', ''); vcSet('vc-st', m);
    }
  }
});

/* --- Giọng đọc tiếng Việt chạy trên máy (mô hình MMS-TTS của Meta qua transformers.js, giấy phép CC BY-NC 4.0: chỉ dùng phi thương mại) --- */
let vcTts = null, vcMmsSrc = null, vcMmsAC = null, vcMmsRun = 0;
async function vcLoadTts() {
  if (window.__TTS_MOCK) return window.__TTS_MOCK; if (vcTts) return vcTts;
  if (!vcCfg().dl_tts && !confirm('Tải mô hình giọng đọc tiếng Việt (khoảng 40–150 MB)? Chỉ tải một lần, nên dùng Wi-Fi. Sau đó đọc được cả khi không có mạng. Mô hình của Meta, chỉ dùng phi thương mại.')) throw { code: 'cancel' };
  vcSet('vc-st', 'Đang tải thư viện giọng đọc...'); const T = await import('https://cdn.jsdelivr.net/npm/@xenova/transformers@2.17.2'); T.env.allowLocalModels = false; const files = {};
  vcTts = await T.pipeline('text-to-speech', 'Xenova/mms-tts-vie', { progress_callback: p => { if (p.status === 'progress' && p.total) { files[p.file] = [p.loaded, p.total]; let l = 0, t = 0; for (const f in files) { l += files[f][0]; t += files[f][1]; } vcSet('vc-pg', '<div class="bar mt"><i style="width:' + Math.round(l / t * 100) + '%"></i></div>'); vcSet('vc-st', 'Đang tải giọng đọc: ' + Math.round(l / 1048576) + ' / ' + Math.round(t / 1048576) + ' MB'); } } });
  vcCfg().dl_tts = 1; vcSave(); vcSet('vc-pg', ''); return vcTts;
}
function vcMmsStop() { vcMmsRun++; try { if (vcMmsSrc) { vcMmsSrc.onended = null; vcMmsSrc.stop(); } } catch (e) { } vcMmsSrc = null; }
function vcMmsSay(text) {
  vcMmsStop(); const my = vcMmsRun, parts = vcChunks(text), hide = () => { const b = document.getElementById('vc-stop'); if (b) b.hidden = true; }; const b0 = document.getElementById('vc-stop'); if (b0) b0.hidden = false;
  (async () => {
    try {
      const tts = await vcLoadTts(); vcSet('vc-st', 'Đang tạo giọng đọc...');
      const AC = window.AudioContext || window.webkitAudioContext; vcMmsAC = vcMmsAC || new AC(); if (vcMmsAC.state === 'suspended') await vcMmsAC.resume();
      const detune = Math.max(-400, Math.min(400, Math.round((vcCfg().pitch - 0.6) * 500))), speed = Math.max(0.7, Math.min(1.3, vcCfg().rate / 0.95));
      for (const part of parts) {
        if (my !== vcMmsRun) return; const o = await tts(part); if (my !== vcMmsRun) return;
        const buf = vcMmsAC.createBuffer(1, o.audio.length, o.sampling_rate); buf.copyToChannel(o.audio, 0);
        await new Promise(res => { const src = vcMmsSrc = vcMmsAC.createBufferSource(); src.buffer = buf; src.detune.value = detune; src.playbackRate.value = speed; src.connect(vcMmsAC.destination); src.onended = res; src.start(); });
      }
      if (my === vcMmsRun) vcSet('vc-st', '');
    } catch (e) { vcSet('vc-pg', ''); vcSet('vc-st', e && e.code === 'cancel' ? 'Đã huỷ tải giọng đọc.' : 'Không chạy được giọng đọc trên máy (có thể không tải được mô hình do mạng, hoặc thiết bị quá yếu).'); }
    finally { if (my === vcMmsRun) hide(); }
  })(); return true;
}
Object.assign(VA, { vcUseMms() { vcCfg().online = 'mms'; vcSave(); vcRefresh(); vcSet('vc-st', 'Đã chuyển sang giọng đọc trên máy.'); if (VCL) vcSay(VCL); } });
