import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import * as Tone from 'tone';
import { INSTRUMENTS } from '../global/constants';
import { OCTAVE_SHIFT, shiftOctave } from '../global/sampleMaps';
import { loadSampler } from '../utils/samplerCache';
import { toPlayableNotes } from '../utils/playableNotes';
import {
  scheduleNote, scheduleScale, type PlaybackHooks,
} from '../utils/scheduleNotes';

export {
  NOTE_INTERVAL_S, NOTE_DURATION_S, SINGLE_NOTE_DURATION_S,
} from '../utils/scheduleNotes';

export type PlayerStatus = 'idle' | 'loading' | 'playing';

const errorMessage = (instrument: string): string => {
  const label = INSTRUMENTS.find((i) => i.id === instrument)?.label;
  return `Could not load ${label ?? instrument}. ` +
    'Click a note or play to retry.';
};

const safePlayable = (names: string[], shift: number): string[] => {
  try {
    return toPlayableNotes(names).map((n) => shiftOctave(n, shift));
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
  const shift = OCTAVE_SHIFT[instrument] ?? 0;
  const playable = useMemo(
    () => safePlayable(namesKey ? namesKey.split(',') : [], shift),
    [namesKey, shift],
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

  const hooks: PlaybackHooks = {
    later: (fn, seconds) => {
      timersRef.current.push(window.setTimeout(fn, seconds * 1000));
    },
    setActiveIndex,
    setPlaying: (p) => setStatus(p ? 'playing' : 'idle'),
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
    run((sampler) => scheduleNote(sampler, playable[index], index, hooks));

  const playScale = () =>
    run((sampler) => scheduleScale(sampler, playable, hooks));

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
