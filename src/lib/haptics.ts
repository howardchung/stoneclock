export const VIBRATE_START_PATTERN = 25;
export const VIBRATE_STOP_PATTERN = [25, 40, 25];

export function triggerVibration(pattern: number | number[]): boolean {
  if (typeof navigator === 'undefined' || typeof navigator.vibrate !== 'function') {
    return false;
  }
  try {
    return navigator.vibrate(pattern);
  } catch {
    return false;
  }
}
