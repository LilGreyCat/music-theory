package routes

import (
	"music-theory/handlers"
	"net/http"
)

func SetupRoutes() *http.ServeMux {
	mux := http.NewServeMux()
	mux.HandleFunc("/scale", handlers.ScaleHandler)
	return mux
}
