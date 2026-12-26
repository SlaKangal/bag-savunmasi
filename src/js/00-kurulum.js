{
const $ = s => document.querySelector(s);
const W = 960, H = 540, X0 = 168, Y0 = 108, CW = 84, CH = 84, COLS = 9, ROWS = 5;
const cv = $('#cv'); let g = cv.getContext('2d');
let SC = 1, DPR = 1, SPR = 2; const SPC = {};
// Ölçü, olaydan değil ekrandaki gerçek kutudan alınır: iPhone dönerken 'resize' yerleşim bitmeden gelebiliyor.
let fitKey = '';
function boxOf() { const w = $('#wrap'), c = getComputedStyle(w), r = w.getBoundingClientRect(), n = k => parseFloat(c[k]) || 0; return { w: r.width - n('paddingLeft') - n('paddingRight'), h: r.height - n('paddingTop') - n('paddingBottom') }; }
function refit() { const w = $('#wrap').getBoundingClientRect(), k = w.width + 'x' + w.height + '@' + devicePixelRatio; if (k !== fitKey) fit(); }
function fit() {
  const wr = $('#wrap').getBoundingClientRect(); fitKey = wr.width + 'x' + wr.height + '@' + devicePixelRatio;
  const bx = boxOf(), s = Math.max(0.1, Math.min(bx.w / W, bx.h / H) * 0.98); SC = s; DPR = Math.min(devicePixelRatio || 1, 2.5);
  cv.style.width = Math.round(W * s) + 'px'; cv.style.height = Math.round(H * s) + 'px'; cv.width = Math.round(W * s * DPR); cv.height = Math.round(H * s * DPR);
  const ns = Math.min(3, Math.max(1, Math.ceil(DPR * SC * 2) / 2)); if (ns !== SPR) { SPR = ns; for (const k in SPC) delete SPC[k]; }
}
addEventListener('resize', fit); fit();
$('#rotGo').onclick = () => $('#rot').classList.remove('need');
const store = { get(k, d) { try { const v = localStorage.getItem('bag.' + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } }, set(k, v) { try { localStorage.setItem('bag.' + k, JSON.stringify(v)); } catch (e) {} } };
const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
const rowY = r => Y0 + r * CH + CH / 2, colX = c => X0 + c * CW + CW / 2;

