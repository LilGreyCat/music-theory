package main

import (
	"log"
	"net/http"

	"github.com/LilGreyCat/music-theory/routes"
)

func main() {
	router := routes.SetupRoutes()

	log.Println("Listening on :8080")
	if err := http.ListenAndServe(":8080", router); err != nil {
		log.Fatal(err)
	}
}
