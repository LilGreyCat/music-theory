build-server:
	@mkdir -p cmd/bin
	go build -o cmd/bin/server cmd/server/main.go
	
run-server: build-server
	./cmd/bin/server

clean-server:
	@rm -rf cmd/bin

run-client:
	cd client && npm run dev

run: run-server run-client

mrproper: clean-server
