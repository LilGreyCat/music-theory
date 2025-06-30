package main

import (
	"fmt"
	"log"
	"net/http"

	"github.com/LilGreyCat/music-theory/config"
	"github.com/LilGreyCat/music-theory/routes"
)

func main() {
	cfg := config.LoadConfig()
	router := routes.SetupRoutes()

	// Print clickable link
	fmt.Println("Server running at \033[1;34mhttp://localhost" + cfg.Port + "\033[0m 🚀")

	// Start HTTP server
	err := http.ListenAndServe(cfg.Port, router)
	if err != nil {
		log.Fatalf("Server error: %v", err)
	}
}

// import (
// 	"github.com/LilGreyCat/music-theory/music"
// )

// func main() {
// 	music.MockTest("F", "Ionian")
// }
