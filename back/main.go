package main

import (
	"fmt"
	"log"
	"net/http"

	"music-theory/constants"
	"music-theory/modes"
	"music-theory/utils"
)

func scaleHandler(w http.ResponseWriter, r *http.Request) {
	root := r.URL.Query().Get("root")
	if root == "" {
		http.Error(w, "missing root", http.StatusBadRequest)
		return
	}

	mode := r.URL.Query().Get("mode")
	if mode == "" {
		http.Error(w, "missing mode", http.StatusBadRequest)
		return
	}

	formula, ok := constants.ModeFormulas[mode]
	if !ok {
		http.Error(w, "invalid mode", http.StatusBadRequest)
		return
	}

	scale := modes.BuildFullScale(root, mode, formula)
	if scale == nil {
		http.Error(w, "invalid root", http.StatusBadRequest)
		return
	}

	jsonData, err := utils.GetScaleAsJSON(scale)
	if err != nil {
		log.Println("json marshal error:", err)
		http.Error(w, "internal error", http.StatusInternalServerError)
		return
	}

	w.Header().Set("Content-Type", "application/json")
	// Allow requests from a different origin (e.g. a dev server on :5173)
	w.Header().Set("Access-Control-Allow-Origin", "*")
	w.Header().Set("Access-Control-Allow-Methods", "GET, OPTIONS")
	fmt.Fprint(w, string(jsonData))
}

func main() {
	http.HandleFunc("/scale", scaleHandler)
	log.Println("Listening on :8080")
	if err := http.ListenAndServe(":8080", nil); err != nil {
		log.Fatal(err)
	}
}
