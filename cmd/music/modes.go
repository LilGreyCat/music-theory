package music

import (
	"strings"

	"github.com/LilGreyCat/music-theory/global"
	"github.com/LilGreyCat/music-theory/models"
	"github.com/LilGreyCat/music-theory/utils"
)

// BuildFullScale returns notes with names and interval roles
func BuildFullScale(root, mode string, formula []int) *models.Scale {
	chromatic := rotateChromatic(root)
	if chromatic == nil {
		return nil
	}

	rootLetterIndex := getRootLetterIndex(root)
	if rootLetterIndex == -1 {
		return nil
	}

	notes := buildScaleNotes(chromatic, formula, rootLetterIndex)

	return &models.Scale{
		Root:  root,
		Mode:  mode,
		Notes: notes,
	}
}

// getRootLetterIndex returns the index of the first letter of the root note
// in the diatonic letter sequence. The root note is converted to uppercase
// to match the letter sequence. If the letter is not found, it returns -1.
func getRootLetterIndex(root string) int {
	rootLetter := strings.ToUpper(string(root[0]))
	return utils.IndexOf(global.Letters, rootLetter)
}

// buildScaleNotes constructs a slice of ScaleNote objects representing the notes of a scale with a given root and mode.
// It takes the chromatic scale starting from the root note, a slice of semitone offsets representing the mode's formula,
// and the index of the root letter in the slice of diatonic letters. It returns the slice of ScaleNote objects.
func buildScaleNotes(chromatic []string, formula []int, rootLetterIndex int) []models.ScaleNote {
	notes := make([]models.ScaleNote, len(formula))

	for i, step := range formula {
		note := chromatic[step%12]
		expectedLetter := global.Letters[(rootLetterIndex+i)%7]
		name := correctNoteSpelling(note, expectedLetter)
		interval := global.IntervalRoles[step%12]

		notes[i] = models.ScaleNote{
			Name: name,
			Role: interval,
		}
	}

	return notes
}

// rotateChromatic rotates the chromatic scale starting from root
func rotateChromatic(root string) []string {
	idx := utils.IndexOf(global.ChromaticSharps, root)
	if idx == -1 {
		if sharp, ok := global.Enharmonics[root]; ok {
			idx = utils.IndexOf(global.ChromaticSharps, sharp)
			if idx == -1 {
				return nil
			}
		} else {
			return nil
		}
	}
	return append(global.ChromaticSharps[idx:], global.ChromaticSharps[:idx]...)
}

// correctNoteSpelling chooses the proper enharmonic spelling based on the expected letter
func correctNoteSpelling(note, expectedLetter string) string {
	if strings.HasPrefix(note, expectedLetter) {
		return note
	}
	if alt, ok := global.Enharmonics[note]; ok && strings.HasPrefix(alt, expectedLetter) {
		return alt
	}
	return note
}
