package handlers

import (
	"log"
	"net/http"

	"music-theory/global"
	"music-theory/music"
	"music-theory/requests"
	"music-theory/responses"
)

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
