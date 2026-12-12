export function toMinutes(time: string): number {
  const match = /^(\d{1,2}):(\d{2})$/.exec(time.trim());
  if (!match) return Infinity;
  const hours = Number(match[1]);
  const mins = Number(match[2]);
  if (hours > 23 || mins > 59) return Infinity;
  return hours * 60 + mins;
}

export function isValidTime(time: string): boolean {
  return toMinutes(time) !== Infinity;
}

export function formatTime(time: string): string {
  const total = toMinutes(time);
  if (total === Infinity) return time;
  const hours = Math.floor(total / 60);
  const mins = total % 60;
  const suffix = hours >= 12 ? "PM" : "AM";
  const hour12 = hours % 12 === 0 ? 12 : hours % 12;
  return `${hour12}:${String(mins).padStart(2, "0")} ${suffix}`;
}

export function sortByTime<T>(items: T[], getTime: (item: T) => string): T[] {
  return [...items].sort((a, b) => {
    const ta = toMinutes(getTime(a));
    const tb = toMinutes(getTime(b));
    if (ta === tb) return 0;
    return ta < tb ? -1 : 1;
  });
}


export function parseTime(
  time: string,
): { hour12: number; minute: number; pm: boolean } | null {
  const total = toMinutes(time);
  if (total === Infinity) return null;
  const hours = Math.floor(total / 60);
  return {
    hour12: hours % 12 === 0 ? 12 : hours % 12,
    minute: total % 60,
    pm: hours >= 12,
  };
}

export function buildTime(hour12: number, minute: number, pm: boolean): string {
  const hours = (hour12 % 12) + (pm ? 12 : 0);
  return `${String(hours).padStart(2, "0")}:${String(minute).padStart(2, "0")}`;
}