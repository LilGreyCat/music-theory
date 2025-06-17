package modes

import (
	"music-theory/models"
	"music-theory/utils"
	"strings"
)

// Rotate chromatic scale starting from root
func rotateChromatic(root string) []string {
	idx := utils.IndexOf(models.ChromaticSharps, root)
	if idx == -1 {
		if sharp, ok := models.Enharmonics[root]; ok {
			idx = utils.IndexOf(models.ChromaticSharps, sharp)
			if idx == -1 {
				return nil
			}
		} else {
			return nil
		}
	}
	return append(models.ChromaticSharps[idx:], models.ChromaticSharps[:idx]...)
}

// CorrectNoteSpelling chooses the proper enharmonic spelling based on the expected letter
func correctNoteSpelling(note, expectedLetter string) string {
	if strings.HasPrefix(note, expectedLetter) {
		return note
	}
	if alt, ok := models.Enharmonics[note]; ok && strings.HasPrefix(alt, expectedLetter) {
		return alt
	}
	return note
}

// BuildFullScale returns notes with names and interval roles
func BuildFullScale(root, mode string, formula []int) *models.Scale {
	chromatic := rotateChromatic(root)
	if chromatic == nil {
		return nil
	}

	rootLetter := strings.ToUpper(string(root[0]))
	rootLetterIndex := utils.IndexOf(models.Letters, rootLetter)
	if rootLetterIndex == -1 {
		return nil
	}

	notes := make([]models.ScaleNote, len(formula))

	for i, step := range formula {
		note := chromatic[step%12]
		expectedLetter := models.Letters[(rootLetterIndex+i)%7]
		name := correctNoteSpelling(note, expectedLetter)

		interval := models.IntervalRoles[step%12]

		notes[i] = models.ScaleNote{
			Name: name,
			Role: interval,
		}
	}

	return &models.Scale{
		Root:  root,
		Mode:  mode,
		Notes: notes,
	}
}
