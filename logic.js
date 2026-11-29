import { START, WEEKS } from './plan.js';

const DAY = 86400000;
const utc = (iso) => {
  const [y, m, d] = iso.split('-').map(Number);
  return Date.UTC(y, m - 1, d);
};

/** Calendar days from START (0 on START). */
export const dayIndex = (iso) => Math.round((utc(iso) - utc(START)) / DAY);

/** Local date → 'YYYY-MM-DD'. */
export const toISO = (date) => {
  const p = (n) => String(n).padStart(2, '0');
  return `${date.getFullYear()}-${p(date.getMonth() + 1)}-${p(date.getDate())}`;
};

/** 'YYYY-MM-DD' shifted by n days. */
export const addDays = (iso, n) => new Date(utc(iso) + n * DAY).toISOString().slice(0, 10);

const item = (iso, type, title, detail) => ({ id: `${iso}:${type}`, type, title, detail });

/** Items for one day of a given week (dow: 0=Mon … 6=Sun). */
function itemsFor(iso, w, dow) {
  switch (dow) {
    case 0: return [item(iso, 'run', 'วิ่ง', w.mon)];
    case 3: return [item(iso, 'run', 'วิ่ง', w.thu)];
    case 6: return [item(iso, 'run', w.sun.includes('แข่ง') ? 'วันแข่ง' : 'Long run', w.sun)];
    case 1: case 5: return [item(iso, 'badminton', 'แบด', 'ตีแบดตามปกติ')];
    case 2: return [item(iso, 'weights', 'เวท', w.weights)];
    case 4: return w.wedOnly
      ? [item(iso, 'rest', 'พัก', 'งดเวท — เก็บแรงไว้วันแข่ง')]
      : [item(iso, 'weights', 'เวท', w.weights)];
  }
}

export function getDay(iso) {
  const i = dayIndex(iso);
  if (i < 0) return { status: 'before', daysToStart: -i, items: [] };
  const wi = Math.floor(i / 7);
  if (wi >= WEEKS.length) return { status: 'after', items: [] };
  const w = WEEKS[wi];
  return { status: 'during', week: w.week, phase: w.phase, note: w.note, items: itemsFor(iso, w, i % 7) };
}

/** Done/total of trackable sessions (runs + weights) in a week. */
export function weekProgress(week, ticks) {
  const mon = addDays(START, (week - 1) * 7);
  let done = 0, total = 0;
  for (let d = 0; d < 7; d++) {
    for (const it of getDay(addDays(mon, d)).items) {
      if (it.type !== 'run' && it.type !== 'weights') continue;
      total++;
      if (ticks[it.id]) done++;
    }
  }
  return { done, total };
}

const isTicks = (t) => t && typeof t === 'object' && !Array.isArray(t);

/** Parse stored state. Missing → empty; unreadable → empty with corrupt: true (caller must not overwrite blindly). */
export function loadState(raw) {
  if (raw == null) return { ticks: {} };
  try {
    const s = JSON.parse(raw);
    if (s && isTicks(s.ticks)) return { ticks: { ...s.ticks } };
  } catch { /* fall through */ }
  return { ticks: {}, corrupt: true };
}

/** Day to show after the app wakes: follow the calendar only if the user was looking at "today". */
export const rollDay = (current, lastToday, nowToday) => (current === lastToday ? nowToday : current);

export function mergeImport(state, raw) {
  let s;
  try { s = JSON.parse(raw); } catch { return { ok: false, state, error: 'ไฟล์ไม่ใช่ JSON' }; }
  if (!s || !isTicks(s.ticks)) return { ok: false, state, error: 'ไม่พบข้อมูลการติ๊กในไฟล์' };
  return { ok: true, state: { ticks: { ...state.ticks, ...s.ticks } } };
}
