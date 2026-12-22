import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

interface SamplerOptions {
  urls: Record<string, string>;
  baseUrl: string;
  onload: () => void;
  onerror: (err: Error) => void;
}

const created = vi.hoisted(() => [] as FakeSampler[]);

interface FakeSampler {
  options: SamplerOptions;
  dispose: ReturnType<typeof vi.fn>;
  toDestination: () => FakeSampler;
}

vi.mock('tone', () => ({
  Sampler: class implements FakeSampler {
    options: SamplerOptions;
    dispose = vi.fn();
    constructor(options: SamplerOptions) {
      this.options = options;
      created.push(this);
    }
    toDestination() {
      return this;
    }
  },
}));

import { SAMPLE_NOTES } from '../global/sampleMaps';
import {
  LOAD_TIMEOUT_MS, loadSampler, resetSamplerCache,
} from './samplerCache';

beforeEach(() => {
  vi.useFakeTimers();
  created.length = 0;
  resetSamplerCache();
});

afterEach(() => {
  vi.useRealTimers();
});

describe('loadSampler: deduplication', () => {
  it('builds a single Sampler for concurrent calls on one instrument', async () => {
    const a = loadSampler('piano');
    const b = loadSampler('piano');
    expect(created).toHaveLength(1);
    expect(a).toBe(b);

    created[0].options.onload();
    const [sa, sb] = await Promise.all([a, b]);
    expect(sa).toBe(created[0]);
    expect(sb).toBe(created[0]);
  });

  it('reuses the loaded sampler on later calls', async () => {
    const first = loadSampler('piano');
    created[0].options.onload();
    await first;
    await expect(loadSampler('piano')).resolves.toBe(created[0]);
    expect(created).toHaveLength(1);
  });

  it('builds distinct samplers for different instruments', () => {
    void loadSampler('piano');
    void loadSampler('harp');
    expect(created).toHaveLength(2);
    expect(created[0]).not.toBe(created[1]);
  });
});

describe('loadSampler: configuration', () => {
  it('uses /samples/<id>/ and exactly the files of SAMPLE_NOTES', () => {
    for (const id of Object.keys(SAMPLE_NOTES)) {
      void loadSampler(id);
      const { baseUrl, urls } = created[created.length - 1].options;
      expect(baseUrl).toBe(`/samples/${id}/`);
      expect(Object.keys(urls)).toEqual(SAMPLE_NOTES[id]);
      expect(Object.values(urls)).toEqual(
        SAMPLE_NOTES[id].map((n) => `${n.replace('#', 's')}.mp3`),
      );
    }
  });
});

describe('loadSampler: failures', () => {
  it('rejects on onerror, evicts the entry, and retries with a new Sampler', async () => {
    const first = loadSampler('piano');
    const failure = expect(first).rejects.toThrow('404');
    created[0].options.onerror(new Error('404'));
    await failure;
    expect(created[0].dispose).toHaveBeenCalledTimes(1);

    const retry = loadSampler('piano');
    expect(created).toHaveLength(2);
    expect(retry).not.toBe(first);
    created[1].options.onload();
    await expect(retry).resolves.toBe(created[1]);
  });

  it('rejects on timeout, evicts, and disposes exactly once', async () => {
    const promise = loadSampler('flute');
    const failure = expect(promise).rejects.toThrow('timed out');
    await vi.advanceTimersByTimeAsync(LOAD_TIMEOUT_MS);
    await failure;
    expect(created[0].dispose).toHaveBeenCalledTimes(1);

    void loadSampler('flute');
    expect(created).toHaveLength(2);
  });

  it('does not time out just before LOAD_TIMEOUT_MS', async () => {
    const promise = loadSampler('flute');
    await vi.advanceTimersByTimeAsync(LOAD_TIMEOUT_MS - 1);
    expect(created[0].dispose).not.toHaveBeenCalled();
    created[0].options.onload();
    await expect(promise).resolves.toBe(created[0]);
  });

  it('ignores onload arriving after the timeout (no double dispose)', async () => {
    const promise = loadSampler('flute');
    const failure = expect(promise).rejects.toThrow('timed out');
    await vi.advanceTimersByTimeAsync(LOAD_TIMEOUT_MS);
    await failure;

    created[0].options.onload();
    created[0].options.onerror(new Error('late'));
    await vi.advanceTimersByTimeAsync(LOAD_TIMEOUT_MS);
    expect(created[0].dispose).toHaveBeenCalledTimes(1);
    await expect(promise).rejects.toThrow('timed out');
  });

  it('ignores onerror after onload and keeps the entry cached', async () => {
    const promise = loadSampler('harp');
    created[0].options.onload();
    await promise;

    created[0].options.onerror(new Error('late'));
    await vi.advanceTimersByTimeAsync(LOAD_TIMEOUT_MS);
    expect(created[0].dispose).not.toHaveBeenCalled();
    await expect(loadSampler('harp')).resolves.toBe(created[0]);
    expect(created).toHaveLength(1);
  });

  it('clears the timeout once loaded (no dispose later)', async () => {
    const promise = loadSampler('harp');
    created[0].options.onload();
    await promise;
    await vi.advanceTimersByTimeAsync(LOAD_TIMEOUT_MS * 2);
    expect(created[0].dispose).not.toHaveBeenCalled();
  });
});

describe('loadSampler: unknown instrument', () => {
  it.each(['../etc', '__proto__', '', 'constructor', 'Piano'])(
    'rejects %j without building a Sampler',
    async (id) => {
      await expect(loadSampler(id)).rejects.toThrow(
        `Unknown instrument: ${id}`,
      );
      expect(created).toHaveLength(0);
    },
  );
});
