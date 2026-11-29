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

const KIND = { run: 'วิ่ง', weights: 'เวท', badminton: 'แบด', rest: 'พัก' };
const DOW = ['จ', 'อ', 'พ', 'พฤ', 'ศ', 'ส', 'อา'];
const svg = (id) => `<svg aria-hidden="true"><use href="#i-${id}"/></svg>`;
const isRace = (it) => it.type === 'run' && /แข่ง/.test(it.detail);
const trackable = (it) => it.type === 'run' || it.type === 'weights';
const weekNo = (w) => `W${String(w).padStart(2, '0')}`;
const mondayOf = (week) => addDays(START, (week - 1) * 7);
const shortDate = (iso) => { const [, m, d] = iso.split('-').map(Number); return `${d} ${TH_MONTHS[m - 1]}`; };
const bandLabel = (it) => (isRace(it) ? 'แข่ง' : it.title === 'Long run' ? 'วิ่งยาว' : KIND[it.type]);

// Race days come from the plan itself: the Sunday whose session says แข่ง.
const RACES = WEEKS.filter((w) => /แข่ง/.test(w.sun)).map((w) => ({
  label: (w.sun.match(/แข่ง\s*(\d+K)/) || [null, ''])[1], date: addDays(mondayOf(w.week), 6),
}));

/** The big figure for a session: minutes when the plan gives them, else a word. */
function headline(it) {
  if (it.type === 'run') {
    const race = it.detail.match(/แข่ง\s*(\d+K)/);
    if (race) return { fig: race[1], unit: 'วันแข่ง' };
    const m = it.detail.match(/\((\d+) นาที\)/) || it.detail.match(/^(?:เดิน\/)?วิ่ง(?:เบา|ต่อเนื่อง)?\s*(\d+) นาที/);
    if (m) return { fig: m[1], unit: 'นาที', sub: it.title === 'Long run' ? 'วิ่งยาว' : 'วิ่ง' };
    if (/^Tempo/.test(it.detail)) return { fig: 'Tempo', word: true };
  }
  return { fig: KIND[it.type] || it.title, word: true };
}

let developId = null; // the band that plays the develop animation on the next render

function renderStrip(iso) {
  const mon = addDays(START, Math.floor(dayIndex(iso) / 7) * 7);
  return Array.from({ length: 7 }, (_, d) => {
    const day = addDays(mon, d);
    const it = getDay(day).items[0];
    const on = !!state.ticks[it.id];
    const cls = ['band', trackable(it) ? '' : 'off', on ? 'done' : '', isRace(it) ? 'race' : '',
      day === iso ? 'cur' : '', it.id === developId ? 'developing' : ''].filter(Boolean).join(' ');
    const label = bandLabel(it);
    return `<button class="${cls}" data-day="${day}" aria-label="${thaiDate(day)} · ${label}${on ? ' · ทำแล้ว' : ''}"${day === iso ? ' aria-current="date"' : ''}>`
      + `${on ? svg('check') : ''}<span class="d">${DOW[d]}</span><span class="k">${label}</span></button>`;
  }).join('');
}

function renderRaces() {
  const t = today();
  const up = RACES.map((r) => ({ ...r, left: dayIndex(r.date) - dayIndex(t) })).filter((r) => r.left >= 0);
  if (!up.length) return '';
  return `<div class="races" aria-label="นับถอยหลังวันแข่ง">${up.map((r) => `<div class="race-c${r.left <= 7 ? ' soon' : ''}"><i></i>`
    + `<span>แข่ง ${r.label} · ${shortDate(r.date)}</span>`
    + `<b>${r.left === 0 ? 'วันนี้!' : `${r.left} <small>วัน</small>`}</b></div>`).join('')}</div>`;
}

function renderToday() {
  const day = getDay(current);
  const t = today();
  $('dateLabel').textContent = (current === t ? 'วันนี้ · ' : '') + thaiDate(current);
  $('goToday').hidden = current === t;
  const body = $('todayBody');
  const td = getDay(t);
  const pre = td.status === 'before'
    ? `<p class="pre"><b>เริ่มซ้อมจริงอีก ${td.daysToStart} วัน</b> · ดูตารางล่วงหน้าได้ด้วยปุ่มลูกศรหรือปัดซ้ายขวา</p>` : '';
  if (day.status !== 'during') {
    const before = day.status === 'before';
    $('weekLabel').textContent = before ? 'ก่อนเริ่มแผน' : 'จบแผนแล้ว';
    body.innerHTML = pre + `<div class="print"><div class="fig">`
      + `<span class="num${before ? '' : ' word'}">${before ? day.daysToStart : 'จบ'}</span>`
      + `<span class="unit">${before ? 'วัน<small>ก่อนเริ่มแผน</small>' : 'แผน<small>ครบ 24 สัปดาห์แล้ว</small>'}</span></div></div>` + renderRaces();
    return;
  }
  const p = weekProgress(day.week, state.ticks);
  $('weekLabel').textContent = `${weekNo(day.week)}/24 · ${day.phase}`;
  const prints = day.items.map((it) => {
    const h = headline(it);
    const on = !!state.ticks[it.id];
    const hint = it.type === 'weights' ? '<p class="hint">ดูท่าในแท็บ “ท่าเวท”</p>' : '';
    const note = day.note ? `<p class="note">${esc(day.note)}</p>` : '';
    const unit = h.unit ? `<span class="unit">${h.unit}${h.sub ? `<small>${h.sub}</small>` : ''}</span>` : '';
    const action = trackable(it)
      ? `<button class="develop${on ? ' on' : ''}" data-id="${esc(it.id)}" aria-pressed="${on}">${on
        ? `${svg('check')}<span>ล้างแล้ว <small>· แตะเพื่อยกเลิก</small></span>`
        : `${svg('ring')}<span>ล้างภาพ — ซ้อมเสร็จแล้ว</span>`}</button>`
      : `<p class="free">${it.type === 'rest' ? 'วันพัก ไม่ต้องติ๊ก' : 'วันแบด ไม่ต้องติ๊ก'}</p>`;
    const html = `<div class="print${isRace(it) ? ' race' : ''}">`
      + `<div class="fig"><span class="num${h.word ? ' word' : ''}">${esc(h.fig)}</span>${unit}</div>`
      + `<div class="sheet">${on ? '<span class="stamp">ล้างแล้ว</span>' : ''}<p class="detail">${esc(it.detail)}</p>${hint}${note}</div></div>`;
    return { html, action };
  });
  body.innerHTML = pre + prints.map((x) => x.html).join('')
    + `<div class="striphead"><b>สัปดาห์นี้</b><span>ล้างแล้ว ${p.done}/${p.total}</span></div>`
    + `<div class="strip">${renderStrip(current)}</div>`
    + prints.map((x) => x.action).join('') + renderRaces();
  developId = null;
}

function renderPlan() {
  const td = getDay(today());
  let all = 0, done = 0, lastPhase = '';
  const rows = WEEKS.map((w) => {
    const p = weekProgress(w.week, state.ticks);
    all += p.total; done += p.done;
    const mon = mondayOf(w.week);
    // Lift this week; before the plan starts, lift week 1 as the next one up.
    const cur = td.status === 'during' ? td.week === w.week : td.status === 'before' && w.week === 1;
    const nowWeek = td.status === 'during' ? td.week : td.status === 'before' ? 1 : 25;
    const when = cur ? ' current' : w.week < nowWeek ? ' past' : ' future';
    const minis = Array.from({ length: 7 }, (_, d) => {
      const it = getDay(addDays(mon, d)).items[0];
      const c = [trackable(it) ? '' : 'off', state.ticks[it.id] ? 'done' : '', isRace(it) ? 'race' : ''].filter(Boolean).join(' ');
      return `<i${c ? ` class="${c}"` : ''}></i>`;
    }).join('');
    const head = w.phase !== lastPhase ? `<h2 class="phase">${esc(w.phase)}</h2>` : '';
    lastPhase = w.phase;
    return `${head}<button class="wk${when}${p.done === p.total ? ' full' : ''}" data-mon="${mon}"${cur ? ' aria-current="true"' : ''}>`
      + `<span class="n">${weekNo(w.week)}</span>`
      + `<span class="info"><span class="dt">${shortDate(mon)} – ${shortDate(addDays(mon, 6))}</span><span class="mini">${minis}</span></span>`
      + `<span class="cnt">${p.done}/${p.total}</span></button>`;
  }).join('');
  $('planSummary').textContent = `ล้างแล้ว ${done} จาก ${all} session`;
  $('planBody').innerHTML = rows;
}

function renderEx() {
  $('exBody').innerHTML = EXERCISES.map((e) => `<article class="ex"><h2>${esc(e.name)}</h2>`
    + `<p>${esc(e.cue)}</p><a href="${esc(e.url)}" target="_blank" rel="noopener">ดูวิดีโอ (${esc(e.from)}) — ต้องใช้เน็ต ${svg('out')}</a></article>`).join('');
}

function render() { renderToday(); renderPlan(); }

function showTab(name) {
  document.querySelectorAll('.tab').forEach((s) => s.classList.toggle('active', s.id === `tab-${name}`));
  document.querySelectorAll('.tabs button').forEach((b) => {
    const on = b.dataset.tab === name;
    b.classList.toggle('active', on);
    b.setAttribute('aria-selected', String(on));
  });
  window.scrollTo(0, 0);
  if (name === 'plan') {
    const cur = document.querySelector('.wk.current');
    if (cur) cur.scrollIntoView({ block: 'center' });
  }
}

const go = (n) => { current = addDays(current, n); renderToday(); };
$('prev').onclick = () => go(-1);
$('next').onclick = () => go(1);
$('goToday').onclick = () => { current = today(); renderToday(); };
$('todayBody').onclick = (e) => {
  const band = e.target.closest('.band[data-day]');
  if (band) { current = band.dataset.day; renderToday(); return; }
  const b = e.target.closest('button.develop[data-id]');
  if (!b) return;
  const id = b.dataset.id;
  if (state.ticks[id]) delete state.ticks[id]; else { state.ticks[id] = true; developId = id; }
  save(); render();
};
// Swipe left/right on the day view to change day.
let touch = null;
$('tab-today').addEventListener('touchstart', (e) => { const t = e.touches[0]; touch = { x: t.clientX, y: t.clientY }; }, { passive: true });
$('tab-today').addEventListener('touchend', (e) => {
  if (!touch) return;
  const t = e.changedTouches[0];
  const dx = t.clientX - touch.x, dy = t.clientY - touch.y;
  touch = null;
  if (Math.abs(dx) > 60 && Math.abs(dy) < 40) go(dx < 0 ? 1 : -1);
});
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
$('importBtn').onkeydown = (e) => {
  if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); $('importFile').click(); }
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
