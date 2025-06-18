package routes

import (
	"net/http"

	"github.com/LilGreyCat/music-theory/handlers"
)

// SetupRoutes initializes and returns an HTTP server mux with all necessary route handlers.
func SetupRoutes() *http.ServeMux {
	mux := http.NewServeMux()
	mux.HandleFunc("/scale", handlers.ScaleHandler)
	return mux
}
