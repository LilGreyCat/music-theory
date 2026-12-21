/**
 * Samples shipped in `public/samples/<instrument>/`, in Tone notation.
 * The file name is derived from the note (`C#4` -> `Cs4.mp3`).
 * The sampler pitch-shifts the nearest sample for the notes in between.
 */
export const SAMPLE_NOTES: Record<string, string[]> = {
    piano: [
        'C3', 'D#3', 'F#3', 'A3', 'C4', 'D#4', 'F#4', 'A4',
        'C5', 'D#5', 'F#5', 'A5', 'C6', 'D#6', 'F#6', 'A6', 'C7',
    ],
    organ: ['C3', 'F#3', 'C4', 'F#4', 'C5', 'F#5', 'C6'],
    harp: [
        'C3', 'E3', 'G3', 'B3', 'D4', 'F4', 'A4',
        'C5', 'E5', 'G5', 'B5', 'D6', 'F6', 'A6',
    ],
    violin: [
        'A3', 'C4', 'E4', 'G4', 'A4', 'C5', 'E5',
        'G5', 'A5', 'C6', 'E6', 'G6', 'A6',
    ],
    flute: ['C4', 'E4', 'A4', 'C5', 'E5', 'A5', 'C6', 'E6', 'A6', 'C7'],
    trumpet: [
        'F3', 'A3', 'C4', 'F4', 'D#4', 'G4', 'A#4',
        'D5', 'F5', 'A5', 'C6',
    ],
    xylophone: ['G4', 'C5', 'G5', 'C6', 'G6', 'C7', 'G7', 'C8'],
};
