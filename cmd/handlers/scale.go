package handlers

import (
	"log"
	"net/http"

	"github.com/LilGreyCat/music-theory/global"
	"github.com/LilGreyCat/music-theory/music"
	"github.com/LilGreyCat/music-theory/requests"
	"github.com/LilGreyCat/music-theory/responses"
)

// ScaleHandler is an HTTP handler which generates a musical scale based on
// parameters passed in the query string. The parameters are "root" and "mode".
// "root" is the root note of the scale, and "mode" determines the formula used
// to generate the scale. The response is a JSON object with fields "root",
// "mode", and "notes". "notes" is an array of objects with fields "name" and
// "role".
func ScaleHandler(w http.ResponseWriter, r *http.Request) {
	params, err := requests.ParseScaleRequest(r)
	if err != nil {
		http.Error(w, err.Error(), http.StatusBadRequest)
		return
	}

	formula, ok := global.ModeFormulas[params.Mode]
	if !ok {
		http.Error(w, "invalid mode", http.StatusBadRequest)
		return
	}

	scale := music.BuildFullScale(params.Root, params.Mode, formula)
	if scale == nil {
		http.Error(w, "invalid root", http.StatusBadRequest)
		return
	}

	if err := responses.WriteJSON(w, scale); err != nil {
		log.Println("json response error:", err)
		http.Error(w, "internal error", http.StatusInternalServerError)
	}
}
