build-server:
	@mkdir -p ./cmd/bin
	go build -o ./cmd/bin/server ./cmd/server/main.go
	
run-server: build-server
	./cmd/bin/server

clean-server:
	@rm -rf ./cmd/bin

run-client:
	cd client && npm run dev

run: build-server
	./cmd/bin/server &
	cd client && npm run dev

# kill-server:
# 	@pkill -f cmd/bin/server || true

# kill-client:
# 	@pkill -f vite || true

# kill: kill-server kill-client

mrproper: clean-server
