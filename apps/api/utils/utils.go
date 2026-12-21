package utils

import (
	"encoding/json"

	"github.com/LilGreyCat/music-theory/models"
)

// Utility: Get index of string in slice
func IndexOf(slice []string, val string) int {
	for i, v := range slice {
		if v == val {
			return i
		}
	}
	return -1
}

// Utility: Convert scale to JSON
func GetScaleAsJSON(scale *models.Scale) ([]byte, error) {
	return json.MarshalIndent(scale, "", "  ")
}
