package global

// Chromatic scale (sharp notation for base reference)
var ChromaticSharps = []string{
	"C", "C#", "D", "D#", "E", "F",
	"F#", "G", "G#", "A", "A#", "B",
}

// Chromatic scale (flat notation for base reference)
var ChromaticFlats = []string{
	"C", "Db", "D", "Eb", "E", "F",
	"Gb", "G", "Ab", "A", "Bb", "B",
}

// ChromaticIndex maps enharmonic spellings to their semitone index.
// It includes common alternatives like E# or Cb so that functions can
// resolve any valid spelling to a chromatic position.
var ChromaticIndex = map[string]int{
	"C": 0, "B#": 0, "Dbb": 0,
	"C#": 1, "Db": 1, "B##": 1,
	"D": 2, "C##": 2, "Ebb": 2,
	"D#": 3, "Eb": 3, "Fbb": 3,
	"E": 4, "Fb": 4, "D##": 4,
	"F": 5, "E#": 5, "Gbb": 5,
	"F#": 6, "Gb": 6, "E##": 6,
	"G": 7, "F##": 7, "Abb": 7,
	"G#": 8, "Ab": 8,
	"A": 9, "G##": 9, "Bbb": 9,
	"A#": 10, "Bb": 10, "Cbb": 10,
	"B": 11, "Cb": 11, "A##": 11,
}

// ChromaticSpellings groups all spellings for a given semitone index. The index
// value corresponds to a position in the chromatic scale where 0 == C.
var ChromaticSpellings = map[int][]string{
	0:  {"C", "B#", "Dbb"},
	1:  {"C#", "Db", "B##"},
	2:  {"D", "C##", "Ebb"},
	3:  {"D#", "Eb", "Fbb"},
	4:  {"E", "Fb", "D##"},
	5:  {"F", "E#", "Gbb"},
	6:  {"F#", "Gb", "E##"},
	7:  {"G", "F##", "Abb"},
	8:  {"G#", "Ab"},
	9:  {"A", "G##", "Bbb"},
	10: {"A#", "Bb", "Cbb"},
	11: {"B", "Cb", "A##"},
}

// Mode formulas (semitone offsets from tonic)
var ModeFormulas = map[string][]int{
	"Ionian":     {0, 2, 4, 5, 7, 9, 11}, // Major
	"Dorian":     {0, 2, 3, 5, 7, 9, 10},
	"Phrygian":   {0, 1, 3, 5, 7, 8, 10},
	"Lydian":     {0, 2, 4, 6, 7, 9, 11},
	"Mixolydian": {0, 2, 4, 5, 7, 9, 10},
	"Aeolian":    {0, 2, 3, 5, 7, 8, 10}, // Natural minor
	"Locrian":    {0, 1, 3, 5, 6, 8, 10},
}

var IntervalRoles = []string{
	"Root",           // 0
	"Minor Second",   // 1
	"Major Second",   // 2
	"Minor Third",    // 3
	"Major Third",    // 4
	"Perfect Fourth", // 5
	"Tritone",        // 6
	"Perfect Fifth",  // 7
	"Minor Sixth",    // 8
	"Major Sixth",    // 9
	"Minor Seventh",  // 10
	"Major Seventh",  // 11
}
