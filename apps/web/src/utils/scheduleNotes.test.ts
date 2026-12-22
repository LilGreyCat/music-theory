import { beforeEach, afterEach, describe, expect, it, vi } from 'vitest';
import type * as Tone from 'tone';
import {
  NOTE_DURATION_S, NOTE_INTERVAL_S, SINGLE_NOTE_DURATION_S,
  scheduleNote, scheduleScale, type PlaybackHooks,
} from './scheduleNotes';

let timers: ReturnType<typeof setTimeout>[] = [];
const cancelAll = () => {
  timers.forEach(clearTimeout);
  timers = [];
};

const sampler = {
  triggerAttack: vi.fn(),
  triggerRelease: vi.fn(),
};
const fake = sampler as unknown as Tone.Sampler;

const hooks = {
  later: vi.fn((fn: () => void, seconds: number) => {
    timers.push(setTimeout(fn, seconds * 1000));
  }),
  setActiveIndex: vi.fn(),
  setPlaying: vi.fn(),
} satisfies PlaybackHooks;

const ms = (s: number) => Math.round(s * 1000);
const NOTES = ['C4', 'D4', 'E4', 'F4', 'G4', 'A4', 'B4', 'C5'];

beforeEach(() => {
  vi.useFakeTimers();
  timers = [];
  vi.clearAllMocks();
});

afterEach(() => {
  cancelAll();
  vi.useRealTimers();
});

describe('scheduleScale', () => {
  it('triggers nothing synchronously', () => {
    scheduleScale(fake, NOTES, hooks);
    expect(sampler.triggerAttack).not.toHaveBeenCalled();
    expect(sampler.triggerRelease).not.toHaveBeenCalled();
    expect(hooks.setActiveIndex).not.toHaveBeenCalled();
  });

  it('attacks note i at i * NOTE_INTERVAL_S and highlights it', () => {
    scheduleScale(fake, NOTES, hooks);
    vi.advanceTimersByTime(0);
    expect(sampler.triggerAttack).toHaveBeenCalledTimes(1);
    expect(sampler.triggerAttack).toHaveBeenLastCalledWith('C4');
    expect(hooks.setActiveIndex).toHaveBeenLastCalledWith(0);

    for (let i = 1; i < NOTES.length; i++) {
      vi.advanceTimersByTime(ms(NOTE_INTERVAL_S) - 1);
      expect(sampler.triggerAttack).toHaveBeenCalledTimes(i);
      vi.advanceTimersByTime(1);
      expect(sampler.triggerAttack).toHaveBeenCalledTimes(i + 1);
      expect(sampler.triggerAttack).toHaveBeenLastCalledWith(NOTES[i]);
      expect(hooks.setActiveIndex).toHaveBeenLastCalledWith(
        i < NOTES.length - 1 ? i : null,
      );
    }
  });

  it('the octave note (last) clears the highlight with null', () => {
    scheduleScale(fake, NOTES, hooks);
    vi.advanceTimersByTime(ms((NOTES.length - 1) * NOTE_INTERVAL_S));
    expect(hooks.setActiveIndex).toHaveBeenLastCalledWith(null);
    expect(hooks.setActiveIndex).not.toHaveBeenCalledWith(NOTES.length - 1);
  });

  it('releases each note at delay + NOTE_DURATION_S', () => {
    scheduleScale(fake, NOTES, hooks);
    vi.advanceTimersByTime(ms(NOTE_DURATION_S) - 1);
    expect(sampler.triggerRelease).not.toHaveBeenCalled();
    vi.advanceTimersByTime(1);
    expect(sampler.triggerRelease).toHaveBeenCalledTimes(1);
    expect(sampler.triggerRelease).toHaveBeenLastCalledWith('C4');

    for (let i = 1; i < NOTES.length; i++) {
      vi.advanceTimersByTime(ms(NOTE_INTERVAL_S));
      expect(sampler.triggerRelease).toHaveBeenCalledTimes(i + 1);
      expect(sampler.triggerRelease).toHaveBeenLastCalledWith(NOTES[i]);
    }
  });

  it('sets playing true at once, false when the last note is released', () => {
    scheduleScale(fake, NOTES, hooks);
    expect(hooks.setPlaying).toHaveBeenCalledTimes(1);
    expect(hooks.setPlaying).toHaveBeenLastCalledWith(true);

    const end = ms((NOTES.length - 1) * NOTE_INTERVAL_S + NOTE_DURATION_S);
    vi.advanceTimersByTime(end - 1);
    expect(hooks.setPlaying).toHaveBeenCalledTimes(1);
    vi.advanceTimersByTime(1);
    expect(hooks.setPlaying).toHaveBeenCalledTimes(2);
    expect(hooks.setPlaying).toHaveBeenLastCalledWith(false);
  });

  it('REGRESSION stop: cancelAll mid-scale prevents any further attack', () => {
    scheduleScale(fake, NOTES, hooks);
    vi.advanceTimersByTime(ms(3.5 * NOTE_INTERVAL_S));
    const attacks = sampler.triggerAttack.mock.calls.length;
    const releases = sampler.triggerRelease.mock.calls.length;
    expect(attacks).toBe(4);

    cancelAll();
    vi.advanceTimersByTime(10_000);
    expect(sampler.triggerAttack).toHaveBeenCalledTimes(attacks);
    expect(sampler.triggerRelease).toHaveBeenCalledTimes(releases);
    expect(hooks.setPlaying).not.toHaveBeenCalledWith(false);
  });

  it('handles an empty list without scheduling notes', () => {
    scheduleScale(fake, [], hooks);
    vi.advanceTimersByTime(10_000);
    expect(sampler.triggerAttack).not.toHaveBeenCalled();
  });
});

describe('scheduleNote', () => {
  it('attacks at t=0 via a timer, not synchronously', () => {
    scheduleNote(fake, 'E4', 2, hooks);
    expect(sampler.triggerAttack).not.toHaveBeenCalled();
    vi.advanceTimersByTime(0);
    expect(sampler.triggerAttack).toHaveBeenCalledTimes(1);
    expect(sampler.triggerAttack).toHaveBeenCalledWith('E4');
  });

  it('releases at SINGLE_NOTE_DURATION_S', () => {
    scheduleNote(fake, 'E4', 2, hooks);
    vi.advanceTimersByTime(ms(SINGLE_NOTE_DURATION_S) - 1);
    expect(sampler.triggerRelease).not.toHaveBeenCalled();
    vi.advanceTimersByTime(1);
    expect(sampler.triggerRelease).toHaveBeenCalledWith('E4');
  });

  it('highlights the card then clears it with null', () => {
    scheduleNote(fake, 'E4', 2, hooks);
    vi.advanceTimersByTime(0);
    expect(hooks.setActiveIndex).toHaveBeenLastCalledWith(2);
    vi.advanceTimersByTime(ms(SINGLE_NOTE_DURATION_S));
    expect(hooks.setActiveIndex).toHaveBeenLastCalledWith(null);
    expect(hooks.setActiveIndex).toHaveBeenCalledTimes(2);
  });

  it('does not touch the playing state', () => {
    scheduleNote(fake, 'E4', 2, hooks);
    vi.advanceTimersByTime(10_000);
    expect(hooks.setPlaying).not.toHaveBeenCalled();
  });

  it('cancelAll before the release stops further triggers', () => {
    scheduleNote(fake, 'E4', 2, hooks);
    vi.advanceTimersByTime(0);
    cancelAll();
    vi.advanceTimersByTime(10_000);
    expect(sampler.triggerRelease).not.toHaveBeenCalled();
  });
});
