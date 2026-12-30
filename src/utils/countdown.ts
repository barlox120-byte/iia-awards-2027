export const GALA_DATE_ISO = '2027-06-26T18:00:00+01:00';
export const GALA_TARGET_MS = new Date(GALA_DATE_ISO).getTime();

export interface CountdownParts {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isComplete: boolean;
}

export function getCountdownParts(
  nowMs: number,
  targetMs: number = GALA_TARGET_MS
): CountdownParts {
  const diffMs = Math.max(0, targetMs - nowMs);
  if (diffMs === 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isComplete: true };
  }

  const totalSeconds = Math.floor(diffMs / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return { days, hours, minutes, seconds, isComplete: false };
}

export function padTwo(value: number): string {
  return String(Math.max(0, Math.floor(value))).padStart(2, '0');
}
