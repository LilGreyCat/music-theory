package modes

import (
	"music-theory/constants"
	"music-theory/models"
	"music-theory/utils"
	"strings"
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

func getRootLetterIndex(root string) int {
	rootLetter := strings.ToUpper(string(root[0]))
	return utils.IndexOf(constants.Letters, rootLetter)
}

func buildScaleNotes(chromatic []string, formula []int, rootLetterIndex int) []models.ScaleNote {
	notes := make([]models.ScaleNote, len(formula))

	for i, step := range formula {
		note := chromatic[step%12]
		expectedLetter := constants.Letters[(rootLetterIndex+i)%7]
		name := correctNoteSpelling(note, expectedLetter)
		interval := constants.IntervalRoles[step%12]

		notes[i] = models.ScaleNote{
			Name: name,
			Role: interval,
		}
	}

	return notes
}

// rotateChromatic rotates the chromatic scale starting from root
func rotateChromatic(root string) []string {
	idx := utils.IndexOf(constants.ChromaticSharps, root)
	if idx == -1 {
		if sharp, ok := constants.Enharmonics[root]; ok {
			idx = utils.IndexOf(constants.ChromaticSharps, sharp)
			if idx == -1 {
				return nil
			}
		} else {
			return nil
		}
	}
	return append(constants.ChromaticSharps[idx:], constants.ChromaticSharps[:idx]...)
}

// correctNoteSpelling chooses the proper enharmonic spelling based on the expected letter
func correctNoteSpelling(note, expectedLetter string) string {
	if strings.HasPrefix(note, expectedLetter) {
		return note
	}
	if alt, ok := constants.Enharmonics[note]; ok && strings.HasPrefix(alt, expectedLetter) {
		return alt
	}
	return note
}
