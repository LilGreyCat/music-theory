package responses

import (
	"encoding/json"
	"net/http"

	"music-theory/models"
)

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
