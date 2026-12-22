import type * as Tone from 'tone';

export const NOTE_INTERVAL_S = 0.45;
export const NOTE_DURATION_S = 0.6;
export const SINGLE_NOTE_DURATION_S = 0.8;

/** Runs `fn` after `seconds`; the owner must be able to cancel it all. */
export type Later = (fn: () => void, seconds: number) => void;

export interface PlaybackHooks {
  later: Later;
  setActiveIndex: (index: number | null) => void;
  setPlaying: (playing: boolean) => void;
}

/**
 * Nothing is scheduled ahead in the AudioContext: `triggerAttackRelease`
 * with a future time registers its release immediately, so `releaseAll()`
 * could no longer stop it. Each note is attacked from a timer instead and
 * released by another one; cancelling the timers + `releaseAll()` silences
 * everything.
 */
const strike = (
  sampler: Tone.Sampler, note: string, seconds: number, hooks: PlaybackHooks,
  delay: number,
) => {
  hooks.later(() => sampler.triggerAttack(note), delay);
  hooks.later(() => sampler.triggerRelease(note), delay + seconds);
};

/** Plays one note, highlighting card `index` while it sounds. */
export function scheduleNote(
  sampler: Tone.Sampler, note: string, index: number, hooks: PlaybackHooks,
): void {
  strike(sampler, note, SINGLE_NOTE_DURATION_S, hooks, 0);
  hooks.later(() => hooks.setActiveIndex(index), 0);
  hooks.later(() => hooks.setActiveIndex(null), SINGLE_NOTE_DURATION_S);
}

/**
 * Plays the pitches in order. The last one (octave) has no card: it clears
 * the highlight. Playing ends when the last note is released.
 */
export function scheduleScale(
  sampler: Tone.Sampler, notes: string[], hooks: PlaybackHooks,
): void {
  const last = notes.length - 1;
  notes.forEach((note, i) => {
    const delay = i * NOTE_INTERVAL_S;
    strike(sampler, note, NOTE_DURATION_S, hooks, delay);
    hooks.later(() => hooks.setActiveIndex(i < last ? i : null), delay);
  });
  hooks.setPlaying(true);
  hooks.later(() => hooks.setPlaying(false),
    last * NOTE_INTERVAL_S + NOTE_DURATION_S);
}
