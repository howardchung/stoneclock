import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  triggerVibration,
  VIBRATE_START_PATTERN,
  VIBRATE_STOP_PATTERN,
} from './haptics';

describe('haptics', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('calls navigator.vibrate with the given pattern when supported', () => {
    const vibrate = vi.fn().mockReturnValue(true);
    vi.stubGlobal('navigator', { vibrate });

    expect(triggerVibration(VIBRATE_START_PATTERN)).toBe(true);
    expect(vibrate).toHaveBeenCalledWith(VIBRATE_START_PATTERN);

    expect(triggerVibration(VIBRATE_STOP_PATTERN)).toBe(true);
    expect(vibrate).toHaveBeenCalledWith(VIBRATE_STOP_PATTERN);
  });

  it('returns false without throwing when navigator.vibrate is unavailable', () => {
    vi.stubGlobal('navigator', {});
    expect(triggerVibration(VIBRATE_START_PATTERN)).toBe(false);
  });

  it('returns false if navigator.vibrate throws', () => {
    const vibrate = vi.fn().mockImplementation(() => {
      throw new Error('blocked');
    });
    vi.stubGlobal('navigator', { vibrate });
    expect(triggerVibration(VIBRATE_STOP_PATTERN)).toBe(false);
  });
});
