package music

import (
	"fmt"
	"unicode/utf8"

	"github.com/LilGreyCat/music-theory/global"
	"github.com/LilGreyCat/music-theory/models"
	"github.com/LilGreyCat/music-theory/utils"
)

func BuildScale(root, mode string) (models.Scale, error) {
	formula, ok := global.ModeFormulas[mode]
	if !ok {
		return models.NewScale("", "", nil), fmt.Errorf("invalid mode: %s", mode)
	}

	notes, _ := getNotes(root, formula)
	roles, _ := getRoles(formula)

	notesArray := buildNotes(notes, roles)

	// Feature to add perfect octaves ?
	// perfectOctave := models.NewScaleNote(notes[0], "Perfect Octave")
	// notesArray = append(notesArray, perfectOctave)

	scale := models.NewScale(root, mode, notesArray)

	return scale, nil
}

// buildNotes takes two slices, notes and roles, and pairs them up into an array of
// ScaleNote objects. The resulting array is suitable for use in a Scale object.
func buildNotes(notes, roles []string) []models.ScaleNote {
	scaleNotes := make([]models.ScaleNote, len(notes))
	for i, note := range notes {
		scaleNotes[i] = models.NewScaleNote(note, roles[i])
	}
	return scaleNotes
}

// getNotes generates a sequence of notes based on the given root and formula.
// It creates the scale using both sharp and flat chromatic scales, ensuring that
// enharmonic equivalents are handled correctly. The function returns a slice of
// note names corresponding to the formula's semitone intervals. If an error
// occurs while rotating the scale, it returns an error.
func getNotes(root string, formula []int) ([]string, error) {
	sharps, err := rotateScale(root, global.ChromaticSharps)
	if err != nil {
		return nil, fmt.Errorf("error rotating scale: %v", err)
	}

	flats, err := rotateScale(root, global.ChromaticFlats)
	if err != nil {
		return nil, fmt.Errorf("error rotating scale: %v", err)
	}

	notes := make([]string, len(formula))

	for i, step := range formula {
		note := sharps[step%12]
		if !isUsed(note, notes) {
			notes[i] = note
		} else {
			note = flats[step%12]
			notes[i] = note
		}
	}

	return notes, nil
}

// getRoles returns the interval roles corresponding to the given formula.
// Each step in the formula represents a semitone interval for which the
// respective interval role is fetched from the global.IntervalRoles slice.
// The function returns a slice of interval role names. If an error occurs,
// it returns an error.
func getRoles(formula []int) ([]string, error) {
	roles := make([]string, len(formula))
	for i, step := range formula {
		roles[i] = global.IntervalRoles[step]
	}
	return roles, nil
}

// isUsed checks if a note has been used in the given scale by comparing the
// first rune of the note with the first rune of each note in the scale. It
// returns true if the note has been used, false otherwise.
func isUsed(note string, scale []string) bool {
	// Decode first rune of `note`
	rNote, _ := utf8.DecodeRuneInString(note)

	for _, n := range scale {
		rScale, _ := utf8.DecodeRuneInString(n)
		if rNote == rScale {
			return true
		}
	}
	return false
}

// rotateScale takes a root note and a chromatic scale and returns a new scale
// that begins with the given root note. If the root note is not found in the
// scale, it returns an error.
func rotateScale(root string, scale []string) ([]string, error) {
	idx := utils.IndexOf(scale, root)

	if idx != -1 {
		return append(scale[idx:], scale[:idx]...), nil
	}

	return nil, fmt.Errorf("root note %s not found in chromatic scale", root)
}
