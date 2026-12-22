# Project map

> Décrit le dépôt actuel ; ne doit contenir aucun secret.

## Stack

- Monorepo `music-theory` : outil web de théorie musicale (gammes/modes, lecture via Tone.js).
- API : Go 1.24, `net/http` (ServeMux), godotenv. Module `github.com/LilGreyCat/music-theory`.
- Web : Vite + React 19 + TypeScript + MUI 7 + react-router 7, npm (`package-lock.json`), Node 22.
- CI : GitHub Actions (`.github/workflows/ci.yml`). Aucun Docker ni déploiement pour l'instant.

## Zones et propriétaires

| Zone | Chemin réel | Stack | Agent |
|---|---|---|---|
| Frontend | `apps/web/` | Vite, React, TS, MUI | frontend |
| Backend | `apps/api/` (point d'entrée `cmd/server/main.go`) | Go | backend |
| Infra | `.github/`, `Makefile`, `.editorconfig` | GitHub Actions, Make | devops |
| Specs/contrats | `docs/specs/` | Markdown | design |
| Tests transverses | `apps/api/tests/` (Go) ; tests web colocalisés `apps/web/src/**/*.test.ts` | Go test, Vitest | test |

## Contrats canoniques

- Aucun OpenAPI/JSON Schema. Endpoint unique : `GET /scale?root=<note>&mode=<mode>`
  (`apps/api/routes/routes.go`, consommé par `apps/web/src/hooks/useScale.ts`).
- Types côté API : `apps/api/requests/`, `apps/api/responses/`, `apps/api/models/`.

## Commandes vérifiées

Depuis la racine (`make help` liste tout).

### Développement

- `make install` : `npm ci` dans `apps/web`.
- `make dev-api` : API sur `:8080` (port configurable par `PORT`, voir `apps/api/.env.example`).
- `make dev-web` : Vite ; proxy `/scale` vers `http://localhost:8080` (`apps/web/vite.config.ts`).

### Build / typecheck / lint

- `make build` : `apps/api/bin/server` + `apps/web/dist`.
- `make lint` : `gofmt -l` + `go vet` (API), `eslint .` (web).
- Typecheck web : `cd apps/web && npx tsc -b` (inclus dans `npm run build`).
  Ne pas utiliser `tsc --noEmit` : `tsconfig.json` n'a que des références.

### Tests

- `make test` : `go test ./...` dans `apps/api`, puis `npm test` (`vitest run`,
  environnement node) dans `apps/web`.
- Web seul : `cd apps/web && npm test`. Tests purs uniquement (pas de jsdom ni de
  Testing Library) : `src/utils/playableNotes.test.ts`, `src/global/sampleMaps.test.ts`
  (cohérence `SAMPLE_NOTES` / `INSTRUMENTS` / fichiers de `public/samples/`).

### Docker / infra

- Aucun Docker/Compose. CI : jobs `detect`, `go`, `frontend`, check agrégé `ci`.

## Contraintes du dépôt

- Branches `feature/…`, `fix/…`, `chore/…` ; PR vers `main` ; fusion par l'humain.
- `.env` jamais versionné ; `apps/api/.env.example` documente les variables.
- `apps/api/bin/` et `apps/web/dist/` sont ignorés.

## Dernière vérification

- Date : 2026-12-21.
- Source : fichiers réellement présents dans le dépôt.
