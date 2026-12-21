const LETTER_PC: Record<string, number> = {
  C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11,
};

const SHARP_NAMES = [
  'C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B',
];

const NOTE_PATTERN = /^([A-G])(#*|b*)$/;
const ROOT_MIDI = 60; // C4

/** Pitch class (semitones from C) of a name without octave. */
const pitchClass = (name: string): number => {
  const match = NOTE_PATTERN.exec(name);
  if (!match) throw new Error(`Unknown note: ${name}`);
  const [, letter, accidentals] = match;
  const shift = accidentals.startsWith('#')
    ? accidentals.length
    : -accidentals.length;
  return (((LETTER_PC[letter] + shift) % 12) + 12) % 12;
};

/** MIDI number to Tone notation, sharps only (61 -> "C#4"). */
const midiToName = (midi: number): string =>
  `${SHARP_NAMES[midi % 12]}${Math.floor(midi / 12) - 1}`;

/** Smallest MIDI number congruent to `midi` (mod 12) and above `floor`. */
const raiseAbove = (midi: number, floor: number): number => {
  let result = midi;
  while (result <= floor) result += 12;
  return result;
};

/**
 * names = API note names without octave, in scale order.
 * Returns names.length + 1 pitches: the scale ascending from octave 4,
 * then the tonic one octave up. Pitch i < n is also the pitch played on
 * click on note i. Returns [] when names is empty.
 * Throws Error(`Unknown note: ${n}`) for an unrecognised name.
 */
export function toPlayableNotes(names: string[]): string[] {
  if (names.length === 0) return [];

  const pcs = names.map(pitchClass);
  const root = ROOT_MIDI + pcs[0];
  const midis = [root];

  for (let i = 1; i < pcs.length; i++) {
    const candidate = root + ((pcs[i] - pcs[0] + 12) % 12);
    midis.push(raiseAbove(candidate, midis[i - 1]));
  }
  midis.push(raiseAbove(root + 12, midis[midis.length - 1]));

  return midis.map(midiToName);
}
