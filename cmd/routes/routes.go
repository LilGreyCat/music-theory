package routes

import (
	"music-theory/handlers"
	"net/http"
)

// SetupRoutes initializes and returns an HTTP server mux with all necessary route handlers.
func SetupRoutes() *http.ServeMux {
	mux := http.NewServeMux()
	mux.HandleFunc("/scale", handlers.ScaleHandler)
	return mux
}
