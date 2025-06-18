package debug

import (
	"fmt"

	"music-theory/constants"
	"music-theory/models"
	"music-theory/modes"
)

func DebugPrintScale(scale *models.Scale) {
	if scale == nil {
		fmt.Println("Scale is nil.")
		return
	}

	fmt.Printf("{\n  \"root\": \"%s\",\n  \"mode\": \"%s\",\n  \"notes\": [\n", scale.Root, scale.Mode)
	for i, note := range scale.Notes {
		comma := ","
		if i == len(scale.Notes)-1 {
			comma = ""
		}
		fmt.Printf("    { \"name\": \"%s\", \"role\": \"%s\" }%s\n", note.Name, note.Role, comma)
	}
	fmt.Println("  ]\n}")
}

// DisplayAllModes displays all modes for a given root note
func DisplayAllModes(root string) {
	fmt.Printf("Modes for root: %s\n\n", root)

	for _, mode := range constants.ModeOrder {
		formula := constants.ModeFormulas[mode]
		scale := modes.BuildFullScale(root, mode, formula)

		if scale != nil {
			fmt.Printf("%-10s: ", mode)
			for _, note := range scale.Notes {
				fmt.Printf("%-2s ", note.Name)
			}
			fmt.Println()
		} else {
			fmt.Printf("%-10s: invalid\n", mode)
		}
	}
}
