/**
 * Samples shipped in `public/samples/<instrument>/`, in Tone notation.
 * The file name is derived from the note (`C#4` -> `Cs4.mp3`).
 * The sampler pitch-shifts the nearest sample for the notes in between.
 *
 * Only samples that are the nearest one for at least one playable note are
 * kept: C4-B5 (C5-B6 for the xylophone, see OCTAVE_SHIFT). Widening the
 * played range means adding samples here AND in `public/samples/`.
 */
export const SAMPLE_NOTES: Record<string, string[]> = {
    piano: ['C4', 'D#4', 'F#4', 'A4', 'C5', 'D#5', 'F#5', 'A5', 'C6'],
    organ: ['C4', 'F#4', 'C5', 'F#5', 'C6'],
    harp: ['B3', 'D4', 'F4', 'A4', 'C5', 'E5', 'G5', 'B5'],
    violin: ['C4', 'E4', 'G4', 'A4', 'C5', 'E5', 'G5', 'A5', 'C6'],
    flute: ['C4', 'E4', 'A4', 'C5', 'E5', 'A5', 'C6'],
    trumpet: ['C4', 'D#4', 'F4', 'G4', 'A#4', 'D5', 'F5', 'A5', 'C6'],
    xylophone: ['C5', 'G5', 'C6', 'G6', 'C7'],
};

/**
 * Octaves added to every played note, per instrument (default 0). The
 * xylophone sounds one octave above its written range.
 */
export const OCTAVE_SHIFT: Record<string, number> = {
    xylophone: 1,
};

/** "C#4" shifted by `octaves` -> "C#5". Notes use sharps only. */
export const shiftOctave = (note: string, octaves: number): string => {
    const octave = Number(note.slice(-1)) + octaves;
    return `${note.slice(0, -1)}${octave}`;
};
