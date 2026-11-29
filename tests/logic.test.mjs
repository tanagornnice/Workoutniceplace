import test from 'node:test';
import assert from 'node:assert/strict';
import { dayIndex, getDay, weekProgress, loadState, mergeImport } from '../logic.js';
import { WEEKS, EXERCISES } from '../plan.js';

test('plan data shape', () => {
  assert.equal(WEEKS.length, 24);
  assert.equal(EXERCISES.length, 7);
});

test('dayIndex uses calendar days across month ends', () => {
  assert.equal(dayIndex('2027-01-04'), 0);
  assert.equal(dayIndex('2027-02-01'), 28);
  assert.equal(dayIndex('2027-03-01'), 56);
});

test('Monday week 1 is a run', () => {
  const d = getDay('2027-01-04');
  assert.equal(d.status, 'during');
  assert.equal(d.week, 1);
  assert.equal(d.items.length, 1);
  assert.equal(d.items[0].type, 'run');
  assert.equal(d.items[0].id, '2027-01-04:run');
});

test('Tuesday is badminton, Wednesday weights', () => {
  assert.equal(getDay('2027-01-05').items[0].type, 'badminton');
  assert.equal(getDay('2027-01-06').items[0].type, 'weights');
});

test('race weeks: Friday rest, Wednesday light', () => {
  assert.equal(getDay('2027-03-26').items[0].type, 'rest');
  assert.equal(getDay('2027-06-18').items[0].type, 'rest');
  assert.match(getDay('2027-03-24').items[0].detail, /เบา/);
});

test('race day labels', () => {
  assert.match(getDay('2027-03-28').items[0].detail, /แข่ง 5K/);
  assert.match(getDay('2027-06-20').items[0].detail, /แข่ง 10K/);
});

test('outside the plan', () => {
  const b = getDay('2026-12-01');
  assert.equal(b.status, 'before');
  assert.equal(b.daysToStart, 34);
  assert.equal(getDay('2027-06-21').status, 'after');
});

test('weekProgress counts runs + weights', () => {
  assert.deepEqual(weekProgress(1, {}), { done: 0, total: 5 });
  assert.equal(weekProgress(12, {}).total, 4);
  assert.deepEqual(weekProgress(1, { '2027-01-04:run': true }), { done: 1, total: 5 });
});

test('loadState tolerates bad input', () => {
  assert.deepEqual(loadState('{bad').ticks, {});
  assert.deepEqual(loadState(null), { ticks: {} });
  assert.deepEqual(loadState('{"ticks":{"a":true}}'), { ticks: { a: true } });
});

test('mergeImport rejects invalid and keeps state', () => {
  const state = { ticks: { x: true } };
  const r = mergeImport(state, 'nope');
  assert.equal(r.ok, false);
  assert.deepEqual(r.state, { ticks: { x: true } });
  const ok = mergeImport(state, '{"ticks":{"y":true}}');
  assert.equal(ok.ok, true);
  assert.deepEqual(ok.state.ticks, { x: true, y: true });
});

test('loadState flags corrupt data (I1)', () => {
  assert.equal(loadState('{bad').corrupt, true);
  assert.equal(loadState(null).corrupt, undefined);
});

test('rollDay follows today only when user was on today (I2)', async () => {
  const { rollDay } = await import('../logic.js');
  assert.equal(rollDay('2027-01-04', '2027-01-04', '2027-01-05'), '2027-01-05');
  assert.equal(rollDay('2027-01-10', '2027-01-04', '2027-01-05'), '2027-01-10');
});
