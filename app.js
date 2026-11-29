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
const mondayOf = (week) => addDays(START, (week - 1) * 7);
const dayNum = (iso) => Number(iso.slice(8, 10));
const shortDate = (iso) => { const [, m, d] = iso.split('-').map(Number); return `${d} ${TH_MONTHS[m - 1]}`; };
const kindLabel = (it) => (isRace(it) ? 'วันแข่ง' : it.title === 'Long run' ? 'วิ่งยาว' : KIND[it.type]);
const reduceMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Race days come from the plan itself: the Sunday whose session says แข่ง.
const RACES = WEEKS.filter((w) => /แข่ง/.test(w.sun)).map((w) => ({
  label: (w.sun.match(/แข่ง\s*(\d+K)/) || [null, ''])[1], date: addDays(mondayOf(w.week), 6),
}));

/** The big figure for a session: minutes when the plan gives them, else a word. */
function headline(it) {
  if (it.type === 'run') {
    const race = it.detail.match(/แข่ง\s*(\d+K)/);
    if (race) return { fig: race[1], word: true };
    const m = it.detail.match(/\((\d+) นาที\)/) || it.detail.match(/^(?:เดิน\/)?วิ่ง(?:เบา|ต่อเนื่อง)?\s*(\d+) นาที/);
    if (m) return { fig: m[1], unit: 'นาที' };
    if (/^Tempo/.test(it.detail)) return { fig: 'Tempo', word: true };
  }
  return { fig: KIND[it.type] || it.title, word: true };
}

let popId = null; // the session just ticked: its ring and dot play the done animation once

function renderWeek(iso) {
  const t = today();
  const mon = addDays(START, Math.floor(dayIndex(iso) / 7) * 7);
  $('weekRow').innerHTML = Array.from({ length: 7 }, (_, d) => {
    const day = addDays(mon, d);
    const it = getDay(day).items[0];
    const on = !!(it && state.ticks[it.id]);
    const cls = ['day', it && trackable(it) ? 'train' : '', it && isRace(it) ? 'race' : '', on ? 'done' : '',
      day === iso ? 'sel' : '', day === t ? 'today' : ''].filter(Boolean).join(' ');
    const label = it ? kindLabel(it) : '';
    return `<button class="${cls}" data-day="${day}" aria-label="${thaiDate(day)}${label ? ` · ${label}` : ''}${on ? ' · ทำแล้ว' : ''}"${day === iso ? ' aria-current="date"' : ''}>`
      + `<span class="dl">${DOW[d]}</span><span class="dn">${dayNum(day)}</span>`
      + `<span class="dot${it && it.id === popId ? ' pop' : ''}"></span></button>`;
  }).join('');
}

function renderToday() {
  const day = getDay(current);
  const t = today();
  const [, m, d] = current.split('-').map(Number);
  const dow = new Date(Date.UTC(...current.split('-').map((n, i) => (i === 1 ? n - 1 : +n)))).getUTCDay();
  $('dateLabel').textContent = `${current === t ? 'วันนี้ · ' : ''}${TH_DAYS[dow]} ${d} ${TH_MONTHS[m - 1]}`;
  $('goToday').hidden = current === t;
  renderWeek(current);
  const body = $('todayBody');
  const td = getDay(t);
  const pre = td.status === 'before' ? `<p class="pre">เริ่มซ้อมจริงอีก ${td.daysToStart} วัน · ปัดซ้ายขวาเพื่อดูตารางล่วงหน้า</p>` : '';
  if (day.status !== 'during') {
    const before = day.status === 'before';
    $('weekLabel').textContent = before ? 'ก่อนเริ่มแผน' : 'จบแผนแล้ว';
    $('weekBar').style.width = before ? '0%' : '100%';
    body.innerHTML = pre + `<div class="kind off"><i></i>${before ? 'ยังไม่เริ่ม' : 'ครบ 24 สัปดาห์'}</div>`
      + `<div class="fig"><span class="num${before ? '' : ' word'}">${before ? day.daysToStart : 'จบ'}</span>`
      + `<span class="unit">${before ? 'วันก่อนเริ่มแผน' : 'แผนแล้ว'}</span></div>`;
    popId = null;
    return;
  }
  const p = weekProgress(day.week, state.ticks);
  $('weekLabel').textContent = `สัปดาห์ ${day.week} / 24 · ${day.phase}`;
  $('weekBar').style.width = `${Math.round((p.done / p.total) * 100)}%`;
  const it = day.items[0];
  const h = headline(it);
  const on = !!state.ticks[it.id];
  const hint = it.type === 'weights' ? '<p class="note">ดูท่าในแท็บ “ท่าเวท”</p>' : '';
  const note = day.note ? `<p class="note">${esc(day.note)}</p>` : '';
  const act = trackable(it)
    ? `<div class="act"><button class="ring${on ? ' on' : ''}${it.id === popId ? ' pop' : ''}" data-id="${esc(it.id)}" aria-pressed="${on}" aria-label="${on ? 'ซ้อมเสร็จแล้ว แตะเพื่อยกเลิก' : 'แตะเมื่อซ้อมเสร็จ'}">`
      + `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5.5 12.5l4 4L18.5 7.5"/></svg></button>`
      + `<span class="cap">${on ? 'เสร็จแล้ว · แตะอีกครั้งเพื่อยกเลิก' : 'แตะเมื่อซ้อมเสร็จ'}</span></div>`
    : `<p class="free">${it.type === 'rest' ? 'วันพัก — ไม่ต้องติ๊ก' : 'วันแบด — ไม่ต้องติ๊ก'}</p>`;
  body.innerHTML = pre
    + `<div class="kind${trackable(it) ? '' : ' off'}"><i></i>${kindLabel(it)}</div>`
    + `<div class="fig"><span class="num${h.word ? ' word' : ''}">${esc(h.fig)}</span>${h.unit ? `<span class="unit">${h.unit}</span>` : ''}</div>`
    + `<p class="detail">${esc(it.detail)}</p>${hint}${note}${act}`;
  popId = null;
}

function renderPlan() {
  const td = getDay(today());
  const nowWeek = td.status === 'during' ? td.week : td.status === 'before' ? 1 : 25;
  let all = 0, done = 0;
  const groups = [];
  WEEKS.forEach((w) => {
    const p = weekProgress(w.week, state.ticks);
    all += p.total; done += p.done;
    const mon = mondayOf(w.week);
    const dots = Array.from({ length: 7 }, (_, d) => {
      const it = getDay(addDays(mon, d)).items[0];
      if (!trackable(it)) return '<i></i>';
      return `<i class="${state.ticks[it.id] ? 'tr ok' : isRace(it) ? 'rc' : 'tr'}"></i>`;
    }).join('');
    const cur = w.week === nowWeek;
    const row = `<button class="wk${cur ? ' current' : ''}${p.done === p.total ? ' full' : ''}" data-mon="${mon}"${cur ? ' aria-current="true"' : ''}>`
      + `<span class="tx"><span class="t">สัปดาห์ ${w.week}${cur ? '<em>สัปดาห์นี้</em>' : ''}</span>`
      + `<span class="d">${shortDate(mon)} – ${shortDate(addDays(mon, 6))}</span></span>`
      + `<span class="dots" aria-hidden="true">${dots}</span><span class="c">${p.done}/${p.total}</span></button>`;
    const last = groups[groups.length - 1];
    if (last && last.phase === w.phase) last.rows.push(row); else groups.push({ phase: w.phase, rows: [row] });
  });
  const tone = (ph) => (/แข่ง|Taper|Peak/.test(ph) ? 'race' : /เพิ่มระยะ/.test(ph) ? 'build' : 'base');
  $('planBody').innerHTML = groups.map((g) => `<section class="phase ${tone(g.phase)}"><span class="rail" aria-hidden="true"></span>`
    + `<div class="phase-in"><h2>${esc(g.phase)}</h2>${g.rows.join('')}</div></section>`).join('');
  $('planSummary').textContent = `ทำแล้ว ${done} จาก ${all} session`;
  const t = today();
  $('raceLine').innerHTML = RACES.map((r) => ({ ...r, left: dayIndex(r.date) - dayIndex(t) })).filter((r) => r.left >= 0)
    .map((r) => `<div class="race${r.left <= 7 ? ' soon' : ''}"><b>${r.left === 0 ? 'วันนี้' : r.left}</b>`
      + `<span>${r.left === 0 ? '' : 'วัน · '}แข่ง ${r.label} · ${shortDate(r.date)}</span></div>`).join('');
  planPct = all ? Math.round((done / all) * 100) : 0;
}
let planPct = 0;

function renderEx() {
  $('exBody').innerHTML = EXERCISES.map((e) => `<article class="ex"><h2>${esc(e.name)}</h2><p>${esc(e.cue)}</p>`
    + `<a href="${esc(e.url)}" target="_blank" rel="noopener">ดูวิดีโอ (${esc(e.from)}) — ต้องใช้เน็ต ${svg('out')}</a></article>`).join('');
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
    // Progress fills each time the plan opens.
    const bar = $('planBar');
    bar.style.transition = 'none'; bar.style.width = '0%';
    requestAnimationFrame(() => requestAnimationFrame(() => { bar.style.transition = ''; bar.style.width = `${planPct}%`; }));
    const cur = document.querySelector('.wk.current');
    if (cur && cur.getBoundingClientRect().top > window.innerHeight * 0.6) cur.scrollIntoView({ block: 'center' });
  }
}

/** Which control held focus, so a re-render can give it back. */
const focusKey = () => {
  const f = document.activeElement;
  if (!f || f === document.body) return null;
  if (f.matches('.ring')) return '.ring';
  if (f.matches('.day')) return 'day';
  return null;
};
const refocus = (key) => {
  if (!key) return;
  const el = key === 'day' ? document.querySelector(`.day[data-day="${current}"]`) : document.querySelector(key);
  if (el) el.focus({ preventScroll: true });
};

/** Turn the page: the current sheet leaves toward the swipe, the next one arrives from the other side. */
let turning = false;
async function turn(n, fromX = 0) {
  if (!n || turning) return;
  const key = focusKey();
  const pg = $('todayBody');
  if (reduceMotion() || document.hidden) { current = addDays(current, n); renderToday(); refocus(key); return; }
  turning = true;
  const dir = Math.sign(n);
  const w = pg.offsetWidth || 360;
  const out = pg.animate([{ transform: `translateX(${fromX}px)`, opacity: 1 - Math.min(Math.abs(fromX) / 600, 0.4) },
    { transform: `translateX(${-dir * w * 0.3}px)`, opacity: 0 }], { duration: 150, easing: 'cubic-bezier(.4,0,1,1)', fill: 'forwards' });
  // Never wait on a paused clock: if the page is backgrounded mid-turn, carry on after 220ms.
  await Promise.race([out.finished.catch(() => {}), new Promise((r) => setTimeout(r, 220))]);
  current = addDays(current, n);
  renderToday();
  refocus(key);
  pg.animate([{ transform: `translateX(${dir * w * 0.3}px)`, opacity: 0 }, { transform: 'none', opacity: 1 }],
    { duration: 320, easing: 'cubic-bezier(.2,.8,.2,1)' });
  out.cancel();
  turning = false;
}
$('prev').onclick = () => turn(-1);
$('next').onclick = () => turn(1);
$('goToday').onclick = () => turn(dayIndex(today()) - dayIndex(current));
$('weekRow').onclick = (e) => {
  const b = e.target.closest('.day[data-day]');
  if (!b || b.dataset.day === current) return;
  turn(dayIndex(b.dataset.day) - dayIndex(current));
};
$('todayBody').onclick = (e) => {
  const b = e.target.closest('button.ring[data-id]');
  if (!b) return;
  const id = b.dataset.id;
  const key = focusKey();
  if (state.ticks[id]) delete state.ticks[id]; else { state.ticks[id] = true; popId = id; }
  save(); render(); refocus(key);
};
// The page follows the finger sideways, then turns or springs back.
let drag = null;
const page = $('todayBody');
page.addEventListener('touchstart', (e) => { const t = e.touches[0]; drag = { x: t.clientX, y: t.clientY, dx: 0, lock: null }; }, { passive: true });
page.addEventListener('touchmove', (e) => {
  if (!drag) return;
  const t = e.touches[0];
  const dx = t.clientX - drag.x, dy = t.clientY - drag.y;
  if (drag.lock === null && (Math.abs(dx) > 8 || Math.abs(dy) > 8)) drag.lock = Math.abs(dx) > Math.abs(dy) ? 'x' : 'y';
  if (drag.lock !== 'x') return;
  drag.dx = dx;
  page.style.transform = `translateX(${dx * 0.85}px)`;
  page.style.opacity = String(1 - Math.min(Math.abs(dx) / 600, 0.4));
}, { passive: true });
page.addEventListener('touchend', () => {
  if (!drag) return;
  const { dx, lock } = drag;
  drag = null;
  page.style.transform = ''; page.style.opacity = '';
  if (lock !== 'x') return;
  if (Math.abs(dx) > 70) turn(dx < 0 ? 1 : -1, dx * 0.85);
  else if (!reduceMotion()) page.animate([{ transform: `translateX(${dx * 0.85}px)` }, { transform: 'none' }], { duration: 300, easing: 'cubic-bezier(.34,1.56,.64,1)' });
});
page.addEventListener('touchcancel', () => {
  if (!drag) return;
  const { dx } = drag;
  drag = null;
  page.style.transform = ''; page.style.opacity = '';
  if (dx && !reduceMotion()) page.animate([{ transform: `translateX(${dx * 0.85}px)` }, { transform: 'none' }], { duration: 300, easing: 'cubic-bezier(.34,1.56,.64,1)' });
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
