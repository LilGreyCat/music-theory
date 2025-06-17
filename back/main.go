package main

import (
	"fmt"
	"music-theory/models"
	"music-theory/modes"
	"music-theory/utils"
)

func main() {
	root := "C"
	mode := "Aeolian"
	formula := models.ModeFormulas[mode]
	scale := modes.BuildFullScale(root, mode, formula)
	//debug.DebugPrintScale(scale)

	if scale != nil {
		jsonData, err := utils.GetScaleAsJSON(scale)
		if err != nil {
			fmt.Println("Error converting to JSON:", err)
		} else {
			fmt.Println(string(jsonData)) // ✅ this prints a real JSON object
		}
	}
}
