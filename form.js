/* Phân tích kỹ thuật tập từ video hoặc ảnh bằng MediaPipe Pose. Mọi xử lý chạy ngay trên máy, video không được tải lên đâu.
   Chỉ định nghĩa hàm; dùng head/esc/toast/S/save/exOf... của app.js khi gọi. Ngưỡng chấm điểm là mức tham khảo chung, không phải đánh giá y tế. */
const FM = { ex: 'curl', model: 'full', file: null, kind: '', busy: false, msg: '', err: '', fr: [], W: 0, H: 0, res: null, vid: null, img: null, cancel: false, idx: 0, name: '' };
try { const o = JSON.parse(localStorage.getItem('mgh-fm-v1') || '{}'); if (o.ex) FM.ex = o.ex; if (o.model) FM.model = o.model; } catch (e) { }
const fmPref = () => { try { localStorage.setItem('mgh-fm-v1', JSON.stringify({ ex: FM.ex, model: FM.model })); } catch (e) { } };
const fmClamp = (v, a, b) => Math.max(a, Math.min(b, v));
const fmRamp = (v, bad, good) => Number.isFinite(v) ? fmClamp((v - bad) / (good - bad), 0, 1) : 0;
const fmAng = (a, b, c) => { const x1 = a.x - b.x, y1 = a.y - b.y, x2 = c.x - b.x, y2 = c.y - b.y, d = Math.hypot(x1, y1) * Math.hypot(x2, y2); return d ? Math.acos(fmClamp((x1 * x2 + y1 * y2) / d, -1, 1)) * 180 / Math.PI : NaN; };
const fmVert = (a, b) => Math.atan2(Math.abs(b.x - a.x), Math.abs(b.y - a.y)) * 180 / Math.PI;
const fmAvg = a => a.length ? a.reduce((s, v) => s + v, 0) / a.length : NaN;
const fmSmooth = (a, w) => a.map((_, i) => { let s = 0, n = 0; for (let j = Math.max(0, i - w); j <= Math.min(a.length - 1, i + w); j++) if (Number.isFinite(a[j])) { s += a[j]; n++; } return n ? s / n : NaN; });
const fmSec = v => Number.isFinite(v) ? (Math.round(v * 10) / 10).toString().replace('.', ',') : '–';
const fmDeg = v => Number.isFinite(v) ? Math.round(v) + '°' : '–';

/* ---- Các bài hỗ trợ ---- */
const FEX = {
  curl: { n: 'Cuốn tạ tay trước', view: 'Góc nghiêng (hông)', sig: 'elbow', work: 'min', th: 45, ecc: 'after', tip: 'Đứng nghiêng người với camera, thấy rõ tay đang cuốn, vai, hông và chân. Camera ngang ngực, cách 2 đến 3 m.' },
  press: { n: 'Đẩy tạ qua đầu', view: 'Góc nghiêng (hông)', sig: 'elbow', work: 'max', th: 50, ecc: 'after', tip: 'Đứng nghiêng người với camera, thấy toàn thân và tạ khi giơ cao hết cỡ. Đặt camera ngang hông, cách 3 m.' },
  squat: { n: 'Squat (gánh tạ, tạ cốc, tự trọng)', view: 'Góc nghiêng (hông)', sig: 'knee', work: 'min', th: 25, ecc: 'before', tip: 'Đứng nghiêng người, thấy cả bàn chân. Camera ngang hông, cách 3 m, chân không bị khuất.' },
  hinge: { n: 'Deadlift / gập hông (RDL)', view: 'Góc nghiêng (hông)', sig: 'hip', work: 'min', th: 30, ecc: 'before', tip: 'Quay nghiêng người, thấy toàn thân và thanh tạ. Camera thấp ngang hông, cách 3 m.' },
  plank: { n: 'Plank (giữ tĩnh)', view: 'Góc nghiêng (hông)', sig: 'line', work: null, th: 0, ecc: '', tip: 'Quay nghiêng người từ đầu đến chân, camera thấp ngang người, cách 2 đến 3 m. Một ảnh hoặc video 15 đến 30 giây đều được.' }
};

/* ---- Dữ liệu từng khung hình ---- */
function fmDerive(fr, W, H) {
  let vl = 0, vr = 0, nOk = 0; fr.forEach(f => { if (!f.lm) return; nOk++;[11, 13, 15, 23, 25, 27].forEach(i => { vl += f.lm[i].v; vr += f.lm[i + 1].v; }); });
  const s = vr > vl ? 1 : 0, P = (f, i) => f.lm ? { x: f.lm[i + s].x * W, y: f.lm[i + s].y * H, v: f.lm[i + s].v } : null;
  const D = { t: [], elbow: [], knee: [], hip: [], lean: [], line: [], wx: [], wy: [], ex: [], sx: [], sy: [], ax: [], hy: [], T: [], vis: [], sep: [], side: s };
  fr.forEach(f => {
    D.t.push(f.t); const sh = P(f, 11), el = P(f, 13), wr = P(f, 15), hp = P(f, 23), kn = P(f, 25), an = P(f, 27);
    if (!sh) { ['elbow', 'knee', 'hip', 'lean', 'line', 'wx', 'wy', 'ex', 'sx', 'sy', 'ax', 'hy', 'T', 'vis', 'sep'].forEach(k => D[k].push(NaN)); return; }
    D.elbow.push(fmAng(sh, el, wr)); D.knee.push(fmAng(hp, kn, an)); D.hip.push(fmAng(sh, hp, kn)); D.lean.push(fmVert(hp, sh)); D.line.push(fmAng(sh, hp, an));
    D.wx.push(wr.x); D.wy.push(wr.y); D.ex.push(el.x); D.sx.push(sh.x); D.sy.push(sh.y); D.ax.push(an.x); D.hy.push(hp.y - (sh.y + (an.y - sh.y) * ((hp.x - sh.x) / ((an.x - sh.x) || 1e-6))));
    D.T.push(Math.hypot(sh.x - hp.x, sh.y - hp.y)); D.vis.push(fmAvg([sh.v, el.v, wr.v, hp.v, kn.v, an.v]));
    D.sep.push(Math.abs(f.lm[11].x - f.lm[12].x) * W);
  });
  const Ts = D.T.filter(Number.isFinite).sort((a, b) => a - b); D.Tm = Ts.length ? Ts[Math.floor(Ts.length / 2)] : 1; D.det = nOk / Math.max(1, fr.length);
  const w = fr.length > 40 ? 2 : 1; ['elbow', 'knee', 'hip', 'lean', 'line'].forEach(k => { D[k + 'S'] = fmSmooth(D[k], w); });
  return D;
}

/* Tìm đỉnh/đáy luân phiên với ngưỡng biên độ th */
function fmZig(s, th) {
  const out = []; let dir = 0, mx = s[0], mxi = 0, mn = s[0], mni = 0;
  for (let i = 1; i < s.length; i++) {
    const v = s[i]; if (!Number.isFinite(v)) continue;
    if (dir >= 0) { if (v > mx || !Number.isFinite(mx)) { mx = v; mxi = i; } if (mx - v >= th) { out.push({ i: mxi, v: mx, t: 'max' }); dir = -1; mn = v; mni = i; continue; } }
    if (dir <= 0) { if (v < mn || !Number.isFinite(mn)) { mn = v; mni = i; } if (v - mn >= th) { out.push({ i: mni, v: mn, t: 'min' }); dir = 1; mx = v; mxi = i; } }
  }
  return out;
}

function fmReps(D, ex) {
  const sig = D[ex.sig + 'S'], ext = fmZig(sig, ex.th), reps = [], wt = ex.work, last = sig.length - 1;
  ext.forEach((e, k) => {
    if (e.t !== wt) return; const prev = ext[k - 1], next = ext[k + 1];
    const s = prev ? prev.i : 0, en = next ? next.i : last; if (!prev && !next) return;
    reps.push({ s, e: en, iw: e.i, partial: !prev || !next });
  });
  return reps;
}

function fmRange(a, s, e) { let mn = Infinity, mx = -Infinity; for (let i = s; i <= e; i++) { const v = a[i]; if (Number.isFinite(v)) { if (v < mn) mn = v; if (v > mx) mx = v; } } return [mn, mx]; }

function fmChecks(id, D, r) {
  const T = D.Tm, t = D.t, { s, e, iw } = r, ecc = FEX[id].ecc === 'after' ? t[e] - t[iw] : t[iw] - t[s], R = k => fmRange(D[k], s, e), X = (k) => { const [a, b] = fmRange(D[k], s, e); return (b - a) / T; };
  const C = [], add = (w, ratio, ok, bad) => C.push({ w, r: ratio, msg: ratio < 0.9 ? bad : '', good: ok });
  if (id === 'curl') {
    const mx = R('elbowS')[1], mn = R('elbowS')[0], lr = R('lean'), ts = R('lean');
    add(20, fmRamp(mx, 120, 150), 'Duỗi hết tay ở đáy', `Chưa duỗi hết tay ở đáy (${fmDeg(mx)}, nên ≥ 150°).`);
    add(20, fmRamp(mn, 90, 60), 'Cuốn đủ cao', `Chưa cuốn đủ cao (${fmDeg(mn)}, nên ≤ 60°).`);
    add(20, fmRamp(X('ex'), 0.45, 0.2), 'Khuỷu tay cố định', 'Khuỷu tay bị đưa ra trước hoặc ra sau. Giữ khuỷu sát thân.');
    add(20, fmRamp(ts[1] - ts[0], 20, 8), 'Thân người vững', `Thân người đung đưa (${fmDeg(ts[1] - ts[0])}). Siết bụng, không dùng đà.`);
    add(20, fmRamp(ecc, 0.4, 1.0), 'Hạ tạ có kiểm soát', `Hạ tạ quá nhanh (${fmSec(ecc)} giây, nên ≥ 1 giây).`);
  } else if (id === 'press') {
    const mx = R('elbowS')[1], top = (D.sy[iw] - D.wy[iw]) / T, lean = Math.abs(D.lean[iw] - D.lean[s]);
    add(25, fmRamp(mx, 140, 168), 'Duỗi thẳng tay ở đỉnh', `Chưa duỗi thẳng tay ở đỉnh (${fmDeg(mx)}, nên ≥ 168°).`);
    add(15, fmRamp(top, 0.2, 0.7), 'Tạ lên đủ cao', 'Tạ chưa lên hẳn trên đầu, hãy đẩy cao hết tầm.');
    add(25, fmRamp(lean, 18, 6), 'Không ngả lưng', `Thân người ngả ${fmDeg(lean)} khi đẩy. Siết bụng, mông, giữ thân thẳng.`);
    add(15, fmRamp(X('wx'), 0.5, 0.2), 'Đường tạ thẳng', 'Đường đi của tạ lệch nhiều ra trước hoặc ra sau.');
    add(20, fmRamp(ecc, 0.3, 0.8), 'Hạ tạ có kiểm soát', `Hạ tạ quá nhanh (${fmSec(ecc)} giây, nên ≥ 0,8 giây).`);
  } else if (id === 'squat') {
    const mn = R('kneeS')[0], mxk = R('kneeS')[1], mxh = R('hipS')[1], lean = D.lean[iw];
    add(30, fmRamp(mn, 140, 100), 'Xuống đủ sâu', `Chưa xuống sâu (gối ${fmDeg(mn)}; đùi song song sàn khoảng 90 đến 100°). Chỉ xuống đến mức thoải mái cho khớp gối.`);
    add(25, fmRamp(lean, 70, 45), 'Thân không gập quá', `Thân gập về trước nhiều (${fmDeg(lean)} so với phương thẳng đứng). Ưỡn ngực, đẩy hông ra sau.`);
    add(15, fmRamp(mxk, 145, 165), 'Duỗi thẳng gối ở đỉnh', 'Chưa đứng thẳng gối ở đỉnh.');
    add(15, fmRamp(mxh, 140, 165), 'Duỗi thẳng hông ở đỉnh', 'Chưa duỗi hết hông ở đỉnh.');
    add(15, fmRamp(ecc, 0.4, 1.0), 'Xuống có kiểm soát', `Xuống quá nhanh (${fmSec(ecc)} giây, nên ≥ 1 giây).`);
  } else if (id === 'hinge') {
    const mxh = R('hipS')[1], mnh = R('hipS')[0], mxk = R('kneeS')[1]; let bar = 0; for (let i = s; i <= e; i++) { const v = Math.abs(D.wx[i] - D.ax[i]) / T; if (Number.isFinite(v)) bar = Math.max(bar, v); }
    add(25, fmRamp(mxh, 140, 165), 'Duỗi hết hông ở đỉnh', `Chưa duỗi hết hông ở đỉnh (${fmDeg(mxh)}, nên ≥ 165°).`);
    add(15, fmRamp(mnh, 150, 110), 'Gập hông đủ sâu', 'Gập hông chưa đủ sâu (đẩy hông ra sau nhiều hơn).');
    add(25, fmRamp(bar, 0.7, 0.3), 'Thanh tạ sát chân', 'Thanh tạ xa chân. Giữ thanh trượt sát đùi, cẳng chân.');
    add(15, fmRamp(mxk, 145, 165), 'Duỗi thẳng gối ở đỉnh', 'Chưa đứng thẳng gối ở đỉnh.');
    add(20, fmRamp(ecc, 0.4, 1.0), 'Hạ tạ có kiểm soát', `Hạ tạ quá nhanh (${fmSec(ecc)} giây, nên ≥ 1 giây).`);
  }
  const tot = C.reduce((a, c) => a + c.w * c.r, 0); return { checks: C, score: Math.round(tot) };
}

function fmAnalyze(fr, W, H, id) {
  const ex = FEX[id], D = fmDerive(fr, W, H), warn = [], out = { id, D, warn, reps: [], score: null, tips: [], n: fr.length };
  if (D.det < 0.6) warn.push(`App chỉ nhận ra người ở ${Math.round(D.det * 100)}% số khung hình. Hãy quay đủ sáng, thấy toàn thân và không bị che.`);
  const vis = fmAvg(D.vis.filter(Number.isFinite)); if (vis < 0.55) warn.push('Nhiều khớp bị khuất hoặc mờ, các số đo chỉ là ước lượng. Hãy quay góc khác hoặc đủ sáng hơn.');
  const sepR = fmAvg(D.sep.filter(Number.isFinite)) / D.Tm; if (sepR > 0.55) warn.push('Có vẻ bạn không đứng nghiêng người với camera. Bài này cần quay góc nghiêng (từ bên hông) để đo chính xác.');
  if (id === 'plank') {
    const L = D.line.filter(Number.isFinite), good = L.filter(v => v >= 165 && v <= 195).length, pct = L.length ? good / L.length : 0, m = fmAvg(L), hy = fmAvg(D.hy.filter(Number.isFinite)) / D.Tm;
    const dt = D.t.length > 1 ? (D.t[D.t.length - 1] - D.t[0]) / (D.t.length - 1) : 0, hold = L.filter(v => v >= 150).length * dt;
    out.plank = { mean: m, pct, hold, sag: hy > 0.04 ? 'sag' : hy < -0.04 ? 'pike' : 'ok' }; out.score = Math.round(100 * fmClamp(pct * 0.7 + fmRamp(m, 150, 175) * 0.3, 0, 1));
    if (out.plank.sag === 'sag') out.tips.push('Hông đang võng xuống. Siết bụng, mông, đẩy xương chậu nhẹ lên để thân thẳng.');
    else if (out.plank.sag === 'pike') out.tips.push('Mông đang nhô cao. Hạ hông xuống cho thân thành một đường thẳng từ vai đến gót.');
    if (pct < 0.7) out.tips.push('Thân chưa giữ thẳng đều. Giảm thời gian giữ, giữ ít hơn nhưng đúng tư thế.');
    return out;
  }
  if (fr.length === 1) { out.snap = { elbow: D.elbow[0], knee: D.knee[0], hip: D.hip[0], lean: D.lean[0], line: D.line[0] }; return out; }
  const reps = fmReps(D, ex); reps.forEach((r, i) => { const c = fmChecks(id, D, r); r.n = i + 1; r.score = c.score; r.checks = c.checks; r.dur = D.t[r.e] - D.t[r.s]; });
  out.reps = reps; if (!reps.length) { warn.push('Không đếm được lần tập nào. Hãy kiểm tra: đã chọn đúng bài, quay đủ toàn thân, và có ít nhất một lần tập hoàn chỉnh.'); return out; }
  const full = reps.filter(r => !r.partial); out.score = Math.round(fmAvg((full.length ? full : reps).map(r => r.score)));
  const cnt = {}; reps.forEach(r => r.checks.forEach(c => { if (c.msg) { const k = c.msg.replace(/\(.*?\)/g, '').trim(); (cnt[k] = cnt[k] || { n: 0, w: c.w, msg: c.msg }).n++; } }));
  out.tips = Object.values(cnt).sort((a, b) => b.n * b.w - a.n * a.w).slice(0, 3).map(x => x.msg + (reps.length > 1 ? ` (gặp ${x.n}/${reps.length} lần)` : ''));
  return out;
}

/* ---- Mô hình ---- */
let fmLM = null, fmLMKey = '', fmGpu = true;
async function fmLandmarker(force) {
  if (window.__POSE_MOCK) return { detect: c => ({ landmarks: [window.__POSE_MOCK(c, window.__FM_T || 0)] }) };
  if (fmLM && fmLMKey === FM.model + (fmGpu ? 'g' : 'c') && !force) return fmLM;
  const base = location.href.replace(/[?#].*$/, '').replace(/[^/]*$/, ''), mod = await import(base + 'vendor/mediapipe/vision_bundle.js'), fs = await mod.FilesetResolver.forVisionTasks(base + 'vendor/mediapipe/wasm');
  const url = FM.model === 'heavy' ? 'https://storage.googleapis.com/mediapipe-models/pose_landmarker/pose_landmarker_heavy/float16/1/pose_landmarker_heavy.task' : base + 'vendor/mediapipe/pose_landmarker_' + (FM.model === 'lite' ? 'lite' : 'full') + '.task';
  const mk = d => mod.PoseLandmarker.createFromOptions(fs, { baseOptions: { modelAssetPath: url, delegate: d }, runningMode: 'IMAGE', numPoses: 1, minPoseDetectionConfidence: 0.5, minPosePresenceConfidence: 0.5, minTrackingConfidence: 0.5 });
  try { fmLM = await mk(fmGpu ? 'GPU' : 'CPU'); } catch (e) { fmGpu = false; fmLM = await mk('CPU'); }
  fmLMKey = FM.model + (fmGpu ? 'g' : 'c'); return fmLM;
}
async function fmDetect(c) {
  let lm = await fmLandmarker();
  try { return lm.detect(c); } catch (e) { if (!fmGpu) throw e; fmGpu = false; lm = await fmLandmarker(true); return lm.detect(c); }
}
const fmPts = r => { const a = r && r.landmarks && r.landmarks[0]; return a && a.length >= 33 ? a.map(p => ({ x: p.x, y: p.y, v: p.visibility != null ? p.visibility : (p.v != null ? p.v : 1) })) : null; };

/* ---- Đọc video / ảnh ---- */
function fmSeek(v, t) { return new Promise(res => { let done = false; const h = () => { if (done) return; done = true; v.removeEventListener('seeked', h); res(); }; v.addEventListener('seeked', h); setTimeout(h, 4000); v.currentTime = t; }); }
const fmSet = (id, h) => { const e = document.getElementById(id); if (e) e.innerHTML = h; };
function fmCanvas(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; }

async function fmRun() {
  if (FM.busy || !FM.file) return; FM.busy = true; FM.err = ''; FM.res = null; FM.cancel = false; FM.fr = []; FM.msg = 'Đang tải mô hình nhận diện dáng người...'; rerender();
  try {
    const f = FM.file, img = /^image\//.test(f.type); FM.kind = img ? 'img' : 'vid'; await fmLandmarker(); const url = URL.createObjectURL(f);
    if (FM.url) URL.revokeObjectURL(FM.url); FM.url = url;
    if (img) {
      const im = new Image(); im.src = url; await new Promise((ok, no) => { im.onload = ok; im.onerror = () => no(new Error('anh')); });
      const sc = Math.min(1, 960 / Math.max(im.naturalWidth, im.naturalHeight)), c = fmCanvas(Math.round(im.naturalWidth * sc), Math.round(im.naturalHeight * sc)); c.getContext('2d').drawImage(im, 0, 0, c.width, c.height);
      FM.W = c.width; FM.H = c.height; FM.img = im; FM.vid = null; window.__FM_T = 0; const lm = fmPts(await fmDetect(c)); FM.fr = [{ t: 0, lm }];
      if (!lm) throw new Error('nopose');
    } else {
      const v = document.createElement('video'); v.muted = true; v.playsInline = true; v.preload = 'auto'; v.src = url;
      await new Promise((ok, no) => { v.onloadeddata = ok; v.onerror = () => no(new Error('video')); v.load(); });
      let dur = v.duration; if (!Number.isFinite(dur) || dur <= 0) throw new Error('dur'); const cap = Math.min(dur, 90), fps = cap <= 20 ? 12 : cap <= 45 ? 10 : 6, n = Math.floor(cap * fps);
      const sc = Math.min(1, 640 / Math.max(v.videoWidth, v.videoHeight)), c = fmCanvas(Math.round(v.videoWidth * sc), Math.round(v.videoHeight * sc)), cx = c.getContext('2d'); FM.W = c.width; FM.H = c.height; FM.vid = v; FM.img = null;
      const t0 = Date.now();
      for (let i = 0; i < n; i++) {
        if (FM.cancel) throw new Error('cancel'); const t = i / fps; window.__FM_T = t; await fmSeek(v, Math.min(t, dur - 0.01)); cx.drawImage(v, 0, 0, c.width, c.height);
        FM.fr.push({ t, lm: fmPts(await fmDetect(c)) });
        if (i % 2 === 0 || i === n - 1) { const p = Math.round((i + 1) / n * 100), el = (Date.now() - t0) / 1000, eta = Math.round(el / (i + 1) * (n - i - 1)); fmSet('fm-st', `Đang phân tích khung hình ${i + 1}/${n} (còn khoảng ${eta} giây)`); fmSet('fm-bar', `<i style="width:${p}%"></i>`); }
        await new Promise(r => setTimeout(r, 0));
      }
      if (dur > 90) FM.msg = 'Video dài hơn 90 giây nên app chỉ phân tích 90 giây đầu.'; else FM.msg = '';
    }
    FM.res = fmAnalyze(FM.fr, FM.W, FM.H, FM.ex); FM.idx = FM.res.reps && FM.res.reps[0] ? FM.res.reps[0].iw : 0; FM.saved = false;
  } catch (e) {
    FM.err = e && e.message === 'cancel' ? 'Đã dừng phân tích.' : e && e.message === 'nopose' ? 'Không nhận ra người trong ảnh. Hãy chụp thấy rõ toàn thân, đủ sáng.' : e && (e.message === 'video' || e.message === 'dur' || e.message === 'anh') ? 'Không đọc được tệp này. Hãy thử video MP4 (H.264), hoặc ảnh JPG hoặc PNG.' : 'Không chạy được phân tích (không tải được thư viện hoặc mô hình, hoặc thiết bị yếu). ' + (FM.model === 'heavy' ? 'Mô hình “Chính xác cao” cần mạng, hãy thử chọn mô hình khác.' : 'Hãy thử mô hình “Nhanh” hoặc máy khác.');
  } finally { FM.busy = false; rerender(); }
}

/* ---- Giao diện ---- */
const FM_BONES = [[11, 12], [11, 13], [13, 15], [12, 14], [14, 16], [11, 23], [12, 24], [23, 24], [23, 25], [25, 27], [24, 26], [26, 28], [27, 31], [28, 32], [27, 29], [28, 30]];
const fmCol = s => s >= 85 ? '#2FA84F' : s >= 70 ? '#E0A100' : '#E5484D';
const fmLbl = s => s >= 85 ? 'Tốt' : s >= 70 ? 'Khá' : 'Cần chỉnh';

function fmChart(D, res) {
  const key = FEX[res.id].sig + 'S', a = D[key], ok = a.filter(Number.isFinite); if (ok.length < 3) return '';
  const mn = Math.min(...ok), mx = Math.max(...ok), W = 300, H = 90, x = i => (i / Math.max(1, a.length - 1) * W).toFixed(1), y = v => (H - 8 - (v - mn) / Math.max(1, mx - mn) * (H - 16)).toFixed(1);
  const pts = a.map((v, i) => Number.isFinite(v) ? x(i) + ',' + y(v) : null).filter(Boolean).join(' ');
  const mk = (res.reps || []).map(r => `<line x1="${x(r.iw)}" y1="4" x2="${x(r.iw)}" y2="${H - 4}" stroke="#94a3b8" stroke-dasharray="3 3"/><text x="${x(r.iw)}" y="12" font-size="10" fill="#64748b" text-anchor="middle">${r.n}</text>`).join('');
  return `<svg viewBox="0 0 ${W} ${H}" width="100%" role="img" aria-label="Biểu đồ góc khớp theo thời gian">${mk}<polyline points="${pts}" fill="none" stroke-width="2.5" stroke-linejoin="round" style="stroke:var(--acc)"/></svg>`;
}

function vForm() {
  const ex = FEX[FM.ex], r = FM.res, hist = (S.form || []).filter(x => x.ex === FM.ex).slice(-6).reverse();
  const pick = `<div class="card"><label>Bài tập</label><select data-fm="ex">${Object.entries(FEX).map(([k, v]) => `<option value="${k}" ${k === FM.ex ? 'selected' : ''}>${esc(v.n)}</option>`).join('')}</select>
    <div class="sub mt"><b>Góc quay:</b> ${esc(ex.view)}. ${esc(ex.tip)}</div>
    <div class="sub">Quay đủ sáng, camera đứng yên (tắt chế độ tự xoay của camera Imou), thấy toàn thân. Video từ 30 khung hình/giây trở lên cho kết quả tốt hơn.</div>
    <div class="grid2 mt"><label class="btn pri" style="margin:0;text-align:center">🎬 Chọn video hoặc ảnh<input type="file" accept="video/*,image/*" data-fm="file" hidden></label><label class="btn" style="margin:0;text-align:center">📹 Quay bằng điện thoại<input type="file" accept="video/*" capture="environment" data-fm="file" hidden></label></div>
    <details class="mt"><summary class="sub" style="cursor:pointer">Lấy video từ camera Imou</summary><ol class="sub" style="padding-left:18px"><li>Mở ứng dụng Imou Life, vào mục xem lại (thẻ nhớ hoặc đám mây), chọn đoạn vừa tập.</li><li>Bấm tải về hoặc lưu vào điện thoại (cắt đoạn ngắn 15 đến 30 giây nếu app cho phép).</li><li>Quay lại đây, bấm “Chọn video hoặc ảnh” và chọn đoạn vừa tải.</li></ol></details>
    <details class="mt"><summary class="sub" style="cursor:pointer">Mô hình nhận diện</summary><select data-fm="model"><option value="lite" ${FM.model === 'lite' ? 'selected' : ''}>Nhanh (ít chính xác hơn)</option><option value="full" ${FM.model === 'full' ? 'selected' : ''}>Cân bằng (mặc định)</option><option value="heavy" ${FM.model === 'heavy' ? 'selected' : ''}>Chính xác cao (tải thêm 30 MB, cần mạng)</option></select></details>
    <div class="sub mt">Riêng tư: video và ảnh được xử lý ngay trên máy của bạn, không tải lên đâu. App không lưu video, chỉ lưu điểm số nếu bạn bấm lưu.</div></div>`;
  if (FM.busy) return `${head('Phân tích kỹ thuật', '#/progress')}${pick}<div class="card"><b>⏳ ${esc(FM.msg || 'Đang phân tích...')}</b><div class="sub" id="fm-st"></div><div class="bar mt" id="fm-bar"></div><button class="btn block mt" data-a="fmCancel">Dừng</button></div>`;
  let body = FM.err ? `<div class="ins warn"><b>${esc(FM.err)}</b></div>` : '';
  if (r) {
    const warns = r.warn.map(w => `<div class="ins warn"><b>${esc(w)}</b></div>`).join('');
    if (r.plank) {
      const p = r.plank; body += `${warns}<div class="card" style="text-align:center"><div style="font-size:44px;font-weight:800;color:${fmCol(r.score)}">${r.score}</div><b>${fmLbl(r.score)}</b><div class="sub">Điểm tư thế plank (tham khảo)</div></div>
      <div class="grid3"><div class="stat"><b>${fmDeg(p.mean)}</b><span>Góc thân TB</span></div><div class="stat"><b>${Math.round(p.pct * 100)}%</b><span>Thời gian đúng tư thế</span></div><div class="stat"><b>${fmSec(p.hold)} giây</b><span>Giữ được</span></div></div>`;
    } else if (r.snap) {
      const q = r.snap; body += `${warns}<div class="card"><b>Số đo từ ảnh</b><div class="sub">Ảnh chỉ cho biết tư thế tại một thời điểm, không chấm điểm. Hãy quay video để được đếm lần tập và chấm điểm.</div><div class="grid3 mt"><div class="stat"><b>${fmDeg(q.elbow)}</b><span>Khuỷu tay</span></div><div class="stat"><b>${fmDeg(q.knee)}</b><span>Gối</span></div><div class="stat"><b>${fmDeg(q.hip)}</b><span>Hông</span></div><div class="stat"><b>${fmDeg(q.lean)}</b><span>Thân so với phương thẳng đứng</span></div><div class="stat"><b>${fmDeg(q.line)}</b><span>Đường vai-hông-cổ chân</span></div></div></div>`;
    } else if (r.reps.length) {
      body += `${warns}<div class="card" style="text-align:center"><div style="font-size:44px;font-weight:800;color:${fmCol(r.score)}">${r.score}<small style="font-size:16px;color:var(--mut)">/100</small></div><b>${fmLbl(r.score)}</b><div class="sub">${r.reps.length} lần tập · điểm trung bình (tham khảo)</div></div>`;
      body += `<h2>Cần làm để tập tốt hơn</h2><div class="card">${r.tips.length ? r.tips.map((t, i) => `<div class="item"><b style="width:22px">${i + 1}</b><div class="sp">${esc(t)}</div></div>`).join('') : '<div class="sub">Kỹ thuật ổn định theo các tiêu chí đo được. Hãy tiếp tục duy trì.</div>'}</div>`;
      body += `<h2>Từng lần tập</h2><div class="card">${r.reps.map(x => `<div class="item"><div class="sp"><b>Lần ${x.n}</b> <span style="color:${fmCol(x.score)};font-weight:700">${x.score} điểm</span>${x.partial ? ' <span class="sub">(chưa trọn vẹn)</span>' : ''}<div class="sub">${fmSec(x.dur)} giây${x.checks.filter(c => c.msg).length ? ' · ' + esc(x.checks.filter(c => c.msg).map(c => c.good).join(', ')) + ' cần chỉnh' : ' · không có lỗi đáng kể'}</div></div><button class="btn sm" data-a="fmJump" data-i="${x.iw}">Xem</button></div>`).join('')}</div>`;
      body += `<h2>Góc khớp theo thời gian</h2><div class="card">${fmChart(r.D, r)}<div class="sub">Đường kẻ đứt là đỉnh của từng lần tập (${esc({ elbow: 'góc khuỷu tay', knee: 'góc gối', hip: 'góc hông', line: 'góc thân' }[ex.sig])}).</div></div>`;
    } else body += `${warns}`;
    if (FM.fr.length) {
      const n = FM.fr.length; body += `<h2>Xem lại</h2><div class="card"><canvas id="fm-cv" style="width:100%;border-radius:12px;background:#000;display:block"></canvas>${n > 1 ? `<input type="range" min="0" max="${n - 1}" value="${FM.idx}" data-fm="idx" style="width:100%;margin-top:10px" aria-label="Chọn khung hình"><div class="sub" id="fm-ts"></div>` : ''}<div class="sub">Nét nối là khung xương app nhận ra. Phía bên có độ rõ cao hơn được dùng để tính góc.</div></div>`;
    }
    if (r.score != null) body += `<button class="btn ${FM.saved ? '' : 'pri'} block mt" data-a="fmSave" ${FM.saved ? 'disabled' : ''}>${FM.saved ? '✅ Đã lưu vào lịch sử' : '💾 Lưu điểm vào lịch sử'}</button>`;
    body += `<div class="sub mt">Công cụ chỉ ước lượng từ hình ảnh 2D, có thể sai khi camera lệch, thiếu sáng hoặc khớp bị che. Không thay thế huấn luyện viên hay bác sĩ. Đau khi tập thì dừng lại và hỏi chuyên môn.</div>`;
  }
  const h = hist.length ? `<h2>Lịch sử ${esc(ex.n)}</h2><div class="card">${hist.map(x => `<div class="item"><div class="sp"><b>${fmDate(x.date)}</b><div class="sub">${x.reps ? x.reps + ' lần' : 'giữ tư thế'}${x.tip ? ' · ' + esc(x.tip) : ''}</div></div><b style="color:${fmCol(x.score)}">${x.score}</b></div>`).join('')}</div>` : '';
  return `${head('Phân tích kỹ thuật', '#/progress')}${pick}${body}${h}`;
}
const fmDate = t => { const d = new Date(t); return d.getDate() + '/' + (d.getMonth() + 1) + '/' + d.getFullYear(); };

async function fmDraw() {
  const cv = document.getElementById('fm-cv'); if (!cv || !FM.fr.length) return; const i = fmClamp(FM.idx, 0, FM.fr.length - 1), f = FM.fr[i]; cv.width = FM.W; cv.height = FM.H; const x = cv.getContext('2d');
  if (FM.kind === 'img' && FM.img) x.drawImage(FM.img, 0, 0, FM.W, FM.H);
  else if (FM.vid) { await fmSeek(FM.vid, Math.min(f.t, Math.max(0, (FM.vid.duration || 0) - 0.01))); if (document.getElementById('fm-cv') !== cv) return; x.drawImage(FM.vid, 0, 0, FM.W, FM.H); }
  else { x.fillStyle = '#111'; x.fillRect(0, 0, FM.W, FM.H); }
  if (f.lm) {
    const s = FM.res && FM.res.D ? FM.res.D.side : 0, acc = (S.profile && S.profile.accent) || '#B7E21E'; x.lineWidth = Math.max(2, FM.W / 200); x.lineCap = 'round';
    FM_BONES.forEach(([a, b]) => { const pa = f.lm[a], pb = f.lm[b]; if (pa.v < 0.3 || pb.v < 0.3) return; const main = (a % 2 === s || a < 11) && (b % 2 === s || b < 11); x.strokeStyle = main ? acc : '#ffffffaa'; x.beginPath(); x.moveTo(pa.x * FM.W, pa.y * FM.H); x.lineTo(pb.x * FM.W, pb.y * FM.H); x.stroke(); });
    [11, 12, 13, 14, 15, 16, 23, 24, 25, 26, 27, 28].forEach(k => { const p = f.lm[k]; if (p.v < 0.3) return; x.fillStyle = '#fff'; x.beginPath(); x.arc(p.x * FM.W, p.y * FM.H, Math.max(3, FM.W / 130), 0, 7); x.fill(); });
  }
  fmSet('fm-ts', FM.fr.length > 1 ? `Thời điểm ${fmSec(f.t)} giây` : '');
}
function fmAfter() { fmDraw(); }

const FA = {
  fmCancel() { FM.cancel = true; },
  fmJump(el) { FM.idx = +el.dataset.i; const sl = document.querySelector('[data-fm="idx"]'); if (sl) sl.value = FM.idx; fmDraw(); const cv = document.getElementById('fm-cv'); if (cv) cv.scrollIntoView({ block: 'center', behavior: 'smooth' }); },
  fmSave() {
    const r = FM.res; if (!r || r.score == null || FM.saved) return; S.form = S.form || []; S.form.push({ id: uid(), date: Date.now(), ex: FM.ex, score: r.score, reps: r.reps ? r.reps.length : 0, tip: r.tips && r.tips[0] ? r.tips[0].replace(/\s*\(gặp.*\)$/, '').slice(0, 70) : '' });
    if (S.form.length > 200) S.form = S.form.slice(-200); FM.saved = true; save(); toast('Đã lưu'); rerender();
  }
};
document.addEventListener('change', e => {
  const el = e.target; if (!el.dataset || !el.dataset.fm) return; const k = el.dataset.fm;
  if (k === 'ex') { FM.ex = el.value; fmPref(); if (FM.file && !FM.busy) { fmRun(); } else rerender(); }
  else if (k === 'model') { FM.model = el.value; fmPref(); }
  else if (k === 'file') { const f = el.files && el.files[0]; el.value = ''; if (!f) return; FM.file = f; FM.name = f.name; fmRun(); }
});
document.addEventListener('input', e => { const el = e.target; if (el.dataset && el.dataset.fm === 'idx') { FM.idx = +el.value; fmDraw(); } });
