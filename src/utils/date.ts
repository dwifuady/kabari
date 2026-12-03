import type { DayOffset } from '../types';

const DAY_NAMES = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
const MONTH_NAMES = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'Mei',
  'Jun',
  'Jul',
  'Agu',
  'Sep',
  'Okt',
  'Nov',
  'Des',
];

export function getDateForOffset(dayOffset: DayOffset, baseDate: Date = new Date()): Date {
  const date = new Date(baseDate.getFullYear(), baseDate.getMonth(), baseDate.getDate());
  date.setDate(date.getDate() + dayOffset);
  return date;
}

export function getDayTabLabel(dayOffset: DayOffset): string {
  if (dayOffset === 0) return 'Hari Ini';
  if (dayOffset === 1) return 'Besok';
  return 'Lusa';
}

export function formatIndonesianDate(dayOffset: DayOffset, baseDate: Date = new Date()): string {
  const date = getDateForOffset(dayOffset, baseDate);
  const dayName = DAY_NAMES[date.getDay()];
  const dayNum = date.getDate();
  const monthName = MONTH_NAMES[date.getMonth()];
  return `${dayName}, ${dayNum} ${monthName}`;
}

export function formatShortTimeNow(now: Date = new Date()): string {
  const hh = String(now.getHours()).padStart(2, '0');
  const mm = String(now.getMinutes()).padStart(2, '0');
  return `${hh}.${mm}`;
}

export function addMinutesToSlot(slot: string, minutesToAdd: number): string {
  const match = slot.match(/^(\d{1,2})[:.](\d{2})$/);
  if (!match) return slot;
  const totalMinutes = Number(match[1]) * 60 + Number(match[2]) + minutesToAdd;
  const hh = String(Math.floor(totalMinutes / 60) % 24).padStart(2, '0');
  const mm = String(totalMinutes % 60).padStart(2, '0');
  return `${hh}:${mm}`;
}
