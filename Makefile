.DEFAULT_GOAL := help
.PHONY: help install dev-api dev-web build test lint clean

API := apps/api
WEB := apps/web

help: ## Liste les cibles disponibles
	@grep -E '^[a-zA-Z_-]+:.*## ' $(MAKEFILE_LIST) | \
		awk 'BEGIN {FS = ":.*## "}; {printf "  %-10s %s\n", $$1, $$2}'

install: ## Installe les dépendances du front (npm ci)
	cd $(WEB) && npm ci

dev-api: ## Lance l'API Go
	$(MAKE) -C $(API) run

dev-web: ## Lance le serveur de dev Vite
	cd $(WEB) && npm run dev

build: ## Compile l'API et le front
	$(MAKE) -C $(API) build
	cd $(WEB) && npm run build

test: ## Lance les tests de l'API et du front (vitest)
	$(MAKE) -C $(API) test
	cd $(WEB) && npm test

lint: ## Vérifie le formatage et le lint des deux apps
	$(MAKE) -C $(API) lint
	cd $(WEB) && npm run lint

clean: ## Supprime les artefacts de build
	$(MAKE) -C $(API) clean
	rm -rf $(WEB)/dist
