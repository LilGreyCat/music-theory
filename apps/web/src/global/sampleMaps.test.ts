import { describe, expect, it } from 'vitest';
import { DEFAULT_INSTRUMENT, INSTRUMENTS } from './constants';
import { SAMPLE_NOTES } from './sampleMaps';

/**
 * Files really present in `public/samples/<id>/*.mp3`, as "<id>/<file>".
 * `import.meta.glob` lists the filesystem at transform time (no module is
 * loaded) and needs no Node typings, unlike `node:fs`.
 */
const present = new Set(
  Object.keys(import.meta.glob('../../public/samples/*/*.mp3')).map((path) =>
    path.replace('../../public/samples/', ''),
  ),
);

/** Tone note to file name, as the sample library does: C#4 -> Cs4.mp3. */
const fileOf = (note: string): string => `${note.replace('#', 's')}.mp3`;

const ids = INSTRUMENTS.map((instrument) => instrument.id);

describe('instrument list', () => {
  it('has unique ids and non-empty labels', () => {
    expect(new Set(ids).size).toBe(ids.length);
    for (const { label } of INSTRUMENTS) expect(label.trim()).not.toBe('');
  });

  it('contains the default instrument', () => {
    expect(ids).toContain(DEFAULT_INSTRUMENT);
  });
});

describe('sample map consistency', () => {
  it('finds the sample files (guards against a wrong glob path)', () => {
    expect(present.size).toBeGreaterThan(0);
  });

  it('has a map entry for every instrument and no extra entry', () => {
    expect(Object.keys(SAMPLE_NOTES).sort()).toEqual([...ids].sort());
  });

  it.each(ids)('%s: notes are valid, sharp-only and unique', (id) => {
    const notes = SAMPLE_NOTES[id];
    expect(notes.length).toBeGreaterThan(0);
    for (const note of notes) expect(note).toMatch(/^[A-G]#?\d$/);
    expect(new Set(notes).size).toBe(notes.length);
  });

  it.each(ids)('%s: every referenced file exists on disk', (id) => {
    const missing = SAMPLE_NOTES[id]
      .map((note) => `${id}/${fileOf(note)}`)
      .filter((file) => !present.has(file));
    expect(missing).toEqual([]);
  });

  it.each(ids)('%s: no orphan mp3 on disk', (id) => {
    const expected = new Set(SAMPLE_NOTES[id].map((n) => `${id}/${fileOf(n)}`));
    const orphans = [...present]
      .filter((file) => file.startsWith(`${id}/`))
      .filter((file) => !expected.has(file));
    expect(orphans).toEqual([]);
  });

  it('has no sample folder without an instrument', () => {
    const folders = new Set([...present].map((file) => file.split('/')[0]));
    expect([...folders].sort()).toEqual([...ids].sort());
  });
});
