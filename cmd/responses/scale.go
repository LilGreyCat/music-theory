package responses

import (
	"encoding/json"
	"net/http"

	"github.com/LilGreyCat/music-theory/models"
)

// WriteJSON marshals the given data into JSON and writes it to the given http.ResponseWriter.
// It sets the Content-Type header to application/json, and allows GET and OPTIONS requests
// from any origin.
func WriteJSON(w http.ResponseWriter, data *models.Scale) error {
	jsonData, err := json.Marshal(data)
	if err != nil {
		return err
	}

	w.Header().Set("Content-Type", "application/json")
	w.Header().Set("Access-Control-Allow-Origin", "*")
	w.Header().Set("Access-Control-Allow-Methods", "GET, OPTIONS")
	w.WriteHeader(http.StatusOK)
	_, err = w.Write(jsonData)
	return err
}
