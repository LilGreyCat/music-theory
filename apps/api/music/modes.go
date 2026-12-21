package music

import (
	"fmt"
	"strings"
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

// getLetterSequence rotates the sequence of musical letters so that it begins
// with the letter of the provided root note. The root letter is determined by
// the first rune of the string.
func getLetterSequence(root string) []string {
	letters := []string{"A", "B", "C", "D", "E", "F", "G"}
	r, _ := utf8.DecodeRuneInString(root)
	rootLetter := string(r)
	idx := utils.IndexOf(letters, rootLetter)
	if idx == -1 {
		return letters
	}
	return append(letters[idx:], letters[:idx]...)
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
	res, err := rotateChromatics(root)
	if err != nil {
		return nil, fmt.Errorf("error rotating scale: %v", err)
	}

	sharps := res[0]
	flats := res[1]
	notes := make([]string, len(formula))

	rootIdx, ok := global.ChromaticIndex[root]
	if !ok {
		return nil, fmt.Errorf("root note %s not recognized", root)
	}

	letters := getLetterSequence(root)

	for i, step := range formula {
		expectedLetter := letters[i%len(letters)]
		absIndex := (rootIdx + step) % 12

		if note, ok := findSpelling(expectedLetter, absIndex); ok {
			notes[i] = note
			continue
		}

		note := sharps[step%12]
		if !isUsed(note, notes) {
			notes[i] = note
		} else {
			notes[i] = flats[step%12]
		}
	}

	return notes, nil
}

// findSpelling searches for a note spelling that matches the provided letter
// and semitone index. It consults the global.ChromaticSpellings map and returns
// the matching note along with a boolean indicating success.
func findSpelling(letter string, idx int) (string, bool) {
	spellings, ok := global.ChromaticSpellings[idx]
	if !ok {
		return "", false
	}
	for _, note := range spellings {
		if strings.HasPrefix(note, letter) {
			return note, true
		}
	}
	return "", false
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

// rotateChromatics takes a root note and returns two slices of strings, one for sharp
// notation and one for flat notation. The slices are rotated so that the root note is
// the first element in the slice. The rotation is done by slicing the global.ChromaticSharps
// and global.ChromaticFlats from the index of the root note to the end of the slice and
// then appending the slice from the start to the index of the root note. If the root
// note is not found in the chromatic scale, it returns an error.
func rotateChromatics(root string) ([2][]string, error) {
	sharps := global.ChromaticSharps
	flats := global.ChromaticFlats

	idx, ok := global.ChromaticIndex[root]
	if !ok {
		return [2][]string{{}, {}}, fmt.Errorf("root note %s not found in chromatic scale", root)
	}

	sharpsScale := make([]string, 0, 12)
	flatsScale := make([]string, 0, 12)

	sharpsScale = append(sharpsScale, sharps[idx:]...)
	sharpsScale = append(sharpsScale, sharps[:idx]...)

	flatsScale = append(flatsScale, flats[idx:]...)
	flatsScale = append(flatsScale, flats[:idx]...)

	return [2][]string{sharpsScale, flatsScale}, nil
}
