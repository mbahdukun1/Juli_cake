import { strings } from './i18n';

export function today(): Date {
  const d = new Date();
  return new Date(d.getFullYear(), d.getMonth(), d.getDate());
}

export function addDays(date: Date, days: number): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate() + days);
}

export function dateKey(date: Date): string {
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${date.getFullYear()}-${m}-${d}`;
}

export function formatFull(date: Date): string {
  const t = strings();
  return `${t.daysLong[date.getDay()]}, ${date.getDate()} ${t.monthsLong[date.getMonth()]} ${date.getFullYear()}`;
}

export function formatChip(date: Date): { day: string; num: string; month: string } {
  const t = strings();
  return {
    day: t.days[date.getDay()],
    num: String(date.getDate()),
    month: t.months[date.getMonth()],
  };
}

export function relativeLabel(date: Date): string | null {
  const diff = Math.round((date.getTime() - today().getTime()) / 86_400_000);
  return strings().relative[diff] ?? null;
}
