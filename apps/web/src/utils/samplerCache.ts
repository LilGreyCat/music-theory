import * as Tone from 'tone';
import { INSTRUMENTS } from '../global/constants';
import { SAMPLE_NOTES } from '../global/sampleMaps';

export const LOAD_TIMEOUT_MS = 15_000;

/** Module-level on purpose: Scale is unmounted on every refetch. */
const cache = new Map<string, Promise<Tone.Sampler>>();

const sampleUrls = (id: string): Record<string, string> => {
  const notes = SAMPLE_NOTES[id] ?? [];
  return Object.fromEntries(
    notes.map((note) => [note, `${note.replace('#', 's')}.mp3`]),
  );
};

const createSampler = (id: string): Promise<Tone.Sampler> =>
  new Promise((resolve, reject) => {
    let settled = false; // onload/onerror/timeout: the first one wins
    const settle = (action: () => void): boolean => {
      if (settled) return false;
      settled = true;
      clearTimeout(timer);
      action();
      return true;
    };
    const fail = (err: Error) =>
      settle(() => {
        sampler.dispose();
        reject(err);
      });

    const sampler: Tone.Sampler = new Tone.Sampler({
      urls: sampleUrls(id),
      baseUrl: `${import.meta.env.BASE_URL}samples/${id}/`,
      onload: () => settle(() => resolve(sampler)),
      onerror: fail,
    }).toDestination();

    const timer = setTimeout(
      () => fail(new Error(`Loading ${id} timed out`)),
      LOAD_TIMEOUT_MS,
    );
  });

/** Loads an instrument once per session; a failed load can be retried. */
export function loadSampler(id: string): Promise<Tone.Sampler> {
  if (!INSTRUMENTS.some((i) => i.id === id) || !SAMPLE_NOTES[id]) {
    return Promise.reject(new Error(`Unknown instrument: ${id}`));
  }
  const cached = cache.get(id);
  if (cached) return cached;

  const promise = createSampler(id);
  cache.set(id, promise);
  promise.catch(() => cache.delete(id));
  return promise;
}

/** Test only: forgets every cached sampler (the cache is module state). */
export function resetSamplerCache(): void {
  cache.clear();
}
