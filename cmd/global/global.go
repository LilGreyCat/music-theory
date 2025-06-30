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

// Diatonic letter sequence
var Letters = []string{"C", "D", "E", "F", "G", "A", "B"}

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

var ModeOrder = []string{
	"Ionian",
	"Dorian",
	"Phrygian",
	"Lydian",
	"Mixolydian",
	"Aeolian",
	"Locrian",
}

var IntervalRoles = []string{
	"Perfect Unison", // 0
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

// Enharmonic equivalents
var Enharmonics = map[string]string{
	// Full enharmonic map:
	"C#": "Db", "D#": "Eb",
	"F#": "Gb", "G#": "Ab",
	"A#": "Bb", "Db": "C#",
	"Eb": "D#", "Gb": "F#",
	"Ab": "G#", "Bb": "A#",

	// Naturals ↔ their rare enharmonics
	"E": "Fb", "Fb": "E",
	"F": "E#", "E#": "F",
	"B": "Cb", "Cb": "B",
	"C": "B#", "B#": "C",
}
