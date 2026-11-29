import { START, WEEKS, EXERCISES } from './plan.js';
import { getDay, weekProgress, loadState, mergeImport, toISO, addDays, dayIndex, rollDay } from './logic.js';

const KEY = 'runplan.v1';
const $ = (id) => document.getElementById(id);
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

let state = { ticks: {} };
let storageOk = true;
let corruptMsg = '';
try {
  const raw = localStorage.getItem(KEY);
  state = loadState(raw);
  if (state.corrupt) {
    // Keep the unreadable data before anything overwrites it.
    localStorage.setItem(`${KEY}.bak-${Date.now()}`, raw);
    corruptMsg = 'ข้อมูลการติ๊กในเครื่องเสีย อ่านไม่ได้ — สำรองข้อมูลเดิมไว้แล้ว ถ้ามีไฟล์ export ให้ Import กลับมา';
    delete state.corrupt;
  }
} catch { storageOk = false; }

function save() {
  try { localStorage.setItem(KEY, JSON.stringify(state)); storageOk = true; }
  catch { storageOk = false; }
  showBanner();
}

// A one-off message (import result, export fallback) stays up for a while,
// even if a tick triggers save() in the meantime. The storage warning wins.
let flash = '';
let flashTimer = 0;
function showBanner(msg) {
  if (msg) {
    flash = msg;
    clearTimeout(flashTimer);
    flashTimer = setTimeout(() => { flash = ''; showBanner(); }, 6000);
  }
  const b = $('banner');
  const text = storageOk ? (flash || corruptMsg) : 'บันทึกในเครื่องไม่ได้ (อาจเปิดโหมดส่วนตัว) — การติ๊กจะหายเมื่อปิดแอป';
  b.textContent = text;
  b.hidden = !text;
}

const today = () => toISO(new Date());
// Before the plan starts, open on its first day so the user can preview week 1.
const initialDay = () => (dayIndex(today()) < 0 ? START : today());
let current = initialDay();
let lastToday = today();

const TH_DAYS = ['อาทิตย์', 'จันทร์', 'อังคาร', 'พุธ', 'พฤหัสบดี', 'ศุกร์', 'เสาร์'];
const TH_MONTHS = ['ม.ค.', 'ก.พ.', 'มี.ค.', 'เม.ย.', 'พ.ค.', 'มิ.ย.', 'ก.ค.', 'ส.ค.', 'ก.ย.', 'ต.ค.', 'พ.ย.', 'ธ.ค.'];
function thaiDate(iso) {
  const [y, m, d] = iso.split('-').map(Number);
  const dow = new Date(Date.UTC(y, m - 1, d)).getUTCDay();
  return `${TH_DAYS[dow]} ${d} ${TH_MONTHS[m - 1]} ${y + 543}`;
}

const ICON = { run: '🏃', weights: '🏋️', badminton: '🏸', rest: '😴' };

function renderToday() {
  const day = getDay(current);
  const t = today();
  $('dateLabel').textContent = (current === t ? 'วันนี้ · ' : '') + thaiDate(current);
  $('goToday').hidden = current === t;
  const body = $('todayBody');
  const head = [];
  const td = getDay(t);
  if (td.status === 'before') {
    head.push(`<div class="card"><b>อีก ${td.daysToStart} วันเริ่มซ้อม</b><div class="muted">เริ่มจันทร์ 4 ม.ค. 2570 · ดูตารางล่วงหน้าได้ด้วยปุ่ม ◀ ▶</div></div>`);
  }
  if (day.status === 'before') {
    $('weekLabel').textContent = 'ก่อนเริ่มแผน';
    body.innerHTML = head.join('') + `<div class="card muted">ยังไม่ถึงวันเริ่มแผน</div>`;
    return;
  }
  if (day.status === 'after') {
    $('weekLabel').textContent = 'จบแผนแล้ว';
    body.innerHTML = head.join('') + `<div class="card">จบแผน 24 สัปดาห์แล้ว 🎉</div>`;
    return;
  }
  $('weekLabel').textContent = `สัปดาห์ ${day.week}/24 · ${day.phase}`;
  const cards = day.items.map((it) => {
    const trackable = it.type === 'run' || it.type === 'weights';
    const on = !!state.ticks[it.id];
    const race = it.type === 'run' && /แข่ง/.test(it.detail) ? ' race' : '';
    const btn = trackable
      ? `<button class="tick${on ? ' on' : ''}" data-id="${esc(it.id)}" aria-pressed="${on}" aria-label="ทำแล้ว">${on ? '✓' : ''}</button>`
      : `<span class="tick" style="border-color:transparent">${ICON[it.type]}</span>`;
    const hint = it.type === 'weights' ? `<p class="muted note">ดูท่าในแท็บ "ท่าเวท"</p>` : '';
    return `<div class="card session${on ? ' done' : ''}${race}">${btn}<div class="body">
      <h2>${trackable ? ICON[it.type] + ' ' : ''}${esc(it.title)}</h2><p>${esc(it.detail)}</p>${hint}</div></div>`;
  });
  const note = day.note ? `<div class="card muted">📝 ${esc(day.note)}</div>` : '';
  body.innerHTML = head.join('') + cards.join('') + note;
}

function renderPlan() {
  const td = getDay(today());
  $('planBody').innerHTML = WEEKS.map((w) => {
    const p = weekProgress(w.week, state.ticks);
    const pct = Math.round((p.done / p.total) * 100);
    const cur = td.status === 'during' && td.week === w.week ? ' current' : '';
    const mon = addDays(START, (w.week - 1) * 7);
    const [, m, d] = mon.split('-').map(Number);
    return `<button class="wk${cur}" data-mon="${mon}"><span class="n">${w.week}</span>
      <span class="info"><span class="ph">${esc(w.phase)} · ${d} ${TH_MONTHS[m - 1]}</span>
      <span class="bar"><i style="width:${pct}%"></i></span></span>
      <span class="cnt">${p.done}/${p.total}</span></button>`;
  }).join('');
}

function renderEx() {
  $('exBody').innerHTML = EXERCISES.map((e) => `<div class="card ex"><h2>${esc(e.name)}</h2>
    <p>${esc(e.cue)}</p><a href="${esc(e.url)}" target="_blank" rel="noopener">ดูวิดีโอ (${esc(e.from)}) — ต้องใช้เน็ต</a></div>`).join('');
}

function render() { renderToday(); renderPlan(); }

function showTab(name) {
  document.querySelectorAll('.tab').forEach((s) => s.classList.toggle('active', s.id === `tab-${name}`));
  document.querySelectorAll('.tabs button').forEach((b) => b.classList.toggle('active', b.dataset.tab === name));
  window.scrollTo(0, 0);
}

$('prev').onclick = () => { current = addDays(current, -1); renderToday(); };
$('next').onclick = () => { current = addDays(current, 1); renderToday(); };
$('goToday').onclick = () => { current = today(); renderToday(); };
$('todayBody').onclick = (e) => {
  const b = e.target.closest('button.tick[data-id]');
  if (!b) return;
  const id = b.dataset.id;
  if (state.ticks[id]) delete state.ticks[id]; else state.ticks[id] = true;
  save(); render();
};
$('planBody').onclick = (e) => {
  const b = e.target.closest('.wk');
  if (!b) return;
  current = b.dataset.mon; renderToday(); showTab('today');
};
document.querySelector('.tabs').onclick = (e) => {
  const b = e.target.closest('button[data-tab]');
  if (b) showTab(b.dataset.tab);
};

$('exportBtn').onclick = async () => {
  const json = JSON.stringify({ app: 'runplan', exported: new Date().toISOString(), ...state }, null, 1);
  const name = `${today()}_runplan-backup.json`;
  const file = new File([json], name, { type: 'application/json' });
  try {
    if (navigator.canShare && navigator.canShare({ files: [file] })) { await navigator.share({ files: [file] }); return; }
  } catch (err) { if (err && err.name === 'AbortError') return; }
  const a = document.createElement('a');
  if ('download' in a) {
    a.href = URL.createObjectURL(file); a.download = name; a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    return;
  }
  // No share sheet and no download attribute: copy the JSON instead.
  try { await navigator.clipboard.writeText(json); showBanner('คัดลอกข้อมูลสำรองไปที่คลิปบอร์ดแล้ว'); } catch { showBanner('Export ไม่สำเร็จ'); }
};
$('importFile').onchange = async (e) => {
  const f = e.target.files[0];
  e.target.value = '';
  if (!f) return;
  let text;
  try { text = await f.text(); } catch { showBanner('Import ไม่สำเร็จ: อ่านไฟล์ไม่ได้ (ข้อมูลเดิมยังอยู่)'); return; }
  const r = mergeImport(state, text);
  if (!r.ok) { showBanner(`Import ไม่สำเร็จ: ${r.error} (ข้อมูลเดิมยังอยู่)`); return; }
  state = r.state; save(); render();
  showBanner(`Import สำเร็จ · มีการติ๊กทั้งหมด ${Object.keys(state.ticks).length} รายการ`);
};

// Re-render when the app comes back to the foreground on a new day.
document.addEventListener('visibilitychange', () => {
  if (document.hidden) return;
  const now = today();
  current = rollDay(current, lastToday, now);
  lastToday = now;
  render();
});

renderEx(); render(); showBanner();

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => navigator.serviceWorker.register('./sw.js').catch(() => {}));
}
