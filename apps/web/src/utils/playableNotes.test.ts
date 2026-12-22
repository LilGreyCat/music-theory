import { describe, expect, it } from 'vitest';
import { NOTES } from '../global/constants';
import { toPlayableNotes } from './playableNotes';

const SEMITONES: Record<string, number> = {
  C: 0, 'C#': 1, D: 2, 'D#': 3, E: 4, F: 5,
  'F#': 6, G: 7, 'G#': 8, A: 9, 'A#': 10, B: 11,
};

/** Independent MIDI parser for sharp-only Tone names ("C#4" -> 61). */
const midiOf = (pitch: string): number => {
  const match = /^([A-G]#?)(-?\d+)$/.exec(pitch);
  if (!match) throw new Error(`Not a sharp-only Tone pitch: ${pitch}`);
  return (Number(match[2]) + 1) * 12 + SEMITONES[match[1]];
};

describe('toPlayableNotes: spec examples (§3)', () => {
  const cases: [string, string[], string[]][] = [
    ['empty', [], []],
    [
      'C major',
      ['C', 'D', 'E', 'F', 'G', 'A', 'B'],
      ['C4', 'D4', 'E4', 'F4', 'G4', 'A4', 'B4', 'C5'],
    ],
    [
      'A major (crosses the octave boundary at C#)',
      ['A', 'B', 'C#', 'D', 'E', 'F#', 'G#'],
      ['A4', 'B4', 'C#5', 'D5', 'E5', 'F#5', 'G#5', 'A5'],
    ],
    [
      'Eb major (flats become sharps)',
      ['Eb', 'F', 'G', 'Ab', 'Bb', 'C', 'D'],
      ['D#4', 'F4', 'G4', 'G#4', 'A#4', 'C5', 'D5', 'D#5'],
    ],
    [
      'A# major (E#, B#, C##, F##, G##)',
      ['A#', 'B#', 'C##', 'D#', 'E#', 'F##', 'G##'],
      ['A#4', 'C5', 'D5', 'D#5', 'F5', 'G5', 'A5', 'A#5'],
    ],
    ['B# and C## (tonic B# is C4)', ['B#', 'C##'], ['C4', 'D4', 'C5']],
    ['Cb and Db (tonic Cb is B4)', ['Cb', 'Db'], ['B4', 'C#5', 'B5']],
    ['Dbb', ['Dbb'], ['C4', 'C5']],
    ['Fbb', ['Fbb'], ['D#4', 'D#5']],
  ];

  it.each(cases)('%s', (_label, input, expected) => {
    expect(toPlayableNotes(input)).toEqual(expected);
  });

  it('throws on an unknown note (H)', () => {
    expect(() => toPlayableNotes(['H'])).toThrow('Unknown note: H');
  });
});

describe('toPlayableNotes: accidentals and enharmonics', () => {
  it('handles double sharps by pitch class, not by letter', () => {
    expect(toPlayableNotes(['B##'])).toEqual(['C#4', 'C#5']);
    expect(toPlayableNotes(['A##'])).toEqual(['B4', 'B5']);
    expect(toPlayableNotes(['F##'])).toEqual(['G4', 'G5']);
  });

  it('handles double flats', () => {
    expect(toPlayableNotes(['Cbb'])).toEqual(['A#4', 'A#5']);
    expect(toPlayableNotes(['Abb'])).toEqual(['G4', 'G5']);
    expect(toPlayableNotes(['Bbb'])).toEqual(['A4', 'A5']);
  });

  it('maps E# to F and Fb to E', () => {
    expect(toPlayableNotes(['E#'])).toEqual(['F4', 'F5']);
    expect(toPlayableNotes(['Fb'])).toEqual(['E4', 'E5']);
  });

  it('keeps B# and Cb in the octave of their pitch class, not letter', () => {
    expect(toPlayableNotes(['B#'])[0]).toBe('C4');
    expect(toPlayableNotes(['Cb'])[0]).toBe('B4');
  });

  it('rises across the octave when the second note wraps (E# then F#)', () => {
    expect(toPlayableNotes(['E#', 'F#'])).toEqual(['F4', 'F#4', 'F5']);
  });

  it('wraps to the next octave when the pitch class is lower', () => {
    expect(toPlayableNotes(['B', 'C'])).toEqual(['B4', 'C5', 'B5']);
    expect(toPlayableNotes(['Cb', 'C'])).toEqual(['B4', 'C5', 'B5']);
  });

  it('never outputs flats or double accidentals', () => {
    const out = toPlayableNotes(['Dbb', 'Eb', 'Fb', 'C##', 'G##', 'Bbb']);
    for (const pitch of out) expect(pitch).toMatch(/^[A-G]#?\d$/);
  });
});

describe('toPlayableNotes: range and shape', () => {
  it('lowest tonic is C4 and highest tonic is B4', () => {
    expect(toPlayableNotes(['C'])[0]).toBe('C4');
    expect(toPlayableNotes(['B'])[0]).toBe('B4');
  });

  it('returns names.length + 1 pitches', () => {
    expect(toPlayableNotes(['C'])).toHaveLength(2);
    expect(toPlayableNotes(['C', 'D', 'E'])).toHaveLength(4);
  });

  it.each(NOTES.map((n) => n.name))(
    'tonic %s: starts in octave 4 and ends one octave above',
    (name) => {
      const [first, last] = toPlayableNotes([name]);
      expect(midiOf(first)).toBeGreaterThanOrEqual(60);
      expect(midiOf(first)).toBeLessThanOrEqual(71);
      expect(midiOf(last)).toBe(midiOf(first) + 12);
    },
  );

  it('last note is the tonic one octave up for a whole scale', () => {
    const out = toPlayableNotes(['F#', 'G#', 'A#', 'B', 'C#', 'D#', 'E#']);
    expect(out).toHaveLength(8);
    expect(midiOf(out[7])).toBe(midiOf(out[0]) + 12);
    expect(out[7]).toBe('F#5');
  });

  it('is strictly ascending for a tonic repeated and for odd inputs', () => {
    const out = toPlayableNotes(['C', 'C', 'C']);
    const midis = out.map(midiOf);
    for (let i = 1; i < midis.length; i++) {
      expect(midis[i]).toBeGreaterThan(midis[i - 1]);
    }
  });

  it('does not mutate its input', () => {
    const input = ['C', 'D'];
    toPlayableNotes(input);
    expect(input).toEqual(['C', 'D']);
  });
});

describe('toPlayableNotes: invalid names', () => {
  it.each(['H', '', 'c', 'Cx', 'C♯', 'C#b', 'Cb#', 'C4', ' C', 'C '])(
    'throws for %j',
    (bad) => {
      expect(() => toPlayableNotes(['C', bad])).toThrow(
        `Unknown note: ${bad}`,
      );
    },
  );

  it('throws even when the invalid name is the tonic', () => {
    expect(() => toPlayableNotes(['H', 'C'])).toThrow('Unknown note: H');
  });
});

describe('toPlayableNotes: every API spelling in NOTES', () => {
  it.each(NOTES.map((n) => n.name))('accepts %s', (name) => {
    expect(() => toPlayableNotes([name])).not.toThrow();
  });

  it('gives the same pitch to enharmonics of the same colorIdx', () => {
    const byColor = new Map<number, Set<string>>();
    for (const { name, colorIdx } of NOTES) {
      const set = byColor.get(colorIdx) ?? new Set<string>();
      set.add(toPlayableNotes([name])[0]);
      byColor.set(colorIdx, set);
    }
    for (const [colorIdx, pitches] of byColor) {
      expect(pitches.size, `colorIdx ${colorIdx}`).toBe(1);
    }
  });
});
