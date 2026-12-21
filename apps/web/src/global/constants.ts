export const COLORS = new Map<number, string>([
    [0, 'hsl(0, 80%, 60%);'],
    [1, 'hsl(30, 80%, 60%);'],
    [2, 'hsl(60, 80%, 60%);'],
    [3, 'hsl(90, 80%, 60%);'],
    [4, 'hsl(120, 80%, 60%);'],
    [5, 'hsl(150, 80%, 60%);'],
    [6, 'hsl(180, 80%, 60%);'],
    [7, 'hsl(210, 80%, 60%);'],
    [8, 'hsl(240, 80%, 60%);'],
    [9, 'hsl(270, 80%, 60%);'],
    [10, 'hsl(300, 80%, 60%);'],
    [11, 'hsl(330, 80%, 60%);'],
]);

export const CHROMATIC_SCALE = [
    'C', 'C#', 'D',
    'D#', 'E', 'F',
    'F#', 'G', 'G#',
    'A', 'A#', 'B',
];

export interface NoteInfo {
    name: string;
    colorIdx: number;
};

export const NOTES: NoteInfo[] = [
    { name: 'C',   colorIdx: 0 }, { name: 'B#', colorIdx: 0 }, { name: 'Dbb', colorIdx: 0 },
    { name: 'C#',  colorIdx: 1 }, { name: 'Db',  colorIdx: 1 }, { name: 'B##', colorIdx: 1 },
    { name: 'D',   colorIdx: 2 }, { name: 'C##', colorIdx: 2 }, { name: 'Ebb', colorIdx: 2 },
    { name: 'D#',  colorIdx: 3 }, { name: 'Eb',  colorIdx: 3 }, { name: 'Fbb', colorIdx: 3 },
    { name: 'E',   colorIdx: 4 }, { name: 'Fb',  colorIdx: 4 }, { name: 'D##', colorIdx: 4 },
    { name: 'F',   colorIdx: 5 }, { name: 'E#',  colorIdx: 5 }, { name: 'Gbb', colorIdx: 5 },
    { name: 'F#',  colorIdx: 6 }, { name: 'Gb',  colorIdx: 6 }, { name: 'E##', colorIdx: 6 },
    { name: 'G',   colorIdx: 7 }, { name: 'F##', colorIdx: 7 }, { name: 'Abb', colorIdx: 7 },
    { name: 'G#',  colorIdx: 8 }, { name: 'Ab',  colorIdx: 8 },
    { name: 'A',   colorIdx: 9 }, { name: 'G##', colorIdx: 9 }, { name: 'Bbb', colorIdx: 9 },
    { name: 'A#',  colorIdx: 10 }, { name: 'Bb',  colorIdx: 10 }, { name: 'Cbb', colorIdx: 10 },
    { name: 'B',   colorIdx: 11 }, { name: 'Cb',  colorIdx: 11 }, { name: 'A##', colorIdx: 11 },
];

export interface ModeInfo {
    name: string;
    short: string;
    colorIdx: number;
};

export const MODES: ModeInfo[] = [
    { name: 'Ionian',     short: 'I',   colorIdx: 0 },
    { name: 'Dorian',     short: 'II',  colorIdx: 2 },
    { name: 'Phrygian',   short: 'III', colorIdx: 4 },
    { name: 'Lydian',     short: 'IV',  colorIdx: 5 },
    { name: 'Mixolydian', short: 'V',   colorIdx: 7 },
    { name: 'Aeolian',    short: 'VI',  colorIdx: 9 },
    { name: 'Locrian',    short: 'VII', colorIdx: 11 },
];

export const TOOL_NAME = 'Scales';

export interface InstrumentInfo {
    id: string;
    label: string;
};

/** `id` = folder name in `public/samples/<id>/` (CC0, VSCO 2 CE). */
export const INSTRUMENTS: InstrumentInfo[] = [
    { id: 'piano',     label: 'Piano' },
    { id: 'organ',     label: 'Organ' },
    { id: 'harp',      label: 'Harp' },
    { id: 'violin',    label: 'Violin' },
    { id: 'flute',     label: 'Flute' },
    { id: 'trumpet',   label: 'Trumpet' },
    { id: 'xylophone', label: 'Xylophone' },
];

export const DEFAULT_INSTRUMENT = 'piano';
