package handlers

import (
	"log"
	"net/http"

	"github.com/LilGreyCat/music-theory/music"
	"github.com/LilGreyCat/music-theory/requests"
	"github.com/LilGreyCat/music-theory/responses"
)

// ScaleHandler handles HTTP requests to generate a musical scale based on the
// provided root note and mode. It parses the request to extract these parameters,
// builds the scale using the music package, and responds with the scale in JSON
// format. In case of errors during parameter parsing or scale building, it responds
// with an appropriate HTTP error status.
func ScaleHandler(w http.ResponseWriter, r *http.Request) {
	params, err := requests.ParseScaleRequest(r)
	if err != nil {
		http.Error(w, err.Error(), http.StatusBadRequest)
		return
	}

	scale, err := music.BuildScale(params.Root, params.Mode)
	if err != nil {
		http.Error(w, "invalid root", http.StatusBadRequest)
		return
	}

	if err := responses.WriteJSON(w, &scale); err != nil {
		log.Println("json response error:", err)
		http.Error(w, "internal error", http.StatusInternalServerError)
	}
}
