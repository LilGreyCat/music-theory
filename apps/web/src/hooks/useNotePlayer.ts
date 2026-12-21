import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import * as Tone from 'tone';
import { INSTRUMENTS } from '../global/constants';
import { loadSampler } from '../utils/samplerCache';
import { toPlayableNotes } from '../utils/playableNotes';

export const NOTE_INTERVAL_S = 0.45;
export const NOTE_DURATION_S = 0.6;
export const SINGLE_NOTE_DURATION_S = 0.8;

export type PlayerStatus = 'idle' | 'loading' | 'playing';

const errorMessage = (instrument: string): string => {
  const label = INSTRUMENTS.find((i) => i.id === instrument)?.label;
  return `Could not load ${label ?? instrument}. ` +
    'Click a note or play to retry.';
};

const safePlayable = (names: string[]): string[] => {
  try {
    return toPlayableNotes(names);
  } catch (err) {
    console.error(err);
    return [];
  }
};

/**
 * Plays the notes of a scale (names without octave) with an instrument.
 * Stops on unmount and whenever the notes or the instrument change.
 */
export const useNotePlayer = (names: string[], instrument: string) => {
  const namesKey = names.join(',');
  const playable = useMemo(
    () => safePlayable(namesKey ? namesKey.split(',') : []),
    [namesKey],
  );

  const [status, setStatus] = useState<PlayerStatus>('idle');
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);

  const samplerRef = useRef<Tone.Sampler | null>(null);
  const loadedIdRef = useRef<string | null>(null);
  const timersRef = useRef<number[]>([]);
  const requestRef = useRef(0);
  const loadingRef = useRef(false);
  const mountedRef = useRef(true);

  const later = (fn: () => void, seconds: number) => {
    timersRef.current.push(window.setTimeout(fn, seconds * 1000));
  };

  const halt = useCallback(() => {
    timersRef.current.forEach(window.clearTimeout);
    timersRef.current = [];
    samplerRef.current?.releaseAll();
    setActiveIndex(null);
    setStatus((s) => (s === 'loading' ? s : 'idle'));
  }, []);

  const stop = useCallback(() => {
    requestRef.current++; // cancels any pending action
    halt();
  }, [halt]);

  const load = async (): Promise<Tone.Sampler | null> => {
    if (loadedIdRef.current === instrument) return samplerRef.current;
    loadingRef.current = true;
    setStatus('loading');
    try {
      const sampler = await loadSampler(instrument);
      samplerRef.current = sampler;
      loadedIdRef.current = instrument;
      return sampler;
    } catch (err) {
      console.error(err);
      return null;
    } finally {
      loadingRef.current = false;
      if (mountedRef.current) setStatus('idle');
    }
  };

  const run = async (play: (sampler: Tone.Sampler) => void) => {
    if (loadingRef.current || playable.length === 0) return;
    const unlocked = Tone.start(); // must start inside the user gesture
    halt();
    const request = ++requestRef.current;
    setError(null);

    const sampler = await load();
    await unlocked.catch(console.error);
    if (!mountedRef.current || request !== requestRef.current) return;
    if (!sampler) {
      setError(errorMessage(instrument));
      return;
    }
    play(sampler);
  };

  const playNote = (index: number) =>
    run((sampler) => {
      sampler.triggerAttackRelease(
        playable[index], SINGLE_NOTE_DURATION_S, Tone.now(),
      );
      setActiveIndex(index);
      later(() => setActiveIndex(null), SINGLE_NOTE_DURATION_S);
    });

  const playScale = () =>
    run((sampler) => {
      const start = Tone.now();
      const count = playable.length;
      playable.forEach((note, i) => {
        sampler.triggerAttackRelease(
          note, NOTE_DURATION_S, start + i * NOTE_INTERVAL_S,
        );
        // The last pitch (octave) has no card: it clears the highlight.
        later(() => setActiveIndex(i < count - 1 ? i : null),
          i * NOTE_INTERVAL_S);
      });
      setStatus('playing');
      later(() => setStatus('idle'),
        (count - 1) * NOTE_INTERVAL_S + NOTE_DURATION_S);
    });

  // Stop on instrument/notes change (cleanup) and on unmount.
  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
      stop();
      setError(null);
    };
  }, [instrument, namesKey, stop]);

  return {
    status,
    loading: status === 'loading',
    playing: status === 'playing',
    activeIndex,
    error,
    dismissError: () => setError(null),
    playNote,
    playScale,
    stop,
  };
};
