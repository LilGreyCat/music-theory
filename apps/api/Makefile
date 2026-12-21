.PHONY: build run test lint clean

build:
	@mkdir -p bin
	go build -o bin/server ./cmd/server

run: build
	./bin/server

test:
	go test ./...

lint:
	@out="$$(gofmt -l .)"; \
	if [ -n "$$out" ]; then \
		echo "Fichiers non formatés :"; echo "$$out"; exit 1; \
	fi
	go vet ./...

clean:
	@rm -rf bin
