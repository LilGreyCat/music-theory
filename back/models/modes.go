package models

// Chromatic scale (sharp notation for base reference)
var ChromaticSharps = []string{"C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"}

// Enharmonic equivalents
var Enharmonics = map[string]string{
	"C#": "Db", "D#": "Eb", "F#": "Gb", "G#": "Ab", "A#": "Bb",
	"Db": "C#", "Eb": "D#", "Gb": "F#", "Ab": "G#", "Bb": "A#",
}

// Diatonic letter sequence
var Letters = []string{"C", "D", "E", "F", "G", "A", "B"}

var ModeOrder = []string{
	"Ionian",
	"Dorian",
	"Phrygian",
	"Lydian",
	"Mixolydian",
	"Aeolian",
	"Locrian",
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
